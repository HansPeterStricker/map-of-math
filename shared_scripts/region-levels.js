// The levels of neighbouring regions (todo B1152; user, 11 December 2026: "Stelle sicher, dass aneinander angrenzende Gebiete
// bzw. Teilgebiete immer hinreichend verschiedene Farben haben"): n regions, their neighbours, m levels of one colour (a
// lightness or an opacity, ordered); each region gets a level so that the smallest difference of levels between two
// neighbours is as large as possible, and among such assignments the levels are used evenly. The one rule for the tones of
// the areas on the map (areaTones of area-geometry.js) and for the shades of the subareas of an area (classShades).
//
//   window.REGION_LEVELS = { assign(n, nb, m) → [level 0 … m-1 per region], spread(n, nb, lo, hi, mMax) → [value per region],
//                            neighboursOfCells(cells nb, label) → [Set] }
//   spread: the values lo … hi of one colour (the range stays as it is); with m = 2 … mMax evenly spaced levels the
//   assignment whose smallest difference of values between neighbours is largest, found by search (fewer levels give larger
//   steps when the neighbours allow it; ties: more levels).
//   nb: per region a Set (or array) of the indices of its neighbours. Pure, the same input gives the same result.
//
// The assignment: the regions in the order of DSATUR (most differently levelled neighbours first, then most neighbours, then
// index), each takes the level whose smallest difference to its neighbours already levelled is largest (ties: the level used
// least, then the lowest); then a few rounds of improvement, each region moving to a better level while that raises its own
// smallest difference without lowering that of a neighbour below the minimum reached.
(function (root) {
  "use strict";
  function assign(n, nb, m) {
    const N = [...Array(n)].map((_, i) => [...new Set(nb[i] || [])].filter((j) => j !== i && j >= 0 && j < n));
    const lv = new Array(n).fill(-1), used = new Array(m).fill(0);
    if (m <= 1) return lv.fill(0);
    const gap = (i, t) => { let d = Infinity; N[i].forEach((j) => { if (lv[j] >= 0) d = Math.min(d, Math.abs(lv[j] - t)); }); return d; };
    const best = (i) => {
      let b = 0, bd = -1;
      for (let t = 0; t < m; t++) { const d = gap(i, t); if (d > bd || (d === bd && used[t] < used[b])) { bd = d; b = t; } }
      return b;
    };
    for (let k = 0; k < n; k++) {
      let pick = -1, ps = -1, pd = -1;
      for (let i = 0; i < n; i++) {
        if (lv[i] >= 0) continue;
        const sat = new Set(N[i].filter((j) => lv[j] >= 0).map((j) => lv[j])).size;
        if (sat > ps || (sat === ps && N[i].length > pd)) { pick = i; ps = sat; pd = N[i].length; }
      }
      lv[pick] = best(pick);
      used[lv[pick]]++;
    }
    // improvement: raise the smallest difference of the worst regions
    for (let round = 0; round < 20; round++) {
      let moved = false;
      for (let i = 0; i < n; i++) {
        const own = gap(i, lv[i]);
        if (!isFinite(own)) continue;
        for (let t = 0; t < m; t++) {
          if (t === lv[i]) continue;
          const d = gap(i, t);
          if (d > own) { used[lv[i]]--; lv[i] = t; used[t]++; moved = true; break; }
        }
      }
      if (!moved) break;
    }
    return lv;
  }
  // the neighbours of labelled regions from a grid of cells: cellNb per cell the indices of its neighbour cells (−1 none),
  // label per cell the region (−1 none)
  function neighboursOfCells(cellNb, label, n) {
    const out = [...Array(n)].map(() => new Set());
    cellNb.forEach((list, i) => list.forEach((d) => { if (d < 0) return; const a = label[i], b = label[d]; if (a >= 0 && b >= 0 && a !== b) { out[a].add(b); out[b].add(a); } }));
    return out;
  }
  // a level for every region with a difference of at least d between neighbours, by search (DSATUR order, the levels used
  // least first), at most limit steps; null if none was found
  function search(N, m, d, limit) {
    const n = N.length, lv = new Array(n).fill(-1), used = new Array(m).fill(0);
    let steps = 0;
    const ok = (i, t) => N[i].every((j) => lv[j] < 0 || Math.abs(lv[j] - t) >= d);
    const next = () => {
      let pick = -1, best = -1, deg = -1;
      for (let i = 0; i < n; i++) {
        if (lv[i] >= 0) continue;
        let free = 0;
        for (let t = 0; t < m; t++) if (ok(i, t)) free++;
        const tight = m - free;
        if (tight > best || (tight === best && N[i].length > deg)) { pick = i; best = tight; deg = N[i].length; }
      }
      return pick;
    };
    const go = () => {
      const i = next();
      if (i < 0) return true;
      if (++steps > limit) return false;
      const order = [...Array(m).keys()].sort((x, y) => used[x] - used[y] || x - y);
      for (const t of order) {
        if (!ok(i, t)) continue;
        lv[i] = t; used[t]++;
        if (go()) return true;
        lv[i] = -1; used[t]--;
        if (steps > limit) return false;
      }
      return false;
    };
    return go() ? lv : null;
  }
  // after the smallest difference d is reached: as few neighbours as possible with a small difference. Each region in turn
  // takes the level (keeping every difference at least d) with the smallest sum of 1 / difference² over its neighbours,
  // until no region improves.
  function improve(N, lv, m, d) {
    const cost = (i, t) => N[i].reduce((c, j) => { const x = Math.abs(lv[j] - t); return c + (x < d ? Infinity : 1 / (x * x)); }, 0);
    for (let round = 0; round < 50; round++) {
      let moved = false;
      for (let i = 0; i < N.length; i++) {
        let best = lv[i], bc = cost(i, lv[i]);
        for (let t = 0; t < m; t++) { const c = cost(i, t); if (c < bc - 1e-12) { bc = c; best = t; } }
        if (best !== lv[i]) { lv[i] = best; moved = true; }
      }
      if (!moved) break;
    }
    return lv;
  }
  // spread: the pairs (m levels, smallest difference d) by the step of value they give, largest first (ties: more levels);
  // the first found by search wins; the greedy assign as the last resort
  function spread(n, nb, lo, hi, mMax) {
    const N = [...Array(n)].map((_, i) => [...new Set(nb[i] || [])].filter((j) => j !== i && j >= 0 && j < n));
    const M = Math.max(2, mMax), cand = [];
    for (let m = 2; m <= M; m++) for (let d = 1; d < m; d++) cand.push({ m, d, score: (d * (hi - lo)) / (m - 1) });
    cand.sort((x, y) => y.score - x.score || y.m - x.m);
    for (const c of cand) {
      const lv = search(N, c.m, c.d, 20000);
      if (lv) return improve(N, lv, c.m, c.d).map((t) => lo + (t * (hi - lo)) / (c.m - 1));
    }
    const lv = assign(n, N, M);
    return lv.map((t) => lo + (t * (hi - lo)) / (M - 1));
  }
  const API = { assign, spread, neighboursOfCells };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  else root.REGION_LEVELS = API;
})(typeof window !== "undefined" ? window : globalThis);
