// Theories and programs with their home in approximation-and-transforms/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js approximation-and-transforms.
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
window.APT_THEORIES = {
  title: "Theories and programs of approximation and transforms",
  theories: [
    { id: "lca-fourier-analysis", name: "Fourier analysis on locally compact abelian groups", kind: "theory", importance: 4, complexity: 4, subarea: "abstract-harmonic", field: [43], msc: ["43A"], msc5: "43A25", year: 1934, yearNote: "Van Kampen (1935) and Weil (1940) extended the theory.", period: "1934–1940", people: ["lev-pontryagin"],
      text: "Extends Fourier series and the Fourier transform to every locally compact abelian group G, using Haar measure and the dual group of continuous characters. Pontryagin duality identifies G with the dual of its dual, and the Fourier inversion and Plancherel theorems hold in this generality; Bochner's theorem describes the positive definite functions. Tate's thesis applies the theory to the adeles and ideles of a number field.",
      short: "Fourier analysis on locally compact abelian groups extends Fourier series and transforms to these groups via Haar measure and the dual group.",
      uses: ["fa:gelfand-theory", "ana:lebesgue-integration"],
      central: ["pontryagin-duality", "fourier-inversion-lca", "plancherel-lca"],
      members: {"concepts":["group-convolution", "group-algebra-l1", "unitary-character", "dual-group", "fourier-transform-lca", "fourier-stieltjes-transform", "positive-definite-function", "annihilator-subgroup", "zero-set-of-ideal"],"theorems":["pontryagin-duality", "fourier-inversion-lca", "plancherel-lca", "group-algebra-banach", "l1-approximate-identity", "characters-are-gelfand-spectrum", "riemann-lebesgue-lca", "dual-group-lca", "dual-of-classical-groups", "discrete-fourier-analysis", "bochner-theorem", "herglotz-theorem", "compact-discrete-duality", "duality-of-subgroups-quotients", "poisson-summation-lca", "wiener-tauberian-theorem"],"methods":[]} },
    { id: "amenable-groups", name: "Theory of amenable groups", kind: "theory", importance: 3, complexity: 3, subarea: "abstract-harmonic", field: [43, 20], msc: ["43A", "20F"], msc5: "43A07", year: 1929, yearNote: "Tarski and Følner contributed central results.", period: "1929–1955", people: ["john-von-neumann"],
      text: "A group is amenable if it carries a finitely additive invariant probability measure, or equivalently an invariant mean. Tarski's theorem says that a group is amenable exactly when it admits no paradoxical decomposition, and Følner's criterion characterizes amenability by almost invariant finite sets. Abelian and solvable groups are amenable, groups containing a free group of rank 2 are not; this explains why the Banach–Tarski paradox exists in space but not in the plane.",
      short: "The theory of amenable groups studies groups that carry a finitely additive invariant probability measure, or equivalently an invariant mean.",
      central: ["tarski-paradoxical-theorem", "folner-criterion"],
      members: {"concepts":["invariant-mean", "amenable-group", "folner-sequence", "paradoxical-decomposition", "equidecomposable"],"theorems":["tarski-paradoxical-theorem", "folner-criterion", "free-group-nonamenable", "abelian-groups-amenable", "hausdorff-paradox", "banach-tarski-paradox", "pr:kesten-amenability-criterion"],"methods":[]} },
    { id: "almost-periodic-functions", name: "Theory of almost periodic functions", kind: "theory", importance: 2, complexity: 3, subarea: "abstract-harmonic", field: [43, 42], msc: ["43A", "42A"], msc5: "43A60", year: 1924, period: "1924–1926", people: ["harald-bohr"],
      text: "A continuous function on ℝ is almost periodic if its translates form a relatively compact set for the uniform norm; Bohr's original definition through almost periods is equivalent. The approximation theorem identifies these functions with the uniform limits of trigonometric polynomials, and every almost periodic function has a Fourier series ∑ a<sub>λ</sub>e<sup>iλx</sup> with countably many frequencies. Von Neumann and Bochner extended the theory to groups through the Bohr compactification.",
      short: "The theory of almost periodic functions studies functions with relatively compact translates, the uniform limits of trigonometric polynomials.",
      central: ["bohr-approximation-theorem"],
      members: {
        concepts: ["almost-periodic-function", "bohr-compactification"],
        theorems: ["bohr-approximation-theorem"],
        methods: [],
      } },
    { id: "hilbert-schmidt-theory", name: "Hilbert–Schmidt theory", kind: "theory", importance: 2, complexity: 3, subarea: "integral-equations", field: [45], msc: ["45C"], msc5: "45C05", year: 1904, yearNote: "Mercer (1909) added the expansion of positive definite kernels.", period: "1904–1909", people: ["david-hilbert", "erhard-schmidt"],
      text: "Spectral theory of integral equations with symmetric square-integrable kernels. The integral operator is compact and self-adjoint, its eigenfunctions form an orthonormal system, and every function in its range has a convergent expansion in eigenfunctions (Hilbert–Schmidt theorem). For continuous positive definite kernels Mercer's theorem gives a uniformly convergent expansion of the kernel itself.",
      short: "Hilbert–Schmidt theory is the spectral theory of integral equations with symmetric square-integrable kernels and their eigenfunction expansions.",
      partOf: ["fa:spectral-theory"],
      central: ["hilbert-schmidt-expansion", "mercer-theorem"],
      members: {
        concepts: ["hilbert-schmidt-kernel", "positive-definite-kernel", "characteristic-value"],
        theorems: ["hilbert-schmidt-expansion", "mercer-theorem", "hilbert-schmidt-compact"],
        methods: [],
      } },
    { id: "wiener-hopf-theory", name: "Wiener–Hopf theory", kind: "theory", importance: 2, complexity: 4, subarea: "integral-equations", field: [45, 47], msc: ["45E", "47B"], msc5: "45E10", year: 1931, people: ["norbert-wiener", "eberhard-hopf"],
      text: "Solves convolution equations on a half-line, f(x) − ∫<sub>0</sub><sup>∞</sup> k(x − y) f(y) dy = g(x) for x > 0, by factorizing the symbol 1 − k̂ into factors that are holomorphic and non-vanishing in the upper and the lower half-plane. Solvability and the index are governed by the winding number of the symbol. The same method treats Toeplitz operators, the discrete analogue, and diffraction problems.",
      short: "Wiener–Hopf theory solves convolution equations on a half-line by factorizing the symbol into factors holomorphic in upper and lower half-planes.",
      central: ["wiener-hopf-solvability"],
      members: {
        concepts: ["wiener-hopf-equation"],
        theorems: ["wiener-hopf-solvability"],
        methods: [],
      } },
    { id: "mikusinski-operational-calculus", name: "Mikusiński operational calculus", kind: "theory", year: "1949/1950", yearNote: "Mikusiński (1949–50).", aliases: ["Operational calculus"], importance: 2, complexity: 3, subarea: "transforms", field: [44], msc: ["44A"], msc5: "44A40", people: ["jan-mikusinski"],
      text: "Justifies Heaviside's operational calculus algebraically. By Titchmarsh's convolution theorem the continuous functions on [0, ∞) form an integral domain under convolution; its field of fractions consists of the Mikusiński operators and contains an inverse of integration, the differentiation operator. Linear differential equations with constant coefficients thereby become algebraic equations, without the growth conditions of the Laplace transform.",
      short: "Mikusiński operational calculus justifies operational calculus algebraically through the field of fractions of the convolution ring of functions.",
      central: ["titchmarsh-convolution-theorem", "mikusinski-field"],
      members: {
        concepts: ["mikusinski-operator"],
        theorems: ["titchmarsh-convolution-theorem", "mikusinski-field"],
        methods: [],
      } },
  ],
};
