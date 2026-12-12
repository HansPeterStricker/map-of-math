// Relations with their home in topology: analogies and the kinds of shared_scripts/relation-kinds.js (todo B178, B377;
// model in graphs/CLAUDE.md, section 2.8; checked by tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.TOP_RELATIONS = {
  title: "Relations with their home in topology",
  relations: [
    // B377.6 (2026-11-16): 4 relations transferred
    { kind: "generalization", from: "fa:caristi-fixed-point-theorem", to: "top:banach-fixed-point",
      text: "For a contraction with constant q < 1 the function φ(x) = d(x, f(x))/(1 − q) satisfies Caristi's condition, which gives a fixed point; its uniqueness follows directly from the contraction property." },
    { kind: "generalization", from: "top:jordan-brouwer-separation", to: "top:jordan-curve-theorem",
      text: "The case n = 2: a simple closed curve is an embedded S<sup>1</sup> in S<sup>2</sup> = ℝ<sup>2</sup> ∪ {∞}." },
    { kind: "generalization", from: "top:stokes-theorem", to: "ana:green-theorem",
      text: "Stokes' theorem for the 1-form P dx + Q dy on a bounded plane region, whose exterior derivative is (∂Q/∂x − ∂P/∂y) dx ∧ dy." },
    { kind: "generalization", from: "top:stokes-theorem", to: "ana:divergence-theorem",
      text: "Stokes' theorem for the (n − 1)-form obtained by inserting F into the volume form of ℝ<sup>n</sup>; its exterior derivative is div F times the volume form, and its restriction to the boundary is F·ν dS." },
    // B377.5 (2026-11-16): 4 relations collected, sources in reports/B377 2026-11-16 Relationen umsetzen/vorschlaege.json
    { kind: "generalization", from: "fa:schauder-fixed-point-theorem", to: "top:brouwer-fixed-point-theorem",
      text: "The Banach space ℝ<sup>n</sup> and the compact convex set D<sup>n</sup>." },
    { kind: "generalization", from: "top:kakutani-fixed-point-theorem", to: "top:brouwer-fixed-point-theorem",
      text: "Single-valued maps F(x) = {f(x)} on the disk." },
    { kind: "generalization", from: "top:lefschetz-fixed-point-theorem", to: "top:brouwer-fixed-point-theorem",
      text: "The disk, which is contractible, so that the Lefschetz number of every self-map is 1." },
    { kind: "generalization", from: "top:stokes-theorem", to: "ana:fundamental-theorem-of-calculus",
      text: "The manifold [a, b] and a 0-form F; this gives the second part, ∫ F′ = F(b) − F(a), for smooth F; the first part and the case of a continuous integrand are not contained." },
  ],
  subareaAnalogies: [],
};
