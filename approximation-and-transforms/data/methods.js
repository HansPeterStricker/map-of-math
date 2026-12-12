// Proof methods with their home in approximation-and-transforms/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js approximation-and-transforms.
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
// References from other folders: "apt:<id>". Rated from memory, not checked by a specialist.
window.APT_METHODS = {
  title: "Proof methods of approximation and transforms",
  methods: [
    { id: "laplace-method", name: "Laplace's method and saddle points", size: "tool", importance: 3, complexity: 3, subarea: "approximation", field: [41], msc: ["41A"], msc5: "41A60",
      text: "Finds the asymptotics of an integral with a large parameter from the neighbourhood of the maximum of the exponent (or, in the complex plane, of a saddle point after moving the contour). Gives Stirling's formula and asymptotics of special functions and of coefficients of generating functions.",
      short: "Laplace's method finds the asymptotics of an integral with a large parameter from the neighbourhood of the maximum of the exponent or a saddle point.",
      example: "ana:stirling-formula",
      year: 1774, yearNote: "Riemann and Debye developed the saddle-point method.",
      people: ["pierre-simon-laplace"] },
    { id: "transform-method", name: "Integral transform method", size: "tool", importance: 3, complexity: 3, subarea: "transforms", field: [44], msc: ["44A"], msc5: "44A10",
      text: "Turns a differential, difference or convolution equation into an algebraic one by a Laplace, Mellin or Fourier transform, solves it and inverts the transform. Standard for linear equations with constant coefficients and for convolution identities.",
      short: "The integral transform method turns a differential, difference or convolution equation into an algebraic one, solves it and inverts the transform.",
      example: "apt:laplace-transform-linear-ode",
      justifiedBy: ["apt:bromwich-inversion"],
      year: 1782, yearNote: "Heaviside and Doetsch developed the operational use.",
      people: ["pierre-simon-laplace"] },
    { id: "functional-equation-substitution", name: "Substitution in functional equations", size: "step", importance: 2, complexity: 2, subarea: "difference-functional", field: [39], msc: ["39B"], msc5: "39B22",
      text: "Determines all solutions of a functional equation by substituting special values, deriving the values on the integers and the rationals, and extending with a regularity hypothesis (continuity, monotonicity, measurability). Cauchy's method for f(x + y) = f(x) + f(y).",
      short: "Substitution in functional equations finds all solutions by substituting special values, deriving values on the rationals and extending by regularity.",
      example: "apt:cauchy-continuous-solutions",
      justifiedBy: ["apt:cauchy-additive-rational-linear"],
      uses: ["apt:cauchy-functional-equation"],
      year: 1821,
      people: ["augustin-louis-cauchy"] },
  ],
};
