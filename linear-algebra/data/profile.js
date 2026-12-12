// Profile of the area Linear algebra (todo B255). Texts by hand; the lists of the profile (main concepts and theorems, open
// conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.LA_PROFILE = {
  area: {
    about: "Vector spaces over a field and the linear maps between them, mostly in finite dimension, and the matrices that " +
      "represent them (MSC 15, linear and multilinear algebra; matrix theory). The area covers rank and dimension, " +
      "determinants, eigenvalues and normal forms, bilinear, quadratic and Hermitian forms, multilinear algebra and special " +
      "classes of matrices. Infinite-dimensional spaces with a topology belong to functional analysis.",
    questions: [
      { text: "When are two matrices the same up to a change of basis, and which invariants decide this for equivalence, similarity, congruence and unitary similarity?", ref: "15A" },
      { text: "When can a linear map be diagonalized, and what is the simplest form it can be brought to otherwise?", ref: "15A" },
      { text: "How are bilinear, quadratic and Hermitian forms over a given field classified?", ref: "15A" },
      { text: "How are the eigenvalues and singular values of a matrix bounded by its entries, and how do they behave under sums, products and perturbations?", ref: "15A" },
      { text: "Which properties of nonnegative, stochastic and other structured matrices follow from their sign pattern or their structure alone?", ref: "15B" },
    ],
    thinking: [
      { tag: "basis-free and coordinates", text: "Statements are formulated for linear maps and computed with matrices; a well-chosen basis (eigenvectors, an orthonormal basis, a Jordan basis) makes the computation short." },
      { tag: "invariants of a change of basis", text: "Objects are compared through quantities that do not depend on the basis: rank, trace, determinant, characteristic polynomial, signature." },
      { tag: "invariant subspaces", text: "A linear map is split into its restrictions to invariant subspaces. Viewing the space as a module over K[x] makes this decomposition systematic." },
      { tag: "extremal characterization", text: "The eigenvalues of a Hermitian matrix are maxima and minima of the Rayleigh quotient over subspaces; inequalities between eigenvalues follow from a choice of subspaces." },
      { tag: "universal properties", text: "Tensor, exterior and symmetric powers are defined by the multilinear maps they turn into linear maps; the determinant is the action on the top exterior power." },
    ],
    origin: "Linear systems of equations were solved by elimination long before matrices existed, among others in the Chinese " +
      "<i>Nine Chapters on the Mathematical Art</i>. Determinants appear in the late seventeenth century with Seki and " +
      "Leibniz and are used by Cramer (1750) to solve linear systems. Cauchy showed in 1829 that a real symmetric matrix " +
      "has real eigenvalues. Grassmann's <i>Ausdehnungslehre</i> (1844) contains linear independence and dimension in an " +
      "abstract form; Sylvester introduced the word matrix in 1850, and Cayley's memoir of 1858 treated matrices as objects " +
      "of an algebra. Jordan (1870) and Frobenius gave the normal forms, and Peano (1888) stated the axioms of a vector space.",
    events: [
      { year: 1750, text: "Cramer: rule for solving linear systems by determinants" },
      { year: 1844, text: "Grassmann's Ausdehnungslehre: linear independence and dimension" },
      { year: 1850, text: "Sylvester introduces the word matrix" },
      { year: 1858, text: "Cayley: A Memoir on the Theory of Matrices" },
      { year: 1888, text: "Peano: axiomatic definition of a vector space" },
    ],
    sources: [
      { who: "P. R. Halmos", title: "Finite-Dimensional Vector Spaces", year: "2nd ed. 1958" },
      { who: "S. Axler", title: "Linear Algebra Done Right", year: "4th ed. 2024" },
      { who: "F. R. Gantmacher", title: "The Theory of Matrices", year: "1959", note: "English translation, two volumes" },
      { who: "R. A. Horn, C. R. Johnson", title: "Matrix Analysis", year: "2nd ed. 2013" },
      { who: "R. Bhatia", title: "Matrix Analysis", year: "1997", note: "eigenvalue inequalities, matrix functions" },
    ],
  },
};
