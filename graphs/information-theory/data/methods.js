// Proof methods with their home in information-theory/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js information-theory.
//
// Fields of a method:
//   id, name     identifier (unique in this file) and English name
//   size         "tool" (a large tool that carries whole proofs or theories) or "step" (a small recurring step)
//   importance   1 to 5, for the whole of mathematics (skill 20-rating-importance, section 2.4)
//   area, field, msc, msc5   classification as for theorems (area: an area key of this folder)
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
    { id: "random-coding", name: "Random coding", size: "tool", importance: 3, area: "channel", field: [94], msc: ["94A"], msc5: "94A24",
      text: "Shows that good codes exist by choosing codewords at random and proving that the average error probability, over the choice of the code, tends to zero below capacity. Shannon's proof of the channel coding theorem; an early instance of the probabilistic method.",
      example: "it:channel-coding-theorem",
      justifiedBy: ["it:joint-aep"],
      year: 1948,
      who: "Shannon" },
    { id: "typical-sets", name: "Typical sets", size: "step", importance: 2, area: "source", field: [94], msc: ["94A"], msc5: "94A15",
      text: "Restricts attention to the sequences whose empirical entropy is close to the true entropy; they carry almost all probability and number about 2<sup>nH</sup>. Proves the source coding theorem and, jointly, the channel coding and Slepian–Wolf theorems.",
      example: "it:source-coding-theorem",
      justifiedBy: ["it:aep"],
      year: 1948,
      who: "Shannon; McMillan (1953)" },
    { id: "entropy-method", name: "Entropy method", size: "tool", importance: 2, area: "entropy", field: [94, 5], msc: ["94A", "05D"], msc5: "94A17",
      text: "Bounds the number of objects by the entropy of a uniformly random one and estimates that entropy with the chain rule and subadditivity (Shearer's lemma). Proves Brégman's theorem, bounds on independent sets and projections.",
      example: "it:shearer-lemma",
      justifiedBy: ["it:entropy-chain-rule", "it:entropy-subadditivity"],
      year: 1986,
      who: "Chung, Graham, Frankl, Shearer" },
    { id: "sphere-packing-count", name: "Ball counting in Hamming space", size: "step", importance: 2, area: "codes", field: [94], msc: ["94B"], msc5: "94B65",
      text: "Bounds the size of a code from above by packing disjoint Hamming balls around the codewords, and from below by greedily choosing codewords outside the balls already covered. Gives the Hamming and Gilbert–Varshamov bounds.",
      example: "it:hamming-bound",
      justifiedBy: ["it:hamming-ball-volume"],
      year: 1950,
      who: "Hamming; Gilbert (1952)" },
  ],
};
