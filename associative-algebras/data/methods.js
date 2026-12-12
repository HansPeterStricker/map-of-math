// Proof methods with their home in associative-algebras/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js associative-algebras.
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
// References from other folders: "aa:<id>". Rated from memory, not checked by a specialist.
window.AA_METHODS = {
  title: "Proof methods of associative rings and algebras",
  methods: [
    { id: "radical-reduction", name: "Reduction modulo the Jacobson radical", size: "step", year: "1907/1945", yearNote: "Wedderburn (1907); Jacobson (1945).", importance: 2, complexity: 3, subarea: "16N", field: [16], msc: ["16N"], msc5: "16N20",
      text: "Proves a statement about an artinian ring by proving it for the semisimple quotient by the radical, where Artin–Wedderburn applies, and lifting idempotents or generators back. Used for projective covers, blocks and Wedderburn's principal theorem.",
      short: "Reduction modulo the Jacobson radical proves a statement about an artinian ring for its semisimple quotient by the radical and lifts it back.",
      example: "aa:wedderburn-principal-theorem",
      justifiedBy: ["aa:lifting-idempotents", "aa:artin-wedderburn"],
      uses: ["aa:jacobson-radical"] },
  ],
};
