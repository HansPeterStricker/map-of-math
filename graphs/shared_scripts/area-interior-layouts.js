// Layouts of the inside of an area (todo B101, 5 November 2026; until then skizzen/zoom-layouts-core.js), laid out in two
// ways, without drawing, so that the page and the Node script tests/make-area-interiors-map.js use the same code.
//   A · Levels: the layout of today (shared_scripts/area-interiors.js, sectors per MSC class, rings by level),
//      stretched horizontally by 1.7 as in shared_scripts/area-zoom.js (without its rotation).
//   B · Map-like: the method of the map one level deeper (shared_scripts/area-cells.js, as layout E2 of areas.html):
//      frame any polygon (the ellipse 1.7 : 1, or the smoothed outline of the area on the map), the hexagonal grid cut
//      to it (polygonGrid); groups = MSC classes of the area (sectors of the reference page; classes with fewer than 4
//      nodes go to "Smaller classes", counted over concepts and theorems together, so the classes are the same in every
//      view); units = the own nodes, pairs = the edges between them (uses, isA; premises of the standard proof; concepts
//      of the statements), weight 1 each; κ ≥ 0.8. Computed once for the view "both"; the views concepts and theorems
//      show only their nodes of it (user, 5 November 2026). Option "depth pull": deep nodes start a little further out.
//   C · Map grid: as B, but on the grid of the map (hexDisk of area-cells.js) in the ellipse 1.7 : 1 (opt.hexDisk).
// Classic script without dependencies; in the browser window.ZOOM_LAYOUTS, in Node require("./area-interior-layouts.js").
(function (root) {
  "use strict";
  const TAU = 2 * Math.PI, ASPECT = 1.7, MIN_CLASS = 4;

  // sectors of the reference page: angles from their paths (M p0 L p1 A … p2 L p3 A …: p0, p3 inner corners)
  function sectorsOf(I) {
    return I.sectors.map(([d, colour, name], i) => {
      const nums = d.match(/-?\d+(?:\.\d+)?/g).map(Number);
      const p0 = [nums[0], nums[1]], p3 = [nums[11], nums[12]];
      return { i, name, colour, a0: Math.atan2(p0[1], p0[0]), a1: Math.atan2(p3[1], p3[0]) };
    });
  }
  // the sector of a node: its fill colour (the colour of its class), else its angle (as area-zoom.js), else the first
  function sectorIndex(secs, n) {
    const byColour = secs.filter((s) => s.colour === n[5]);
    if (byColour.length === 1) return byColour[0].i;
    const x = n[1], y = n[2];
    if (Math.hypot(x, y) < 1e-6) return byColour.length ? byColour[0].i : 0;
    const a = Math.atan2(y, x);
    let best = 0, bd = Infinity;
    secs.forEach((s) => {
      const w = (((s.a1 - s.a0) % TAU) + TAU) % TAU, rel = (((a - s.a0) % TAU) + TAU) % TAU;
      const d = rel <= w ? 0 : Math.min(rel - w, TAU - rel);
      if (d < bd) { bd = d; best = s.i; }
    });
    return best;
  }

  // The view of one folder: nodes (own concepts and/or theorems of the reference picture), classes, edges, depth.
  //   I: entry of AREA_INTERIORS; C, T: concept and theorem data of the folder; view: concepts | theorems | both
  function buildView(I, C, T, view) {
    const secs = sectorsOf(I);
    const isT = (id) => id.startsWith("t.");
    // bi: index of the node in the view "both" (= in I.nodes), where layout B is computed once for all three views
    const nodes = I.nodes.map((n, bi) => ({ n, bi })).filter(({ n }) => (view === "both" ? true : view === "theorems" ? isT(n[0]) : !isT(n[0]))).map(({ n, bi }) => ({
      id: n[0], name: n[6], shape: n[4], refFill: n[5], ax: n[1], ay: n[2], ar: n[3], sec: sectorIndex(secs, n), bi,
    }));
    // kind of each node (kind of the concept or theorem in the data: objekt, eigenschaft, …; theorem, lemma, conjecture, …)
    const kindC = new Map((C.concepts || []).map((c) => [c.id, c.kind])), kindT = new Map((T.theorems || []).map((t) => [t.id, t.kind]));
    nodes.forEach((n) => { n.kind = (isT(n.id) ? kindT.get(n.id.slice(2)) : kindC.get(n.id)) || (isT(n.id) ? "theorem" : "objekt"); });
    const index = new Map(nodes.map((n, i) => [n.id, i]));
    const cById = new Map((C.concepts || []).map((c) => [c.id, c])), tById = new Map((T.theorems || []).map((t) => [t.id, t]));
    // edges: [from (used), to (user), kind]; one per pair of nodes
    const edges = [], seen = new Set();
    const add = (from, to, kind) => {
      const a = index.get(from), b = index.get(to);
      if (a === undefined || b === undefined || a === b) return;
      const k = Math.min(a, b) + "," + Math.max(a, b);
      if (seen.has(k)) return;
      seen.add(k); edges.push([a, b, kind]);
    };
    const used = new Map(nodes.map((n) => [n.id, []])); // id -> ids it is built on (for the depth)
    nodes.forEach((n) => {
      if (isT(n.id)) {
        const t = tById.get(n.id.slice(2));
        if (!t) return;
        (((t.proofs || [])[0] || {}).premises || []).forEach((p) => { if (index.has("t." + p)) { add("t." + p, n.id, "proof"); used.get(n.id).push("t." + p); } });
        if (view === "both") (t.concepts || []).forEach((c) => { if (index.has(c)) { add(c, n.id, "statement"); used.get(n.id).push(c); } });
      } else {
        const c = cById.get(n.id);
        if (!c) return; // shared node of another folder (e.g. ent:integer in set theory): its definition lives there
        [].concat(c.uses || [], c.isA || []).forEach((u) => { if (index.has(u)) { add(u, n.id, "def"); used.get(n.id).push(u); } });
        // the theorems that make the definition well-defined (field wellDefinedBy, todo B377.7, plan task 9) count as used in
        // the view "both", in the folder itself; a theorem that names the concept in its statement is left out (it speaks of
        // its object; graphs/DATENMODELL.md 2.1)
        if (view === "both") (Array.isArray(c.wellDefinedBy) ? c.wellDefinedBy : []).forEach((w) => {
          const t = w && typeof w.theorem === "string" && !w.theorem.includes(":") ? tById.get(w.theorem) : null;
          if (t && index.has("t." + w.theorem) && !(t.concepts || []).includes(c.id)) { add("t." + w.theorem, n.id, "def"); used.get(n.id).push("t." + w.theorem); }
        });
      }
    });
    // logical depth inside the view: 1 + the largest depth of the own nodes used (1 if none); cycles cut
    const depth = new Map(), busy = new Set();
    const dep = (id) => {
      if (depth.has(id)) return depth.get(id);
      if (busy.has(id)) return 0;
      busy.add(id);
      let d = 1;
      used.get(id).forEach((u) => { d = Math.max(d, 1 + dep(u)); });
      busy.delete(id); depth.set(id, d);
      return d;
    };
    nodes.forEach((n) => { n.depth = dep(n.id); });
    // classes: the sectors of the reference picture; a sector with fewer than MIN_CLASS nodes goes to "Smaller classes"
    // (as the concept graph does). Counted over all nodes (view "both"), so that the classes are the same in every view
    // (user, 5 November 2026)
    const count = secs.map(() => 0);
    I.nodes.forEach((n) => { count[sectorIndex(secs, n)]++; });
    const smallName = /^Smaller classes|^Other classes/i;
    const classes = [], classOfSec = new Map();
    let small = null;
    secs.forEach((s) => {
      if (!count[s.i]) return;
      if (count[s.i] < MIN_CLASS || smallName.test(s.name)) {
        if (!small) { small = { key: "small", name: "Smaller classes", members: [], order: s.i }; classes.push(small); }
        small.members.push(s.name);
        classOfSec.set(s.i, small);
      } else {
        const c = { key: "s" + s.i, name: s.name, members: [s.name], order: s.i };
        classes.push(c); classOfSec.set(s.i, c);
      }
    });
    classes.forEach((c, i) => { c.index = i; c.count = 0; c.total = 0; });
    I.nodes.forEach((n) => { classes[classOfSec.get(sectorIndex(secs, n)).index].total++; });
    nodes.forEach((n) => { n.cls = classOfSec.get(n.sec).index; classes[n.cls].count++; });
    const deg = nodes.map(() => 0);
    edges.forEach(([a, b]) => { deg[a]++; deg[b]++; });
    nodes.forEach((n, i) => { n.deg = deg[i]; });
    const secAng = secs.map((s) => ({ a0: s.a0, a1: s.a1, cls: classOfSec.has(s.i) ? classOfSec.get(s.i).index : -1 }));
    return { nodes, edges, classes, secAng, R: I.R, maxDepth: Math.max(1, ...nodes.map((n) => n.depth)) };
  }

  // ------------------------------------------------------------ frames (closed polygons [{x, y}], centre 0)
  // ellipse with the axes a and b as a polygon (the frame of areas.html is the special case a : b = 1.7 : 1)
  function ellipse(a, b, n = 160) {
    return [...Array(n)].map((_, i) => { const t = (i * TAU) / n; return { x: a * Math.cos(t), y: b * Math.sin(t) }; });
  }
  const polyArea = (P) => { let s = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; s += p.x * q.y - q.x * p.y; }); return s / 2; };
  const polyCentroid = (P) => {
    let a = 0, x = 0, y = 0;
    P.forEach((p, i) => { const q = P[(i + 1) % P.length], c = p.x * q.y - q.x * p.y; a += c; x += (p.x + q.x) * c; y += (p.y + q.y) * c; });
    return { x: x / (3 * a), y: y / (3 * a) };
  };
  // point in polygon (even–odd), distance of a point to the outline
  function inside(P, x, y) {
    let c = false;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
      const a = P[i], b = P[j];
      if ((a.y > y) !== (b.y > y) && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) c = !c;
    }
    return c;
  }
  function edgeDist(P, x, y) {
    let best = Infinity;
    P.forEach((a, i) => {
      const b = P[(i + 1) % P.length], dx = b.x - a.x, dy = b.y - a.y, t = Math.max(0, Math.min(1, ((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy || 1)));
      best = Math.min(best, Math.hypot(x - a.x - t * dx, y - a.y - t * dy));
    });
    return best;
  }
  // distance from the centre 0 to the outline in the direction phi (the farthest crossing, so that non-star shapes are
  // covered)
  function rayDist(P, phi) {
    const ux = Math.cos(phi), uy = Math.sin(phi);
    let best = 0;
    P.forEach((a, i) => {
      const b = P[(i + 1) % P.length], ex = b.x - a.x, ey = b.y - a.y, den = ux * ey - uy * ex;
      if (Math.abs(den) < 1e-12) return;
      const t = (a.x * ey - a.y * ex) / den, s = (a.x * uy - a.y * ux) / den;
      if (t > 0 && s >= 0 && s <= 1) best = Math.max(best, t);
    });
    return best;
  }
  const diameter = (P) => { let d = 0; for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) d = Math.max(d, Math.hypot(P[i].x - P[j].x, P[i].y - P[j].y)); return d; };

  // hexagonal grid (distance of neighbouring centres 1) cut to the polygon P0 (any units; moved so that its centroid is
  // 0, and scaled): exactly N cells, connected. The polygon is enlarged step by step until enough lattice points lie
  // inside; then the cells nearest to the outline are dropped until N remain. Returns the grid for area-cells.js
  // (cells with q, r, x, y; nb in the order of its directions; R) and the polygon in cell units (frame).
  const DIRS = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]], SQ3 = Math.sqrt(3);
  function polygonGrid(P0, N) {
    const c = polyCentroid(P0), P1 = P0.map((p) => ({ x: p.x - c.x, y: p.y - c.y }));
    let s = Math.sqrt((N * SQ3) / 2 / Math.abs(polyArea(P1)));
    for (let guard = 0; guard < 300; guard++, s *= 1.01) {
      const P = P1.map((p) => ({ x: p.x * s, y: p.y * s }));
      const xs = P.map((p) => p.x), ys = P.map((p) => p.y);
      const r0 = Math.floor(Math.min(...ys) / (SQ3 / 2)) - 1, r1 = Math.ceil(Math.max(...ys) / (SQ3 / 2)) + 1;
      let list = [];
      for (let r = r0; r <= r1; r++) {
        const y = (SQ3 / 2) * r;
        for (let q = Math.floor(Math.min(...xs) - r / 2) - 1; q <= Math.ceil(Math.max(...xs) - r / 2) + 1; q++) {
          const x = q + r / 2;
          if (inside(P, x, y)) list.push({ q, r, d: edgeDist(P, x, y) });
        }
      }
      if (list.length < N) continue;
      // drop the cells nearest to the outline (ties: fixed order)
      list.sort((a, b) => b.d - a.d || a.r - b.r || a.q - b.q);
      list = list.slice(0, N);
      const grid = gridOf(list.map(({ q, r }) => [q, r]));
      // connected? (a thin neck may be cut off when cells are dropped)
      const seen = new Uint8Array(N), st = [0];
      let k = 1; seen[0] = 1;
      while (st.length) { const i = st.pop(); for (const j of grid.nb[i]) if (j >= 0 && !seen[j]) { seen[j] = 1; k++; st.push(j); } }
      if (k < N) continue;
      return Object.assign(grid, { frame: P });
    }
    throw new Error("polygonGrid: no connected grid");
  }
  // grid from axial coordinates [[q, r], …] (also from the data file); cells sorted by r, q
  function gridOf(qr) {
    const cells = qr.map(([q, r]) => ({ q, r, x: q + r / 2, y: (SQ3 / 2) * r })).sort((a, b) => a.r - b.r || a.q - b.q);
    const index = new Map(cells.map((c, i) => [c.q + "," + c.r, i]));
    const nb = cells.map((c) => DIRS.map(([dq, dr]) => { const i = index.get(c.q + dq + "," + (c.r + dr)); return i === undefined ? -1 : i; }));
    const R = Math.max(...cells.map((c) => Math.hypot(c.x, c.y))) + 0.5;
    return { cells, nb, R, index };
  }

  // A: positions of today (reference coordinates, stretched horizontally by 1.7); frame: ellipse a = 1.7·R, b = R
  function layoutA(V) {
    return { pos: V.nodes.map((n) => ({ x: n.ax * ASPECT, y: n.ay })), frame: ellipse(V.R * ASPECT, V.R) };
  }

  // defaults of layout B (the options of cells.layout and of the start layout)
  // since 7 November 2026 (user: the classes "more convex and less elongated"; trials in
  // reports/2026-11-07 Teilgebiete kompakter/bericht.md): kappaMin 0.85 instead of 0.8, growCentre 0.5, rhoPenalty 5 and
  // cohesion 2 instead of 0.25 (before: kappaMin 0.8, growCentre 0, rhoPenalty 0, cohesion 0.25)
  const CELL_OPTIONS = { lambda: 0.3, lambdaUnit: 0.06, spread: 0.75, compact: 0, sweeps: 800, kappaMin: 0.85, growCentre: 0.5, rhoPenalty: 5 };
  const START_OPTIONS = { cohesion: 2, gap: 1.2 };

  // B: the method of the map, computed once for the view "both" (V must be that view; concepts and theorems show only
  // their nodes of it). cells: the API of shared_scripts/area-cells.js. frame: polygon (any units; default the ellipse
  // 1.7 : 1). opt.pull: depth pull in the start layout.
  // opt.cells (7 November 2026, optional): options of cells.layout that replace the defaults below (CELL_OPTIONS: lambda,
  // lambdaUnit, spread, compact, sweeps, kappaMin, rhoMax, …); opt.start (optional): options of the start layout
  // (START_OPTIONS: cohesion of the classes in forceStart, gap between the classes on the start circle).
  function layoutB(V, cells, frame, opt = {}) {
    const t0 = Date.now();
    const U = V.nodes.length;
    frame = frame || ellipse(ASPECT, 1);
    // start angles: the classes in the order of the reference sectors, with a gap of 1.2 between them (as the map);
    // inside a class the nodes in the order of their angle in the reference picture
    const byClass = V.classes.map(() => []);
    V.nodes.forEach((n, i) => byClass[n.cls].push(i));
    byClass.forEach((list) => list.sort((i, j) => Math.atan2(V.nodes[i].ay, V.nodes[i].ax) - Math.atan2(V.nodes[j].ay, V.nodes[j].ax) || i - j));
    const order = V.classes.map((c, i) => i).sort((x, y) => V.classes[x].order - V.classes[y].order);
    const so = Object.assign({}, START_OPTIONS, opt.start || {});
    const gap = so.gap, total = U + gap * order.length, angle = new Array(U);
    let p = gap / 2;
    order.forEach((ci) => { byClass[ci].forEach((i) => { angle[i] = -Math.PI / 2 + (TAU * (p + 0.5)) / total; p += 1; }); p += gap; });
    const units = V.nodes.map((n, i) => ({ angle: angle[i], F: { key: "c" + n.cls }, key: n.id }));
    const pairsObj = V.edges.map(([a, b]) => ({ a: units[a], b: units[b], w: 1 }));
    const S = pairsObj.length ? cells.forceStart(units, pairsObj, 150, 700, so.cohesion, 10) : units.map((u) => ({ x: 300 * Math.cos(u.angle), y: 300 * Math.sin(u.angle) }));
    // relative radius of each start position (1 = the 90 % quantile of the distances from the mean)
    const cx = S.reduce((s, q) => s + q.x, 0) / U, cy = S.reduce((s, q) => s + q.y, 0) / U;
    const rs = S.map((q) => Math.hypot(q.x - cx, q.y - cy)), r90 = rs.slice().sort((x, y) => x - y)[Math.floor(0.9 * (U - 1))] || 1;
    let rel = rs.map((r) => Math.min(1.1, r / r90));
    if (opt.pull) {
      // depth pull: every start position moves 35 % of the way to a radius that grows with the depth of the node
      rel = rel.map((r, i) => { const t = V.maxDepth > 1 ? (V.nodes[i].depth - 1) / (V.maxDepth - 1) : 0.5; return r + 0.35 * (0.2 + 0.8 * t - r); });
    }
    const pairs = V.edges.map(([a, b]) => ({ a, b, w: 1 }));
    const N0 = Math.max(800, 6 * U), per = Math.max(3, Math.round(N0 / U));
    // opt.hexDisk (C of the sketch, user, 5 November 2026): the grid of the map itself (hexDisk of area-cells.js, the N
    // cells nearest to the centre in the elliptic distance, aspect 1.7) instead of the polygon grid; frame its ellipse
    let grid;
    if (opt.hexDisk) {
      grid = cells.hexDisk(per * U, ASPECT);
      grid.frame = ellipse(grid.R * Math.sqrt(ASPECT), grid.R / Math.sqrt(ASPECT));
    } else grid = polygonGrid(frame, per * U);
    // start positions mapped into the frame: the same direction, the relative radius times 0.75 times the distance to the
    // outline in that direction (for the disk about the scaling that area-cells.js does itself)
    const start = S.map((q, i) => {
      const phi = Math.atan2(q.y - cy, q.x - cx), d = 0.75 * rel[i] * rayDist(grid.frame, phi);
      return { x: d * Math.cos(phi), y: d * Math.sin(phi) };
    });
    const res = cells.layout(start.map((q, i) => ({ x: q.x, y: q.y, group: units[i].F.key, key: units[i].key })), pairs,
      Object.assign({ N: N0 }, CELL_OPTIONS, opt.cells || {}, { grid: () => grid, startInGrid: true, weights: opt.weights || null }));
    // opt.free: the cells only give the regions of the classes; the nodes are then placed freely in their region
    if (opt.free) res.positions = freeNodes(V, res, opt.weights || V.nodes.map(() => 1));
    const P = pack(V, res, grid.frame, Date.now() - t0);
    if (opt.weights) P.w = opt.weights.map(r3);
    return P;
  }

  // Importance of the nodes (user, 5 November 2026: "that positions do not depend on the size does not mean that they may
  // not depend on the importance"): weight 1 + √degree, the degree counting the edges in both directions, also those to
  // other areas (deg: array per node of the view "both"); at most 4 times the smallest weight
  function importance(deg) {
    const w = deg.map((d) => 1 + Math.sqrt(d)), lo = Math.min(...w);
    return w.map((x) => Math.min(x, 4 * lo));
  }

  // Free places of the nodes in the regions of their classes (user, 5 November 2026): start at the centroids of their cells;
  // attraction along the edges (weaker between classes), weak repulsion of all nodes, growing with their importance, and a
  // minimum distance; after every step each node is projected back into its region (cells of its class, with a margin
  // inward at the border). Fixed number of steps, no chance: deterministic.
  function freeNodes(V, res, w) {
    const U = V.nodes.length, M = res.cells.length, L = Math.sqrt(M / U);
    const keyOf = res.groupKeys.map((k) => +k.slice(1)); // group index of area-cells.js -> class index
    const clsCells = V.classes.map(() => []);
    res.cells.forEach((c, i) => {
      const g = res.group[i], border = res.nb[i].some((d) => d < 0 || res.group[d] !== g);
      clsCells[keyOf[g]].push({ x: c.x, y: c.y, r: border ? 0.3 : 0.5 });
    });
    const P = res.positions.map((q) => ({ x: q.x, y: q.y }));
    const project = (i) => {
      const p = P[i];
      let best = null, bd = Infinity;
      for (const c of clsCells[V.nodes[i].cls]) {
        const dx = p.x - c.x, dy = p.y - c.y, d = Math.hypot(dx, dy);
        if (d <= c.r) return;
        const e = d - c.r;
        if (e < bd) { bd = e; best = { x: c.x + (dx / d) * c.r, y: c.y + (dy / d) * c.r }; }
      }
      if (best) { p.x = best.x; p.y = best.y; }
    };
    const wbar = w.reduce((a, b) => a + b, 0) / U, sz = w.map((x) => Math.min(2, Math.sqrt(x / Math.min(...w))));
    const IT = 300, F = P.map(() => ({ x: 0, y: 0 }));
    for (let it = 0; it < IT; it++) {
      const temp = 0.5 * L * (1 - it / IT) + 0.02;
      F.forEach((f) => { f.x = 0; f.y = 0; });
      V.edges.forEach(([a, b]) => {
        const dx = P[b].x - P[a].x, dy = P[b].y - P[a].y, d = Math.hypot(dx, dy) || 1e-6;
        const k = (V.nodes[a].cls === V.nodes[b].cls ? 1 : 0.35) * (d * d) / L / d;
        F[a].x += k * dx; F[a].y += k * dy; F[b].x -= k * dx; F[b].y -= k * dy;
      });
      for (let i = 0; i < U; i++) for (let j = i + 1; j < U; j++) {
        let dx = P[j].x - P[i].x, dy = P[j].y - P[i].y, d = Math.hypot(dx, dy);
        if (d > 3 * L) continue;
        if (d < 1e-6) { const a = (i * 2.399 + j) % (2 * Math.PI); dx = Math.cos(a) * 1e-3; dy = Math.sin(a) * 1e-3; d = 1e-3; }
        const dmin = 0.8 * (sz[i] + sz[j]);
        let f = (0.6 * L * L * Math.sqrt(w[i] * w[j])) / wbar / d;
        if (d < dmin) f += 2 * (dmin - d) * L;
        const ux = dx / d, uy = dy / d;
        F[i].x -= f * ux; F[i].y -= f * uy; F[j].x += f * ux; F[j].y += f * uy;
      }
      for (let i = 0; i < U; i++) {
        const f = Math.hypot(F[i].x, F[i].y);
        if (f > 1e-12) { const s = Math.min(f, temp) / f; P[i].x += F[i].x * s; P[i].y += F[i].y * s; }
        project(i);
      }
    }
    // final separation: nodes pushed onto the same place by the projection at the border of their region are moved
    // apart (only the minimum distance, no other forces), again projected after every round
    for (let round = 0; round < 200; round++) {
      let moved = false;
      for (let i = 0; i < U; i++) for (let j = i + 1; j < U; j++) {
        let dx = P[j].x - P[i].x, dy = P[j].y - P[i].y, d = Math.hypot(dx, dy);
        const need = 0.5 * 0.8 * (sz[i] + sz[j]);
        if (d >= need) continue;
        if (d < 1e-6) { const a = (i * 2.399 + j) % (2 * Math.PI); dx = Math.cos(a); dy = Math.sin(a); d = 1; }
        const push = (need - d) / 2 + 0.01;
        P[i].x -= (dx / d) * push; P[i].y -= (dy / d) * push; P[j].x += (dx / d) * push; P[j].y += (dy / d) * push;
        project(i); project(j);
        moved = true;
      }
      if (!moved) break;
    }
    return P;
  }
  const r3 = (v) => Math.round(v * 1000) / 1000;
  // the parts of a result that are stored: node ids in the order of the units, class of each unit, the classes, the cells
  // as axial coordinates [q, r] with the unit of each cell, positions and frame in cell units, computing time,
  // connectedness. Enough to draw it without this file (cell centre x = q + r/2, y = √3/2 · r).
  function pack(V, res, frame, ms) {
    const gOf = res.groupKeys.map((k) => +k.slice(1)); // group index of area-cells.js -> class index
    return {
      ids: V.nodes.map((n) => n.id), cls: V.nodes.map((n) => n.cls),
      classes: V.classes.map((c) => ({ name: c.name, members: c.members })),
      qr: res.cells.map((c) => [c.q, c.r]), lab: res.lab,
      positions: res.positions.map((q) => [r3(q.x), r3(q.y)]), frame: frame.map((q) => [r3(q.x), r3(q.y)]),
      ms, stats: { unitsConnected: res.stats.unitsConnected, groupsConnected: res.stats.groupsConnected, U: res.stats.U, Gn: res.stats.Gn, rhoMax: r3(res.stats.rhoMax), groups: gOf.length },
    };
  }
  // a stored result back into the form that area-cells.js draws (organicShapes, groupLoops): group = class index
  function unpack(P) {
    const g = gridOf(P.qr), Gn = P.classes.length;
    // gridOf sorts the cells by r, q; qr was stored in that order, so lab stays aligned
    return { cells: g.cells, nb: g.nb, R: g.R, lab: P.lab, group: P.lab.map((u) => P.cls[u]), groupKeys: { length: Gn }, convex: null, positions: P.positions.map(([x, y]) => ({ x, y })), frame: P.frame.map(([x, y]) => ({ x, y })) };
  }

  // ------------------------------------------------------------ measures
  function crossings(pos, edges) {
    const cr = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
    let n = 0;
    for (let i = 0; i < edges.length; i++) for (let j = i + 1; j < edges.length; j++) {
      const [a, b] = edges[i], [c, d] = edges[j];
      if (a === c || a === d || b === c || b === d) continue;
      const p1 = pos[a], p2 = pos[b], p3 = pos[c], p4 = pos[d];
      const d1 = cr(p3, p4, p1), d2 = cr(p3, p4, p2), d3 = cr(p1, p2, p3), d4 = cr(p1, p2, p4);
      if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) n++;
    }
    return n;
  }
  function pearson(xs, ys) {
    const n = xs.length; if (n < 3) return NaN;
    const mx = xs.reduce((a, b) => a + b, 0) / n, my = ys.reduce((a, b) => a + b, 0) / n;
    let sxy = 0, sxx = 0, syy = 0;
    for (let i = 0; i < n; i++) { const dx = xs[i] - mx, dy = ys[i] - my; sxy += dx * dy; sxx += dx * dx; syy += dy * dy; }
    return sxx && syy ? sxy / Math.sqrt(sxx * syy) : NaN;
  }
  // all measures of one layout: pos (array of {x, y}, centre 0), frame polygon, kappa (array per class); edge length
  // relative to the diameter of the frame, distance from the centre relative to the outline in its direction
  function measures(V, pos, frame, kappa, ms) {
    const E = V.edges.map(([a, b]) => [a, b]);
    const diam = diameter(frame);
    const len = E.length ? E.reduce((s, [a, b]) => s + Math.hypot(pos[a].x - pos[b].x, pos[a].y - pos[b].y), 0) / E.length / diam : NaN;
    const rho = pos.map((q) => Math.hypot(q.x, q.y) / (rayDist(frame, Math.atan2(q.y, q.x)) || 1));
    return { crossings: crossings(pos, E), edgeLength: len, depthCorr: pearson(V.nodes.map((n) => n.depth), rho), kappaMin: kappa.length ? Math.min(...kappa) : 1, ms, nodes: V.nodes.length, edges: E.length, classes: V.classes.length };
  }
  // measures of A: a sample point belongs to the sector that contains its angle in the unstretched picture
  function measuresA(V, A, cells) {
    const labelOf = (x, y) => {
      const a = Math.atan2(y, x / ASPECT);
      for (const s of V.secAng) {
        const w = (((s.a1 - s.a0) % TAU) + TAU) % TAU, rel = (((a - s.a0) % TAU) + TAU) % TAU;
        if (rel <= w) return s.cls;
      }
      return -1;
    };
    const F = A.frame, pts = [], lab = [], b = Math.max(...F.map((p) => p.y)), a = Math.max(...F.map((p) => p.x)), step = b / 22;
    for (let y = -b; y <= b; y += step * 0.866) for (let x = -a; x <= a; x += step) {
      const xx = x + ((Math.round(y / (step * 0.866)) & 1) ? step / 2 : 0);
      if (!inside(F, xx, y)) continue;
      pts.push({ x: xx, y }); lab.push(labelOf(xx, y));
    }
    return measures(V, A.pos, F, cells.kappaGrid(pts, lab), null);
  }
  // measures of B for a view: P the stored result (of "both"), res = unpack(P), V the view; κ of each class from its cells
  function measuresB(V, P, res, cells) {
    const pos = V.nodes.map((n) => res.positions[n.bi]);
    return measures(V, pos, res.frame, cells.kappaGrid(res.cells.map((c) => ({ x: c.x, y: c.y })), res.group), P.ms);
  }

  const api = { ASPECT, MIN_CLASS, CELL_OPTIONS, START_OPTIONS, importance, freeNodes, sectorsOf, sectorIndex, buildView, ellipse, polygonGrid, gridOf, inside, rayDist, layoutA, layoutB, pack, unpack, measures, measuresA, measuresB, crossings, pearson };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.ZOOM_LAYOUTS = api;
})(typeof window !== "undefined" ? window : this);
