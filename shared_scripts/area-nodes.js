// The common model of the nodes drawn on the map and inside the area in focus (todo B164, R3; plan
// reports/2026-11-10 B164 Umbau area-zoom/plan.md, task 11; spec spec.md there, section 3 and 2.8): the register of the
// nodes drawn (registerNode, forgetNodes, findNode), the events of a node after the click rule (wireNode; the drawer of all
// nodes and their events is node-draw.js, todo B204),
// tooltips, the growth with the zoom (zoomGrowth, nodeScale), and the title of a subarea. Moved out of area-zoom.js.
//   State: NODE_REG (the register).
//   deps: objects of the root (api, svg, state, SZ, Z), names of area-util.js, area-geometry.js and
//         area-model.js, and callbacks into modules created later: contents (area-interior.js), hoverEnter,
//         hoverLeave, click, openTarget (area-select.js), menu (area-context-menu.js, todo B487), card (root); multiOn (root: the
//         areas side by side stand, todo B102).
//   api: registerNode, forgetNodes, registered, findNode, wireNode, tipHost, zoomGrowth, nodeScale,
//        entityTip, entityTipCls, classTitle.
// Loaded after area-model.js and before area-zoom.js.
(function () {
  "use strict";
  window.AREA_NODES = { create(deps) {
    const { KIND_SHORT, SZ, Z, api, cap, el, entitiesShown, isPlacedKey, nameOf, richHtml, richText, splitMsc, starsHtml, state, subareaName, svg, unitOf, card, contents, hoverEnter, hoverLeave, click, menu, openTarget, focusArea, MN } = (window.AREA_DEPS || ((d) => d))(deps, "area-nodes.js");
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
    // the keys registered at a place (the mountains of the area in focus, area-mountains.js, todo B993)
    const keysAt = (place) => [...NODE_REG[place].keys()];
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
    // the last single click a node took, by itself or by its name (firstWasOther): { key, t }
    const SECOND_CLICK_MS = 600;
    let nodeClick = null;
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
    // double click on a node outside the area in focus brings its area into focus, inside it opens its card (todo B1167). The window of the proof graph opens only from the card (todo B584).
    // opts: tip() gives the html of the tooltip; click (optional) replaces the selection by a click.
    // The second click of a double click belongs to the object of its first click (todo B1231; user, 14 December 2026, S539:
    // "Doppelklick auf Gebiet in der Weltkarte markiert ungewollt einen Knoten (der vielleicht nach dem ersten der zwei Klicks
    // schon reagiert, obwohl er noch nicht sichtbar ist)"): the first click marks an area, its nodes are placed anew and one may
    // then lie under the mouse. The second click of a double click never selects (NODE_DRAW.wire ignores a click with detail
    // > 1), but the double click opened the node; now it opens it only when the node took the first click itself.
    const firstWasOther = (key) => !nodeClick || nodeClick.key !== key || performance.now() - nodeClick.t > SECOND_CLICK_MS;
    // dbl of a node whose first click was on its area, not on it: the double click of that area (its focus, without the node)
    function areaDouble(key) {
      const home = ((MN && MN.subKey.get(key)) || "").split("|")[0];
      if (home && home !== Z.folder) focusArea(home);
    }
    function wireNode(g, key, opts) {
      const T = { kind: "node", key };
      window.NODE_DRAW.wire(g, {
        host: tipHost, dragged: () => api.dragged(),
        enter: (ev) => { showKeyTip(key, opts.tip, ev); hoverEnter(T); }, leave: (ev) => hoverLeave(ev),
        // the same tooltip on the name, later and without the preview (todo B1065)
        nameTip: (ev) => showKeyTip(key, opts.tip, ev),
        click: (ev) => { nodeClick = { key, t: performance.now() }; (opts.click || (() => click({ kind: "node", key })))(ev); },
        right: (ev) => menu(T, ev),
        dbl: () => { if (firstWasOther(key)) { areaDouble(key); return; } const home = ((MN && MN.subKey.get(key)) || "").split("|")[0]; if (home && home !== Z.folder) focusArea(home, T); else openTarget(T); },
      });
    }
    // The full name and mathematical content of an entity (B762.2.2, B762.2.4).
    // key (optional): the key of the node; a node drawn as a conjecture with a conditional proof gets the grey line "Assumes:
    // ‹name›, …" with the conjectures its proofs assume (AREA_DATA.conditionalKeys; todo B610.7, D5 a)
    function entityTip(name, _folder, _className, kind, _importance, record, key) {
      return entityTipCls(name, null, kind, null, record, key);
    }
    // o.extras false: without the grey line of the extra information; it stands only in the tooltips of the map (todo B1266;
    // user, 15 December 2026: "Tooltip in Infokarte und Beweisgraph ohne die Zusatzinfo … Zusatzinfo nur im Tooltip in der Weltkarte")
    function entityTipCls(name, _classTitle, kind, _importance, record, key, o = {}) {
      const tips = window.AREA_TIP, nodeKind = window.NODE_SHAPES.KINDS[kind];
      const render = (text) => window.IDEA_TEX ? window.IDEA_TEX.html(text) : richHtml(text);
      const body = nodeKind && nodeKind.entity === "theorem" ? tips.statementOf(record, "", render)
        : tips.contentOf(record, "", render, { preferShort: true });
      const type = (nodeKind && nodeKind.entity) || (kind === "method" ? "method" : "");
      const AD = kind === "conditional" && key && record && window.AREA_DATA ? window.AREA_DATA.get() : null;
      const assumed = AD ? AD.conditionalKeys(key, record).map((k) => { const L = AD.lookup(k); return L ? richHtml(L.e.name) : null; }).filter(Boolean) : [];
      // the grey line of the extra information at the end (todo B1159, AREA_EXTRAS.lineHtml); it names a proof graph, so no graph
      // sign after the name (todo B1266, replaces B1133: "Graph-Symbol nach Statement-Name im Tooltip weg, steht schon unten")
      const extras = window.AREA_EXTRAS && key && o.extras !== false ? window.AREA_EXTRAS.lineHtml(key, record, type) : "";
      return tips.entity(richHtml((record && record.name) || name), body, { credits: tips.creditsHtml(record, type), note: assumed.length ? "Assumes: " + assumed.join(", ") : "" }) + extras;
    }
    // Proofs and methods as nodes (user, 10 November 2026: "Wann sehe ich endlich beweise, methoden und theorien?"). Button
    // Proofs: the squares ∎ of every proof beside every statement shown, on the same arc as the proof nodes of a chosen
    // statement, shaded by the difficulty of the proof; a click opens the proof view with this proof. Button Methods:
    // a wrench for every method in its home subarea (field area; without a matching subarea at the point of its area), several
    // methods of one subarea on a small ring round its centre; the filters of importance and difficulty apply. Fixed
    // size on the screen; drawn again after every change of the view (updateMapNodes, applyChoice). Theories are not yet data.
    // Nodes and names grow slowly with the zoom (user, 10 November 2026, via the coordinator): z = s0 / scale() is the zoom
    // against the whole map, s0 the scale with which the frame of the whole map (api.frame(), without the room for the legend)
    // fits into the whole picture; the nodes by G(z) = 1 + 0.15 · ln z + 0.055 · (ln z)³, at most 6 (B715; the cubic term
    // since todo B1071, user, 9 December 2026, S462: "Bei hoher Zoomstufe sind die Knoten noch immer viel zu klein. Sie sollten
    // m.E. mindestens doppelten Durchmesser haben", "Besser 3x mal so gross": little change near the whole map, three times the
    // former size at z = 50; still G(z) ≤ z), the names by F(z) = 1 + 0.25 · ln z (todo B1098; user, 10 December 2026: "die Schriften wachsen per Formel zu stark"), at
    // most 2, the names of the areas by A(z) = 1 + 0.8 · ln z, at most 3, the points of the areas by P(z) = 1 + 0.4 · ln z,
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
      const s0 = b && b.w && cw && ch ? Math.max(b.w / cw, b.h / ch) : 0;
      // the one formula of the growth (NODE_ROOM.growthAt, also the levels of the table of thresholds; todo B1146)
      return window.NODE_ROOM.growthAt(s && s0 ? s0 / s : 1);
    }
    // the factor of the size of a node on the screen: slider "Entities" times G(z)
    const nodeScale = () => (state.scale || 1) * zoomGrowth().g;
    const classTitle = (key) => {
      const it = findNode(key, "map");
      let n = it && it.src.cn;
      if (!n) { const f = findNode(key, "focus"), i = f ? f.src : -1; if (i >= 0 && contents().cls && contents().secs[contents().cls[i]]) n = contents().secs[contents().cls[i]].name; }
      return n && n !== "Smaller classes" ? splitMsc(n.split(String.fromCharCode(10))[0]).title.split(":")[0].trim() : subareaName(n || "");
    };
    return { registerNode, forgetNodes, registered, keysAt, findNode, wireNode, tipHost, showKeyTip, entityTip, entityTipCls, zoomGrowth, nodeScale, classTitle };
  } };
})();
