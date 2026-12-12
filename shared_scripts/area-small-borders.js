// The outlines of the areas along the small hexagons of their subareas on the page areas.html (todo B1055; user, 8 December
// 2026, S450: "Kann man bei Anzeige der Teilgebiete nicht auch die Gebietsgrenzen auf kleine Hexagone umstellen?"). The
// subareas of an area lie on a fine grid of its own (the stored layout shapeEven, mapped by frameMap of area-geometry.js);
// the grids of two neighbouring areas differ in size and offset, so a common border can follow only one of them. The outline
// of every area (the loops of its large cells) is cut into chains between exactly two areas (or an area and the sea), their
// ends where three areas meet. Each chain is replaced by the staircase of the small cells of its owner (the area with the
// finer grid; at the sea the area itself): the border between its small cells whose centres lie in its large cells and
// those of the other area. All chains at a point where three areas meet end at the same corner of the small cells of the
// finest of the three grids (junction); a chain on a coarser grid follows the finest grid near that point and goes over to
// its own grid where the two staircases come nearest (the step there is under half an edge of a small cell). Both neighbours take the same list of points (one cache per chain), so the areas
// have no gaps and no overlaps. An area without a stored layout owns no chain; between two such areas the chain stays.
//   State: caches only (per layout of the map: the large cells, the grids, the chains, the outlines).
//   deps: allAreas; layoutE() (the layout of the map, api of area-graph-layout.js); rawLoops(i) (the outline loops of area i
//         along its large cells in map units, smoothUnits of area-geometry.js); placesOf(folder) (areaPlaces of
//         area-geometry.js: fm, the map of the grid of the subareas).
//   api: loops(folder) -> [[{ x, y }]] or null (the outline loops of the area, in map units, the area on the same side as in
//        rawLoops); d(folder) -> path data or null; sectors() -> { groups, units, coast } (path data of the regions of the
//        groups, of the borders of all areas and of the coast, for the sectors of the map; lines: the same borders as smoothed
//        lines { d [per group], units, coast }) or null; borderLines(soft) -> { group, area } (each border once, todo B1141)
//        or null; lineD(folder) -> the smoothed outline of the area or null (todo
//        B1135); gridVertex(folder, x, y, tol) (for tests: whether the point is a corner
//        of the small cells of the area, tol in map units); largeCorner(x, y, tol) (for tests: a corner of the large cells);
//        areaAt(x, y) (for tests: the folder of the large cell at the point, or null); rebuild() (for the measure: all anew).
// Loaded after area-util.js and before area-geometry.js, which creates it.
(function () {
  "use strict";
  const SQ3 = Math.sqrt(3), RC = 1 / SQ3;
  // the axial directions of the cells (as area-cells.js); the centre of cell (q, r) is (q + r/2, √3/2 · r)
  const DIRS = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]];
  const centre = (q, r) => ({ x: q + r / 2, y: (SQ3 / 2) * r });
  // the two corners of the edge of a cell towards direction k, relative to its centre
  const EDGE = DIRS.map(([dq, dr]) => { const c = centre(dq, dr), a = Math.atan2(c.y, c.x); return [-1, 1].map((s) => ({ x: RC * Math.cos(a + (s * Math.PI) / 6), y: RC * Math.sin(a + (s * Math.PI) / 6) })); });
  const CORNERS = [...Array(6)].map((_, k) => { const a = Math.PI / 6 + (k * Math.PI) / 3; return { x: RC * Math.cos(a), y: RC * Math.sin(a) }; });
  // the cell that contains the point (x, y) in cell units
  function cellAt(x, y) {
    const r = y / (SQ3 / 2), q = x - r / 2, s = -q - r;
    let rq = Math.round(q), rr = Math.round(r);
    const rs = Math.round(s), dq = Math.abs(rq - q), dr = Math.abs(rr - r), ds = Math.abs(rs - s);
    if (dq > dr && dq > ds) rq = -rr - rs; else if (dr > ds) rr = -rq - rs;
    return [rq, rr];
  }
  const dist = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
  const segDist = (p, a, b) => { const dx = b.x - a.x, dy = b.y - a.y, t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy); };
  const polyDist = (p, P, closed) => { let m = Infinity; const n = closed ? P.length : P.length - 1; for (let i = 0; i < n; i++) m = Math.min(m, segDist(p, P[i], P[(i + 1) % P.length])); return m; };
  // the position of the nearest point of the polyline P along it (arc length)
  function along(p, P) {
    let best = Infinity, at = 0, s = 0;
    for (let i = 0; i + 1 < P.length; i++) {
      const a = P[i], b = P[i + 1], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1e-9, t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / (l * l)));
      const d = Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy);
      if (d < best) { best = d; at = s + t * l; }
      s += l;
    }
    return at;
  }
  const signedArea = (P) => P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p.x * q.y - q.x * p.y; }, 0) / 2;
  // without a junction at an end of a chain (junction), its corners nearer than this to the end (in small cells) are left
  // out, so that the staircases of two chains meeting there do not cross
  const END_GAP = 0.6;
  // The line over the staircase (todo B1135; user, 10 December 2026, S503: "Glättung soll viel näher an der hex-Linie bleiben
  // und eigentlich nur die kleinen Ausbuchtungen wegglätten", "bei starker Vergrößerung wie handgezeichnet"): the midpoints
  // of the edges, a few rounds of Taubin (removes the bumps of single small cells without shrinking), two rounds of Chaikin;
  // the ends of an open chain held, so that the chains meet at the junctions; then the waver of a hand-drawn line. One line
  // per chain (cached), so both neighbours draw the same.
  function softLine(P, closed) {
    const n0 = P.length;
    if (n0 < 3) return P;
    let Q = [];
    for (let i = 0; i < (closed ? n0 : n0 - 1); i++) { const p = P[i], q = P[(i + 1) % n0]; Q.push({ x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }); }
    if (!closed) Q = [P[0]].concat(Q, [P[n0 - 1]]);
    const n = Q.length, fixed = (i) => !closed && (i === 0 || i === n - 1);
    for (let k = 0; k < 3; k++) for (const f of [0.5, -0.53]) Q = Q.map((p, i) => { if (fixed(i)) return p; const a = Q[(i - 1 + n) % n], b = Q[(i + 1) % n]; return { x: p.x + f * ((a.x + b.x) / 2 - p.x), y: p.y + f * ((a.y + b.y) / 2 - p.y) }; });
    for (let k = 0; k < 2; k++) {
      const m = Q.length, R = closed ? [] : [Q[0]];
      for (let i = 0; i < (closed ? m : m - 1); i++) { const p = Q[i], q = Q[(i + 1) % m]; R.push({ x: 0.75 * p.x + 0.25 * q.x, y: 0.75 * p.y + 0.25 * q.y }, { x: 0.25 * p.x + 0.75 * q.x, y: 0.25 * p.y + 0.75 * q.y }); }
      if (!closed) R.push(Q[m - 1]);
      Q = R;
    }
    // the waver of a line drawn by hand (wobble of area-cell-borders.js), measured in edges of the small cells
    const CB = window.AREA_CELL_BORDERS;
    return CB ? CB.wobble(Q, closed, CB.meanStep(P), CB.WOBBLE) : Q;
  }

  window.AREA_SMALL_BORDERS = { create(deps) {
    const { allAreas, layoutE, rawLoops, placesOf } = (window.AREA_DEPS || ((d) => d))(deps, "area-small-borders.js");
    let C = null;
    // the large cells of the layout of the map: the area of a point, the group of an area
    function base() {
      const EL = layoutE();
      if (!EL) return null;
      if (C && C.EL === EL) return C;
      const { res, scale } = EL, idx = new Map(), groupOf = new Map();
      res.cells.forEach((c, i) => { idx.set(c.q + "," + c.r, i); groupOf.set(res.lab[i], res.group[i]); });
      C = { EL, res, scale, idx, groupOf, grids: new Map(), chains: new Map(), soft: new Map(), junctions: new Map(), out: new Map(), outSoft: new Map(), sectors: null };
      return C;
    }
    const labAt = (B, x, y) => { const [q, r] = cellAt(x / B.scale, y / B.scale), i = B.idx.get(q + "," + r); return i === undefined ? -1 : B.res.lab[i]; };
    // the grid of the subareas of area i (the map of the stored layout, only a similarity has an inverse) or null
    function grid(B, i) {
      if (B.grids.has(i)) return B.grids.get(i);
      const u = allAreas[i], f = u && u.folder && u.folder.folder, AP = f ? placesOf(f) : null;
      const G = AP && AP.fm && AP.fm.inv ? { fm: AP.fm, k: AP.fm.k } : null;
      B.grids.set(i, G);
      return G;
    }
    function owner(B, a, b) {
      if (b < 0) return grid(B, a) ? a : -1;
      const ga = grid(B, a), gb = grid(B, b);
      if (!ga || !gb) return ga ? a : gb ? b : -1;
      return Math.abs(ga.k - gb.k) > 1e-9 ? (ga.k < gb.k ? a : b) : Math.min(a, b);
    }
    // The border on the grid of area g between its small cells of area ia and those of area ob (ob < 0: the sea) along the
    // polyline P (map units; closed: a loop). Open P: the paths of the border in map units, ordered and directed along P;
    // closed P: the longest cycle, on the same side as P, or null. An edge counts where P is the nearest part of the outline
    // of ia (another chain between the same two areas may run close by); within two small cells of an end of an open P
    // every edge counts, since there the neighbouring chain of the outline is just as near.
    function border(B, g, P, closed, ia, ob) {
      const G = grid(B, g), to = G.fm.to, inv = G.fm.inv, W = P.map((p) => inv(p.x, p.y));
      const isOut = (l) => (ob < 0 ? l < 0 : l === ob), cand = new Map();
      const add = (q, r) => { const key = q + "," + r; if (cand.has(key)) return; const c = centre(q, r), m = to(c.x, c.y); cand.set(key, { q, r, c, lab: labAt(B, m.x, m.y) }); };
      const nSeg = closed ? W.length : W.length - 1;
      for (let i = 0; i < nSeg; i++) {
        const a = W[i], b = W[(i + 1) % W.length], n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 0.3));
        for (let s = 0; s <= n; s++) {
          const [q, r] = cellAt(a.x + ((b.x - a.x) * s) / n, a.y + ((b.y - a.y) * s) / n);
          // the cell and two rings around it
          for (let dq = -2; dq <= 2; dq++) for (let dr = Math.max(-2, -2 - dq); dr <= Math.min(2, 2 - dq); dr++) add(q + dq, r + dr);
        }
      }
      const all = rawLoops(ia) || [], near = 2 * G.k, P0 = P[0], P1 = P[P.length - 1];
      const vkey = (p) => Math.round(p.x * 1e4) + "," + Math.round(p.y * 1e4), adj = new Map(), pts = new Map();
      const link = (p, q) => { const a = vkey(p), b = vkey(q); pts.set(a, p); pts.set(b, q); (adj.get(a) || adj.set(a, []).get(a)).push(b); (adj.get(b) || adj.set(b, []).get(b)).push(a); };
      cand.forEach((cell) => {
        if (cell.lab !== ia) return;
        DIRS.forEach(([dq, dr], k) => {
          const nb = cand.get(cell.q + dq + "," + (cell.r + dr));
          if (!nb || !isOut(nb.lab)) return;
          const p = { x: cell.c.x + EDGE[k][0].x, y: cell.c.y + EDGE[k][0].y }, q = { x: cell.c.x + EDGE[k][1].x, y: cell.c.y + EDGE[k][1].y };
          const m = to((p.x + q.x) / 2, (p.y + q.y) / 2);
          if (closed || (dist(m, P0) > near && dist(m, P1) > near)) {
            const dc = polyDist(m, P, closed);
            if (all.some((L) => polyDist(m, L, true) < dc - 1e-6)) return;
          }
          link(p, q);
        });
      });
      // the edges joined to paths (every corner has at most two edges of a border between two sets of cells)
      const seen = new Set(), paths = [];
      const walk = (start) => { const path = [start]; seen.add(start); let cur = start; for (;;) { const nx = (adj.get(cur) || []).find((x) => !seen.has(x)); if (!nx) break; seen.add(nx); path.push(nx); cur = nx; } return path.map((x) => pts.get(x)); };
      adj.forEach((l, key) => { if (l.length === 1 && !seen.has(key)) paths.push({ pts: walk(key), cycle: false }); });
      adj.forEach((l, key) => { if (!seen.has(key)) paths.push({ pts: walk(key), cycle: true }); });
      if (closed) {
        const cyc = paths.filter((p) => p.cycle && p.pts.length > 5).sort((a, b) => b.pts.length - a.pts.length)[0];
        if (!cyc) return null;
        const Q = cyc.pts.map((p) => to(p.x, p.y));
        return Math.sign(signedArea(Q)) !== Math.sign(signedArea(P)) ? Q.reverse() : Q;
      }
      const open = paths.filter((p) => !p.cycle).map((p) => { const s0 = along(p.pts[0], W), s1 = along(p.pts[p.pts.length - 1], W); return { pts: s0 <= s1 ? p.pts : p.pts.slice().reverse(), s: Math.min(s0, s1) }; });
      open.sort((a, b) => a.s - b.s);
      return open.map((p) => p.pts.map((x) => to(x.x, x.y)));
    }
    // The point where the borders meet at the corner T of the large cells (map units) between three areas (or two and the
    // sea): the corner of the small cells of the finest of their grids at which its cells of the three areas meet, nearest
    // to T; { f (that area), E (the point) } or null (fewer than three areas, no grid, no such corner). One per corner, so all
    // three chains end at the same point.
    function junction(B, T) {
      const key = Math.round(T.x * 10) + "," + Math.round(T.y * 10);
      if (B.junctions.has(key)) return B.junctions.get(key);
      const norm = (l) => (l < 0 ? -1 : l), labs = new Set();
      for (let t = 0; t < 12; t++) { const a = (t * Math.PI) / 6; labs.add(norm(labAt(B, T.x + 0.25 * B.scale * Math.cos(a), T.y + 0.25 * B.scale * Math.sin(a)))); }
      let J = null;
      const f = labs.size === 3 ? [...labs].filter((l) => l >= 0 && grid(B, l)).sort((x, y) => grid(B, x).k - grid(B, y).k || x - y)[0] : undefined;
      if (f !== undefined) {
        const G = grid(B, f), w = G.fm.inv(T.x, T.y), [q0, r0] = cellAt(w.x, w.y), labOf = new Map();
        const labCell = (x, y) => { const [q, r] = cellAt(x, y), k = q + "," + r; if (!labOf.has(k)) { const c = centre(q, r), m = G.fm.to(c.x, c.y); labOf.set(k, norm(labAt(B, m.x, m.y))); } return labOf.get(k); };
        let bd = Infinity, E = null;
        for (let dq = -3; dq <= 3; dq++) for (let dr = Math.max(-3, -3 - dq); dr <= Math.min(3, 3 - dq); dr++) {
          const c = centre(q0 + dq, r0 + dr);
          CORNERS.forEach((k, i) => {
            const v = { x: c.x + k.x, y: c.y + k.y }, d = Math.hypot(v.x - w.x, v.y - w.y);
            if (d >= bd) return;
            // the three cells at the corner lie towards the centre and 60° to both sides of the opposite direction
            const a = Math.PI / 6 + (i * Math.PI) / 3, around = new Set([a + Math.PI, a + Math.PI / 3, a - Math.PI / 3].map((b) => labCell(v.x + 0.3 * Math.cos(b), v.y + 0.3 * Math.sin(b))));
            if (around.size === 3 && [...around].every((l) => labs.has(l))) { bd = d; E = G.fm.to(v.x, v.y); }
          });
        }
        if (E) J = { f, E };
      }
      B.junctions.set(key, J);
      return J;
    }
    // The start of the staircase Z of area o towards area ob (map units, from the end T = Q[0] of the chain Q) joined to the
    // point of the junction at T. If the grid of o is the finest there, Z already ends at that point. Otherwise the border
    // near T follows the finest grid (between the same two areas, so it meets the other two chains at the junction without
    // crossing them) and goes over to Z where the two staircases come nearest. Without a junction the corners of Z within
    // END_GAP small cells of T are left out and T stays.
    function joinEnd(B, o, ob, Q, Z) {
      const T = Q[0], J = junction(B, T), k = grid(B, o).k;
      if (!J) { const i = Z.findIndex((p) => dist(p, T) >= END_GAP * k); return i < 0 ? [T] : [T].concat(Z.slice(i)); }
      const E = J.E, head = (A, n) => { let b = 0; for (let i = 1; i < Math.min(A.length, n); i++) if (dist(A[i], E) < dist(A[b], E)) b = i; return b; };
      if (J.f === o) { const b = head(Z, 8); return [E].concat(Z.slice(b + (dist(Z[b], E) < 1e-6 ? 1 : 0))); }
      const part = [];
      for (const p of Q) { part.push(p); if (part.length > 1 && dist(p, T) > 8 * k) break; }
      const F = [].concat(...border(B, J.f, part, false, o, ob));
      if (!F.length) return [E].concat(Z);
      const s = head(F, 8);
      let bi = -1, bj = -1, bd = Infinity;
      for (let i = s; i < F.length; i++) for (let j = 0; j < Math.min(Z.length, 30); j++) { const d = dist(F[i], Z[j]); if (d < bd - 1e-9) { bd = d; bi = i; bj = j; } }
      const out = [E].concat(F.slice(s + (dist(F[s], E) < 1e-6 ? 1 : 0), bi + 1));
      return out.concat(Z.slice(bj + (bd < 1e-6 ? 1 : 0)));
    }
    // The staircase of the small cells of area o towards area ob (ob < 0: the sea) along the chain Q (map units, in the order
    // of the outline of o; closed: the whole loop), its ends at the junctions. Falls back to Q if no staircase is found.
    function staircase(B, o, ob, Q, closed) {
      const R = border(B, o, Q, closed, o, ob);
      if (closed) return R || Q;
      const Z = [].concat(...R);
      if (!Z.length) return Q;
      const A = joinEnd(B, o, ob, Q, Z);
      return joinEnd(B, o, ob, Q.slice().reverse(), A.slice().reverse()).reverse();
    }
    // the chain P of area a towards b (b −1: the sea), in the order of the outline of a
    // soft: the smoothed line of the chain (softLine), one per chain as the staircase
    // rec(key, a, b, Z, closed): called with every chain used, under a key that both neighbours share (borderLines)
    function chain(B, a, b, P, closed, soft, rec) {
      const o = owner(B, a, b);
      if (o < 0) {
        // no grid on either side: the chain along the large cells, its ends moved to the junctions of the other chains
        const pk0 = (p) => Math.round(p.x * 10) + "," + Math.round(p.y * 10), nk = "n|" + Math.min(a, b) + "|" + Math.max(a, b) + "|" + (closed ? P.map(pk0).sort()[0] + "|" + P.length : [pk0(P[0]), pk0(P[P.length - 1])].sort().join("|"));
        if (closed) { const Zc = soft ? softLine(P, true) : P; if (rec) rec(nk, a, b, Zc, true); return Zc; }
        const J0 = junction(B, P[0]), J1 = junction(B, P[P.length - 1]);
        const E = [J0 ? J0.E : P[0]].concat(P.slice(1, -1), [J1 ? J1.E : P[P.length - 1]]);
        const Zo = soft ? softLine(E, false) : E;
        if (rec) rec(nk, a, b, Zo, false);
        return Zo;
      }
      // the outline of the owner runs along the chain the other way
      const mine = o === a, Q = mine ? P : P.slice().reverse();
      const pk = (p) => Math.round(p.x * 10) + "," + Math.round(p.y * 10);
      const key = o + "|" + (closed ? "c|" + Q.map(pk).sort()[0] + "|" + Q.length : pk(Q[0]) + "|" + pk(Q[Q.length - 1]) + "|" + Q.length);
      if (!B.chains.has(key)) B.chains.set(key, staircase(B, o, mine ? b : a, Q, closed));
      if (soft && !B.soft.has(key)) B.soft.set(key, softLine(B.chains.get(key), closed));
      const Z = (soft ? B.soft : B.chains).get(key);
      if (rec) rec(key, a, b, Z, closed);
      if (mine) return Z;
      const R = Z.slice().reverse();
      return closed && Math.sign(signedArea(R)) !== Math.sign(signedArea(P)) ? Z : R;
    }
    // The loops L (map units, the inside on the left as in labelLoops of area-cells.js) with every chain replaced; inside(l):
    // whether the large cells of area l belong to the inside (one area, the areas of a group, the land). A chain is a run of
    // edges with the same area inside and the same area outside.
    function replaceLoops(B, L0, inside, soft, rec) {
      return L0.map((L) => {
        const n = L.length, e = 0.2 * B.scale;
        // the areas on both sides of each edge, the inner one first
        const side = L.map((p, j) => {
          const q = L[(j + 1) % n], mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2, dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy) || 1;
          const s1 = labAt(B, mx - (dy / l) * e, my + (dx / l) * e), s2 = labAt(B, mx + (dy / l) * e, my - (dx / l) * e);
          return s1 >= 0 && inside(s1) ? [s1, s2] : [s2, s1];
        });
        const same = (j, k) => side[j % n][0] === side[k % n][0] && side[j % n][1] === side[k % n][1];
        const j0 = side.findIndex((t, j) => !same(j, j - 1 + n));
        if (j0 < 0) return chain(B, side[0][0], side[0][1], L, true, soft, rec);
        const res = [];
        let s = j0;
        do {
          let t = s;
          while (same(t, s) && t - s < n) t++;
          const P = [];
          for (let j = s; j <= t; j++) P.push(L[j % n]);
          const Z = chain(B, side[s % n][0], side[s % n][1], P, false, soft, rec);
          for (let j = 0; j + 1 < Z.length; j++) res.push(Z[j]);
          s = t;
        } while (s - j0 < n);
        return res;
      });
    }
    const pathOf = (L) => L.map((P) => "M" + P.map((p) => p.x.toFixed(2) + "," + p.y.toFixed(2)).join("L") + "Z").join("");
    function loops(folder) {
      const B = base();
      if (!B) return null;
      const a = allAreas.findIndex((u) => u && u.folder && u.folder.folder === folder);
      if (a < 0) return null;
      if (!B.out.has(a)) { const L0 = rawLoops(a); B.out.set(a, L0 && L0.length ? replaceLoops(B, L0, (l) => l === a) : null); }
      return B.out.get(a);
    }
    const d = (folder) => { const L = loops(folder); return L ? pathOf(L) : null; };
    // the smoothed outline of an area (the line over its region, todo B1135)
    function lineLoops(folder) {
      const B = base();
      if (!B) return null;
      const a = allAreas.findIndex((u) => u && u.folder && u.folder.folder === folder);
      if (a < 0) return null;
      if (!B.outSoft.has(a)) { const L0 = rawLoops(a); B.outSoft.set(a, L0 && L0.length ? replaceLoops(B, L0, (l) => l === a, true) : null); }
      return B.outSoft.get(a);
    }
    const lineD = (folder) => { const L = lineLoops(folder); return L ? pathOf(L) : null; };
    // the regions of the groups, the borders of all areas and the coast along the small hexagons (the sectors of the map,
    // fillSectors of area-graph-draw.js): groups [path data per index of res.groupKeys], units, coast
    function sectors() {
      const B = base();
      if (!B) return null;
      if (B.sectors) return B.sectors;
      const { res, scale } = B, C0 = window.AREA_CELLS, up = (ls) => ls.map((l) => l.map((p) => ({ x: p.x * scale, y: p.y * scale })));
      const groups = C0.groupLoops(res).map((ls, g) => pathOf(replaceLoops(B, up(ls), (l) => B.groupOf.get(l) === g)));
      const land = C0.groupLoops({ cells: res.cells, nb: res.nb, group: res.cells.map((c, i) => (res.group[i] >= 0 ? 0 : -1)), groupKeys: { length: 1 } })[0] || [];
      const units = allAreas.map((u) => (u && u.folder ? d(u.folder.folder) || "" : "")).join("");
      // the borders as smoothed lines (todo B1135)
      const lines = {
        d: C0.groupLoops(res).map((ls, g) => pathOf(replaceLoops(B, up(ls), (l) => B.groupOf.get(l) === g, true))),
        units: allAreas.map((u) => (u && u.folder ? lineD(u.folder.folder) || "" : "")).join(""),
        coast: pathOf(replaceLoops(B, up(land), (l) => l >= 0, true)),
      };
      B.sectors = { groups, units, coast: pathOf(replaceLoops(B, up(land), (l) => l >= 0)), lines, borders: borderLines };
      return B.sectors;
    }
    // The borders as lines, each chain once (todo B1141; user, 10 December 2026: "Borders dürfen nur einmal erscheinen"):
    // group, the chains between two areas of different groups; area, those between two areas of the same group (the coast
    // is sectors().coast). soft: the smoothed lines ("Smooth borders"), else the staircases. Until then the borders of the
    // areas were the outlines of all areas, every inner border twice. { group, area } as path data, cached.
    function borderLines(soft) {
      const B = base();
      if (!B) return null;
      const ck = soft ? "lines-soft" : "lines-hex";
      if (B[ck]) return B[ck];
      const seen = new Set(), out = { group: [], area: [] };
      const rec = (k, a, b, Z, closed) => {
        if (b < 0 || a < 0 || seen.has(k)) return;
        seen.add(k);
        (B.groupOf.get(a) === B.groupOf.get(b) ? out.area : out.group).push("M" + Z.map((p) => p.x.toFixed(2) + "," + p.y.toFixed(2)).join("L") + (closed ? "Z" : ""));
      };
      allAreas.forEach((u, a) => { if (!u || !u.folder) return; const L0 = rawLoops(a); if (L0 && L0.length) replaceLoops(B, L0, (l) => l === a, !!soft, rec); });
      B[ck] = { group: out.group.join(""), area: out.area.join("") };
      return B[ck];
    }
    // for tests
    function gridVertex(folder, x, y, tol) {
      const B = base(), i = allAreas.findIndex((u) => u && u.folder && u.folder.folder === folder), G = B && i >= 0 ? grid(B, i) : null;
      if (!G) return false;
      const g = G.fm.inv(x, y), [q, r] = cellAt(g.x, g.y), c = centre(q, r);
      return CORNERS.some((k) => Math.hypot(c.x + k.x - g.x, c.y + k.y - g.y) * G.k <= tol);
    }
    function largeCorner(x, y, tol) {
      const B = base();
      if (!B) return false;
      const [q, r] = cellAt(x / B.scale, y / B.scale), c = centre(q, r);
      return CORNERS.some((k) => Math.hypot((c.x + k.x) * B.scale - x, (c.y + k.y) * B.scale - y) <= tol);
    }
    function areaAt(x, y) { const B = base(), a = B ? labAt(B, x, y) : -1, u = allAreas[a]; return a >= 0 && u && u.folder ? u.folder.folder : null; }
    // for the measure: every outline built anew
    function rebuild() { C = null; allAreas.forEach((u) => { if (u && u.folder) loops(u.folder.folder); }); }
    return { loops, d, lineD, sectors, borderLines, gridVertex, largeCorner, areaAt, rebuild };
  } };
})();
