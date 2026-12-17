// Relations with their home in the calculus of variations: analogies and the kinds of shared_scripts/relation-kinds.js (todo B178, B377;
// model in graphs/CLAUDE.md, section 2.8; checked by tests/check-relations.js). Created with todo B1389.3 (2026-12-17).
window.CV_RELATIONS = {
  title: "Relations with their home in the calculus of variations",
  relations: [
    // B1389.3 (2026-12-17): first analogies of areas without one
    { kind: "analogy", a: "cv:lqr-riccati", b: "opt:kalman-filter-optimality", who: "Kalman", year: 1960,
      text: "The optimal regulator and the optimal filter of a linear system are computed by the same Riccati equation: the regulator for the pair (A, B) and the filter for the pair (A<sup>T</sup>, B<sup>T</sup>) solve it with time reversed, as controllability of (A, B) is observability of (A<sup>T</sup>, B<sup>T</sup>). Kalman stated this duality in 1960; the regulator equation runs backward from the final time, the filter forward from the initial time." },
    { kind: "analogy", a: "cv:hjb-equation", b: "opt:bellman-equation",
      text: "The Hamilton–Jacobi–Bellman equation is the continuous-time counterpart of the Bellman equation: the value of a state is the best immediate cost plus the value of the next state, with the step to the next state replaced by a derivative along the dynamics. The Bellman equation is a fixed-point equation solved by iteration; the HJB equation is a nonlinear partial differential equation that in general has only viscosity solutions." },
  ],
  subareaAnalogies: [],
};
