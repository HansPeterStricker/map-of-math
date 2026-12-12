// Theories and programs with their home in mathematical-physics/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js mathematical-physics.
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
//   axioms          only theories: the statements the theory assumes without proof; a subset of members.theorems (todo B333)
//   missingCentral  names of central theorems that are not nodes yet; step 5 of todo B305 replaces them by ids in central
//   members         { concepts, theorems, methods }: the nodes that belong to the theory
//   refs            standard works: { work, loc? }, work a key of shared_scripts/references.js (optional)
// References without prefix are nodes of this folder; "<prefix>:<id>" are nodes of other folders.
window.MP_THEORIES = {
  title: "Theories and programs of mathematical physics",
  theories: [
    { id: "hamiltonian-mechanics", name: "Hamiltonian mechanics", kind: "theory", importance: 4, complexity: 3, subarea: "mechanics", field: [70], msc: ["70H"], msc5: "70H05", year: 1834, yearNote: "Jacobi, Poisson and Liouville developed the theory.", people: ["william-rowan-hamilton"],
      text: "Formulates classical mechanics on phase space: a Hamiltonian function H(q, p) determines the motion through Hamilton's equations, every observable evolves by its Poisson bracket with H, and canonical transformations preserve the form of the equations. Conserved quantities are the functions that Poisson-commute with H, and the Poisson bracket of two of them is again conserved. The phase flow preserves volume (Liouville's theorem).",
      short: "Hamiltonian mechanics formulates classical mechanics on phase space, where a Hamiltonian determines the motion through Hamilton's equations.",
      central: ["poisson-bracket-lie-algebra", "poisson-theorem-integrals", "geo:hamiltonian-flow-symplectic"],
      members: {"concepts":["phase-space", "hamiltonian-system", "hamilton-equations", "poisson-bracket", "first-integral", "canonical-transformation", "action-angle-variables", "ds:hamiltonian-flow", "ds:first-integral", "ds:integrable-system", "ds:action-angle-coordinates", "geo:hamiltonian-vector-field", "geo:moment-map"],"theorems":["poisson-bracket-lie-algebra", "poisson-theorem-integrals", "geo:hamiltonian-flow-symplectic", "observable-evolution", "energy-conservation", "canonical-transformations-preserve-hamilton", "kepler-so4-symmetry", "poincare-nonintegrability", "ds:liouville-arnold-theorem", "ds:poincare-recurrence-hamiltonian", "geo:noether-symplectic", "geo:marsden-weinstein-reduction", "cv:hamilton-canonical-equations", "angular-momentum-conservation", "laplace-runge-lenz-conservation"],"methods":[]} },
    { id: "hamilton-jacobi-theory", name: "Hamilton–Jacobi theory", kind: "theory", importance: 3, complexity: 3, subarea: "mechanics", field: [70, 49], msc: ["70H", "49L"], msc5: "70H20", year: 1834, period: "1834–1837", people: ["william-rowan-hamilton", "carl-gustav-jacob-jacobi"],
      text: "Reduces the integration of Hamilton's equations to finding a complete solution of one first-order partial differential equation, the Hamilton–Jacobi equation, which is the generating function of a canonical transformation to constant momenta. Jacobi's theorem turns such a solution into the general solution of the equations of motion. The action along extremals solves the equation, which links mechanics with geometric optics and the calculus of variations.",
      short: "Hamilton–Jacobi theory reduces integrating Hamilton's equations to finding a complete solution of one first-order PDE, the Hamilton–Jacobi equation.",
      partOf: ["hamiltonian-mechanics"],
      central: ["hamilton-jacobi-theorem", "cv:hamilton-jacobi-action"],
      members: {
        concepts: ["de:hamilton-jacobi-equation"],
        theorems: ["hamilton-jacobi-theorem", "cv:hamilton-jacobi-action"],
        methods: [],
      } },
    { id: "special-relativity", name: "Special relativity", kind: "theory", importance: 3, complexity: 2, subarea: "relativity", field: [83], msc: ["83A"], msc5: "83A05", year: 1905, yearNote: "Lorentz, Poincaré and Minkowski contributed essential parts.", people: ["albert-einstein"],
      text: "The theory of space and time without gravitation: physical laws have the same form in all inertial frames, which are related by Lorentz transformations, and the speed of light is the same in all of them. Minkowski formulated it as the geometry of a four-dimensional space-time with an indefinite metric. Time dilation, the twin paradox and E = mc<sup>2</sup> follow, and Maxwell's equations take a covariant form.",
      short: "Special relativity is the theory of space and time without gravitation, with Lorentz transformations between inertial frames.",
      central: ["mass-energy-equivalence", "reverse-triangle-inequality"],
      members: {
        concepts: ["minkowski-space", "lorentz-group", "poincare-group", "four-momentum"],
        theorems: ["mass-energy-equivalence", "reverse-triangle-inequality", "maxwell-covariant-form"],
        methods: [],
      } },
    { id: "general-relativity", name: "General relativity", kind: "theory", importance: 4, complexity: 4, subarea: "relativity", field: [83], msc: ["83C"], msc5: "83C05", year: 1915, people: ["albert-einstein", "david-hilbert"],
      text: "Describes gravitation as the curvature of space-time, a four-dimensional Lorentzian manifold, coupled to matter by Einstein's field equations. Exact solutions (Schwarzschild, Kerr, Friedmann) describe black holes and the expanding universe. Mathematical results include the well-posedness of the Cauchy problem (Choquet-Bruhat), the singularity theorems of Penrose and Hawking and the positive mass theorem.",
      short: "General relativity describes gravitation as the curvature of a Lorentzian space-time, coupled to matter by Einstein's field equations.",
      uses: ["special-relativity"],
      central: ["einstein-hilbert-action", "choquet-bruhat-theorem", "penrose-singularity-theorem", "positive-mass-theorem"],
      members: {"concepts":["causal-curve", "spacetime", "stress-energy-tensor", "einstein-tensor", "einstein-field-equations", "energy-condition", "schwarzschild-spacetime", "kerr-spacetime", "flrw-spacetime", "cauchy-surface", "globally-hyperbolic", "trapped-surface", "geodesic-incompleteness", "black-hole", "initial-data-set", "asymptotically-flat", "adm-mass"],"theorems":["einstein-hilbert-action", "choquet-bruhat-theorem", "penrose-singularity-theorem", "positive-mass-theorem", "contracted-bianchi-identity", "lovelock-theorem", "schwarzschild-solution", "birkhoff-theorem", "perihelion-precession", "kerr-solution", "black-hole-uniqueness", "geroch-splitting", "raychaudhuri-equation", "focusing-lemma", "hawking-singularity-theorem", "hawking-area-theorem", "riemannian-penrose-inequality", "penrose-inequality-conjecture", "weak-cosmic-censorship", "strong-cosmic-censorship", "christodoulou-klainerman", "friedmann-equations", "big-bang-singularity", "buchdahl-inequality", "goldberg-sachs-theorem", "peeling-theorem", "christodoulou-trapped-surface-formation"],"methods":[]} },
    { id: "quantum-mechanics", name: "Quantum mechanics", kind: "theory", importance: 4, complexity: 3, subarea: "quantum", field: [81], msc: ["81S", "81Q", "81P"], msc5: "81S05", year: 1925, yearNote: "Schrödinger, Dirac and von Neumann developed the theory further.", period: "1925–1932", people: ["werner-heisenberg", "max-born", "pascual-jordan"],
      text: "Describes a physical system by a complex Hilbert space: states are unit vectors or density operators, observables are self-adjoint operators, the possible outcomes of a measurement are spectral values with probabilities given by the Born rule, and time evolution is the unitary group generated by the Hamiltonian. Von Neumann's formulation of 1932 rests on the spectral theorem. Central results are the Stone–von Neumann uniqueness theorem for the canonical commutation relations, Wigner's theorem on symmetries and the uncertainty relations.",
      short: "Quantum mechanics describes a physical system by a complex Hilbert space, with self-adjoint operators as observables and unitary time evolution.",
      uses: ["fa:spectral-theory"],
      central: ["stone-von-neumann", "wigner-theorem", "robertson-uncertainty"],
      members: {
        concepts: ["quantum-state", "density-operator", "observable", "uncertainty", "canonical-commutation-relations", "weyl-relations", "schrodinger-representation", "schrodinger-operator", "schrodinger-equation", "bound-state", "hydrogen-atom", "quantum-harmonic-oscillator", "fermionic-state", "atomic-hamiltonian", "entangled-state", "local-hidden-variable-model", "spin", "von-neumann-entropy", "qubit"],
        theorems: ["stone-von-neumann", "wigner-theorem", "robertson-uncertainty", "schrodinger-dynamics", "kato-atom-self-adjoint", "heisenberg-uncertainty", "wintner-wielandt", "harmonic-oscillator-spectrum", "hydrogen-spectrum", "hvz-theorem", "lieb-thirring-inequality", "stability-of-matter", "ionization-conjecture", "bell-chsh-inequality", "tsirelson-bound", "no-cloning-theorem", "spin-from-su2", "gleason-theorem", "kochen-specker-theorem", "dirac-charge-quantization", "ehrenfest-theorem", "quantum-adiabatic-theorem", "hohenberg-kohn-theorem", "strong-subadditivity", "holevo-bound", "hellmann-feynman-theorem", "kramers-degeneracy-theorem", "wigner-eckart-theorem", "no-communication-theorem", "no-deleting-theorem", "no-broadcasting-theorem"],
        methods: [],
      } },
    { id: "classical-electrodynamics", name: "Classical electrodynamics", kind: "theory", aliases: ["Maxwell's theory of electromagnetism"], importance: 3, complexity: 3, subarea: "electromagnetism", field: [78], msc: ["78A"], msc5: "78A25", year: 1865, people: ["james-clerk-maxwell"],
      text: "The theory of electric and magnetic fields and their sources, governed by Maxwell's equations. It predicts electromagnetic waves travelling at the speed of light, conserves charge and energy (Poynting's theorem) and can be written with potentials in a chosen gauge. Its Lorentz covariance led to special relativity.",
      short: "Classical electrodynamics is the theory of electric and magnetic fields and their sources, governed by Maxwell's equations.",
      central: ["maxwell-wave-equation", "poynting-theorem"],
      members: {
        concepts: ["electromagnetic-field", "maxwell-equations", "electromagnetic-potential", "faraday-tensor"],
        theorems: ["maxwell-wave-equation", "poynting-theorem", "charge-conservation", "potentials-exist", "lorenz-gauge", "maxwell-covariant-form", "earnshaw-theorem"],
        methods: [],
      } },
    { id: "classical-thermodynamics", name: "Classical thermodynamics", kind: "theory", importance: 3, complexity: 2, subarea: "thermodynamics", field: [80], msc: ["80A"], msc5: "80A10", year: 1824, yearNote: "Clausius, Kelvin and Carathéodory developed the theory.", period: "1824–1909", people: ["nicolas-leonard-sadi-carnot"],
      text: "The theory of heat and work for systems in equilibrium, built on the laws of thermodynamics as axioms. The second law in the form of Kelvin–Planck or Clausius gives Carnot's bound on the efficiency of heat engines, the Clausius inequality and the existence of entropy as a function of state. Carathéodory derived entropy from adiabatic accessibility, and Lieb and Yngvason from an order relation on states.",
      short: "Classical thermodynamics is the theory of heat and work for systems in equilibrium, built on the laws of thermodynamics as axioms.",
      central: ["carnot-theorem", "clausius-inequality", "caratheodory-thermodynamics"],
      axioms: ["zeroth-law-thermodynamics", "first-law-thermodynamics", "second-law-kelvin-planck", "third-law-thermodynamics"],
      members: {"concepts":["thermodynamic-state-space", "adiabatic-accessibility", "entropy", "temperature", "carnot-cycle", "cyclic-process", "heat-reservoir"],"theorems":["carnot-theorem", "clausius-inequality", "caratheodory-thermodynamics", "zeroth-law-thermodynamics", "first-law-thermodynamics", "second-law-kelvin-planck", "third-law-thermodynamics", "clausius-kelvin-equivalence", "entropy-increase", "lieb-yngvason-entropy"],"methods":[]} },
    { id: "gibbs-measures", name: "Theory of Gibbs measures", kind: "theory", importance: 3, complexity: 4, subarea: "statistical", field: [82, 60], msc: ["82B", "60K"], msc5: "82B05", year: 1968, tags: { "lean-blueprint": ["gibbs-measures"] }, period: "1968–1969", people: ["roland-dobrushin", "oscar-lanford", "david-ruelle"],
      text: "Rigorous equilibrium statistical mechanics of infinite lattice systems. An infinite-volume Gibbs measure is defined by the Dobrushin–Lanford–Ruelle conditions: its conditional distributions in finite regions, given the configuration outside, are the finite-volume Gibbs distributions. Gibbs measures exist for reasonable interactions and are characterized by a variational principle; a first-order phase transition is the coexistence of several of them, as in the two-dimensional Ising model at low temperature (Peierls).",
      short: "The theory of Gibbs measures is the rigorous equilibrium statistical mechanics of infinite lattice systems, defined by DLR conditions.",
      central: ["gibbs-variational-principle", "free-energy-thermodynamic-limit", "peierls-argument"],
      members: {
        concepts: ["lattice-spin-system", "ising-model", "xy-model", "partition-function", "gibbs-distribution", "free-energy", "infinite-volume-gibbs-measure", "phase-transition", "spontaneous-magnetization", "transfer-matrix"],
        theorems: ["gibbs-variational-principle", "free-energy-thermodynamic-limit", "peierls-argument", "ising-1d-no-transition", "griffiths-inequalities", "plus-state-existence", "onsager-solution", "kramers-wannier-duality", "yang-spontaneous-magnetization", "lee-yang-theorem", "lee-yang-analyticity", "mermin-wagner-theorem"],
        methods: ["peierls-contour-argument", "cluster-expansion"],
      } },
    { id: "kinetic-theory-of-gases", name: "Kinetic theory of gases", kind: "theory", importance: 3, complexity: 3, subarea: "statistical", field: [82], msc: ["82C"], msc5: "82C40", year: 1860, yearNote: "Boltzmann developed the theory further.", period: "1860–1872", people: ["james-clerk-maxwell"],
      text: "Derives the macroscopic behaviour of a dilute gas from the motion of its molecules. The Boltzmann equation describes the evolution of the one-particle distribution in phase space, and Boltzmann's H-theorem shows that the entropy does not decrease and that the Maxwell distribution is the equilibrium. Lanford's theorem justifies the equation for hard spheres in the Boltzmann–Grad limit for short times.",
      short: "Kinetic theory of gases derives the macroscopic behaviour of a dilute gas from molecular motion, chiefly through the Boltzmann equation.",
      central: ["boltzmann-h-theorem"],
      members: {
        concepts: ["boltzmann-equation"],
        theorems: ["boltzmann-h-theorem"],
        methods: [],
      } },
    { id: "axiomatic-qft", name: "Axiomatic quantum field theory", kind: "theory", importance: 3, complexity: 5, subarea: "quantum", field: [81], msc: ["81T"], msc5: "81T05", year: 1956, yearNote: "Gårding, Jost, Haag and Kastler contributed.", period: "1956–1964", people: ["arthur-wightman"],
      text: "Formulates relativistic quantum field theory by axioms: the Wightman axioms for field operators on a Hilbert space with a unitary representation of the Poincaré group, or the Haag–Kastler axioms for nets of local algebras of observables. General theorems follow without any specific model, among them the CPT theorem, the spin–statistics theorem, the Reeh–Schlieder theorem and Haag's theorem. Osterwalder–Schrader reconstruction connects the axioms with Euclidean field theory.",
      short: "Axiomatic quantum field theory formulates relativistic quantum fields by axioms, such as Wightman's or Haag–Kastler's, and derives general theorems.",
      uses: ["quantum-mechanics", "special-relativity"],
      central: ["cpt-theorem", "spin-statistics-theorem", "reeh-schlieder-theorem"],
      members: {"concepts":["wightman-qft", "osterwalder-schrader-axioms"],"theorems":["cpt-theorem", "spin-statistics-theorem", "reeh-schlieder-theorem", "bargmann-hall-wightman", "osterwalder-schrader-reconstruction", "haag-theorem", "goldstone-theorem", "yang-mills-mass-gap"],"methods":[]} },
    { id: "constructive-qft", name: "Constructive quantum field theory", kind: "program", year: "1960/1968", yearNote: "Wightman's axioms (1956) set the goal; Nelson (1966), Glimm and Jaffe (1968). Nelson (1966) proved earlier results.", state: "partly-realized", importance: 3, complexity: 5, subarea: "quantum", field: [81], msc: ["81T"], msc5: "81T08", people: ["james-glimm", "arthur-jaffe"],
      goal: "Construct interacting relativistic quantum field theories as mathematical objects that satisfy the Wightman or Osterwalder–Schrader axioms, in particular in four space-time dimensions.",
      text: "Interacting models have been constructed in two and three space-time dimensions, among them the φ<sup>4</sup> models of Glimm and Jaffe, mostly through Euclidean functional integrals and Osterwalder–Schrader reconstruction. No interacting quantum field theory in four dimensions has been constructed so far; the existence of quantum Yang–Mills theory with a mass gap is one of the Millennium Prize Problems.",
      short: "Constructive quantum field theory aims to construct interacting quantum field theories rigorously, including in four space-time dimensions.",
      uses: ["axiomatic-qft"],
      central: ["yang-mills-mass-gap"],
      members: {
        concepts: ["mass-gap", "yang-mills-functional"],
        theorems: ["yang-mills-mass-gap", "glimm-jaffe-phi4"],
        methods: [],
      } },
    { id: "hilbert-sixth-problem", name: "Hilbert's sixth problem", kind: "program", state: "partly-realized", aliases: ["Axiomatization of physics"], importance: 3, complexity: 3, subarea: "mechanics", field: [70, 82, 60], msc: ["70A", "82C", "60A"], msc5: "70A05", year: 1900, people: ["david-hilbert"],
      goal: "Treat by axioms, in the manner of geometry, the physical sciences in which mathematics plays an important part, first probability theory and mechanics, including a rigorous passage from atomistic models to the laws of motion of continua.",
      text: "Hilbert's problem of 1900 asks for an axiomatization rather than for the proof of a single statement. Kolmogorov's axioms of 1933 settled the part on probability. For the kinetic part, Lanford derived the Boltzmann equation from the dynamics of hard spheres for short times (1975); the derivation of the equations of fluid mechanics from particle dynamics is the subject of current research.",
      short: "Hilbert's sixth problem asks for an axiomatization, including probability and the derivation of kinetic and fluid equations from particle dynamics.",
      central: [],
      members: {
        concepts: ["pr:probability-space", "boltzmann-equation"],
        theorems: [],
        methods: [],
      } },
    { id: "lagrangian-mechanics", name: "Lagrangian mechanics", kind: "theory", importance: 4, complexity: 3, subarea: "mechanics", field: [70], msc: ["70H"], msc5: "70H03", year: "1760/1788", yearNote: "Lagrange's presentation to the Turin Academy (1760) up to his Mécanique analytique (1788).", people: ["joseph-louis-lagrange"], text: "Formulates classical mechanics on the configuration space of a system: a Lagrangian L(q, q̇, t), for natural systems the kinetic minus the potential energy, determines the motions as the extremals of the action, that is, as the solutions of the Euler–Lagrange equations of L. The equations have the same form in all coordinates, so constraints are handled by choosing coordinates on the constraint manifold. Symmetries of the action give conserved quantities (Noether's theorem), and the Legendre transformation of a hyperregular Lagrangian leads to Hamiltonian mechanics.", short: "Lagrangian mechanics formulates classical mechanics on configuration space, with motions as extremals of the action of a Lagrangian.", central: ["newton-as-euler-lagrange", "cv:hamilton-principle", "cv:noether-theorem-lagrangian"], members: {"concepts":["configuration-space", "natural-lagrangian", "hyperregular-lagrangian", "cv:action-functional", "cv:variational-symmetry"],"theorems":["newton-as-euler-lagrange", "cv:hamilton-principle", "cv:noether-theorem-lagrangian", "cv:maupertuis-principle", "lagrange-dirichlet-stability"],"methods":[]} },
  ],
};
