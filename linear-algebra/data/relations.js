// Relations with their home in linear algebra: analogies and the kinds of shared_scripts/relation-kinds.js (todo B178, B377;
// model in graphs/CLAUDE.md, section 2.8; checked by tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.LA_RELATIONS = {
  title: "Relations with their home in linear algebra",
  relations: [
    // B377.6 (2026-11-16): 2 relations transferred
    { kind: "generalization", from: "la:cauchy-binet-formula", to: "la:lagrange-identity",
      text: "Cauchy–Binet for the 2 × n matrix M with rows a and b: det(MM<sup>T</sup>) = |a|<sup>2</sup>|b|<sup>2</sup> − ⟨a, b⟩<sup>2</sup> is the sum of the squares of the 2 × 2 minors of M." },
    { kind: "generalization", from: "la:courant-fischer-min-max", to: "la:rayleigh-ritz-theorem",
      text: "The cases k = 1 and k = n of the min-max formula give the largest and the smallest eigenvalue as the maximum and the minimum of the Rayleigh quotient." },
    // B1389.3 (2026-12-17): first analogies of areas without one
    { kind: "analogy", a: "la:basis", b: "gr:spanning-tree", who: "Whitney", year: 1935,
      text: "Linearly independent sets of vectors behave like edge sets without cycles: a basis is a maximal independent set, as a spanning tree is a maximal edge set without a cycle in a connected graph, and in both cases all maximal sets have the same size. Whitney took these common properties as the axioms of a matroid, which contains both." },
    { kind: "analogy", a: "la:spectral-theorem", b: "de:sturm-liouville-theorem",
      text: "A real symmetric matrix has real eigenvalues and an orthonormal basis of eigenvectors; a regular Sturm–Liouville operator, a symmetric differential operator, has real eigenvalues and an orthonormal basis of eigenfunctions in L<sup>2</sup>. In the infinite-dimensional case there are infinitely many eigenvalues tending to ∞; the spectral theorem for compact self-adjoint operators, applied to the inverse, contains both." },
  ],
  subareaAnalogies: [],
};
