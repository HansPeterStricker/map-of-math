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
    // B1389.3 (2026-12-17): first analogies of areas without one
    { kind: "analogy", a: "kt:farrell-jones-conjecture", b: "kt:baum-connes-conjecture",
      text: "Both conjectures say that an assembly map from an equivariant homology of a classifying space to a K-theory of the group is an isomorphism: Farrell–Jones for the algebraic K-theory and L-theory of the group ring R[G], with the family of virtually cyclic subgroups, Baum–Connes for the topological K-theory of the reduced group C*-algebra, with the family of finite subgroups. The Baum–Connes conjecture with coefficients is false; no counterexample to the Farrell–Jones conjecture is known." },
    { kind: "analogy", a: "kt:algebraic-k-theory", b: "kt:topological-k-theory",
      text: "Projective modules over a ring play the role of vector bundles over a space (for the ring of continuous functions on a compact space exactly, by the Serre–Swan theorem), and the Grothendieck group K<sub>0</sub> is formed in the same way on both sides. Grothendieck's K-group of coherent sheaves came first, Atiyah and Hirzebruch modelled topological K-theory on it; the higher groups differ: Quillen's algebraic K-groups are not periodic, topological K-theory is periodic by Bott periodicity." },
    { kind: "analogy", a: "kt:homotopy-invariance-regular", b: "kt:bundle-homotopy-invariance",
      text: "The polynomial ring R[t] plays the role of the cylinder X × [0, 1]: the K-theory of a regular ring does not change from R to R[t], as vector bundles do not change along a homotopy. For rings that are not regular the nil groups NK<sub>n</sub>(R) measure the difference; A<sup>1</sup>-homotopy theory takes the affine line in place of the unit interval." },
  ],
  subareaAnalogies: [],
};
