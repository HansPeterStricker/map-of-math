// The picture of the ground of one area for the road map view (todo B490.6, task 6 of the plan
// reports/B490 2026-11-17 Kartenansicht/plan.md, decisions E2 to E5): the calm tone of each landscape, the shading of the relief,
// rivers and lakes, transparent outside the outline of the area. Since B490.10 (user, 17 November 2026: "Textur der
// Geländeart unkenntlich -> vereinfachen"; after SVG patterns: "viel zu schematische Gitter, war davor viel organischer. Wenn
// es nicht geht, zurück zu den Bitmaps") each landscape but forest and farmland has one kind of sign in the picture (marks),
// scattered without a visible grid, with a fixed size in px of the picture; the forest is a green area with a soft shade; a
// fourth resolution of 360 px per unit keeps the picture sharp at level 4. Taken from the function sheet of
// skizzen/roadmap-world-area-7.js (ground at 1 px, rivers, lakes); the clearings round the places are no longer part of the
// picture (decision E2), the relief comes from the grid of the whole map (decision E3). Loaded only by the generator
// (tests/roadmap-reference.html); window.ROADMAP_GROUND, in Node module.exports (the test reads SIGN and marks).
//
//   size(area, res) -> { w, h }                 pixels of the picture of an area at res px per unit
//   paintPixels(data, w, h, area, terrain, res, rules)   fills an RGBA array (Uint8ClampedArray, w h 4)
//   paint(canvas, area, terrain, res, rules)    paints the picture on a canvas: pixels, then rivers and lakes on the land
//     area     { prefix, box: { x0, y0, x1, y1 }, outline: [[x, y]] } in units
//     terrain  { grid, height, base, valley, sub, subLand, subSalt, rivers, flow, lakes }: the fields on the grid of the whole
//              map (roadmap-terrain.js); sub the subarea of every cell (index, -1 none), subLand its landscape, subSalt a number
//              per subarea for the turn of its patterns
//   SIGN, marks(k, gi0, gj0, gi1, gj1, res, seed)   the table of the marks and the marks of sign k in a range of cells
// The tones, fields and borders of the landscapes were drawn in px at 180 px per unit; their positions are taken as X = 180 x,
// Y = 180 y, so that all resolutions show the same ground. Only the marks are in px of the picture.
(function (root) {
  "use strict";
  const U = typeof module !== "undefined" && module.exports ? require("./roadmap-util.js") : root.ROADMAP_UTIL;
  const PX = 180;
  const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const C = { HIGH: hex("#f5edda"), SHADE: hex("#84776b") };
  // ---- the signs of the landscapes (B490.10): one kind of mark per landscape. Since the fourth addendum of B490.10 (user,
  // 17 November 2026: "Die kleinen grünen Kreise sind zu gitterartig angeordnet"; "Die grünen Kreise (für Bäume) sind größer
  // als die Kreise für Knoten") every size, cell and gap is in px of the picture, the same at every resolution: at 360 px per
  // unit a mark has the size it has at 180 and there are as many per area of the picture. A cell of the coarse grid holds 0
  // to 2 candidates at free places; the expected number follows a slow noise on the map (clumps and clearings); a candidate
  // lies at least gap times the cell from every candidate of higher rank (smaller hash) of the cells round it, else it is
  // dropped. Orchards and vineyards keep one mark per cell in rows (rows: true). A mark belongs to the landscape at its
  // centre, so marks are never cut at a border of two landscapes. Radius of every mark at most GROUND_SIGNS.maxRadius of
  // roadmap-rules.js, a pond (water) at most GROUND_SIGNS.waterMaxRadius (tests/test-roadmap-terrain.js).
  // The forest has no marks (user: "sind grüne Kreise die richtige Darstellung für Wälder?"): a stronger green area with a
  // soft noisy shade, as the woods of a Michelin road map.
  // sd(dx, dy, s): signed distance of a point from the mark of size s (negative inside), in px of the picture
  const seg = (dx, dy, ax, ay, bx, by) => { const vx = bx - ax, vy = by - ay, t = Math.max(0, Math.min(1, ((dx - ax) * vx + (dy - ay) * vy) / (vx * vx + vy * vy))); return Math.hypot(dx - ax - t * vx, dy - ay - t * vy); };
  const tri = (dx, dy, s) => { const k = Math.sqrt(3); let x = Math.abs(dx) / s, y = -dy / s - 0.3; x -= 1; y += 1 / k; if (x + k * y > 0) { const nx = (x - k * y) / 2, ny = (-k * x - y) / 2; x = nx; y = ny; } x -= Math.max(-2, Math.min(0, x)); return -Math.hypot(x, y) * Math.sign(y) * s; };
  const dot = (dx, dy, s) => Math.hypot(dx, dy) - s;
  const SIGN = [
    null,                                                                                                                                       // forest: no marks, a green area (FOREST)
    { cell: 9, dens: 0.6, gap: 0.6, s: [0.75, 0.2], col: "#8a6e48", sd: (dx, dy, s) => (dy > 0.3 ? 9 : Math.abs(Math.hypot(dx, dy) - s) - 0.3) }, // uplands: arcs
    { cell: 10, dens: 0.65, gap: 0.6, s: [0.56, 0.12], col: "#6f5d4c", sd: (dx, dy, s) => tri(dx, dy + 0.3, s) },                              // mountains: peaks
    { cell: 7, dens: 0.6, gap: 0.6, s: [0.7, 0.2], col: "#7d4d70", sd: (dx, dy, s) => Math.min(seg(dx, dy, -0.55, 0.5, -0.75, 0.5 - s), seg(dx, dy, 0, 0.5, 0, 0.5 - 1.25 * s), seg(dx, dy, 0.55, 0.5, 0.75, 0.5 - s)) - 0.28 }, // heath: tufts
    { cell: 5, dens: 0.85, rows: true, jit: 0.15, s: [0.8, 0.2], col: "#4f8634", sd: dot },                                                   // orchards: trees in rows
    { cell: 7, dens: 0.6, gap: 0.6, s: [0.8, 0.2], col: "#558b33", sd: (dx, dy, s) => Math.min(seg(dx, dy, 0, 0.5, -0.6, 0.5 - s), seg(dx, dy, 0, 0.5, 0.6, 0.5 - s)) - 0.28 }, // meadows: grass
    { cell: 4, dens: 0.8, rows: true, jit: 0.2, s: [1.0, 0.2], col: "#646e2b", sd: (dx, dy, s) => Math.max(Math.abs(dy) - 0.4, Math.abs(dx) - s) }, // vineyards: rows of vines
    // lakeland: ponds, sparse (user, 17 November 2026: "Seengebiete mit weniger Seen"): a quarter of the former number
    { cell: 24, dens: 0.45, gap: 0.6, water: true, s: [1.1, 0.4], col: "#4d95c6", fill: "#a9d2ea", sd: (dx, dy, s) => Math.hypot(dx / 1.5, dy) - s },
    { cell: 8, dens: 0.55, gap: 0.6, s: [0.8, 0.2], col: "#5c544a", sd: (dx, dy, s) => Math.min(seg(dx, dy, -s * 0.7, -s * 0.6, 0, s * 0.6), seg(dx, dy, s * 0.7, -s * 0.6, 0, s * 0.6)) - 0.28 }, // karst: sinkholes
    null,                                                                                                                                       // farmland: fields
    { cell: 12, dens: 0.5, gap: 0.6, s: [1.0, 0.25], col: "#4a8236", sd: dot },                                                               // parkland: single trees
  ].map((m) => m && Object.assign(m, { rgb: hex(m.col), fillRgb: m.fill ? hex(m.fill) : null }));
  // the forest: its tone (LANDSCAPES) shaded towards a darker and a lighter green by noise, without single marks
  const FOREST = { dark: hex("#8fb46c"), light: hex("#d3e5b8") };
  const FIELDS = ["#efdf9f", "#e2e8a6", "#ead097", "#f4eabf", "#d6e29a"].map(hex), FIELDLINE = hex("#9a8c5f");
  const size = (area, res) => ({ w: Math.ceil((area.box.x1 - area.box.x0) * res), h: Math.ceil((area.box.y1 - area.box.y0) * res) });

  // The marks of sign k in the cells gi0..gi1, gj0..gj1 of the picture at res px per unit: [{ x, y, s }] in px of the picture
  // from the origin of the map (x = unit x times res). Deterministic: the same cells give the same marks in every area.
  function marks(k, gi0, gj0, gi1, gj1, res, seed) {
    const M = SIGN[k], c = M.cell, cache = new Map(), salt = 800 + k * 7;
    const cand = (gi, gj) => {
      const key = gi * 1000003 + gj; let L = cache.get(key); if (L) return L;
      // the expected number follows a slow noise on the map (in px at 180 px per unit, as the rest of the ground)
      const e = M.dens * (0.3 + 1.1 * U.noise(((gi + 0.5) * c * PX) / res, ((gj + 0.5) * c * PX) / res, 70, 810 + k + seed));
      L = [];
      if (M.rows) { if (U.hash(gi, gj, salt) < e) L.push({ x: (gi + 0.5 + (U.hash(gi, gj, salt + 1) - 0.5) * M.jit) * c, y: (gj + 0.5 + (U.hash(gi, gj, salt + 2) - 0.5) * M.jit) * c, rank: 0, s: M.s[0] + M.s[1] * U.hash(gi, gj, salt + 3) }); }
      else { const n = Math.min(2, Math.floor(2 * e + U.hash(gi, gj, salt))); for (let q = 0; q < n; q++) L.push({ x: (gi + U.hash(gi, gj, salt + 1 + 4 * q)) * c, y: (gj + U.hash(gi, gj, salt + 2 + 4 * q)) * c, rank: U.hash(gi, gj, salt + 3 + 4 * q), s: M.s[0] + M.s[1] * U.hash(gi, gj, salt + 4 + 4 * q) }); }
      cache.set(key, L); return L;
    };
    const out = [], g2 = (M.gap || 0) * c * ((M.gap || 0) * c);
    for (let gj = gj0; gj <= gj1; gj++) for (let gi = gi0; gi <= gi1; gi++) for (const m of cand(gi, gj)) {
      let ok = true;
      if (!M.rows) for (let dj = -1; dj <= 1 && ok; dj++) for (let di = -1; di <= 1 && ok; di++) for (const o of cand(gi + di, gj + dj)) if (o !== m && o.rank < m.rank && (o.x - m.x) ** 2 + (o.y - m.y) ** 2 < g2) { ok = false; break; }
      if (ok) out.push(m);
    }
    return out;
  }

  // the crossings of the outline with the row at y, sorted (even-odd rule)
  function crossings(poly, y) {
    const xs = [];
    for (let i = 0, n = poly.length; i < n; i++) { const a = poly[i], b = poly[(i + 1) % n]; if ((a[1] <= y) !== (b[1] <= y)) xs.push(a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
    return xs.sort((p, q) => p - q);
  }

  // Three passes: 1. tone of the landscape, fields, forest shade, relief shade per pixel; 2. the marks of the landscapes, each
  // painted only round its centre; 3. the shade of the relief, then the bytes.
  function paintPixels(data, w, h, area, T, res, rules) {
    const S = rules.TERRAIN.seed, G = T.grid, noise = U.noise, smooth = U.smooth, TONE = rules.LANDSCAPES.map((l) => hex(l.tone));
    const bl = (f, x, y) => { const gx = Math.min(G.w - 1.001, Math.max(0, (x - G.x0) / G.step)), gy = Math.min(G.h - 1.001, Math.max(0, (y - G.y0) / G.step)), i = Math.floor(gx), j = Math.floor(gy), u = gx - i, v = gy - j, p = j * G.w + i; return (f[p] * (1 - u) + f[p + 1] * u) * (1 - v) + (f[p + G.w] * (1 - u) + f[p + G.w + 1] * u) * v; };
    const hb = (x, y) => Math.max(0, bl(T.height, x, y));
    const subAt = (x, y) => T.sub[Math.min(G.h - 1, Math.max(0, Math.round((y - G.y0) / G.step))) * G.w + Math.min(G.w - 1, Math.max(0, Math.round((x - G.x0) / G.step)))];
    // the landscape decides, looked up a little beside the place (X, Y in px at 180 px per unit), so that two tones meet softly
    // along an irregular border; the marks use the same lookup at their centre
    const subWarped = (X, Y) => subAt((X + (noise(X, Y, 46, 540 + S) - 0.5) * 26 + (noise(X, Y, 13, 542 + S) - 0.5) * 10) / PX, (Y + (noise(X, Y, 46, 541 + S) - 0.5) * 26 + (noise(X, Y, 13, 543 + S) - 0.5) * 10) / PX);
    const d1 = 1 / PX, aa = PX / res, n = w * h, col = new Float32Array(3 * n), shade = new Float32Array(n), inside = new Uint8Array(n);
    const X0 = area.box.x0 * res, Y0 = area.box.y0 * res;
    const present = new Set();
    // farmland: blocks of fields in a grid that turns from block to block, every second row shifted (areas, not marks; on the map)
    const fields = (c, X, Y, sk0) => {
      const salt = sk0 >= 0 ? T.subSalt[sk0] : 0, a = Math.floor(noise(X, Y, 130, 590 + S) * 5) * 0.55 + U.hash(salt, 5, 591) * 3, u = X * Math.cos(a) + Y * Math.sin(a), v = -X * Math.sin(a) + Y * Math.cos(a), row = Math.floor(v / 15);
      const uu = u + (row & 1) * 13 + U.hash(row, 1, 592) * 9, cell = Math.floor(uu / 27), fu = uu - cell * 27, fv = v - row * 15;
      c = mix(c, FIELDS[Math.floor(U.hash(cell, row, 593 + S) * 5)], 0.75);
      return fu < Math.max(0.7, aa) || fv < Math.max(0.7, aa) ? mix(c, FIELDLINE, 0.55) : c;
    };
    // the forest: a slow shade on the map and a fine grain in px of the picture, both soft
    const forest = (c, X, Y, px, py) => {
      const t = 0.55 * U.fbm(X, Y, 34, 560 + S) + 0.45 * U.fbm(X0 + px, Y0 + py, 9, 561 + S);
      return t > 0.5 ? mix(c, FOREST.dark, Math.min(1, (t - 0.5) * 1.6)) : mix(c, FOREST.light, Math.min(1, (0.5 - t) * 1.2));
    };
    for (let py = 0; py < h; py++) {
      const y = area.box.y0 + (py + 0.5) / res, Y = y * PX, xs = crossings(area.outline, y);
      for (let k = 0; k + 1 < xs.length; k += 2) {
        const p0 = Math.max(0, Math.ceil((xs[k] - area.box.x0) * res - 0.5)), p1 = Math.min(w - 1, Math.floor((xs[k + 1] - area.box.x0) * res - 0.5));
        for (let px = p0; px <= p1; px++) {
          const x = area.box.x0 + (px + 0.5) / res, X = x * PX, b = bl(T.base, x, y);
          const sl = (hb(x - 3 * d1, y - 3 * d1) - hb(x + 3 * d1, y + 3 * d1)) / 8.5;
          const sk = subWarped(X, Y), fk = sk >= 0 ? T.subLand[sk] : 1;
          let c = mix(TONE[fk < 0 ? 1 : fk], C.HIGH, smooth(0.35, 0.9, b) * 0.35);
          if (fk === 9) c = fields(c, X, Y, sk); else if (fk === 0) c = forest(c, X, Y, px, py); else present.add(fk);
          const p = py * w + px;
          col[3 * p] = c[0]; col[3 * p + 1] = c[1]; col[3 * p + 2] = c[2]; inside[p] = 1;
          shade[p] = Math.max(0, Math.min(1, sl * 105 * (0.3 + 0.85 * b)));
        }
      }
    }
    // the marks, each painted in the pixels round its centre (antialiasing over one px of the picture)
    for (const k of present) {
      const M = SIGN[k]; if (!M) continue;
      const c = M.cell, ext = M.s[0] + M.s[1] + 2.5;
      const list = marks(k, Math.floor((X0 - ext) / c), Math.floor((Y0 - ext) / c), Math.floor((X0 + w + ext) / c), Math.floor((Y0 + h + ext) / c), res, S);
      for (const m of list) {
        const sk = subWarped((m.x / res) * PX, (m.y / res) * PX); if (sk < 0 || T.subLand[sk] !== k) continue;
        const lx = m.x - X0, ly = m.y - Y0;
        for (let py = Math.max(0, Math.floor(ly - ext)); py <= Math.min(h - 1, Math.ceil(ly + ext)); py++) for (let px = Math.max(0, Math.floor(lx - ext)); px <= Math.min(w - 1, Math.ceil(lx + ext)); px++) {
          const p = py * w + px; if (!inside[p]) continue;
          const d = M.sd(px + 0.5 - lx, py + 0.5 - ly, m.s);
          let c3 = [col[3 * p], col[3 * p + 1], col[3 * p + 2]];
          if (M.fillRgb && d < 0) c3 = mix(c3, M.fillRgb, Math.min(1, -d + 0.5));
          const cov = M.fillRgb ? Math.max(0, Math.min(1, 0.5 - (Math.abs(d) - 0.35))) : Math.max(0, Math.min(1, 0.5 - d));
          if (cov > 0) c3 = mix(c3, M.rgb, cov * 0.9);
          col[3 * p] = c3[0]; col[3 * p + 1] = c3[1]; col[3 * p + 2] = c3[2];
        }
      }
    }
    for (let p = 0; p < n; p++) {
      if (!inside[p]) continue;
      let c = [col[3 * p], col[3 * p + 1], col[3 * p + 2]];
      if (shade[p] > 0) c = mix(c, C.SHADE, Math.pow(shade[p], 0.9) * 0.4);
      const o = 4 * p;
      data[o] = c[0]; data[o + 1] = c[1]; data[o + 2] = c[2]; data[o + 3] = 255;
    }
  }

  // rivers and lakes as strokes on the land of the picture (source-atop keeps them inside the outline)
  const relax = (pts, rounds) => { let p = pts.map((q) => q.slice()); for (let t = 0; t < rounds; t++) { const o = p.map((q) => q.slice()); for (let i = 1; i < p.length - 1; i++) { o[i][0] = 0.25 * p[i - 1][0] + 0.5 * p[i][0] + 0.25 * p[i + 1][0]; o[i][1] = 0.25 * p[i - 1][1] + 0.5 * p[i][1] + 0.25 * p[i + 1][1]; } p = o; } return p.filter((q, i) => i === 0 || i === p.length - 1 || i % 2 === 0); };
  function waters(ctx, area, T, res, rules) {
    const S = rules.TERRAIN.seed, G = T.grid, B = area.box, k = res / PX;
    const bl = (f, x, y) => { const gx = Math.min(G.w - 1.001, Math.max(0, (x - G.x0) / G.step)), gy = Math.min(G.h - 1.001, Math.max(0, (y - G.y0) / G.step)), i = Math.floor(gx), j = Math.floor(gy), u = gx - i, v = gy - j, p = j * G.w + i; return (f[p] * (1 - u) + f[p + 1] * u) * (1 - v) + (f[p + G.w] * (1 - u) + f[p + G.w + 1] * u) * v; };
    const toPx = (q) => [(q[0] - B.x0) * res, (q[1] - B.y0) * res];
    const near = (pts) => pts.some(([x, y]) => x > B.x0 - 0.2 && x < B.x1 + 0.2 && y > B.y0 - 0.2 && y < B.y1 + 0.2);
    const meander = (pts) => pts.map((q, i) => { if (i === 0 || i === pts.length - 1) return q; const a = pts[i - 1], b = pts[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, low = 1 - U.smooth(0.3, 0.8, bl(T.base, q[0], q[1]));
      const off = ((U.noise(q[0] * PX, q[1] * PX, 26, 700 + S) - 0.5) * (5 + 9 * low) + (U.noise(q[0] * PX, q[1] * PX, 9, 701 + S) - 0.5) * 3) / PX; return [q[0] - (dy / l) * off, q[1] + (dx / l) * off]; });
    const spline = (P) => { ctx.moveTo(...toPx(P[0])); for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], e = P[Math.min(P.length - 1, i + 2)];
      ctx.bezierCurveTo(...toPx([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6]), ...toPx([c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6]), ...toPx(c)); } };
    const stroke = (wpx, draw) => { ctx.beginPath(); draw(); ctx.lineWidth = Math.max(0.5, wpx * k); ctx.stroke(); };
    ctx.save(); ctx.globalCompositeOperation = "source-atop"; ctx.strokeStyle = "#3f8fc4"; ctx.lineCap = "round"; ctx.lineJoin = "round";
    for (const pts0 of T.rivers) {
      const P = []; for (let i = 0; i < pts0.length; i += 2) P.push([pts0[i], pts0[i + 1]]);
      if (P.length < 2 || !near(P)) continue;
      const pts = meander(relax(P, 6)), n = pts.length, cut = Math.ceil(n * 0.4);
      const last = T.flow[Math.round((P[P.length - 1][1] - G.y0) / G.step) * G.w + Math.round((P[P.length - 1][0] - G.x0) / G.step)];
      stroke(0.75, () => spline(pts.slice(0, cut + 1)));
      if (n - cut > 1) stroke(last > 1 ? 1.25 : 1.05, () => spline(pts.slice(cut)));
      const run = P.filter(([x, y]) => T.flow[Math.round((y - G.y0) / G.step) * G.w + Math.round((x - G.x0) / G.step)] >= 3);
      if (run.length > 3) stroke(2, () => spline(meander(relax(run, 6))));
    }
    ctx.fillStyle = "#c3deee";
    for (const l of T.lakes) {
      if (!near([[l.x, l.y]])) continue;
      const P = l.pts, n = P.length; ctx.beginPath(); ctx.moveTo(...toPx(P[0]));
      for (let i = 0; i < n; i++) { const a = P[(i - 1 + n) % n], b = P[i], c = P[(i + 1) % n], e = P[(i + 2) % n]; ctx.bezierCurveTo(...toPx([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6]), ...toPx([c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6]), ...toPx(c)); }
      ctx.closePath(); ctx.fill(); ctx.lineWidth = Math.max(0.5, (l.r > 9 / PX ? 0.9 : 0.7) * k); ctx.stroke();
    }
    ctx.restore();
  }

  function paint(canvas, area, terrain, res, rules) {
    const { w, h } = size(area, res);
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext("2d"), img = ctx.createImageData(w, h);
    paintPixels(img.data, w, h, area, terrain, res, rules);
    ctx.putImageData(img, 0, 0);
    waters(ctx, area, terrain, res, rules);
    return { w, h };
  }

  const api = { size, paintPixels, paint, crossings, SIGN, marks };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.ROADMAP_GROUND = api;
})(typeof window !== "undefined" ? window : globalThis);
