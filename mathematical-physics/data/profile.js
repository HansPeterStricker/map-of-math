// Profile of the area Mathematical physics (todo B255). Texts by hand; the lists of the profile (main concepts and
// theorems, open conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.MP_PROFILE = {
  area: {
    about: "Mathematical models of physics and the theorems about them: mechanics of particles and continua, fluids, " +
      "electromagnetism, thermodynamics, quantum mechanics and quantum field theory, statistical mechanics, relativity and " +
      "astrophysics. The folder covers the MSC classes 70, 74, 76, 78, 80, 81, 82, 83, 85 and 86. In the data, physical laws " +
      "are concepts, that is, definitions of models; the theorems are statements about these models.",
    questions: [
      { text: "Is a model well-posed: do its equations have solutions for all times, and are they unique?", ref: "70, 76, 83" },
      { text: "Which quantities are conserved, and how do the symmetries of a model determine them?", ref: "70, 81" },
      { text: "Is a quantum system stable: is its Hamiltonian bounded below, and does the ground state energy of N particles grow at most linearly in N?", ref: "81" },
      { text: "How do macroscopic laws and phase transitions arise from microscopic models in the limit of many particles?", ref: "82" },
      { text: "Which spacetimes do Einstein's equations allow, when do singularities and black holes form, and which solutions are stable?", ref: "83" },
    ],
    thinking: [
      { tag: "variational principles", text: "Equations of motion are Euler–Lagrange equations of an action; symmetries of the action give conservation laws." },
      { tag: "Hamiltonian structure", text: "States form a phase space with a Poisson bracket, and time evolution is a Hamiltonian flow; quantization replaces the bracket by the commutator of operators on a Hilbert space." },
      { tag: "self-adjointness and spectrum", text: "Observables are self-adjoint operators; their spectra are the possible measured values, and the spectral theorem defines the time evolution e<sup>−itH</sup>." },
      { tag: "thermodynamic limit", text: "Gibbs measures of finite systems are studied as the volume tends to infinity; a phase transition shows as non-analyticity of the free energy or as several limit measures." },
      { tag: "scaling limits", text: "A model is related to a simpler one by letting a parameter tend to a limit (ħ → 0, c → ∞, many particles, small viscosity); controlling such limits rigorously is a main task." },
    ],
    origin: "Mathematical physics in the modern sense begins with Newton's Principia (1687). In the 18th and 19th centuries " +
      "Euler, Lagrange, Laplace, Hamilton and Jacobi gave mechanics its analytic form, and the laws of fluids, elasticity, " +
      "heat and electromagnetism (Maxwell, 1865) were written as differential equations. Boltzmann and Gibbs founded " +
      "statistical mechanics in the late 19th century. Relativity (Einstein, 1905 and 1915) and quantum mechanics " +
      "(Heisenberg, Schrödinger, 1925–1926) required Lorentzian geometry and operators on Hilbert space, which von Neumann " +
      "set out in 1932. Since the 1950s rigorous work on quantum field theory, on lattice models of statistical mechanics " +
      "and on the stability of matter, and since the 1960s the singularity theorems of Penrose and Hawking, have been " +
      "main lines of research.",
    events: [
      { year: 1687, text: "Newton: Philosophiæ Naturalis Principia Mathematica" },
      { year: 1788, text: "Lagrange: Mécanique analytique" },
      { year: 1865, text: "Maxwell: A dynamical theory of the electromagnetic field" },
      { year: 1915, text: "Einstein: the field equations of general relativity" },
      { year: 1926, text: "Schrödinger: wave mechanics and the Schrödinger equation" },
      { year: 1932, text: "von Neumann: Mathematische Grundlagen der Quantenmechanik" },
    ],
    sources: [
      { who: "V. I. Arnold", title: "Mathematical Methods of Classical Mechanics", year: "2nd ed. 1989", note: "70" },
      { who: "A. J. Chorin, J. E. Marsden", title: "A Mathematical Introduction to Fluid Mechanics", year: "3rd ed. 1993", note: "76" },
      { who: "M. Reed, B. Simon", title: "Methods of Modern Mathematical Physics I–IV", year: "1972–1979", note: "81" },
      { who: "D. Ruelle", title: "Statistical Mechanics: Rigorous Results", year: "1969", note: "82" },
      { who: "E. H. Lieb, R. Seiringer", title: "The Stability of Matter in Quantum Mechanics", year: "2010", note: "81" },
      { who: "R. M. Wald", title: "General Relativity", year: "1984", note: "83" },
    ],
  },
};
