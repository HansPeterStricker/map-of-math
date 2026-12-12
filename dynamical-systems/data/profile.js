// Profile of the area Dynamical systems (todo B255). Texts by hand; the lists of the profile (main concepts and
// theorems, open conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.DS_PROFILE = {
  area: {
    about: "The long-term behaviour of iterated maps and of flows: orbits, invariant sets and invariant measures, and how " +
      "they change when the system is perturbed. The folder covers MSC 37: topological dynamics, ergodic theory, smooth " +
      "and hyperbolic dynamics, one-dimensional and holomorphic dynamics, bifurcations and Hamiltonian systems.",
    questions: [
      { text: "Which orbits return close to their starting point, and how often?", ref: "37A, 37B" },
      { text: "Do time averages along an orbit equal space averages, and how fast does a system lose the memory of its initial state?", ref: "37A" },
      { text: "When are two systems conjugate, and which invariants (entropy, rotation number, spectrum) distinguish or classify them?", ref: "37A, 37B, 37E" },
      { text: "Which features of a system persist under small perturbations, such as its orbit structure or its invariant tori?", ref: "37C, 37D, 37J" },
      { text: "How does the dynamics change along a family of systems, through bifurcations to chaotic behaviour?", ref: "37E, 37F, 37G" },
    ],
    thinking: [
      { tag: "invariant measures", text: "Instead of single orbits one studies measures preserved by the map; ergodic theorems relate them to the statistics of typical orbits." },
      { tag: "symbolic coding", text: "A partition of the phase space turns each orbit into a sequence of symbols, so that the system becomes a shift and can be studied combinatorially." },
      { tag: "hyperbolicity", text: "Uniform expansion and contraction in complementary directions give stable and unstable manifolds, shadowing of pseudo-orbits and structural stability." },
      { tag: "linearization", text: "Near a fixed point the system is compared with its derivative. Whether it is conjugate to the linear map depends on hyperbolicity or on arithmetic conditions on the multipliers (small divisors)." },
      { tag: "renormalization", text: "A first-return map to a small region, rescaled, is again a map of the same kind; fixed points of this operation explain universality, as for Feigenbaum's constants." },
      { tag: "parameter space", text: "A family of systems is studied as a whole; a picture of the parameter space, such as the Mandelbrot set for z<sup>2</sup> + c, records which kinds of dynamics occur." },
    ],
    origin: "Poincaré founded the qualitative theory of dynamical systems in his prize memoir on the three-body problem " +
      "(1890) and in Les méthodes nouvelles de la mécanique céleste (1892–1899). Birkhoff's book Dynamical Systems (1927) " +
      "and the ergodic theorems of von Neumann and Birkhoff (1931–1932) made recurrence and averages a mathematical subject. " +
      "Fatou and Julia studied the iteration of rational maps around 1918–1920. Kolmogorov (1954), Arnold and Moser proved " +
      "that invariant tori persist under perturbation, and Kolmogorov and Sinai introduced entropy as an invariant " +
      "(1958–1959). Smale and Anosov founded hyperbolic dynamics in the 1960s; from the late 1970s Feigenbaum's " +
      "universality and computer pictures of Julia and Mandelbrot sets renewed one-dimensional and holomorphic dynamics.",
    events: [
      { year: 1892, text: "Poincaré: Les méthodes nouvelles de la mécanique céleste, volume I" },
      { year: 1927, text: "Birkhoff: Dynamical Systems" },
      { year: 1963, text: "Lorenz: Deterministic nonperiodic flow, a numerical study of a three-dimensional convection model" },
      { year: 1967, text: "Smale: Differentiable dynamical systems, survey and programme of hyperbolic dynamics (Bull. AMS)" },
      { year: 1980, text: "Mandelbrot publishes computer pictures of the parameter set of the quadratic family" },
    ],
    sources: [
      { who: "A. Katok, B. Hasselblatt", title: "Introduction to the Modern Theory of Dynamical Systems", year: "1995" },
      { who: "P. Walters", title: "An Introduction to Ergodic Theory", year: "1982", note: "37A" },
      { who: "J. Milnor", title: "Dynamics in One Complex Variable", year: "3rd ed. 2006", note: "37F" },
      { who: "W. de Melo, S. van Strien", title: "One-Dimensional Dynamics", year: "1993", note: "37E" },
      { who: "V. I. Arnold", title: "Mathematical Methods of Classical Mechanics", year: "2nd ed. 1989", note: "37J" },
      { who: "M. Brin, G. Stuck", title: "Introduction to Dynamical Systems", year: "2002" },
    ],
  },
};
