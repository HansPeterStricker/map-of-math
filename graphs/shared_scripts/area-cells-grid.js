// The hexagonal grid and the primitives of the layout of cells (shared_scripts/area-cells.js; todo B341, finding M2 of the
// review B295: area-cells.js split in two, the text of the functions unchanged): deterministic random numbers, the disk of
// cells, the numbers of cells per unit (quotas), the transportation problem, components and the simple point test, the
// repair of connectedness, growing regions, balancing, the measures of compactness (kappaTools) and elongation (rhoOf).
// Steps 2 to 4 of the method described in area-cells.js use them; the layout itself, the outlines and the stored form
// stand there.
// Classic script without dependencies (pages are opened over file://); in Node: require("./area-cells-grid.js").
// Loaded before area-cells.js.
(function (root) {
  "use strict";
  const SQ3 = Math.sqrt(3);
  // axial directions in cyclic order: consecutive directions are neighbours of each other
  const DIRS = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]];
  const DV = DIRS.map(([q, r]) => ({ x: q + r / 2, y: (SQ3 / 2) * r }));

  // deterministic random numbers (mulberry32)
  function random(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // hexagonal grid (distance of neighbouring centres 1): exactly the N cells nearest to the centre (a disk; equal
  // distances in a fixed order)
  // aspect (E4, user, 5 November 2026): an ellipse with the axes in the ratio aspect : 1 (wide) and the same area
  // instead of the disk; distance x²/aspect + y²·aspect
  function hexDisk(N, aspect = 1) {
    const R0 = Math.sqrt((N * SQ3) / 2 / Math.PI) + 2;
    const all = [];
    const m = Math.ceil(R0 / (SQ3 / 2)) + 2;
    for (let r = -m; r <= m; r++) for (let q = -2 * m; q <= 2 * m; q++) {
      const x = q + r / 2, y = (SQ3 / 2) * r;
      all.push({ q, r, x, y, d: Math.round((x * x / aspect + y * y * aspect) * 1e6) });
    }
    all.sort((a, b) => a.d - b.d || a.r - b.r || a.q - b.q);
    const cells = all.slice(0, N).sort((a, b) => a.r - b.r || a.q - b.q).map(({ q, r, x, y }) => ({ q, r, x, y })), index = new Map();
    cells.forEach((c, i) => index.set(c.q + "," + c.r, i));
    const R = Math.sqrt(Math.max(...cells.map((c) => c.x * c.x / aspect + c.y * c.y * aspect))) + 0.5;
    const nb = cells.map((c) => DIRS.map(([dq, dr]) => { const i = index.get(c.q + dq + "," + (c.r + dr)); return i === undefined ? -1 : i; }));
    return { cells, nb, R, index };
  }

  // numbers of cells proportional to the weights, at least `min`, sum M (largest remainder)
  function quotas(weights, M, min) {
    const U = weights.length, W = weights.reduce((a, b) => a + b, 0);
    if (min * U > M) throw new Error("too few cells for the minimum per unit");
    const raw = weights.map((w) => (M * w) / W);
    const q = raw.map((x) => Math.max(min, Math.floor(x)));
    let s = q.reduce((a, b) => a + b, 0);
    while (s < M) { let best = -1; for (let i = 0; i < U; i++) if (best < 0 || raw[i] - q[i] > raw[best] - q[best]) best = i; q[best]++; s++; }
    while (s > M) { let best = -1; for (let i = 0; i < U; i++) if (q[i] > min && (best < 0 || raw[i] - q[i] < raw[best] - q[best])) best = i; q[best]--; s--; }
    return q;
  }

  // transportation problem: every cell of `cs` to one target, target t takes exactly cap[t] cells, sum of cost minimal.
  // Greedy start (all pairs by cost), then cancelling negative cycles in the graph of the targets: an edge t -> s has the
  // cheapest change of cost of moving one cell from t to s. Without negative cycle the assignment is optimal.
  function transport(cs, T, cap, cost) {
    const n = cs.length;
    const C = cs.map((c) => { const row = new Float64Array(T); for (let t = 0; t < T; t++) row[t] = cost(c, t); return row; });
    const assign = new Int32Array(n).fill(-1), left = cap.slice();
    const order = [];
    for (let i = 0; i < n; i++) for (let t = 0; t < T; t++) order.push(i * T + t);
    order.sort((a, b) => C[(a / T) | 0][a % T] - C[(b / T) | 0][b % T] || a - b);
    for (const k of order) { const i = (k / T) | 0, t = k % T; if (assign[i] < 0 && left[t] > 0) { assign[i] = t; left[t]--; } }
    const members = Array.from({ length: T }, () => []);
    for (let i = 0; i < n; i++) members[assign[i]].push(i);
    const W = Array.from({ length: T }, () => new Float64Array(T)), A = Array.from({ length: T }, () => new Int32Array(T));
    const row = (t) => {
      for (let s = 0; s < T; s++) {
        let best = Infinity, arg = -1;
        if (s !== t) for (const i of members[t]) { const d = C[i][s] - C[i][t]; if (d < best) { best = d; arg = i; } }
        W[t][s] = best; A[t][s] = arg;
      }
    };
    for (let t = 0; t < T; t++) row(t);
    let cancelled = 0;
    const dist = new Float64Array(T), pred = new Int32Array(T);
    for (; cancelled < 50000; cancelled++) {
      dist.fill(0); pred.fill(-1);
      let x = -1;
      for (let it = 0; it < T; it++) {
        x = -1;
        for (let t = 0; t < T; t++) { const Wt = W[t], dt = dist[t]; for (let s = 0; s < T; s++) if (dt + Wt[s] < dist[s] - 1e-9) { dist[s] = dt + Wt[s]; pred[s] = t; x = s; } }
        if (x < 0) break;
      }
      if (x < 0) break;
      for (let i = 0; i < T; i++) x = pred[x];
      const cyc = [x];
      for (let y = pred[x]; y !== x; y = pred[y]) cyc.push(y);
      cyc.reverse(); // edges cyc[k] -> cyc[k+1]
      let total = 0;
      for (let k = 0; k < cyc.length; k++) total += W[cyc[k]][cyc[(k + 1) % cyc.length]];
      if (!(total < -1e-9)) break;
      const moves = cyc.map((t, k) => [A[t][cyc[(k + 1) % cyc.length]], t, cyc[(k + 1) % cyc.length]]);
      for (const [i, t, s] of moves) { members[t].splice(members[t].indexOf(i), 1); members[s].push(i); assign[i] = s; }
      for (const t of cyc) row(t);
    }
    return { assign, cancelled };
  }

  // components of the cells of every label inside a domain (mask); returns, per label, a list of components (arrays of
  // cells), the largest first
  function components(lab, nb, domain, cellsOf) {
    const seen = new Uint8Array(lab.length), out = new Map();
    for (const [L, list] of cellsOf) {
      const comps = [];
      for (const c of list) {
        if (seen[c]) continue;
        const comp = [c]; seen[c] = 1;
        for (let k = 0; k < comp.length; k++) for (const d of nb[comp[k]]) if (d >= 0 && !seen[d] && domain[d] && lab[d] === L) { seen[d] = 1; comp.push(d); }
        comps.push(comp);
      }
      comps.sort((a, b) => b.length - a.length || Math.min(...a) - Math.min(...b));
      out.set(L, comps);
    }
    return out;
  }
  const cellsByLabel = (lab, domainCells) => {
    const m = new Map();
    for (const c of domainCells) { if (!m.has(lab[c])) m.set(lab[c], []); m.get(lab[c]).push(c); }
    return new Map([...m].sort((a, b) => a[0] - b[0]));
  };
  // removing c from label L keeps the cells of L around c connected: the neighbours with label L form one arc
  function simple(c, L, lab, nb, domain) {
    let runs = 0, all = true;
    const s = nb[c].map((d) => d >= 0 && domain[d] && lab[d] === L);
    for (let k = 0; k < 6; k++) { if (s[k] && !s[(k + 5) % 6]) runs++; if (!s[k]) all = false; }
    return runs === 1 || all;
  }

  // makes every label connected inside the domain; the numbers of cells per label stay the same. A cell c of a side
  // component of label X goes to a neighbouring label Y1, Y1 hands a cell on to Y2 ... and the last one hands a cell
  // next to the main component of X to X (shortest chain in the graph of neighbouring labels).
  // anchors (optional): Map label -> cell; the component containing this cell counts as the main component of the label
  // (instead of the largest one)
  function repair(lab, nb, domainCells, domain, cellsXY, anchors, limit) {
    let rounds = 0;
    for (; rounds < (limit || 20) * domainCells.length; rounds++) {
      const byL = cellsByLabel(lab, domainCells);
      const comps = components(lab, nb, domain, byL);
      if (anchors) for (const [L, cs] of comps) {
        const k = anchors.has(L) ? cs.findIndex((comp) => comp.includes(anchors.get(L))) : -1;
        if (k > 0) cs.unshift(cs.splice(k, 1)[0]);
      }
      let X = -1, S = null;
      for (const [L, cs] of comps) if (cs.length > 1) { const side = cs[cs.length - 1]; if (!S || side.length < S.length) { X = L; S = side; } }
      if (!S) break;
      const main = new Set(comps.get(X)[0]);
      // the cell of the side component nearest to the main component
      const mc = comps.get(X)[0];
      const mx = mc.reduce((a, c) => a + cellsXY[c].x, 0) / mc.length, my = mc.reduce((a, c) => a + cellsXY[c].y, 0) / mc.length;
      // only cells at the border of the side component (with a neighbour of another label in the domain)
      const edge = S.filter((d) => nb[d].some((e) => e >= 0 && domain[e] && lab[e] !== X));
      const c = edge.sort((a, b) => Math.hypot(cellsXY[a].x - mx, cellsXY[a].y - my) - Math.hypot(cellsXY[b].x - mx, cellsXY[b].y - my) || a - b)[0];
      // no cell of the side component touches another label in the domain (the domain itself is split, possible with
      // grids of other shapes, opt.grid): nothing can be handed on; stop (never happens with the disk of the map)
      if (c === undefined) break;
      // graph of neighbouring labels (without X)
      const adj = new Map();
      for (const d of domainCells) for (const e of nb[d]) if (e >= 0 && domain[e] && lab[e] !== lab[d] && lab[d] !== X && lab[e] !== X) {
        if (!adj.has(lab[d])) adj.set(lab[d], new Set());
        adj.get(lab[d]).add(lab[e]);
      }
      const sources = [...new Set(nb[c].filter((d) => d >= 0 && domain[d] && lab[d] !== X).map((d) => lab[d]))].sort((a, b) => a - b);
      const targets = new Set();
      for (const m of main) for (const d of nb[m]) if (d >= 0 && domain[d] && lab[d] !== X) targets.add(lab[d]);
      const prev = new Map(sources.map((s) => [s, null]));
      const queue = sources.slice();
      let end = queue.find((s) => targets.has(s));
      for (let k = 0; end === undefined && k < queue.length; k++) {
        for (const z of [...(adj.get(queue[k]) || [])].sort((a, b) => a - b)) if (!prev.has(z)) {
          prev.set(z, queue[k]); queue.push(z);
          if (targets.has(z)) { end = z; break; }
        }
      }
      const chain = [];
      if (end === undefined) {
        // no chain around X (X separates the other labels): the cell goes to a label next to the main component, which
        // hands a cell next to the main component to X; that label is repaired in a later round
        if (!targets.size) break;
        chain.push([...targets].sort((a, b) => a - b)[0]);
      } else for (let y = end; y !== null; y = prev.get(y)) chain.unshift(y);
      lab[c] = chain[0];
      for (let i = 0; i < chain.length; i++) {
        const Y = chain[i], recv = i + 1 < chain.length ? chain[i + 1] : X;
        const near = (d) => nb[d].some((e) => e >= 0 && domain[e] && (recv === X ? main.has(e) : lab[e] === recv));
        const cand = domainCells.filter((d) => lab[d] === Y && near(d));
        cand.sort((a, b) => (simple(b, Y, lab, nb, domain) - simple(a, Y, lab, nb, domain)) ||
          Math.hypot(cellsXY[a].x - cellsXY[c].x, cellsXY[a].y - cellsXY[c].y) - Math.hypot(cellsXY[b].x - cellsXY[c].x, cellsXY[b].y - cellsXY[c].y) || a - b);
        lab[cand[0]] = recv;
      }
    }
    return rounds;
  }

  // groups grown from seeds (default of stage 1): every group starts at the cell nearest to its hub (the unit with the
  // largest total pair weight; for the logic group set theory) and takes, among the free cells next to it, always the
  // cheapest (cost: squared distance to the nearest unit of the group), all groups together in the order of the cost,
  // until it has its number of cells. A region is connected by construction; it grows along falling costs towards its
  // other units, so a group may become long. Free cells left at the end (enclosed by full groups) go to a neighbouring
  // group; the numbers are then made right by repair() and balance().
  // compact: a free cell is the cheaper the more of its neighbours already belong to the group (cost − compact · number
  // of such neighbours), so that a region grows broad and not as a thin corridor
  // domain (optional mask): only these cells are given out; the others keep the label -2
  function grow(cells, nb, seeds, cap, cost, nearestCell, compact, domain) {
    const M = cells.length, lab = new Int32Array(M).fill(-1), left = cap.slice();
    if (domain) for (let c = 0; c < M; c++) if (!domain[c]) lab[c] = -2;
    const heap = [];
    const less = (a, b) => a[0] < b[0] || (a[0] === b[0] && (a[1] < b[1] || (a[1] === b[1] && a[2] < b[2])));
    const push = (x) => { heap.push(x); let i = heap.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (!less(heap[i], heap[p])) break; [heap[i], heap[p]] = [heap[p], heap[i]]; i = p; } };
    const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < heap.length && less(heap[l], heap[m])) m = l; if (r < heap.length && less(heap[r], heap[m])) m = r; if (m === i) break; [heap[i], heap[m]] = [heap[m], heap[i]]; i = m; } } return top; };
    const taken = new Set();
    for (let c = 0; c < M; c++) if (lab[c] === -2) taken.add(c);
    seeds.forEach((p, g) => { const c = nearestCell(p, taken); taken.add(c); push([-Infinity, c, g]); });
    while (heap.length) {
      const [, c, g] = pop();
      if (lab[c] >= 0 || left[g] <= 0) continue;
      lab[c] = g; left[g]--;
      for (const d of nb[c]) if (d >= 0 && lab[d] === -1) push([cost(cells[d], g) - compact * nb[d].filter((e) => e >= 0 && lab[e] === g).length, d, g]);
    }
    // enclosed free cells: to a neighbouring group, repeatedly
    for (let changed = true; changed;) {
      changed = false;
      for (let c = 0; c < M; c++) if (lab[c] === -1) { const d = nb[c].find((e) => e >= 0 && lab[e] >= 0); if (d !== undefined) { lab[c] = lab[d]; changed = true; } }
    }
    return lab;
  }
  // numbers of cells per label made right: a label with too many cells hands one on along a chain of neighbouring
  // labels to a label with too few (each step a simple cell at the border towards the next label)
  function balance(lab, nb, domainCells, domain, cap, cellsXY) {
    let moves = 0;
    for (let guard = 0; guard < 10 * domainCells.length; guard++) {
      const count = new Map(); domainCells.forEach((c) => count.set(lab[c], (count.get(lab[c]) || 0) + 1));
      const over = [...count.keys()].filter((L) => count.get(L) > cap[L]).sort((a, b) => a - b), under = new Set([...cap.keys()].filter((L) => (count.get(L) || 0) < cap[L]));
      if (!over.length) break;
      const X = over[0];
      const adj = new Map();
      for (const d of domainCells) for (const e of nb[d]) if (e >= 0 && domain[e] && lab[e] !== lab[d]) { if (!adj.has(lab[d])) adj.set(lab[d], new Set()); adj.get(lab[d]).add(lab[e]); }
      const prev = new Map([[X, null]]), queue = [X];
      let end;
      for (let k = 0; end === undefined && k < queue.length; k++) for (const z of [...(adj.get(queue[k]) || [])].sort((a, b) => a - b)) if (!prev.has(z)) { prev.set(z, queue[k]); queue.push(z); if (under.has(z)) { end = z; break; } }
      if (end === undefined) break;
      const chain = []; for (let y = end; y !== null; y = prev.get(y)) chain.unshift(y);
      for (let i = 0; i + 1 < chain.length; i++) {
        const Y = chain[i], Z = chain[i + 1];
        const cand = domainCells.filter((d) => lab[d] === Y && nb[d].some((e) => e >= 0 && domain[e] && lab[e] === Z));
        cand.sort((a, b) => (simple(b, Y, lab, nb, domain) - simple(a, Y, lab, nb, domain)) || a - b);
        lab[cand[0]] = Z; moves++;
      }
    }
    return moves;
  }

  // Convexity of a group on the grid (E2): κ = number of its cells / number of all cells whose centre lies in the convex
  // hull of its cells, as kappaGrid. The hull is taken over the boundary cells; the cells in the hull are counted row by
  // row of the grid. kappa(labels, g, list, extra, skip): `list` are the cells of g, `skip` left out, `extra` added.
  function kappaTools(cells, nb) {
    const rowX = new Map();
    cells.forEach((c) => { if (!rowX.has(c.y)) rowX.set(c.y, []); rowX.get(c.y).push(c.x); });
    rowX.forEach((xs) => xs.sort((p, q) => p - q));
    const rowYs = [...rowX.keys()].sort((p, q) => p - q);
    const countIn = (xs, lo, hi) => { let i = 0, j = xs.length; while (i < j) { const m = (i + j) >> 1; if (xs[m] < lo) i = m + 1; else j = m; } let k = i; j = xs.length; while (k < j) { const m = (k + j) >> 1; if (xs[m] <= hi) k = m + 1; else j = m; } return k - i; };
    const hull = (pts) => {
      const p = pts.slice().sort((a, b) => a.x - b.x || a.y - b.y);
      if (p.length < 3) return p;
      const cr = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
      const lo = [], up = [];
      for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
      for (const q of p.slice().reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
      return lo.slice(0, -1).concat(up.slice(0, -1));
    };
    const inside = (H, q) => { if (H.length < 3) return false; for (let i = 0; i < H.length; i++) { const a = H[i], b = H[(i + 1) % H.length]; if ((b.x - a.x) * (q.y - a.y) - (b.y - a.y) * (q.x - a.x) < -1e-9) return false; } return true; };
    // cells ranked by x, then y: a hull of cells is found by sorting integers instead of comparing objects (speed)
    const order = cells.map((c, i) => i).sort((a, b) => cells[a].x - cells[b].x || cells[a].y - cells[b].y);
    const rank = new Int32Array(cells.length); order.forEach((c, k) => { rank[c] = k; });
    const buf = new Int32Array(cells.length);
    const cr = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
    // hull of the cells whose ranks are in buf[0..m): the vertex cells in order
    const hullRanked = (m) => {
      const ranks = buf.subarray(0, m).sort();
      const p = Array.from(ranks, (k) => order[k]);
      if (p.length < 3) return p;
      const lo = [], up = [];
      for (const q of p) { while (lo.length >= 2 && cr(cells[lo[lo.length - 2]], cells[lo[lo.length - 1]], cells[q]) <= 0) lo.pop(); lo.push(q); }
      for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cr(cells[up[up.length - 2]], cells[up[up.length - 1]], cells[q]) <= 0) up.pop(); up.push(q); }
      return lo.slice(0, -1).concat(up.slice(0, -1));
    };
    // hull of group g: { verts: Set of vertex cells, poly: their points } (the hull of all cells is the hull of the boundary)
    const hullOfGroup = (labArr, g, list) => {
      let m = 0;
      for (const c of list) { const nc = nb[c]; for (let k = 0; k < 6; k++) { const d = nc[k]; if (d < 0 || labArr[d] !== g) { buf[m++] = rank[c]; break; } } }
      const hv = hullRanked(m);
      return { verts: new Set(hv), poly: hv.map((c) => cells[c]) };
    };
    const kappa = (labArr, g, list, extra, skip) => {
      let cnt = 0, m = 0;
      const visit = (c) => {
        cnt++;
        const nc = nb[c];
        for (let k = 0; k < 6; k++) { const d = nc[k]; if (d < 0 || labArr[d] !== g) { buf[m++] = rank[c]; return; } }
      };
      for (const c of list) if (c !== skip) visit(c);
      if (extra >= 0) visit(extra);
      const H = hullRanked(m).map((c) => cells[c]);
      if (H.length < 3) return 1;
      const y0 = Math.min(...H.map((p) => p.y)) - 1e-9, y1 = Math.max(...H.map((p) => p.y)) + 1e-9;
      let n = 0;
      for (const y of rowYs) {
        if (y < y0 || y > y1) continue;
        let lo = Infinity, hi = -Infinity;
        for (let i = 0; i < H.length; i++) {
          const p = H[i], q = H[(i + 1) % H.length];
          if ((p.y - y) * (q.y - y) > 1e-12) continue;
          if (Math.abs(q.y - p.y) < 1e-12) { lo = Math.min(lo, p.x, q.x); hi = Math.max(hi, p.x, q.x); continue; }
          const x = p.x + ((y - p.y) / (q.y - p.y)) * (q.x - p.x);
          lo = Math.min(lo, x); hi = Math.max(hi, x);
        }
        if (lo <= hi) n += countIn(rowX.get(y), lo - 1e-9, hi + 1e-9);
      }
      return n ? cnt / n : 1;
    };
    return { kappa, hull, inside, hullOfGroup };
  }

  // aspect ratio from moments
  function rhoOf(m) {
    if (m.n < 2) return 1;
    const mx = m.sx / m.n, my = m.sy / m.n;
    const a = m.sxx / m.n - mx * mx, b = m.syy / m.n - my * my, c = m.sxy / m.n - mx * my;
    const h = Math.sqrt(((a - b) * (a - b)) / 4 + c * c), l1 = (a + b) / 2 + h, l2 = (a + b) / 2 - h;
    return l2 <= 1e-12 ? Infinity : Math.sqrt(l1 / l2);
  }

  const api = { SQ3, DIRS, DV, random, hexDisk, quotas, transport, components, cellsByLabel, simple, repair, grow, balance, kappaTools, rhoOf };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.AREA_CELLS_GRID = api;
})(typeof window !== "undefined" ? window : this);
