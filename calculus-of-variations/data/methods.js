// Proof methods with their home in calculus-of-variations/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js calculus-of-variations.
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
// References from other folders: "cv:<id>". Rated from memory, not checked by a specialist.
window.CV_METHODS = {
  title: "Proof methods of the calculus of variations",
  methods: [
    { id: "direct-method-method", name: "Direct method", size: "tool", importance: 3, complexity: 3, subarea: "49J", field: [49], msc: ["49J"], msc5: "49J45",
      text: "Proves that a functional has a minimizer by taking a minimizing sequence, extracting a weakly convergent subsequence by compactness and passing to the limit by lower semicontinuity. Hilbert's answer to the objections against the Dirichlet principle; the basic existence method of the subject.",
      short: "The direct method obtains a minimizer as the limit of a weakly convergent minimizing subsequence, using compactness and lower semicontinuity.",
      example: "cv:dirichlet-principle",
      justifiedBy: ["cv:direct-method", "fa:weak-compactness-reflexive", "cv:convex-weakly-lsc"],
      year: 1900, yearNote: "Tonelli developed the method systematically.",
      people: ["david-hilbert"] },
    { id: "first-variation", name: "First variation", size: "step", importance: 3, complexity: 2, subarea: "49K", field: [49], msc: ["49K"], msc5: "49K05",
      text: "Derives necessary conditions for a minimizer by perturbing it in a direction and setting the derivative with respect to the size of the perturbation to zero; the fundamental lemma turns the integral condition into a differential equation. Gives the Euler–Lagrange equations, geodesics and minimal surfaces.",
      short: "The first variation perturbs a minimizer in a direction and sets the derivative to zero, giving necessary conditions such as Euler–Lagrange equations.",
      example: "cv:euler-lagrange-equation-theorem",
      justifiedBy: ["cv:fundamental-lemma", "cv:first-variation-vanishes"],
      uses: ["cv:lagrangian"],
      year: 1755,
      people: ["joseph-louis-lagrange", "leonhard-euler"] },
    { id: "lagrange-multipliers", name: "Lagrange multipliers", size: "step", importance: 3, complexity: 2, subarea: "49K", field: [49, 90], msc: ["49K", "90C"], msc5: "49K21",
      text: "Finds extrema under constraints by looking for critical points of the function plus multiples of the constraints; at a regular extremum the gradients are linearly dependent. Used in mechanics, economics, geometry and optimization (Karush–Kuhn–Tucker).",
      short: "Lagrange multipliers find constrained extrema as critical points of the function plus multiples of the constraints.",
      example: "cv:isoperimetric-extremals-circles",
      justifiedBy: ["cv:euler-multiplier-rule", "ana:implicit-function-theorem"],
      uses: ["opt:lagrangian"],
      year: 1788,
      people: ["joseph-louis-lagrange"] },
    { id: "gamma-convergence-method", name: "Γ-convergence", size: "tool", importance: 2, complexity: 4, subarea: "49J", field: [49], msc: ["49J"], msc5: "49J45",
      text: "Describes the limit of a family of variational problems by a limit functional whose minimizers are the limits of the minimizers. Used for homogenization, phase transitions and thin structures.",
      short: "Γ-convergence describes the limit of a family of variational problems by a limit functional whose minimizers are the limits of the minimizers.",
      example: "cv:modica-mortola",
      justifiedBy: ["cv:gamma-convergence-minimizers"],
      year: 1975,
      people: ["ennio-de-giorgi"] },
    { id: "needle-variations", name: "Needle variations", size: "step", importance: 2, complexity: 3, subarea: "49K", field: [49, 93], msc: ["49K"], msc5: "49K15",
      text: "Changes an optimal curve or control only on a very short interval, to an arbitrary slope or value, and computes the first-order change of the cost; since the change is not small in the sup norm, it gives conditions that ordinary variations miss. Weierstrass's necessary condition and Pontryagin's maximum principle.",
      short: "Needle variations change an optimal curve or control only on a very short interval and compute the first-order change of the cost.",
      example: "cv:pontryagin-maximum-principle",
      year: 1879, yearNote: "McShane (1939) and Pontryagin (1956) used them in control theory.",
      people: ["karl-weierstrass"] },
  ],
};
