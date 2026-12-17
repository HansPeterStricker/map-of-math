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
    // B1389.3 (2026-12-17): first analogies of areas without one
    { kind: "analogy", a: "mp:entropy-increase", b: "bio:fisher-fundamental-theorem", who: "Fisher", year: 1930,
      text: "The entropy of a thermally isolated system does not decrease; the mean fitness of a population increases by natural selection at a rate equal to the additive genetic variance in fitness. Fisher compared his theorem with the second law of thermodynamics, both being laws of large populations, of molecules or of organisms; his theorem covers only the change due to selection, and a changing environment can lower the mean fitness." },
    { kind: "analogy", a: "mp:ising-model", b: "bio:hopfield-network",
      text: "A Hopfield network is a system of ±1 spins whose synaptic weights play the role of the couplings of the Ising model; its energy is an Ising Hamiltonian, and asynchronous updates lower it as zero-temperature dynamics does. The weights are not those of a lattice but are learned from stored patterns, so the network is a spin glass; Amit, Gutfreund and Sompolinsky computed its storage capacity with the methods of spin-glass theory." },
  ],
  subareaAnalogies: [],
};
