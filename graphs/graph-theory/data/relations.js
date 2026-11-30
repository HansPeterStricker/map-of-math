// Relations with their home in graph theory: analogies and the kinds of shared_scripts/relation-kinds.js (todo B178, B377;
// model in graphs/CLAUDE.md, section 2.8; checked by tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.GR_RELATIONS = {
  title: "Relations with their home in graph theory",
  relations: [
    // B377.6 (2026-11-16): 1 relation transferred
    { kind: "partial-result", from: "gr:four-color-theorem", to: "gr:hadwiger-conjecture",
      text: "The case k = 5, which by Wagner's theorem on graphs without a K<sub>5</sub> minor is equivalent to the four colour theorem." },
    // B377.6 (2026-11-16): 2 relations transferred
    { kind: "refutation", from: "gr:erdos-619-triangle-free-diameter-counterexample", to: "gr:erdos-619-triangle-free-diameter-four",
      text: "Connected triangle-free graphs with h<sub>4</sub>(G) ≥ n − O(n<sup>8/9</sup>(log n)<sup>2/9</sup>)." },
    { kind: "refutation", from: "gr:erdos-1091-odd-cycles-counterexample", to: "gr:erdos-1091-odd-cycles-many-diagonals",
      text: "4-critical K<sub>4</sub>-free graphs of every size in which every cycle has at most 10 diagonals." },
    // B377.5 (2026-11-16): 2 relations collected, sources in reports/B377 2026-11-16 Relationen umsetzen/vorschlaege.json
    { kind: "generalization", from: "gr:turan-theorem", to: "gr:mantel-theorem",
      text: "r = 2, the triangle-free case; the bound n<sup>2</sup>/4 is rounded down because edge numbers are integers. The uniqueness of the extremal graph is not part of our statement of Turán's theorem." },
    { kind: "generalization", from: "gr:matrix-tree-theorem", to: "gr:cayley-formula",
      text: "The complete graph K<sub>n</sub>, whose reduced Laplacian has determinant n<sup>n−2</sup>." },
  ],
  subareaAnalogies: [],
};
