// Proof methods with their home in further-number-theory/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js further-number-theory.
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
// References from other folders: "fnt:<id>". Rated from memory, not checked by a specialist.
window.FNT_METHODS = {
  title: "Proof methods of further number theory",
  methods: [
    { id: "weyl-differencing", name: "Exponential sums and Weyl differencing", size: "tool", importance: 2, complexity: 3, subarea: "11L", field: [11], msc: ["11L", "11K"], msc5: "11L15",
      text: "Proves equidistribution or counts solutions by estimating exponential sums; squaring the sum and shifting the variable (Weyl differencing, van der Corput) lowers the degree of the phase step by step. Basis of Weyl's equidistribution theorem, Vinogradov's work and the circle method.",
      short: "Weyl differencing estimates exponential sums by squaring the sum and shifting the variable, which lowers the degree of the phase step by step.",
      example: "fnt:weyl-polynomial-equidistribution",
      justifiedBy: ["fnt:weyl-criterion", "fnt:van-der-corput-inequality"],
      uses: ["fnt:weyl-sum"],
      year: 1916,
      people: ["hermann-weyl"] },
  ],
};
