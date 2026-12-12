// Proof methods with their home in numerical-analysis/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js numerical-analysis.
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
// References from other folders: "num:<id>". Rated from memory, not checked by a specialist.
window.NUM_METHODS = {
  title: "Proof methods of numerical analysis",
  methods: [
    { id: "newton-iteration", name: "Newton iteration", size: "step", importance: 3, complexity: 2, subarea: "65H", field: [65], msc: ["65H"], msc5: "65H10",
      text: "Solves a nonlinear equation by repeatedly solving its linearization at the current point; near a simple root the error squares at each step. Used as a proof of existence (Newton–Kantorovich, Hensel's lemma, Nash–Moser) as well as an algorithm.",
      short: "Newton iteration solves a nonlinear equation by repeatedly solving its linearization; near a simple root the error squares at each step.",
      example: "num:newton-kantorovich",
      justifiedBy: ["num:newton-quadratic-convergence"],
      year: 1669, yearNote: "Raphson (1690) and Simpson (1740) developed the method further.",
      people: ["isaac-newton"] },
    { id: "stability-plus-consistency", name: "Consistency and stability imply convergence", size: "step", importance: 2, complexity: 3, subarea: "65M", field: [65], msc: ["65M", "65L"], msc5: "65M12",
      text: "Proves convergence of a discretization by showing that the exact solution nearly satisfies the scheme (consistency) and that the scheme does not amplify perturbations (stability). The general pattern behind the Lax and Dahlquist equivalence theorems.",
      short: "Stability plus consistency proves convergence of a discretization from its consistency with the exact solution and stability against perturbations.",
      example: "num:euler-convergence",
      justifiedBy: ["num:lax-equivalence-theorem", "num:dahlquist-equivalence", "num:one-step-convergence"],
      year: 1956,
      people: ["peter-lax", "robert-d-richtmyer", "germund-dahlquist"] },
    { id: "backward-error-analysis", name: "Backward error analysis", size: "step", importance: 2, complexity: 3, subarea: "65G", field: [65], msc: ["65G"], msc5: "65G50",
      text: "Shows that a computed result is the exact result for slightly perturbed data and combines this with the condition number of the problem to bound the error. Wilkinson's method for the stability of Gaussian elimination and other algorithms.",
      short: "Backward error analysis shows a computed result is exact for slightly perturbed data and bounds the error with the problem's condition number.",
      example: "num:gepp-backward-stability",
      justifiedBy: ["num:forward-error-bound", "num:rounding-model"],
      year: 1961,
      people: ["james-h-wilkinson"] },
    { id: "scaling-argument", name: "Scaling to a reference element", size: "step", importance: 2, complexity: 3, subarea: "65N", field: [65], msc: ["65N"], msc5: "65N30",
      text: "Transforms each element of a mesh affinely to one fixed reference element, proves an estimate there once (often with the Bramble–Hilbert lemma) and transforms back, tracking the powers of the mesh size that the Jacobians produce. Gives the interpolation and approximation estimates of finite element methods.",
      short: "Scaling maps each mesh element affinely to a reference element, proves an estimate there and maps back, tracking powers of the mesh size.",
      example: "num:fem-interpolation-error",
      justifiedBy: ["num:bramble-hilbert-lemma"],
      year: 1972,
      people: ["philippe-g-ciarlet", "pierre-arnaud-raviart"] },
    { id: "aubin-nitsche-duality", name: "Duality argument", size: "step", importance: 2, complexity: 4, subarea: "65N", field: [65], msc: ["65N"], msc5: "65N15",
      text: "Bounds the error of a Galerkin approximation in a weaker norm than the energy norm by solving an adjoint problem with the error as right-hand side and using Galerkin orthogonality and the regularity of the adjoint solution. Gives the extra power of the mesh size in L<sup>2</sup> error estimates.",
      short: "The duality argument bounds a Galerkin error in a weaker norm by solving an adjoint problem with the error as right-hand side.",
      example: "num:aubin-nitsche",
      year: 1968,
      people: ["jean-pierre-aubin", "joachim-nitsche"] },
  ],
};
