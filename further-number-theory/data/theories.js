// Theories and programs with their home in further-number-theory/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js further-number-theory.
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
window.FNT_THEORIES = {
  title: "Theories and programs of number theory: other topics",
  theories: [
    { id: "uniform-distribution-theory", name: "Theory of uniform distribution modulo one", kind: "theory", importance: 3, complexity: 2, subarea: "11K", field: [11], msc: ["11K"], msc5: "11K06", year: 1916, people: ["hermann-weyl"],
      text: "Studies when the fractional parts of a sequence of real numbers fall into every subinterval of [0, 1) with the frequency given by its length. Weyl's criterion reduces this to the decay of the averages (1/N) Σ<sub>n≤N</sub> e(hx<sub>n</sub>) for every integer h ≠ 0; with it nα for irrational α and polynomial sequences with an irrational coefficient other than the constant term are uniformly distributed. Van der Corput's difference theorem and Fejér's theorem give further classes of uniformly distributed sequences.",
      short: "Uniform distribution theory studies when the fractional parts of a sequence fall into each subinterval of [0, 1) with frequency equal to its length.",
      central: ["weyl-criterion", "weyl-equidistribution-theorem"],
      members: {"concepts":["equidistributed-sequence", "kronecker-sequence"],"theorems":["equidistribution-continuous-functions", "weyl-criterion", "weyl-equidistribution-theorem", "kronecker-approximation-theorem", "van-der-corput-difference-theorem", "weyl-polynomial-equidistribution", "fejer-equidistribution-theorem", "weyl-metric-theorem", "primes-times-alpha-equidistributed", "benford-law-geometric", "wall-normal-criterion", "ds:weyl-equidistribution-rotation"],"methods":[]} },
    { id: "discrepancy-theory", name: "Discrepancy theory", kind: "theory", year: "1935/1945", yearNote: "Van der Corput (1935); van Aardenne-Ehrenfest (1945); Roth (1954). Van Aardenne-Ehrenfest, Roth and Schmidt developed the theory further.", importance: 3, complexity: 2, subarea: "11K", field: [11], msc: ["11K"], msc5: "11K38", people: ["johannes-van-der-corput"],
      text: "Measures how far a finite sequence or point set deviates from uniform distribution, by the largest difference between the proportion of points in a box and the volume of the box. Roth's lower bound shows that N points in the unit square always have discrepancy at least of order √(log N)/N. The Erdős–Turán inequality bounds the discrepancy by exponential sums, and the Koksma–Hlawka inequality bounds the error of quasi-Monte Carlo integration by it.",
      short: "Discrepancy theory measures how far points deviate from uniform distribution: the largest gap between the share of points in a box and its volume.",
      uses: ["uniform-distribution-theory"],
      central: ["roth-discrepancy-lower-bound", "erdos-turan-inequality", "koksma-hlawka-inequality"],
      members: {
        concepts: ["discrepancy", "star-discrepancy", "low-discrepancy-sequence", "van-der-corput-sequence", "halton-sequence", "quasi-monte-carlo-method"],
        theorems: ["erdos-turan-inequality", "koksma-inequality", "koksma-hlawka-inequality", "van-der-corput-sequence-discrepancy", "halton-discrepancy", "kronecker-sequence-discrepancy", "roth-discrepancy-lower-bound", "optimal-discrepancy-conjecture"],
        methods: [],
      } },
    { id: "metric-continued-fraction-theory", name: "Metric theory of continued fractions", kind: "theory", year: "1812/1928", yearNote: "Gauss (1812); Kuzmin (1928); Khinchin (1935). Lévy and Khinchin developed the theory further.", importance: 2, complexity: 3, subarea: "11K", field: [11], msc: ["11K", "37A"], msc5: "11K50", people: ["carl-friedrich-gauss", "rodion-kuzmin"],
      text: "Studies the statistics of the partial quotients of almost every real number. The Gauss map x ↦ {1/x} preserves the Gauss measure dx/((1 + x) log 2) and is ergodic for it. The Gauss–Kuzmin theorem describes the distribution of the partial quotients, and the ergodic theorem gives Khinchin's theorem on their geometric mean and Lévy's theorem on the growth of the denominators of the convergents.",
      short: "The metric theory of continued fractions studies the statistics of the partial quotients of almost every real number through the ergodic Gauss map.",
      uses: ["ent:continued-fraction-theory"],
      central: ["gauss-kuzmin-theorem", "gauss-map-ergodic", "khinchin-constant-theorem"],
      members: {
        concepts: ["gauss-map", "gauss-measure"],
        theorems: ["gauss-map-invariant-measure", "gauss-map-ergodic", "gauss-kuzmin-theorem", "khinchin-constant-theorem", "levy-constant-theorem", "lochs-theorem"],
        methods: [],
      } },
  ],
};
