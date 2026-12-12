// Profile of the area Optimization and control (todo B255). Texts by hand; the lists of the profile (main concepts and
// theorems, open conjectures, relations to other areas) come from the data. Fields:
// reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.OPT_PROFILE = {
  area: {
    about: "Choosing a best element of a set given by constraints, and steering dynamical systems by inputs. The folder " +
      "covers MSC 90 (mathematical programming and operations research), 93 (systems and control theory) and 91 without " +
      "game theory (91A, an area of its own); from 91 it holds mathematical economics, social choice and mechanism design " +
      "(91B) and mathematical finance (91G).",
    questions: [
      { text: "When does an optimum exist, how is it characterized by optimality conditions and duality, and when is a local optimum global?", ref: "90C" },
      { text: "Which optimization problems can be solved in polynomial time, and where does the boundary between convex and integer problems lie?", ref: "90C" },
      { text: "Which states can a control system reach, and which feedback makes it stable or optimal?", ref: "93B, 93C, 93D" },
      { text: "How is the state of a system estimated from noisy observations?", ref: "93E" },
      { text: "Which rules aggregate individual preferences into a collective choice or allocate goods, and which properties (efficiency, fairness, strategy-proofness) can they have together?", ref: "91B" },
    ],
    thinking: [
      { tag: "duality", text: "A minimization problem has a dual maximization problem whose values are lower bounds; equality of the two values certifies optimality." },
      { tag: "convexity", text: "For convex problems local optima are global, and separating hyperplanes give multipliers and certificates." },
      { tag: "polyhedral description", text: "A discrete problem is written as a linear program over a polytope; if the polytope is integral (for instance by total unimodularity), linear programming solves the discrete problem." },
      { tag: "dynamic programming", text: "An optimal policy is determined backwards through the value function (Bellman's principle of optimality)." },
      { tag: "Lyapunov functions", text: "Stability is shown by a function that decreases along every trajectory, without solving the equations." },
      { tag: "axioms and impossibility", text: "A list of desirable properties of a rule is shown to be inconsistent, or to determine the rule uniquely (Arrow, May, Gibbard–Satterthwaite)." },
    ],
    origin: "Lagrange multipliers (1788) and the calculus of variations treated optimization with equality constraints. " +
      "Linear programming arose around the Second World War: Kantorovich formulated planning problems in 1939, Dantzig " +
      "proposed the simplex method in 1947, and Kuhn and Tucker (1951) gave optimality conditions for nonlinear programs, " +
      "found earlier by Karush (1939). Control theory began with Maxwell's analysis of governors (1868) and the stability " +
      "criteria of Routh (1877) and Lyapunov (1892); Pontryagin's maximum principle and Kalman's state-space theory " +
      "(around 1960) gave it its modern form. Social choice goes back to Condorcet (1785) and was made axiomatic by Arrow " +
      "(1951); mathematical finance begins with Bachelier's thesis (1900).",
    events: [
      { year: 1868, text: "Maxwell: “On governors”, stability of feedback regulators" },
      { year: 1900, text: "Bachelier: Théorie de la spéculation, price models with random walks" },
      { year: 1939, text: "Kantorovich: mathematical methods for organizing and planning production" },
      { year: 1947, text: "Dantzig proposes the simplex method" },
      { year: 1956, text: "Pontryagin, Boltyanskii, Gamkrelidze: the maximum principle of optimal control" },
      { year: 1975, text: "Nobel Memorial Prize in Economics to Kantorovich and Koopmans for the theory of optimum allocation of resources" },
    ],
    sources: [
      { who: "A. Schrijver", title: "Theory of Linear and Integer Programming", year: "1986", note: "90C" },
      { who: "A. Schrijver", title: "Combinatorial Optimization: Polyhedra and Efficiency", year: "2003", note: "90C27" },
      { who: "R. T. Rockafellar", title: "Convex Analysis", year: "1970", note: "90C25" },
      { who: "S. Boyd, L. Vandenberghe", title: "Convex Optimization", year: "2004", note: "90C25" },
      { who: "E. D. Sontag", title: "Mathematical Control Theory", year: "2nd ed. 1998", note: "93" },
      { who: "A. Mas-Colell, M. D. Whinston, J. R. Green", title: "Microeconomic Theory", year: "1995", note: "91B" },
    ],
  },
};
