// Profile of the area Approximation and transforms (todo B255). Texts by hand; the lists of the profile (main concepts and
// theorems, open conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.APT_PROFILE = {
  area: {
    about: "Several neighbouring MSC classes of analysis, which the name describes only in part: functional and difference " +
      "equations (39), approximation of functions (41), abstract harmonic analysis on locally compact groups (43), integral " +
      "transforms and operational calculus (44), and integral equations (45). Most of them represent functions by simpler " +
      "ones (polynomials, characters, exponentials, kernels) and ask how well such a representation works and how it is " +
      "inverted.",
    questions: [
      { text: "How well can a function of given smoothness be approximated by polynomials, rational functions or splines of given degree, and what does the rate of approximation say back about the function?", ref: "41" },
      { text: "On which locally compact groups does Fourier analysis work as on ℝ, and when is a function determined by its Fourier transform?", ref: "43" },
      { text: "When is a function recovered from its Laplace, Mellin or Radon transform, and how stable is the inversion?", ref: "44" },
      { text: "When does an integral equation have exactly one solution, and how can it be computed?", ref: "45" },
      { text: "Which solutions does a functional equation have under weak regularity assumptions, and is an approximate solution close to an exact one?", ref: "39" },
    ],
    thinking: [
      { tag: "best approximation", text: "Among all approximants of a given class the best one is characterized by an extremal property, such as equioscillation in Chebyshev's alternation theorem." },
      { tag: "direct and inverse theorems", text: "Smoothness and rate of approximation determine each other: Jackson-type theorems give rates from smoothness, Bernstein-type theorems give smoothness from rates." },
      { tag: "characters and duality", text: "A function on a locally compact abelian group is expanded in characters. The dual group carries the Fourier transform, and the group is recovered from its dual (Pontryagin)." },
      { tag: "operational calculus", text: "Laplace and Mellin transforms turn convolution and differentiation into multiplication, so that differential and integral equations become algebraic equations." },
      { tag: "perturbation of the identity", text: "An integral equation of the second kind has the form (I − K)u = f with K compact or small; Neumann series and Fredholm theory solve it." },
      { tag: "regularity from the equation", text: "A solution of Cauchy's equation f(x + y) = f(x) + f(y) that is measurable, or bounded on a set of positive measure, is already linear." },
    ],
    origin: "The folder joins several traditions. Chebyshev began the theory of best uniform approximation in the 1850s, " +
      "Weierstrass proved in 1885 that every continuous function on an interval is a uniform limit of polynomials, and " +
      "Jackson and Bernstein related rates of approximation to smoothness around 1911–1912. Volterra (1896) and Fredholm " +
      "(1900–1903) founded the theory of integral equations, and Radon (1917) showed how a function is recovered from its " +
      "integrals over lines. Heaviside's operational calculus of the 1890s was later justified by the Laplace transform. " +
      "Haar (1933) constructed invariant measures on locally compact groups, and Pontryagin (1934) and Weil (1940) developed " +
      "Fourier analysis on them. Cauchy's functional equation goes back to his Cours d'analyse (1821); Hyers (1941) answered " +
      "Ulam's question on the stability of such equations.",
    events: [
      { year: 1940, text: "Ulam asks whether an approximate homomorphism is close to an exact one, the starting point of Hyers–Ulam stability" },
      { year: 1940, text: "Weil: L'intégration dans les groupes topologiques et ses applications" },
      { year: 1953, text: "Mikusiński: operational calculus based on the convolution ring of functions on the half-line" },
      { year: 1963, text: "Cormack: representation of a function by its line integrals, with radiological applications (computed tomography)" },
    ],
    sources: [
      { who: "R. A. DeVore, G. G. Lorentz", title: "Constructive Approximation", year: "1993", note: "41" },
      { who: "W. Rudin", title: "Fourier Analysis on Groups", year: "1962", note: "43" },
      { who: "G. B. Folland", title: "A Course in Abstract Harmonic Analysis", year: "2nd ed. 2016", note: "43" },
      { who: "D. V. Widder", title: "The Laplace Transform", year: "1941", note: "44" },
      { who: "R. Kress", title: "Linear Integral Equations", year: "3rd ed. 2014", note: "45" },
      { who: "J. Aczél", title: "Lectures on Functional Equations and Their Applications", year: "1966", note: "39" },
    ],
  },
};
