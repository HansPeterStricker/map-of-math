// Profile of the area Differential equations (todo B255). Texts by hand; the lists of the profile (main concepts and
// theorems, open conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.DE_PROFILE = {
  area: {
    about: "Equations that relate an unknown function to its derivatives: ordinary differential equations (MSC 34), " +
      "partial differential equations (35), and partial differential equations on manifolds with their spectral theory " +
      "and index theory (58J). The area asks for existence, uniqueness and regularity of solutions, for their qualitative " +
      "behaviour, and for the right notion of solution.",
    questions: [
      { text: "For which data does a problem have a solution, is it unique, and does it depend continuously on the data (well-posedness in the sense of Hadamard)?", ref: "34A, 35A" },
      { text: "In which function space does a solution exist, and is a weak solution as smooth as the equation and the data allow?", ref: "35D, 35J" },
      { text: "How do solutions behave for large times: do they stay bounded, tend to an equilibrium or a periodic orbit, or blow up in finite time?", ref: "34C, 34D, 35B" },
      { text: "What does the type of an equation (elliptic, parabolic, hyperbolic) say about smoothing and about the propagation of signals and singularities?", ref: "35J, 35K, 35L" },
      { text: "How are the spectrum and the index of a differential operator on a manifold related to its geometry and topology?", ref: "35P, 58J" },
    ],
    thinking: [
      { tag: "a priori estimates", text: "One first proves bounds that every solution must satisfy. Existence then follows by compactness, by the continuity method or by a fixed-point theorem." },
      { tag: "weak formulation", text: "The equation is multiplied by test functions and integrated by parts. A solution is first found in a Sobolev space, and its regularity is proved afterwards." },
      { tag: "energy methods", text: "Integrals of the solution that do not increase in time, such as energy or entropy, control the solution and give uniqueness and stability." },
      { tag: "maximum principle", text: "Solutions of elliptic and parabolic equations take their extreme values on the boundary; comparison with explicit sub- and supersolutions gives bounds." },
      { tag: "phase space", text: "An ordinary differential equation is read as a vector field. Equilibria, their linearizations and invariant sets describe all solutions qualitatively." },
      { tag: "fundamental solutions", text: "A linear equation with constant coefficients is solved by convolution with a fundamental solution, found with the Fourier transform; freezing the coefficients carries this to variable coefficients." },
    ],
    origin: "Newton and Leibniz posed and solved the first differential equations, and in the 18th century Euler and the " +
      "Bernoullis found methods of solution for many ordinary equations. D'Alembert derived the wave equation for the " +
      "vibrating string (1747), and Fourier solved the heat equation by trigonometric series (1822). Cauchy began the " +
      "theory of existence of solutions; Lipschitz and Picard completed it for ordinary equations, and Poincaré began the " +
      "qualitative theory in the 1880s. The Dirichlet problem and Hilbert's 19th and 20th problems (1900) led to direct " +
      "methods and to the regularity theory of the 20th century. Sobolev spaces, distributions and the work of Leray, " +
      "De Giorgi, Nash and Hörmander made weak solutions and a priori estimates the standard approach, and the " +
      "Atiyah–Singer index theorem (1963) connected elliptic operators with topology.",
    events: [
      { year: 1822, text: "Fourier: Théorie analytique de la chaleur" },
      { year: 1881, text: "Poincaré's first memoir on curves defined by a differential equation, the beginning of the qualitative theory" },
      { year: 1900, text: "Hilbert's 19th and 20th problems on the regularity of variational problems and on boundary value problems" },
      { year: 1963, text: "Hörmander: Linear Partial Differential Operators" },
    ],
    sources: [
      { who: "L. C. Evans", title: "Partial Differential Equations", year: "2nd ed. 2010" },
      { who: "D. Gilbarg, N. S. Trudinger", title: "Elliptic Partial Differential Equations of Second Order", year: "2nd ed. 1983", note: "35J" },
      { who: "P. Hartman", title: "Ordinary Differential Equations", year: "2nd ed. 1982", note: "34" },
      { who: "L. Hörmander", title: "The Analysis of Linear Partial Differential Operators I–IV", year: "1983–1985" },
      { who: "H. B. Lawson, M.-L. Michelsohn", title: "Spin Geometry", year: "1989", note: "58J, index theory" },
    ],
  },
};
