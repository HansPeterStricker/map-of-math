// Two to five areas side by side on the page areas.html (todo B102; spec and plan in
// reports/B102 B165 B180 2026-11-11 Mehrfachauswahl/, part B). The switch "Select several" of the legend (area-multi.js, list
// "areas") with two to five areas checked (MAX of area-multi-rules.js) shows each of them as in focus, with its subareas and nodes at the places of the
// stored layout (the inside of area-interior.js, one instance per area), the areas moved rim to rim (packAreas of
// area-multi-layout.js), keeping their places relative to each other on the map; areas that lie against each other on the map
// stay together as one group (todo B280); the other areas fade out. The view side by side
// is no focus (Z.folder stays null); the switch turned off brings back the view one came from.
//   State: S = null or { folders, inst: Map(folder → { inner, g, ground, geo, off: { dx, dy } }), groups, origin, layer, sig, built,
//          jobs: Map(folder → the last job of its inside for the one decision of nodes and names, room), batch };
//          the layer holds first the grounds of all areas (g.multi-grund: the ground and the regions of the subareas with their
//          outlines), then the insides (g.multi-gebiet: edges, names, nodes, the name of the area), then the edges between the
//          areas, so that no ground, region or outline of one area lies over the names and nodes of another (todo B281); changed
//          only by sync (from the state of area-multi.js), end, afterDraw and refresh.
//   deps: api, svg, Z, multi (AREA_MULTI), util (el, pArea, pCentroid), makeInterior(over) (an inside with
//         the deps of the area in focus and the overrides), geoFor, outlinePts, folderOf(prefix), unitOf,
//         freeRect, animate, IK, focusOn, setFocusSub, updateMapNodes, selected, restoreSelection, card, setCard (for the view one
//         came from, origin and setOrigin below), zoomOut, forgetNodes, drawExtraNodes, redrawSelection, layerOrder,
//         selClassOf(folder), click, unselect, openTarget, chooseSig() (the choice of the chips), edgeColour, edgesOn (area-model.js),
//         outlinePaths(geo, parent, cls) (the ground and outline as in focus, area-focus.js).
//   api: sync, open, end, folders, offsets, view (the view on all chosen areas as when opened, todo B225), zones, has, refresh,
//        onView, afterDraw, info; origin() and setOrigin(o), the setting origin of graphs/ACTIONS.md (todo B558, plan T7).
// Loaded after area-multi-layout.js and before area-zoom.js.
(function () {
  "use strict";
  window.AREA_MULTI_AREAS = { create(deps) {
    const { api, svg, Z, multi, util, makeInterior, geoFor, outlinePts, folderOf, unitOf, freeRect, animate, IK, focusOn, setFocusSub, updateMapNodes, selected, restoreSelection, card, setCard, zoomOut, forgetNodes, drawExtraNodes, redrawSelection, layerOrder, selClassOf, click, unselect, openTarget, chooseSig, edgeColour, edgesOn, outlinePaths } = (window.AREA_DEPS || ((d) => d))(deps, "area-multi-areas.js");
    const { el, pArea, pCentroid, edgeCurve, edgePath, inSel } = util;
    const L = window.AREA_MULTI_LAYOUT;
    const MOVE_MS = 600, SHARE = 0.85;
    let S = null;
    const open = () => !!S;
    // The setting origin of graphs/ACTIONS.md (todo B558, plan T7): the view one comes from (the focus, the subarea in focus,
    // the view, the card with its tabs, the selection; the legend follows from them, todo B246) as plain data, "none" without
    // focus, card and selection. The row side-by-side sets it to "none" when the areas side by side open and gives it back when
    // they close, unless the user has selected something or entered an area in between.
    function origin() {
      const o = { folder: Z.folder || null, sub: Z.sub == null ? null : Z.sub, view: Object.assign({}, api.getView()), card: card() ? Object.assign({}, card(), { tabs: (card().tabs || []).slice() }) : null, selection: selected() ? Object.assign({}, selected()) : null };
      return o.folder || o.card || o.selection ? JSON.parse(JSON.stringify(o)) : "none";
    }
    function setOrigin(o) {
      if (!o || o === "none") {
        unselect({ restoreProofView: false });
        if (card()) { setCard(null); IK.renderCard(); }
        if (Z.folder) zoomOut(false, true);
        const h = api.home && api.home();
        if (h) api.setView(h);
        return;
      }
      if (o.folder !== Z.folder) {
        if (o.folder) focusOn(o.folder, false, true); else zoomOut(false);
      }
      // the subarea in focus one came from (todo B535)
      if (o.folder && setFocusSub) setFocusSub(o.sub == null ? null : o.sub);
      if (o.view) api.setView(o.view);
      setCard(o.card || null);
      IK.renderCard();
      if (!Z.folder) updateMapNodes();
      // the selection of before, drawn again (the same picture: nothing below it changed)
      restoreSelection(o.selection || null);
      api.update();
    }
    // the folders wanted by the state of the multiple selection, or null
    function wanted() {
      const M = multi.state();
      if (!M || M.list !== "areas" || !multi.isOpen()) return null;
      return M.keys.map(folderOf).filter(Boolean);
    }
    // the view side by side derived from the state of area-multi.js (R1): opened, changed or closed with the way back
    // the map and the free picture must stand (a fresh load of the address): until then sync waits, at most about 10 s
    let tries = 0;
    const ready = () => { if (!api.isMap() || Z.anim) return false; const F = freeRect(), v = api.getView(); return F.x1 - F.x0 > 0 && F.y1 - F.y0 > 0 && !!v && v.w > 0 && v.h > 0; };
    // o.instant: without the move (a fresh load of the address: the page may still be drawn again meanwhile)
    let instant = false;
    function sync(o) {
      if (o && o.instant) instant = true;
      const want = wanted();
      if (want && !ready() && tries++ < 600) { requestAnimationFrame(sync); return; }
      tries = 0;
      const mode = instant ? "jump" : "move";
      instant = false;
      if (!want) { if (S) close(true); return; }
      if (!S) start(want, mode);
      else if (want.join(",") !== S.folders.join(",")) build(want, mode);
      else return;
      api.syncLegend();
    }
    function start(folders, mode) {
      // the row side-by-side of graphs/ACTIONS.md keeps the view one comes from and ends focus, card and selection, before
      // anything changes (todo B558); the focus ends without any move of the view (plan, decision 11)
      api.writeHash();
      if (Z.folder) zoomOut(false);
      S = { folders: [], inst: new Map(), layer: null, sig: chooseSig() };
      svg.classList.add("multi-an");
      build(folders, mode);
    }
    // the layer of the areas side by side, below the bands, the proofs and methods and the neighbourhood of a node
    function ensureLayer() {
      if (S.layer && S.layer.isConnected) return S.layer;
      S.layer = el("g", { class: "multi-ebene" });
      svg.insertBefore(S.layer, svg.querySelector(":scope > g.kanten"));
      return S.layer;
    }
    // the shapes of the folders on the map, their offsets side by side (gap: 8 % of the smallest square root of their areas;
    // user, 12 November 2026: "etwas größerer Abstand"); areas whose outlines along the cells share an edge stay together as
    // on the map (todo B280; user, 13 November 2026: "nicht trennen, sondern beisammen lassen")
    function layout(folders) {
      const shapes = folders.map((f) => { const geo = geoFor(f), poly = outlinePts(geo); return { key: f, geo, poly, hex: geo.hexPoly, loops: geo.hexLoops, c: pCentroid(poly) }; });
      const gap = 0.08 * Math.min(...shapes.map((s) => Math.sqrt(Math.abs(pArea(s.poly)))));
      return { shapes, gap, groups: L.groupsOf(shapes), offsets: L.packAreas(shapes, gap) };
    }
    // mode: "move" (the areas glide together and the view follows), "jump" (at once, the view on them), "keep" (at once,
    // the view stays: a new group of nodes, the page drawn again)
    function build(folders, mode) {
      const animated = mode === "move";
      const from = new Map([...S.inst].map(([f, I]) => [f, Object.assign({}, I.off)]));
      S.inst.forEach((I) => { I.inner.clearInterior(); I.g.remove(); I.ground.remove(); });
      S.inst = new Map();
      S.jobs = new Map();
      forgetNodes("multi");
      S.folders = folders.slice();
      // the legend from the new state (legendView, todo B246: the areas side by side are targets, bold, their groups open)
      // before the layout, because the width of the legend decides the free picture
      api.syncLegend();
      const layer = ensureLayer(), { shapes, gap, groups, offsets } = layout(folders);
      S.gap = gap;
      S.groups = groups;
      shapes.forEach((sh) => {
        const f = sh.key, u = unitOf(f), off = Object.assign({ dx: 0, dy: 0 }, animated ? from.get(f) : offsets.get(f));
        // the ground of the area before the insides of all areas, the inside after the grounds of all (todo B281)
        const ground = el("g", { class: "multi-grund", "data-folder": f });
        layer.insertBefore(ground, layer.querySelector(":scope > g.multi-gebiet, :scope > g.multi-kanten"));
        const g = el("g", { class: "multi-gebiet", "data-folder": f }, layer);
        // the ground of the area (as the outline of the area in focus), a click on it ends the selection, a double click
        // enlarges the area (plan, decision 13)
        const bg = outlinePaths(sh.geo, ground, "multi-flaeche", {});
        const T = { kind: "area", key: u.key };
        // a Ctrl-click (Cmd on the Mac) takes the area out of the areas side by side (todo B463, the rule of click in area-select.js)
        bg.addEventListener("click", (ev) => { ev.stopPropagation(); if (api.dragged()) return; if (ev.ctrlKey || ev.metaKey) click(T); else unselect(); });
        bg.addEventListener("dblclick", (ev) => { ev.stopPropagation(); if (!api.dragged()) openTarget(T); });
        const skip = new Set(folders.filter((x) => x !== f));
        const I = { g, ground, geo: sh.geo, off, poly: sh.poly, inner: null };
        moveTo(I);
        I.inner = makeInterior({
          zone: () => ({ folder: f, geo: sh.geo, skip, dx: I.off.dx, dy: I.off.dy }), host: g, ground, place: "multi",
          removeInterior: () => { if (I.inner) I.inner.clearInterior(); },
          selClass: () => selClassOf(f),
          room: (job) => room(f, job),
        });
        I.inner.buildInterior();
        // no point of the area side by side (user, 12 November 2026: "Area Knoten weg"), only its name above the area; below
        // it when the place above lies in another area of its group and the place below does not (todo B280)
        const ys = sh.poly.map((p) => p.y), xs = sh.poly.map((p) => p.x), cx = (Math.min(...xs) + Math.max(...xs)) / 2;
        I.name = el("text", { class: "multi-name", x: cx.toFixed(2), "text-anchor": "middle" }, g);
        I.name.textContent = u.label;
        I.top = Math.min(...ys);
        I.bottom = Math.max(...ys);
        const mates = shapes.filter((o) => o.key !== f && groups.some((G) => G.includes(f) && G.includes(o.key))).map((o) => o.poly);
        const eps = 1e-3 * (I.bottom - I.top), inMate = (y) => mates.some((P) => L.pointIn({ x: cx, y }, P));
        I.below = inMate(I.top - eps) && !inMate(I.bottom + eps);
        nameSize(I);
        S.inst.set(f, I);
      });
      S.sig = chooseSig();
      const to = offsets, done = () => { S && settle(); };
      const target = viewOf(shapes, to);
      const move = (e) => S && S.inst.forEach((I, f) => {
        const a = from.get(f) || { dx: 0, dy: 0 }, b = to.get(f);
        I.off = { dx: a.dx + (b.dx - a.dx) * e, dy: a.dy + (b.dy - a.dy) * e };
        moveTo(I);
      });
      if (animated && target) animate(target, move, done, MOVE_MS);
      else { S.inst.forEach((I, f) => { I.off = Object.assign({}, to.get(f)); moveTo(I); }); if (target && mode === "jump") api.setView(target); done(); }
      layerOrder();
    }
    // The one decision of the nodes and names of all areas side by side (todo B463, S167; user, 17 November 2026: "Label
    // überlagern sich gegenseitig - big mess"; R3): every inside gives its job (the candidates of the table, the units of the
    // picture and its methods of placeInside of area-interior.js, the options and apply); the candidates of all areas make one
    // table of thresholds (area-map-room.js, todo B1146), and every inside writes its part of the result. A job of one area alone (a mark left, a choice
    // changed) asks the other insides for their current jobs first; in a loop over all insides (S.batch) the jobs are only
    // gathered and decided once at its end (together).
    // the table of all areas side by side; a level done draws the insides again
    let lastZ = 1;
    const ROOM = window.AREA_MAP_ROOM.create({ svg, zoom: () => lastZ, redraw: () => { if (S) together(() => S.inst.forEach((I) => I.inner.markInside())); } });
    function room(f, job) {
      if (!S) return;
      S.jobs.set(f, job);
      if (S.batch) return;
      together(() => S.inst.forEach((I, g) => { if (g !== f) I.inner.markInside(); }));
    }
    function together(fn) {
      if (!S) return;
      const was = S.batch;
      S.batch = true;
      try { fn(); } finally { S.batch = was; }
      if (was || !S) return;
      const jobs = S.folders.map((f) => S.jobs.get(f)).filter(Boolean);
      if (!jobs.length) return;
      // the options are the same for every inside (frame, font, links of all areas) except the ends of "Show all edges"
      const all = jobs.flatMap((j) => j.all), ends = new Set(jobs.flatMap((j) => (j.opts.ends ? [...j.opts.ends] : [])));
      lastZ = jobs[0].opts.GR.z;
      const got = ROOM.decide({ all, units: jobs.flatMap((j) => j.units), extra: jobs.flatMap((j) => j.extra), opts: Object.assign({}, jobs[0].opts, { ends: ends.size ? ends : null }) });
      jobs.forEach((j) => j.apply(got, []));
    }
    // the ground and the inside of an area at its offset I.off
    function moveTo(I) {
      const t = `translate(${I.off.dx.toFixed(3)},${I.off.dy.toFixed(3)})`;
      I.g.setAttribute("transform", t);
      I.ground.setAttribute("transform", t);
    }
    // the name of an area: 15 px on the screen, just above its outline (or just below it, I.below)
    function nameSize(I) {
      const s = api.scale();
      I.name.style.fontSize = (15 * s).toFixed(4) + "px";
      I.name.style.strokeWidth = (4 * s).toFixed(4) + "px";
      I.name.setAttribute("y", (I.below ? I.bottom + 18 * s : I.top - 6 * s).toFixed(3));
    }
    // the view on the outline of all chosen areas after the move: SHARE of the free picture, as the double click
    function viewOf(shapes, offsets) {
      const pts = shapes.flatMap((s) => { const o = offsets.get(s.key); return s.poly.map((p) => ({ x: p.x + o.dx, y: p.y + o.dy })); });
      if (!pts.length) return null;
      const B = { x0: Math.min(...pts.map((p) => p.x)), x1: Math.max(...pts.map((p) => p.x)), y0: Math.min(...pts.map((p) => p.y)), y1: Math.max(...pts.map((p) => p.y)) };
      const F = freeRect(), sc = Math.max((B.x1 - B.x0) / (SHARE * (F.x1 - F.x0)), (B.y1 - B.y0) / (SHARE * (F.y1 - F.y0)));
      if (!(sc > 0 && isFinite(sc))) return null;
      const fx = (F.x0 + F.x1) / 2, fy = (F.y0 + F.y1) / 2, cx = (B.x0 + B.x1) / 2, cy = (B.y0 + B.y1) / 2;
      return { x: cx - fx * sc, y: cy - fy * sc, w: F.cw * sc, h: F.ch * sc };
    }
    // the areas stand: their nodes at the places with the offsets, names, edges between them, proofs and methods, bands
    function settle() {
      together(() => S.inst.forEach((I) => { I.inner.registerAll(); I.inner.applyShown(); nameSize(I); }));
      drawCross();
      drawExtraNodes();
      api.drawControls();
      api.update();
      redrawSelection();
      layerOrder();
    }
    // The edges between the areas side by side (task B4): from the edges of each inside to other areas (E.outside of edgesOf)
    // those whose other end lies in another area shown, each once (from the end that is used, e.out); curved as every edge
    // between nodes (edgeCurve), in the colour of its kind, drawn by the rule of the edges inside (the kind chosen, "Show all
    // edges" or the test switch "All edges"); whether both ends show decides area-edge-ends.js (todo B233). Above the areas,
    // below the bands; drawn again with the view.
    function drawCross() {
      if (!S || !S.layer) return;
      if (S.gCross) S.gCross.remove();
      S.gCross = el("g", { class: "multi-kanten" }, S.layer);
      const at = new Map();
      S.inst.forEach((I) => { const C = I.inner.contents(); if (C) C.P.forEach((p, i) => at.set(I.inner.keyOfInside(i), { I, i })); });
      const kz = (C, p) => p.r * (C.kz || 1) * (p.m || 1);
      S.inst.forEach((I) => {
        const C = I.inner.contents();
        if (!C || !C.E) return;
        C.E.outside.forEach((list, ou) => {
          if (!ou.folder || !S.inst.has(ou.folder.folder)) return;
          list.forEach((e) => {
            if (!e.out) return;
            const t = at.get(e.other.type + "|" + e.other.f.prefix + ":" + e.other.id);
            if (!t) return;
            const shown = inSel(Z.edges, e.kind) && edgesOn();
            if (!shown) return;
            const Ct = t.I.inner.contents(), p = C.P[e.node], q = Ct.P[t.i];
            const A = { x: p.x + I.off.dx, y: p.y + I.off.dy }, B = { x: q.x + t.I.off.dx, y: q.y + t.I.off.dy };
            const edge = window.AREA_EDGE_ENDS.link(edgePath(S.gCross, edgeCurve(A, B, kz(C, p), kz(Ct, q), e.kind).d, { kind: e.kind, cls: "zoom-kante multi-kante " + e.kind, colour: "style" }), C.nodeEls[e.node], Ct.nodeEls[t.i]);
            const tips = window.AREA_TIP;
            tips.wireEdge(edge, () => tips.mapEdge(e.kind, p.n[6], q.n[6]), api);
          });
        });
      });
    }
    // the view side by side removed; the view one came from comes back by the end of the row side-by-side (the switch), unless
    // the user entered an area or selected something (end)
    function close() {
      S.inst.forEach((I) => { I.inner.clearInterior(); });
      if (S.layer) S.layer.remove();
      S = null;
      forgetNodes("multi");
      svg.classList.remove("multi-an");
      drawExtraNodes();
      api.drawControls();
      api.update();
      redrawSelection();
    }
    // ended without the way back (a double click enlarges, a link of the card or a hit of the search into an area not chosen;
    // plan, decision 13; spec 8.1): the view side by side and the switch of the legend go
    function end() {
      const M = multi.state();
      if (S) close(false);
      if (M && M.list === "areas") multi.close();
    }
    // a new choice of the chips: the insides drawn again (another group of nodes) or only what they show
    function refresh() {
      if (!S) return;
      const sig = chooseSig();
      if (sig === S.sig) return;
      const rebuild = sig.split("|")[0] !== S.sig.split("|")[0];
      S.sig = sig;
      if (rebuild) { build(S.folders, "keep"); return; }
      together(() => S.inst.forEach((I) => I.inner.applyShown()));
      drawCross();
      drawExtraNodes();
    }
    // a new view: the names and edges to other areas placed again (their size is fixed on the screen)
    let pending = false;
    function onView() {
      if (!S || Z.anim) return;
      S.inst.forEach((I) => I.inner.sizeInside());
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        if (!S || Z.anim) return;
        together(() => S.inst.forEach((I) => { I.inner.placeOutside(); I.inner.markInside(); nameSize(I); }));
        drawCross();
      });
    }
    // the page drawn again (its svg is new): the areas again at their places, without a move
    function afterDraw() {
      if (!S) return;
      S.layer = null;
      S.inst.forEach((I) => I.inner.forgetInterior());
      S.inst = new Map();
      svg.classList.add("multi-an");
      build(S.folders, "keep");
    }
    const zones = () => (S ? [...S.inst].map(([folder, I]) => ({ folder, C: I.inner.contents(), key: I.inner.keyOfInside, importance: I.inner.importanceLevels, dx: I.off.dx, dy: I.off.dy, inner: I.inner, poly: I.poly })) : null);
    const has = (folder) => !!S && S.folders.includes(folder);
    const offsets = () => new Map(S ? [...S.inst].map(([f, I]) => [f, Object.assign({}, I.off)]) : []);
    // the view on all chosen areas at their places side by side, as when the view opened (the zoom button of the goal, todo B225)
    const view = () => (S ? viewOf([...S.inst].map(([key, I]) => ({ key, poly: I.poly })), offsets()) : null);
    // for tests: the folders, offsets, nodes drawn per folder, the areas faded out, the gap, the groups kept together (B280)
    function info() {
      if (!S) return null;
      const nodes = {}, offs = {};
      S.inst.forEach((I, f) => { const C = I.inner.contents(); nodes[f] = C ? C.P.filter((p, i) => !(C.hidden && C.hidden[i])).length : 0; offs[f] = Object.assign({}, I.off); });
      const all = [...svg.querySelectorAll(":scope > g.zoom-regionen .zoom-region")].length;
      const shownEl = (e) => { for (let x = e; x && x !== svg; x = x.parentNode) if (x.style && x.style.display === "none") return false; return true; };
      const stubs = [...S.layer.querySelectorAll(".zoom-aussen-kante.stummel")].filter(shownEl).length, bands = svg.querySelectorAll(":scope > g.kanten .band").length;
      return { folders: S.folders.slice(), groups: (S.groups || []).map((g) => g.slice()), offsets: offs, nodes, hiddenAreas: Math.max(0, all - S.folders.length), gap: S.gap, crossEdges: S.gCross ? [...S.gCross.children].filter((x) => !x.classList.contains("edge-end-hidden")).length : 0, stubs, bands, polys: Object.fromEntries([...S.inst].map(([f, I]) => [f, I.poly.map((p) => ({ x: p.x + I.off.dx, y: p.y + I.off.dy }))])) };
    }
    return { origin, setOrigin, sync, open, end, folders: () => (S ? S.folders.slice() : []), offsets, view, zones, has, refresh, onView, afterDraw, info };
  } };
})();
