// Theories and programs with their home in general-algebra/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js general-algebra.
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
window.GA_THEORIES = {
  title: "Theories and programs of general algebra",
  theories: [
    { id: "domain-theory", name: "Domain theory", kind: "theory", year: "1969/1970", yearNote: "Scott (1969, published 1970).", importance: 3, complexity: 4, subarea: "06B35", field: [6, 68], msc: ["06B", "68Q"], msc5: "06B35", people: ["dana-scott"],
      text: "The theory of directed-complete partial orders and Scott-continuous maps, created by Dana Scott as a mathematical semantics of programs. Least fixed points of continuous maps (Kleene) interpret recursion, and Scott's construction of a domain D isomorphic to its own function space gives a model of the untyped λ-calculus.",
      short: "Domain theory studies directed-complete partial orders and Scott-continuous maps as a semantics of programs, with recursion as least fixed points.",
      central: ["kleene-fixed-point-theorem", "scott-d-infinity"],
      members: {
        concepts: ["directed-complete-partial-order", "scott-continuous-map", "scott-domain"],
        theorems: ["kleene-fixed-point-theorem", "scott-d-infinity", "dcpo-cartesian-closed", "scott-domains-cartesian-closed"],
        methods: [],
      } },
    { id: "tame-congruence-theory", name: "Tame congruence theory", kind: "theory", aliases: ["TCT"], importance: 2, complexity: 5, subarea: "08A05", field: [8], msc: ["08A", "08B"], msc5: "08A05", year: 1988, people: ["david-hobby", "ralph-mckenzie"],
      text: "A localization theory for finite algebras: each covering pair of congruences is assigned one of five types (unary, affine, Boolean, lattice, semilattice) by studying minimal sets. The types of a finite algebra determine much of its structure and classify locally finite varieties by Mal'cev conditions.",
      short: "Tame congruence theory assigns to each covering pair of congruences of a finite algebra one of five types by studying minimal sets.",
      central: ["five-types-theorem"],
      members: {
        concepts: [],
        theorems: ["five-types-theorem"],
        methods: [],
      } },
    { id: "commutator-theory", name: "Commutator theory", kind: "theory", year: 1976, yearNote: "J. D. H. Smith, Mal'cev varieties (1976). Developed further by Hagemann, Herrmann, Freese and McKenzie.", importance: 2, complexity: 5, subarea: "08B10", field: [8], msc: ["08B"], msc5: "08B10", people: ["jonathan-d-h-smith"],
      text: "Generalizes the commutator of normal subgroups to a commutator of congruences, first for congruence-permutable and then for congruence-modular varieties. It defines abelian and nilpotent algebras in this generality and transfers results of group theory to them.",
      short: "Commutator theory generalizes the commutator of normal subgroups to congruences in modular varieties, defining abelian and nilpotent algebras.",
      central: ["modular-commutator-theorem"],
      members: {
        concepts: [],
        theorems: ["modular-commutator-theorem"],
        methods: [],
      } },
    { id: "formal-concept-analysis", name: "Formal concept analysis", kind: "theory", aliases: ["FCA"], importance: 2, complexity: 2, subarea: "06B99", field: [6], msc: ["06B"], msc5: "06B99", year: 1982, people: ["rudolf-wille"],
      text: "Derives from a binary relation between objects and attributes the complete lattice of its formal concepts, pairs of an extent and an intent that determine each other. The basic theorem characterizes these concept lattices among all complete lattices.",
      short: "Formal concept analysis derives from a relation between objects and attributes the complete lattice of its formal concepts.",
      central: ["fca-basic-theorem"],
      members: {
        concepts: ["formal-context", "formal-concept", "concept-lattice"],
        theorems: ["fca-basic-theorem"],
        methods: [],
      } },
  ],
};
