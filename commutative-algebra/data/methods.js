// Proof methods with their home in commutative-algebra/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js commutative-algebra.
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
// References from other folders: "ca:<id>". Rated from memory, not checked by a specialist.
window.CA_METHODS = {
  title: "Proof methods of commutative algebra",
  methods: [
    { id: "localization-method", name: "Reduction to local rings by localization", size: "tool", importance: 3, complexity: 3, subarea: "13B", field: [13], msc: ["13B"], msc5: "13B30",
      text: "Proves that a module vanishes, a map is injective or a property holds by checking it after localizing at every prime or maximal ideal, where the ring is local and Nakayama's lemma applies. The algebraic counterpart of working near a point.",
      short: "Reduction to local rings proves that a module vanishes, a map is injective or a property holds by checking it after localizing at every prime ideal.",
      example: "ca:localization-exact",
      justifiedBy: ["ca:localization-exact", "ca:ideals-of-localization", "ca:local-property-of-zero"],
      uses: ["ca:localization", "ca:local-ring"],
      year: 1944,
      people: ["claude-chevalley", "wolfgang-krull"] },
    { id: "nakayama-argument", name: "Nakayama argument", size: "step", importance: 2, complexity: 3, subarea: "13C", field: [13], msc: ["13C"], msc5: "13C05",
      text: "Shows that elements generate a finitely generated module over a local ring by checking that they generate it modulo the maximal ideal, which is a question of linear algebra. Also proves that a module equal to its product with the maximal ideal is zero.",
      short: "The Nakayama argument shows that elements generate a finitely generated module over a local ring by checking that they do so modulo the maximal ideal.",
      example: "ca:nakayama-generators",
      justifiedBy: ["ca:nakayama-lemma"],
      uses: ["ca:local-ring"],
      year: 1951,
      people: ["wolfgang-krull", "goro-azumaya", "tadashi-nakayama"] },
    { id: "noetherian-induction", name: "Noetherian induction", size: "step", importance: 2, complexity: 3, subarea: "13E", field: [13], msc: ["13E", "14A"], msc5: "13E05",
      text: "Proves a property for all ideals (or closed subsets) of a noetherian ring (or space) by taking a maximal counterexample, which exists by the ascending chain condition, and deriving a contradiction. Proves primary decomposition and the finiteness of irreducible components.",
      short: "Noetherian induction proves a property for all ideals of a noetherian ring by taking a maximal counterexample and deriving a contradiction.",
      example: "ca:primary-decomposition",
      justifiedBy: ["ca:noetherian-equivalent-conditions"],
      uses: ["ca:noetherian-ring"],
      year: 1921,
      people: ["emmy-noether"] },
    { id: "determinant-trick", name: "Determinant trick", size: "step", year: "1877/1951", yearNote: "Earliest source not determined.", importance: 2, complexity: 3, subarea: "13B", field: [13], msc: ["13B"], msc5: "13B21",
      text: "Turns a relation φ(M) ⊆ IM for a finitely generated module into a monic polynomial equation for φ by taking the determinant of the matrix of the relation (Cayley–Hamilton). Proves Nakayama's lemma and that finitely generated ring extensions are integral.",
      short: "The determinant trick turns a relation φ(M) ⊆ IM for a finitely generated module M into a monic polynomial equation for φ by taking a determinant.",
      example: "ca:nakayama-lemma",
      justifiedBy: ["la:cayley-hamilton-theorem"] },
  ],
};
