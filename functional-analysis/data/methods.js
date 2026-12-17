// Proof methods with their home in functional-analysis/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js functional-analysis.
//
// Fields of a method:
//   id, name     identifier (unique in this file) and English name
//   size         "tool" (a large tool that carries whole proofs or theories) or "step" (a small recurring step)
//   importance   1 to 5, for the whole of mathematics (skill 20-rating-importance, section 2.4)
//   subarea, field, msc, msc5   classification as for theorems (subarea: a subarea key of this folder)
//   text         what the method does and when it applies; synonyms
//   example      a typical theorem proved with the method ("<prefix>:<id>")
//   justifiedBy  theorems that prove that the method is correct (optional)
//   uses         concepts the method needs (optional)
//   year, who    first use or first systematic use (optional)
// The proofs that apply a method name it in their field `methods` (data/theorem-graph.js; assigned in a later step).
// References from other folders: "fa:<id>". Rated from memory, not checked by a specialist.
window.FA_METHODS = {
  title: "Proof methods of functional analysis",
  methods: [
    { id: "density-argument", name: "Density argument", size: "step", year: "1885/1930", yearNote: "Earliest source not determined.", importance: 3, complexity: 3, subarea: "banach", field: [46], msc: ["46E", "46B"], msc5: "46E35",
      text: "Proves an identity or an estimate for a dense class of nice elements (smooth functions, polynomials, finite-rank operators) and extends it to all elements by continuity. Defines the Fourier transform on L<sup>2</sup> and the trace on Sobolev spaces.",
      short: "The density argument proves an identity or estimate for a dense class of nice elements and extends it to all elements by continuity.",
      example: "ana:plancherel-theorem",
      justifiedBy: ["fa:continuous-dense-in-lp", "fa:meyers-serrin"] },
    { id: "separation-argument", name: "Separation by a functional", size: "step", importance: 3, complexity: 3, subarea: "banach", field: [46], msc: ["46A"], msc5: "46A22",
      text: "Shows that a point lies in a closed convex set by proving that no continuous linear functional separates them; conversely obtains a functional from a geometric separation. Proves duality theorems in optimization and approximation (Farkas, Runge, Müntz).",
      short: "Separation by a functional shows a point lies in a closed convex set by proving that no continuous linear functional separates them.",
      example: "opt:farkas-lemma",
      justifiedBy: ["fa:hahn-banach-theorem", "geo:separating-hyperplane"],
      year: 1927,
      people: ["hans-hahn", "stefan-banach"] },
    { id: "mollification", name: "Mollification", size: "step", importance: 2, complexity: 3, subarea: "function-spaces", field: [46], msc: ["46E"], msc5: "46E35",
      text: "Convolves a function with a smooth approximate identity to obtain smooth functions that converge to it in L<sup>p</sup> or Sobolev norm. Proves density of smooth functions and regularity statements for weak solutions.",
      short: "Mollification convolves a function with a smooth approximate identity to get smooth functions converging to it in L<sup>p</sup> or Sobolev norm.",
      example: "fa:meyers-serrin",
      year: 1944, tags: { "lean-blueprint": ["numerics-vector-potentials"] },
      people: ["kurt-otto-friedrichs"] },
    { id: "functional-calculus-method", name: "Functional calculus", size: "step", importance: 2, complexity: 4, subarea: "operators", field: [47], msc: ["47A"], msc5: "47A60",
      text: "Defines f(T) for an operator T and a function f on its spectrum and transfers inequalities and identities from functions to operators. Gives square roots of positive operators, polar decompositions and spectral projections.",
      short: "Functional calculus defines f(T) for an operator T and a function f on its spectrum and transfers identities from functions to operators.",
      example: "fa:stone-theorem",
      justifiedBy: ["fa:spectral-theorem-self-adjoint"],
      year: 1932, yearNote: "F. Riesz developed the holomorphic functional calculus.",
      people: ["john-von-neumann"] },
    { id: "weak-holomorphy", name: "Reduction to scalar functions by functionals", size: "step", importance: 2, complexity: 3, subarea: "operators", field: [46, 47], msc: ["46G", "47A"], msc5: "46G20",
      text: "Applies every bounded linear functional to a vector-valued function, such as the resolvent of an operator, and uses theorems on scalar holomorphic functions (Liouville, Laurent expansion); Hahn–Banach and the uniform boundedness principle carry the conclusions back to the vector-valued function. Also called weak holomorphy.",
      short: "Reduction to scalar functions applies bounded linear functionals to a vector-valued function and carries scalar holomorphic theorems back to it.",
      example: "fa:spectrum-nonempty-compact",
      justifiedBy: ["fa:hahn-banach-theorem"],
      year: 1938, yearNote: "Gelfand (1941) used the same method.",
      people: ["nelson-dunford"] },
    { id: "complex-interpolation", name: "Complex interpolation", size: "tool", importance: 2, complexity: 4, subarea: "banach", field: [46, 42], msc: ["46B", "42B"], msc5: "46B70",
      text: "Embeds an operator in an analytic family indexed by a complex strip and bounds it on the two boundary lines; the three-lines lemma, a form of the maximum modulus principle, gives the bounds for the spaces in between. Thorin's proof of the Riesz–Thorin theorem; Calderón made it a functor on pairs of Banach spaces.",
      short: "Complex interpolation embeds an operator in an analytic family over a strip and bounds it in between via the three-lines lemma.",
      example: "fa:riesz-thorin-theorem",
      justifiedBy: ["ana:maximum-modulus-principle"],
      year: 1939, yearNote: "Calderón (1964) developed the complex method of interpolation.",
      people: ["olof-thorin"] },
  ],
};
