// Profile of the area Numerical analysis (todo B255). Texts by hand; the lists of the profile (main concepts and
// theorems, open conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.NUM_PROFILE = {
  area: {
    about: "Algorithms that compute approximate solutions of continuous problems in finite-precision arithmetic, and the " +
      "analysis of their errors and their cost: rounding errors, discretization errors and the number of operations. The " +
      "folder covers MSC 65: interpolation and quadrature, nonlinear equations, numerical linear algebra, the fast Fourier " +
      "transform, and the discretization of ordinary and partial differential equations.",
    questions: [
      { text: "How sensitive is a problem to perturbations of its data, and does an algorithm deliver the exact solution of a nearby problem?", ref: "65G, 65F" },
      { text: "How fast does an iteration or a discretization converge as the number of steps grows or the step size tends to zero?", ref: "65D, 65H, 65L" },
      { text: "When does a consistent discretization of a differential equation converge, and which notion of stability is needed for it?", ref: "65L, 65M" },
      { text: "How can large sparse linear systems and eigenvalue problems be solved at a cost close to the number of unknowns?", ref: "65F, 65N" },
      { text: "Which properties of the exact problem, such as conservation laws or symplectic structure, should a method preserve?", ref: "65P" },
    ],
    thinking: [
      { tag: "backward error analysis", text: "The computed result is read as the exact result for perturbed data; the forward error is then at most about the condition number times the backward error." },
      { tag: "consistency plus stability", text: "A discretization converges when its local error tends to zero and errors are not amplified from step to step (Lax equivalence theorem, Dahlquist's theory)." },
      { tag: "polynomial approximation", text: "Interpolation, quadrature, spectral methods and finite elements replace a function by a polynomial or a piecewise polynomial; their error bounds come from approximation theory." },
      { tag: "orthogonal transformations", text: "Householder reflections and Givens rotations do not amplify rounding errors, which makes QR factorizations and the QR algorithm backward stable." },
      { tag: "projection onto subspaces", text: "A large problem is projected onto a small subspace (a Krylov space, a finite element space) and solved there; Galerkin orthogonality gives the error estimate." },
    ],
    origin: "Numerical methods are as old as computation; Newton, Euler, Lagrange and Gauss developed interpolation, " +
      "quadrature, iterative solution of equations and elimination, largely for astronomy. Runge (1895) and Kutta (1901) " +
      "introduced one-step methods for ordinary differential equations, and Richardson and Courant, Friedrichs and Lewy " +
      "(1928) studied finite differences for partial differential equations. With electronic computers the area became a " +
      "discipline of its own: von Neumann and Goldstine analysed rounding errors in Gaussian elimination (1947), and Turing " +
      "(1948) introduced the condition number of a matrix. Wilkinson's backward error analysis, Dahlquist's stability " +
      "theory (1956), the QR algorithm (1961), the fast Fourier transform (Cooley and Tukey, 1965) and the finite element " +
      "method shaped the field.",
    events: [
      { year: 1895, text: "Runge: one-step methods for the numerical solution of ordinary differential equations" },
      { year: 1922, text: "Richardson: Weather Prediction by Numerical Process" },
      { year: 1948, text: "Turing: Rounding-off errors in matrix processes, introducing the condition number" },
      { year: 1985, text: "IEEE 754 standard for binary floating-point arithmetic" },
    ],
    sources: [
      { who: "N. J. Higham", title: "Accuracy and Stability of Numerical Algorithms", year: "2nd ed. 2002", note: "65G" },
      { who: "L. N. Trefethen, D. Bau", title: "Numerical Linear Algebra", year: "25th anniversary ed. 2022", note: "65F" },
      { who: "G. H. Golub, C. F. Van Loan", title: "Matrix Computations", year: "4th ed. 2013", note: "65F" },
      { who: "E. Hairer, S. P. Nørsett, G. Wanner", title: "Solving Ordinary Differential Equations I", year: "2nd ed. 1993", note: "65L" },
      { who: "J. Stoer, R. Bulirsch", title: "Introduction to Numerical Analysis", year: "3rd ed. 2002" },
      { who: "S. C. Brenner, L. R. Scott", title: "The Mathematical Theory of Finite Element Methods", year: "3rd ed. 2008", note: "65N" },
    ],
  },
};
