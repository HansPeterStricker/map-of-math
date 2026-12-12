// Profile of the area Real and complex analysis (todo B255). Texts by hand; the lists of the profile (main concepts and
// theorems, open conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.ANA_PROFILE = {
  area: {
    about: "Functions of real variables and of one complex variable: limits, derivatives and integrals, measure and the " +
      "Lebesgue integral, sequences and series and their summation, holomorphic and harmonic functions, special functions, " +
      "and Fourier analysis on the circle and on ℝ<sup>n</sup>. The folder covers MSC 26, 28, 30, 31, 33, 40 and 42; " +
      "functional analysis (46, 47), several complex variables (32) and approximation and transforms (39, 41, 43–45) are " +
      "areas of their own.",
    questions: [
      { text: "When may two limit processes be interchanged, for instance a limit with an integral, a derivative or a sum?", ref: "26, 40" },
      { text: "Which sets can be measured and which functions integrated, and when is a function the integral of its derivative?", ref: "26, 28" },
      { text: "How does a holomorphic function behave globally: where are its zeros and singularities, how fast does it grow, which values does it take?", ref: "30" },
      { text: "Which boundary values determine a harmonic function, and which sets are negligible for harmonic and subharmonic functions?", ref: "31" },
      { text: "In which sense does the Fourier series or the Fourier integral of a function converge to it, and how does the smoothness of the function show in its Fourier coefficients?", ref: "42" },
    ],
    thinking: [
      { tag: "estimates", text: "Statements about limits are proved by inequalities: an error is bounded by a quantity that can be made arbitrarily small. Sharp inequalities (Hölder, Young, Hardy) are results of their own." },
      { tag: "density arguments", text: "A statement is first proved for a dense class of simple functions (step functions, continuous functions with compact support, trigonometric polynomials) and then extended by a limit under a uniform bound." },
      { tag: "contour integration", text: "A holomorphic function is controlled by its values on a curve. Cauchy's formula gives derivatives, power series and residues, and moving the contour turns real integrals and sums into residue computations." },
      { tag: "frequency decomposition", text: "A function is split into oscillating pieces (Fourier series, Fourier transform, Littlewood–Paley pieces); differentiation and convolution then act by multiplication." },
      { tag: "maximal functions", text: "Convergence almost everywhere follows from a weak-type bound for a maximal operator, which in turn comes from a covering lemma." },
    ],
    origin: "Newton and Leibniz created the differential and integral calculus in the second half of the 17th century, and " +
      "Euler treated functions, infinite series and the first special functions in the 18th century. Cauchy's Cours " +
      "d'analyse (1821) and Weierstrass's lectures in Berlin based the area on limits and ε–δ estimates; Cauchy and Riemann " +
      "also founded the theory of functions of a complex variable. Fourier's work on heat conduction (Théorie analytique de " +
      "la chaleur, 1822) raised the question which functions are sums of trigonometric series, and the work of Riemann and " +
      "Cantor on this question led to new notions of integral and to the study of point sets. Lebesgue's thesis (1902) " +
      "introduced measure and the Lebesgue integral. In the 20th century Calderón, Zygmund and their school developed " +
      "harmonic analysis on ℝ<sup>n</sup> into a theory of singular integrals.",
    events: [
      { year: 1684, text: "Leibniz publishes Nova methodus pro maximis et minimis, the first printed account of the differential calculus" },
      { year: 1748, text: "Euler: Introductio in analysin infinitorum, with functions as the central object of analysis" },
      { year: 1821, text: "Cauchy: Cours d'analyse de l'École royale polytechnique" },
      { year: 1854, text: "Riemann's Habilitation thesis on trigonometric series, with the Riemann integral (published 1867)" },
      { year: 1902, text: "Lebesgue's thesis Intégrale, longueur, aire" },
    ],
    sources: [
      { who: "W. Rudin", title: "Real and Complex Analysis", year: "3rd ed. 1987" },
      { who: "G. B. Folland", title: "Real Analysis: Modern Techniques and Their Applications", year: "2nd ed. 1999", note: "26, 28" },
      { who: "L. V. Ahlfors", title: "Complex Analysis", year: "3rd ed. 1979", note: "30" },
      { who: "E. M. Stein, R. Shakarchi", title: "Princeton Lectures in Analysis I–IV", year: "2003–2011" },
      { who: "A. Zygmund", title: "Trigonometric Series", year: "3rd ed. 2002", note: "42" },
      { who: "E. T. Whittaker, G. N. Watson", title: "A Course of Modern Analysis", year: "5th ed. 2021", note: "33; edited by V. H. Moll" },
    ],
  },
};
