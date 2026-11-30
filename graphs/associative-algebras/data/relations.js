// Analogies with their home in associative algebras (todo B178, data todo B316; model in graphs/CLAUDE.md, section 2.8; checked by
// tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.AA_RELATIONS = {
  title: "Relations with their home in associative algebras",
  relations: [
    { kind: "analogy", a: "aa:double-centralizer-theorem", b: "fa:bicommutant-theorem",
      text: "Both say that an algebra of operators is its own double commutant: in finite dimension a semisimple algebra exactly, on a Hilbert space a unital *-algebra up to closure in the weak operator topology. In finite dimension a unital *-algebra is semisimple and the two statements agree; in infinite dimension the bicommutant theorem needs the topology and is proved by projections, not by the structure of semisimple algebras." },
    // B377.6 (2026-11-16): 1 relation transferred
    { kind: "generalization", from: "aa:schur-lemma-modules", to: "rt:schur-lemma",
      text: "Representations of a group G over k are modules over the group algebra k[G]; irreducible representations are simple modules and intertwining maps are module homomorphisms." },
    // B377.6 (2026-11-16): 2 relations transferred
    { kind: "refutation", from: "aa:kaplansky-zero-divisor-conjecture-counterexample", to: "aa:kaplansky-zero-divisor-conjecture",
      text: "A finitely presented torsion-free group G whose group algebra over the field 𝔽<sub>2</sub> has zero divisors." },
    { kind: "refutation", from: "aa:kaplansky-unit-conjecture-counterexample", to: "aa:kaplansky-unit-conjecture",
      text: "A non-trivial unit in the group algebra over 𝔽<sub>2</sub> of the torsion-free Promislow group." },
  ],
  subareaAnalogies: [],
};
