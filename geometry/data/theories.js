// Theories and programs with their home in geometry/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js geometry.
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
window.GEO_THEORIES = {
  title: "Theories and programs of geometry",
  theories: [
    { id: "erlangen-program", name: "Erlangen program", kind: "program", state: "partly-realized", aliases: ["Erlanger Programm"], importance: 4, complexity: 3, subarea: "51M", field: [51], msc: ["51M", "51A", "51N"], msc5: "51M99", year: 1872, people: ["felix-klein"],
      goal: "Classify and unify the geometries by their transformation groups: a geometry is the study of the properties of a space that are invariant under a given group of transformations.",
      text: "Klein's program, published in 1872 at Erlangen. It orders Euclidean, affine, projective and non-Euclidean geometry by inclusion of their groups and became the standard view of the homogeneous geometries; general Riemannian geometry falls outside the program, and Cartan's generalization is a different framework. It has no precise conjecture of its own.",
      short: "The Erlangen program aims to order the geometries, Euclidean, affine, projective and non-Euclidean, by the inclusion of their groups.",
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "brunn-minkowski-theory", name: "Brunn–Minkowski theory", kind: "theory", importance: 3, complexity: 4, subarea: "52A", field: [52], msc: ["52A"], msc5: "52A39", year: 1887, yearNote: "Alexandrov and Fenchel developed the theory in the 1930s.", period: "1887–1937", people: ["hermann-brunn", "hermann-minkowski"],
      text: "Studies convex bodies through volume and Minkowski addition. The volume of a Minkowski combination is a polynomial whose coefficients are mixed volumes, the n-th root of volume is concave (Brunn–Minkowski inequality), and mixed volumes satisfy the Alexandrov–Fenchel inequalities, which contain the isoperimetric inequality.",
      short: "Brunn–Minkowski theory studies convex bodies through volume and Minkowski addition, with mixed volumes and their inequalities.",
      central: ["brunn-minkowski", "minkowski-mixed-volume", "alexandrov-fenchel"],
      members: {
        concepts: ["mixed-volume", "minkowski-sum", "support-function", "surface-area", "convex-valuation"],
        theorems: ["brunn-minkowski", "minkowski-mixed-volume", "alexandrov-fenchel", "steiner-formula", "isoperimetric-inequality", "blaschke-selection", "hadwiger-characterization-theorem", "barbier-theorem", "busemann-theorem"],
        methods: [],
      } },
    { id: "theory-of-buildings", name: "Theory of buildings", kind: "theory", importance: 3, complexity: 5, subarea: "51E", field: [51, 20], msc: ["51E", "20E"], msc5: "51E24", year: "195X", tags: { "abel-prize": [2008], "wolf-prize": [1993] }, period: "1950s–1974", people: ["jacques-tits"],
      text: "Studies buildings, simplicial complexes glued from apartments that are Coxeter complexes. Groups with a BN-pair, such as reductive groups over fields, act on buildings, and Tits classified the irreducible spherical buildings of rank at least three: they come from simple algebraic groups and related structures.",
      short: "The theory of buildings studies simplicial complexes glued from Coxeter complexes, on which groups with a BN-pair act.",
      central: ["tits-spherical-buildings"],
      members: {
        concepts: ["building"],
        theorems: ["tits-spherical-buildings"],
        methods: [],
      } },
    { id: "symmetric-space-theory", name: "Theory of symmetric spaces", kind: "theory", importance: 3, complexity: 4, subarea: "53C", field: [53, 22], msc: ["53C", "22E"], msc5: "53C35", year: 1926, people: ["elie-cartan"],
      text: "Studies Riemannian manifolds in which the geodesic reflection at every point is an isometry. They are homogeneous spaces G/K of Lie groups, are classified through real forms of semisimple Lie algebras, and include spheres, projective spaces, Grassmannians and hyperbolic spaces.",
      short: "The theory of symmetric spaces studies Riemannian manifolds in which the geodesic reflection at every point is an isometry.",
      uses: ["lie:semisimple-lie-algebra-structure-theory"],
      central: ["lie:classification-symmetric-spaces", "lie:cartan-decomposition"],
      members: {
        concepts: [],
        theorems: ["lie:classification-symmetric-spaces", "lie:cartan-decomposition"],
        methods: [],
      } },
    { id: "hamilton-program", name: "Hamilton's program", kind: "program", state: "realized", importance: 3, complexity: 5, subarea: "53E", field: [53, 57], msc: ["53E", "57K"], msc5: "53E20", year: 1982, tags: { "shaw-prize": [2011] }, yearNote: "Perelman completed the program (2002–2003).", period: "1982–2003", people: ["richard-s-hamilton"],
      goal: "Prove Thurston's geometrization conjecture, and with it the Poincaré conjecture, by running the Ricci flow on a closed 3-manifold and controlling its singularities by surgery.",
      text: "Hamilton introduced the Ricci flow in 1982 and proved that it deforms a metric of positive Ricci curvature on a 3-manifold to a round one. Perelman completed the program in 2002–2003 with Ricci flow with surgery.",
      short: "Hamilton's program aims to deform metrics on 3-manifolds by the Ricci flow into standard ones, continuing the flow with surgery.",
      central: ["ricci-flow-short-time", "hamilton-positive-ricci", "top:thurston-geometrization", "top:poincare-conjecture"],
      members: {
        concepts: ["ricci-flow"],
        theorems: ["ricci-flow-short-time", "hamilton-positive-ricci", "top:thurston-geometrization", "top:poincare-conjecture"],
        methods: [],
      } },
    { id: "lagrangian-floer-theory", name: "Lagrangian Floer theory", aliases: ["Lagrangian intersection Floer theory"], kind: "theory", importance: 2, complexity: 5, subarea: "53D", field: [53, 57], msc: ["53D", "57R"], msc5: "53D40", year: 1988, tags: { "shaw-prize": [2025] }, period: "1988–", yearNote: "Floer (1988); Oh (1993) for monotone Lagrangians; Fukaya, Oh, Ohta and Ono, Lagrangian Intersection Floer Theory (2009).", people: ["andreas-floer"],
      text: "Defines the Floer homology HF(L<sub>0</sub>, L<sub>1</sub>) of two Lagrangian submanifolds of a symplectic manifold: the chain complex is generated by the intersection points of L<sub>0</sub> with a Hamiltonian perturbation of L<sub>1</sub>, and the differential counts pseudoholomorphic strips between them. Floer defined it when π<sub>2</sub>(M, L) = 0 and proved that a Lagrangian L meets its image under a Hamiltonian diffeomorphism transversally in at least as many points as the sum of its ℤ/2 Betti numbers. Fukaya, Oh, Ohta and Ono built the general theory with obstruction classes, bounding cochains and the A<sub>∞</sub> algebra of a Lagrangian, using Kuranishi structures; it is the basis of the Fukaya category.",
      short: "Lagrangian Floer theory defines the Floer homology of two Lagrangians by counting pseudoholomorphic strips between their intersection points.",
      partOf: ["gan:floer-theory"],
      concepts: ["lagrangian-submanifold", "symplectic-manifold"],
      central: [],
      missingCentral: ["Floer's theorem on Lagrangian intersections"],
      members: {
        concepts: ["fukaya-category"],
        theorems: [],
        methods: [],
      } },
    { id: "symplectic-topology", name: "Symplectic topology", aliases: ["Global symplectic geometry"], kind: "theory", importance: 4, complexity: 4, subarea: "53D", field: [53, 57], msc: ["53D", "57R"], msc5: "53D35", year: 1985, tags: { "abel-prize": [2009], "wolf-prize": [2020] }, period: "1985–", yearNote: "Gromov's paper on pseudoholomorphic curves (1985); Floer homology (1988) followed.", people: ["mikhael-gromov"],
      text: "Studies the global properties of symplectic manifolds and symplectic maps that do not follow from the local theory, where Darboux's theorem leaves no invariants. Gromov's pseudoholomorphic curves give rigidity results such as the non-squeezing theorem, and Floer homology proves the Arnold conjecture on fixed points of Hamiltonian maps.",
      short: "Symplectic topology studies global properties of symplectic manifolds and maps, using pseudoholomorphic curves and Floer homology.",
      central: ["gromov-nonsqueezing"],
      members: {
        concepts: ["symplectic-manifold", "pseudoholomorphic-curve"],
        theorems: ["gromov-nonsqueezing", "gromov-compactness-pseudoholomorphic", "gan:arnold-conjecture-floer"],
        methods: [],
      } },
    { id: "gromov-witten-theory", name: "Gromov–Witten theory", kind: "theory", importance: 3, complexity: 5, subarea: "53D", field: [53, 14], msc: ["53D", "14N"], msc5: "53D45", year: 1985, tags: { "abel-prize": [2009] }, yearNote: "Witten, Kontsevich and Manin, Ruan and Tian developed the invariants from 1988 on.", period: "1985–1997", people: ["mikhael-gromov"],
      text: "Counts pseudoholomorphic or stable maps from curves to a symplectic manifold or projective variety, defining Gromov–Witten invariants and quantum cohomology. Gromov's compactness theorem makes the moduli spaces compact, and Kontsevich's formula computes the number of rational plane curves through 3d − 1 general points.",
      short: "Gromov–Witten theory counts pseudoholomorphic or stable maps from curves to a symplectic manifold, defining invariants and quantum cohomology.",
      central: ["gromov-compactness-pseudoholomorphic", "ag:kontsevich-formula"],
      members: {"concepts":["pseudoholomorphic-curve", "ag:stable-map"],"theorems":["gromov-compactness-pseudoholomorphic", "ag:kontsevich-formula", "gromov-nonsqueezing", "ag:mirror-theorem-quintic", "ag:stable-maps-moduli-existence"],"methods":[]} },
    { id: "hilbert-axioms", name: "Hilbert's axioms of geometry", kind: "theory", formal: true, importance: 3, complexity: 2, subarea: "51M", field: [51], msc: ["51M", "51F"], msc5: "51M05", year: 1899, people: ["david-hilbert"],
      formula: String.raw`mathrm{I} + mathrm{II} + mathrm{III} + mathrm{IV} + mathrm{V}`,
      text: "Hilbert's axiomatization of Euclidean geometry in the Grundlagen der Geometrie (1899): undefined points, lines and planes with incidence, betweenness and congruence, governed by axioms of incidence, order, congruence, parallels and continuity. Dropping the parallel axiom gives absolute (neutral) geometry, and the hyperbolic plane shows that the parallel axiom is independent of the others.",
      short: "Hilbert's axioms of geometry are a formal system axiomatizing Euclidean geometry by axioms of incidence, order, congruence, parallels and continuity.",
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
  ],
};
