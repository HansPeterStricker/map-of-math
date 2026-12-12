// Profile of the area Global analysis (todo B255). Texts by hand; the lists of the profile (main concepts and theorems, open
// conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.GAN_PROFILE = {
  area: {
    about: "Analysis on infinite-dimensional manifolds and on spaces of maps (MSC 58 without 58A and 58J). The area covers " +
      "Banach, Hilbert and Fréchet manifolds and inverse function theorems on them (Nash–Moser), transversality for " +
      "Fredholm maps, critical point theory (Morse theory, Lusternik–Schnirelmann theory, the Palais–Smale condition, Floer " +
      "homology), and singularities of smooth maps. Smooth finite-dimensional manifolds and differential forms are in " +
      "topology, index theorems and spectral theory on manifolds in differential equations.",
    questions: [
      { text: "How many critical points must a smooth function or a functional on a manifold have, given the topology of the manifold?", ref: "58E" },
      { text: "When does a nonlinear equation between spaces of functions have solutions, and how does the set of solutions depend on parameters?", ref: "58B, 58C" },
      { text: "When does an inverse function theorem hold if the linearization loses derivatives?", ref: "58C" },
      { text: "How many closed geodesics does a compact Riemannian manifold carry, and how many periodic orbits a Hamiltonian system?", ref: "58E" },
      { text: "Which germs of smooth maps are stable under small perturbations, and what are the normal forms of the others?", ref: "58K" },
    ],
    thinking: [
      { tag: "variational formulation", text: "Geodesics, periodic orbits and similar objects are written as critical points of an energy or action functional on a space of curves." },
      { tag: "topology forces critical points", text: "Critical points are detected by changes in the topology of the sublevel sets; Morse inequalities and Lusternik–Schnirelmann category give lower bounds." },
      { tag: "compactness as a hypothesis", text: "Infinite-dimensional spaces are not locally compact; the Palais–Smale condition supplies the compactness needed to deform sublevel sets." },
      { tag: "Fredholm maps", text: "Maps whose linearizations are Fredholm operators behave like maps between finite-dimensional spaces; the index is the expected dimension of the solution set." },
      { tag: "genericity", text: "Statements are proved for a residual set of data, for example by the Sard–Smale theorem, so that the solution sets are manifolds." },
      { tag: "normal forms", text: "A singularity is brought into a polynomial normal form by changes of coordinates; finite determinacy shows that a jet of finite order decides." },
    ],
    origin: "Morse related the critical points of a function to the topology of the manifold in the 1920s and applied the " +
      "theory to geodesics in his book <i>The Calculus of Variations in the Large</i> (1934). Lusternik and Schnirelmann " +
      "introduced category as a lower bound for the number of critical points around 1930. Whitney began the study of " +
      "singularities of smooth maps in 1955, and Thom and Mather developed the theory of stable maps in the 1950s and 1960s. " +
      "Palais and Smale extended Morse theory to Hilbert manifolds in 1963–1964, and Smale proved the infinite-dimensional " +
      "Sard theorem for Fredholm maps in 1965. Nash's embedding theorem (1956) and Moser's work led to the Nash–Moser " +
      "inverse function theorem. Floer's homology (1988) carried Morse theory to the action functional of symplectic " +
      "geometry.",
    events: [
      { year: 1925, text: "Morse: relations between the critical points of a function of n variables" },
      { year: 1934, text: "Morse: The Calculus of Variations in the Large" },
      { year: 1955, text: "Whitney: singularities of mappings of the plane into the plane" },
      { year: 1956, text: "Nash: isometric embeddings of Riemannian manifolds" },
      { year: 1964, text: "Palais and Smale: Morse theory on Hilbert manifolds, condition (C)" },
      { year: 1988, text: "Floer: Morse theory for Lagrangian intersections" },
    ],
    sources: [
      { who: "J. W. Milnor", title: "Morse Theory", year: "1963" },
      { who: "S. Lang", title: "Fundamentals of Differential Geometry", year: "1999", note: "Banach manifolds" },
      { who: "R. S. Hamilton", title: "The inverse function theorem of Nash and Moser", year: "Bull. AMS 7 (1982)", note: "survey" },
      { who: "M. Golubitsky, V. Guillemin", title: "Stable Mappings and Their Singularities", year: "1973", note: "58K" },
      { who: "J. Mawhin, M. Willem", title: "Critical Point Theory and Hamiltonian Systems", year: "1989" },
      { who: "M. Audin, M. Damian", title: "Morse Theory and Floer Homology", year: "2014" },
    ],
  },
};
