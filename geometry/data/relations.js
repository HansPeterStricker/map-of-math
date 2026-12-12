// Analogies with their home in geometry (todo B178, data todo B316; model in graphs/CLAUDE.md, section 2.8; checked by
// tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.GEO_RELATIONS = {
  title: "Relations with their home in geometry",
  relations: [
    { kind: "analogy", a: "geo:alexandrov-fenchel", b: "co:matroid-log-concavity",
      text: "The coefficients of the characteristic polynomial of a matroid form a log-concave sequence as the mixed volumes of two convex bodies do by the Alexandrov–Fenchel inequality; in both cases the inequality comes from a quadratic form of Hodge–Riemann type in degree 1, for convex bodies through the Khovanskii–Teissier inequalities of toric varieties, for matroids through the Chow ring of the matroid." },
    // B377.6 (2026-11-16): 1 relation transferred
    { kind: "generalization", from: "co:tverberg-theorem", to: "geo:radon-theorem",
      text: "The case r = 2, in which (r − 1)(d + 1) + 1 = d + 2 points are partitioned into two parts." },
    // B377.5 (2026-11-16): 2 relations collected, sources in reports/B377 2026-11-16 Relationen umsetzen/vorschlaege.json
    { kind: "generalization", from: "geo:law-of-cosines", to: "geo:pythagorean-theorem",
      text: "γ = 90°, cos γ = 0; conversely c<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup> forces cos γ = 0." },
    { kind: "generalization", from: "geo:chern-gauss-bonnet", to: "geo:gauss-bonnet-global",
      text: "Dimension 2, where Pf(Ω/2π) is K dA/2π." },
  ],
  subareaAnalogies: [],
};
