// Theories and programs with their home in lie-theory/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js lie-theory.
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
window.LIE_THEORIES = {
  title: "Theories and programs of Lie theory",
  theories: [
    { id: "semisimple-lie-algebra-structure-theory", name: "Structure theory of semisimple Lie algebras", kind: "theory", importance: 4, complexity: 4, subarea: "17B", field: [17], msc: ["17B"], msc5: "17B20", year: 1888, yearNote: "Cartan (1894) completed the theory.", period: "1888–1894", people: ["wilhelm-killing"],
      text: "Studies finite-dimensional semisimple Lie algebras over the complex numbers through the Killing form, Cartan subalgebras and the root space decomposition. The roots form a root system, and the simple Lie algebras are classified by connected Dynkin diagrams: four infinite series and five exceptional algebras.",
      short: "The structure theory of semisimple Lie algebras uses Cartan subalgebras and root systems and classifies the simple ones by Dynkin diagrams.",
      central: ["cartan-criteria", "root-space-decomposition", "conjugacy-of-cartan-subalgebras", "simple-lie-algebra-classification"],
      members: {
        concepts: ["semisimple-lie-algebra", "killing-form", "cartan-subalgebra", "toral-subalgebra", "roots-of-lie-algebra", "root-system", "base-of-root-system", "weyl-group", "cartan-matrix", "dynkin-diagram", "weyl-chamber", "sl2-triple", "serre-relations", "borel-subalgebra"],
        theorems: ["cartan-criteria", "root-space-decomposition", "conjugacy-of-cartan-subalgebras", "simple-lie-algebra-classification", "cartan-solvability-criterion", "killing-form-invariant", "semisimple-sum-of-simple-ideals", "semisimple-derivations-inner", "abstract-jordan-decomposition", "toral-subalgebra-abelian", "classical-lie-algebras-simple", "weyl-group-finite", "root-system-base", "weyl-group-simple-reflections", "root-system-classification", "serre-theorem", "jacobson-morozov"],
        methods: [],
      } },
    { id: "highest-weight-theory", name: "Highest weight theory", kind: "theory", importance: 3, complexity: 4, subarea: "17B", field: [17, 22], msc: ["17B", "22E"], msc5: "17B10", year: 1913, yearNote: "Weyl (1925) extended the theory.", period: "1913–1926", people: ["elie-cartan"],
      text: "Describes the finite-dimensional representations of a complex semisimple Lie algebra. They are completely reducible, and the irreducible ones correspond bijectively to dominant integral weights through their highest weight; Weyl's character formula gives their characters and dimensions.",
      short: "Highest weight theory describes the representations of a complex semisimple Lie algebra and labels the irreducible ones by highest weights.",
      uses: ["semisimple-lie-algebra-structure-theory"],
      central: ["theorem-of-the-highest-weight", "weyl-complete-reducibility", "weyl-character-formula"],
      members: {
        concepts: ["highest-weight-module", "verma-module", "dominant-weight", "weight-lattice", "weight-space", "formal-character", "weyl-vector", "infinitesimal-character", "category-o", "casimir-element"],
        theorems: ["theorem-of-the-highest-weight", "weyl-complete-reducibility", "weyl-character-formula", "sl2-irreducible-representations", "weights-weyl-invariant", "freudenthal-multiplicity-formula", "kostant-multiplicity-formula", "harish-chandra-isomorphism", "weyl-dimension-formula", "verma-module-embeddings", "bgg-resolution", "bgg-reciprocity", "casimir-element-central"],
        methods: [],
      } },
    { id: "kac-moody-theory", name: "Theory of Kac–Moody algebras", kind: "theory", importance: 3, complexity: 5, subarea: "17B", field: [17], msc: ["17B"], msc5: "17B67", year: 1967, period: "1967–1968", people: ["victor-kac", "robert-moody"],
      text: "Studies the Lie algebras defined by generators and Serre relations from a generalized Cartan matrix. They fall into finite, affine and indefinite types; the affine ones are central extensions of loop algebras, and the Weyl–Kac character formula for integrable highest weight modules yields the Macdonald identities.",
      short: "Kac–Moody theory studies Lie algebras defined by generalized Cartan matrices, their types and the characters of their representations.",
      uses: ["highest-weight-theory"],
      central: ["gcm-trichotomy", "weyl-kac-character-formula", "macdonald-identities"],
      members: {
        concepts: ["generalized-cartan-matrix", "kac-moody-algebra", "affine-lie-algebra", "borcherds-algebra"],
        theorems: ["gcm-trichotomy", "weyl-kac-character-formula", "macdonald-identities", "kac-moody-root-system", "affine-loop-realization", "kac-casimir-operator"],
        methods: [],
      } },
    { id: "compact-lie-group-representation-theory", name: "Representation theory of compact Lie groups", kind: "theory", year: "1924/1925", yearNote: "Schur (1924); Weyl (1925); Peter and Weyl (1927). Schur (1924) is a precursor; Peter and Cartan also contributed.", importance: 4, complexity: 4, subarea: "22E", field: [22], msc: ["22E", "22C"], msc5: "22E46", people: ["hermann-weyl"],
      text: "Describes the representations of compact groups and in particular of compact Lie groups. Every unitary representation decomposes into finite-dimensional irreducible ones whose matrix coefficients span a dense subspace of the continuous functions (Peter–Weyl); for connected compact Lie groups the maximal tori are conjugate and Weyl's integration and character formulas determine the irreducible characters.",
      short: "Representation theory of compact Lie groups decomposes their representations into finite-dimensional irreducible ones and determines their characters.",
      uses: ["highest-weight-theory"],
      central: ["peter-weyl-theorem", "maximal-tori-conjugate", "weyl-integration-formula", "weyl-character-formula"],
      members: {
        concepts: ["maximal-torus", "matrix-coefficient"],
        theorems: ["peter-weyl-theorem", "maximal-tori-conjugate", "weyl-integration-formula", "weyl-character-formula", "tannaka-krein-duality", "weyl-compact-semisimple-pi1", "borel-weil-bott"],
        methods: [],
      } },
    { id: "real-reductive-harmonic-analysis", name: "Harmonic analysis on real reductive groups", kind: "theory", year: "1947/1951", yearNote: "Bargmann (1947), Gelfand and Naimark (1947–50), Harish-Chandra (from 1951). Langlands extended the theory.", importance: 3, complexity: 5, subarea: "22E", field: [22], msc: ["22E"], msc5: "22E45", people: ["harish-chandra"],
      text: "Studies the irreducible representations of real reductive Lie groups and the decomposition of L<sup>2</sup>(G). Harish-Chandra showed that their characters are locally integrable functions, classified the discrete series and proved the Plancherel formula; Langlands classified the irreducible admissible representations through tempered ones.",
      short: "Harmonic analysis on real reductive groups studies their irreducible representations, their characters and the decomposition of L<sup>2</sup>(G).",
      uses: ["semisimple-lie-algebra-structure-theory"],
      central: ["harish-chandra-regularity", "discrete-series-classification", "harish-chandra-plancherel", "langlands-classification"],
      members: {
        concepts: ["harish-chandra-character", "real-reductive-group", "discrete-series", "tempered-representation"],
        theorems: ["harish-chandra-regularity", "discrete-series-classification", "harish-chandra-plancherel", "langlands-classification", "local-langlands-real", "trombi-varadarajan"],
        methods: [],
      } },
    { id: "orbit-method", name: "Orbit method", kind: "program", state: "partly-realized", importance: 3, complexity: 4, subarea: "22E", field: [22], msc: ["22E"], msc5: "22E27", year: 1962, yearNote: "Kostant, Duflo and Vogan extended the program.", period: "1962–", people: ["alexandre-kirillov"],
      goal: "Parametrize the irreducible unitary representations of a Lie group by the orbits of the group on the dual of its Lie algebra (coadjoint orbits), with the character of a representation given by the Fourier transform of the measure on its orbit.",
      text: "A guiding idea of the representation theory of Lie groups. Its goal is to describe the irreducible unitary representations of a Lie group through the orbits of the group on the dual of its Lie algebra, the coadjoint orbits. Kirillov realized it exactly for connected simply connected nilpotent Lie groups; for solvable and reductive groups it holds only in modified form, and for reductive groups it remains a heuristic.",
      short: "The orbit method aims to describe the irreducible unitary representations of a Lie group through the coadjoint orbits of the group.",
      central: ["kirillov-orbit-method"],
      members: {
        concepts: ["coadjoint-orbit"],
        theorems: ["kirillov-orbit-method"],
        methods: [],
      } },
    { id: "geometric-langlands-program", name: "Geometric Langlands program", kind: "program", state: "partly-realized", importance: 4, complexity: 5, subarea: "22E", field: [22, 14], msc: ["22E", "14D"], msc5: "22E57", year: 1983, tags: { "wolf-prize": [2018], "shaw-prize": [2023] }, yearNote: "Laumon, Beilinson and Gaitsgory developed the program.", period: "1983–", people: ["vladimir-drinfeld"],
      goal: "Establish an equivalence between sheaves on the moduli stack of G-bundles on a curve and sheaves on the moduli stack of local systems for the Langlands dual group, as a geometric analogue of the Langlands correspondence for function fields.",
      text: "An analogue of the Langlands program in which automorphic forms are replaced by sheaves on moduli stacks of bundles on a curve. The geometric Satake equivalence is a proved part; a proof of the unramified de Rham version of the conjecture was announced in 2024 by Gaitsgory, Raskin and collaborators.",
      short: "The geometric Langlands program seeks an analogue of the Langlands program with sheaves on moduli stacks of bundles on a curve as automorphic objects.",
      partOf: ["ar:langlands-program"],
      central: ["geometric-langlands-conjecture"],
      members: {
        concepts: [],
        theorems: ["geometric-langlands-conjecture", "geometric-satake"],
        methods: [],
      } },
  ],
};
