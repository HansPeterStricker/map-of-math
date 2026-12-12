// Relations with their home in game theory: analogies and the kinds of shared_scripts/relation-kinds.js (todo B178, B377;
// model in graphs/CLAUDE.md, section 2.8; checked by tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.GM_RELATIONS = {
  title: "Relations with their home in game theory",
  relations: [
    // B377.6 (2026-11-16): 1 relation transferred
    { kind: "generalization", from: "gm:sion-minimax-theorem", to: "gm:minimax-theorem",
      text: "The case of the bilinear payoff x<sup>T</sup>Ay on the product of two simplices." },
    // B377.5 (2026-11-16): 1 relation collected, sources in reports/B377 2026-11-16 Relationen umsetzen/vorschlaege.json
    { kind: "partial-result", from: "gm:mertens-neyman-theorem", to: "gm:stochastic-games-uniform-equilibrium",
      text: "The two-person zero-sum case, in which a uniform equilibrium payoff is the uniform value." },
  ],
  subareaAnalogies: [],
};
