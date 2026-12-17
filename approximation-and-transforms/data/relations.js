// Relations with their home in approximation and transforms: analogies and the kinds of shared_scripts/relation-kinds.js (todo B178, B377;
// model in graphs/CLAUDE.md, section 2.8; checked by tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.APT_RELATIONS = {
  title: "Relations with their home in approximation and transforms",
  relations: [
    // B377.6 (2026-11-16): 1 relation transferred
    { kind: "generalization", from: "apt:bochner-theorem", to: "apt:herglotz-theorem",
      text: "The case of the group ℤ, whose dual group is the circle." },
    // B1389.3 (2026-12-17): first analogies of areas without one
    { kind: "analogy", a: "apt:weierstrass-approximation-theorem", b: "cs:universal-approximation-theorem",
      text: "Polynomials are dense in the continuous functions on a closed interval; for a continuous activation function that is not a polynomial, the functions computed by neural networks with one hidden layer, finite sums of shifted and scaled activation functions, are dense in the continuous functions on a compact set. Neither says how many terms a given accuracy needs; the Stone–Weierstrass theorem contains the first and gives one proof of the second for suitable activation functions." },
  ],
  subareaAnalogies: [],
};
