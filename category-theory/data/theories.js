// Theories and programs with their home in category-theory/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js category-theory.
//
// Fields of an entry:
//   id, name        identifier (unique among the theories of this file) and English name
//   kind            "theory" or "program"
//   formal          true at a formal system (optional)
//   state           only programs: "open" | "partly-realized" | "realized" | "abandoned"
//   aliases         further names (optional; rules of graphs/CLAUDE.md 2.1)
//   importance      1 to 5 (skill 20); complexity 1 to 5 (skill 50: of the central statements, at a program of its goal)
//   subarea, field, msc, msc5   classification as for theorems; the first class of msc gives the home folder
//   year, who       origin (optional)
//   goal            only programs, required: the goal in one or two sentences
//   formula         only formal systems: the axioms in short form
//   text            what the theory describes and what its central statements achieve
//   concepts        concepts in which the theory is formulated without belonging to it (optional)
//   isA             concepts of which the theory is a case (optional; formal systems)
//   uses            theories this one builds on (optional)
//   partOf          theories or programs this one is a part of (optional)
//   central         the central theorems of a theory or the guiding conjectures of a program; a subset of members.theorems
//                   (with the members of the parts)
//   missingCentral  names of central theorems that are not nodes yet; step 5 of todo B305 replaces them by ids in central
//   members         { concepts, theorems, methods }: the nodes that belong to the theory
//   refs            standard works: { work, loc? }, work a key of shared_scripts/references.js (optional)
// References without prefix are nodes of this folder; "<prefix>:<id>" are nodes of other folders.
window.CT_THEORIES = {
  title: "Theories and programs of category theory",
  theories: [
    { id: "topos-theory", name: "Topos theory", kind: "theory", year: "1961/1964", yearNote: "SGA 4 (1963–64); elementary toposes in Lawvere and Tierney (1969–70).", importance: 3, complexity: 4, subarea: "18B25", field: [18], msc: ["18B", "18F", "03G"], msc5: "18B25", people: ["alexander-grothendieck"],
      text: "The theory of toposes: categories that behave like the category of sets and like categories of sheaves. Grothendieck toposes are categories of sheaves on sites, elementary toposes are defined by finite limits, exponentials and a subobject classifier; every topos has an internal intuitionistic logic, which makes toposes models of set theory and of geometric theories.",
      short: "Topos theory studies toposes, categories that behave like the category of sets and like sheaf categories, each with an internal intuitionistic logic.",
      central: ["giraud-theorem", "sheaves-form-topos", "fundamental-theorem-topos-theory"],
      members: {
        concepts: ["topos", "subobject-classifier", "grothendieck-topos", "grothendieck-topology", "site", "sheaf-on-site", "effective-topos"],
        theorems: ["giraud-theorem", "sheaves-form-topos", "fundamental-theorem-topos-theory","presheaf-topos", "topos-has-finite-colimits", "diaconescu-theorem", "topos-subobjects-heyting", "effective-topos-church-thesis"],
        methods: [],
      } },
    { id: "model-category-theory", name: "Model category theory", kind: "theory", aliases: ["homotopical algebra"], importance: 3, complexity: 4, subarea: "18N40", field: [18, 55], msc: ["18N", "55U"], msc5: "18N40", year: 1967, people: ["daniel-quillen"],
      text: "Axiomatic homotopy theory: a model category has weak equivalences, fibrations and cofibrations, and its homotopy category inverts the weak equivalences. Quillen adjunctions and equivalences compare homotopy theories, for example simplicial sets and topological spaces.",
      short: "Model category theory axiomatizes homotopy theory by weak equivalences, fibrations and cofibrations, and compares theories by Quillen adjunctions.",
      central: ["model-category-homotopy-category", "small-object-argument", "quillen-equivalence-homotopy-categories"],
      members: {
        concepts: ["model-category", "quillen-equivalence"],
        theorems: ["model-category-homotopy-category", "small-object-argument", "quillen-equivalence-homotopy-categories", "model-category-retract-argument", "model-category-homotopy-relations", "kan-quillen-equivalence", "joyal-model-structure"],
        methods: [],
      } },
    { id: "tannakian-formalism", name: "Tannakian formalism", kind: "theory", year: "1968/1972", yearNote: "Saavedra Rivano (1972), after Grothendieck. Deligne and Milne (1982) completed the formalism.", importance: 3, complexity: 5, subarea: "18M05", field: [18, 14], msc: ["18M", "14L"], msc5: "18M05", people: ["neantro-saavedra-rivano"],
      text: "Reconstructs an affine group scheme from its category of representations: a neutral Tannakian category with its fibre functor is equivalent to the representations of the group scheme of tensor automorphisms of the functor. It defines motivic and differential Galois groups as such groups.",
      short: "The Tannakian formalism reconstructs an affine group scheme from its category of representations as the tensor automorphisms of a fibre functor.",
      central: ["tannaka-duality"],
      members: {
        concepts: ["tannakian-category"],
        theorems: ["tannaka-duality", "lie:geometric-satake"],
        methods: [],
      } },
  ],
};
