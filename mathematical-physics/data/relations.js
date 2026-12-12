// Relations with their home in mathematical physics: analogies and the kinds of shared_scripts/relation-kinds.js (todo B178, B377;
// model in graphs/CLAUDE.md, section 2.8; checked by tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.MP_RELATIONS = {
  title: "Relations with their home in mathematical physics",
  relations: [
    // B377.6 (2026-11-16): 1 relation transferred
    { kind: "generalization", from: "mp:robertson-uncertainty", to: "mp:heisenberg-uncertainty",
      text: "The case A = Q, B = P with the commutator [Q, P] = iħ." },
    // B377.5 (2026-11-16): 1 relation collected, sources in reports/B377 2026-11-16 Relationen umsetzen/vorschlaege.json
    { kind: "partial-result", from: "mp:riemannian-penrose-inequality", to: "mp:penrose-inequality-conjecture",
      text: "The time-symmetric case, in which the initial data are a Riemannian 3-manifold with non-negative scalar curvature." },
  ],
  subareaAnalogies: [],
};
