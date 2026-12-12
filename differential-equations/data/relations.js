// Relations with their home in differential equations: analogies and the kinds of shared_scripts/relation-kinds.js (todo B178, B377;
// model in graphs/CLAUDE.md, section 2.8; checked by tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.DE_RELATIONS = {
  title: "Relations with their home in differential equations",
  relations: [
    // B377.5 (2026-11-16): 1 relation collected, sources in reports/B377 2026-11-16 Relationen umsetzen/vorschlaege.json
    { kind: "generalization", from: "de:babuska-lax-milgram", to: "de:lax-milgram",
      text: "U = V and a coercive form B, which satisfies the inf-sup condition." },
  ],
  subareaAnalogies: [
    // B486.5 (2026-11-17): sources in reports/B486 2026-11-17 Woerterbuecher/sammlung.md, checked in pruefung.md
    {
      id: "spectral-geometry-and-spectral-graph-theory",
      name: "Spectral geometry and spectral graph theory",
      text: "A finite graph behaves like a closed Riemannian manifold in its spectral theory: the Laplacian of the graph takes the place of the Laplace–Beltrami operator, sets of edges that cut the graph take the place of hypersurfaces, and on both sides the first non-zero eigenvalue is bounded below by a multiple of the square of an isoperimetric constant; an upper bound in terms of the constant holds for every graph, on a manifold only under a lower bound on the Ricci curvature (Buser). Chung's account of spectral graph theory is built on this correspondence; the discrete versions carry the names of the continuous ones.",
      subareas: ["de|58J", "gr|05C"],
      refs: [{ work: "Chung1997", loc: "§1.1, §1.2, §2.1" }],
      pairs: [
        { a: "de:laplace-beltrami-operator", b: "gr:laplacian-matrix",
          text: "The Laplacian of a graph acts on functions on the vertices as the Laplace–Beltrami operator acts on functions on the manifold, and the eigenvalues of both are extremal values of the quotient of the squared gradient by the squared function.",
          refs: [{ work: "Chung1997", loc: "§1.2" }] },
        { a: "de:cheeger-constant", b: "gr:edge-expansion",
          text: "The edge expansion, the smallest ratio of the number of edges leaving a set of vertices to the size of the set, is the counterpart of the Cheeger constant, the smallest ratio of the area of a hypersurface to the volume it cuts off.",
          refs: [{ work: "Chung1997", loc: "§2.1, §2.2" }] },
        { a: "de:cheeger-inequality", b: "gr:discrete-cheeger-inequality",
          text: "The Cheeger inequality for graphs bounds the spectral gap of the graph from below by a multiple of the square of the edge expansion, as Cheeger's inequality bounds the first non-zero eigenvalue of a closed manifold from below by h<sup>2</sup>/4.",
          refs: [{ work: "Chung1997", loc: "§1.1; §2.1" }] },
      ],
    },
  ],
};
