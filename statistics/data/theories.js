// Theories and programs with their home in statistics/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js statistics.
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
window.STA_THEORIES = {
  title: "Theories and programs of statistics",
  theories: [
    { id: "le-cam-theory", name: "Le Cam's theory of statistical experiments", kind: "theory", aliases: ["Le Cam theory"], importance: 2, complexity: 5, subarea: "62B", field: [62], msc: ["62B", "62F"], msc5: "62B15", year: 1953, yearNote: "Hájek contributed the convolution and minimax theorems.", period: "1953–1986", people: ["lucien-le-cam"],
      text: "Compares statistical models (experiments) by how well decisions can be made in them, through Le Cam's deficiency distance, and studies the limits of sequences of experiments. Its central results are the local asymptotic normality of smooth parametric models, Le Cam's three lemmas on contiguity, Hájek's convolution theorem and the local asymptotic minimax theorem. Together they show that no regular estimator is asymptotically better than the maximum likelihood estimator.",
      short: "Le Cam's theory compares statistical experiments by how well decisions can be made in them and studies limits of sequences of experiments.",
      central: ["local-asymptotic-normality", "hajek-convolution-theorem", "local-asymptotic-minimax"],
      members: {
        concepts: ["contiguity"],
        theorems: ["local-asymptotic-normality", "le-cam-first-lemma", "le-cam-third-lemma", "hajek-convolution-theorem", "local-asymptotic-minimax", "bernstein-von-mises"],
        methods: ["local-asymptotic-method"],
      } },
    { id: "neyman-pearson-theory", name: "Neyman–Pearson theory", kind: "theory", importance: 3, complexity: 3, subarea: "62F", field: [62], msc: ["62F"], msc5: "62F03", year: 1928, period: "1928–1933", people: ["jerzy-neyman", "egon-pearson"],
      text: "Theory of hypothesis testing as a decision between a null hypothesis and an alternative with controlled error probabilities: among the tests of a given size one seeks the most powerful. The Neyman–Pearson lemma shows that likelihood ratio tests are most powerful for simple hypotheses; the Karlin–Rubin theorem extends this to uniformly most powerful tests of one-sided hypotheses in families with monotone likelihood ratio. Confidence sets arise by inverting such tests.",
      short: "Neyman–Pearson theory treats hypothesis testing as a decision with controlled error probabilities, seeking the most powerful test of given size.",
      central: ["neyman-pearson-lemma"],
      members: {
        concepts: ["size-of-test", "power-function", "ump-test", "monotone-likelihood-ratio"],
        theorems: ["neyman-pearson-lemma", "karlin-rubin"],
        methods: [],
      } },
    { id: "information-geometry", name: "Information geometry", kind: "theory", importance: 2, complexity: 4, subarea: "62B", field: [62, 53], msc: ["62B", "53B"], msc5: "62B11", year: 1945, yearNote: "Chentsov and Amari developed the theory.", period: "1945–1985", people: ["c-r-rao"],
      text: "Treats a parametric family of probability distributions as a Riemannian manifold with the Fisher information as metric (Rao) and a dual pair of affine connections. Chentsov's theorem characterizes the Fisher metric, on families over a finite sample space, as the only Riemannian metric invariant under sufficient statistics, up to a constant factor. Exponential and mixture families are dually flat, and the Kullback–Leibler divergence is the canonical divergence of this structure (Amari, Nagaoka).",
      short: "Information geometry treats a parametric family of distributions as a Riemannian manifold with the Fisher information as metric.",
      central: ["chentsov-theorem", "exponential-family-dually-flat", "information-pythagorean-theorem"],
      members: {
        concepts: ["fisher-rao-metric", "dual-connections", "alpha-connection"],
        theorems: ["chentsov-theorem", "alpha-connections-dual", "exponential-family-dually-flat", "information-pythagorean-theorem", "normal-fisher-hyperbolic"],
        methods: [],
      } },
  ],
};
