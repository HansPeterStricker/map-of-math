// Analogies with their home in logic (todo B178, data todo B316; model in graphs/CLAUDE.md, section 2.8; checked by
// tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.LO_RELATIONS = {
  title: "Relations with their home in logic",
  relations: [
    { kind: "analogy", a: "lo:curry-howard", b: "ct:lambek-ccc-lambda-calculus",
      text: "Curry–Howard matches formulas with types and proofs with terms; Lambek matches types with objects and terms with morphisms of a cartesian closed category. Together they form the Curry–Howard–Lambek correspondence: conjunction, implication and truth correspond to product types, function types and the unit type and to products, exponentials and the terminal object, normalization of proofs to β-reduction and to equality of morphisms.",
      refs: [{ work: "LS1986", loc: "Part I" }, { work: "Lambek1980" }] },
    // B1352 (2026-12-17): generalization between two theories (todo B1350, decision 5 a)
    { kind: "generalization", from: "lo:system-f", to: "lo:simply-typed-lambda-calculus",
      text: "The simply typed λ-calculus is the fragment of System F without type variables and without abstraction and application over types." },
  ],
  subareaAnalogies: [],
};
