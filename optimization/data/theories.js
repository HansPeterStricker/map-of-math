// Theories and programs with their home in optimization/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js optimization.
//
// Fields of an entry:
//   id, name        identifier (unique among the theories of this file) and English name
//   kind            "theory" or "program"
//   formal          true at a formal system (optional)
//   state           only programs: "open" | "partly-realized" | "realized" | "abandoned"
//   aliases         further names (optional; rules of graphs/CLAUDE.md 2.1)
//   importance      1 to 5 (skill 20); complexity 1 to 5 (skill 50: of the central statements, at a program of its goal)
//   subarea, field, msc, msc5   classification as for theorems; the first class of msc gives the home folder
//   year, who       origin (optional)
//   goal            only programs, required: the goal in one or two sentences
//   formula         only formal systems: the axioms in short form
//   text            what the theory describes and what its central statements achieve
//   concepts        concepts in which the theory is formulated without belonging to it (optional)
//   isA             concepts of which the theory is a case (optional; formal systems)
//   uses            theories this one builds on (optional)
//   partOf          theories or programs this one is a part of (optional)
//   central         the central theorems of a theory or the guiding conjectures of a program; a subset of members.theorems
//                   (with the members of the parts)
//   missingCentral  names of central theorems that are not nodes yet; step 5 of todo B305 replaces them by ids in central
//   members         { concepts, theorems, methods }: the nodes that belong to the theory
//   refs            standard works: { work, loc? }, work a key of shared_scripts/references.js (optional)
// References without prefix are nodes of this folder; "<prefix>:<id>" are nodes of other folders.
window.OPT_THEORIES = {
  title: "Theories and programs of optimization and control",
  theories: [
    { id: "convex-duality-theory", name: "Convex duality theory", kind: "theory", aliases: ["Conjugate duality"], importance: 3, complexity: 3, subarea: "90C", field: [90], msc: ["90C", "49N", "52A"], msc5: "90C46", year: 1947, yearNote: "Gale, Kuhn, Tucker, Fenchel and Rockafellar developed the theory further.", period: "1947–1974", people: ["john-von-neumann"],
      text: "Assigns to a minimization problem a dual maximization problem, formed with the Lagrangian or the convex conjugate, whose value bounds the primal value from below (weak duality). Its central theorems give equality of the two values: for linear programs whenever one of them has a finite optimum, for convex programs under a constraint qualification such as Slater's condition, and in Fenchel's form for sums of convex functions. Complementary slackness, the KKT conditions and dual certificates of optimality follow from them.",
      short: "Convex duality theory pairs a minimization problem with a dual maximization problem whose value bounds it and, under conditions, equals it.",
      central: ["strong-duality-lp", "strong-duality-slater", "fenchel-duality"],
      members: {"concepts":["dual-linear-program", "lagrangian", "lagrange-dual-problem", "duality-gap", "slater-condition", "kkt-conditions", "convex-conjugate"],"theorems":["weak-duality-lp", "strong-duality-lp", "complementary-slackness", "weak-duality-lagrange", "strong-duality-slater", "kkt-sufficient-convex", "kkt-under-slater", "fenchel-moreau-theorem", "fenchel-duality", "sdp-weak-duality", "sdp-strong-duality", "gm:minimax-theorem", "fenchel-rockafellar-duality"],"methods":["duality-certificate"]} },
    { id: "general-equilibrium-theory", name: "General equilibrium theory", kind: "theory", importance: 3, complexity: 3, subarea: "91B", field: [91], msc: ["91B"], msc5: "91B50", year: 1874, yearNote: "Arrow, Debreu and McKenzie gave the modern form.", period: "1874–1959", people: ["leon-walras"],
      text: "Models an economy as a system of markets for all goods at once, with prices that clear every market simultaneously (Walrasian equilibrium). Its central theorems are the existence of an equilibrium under convexity and continuity assumptions (Arrow–Debreu, McKenzie, by a fixed point theorem) and the two welfare theorems: every equilibrium allocation is Pareto optimal, and under convexity every Pareto optimal allocation is an equilibrium after a redistribution of endowments. The Sonnenschein–Mantel–Debreu theorem limits what the theory can predict about aggregate excess demand.",
      short: "General equilibrium theory models an economy as markets for all goods at once, with prices that clear every market simultaneously.",
      central: ["walras-equilibrium-existence", "first-welfare-theorem", "second-welfare-theorem"],
      members: {
        concepts: ["exchange-economy", "walrasian-equilibrium"],
        theorems: ["walras-equilibrium-existence", "first-welfare-theorem", "second-welfare-theorem", "edgeworth-limit-theorem", "sonnenschein-mantel-debreu-theorem"],
        methods: [],
      } },
    { id: "expected-utility-theory", name: "Expected utility theory", kind: "theory", importance: 3, complexity: 2, subarea: "91B", field: [91], msc: ["91B"], msc5: "91B16", year: 1944, period: "1944–1947", people: ["john-von-neumann", "oskar-morgenstern"],
      text: "Theory of rational choice under risk. A preference relation on lotteries that is complete, transitive, continuous and satisfies the independence axiom is represented by the expected value of a utility function, unique up to positive affine transformations (von Neumann–Morgenstern). Daniel Bernoulli's resolution of the St. Petersburg paradox anticipated it, and Savage extended it to subjective probabilities.",
      short: "Expected utility theory represents rational preferences over lotteries by the expected value of a utility function.",
      central: ["von-neumann-morgenstern-utility"],
      members: {
        concepts: ["expected-utility"],
        theorems: ["von-neumann-morgenstern-utility"],
        methods: [],
      } },
    { id: "arbitrage-theory", name: "Arbitrage theory", kind: "theory", importance: 3, complexity: 4, subarea: "91G", field: [91, 60], msc: ["91G", "60H"], msc5: "91G20", year: 1973, yearNote: "Harrison, Kreps and Pliska, and later Delbaen and Schachermayer, gave the general form.", period: "1973–1994", people: ["fischer-black", "myron-scholes", "robert-c-merton"],
      text: "Mathematical theory of pricing financial derivatives by the absence of arbitrage. Its central theorem, the fundamental theorem of asset pricing, says that a market model admits no arbitrage, in a suitable sense, exactly when there is an equivalent martingale measure; prices of derivatives are then expectations of discounted payoffs under such a measure, and they are unique when the market is complete. The Black–Scholes formula is the case of a stock following geometric Brownian motion.",
      short: "Arbitrage theory prices derivatives by absence of arbitrage, as expectations of discounted payoffs under an equivalent martingale measure.",
      uses: ["pr:stochastic-calculus"],
      central: ["fundamental-theorem-asset-pricing"],
      members: {
        concepts: ["arbitrage", "equivalent-martingale-measure", "black-scholes-equation"],
        theorems: ["fundamental-theorem-asset-pricing", "black-scholes-formula"],
        methods: [],
      } },
    { id: "modern-portfolio-theory", name: "Modern portfolio theory", kind: "theory", aliases: ["Mean–variance analysis"], importance: 3, complexity: 2, subarea: "91G", field: [91], msc: ["91G"], msc5: "91G10", year: 1952, yearNote: "Tobin and Sharpe extended the theory.", period: "1952–1964", people: ["harry-markowitz"],
      text: "Markowitz's mean–variance theory of portfolio selection: an investor compares portfolios by expected return and variance, and the optimal portfolios form the efficient frontier, the solutions of a quadratic program. With a riskless asset every efficient portfolio combines the riskless asset with one tangency portfolio (Tobin's separation theorem). In market equilibrium this leads to the capital asset pricing model (Sharpe, Lintner).",
      short: "Modern portfolio theory compares portfolios by expected return and variance; the optimal ones form the efficient frontier.",
      central: ["tobin-separation-theorem"],
      members: {
        concepts: ["efficient-portfolio"],
        theorems: ["tobin-separation-theorem"],
        methods: [],
      } },
  ],
};
