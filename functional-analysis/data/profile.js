// Profile of the area Functional analysis (todo B255). Texts by hand; the lists of the profile (main concepts and
// theorems, open conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.FA_PROFILE = {
  area: {
    about: "Infinite-dimensional vector spaces with a topology, usually given by a norm or an inner product, and the " +
      "continuous linear maps between them. Spaces of functions (L<sup>p</sup> spaces, Sobolev spaces, distributions) are " +
      "the main examples. Banach and C*-algebras and the spectral theory of bounded and unbounded operators also belong to " +
      "the area. The folder covers MSC 46 (functional analysis) and 47 (operator theory).",
    questions: [
      { text: "Which statements of finite-dimensional linear algebra remain true in infinite dimension, and which of them need completeness or compactness?", ref: "46" },
      { text: "Which continuous linear functionals does a space have, and how much of the space can be recovered from its dual?", ref: "46" },
      { text: "What is the spectrum of an operator, and when is the operator unitarily equivalent to a multiplication operator (spectral theorem)?", ref: "47" },
      { text: "When does an operator equation Tx = y have a solution, and how does the solution depend on y?", ref: "47" },
      { text: "Which commutative and non-commutative algebras of operators exist, and how can they be classified?", ref: "46H, 46J, 46L" },
    ],
    thinking: [
      { tag: "completeness and Baire", text: "In a complete metric space a countable union of nowhere dense sets has empty interior. This yields the uniform boundedness principle, the open mapping theorem and the closed graph theorem." },
      { tag: "duality", text: "A space is studied through its continuous linear functionals. Hahn–Banach provides enough of them, and weak topologies make bounded sets compact (Banach–Alaoglu)." },
      { tag: "compact operators", text: "Compact operators behave like matrices up to a small error: their nonzero spectrum consists of eigenvalues of finite multiplicity, and the Fredholm alternative holds." },
      { tag: "Hilbert space geometry", text: "Orthogonal projections onto closed subspaces and orthonormal bases reduce many problems in a Hilbert space to problems about square-summable sequences." },
      { tag: "functional calculus", text: "Functions of an operator are defined through its spectrum. A commutative C*-algebra is the algebra of continuous functions on its Gelfand spectrum." },
    ],
    origin: "The area grew out of integral equations: Volterra and Fredholm around 1900 and Hilbert from 1904 treated them " +
      "as infinite systems of linear equations, and Hilbert's work led to the space ℓ<sup>2</sup>. Fréchet introduced " +
      "metric spaces in his thesis (1906), and in 1907 F. Riesz and Fischer showed that L<sup>2</sup> is complete. Banach's " +
      "book Théorie des opérations linéaires (1932) presented the theory of complete normed spaces. Motivated by quantum " +
      "mechanics, von Neumann gave axioms for Hilbert space and the spectral theory of unbounded self-adjoint operators " +
      "(1929–1932); Murray and von Neumann introduced rings of operators in 1936, and Gelfand founded the theory of normed " +
      "rings around 1941. Distributions (Schwartz) and Sobolev spaces made functional analysis the standard language of " +
      "partial differential equations.",
    events: [
      { year: 1906, text: "Fréchet's thesis introduces metric spaces and treats spaces of functions as spaces of points" },
      { year: 1932, text: "Banach: Théorie des opérations linéaires" },
      { year: 1936, text: "Murray and von Neumann: On rings of operators, the beginning of von Neumann algebras" },
      { year: 1950, text: "Schwartz: Théorie des distributions, volume I" },
      { year: 1955, text: "Grothendieck's thesis on topological tensor products and nuclear spaces" },
    ],
    sources: [
      { who: "W. Rudin", title: "Functional Analysis", year: "2nd ed. 1991" },
      { who: "H. Brezis", title: "Functional Analysis, Sobolev Spaces and Partial Differential Equations", year: "2011" },
      { who: "M. Reed, B. Simon", title: "Methods of Modern Mathematical Physics I: Functional Analysis", year: "rev. ed. 1980", note: "unbounded operators, spectral theory" },
      { who: "J. B. Conway", title: "A Course in Functional Analysis", year: "2nd ed. 1990" },
      { who: "T. Kato", title: "Perturbation Theory for Linear Operators", year: "2nd ed. 1976", note: "47" },
    ],
  },
};
