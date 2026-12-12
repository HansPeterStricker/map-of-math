// Proof methods with their home in general-algebra/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js general-algebra.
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
// References from other folders: "ga:<id>". Rated from memory, not checked by a specialist.
window.GA_METHODS = {
  title: "Proof methods of general algebra",
  methods: [
    { id: "stone-duality-method", name: "Representation by duality", size: "tool", importance: 3, complexity: 4, subarea: "06E", field: [6], msc: ["06E", "06D"], msc5: "06E15",
      text: "Translates a problem about Boolean algebras or distributive lattices into one about their spaces of prime filters, solves it with topology and translates back. The model for many later dualities (Priestley, Gelfand, Pontryagin) and for algebraic semantics in logic.",
      short: "Representation by duality translates problems about Boolean algebras or distributive lattices into problems about their prime filter spaces and back.",
      example: "ga:loomis-sikorski-theorem",
      justifiedBy: ["ga:stone-duality"],
      uses: ["ga:boolean-algebra"],
      year: 1936,
      people: ["marshall-h-stone"] },
    { id: "free-algebra-method", name: "Free algebras and identities", size: "step", importance: 2, complexity: 3, subarea: "08B", field: [8], msc: ["08B"], msc5: "08B20",
      text: "Proves that an identity holds in a variety by checking it in the free algebra on enough generators, or shows that a class is a variety by constructing free algebras from its members. Combines with the closure under homomorphic images, subalgebras and products.",
      short: "The free-algebra method proves that an identity holds in a variety by checking it in the free algebra on enough generators.",
      example: "ga:birkhoff-hsp-theorem",
      justifiedBy: ["ga:identities-preserved-hsp"],
      year: 1935,
      people: ["garrett-birkhoff"] },
  ],
};
