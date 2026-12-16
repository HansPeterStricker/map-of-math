// Theories and programs with their home in linear-algebra/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js linear-algebra.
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
window.LA_THEORIES = {
  title: "Theories and programs of linear algebra",
  theories: [
    { id: "perron-frobenius-theory", name: "Perron–Frobenius theory", kind: "theory", importance: 3, complexity: 3, subarea: "15B", field: [15], msc: ["15B"], msc5: "15B48", year: 1907, period: "1907–1912", people: ["oskar-perron", "ferdinand-georg-frobenius"],
      text: "Spectral theory of nonnegative matrices. A nonnegative irreducible square matrix has a positive eigenvalue equal to its spectral radius, with an eigenvector of positive entries, and this eigenvalue is simple. The theory describes the eigenvalues of maximal modulus through the period of the matrix and is used for Markov chains, graphs, population models and economics.",
      short: "Perron–Frobenius theory studies nonnegative matrices; an irreducible one has a simple positive eigenvalue equal to its spectral radius.",
      central: ["perron-theorem", "perron-frobenius-theorem"],
      members: {
        concepts: ["nonnegative-matrix", "irreducible-matrix"],
        theorems: ["perron-theorem", "perron-frobenius-theorem", "stationary-distribution-existence", "bio:leslie-perron"],
        methods: [],
      } },
    { id: "elementary-divisor-theory", name: "Theory of elementary divisors", kind: "theory", year: "1861/1868", yearNote: "Smith (1861); Weierstrass (1868). Named in connection with this theory: Weierstrass, Frobenius.", importance: 3, complexity: 3, subarea: "15A", field: [15], msc: ["15A"], msc5: "15A21",
      text: "Classifies square matrices over a field up to similarity by invariants: the invariant factors or elementary divisors of the matrix tI − A. Two matrices are similar exactly when these invariants agree, and the rational canonical form and the Jordan normal form are normal forms built from them.",
      short: "The theory of elementary divisors classifies square matrices over a field up to similarity by the invariant factors or elementary divisors of tI − A.",
      central: ["similarity-invariants", "rational-canonical-form", "jordan-normal-form"],
      members: {
        concepts: ["invariant-factors", "companion-matrix", "jordan-block", "jordan-matrix"],
        theorems: ["similarity-invariants", "rational-canonical-form", "jordan-normal-form", "similar-over-extension", "nilpotent-normal-form", "matrix-power-convergence"],
        methods: [],
      } },
    { id: "majorization-theory", name: "Theory of majorization", kind: "theory", year: "1903/1929", yearNote: "Muirhead (1903); Schur (1923); Hardy, Littlewood and Pólya (1929).", importance: 2, complexity: 3, subarea: "15A", field: [15, 26], msc: ["15A", "26D"], msc5: "15A42", people: ["g-h-hardy", "john-edensor-littlewood", "george-polya", "issai-schur"],
      text: "Studies the preorder of majorization on real vectors: x is majorized by y when the partial sums of the decreasingly ordered entries of x are at most those of y, with equal total sums. Majorization is characterized by doubly stochastic matrices and controls inequalities for convex functions, for eigenvalues and for diagonals of Hermitian matrices.",
      short: "The theory of majorization studies the majorization preorder on real vectors, which compares partial sums of their decreasingly ordered entries.",
      central: ["hardy-littlewood-polya-majorization", "schur-horn-theorem", "birkhoff-von-neumann-theorem"],
      members: {
        concepts: ["majorization", "doubly-stochastic-matrix"],
        theorems: ["hardy-littlewood-polya-majorization", "schur-horn-theorem", "birkhoff-von-neumann-theorem", "ky-fan-maximum-principle", "von-neumann-trace-inequality"],
        methods: [],
      } },
    { id: "matrix-perturbation-theory", name: "Matrix perturbation theory", kind: "theory", year: "1912/1937", yearNote: "Weyl (1912); Rellich (1937); Kato (1966).", importance: 2, complexity: 3, subarea: "15A", field: [15, 65], msc: ["15A", "65F"], msc5: "15A42",
      text: "Bounds how much eigenvalues, eigenvectors and singular values of a matrix move when its entries are perturbed. Central results bound the change of the eigenvalues of Hermitian matrices by the norm of the perturbation and are the basis of the error analysis of numerical linear algebra.",
      short: "Matrix perturbation theory bounds how much eigenvalues, eigenvectors and singular values of a matrix move when its entries are perturbed.",
      central: ["weyl-inequalities", "hoffman-wielandt", "num:bauer-fike"],
      members: {
        concepts: [],
        theorems: ["weyl-inequalities", "hoffman-wielandt", "num:bauer-fike", "num:linear-system-perturbation"],
        methods: [],
      } },
    // B1341 (2026-12-16): Strassen's theory and the Euclidean tensor geometry built on it
    { id: "asymptotic-spectrum-theory", name: "Theory of asymptotic spectra of tensors", aliases: ["Strassen's theory of asymptotic spectra"], kind: "theory", year: 1986, yearNote: "Strassen (1986, 1987, 1988, 1991); Christandl, Vrana and Zuiddam (2018) constructed universal spectral points.", importance: 2, complexity: 4, subarea: "15A", field: [15, 68], msc: ["15A", "68Q"], msc5: "15A69", people: ["volker-strassen"],
      text: "Studies when a power of one tensor restricts to a power of another, up to a sublinear loss in the exponent. Strassen's spectral theorem reduces this question to the asymptotic spectrum, the monotone, multiplicative and additive real functions on tensors: one tensor restricts asymptotically to another if and only if every spectral point gives it at least the value of the other. Asymptotic rank and subrank are the maximum and minimum over the spectrum; the theory bounds the exponent of matrix multiplication and the size of cap sets.",
      short: "The theory of asymptotic spectra decides asymptotic restriction of tensors through monotone, multiplicative and additive real functions on tensors.",
      concepts: ["tensor-rank", "ca:tensor-product"],
      central: ["strassen-spectral-theorem"],
      members: {
        concepts: ["tensor-restriction", "asymptotic-spectrum-of-tensors", "asymptotic-rank", "asymptotic-subrank"],
        theorems: ["strassen-spectral-theorem"],
        methods: [],
      },
      refs: [{ work: "Strassen1988" }, { work: "ChristandlVranaZuiddam2018", loc: "Section 1" }] },
    { id: "euclidean-tensor-geometry", name: "Euclidean tensor geometry", kind: "program", state: "open", year: 2026, yearNote: "Unnamed internal OpenAI model (manuscript of 24 November 2026); no expert has checked the proofs yet.", importance: 1, complexity: 5, subarea: "15A", field: [15, 52], msc: ["15A", "52A"], msc5: "15A69",
      goal: "Assign to tensors whose indices are placed in Euclidean space prices from Strassen's asymptotic spectrum, such that a shared index costs a Euclidean measure of the sites, and use them as lower bounds for circuits and other networks that produce tensors.",
      text: "Places the indices of a tensor at points of a real Hilbert space and measures the tensor by prices taken from points of Strassen's asymptotic spectrum. The central claimed result is that a wire costs its length and a bit shared among finitely many sites costs the mean width of their convex hull. Companion manuscripts use the prices for lower bounds on arithmetic circuits and for an exponential bound on sunflower-free families. The proofs are AI proofs from November 2026 and unconfirmed.",
      short: "Euclidean tensor geometry measures tensors with indices placed in Euclidean space by prices from Strassen's asymptotic spectrum.",
      concepts: ["geo:convex-hull", "fa:hilbert-space"],
      uses: ["asymptotic-spectrum-theory"],
      central: ["euclidean-prices-theorem"],
      members: {
        concepts: ["placed-tensor", "euclidean-tensor-price"],
        theorems: ["euclidean-prices-theorem"],
        methods: [],
      },
      refs: [{ work: "OpenAI2026EuclideanTensors" }] },
  ],
};
