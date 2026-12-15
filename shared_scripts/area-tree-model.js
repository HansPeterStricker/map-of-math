// The model and the palette of the proof graph on the page areas.html (todo B165; moved out of createTreeView of
// area-tree-view.js). The window of the proof graph (area-tree-view.js, area-proof-cards-view.js) reads it.
//   - modelOf(root, i, rec, view): the model of the proof graph of reconstruction rec ("A", "B", "BP", "Bp", "Ap") of proof i of the
//     theorem root ("<folder>:<id>"), view { open, closed } the keys unfolded and folded beyond the initial state: the one model
//     PROOF_TREE_RECON.build (todo B559.7, task 4); without rec, or with one the proof does not have, the best graph
//     (PROOF_VARIANTS.bestGraph); constructions and methods of the proofs shown beside their proof nodes;
//   - palette(models, home): the areas of the trees in their order (the area home first, then by number of nodes over all
//     models together), their colours (the base colour of the group as on the map, one colour per area, todo B266) and their
//     subareas (named in the legend without a colour of their own); methods and constructions take the colour of their home
//     area;
//   - ciOf(k), keyOfSub(k): the subarea of a node of a graph ("<folder>|<ci>"; a proof node "<key>#proof:<i>" that of its
//     theorem, todos B249, B261*); cardKeyOf(k): the key of the card ("t|<prefix>:<id>"). The nodes of the proof graph have
//     no tooltip (user, 2 December 2026; only the sign of a card has one, PROOF_CARDS.signTip).
//   State: none.
//   deps: TZ (theorem data), MN (nodes of the map, byKey), IK (methodName), areaOf, methodClass, unitOf, lookup.
//   api: modelOf, recsOf, stepsOf, palette, ciOf, keyOfSub, cardKeyOf, isMethod.
// Loaded after proof-tree.js and before area-tree-view.js.
(function () {
  "use strict";
  window.AREA_TREE_MODEL = { create(deps) {
    const { TZ, MN, IK, areaOf, methodClass, unitOf, lookup } = (window.AREA_DEPS || ((d) => d))(deps, "area-tree-model.js");
    const PT = window.PROOF_TREE;
    // the keys of theorem-zoom.js ("<folder>:<id>") as keys of the card ("t|<prefix>:<id>")
    const cardKeyOf = (k) => { const i = k.indexOf(":"), a = areaOf(k.slice(0, i)); return "t|" + (a ? a.prefix : k.slice(0, i)) + ":" + k.slice(i + 1); };
    const isMethod = (k) => /:(method|construction):/.test(k);
    // the theorem of a proof node "<key>#proof:<i>" (todos B249, B261*)
    const PROOF_KEY = /#proof:\d+$/;
    const theoremOf = (k) => k.replace(PROOF_KEY, "");
    // the subarea of a node of the tree; methods and constructions as well (user, 10 November 2026, screenshot 56: "Auch die
    // Methoden müssen im Gebietsbaum dargestellt werden: jeder Knoten aus dem Graph")
    function ciOf(k) {
      if (PROOF_KEY.test(k)) return ciOf(theoremOf(k));
      const mm = /^([a-z-]+):(method|construction):(.+)$/.exec(k);
      if (mm) {
        const a = areaOf(mm[1]);
        if (!a) return -1;
        if (mm[2] === "construction") { const it = MN.byKey && MN.byKey.get("c|" + a.prefix + ":" + mm[3]); return it && it.ci != null ? it.ci : -1; }
        const MD = a.methods && window[a.methods], m = MD && (MD.methods || []).find((x) => x.id === mm[3]);
        return methodClass(mm[1], m);
      }
      const it = MN.byKey && MN.byKey.get(cardKeyOf(k)); return it && it.ci != null ? it.ci : -1;
    }
    const keyOfSub = (k) => TZ.data().folderOf(k) + "|" + ciOf(k);
    // the reconstructions of proof i of the theorem root (AREA_DATA.reconstructionsOf)
    const recsOf = (root, i) => window.AREA_DATA.get().reconstructionsOf(cardKeyOf(root), i);
    // the inputs of PROOF_TREE_RECON.build and .steps: the reconstructions (methods and auxiliary objects are no nodes of the
    // model since todo B886, decision 15)
    function refsOf(onProof) {
      return { recsOf: onProof ? (root, i) => {
        onProof(cardKeyOf(root), i);
        return recsOf(root, i);
      } : recsOf };
    }
    const modelOf = (root, i, rec, view, onProof) => window.PROOF_TREE_RECON.build(root, i, rec, view || {}, refsOf(onProof));
    // the numbered steps of proof i of root after rec (PROOF_TREE_RECON.steps with the same inputs as modelOf; todo B509.12.9)
    const stepsOf = (root, i, rec) => window.PROOF_TREE_RECON.steps(root, i, rec, refsOf());
    function palette(models, home) {
      const D0 = TZ.data(), byId = new Map();
      // the nodes of the cases of a case distinction (todo B216) and the proof nodes (todo B249) count no area: no entry in the
      // legend of the areas
      // entries outside the map and intermediate results of a text (todo B540.7, E3, E4) count no area either
      const grey = new Set();
      models.forEach((m) => m.nodes.forEach((n) => {
        if (n.external || n.auxiliary || n.intermediate) grey.add(n.id);
        if (n.type !== "case" && n.type !== "proof" && !n.external && !n.auxiliary && !n.intermediate && !byId.has(n.id)) byId.set(n.id, n);
      }));
      const nodes = [...byId.values()], count = new Map();
      // the areas of the legend count the nodes; a method takes the colour of its home area
      nodes.forEach((n) => count.set(n.folder, (count.get(n.folder) || 0) + 1));
      const folders = [...count.keys()].sort((a, b) => (b === home) - (a === home) || count.get(b) - count.get(a) || a.localeCompare(b));
      const base = (f) => { const u = unitOf(f); return u && u.F ? u.F.color : window.NODE_SHAPES.grey(); };
      // one colour per area, the base colour of its group as on the map; no shades by area or subarea (todo B266, user,
      // 13 November 2026: "Keine verschiedenen Größen und Abtönungen der Knoten: Grundfarbe des Gebietes entscheidet")
      const areaColour = new Map(folders.map((f) => [f, base(f)])), subs = new Map();
      folders.forEach((f) => subs.set(f, [...new Set(nodes.filter((n) => n.folder === f).map((n) => ciOf(n.id)))].sort((a, b) => a - b)));
      const colourOf = (k) => (grey.has(k) ? window.NODE_SHAPES.grey() : areaColour.get(D0.folderOf(k)) || base(D0.folderOf(k)));
      return { folders, areaColour, subs, colourOf, nodes, subKey: keyOfSub };
    }
    return { modelOf, recsOf, stepsOf, palette, ciOf, keyOfSub, cardKeyOf, isMethod };
  } };
})();
