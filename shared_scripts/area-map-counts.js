// The count of the nodes shown for the box "Shown: …" of area-node-count.js (todo B372), moved out of area-map-nodes.js
// (todo B1061, plan reports/B1061 2026-12-09 Leistung mit allen Knoten/plan.md, task 2).
//   deps: MM (the methods and theories drawn), MN (the nodes of the map), Z, state, svg, util (inSel), model (showNode,
//         kindShown, facetPass, diffPass)
//   api: nodeCounts() → { counts: { concepts: [n, m], … }, all, single, marked? } or { counts: {}, none: true }; marked
//        { concepts: n, … }: while a node is selected, the nodes of its marking shown, per group (todo B1385)
// Loaded before area-map-nodes.js.
(function () {
  "use strict";
  window.AREA_MAP_COUNTS = { create(deps) {
    const { MM, MN, Z, state, svg, util, model } = (window.AREA_DEPS || ((d) => d))(deps, "area-map-counts.js");
    const from = (o, name) => (window.AREA_DEPS || ((d) => d))(o, "area-map-counts.js, " + name);
    const { inSel } = from(util, "util");
    const { showNode, kindShown, facetPass, diffPass } = from(model, "model");
    // The count of the nodes shown (todo B372, area-node-count.js; user, 16 November 2026: "count of nodes shown funktioniert
    // nicht robust. Box wird trotz checkmark nicht angezeigt. EIN FÜR ALLE MAL LÖSEN!"): counted from the state alone whenever the
    // box asks, on the map and in focus alike. m: the nodes of a group (concepts, statements, conjectures, methods, theories) that pass the
    // buttons, lists and filters, in focus only those of the area in focus; n: those of them drawn now inside the picture (an
    // element with their key outside the layer of the neighbourhood; in focus a node of the area by its id, "t." before the id
    // of a statement, area-interior-layouts.js; todo B467*). groups: the groups whose button is on. single: a single node is
    // selected; the box shows only while a set of nodes is shown (todo B499). none: the layouts Matrix and Circle draw no node,
    // the box hides (todo B467*).
    function nodeCounts() {
      if (["circle", "matrix"].includes(state.layout)) return { counts: {}, none: true };
      // a statement drawn as the sign of its proof graph (button Proofs, kind proof-graph, todo B1221) counts as a proof (todo
      // B1247; user, 14 December 2026, S548: "Zähler muss heissen of 927 proofs")
      const grpOf = (it) => (it.grp === "concepts" ? "concepts" : it.dk === "proof-graph" ? "proofs" : it.kind === "conjecture" ? "conjectures" : "statements");
      // a node counts when an element with its key really shows (AREA_EDGE_ENDS.shown: no ancestor hidden or transparent), the
      // copies of the layer of the neighbourhood included: under a highlight the other nodes are transparent (todo B1038) and
      // do not count (todo B1048; user, 8 December 2026, S445: "Shown... stimmt nicht!")
      const S = window.AREA_GRAPH_VIEW.rest(svg), drawn = new Set(), EE = window.AREA_EDGE_ENDS;
      const inPicture = (l, t, r, b) => r > l && r > S.left && l < S.right && b > S.top && t < S.bottom;
      // the nodes of the map from the data of updateMapNodes, without reading their boxes (todo B1061): their places on the
      // screen at the last settled view (sx, sy) and radius (rs); shown (vis) or, while a node is highlighted (class
      // hover-solo), also those with room only without names (solo, shown by area-graph.css only then)
      const solo = svg.classList.contains("hover-solo");
      MN.items.forEach((it) => {
        if (drawn.has(it.key) || !(it.vis || (solo && it.solo)) || !it.g.isConnected) return;
        if (inPicture(it.sx - it.rs, it.sy - it.rs, it.sx + it.rs, it.sy + it.rs) && (!EE || EE.shown(it.g))) drawn.add(it.key);
      });
      // the other elements with a key (methods and theories, the copies of the neighbourhood) by their boxes
      svg.querySelectorAll(":scope > [data-key], :scope > :not(g.karten-knoten) [data-key]").forEach((e) => {
        const k = e.getAttribute("data-key");
        if (!k || !"ctmy".includes(k[0]) || drawn.has(k)) return;
        const b = e.getBoundingClientRect();
        if (inPicture(b.left, b.top, b.right, b.bottom) && getComputedStyle(e).visibility !== "hidden" && (!EE || EE.shown(e))) drawn.add(k);
      });
      // in focus the nodes of the area carry their id without key (g.zknoten, area-interior.js)
      const ids = new Set();
      if (Z.folder) svg.querySelectorAll("g.zknoten[data-id]").forEach((e) => { const b = e.getBoundingClientRect(); if (b.width > 0 && b.right > S.left && b.left < S.right && b.bottom > S.top && b.top < S.bottom && getComputedStyle(e).display !== "none") ids.add(e.getAttribute("data-id")); });
      const C = {}, seen = new Set();
      ["concepts", "statements", "proofs", "conjectures"].forEach((g) => { if (state.show.has(g)) C[g] = [0, 0]; });
      MN.items.forEach((it) => {
        if (seen.has(it.key) || (Z.folder && it.A.folder !== Z.folder)) return;
        if (!(showNode(it.grp, it.dk || it.kind) && kindShown(it) && facetPass(it.key) && diffPass(it.diff) && inSel(Z.imp, String(it.imp)))) return;
        seen.add(it.key);
        const g = grpOf(it);
        if (!C[g]) C[g] = [0, 0];
        C[g][1]++;
        if (drawn.has(it.key) || (Z.folder && ids.has((it.grp === "concepts" ? "" : "t.") + it.key.slice(it.key.indexOf(":") + 1)))) C[g][0]++;
      });
      // the methods and theories (todo B1070, S461): m those placed now (they passed buttons, lists and filters; in focus those
      // of the area), n those of them inside the picture; the ends of a dictionary drawn whatever the buttons do not count
      ["methods", "theories"].forEach((g) => { if (state.show.has(g)) C[g] = [0, 0]; });
      MM.forEach((q, k) => { if (!C[q.grp] || (Z.folder && q.folder !== Z.folder)) return; C[q.grp][1]++; if (drawn.has(k)) C[q.grp][0]++; });
      const single = !!(state.selection && state.selection.kind === "node");
      // a marking counts what it shows, whatever the buttons: the copies of the layer of the neighbourhood inside the picture,
      // the marked node among them (todo B1385; user, 17 December 2026, S593: "Für markierungen sollte hier einfach stehen n
      // concepts, m theories, ... ohne of")
      let marked = null;
      const layer = single && svg.querySelector("g.schwebe-praemissen");
      if (layer) {
        const keys = new Set();
        layer.querySelectorAll(".hv-knoten[data-key]").forEach((e) => { const b = e.getBoundingClientRect(); if (inPicture(b.left, b.top, b.right, b.bottom) && (!EE || EE.shown(e))) keys.add(e.getAttribute("data-key")); });
        const grpKey = new Map();
        MN.items.forEach((it) => grpKey.set(it.key, grpOf(it)));
        MM.forEach((q, k) => grpKey.set(k, q.grp));
        const byPrefix = { c: "concepts", t: "statements", m: "methods", y: "theories" };
        marked = {};
        keys.forEach((k) => { const g = grpKey.get(k) || byPrefix[k[0]]; if (g) marked[g] = (marked[g] || 0) + 1; });
      }
      return { counts: C, all: !!Z.allNodes, single, marked };
    }
    return { nodeCounts };
  } };
})();
