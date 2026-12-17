// Analogies with their home in Lie theory (todo B178, data todo B316; model in graphs/CLAUDE.md, section 2.8; checked by
// tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.LIE_RELATIONS = {
  title: "Relations with their home in Lie theory",
  relations: [
    { kind: "analogy", a: "lie:kazhdan-lusztig-conjecture", b: "gt:lusztig-modular-conjecture",
      text: "Lusztig's conjecture transfers the Kazhdan–Lusztig character formula for simple highest weight modules of a complex semisimple Lie algebra to simple modules of a reductive group in characteristic p, with the affine instead of the finite Weyl group. The original is a theorem; the modular version holds for p larger than an unknown bound and fails for some p above the Coxeter number (Williamson)." },
    { kind: "analogy", a: "lie:geometric-satake", b: "lie:satake-isomorphism",
      text: "The geometric Satake equivalence is the categorical counterpart of the Satake isomorphism: G(𝒪)-equivariant perverse sheaves on the affine Grassmannian take the place of the spherical Hecke algebra. Over a finite field the traces of Frobenius on these sheaves are functions that recover the classical isomorphism (function–sheaf dictionary)." },
    // B1352 (2026-12-17): generalization between two theories (todo B1350, decision 5 a)
    { kind: "generalization", from: "lie:kac-moody-theory", to: "lie:semisimple-lie-algebra-structure-theory",
      text: "Kac–Moody algebras are defined by a generalized Cartan matrix; those whose matrix is positive definite are exactly the finite-dimensional semisimple Lie algebras, and their root systems, Weyl groups and highest weight modules specialize to the classical ones." },
  ],
  subareaAnalogies: [
    // B486.5 (2026-11-17): sources in reports/B486 2026-11-17 Woerterbuecher/sammlung.md, checked in pruefung.md
    {
      id: "groups-and-lie-algebras",
      name: "Solvable and nilpotent groups and Lie algebras",
      text: "The bracket [x, y] of a Lie algebra plays the role of the commutator xyx<sup>−1</sup>y<sup>−1</sup> of a group: the derived series and the lower central series of a Lie algebra are defined like those of a group, and solvable and nilpotent Lie algebras are the counterparts of solvable and nilpotent groups. The analogy concerns definitions and elementary closure properties of abstract groups and Lie algebras. For connected Lie groups it becomes a theorem of the Lie correspondence: such a group is solvable or nilpotent exactly when its Lie algebra is.",
      subareas: ["gt|20F", "lie|17B"],
      refs: [{ work: "WikiSolvableLieAlgebra", loc: "introduction" }, { work: "WikiNilpotentLieAlgebra", loc: "introduction" }],
      pairs: [
        { a: "gt:solvable-group", b: "lie:solvable-lie-algebra",
          text: "A Lie algebra whose derived series of iterated brackets reaches 0 corresponds to a group whose derived series of iterated commutator subgroups reaches the trivial group.",
          refs: [{ work: "WikiSolvableLieAlgebra", loc: "introduction" }] },
        { a: "gt:nilpotent-group", b: "lie:nilpotent-lie-algebra",
          text: "A Lie algebra whose lower central series reaches 0 corresponds to a group whose lower central series of commutators with the whole group reaches the trivial group.",
          refs: [{ work: "WikiNilpotentLieAlgebra", loc: "introduction" }] },
        { a: "gt:solvable-closed-under-subgroups-quotients", b: "lie:solvable-extensions",
          text: "Subalgebras, quotients and extensions of solvable Lie algebras are solvable, as subgroups, quotients and extensions of solvable groups are solvable." },
      ],
    },
  ],
};
