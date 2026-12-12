// Theories and programs with their home in global-analysis/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js global-analysis.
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
window.GAN_THEORIES = {
  title: "Theories and programs of global analysis",
  theories: [
    { id: "lusternik-schnirelmann-theory", name: "Lusternik–Schnirelmann theory", kind: "theory", importance: 3, complexity: 4, subarea: "58E", field: [58], msc: ["58E", "55M"], msc5: "58E05", year: 1929, period: "1929–1934", people: ["lazar-lyusternik", "lev-schnirelmann"],
      text: "Gives lower bounds for the number of critical points of a smooth function by a topological invariant. A function on a closed manifold M has at least cat(M) critical points, where the Lusternik–Schnirelmann category is bounded below by the cup length plus one; the minimax method finds the critical values.",
      short: "Lusternik–Schnirelmann theory bounds the number of critical points of a smooth function on a closed manifold below by its category.",
      central: ["lusternik-schnirelmann-theorem", "cuplength-bound"],
      members: {
        concepts: ["lusternik-schnirelmann-category", "cup-length", "minimax-value"],
        theorems: ["lusternik-schnirelmann-theorem", "cuplength-bound", "ls-category-properties", "ls-torus-critical-points", "lusternik-schnirelmann-three-geodesics", "minimax-principle", "lusternik-fet-theorem"],
        methods: ["minimax-method"],
      } },
    { id: "floer-theory", name: "Floer theory", kind: "theory", importance: 3, complexity: 5, subarea: "58E", field: [58, 53], msc: ["58E", "53D"], msc5: "58E05", year: 1988, people: ["andreas-floer"], tags: { "shaw-prize": [2025] },
      text: "An infinite-dimensional Morse theory for action functionals, whose gradient flow lines are pseudoholomorphic curves or instantons. Hamiltonian Floer homology is well defined and equals the ordinary homology of the manifold, which proves the Arnold conjecture on fixed points of Hamiltonian diffeomorphisms for many symplectic manifolds.",
      short: "Floer theory is an infinite-dimensional Morse theory for action functionals whose gradient flow lines are pseudoholomorphic curves or instantons.",
      uses: ["top:morse-theory"],
      central: ["floer-homology-theorem", "arnold-conjecture-floer"],
      members: {
        concepts: ["floer-homology", "action-functional"],
        theorems: ["floer-homology-theorem", "arnold-conjecture-floer", "strong-arnold-conjecture"],
        methods: [],
      } },
    { id: "singularity-theory", name: "Singularity theory of smooth maps", kind: "theory", importance: 3, complexity: 4, subarea: "58K", field: [58], msc: ["58K"], msc5: "58K40", year: 1955, tags: { "wolf-prize": [2001] }, yearNote: "Thom, Mather and Arnold developed the theory.", period: "1955–1975", people: ["hassler-whitney"],
      text: "Classifies singularities of smooth maps and functions up to changes of coordinates. Stable maps are characterized by infinitesimal stability (Mather), finitely determined germs have versal unfoldings, and the simple function singularities are the ADE singularities (Arnold).",
      short: "Singularity theory of smooth maps classifies singularities of smooth maps and functions up to changes of coordinates.",
      central: ["malgrange-preparation-theorem", "mather-infinitesimal-stability", "versal-unfolding-theorem", "arnold-ade-classification"],
      members: {
        concepts: ["map-germ", "right-equivalence", "left-right-equivalence", "jacobian-ideal", "finitely-determined-germ", "stable-map", "infinitesimally-stable-map", "unfolding", "versal-unfolding", "simple-singularity", "fold-singularity", "cusp-singularity"],
        theorems: ["malgrange-preparation-theorem", "mather-infinitesimal-stability", "versal-unfolding-theorem", "arnold-ade-classification", "finite-determinacy-theorem", "whitney-fold-cusp", "mather-nice-dimensions", "thom-transversality-theorem"],
        methods: [],
      } },
    { id: "catastrophe-theory", name: "Catastrophe theory", kind: "theory", importance: 3, complexity: 3, subarea: "58K", field: [58], msc: ["58K"], msc5: "58K35", year: 1972, yearNote: "Zeeman developed applications.", people: ["rene-thom"],
      text: "Studies how the critical points of a family of functions change with the parameters. For at most four parameters every generic family is locally equivalent to one of seven elementary catastrophes, from the fold and the cusp to the umbilics (Thom).",
      short: "Catastrophe theory studies how the critical points of a family of functions change with the parameters.",
      partOf: ["singularity-theory"],
      central: ["thom-elementary-catastrophes"],
      members: {
        concepts: ["elementary-catastrophe"],
        theorems: ["thom-elementary-catastrophes"],
        methods: [],
      } },
    { id: "harmonic-map-theory", name: "Theory of harmonic maps", kind: "theory", importance: 2, complexity: 4, subarea: "58E", field: [58, 53], msc: ["58E", "53C"], msc5: "58E20", year: 1964, yearNote: "Sacks and Uhlenbeck extended the theory (1981).", period: "1964–1981", people: ["james-eells", "joseph-h-sampson"],
      text: "Studies critical points of the energy of maps between Riemannian manifolds. Into targets of nonpositive curvature every map is homotopic to a harmonic map (Eells–Sampson), and for maps from surfaces bubbling of harmonic spheres describes the loss of compactness (Sacks–Uhlenbeck).",
      short: "The theory of harmonic maps studies critical points of the energy of maps between Riemannian manifolds.",
      central: ["eells-sampson-theorem", "sacks-uhlenbeck"],
      members: {
        concepts: ["harmonic-map"],
        theorems: ["eells-sampson-theorem", "sacks-uhlenbeck", "schoen-uhlenbeck-regularity"],
        methods: [],
      } },
    { id: "noncommutative-geometry", name: "Noncommutative geometry", kind: "theory", importance: 3, complexity: 5, subarea: "58B", field: [58, 46], msc: ["58B", "46L"], msc5: "58B34", year: 1980, period: "1980–", people: ["alain-connes"],
      text: "Treats noncommutative C*-algebras as algebras of functions on 'noncommutative spaces' and spectral triples as noncommutative Riemannian manifolds. Its tools are K-theory, cyclic cohomology and a local index formula; commutative spectral triples are exactly the Riemannian spin manifolds (Connes' reconstruction theorem).",
      short: "Noncommutative geometry treats noncommutative C*-algebras as function algebras of noncommutative spaces, with K-theory and cyclic cohomology.",
      uses: ["kt:kasparov-kk-theory"],
      central: ["connes-reconstruction-theorem", "connes-moscovici-local-index-formula"],
      members: {
        concepts: ["spectral-triple", "kt:cyclic-homology"],
        theorems: ["connes-reconstruction-theorem", "connes-moscovici-local-index-formula"],
        methods: [],
      } },
  ],
};
