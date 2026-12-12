// Stubs of edges at the border of an area (todo B143, spec reports/B143 2026-11-11 Externe Kanten/spec.md; plan
// reports/B175 2026-11-11 Kantenarten und Knotengruppen/plan.md, task 4). Pure geometry without DOM, also loaded in Node
// (tests/test-ext-edges.js). Used by area-interior.js (placeOutsideMap: the external edges of the area in focus as stubs a
// little beyond its border); todo B187 will use it for the neighbourhood (a symbol at the free end: x, y, dx, dy).
//   State: none.
//   api (window.AREA_STUBS):
//     inPoly(poly, p) → boolean: p inside the polygon poly ({x, y}[]), even-odd rule
//     cut(cv, inside, beyond, fromEnd, away) → { d, x, y, dx, dy } | null: the part of the quadratic curve cv ({ x1, y1, x2, y2,
//       c }, as PROOF_TREE.curve returns it) from its end inside (the start, or the end with fromEnd) to the first place outside
//       plus beyond: the arc length, or, with the function away(p) (distance of p to the border), until p is beyond away from
//       the border; x, y the free end, dx, dy the unit direction there (away from the area); null when the curve does not leave
//       the area. Split after de Casteljau; the exit is found by sampling (64 places) and halving, the end with away by halving.
//     outlineDist(poly, p) → the distance of p to the outline of the polygon poly
// Loaded before area-interior.js (list extra of tests/make-overview.js).
(function () {
  "use strict";
  function inPoly(poly, p) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const a = poly[i], b = poly[j];
      if ((a.y > p.y) !== (b.y > p.y) && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) inside = !inside;
    }
    return inside;
  }
  // the quadratic curve from the end inside: P0 inside, P1 control, P2 the other end
  const at = (Q, t) => { const u = 1 - t; return { x: u * u * Q[0].x + 2 * u * t * Q[1].x + t * t * Q[2].x, y: u * u * Q[0].y + 2 * u * t * Q[1].y + t * t * Q[2].y }; };
  const tangent = (Q, t) => { const x = 2 * (1 - t) * (Q[1].x - Q[0].x) + 2 * t * (Q[2].x - Q[1].x), y = 2 * (1 - t) * (Q[1].y - Q[0].y) + 2 * t * (Q[2].y - Q[1].y), l = Math.hypot(x, y) || 1; return { x: x / l, y: y / l }; };
  // the first part [0, t] of the curve after de Casteljau: its control point
  const splitControl = (Q, t) => ({ x: Q[0].x + (Q[1].x - Q[0].x) * t, y: Q[0].y + (Q[1].y - Q[0].y) * t });
  function outlineDist(poly, p) {
    let d = Infinity;
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length], dx = b.x - a.x, dy = b.y - a.y, l = dx * dx + dy * dy || 1;
      const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / l));
      d = Math.min(d, Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy));
    }
    return d;
  }
  function cut(cv, inside, beyond, fromEnd, away) {
    const A = { x: cv.x1, y: cv.y1 }, B = { x: cv.x2, y: cv.y2 };
    const Q = fromEnd ? [B, cv.c, A] : [A, cv.c, B];
    const N = 64;
    let t0 = null;
    for (let i = 1; i <= N; i++) { if (!inside(at(Q, i / N))) { t0 = i / N; break; } }
    if (t0 == null) return null;
    // halve between the last place inside and the first outside
    let lo = t0 - 1 / N, hi = t0;
    for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; if (inside(at(Q, m))) lo = m; else hi = m; }
    // on until beyond is reached, at most to the other end: with away by halving between the exit and the end (the distance
    // from the border grows along the curve), else by the arc length in small steps
    let t = hi, p = at(Q, t);
    if (away) {
      if (away(at(Q, 1)) <= beyond) t = 1;
      else { let a = hi, b = 1; for (let k = 0; k < 24; k++) { const m = (a + b) / 2; if (away(at(Q, m)) < beyond) a = m; else b = m; } t = b; }
      p = at(Q, t);
    } else {
      let len = 0;
      const step = 1 / 2048;
      while (len < beyond && t < 1) { const t2 = Math.min(1, t + step), q = at(Q, t2); len += Math.hypot(q.x - p.x, q.y - p.y); t = t2; p = q; }
    }
    const c = splitControl(Q, t), d = tangent(Q, t), f = (v) => v.toFixed(2);
    return { d: `M${f(Q[0].x)},${f(Q[0].y)}Q${f(c.x)},${f(c.y)} ${f(p.x)},${f(p.y)}`, x: p.x, y: p.y, dx: d.x, dy: d.y };
  }
  const STUBS = { inPoly, outlineDist, cut };
  if (typeof window !== "undefined") window.AREA_STUBS = STUBS;
  if (typeof module !== "undefined") module.exports = STUBS;
})();
