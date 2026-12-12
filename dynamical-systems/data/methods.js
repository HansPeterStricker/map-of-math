// Proof methods with their home in dynamical-systems/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js dynamical-systems.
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
// References from other folders: "ds:<id>". Rated from memory, not checked by a specialist.
window.DS_METHODS = {
  title: "Proof methods of dynamical systems",
  methods: [
    { id: "lyapunov-function-method", name: "Lyapunov functions", size: "step", importance: 3, complexity: 3, subarea: "37B", field: [37, 34], msc: ["37B", "34D"], msc5: "37B25",
      text: "Proves stability of an equilibrium without solving the equation by finding a function that has a minimum there and does not increase along trajectories. Lyapunov's direct method; LaSalle's invariance principle sharpens it.",
      short: "Lyapunov functions prove stability of an equilibrium by a function that has a minimum there and does not increase along trajectories.",
      example: "ds:lasalle-invariance-principle",
      justifiedBy: ["ds:lyapunov-stability-theorem"],
      uses: ["ds:lyapunov-function"],
      year: 1892,
      people: ["aleksandr-lyapunov"] },
    { id: "ergodic-method", name: "Ergodic method and correspondence principle", size: "tool", importance: 3, complexity: 4, subarea: "37A", field: [37, 5], msc: ["37A"], msc5: "37A45",
      text: "Translates a combinatorial or number-theoretic statement about dense sets into a recurrence statement for a measure-preserving system and proves it with ergodic theory. Furstenberg's proof of Szemerédi's theorem and its many extensions.",
      short: "The ergodic method translates a statement about dense sets into a recurrence statement for a measure-preserving system and proves it there.",
      example: "co:szemeredi-theorem",
      justifiedBy: ["ds:furstenberg-correspondence-principle", "ds:furstenberg-multiple-recurrence"],
      uses: ["ds:invariant-measure"],
      year: 1977,
      people: ["hillel-furstenberg"] },
    { id: "symbolic-coding", name: "Symbolic dynamics", size: "tool", importance: 2, complexity: 3, subarea: "37B", field: [37], msc: ["37B"], msc5: "37B10",
      text: "Encodes orbits of a system by the sequence of regions of a partition they visit, so that the dynamics becomes a shift on sequences. Proves chaos for horseshoes, counts periodic points and computes entropy.",
      short: "Symbolic dynamics encodes orbits by the sequence of partition regions they visit, so that the dynamics becomes a shift on sequences.",
      example: "ds:smale-horseshoe-theorem",
      justifiedBy: ["ds:entropy-of-full-shift", "ds:markov-partitions-anosov"],
      year: 1898, yearNote: "Morse and Hedlund (1938) developed the method systematically.",
      people: ["jacques-hadamard"] },
    { id: "linearization", name: "Linearization at a fixed point", size: "step", importance: 2, complexity: 2, subarea: "37C", field: [37, 34], msc: ["37C"], msc5: "37C15",
      text: "Determines the local behaviour of a nonlinear system near a fixed point from its derivative there, when the fixed point is hyperbolic. Gives stability from eigenvalues, stable manifolds and local conjugacy to the linear map.",
      short: "Linearization at a fixed point determines the local behaviour of a nonlinear system near a hyperbolic fixed point from its derivative there.",
      example: "ds:linearized-stability",
      justifiedBy: ["ds:hartman-grobman-theorem"],
      uses: ["ds:hyperbolic-fixed-point"],
      year: 1892,
      people: ["aleksandr-lyapunov", "henri-poincare"] },
    { id: "return-map", name: "Poincaré return map", size: "step", importance: 2, complexity: 3, subarea: "37C", field: [37], msc: ["37C"], msc5: "37C10",
      text: "Reduces a flow near a periodic orbit or on a surface to the map that sends a point of a transversal section to its next return. Lowers the dimension by one; periodic orbits become fixed points.",
      short: "The Poincaré return map reduces a flow near a periodic orbit to the map sending a point of a transversal section to its next return.",
      example: "ds:poincare-bendixson-theorem",
      year: 1881,
      people: ["henri-poincare"] },
    { id: "parameter-exclusion", name: "Parameter exclusion", size: "tool", importance: 2, complexity: 5, subarea: "37E", field: [37], msc: ["37E", "37D"], msc5: "37E05",
      text: "Proves that a property holds for a set of parameters of positive measure in a family of maps by removing, step by step, the parameters for which the critical orbit comes too close to the critical point and showing that the removed set is small. Jakobson's method for the logistic family, extended by Benedicks and Carleson to the Hénon maps.",
      short: "Parameter exclusion removes, step by step, parameters whose critical orbit comes too close to the critical point and shows the removed set is small.",
      example: "ds:jakobson-theorem",
      year: 1981, yearNote: "Benedicks and Carleson (1985, 1991) developed the method further.",
      people: ["michael-jakobson"] },
    { id: "hopf-argument", name: "Hopf argument", size: "step", importance: 2, complexity: 4, subarea: "37D", field: [37], msc: ["37D", "37A"], msc5: "37D20",
      text: "Proves ergodicity of a hyperbolic system: forward time averages are constant along stable manifolds, backward averages along unstable manifolds, and both agree almost everywhere; absolute continuity of the foliations lets one connect almost any two points by a chain of such manifolds. Hopf's proof for geodesic flows of negative curvature, extended to Anosov systems and billiards.",
      short: "The Hopf argument proves ergodicity of a hyperbolic system by showing that time averages are constant along stable and unstable manifolds.",
      example: "ds:anosov-ergodicity",
      justifiedBy: ["ds:birkhoff-ergodic-theorem"],
      year: 1939,
      people: ["eberhard-hopf"] },
    { id: "trapping-region", name: "Phase plane with trapping regions", size: "step", importance: 2, complexity: 2, subarea: "37C", field: [37, 34], msc: ["37C", "34C"], msc5: "37C10",
      text: "Studies a planar system through its nullclines and equilibria and builds a bounded region that orbits cannot leave; with the Poincaré–Bendixson theorem the region then contains an equilibrium or a periodic orbit, and an annulus around an unstable equilibrium contains a limit cycle. Standard in population models, chemical oscillators and travelling waves.",
      short: "The phase plane method traps orbits of a planar system in a bounded region, which by Poincaré–Bendixson contains an equilibrium or periodic orbit.",
      example: "bio:kolmogorov-predator-prey-theorem",
      justifiedBy: ["ds:poincare-bendixson-theorem"],
      year: 1901,
      people: ["ivar-otto-bendixson"] },
  ],
};
