// Variety of the outlines of the areas (todo B546; user, 19 November 2026: "Können wir den Gebietsformen nicht ein
// bisschen mehr Varianz verleihen, entweder regelbasiert oder durch Zufall (aber reproduzierbar)?"; todo B546.10: the choices
// "random" and "stretched + random" of "Area outlines" in area-experiments.js, on hold since todo B573). Applied to a labelled hexagonal grid after
// the convex or stretched layout of area-chrono-layout.js; it only swaps border cells in pairs between two labels, so that
// the numbers of cells stay:
//   rule 2  irregular borders: random swaps of border cells with a fixed seed (mulberry32 of area-cells-grid.js), as many as
//           o.randomShare (0.3) of the border cells; with the share 0.6 the next swap continues at the cell moved last
//           (capes and bays of several cells), the partner cell lies at least 2.5 cell spacings away. A swap may lower the
//           weighted border length F = Σ w(u, v) · (shared edges of u and v) by at most o.tolerance (default 0.5); the
//           weight w(u, v) = log(closeness + 0.05) minus the median of this value over the neighbouring pairs at the start,
//           cut to ±3, so that chance does not much shorten the borders to close neighbours.
// Every swap keeps both labels connected and without holes (simple point test of area-cells-grid.js, for the removal and
// for the addition), and, with o.groupOf, the groups as well. Limits of a label with at least three cells after a swap:
// κ ≥ o.kappaMin (0.85) and ρ ≤ o.rhoMax (3), or not worse than before. A moved cell keeps at least two neighbours of its
// new label (no spikes one cell wide). The same input gives the same result.
//   varyOutlines(cells, nb, lab, k, S, opt) -> { swaps2, border, restored, before, after } (lab, an Int32Array, is changed
//                                               in place; before/after as borderPairs)
//   borderPairs(nb, lab, k, S) -> { pairs: [{ u, v, len, s }], spearman } (shared edges and closeness of neighbouring labels)
// Classic script; in Node require("./area-outline-variety.js"), in the browser window.AREA_OUTLINE_VARIETY.
(function (root) {
  "use strict";
  const inNode = typeof module !== "undefined" && module.exports;
  const GRID = inNode ? require("./area-cells-grid.js") : root.AREA_CELLS_GRID;
  const { random, simple, kappaTools, rhoOf, components, cellsByLabel } = GRID;
  const EPS = 0.05;

  // ranks with mean ranks for ties, Spearman's rank correlation
  function ranks(xs) {
    const idx = xs.map((x, i) => i).sort((i, j) => xs[i] - xs[j] || i - j), r = new Array(xs.length);
    for (let a = 0; a < idx.length;) {
      let m = a;
      while (m + 1 < idx.length && xs[idx[m + 1]] === xs[idx[a]]) m++;
      for (let t = a; t <= m; t++) r[idx[t]] = (a + m) / 2;
      a = m + 1;
    }
    return r;
  }
  function spearman(xs, ys) {
    const n = xs.length;
    if (n < 3) return NaN;
    const a = ranks(xs), b = ranks(ys), ma = (n - 1) / 2;
    let sab = 0, saa = 0, sbb = 0;
    for (let i = 0; i < n; i++) { sab += (a[i] - ma) * (b[i] - ma); saa += (a[i] - ma) ** 2; sbb += (b[i] - ma) ** 2; }
    return saa && sbb ? sab / Math.sqrt(saa * sbb) : NaN;
  }

  // shared edges of every pair of neighbouring labels, and the rank correlation of closeness and shared edges over them
  function borderPairs(nb, lab, k, S) {
    const B = new Map();
    for (let c = 0; c < lab.length; c++) for (const d of nb[c]) {
      if (d <= c || lab[d] === lab[c]) continue;
      const u = Math.min(lab[c], lab[d]), v = Math.max(lab[c], lab[d]), key = u * k + v;
      B.set(key, (B.get(key) || 0) + 1);
    }
    const pairs = [...B].sort((p, q) => p[0] - q[0]).map(([key, len]) => { const u = Math.floor(key / k), v = key % k; return { u, v, len, s: (S[u] && S[u][v]) || 0 }; });
    return { pairs, spearman: spearman(pairs.map((p) => p.s), pairs.map((p) => p.len)) };
  }

  // weights of the pairs of labels: log of the closeness, centred on the median over the neighbouring pairs, cut to ±3
  function weights(pairs, k, S) {
    const lw = (u, v) => Math.log(((S[u] && S[u][v]) || 0) + EPS);
    const ls = pairs.map((p) => lw(p.u, p.v)).sort((x, y) => x - y);
    const med = ls.length ? (ls.length % 2 ? ls[(ls.length - 1) / 2] : (ls[ls.length / 2 - 1] + ls[ls.length / 2]) / 2) : 0;
    return [...Array(k)].map((_, u) => Float64Array.from({ length: k }, (x, v) => (u === v ? 0 : Math.max(-3, Math.min(3, lw(u, v) - med)))));
  }

  function varyOutlines(cells, nb, lab, k, S, o = {}) {
    const M = cells.length, full = new Uint8Array(M).fill(1), kt = kappaTools(cells, nb);
    const kMin = o.kappaMin || 0.85, rMax = o.rhoMax || 3;
    const tol = o.tolerance == null ? 0.5 : o.tolerance, gOf = o.groupOf || null;
    const grp = gOf ? Int32Array.from(lab, (l) => gOf[l]) : null;
    const before = borderPairs(nb, lab, k, S), W = weights(before.pairs, k, S), backup = Int32Array.from(lab);
    const isBorder = (c) => nb[c].some((d) => d >= 0 && lab[d] !== lab[c]);
    let border = 0; for (let c = 0; c < M; c++) if (isBorder(c)) border++;
    // moments of every label (ρ) and its cells (κ)
    const mom = [...Array(k)].map(() => ({ n: 0, sx: 0, sy: 0, sxx: 0, syy: 0, sxy: 0 }));
    const add = (m, c, f) => { const p = cells[c]; m.n += f; m.sx += f * p.x; m.sy += f * p.y; m.sxx += f * p.x * p.x; m.syy += f * p.y * p.y; m.sxy += f * p.x * p.y; };
    for (let c = 0; c < M; c++) add(mom[lab[c]], c, 1);
    const kappa = (g) => { const list = []; for (let c = 0; c < M; c++) if (lab[c] === g) list.push(c); return kt.kappa(lab, g, list, -1, -1); };
    const has = (arr, c, L, not) => nb[c].some((d) => d >= 0 && d !== not && arr[d] === L);
    // a moved cell keeps at least o.minSame (default 2) neighbours of its new label: no spikes one cell wide
    const minSame = o.minSame == null ? 2 : o.minSame, same = (arr, c, L) => nb[c].filter((d) => d >= 0 && arr[d] === L).length;
    // the change of F if cell c takes the label `to`
    const delta = (c, to) => { let s = 0; const from = lab[c]; for (const d of nb[c]) if (d >= 0) s += W[to][lab[d]] - W[from][lab[d]]; return s; };
    // one label array: a leaves L1 for L2, b leaves L2 for L1; both stay connected and without holes
    const topoOk = (arr, a, b, L1, L2) => {
      if (L1 === L2) return true;
      if (!simple(a, L1, arr, nb, full) || !has(arr, a, L2, b)) return false;
      arr[a] = L2;
      let good = simple(a, L2, arr, nb, full) && simple(b, L2, arr, nb, full) && has(arr, b, L1, a) && same(arr, a, L2) >= minSame;
      if (good) { arr[b] = L1; good = simple(b, L1, arr, nb, full) && same(arr, b, L1) >= minSame; arr[b] = L2; }
      arr[a] = L1;
      return good;
    };
    // tries the swap; returns its gain and keeps it, or null (nothing changed)
    const trySwap = (a, b, kLim, rLim, minGain) => {
      const u = lab[a], v = lab[b];
      if (a === b || u === v) return null;
      if (!topoOk(lab, a, b, u, v)) return null;
      if (grp && !topoOk(grp, a, b, grp[a], grp[b])) return null;
      let gain = delta(a, v); lab[a] = v; gain += delta(b, u); lab[a] = u;
      if (!(gain > minGain)) return null;
      const mu = Object.assign({}, mom[u]), mv = Object.assign({}, mom[v]);
      add(mu, a, -1); add(mu, b, 1); add(mv, b, -1); add(mv, a, 1);
      const shapeOk = (m0, m1) => m1.n < 3 || rhoOf(m1) <= rLim + 1e-9 || rhoOf(m1) <= rhoOf(m0) + 1e-9;
      if (!shapeOk(mom[u], mu) || !shapeOk(mom[v], mv)) return null;
      const ku = mu.n >= 3 ? kappa(u) : 1, kv = mv.n >= 3 ? kappa(v) : 1;
      lab[a] = v; lab[b] = u;
      const ku2 = mu.n >= 3 ? kappa(u) : 1, kv2 = mv.n >= 3 ? kappa(v) : 1;
      if ((ku2 >= kLim - 1e-9 || ku2 >= ku - 1e-9) && (kv2 >= kLim - 1e-9 || kv2 >= kv - 1e-9)) {
        mom[u] = mu; mom[v] = mv;
        if (grp) { const g = grp[a]; grp[a] = grp[b]; grp[b] = g; }
        return gain;
      }
      lab[a] = u; lab[b] = v;
      return null;
    };

    // rule 2: random swaps of border cells with a fixed seed
    const rnd = random(o.seed == null ? 546 : o.seed);
    const target = Math.round((o.randomShare == null ? 0.3 : o.randomShare) * border);
    let swaps2 = 0, last = null;
    const pick = (L) => L[Math.floor(rnd() * L.length)];
    for (let tries = 0; swaps2 < target && tries < 30 * target; tries++) {
      let a, v;
      if (last && rnd() < 0.6) {
        // continue the cape: a neighbour of the cell moved last that still has its old label goes the same way
        const L = nb[last.c].filter((d) => d >= 0 && lab[d] === last.from);
        if (!L.length) { last = null; continue; }
        a = pick(L); v = last.to;
      } else {
        a = Math.floor(rnd() * M);
        if (!isBorder(a)) continue;
        const ls2 = [...new Set(nb[a].filter((d) => d >= 0 && lab[d] !== lab[a]).map((d) => lab[d]))].sort((x, y) => x - y);
        v = pick(ls2);
      }
      const u = lab[a], far = [];
      for (let c = 0; c < M; c++) if (lab[c] === v && has(lab, c, u, a) && (cells[c].x - cells[a].x) ** 2 + (cells[c].y - cells[a].y) ** 2 > 6.5) far.push(c);
      if (!far.length) { last = null; continue; }
      const b = pick(far);
      if (trySwap(a, b, kMin, rMax, -tol) != null) { swaps2++; last = { c: a, from: u, to: v }; }
      else last = null;
    }

    // safety: every label (and group) in one piece, else the input is restored
    const pieces = (arr) => { const comps = components(arr, nb, full, cellsByLabel(arr, [...Array(M).keys()])); let bad = 0; comps.forEach((cs) => { if (cs.length !== 1) bad++; }); return bad; };
    let restored = false;
    if (pieces(lab) || (grp && pieces(grp))) { lab.set ? lab.set(backup) : backup.forEach((x, c) => { lab[c] = x; }); restored = true; }
    return { swaps2, border, restored, before, after: borderPairs(nb, lab, k, S) };
  }

  const api = { varyOutlines, borderPairs, weights, spearman };
  if (inNode) module.exports = api;
  else root.AREA_OUTLINE_VARIETY = api;
})(typeof window !== "undefined" ? window : this);
