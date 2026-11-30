// Relations with their home in global analysis: analogies and the kinds of shared_scripts/relation-kinds.js (todo B178, B377;
// model in graphs/CLAUDE.md, section 2.8; checked by tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.GAN_RELATIONS = {
  title: "Relations with their home in global analysis",
  relations: [
    // B377.6 (2026-11-16): 2 relations transferred
    { kind: "refutation", from: "gan:strong-arnold-conjecture-counterexample", to: "gan:strong-arnold-conjecture",
      text: "A Hamiltonian diffeomorphism of the quadric threefold with three fixed points against Crit(Q<sup>3</sup>) ≥ 4, and non-degenerate examples in dimension 22 with fewer fixed points than the stable Morse number, which is at most the Morse number." },
    { kind: "partial-result", from: "gan:closed-geodesics-spheres-and-3-manifolds", to: "gan:closed-geodesics-conjecture",
      text: "The case of spheres of every dimension, of closed manifolds with a finite spherical cover and of closed three-manifolds; the conjecture asks for every closed manifold of dimension at least 2. The proof is an unconfirmed AI proof." },
    // B377.5 (2026-11-16): 1 relation collected, sources in reports/B377 2026-11-16 Relationen umsetzen/vorschlaege.json
    { kind: "partial-result", from: "gan:arnold-conjecture-floer", to: "gan:strong-arnold-conjecture",
      text: "The weaker bound by the sum of the Betti numbers in the non-degenerate case; by the Morse inequalities it is at most the number of critical points of a Morse function." },
  ],
  subareaAnalogies: [],
};
