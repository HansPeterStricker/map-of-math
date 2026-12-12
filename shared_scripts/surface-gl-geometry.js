// The geometry of the surfaces drawn with WebGL on the page areas.html (todo B1068, plan reports/B1068 2026-12-09 Flaechen
// scharf beim Zoomen/plan-einbau.md, E2 and E3; taken from the sketch skizzen/2026-12-09 0930 b1068-webgl.js): the smoothing of
// the borders of the regions (every border shared by two regions once: every third point, then four steps of Chaikin, the
// junctions kept), the triangle fans of their rings for the stencil (even-odd) with one fan list per area for its outline (the
// clip), the coarse flow of the borders (value noise with the same hash as the shaders, applied once per variant to the
// corners; periods from the top period down to MIN_WARP_PERIOD units), the boxes of the regions and the table of the regions
// for the shaders (a float texture of 2048 × 4 texels). No DOM, no WebGL: the same file is loaded by the page and by node.
//   regions: [{ rings, clip, rgb, folder, i, whole }] in units of the layer (rings and clip: lists of rings [[x, y], …])
//   smooth(regions, on) -> new list, rings and clip smoothed (on false: unchanged, the hexagonal borders keep their cells)
//   build(regions) -> { fans, draws: [{ id, area, first, count }], clips: [{ area, first, count }], clipFans, areas: [folder] }
//     fans, clipFans: Float32Array of triangles (x, y per vertex); first, count in vertices; id = index + 1; area = index of
//     the folder in areas + 1
//   flow(fans, warp) -> Float32Array, every vertex moved by the coarse flow warp [c, top period, seed]
//   boxes(fans, draws) -> [[x0, y0, x1, y1]] per region
//   table(regions, { sub }) -> Float32Array 2048 × 4 × 4: row 0 absorbance r g b of the region, its area; row 1 angle and
//     density of the hatching, the key of the tone (the region with the subareas, else the area), 1 where lines between the
//     subareas are drawn; rows 2, 3 free
//   WARP, MIN_WARP_PERIOD, AMAX, MAX_REGIONS, PAPER, absorb(rgb, d), hatchOf(rgb, folder, i), areasOf(regions)
// Loaded by areas.html before area-surface-gl.js; in node module.exports.
(function (root) {
  "use strict";
  const AMAX = 4, MAX_REGIONS = 2047, ROWS = 4, COLS = 2048;
  // the coarse flow per variant: [c, top period, seed]; displacement per octave c × period (units)
  const WARP = { wash: [0.036, 140, 1], glaze: [0.05, 110, 10], ink: [0.012, 140, 1] };
  const MIN_WARP_PERIOD = 8;
  // the paper the tones lie on (the ground of rgbOf in area-surface-regions.js)
  const PAPER = [250, 247, 240];

  // ---------- smoothing ----------
  function chaikin(ring, n) {
    let r = ring.filter((_, i) => i % 3 === 0);
    if (r.length < 4) r = ring;
    for (let k = 0; k < n; k++) {
      const out = [];
      for (let i = 0; i < r.length; i++) {
        const a = r[i], b = r[(i + 1) % r.length];
        out.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
      }
      r = out;
    }
    return r;
  }
  function chaikinOpen(pts, n) {
    let r = pts.length > 4 ? pts.filter((_, i) => i % 3 === 0 || i === pts.length - 1) : pts;
    if (r.length < 3) return pts;
    for (let k = 0; k < n; k++) {
      const out = [r[0]];
      for (let i = 0; i + 1 < r.length; i++) {
        const a = r[i], b = r[i + 1];
        out.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
      }
      out.push(r[r.length - 1]); r = out;
    }
    return r;
  }
  const keyOf = (p) => p[0].toFixed(1) + "," + p[1].toFixed(1), ptOf = (k) => k.split(",").map(Number);
  const keysOf = (ring) => ring.map(keyOf).filter((k, i, a) => k !== a[(i + a.length - 1) % a.length]);
  // every border shared by two rings is smoothed once (a chain between two junctions, the junctions kept), so that neighbours
  // meet without gaps; the outline of an area (the clip of its regions) is smoothed with the same table
  function smooth(regions, on) {
    if (!on) return regions.map((r) => Object.assign({}, r));
    const all = [];
    regions.forEach((r) => { r.rings.forEach((g) => all.push(g)); if (r.clip) r.clip.forEach((g) => all.push(g)); });
    const nbs = new Map(), cache = new Map();
    const ringKeys = (ring) => { let k = cache.get(ring); if (!k) { k = keysOf(ring); cache.set(ring, k); } return k; };
    const seenRing = new Set();
    for (const ring of all) {
      const ks = ringKeys(ring), id = ks.length + ":" + ks[0] + ":" + ks[1] + ":" + ks[ks.length - 1];
      if (seenRing.has(id)) continue;   // the same outline for every region of an area: once
      seenRing.add(id);
      ks.forEach((a, i) => {
        const b = ks[(i + 1) % ks.length];
        if (!nbs.has(a)) nbs.set(a, new Set()); if (!nbs.has(b)) nbs.set(b, new Set());
        nbs.get(a).add(b); nbs.get(b).add(a);
      });
    }
    const isNode = (k) => nbs.get(k).size !== 2, chains = new Map(), done = new Map();
    function smoothRing(ring) {
      if (done.has(ring)) return done.get(ring);
      const ks = ringKeys(ring);
      let out;
      if (ks.length < 3) out = ring;
      else {
        const nodes = []; ks.forEach((k, i) => { if (isNode(k)) nodes.push(i); });
        if (!nodes.length) {
          // a closed border without junctions (an island, an outline): one canonical start and direction
          let m = 0; ks.forEach((k, i) => { if (k < ks[m]) m = i; });
          const fwd = ks[(m + 1) % ks.length] < ks[(m + ks.length - 1) % ks.length];
          const can = ks.map((_, i) => ks[(m + (fwd ? i : ks.length - i)) % ks.length]);
          const id = "o" + can[0] + ">" + can[1] + ">" + can.length;
          if (!chains.has(id)) chains.set(id, chaikin(can.map(ptOf), 4));
          const r = chains.get(id);
          out = fwd ? r : [...r].reverse();
        } else {
          out = [];
          for (let n = 0; n < nodes.length; n++) {
            const a = nodes[n], b = n + 1 < nodes.length ? nodes[n + 1] : nodes[0] + ks.length, seg = [];
            for (let i = a; i <= b; i++) seg.push(ks[i % ks.length]);
            const idF = seg[0] + ">" + seg[1] + ">" + seg[seg.length - 1], idR = seg[seg.length - 1] + ">" + seg[seg.length - 2] + ">" + seg[0];
            const rev = idR < idF, id = rev ? idR : idF;
            if (!chains.has(id)) chains.set(id, chaikinOpen((rev ? [...seg].reverse() : seg).map(ptOf), 4));
            const c = chains.get(id), pts = rev ? [...c].reverse() : c;
            for (let i = 0; i + 1 < pts.length; i++) out.push(pts[i]);
          }
        }
      }
      done.set(ring, out);
      return out;
    }
    return regions.map((r) => Object.assign({}, r, { rings: r.rings.map(smoothRing), clip: r.clip ? r.clip.map(smoothRing) : null }));
  }

  // ---------- fans ----------
  function areasOf(regions) {
    const areas = [], index = new Map();
    regions.forEach((r) => { if (!index.has(r.folder)) { index.set(r.folder, areas.length + 1); areas.push(r.folder); } });
    return { areas, index };
  }
  function pushFans(out, rings) {
    for (const ring of rings) {
      if (ring.length < 3) continue;
      // the apex of the fan: the mean of the ring (any point would do for even-odd; the centre draws fewer pixels twice)
      let cx = 0, cy = 0; for (const [x, y] of ring) { cx += x / ring.length; cy += y / ring.length; }
      for (let k = 0; k < ring.length; k++) { const a = ring[k], b = ring[(k + 1) % ring.length]; out.push(cx, cy, a[0], a[1], b[0], b[1]); }
    }
  }
  function build(regions) {
    const { areas, index } = areasOf(regions), fans = [], clipFans = [], draws = [], clips = [], clipDone = new Set();
    regions.slice(0, MAX_REGIONS).forEach((r, ri) => {
      const area = index.get(r.folder);
      if (!clipDone.has(area) && r.clip && r.clip.length) {
        clipDone.add(area);
        const first = clipFans.length / 2;
        pushFans(clipFans, r.clip);
        clips.push({ area, first, count: clipFans.length / 2 - first });
      }
      const first = fans.length / 2;
      pushFans(fans, r.rings);
      draws.push({ id: ri + 1, area, first, count: fans.length / 2 - first });
    });
    return { fans: new Float32Array(fans), draws, clips, clipFans: new Float32Array(clipFans), areas };
  }

  // ---------- the coarse flow (the same noise as the shaders: pcg hash, value noise) ----------
  const pcg = (v) => { const s = (Math.imul(v >>> 0, 747796405) + 2891336453) >>> 0; const w = Math.imul((s >>> ((s >>> 28) + 4)) ^ s, 277803737) >>> 0; return ((w >>> 22) ^ w) >>> 0; };
  const h01 = (cx, cy, k) => (pcg(((cx + 1048576) >>> 0) ^ pcg(((cy + 1048576) >>> 0) ^ pcg((k + 1048576) >>> 0))) >>> 8) / 16777216;
  function vnoise(x, y, k) {
    const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    const a = h01(ix, iy, k), b = h01(ix + 1, iy, k), c = h01(ix, iy + 1, k), d = h01(ix + 1, iy + 1, k);
    return ((a + (b - a) * u) * (1 - v) + (c + (d - c) * u) * v) * 2 - 1;
  }
  function flow(fans, warp) {
    const [c, top, seed] = warp, out = new Float32Array(fans.length), memo = new Map();
    for (let i = 0; i < fans.length; i += 2) {
      const x = fans[i], y = fans[i + 1], mk = x + "," + y;
      let d = memo.get(mk);
      if (!d) {
        d = [0, 0];
        for (let o = 0, P = top; o < 8 && P >= MIN_WARP_PERIOD; o++, P *= 0.5) {
          const qx = x / P + o * 0.379, qy = y / P + o * 0.617;
          d[0] += c * P * vnoise(qx, qy, seed * 64 + o); d[1] += c * P * vnoise(qx, qy, seed * 64 + 32 + o);
        }
        memo.set(mk, d);
      }
      out[i] = x + d[0]; out[i + 1] = y + d[1];
    }
    return out;
  }
  function boxes(fans, draws) {
    return draws.map((d) => {
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (let i = d.first * 2; i < (d.first + d.count) * 2; i += 2) { x0 = Math.min(x0, fans[i]); x1 = Math.max(x1, fans[i]); y0 = Math.min(y0, fans[i + 1]); y1 = Math.max(y1, fans[i + 1]); }
      return [x0, y0, x1, y1];
    });
  }

  // ---------- tones and hatching ----------
  function rgbHsl([r, g, b]) {
    r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let h = 0, s = 0; const l = (mx + mn) / 2;
    if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6; }
    return [h, s, l];
  }
  const absorb = (c, d) => c.map((v) => -Math.log(Math.max(0.03, v / 255)) * d);
  const strHash = (s) => { let h = 7; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0) / 4294967296; };
  // the hatching of a tone (as hatch-raster.js): density 0 light .. 1 dark, direction per area, the subareas turned against it
  function hatchOf(rgb, folder, i) {
    const [, , l] = rgbHsl(rgb), A = strHash(folder);
    const dark = i ? 0.5 * (0.85 - l) / 0.45 + 0.5 * (Math.sin(i * 3.1 + A * 50) + 1) / 2 : 0.5 * (0.85 - l) / 0.45 + 0.25;
    const angle = A * Math.PI + (i ? (i % 2 ? 0.55 : -0.2) + 0.25 * Math.sin(i * 1.7) : 0);
    return { angle, dark: Math.max(0.15, Math.min(1, dark)) };
  }
  // the absorbance of a tone against the paper (the tones are read as they appear over the paper, rgbOf): the wash at full
  // density gives the tone back, as the pictures of watercolour-raster.js do
  const absorbOnPaper = (rgb) => rgb.map((v, k) => -Math.log(Math.max(0.03, Math.min(1, v / PAPER[k]))));
  function table(regions, opts) {
    const sub = !!(opts && opts.sub), T = new Float32Array(COLS * ROWS * 4), { index } = areasOf(regions);
    const put = (row, i, v) => T.set(v, (row * COLS + i) * 4);
    regions.slice(0, MAX_REGIONS).forEach((r, ri) => {
      const id = ri + 1, area = index.get(r.folder), h = hatchOf(r.rgb, r.folder, r.i || 1);
      put(0, id, [...absorbOnPaper(r.rgb), area]);
      put(1, id, [h.angle, h.dark, sub ? id : area, sub ? 1 : 0]);
    });
    return T;
  }

  const API = { WARP, MIN_WARP_PERIOD, AMAX, MAX_REGIONS, PAPER, smooth, build, flow, boxes, table, absorb, hatchOf, areasOf };
  if (typeof module !== "undefined" && module.exports) module.exports = API; else root.SURFACE_GL_GEOMETRY = API;
})(this);
