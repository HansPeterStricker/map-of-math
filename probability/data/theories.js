// Theories and programs with their home in probability/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js probability.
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
window.PR_THEORIES = {
  title: "Theories and programs of probability",
  theories: [
    { id: "stochastic-calculus", name: "Stochastic calculus", kind: "theory", aliases: ["Itô calculus"], importance: 4, complexity: 4, subarea: "60H", field: [60], msc: ["60H"], msc5: "60H05", year: 1944, tags: { "wolf-prize": [1987] }, yearNote: "Doob, Meyer, Kunita and Watanabe developed the general theory.", period: "1944–", people: ["kiyosi-ito"],
      text: "Calculus of integrals and differential equations driven by Brownian motion and, more generally, by semimartingales. The Itô integral of an adapted process is defined through the Itô isometry; Itô's formula, the chain rule with an additional second-order term from the quadratic variation, is its central rule of computation. Girsanov's theorem on changes of measure, the martingale representation theorem and existence and uniqueness for stochastic differential equations complete the theory.",
      short: "Stochastic calculus treats integrals and differential equations driven by Brownian motion and semimartingales, with Itô's formula as its chain rule.",
      uses: ["martingale-theory"],
      central: ["ito-isometry", "ito-formula", "girsanov-theorem"],
      members: {"concepts":["quadratic-variation", "ito-integral", "ito-process", "stochastic-differential-equation", "local-martingale"],"theorems":["ito-isometry", "ito-formula", "girsanov-theorem", "levy-characterization", "sde-existence-uniqueness", "feynman-kac-formula", "tanaka-formula", "martingale-representation-theorem", "kakutani-dirichlet-problem", "cameron-martin-theorem", "opt:black-scholes-formula", "kolmogorov-backward-equation", "kolmogorov-forward-equation"],"methods":[]} },
    { id: "martingale-theory", name: "Martingale theory", kind: "theory", importance: 4, complexity: 3, subarea: "60G", field: [60], msc: ["60G"], msc5: "60G42", year: 1939, period: "1939–1953", people: ["jean-ville", "paul-levy", "joseph-l-doob"],
      text: "Theory of martingales, processes whose conditional expectation of the next value given the past equals the present value, as models of fair games. Doob's central theorems are the martingale convergence theorem (an L<sup>1</sup>-bounded martingale converges almost surely), the optional stopping theorem and the maximal inequalities. With the Doob and Doob–Meyer decompositions they make martingales a standard tool for limit theorems and estimates in many areas.",
      short: "Martingale theory studies processes whose conditional expectation of the next value given the past equals the present value.",
      central: ["martingale-convergence-theorem", "optional-stopping-theorem", "doob-maximal-inequality"],
      members: {
        concepts: ["martingale", "supermartingale", "upcrossing-number", "stopping-time"],
        theorems: ["martingale-transform", "optional-stopping-theorem", "doob-decomposition", "doob-upcrossing-inequality", "martingale-convergence-theorem", "doob-maximal-inequality", "doob-lp-inequality", "levy-upward-theorem", "reverse-martingale-convergence", "doob-meyer-decomposition", "azuma-hoeffding", "martingale-central-limit-theorem", "wald-identity", "gamblers-ruin"],
        methods: ["martingale-method"],
      } },
    { id: "large-deviations-theory", name: "Large deviations theory", kind: "theory", importance: 3, complexity: 4, subarea: "60F", field: [60], msc: ["60F"], msc5: "60F10", year: 1938, tags: { "abel-prize": [2007] }, yearNote: "Sanov, Varadhan, Donsker, Freidlin and Wentzell developed the theory.", period: "1938–", people: ["harald-cramer"],
      text: "Describes the exponential decay of the probabilities of rare events by a rate function I: the probability of a set behaves like e<sup>−n inf I</sup> (large deviation principle). Its central results are Cramér's theorem for sample means, Sanov's theorem for empirical measures, Schilder's theorem for Brownian motion with small noise and its extension by Freidlin and Wentzell, and Varadhan's lemma on the asymptotics of exponential integrals.",
      short: "Large deviations theory describes the exponential decay of probabilities of rare events by a rate function.",
      central: ["cramer-theorem", "sanov-theorem", "varadhan-lemma"],
      members: {
        concepts: ["cramer-rate-function", "large-deviation-principle"],
        theorems: ["cramer-theorem", "sanov-theorem", "schilder-theorem", "freidlin-wentzell-theorem", "dawson-gartner-theorem", "varadhan-lemma", "donsker-varadhan-ldp"],
        methods: [],
      } },
    { id: "extreme-value-theory", name: "Extreme value theory", kind: "theory", importance: 3, complexity: 3, subarea: "60G", field: [60, 62], msc: ["60G", "62G"], msc5: "60G70", year: 1928, yearNote: "Gnedenko, Balkema, de Haan and Pickands developed the theory.", period: "1928–1975", people: ["ronald-fisher", "l-h-c-tippett"],
      text: "Describes the distribution of maxima and of exceedances over high thresholds. The Fisher–Tippett–Gnedenko theorem says that suitably normalized maxima of independent identically distributed variables can converge only to a Gumbel, Fréchet or Weibull distribution; the Pickands–Balkema–de Haan theorem gives the generalized Pareto distribution as the limit of exceedances. Statistical methods for floods, insurance losses and financial risk rest on these limit theorems.",
      short: "Extreme value theory describes the limit distributions of normalized maxima and of exceedances over high thresholds.",
      central: ["fisher-tippett-gnedenko-theorem", "pickands-balkema-de-haan-theorem"],
      members: {
        concepts: [],
        theorems: ["fisher-tippett-gnedenko-theorem", "pickands-balkema-de-haan-theorem"],
        methods: [],
      } },
    { id: "malliavin-calculus", name: "Malliavin calculus", kind: "theory", aliases: ["Stochastic calculus of variations"], importance: 3, complexity: 5, subarea: "60H", field: [60], msc: ["60H"], msc5: "60H07", year: 1976, yearNote: "Stroock and Bismut developed the theory.", period: "1976–", people: ["paul-malliavin"],
      text: "Differential calculus on Wiener space: the Malliavin derivative of a random variable that depends on a Brownian path, its adjoint, the Skorokhod integral, and the associated Sobolev spaces. Its central result is a criterion for the existence and smoothness of densities, with which Malliavin gave a probabilistic proof of Hörmander's hypoellipticity theorem. The Clark–Ocone formula expresses the integrand in the martingale representation by the Malliavin derivative.",
      short: "Malliavin calculus is a differential calculus on Wiener space, used chiefly to prove existence and smoothness of densities of random variables.",
      uses: ["stochastic-calculus"],
      central: ["malliavin-smooth-density-criterion", "clark-ocone-theorem"],
      members: {
        concepts: ["malliavin-derivative", "malliavin-matrix"],
        theorems: ["malliavin-smooth-density-criterion", "clark-ocone-theorem"],
        methods: [],
      } },
    { id: "rough-path-theory", name: "Rough path theory", kind: "theory", importance: 2, complexity: 5, subarea: "60H", field: [60], msc: ["60L", "60H"], msc5: "60L20", year: 1998, yearNote: "Gubinelli introduced controlled paths.", period: "1998–", people: ["terry-lyons"],
      text: "Lyons' theory of differential equations driven by irregular signals such as Brownian paths. A rough path enriches a path of finite p-variation by its iterated integrals up to order ⌊p⌋; Lyons' universal limit theorem says that the solution map of a differential equation extends continuously to rough paths. The solution of a stochastic differential equation thereby becomes a continuous function of the enhanced noise, which Itô's theory does not provide.",
      short: "Rough path theory solves differential equations driven by irregular signals by enriching paths with iterated integrals, making solutions continuous.",
      central: ["universal-limit-theorem"],
      members: {
        concepts: ["rough-path"],
        theorems: ["universal-limit-theorem", "sewing-lemma"],
        methods: [],
      } },
    { id: "regularity-structures", name: "Theory of regularity structures", kind: "theory", importance: 3, complexity: 5, subarea: "60H", field: [60, 35], msc: ["60L", "60H", "35R"], msc5: "60L30", year: 2014, tags: { "fields-medal": [2014] }, period: "2014–", people: ["martin-hairer"],
      text: "Hairer's theory for giving meaning to and solving singular stochastic partial differential equations such as the KPZ equation and the dynamical Φ<sup>4</sup><sub>3</sub> model, whose nonlinearities are undefined for the rough solutions. Solutions are described locally by generalized Taylor expansions in a regularity structure; the reconstruction theorem turns such local descriptions into distributions, and renormalization removes the divergences. It extends the ideas of rough path theory from time to space-time.",
      short: "The theory of regularity structures solves singular stochastic PDEs via local generalized Taylor expansions, reconstruction and renormalization.",
      central: ["hairer-reconstruction-theorem"],
      members: {
        concepts: ["regularity-structure", "modelled-distribution"],
        theorems: ["hairer-reconstruction-theorem"],
        methods: [],
      } },
    { id: "empirical-process-theory", name: "Empirical process theory", kind: "theory", importance: 3, complexity: 4, subarea: "60F", field: [60, 62], msc: ["60F", "62G"], msc5: "60F17", year: 1933, yearNote: "Donsker, Vapnik, Chervonenkis and Dudley developed the theory.", period: "1933–", people: ["valery-glivenko", "francesco-paolo-cantelli", "andrey-kolmogorov"],
      text: "Studies the empirical measure of a sample as a random process indexed by a class of sets or functions. Its central theorems are uniform laws of large numbers (Glivenko–Cantelli classes, characterized for classes of sets by Vapnik and Chervonenkis) and uniform central limit theorems (Donsker classes), with entropy bounds such as Dudley's as the main tool. Consistency and asymptotic normality of many estimators and tests follow from them.",
      short: "Empirical process theory studies the empirical measure of a sample as a random process indexed by a class of sets or functions.",
      central: ["glivenko-cantelli", "donsker-theorem"],
      members: {
        concepts: [],
        theorems: ["glivenko-cantelli", "donsker-theorem", "sta:kolmogorov-smirnov-limit", "vapnik-chervonenkis-theorem"],
        methods: [],
      } },
  ],
};
