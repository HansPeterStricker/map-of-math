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
  ],
  subareaAnalogies: [],
};
