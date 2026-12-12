// Theories and programs with their home in numerical-analysis/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js numerical-analysis.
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
window.NUM_THEORIES = {
  title: "Theories and programs of numerical analysis",
  theories: [
    { id: "spline-theory", name: "Spline theory", kind: "theory", importance: 2, complexity: 2, subarea: "65D", field: [65, 41], msc: ["65D", "41A"], msc5: "65D07", year: 1946, yearNote: "De Boor developed the theory further.", people: ["isaac-jacob-schoenberg"],
      text: "Studies piecewise polynomial functions with prescribed smoothness at the knots. B-splines form a local basis of every spline space, and the Schoenberg–Whitney conditions decide when interpolation at given points is uniquely solvable. The natural cubic spline minimizes the bending energy ∫ (f″)<sup>2</sup> among all interpolating functions; splines underlie computer-aided design.",
      short: "Spline theory studies piecewise polynomial functions with prescribed smoothness at the knots, with B-splines as a local basis.",
      central: ["cubic-spline-existence", "b-spline-basis", "spline-minimal-curvature", "apt:schoenberg-whitney-theorem"],
      members: {
        concepts: ["spline", "cubic-spline", "b-spline", "apt:cardinal-spline"],
        theorems: ["cubic-spline-existence", "b-spline-basis", "spline-minimal-curvature", "apt:schoenberg-whitney-theorem", "spline-error-bound", "apt:schoenberg-cardinal-interpolation"],
        methods: [],
      } },
    { id: "finite-element-theory", name: "Mathematical theory of finite element methods", kind: "theory", importance: 3, complexity: 3, subarea: "65N", field: [65], msc: ["65N"], msc5: "65N30", year: 1964, yearNote: "Bramble and Hilbert, Aubin and Nitsche, Babuška, Brezzi and Ciarlet developed the theory.", period: "1964–1974", people: ["jean-cea"],
      text: "Error analysis of Galerkin approximations of elliptic boundary value problems in spaces of piecewise polynomials. Céa's lemma reduces the error to a best-approximation error, which the Bramble–Hilbert lemma and scaling bound by powers of the mesh size; the Aubin–Nitsche duality argument gives one order more in L<sup>2</sup>. For mixed problems the inf-sup condition of Babuška and Brezzi replaces coercivity.",
      short: "Finite element theory analyses the error of Galerkin approximations of elliptic boundary value problems by piecewise polynomials.",
      uses: ["fa:sobolev-spaces"],
      central: ["cea-lemma", "bramble-hilbert-lemma", "babuska-brezzi-theorem"],
      members: {
        concepts: ["galerkin-method", "finite-element-space", "inf-sup-condition"],
        theorems: ["cea-lemma", "bramble-hilbert-lemma", "babuska-brezzi-theorem", "galerkin-orthogonality", "strang-lemma", "fem-interpolation-error", "fem-energy-error", "aubin-nitsche", "multigrid-convergence"],
        methods: ["scaling-argument", "aubin-nitsche-duality"],
      } },
  ],
};
