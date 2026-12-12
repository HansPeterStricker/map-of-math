// Proof methods with their home in k-theory/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js k-theory.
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
// References from other folders: "kt:<id>". Rated from memory, not checked by a specialist.
window.KT_METHODS = {
  title: "Proof methods of K-theory",
  methods: [
    { id: "eilenberg-swindle", name: "Eilenberg swindle", size: "step", importance: 2, complexity: 3, subarea: "19A", field: [19], msc: ["19A"], msc5: "19A49",
      text: "Shows that a class vanishes by writing an infinite sum in two ways, P ⊕ (Q ⊕ P) ⊕ … = (P ⊕ Q) ⊕ …, which is legitimate when infinite sums exist. Explains why K-groups are built from finitely generated objects and proves that some projective modules are stably free.",
      short: "The Eilenberg swindle shows that a class vanishes by regrouping an infinite sum P ⊕ Q ⊕ P ⊕ Q ⊕ … in two ways.",
      example: "kt:eilenberg-free-complement",
      uses: ["kt:k0-ring"],
      year: "1956/1965", yearNote: "Attributed to Eilenberg; Mazur's swindle (1959); Bass (1963); earliest use not determined.",
      people: ["samuel-eilenberg"] },
    { id: "dirac-dual-dirac", name: "Dirac–dual-Dirac method", size: "tool", importance: 2, complexity: 5, subarea: "19K", field: [19, 46], msc: ["19K", "46L"], msc5: "19K35",
      text: "Constructs, for a group acting properly on a space of non-positive curvature, a Dirac element and a dual-Dirac element in equivariant KK-theory and shows that their Kasparov product is the identity (or the element γ); this makes the assembly map injective or bijective. Kasparov's proof of the Novikov conjecture for discrete subgroups of Lie groups.",
      short: "The Dirac–dual-Dirac method builds Dirac and dual-Dirac elements in equivariant KK-theory whose product is the identity, to control the assembly map.",
      example: "kt:kasparov-novikov",
      justifiedBy: ["kt:kasparov-product"],
      year: 1988,
      people: ["gennadi-kasparov"] },
    { id: "quillen-theorems-a-b", name: "Quillen's Theorems A and B", size: "step", importance: 2, complexity: 5, subarea: "19D", field: [19, 18, 55], msc: ["19D", "18F", "55U"], msc5: "19D06",
      text: "Shows that a functor induces a homotopy equivalence of classifying spaces when its homotopy fibres (comma categories) are contractible (Theorem A), and identifies the homotopy fibre with a comma category when the base change maps are equivalences (Theorem B). The basic tool of Quillen's Q-construction: additivity, resolution, dévissage and localization.",
      short: "Quillen's Theorems A and B use comma categories to show that a functor is a homotopy equivalence of classifying spaces or to find its homotopy fibre.",
      example: "kt:quillen-localization",
      year: 1973,
      people: ["daniel-quillen"] },
  ],
};
