// Relations with their home in K-theory: analogies and the kinds of shared_scripts/relation-kinds.js (todo B178, B377;
// model in graphs/CLAUDE.md, section 2.8; checked by tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.KT_RELATIONS = {
  title: "Relations with their home in K-theory",
  relations: [
    // B377.6 (2026-11-16): 2 relations transferred
    { kind: "refutation", from: "kt:gersten-conjecture-counterexample", to: "kt:gersten-conjecture",
      text: "A two-dimensional regular local ring A of mixed characteristic (0, 5) for which K<sub>5</sub>(A) → K<sub>5</sub>(Frac A) is not injective." },
    { kind: "refutation", from: "kt:baum-connes-conjecture-counterexample", to: "kt:baum-connes-conjecture",
      text: "A countable, even finitely generated torsion-free group whose assembly map without coefficients into K<sub>0</sub>(C*<sub>r</sub>G) is not injective." },
    // B377.5 (2026-11-16): 2 relations collected, sources in reports/B377 2026-11-16 Relationen umsetzen/vorschlaege.json
    { kind: "partial-result", from: "kt:higson-kasparov", to: "kt:baum-connes-conjecture",
      text: "The case of a-T-menable groups; the version with coefficients contains the one without." },
    { kind: "partial-result", from: "kt:quillen-finite-generation", to: "kt:bass-finite-generation-conjecture",
      text: "The case of rings of integers of number fields (and of curves over finite fields), regular rings of dimension 1." },
    // B691* (2026-11-24): the projective bundle theorem for the trivial bundle of rank 2
    { kind: "generalization", from: "kt:projective-bundle-k-theory", to: "kt:fundamental-product-theorem",
      text: "The trivial bundle E = X × ℂ<sup>2</sup>: ℙ(E) = X × S<sup>2</sup>, λ<sup>1</sup>(E) = 2 and λ<sup>2</sup>(E) = 1, so the relation becomes (H − 1)<sup>2</sup> = 0." },
  ],
  subareaAnalogies: [],
};
