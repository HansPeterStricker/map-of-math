// The grid of proof trees on the page areas.html (todo B165; spec and plan in reports/B102 B165 B180 2026-11-11
// Mehrfachauswahl/, task A4; since todo B584, question F6 A, in the floating window of the proof graph, area-proof-window.js):
// several proofs of a theorem side by side, chosen with "Select several" in its card, or the reconstructions of one proof
// (list "recons", todo B540.7; from the address multi=recons~…). The entries are the state of the multiple selection (area-multi.js);
// whether the window shows the grid is state.proofWindow (area-tree-view.js, view "grid").
//   - Up to six trees in a grid: every tree drawn as the single tree (PROOF_GRAPH_TREE.layout, the whole graph as a tree, todo B699.2; PROOF_TREE.draw, the model and palette of
//     area-tree-model.js), all in one scale, so that size and depth compare. The cells follow the width of their own tree in rows
//     (AREA_MULTI_RULES.gridFlow, todo B540.7, E6): the largest scale between 0.5 and 1 at which all rows fit in the body of the
//     window; wheel and drag of the window act on the whole grid.
//   - One palette for all trees: an area has the same colour in every tree.
//   - The mouse over a node: in its tree the light of PROOF_TREE.draw (the node and its partners), in every other tree the same
//     node, if it is there ("gleiche Prämissen in allen Bäumen hervorheben"). A click on a node does nothing else (spec 8.4).
//   - Above every tree the name of the proof and its authors and year, or the reconstruction and its review state; a click on the
//     head shows this tree alone in the window (deps.onCell, transition showTree).
//   State: cells (the trees drawn), drawn only by render.
//   deps: api, TZ, multi (AREA_MULTI), model (AREA_TREE_MODEL), el, win (the window), onCell(cell).
//   api: wanted(), ownerKey(), prepare(onProof), render(prepared) -> { title, sub }, models(), cells(), scale().
// Loaded after area-proof-window.js and before area-tree-view.js.
(function () {
  "use strict";
  window.AREA_TREE_GRID = { create(deps) {
    const { api, TZ, multi, model, el, win } = (window.AREA_DEPS || ((d) => d))(deps, "area-tree-grid.js");
    const PT = window.PROOF_TREE, R = window.AREA_MULTI_RULES;
    const HEAD = 44;
    let cells = [];
    // the trees of the state: for "proofs" the proofs of the theorem owner checked, in the order of its list; for "recons" the
    // reconstructions of one proof checked (todo B540.7)
    function entriesOf(M) {
      if (!M || (M.list !== "proofs" && M.list !== "recons")) return [];
      const h = M.list === "recons" ? M.owner.indexOf("#") : -1, tkey = h > 0 ? M.owner.slice(0, h) : M.owner;
      const D0 = TZ.data(), m = /^t\|([a-z]+):(.+)$/.exec(tkey || ""), f = m && D0.byPrefix[m[1]], root = f ? f + ":" + m[2] : null, t = root && D0.get(root);
      if (!t) return [];
      const ps = t.proofs || [];
      if (M.list === "recons") {
        const j = ps.findIndex((p) => p.id === M.owner.slice(h + 1)), items = j >= 0 ? model.recsOf(root, j) : [], PV = window.PROOF_VARIANTS;
        return M.keys.map((k) => items.find((x) => x.key === k)).filter(Boolean).map((it) => ({ root, proof: j, rec: it.key, key: tkey, head: "Reconstruction " + it.label + " · " + it.heading,
          sub: it.key === "B" || it.key === "BP" ? PV.reviewText(it.variant) : (it.variant && it.variant.origin && it.variant.origin.model) || "" }));
      }
      return M.keys.map((id) => ps.findIndex((p) => p.id === id)).filter((j) => j >= 0).map((j) => {
        const p = ps[j];
        return { root, proof: j, rec: null, key: M.owner, head: p.name || (j ? "Proof " + (j + 1) : "Standard proof"), sub: [window.PERSON_ROLES ? window.PERSON_ROLES.proofByline(t, j) : "", p.year].filter(Boolean).join(", ") }; // the persons of the proof (todo B360.7)
      });
    }
    const wanted = () => multi.isOpen() && (multi.state().list === "proofs" || multi.state().list === "recons");
    // the card key of the theorem of the grid ("t|<prefix>:<id>")
    const ownerKey = () => { const M = multi.state(); if (!M) return null; const h = M.list === "recons" ? M.owner.indexOf("#") : -1; return h > 0 ? M.owner.slice(0, h) : M.owner; };
    // the grid drawn into the window from the state of the multiple selection; returns the head of the window
    function prepare(onProof) {
      const M = multi.state(), list = entriesOf(M), D0 = TZ.data();
      const built = list.map((e) => ({ e, m: model.modelOf(e.root, e.proof, e.rec, {}, onProof) })).filter((x) => x.m);
      const t = built.length ? D0.get(built[0].e.root) : null;
      const head = { title: t ? t.name : "", sub: M && M.list === "recons" ? "Reconstructions side by side" : "Proofs side by side" };
      return { built, head };
    }
    function render({ built, head: out }) {
      const D0 = TZ.data();
      const world = win.world;
      world.innerHTML = "";
      cells = [];
      if (!built.length) return out;
      const P = model.palette(built.map((x) => x.m), D0.folderOf(built[0].e.root)), { keyOfSub } = model;
      // the layout of the initial state of every tree (todo B559.10, E7: the grid has no clicks)
      const layouts = built.map((x) => window.PROOF_GRAPH_TREE.layout(x.m));
      const S = win.size(), m = 12, F = { x0: m, y0: m, x1: Math.max(m + 1, S.w - m), y1: Math.max(m + 1, S.h - m) };
      const G = R.gridFlow(layouts.map((L) => ({ W: L.W, H: L.H })), { w: F.x1 - F.x0, h: F.y1 - F.y0 });
      built.forEach((x, i) => {
        const L = layouts[i], C = G.cells[i];
        const gc = el("g", { class: "pt-zelle", transform: `translate(${C.x.toFixed(1)},${C.y})`, "data-cell": i }, world);
        // a thin line between the cells
        el("rect", { class: "pt-zelle-rand", x: 0, y: 0, width: C.w, height: C.h }, gc);
        const head = el("g", { class: "pt-kopf", "data-cell": i }, gc);
        el("rect", { x: 10, y: 4, width: C.w - 20, height: HEAD - 8, fill: "transparent" }, head);
        el("text", { class: "pt-kopf-name", x: C.w / 2, y: 20, "text-anchor": "middle" }, head).textContent = x.e.head;
        if (x.e.sub) el("text", { class: "pt-kopf-wer", x: C.w / 2, y: 34, "text-anchor": "middle" }, head).textContent = x.e.sub;
        head.addEventListener("click", (ev) => { ev.stopPropagation(); if (win.moved()) return; api.tip.hidden = true; deps.onCell({ root: x.e.root, proof: x.e.proof, rec: x.e.rec }); });
        const g = el("g", { class: "pt-baum", transform: `translate(${((C.w - L.W) / 2).toFixed(1)},${HEAD})` }, gc);
        const cell = { root: x.e.root, proof: x.e.proof, rec: x.e.rec, nodes: x.m.nodes.map((n) => n.id), model: x.m, dv: null };
        cell.dv = PT.draw(g, L, {
          colourOf: P.colourOf, dataKey: true, dataSub: keyOfSub, nameLayer: true,
          // the same node in every other tree
          onEnter: (k, ev) => {
            cells.forEach((c, j) => { if (j !== i && c.dv.nodeEls.has(k)) c.dv.light(new Set([k]), null); });
            api.tip.innerHTML = model.tipOf(k, x.m); api.tip.hidden = false; api.moveTip(ev);
          },
          onMove: (ev) => api.moveTip(ev),
          onLeave: () => { cells.forEach((c, j) => { if (j !== i) c.dv.light(null); }); api.tip.hidden = true; },
          onEdgeEnter: (a, b, ev) => {
            const html = model.edgeTipOf(a, b, x.m);
            if (!html) return;
            api.tip.innerHTML = html; api.tip.hidden = false; api.moveTip(ev);
          },
          onEdgeMove: (ev) => api.moveTip(ev),
          onEdgeLeave: () => { api.tip.hidden = true; },
          onClick: (k, ev) => { ev.stopPropagation(); },
        });
        if (window.PROOF_TREE_RECON) window.PROOF_TREE_RECON.decorate(g, L);
        cells.push(cell);
      });
      // one scale for all trees, centred in the body; a grid larger than it starts at its left and top edge
      const gw = G.W, gh = G.H, T = { k: G.k, x: (F.x0 + F.x1) / 2 - (gw * G.k) / 2, y: (F.y0 + F.y1) / 2 - (gh * G.k) / 2 };
      if (gw * G.k > F.x1 - F.x0) T.x = F.x0;
      if (gh * G.k > F.y1 - F.y0) T.y = F.y0;
      win.setT(T);
      return out;
    }
    return {
      wanted, ownerKey, prepare, render,
      models: () => cells.map((c) => c.model),
      scale: () => win.T().k,
      cells: () => cells.map((c) => ({ root: c.root, proof: c.proof, rec: c.rec, nodes: c.nodes.slice(), lit: [...c.dv.nodeEls.values()].filter((g) => g.classList.contains("an")).length })),
    };
  } };
})();
