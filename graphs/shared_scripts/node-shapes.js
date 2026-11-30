// Shapes of the nodes in all graphs (user, 6 November 2026: variant "Polygons and stars" of skizzen/node-shapes.html).
// Concepts are plain polygons, theorems are stars; the number of points gives the kind of a theorem. Size is reserved
// for importance, colour for the MSC class.
//   concepts  objekt square, eigenschaft triangle, konstruktion pentagon, invariante diamond, morphismus hexagon,
//             einzelobjekt octagon (the sketch had a five-pointed star, which is the shape of a theorem); since 7 November
//             2026 relation a lying rectangle 2 : 1 (two things joined), problem a triangle pointing down (the property
//             turned over: a task instead of a condition)
//   theorems  theorem 5-pointed star, lemma 4, corollary 6, axiom 8; conjecture the 5-pointed star outlined (white
//             inside, rim in the colour of the node: outlined(kind) is true)
//   methods   circle (kind "method"; user, 6 November 2026)
//   proofs    the turnstile ⊢ of logic, “is provable from” (kind "proof"; user, 6 November 2026: variant P4 of the
//             sketch). It is drawn with a stroke, not filled: stroked(kind) is true, strokeWidth(r) gives the width.
//             Proofs lead from right to left to the theorem (user, 6 November 2026): in a graph the sign stands turned
//             by 180° (⊣, rotate = 180), the premises at the right meet the bar, the stem leads left to the theorem; in
//             running text it stands upright (⊢).
// window.NODE_SHAPES.path(kind, r) returns the SVG path (centre 0,0) for the kind of the data; r is the radius of a
// circle of about the same visual weight. Unknown kinds are drawn as a small cross, since the circle is the method.
// icon(kind, r, colour, rotate) returns the complete SVG markup of the shape (fill or stroke as the kind needs).
(function () {
  "use strict";
  const f = (x) => x.toFixed(2);
  const poly = (n, r, rot) => Array.from({ length: n }, (_, i) => {
    const a = rot + (2 * Math.PI * i) / n;
    return (i ? "L" : "M") + f(r * Math.cos(a)) + "," + f(r * Math.sin(a));
  }).join("") + "Z";
  const star = (n, r, inner, rot) => Array.from({ length: 2 * n }, (_, i) => {
    const a = rot + (Math.PI * i) / n, q = i % 2 ? r * inner : r;
    return (i ? "L" : "M") + f(q * Math.cos(a)) + "," + f(q * Math.sin(a));
  }).join("") + "Z";
  const UP = -Math.PI / 2;
  const SHAPES = {
    objekt: (r) => poly(4, r * 1.22, Math.PI / 4),
    eigenschaft: (r) => poly(3, r * 1.15, UP),
    konstruktion: (r) => poly(5, r * 1.05, UP),
    invariante: (r) => poly(4, r * 1.2, 0),
    morphismus: (r) => poly(6, r * 1.02, 0),
    einzelobjekt: (r) => poly(8, r * 1.04, Math.PI / 8),
    relation: (r) => { const w = r * 1.45, h = r * 0.72; return `M${f(-w)},${f(-h)}H${f(w)}V${f(h)}H${f(-w)}Z`; },
    problem: (r) => poly(3, r * 1.15, -UP),
    theorem: (r) => star(5, r * 1.25, 0.48, UP),
    lemma: (r) => star(4, r * 1.2, 0.45, UP),
    corollary: (r) => star(6, r * 1.15, 0.55, UP),
    conjecture: (r) => star(5, r * 1.25, 0.48, UP),
    axiom: (r) => star(8, r * 1.15, 0.6, 0),
    method: (r) => circle(r),
    proof: (r) => `M${f(-r * 0.75)},${f(-r * 1.1)}V${f(r * 1.1)}M${f(-r * 0.75)},0H${f(r * 1.1)}`,
  };
  const circle = (r) => `M${f(r)},0A${f(r)},${f(r)} 0 1,1 ${f(-r)},0A${f(r)},${f(r)} 0 1,1 ${f(r)},0Z`;
  // Greek cross for unknown kinds (an error in the data should not look like a method)
  const cross = (r) => { const a = r * 0.35, b = r; return `M${f(-a)},${f(-b)}H${f(a)}V${f(-a)}H${f(b)}V${f(a)}H${f(a)}V${f(b)}H${f(-a)}V${f(a)}H${f(-b)}V${f(-a)}H${f(-a)}Z`; };
  const path = (kind, r) => (SHAPES[kind] || cross)(r);
  const stroked = (kind) => kind === "proof";
  const strokeWidth = (r) => Math.max(1.2, r * 0.34);
  const icon = (kind, r, colour, rotate) => {
    const tr = rotate ? ` transform="rotate(${rotate})"` : "";
    return stroked(kind)
      ? `<path d="${path(kind, r)}" fill="none" stroke="${colour}" stroke-width="${f(strokeWidth(r))}" stroke-linecap="round"${tr}/>`
      : `<path d="${path(kind, r)}" fill="${colour}"${tr}/>`;
  };
  const outlined = (kind) => kind === "conjecture";
  // stroke width of the rim of an outlined shape
  const rimWidth = (r) => Math.max(1.2, r * 0.25);
  const THEOREM_KINDS = ["theorem", "lemma", "corollary", "conjecture", "axiom"];
  // the radius of a node on the screen by its importance 1 … 5, the same at every zoom, on the map, inside an area and in
  // the zoom into a theorem (user, 7 November 2026: "Absolute Größe der Knoten soll über alle Zoomstufen hinweg konstant
  // bleiben"); without importance (scale by importance off) the middle level
  const RADIUS = { 1: 2.5, 2: 3, 3: 4, 4: 5, 5: 7 };
  const radius = (imp) => RADIUS[imp] || RADIUS[3];
  // Proof nodes beside a theorem (forms A and C, user, 7 November 2026: "Beweis-Knoten anzeigen, auf die man klicken kann?
  // Neben dem Satz?"): one per proof, on a small arc right of the theorem (proofs lead from right to left to the theorem), in
  // the order of the list proofs. r is the radius of the theorem on the screen; the result gives per proof the offset x, y
  // from the centre of the theorem (pixels) and the angle (degrees) at which the sign ⊣ stands, its stem towards the
  // theorem: draw path("proof", PROOF_R) rotated by 180 + angle. Neighbours keep about gap pixels along the arc; the arc
  // spans at most about 150°, beyond that its radius grows.
  const PROOF_R = 4.5;
  const proofArc = (n, r, gap = 13) => {
    let R = r + PROOF_R + 8;
    if (n > 1) R = Math.max(R, (gap * (n - 1)) / 2.6);
    const da = n > 1 ? gap / R : 0;
    return Array.from({ length: n }, (_, i) => { const a = (i - (n - 1) / 2) * da; return { x: R * Math.cos(a), y: R * Math.sin(a), angle: (a * 180) / Math.PI, R }; });
  };
  window.NODE_SHAPES = { path, outlined, rimWidth, radius, RADIUS, stroked, strokeWidth, icon, proofArc, PROOF_R, isTheoremKind: (k) => THEOREM_KINDS.includes(k), kinds: Object.keys(SHAPES) };
})();
