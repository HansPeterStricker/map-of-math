// Proof methods with their home in probability/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js probability.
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
// References from other folders: "pr:<id>". Rated from memory, not checked by a specialist.
window.PR_METHODS = {
  title: "Proof methods of probability",
  methods: [
    { id: "coupling-method", name: "Coupling", size: "tool", importance: 3, complexity: 3, subarea: "60E", field: [60], msc: ["60E", "60J"], msc5: "60E15",
      text: "Compares two random objects by constructing them on one probability space so that they agree with high probability or stay ordered. Proves convergence of Markov chains to equilibrium, monotonicity in percolation and bounds in total variation.",
      short: "Coupling compares two random objects by building them on one probability space so that they agree with high probability or stay ordered.",
      example: "pr:markov-chain-convergence-theorem",
      justifiedBy: ["pr:coupling-inequality"],
      uses: ["pr:coupling"],
      year: 1938,
      people: ["wolfgang-doeblin"] },
    { id: "martingale-method", name: "Martingale method", size: "tool", importance: 3, complexity: 3, subarea: "60G", field: [60], msc: ["60G"], msc5: "60G42",
      text: "Finds a martingale attached to a problem and uses optional stopping, convergence or concentration (Azuma) to compute probabilities or prove limits. Solves gambler's ruin, proves the strong law in some forms and concentration of combinatorial quantities.",
      short: "The martingale method attaches a martingale to a problem and uses optional stopping, convergence or concentration to obtain probabilities or limits.",
      example: "pr:gamblers-ruin",
      justifiedBy: ["pr:optional-stopping-theorem", "pr:martingale-convergence-theorem", "pr:azuma-hoeffding"],
      uses: ["pr:martingale"],
      year: 1940,
      people: ["paul-levy", "joseph-l-doob"] },
    { id: "characteristic-function-method", name: "Characteristic functions", size: "tool", importance: 3, complexity: 3, subarea: "60E", field: [60], msc: ["60E", "60F"], msc5: "60E10",
      text: "Proves convergence in distribution by showing that the Fourier transforms of the laws converge pointwise; independence turns into multiplication. The standard proof of the central limit theorem.",
      short: "Characteristic functions prove convergence in distribution by pointwise convergence of the Fourier transforms of the laws.",
      example: "pr:central-limit-theorem",
      justifiedBy: ["pr:levy-continuity-theorem", "pr:uniqueness-of-characteristic-function"],
      uses: ["pr:characteristic-function"],
      year: "1900/1925", yearNote: "Lyapunov (1900–01); Lévy (1925).",
      people: ["aleksandr-lyapunov", "paul-levy"] },
    { id: "second-moment-method-method", name: "Second moment method", size: "step", importance: 2, complexity: 2, subarea: "60E", field: [60, 5], msc: ["60E", "05C"], msc5: "60E15",
      text: "Shows that a non-negative random variable is positive with high probability by proving that its variance is small compared with the square of its mean (Chebyshev). Turán's proof of the Hardy–Ramanujan theorem and thresholds for random graphs.",
      short: "The second moment method shows a non-negative random variable is positive with high probability when its variance is small against its squared mean.",
      example: "gr:subgraph-threshold",
      justifiedBy: ["pr:second-moment-method", "pr:chebyshev-inequality"],
      year: 1934,
      people: ["pal-turan"] },
    { id: "borel-cantelli-argument", name: "Borel–Cantelli argument", size: "step", importance: 2, complexity: 2, subarea: "60F", field: [60], msc: ["60F"], msc5: "60F15",
      text: "Proves an almost sure statement by showing that the probabilities of the exceptional events have a finite sum, so that only finitely many occur; with independence the converse holds. Used for strong laws, the law of the iterated logarithm and metric number theory.",
      short: "The Borel–Cantelli argument proves almost sure statements by showing that the probabilities of the exceptional events have a finite sum.",
      example: "pr:strong-law-of-large-numbers",
      justifiedBy: ["pr:borel-cantelli-lemma", "pr:borel-cantelli-second"],
      year: 1909, yearNote: "Cantelli (1917) gave the general form.",
      people: ["emile-borel"] },
    { id: "concentration-method", name: "Concentration inequalities", size: "step", importance: 3, complexity: 3, subarea: "60E", field: [60], msc: ["60E"], msc5: "60E15",
      text: "Bounds the probability that a sum of independent variables, or a function with bounded differences, deviates from its mean by an exponential estimate obtained from the moment generating function. Used throughout probabilistic combinatorics, statistics and computer science.",
      short: "Concentration inequalities bound deviations of sums of independent variables from their mean exponentially via the moment generating function.",
      example: "pr:cramer-theorem",
      justifiedBy: ["pr:chernoff-bound", "pr:azuma-hoeffding", "pr:markov-inequality"],
      year: 1952, yearNote: "Bernstein and Hoeffding developed related bounds.",
      people: ["herman-chernoff"] },
    { id: "truncation", name: "Truncation", size: "step", importance: 2, complexity: 3, subarea: "60F", field: [60], msc: ["60F"], msc5: "60F05",
      text: "Splits a random variable into a bounded part and a tail, handles the bounded part with moment estimates and shows that the tail is negligible. Proves laws of large numbers without second moments and the Lindeberg–Feller theorem.",
      short: "Truncation splits a random variable into a bounded part, handled by moment estimates, and a tail that is shown to be negligible.",
      example: "pr:kolmogorov-three-series-theorem",
      year: "1907/1929", yearNote: "Markov (1907); Khinchin and Kolmogorov (1925); Kolmogorov (1928–29). Khinchin and Kolmogorov (1925) and Kolmogorov (1928–29) used truncation systematically.",
      people: ["andrey-markov"] },
    { id: "change-of-measure", name: "Change of measure", size: "step", importance: 3, complexity: 4, subarea: "60F", field: [60, 62], msc: ["60F", "60G", "62F"], msc5: "60F10",
      text: "Passes to an equivalent probability measure, given by a density such as a likelihood ratio or an exponential tilt e<sup>tx</sup>/M(t), under which the event of interest is typical, and pays for the change with the density. Gives lower bounds for large deviations, Girsanov's theorem, Wald's bounds and Le Cam's third lemma.",
      short: "Change of measure passes to an equivalent measure under which the event of interest is typical and accounts for the change by the density.",
      example: "pr:cramer-theorem",
      justifiedBy: ["ana:radon-nikodym"],
      year: "1932/1938", yearNote: "Esscher (1932); Cramér (1938).",
      people: ["fredrik-esscher", "harald-cramer"] },
    { id: "branching-approximation", name: "Branching process approximation", size: "step", importance: 2, complexity: 3, subarea: "60J", field: [60, 92, 5], msc: ["60J", "92D"], msc5: "60J80",
      text: "Compares the early stage of a growth process, such as an epidemic, a rare mutant or the exploration of a component in a random graph, with a Galton–Watson process with the same offspring distribution; its extinction probability and growth then describe the original process. Gives thresholds and survival probabilities.",
      short: "Branching process approximation compares the early stage of a growth process with a Galton–Watson process with the same offspring distribution.",
      example: "gr:giant-component",
      justifiedBy: ["pr:galton-watson-extinction"],
      year: 1927, yearNote: "Fisher (1930) used the same approximation.",
      people: ["j-b-s-haldane"] },
    { id: "moment-method", name: "Method of moments", size: "step", importance: 3, complexity: 3, subarea: "60F", field: [60, 15, 11], msc: ["60F", "60B"], msc5: "60F05",
      text: "Proves convergence in distribution by computing the limits of all moments and checking that they determine the limit distribution; the moments are often counted combinatorially (pairings, trees, non-crossing partitions). Proves the central limit theorem, Wigner's semicircle law and the Erdős–Kac theorem.",
      short: "The method of moments proves convergence in distribution by computing the limits of all moments and checking that they determine the limit law.",
      example: "pr:wigner-semicircle-law",
      justifiedBy: ["pr:method-of-moments"],
      year: 1887, yearNote: "Markov (1898) completed the method.",
      people: ["pafnuty-chebyshev"] },
  ],
};
