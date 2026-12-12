// Proof methods with their home in information-theory/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js information-theory.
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
// References from other folders: "it:<id>". Rated from memory, not checked by a specialist.
window.IT_METHODS = {
  title: "Proof methods of information theory",
  methods: [
    { id: "random-coding", name: "Random coding", size: "tool", importance: 3, complexity: 3, subarea: "channel", field: [94], msc: ["94A"], msc5: "94A24",
      text: "Shows that good codes exist by choosing codewords at random and proving that the average error probability, over the choice of the code, tends to zero below capacity. Shannon's proof of the channel coding theorem; an early instance of the probabilistic method.",
      short: "Random coding shows good codes exist by choosing codewords at random and proving the average error probability tends to zero below capacity.",
      example: "it:channel-coding-theorem",
      justifiedBy: ["it:joint-aep"],
      year: 1948,
      people: ["claude-shannon"] },
    { id: "typical-sets", name: "Typical sets", size: "step", importance: 2, complexity: 3, subarea: "source", field: [94], msc: ["94A"], msc5: "94A15",
      text: "Restricts attention to the sequences whose empirical entropy is close to the true entropy; they carry almost all probability and number about 2<sup>nH</sup>. Proves the source coding theorem and, jointly, the channel coding and Slepian–Wolf theorems.",
      short: "The typical-set method restricts to sequences with empirical entropy near the true entropy, which carry almost all probability.",
      example: "it:source-coding-theorem",
      justifiedBy: ["it:aep"],
      year: 1948, yearNote: "McMillan (1953) made the argument rigorous for ergodic sources.",
      people: ["claude-shannon"] },
    { id: "entropy-method", name: "Entropy method", size: "tool", importance: 2, complexity: 3, subarea: "entropy", field: [94, 5], msc: ["94A", "05D"], msc5: "94A17",
      text: "Bounds the number of objects by the entropy of a uniformly random one and estimates that entropy with the chain rule and subadditivity (Shearer's lemma). Proves Brégman's theorem, bounds on independent sets and projections.",
      short: "The entropy method bounds the number of objects by the entropy of a uniform random one, estimated with the chain rule and subadditivity.",
      example: "it:shearer-lemma",
      justifiedBy: ["it:entropy-chain-rule", "it:entropy-subadditivity"],
      year: 1986,
      people: ["fan-chung", "ronald-graham", "peter-frankl", "james-b-shearer"] },
    { id: "sphere-packing-count", name: "Ball counting in Hamming space", size: "step", importance: 2, complexity: 2, subarea: "codes", field: [94], msc: ["94B"], msc5: "94B65",
      text: "Bounds the size of a code from above by packing disjoint Hamming balls around the codewords, and from below by greedily choosing codewords outside the balls already covered. Gives the Hamming and Gilbert–Varshamov bounds.",
      short: "Ball counting bounds a code's size from above by packing disjoint Hamming balls and from below by greedily choosing codewords outside them.",
      example: "it:hamming-bound",
      justifiedBy: ["it:hamming-ball-volume"],
      year: 1950, yearNote: "Gilbert (1952) used the count for the lower bound.",
      people: ["richard-hamming"] },
  ],
};
