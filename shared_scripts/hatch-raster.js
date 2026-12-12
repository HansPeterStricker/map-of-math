// The freehand hatching of the page areas.html (todo B1064; sketch skizzen/2026-12-08 2345 b1064-schraffur.html; user,
// 8 December 2026: "Alle Varianten zum Vergleich umsetzen ausserdem: wie mit Buntstiften ausgemalt / Schraffuren mit längeren
// Linien"): the regions of the subareas hatched as by hand with a thin pen, coloured pens or coloured pencils.
// Runs in a Web Worker that stays alive (area-landscape.js starts it from a Blob of this function, so that it works under
// file://); it keeps the regions of each layer (the map, the area in focus) and draws pictures of any part of them.
//   in:  { cmd: "set", key, regions: [{ rgb: [r, g, b] (the fill of the region), folder, i (its number in the area), rings,
//          clip (the outline of its area), whole (the region is a whole area, "Subarea regions" off: no outline of its own) }],
//          outlines: [rings of the areas] }   (coordinates of the layer, "units")
//        { cmd: "draw", key, req, box: { x, y, w, h } (units), W, H (px of the picture), k (px of the picture per unit),
//          css (px of the screen per unit: the hatching is laid out on the screen), style, borders }
//   out: { type: "done", req, bitmap, ms } | { type: "error", req, message }
// Zooming (the question of the user, 8 December 2026: "Wie zoomt man in Schraffuren hinein?"): the lines are anchored in the
// layer, so that they move with the map; their spacing is chosen on the screen. It is a power of 2 of a unit: zooming in by 2
// keeps every line and adds one between each two; between two such steps the added lines fade in (their ink grows with the
// zoom), so the density on the screen stays about the same at every zoom. The pen width and the length of the short strokes
// are screen sizes as well. A picture is made for the view when the zoom rests; while it changes the last picture is scaled.
// Styles: "ink" one sepia ink, "pens" coloured pens, "cross" cross-hatching, "tint" a pale tint under ink, "pencil" coloured
// pencils hatched, "long" coloured pens with long lines, "crayon" coloured in with coloured pencils.
function hatchRasterWorker() {
  "use strict";
  const PERM = new Uint8Array(512), GR = new Float32Array(256);
  (function () {
    let s = 1064;
    const rnd = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
    const p = [...Array(256).keys()];
    for (let i = 255; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
    for (let i = 0; i < 512; i++) PERM[i] = p[i & 255];
    for (let i = 0; i < 256; i++) GR[i] = rnd() * 2 - 1;
  })();
  function vnoise(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = PERM[(xi & 255) + PERM[yi & 255]], b = PERM[((xi + 1) & 255) + PERM[yi & 255]];
    const c = PERM[(xi & 255) + PERM[(yi + 1) & 255]], d = PERM[((xi + 1) & 255) + PERM[(yi + 1) & 255]];
    const top = GR[a] + (GR[b] - GR[a]) * u, bot = GR[c] + (GR[d] - GR[c]) * u;
    return top + (bot - top) * v;
  }
  const hash = (a, b) => { let h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const strHash = (s) => { let h = 7; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0) / 4294967296; };
  function rgbHsl([r, g, b]) {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
    let h = 0, s = 0;
    if (mx !== mn) {
      const d = mx - mn;
      s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      h = (mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) / 6;
    }
    return [h, s, l];
  }
  const hsl = (h, s, l, a) => `hsla(${(h * 360).toFixed(0)},${(s * 100).toFixed(0)}%,${(l * 100).toFixed(0)}%,${a == null ? 1 : a})`;
  const pathOf = (rings) => { const p = new Path2D(); rings.forEach((ring) => { ring.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y))); p.closePath(); }); return p; };
  const boxOf = (rings) => { let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; rings.forEach((r) => r.forEach(([x, y]) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); })); return [x0, y0, x1, y1]; };

  // the regions of each layer with their paths (in units), tone, density and direction
  const sets = new Map();
  function setOf(m) {
    const regions = m.regions.map((r) => {
      const [h, s, l] = rgbHsl(r.rgb), A = strHash(r.folder);
      return {
        rings: r.rings, path: pathOf(r.rings), clip: r.clip ? pathOf(r.clip) : null, box: boxOf(r.rings), i: r.i, whole: !!r.whole,
        hue: h, sat: Math.min(0.85, Math.max(0.35, s)),
        // 0 light .. 1 dark: the density of the hatching, after the lightness of the tone and varied per subarea
        dark: Math.max(0.15, Math.min(1, 0.5 * (0.85 - l) / 0.45 + 0.5 * (Math.sin(r.i * 3.1 + A * 50) + 1) / 2)),
        // the direction: one per area, the subareas turned a little against it (every second one more)
        angle: A * Math.PI + (r.i % 2 ? 0.55 : -0.2) + 0.25 * Math.sin(r.i * 1.7),
        key: A * 1e6 + r.i * 101,
      };
    });
    return { regions, outlines: (m.outlines || []).map((o) => ({ rings: o, box: boxOf(o) })) };
  }

  function draw(m) {
    const S = sets.get(m.key);
    if (!S) throw new Error("no regions for " + m.key);
    const { box, W, H, k, css, style, borders } = m, r = k / css;   // r: px of the picture per px of the screen
    const cv = new OffscreenCanvas(W, H), ctx = cv.getContext("2d");
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    const X = (x) => (x - box.x) * k, Y = (y) => (y - box.y) * k;
    const toUnits = () => ctx.setTransform(k, 0, 0, k, -box.x * k, -box.y * k);
    const visible = (b) => b[2] > box.x && b[0] < box.x + box.w && b[3] > box.y && b[1] < box.y + box.h;

    // one stroke from (ax, ay) to (bx, by) in units, drawn as a trembling polyline (the tremor in px of the screen)
    function stroke(ax, ay, bx, by, key, width, curve, wave) {
      const sx = X(ax), sy = Y(ay), ex = X(bx), ey = Y(by), len = Math.hypot(ex - sx, ey - sy);
      if (len < r) return;
      const nx = -(ey - sy) / len, ny = (ex - sx) / len, n = Math.max(2, Math.ceil(len / (7 * r)));
      const bow = curve * len * (hash(key, 9) - 0.5) * 0.12, ls = len / r;
      ctx.beginPath();
      for (let i = 0; i <= n; i++) {
        const t = i / n, px = sx + (ex - sx) * t, py = sy + (ey - sy) * t;
        const off = r * (1.1 * wave * vnoise(key * 0.37 + t * ls / 90, 3.3) + 0.35 * vnoise(key * 0.71 + t * ls / 9, 7.7)) + bow * 4 * t * (1 - t);
        i ? ctx.lineTo(px + nx * off, py + ny * off) : ctx.moveTo(px + nx * off, py + ny * off);
      }
      ctx.lineWidth = width * r * (0.8 + 0.4 * hash(key, 4));
      ctx.stroke();
    }
    // the hatching of a region: lines in the direction angle, about densityPx apart on the screen, anchored in the layer
    const SHAPE = {
      pen: { len: 34, gap: 0.06, turn: 0.16, curve: 1, wave: 1 },
      pencil: { len: 16, gap: 0.15, turn: 0.35, curve: 3, wave: 1 },
      long: { len: 260, gap: 0.03, turn: 0.05, curve: 1.5, wave: 2.2 },
      crayon: { len: 22, gap: 0.08, turn: 0.5, curve: 3, wave: 0.6 },
    };
    function hatch(R, angle, densityPx, colour, width, keyBase, shape) {
      const sh = SHAPE[shape], t = Math.log2(densityPx / css), level = Math.floor(t), fade = t - level, d = Math.pow(2, level);
      const ca = Math.cos(angle), sa = Math.sin(angle);
      let u0 = Infinity, u1 = -Infinity, w0 = Infinity, w1 = -Infinity, vu0 = Infinity, vu1 = -Infinity, vw0 = Infinity, vw1 = -Infinity;
      const b = R.box;
      for (const [x, y] of [[b[0], b[1]], [b[2], b[1]], [b[0], b[3]], [b[2], b[3]]]) { const u = x * ca + y * sa, w = -x * sa + y * ca; u0 = Math.min(u0, u); u1 = Math.max(u1, u); w0 = Math.min(w0, w); w1 = Math.max(w1, w); }
      for (const [x, y] of [[box.x, box.y], [box.x + box.w, box.y], [box.x, box.y + box.h], [box.x + box.w, box.y + box.h]]) { const u = x * ca + y * sa, w = -x * sa + y * ca; vu0 = Math.min(vu0, u); vu1 = Math.max(vu1, u); vw0 = Math.min(vw0, w); vw1 = Math.max(vw1, w); }
      w0 = Math.max(w0, vw0); w1 = Math.min(w1, vw1); u0 = Math.max(u0, vu0) - 4 / css; u1 = Math.min(u1, vu1) + 4 / css;
      if (w0 > w1 || u0 > u1) return;
      const k0 = Math.ceil(w0 / d), k1 = Math.floor(w1 / d);
      const L = Math.pow(2, Math.floor(Math.log2(sh.len / css)));
      ctx.strokeStyle = colour;
      for (let kk = k0; kk <= k1; kk++) {
        // the lines of the finer step (odd numbers) fade out as their spacing on the screen shrinks towards half the density
        const odd = kk % 2 !== 0;
        if (odd && fade > 0.97) continue;
        ctx.globalAlpha = odd ? 1 - fade : 1;
        const key = Math.round(keyBase * 7919 + kk * d * 977) | 0;
        const w = kk * d + d * 0.3 * (hash(key, 1) - 0.5);
        const stag = ((((kk % 3) + 3) % 3) / 3 + 0.2 * hash(key, 11)) * L;
        const j0 = Math.floor((u0 - stag) / L) - 1, j1 = Math.ceil((u1 - stag) / L);
        for (let j = j0; j <= j1; j++) {
          const kj = key + j * 7;
          if (hash(kj, 5) < sh.gap) continue;
          const turn = (hash(Math.floor(kk / 5) * 131 + j, 8) - 0.5) * sh.turn;
          const a = stag + j * L + L * 0.12 * hash(kj, 6), bb = stag + (j + 1) * L - L * (0.05 + 0.2 * hash(kj, 7));
          const mm = (a + bb) / 2, h = (bb - a) / 2, c2 = Math.cos(angle + turn), s2 = Math.sin(angle + turn);
          const mx = mm * ca - w * sa, my = mm * sa + w * ca;
          stroke(mx - h * c2, my - h * s2, mx + h * c2, my + h * s2, kj, width, sh.curve, sh.wave);
        }
      }
      ctx.globalAlpha = 1;
    }
    // a pen outline: the rings drawn twice with a little tremor
    function penOutline(rings, colour, width, keyBase) {
      ctx.strokeStyle = colour;
      for (const ring of rings) for (let pass = 0; pass < 2; pass++) {
        ctx.beginPath();
        ring.forEach(([x, y], i) => { const o = 0.9 * r * vnoise(x * 0.08 + pass * 5 + keyBase, y * 0.08); i ? ctx.lineTo(X(x) + o, Y(y) - o) : ctx.moveTo(X(x) + o, Y(y) - o); });
        ctx.closePath();
        ctx.lineWidth = width * r * (pass ? 0.6 : 1); ctx.globalAlpha = pass ? 0.5 : 0.85;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    const INK = "#3d2f26", inkish = style === "ink" || style === "tint";
    for (const R of S.regions) {
      if (!visible(R.box)) continue;
      ctx.save();
      toUnits();
      if (R.clip) ctx.clip(R.clip);
      ctx.clip(R.path, "evenodd");
      const pen = (l, a) => hsl(R.hue, R.sat, l, a);
      if (style === "tint" || style === "crayon") { ctx.fillStyle = style === "tint" ? pen(0.86, 0.75) : pen(0.82, 0.3); ctx.fill(R.path, "evenodd"); }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const sp = 3.2 + 6 * (1 - R.dark), key = R.key;
      if (inkish) hatch(R, R.angle, sp, "rgba(61,47,38,0.62)", 0.65, key, "pen");
      else if (style === "pens") hatch(R, R.angle, sp, pen(0.34, 0.85), 0.75, key, "pen");
      else if (style === "long") hatch(R, R.angle, sp + 0.5, pen(0.34, 0.85), 0.7, key, "long");
      else if (style === "cross") {
        hatch(R, R.angle, sp + 2, pen(0.36, 0.8), 0.7, key, "pen");
        if (R.dark > 0.45) hatch(R, R.angle + 1.15, sp + 3, pen(0.3, 0.7), 0.6, key + 17, "pen");
        if (R.dark > 0.75) hatch(R, R.angle - 0.6, sp + 5, pen(0.24, 0.6), 0.55, key + 29, "pen");
      } else if (style === "pencil") {
        hatch(R, R.angle, sp + 0.5, pen(0.45, 0.55), 1.3, key, "pencil");
        if (R.dark > 0.55) hatch(R, R.angle + 1.3, sp + 3, pen(0.38, 0.45), 1.2, key + 17, "pencil");
      } else if (style === "crayon") {
        // coloured in: dense short strokes in two or three directions, wide and soft, so that the paper shows only as grain
        hatch(R, R.angle, 2.8, pen(0.56, 0.36), 2.6, key, "crayon");
        hatch(R, R.angle + 0.95, 3.4, pen(0.5, 0.28), 2.4, key + 17, "crayon");
        if (R.dark > 0.55) hatch(R, R.angle - 0.7, 4, pen(0.42, 0.24), 2.2, key + 29, "crayon");
      }
      ctx.restore();
      if (borders && !R.whole) { ctx.save(); toUnits(); if (R.clip) ctx.clip(R.clip); ctx.setTransform(1, 0, 0, 1, 0, 0); penOutline(R.rings, inkish ? "rgba(61,47,38,0.35)" : hsl(R.hue, R.sat, 0.3, 0.35), 0.6, R.i); ctx.restore(); }
    }
    // the grain of the paper in the colouring in: small holes, anchored in the layer
    if (style === "crayon") {
      const g = new OffscreenCanvas(64, 64), gc = g.getContext("2d");
      for (let i = 0; i < 700; i++) { gc.fillStyle = `rgba(0,0,0,${0.25 + 0.6 * hash(i, 3)})`; gc.fillRect(Math.floor(hash(i, 1) * 64), Math.floor(hash(i, 2) * 64), 1 + (hash(i, 4) < 0.3), 1); }
      const pat = ctx.createPattern(g, "repeat"), gs = Math.max(1, r);
      pat.setTransform(new DOMMatrix([gs, 0, 0, gs, -((box.x * k) % (64 * gs)), -((box.y * k) % (64 * gs))]));
      ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = pat; ctx.globalAlpha = 0.55; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
    }
    if (borders) for (const [i, o] of S.outlines.entries()) if (visible(o.box)) penOutline(o.rings, INK, 1.2, i);
    return cv;
  }

  self.onmessage = (ev) => {
    const m = ev.data;
    try {
      if (m.cmd === "set") { sets.set(m.key, setOf(m)); return; }
      if (m.cmd === "drop") { sets.delete(m.key); return; }
      if (m.cmd === "draw") {
        // the PNG is encoded here, not in the page (todo B1100: drawing a bitmap of 4096 px into a canvas of the page and
        // encoding it there blocked the page for about 1.3 s); "bitmap" is a Blob of image/png
        const t0 = performance.now(), cv = draw(m);
        cv.convertToBlob({ type: "image/png" }).then((bitmap) => self.postMessage({ type: "done", req: m.req, bitmap, ms: performance.now() - t0 }),
          (e) => self.postMessage({ type: "error", req: m.req, message: String(e && e.message || e) }));
      }
    } catch (e) { self.postMessage({ type: "error", req: m.req, message: String(e && e.message || e) }); }
  };
}
