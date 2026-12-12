// Theories and programs with their home in commutative-algebra/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js commutative-algebra.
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
window.CA_THEORIES = {
  title: "Theories and programs of commutative algebra",
  theories: [
    { id: "dimension-theory", name: "Dimension theory of noetherian rings", kind: "theory", year: 1928, yearNote: "Krull's principal ideal theorem (1928). Chevalley and Samuel developed the theory further.", aliases: ["dimension theory"], importance: 3, complexity: 3, subarea: "13C15", field: [13], msc: ["13C", "13H"], msc5: "13C15", people: ["wolfgang-krull"],
      text: "Compares three descriptions of the dimension of a noetherian local ring: the Krull dimension, the degree of the Hilbert–Samuel polynomial and the least number of generators of an ideal primary to the maximal ideal. Their equality, with Krull's principal ideal and height theorems, is the basis of dimension in algebraic geometry.",
      short: "Dimension theory of noetherian rings shows that Krull dimension, Hilbert–Samuel degree and the size of a system of parameters of a local ring agree.",
      central: ["krull-principal-ideal-theorem", "krull-height-theorem", "dimension-theorem-local"],
      members: {
        concepts: ["krull-dimension", "height", "regular-local-ring"],
        theorems: ["krull-principal-ideal-theorem", "krull-height-theorem", "dimension-theorem-local", "dimension-local-noetherian-finite", "dimension-of-polynomial-ring", "dimension-equals-transcendence-degree", "dimension-under-integral-extension", "regular-local-ring-is-domain"],
        methods: [],
      } },
    { id: "invariant-theory", name: "Invariant theory", kind: "theory", year: "1841/1845", yearNote: "Boole (1841); Cayley (1845). Sylvester, Gordan and Hilbert developed the theory further.", aliases: ["classical invariant theory"], importance: 3, complexity: 3, subarea: "13A50", field: [13, 14, 15], msc: ["13A", "14L", "15A"], msc5: "13A50", people: ["george-boole", "arthur-cayley"],
      text: "Studies the polynomials that are invariant under the action of a group on a vector space. Hilbert showed that the invariant ring of a linearly reductive group is finitely generated; Molien's formula and the Chevalley–Shephard–Todd theorem describe invariants of finite groups, and Nagata's counterexample answers Hilbert's fourteenth problem negatively.",
      short: "Invariant theory studies the polynomials that are invariant under the action of a group on a vector space.",
      central: ["chevalley-shephard-todd", "molien-theorem", "hilbert-finiteness-theorem"],
      members: {
        concepts: ["invariant-ring"],
        theorems: ["chevalley-shephard-todd", "molien-theorem", "hilbert-finiteness-theorem", "it:gleason-weight-enumerator-theorem", "hilbert-fourteenth-problem", "nagata-counterexample-hilbert-14"],
        methods: [],
      } },
    { id: "groebner-basis-theory", name: "Gröbner basis theory", kind: "theory", aliases: ["theory of Gröbner bases"], importance: 3, complexity: 2, subarea: "13P10", field: [13], msc: ["13P", "68W"], msc5: "13P10", year: 1965, people: ["bruno-buchberger"],
      text: "Computes with polynomial ideals through generating sets that are well behaved with respect to a monomial order. Buchberger's criterion and algorithm produce such bases; they decide ideal membership and make elimination and the computation of syzygies effective.",
      short: "Gröbner basis theory computes with polynomial ideals through generating sets well behaved with respect to a monomial order, deciding ideal membership.",
      central: ["buchberger-criterion"],
      members: {
        concepts: ["groebner-basis", "monomial-order"],
        theorems: ["buchberger-criterion", "dickson-lemma"],
        methods: [],
      } },
    { id: "local-cohomology", name: "Local cohomology", kind: "theory", year: 1961, yearNote: "Grothendieck's seminar (1961).", importance: 3, complexity: 4, subarea: "13D45", field: [13, 14], msc: ["13D", "14B"], msc5: "13D45", people: ["alexander-grothendieck"],
      text: "Grothendieck's cohomology with supports in a closed subset, for modules the derived functors of the sections supported at an ideal. Its vanishing and non-vanishing theorems characterize depth and dimension, and local duality relates it to Ext.",
      short: "Local cohomology is the cohomology with supports in a closed subset, for modules the derived functors of the sections supported at an ideal.",
      central: ["grothendieck-local-vanishing", "local-duality"],
      members: {
        concepts: ["local-cohomology-module"],
        theorems: ["grothendieck-local-vanishing", "local-duality"],
        methods: [],
      } },
    { id: "tight-closure", name: "Tight closure theory", kind: "theory", aliases: ["tight closure"], importance: 2, complexity: 5, subarea: "13A35", field: [13], msc: ["13A"], msc5: "13A35", year: 1990, people: ["melvin-hochster", "craig-huneke"],
      text: "A closure operation on ideals in rings of prime characteristic defined with the Frobenius map. Ideals of regular rings are tightly closed; this gives short proofs of the Hochster–Roberts theorem and of the Briançon–Skoda theorem and leads to the classes of F-singularities.",
      short: "Tight closure theory studies a closure operation on ideals in rings of prime characteristic that is defined with the Frobenius map.",
      central: ["regular-weakly-f-regular"],
      members: {
        concepts: ["tight-closure-ideal"],
        theorems: ["regular-weakly-f-regular"],
        methods: [],
      } },
    { id: "homological-conjectures", name: "Homological conjectures", kind: "program", year: "1957/1975", yearNote: "Serre (1957–58); Auslander (1961); Peskine and Szpiro (1973); Hochster (1975). Auslander, Peskine and Szpiro, and Hochster formulated further conjectures.", state: "partly-realized", importance: 2, complexity: 5, subarea: "13D22", field: [13], msc: ["13D", "13H"], msc5: "13D22", people: ["jean-pierre-serre"],
      goal: "Prove a web of conjectures on finite free resolutions and local cohomology of noetherian local rings in all characteristics.",
      text: "Conjectures such as the direct summand, monomial, new intersection and big Cohen–Macaulay algebra conjectures, studied systematically by Hochster from the 1970s. They were proved in equal characteristic by reduction to characteristic p; André (2016) proved the direct summand conjecture and the existence of big Cohen–Macaulay algebras in mixed characteristic with perfectoid methods. The small Cohen–Macaulay conjecture is open.",
      short: "The homological conjectures program aims to prove conjectures such as the direct summand, monomial and big Cohen–Macaulay algebra conjectures.",
      central: ["direct-summand-theorem", "small-cohen-macaulay-conjecture"],
      members: {
        concepts: [],
        theorems: ["direct-summand-theorem", "small-cohen-macaulay-conjecture"],
        methods: [],
      } },
    { id: "stanley-reisner-theory", name: "Stanley–Reisner theory", kind: "theory", year: "1975/1976", yearNote: "Stanley (1975); Reisner (1976). Hochster developed the theory further.", aliases: ["theory of face rings"], importance: 2, complexity: 3, subarea: "13F", field: [13, 5, 52], msc: ["13F", "05E", "52B"], msc5: "13F55", people: ["richard-p-stanley", "gerald-reisner"],
      text: "Studies a simplicial complex through its Stanley–Reisner ring, the polynomial ring modulo the ideal generated by the monomials of the non-faces, whose Hilbert series encodes the face numbers. Reisner's criterion characterizes the complexes with Cohen–Macaulay face ring by the vanishing of the homology of links, and with it Stanley extended the upper bound theorem from polytopes to all simplicial spheres.",
      short: "Stanley–Reisner theory studies a simplicial complex through its Stanley–Reisner ring, whose Hilbert series encodes the face numbers.",
      central: ["co:upper-bound-theorem", "reisner-criterion"],
      members: {
        concepts: ["co:stanley-reisner-ring"],
        theorems: ["co:upper-bound-theorem", "reisner-criterion", "co:g-theorem-spheres"],
        methods: [],
      } },
  ],
};
