// Theories and programs with their home in homological-algebra/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js homological-algebra.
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
window.HA_THEORIES = {
  title: "Theories and programs of homological algebra",
  theories: [
    { id: "derived-categories", name: "Theory of derived categories", kind: "theory", year: "196X", yearNote: "Begins with Grothendieck's idea (about 1960) and Verdier's notes (1963).", aliases: ["derived categories"], importance: 3, complexity: 4, subarea: "18G80", field: [18], msc: ["18G", "14F"], msc5: "18G80", people: ["alexander-grothendieck", "jean-louis-verdier"],
      text: "Replaces an abelian category by the category of its complexes with the quasi-isomorphisms inverted, a triangulated category. Derived functors become functors between derived categories that compose as the composite-functor spectral sequence predicts; t-structures recover abelian categories as hearts.",
      short: "The theory of derived categories studies complexes over an abelian category with quasi-isomorphisms inverted, where derived functors become functors.",
      central: ["derived-category-triangulated", "total-derived-functor-existence"],
      members: {
        concepts: ["derived-category", "triangulated-category", "homotopy-category", "total-derived-functor", "t-structure", "aa:derived-equivalence"],
        theorems: ["derived-category-triangulated", "total-derived-functor-existence", "homotopy-category-triangulated", "injectives-compute-derived-category", "ext-as-derived-hom", "composition-of-derived-functors", "heart-is-abelian", "aa:rickard-derived-morita", "aa:happel-tilting-derived", "rt:broue-conjecture", "ag:grothendieck-duality", "ag:bondal-orlov-theorem", "ag:fourier-mukai-transform"],
        methods: [],
      } },
  ],
};
