// Relations with their home in functional analysis: analogies and the kinds of shared_scripts/relation-kinds.js (todo B178, B377;
// model in graphs/CLAUDE.md, section 2.8; checked by tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.FA_RELATIONS = {
  title: "Relations with their home in functional analysis",
  relations: [
    // B377.6 (2026-11-16): 2 relations transferred
    { kind: "generalization", from: "fa:lomonosov-theorem", to: "fa:aronszajn-smith-theorem",
      text: "A non-zero compact operator commutes with itself, so Lomonosov's theorem gives an invariant subspace for every compact operator on a complex Banach space of infinite dimension." },
    { kind: "generalization", from: "fa:browder-minty-theorem", to: "de:lax-milgram",
      text: "The case of the bounded linear operator u ↦ B(u, ·) from H to H*, which coercivity of B makes coercive and strongly monotone." },
    // B377.5 (2026-11-16): 3 relations collected, sources in reports/B377 2026-11-16 Relationen umsetzen/vorschlaege.json
    { kind: "partial-result", from: "fa:aronszajn-smith-theorem", to: "fa:invariant-subspace-problem",
      text: "The case of compact operators." },
    { kind: "partial-result", from: "fa:lomonosov-theorem", to: "fa:invariant-subspace-problem",
      text: "The case of operators that commute with a non-zero compact operator." },
    { kind: "generalization", from: "fa:stone-weierstrass", to: "apt:weierstrass-approximation-theorem",
      text: "The compact space [a, b] and the algebra of polynomials, which contains the constants and separates points." },
  ],
  subareaAnalogies: [],
};
