// Relations with their home in optimization and control: analogies and the kinds of shared_scripts/relation-kinds.js (todo B178, B377;
// model in graphs/CLAUDE.md, section 2.8; checked by tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.OPT_RELATIONS = {
  title: "Relations with their home in optimization and control",
  relations: [
    // B377.6 (2026-11-16): 2 relations transferred
    { kind: "generalization", from: "opt:strong-duality-lp", to: "gm:minimax-theorem",
      text: "The row player's problem of maximizing the guaranteed payoff over the simplex is a linear program, and the column player's problem is its dual; both are feasible, so their optimal values agree." },
    { kind: "equivalence", a: "opt:strong-duality-lp", b: "gm:minimax-theorem", who: "George Dantzig; Ilan Adler", year: 2013,
      text: "Dantzig (1951) reduced every linear program to a symmetric zero-sum game; Adler (2013) closed the remaining gap of this reduction, so that each theorem can be derived from the other." },
  ],
  subareaAnalogies: [],
};
