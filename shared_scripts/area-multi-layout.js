// Pure layout of the areas side by side on the page areas.html (todo B102; plan
// reports/B102 B165 B180 2026-11-11 Mehrfachauswahl/plan.md, task B1; todo B280). No DOM: areas that lie against each other on
// the map stay together as they lie there (one group); the groups slide together, rim to rim, keeping their places relative
// to each other on the map (left stays left).
//   sharedEdges(A, B, tol) -> number: the edges of polygon A that are also edges of polygon B (both ends equal within tol).
//   groupsOf(shapes, tol) -> [[key, …], …]: the connected groups of the shapes, two shapes joined when their outlines along the
//     cells (field loops: every loop of the outline, also the loop around a hole in which another area lies; else hex, else
//     poly) share at least one edge (todo B280: "gemeinsame Grenze in der Lage der Karte"); each group in the order of
//     shapes, the groups in the order of their first shape.
//   packAreas(shapes, gap, tol) -> Map<key, { dx, dy }>: shapes [{ key, poly: [{x,y}], hex?, c: {x,y} }]; every group of
//     groupsOf moves as one piece with one offset (its centre: the mean of the centroids of its shapes); the pieces sorted by
//     their centre x (ties y); the first stays; each further one slides along the vector from its centre to the mean of the
//     centres of the pieces already set (with their offsets), with a parameter t in [-0.5, 1]: bisection in 30 steps for the
//     largest t at which its distance to every piece set is at least gap. Where that line has no free place (the centre of
//     the piece lies on that mean, or the piece lies inside another one; todo B354) the piece is put on a ray from that mean
//     instead: of 24 directions, beginning with the one towards its place on the map, the one with the nearest free place,
//     which always exists far enough out. Exactly three pieces instead stand on the corners of an equilateral triangle (triangle,
//     todo B642). So no two pieces overlap, whatever the outlines. With more than one piece all offsets then move by
//     one vector, so that the centre of the bounding box of the moved shapes lies on the mean of the original centroids; one
//     piece stays where it lies on the map (offsets 0).
//   polyDistance(a, b) -> number: the distance of two polygons, 0 when they overlap.
//   pointIn(p, P) -> boolean: the point p inside the polygon P (even-odd).
// The caller chooses gap: 0.08 × the smallest square root of the areas of the chosen areas (area-multi-areas.js); tol (default
// 1e-3 × the length of the first edge of the first shape) only for groupsOf.
// Loaded before area-multi-areas.js (areas.html); in Node through require (tests/test-multi-rules.js).
(function () {
  "use strict";
  function segDist(p, a, b) {
    const dx = b.x - a.x, dy = b.y - a.y, t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy || 1)));
    return Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy);
  }
  function inside(p, P) {
    let c = false;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
      const a = P[i], b = P[j];
      if ((a.y > p.y) !== (b.y > p.y) && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) c = !c;
    }
    return c;
  }
  function cross(a, b, c, d) {
    const o = (p, q, r) => (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x);
    const d1 = o(c, d, a), d2 = o(c, d, b), d3 = o(a, b, c), d4 = o(a, b, d);
    return ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0));
  }
  function polyDistance(A, B) {
    if (!A.length || !B.length) return Infinity;
    if (inside(A[0], B) || inside(B[0], A)) return 0;
    let best = Infinity;
    for (let i = 0; i < A.length; i++) {
      const a = A[i], a2 = A[(i + 1) % A.length];
      for (let j = 0; j < B.length; j++) {
        const b = B[j], b2 = B[(j + 1) % B.length];
        if (cross(a, a2, b, b2)) return 0;
        best = Math.min(best, segDist(a, b, b2), segDist(b, a, a2));
      }
    }
    return best;
  }
  const shift = (P, o) => P.map((p) => ({ x: p.x + o.dx, y: p.y + o.dy }));
  const near = (p, q, tol) => Math.abs(p.x - q.x) <= tol && Math.abs(p.y - q.y) <= tol;
  function sharedEdges(A, B, tol) {
    let n = 0;
    for (let i = 0; i < A.length; i++) {
      const a = A[i], a2 = A[(i + 1) % A.length];
      for (let j = 0; j < B.length; j++) {
        if (!near(a, B[j], tol)) continue;
        if (near(a2, B[(j + 1) % B.length], tol) || near(a2, B[(j - 1 + B.length) % B.length], tol)) { n++; break; }
      }
    }
    return n;
  }
  const loopsOf = (s) => (s.loops && s.loops.length ? s.loops : [s.hex || s.poly]);
  function defaultTol(shapes) {
    const P = shapes.length ? loopsOf(shapes[0])[0] : [];
    return P.length > 1 ? 1e-3 * Math.hypot(P[1].x - P[0].x, P[1].y - P[0].y) : 1e-9;
  }
  function groupsOf(shapes, tol) {
    const t = tol == null ? defaultTol(shapes) : tol, up = shapes.map((s, i) => i);
    const root = (i) => (up[i] === i ? i : (up[i] = root(up[i])));
    for (let i = 0; i < shapes.length; i++) for (let j = i + 1; j < shapes.length; j++) {
      if (root(i) !== root(j) && loopsOf(shapes[i]).some((A) => loopsOf(shapes[j]).some((B) => sharedEdges(A, B, t) > 0))) up[root(j)] = root(i);
    }
    const by = new Map();
    shapes.forEach((s, i) => { const r = root(i); if (!by.has(r)) by.set(r, []); by.get(r).push(s.key); });
    return [...by.values()];
  }
  const distance = (P, Q) => Math.min(...P.map((a) => Math.min(...Q.map((b) => polyDistance(a, b)))));
  // The offset of the piece s on a ray from the point m: per direction the nearest free place found by doubling the distance
  // of its centre from m (beyond the sizes of all pieces every place is free) and 30 steps of bisection; of the 24 directions,
  // the first towards the place of the piece on the map, the one with the smallest distance.
  function onRay(s, set, m, gap) {
    const span = (polys) => { const xs = polys.flatMap((P) => P.map((p) => p.x)), ys = polys.flatMap((P) => P.map((p) => p.y)); return Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)); };
    const unit = span(s.polys) + gap, far = set.reduce((t, u) => t + span(u.polys) + Math.hypot(u.c.x - m.x, u.c.y - m.y), 0) + 2 * unit;
    const a0 = Math.hypot(s.c.x - m.x, s.c.y - m.y) > 1e-9 * unit ? Math.atan2(s.c.y - m.y, s.c.x - m.x) : 0;
    let best = null;
    for (let k = 0; k < 24; k++) {
      const a = a0 + (k * Math.PI) / 12, ux = Math.cos(a), uy = Math.sin(a);
      const at = (r) => ({ dx: m.x + r * ux - s.c.x, dy: m.y + r * uy - s.c.y });
      const ok = (r) => { const o = at(r), P = s.polys.map((p) => shift(p, o)); return set.every((u) => distance(P, u.polys) >= gap); };
      let lo = 0, hi = unit / 8;
      while (!ok(hi) && hi < far) { lo = hi; hi *= 2; }
      if (!ok(hi)) { hi = 2 * far; if (!ok(hi)) continue; }
      for (let i = 0; i < 30; i++) { const mid = (lo + hi) / 2; if (ok(mid)) hi = mid; else lo = mid; }
      if (!best || hi < best.r - 1e-9 * unit) best = { r: hi, o: at(hi) };
    }
    return best ? best.o : { dx: m.x + 4 * far - s.c.x, dy: m.y - s.c.y };
  }
  // Three pieces (todo B642; user, 23 November 2026, S212: "Tripel nicht kollinear anordnen, sondern als möglichst gleichseitiges
  // Dreieck, soweit es die Gebietsformen hergeben"): their centres on the corners of an equilateral triangle around the mean m of
  // their centres. Rotation (1° steps) and assignment of the pieces to the corners: the smallest sum of the angles between the
  // direction of a corner and the direction of the piece from m on the map, so that the triangle keeps the sides of the map.
  // The size: the smallest circumradius at which every two pieces are at least gap apart (doubling, then 30 steps of
  // bisection). Returns the offsets in the order of pieces.
  function triangle(pieces, gap) {
    const m = { x: pieces.reduce((t, s) => t + s.c.x, 0) / 3, y: pieces.reduce((t, s) => t + s.c.y, 0) / 3 };
    const dir = pieces.map((s) => Math.atan2(s.c.y - m.y, s.c.x - m.x));
    const diff = (a, b) => { const d = Math.abs(a - b) % (2 * Math.PI); return d > Math.PI ? 2 * Math.PI - d : d; };
    const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
    let best = null;
    for (let deg = 0; deg < 120; deg++) {
      const th = (deg * Math.PI) / 180;
      perms.forEach((p) => {
        const ang = p.map((corner) => th + (corner * 2 * Math.PI) / 3), cost = ang.reduce((t, a, i) => t + diff(a, dir[i]), 0);
        if (!best || cost < best.cost - 1e-12) best = { cost, ang };
      });
    }
    const at = (R) => pieces.map((s, i) => ({ dx: m.x + R * Math.cos(best.ang[i]) - s.c.x, dy: m.y + R * Math.sin(best.ang[i]) - s.c.y }));
    const ok = (R) => { const P = at(R).map((o, i) => pieces[i].polys.map((q) => shift(q, o))); return distance(P[0], P[1]) >= gap && distance(P[0], P[2]) >= gap && distance(P[1], P[2]) >= gap; };
    const xs = pieces.flatMap((s) => s.polys.flatMap((P) => P.map((p) => p.x))), ys = pieces.flatMap((s) => s.polys.flatMap((P) => P.map((p) => p.y)));
    let lo = 0, hi = Math.max(gap, Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) / 8);
    while (!ok(hi) && hi < 1e9) { lo = hi; hi *= 2; }
    for (let k = 0; k < 30; k++) { const mid = (lo + hi) / 2; if (ok(mid)) hi = mid; else lo = mid; }
    return at(hi);
  }
  function packAreas(shapes, gap, tol) {
    const byKey = new Map(shapes.map((s) => [s.key, s]));
    // the pieces: one per group, its polygons and the mean of the centroids of its shapes
    const pieces = groupsOf(shapes, tol).map((keys) => {
      const S = keys.map((k) => byKey.get(k));
      return { keys, polys: S.map((s) => s.poly), c: { x: S.reduce((t, s) => t + s.c.x, 0) / S.length, y: S.reduce((t, s) => t + s.c.y, 0) / S.length } };
    });
    const order = pieces.slice().sort((a, b) => a.c.x - b.c.x || a.c.y - b.c.y), out = new Map(), set = [];
    const put = (s, o) => s.keys.forEach((k) => out.set(k, { dx: o.dx, dy: o.dy }));
    if (pieces.length === 3) { triangle(pieces, gap).forEach((o, i) => { put(pieces[i], o); set.push({ polys: pieces[i].polys.map((p) => shift(p, o)) }); }); return centre(shapes, set, out); }
    order.forEach((s, n) => {
      if (n === 0) { put(s, { dx: 0, dy: 0 }); set.push({ polys: s.polys, c: s.c }); return; }
      const mx = set.reduce((t, u) => t + u.c.x, 0) / set.length, my = set.reduce((t, u) => t + u.c.y, 0) / set.length;
      const vx = mx - s.c.x, vy = my - s.c.y, at = (t) => ({ dx: t * vx, dy: t * vy });
      const ok = (t) => { const o = at(t), P = s.polys.map((p) => shift(p, o)); return set.every((u) => distance(P, u.polys) >= gap); };
      let lo = -0.5, hi = 1;
      // pieces far apart on the map already overlap at t = -0.5 only when one wraps the other; then they move further apart
      while (!ok(lo) && lo > -64) { hi = lo; lo *= 2; }
      let o;
      if (!ok(lo)) o = onRay(s, set, { x: mx, y: my }, gap);
      else {
        if (ok(hi)) lo = hi;
        else for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; if (ok(m)) lo = m; else hi = m; }
        o = at(lo);
      }
      put(s, o);
      set.push({ polys: s.polys.map((p) => shift(p, o)), c: { x: s.c.x + o.dx, y: s.c.y + o.dy } });
    });
    if (pieces.length < 2) return out;
    return centre(shapes, set, out);
  }
  // one correction for all: the centre of the bounding box of the moved shapes on the mean of the original centroids
  function centre(shapes, set, out) {
    const xs = set.flatMap((u) => u.polys.flatMap((P) => P.map((p) => p.x))), ys = set.flatMap((u) => u.polys.flatMap((P) => P.map((p) => p.y)));
    const cx = shapes.reduce((t, s) => t + s.c.x, 0) / shapes.length, cy = shapes.reduce((t, s) => t + s.c.y, 0) / shapes.length;
    const ex = cx - (Math.min(...xs) + Math.max(...xs)) / 2, ey = cy - (Math.min(...ys) + Math.max(...ys)) / 2;
    out.forEach((o) => { o.dx += ex; o.dy += ey; });
    return out;
  }
  const api = { packAreas, polyDistance, groupsOf, sharedEdges, pointIn: inside };
  if (typeof window !== "undefined") window.AREA_MULTI_LAYOUT = api;
  if (typeof module !== "undefined") module.exports = api;
})();
