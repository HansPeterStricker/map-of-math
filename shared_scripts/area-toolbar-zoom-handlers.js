// Toolbar of graphs/areas.html, part "zoomHandlers" (todo B150, 9 November 2026: taken out of area-graph.js and area-zoom.js; todo
// B341, finding M2 of the review B295: area-toolbar.js split at its six factories into one file each, the text of the
// factories unchanged). The change, click and input listeners of the toolbar for the nodes and the area in focus (one
// transition of area-toolbar-rules.js per switch, slider and chip of importance and difficulty), the html of the panel.
// Interface: window.AREA_TOOLBAR.zoomHandlers(deps); deps is a plain object without getters (todo B164), read once at the start
// through AREA_DEPS, which names a member without a value. The factory runs at the place where its code stood before, so
// that the order of the listeners and of the first drawings is unchanged.
//   called from area-zoom.js
//   deps: api, Z, state, applyChoice, setChoice, syncNodeBoxes; util (esc), model (edgesOf),
//         geometry (unitOf, interior, usesMap), inner (contents, labelInside), mapNodes
//         (updateMapNodes), zoom (kindsByGroup, chosenKinds, fromChosen), filters; callback focusOn
//   returns: panelHtml, setLevels(values) (importance and difficulty at once with their consequences; "Clear all" of the panel
//            Filters, todo B1131)
// Loaded after area-toolbar-common.js (window.AREA_TOOLBAR and the names shared by the parts) and before area-zoom.js and
// area-graph.js, which call the factory (list extra of tests/make-overview.js).
(function () {
  "use strict";
  const { RULES } = window.AREA_TOOLBAR.common;
  // ---- zoomHandlers: listeners of the toolbar for the nodes, panel html
  function zoomHandlers(deps) {
    const { api, Z, state, applyChoice, setChoice, syncNodeBoxes, util, model, geometry, inner, mapNodes, zoom } = (window.AREA_DEPS || ((d) => d))(deps, "area-toolbar-zoom-handlers.js");
    const { esc } = util;
    const { edgesOf } = model;
    const { unitOf, interior, usesMap } = geometry;
    const { contents, labelInside } = inner;
    const { updateMapNodes } = mapNodes;
    const { kindsByGroup, chosenKinds, fromChosen } = zoom;
    // callbacks into modules created later (area-focus.js, area-pin.js, area-tree-view.js, area-infocard.js)
    const { focusOn } = (window.AREA_DEPS || ((d) => d))(deps, "area-toolbar-zoom-handlers.js");
    // After one transition of area-toolbar-rules.js on Z (the switches and sliders of the nodes, the chips of importance and
    // difficulty): what follows from each field changed, in one place (todo B341, finding R4 of the review B295; R1).
    // also: fields whose consequences are drawn although the value stayed; live: while a slider is dragged (the address is
    // written at its end)
    const sizeChanged = () => { if (contents()) { contents().kz = null; labelInside(); } };
    const levelsChanged = () => { if (Z.folder && !Z.anim) applyChoice(); if (!Z.folder) updateMapNodes(); syncNodeBoxes(); api.update(); };
    const NODE_EFFECTS = {
      // scale is a field of state (the slider "Node size", todo B554): the nodes of the entities drawn with the new size
      scale: (live) => { sizeChanged(); if (!Z.folder) updateMapNodes(); if (!live) api.update(); },
      imp: levelsChanged,
      diff: levelsChanged,
    };
    function applyNodeFilter(r, also, live) {
      const keys = r.changed.concat((also || []).filter((k) => !r.changed.includes(k)));
      keys.forEach((k) => NODE_EFFECTS[k](!!live));
      return r;
    }
    api.controls.addEventListener("change", (ev) => {
      const t = ev.target, d = t.dataset;
      // "Show all edges" (todo B1056): one setter, then the nodes of the map or of the area in focus and the address, whose
      // writing settles the rows edges-<kind> of graphs/ACTIONS.md (they run only while the switch is on)
      if (t.id === "c-alledges") {
        RULES.setAllEdges(Z, t.checked);
        if (Z.folder) { if (contents()) applyChoice(); } else updateMapNodes();
        if (api.writeHash) api.writeHash();
        return;
      }
      // "Node size" of the tab Basic (todo B550, decision E4): both values once more at the end of the drag, nodes and names
      // with the address (the slider has set the value while it was dragged, input below)
      if (t.id === "c-size-all") { RULES.setScale(state, t.value); api.applyDisplay({ changed: ["scale"] }); NODE_EFFECTS.scale(false); syncSizeSliders(); }
    });
    // clicks on the chips inside an area: kinds of edges (data-chip) and kinds of nodes (data-zkind, data-zgroup)
    api.controls.addEventListener("click", (ev) => {
      if (!Z.folder && !api.isMap()) return;
      // the chips of the edges: area-graph.js (chooseEdgeKind, map and focus alike)
      // "Show all nodes" (todo B447): every node that passes the filters, independent of room and zoom; one setter, then the
      // nodes of the map or of the area in focus and the address; independent of a kind switched on, whose edges drawn have an
      // upper bound (EDGE_CAP, todo B630)
      const an = ev.target.closest("button[data-allnodes]");
      if (an) {
        mapNodes.setAllNodes(!Z.allNodes);
        an.classList.toggle("an", !!Z.allNodes);
        if (Z.folder) { if (contents()) applyChoice(); } else updateMapNodes();
        if (api.writeHash) api.writeHash();
        return;
      }
      // the × of the chip of a list: area-filters.js, in every state (todo B408)
      // the filter by difficulty (user, 10 November 2026: "Filter funktioniert noch nicht"; todo B697): a range narrowed from
      // both ends (RULES.diffStep)
      const ub = ev.target.closest("[data-zdiff]");
      if (ub) { applyNodeFilter(RULES.setDifficulty(Z, ub.dataset.zdiff)); return; }
      const ib = ev.target.closest("[data-zimp]");
      // a threshold (user, 7 November 2026: "Abwählen einer Importance wählt auch alle niedrigeren ab"); at least one level
      // stays chosen (setImportance of area-toolbar-rules.js)
      if (ib) { applyNodeFilter(RULES.setImportance(Z, ib.dataset.zimp)); return; }
      const nb = ev.target.closest("[data-zkind], [data-zgroup]");
      if (!nb) return;
      const KG = kindsByGroup(), on = chosenKinds(KG), d = nb.dataset;
      if (d.zkind != null) { const key = d.zkindGroup + "|" + d.zkind; if (on.has(key)) on.delete(key); else on.add(key); }
      else {
        // a group name switches all its kinds (all on: all off; otherwise: all on)
        const keys = KG[d.zgroup].map(([k]) => d.zgroup + "|" + k), all = keys.every((k) => on.has(k));
        keys.forEach((k) => (all ? on.delete(k) : on.add(k)));
      }
      // concepts and theorems are chosen independently of each other, also both off (user, 7 November 2026: "Concepte und
      // Theoreme unabhängig voneinander auswählen, keine Radiobuttons"); until then taking off the last kinds chose the
      // other group
      const r = fromChosen(on, KG);
      setChoice(null, r.kinds, r.inner);
    });
    api.controls.addEventListener("input", (ev) => {
      // the font size changes the room of the nodes on the map (after area-graph.js has taken the new value)
      // and so does the font size of the entities (todo B550)
      if (ev.target.id === "c-fontsize") { if (!Z.folder) requestAnimationFrame(updateMapNodes); return; }
      // "Node size" of the tab Basic (todo B550, decision E4): one slider and one field state.scale for the points of the
      // areas and the nodes of the entities (todo B554), the nodes at once, the points once per frame (the two sliders "Areas" and "Entities"
      // of the tab More are gone since todo B554)
      if (ev.target.id === "c-size-all") {
        if (RULES.setScale(state, ev.target.value).changed.length) {
          NODE_EFFECTS.scale(true);
          if (!sizeAllFrame) sizeAllFrame = requestAnimationFrame(() => { sizeAllFrame = 0; api.applyDisplay({ changed: ["scale"] }); });
        }
        syncSizeSliders();
      }
    });
    // the slider "Node size" shows the state: the value of the entities (todo B550, decision E4)
    let sizeAllFrame = 0;
    function syncSizeSliders() {
      const x = document.getElementById("c-size-all"), w = document.getElementById("c-size-all-wert");
      if (x && x !== document.activeElement) x.value = state.scale;
      if (w) w.textContent = (+state.scale).toFixed(1);
    }
    function panelHtml() {
      if (!Z.folder) return null;
      const u = unitOf(Z.folder), I = interior(Z.folder, Z.inner), E = edgesOf(Z.folder, Z.inner);
      const what = Z.inner === "both" ? "concepts and statements" : Z.inner === "theorems" ? "statements" : Z.inner, kinds = Z.inner === "concepts" ? "definitions" : Z.inner === "theorems" ? "proofs" : "definitions, statements and proofs";
      const rows = [...E.outside.entries()].sort((a, b) => b[1].length - a[1].length)
        .map(([ou, list]) => `<li><a href="#" data-zoom-to="${esc(ou.folder.folder)}"><i class="farbe" style="background:${ou.F.color}"></i>${esc(ou.label)}</a> <span class="meta">${list.length}</span></li>`).join("");
      return `<div class="kopf"><h2>${esc(u.name)}</h2><p class="meta">${I.nodes.length} ${what}, ${usesMap(Z.folder) ? "laid out like the map: the subareas as regions, every node with the same number of cells, at their centroid, shaded by logical depth (light: small, dark: large)" : "laid out as in the concept graph of the area with the theorems shown"}; lines are ${kinds} inside the area and edges to other areas.</p></div>` +
        (rows ? `<h3>Edges to other areas (${kinds})</h3><ul class="zoom-liste">${rows}</ul>` : "");
    }
    api.panel.addEventListener("click", (ev) => {
      const a = ev.target.closest("[data-zoom-to]");
      if (!a) return;
      ev.preventDefault();
      focusOn(a.dataset.zoomTo, true);
    });
    return { panelHtml, setLevels: (values) => applyNodeFilter(RULES.setLevels(Z, values)) };
  }
  window.AREA_TOOLBAR.zoomHandlers = zoomHandlers;
})();
