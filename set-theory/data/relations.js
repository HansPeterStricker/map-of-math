// Relations with their home in set theory: analogies and the kinds of shared_scripts/relation-kinds.js (todo B178, B377;
// model in graphs/CLAUDE.md, section 2.8; checked by tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.ST_RELATIONS = {
  title: "Relations with their home in set theory",
  relations: [
    // B377.6 (2026-11-16): 1 relation transferred
    { kind: "generalization", from: "ct:lawvere-fixed-point", to: "st:cantor-theorem",
      text: "In the category of sets with B = 2 and f the negation, which has no fixed point, the contrapositive of Lawvere's theorem says that no map X → 2<sup>X</sup> is surjective." },
    // B377.5 (2026-11-16): 5 relations collected, sources in reports/B377 2026-11-16 Relationen umsetzen/vorschlaege.json
    { kind: "equivalence", a: "ga:boolean-prime-ideal-theorem", b: "st:ultrafilter-lemma", over: "st:zf",
      text: "Over ZF: the lemma is the case of the power set algebra, and conversely the theorem follows from the lemma." },
    { kind: "equivalence", a: "top:tychonoff-theorem", b: "st:axiom-of-choice", over: "st:zf", who: "Kelley", year: 1950,
      text: "Over ZF Tychonoff's theorem for arbitrary compact spaces implies the axiom of choice, and conversely." },
    { kind: "equivalence", a: "st:zorn-lemma", b: "st:axiom-of-choice", over: "st:zf", by: "st:choice-equivalences",
      text: "Over ZF Zorn's lemma and the axiom of choice imply each other." },
    { kind: "equivalence", a: "st:well-ordering-theorem", b: "st:axiom-of-choice", over: "st:zf", by: "st:choice-equivalences",
      text: "Over ZF the well-ordering theorem and the axiom of choice imply each other (Zermelo 1904 for one direction)." },
    { kind: "equivalence", a: "st:zorn-lemma", b: "st:well-ordering-theorem", over: "st:zf", by: "st:choice-equivalences",
      text: "Over ZF Zorn's lemma and the well-ordering theorem imply each other." },
  ],
  subareaAnalogies: [],
};
