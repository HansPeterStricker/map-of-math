// Theories and programs with their home in graph-theory/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js graph-theory.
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
window.GR_THEORIES = {
  title: "Theories and programs of graph theory",
  theories: [
    { id: "graph-minor-theory", name: "Graph minor theory", kind: "theory", aliases: ["Robertson–Seymour theory"], importance: 3, complexity: 3, subarea: "planarity", field: [5], msc: ["05C"], msc5: "05C83", year: 1983, period: "1983–2004", people: ["neil-robertson", "paul-seymour"],
      text: "Robertson and Seymour's theory of graphs that exclude a fixed minor, developed in the series Graph Minors. Its main results are the grid theorem on tree-width, the graph structure theorem, which builds every graph without a K<sub>n</sub> minor from pieces almost embeddable in surfaces glued along a tree, and the graph minor theorem: finite graphs are well-quasi-ordered by the minor relation. Consequently every minor-closed class of graphs is characterized by finitely many excluded minors and can be recognized in polynomial time.",
      short: "Graph minor theory studies graphs that exclude a fixed minor; finite graphs are well-quasi-ordered by the minor relation.",
      central: ["grid-theorem", "graph-minor-theorem", "graph-structure-theorem"],
      members: {
        concepts: ["treewidth"],
        theorems: ["grid-theorem", "graph-minor-theorem", "graph-structure-theorem"],
        methods: [],
      } },
    { id: "graph-limit-theory", name: "Theory of graph limits", kind: "theory", aliases: ["Theory of graphons"], importance: 2, complexity: 4, subarea: "extremal", field: [5], msc: ["05C"], msc5: "05C99", year: 2006, tags: { "abel-prize": [2021], "lean-blueprint": ["graphons"] }, yearNote: "Borgs, Chayes, Sós and Vesztergombi developed the theory further.", period: "2006–2012", people: ["laszlo-lovasz", "balazs-szegedy"],
      text: "Describes limits of sequences of dense graphs by graphons, symmetric measurable functions [0, 1]<sup>2</sup> → [0, 1]. A sequence of graphs converges if the homomorphism density of every fixed graph converges; every convergent sequence has a graphon as its limit, and the space of graphons up to measure-preserving relabelling is compact in the cut metric. The weak regularity lemma of Frieze and Kannan is the main ingredient of the compactness proof.",
      short: "The theory of graph limits describes limits of sequences of dense graphs by graphons, symmetric measurable functions on the unit square.",
      central: ["graphon-compactness"],
      members: {
        concepts: ["graphon", "homomorphism-density", "cut-distance"],
        theorems: ["graphon-compactness", "weak-regularity-lemma"],
        methods: [],
      } },
  ],
};
