// Landscape, relief and waters of the road map view (todo B490.6, task 3 of the plan
// reports/B490 2026-11-17 Kartenansicht/plan.md, sections 2 (E2, E3) and 3.3). Taken from the parts "landscape", "relief",
// "rivers" and "lakes" of skizzen/roadmap-world-area-7.js and moved from the picture of one area (pixels at 180 px per unit)
// to one grid of the whole map in units (decision E3: rivers no longer end at the border of an area). Pure functions; in the
// browser window.ROADMAP_TERRAIN, in Node module.exports. All numbers come from roadmap-rules.js (TERRAIN, LANDSCAPES,
// NEIGHBOUR).
//
// grid: { x0, y0, w, h, step } in units; cell (i, j) has its centre at (x0 + i step, y0 + j step), index j w + i.
//   lot(prefix, code, salt?, seed?) -> number in [0, 1)   the lot of a subarea, from the key of its area and its code only
//   neighbours(nodes, rules) -> Map "<prefix>|<code>" -> Set   subareas with nodes at most NEIGHBOUR units apart
//                                                             (nodes [{ x, y, sub }])
//   assign(subareas, nodes, rules, kept?) -> { "<prefix>|<code>": 0..10 }   the landscape of every subarea: in the order of
//               the keys each takes its first lot that no neighbour assigned before has; kept entries stay
//   relief(grid, landscapeAt, rules) -> { height, base, labels }   landscapeAt(x, y) the landscape at a point or -1 outside
//               every area (the sea; its cells get the height TERRAIN.sea)
//   height(grid, landscapeAt, rules) -> Float32Array   relief(...).height
//   rivers(height, grid, rules) -> [[x, y, …]]   from high ground downhill, each to the rim of the grid, to the sea or into
//               an earlier river (that cell is its last point); no river visits a cell twice
//   riverMask(rivers, grid) -> { wet, flow }   cells of rivers, and the number of rivers that pass a cell
//   valleys(height, base, rivers, grid, rules) -> Float32Array   cuts the valleys into height (changes it) and returns their
//               weight per cell
//   lakes(height, rivers, grid, rules, base) -> [{ x, y, r, stretch, ang, pts }]   lakes on the rivers and ponds in low ground
//   lakeMask(lakes, grid) -> Uint8Array
(function (root) {
  "use strict";
  const U = typeof module !== "undefined" && module.exports ? require("./roadmap-util.js") : root.ROADMAP_UTIL;
  const NB = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, Math.SQRT2], [1, -1, Math.SQRT2], [-1, 1, Math.SQRT2], [-1, -1, Math.SQRT2]];

  // ---- landscapes of the subareas
  const lot = (prefix, code, salt, seed) => U.hash(U.strHash(prefix + "/" + code) % 1048573, seed == null ? 1 : seed, salt == null ? 77 : salt);
  const draw = (r, weights) => { r *= weights.reduce((t, w) => t + w, 0); for (let i = 0; i < weights.length; i++) { r -= weights[i]; if (r < 0) return i; } return 0; };
  function neighbours(nodes, rules) {
    const D = rules.NEIGHBOUR, cells = new Map(), nb = new Map(), key = (i, j) => i * 100003 + j;
    const add = (a, b) => { if (!nb.has(a)) nb.set(a, new Set()); nb.get(a).add(b); };
    nodes.forEach((n) => { if (!nb.has(n.sub)) nb.set(n.sub, new Set()); const k = key(Math.floor(n.x / D), Math.floor(n.y / D)); if (!cells.has(k)) cells.set(k, []); cells.get(k).push(n); });
    for (const n of nodes) {
      const ci = Math.floor(n.x / D), cj = Math.floor(n.y / D);
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) for (const m of cells.get(key(ci + di, cj + dj)) || [])
        if (m.sub !== n.sub && Math.hypot(m.x - n.x, m.y - n.y) <= D) { add(n.sub, m.sub); add(m.sub, n.sub); }
    }
    return nb;
  }
  function assign(subareas, nodes, rules, kept) {
    const T = rules.TERRAIN, weights = rules.LANDSCAPES.map((l) => l.weight), nb = neighbours(nodes, rules), memo = Object.assign({}, kept || {});
    for (const k of subareas.slice().sort(U.cmpKey)) {
      if (memo[k] !== undefined) continue;
      const [prefix, code] = k.split("|"), used = new Set([...(nb.get(k) || [])].filter((m) => memo[m] !== undefined).map((m) => memo[m]));
      let pick = -1, first = -1;
      for (let t = 0; t < T.lotTries && pick < 0; t++) { const f = draw(lot(prefix, code, T.lotSalt + 2 * t, T.seed), weights); if (first < 0) first = f; if (!used.has(f)) pick = f; }
      if (pick < 0) pick = weights.findIndex((w, i) => !used.has(i));
      memo[k] = pick < 0 ? first : pick;
    }
    return memo;
  }

  // ---- relief
  function relief(grid, landscapeAt, rules) {
    const T = rules.TERRAIN, S = T.seed, P = T.relief, L = rules.LANDSCAPES, { w, h } = grid, N = w * h;
    const labels = new Int8Array(N), base0 = new Float32Array(N);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const p = j * w + i, l = landscapeAt(grid.x0 + i * grid.step, grid.y0 + j * grid.step); labels[p] = l == null ? -1 : l; base0[p] = l >= 0 ? L[l].base : 0.14; }
    const base = U.blur(base0, w, h, T.baseBlur, 3), e = new Float32Array(N);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const p = j * w + i;
      if (labels[p] < 0) { e[p] = T.sea; continue; }
      const x = grid.x0 + i * grid.step, y = grid.y0 + j * grid.step, b = base[p], sharp = U.smooth(0.55, 0.95, b);
      const f = (1 - sharp) * U.fbm(x, y, P.cell, 100 + S) + sharp * U.ridge(x, y, P.ridgeCell, 120 + S);
      e[p] = b * (0.2 + f) + P.slow * U.fbm(x, y, P.slowCell, 140 + S) + P.tilt * (U.fbm(x, y, P.tiltCell, 160 + S) - 0.5);
    }
    return { height: e, base, labels };
  }
  const height = (grid, landscapeAt, rules) => relief(grid, landscapeAt, rules).height;

  // ---- rivers: every cell drains along the cheapest way to the rim or the sea, where low ground is cheap; rivers are the
  // ways of a few high cells, so they meet and leave the land, and none runs in a circle
  function rivers(e, grid, rules) {
    const T = rules.TERRAIN, RV = T.river, S = T.seed, { w, h } = grid, N = w * h, sea = T.sea + 0.5;
    const cost = new Float64Array(N).fill(Infinity), prev = new Int32Array(N).fill(-1);
    const H = U.heap((a, b) => a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]));
    let land = 0;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const p = j * w + i; if (e[p] > sea) land++; if (i === 0 || j === 0 || i === w - 1 || j === h - 1 || e[p] <= sea) { cost[p] = 0; H.push([0, p]); } }
    while (H.size()) {
      const [d, c] = H.pop(); if (d > cost[c]) continue;
      const ci = c % w, cj = (c - ci) / w;
      for (let k = 0; k < 8; k++) {
        const ni = ci + NB[k][0], nj = cj + NB[k][1]; if (ni < 0 || nj < 0 || ni >= w || nj >= h) continue;
        const q = nj * w + ni; if (e[q] <= sea) continue;
        const hh = Math.max(0, e[q]), wv = U.fbm(grid.x0 + ni * grid.step, grid.y0 + nj * grid.step, RV.noiseCell, 330 + S);
        const nd = d + NB[k][2] * (RV.flat + RV.steep * hh * hh + RV.wander * wv * wv * wv);
        if (nd < cost[q]) { cost[q] = nd; prev[q] = c; H.push([nd, q]); }
      }
    }
    const margin = Math.round(RV.margin / grid.step), every = 4, target = Math.round(land * grid.step * grid.step * RV.density), sp = RV.spacing / grid.step;
    const order = [];
    for (let j = margin; j < h - margin; j += every) for (let i = margin; i < w - margin; i += every) { const p = j * w + i; if (e[p] > sea) order.push([e[p] + U.hash(i, j, 300 + S) * 0.08, i, j]); }
    order.sort((a, b) => b[0] - a[0] || a[2] - b[2] || a[1] - b[1]);
    const starts = [];
    for (const [, i, j] of order) { if (starts.length >= target) break; if (starts.every(([a, b]) => Math.hypot(a - i, b - j) > sp)) starts.push([i, j]); }
    const wet = new Uint8Array(N), out = [];
    for (const [i, j] of starts) {
      if (wet[j * w + i]) continue;
      const cells = [];
      for (let c = j * w + i; c !== -1; c = prev[c]) { cells.push(c); if (wet[c]) break; }
      if (cells.length < RV.minCells) continue;
      cells.forEach((c) => (wet[c] = 1));
      const pts = []; for (const c of cells) { const ci = c % w; pts.push(grid.x0 + ci * grid.step, grid.y0 + ((c - ci) / w) * grid.step); }
      out.push(pts);
    }
    return out;
  }
  const cellOf = (grid, x, y) => Math.min(grid.h - 1, Math.max(0, Math.round((y - grid.y0) / grid.step))) * grid.w + Math.min(grid.w - 1, Math.max(0, Math.round((x - grid.x0) / grid.step)));
  const riverCells = (pts, grid) => { const c = []; for (let k = 0; k < pts.length; k += 2) c.push(cellOf(grid, pts[k], pts[k + 1])); return c; };
  function riverMask(rv, grid) {
    const N = grid.w * grid.h, wet = new Uint8Array(N), flow = new Uint16Array(N), at = new Map(), all = rv.map((p) => riverCells(p, grid));
    all.forEach((cells, ri) => {
      const j0 = at.get(cells[cells.length - 1]), own = j0 ? cells.slice(0, -1) : cells;
      own.forEach((c, k) => { flow[c]++; wet[c] = 1; if (!at.has(c)) at.set(c, [ri, k]); });
      // downstream along the river it joins, and on along the rivers that one joins
      for (let j = j0, guard = 0; j && guard++ < all.length;) {
        const L = all[j[0]], last = at.get(L[L.length - 1]), on = last && last[0] !== j[0] ? last : null;
        for (let k = j[1]; k < (on ? L.length - 1 : L.length); k++) flow[L[k]]++;
        j = on;
      }
    });
    return { wet, flow };
  }
  function valleys(e, base, rv, grid, rules) {
    const V = rules.TERRAIN.valley, { w, h } = grid, N = w * h, sea = rules.TERRAIN.sea + 0.5, mask = new Float32Array(N);
    rv.forEach((pts) => riverCells(pts, grid).forEach((c) => (mask[c] = 1)));
    const valley = U.blur(mask, w, h, V.blur, 3);
    let mx = 0; for (let p = 0; p < N; p++) if (valley[p] > mx) mx = valley[p];
    for (let p = 0; p < N; p++) { valley[p] = Math.min(1, valley[p] / (mx * 0.55 || 1)); if (e[p] > sea) e[p] -= V.depth * valley[p] * (0.4 + base[p]); }
    return valley;
  }

  // ---- lakes on the rivers and ponds in the low ground (they do not depend on the nodes, decision E2)
  function lakes(e, rv, grid, rules, base) {
    const T = rules.TERRAIN, LK = T.lake, S = T.seed, sea = T.sea + 0.5, list = [];
    let land = 0; for (let p = 0; p < e.length; p++) if (e[p] > sea) land++;
    const area = land * grid.step * grid.step, rim = 0.28;
    const inGrid = (x, y, r) => x - r > grid.x0 + rim && y - r > grid.y0 + rim && x + r < grid.x0 + grid.w * grid.step - rim && y + r < grid.y0 + grid.h * grid.step - rim;
    const dry = (x, y, R) => { for (let a = 0; a < 8; a++) { const q = cellOf(grid, x + R * Math.cos(a * Math.PI / 4), y + R * Math.sin(a * Math.PI / 4)); if (e[q] <= sea) return false; } return e[cellOf(grid, x, y)] > sea; };
    const cand = [];
    rv.forEach((pts, li) => { const c = riverCells(pts, grid); for (let k = 6; k < c.length - 6; k += 2) cand.push([U.hash(c[k], li, 600 + S), li, k, c]); });
    cand.sort((a, b) => a[0] - b[0]);
    const maxLakes = Math.round(area * LK.perUnit2);
    for (const [, , k, c] of cand) {
      if (list.length >= maxLakes) break;
      const cc = c[k], x = grid.x0 + (cc % grid.w) * grid.step, y = grid.y0 + Math.floor(cc / grid.w) * grid.step;
      const r = LK.r[0] + LK.r[1] * U.hash(cc, 1, 601 + S), stretch = 1.5 + U.hash(cc, 2, 602 + S);
      if (!inGrid(x, y, r * stretch) || !dry(x, y, r * stretch * 1.3) || list.some((l) => Math.hypot(l.x - x, l.y - y) < LK.spacing)) continue;
      const a = c[k - 5], b = c[k + 5];
      list.push({ x, y, r, stretch, ang: Math.atan2(Math.floor(b / grid.w) - Math.floor(a / grid.w), (b % grid.w) - (a % grid.w)) });
    }
    const maxPonds = list.length + Math.round(area * LK.ponds), x1 = grid.w * grid.step, y1 = grid.h * grid.step;
    for (let s = 0; s < 50 * maxPonds && list.length < maxPonds; s++) {
      const x = grid.x0 + U.hash(s, 1, 610 + S) * x1, y = grid.y0 + U.hash(s, 2, 611 + S) * y1, r = LK.pondR[0] + LK.pondR[1] * U.hash(s, 3, 612 + S);
      const p = cellOf(grid, x, y);
      if (base[p] > LK.pondBase || !inGrid(x, y, r * 2) || !dry(x, y, r * 2.5) || list.some((l) => Math.hypot(l.x - x, l.y - y) < LK.pondSpacing)) continue;
      list.push({ x, y, r, stretch: 1.2 + 0.7 * U.hash(s, 5, 614 + S), ang: U.hash(s, 4, 613 + S) * Math.PI });
    }
    for (const l of list) {
      const ca = Math.cos(l.ang), sa = Math.sin(l.ang), q = l.r > 9 / 180 ? 30 : 14; l.pts = [];
      for (let s = 0; s < q; s++) {
        const th = (s / q) * 2 * Math.PI, rr = l.r * (0.7 + 0.55 * U.noise(Math.cos(th) * 40 / 180 + l.x, Math.sin(th) * 40 / 180 + l.y, 27 / 180, 620 + S));
        const u = Math.cos(th) * rr * l.stretch, v = Math.sin(th) * rr;
        l.pts.push([l.x + u * ca - v * sa, l.y + u * sa + v * ca]);
      }
    }
    return list;
  }
  function lakeMask(list, grid) {
    const mask = new Uint8Array(grid.w * grid.h), m = 5 / 180;
    for (const l of list) {
      const ca = Math.cos(l.ang), sa = Math.sin(l.ang), R = l.r * l.stretch + m;
      for (let y = l.y - R; y <= l.y + R; y += grid.step) for (let x = l.x - R; x <= l.x + R; x += grid.step) {
        const dx = x - l.x, dy = y - l.y, u = dx * ca + dy * sa, v = -dx * sa + dy * ca;
        if ((u / (l.r * l.stretch + m)) ** 2 + (v / (l.r + m)) ** 2 <= 1) mask[cellOf(grid, x, y)] = 1;
      }
    }
    return mask;
  }

  const api = { lot, neighbours, assign, relief, height, rivers, riverCells, riverMask, valleys, lakes, lakeMask, cellOf };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.ROADMAP_TERRAIN = api;
})(typeof window !== "undefined" ? window : globalThis);
