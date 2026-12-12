// Proof methods with their home in statistics/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js statistics.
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
// References from other folders: "sta:<id>". Rated from memory, not checked by a specialist.
window.STA_METHODS = {
  title: "Proof methods of statistics",
  methods: [
    { id: "delta-method-method", name: "Delta method", size: "step", importance: 2, complexity: 2, subarea: "62E", field: [62], msc: ["62E"], msc5: "62E20",
      text: "Transfers asymptotic normality from an estimator to a smooth function of it by a first-order Taylor expansion, with the derivative scaling the variance. Gives limit laws of transformed statistics and variance-stabilizing transformations.",
      short: "The delta method transfers asymptotic normality from an estimator to a smooth function of it by a first-order Taylor expansion.",
      example: "sta:mle-asymptotic-normality",
      justifiedBy: ["sta:delta-method", "pr:slutsky-theorem"],
      year: 1946,
      people: ["harald-cramer"] },
    { id: "rao-blackwellization", name: "Conditioning on a sufficient statistic", size: "step", importance: 2, complexity: 3, subarea: "62F", field: [62], msc: ["62F", "62B"], msc5: "62F10",
      text: "Improves an estimator by replacing it with its conditional expectation given a sufficient statistic, which keeps the mean and does not increase the risk under convex loss. With completeness it yields unique minimum-variance unbiased estimators.",
      short: "Conditioning on a sufficient statistic improves an estimator by its conditional expectation, keeping the mean and not increasing convex risk.",
      example: "sta:lehmann-scheffe",
      justifiedBy: ["sta:rao-blackwell", "pr:conditional-jensen-inequality"],
      year: 1945,
      people: ["c-r-rao", "david-blackwell"] },
    { id: "local-asymptotic-method", name: "Local asymptotic normality", size: "tool", importance: 2, complexity: 4, subarea: "62F", field: [62], msc: ["62F", "62E"], msc5: "62F12",
      text: "Approximates a smooth statistical model near a parameter by a Gaussian shift experiment and transfers optimality results from it, using contiguity and Le Cam's lemmas. Proves asymptotic efficiency bounds and the convolution theorem.",
      short: "Local asymptotic normality approximates a smooth model near a parameter by a Gaussian shift and transfers optimality results from it.",
      example: "sta:hajek-convolution-theorem",
      justifiedBy: ["sta:local-asymptotic-normality", "sta:le-cam-third-lemma"],
      year: 1960,
      people: ["lucien-le-cam"] },
  ],
};
