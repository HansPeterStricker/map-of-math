// Proof methods with their home in mathematical-physics/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js mathematical-physics.
//
// Fields of a method:
//   id, name     identifier (unique in this file) and English name
//   size         "tool" (a large tool that carries whole proofs or theories) or "step" (a small recurring step)
//   importance   1 to 5, for the whole of mathematics (skill 20-rating-importance, section 2.4)
//   subarea, field, msc, msc5   classification as for theorems (subarea: a subarea key of this folder)
//   text         what the method does and when it applies; synonyms
//   example      a typical theorem proved with the method ("<prefix>:<id>")
//   justifiedBy  theorems that prove that the method is correct (optional)
//   uses         concepts the method needs (optional)
//   year, who    first use or first systematic use (optional)
// The proofs that apply a method name it in their field `methods` (data/theorem-graph.js; assigned in a later step).
// References from other folders: "mp:<id>". Rated from memory, not checked by a specialist.
window.MP_METHODS = {
  title: "Proof methods of mathematical physics",
  methods: [
    { id: "perturbation-theory", name: "Perturbation theory", size: "tool", importance: 3, complexity: 3, subarea: "quantum", field: [81, 70], msc: ["81Q", "70H"], msc5: "81Q15",
      text: "Expands the solution of a problem that differs slightly from a solvable one in powers of the small parameter and controls the remainder. Used for planetary orbits, energy levels of perturbed Hamiltonians and the stability of eigenvalues.",
      short: "Perturbation theory expands the solution of a slightly perturbed solvable problem in powers of the small parameter and controls the remainder.",
      example: "fa:kato-rellich",
      year: "1748/1802", yearNote: "Euler (1748), Lagrange (1770s), Laplace (1799–1802). Named in connection with this method: Laplace, Lagrange; Rayleigh, Schrödinger (1926).",
       },
    { id: "peierls-contour-argument", name: "Peierls contour argument", size: "step", importance: 2, complexity: 3, subarea: "statistical", field: [82], msc: ["82B"], msc5: "82B20",
      text: "Proves long-range order at low temperature by bounding the probability of a contour separating a site from the boundary by an exponential in its length and summing over contours. Shows the phase transition of the Ising model in two and more dimensions.",
      short: "The Peierls argument proves low-temperature long-range order by bounding contour probabilities exponentially in length and summing over contours.",
      example: "mp:peierls-argument",
      year: 1936, yearNote: "Griffiths and Dobrushin (1964) made the argument rigorous.",
      people: ["rudolf-peierls"] },
    { id: "conservation-law-method", name: "Conserved quantities", size: "step", importance: 3, complexity: 2, subarea: "mechanics", field: [70], msc: ["70H", "70F"], msc5: "70H33",
      text: "Reduces a system of equations of motion by quantities that stay constant along solutions, found from symmetries by Noether's theorem: energy from time invariance, momentum and angular momentum from translations and rotations. Integrates the Kepler problem and bounds solutions.",
      short: "The method of conserved quantities reduces equations of motion by quantities constant along solutions, found from symmetries by Noether's theorem.",
      example: "mp:kepler-first-law",
      justifiedBy: ["cv:noether-theorem-lagrangian", "mp:energy-conservation"],
      year: "1687/1788", yearNote: "Newton (1687), Euler, Lagrange (1788); explained by Noether (1918). Noether (1918) explained the method.",
      people: ["isaac-newton", "leonhard-euler", "joseph-louis-lagrange"] },
    { id: "cluster-expansion", name: "High- and low-temperature expansions", size: "tool", importance: 2, complexity: 4, subarea: "statistical", field: [82], msc: ["82B"], msc5: "82B20",
      text: "Expands the partition function of a lattice model as a sum over geometric objects: even subgraphs weighted by tanh βJ at high temperature, contours on the dual lattice at low temperature, or polymers and clusters in general; convergence of the expansion or a comparison of the two expansions gives dualities, correlation inequalities and analyticity of the free energy.",
      short: "High- and low-temperature expansions write the partition function of a lattice model as a sum over even subgraphs, contours or clusters.",
      example: "mp:kramers-wannier-duality",
      year: 1941, yearNote: "Mayer (1937) had introduced the cluster expansion for gases.",
      people: ["hans-kramers", "gregory-wannier"] },
  ],
};
