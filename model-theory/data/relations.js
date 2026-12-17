// Relations with their home in model theory: analogies and the kinds of shared_scripts/relation-kinds.js (todo B178, B377;
// model in graphs/CLAUDE.md, section 2.8; checked by tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.MT_RELATIONS = {
  title: "Relations with their home in model theory",
  relations: [
    // B377.5 (2026-11-16): 1 relation collected, sources in reports/B377 2026-11-16 Relationen umsetzen/vorschlaege.json
    { kind: "partial-result", from: "mt:morley-countable-models", to: "mt:vaught-conjecture",
      text: "The weaker dichotomy with at most ℵ<sub>1</sub> instead of at most ℵ<sub>0</sub> countable models; only the case of ℵ<sub>1</sub> models without the continuum hypothesis remains." },
    // B1389.3 (2026-12-17): first analogies of areas without one
    { kind: "analogy", a: "mt:tarski-seidenberg", b: "ag:chevalley-constructible-image",
      text: "Projections of semialgebraic sets over a real closed field are semialgebraic; images of constructible sets under morphisms of varieties over an algebraically closed field are constructible. Both are the geometric form of quantifier elimination, for real closed and for algebraically closed fields; the real case needs inequalities, the algebraically closed case only equations and their negations." },
    { kind: "analogy", a: "mt:hrushovski-mordell-lang", b: "ar:mordell-lang",
      text: "Hrushovski's Mordell–Lang theorem over function fields is the counterpart of the Mordell–Lang theorem over number fields: the points of a subgroup of finite rank, respectively the rational points, on a subvariety of an abelian variety lie on finitely many cosets. Over function fields the condition of trace zero excludes the varieties defined over the constant field, which have no counterpart over number fields; Hrushovski's model-theoretic proof works in every characteristic." },
    { kind: "analogy", a: "mt:morley-rank", b: "ca:krull-dimension",
      text: "Morley rank measures a definable set by chains of infinitely many disjoint definable subsets, as Krull dimension measures a ring by chains of prime ideals; both serve as a dimension. For a set definable in an algebraically closed field the Morley rank equals the dimension of its Zariski closure; in general the Morley rank is an ordinal or does not exist." },
  ],
  subareaAnalogies: [],
};
