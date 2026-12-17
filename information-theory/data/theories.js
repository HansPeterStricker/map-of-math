// Theories and programs with their home in information-theory/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js information-theory.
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
window.IT_THEORIES = {
  title: "Theories and programs of information theory and coding",
  theories: [
    { id: "rate-distortion-theory", name: "Rate–distortion theory", kind: "theory", importance: 3, complexity: 3, subarea: "source", field: [94], msc: ["94A"], msc5: "94A34", year: 1948, period: "1948–1959", people: ["claude-shannon"],
      text: "Theory of lossy data compression: how many bits per source symbol are needed to reproduce a source within a given average distortion. Shannon's rate–distortion theorem says that for a memoryless source this minimal rate is the rate–distortion function R(D), the minimum of the mutual information between source and reproduction over all test channels with average distortion at most D. The Blahut–Arimoto algorithm computes R(D).",
      short: "Rate–distortion theory determines the minimal bits per source symbol needed to reproduce a source within a given average distortion.",
      central: ["rate-distortion-theorem"],
      members: {
        concepts: ["rate-distortion-function"],
        theorems: ["rate-distortion-theorem"],
        methods: [],
      } },
    { id: "compressed-sensing", name: "Compressed sensing", kind: "theory", aliases: ["Compressive sensing", "Compressive sampling"], importance: 3, complexity: 3, subarea: "signal", field: [94, 60], msc: ["94A", "60B"], msc5: "94A12", year: 2004, tags: { "shaw-prize": [2013, 2026] }, period: "2004–2006", people: ["emmanuel-candes", "justin-romberg", "terence-tao", "david-donoho"],
      text: "Theory of recovering a sparse vector from far fewer linear measurements than its dimension. If the measurement matrix satisfies the restricted isometry property, every s-sparse vector is the unique solution of an ℓ<sup>1</sup> minimization, and the recovery is stable under noise. Random Gaussian matrices and randomly subsampled Fourier matrices with about s log(n/s) rows, up to logarithmic factors in the Fourier case, have this property with high probability.",
      short: "Compressed sensing recovers sparse vectors from few linear measurements by ℓ1 minimization when the matrix has the restricted isometry property.",
      central: ["rip-sparse-recovery", "compressed-sensing-theorem"],
      members: {
        concepts: ["restricted-isometry-property"],
        theorems: ["rip-sparse-recovery", "compressed-sensing-theorem"],
        methods: [],
      } },
  ],
};
