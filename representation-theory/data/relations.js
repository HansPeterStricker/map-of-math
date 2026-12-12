// Analogies with their home in representation theory (todo B178, data todo B316; model in graphs/CLAUDE.md, section 2.8; checked by
// tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.RT_RELATIONS = {
  title: "Relations with their home in representation theory",
  relations: [
    { kind: "analogy", a: "rt:mathieu-moonshine", b: "rt:monstrous-moonshine",
      text: "As for the Monster and the modular function j, the coefficients of a modular object are dimensions of representations of a sporadic group: here the Mathieu group M<sub>24</sub> and a mock modular form from the elliptic genus of a K3 surface. The existence of the M<sub>24</sub>-module is proved, but unlike the moonshine module no natural construction of it is known." },
    { kind: "analogy", a: "rt:kazhdan-lusztig-positivity", b: "co:top-heavy-conjecture",
      text: "Elias, Proudfoot and Wakefield defined Kazhdan–Lusztig polynomials of matroids after those of Coxeter groups; their non-negativity is part of the top-heavy statement. In both cases positivity was first known only where a variety exists (Schubert varieties of Weyl groups, realizable matroids) and was extended by proving hard Lefschetz and Hodge–Riemann relations for an algebraic substitute (Soergel bimodules, the intersection cohomology module of the matroid)." },
    // B377.6 (2026-11-16): 1 relation transferred
    { kind: "partial-result", from: "rt:chuang-rouquier", to: "rt:broue-conjecture",
      text: "Together with the result of Chuang and Kessar (2002), the case of the symmetric groups." },
  ],
  subareaAnalogies: [],
};
