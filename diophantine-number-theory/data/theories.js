// Theories and programs with their home in diophantine-number-theory/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js diophantine-number-theory.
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
window.DIO_THEORIES = {
  title: "Theories and programs of diophantine number theory",
  theories: [
    { id: "binary-quadratic-form-theory", name: "Theory of binary quadratic forms", kind: "theory", year: "1773/1775", yearNote: "Lagrange (1773–75); Gauss (1801). Developed further by Legendre and Gauss.", importance: 3, complexity: 2, subarea: "11E", field: [11], msc: ["11E"], msc5: "11E16", people: ["joseph-louis-lagrange"],
      text: "Studies integral forms ax<sup>2</sup> + bxy + cy<sup>2</sup> up to equivalence under SL<sub>2</sub>(ℤ) and the integers they represent. Reduction theory gives every positive definite form a unique equivalent reduced form, so there are only finitely many classes of a given discriminant. Gauss composition makes the classes of primitive forms of a given discriminant a finite abelian group, and genus theory determines its quotient by the squares. For a negative discriminant this group is the class group of the corresponding order in an imaginary quadratic field.",
      short: "The theory of binary quadratic forms studies integral forms in two variables up to equivalence under SL<sub>2</sub>(ℤ) and the numbers they represent.",
      central: ["gauss-composition-group", "lagrange-reduction", "form-class-number-finite"],
      members: {
        concepts: ["binary-quadratic-form", "form-discriminant", "form-equivalence", "primitive-form", "reduced-form", "form-class-number", "gauss-composition", "form-class-group", "idoneal-number"],
        theorems: ["form-equivalence-invariants", "lagrange-reduction", "reduced-form-uniqueness", "indefinite-reduction", "form-class-number-finite", "gauss-composition-group", "representation-by-forms", "ant:binary-forms-class-group", "fermat-two-squares", "idoneal-numbers-complete"],
        methods: [],
      } },
    { id: "algebraic-quadratic-form-theory", name: "Algebraic theory of quadratic forms", kind: "theory", importance: 3, complexity: 3, subarea: "11E", field: [11], msc: ["11E"], msc5: "11E81", year: 1937, yearNote: "Developed further by Pfister.", period: "1937–", people: ["ernst-witt"],
      text: "Studies nondegenerate quadratic forms over an arbitrary field of characteristic different from 2 up to isometry. Witt's cancellation theorem and the decomposition of every form into an anisotropic part and hyperbolic planes lead to the Witt ring of the field. Its structure is studied through Pfister forms.",
      short: "The algebraic theory of quadratic forms studies nondegenerate forms over fields of characteristic not 2 up to isometry, leading to the Witt ring.",
      central: ["witt-cancellation", "witt-decomposition"],
      members: {"concepts":["orthogonal-sum", "hyperbolic-quadratic-plane", "isotropic-form", "witt-group", "kt:fundamental-ideal"],"theorems":["witt-cancellation", "witt-decomposition", "hasse-minkowski-classification", "local-quadratic-forms-classification", "hasse-minkowski", "meyer-theorem", "pfister-forms-round", "arason-pfister-hauptsatz", "local-five-variables", "pfister-forms-generate-fundamental-ideal"],"methods":[]} },
    { id: "metric-diophantine-approximation", name: "Metric theory of Diophantine approximation", kind: "theory", year: "1909/1924", yearNote: "Borel (1909); Khinchin (1924). Duffin and Schaeffer (1941) are also named.", importance: 2, complexity: 3, subarea: "11J", field: [11], msc: ["11J"], msc5: "11J83", people: ["emile-borel", "aleksandr-khinchin"],
      text: "Asks which approximation properties hold for almost all real numbers in the sense of Lebesgue measure. For a non-increasing function ψ, Khintchine's theorem says that almost all or almost no numbers α have infinitely many approximations |α − p/q| < ψ(q)/q, according as Σ ψ(q) diverges or converges. The Duffin–Schaeffer theorem (Koukoulopoulos and Maynard, 2020) gives the corresponding criterion for reduced fractions without monotonicity, with the sum Σ φ(q)ψ(q)/q.",
      short: "The metric theory of Diophantine approximation asks which approximation properties hold for almost all real numbers in the sense of Lebesgue measure.",
      central: ["khintchine-theorem", "duffin-schaeffer"],
      members: {
        concepts: ["psi-approximable-number"],
        theorems: ["khintchine-theorem", "duffin-schaeffer", "irrationality-measure-almost-all"],
        methods: [],
      } },
    // B1341 (2026-12-16): arithmetic tensor geometry, claimed by an unnamed internal OpenAI model
    { id: "arithmetic-tensor-geometry", name: "Arithmetic tensor geometry", kind: "program", state: "open", year: 2026, yearNote: "Unnamed internal OpenAI model (manuscripts of 9 December 2026, published 11 December 2026); no expert has checked the proofs yet.", importance: 2, complexity: 5, subarea: "11J", field: [11, 15], msc: ["11J", "11R", "15A"], msc5: "11J99",
      goal: "Compare the sizes of a tensor over a number field at all its places with one geometric measure of the tensor, as the product formula does for numbers, and use the comparison to bound heights, periods and zeros of zeta functions.",
      text: "Extends Euclidean tensor geometry to tensors over number fields. A geometric functional, built from Euclidean prices in the plane, is compared with local functionals at the archimedean and nonarchimedean places. The claimed two-error bound says that an approximation with a small error and an error divisible by a power of 2 cannot be much cheaper than the tensor itself; the claimed adelic comparison theorem extends the product formula to tensors. The manuscripts of December 2026 use it in proofs of the extended Riemann hypothesis, of the abc conjecture and of Schanuel's conjecture. All these proofs are AI proofs and unconfirmed.",
      short: "Arithmetic tensor geometry compares tensors over a number field at all places with one geometric measure and extends the product formula to tensors.",
      concepts: ["ant:place", "ant:number-field"],
      uses: ["la:euclidean-tensor-geometry"],
      central: ["two-error-bound", "ant:adelic-comparison-theorem"],
      members: {
        concepts: ["geometric-tensor-functional", "local-tensor-functional"],
        theorems: ["two-error-bound", "ant:adelic-comparison-theorem"],
        methods: [],
      },
      refs: [{ work: "OpenAI2026ATG" }, { work: "OpenAI2026AdelicComparison" }] },
  ],
};
