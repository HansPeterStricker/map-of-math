// Theories and programs with their home in topology/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js topology.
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
window.TOP_THEORIES = {
  title: "Theories and programs of topology",
  theories: [
    { id: "singular-homology-theory", name: "Singular homology theory", kind: "theory", importance: 4, complexity: 3, subarea: "55N", field: [55], msc: ["55N"], msc5: "55N10", year: 1944, tags: { "wolf-prize": [1986] }, yearNote: "Poincaré founded homology theory; Eilenberg and Steenrod gave the axioms.", period: "1944–1952", people: ["samuel-eilenberg"],
      text: "Assigns to every topological space its singular homology groups, defined from continuous maps of simplices. They are homotopy invariant, satisfy excision and the long exact sequences of pairs and Mayer–Vietoris, and are characterized on CW complexes by these properties (Eilenberg–Steenrod axioms); proofs such as Brouwer's fixed point theorem use them as a whole.",
      short: "Singular homology theory assigns to every space homotopy-invariant homology groups built from continuous maps of simplices.",
      central: ["homotopy-invariance-homology", "excision", "long-exact-sequence-of-pair", "mayer-vietoris-sequence", "homology-of-spheres"],
      members: {"concepts":["standard-simplex", "singular-chain-complex", "singular-homology", "relative-homology", "singular-cohomology", "cup-product", "degree-of-map", "betti-number", "fundamental-class"],"theorems":["homotopy-invariance-homology", "excision", "long-exact-sequence-of-pair", "mayer-vietoris-sequence", "homology-of-spheres", "homology-of-point", "subdivision-lemma", "simplicial-equals-singular", "degree-properties", "no-retraction-theorem", "brouwer-fixed-point-theorem", "odd-maps-odd-degree", "borsuk-ulam-theorem", "hairy-ball-theorem", "jordan-brouwer-separation", "invariance-of-domain", "invariance-of-dimension", "fundamental-class-existence", "poincare-duality", "alexander-duality", "universal-coefficient-theorem", "kunneth-theorem", "hurewicz-theorem-h1", "leray-hirsch"],"methods":["mayer-vietoris-argument"]} },
    { id: "covering-space-theory", name: "Covering space theory", kind: "theory", year: "1883/1913", yearNote: "Riemann (1851), Poincaré (1883, 1895); Weyl (1913).", importance: 3, complexity: 3, subarea: "57M", field: [57, 55], msc: ["57M", "55Q"], msc5: "57M10",
      text: "Describes the covering spaces of a connected, locally path-connected and semilocally simply connected space. Paths and homotopies lift uniquely, and connected coverings correspond to conjugacy classes of subgroups of the fundamental group, with the universal covering corresponding to the trivial subgroup.",
      short: "Covering space theory describes the coverings of a nice connected space, which correspond to conjugacy classes of subgroups of its π₁.",
      central: ["path-lifting", "lifting-criterion", "covering-classification"],
      members: {"concepts":["covering-map", "universal-covering", "normal-covering", "locally-path-connected-space", "semi-locally-simply-connected-space"],"theorems":["path-lifting", "lifting-criterion", "covering-classification", "fundamental-group-circle", "gt:nielsen-schreier"],"methods":["lifting-argument"]} },
    { id: "de-rham-theory", name: "De Rham theory", kind: "theory", importance: 3, complexity: 4, subarea: "58A", field: [58, 57], msc: ["58A"], msc5: "58A12", year: 1931, people: ["georges-de-rham"],
      text: "Computes the real cohomology of a smooth manifold with differential forms. Closed forms modulo exact forms give de Rham cohomology, which is locally trivial (Poincaré lemma) and, by de Rham's theorem, isomorphic to singular cohomology with real coefficients, with the wedge product corresponding to the cup product.",
      short: "De Rham theory computes the real cohomology of a smooth manifold as closed differential forms modulo exact forms.",
      central: ["poincare-lemma", "de-rham-theorem"],
      members: {
        concepts: ["de-rham-cohomology"],
        theorems: ["poincare-lemma", "de-rham-theorem"],
        methods: [],
      } },
    { id: "morse-theory", name: "Morse theory", kind: "theory", importance: 4, complexity: 4, subarea: "57R", field: [57, 58], msc: ["57R", "58E"], msc5: "57R70", year: 1925, yearNote: "Bott, Thom, Smale and Milnor developed the theory further.", period: "1925–1963", people: ["marston-morse"],
      text: "Studies the topology of a manifold through the critical points of a smooth function with nondegenerate critical points. Passing a critical point of index k attaches a k-handle, which gives a CW structure and the Morse inequalities between critical points and Betti numbers; Palais and Smale extended it to Hilbert manifolds.",
      short: "Morse theory studies the topology of a manifold through the critical points of a smooth function with nondegenerate critical points.",
      central: ["morse-lemma", "morse-handle-theorem", "morse-inequalities"],
      members: {"concepts":["morse-function", "gan:morse-index", "gan:nondegenerate-critical-point", "gan:morse-complex", "gan:morse-smale-pair", "gan:morse-bott-function"],"theorems":["morse-lemma", "morse-handle-theorem", "morse-inequalities", "morse-functions-exist", "reeb-sphere-theorem", "gan:strong-morse-inequalities", "gan:morse-homology-theorem", "gan:morse-smale-generic", "gan:loop-space-cw-structure", "gan:morse-index-theorem", "gan:bott-periodicity-morse", "gan:palais-morse-lemma", "gan:palais-smale-morse-theory", "gan:splitting-lemma", "gan:gromoll-meyer-theorem", "scv:andreotti-frankel-theorem", "ag:lefschetz-hyperplane-theorem", "h-cobordism-theorem"],"methods":["morse-theory-method"]} },
    { id: "characteristic-class-theory", name: "Theory of characteristic classes", kind: "theory", year: 1935, tags: { "wolf-prize": [1982] }, yearNote: "Stiefel (1935), Whitney (1935). Also named in connection with this theory: Pontryagin, Chern, Thom, Hirzebruch.", importance: 3, complexity: 4, subarea: "57R", field: [57, 55], msc: ["57R", "55R"], msc5: "57R20", people: ["eduard-stiefel", "hassler-whitney"],
      text: "Assigns to vector bundles cohomology classes of the base that are natural under pullback: Stiefel–Whitney, Chern, Pontryagin and Euler classes. They are constructed through the Thom isomorphism or classifying spaces, can be represented by curvature forms (Chern–Weil), and give invariants of manifolds such as the signature formula.",
      short: "The theory of characteristic classes assigns to vector bundles cohomology classes of the base that are natural under pullback.",
      uses: ["singular-homology-theory"],
      central: ["thom-isomorphism", "chern-weil-theorem", "hirzebruch-signature-theorem"],
      members: {"concepts":["characteristic-class", "stiefel-whitney-class", "pontryagin-class", "l-genus", "pontryagin-number"],"theorems":["thom-isomorphism", "chern-weil-theorem", "hirzebruch-signature-theorem", "milnor-exotic-spheres", "novikov-rational-pontryagin-classes", "kt:novikov-conjecture"],"methods":[]} },
    { id: "cobordism-theory", name: "Cobordism theory", kind: "theory", importance: 3, complexity: 4, subarea: "57R", field: [57, 55], msc: ["57R", "55N"], msc5: "57R90", year: 1954, people: ["lev-pontryagin", "rene-thom"], tags: { "fields-medal": [1958] },
      text: "Studies closed manifolds up to cobordism, that is, up to being together the boundary of a compact manifold. Thom identified cobordism groups with homotopy groups of Thom spectra and computed unoriented and rational oriented cobordism; complex cobordism became the basis of chromatic homotopy theory.",
      short: "Cobordism theory studies closed manifolds up to cobordism, that is, up to together bounding a compact manifold.",
      uses: ["characteristic-class-theory"],
      central: ["thom-cobordism"],
      members: {"concepts":["cobordism", "pontryagin-number"],"theorems":["thom-cobordism"],"methods":["pontryagin-thom-construction"]} },
    { id: "surgery-theory", name: "Surgery theory", kind: "theory", importance: 3, complexity: 5, subarea: "57R", field: [57], msc: ["57R"], msc5: "57R65", year: 1962, yearNote: "Sullivan and Wall developed the theory further.", period: "1962–1970", people: ["william-browder", "sergei-novikov"],
      text: "Classifies manifolds of dimension at least five within a homotopy type by modifying them along embedded spheres. The h- and s-cobordism theorems turn cobordisms into products, and the surgery exact sequence relates manifold structures, normal invariants and Wall's surgery obstruction groups.",
      short: "Surgery theory classifies manifolds of dimension at least five within a homotopy type by modifying them along embedded spheres.",
      uses: ["morse-theory", "cobordism-theory"],
      central: ["h-cobordism-theorem", "s-cobordism-theorem", "surgery-exact-sequence"],
      members: {"concepts":["structure-set", "surgery-obstruction-group", "h-cobordism", "homotopy-sphere"],"theorems":["h-cobordism-theorem", "s-cobordism-theorem", "surgery-exact-sequence", "generalized-poincare-conjecture", "kervaire-milnor"],"methods":["surgery-method"]} },
    { id: "chromatic-homotopy-theory", name: "Chromatic homotopy theory", kind: "theory", importance: 3, complexity: 5, subarea: "55P", field: [55], msc: ["55P", "55N"], msc5: "55P42", year: 1984, yearNote: "Devinatz, Hopkins and Smith proved Ravenel's conjectures (1988).", period: "1984–", people: ["douglas-ravenel"],
      text: "Organizes the stable homotopy category by heights of formal groups, using complex cobordism and Morava K-theories. Ravenel's conjectures of 1984 were largely proved: nilpotence (Devinatz–Hopkins–Smith) and periodicity (Hopkins–Smith); the telescope conjecture was disproved in 2023 by Burklund, Hahn, Levy and Schlank.",
      short: "Chromatic homotopy theory organizes the stable homotopy category by heights of formal groups, using complex cobordism and Morava K-theories.",
      uses: ["cobordism-theory"],
      central: ["nilpotence-theorem", "periodicity-theorem"],
      members: {
        concepts: [],
        theorems: ["nilpotence-theorem", "periodicity-theorem", "landweber-exact-functor"],
        methods: [],
      } },
    { id: "rational-homotopy-theory", name: "Rational homotopy theory", kind: "theory", importance: 3, complexity: 4, subarea: "55P", field: [55], msc: ["55P"], msc5: "55P62", year: 1969, tags: { "abel-prize": [2022], "wolf-prize": [2010] }, period: "1969–1977", people: ["daniel-quillen", "dennis-sullivan"],
      text: "Studies simply connected spaces up to maps that induce isomorphisms of rational homotopy groups. These rational homotopy types correspond to minimal commutative differential graded algebras (Sullivan) or to differential graded Lie algebras (Quillen), so they can be computed algebraically.",
      short: "Rational homotopy theory studies simply connected spaces rationally through algebraic models: minimal commutative dg algebras or dg Lie algebras.",
      central: ["sullivan-minimal-models-equivalence"],
      members: {
        concepts: ["rationalization", "sullivan-minimal-model"],
        theorems: ["sullivan-minimal-models-equivalence"],
        methods: [],
      } },
    { id: "nielsen-fixed-point-theory", name: "Nielsen fixed point theory", kind: "theory", importance: 2, complexity: 4, subarea: "55M", field: [55], msc: ["55M"], msc5: "55M20", year: 1927, yearNote: "Franz Wecken extended the theory (1941–42).", people: ["jakob-nielsen"],
      text: "Gives lower bounds for the number of fixed points of all maps homotopic to a given self-map of a compact polyhedron. Fixed points are grouped into classes; the Nielsen number counts the essential classes and is a homotopy-invariant lower bound, sharp in dimension at least three (Wecken).",
      short: "Nielsen fixed point theory gives homotopy-invariant lower bounds for the number of fixed points of self-maps of compact polyhedra.",
      central: ["nielsen-fixed-point-theorem", "lefschetz-fixed-point-theorem"],
      members: {
        concepts: ["lefschetz-number"],
        theorems: ["nielsen-fixed-point-theorem", "lefschetz-fixed-point-theorem"],
        methods: [],
      } },
    { id: "donaldson-theory", name: "Donaldson theory", kind: "theory", importance: 3, complexity: 5, subarea: "57K", field: [57, 53], msc: ["57K", "53C"], msc5: "57K41", year: 1983, people: ["simon-donaldson"], tags: { "fields-medal": [1986], "wolf-prize": [2020], "shaw-prize": [2009] },
      text: "Studies smooth 4-manifolds through moduli spaces of anti-self-dual connections (instantons) on bundles over them. Donaldson's diagonalization theorem shows that a definite intersection form of a smooth closed simply connected 4-manifold is diagonal, and Donaldson's polynomial invariants distinguish smooth structures.",
      short: "Donaldson theory studies smooth 4-manifolds through moduli spaces of anti-self-dual connections (instantons) on bundles over them.",
      central: ["donaldson-diagonalization"],
      members: {
        concepts: [],
        theorems: ["donaldson-diagonalization", "gan:uhlenbeck-compactness"],
        methods: [],
      } },
    { id: "geometrization-program", name: "Thurston's geometrization program", kind: "program", state: "realized", importance: 4, complexity: 4, subarea: "57K", field: [57], msc: ["57K"], msc5: "57K30", year: 1982, yearNote: "Perelman, Agol and Wise completed the program.", period: "1982–2012", people: ["william-thurston"],
      goal: "Understand all 3-manifolds through geometry: every closed orientable 3-manifold decomposes along spheres and tori into pieces with one of eight homogeneous geometries, and hyperbolic 3-manifolds are understood through their finite covers.",
      text: "Thurston's program of 1982, stated with a list of 24 questions. Thurston proved hyperbolization for Haken manifolds, Perelman proved the geometrization conjecture in 2003, and Agol and Wise answered the questions on finite covers (virtual Haken and virtual fibering) in 2012.",
      short: "The geometrization program aims to prove the geometrization conjecture and to answer a list of related questions, such as virtual Haken.",
      central: ["thurston-geometrization", "thurston-hyperbolization", "virtual-haken-theorem"],
      members: {"concepts":["thurston-geometry", "prime-three-manifold", "incompressible-surface"],"theorems":["thurston-geometrization", "thurston-hyperbolization", "virtual-haken-theorem", "poincare-conjecture", "jsj-decomposition", "kneser-milnor-prime-decomposition"],"methods":[]} },
    { id: "sheaf-theory", name: "Sheaf theory", kind: "theory", importance: 4, complexity: 3, subarea: "55N", field: [55, 18, 14], msc: ["55N", "18F", "14F"], msc5: "55N30", year: 1946, yearNote: "Cartan, Serre, Godement and Grothendieck developed the theory.", period: "1946–1958", people: ["jean-leray"],
      text: "Studies sheaves of abelian groups and other structures on topological spaces and sites, and their cohomology. Its basic results are sheafification, the existence of enough injectives, so that sheaf cohomology is defined as a derived functor, and Leray's theorem that acyclic covers compute it by Čech cohomology. It underlies coherent cohomology in algebraic and complex geometry and étale cohomology.",
      short: "Sheaf theory studies sheaves of abelian groups and other structures on spaces and sites, and their cohomology as a derived functor.",
      central: ["ct:sheafification", "ct:sheaves-have-enough-injectives", "leray-theorem"],
      members: {
        concepts: ["ct:presheaf", "ct:sheaf", "ct:sheaf-on-site", "ct:local-system", "ag:sheaf-cohomology", "ag:cech-cohomology"],
        theorems: ["ct:sheafification", "ct:sheaves-have-enough-injectives", "leray-theorem", "ag:cech-comparison", "ag:grothendieck-vanishing", "ct:sheaves-complete-cocomplete", "vietoris-begle"],
        methods: [],
      } },
    { id: "cartan-kahler-theory", name: "Cartan–Kähler theory", kind: "theory", year: "1899/1904", yearNote: "É. Cartan (1899–1904); Kähler (1934). Also named in connection with this theory: Kuranishi.", aliases: ["theory of exterior differential systems"], importance: 2, complexity: 4, subarea: "58A", field: [58, 35], msc: ["58A", "35N"], msc5: "58A15", people: ["elie-cartan"],
      text: "Studies systems of partial differential equations written as exterior differential systems, that is, differential ideals of forms on a manifold, and their integral manifolds. Cartan's test of involutivity and the Cartan–Kähler theorem give real analytic solutions of involutive analytic systems, and the Cartan–Kuranishi prolongation theorem shows that repeated prolongation makes a system involutive or shows that it is inconsistent.",
      short: "Cartan–Kähler theory studies PDE systems written as exterior differential systems and their integral manifolds, via involutivity.",
      central: ["de:cartan-kahler-theorem", "de:cartan-kuranishi-prolongation"],
      members: {
        concepts: [],
        theorems: ["de:cartan-kahler-theorem", "de:cartan-kuranishi-prolongation"],
        methods: [],
      } },
    { id: "h-principle", name: "h-principle", kind: "theory", year: "1954/1959", tags: { "wolf-prize": [1993, 2020], "lean-blueprint": ["sphere-eversion"] }, yearNote: "Nash (1954), Kuiper (1955), Smale (1958–59), Hirsch (1959); Gromov (1969–73).", aliases: ["homotopy principle", "theory of partial differential relations"], importance: 3, complexity: 4, subarea: "57R", field: [57, 58, 53], msc: ["57R", "58A", "53C"], msc5: "57R42",
      text: "Studies partial differential relations whose solutions are governed by homotopy theory: a relation satisfies the h-principle when every formal solution can be deformed to a genuine one. Gromov proved it for open, diffeomorphism-invariant relations on open manifolds and developed convex integration for further cases; classical instances are the Smale–Hirsch theory of immersions, Smale's sphere eversion and the Nash–Kuiper C<sup>1</sup> isometric embeddings.",
      short: "The h-principle holds for a partial differential relation when every formal solution can be deformed to a genuine solution.",
      central: ["gromov-h-principle-open-manifolds", "smale-hirsch-theorem"],
      members: {
        concepts: [],
        theorems: ["gromov-h-principle-open-manifolds", "smale-hirsch-theorem", "smale-sphere-eversion", "geo:nash-kuiper-theorem"],
        methods: [],
      } },
  ],
};
