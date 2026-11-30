// The subareas of all areas on the page areas.html (todo B535, plan reports/B535 2026-11-18 Schalter Teilgebiete/plan.md,
// 5.4): the layer of the whole map with the regions of the subareas as shades (switch "Subarea regions" of the legend,
// state.subregions; user, 18 November 2026: "einen zentralen Schalter … mit dem man von der Startansicht aus die Teilgebiete
// (ohne Knoten, nur Schattierungen) anzeigt"), and the names of the subareas for the legend, the card and the path
// (classesOf, classTipOf, stepName, moved out of area-zoom.js).
//   State: built (folder -> the group drawn with its signature), hover (the subarea under the mouse on the map), the timer of
//          a changed gap. Nothing else: whether the layer shows is state.subregions.
//   The regions are drawn by the one drawer of area-class-regions.js, with the input the focus uses (areaPlaces of
//   area-geometry.js; the gap as at the view of the focus on the area, so that the borders do not jump on entering it). The
//   layer contains only paths: no node is created, state.show stays as it is.
//   deps: svg, state, Z, api, MN, G, allAreas, INTER; el, esc, cutName, richText, hexHsl, insetPoly of area-util.js; areaPlaces, areaBox,
//         classRegions, classShades, mapLayout, outlinePts, ptsD, KQ, splitMsc, subareaName, unitOf of area-geometry.js;
//         lookupAny of area-model.js; freeRect of area-view.js; roadmapOn() (the road map view is drawn); idleBuild (the
//         groups are drawn in idle time); callbacks click,
//         menu, hoverEnter, hoverLeave, zoomTarget (area-select.js, area-context-menu.js), onPoint, showRegion (area-focus.js).
//   api: sync, mark, outlines, info, rebuild, classesOf, classTipOf, stepName, isCollective; hexUnits,
//        writeHexNames (the names of the hexagons on the whole map, todo B552).
// Loaded after area-class-regions.js and before area-zoom.js.
(function () {
  "use strict";
  // the delay after the last change of the gap before the layer is built again
  const GAP_WAIT = 150;
  window.AREA_SUBAREAS = { create(deps) {
    const { svg, state, Z, api, MN, G, allAreas, INTER, el, esc, cutName, richText, hexHsl, insetPoly, areaPlaces, areaBox, classRegions, classShades, mapLayout, outlinePts, ptsD, KQ, splitMsc, subareaName, unitOf, lookupAny, freeRect, roadmapOn, idleBuild, click, menu, hoverEnter, hoverLeave, zoomTarget, onPoint, showRegion } = (window.AREA_DEPS || ((d) => d))(deps, "area-subareas.js");
    const CR = window.AREA_CLASS_REGIONS.create({ el, insetPoly, classRegions, outlinePts, ptsD, KQ });
    // ------------------------------------------------------------ names of the subareas
    // the subareas of an area (title and shade, for the legend and the card) and the tooltip of a subarea of any area, as in
    // focus: "<name> (MSC …)" / "Subarea"
    function classesOf(folder) {
      const P0 = mapLayout(folder), u = unitOf(folder);
      if (!P0 || !u || !u.F) return [];
      const sh = classShades(hexHsl(u.F.color), P0.classes.length);
      return P0.classes.map((c, ci) => { const n = c.name.includes(String.fromCharCode(10)) ? "Smaller classes" : c.name; return { title: n === "Smaller classes" ? subareaName(n) : splitMsc(n).title.split(":")[0].trim(), fill: sh[ci].fill }; });
    }
    function classTipOf(folder, ci) {
      const P0 = mapLayout(folder), c = P0 && P0.classes[ci];
      if (!c) return "";
      const multi = c.name.includes(String.fromCharCode(10)), sp = multi ? null : splitMsc(c.name);
      const title = multi ? subareaName("Smaller classes") : sp.title.split(":")[0].trim(), msc = multi ? "" : sp.code ? " (MSC " + esc(sp.code) + ")" : "";
      return `<b>${esc(title)}</b>${msc}` + window.AREA_TIP.typeLine("Subarea");
    }
    // the name of a step of the path (area-toolbar-*.js): the title, a group, an area, a subarea or a node
    function stepName(t) {
      if (t.kind === "landscape") return "The world of mathematics";
      if (t.kind === "group") { const F = ((window.AREA_LAYOUT && window.AREA_LAYOUT.GROUPS) || []).find((x) => x.key === t.key); return F ? F.name : t.key; }
      if (t.kind === "area") { const u = G.units.areas.get(t.key); return u ? u.label : t.key; }
      if (t.kind === "subarea") { const [f, ci] = t.key.split("|"); const c = classesOf(f)[+ci]; return c ? c.title : t.key; }
      const L = lookupAny(t.key);
      return L ? L.e.name : t.key;
    }
    // the sum of the subareas "Smaller classes" of an area takes no focus of its own (decision 3 of the plan)
    function isCollective(key) {
      const [f, ci] = String(key).split("|"), P0 = mapLayout(f), c = P0 && P0.classes[+ci];
      return !!c && c.name.includes(String.fromCharCode(10));
    }
    // ------------------------------------------------------------ the layer of the whole map
    const built = new Map();
    let hover = null, builds = 0, lastMs = 0, maxStep = 0, lastGap = null, gapTimer = 0;
    const idle = (fn) => (window.requestIdleCallback ? window.requestIdleCallback(fn, { timeout: 300 }) : setTimeout(fn, 30));
    // the gap between the subareas in cells, as buildMap of area-interior.js at the view the focus on the area goes to
    function gapCells(folder, AP) {
      if (!state.gap) return 0;
      const B = areaBox(folder), F = freeRect();
      const s = B ? Math.max((B.x1 - B.x0) / (0.92 * (F.x1 - F.x0)), (B.y1 - B.y0) / (0.92 * (F.y1 - F.y0))) : api.scale();
      return Math.min(0.45, ((state.gap / 10) * s) / AP.fm.k);
    }
    // in the diagram with the switch "Subarea regions"; in the road map view the landscapes show the ground of the subareas, and
    // the layer only draws their borders, with "Show borders" (todo B667; user, 23 November 2026: "Show borders in
    // Straßenkarte soll (auch) die Teilgebietsgrenzen zeigen"; fills and borders in area-roadmap.css)
    const shown = () => !!(roadmapOn() ? state.lines : state.subregions) && api.isMap() && !!MN.gc;
    function clear() {
      built.forEach((b) => b.g.remove());
      built.clear();
      hover = null;
    }
    // the group of one area drawn (again when its signature changed); returns whether it was drawn
    function buildOne(u) {
      const folder = u.folder && u.folder.folder, AP = folder && INTER[folder] && u.F ? areaPlaces(folder) : null;
      if (!AP) return false;
      const gc = gapCells(folder, AP), sig = (state.organic !== false ? "o" : "h") + "|" + gc.toFixed(3), b = built.get(folder);
      if (b && b.sig === sig && b.AP === AP && b.g.parentNode === MN.gc) return false;
      if (b) b.g.remove();
      const g = el("g", { class: "tg-flaechen", "data-folder": folder }, MN.gc);
      g.style.setProperty("--gc", u.F.color);
      const shades = classShades(AP.base, AP.P0.classes.length);
      const D = CR.draw(g, { folder, geo: AP.g, P0: AP.P0, fm: AP.fm, shades, gapCells: gc, organic: state.organic !== false, grid: false, idOf: (base) => base + "-karte-" + folder, wire: (path, ci) => wire(u, folder, path, ci) });
      built.set(folder, { sig, AP, g, D, shades });
      return true;
    }
    // what follows the groups drawn: the regions of the areas let the mouse through where subareas are drawn, the group of the
    // area in focus is hidden (the inside draws its subareas), the outlines, the small world map
    function finish(changed) {
      const on = shown();
      svg.querySelectorAll("g.zoom-regionen > .zoom-region").forEach((r) => r.classList.toggle("mit-teilflaechen", on && built.has(r.dataset.folder)));
      built.forEach((b, folder) => { b.g.style.display = folder === Z.folder ? "none" : ""; });
      outlines();
      if (changed) { builds++; api.syncLegend(); }
    }
    // The layer follows the state: off, no group; on, one group per area with a stored layout in g.karten-klassen (MN.gc of
    // area-map-nodes.js, directly above the sectors). Nothing is drawn again while the signature of a group stays (the layout
    // of the map, Smooth or Hexagonal, the gap). A changed gap is drawn GAP_WAIT ms after its last change (the slider).
    // The groups are drawn one after the other in idle time, the areas in the picture first (deps.idleBuild; fallback 1 of the
    // plan, 5.3: drawing all at once took 3.5 to 5.3 s at the first time, measure of 18 November 2026); o.idle false draws them
    // at once (the measure), o.done() is called after the last.
    let job = 0;
    function sync(o = {}) {
      job++;
      if (!shown()) { const had = built.size > 0; clear(); finish(had); return; }
      if (lastGap != null && lastGap !== state.gap && !o.now) {
        clearTimeout(gapTimer);
        clear(); finish(false);
        gapTimer = setTimeout(() => { lastGap = state.gap; sync({ now: true }); }, GAP_WAIT);
        return;
      }
      lastGap = state.gap;
      // groups of a layer that is gone (the map was built again)
      built.forEach((b, folder) => { if (b.g.parentNode !== MN.gc) { b.g.remove(); built.delete(folder); } });
      const t0 = performance.now(), todo = allAreas.filter((u) => u && u.folder);
      maxStep = 0;
      if (!(o.idle != null ? o.idle : idleBuild)) {
        let changed = false;
        todo.forEach((u) => { if (buildOne(u)) changed = true; });
        if (changed) lastMs = maxStep = performance.now() - t0;
        finish(changed);
        return;
      }
      const mine = job, V = api.getView(), inView = (u) => u.x >= V.x && u.x <= V.x + V.w && u.y >= V.y && u.y <= V.y + V.h;
      const queue = todo.filter(inView).concat(todo.filter((u) => !inView(u)));
      let changed = false;
      const step = () => {
        if (mine !== job || !shown()) return;
        const t1 = performance.now();
        while (queue.length && performance.now() - t1 < 12) { if (buildOne(queue.shift())) changed = true; }
        maxStep = Math.max(maxStep, performance.now() - t1);
        if (queue.length) { finish(false); idle(step); return; }
        if (changed) lastMs = performance.now() - t0;
        finish(changed);
        if (o.done) o.done();
      };
      step();
    }
    // the closed outlines of the subarea selected and of the one under the mouse, each in the group of its area
    function outlines() {
      const S = state.selection, sel = S && S.kind === "subarea" ? S.key : null;
      built.forEach((b, folder) => {
        const ci = (key) => (key && String(key).split("|")[0] === folder ? +String(key).split("|")[1] : null);
        const marks = [[ci(sel), "gewaehlt"], [ci(hover), "zeige"]];
        if (!b.lit && marks.every((m) => m[0] == null)) return;
        b.lit = marks.some((m) => m[0] != null);
        b.D.outlines(marks);
      });
    }
    // The mouse on the region of a subarea on the map after the click rule, as on its region in focus (area-interior.js):
    // hovering lights its outline and shows its tooltip, a click selects it, a right click opens its context menu, a double
    // click enlarges it. On the point of its area the area holds, as on the region of the area (onPoint of area-focus.js,
    // todo B478): the preview of its bands, a click with the bands.
    function wire(u, folder, path, ci) {
      const T = { kind: "subarea", key: folder + "|" + ci }, A = { kind: "area", key: u.key };
      let over = false;
      const tipSub = (ev) => { api.tip.innerHTML = classTipOf(folder, ci); api.tip.hidden = false; api.moveTip(ev); };
      const point = (ev) => {
        const on = Z.folder !== folder && onPoint(u, ev);
        if (on === over) return;
        over = on;
        if (on) { hover = null; outlines(); api.tip.hidden = true; showRegion(u, true); api.tipSoon(() => api.areaTip(u), ev); hoverEnter(Object.assign({ bands: true }, A), { over: true }); }
        else { showRegion(u, false); api.tipOff(); hoverLeave(ev); hover = T.key; outlines(); tipSub(ev); window.AREA_LEGEND.hoverRow(folder, ci, true); }
      };
      const target = () => (over ? Object.assign({ bands: true }, A) : T);
      path.addEventListener("mouseenter", (ev) => { if (Z.anim) return; hover = T.key; outlines(); tipSub(ev); window.AREA_LEGEND.hoverRow(folder, ci, true); point(ev); });
      path.addEventListener("mousemove", (ev) => { if (over) api.tipMove(ev); else api.moveTip(ev); point(ev); });
      path.addEventListener("mouseleave", (ev) => { if (hover === T.key) hover = null; outlines(); api.tip.hidden = true; window.AREA_LEGEND.hoverRow(folder, ci, false); if (over) { over = false; showRegion(u, false); api.tipOff(); hoverLeave(ev); } });
      path.addEventListener("click", (ev) => { ev.stopPropagation(); if (api.dragged() || Z.anim || ev.detail > 1) return; click(target()); });
      path.addEventListener("contextmenu", (ev) => { ev.preventDefault(); ev.stopPropagation(); if (api.dragged() || Z.anim) return; menu(target(), ev); });
      path.addEventListener("dblclick", (ev) => { ev.stopPropagation(); if (api.dragged() || Z.anim) return; api.tip.hidden = true; zoomTarget(over ? A : T); });
    }
    // for tests and the measure: the folders drawn, the number of regions, the time of the last drawing and the length of the
    // text of the layer
    function info() {
      let regions = 0, chars = 0;
      built.forEach((b) => { regions += b.D.regionPaths.length; chars += b.g.outerHTML.length; });
      return { on: shown(), folders: [...built.keys()], regions, chars, ms: lastMs, maxStep, builds, hover, idle: !!idleBuild };
    }
    // the layer drawn anew from nothing (the measure of tests/measure-subarea-map.js); o as for sync
    function rebuild(o) { clear(); sync(Object.assign({ now: true, idle: false }, o || {})); return lastMs; }
    // after a change of the focus (updateMapNodes of area-map-nodes.js): the group of the area in focus hidden
    function mark() { if (built.size) finish(false); }
    // ------------------------------------------------------------ names of the hexagons on the whole map (todo B552)
    // The button "Subareas" of the row "Nodes" shows the hexagons of the subareas (MN.subPos of area-map-nodes.js) with as
    // many names as have room (user, 19 November 2026: "Node [Subareas] zeigt auch Flächen und by default Labels (soviele wie
    // Platz haben)"). The hexagons are candidates of the one decision of nodes and names of the map (NODE_DRAW.placeNodes in
    // updateMapNodes, R3): always shown, a name only with "Show labels" of the section "Subareas" (state.classNames).
    // hexUnits: the candidates in the view V (map units, margin m), at their places on the screen (ctm), radius r in px. Beside
    // the hexagons only Theories may be shown (with the kind "analogy", todo B566, E7); the hexagons keep their names and room
    function hexUnits(V, m, ctm, r) {
      if (!state.show.has("subareas") || Z.folder || !MN.subPos) return [];
      const out = [];
      MN.subPos.forEach((P, sk) => {
        if (!(P.x > V.x - m && P.x < V.x + V.w + m && P.y > V.y - m && P.y < V.y + V.h + m)) return;
        const q = new DOMPoint(P.x, P.y).matrixTransform(ctm);
        out.push({ hx: P, key: sk, id: "sub|" + sk, x: q.x, y: q.y, r, kind: "subarea", imp: 3, ord: 3e6 + out.length, always: true, obstacle: true, linkable: false, named: !!state.classNames, label: P.name, labelShort: cutName(P.name, 30) });
      });
      return out;
    }
    // the names written at the places of the decision (room: key "sub|<folder>|<i>" → { place, short }; s: units per px of the
    // map, the name in a group scaled to pixels inside the hexagon); a hexagon without a place keeps its name hidden
    function writeHexNames(room, s) {
      if (!MN.subPos) return;
      MN.subPos.forEach((P, sk) => {
        const got = room && room.get("sub|" + sk), pl = got && got.place;
        if (!pl) { if (P.text) P.text.style.visibility = "hidden"; return; }
        if (!P.text) { P.tn = el("g", { class: "tg-name-g" }, P.g); P.text = window.NODE_DRAW.nodeName(P.tn, "", { cls: "tg-name", node: P.g }); }
        P.tn.setAttribute("transform", `scale(${s.toFixed(5)})`);
        const nm = got.short ? cutName(P.name, 30) : P.name;
        if (P.shownName !== nm) { richText(P.text, nm); P.shownName = nm; }
        P.text.setAttribute("x", pl[0]); P.text.setAttribute("y", pl[1]); P.text.setAttribute("text-anchor", pl[2]); P.text.style.visibility = "";
      });
    }
    return { sync, mark, outlines, info, rebuild, classesOf, classTipOf, stepName, isCollective, hexUnits, writeHexNames };
  } };
})();
