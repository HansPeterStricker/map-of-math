// Profile of the area Calculus of variations (todo B255). Texts by hand; the lists of the profile (main concepts and
// theorems, open conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.CV_PROFILE = {
  area: {
    about: "Extremal problems for functionals, that is, real-valued functions on spaces of curves, surfaces, maps or " +
      "measures: necessary and sufficient conditions for a minimum, existence of minimizers, and their regularity. The " +
      "folder covers MSC 49, which also contains optimal control, minimal surfaces and currents, and optimal transport.",
    questions: [
      { text: "Does a functional attain its infimum, and in which class of functions or measures must one look for a minimizer?", ref: "49J" },
      { text: "Which equations and inequalities does a minimizer satisfy, and when are they sufficient for a minimum?", ref: "49K" },
      { text: "How smooth is a minimizer, and where can it have singularities?", ref: "49N, 49Q" },
      { text: "How should a system be steered so that a given cost is minimal, and which equation does the optimal cost satisfy?", ref: "49K, 49L" },
      { text: "What is the cheapest way to transport one mass distribution to another, and which geometry on the space of measures does this cost define?", ref: "49Q" },
    ],
    thinking: [
      { tag: "first variation", text: "A candidate is perturbed by εη and the functional differentiated at ε = 0; requiring the derivative to vanish for all η gives the Euler–Lagrange equation." },
      { tag: "direct method", text: "A minimizing sequence has a subsequence converging in a weak topology, and lower semicontinuity of the functional makes the limit a minimizer; convexity is the decisive condition." },
      { tag: "duality", text: "A minimization problem is paired with a maximization problem of the same value (convex duality, Kantorovich duality); a solution of the dual problem certifies optimality." },
      { tag: "value function", text: "The optimal cost as a function of the initial state satisfies a Hamilton–Jacobi–Bellman equation in the viscosity sense; dynamic programming then gives the optimal control." },
      { tag: "relaxation", text: "If no minimizer exists, the functional is replaced by its lower semicontinuous envelope, or the problem is posed for measures or currents, where minimizers exist." },
      { tag: "symmetries", text: "A symmetry of the functional gives a conserved quantity for the Euler–Lagrange equation (Noether)." },
    ],
    origin: "Johann Bernoulli's brachistochrone problem (1696) and its solutions by several mathematicians began the area. " +
      "Euler derived the equation of extremals by discretization (1744), and Lagrange introduced the method of variations " +
      "in 1755. Legendre, Jacobi and Weierstrass found second-order and sufficient conditions in the 19th century, while " +
      "Hamilton and Jacobi tied the area to mechanics. Hilbert's 19th, 20th and 23rd problems (1900) and the debate over the " +
      "Dirichlet principle led to direct methods, developed by Hilbert, Lebesgue and Tonelli. Optimal control arose in the " +
      "1950s with Pontryagin's maximum principle and Bellman's dynamic programming; optimal transport, posed by Monge (1781) " +
      "and reformulated by Kantorovich (1942), became a main branch from the 1990s.",
    events: [
      { year: 1696, text: "Johann Bernoulli poses the brachistochrone problem in the Acta Eruditorum" },
      { year: 1744, text: "Euler: Methodus inveniendi lineas curvas maximi minimive proprietate gaudentes" },
      { year: 1781, text: "Monge: Mémoire sur la théorie des déblais et des remblais, the first transport problem" },
      { year: 1900, text: "Hilbert's 23rd problem asks for the further development of the methods of the calculus of variations" },
      { year: 1957, text: "Bellman: Dynamic Programming" },
    ],
    sources: [
      { who: "I. M. Gelfand, S. V. Fomin", title: "Calculus of Variations", year: "1963", note: "classical theory, 49K" },
      { who: "B. Dacorogna", title: "Direct Methods in the Calculus of Variations", year: "2nd ed. 2008", note: "49J" },
      { who: "M. Giaquinta, S. Hildebrandt", title: "Calculus of Variations I, II", year: "1996" },
      { who: "W. H. Fleming, R. W. Rishel", title: "Deterministic and Stochastic Optimal Control", year: "1975", note: "optimal control" },
      { who: "L. Simon", title: "Lectures on Geometric Measure Theory", year: "1983", note: "minimal surfaces, currents" },
      { who: "C. Villani", title: "Topics in Optimal Transportation", year: "2003", note: "optimal transport" },
    ],
  },
};
