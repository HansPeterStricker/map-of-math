// Profile of the area Geometry (todo B255). Texts by hand; the lists of the profile (main concepts and theorems, open
// conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.GEO_PROFILE = {
  area: {
    about: "Geometry in the sense of MSC 51, 52A and 53: the foundations of Euclidean, projective and hyperbolic geometry, " +
      "finite geometries, convex sets and convex bodies, and the differential geometry of curves, surfaces, Riemannian and " +
      "symplectic manifolds, including the Ricci flow. Algebraic geometry, topology and discrete geometry (52B, 52C) are " +
      "separate areas.",
    questions: [
      { text: "Which axioms characterize Euclidean, hyperbolic and projective geometry, and which theorems depend on which axioms?", ref: "51A, 51F, 51M" },
      { text: "How does curvature restrict the topology and the shape of a surface or a Riemannian manifold?", ref: "53A, 53C" },
      { text: "Which convex bodies minimize or maximize volume, surface area or width under a given constraint?", ref: "52A" },
      { text: "Which local invariants does a geometric structure have: curvature for a Riemannian metric, none for a symplectic form?", ref: "53B, 53D" },
      { text: "How does the Ricci flow deform a metric, and which singularities can form?", ref: "53E" },
    ],
    thinking: [
      { tag: "transformation groups", text: "A geometry is a space together with a group of transformations; its theorems are the statements invariant under the group (Klein)." },
      { tag: "synthetic and analytic", text: "Theorems are proved from axioms of incidence, order and congruence, or by coordinates; Hilbert reconstructs a coordinate field from the axioms." },
      { tag: "curvature and model spaces", text: "Second-order invariants of a metric (Gauss, sectional and Ricci curvature) are compared with those of the spaces of constant curvature." },
      { tag: "local to global", text: "Integrals of local curvature give global topological invariants, as in the Gauss–Bonnet theorem." },
      { tag: "variational problems", text: "Geodesics, minimal surfaces and isoperimetric problems are critical points of length, area or volume." },
      { tag: "symmetrization", text: "A convex body is made more symmetric step by step (Steiner symmetrization) without increasing the quantity to be minimized." },
    ],
    origin: "Euclid's <i>Elements</i> (around 300 BC) gave geometry its deductive form. Projective geometry goes back to " +
      "Desargues and Pascal in the seventeenth century and was developed by Poncelet in the nineteenth. Gauss founded the " +
      "intrinsic geometry of surfaces in 1827; Lobachevsky and Bolyai published non-Euclidean geometry around 1830, and " +
      "Riemann's lecture of 1854 introduced manifolds with a metric. Klein's Erlangen program (1872) organized geometries by " +
      "their transformation groups, and Hilbert's <i>Grundlagen der Geometrie</i> (1899) gave complete axioms for Euclidean " +
      "geometry. Minkowski founded the theory of convex bodies around 1900; in the twentieth century global Riemannian " +
      "geometry, symplectic geometry and geometric flows became the main fields.",
    events: [
      { year: 1827, text: "Gauss: Disquisitiones generales circa superficies curvas" },
      { year: 1854, text: "Riemann: lecture on the hypotheses on which geometry is based" },
      { year: 1872, text: "Klein: Erlangen program" },
      { year: 1899, text: "Hilbert: Grundlagen der Geometrie" },
      { year: 1917, text: "Levi-Civita: parallel transport" },
      { year: 1982, text: "Hamilton: Ricci flow, three-manifolds with positive Ricci curvature" },
    ],
    sources: [
      { who: "R. Hartshorne", title: "Geometry: Euclid and Beyond", year: "2000" },
      { who: "H. S. M. Coxeter", title: "Introduction to Geometry", year: "2nd ed. 1969" },
      { who: "M. P. do Carmo", title: "Differential Geometry of Curves and Surfaces", year: "2nd ed. 2016" },
      { who: "M. P. do Carmo", title: "Riemannian Geometry", year: "1992" },
      { who: "R. Schneider", title: "Convex Bodies: The Brunn–Minkowski Theory", year: "2nd ed. 2014" },
      { who: "D. McDuff, D. Salamon", title: "Introduction to Symplectic Topology", year: "3rd ed. 2017" },
    ],
  },
};
