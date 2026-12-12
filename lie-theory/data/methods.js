// Proof methods with their home in lie-theory/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js lie-theory.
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
// References from other folders: "lie:<id>". Rated from memory, not checked by a specialist.
window.LIE_METHODS = {
  title: "Proof methods of Lie theory",
  methods: [
    { id: "lie-algebra-reduction", name: "Passage to the Lie algebra", size: "tool", importance: 3, complexity: 4, subarea: "structure", field: [22, 17], msc: ["22E", "17B"], msc5: "22E60",
      text: "Replaces a connected Lie group by its Lie algebra, where problems become linear algebra, and returns through the exponential map; homomorphisms of simply connected groups correspond to homomorphisms of Lie algebras. Introduced by Lie for transformation groups.",
      short: "Passage to the Lie algebra replaces a connected Lie group by its Lie algebra, solves the problem by linear algebra and returns by the exponential map.",
      example: "lie:lie-correspondence",
      justifiedBy: ["lie:lie-correspondence"],
      uses: ["lie:exponential-map"],
      year: "1873/1888", yearNote: "Lie (from 1873); Theorie der Transformationsgruppen (1888–93).",
      people: ["sophus-lie"] },
    { id: "unitarian-trick", name: "Unitarian trick", size: "step", importance: 2, complexity: 4, subarea: "representations", field: [22, 17], msc: ["22E", "17B"], msc5: "22E46",
      text: "Proves a statement about representations of a complex semisimple Lie group or algebra by passing to its compact real form, where averaging over the group gives invariant inner products. Weyl's proof of complete reducibility.",
      short: "The unitarian trick proves statements on representations of complex semisimple Lie groups via the compact real form, where averaging gives invariance.",
      example: "lie:weyl-complete-reducibility",
      justifiedBy: ["ana:haar-measure-existence"],
      year: 1925,
      people: ["hermann-weyl"] },
    { id: "casimir-argument", name: "Casimir element argument", size: "step", importance: 2, complexity: 4, subarea: "representations", field: [17], msc: ["17B"], msc5: "17B10",
      text: "Uses the central Casimir element, which acts by a scalar on each irreducible representation, to separate isotypic components or to split extensions. Algebraic proof of Weyl's theorem and of the linkage of highest weights.",
      short: "The Casimir element argument uses that the Casimir element acts by a scalar on irreducible representations to separate components or split extensions.",
      example: "lie:weyl-complete-reducibility",
      justifiedBy: ["lie:casimir-element-central"],
      uses: ["lie:casimir-element"],
      year: 1935,
      people: ["hendrik-casimir", "bartel-leendert-van-der-waerden"] },
  ],
};
