// Relations with their home in number theory: other topics: analogies and the kinds of shared_scripts/relation-kinds.js (todo B178, B377;
// model in graphs/CLAUDE.md, section 2.8; checked by tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.FNT_RELATIONS = {
  title: "Relations with their home in number theory: other topics",
  relations: [
    // B377.6 (2026-11-16): 1 relation transferred
    { kind: "generalization", from: "fnt:pocklington-criterion", to: "fnt:proth-theorem",
      text: "The primality criterion of Proth's theorem is the case F = 2<sup>n</sup>, which exceeds √N because k < 2<sup>n</sup>, with the single prime q = 2: a<sup>(N−1)/2</sup> ≡ −1 gives a<sup>N−1</sup> ≡ 1 and gcd(a<sup>(N−1)/2</sup> − 1, N) = 1. The converse in Proth's theorem is not part of the special case." },
    // B377.5 (2026-11-16): 3 relations collected, sources in reports/B377 2026-11-16 Relationen umsetzen/vorschlaege.json
    { kind: "partial-result", from: "fnt:smyth-theorem", to: "fnt:lehmer-conjecture",
      text: "The case of non-reciprocal polynomials, with the constant θ<sub>0</sub> ≈ 1.3247." },
    { kind: "partial-result", from: "fnt:dobrowolski-theorem", to: "fnt:lehmer-conjecture",
      text: "A lower bound for log M(α) that depends on the degree d and tends to 0 slowly, instead of a constant." },
    { kind: "partial-result", from: "fnt:roth-discrepancy-lower-bound", to: "fnt:optimal-discrepancy-conjecture",
      text: "The weaker exponent (d − 1)/2 instead of d − 1 in the lower bound for the star discrepancy." },
  ],
  subareaAnalogies: [],
};
