// Proof methods with their home in global-analysis/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js global-analysis.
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
// References from other folders: "gan:<id>". Rated from memory, not checked by a specialist.
window.GAN_METHODS = {
  title: "Proof methods of global analysis",
  methods: [
    { id: "minimax-method", name: "Minimax method", size: "tool", importance: 2, complexity: 4, subarea: "58E", field: [58], msc: ["58E"], msc5: "58E05",
      text: "Finds critical points of a functional that are not minima by taking the infimum over a class of sets of the maximum of the functional on the set; the Palais–Smale condition and a deformation lemma make the value critical. Gives closed geodesics and solutions of nonlinear elliptic equations.",
      short: "The minimax method finds non-minimal critical points of a functional as the infimum over a class of sets of the maximum on each set.",
      example: "gan:minimax-principle",
      justifiedBy: ["gan:palais-smale-deformation-lemma"],
      uses: ["gan:palais-smale-condition", "gan:minimax-value"],
      year: 1929, yearNote: "Ambrosetti and Rabinowitz (1973) gave the mountain pass form.",
      people: ["lazar-lyusternik", "lev-schnirelmann"] },
    { id: "nash-moser-iteration", name: "Nash–Moser iteration", size: "tool", importance: 2, complexity: 5, subarea: "58C", field: [58], msc: ["58C"], msc5: "58C15",
      text: "Solves a nonlinear equation whose linearization loses derivatives by a Newton iteration with smoothing operators, so that the quadratic convergence beats the loss. Proves the Nash embedding theorem and, in the KAM form, persistence of invariant tori.",
      short: "Nash–Moser iteration solves nonlinear equations whose linearization loses derivatives by a Newton iteration with smoothing operators.",
      example: "gan:nash-moser-theorem",
      justifiedBy: ["gan:nash-moser-theorem"],
      year: 1956, tags: { "abel-prize": [2015] },
      people: ["john-forbes-nash-jr", "jurgen-moser"] },
  ],
};
