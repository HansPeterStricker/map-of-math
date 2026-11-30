// The common model of the nodes drawn on the map and inside the area in focus (todo B164, R3; plan
// reports/2026-11-10 B164 Umbau area-zoom/plan.md, task 11; spec spec.md there, section 3 and 2.8): the register of the
// nodes drawn (registerNode, forgetNodes, findNode), the events of a node after the click rule (wireNode; the drawer of all
// nodes and their events is node-draw.js, todo B204),
// tooltips, the growth with the zoom (zoomGrowth, nodeScale), the title of a subarea and what "Show all edges"
// draws, for the arrangements Circle and Bipartite (collectShown, todo B163). Moved out of area-zoom.js.
//   State: NODE_REG (the register).
//   deps: objects of the root (api, svg, state, G, allAreas, SZ, Z, MN), names of area-util.js, area-geometry.js and
//         area-model.js, and callbacks into modules created later: contents, keyOfInside (area-interior.js), hoverEnter,
//         hoverLeave, click, zoomTarget (area-select.js), menu (area-context-menu.js, todo B487), card (root); multiOn (root: the
//         areas side by side stand, todo B102).
//   api: registerNode, forgetNodes, registered, findNode, wireNode, tipHost, zoomGrowth, nodeScale,
//        entityTip, entityTipCls, classTitle, collectShown.
// Loaded after area-model.js and before area-zoom.js.
(function () {
  "use strict";
  window.AREA_NODES = { create(deps) {
    const { G, KIND_SHORT, MN, SZ, Z, allAreas, api, cap, el, entitiesShown, entityIndex, esc, isPlacedKey, lookup, nameOf, richHtml, richText, splitMsc, starsHtml, state, subEdges, subareaName, svg, unitOf, card, contents, hoverEnter, hoverLeave, keyOfInside, click, menu, zoomTarget } = (window.AREA_DEPS || ((d) => d))(deps, "area-nodes.js");
    // The nodes drawn inside the area in focus, on the map and as method triangles, by key (todo B164, R3): one register for
    // pinning, tooltips and the test interface. item = { key, place: "focus" | "map" | "method", g, x, y, r,
    // folder, ci, src, kind, paint }; kind the kind drawn, paint its colours { fill, rim } (todo B204: the copies of the
    // neighbourhood take them from here); src is the object drawn: the index in C.P (focus), the entry of MN.items (map), the entry of MM
    // (method). x, y, g of the map follow src (they change with the view). Inside the area the first node of a key counts
    // (as the search through C.P did), on the map and among the methods the last (as the Maps MN.byKey and MM).
    // place "multi": the nodes of the areas side by side (todo B102, task B2), at their places including the offset of their
    // area; they count before the map while the view side by side stands (deps.multiOn)
    const NODE_REG = { focus: new Map(), map: new Map(), method: new Map(), multi: new Map() };
    function registerNode(key, item) {
      const R = NODE_REG[item.place];
      if ((item.place === "focus" || item.place === "multi") && R.has(key)) return;
      R.set(key, Object.assign({ key }, item));
    }
    function forgetNodes(place) { NODE_REG[place].clear(); }
    // every node registered now, [key, element] (todo B175: the nodes switched on with a kind of edges fade in)
    function registered() { return [].concat(...Object.values(NODE_REG).map((R) => [...R.values()].map((it) => [it.key, it.g]))); }
    // the node drawn for a key: a method or theory among the placed nodes (the register "method"), else inside the area in focus, else on the map; with a place
    // only there. Nodes inside count only while an area is in focus and its contents stand.
    function findNode(key, place) {
      const multiOn = !!(deps.multiOn && deps.multiOn());
      if (place) return (place !== "focus" || (Z.folder && contents())) && (place !== "multi" || multiOn) ? NODE_REG[place].get(key) || null : null;
      if (isPlacedKey(key)) return NODE_REG.method.get(key) || null;
      return (multiOn && NODE_REG.multi.get(key)) || (Z.folder && contents() && NODE_REG.focus.get(key)) || NODE_REG.map.get(key) || null;
    }
    // The drawing of a node is node-draw.js (todo B204: one drawer for all nodes). The tooltip of the page as the host of
    // NODE_DRAW.wire: shown at the mouse, moved with it, hidden.
    let tipVersion = 0;
    const tipHost = { show(html, ev) { tipVersion++; api.tip.innerHTML = html; api.tip.hidden = false; api.moveTip(ev); }, move: (ev) => api.moveTip(ev), hide() { tipVersion++; api.tip.hidden = true; } };
    function showKeyTip(key, tip, ev) {
      tipHost.show(tip(), ev);
      const version = tipVersion, before = api.tip.innerHTML;
      const loader = window.AREA_ENTITY_LOAD, pending = loader && loader.pendingKey(key);
      if (pending) loader.ensure(pending).then(() => {
        if (version === tipVersion && !api.tip.hidden && api.tip.innerHTML === before) api.tip.innerHTML = tip();
      }, () => {});
    }
    // The events of a node on the map, inside the area in focus and of a method after the click rule (todos B164,
    // B189, B192): tooltip and mouse over (preview after a pause), a click selects the node with its neighbourhood into it
    // (premises, concepts of the definition), a right click opens its context menu (todo B487), a second click after 1 s ends the selection (B479); a
    // double click enlarges (its subarea fills the free picture). The window of the proof graph opens only from the card (todo B584).
    // opts: tip() gives the html of the tooltip; click (optional) replaces the selection by a click.
    function wireNode(g, key, opts) {
      const T = { kind: "node", key };
      window.NODE_DRAW.wire(g, {
        host: tipHost, dragged: () => api.dragged(),
        enter: (ev) => { showKeyTip(key, opts.tip, ev); hoverEnter(T); }, leave: (ev) => hoverLeave(ev),
        click: opts.click || (() => click({ kind: "node", key })),
        right: (ev) => menu(T, ev),
        dbl: () => zoomTarget(T),
      });
    }
    // The full name and mathematical content of an entity (B762.2.2, B762.2.4).
    function entityTip(name, _folder, _className, kind, _importance, record) {
      return entityTipCls(name, null, kind, null, record);
    }
    function entityTipCls(name, _classTitle, kind, _importance, record) {
      const tips = window.AREA_TIP, nodeKind = window.NODE_SHAPES.KINDS[kind];
      const render = (text) => window.IDEA_TEX ? window.IDEA_TEX.html(text) : richHtml(text);
      const body = nodeKind && nodeKind.entity === "theorem" ? tips.statementOf(record, "", render)
        : tips.contentOf(record, "", render, { preferShort: true });
      const type = { theorem: "Statement", concept: "Concept", theory: "Theory" }[nodeKind && nodeKind.entity] ||
        { method: "Method", proof: "Proof" }[kind];
      return tips.entity(richHtml((record && record.name) || name), body, { type });
    }
    // Proofs and methods as nodes (user, 10 November 2026: "Wann sehe ich endlich beweise, methoden und theorien?"). Button
    // Proofs: the squares ∎ of every proof beside every statement shown, on the same arc as the proof nodes of a chosen
    // statement, shaded by the difficulty of the proof; a click opens the proof view with this proof. Button Methods:
    // a wrench for every method in its home subarea (field area; without a matching subarea at the point of its area), several
    // methods of one subarea on a small ring round its centre; the filters of importance and difficulty apply. Fixed
    // size on the screen; drawn again after every change of the view (updateMapNodes, applyChoice). Theories are not yet data.
    // Nodes and names grow slowly with the zoom (user, 10 November 2026, via the coordinator): z = s0 / scale() is the zoom
    // against the whole map, s0 the scale with which the frame of the whole map (api.frame(), without the room for the legend)
    // fits into the whole picture; the nodes by G(z) = 1 + 0.15 · ln z, at most 2 (B715), the names by F(z) = 1 + 0.5 · ln z, at
    // most 2.5, the names of the areas by A(z) = 1 + 0.8 · ln z, at most 3, the points of the areas by P(z) = 1 + 0.4 · ln z,
    // at most 2 and at most 40 px across (pointFactor of area-map-nodes.js), all 1 for z < 1 (todo B572; user,
    // 20 November 2026, S191: "Für fast alle Zoom-Stufen sind die Labels der Areas zu klein. Sie müssen für jede Zoom-Stufe in
    // dem Maße erhöht werden, wie der zusätzliche Raum es zulässt - aber natürlich auch nicht übertrieben", "Gilt auch für
    // Knoten-Labels, aber nicht ganz so stark"). The room of an area on the screen grows with z itself; A(z) ≤ z for every
    // z ≥ 1, so a name that fits its area on the whole map fits it at every zoom. One function for the map and the area in
    // focus (R3); it multiplies the sizes there
    // (NODE_SHAPES.radius times "Entities", the font times "Font size"). For concepts, statements, conjectures,
    // methods, their names and the copies of the neighbourhood; not for the points of the areas, the hexagons of the subareas,
    // the names of areas and subareas and the proof tree. The CSS variable --zgf carries F to the names of the map (.mk-name).
    // The reference s0 depends only on the state (level, layout, frame, size of the points) and the size of the picture, not on
    // the legend and not on the moment it is taken: the same address gives the same sizes, whatever the way to it (todo B237,
    // rule 9 of tests/test-basics.js in S97 and S99).
    function zoomGrowth() {
      const b = api.frame(), cw = SZ.width(), ch = SZ.height(), s = api.getView() && cw && ch ? api.scale() : 0;
      const s0 = b && b.w && cw && ch ? Math.max(b.w / cw, b.h / ch) : 0, z = s && s0 ? s0 / s : 1, L = z > 1 ? Math.log(z) : 0;
      return { g: Math.min(2, 1 + 0.15 * L), f: Math.min(2.5, 1 + 0.5 * L), a: Math.min(3, 1 + 0.8 * L), p: Math.min(2, 1 + 0.4 * L) };
    }
    // the factor of the size of a node on the screen: slider "Entities" times G(z)
    const nodeScale = () => (state.scale || 1) * zoomGrowth().g;
    const classTitle = (key) => {
      const it = findNode(key, "map");
      let n = it && it.src.cn;
      if (!n) { const f = findNode(key, "focus"), i = f ? f.src : -1; if (i >= 0 && contents().cls && contents().secs[contents().cls[i]]) n = contents().secs[contents().cls[i]].name; }
      return n && n !== "Smaller classes" ? splitMsc(n.split(String.fromCharCode(10))[0]).title.split(":")[0].trim() : subareaName(n || "");
    };
    // What "Show all edges" draws, for the arrangements Circle and Bipartite (area-arrange.js, todo B163; plan reports/B163
    // 2026-11-18 Circle und Bipartite/plan.md, task 4), for the target of AREA_SHOW_RULES.arrangeTarget: "entities" the nodes of
    // the inside of the area in focus with their edges, or the nodes of the map; "subareas" the hexagons of the subareas with
    // their bands; "areas" the points of the areas with their bands. Places and radii in pixels of the picture, with the kind,
    // colours and tooltip of the originals (they are drawn again with the one drawer of all nodes). Groups: in focus the subareas
    // in the order of their angle round the middle of the area, on the map the areas or the groups of the areas in the order of
    // the legend. Returns { what, groups: [{ key, name, colour }], nodes: [{ id, kind, imp, label, x, y, r, fill, rim, tip, group }],
    // edges: [{ a, b, kind, n }] }, null when nothing is drawn. A group of a subarea in focus or of an area on the map carries the
    // path of its region as drawn (region), for the regions gliding to their arcs (task 5).
    function collectShown(target) {
      if (!target) return null;
      // while the page is built there is no view yet: nothing to arrange (the next drawing calls sync again)
      const sr = svg.getBoundingClientRect(), V = api.getView(), s = V ? api.scale() : 0;
      if (!V || !s) return null;
      const scr = (x, y) => ({ x: (x - V.x) / s, y: (y - V.y) / s });
      const centreOf = (e) => { const b = e.getBoundingClientRect(); return { x: b.x + b.width / 2 - sr.left, y: b.y + b.height / 2 - sr.top, r: Math.max(b.width, b.height) / 2 }; };
      const label =(key) => { const L = lookup(key); return L ? String(L.e.name) : key; };
      const tipOf = (key, kind, imp) => () => { const L = lookup(key); return L ? entityTipCls(L.e.name, classTitle(key), kind, imp, L.e) : esc(key); };
      const kind = [...state.kinds][0], order = api.areaOrder ? api.areaOrder() : [];
      const areaGroups = (folders) => order.map((k) => allAreas.find((u) => u.key === k)).filter((u) => u && folders.has(u.folder.folder)).map((u) => ({ key: u.folder.folder, name: u.label, colour: u.F ? u.F.color : u.color, region: svg.querySelector(`.zoom-region[data-folder="${u.folder.folder}"] path.zoom-flaeche`) }));
      if (target === "entities" && Z.folder && contents() && contents().P) {
        const C = contents(), nodes = [], ids = new Set();
        C.P.forEach((p, i) => {
          if (C.hidden && C.hidden[i]) return;
          // in the road map view the node is drawn as a place (class rm-form of node-draw.js), which may be much larger than a node
          const g = C.nodeEls[i], sh = g && g.querySelector(".form, .rm-form"), place = !!sh && sh.classList.contains("rm-form");
          if (!sh || !sh.getClientRects().length) return;
          const key = keyOfInside(i), b = centreOf(sh), imp = (C.imp && C.imp[i]) || 0, ci = C.cls ? C.cls[i] : 0;
          if (ids.has(key)) return;
          ids.add(key);
          nodes.push({ id: key, kind: p.dk || p.kind, imp, label: label(key), x: b.x, y: b.y, r: place ? Math.min(b.r, 4 + imp) : b.r, fill: p.fill, rim: p.stroke, tip: tipOf(key, p.dk || p.kind, imp), group: String(ci) });
        });
        const edges = [], seen = new Set();
        // with "Show all edges" the edges drawn, without it every edge of the kind chosen between the nodes shown
        const all = state.show.has("edges"), kOf = (l) => (l.kind === "statement" ? "stmt" : l.kind);
        C.lines.forEach((l) => { if (all ? l.line.style.display === "none" : kOf(l) !== kind) return; const a = keyOfInside(l.a), b = keyOfInside(l.b), k = a + ">" + b; if (seen.has(k) || !ids.has(a) || !ids.has(b) || a === b) return; seen.add(k); edges.push({ a, b, kind: l.kind === "statement" ? "stmt" : l.kind, n: 1 }); });
        // the subareas by the angle of the mean place of their nodes round the middle of all nodes
        const mx = nodes.reduce((t, n) => t + n.x, 0) / (nodes.length || 1), my = nodes.reduce((t, n) => t + n.y, 0) / (nodes.length || 1), at = new Map();
        nodes.forEach((n) => { const a = at.get(n.group) || { x: 0, y: 0, k: 0 }; a.x += n.x; a.y += n.y; a.k++; at.set(n.group, a); });
        const ang = (g) => { const a = at.get(g); return Math.atan2(a.y / a.k - my, a.x / a.k - mx); };
        const groups = [...at.keys()].sort((p, q) => ang(p) - ang(q)).map((g) => { const sec = C.secs && C.secs[+g]; return { key: g, name: sec ? (sec.title || sec.name) : "", colour: sec ? sec.fill : "#9a9285", region: (C.map && C.map.regionPaths && C.map.regionPaths[+g]) || null }; });
        return { what: "entities", groups, nodes, edges };
      }
      if (target === "entities" && !Z.folder && MN.items) {
        const nodes = [], ids = new Set(), folders = new Set();
        MN.items.forEach((it) => {
          // not the nodes of the rim outside the picture (it.rim, decideRim of area-map-nodes.js)
          if (!it.vis || it.rim || ids.has(it.key) || !it.g || !it.g.isConnected) return;
          const q = scr(it.x, it.y), folder = it.A && it.A.folder;
          ids.add(it.key); folders.add(folder);
          nodes.push({ id: it.key, kind: it.dk || it.kind, imp: it.imp, label: it.name, x: q.x, y: q.y, r: it.rs || 4, fill: it.paint.fill, rim: it.paint.rim, tip: tipOf(it.key, it.dk || it.kind, it.imp), group: folder });
        });
        const edges = entityIndex().edges.filter((e) => e[2] === kind && ids.has(e[0]) && ids.has(e[1]) && e[0] !== e[1]).map(([a, b, k]) => ({ a, b, kind: k, n: 1 }));
        return { what: "entities", groups: areaGroups(folders), nodes, edges };
      }
      if (target === "subareas" && MN.subPos && MN.subPos.size) {
        const nodes = [], folders = new Set();
        MN.subPos.forEach((p, sk) => {
          const q = scr(p.x, p.y), sh = p.g && p.g.querySelector(".form"), folder = sk.split("|")[0];
          folders.add(folder);
          nodes.push({ id: sk, kind: "subarea", imp: 3, label: p.name, x: q.x, y: q.y, r: 7, fill: sh ? sh.getAttribute("fill") : "#9a9285", rim: sh ? sh.getAttribute("stroke") || sh.style.stroke : null, tip: () => `<b>${esc(p.name)}</b>`, group: folder });
        });
        const cnt = new Map();
        subEdges().forEach(([a, b, k]) => { if (k !== kind) return; const sa = MN.subKey.get(a), sb = MN.subKey.get(b); if (!sa || !sb || sa === sb) return; const kk = sa + ">" + sb; cnt.set(kk, (cnt.get(kk) || 0) + 1); });
        const edges = [];
        cnt.forEach((n, kk) => { if (n < (state.min.areas || 1)) return; const [a, b] = kk.split(">"); edges.push({ a, b, kind, n }); });
        return { what: "subareas", groups: areaGroups(folders), nodes, edges };
      }
      if (target === "areas") {
        const AL = window.AREA_LAYOUT, nodes = [];
        allAreas.forEach((u) => {
          if (!u.folder || !u.F || !u.g) return;
          const b = centreOf(u.g.querySelector(".form") || u.g);
          nodes.push({ id: u.key, kind: "area", imp: 3, label: u.label, x: b.x, y: b.y, r: Math.max(6, b.r), fill: u.F.color, rim: "#fff", tip: () => (api.areaTip ? api.areaTip(u) : `<b>${esc(u.label)}</b>`), group: u.F.key });
        });
        const ids = new Set(nodes.map((n) => n.id)), edges = [];
        G.edges.areas.forEach((e) => {
          const n = e.singles.length - (e.alt || 0);
          if (e.kind !== kind || n < (state.min.areas || 1) || !ids.has(e.from.key) || !ids.has(e.to.key)) return;
          edges.push({ a: e.from.key, b: e.to.key, kind: e.kind, n });
        });
        const groups = (AL && AL.GROUPS ? AL.GROUPS : []).filter((F) => nodes.some((n) => n.group === F.key)).map((F) => ({ key: F.key, name: F.name, colour: F.color, region: [...svg.querySelectorAll("path.karte-gruppe")].find((p) => p.dataset.group === String(F.key)) || null }));
        return { what: "areas", groups, nodes, edges };
      }
      return null;
    }
    return { registerNode, forgetNodes, registered, findNode, wireNode, tipHost, showKeyTip, entityTip, entityTipCls, zoomGrowth, nodeScale, classTitle, collectShown };
  } };
})();
