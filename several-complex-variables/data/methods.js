// Proof methods with their home in several-complex-variables/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js several-complex-variables.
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
// References from other folders: "scv:<id>". Rated from memory, not checked by a specialist.
window.SCV_METHODS = {
  title: "Proof methods of several complex variables",
  methods: [
    { id: "l2-method", name: "L² estimates for ∂̄", size: "tool", importance: 2, complexity: 5, subarea: "32W", field: [32], msc: ["32W"], msc5: "32W05",
      text: "Solves the equation ∂̄u = f with weighted L<sup>2</sup> estimates on pseudoconvex domains, using a plurisubharmonic weight. Constructs holomorphic functions with prescribed properties and proves the Levi problem, extension theorems and vanishing theorems.",
      short: "The L² method solves the ∂̄-equation with weighted L² estimates on pseudoconvex domains, using a plurisubharmonic weight.",
      example: "scv:levi-problem",
      justifiedBy: ["scv:hormander-l2-estimate"],
      uses: ["scv:plurisubharmonic-function"],
      year: 1965, yearNote: "Kohn, Andreotti and Vesentini developed related methods.",
      people: ["lars-hormander"] },
  ],
};
