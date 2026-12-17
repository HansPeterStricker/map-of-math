// Relations with their home in theoretical computer science: analogies and the kinds of shared_scripts/relation-kinds.js (todo B178, B377;
// model in graphs/CLAUDE.md, section 2.8; checked by tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.CS_RELATIONS = {
  title: "Relations with their home in theoretical computer science",
  relations: [
    // B377.6 (2026-11-16): 2 relations transferred
    { kind: "generalization", from: "cs:akra-bazzi-theorem", to: "cs:master-theorem",
      text: "The case k = 1, a<sub>1</sub> = a, b<sub>1</sub> = 1/b: the exponent is p = log<sub>b</sub> a, and the integral of the theorem in the three growth cases gives the three answers." },
    { kind: "generalization", from: "opt:greedy-matroid", to: "cs:minimum-spanning-tree-algorithms",
      text: "The case of the graphic matroid, whose independent sets are the forests of the graph; Kruskal's algorithm is the greedy algorithm on it, with the weights negated for a minimum. Prim's algorithm is not part of the special case." },
    // B1389.3 (2026-12-17): first analogies of areas without one
    { kind: "analogy", a: "cs:indistinguishable-encryptions", b: "it:perfect-secrecy",
      text: "Perfect secrecy asks that the ciphertext be independent of the message; indistinguishable encryptions ask only that no efficient adversary can tell the encryptions of two chosen messages apart. Goldwasser and Micali introduced the computational notion as the counterpart of Shannon's for adversaries with bounded running time; it allows keys shorter than the message, which perfect secrecy excludes." },
  ],
  subareaAnalogies: [],
};
