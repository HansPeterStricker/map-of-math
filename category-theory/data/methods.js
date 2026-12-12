// Proof methods with their home in category-theory/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js category-theory.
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
// References from other folders: "ct:<id>". Rated from memory, not checked by a specialist.
window.CT_METHODS = {
  title: "Proof methods of category theory",
  methods: [
    { id: "diagram-chasing", name: "Diagram chasing", size: "step", importance: 3, complexity: 3, subarea: "18E", field: [18], msc: ["18E", "18G"], msc5: "18E10",
      text: "Follows elements (or generalized elements) around a commutative diagram with exact rows, using injectivity, surjectivity and exactness at each step. Proves the five lemma, the snake lemma and the long exact sequences of homology; Freyd–Mitchell justifies elementwise chasing in any abelian category.",
      short: "Diagram chasing follows elements around a commutative diagram with exact rows, using injectivity, surjectivity and exactness at each step.",
      example: "ct:snake-lemma",
      justifiedBy: ["ct:freyd-mitchell-embedding"],
      year: "1945/1952", yearNote: "Eilenberg and Steenrod (1945, 1952); Cartan seminar.",
      people: ["samuel-eilenberg", "norman-steenrod"] },
    { id: "yoneda-argument", name: "Yoneda argument", size: "step", importance: 2, complexity: 4, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A40",
      text: "Proves an isomorphism or a natural map between objects by proving it for the functors they represent, that is for all maps into (or out of) them. Turns statements about objects into statements about sets, often reducing a proof to a check on elements.",
      short: "The Yoneda argument proves an isomorphism or a natural map between objects by proving it for the functors they represent.",
      example: "ct:yoneda-embedding-fully-faithful",
      justifiedBy: ["ct:yoneda-lemma"],
      uses: ["ct:representable-functor", "ct:functor"],
      year: 1954,
      people: ["nobuo-yoneda"] },
    { id: "universal-property-argument", name: "Universal property argument", size: "step", importance: 3, complexity: 3, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A30",
      text: "Characterizes an object by the maps into or out of it; any two objects with the same universal property are uniquely isomorphic, and maps are defined by saying where generators go. Used for products, quotients, tensor products, free objects, localizations and completions.",
      short: "The universal property argument characterizes an object by the maps into or out of it, so objects with the same property are uniquely isomorphic.",
      example: "kt:grothendieck-group-universal-property",
      uses: ["ct:limit"],
      year: 1948,
      people: ["pierre-samuel", "saunders-mac-lane"] },
    { id: "adjunction-argument", name: "Transfer along an adjunction", size: "step", importance: 2, complexity: 4, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A40",
      text: "Moves a problem across a pair of adjoint functors by the natural bijection of hom-sets; right adjoints preserve limits and left adjoints colimits. Explains at once why forgetful functors preserve products and free constructions preserve coproducts.",
      short: "Transfer along an adjunction moves a problem across a pair of adjoint functors by the natural bijection of hom-sets.",
      example: "ct:left-adjoints-preserve-colimits",
      justifiedBy: ["ct:adjoints-preserve-limits"],
      uses: ["ct:adjunction"],
      year: 1958,
      people: ["daniel-kan"] },
    { id: "duality-principle", name: "Duality principle", size: "step", importance: 2, complexity: 3, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A05",
      text: "Obtains a second theorem for free by reversing all arrows: a statement proved for every category also holds in the opposite category. Pairs limits with colimits, monomorphisms with epimorphisms, injectives with projectives.",
      short: "The duality principle obtains a second theorem by reversing all arrows, since a statement true in every category also holds in the opposite category.",
      example: "ct:left-adjoints-preserve-colimits",
      uses: ["ct:opposite-category"],
      year: 1945,
      people: ["samuel-eilenberg", "saunders-mac-lane"] },
  ],
};
