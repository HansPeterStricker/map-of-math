// Theories and programs with their home in calculus-of-variations/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js calculus-of-variations.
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
window.CV_THEORIES = {
  title: "Theories and programs of calculus of variations",
  theories: [
    { id: "weierstrass-field-theory", name: "Weierstrass field theory", kind: "theory", aliases: ["Theory of fields of extremals"], importance: 2, complexity: 3, subarea: "49K", field: [49], msc: ["49K"], msc5: "49K05", year: 1879, yearNote: "Hilbert (1900) added the invariant integral.", period: "1879–1900", people: ["karl-weierstrass"],
      text: "Gives sufficient conditions for strong minima in the classical calculus of variations. An extremal embedded in a field of extremals defines a slope function; Hilbert's invariant integral is then independent of the path, and the Weierstrass excess function expresses the difference of the functional along a competing curve. A non-negative excess function along the field implies a strong local minimum.",
      short: "Weierstrass field theory gives sufficient conditions for strong minima by embedding an extremal in a field of extremals and using the excess function.",
      central: ["weierstrass-sufficient-condition", "hilbert-invariant-integral"],
      members: {"concepts":["field-of-extremals", "weierstrass-excess-function"],"theorems":["weierstrass-sufficient-condition", "hilbert-invariant-integral", "field-embedding-lemma", "strong-minimum-sufficient", "brachistochrone-cycloid"],"methods":[]} },
    { id: "optimal-transport", name: "Optimal transport theory", kind: "theory", aliases: ["Monge–Kantorovich theory"], importance: 4, complexity: 3, subarea: "49Q", field: [49], msc: ["49Q"], msc5: "49Q22", year: 1781, tags: { "fields-medal": [2018] }, yearNote: "Kantorovich, Brenier, McCann and Villani developed the modern theory.", period: "1781–1991", people: ["gaspard-monge"],
      text: "Studies the cheapest way to move one probability distribution onto another for a given cost. Relaxing Monge's problem to transport plans gives a linear problem with a dual problem of equal value (Kantorovich duality); for quadratic cost on ℝ<sup>n</sup> and an absolutely continuous initial measure the optimal plan is given by the gradient of a convex function (Brenier's theorem). The Wasserstein distances defined by optimal transport make the probability measures a metric space in which diffusion equations are gradient flows.",
      short: "Optimal transport theory studies the cheapest way to move one probability distribution onto another for a given cost.",
      central: ["kantorovich-existence", "kantorovich-duality", "brenier-theorem"],
      members: {"concepts":["transport-map", "transport-plan", "monge-problem", "kantorovich-problem", "wasserstein-distance"],"theorems":["kantorovich-existence", "kantorovich-duality", "brenier-theorem", "monge-no-map-example", "wasserstein-metric", "benamou-brenier", "jko-gradient-flow", "pr:talagrand-transportation-inequality"],"methods":[]} },
    { id: "geometric-measure-theory", name: "Geometric measure theory", kind: "theory", importance: 3, complexity: 5, subarea: "49Q", field: [49, 28], msc: ["49Q", "28A"], msc5: "49Q15", year: 1954, tags: { "wolf-prize": [1990] }, yearNote: "Federer and Fleming (1960) and Almgren developed the theory.", period: "1954–1969", people: ["ennio-de-giorgi"],
      text: "Studies sets and surfaces of any dimension with the tools of measure theory: rectifiable sets, Hausdorff measure, currents and sets of finite perimeter. The Federer–Fleming compactness theorem gives area-minimizing integral currents as solutions of the Plateau problem in every dimension and codimension, and regularity theory shows that minimizers are smooth outside a small singular set.",
      short: "Geometric measure theory studies sets and surfaces of any dimension with measure theory: rectifiable sets, Hausdorff measure and currents.",
      uses: ["ana:lebesgue-integration"],
      central: ["federer-fleming-compactness", "de-giorgi-perimeter-regularity", "almgren-regularity"],
      members: {
        concepts: ["current", "mass-of-current", "integral-current", "caccioppoli-set", "ana:hausdorff-measure"],
        theorems: ["federer-fleming-compactness", "de-giorgi-perimeter-regularity", "almgren-regularity", "plateau-currents-existence", "simons-bernstein-theorem", "modica-mortola"],
        methods: [],
      } },
  ],
};
