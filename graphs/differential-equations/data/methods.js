// Proof methods with their home in differential-equations/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js differential-equations.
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
// References from other folders: "de:<id>". Rated from memory, not checked by a specialist.
window.DE_METHODS = {
  title: "Proof methods of differential equations",
  methods: [
    { id: "picard-iteration", name: "Successive approximation", size: "step", importance: 3, complexity: 2, subarea: "34A", field: [34], msc: ["34A"], msc5: "34A12",
      text: "Writes an equation as a fixed point problem u = T(u), usually through an integral equation, and iterates T from a starting guess; a contraction gives convergence, existence and uniqueness. Proves Picard–Lindelöf, the implicit function theorem and local existence for nonlinear PDE.",
      example: "de:picard-lindelof",
      justifiedBy: ["de:integral-equation-equivalence", "de:gronwall-inequality"],
      uses: ["fa:contraction-mapping"],
      year: 1890, yearNote: "Liouville (1838) used successive approximations earlier.",
      people: ["emile-picard"] },
    { id: "energy-method", name: "Energy method", size: "step", importance: 3, complexity: 3, subarea: "35B", field: [35], msc: ["35B"], msc5: "35B45",
      text: "Multiplies an equation by the solution or a derivative and integrates by parts to obtain a quantity that is conserved or decreases. Proves uniqueness, stability and a priori bounds for heat, wave and fluid equations.",
      example: "de:heat-energy-uniqueness",
      justifiedBy: ["ana:integration-by-parts"],
      year: 1928,
      people: ["richard-courant", "kurt-otto-friedrichs", "hans-lewy"] },
    { id: "maximum-principle-method", name: "Maximum principle", size: "step", importance: 3, complexity: 3, subarea: "35B", field: [35], msc: ["35B", "35J"], msc5: "35B50",
      text: "Compares a solution with a sub- or supersolution and uses that an elliptic or parabolic expression has the right sign at an interior maximum. Gives uniqueness, comparison and a priori bounds without integral estimates.",
      example: "de:dirichlet-problem-uniqueness",
      justifiedBy: ["de:weak-maximum-principle-elliptic", "de:strong-maximum-principle-harmonic"],
      year: 1927,
      people: ["eberhard-hopf"] },
    { id: "a-priori-estimates", name: "A priori estimates and the method of continuity", size: "tool", importance: 3, complexity: 4, subarea: "35J", field: [35], msc: ["35J", "35B"], msc5: "35J60",
      text: "Proves bounds that every solution must satisfy, before knowing that solutions exist, and uses them to deform a solvable problem into the given one (continuity method) or to pass to the limit in approximations. The standard route to existence for nonlinear elliptic equations, such as the Calabi–Yau theorem.",
      example: "geo:calabi-yau-theorem",
      justifiedBy: ["de:schauder-estimates"],
      year: 1934, yearNote: "Sergei Bernstein used a priori estimates earlier.",
      people: ["juliusz-schauder"] },
    { id: "weak-formulation", name: "Weak formulation and Galerkin approximation", size: "tool", importance: 3, complexity: 4, subarea: "35J", field: [35, 65], msc: ["35J", "35D", "65N"], msc5: "35J20",
      text: "Replaces the equation by an integral identity against test functions, solves it in a Sobolev space (Lax–Milgram, Galerkin approximation in finite-dimensional subspaces) and then proves regularity. Foundation of the modern theory of elliptic and parabolic equations and of finite elements.",
      example: "de:weak-solution-existence",
      justifiedBy: ["de:lax-milgram"],
      uses: ["de:weak-solution", "fa:sobolev-space"],
      year: 1915, yearNote: "Leray and Sobolev developed weak formulations in the 1930s.",
      people: ["boris-galerkin"] },
    { id: "bootstrap-regularity", name: "Bootstrap argument", size: "step", year: "1930/1960", yearNote: "Earliest source not determined.", importance: 2, complexity: 4, subarea: "35B", field: [35], msc: ["35B"], msc5: "35B65",
      text: "Improves the regularity of a solution step by step: the equation shows that a known degree of smoothness implies a higher one, and iterating gives smoothness. Proves elliptic regularity and smoothness of harmonic maps and minimal surfaces.",
      example: "de:elliptic-smoothness",
      justifiedBy: ["de:interior-regularity"] },
    { id: "separation-of-variables", name: "Separation of variables", size: "step", importance: 3, complexity: 2, subarea: "35P", field: [35], msc: ["35P", "35C"], msc5: "35P10",
      text: "Looks for solutions of a linear PDE as products of functions of single variables, which leads to ordinary eigenvalue problems, and superposes them as an eigenfunction expansion. Fourier's method for heat conduction; Sturm–Liouville theory justifies it.",
      example: "de:heat-equation-fourier-series",
      justifiedBy: ["de:dirichlet-eigenfunctions-basis", "de:sturm-liouville-theorem", "de:superposition-principle"],
      year: 1807, yearNote: "D'Alembert and Daniel Bernoulli used it earlier for the vibrating string.",
      people: ["joseph-fourier"] },
    { id: "characteristics", name: "Method of characteristics", size: "step", importance: 2, complexity: 3, subarea: "35F", field: [35], msc: ["35F"], msc5: "35F10",
      text: "Solves a first-order PDE by following curves along which it reduces to an ODE. Gives local solutions and shows where shocks form in conservation laws.",
      example: "de:method-of-characteristics",
      year: "1770/1779", yearNote: "Lagrange (1772, 1779), Monge (1770s); Cauchy (1819).",
      people: ["joseph-louis-lagrange", "gaspard-monge"] },
    { id: "fundamental-solution-method", name: "Fundamental solutions and Green's functions", size: "tool", importance: 3, complexity: 3, subarea: "35J", field: [35, 34], msc: ["35J", "35A"], msc5: "35J08",
      text: "Represents solutions of a linear equation as convolutions with a fundamental solution, or as integrals against a Green's function that encodes the boundary conditions. Gives explicit solution formulas, estimates and regularity.",
      example: "de:poisson-equation-solution",
      justifiedBy: ["de:laplace-fundamental-solution"],
      year: 1828,
      people: ["george-green"] },
    { id: "method-of-majorants", name: "Method of majorants", size: "step", importance: 2, complexity: 3, subarea: "35A", field: [35, 34], msc: ["35A", "34M"], msc5: "35A10",
      text: "Proves convergence of a formal power series solution by comparing it, coefficient by coefficient, with the series solution of a simpler problem with explicit solution whose coefficients are larger. Cauchy's method for analytic differential equations; it gives the Cauchy–Kovalevskaya theorem and Frobenius series.",
      example: "de:cauchy-kovalevskaya",
      justifiedBy: ["ana:cauchy-hadamard"],
      year: 1842,
      people: ["augustin-louis-cauchy"] },
    { id: "doubling-of-variables", name: "Doubling of variables", size: "step", importance: 2, complexity: 4, subarea: "35L", field: [35], msc: ["35L", "35D"], msc5: "35L65",
      text: "Compares two weak, entropy or viscosity solutions u(x) and v(y) as functions of independent variables, adds a penalty or test function that concentrates on x = y and lets it concentrate; this gives an L<sup>1</sup> contraction or a comparison principle and hence uniqueness. Kruzhkov's method for conservation laws, taken over for viscosity solutions by Crandall, Ishii and Lions.",
      example: "de:kruzhkov-theorem",
      year: 1970,
      people: ["stanislav-kruzhkov"] },
    { id: "convex-integration-euler", name: "Convex integration for the Euler equations", size: "tool", importance: 3, complexity: 5, subarea: "35Q", field: [35, 76], msc: ["35Q", "35D", "76B"], msc5: "35Q31",
      text: "Constructs weak solutions of the incompressible Euler equations by writing them as a linear system together with a pointwise non-convex constraint (a differential inclusion) and adding, step by step, highly oscillating plane waves or Beltrami flows that reduce the error, the Reynolds stress, in the spirit of the convex integration of Nash and Gromov. It gives bounded weak solutions with compact support in time and Hölder continuous solutions that do not conserve energy.",
      example: "mp:onsager-conjecture-theorem",
      uses: ["euler-equations"],
      year: 2007, tags: { "shaw-prize": [2026] }, yearNote: "De Lellis and Székelyhidi, preprint (2007), Ann. of Math. 170 (2009); Scheffer (1993) and Shnirelman (1997) had constructed earlier weak solutions with compact support in time.",
      people: ["camillo-de-lellis", "laszlo-szekelyhidi"] },
    { id: "parametrix", name: "Parametrix", size: "tool", importance: 2, complexity: 5, subarea: "35J", field: [35, 58], msc: ["35J", "35S", "58J"], msc5: "35J15",
      text: "Constructs an approximate inverse or approximate fundamental solution of an elliptic or parabolic operator from the solutions of frozen or flat model problems and corrects it with an error term that is smoothing or of high order. Gives Fredholm properties, regularity and heat kernel expansions.",
      example: "de:elliptic-operators-fredholm",
      year: 1907, yearNote: "Hilbert introduced the name.",
      people: ["eugenio-elia-levi"] },
    { id: "freezing-coefficients", name: "Freezing the coefficients", size: "step", importance: 2, complexity: 4, subarea: "35J", field: [35], msc: ["35J"], msc5: "35J15",
      text: "Treats an equation with variable coefficients near a point as the equation with coefficients frozen at that point plus a small perturbation; estimates for constant coefficients and the continuity of the coefficients give local estimates, which a partition of unity combines. Gives Schauder and L<sup>p</sup> estimates and parametrices.",
      example: "de:schauder-estimates",
      year: 1934, yearNote: "Korn (1907) used the idea earlier.",
      people: ["juliusz-schauder"] },
  ],
};
