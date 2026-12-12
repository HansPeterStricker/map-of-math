// Theories and programs with their home in computability/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js computability.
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
window.CC_THEORIES = {
  title: "Theories and programs of computability and complexity",
  theories: [
    { id: "np-completeness", name: "Theory of NP-completeness", kind: "theory", year: 1971, yearNote: "Cook (1971); Karp (1972); Levin (1973).", importance: 4, complexity: 3, subarea: "68Q17", field: [68], msc: ["68Q"], msc5: "68Q17", people: ["stephen-cook", "leonid-levin"],
      text: "Classifies decision problems by polynomial-time reductions. The Cook–Levin theorem shows that satisfiability is NP-complete; Karp's reductions and later work show the same for thousands of combinatorial problems, which are all solvable in polynomial time if and only if P = NP.",
      short: "The theory of NP-completeness classifies decision problems by polynomial-time reductions, singling out NP-complete problems such as satisfiability.",
      central: ["cook-levin-theorem"],
      members: {"concepts":["np-hard", "np-complete", "polynomial-time-reduction", "sat-problem", "max-3sat", "pcp-verifier", "pcp-class", "unique-game"],"theorems":["cook-levin-theorem", "reductions-transitive", "3sat-np-complete", "clique-np-complete", "vertex-cover-np-complete", "hamiltonian-cycle-np-complete", "tsp-np-hard", "subset-sum-np-complete", "three-colouring-np-complete", "ladner-theorem", "schaefer-dichotomy", "csp-approximation-classification", "exponential-pcp", "pcp-theorem", "max3sat-no-ptas", "hastad-optimal-inapproximability", "clique-inapproximable", "raz-parallel-repetition", "unique-games-conjecture", "p-vs-np", "ga:csp-dichotomy-theorem", "opt:integer-programming-np-complete", "cs:tsp-inapproximable", "max-cut-ugc-hardness", "vertex-cover-ugc-hardness", "sdp-optimal-for-every-csp"],"methods":[]} },
    { id: "algorithmic-information-theory", name: "Algorithmic information theory", kind: "theory", year: "1960/1965", yearNote: "Solomonoff (1960, 1964), Kolmogorov (1965), Chaitin (1966).", aliases: ["Kolmogorov complexity theory"], importance: 3, complexity: 3, subarea: "68Q30", field: [68], msc: ["68Q", "03D"], msc5: "68Q30", people: ["ray-solomonoff", "andrey-kolmogorov", "gregory-chaitin"],
      text: "Measures the information content of a finite object by the length of a shortest program that outputs it (Kolmogorov complexity). The invariance theorem makes this measure independent of the machine up to a constant; it is not computable, and Chaitin derived an incompleteness theorem from it.",
      short: "Algorithmic information theory measures the information content of a finite object by the length of a shortest program that outputs it.",
      central: ["invariance-theorem", "kolmogorov-uncomputable", "chaitin-incompleteness"],
      members: {
        concepts: ["kolmogorov-complexity", "incompressible-string", "prefix-kolmogorov-complexity", "universal-distribution"],
        theorems: ["invariance-theorem", "kolmogorov-uncomputable", "chaitin-incompleteness", "incompressible-strings-exist", "prefix-complexity-kraft", "expected-complexity-entropy"],
        methods: ["incompressibility-method"],
      } },
    { id: "descriptive-complexity", name: "Descriptive complexity", kind: "theory", year: "1973/1974", yearNote: "Fagin (thesis 1973, published 1974). Developed further by Immerman and Vardi.", importance: 2, complexity: 4, subarea: "68Q19", field: [68, 3], msc: ["68Q", "03C"], msc5: "68Q19", people: ["ronald-fagin"],
      text: "Characterizes complexity classes by the logics needed to define their problems on finite structures. Fagin's theorem identifies NP with existential second-order logic; the Immerman–Vardi theorem identifies P on ordered structures with first-order logic plus least fixed points.",
      short: "Descriptive complexity characterizes complexity classes by the logics needed to define their problems on finite structures.",
      uses: ["lo:second-order-logic", "lo:first-order-logic"],
      central: ["fagin-theorem", "immerman-vardi"],
      members: {
        concepts: [],
        theorems: ["fagin-theorem", "immerman-vardi"],
        methods: [],
      } },
    { id: "geometric-complexity-theory", name: "Geometric complexity theory", kind: "program", state: "open", aliases: ["GCT"], importance: 2, complexity: 5, subarea: "68Q17", field: [68, 14], msc: ["68Q", "14L"], msc5: "68Q17", year: 2001, people: ["ketan-mulmuley", "milind-sohoni"],
      goal: "Separate algebraic complexity classes (VP ≠ VNP, determinant versus permanent) and eventually P from NP by exhibiting representation-theoretic obstructions in the coordinate rings of orbit closures.",
      text: "A program started by Mulmuley and Sohoni that reformulates lower bounds in complexity theory as problems of geometric invariant theory and representation theory. Bürgisser, Ikenmeyer and Panova (2016) showed that the simplest kind of obstruction, occurrence obstructions, cannot separate the permanent from the determinant.",
      short: "Geometric complexity theory aims to prove lower bounds in complexity theory by recasting them in geometric invariant theory and representation theory.",
      central: ["p-vs-np", "vp-neq-vnp"],
      members: {
        concepts: [],
        theorems: ["p-vs-np", "vp-neq-vnp"],
        methods: [],
      } },
    { id: "post-program", name: "Post's program", kind: "program", state: "realized", importance: 2, complexity: 4, subarea: "03D25", field: [3], msc: ["03D"], msc5: "03D25", year: 1944, people: ["emil-leon-post"],
      goal: "Find a structural property of the complement of a computably enumerable set that guarantees that the set is neither computable nor Turing complete, and thereby solve Post's problem.",
      text: "Post's program sought a structural property of computably enumerable sets such that every set with this property is neither computable nor Turing equivalent to the halting problem, which would solve Post's problem. Post (1944) introduced simple, hypersimple and related sets in search of such a property. Post's problem itself was solved by Friedberg and Muchnik with the priority method; Harrington and Soare (1991) found a property definable in the lattice of c.e. sets that completes the program.",
      short: "Post's program sought a structural property of c.e. sets forcing a Turing degree strictly between the computable sets and the halting problem.",
      central: ["post-simple-set-existence", "friedberg-muchnik", "harrington-soare"],
      members: {
        concepts: ["simple-set"],
        theorems: ["post-simple-set-existence", "friedberg-muchnik", "harrington-soare"],
        methods: ["priority-method"],
      } },
  ],
};
