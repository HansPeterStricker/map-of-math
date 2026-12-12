// Proof methods with their home in optimization/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js optimization.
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
// References from other folders: "opt:<id>". Rated from memory, not checked by a specialist.
window.OPT_METHODS = {
  title: "Proof methods of optimization and control",
  methods: [
    { id: "duality-certificate", name: "Duality bound", size: "step", importance: 3, complexity: 2, subarea: "90C", field: [90], msc: ["90C"], msc5: "90C05",
      text: "Proves that a feasible solution is optimal, or bounds the optimum, by exhibiting a feasible solution of the dual problem with the same value. Behind min–max theorems in combinatorics (max-flow min-cut, Kőnig) and approximation algorithms.",
      short: "The duality bound proves a feasible solution optimal, or bounds the optimum, by exhibiting a dual feasible solution with the same value.",
      example: "opt:max-flow-min-cut",
      justifiedBy: ["opt:weak-duality-lp", "opt:strong-duality-lp"],
      year: 1947, yearNote: "Gale, Kuhn and Tucker (1951) used the bound systematically.",
      people: ["john-von-neumann"] },
    { id: "dynamic-programming", name: "Dynamic programming", size: "tool", importance: 3, complexity: 2, subarea: "90C", field: [90, 49], msc: ["90C", "49L"], msc5: "90C39",
      text: "Solves an optimization over sequences of decisions by computing the value function backwards in time from Bellman's principle that tails of optimal policies are optimal. Gives the Hamilton–Jacobi–Bellman equation, algorithms for Markov decision processes and shortest paths.",
      short: "Dynamic programming solves sequential decision problems by computing the value function backwards in time from Bellman's principle.",
      example: "opt:value-iteration-convergence",
      justifiedBy: ["cv:bellman-principle", "opt:bellman-principle-of-optimality"],
      uses: ["opt:markov-decision-process"],
      year: 1957,
      people: ["richard-bellman"] },
    { id: "lp-relaxation-rounding", name: "Relaxation and rounding", size: "step", importance: 2, complexity: 3, subarea: "90C", field: [90, 68], msc: ["90C", "68W"], msc5: "90C27",
      text: "Replaces an integer program by a linear or semidefinite relaxation, solves it and rounds the fractional solution, comparing its value with the relaxation. Gives approximation algorithms such as Goemans–Williamson for maximum cut.",
      short: "Relaxation and rounding solves a linear or semidefinite relaxation of an integer program and rounds the fractional solution.",
      example: "opt:goemans-williamson",
      year: 1975, yearNote: "Goemans and Williamson (1995) extended it to semidefinite relaxations.",
      people: ["laszlo-lovasz"] },
    { id: "total-unimodularity-argument", name: "Integrality by total unimodularity", size: "step", importance: 2, complexity: 3, subarea: "90C", field: [90], msc: ["90C"], msc5: "90C10",
      text: "Shows that a linear program has an integral optimum by proving that its constraint matrix is totally unimodular, so that every vertex is integral. Turns combinatorial optimization problems on bipartite graphs and networks into linear programs.",
      short: "Integrality by total unimodularity shows that a linear program with a totally unimodular constraint matrix has integral vertices and optima.",
      example: "opt:integral-flow-theorem",
      justifiedBy: ["opt:tu-integral-polyhedron", "opt:incidence-matrices-tu"],
      year: 1956,
      people: ["alan-j-hoffman", "joseph-kruskal"] },
    { id: "pivotal-voter", name: "Pivotal voter argument", size: "step", importance: 2, complexity: 2, subarea: "91B", field: [91], msc: ["91B"], msc5: "91B14",
      text: "Changes the preference profile one voter at a time and finds the voter at whose change the social outcome flips; independence of irrelevant alternatives then shows that this voter decides other comparisons as well, so she is a dictator. Short proofs of Arrow's and the Gibbard–Satterthwaite theorems.",
      short: "The pivotal voter argument changes preferences one voter at a time to find the voter who flips the outcome and shows this voter is a dictator.",
      example: "opt:arrow-impossibility",
      year: 1980, yearNote: "Geanakoplos (2005) used it for short proofs of Arrow's theorem.",
      people: ["salvador-barbera"] },
  ],
};
