// Theories and programs with their home in mathematical-biology/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js mathematical-biology.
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
window.BIO_THEORIES = {
  title: "Theories and programs of mathematical biology",
  theories: [
    { id: "coalescent-theory", name: "Coalescent theory", kind: "theory", importance: 3, complexity: 3, subarea: "genetics", field: [92, 60], msc: ["92D", "60J"], msc5: "92D15", year: 1982, yearNote: "Hudson and Tajima developed the theory further.", period: "1982–", people: ["john-kingman"],
      text: "Describes the genealogy of a sample of genes backwards in time. In the limit of large populations the genealogies of the Wright–Fisher and Moran models converge to Kingman's coalescent, in which each pair of lineages merges at rate 1. Adding neutral mutations along the branches yields the Ewens sampling formula for the allele configuration of a sample and estimators of the mutation rate such as Watterson's.",
      short: "Coalescent theory describes the genealogy of a sample of genes backwards in time, in the large-population limit by Kingman's coalescent.",
      central: ["kingman-coalescent-limit"],
      members: {
        concepts: ["kingman-coalescent"],
        theorems: ["kingman-coalescent-limit", "coalescent-tmrca", "coalescent-tree-length", "watterson-estimator", "ewens-sampling-formula"],
        methods: [],
      } },
    { id: "chemical-reaction-network-theory", name: "Chemical reaction network theory", kind: "theory", aliases: ["CRNT"], importance: 2, complexity: 3, subarea: "kinetics", field: [92, 34], msc: ["92E", "92C"], msc5: "92E20", year: 1972, period: "1972–", people: ["friedrich-j-m-horn", "roy-jackson", "martin-feinberg"],
      text: "Relates the structure of a chemical reaction network, given by its complexes, reactions and linkage classes, to the qualitative behaviour of its mass-action dynamics, independently of the rate constants. The Horn–Jackson theorem says that a complex-balanced system has exactly one positive equilibrium in each positive stoichiometric compatibility class, and that it is locally asymptotically stable; Feinberg's deficiency zero theorem says that a weakly reversible network of deficiency zero is complex balanced for all rate constants. The global attractor conjecture asks whether these equilibria attract all positive trajectories.",
      short: "Chemical reaction network theory relates a network's structure to the qualitative behaviour of its mass-action dynamics, for all rate constants.",
      central: ["deficiency-zero-theorem", "horn-jackson-theorem"],
      members: {
        concepts: ["chemical-reaction-network", "reaction-complex", "mass-action-kinetics", "stoichiometric-subspace", "stoichiometric-compatibility-class", "linkage-class", "weak-reversibility", "deficiency", "complex-balanced-equilibrium"],
        theorems: ["stoichiometric-class-invariance", "positive-orthant-invariance", "deficiency-nonnegative", "horn-jackson-theorem", "deficiency-zero-theorem", "global-attractor-conjecture", "persistence-conjecture"],
        methods: [],
      } },
  ],
};
