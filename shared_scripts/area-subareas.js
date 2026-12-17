// The subareas of all areas on the page areas.html (todo B535, plan reports/B535 2026-11-18 Schalter Teilgebiete/plan.md,
// 5.4): the layer of the whole map with the regions of the subareas as shades (switch "Subarea regions" of the legend,
// state.subregions; user, 18 November 2026: "einen zentralen Schalter … mit dem man von der Startansicht aus die Teilgebiete
// (ohne Knoten, nur Schattierungen) anzeigt"), and the names of the subareas for the legend, the card and the path
// (classesOf, classTipOf, moved out of area-zoom.js).
//   State: built (folder -> the group drawn with its signature), the timer of
//          a changed gap. Nothing else: whether the layer shows is state.subregions.
//   The regions are drawn by the one drawer of area-class-regions.js, with the input the focus uses (areaPlaces of
//   area-geometry.js; the gap as at the view of the focus on the area, so that the borders do not jump on entering it). The
//   layer contains only paths: no node is created, state.show stays as it is.
//   deps: svg, state, Z, api, MN, G, allAreas, INTER; el, esc, cutName, richText, hexHsl, insetPoly of area-util.js; areaPlaces, areaBox,
//         classRegions, classShades, mapLayout, outlinePts, smallD, ptsD, KQ, splitMsc, subareaName, unitOf of area-geometry.js;
//         lookupAny of area-model.js; freeRect of area-view.js; roadmapOn() (the road map view is drawn); idleBuild (the
//         groups are drawn in idle time); placeAgain() (the names of the map placed again, updateMapNodes); callbacks click,
//         menu, hoverEnter, hoverLeave, openTarget (area-select.js, area-context-menu.js), onPoint (area-focus.js).
//   api: sync, mark, outlines, info, rebuild, classesOf, classTipOf, classMscOf, isCollective; hexUnits,
//        writeHexNames (the names of the hexagons on the whole map, todo B552), placeNamesInside (the names of the subareas
//        alone, inside their regions, todo B1141).
// Loaded after area-class-regions.js and before area-zoom.js.
(function () {
  "use strict";
  // the delay after the last change of the gap before the layer is built again
  const GAP_WAIT = 150;
  window.AREA_SUBAREAS = { create(deps) {
    const { svg, state, Z, api, MN, G, allAreas, INTER, el, esc, cutName, richText, hexHsl, insetPoly, areaPlaces, areaBox, classRegions, classShades, mapLayout, outlinePts, smallD, ptsD, KQ, splitMsc, subareaName, unitOf, freeRect, roadmapOn, idleBuild, placeAgain, click, menu, hoverEnter, hoverLeave, openTarget, onPoint, focusArea } = (window.AREA_DEPS || ((d) => d))(deps, "area-subareas.js");
    const CR = window.AREA_CLASS_REGIONS.create({ el, insetPoly, classRegions, outlinePts, ptsD, KQ });
    // ------------------------------------------------------------ names of the subareas
    // the subareas of an area (title and shade, for the legend and the card) and the tooltip of a subarea of any area, as in
    // focus: "<name> (MSC …)" / "Subarea"
    function classesOf(folder) {
      const P0 = mapLayout(folder), u = unitOf(folder);
      if (!P0 || !u || !u.F) return [];
      const sh = landShades(folder, P0, classShades(folder, P0));
      return P0.classes.map((c, ci) => { const n = c.name.includes(String.fromCharCode(10)) ? "Smaller classes" : c.name; return { title: n === "Smaller classes" ? subareaName(n) : splitMsc(n).title.split(":")[0].trim(), fill: sh[ci].tone || sh[ci].fill }; });
    }
    function classTipOf(folder, ci) {
      const P0 = mapLayout(folder), c = P0 && P0.classes[ci];
      if (!c) return "";
      const multi = c.name.includes(String.fromCharCode(10)), sp = multi ? null : splitMsc(c.name);
      const title = multi ? subareaName("Smaller classes") : sp.title.split(":")[0].trim();
      return `<b>${esc(title)}</b>` + window.AREA_TIP.typeLine("Subarea");
    }
    // the MSC class of a subarea for its info card ("" for "Smaller classes"); the tooltips name none (todo B1138)
    function classMscOf(folder, ci) {
      const P0 = mapLayout(folder), c = P0 && P0.classes[ci];
      if (!c || c.name.includes(String.fromCharCode(10))) return "";
      return splitMsc(c.name).code || "";
    }
    // the sum of the subareas "Smaller classes" of an area takes no focus of its own (decision 3 of the plan)
    function isCollective(key) {
      const [f, ci] = String(key).split("|"), P0 = mapLayout(f), c = P0 && P0.classes[+ci];
      return !!c && c.name.includes(String.fromCharCode(10));
    }
    // ------------------------------------------------------------ the layer of the whole map
    const built = new Map();
    let builds = 0, lastMs = 0, maxStep = 0, lastGap = null, gapTimer = 0;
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
    // with the switch "Landscape" too (todo B993): its tones are the fills of the regions (landShades); without "Subarea
    // regions" they take no mouse (area-graph.css) and the areas keep theirs (finish)
    const landOn = () => !!state.landscape && !roadmapOn();
    const shown = () => !!(roadmapOn() ? state.lines : state.subregions || state.landscape || state.paint) && api.isMap() && !!MN.gc;
    // the fills of the regions of an area: the tones of the landscapes with the switch "Landscape", else the shades (R3: the
    // inside of the focus and the legend take the same)
    const warned = new Set();
    const landShades = (folder, P0, shades) => window.LANDSCAPE_RULES.shadesFor(folder, P0.classes.map((c) => c.name), shades, landOn(), window.SUBAREA_LANDSCAPES, (msg) => { if (!warned.has(folder)) { warned.add(folder); console.warn(msg); } });
    function clear() {
      built.forEach((b) => b.g.remove());
      built.clear();
    }
    // the group of one area drawn (again when its signature changed); returns whether it was drawn
    function buildOne(u) {
      const folder = u.folder && u.folder.folder, AP = folder && INTER[folder] && u.F ? areaPlaces(folder) : null;
      if (!AP) return false;
      // (the signature holds whether the outline runs along the small hexagons, smallD of area-geometry.js, todo B1055: the clip)
      const gc = gapCells(folder, AP), sig = (state.organic ? "o" : "h") + "|" + gc.toFixed(3) + (landOn() ? "|l" : "") + (smallD(folder) ? "|s" : ""), b = built.get(folder);
      if (b && b.sig === sig && b.AP === AP && b.g.parentNode === MN.gc) return false;
      if (b) b.g.remove();
      const g = el("g", { class: "tg-flaechen", "data-folder": folder }, MN.gc);
      g.style.setProperty("--gc", u.F.color);
      const shades = landShades(folder, AP.P0, classShades(folder, AP.P0));
      const D = CR.draw(g, { folder, geo: AP.g, P0: AP.P0, fm: AP.fm, shades, gapCells: gc, smoothLines: !!state.organic, grid: false, idOf: (base) => base + "-karte-" + folder, wire: (path, ci) => wire(u, folder, path, ci) });
      built.set(folder, { sig, AP, g, D, shades });
      return true;
    }
    // what follows the groups drawn: the regions of the areas let the mouse through where subareas are drawn, the group of the
    // area in focus is hidden (the inside draws its subareas), the outlines, the small world map
    function finish(changed) {
      const on = shown() && (roadmapOn() || !!state.subregions);
      svg.querySelectorAll("g.zoom-regionen > .zoom-region").forEach((r) => r.classList.toggle("mit-teilflaechen", on && built.has(r.dataset.folder)));
      built.forEach((b, folder) => { b.g.style.display = folder === Z.folder ? "none" : ""; });
      outlines();
      if (changed) { builds++; api.syncLegend(); }
    }
    // the names of the subareas alone are placed inside the regions drawn (placeNamesInside); the regions are drawn in idle
    // time after the nodes, so when the last group is drawn the names are placed once more (todo B1141: until then most names
    // found no region and stayed hidden). The nodes and their names do not depend on the regions and stay.
    function namesAgain(changed) { if (changed && window.AREA_SHOW_RULES.subareaNamesOnly(state) && placeAgain) placeAgain(); }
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
        namesAgain(changed);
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
        namesAgain(changed);
        if (o.done) o.done();
      };
      step();
    }
    // the closed outline of the subarea selected, in the group of its area (the one under the mouse has none since todo B870)
    function outlines() {
      const S = state.selection, sel = S && S.kind === "subarea" ? S.key : null;
      built.forEach((b, folder) => {
        const ci = (key) => (key && String(key).split("|")[0] === folder ? +String(key).split("|")[1] : null);
        const marks = [[ci(sel), "gewaehlt"]];
        if (!b.lit && marks.every((m) => m[0] == null)) return;
        b.lit = marks.some((m) => m[0] != null);
        b.D.outlines(marks);
      });
    }
    // The mouse on the region of a subarea on the map after the click rule, as on its region in focus (area-interior.js):
    // hovering lights its row of the legend (no outline on the map, todo B870) and shows its tooltip, a click selects it, a right click opens its context menu, a double
    // click brings its area into focus, not the subarea (todo B1167; user, 12 December 2026: "Wenn Subareas eingeschaltet: auch nur
    // Area in den Fokus"). On the point of its area the area holds, as on the region of the area (onPoint of area-focus.js,
    // todo B478): the preview of its bands, a click with the bands.
    function wire(u, folder, path, ci) {
      const T = { kind: "subarea", key: folder + "|" + ci }, A = { kind: "area", key: u.key };
      let over = false;
      const tipSub = (ev) => { api.tip.innerHTML = classTipOf(folder, ci); api.tip.hidden = false; api.moveTip(ev); };
      const point = (ev) => {
        const on = Z.folder !== folder && onPoint(u, ev);
        if (on === over) return;
        over = on;
        if (on) { api.tip.hidden = true; api.tipSoon(() => api.areaTip(u), ev); hoverEnter(Object.assign({ bands: true }, A), { over: true }); }
        else { api.tipOff(); hoverLeave(ev); tipSub(ev); }
      };
      const target = () => (over ? Object.assign({ bands: true }, A) : T);
      path.addEventListener("mouseenter", (ev) => { if (Z.anim) return; tipSub(ev); point(ev); });
      path.addEventListener("mousemove", (ev) => { if (over) api.tipMove(ev); else api.moveTip(ev); point(ev); });
      path.addEventListener("mouseleave", (ev) => { api.tip.hidden = true; if (over) { over = false; api.tipOff(); hoverLeave(ev); } });
      path.addEventListener("click", (ev) => { ev.stopPropagation(); if (api.dragged() || Z.anim || ev.detail > 1) return; click(target()); });
      path.addEventListener("contextmenu", (ev) => { ev.preventDefault(); ev.stopPropagation(); if (api.dragged() || Z.anim) return; menu(target(), ev); });
      path.addEventListener("dblclick", (ev) => { ev.stopPropagation(); if (api.dragged() || Z.anim) return; api.tip.hidden = true; focusArea(folder, A); });
    }
    // for tests and the measure: the folders drawn, the number of regions, the time of the last drawing and the length of the
    // text of the layer
    function info() {
      let regions = 0, chars = 0;
      built.forEach((b) => { regions += b.D.regionPaths.length; chars += b.g.outerHTML.length; });
      return { on: shown(), folders: [...built.keys()], regions, chars, ms: lastMs, maxStep, builds, idle: !!idleBuild };
    }
    // the layer drawn anew from nothing (the measure of tests/measure-subarea-map.js); o as for sync
    function rebuild(o) { clear(); sync(Object.assign({ now: true, idle: false }, o || {})); return lastMs; }
    // after a change of the focus (updateMapNodes of area-map-nodes.js): the group of the area in focus hidden
    function mark() { if (built.size) finish(false); }
    // ------------------------------------------------------------ names of the hexagons on the whole map (todo B552)
    // The button "Subareas" of the row "Nodes" shows the hexagons of the subareas (MN.subPos of area-map-nodes.js) with as
    // many names as have room (user, 19 November 2026: "Node [Subareas] zeigt auch Flächen und by default Labels (soviele wie
    // Platz haben)"). The hexagons are candidates of the one decision of nodes and names of the map (NODE_ROOM.placeNodes in
    // updateMapNodes, R3): always shown, a name only with "Show labels" of the section "Subareas" (state.classNames).
    // The names are measured in their own font (nameCls, a serif in italics, todo B1137; NODE_ROOM.placeNodes).
    // hexUnits: the candidates in the view V (map units, margin m), at their places on the screen (ctm), radius r in px. Beside
    // the hexagons only Theories may be shown (with the kind "analogy", todo B566, E7); the hexagons keep their names and room
    function hexUnits(V, m, ctm, r) {
      // with the kind "Subareas" or with "Show nodes" and "Show subareas" both on (subareaNodesShown, todo B1082)
      // or only their names, with "Show subareas" on and "Show nodes" off, the names following "Show names" (todo B1112)
      // with the names inside their regions (subareaNamesInside) a subarea is a candidate when its region is in the picture,
      // also when its hexagon (the middle of its nodes) lies outside (todo B1370, S588)
      const SR = window.AREA_SHOW_RULES, only = SR.subareaNamesInside(state);
      if (!(SR.subareaNodesShown(state) || only) || Z.folder || !MN.subPos) return [];
      const out = [], S = only ? svg.getBoundingClientRect() : null;
      const regionSeen = (sk) => {
        const i = sk.lastIndexOf("|"), b = built.get(sk.slice(0, i)), path = b && b.g.parentNode === MN.gc ? b.D.regionPaths[+sk.slice(i + 1)] : null;
        const R = path && path.getBoundingClientRect();
        return !!R && R.width > 0 && R.right > S.left && R.left < S.right && R.bottom > S.top && R.top < S.bottom;
      };
      MN.subPos.forEach((P, sk) => {
        if (only ? !regionSeen(sk) : !(P.x > V.x - m && P.x < V.x + V.w + m && P.y > V.y - m && P.y < V.y + V.h + m)) return;
        const q = new DOMPoint(P.x, P.y).matrixTransform(ctm);
        out.push({ hx: P, key: sk, id: "sub|" + sk, x: q.x, y: q.y, r, kind: "subarea", imp: 3, ord: 3e6 + out.length, always: true, obstacle: true, linkable: false, named: only ? !!state.names : !!state.classNames, label: P.name, labelShort: cutName(P.name, 30), nameCls: "tg-name", nameSvg: svg });
      });
      return out;
    }
    // the names written at the places of the decision (room: key "sub|<folder>|<i>" → { place, short }; s: units per px of the
    // map, the name in a group scaled to pixels inside the hexagon); a hexagon without a place keeps its name hidden
    // A name inside its subarea (got.centre, placeNamesInside) stands centred there along a gentle curve after the shape of its
    // region, as the names of the areas (the one drawer area-curved-names.js; todo B1136), in passes without a read after a
    // write: (1) every name written straight and centred, (2) the boxes and matrices read, (3) the curves written.
    function writeHexNames(room, s) {
      if (!MN.subPos) return;
      const CN = window.AREA_CURVED_NAMES, curve = [];
      MN.subPos.forEach((P, sk) => {
        const got = room && room.get("sub|" + sk), pl = got && got.place;
        if (!pl) { if (P.text) P.text.style.visibility = "hidden"; return; }
        if (!P.text) { P.tn = el("g", { class: "tg-name-g" }, P.g); P.text = window.NODE_DRAW.nodeName(P.tn, "", { cls: "tg-name", node: P.g }); }
        const nm = got.short ? cutName(P.name, 30) : P.name, c = got.centre;
        P.tn.setAttribute("transform", `scale(${s.toFixed(5)})` + (c ? ` translate(${c[0].toFixed(2)},${c[1].toFixed(2)})` : ""));
        if (P.shownName !== nm || P.text.querySelector("textPath")) { P.text.removeAttribute("dominant-baseline"); richText(P.text, nm); P.shownName = nm; }
        if (c) { P.text.setAttribute("x", 0); P.text.setAttribute("y", 0); P.text.setAttribute("text-anchor", "middle"); }
        else { P.text.setAttribute("x", pl[0]); P.text.setAttribute("y", pl[1]); P.text.setAttribute("text-anchor", pl[2]); }
        P.text.style.visibility = "";
        P.text.classList.toggle("name-blass", !!got.pale);
        if (c && got.path) curve.push({ P, sk, nm, path: got.path });
      });
      const cv = curve.map((it) => {
        const mo = it.path.getScreenCTM(), mp = it.P.tn.getScreenCTM();
        return mo && mp ? CN.measureCurve(CN.outlineSamples("sub-" + it.sk, it.path), mp.inverse().multiply(mo), it.P.text.getBBox(), [it.nm]) : null;
      });
      curve.forEach((it, i) => { if (cv[i]) CN.writeCurve("tg-name-kurve-" + it.sk.replace(/[^\w-]/g, "_"), it.P.text, [it.nm], cv[i]); });
    }
    // The names of the subareas alone ("Show subareas" with "Show nodes" off, subareaNamesOnly), placed after the nodes (todo
    // B1141, S505; user, 10 December 2026: "Die Subarea-Namen werden angezeigt, obwohl kein Platz ist- und vor allem werden sie
    // nicht IN ihren Subareas angezeigt, sondern über Grenzen hinweg"): a name stands centred in its subarea, at the hexagon
    // (the middle of its nodes) or else at the middle of its region, whole inside the region (its box widened by the bend of
    // the curve), inside the frame, under no panel and over no box taken (the nodes and their names) and no other name of a
    // subarea; the full name first, then the short one; else it is hidden. units: hexUnits with their metrics (m, m1);
    // f: the font in px; g: the factor of the font. Returns Map unit → { place, short, centre [dx, dy] in px, path }.
    // All or none (todo B1246, AREA_SHOW_RULES.namesAll): counted are the subareas with a visible part of their region; with
    // "all" a name without room stands pale (pale: true) at the middle of what is seen of its subarea, else no name stands.
    let subNamesAll = false, subNamesNear = false;
    function placeNamesInside(units, taken, frame, f, g) {
      const out = new Map(), boxes = taken.slice(), bend = 1 + 2 * window.AREA_CURVED_NAMES.MAX_BEND, missed = [];
      let seen = 0;
      // the frame cut to the picture (NODE_ROOM.FREE is unbounded): names whole inside the picture, counted only where seen (todo B1246)
      const P0 = svg.getBoundingClientRect();
      frame = { left: Math.max(frame.left, P0.left + 2), right: Math.min(frame.right, P0.right - 2), top: Math.max(frame.top, P0.top + 2), bottom: Math.min(frame.bottom, P0.bottom - 2), blocks: frame.blocks || [] };
      const hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
      const inFrame = (b) => b.left >= frame.left && b.right <= frame.right && b.top >= frame.top && b.bottom <= frame.bottom && !(frame.blocks || []).some((k) => hit(k, b));
      units.forEach((u) => {
        const i = u.key.lastIndexOf("|"), folder = u.key.slice(0, i), ci = u.key.slice(i + 1);
        const b = built.get(folder), path = b && b.g.parentNode === MN.gc ? b.D.regionPaths[+ci] : null, M = path && path.getScreenCTM();
        if (!M || !u.m) return;
        // inside the region and inside the region of the area on the map: the regions of the subareas are drawn on the widened
        // grid and cut at the outline (area-class-regions.js), which isPointInFill of the region does not see (todo B1141)
        const area = svg.querySelector('g.zoom-regionen > .zoom-region[data-folder="' + folder + '"] > path.zoom-flaeche'), MA = area && area.getScreenCTM();
        const iv = M.inverse(), ivA = MA && MA.inverse();
        const inFill = (x, y) => path.isPointInFill(new DOMPoint(x, y).matrixTransform(iv)) && (!ivA || area.isPointInFill(new DOMPoint(x, y).matrixTransform(ivA)));
        const inside = (b) => { const xm = (b.left + b.right) / 2, ym = (b.top + b.bottom) / 2; return [[b.left, b.top], [xm, b.top], [b.right, b.top], [b.left, ym], [b.right, ym], [b.left, b.bottom], [xm, b.bottom], [b.right, b.bottom]].every(([x, y]) => inFill(x, y)); };
        // the targets: points of the visible part of the region (a 9 × 9 grid over its box, inside region and outline), the one
        // nearest to their centroid first, so that the name stands centred in what is seen of its subarea
        // the grid over the part of its box inside the frame: zoomed in, a region is far larger than the picture (todo B1370)
        const B = path.getBoundingClientRect(), pts = [];
        const R = { left: Math.max(B.left, frame.left), top: Math.max(B.top, frame.top) };
        R.width = Math.min(B.right, frame.right) - R.left; R.height = Math.min(B.bottom, frame.bottom) - R.top;
        if (R.width <= 0 || R.height <= 0) return;
        for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) { const x = R.left + (i + 0.5) * R.width / 9, y = R.top + (j + 0.5) * R.height / 9; if (x > frame.left && x < frame.right && y > frame.top && y < frame.bottom && inFill(x, y)) pts.push([x, y]); }
        if (!pts.length) return;
        const cx = pts.reduce((t, q) => t + q[0], 0) / pts.length, cy = pts.reduce((t, q) => t + q[1], 0) / pts.length;
        const targets = [[cx, cy], ...pts.sort((p1, p2) => Math.hypot(p1[0] - cx, p1[1] - cy) - Math.hypot(p2[0] - cx, p2[1] - cy)).slice(0, 12)];
        seen++;
        missed.push({ u, cx, cy, path });
        for (const m of [u.m, u.m1]) {
          if (!m) continue;
          for (const [tx, ty] of targets) {
            const w = (m.x1 - m.x0) * f * g, h = (m.y1 - m.y0) * f * g * bend + w * window.AREA_CURVED_NAMES.MAX_BEND;
            const b = { left: tx - w / 2 - 2, right: tx + w / 2 + 2, top: ty - h / 2, bottom: ty + h / 2 };
            if (!inFrame(b) || boxes.some((k) => hit(k, b)) || !inside(b)) continue;
            boxes.push(b);
            out.set(u, { place: [tx - u.x, ty - u.y, "middle"], short: m === u.m1, centre: [tx - u.x, ty - u.y], path });
            missed.pop();
            return;
          }
        }
      });
      subNamesAll = window.AREA_SHOW_RULES.namesAll(out.size, seen, subNamesAll);
      // beside a marked node only with few areas in the picture (namesNear, todo B1369, B1370): the areas of the regions seen
      const SR = window.AREA_SHOW_RULES;
      if (!SR.subareaNamesOnly(state)) subNamesNear = SR.namesNear(new Set(missed.concat([...out.keys()].map((u) => ({ u }))).map(({ u }) => u.key.slice(0, u.key.lastIndexOf("|")))).size, subNamesNear);
      else subNamesNear = true;
      if (!subNamesAll || !subNamesNear) return new Map();
      // the pale name kept inside the frame (its full width; a name wider than the frame is left out)
      missed.forEach(({ u, cx, cy, path }) => {
        const m = u.m, w = m ? (m.x1 - m.x0) * f * g + 4 : 0, h = m ? (m.y1 - m.y0) * f * g * bend : 0;
        if (!m || w > frame.right - frame.left || h > frame.bottom - frame.top) return;
        const x = Math.min(Math.max(cx, frame.left + w / 2), frame.right - w / 2), y = Math.min(Math.max(cy, frame.top + h / 2), frame.bottom - h / 2);
        out.set(u, { place: [x - u.x, y - u.y, "middle"], short: false, centre: [x - u.x, y - u.y], path, pale: true });
      });
      return out;
    }
    return { sync, mark, outlines, info, rebuild, classesOf, classTipOf, classMscOf, isCollective, hexUnits, writeHexNames, placeNamesInside };
  } };
})();
