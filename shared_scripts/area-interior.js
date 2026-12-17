// The inside of the area in focus on the page areas.html (todo B164, plan reports/2026-11-10 B164 Umbau area-zoom/plan.md,
// task 13; spec spec.md there, section 3): its layer and contents (layout B from the stored layouts, the fallback layout A
// in sectors and rings), the class regions (subareas) with their outlines, names and tooltips, the importance and names of
// the nodes inside, the edges to other areas and the marks at the border of the picture. Moved unchanged out of
// area-zoom.js.
//   State: C (the contents drawn) and gZoom (their layer); read by other modules only through contents() and layer(),
//          cleared only through clearInterior() and forgetInterior(). The selected subarea is read from
//          the selection (selClass of area-select.js; click rule, todo B189).
//   deps: objects of the root (api, svg, state, Z), names of area-util.js, area-geometry.js, area-model.js, area-nodes.js
//         and area-view.js, and callbacks into modules created later and the root (see the destructuring of deps below).
//         Optional (todo B102, task B2): zone, host, place for an inside of several side by side (area-multi-areas.js);
//         without them the inside of the area in focus. Optional ground (todo B281): the element the layer of the regions
//         (g.zoom-sektoren) hangs in, below the names and nodes of every inside side by side; without it the layer of the
//         regions is the first child of the layer of the inside. Optional room(job) (todo B463): side by side the decision
//         which nodes show and where their names stand is made for all insides together (placeInside).
//   api: contents, layer, clearInterior, forgetInterior, buildInterior, drawClassRegions, classOutlines,
//        markInside, hiddenNodes, importanceLevels, labelInside, sizeInside, placeOutside, edgeShown, keyOfInside, nodeHidden,
//        registerAll, applyShown, subareaPlace.
// Loaded after area-view.js and before area-zoom.js.
(function () {
  "use strict";
  window.AREA_INTERIOR = { create(deps) {
    // deps: objects of fixed identity of the root, callbacks into modules created later, and the modules created before as a
    // whole (util: area-util.js, model: area-model.js, geometry: area-geometry.js, nodes: area-nodes.js, view: area-view.js;
    // todo B341, finding M1 of the review B295: until then every name of theirs was passed singly). The names read from a
    // module are checked like those of deps: one without a value is reported (AREA_DEPS)
    const { Z, api, state, svg, removeInterior, click, menu, hoverEnter, hoverLeave, openTarget, selClass, util, model, geometry, nodes, view } = (window.AREA_DEPS || ((d) => d))(deps, "area-interior.js");
    const from = (o, name) => (window.AREA_DEPS || ((d) => d))(o, "area-interior.js, " + name);
    const { TAU, angDist, cutName, degrees, edgeCurve, edgePath, el, esc, hexHsl, hsl, inSel, insetPoly, num, outCurve } = from(util, "util");
    const { areaBandsAllowed, IMP_CUM, KIND_COLOUR, TZ, conceptOf, cxT, edgeColour, edgesOf, edgesOn, entitiesShown, keyOf, facetPass, nodeData, statementShown, roomLinks, roomKey, shownEnds, linkedKeys, showNode, diffPass, drawKindAt } = from(model, "model");
    const { KQ, areaOf, classRegions, classShades, diskPt, frameMap, interior, isT, mapLayout, outlinePts, ptsD, splitMsc, subareaName, unitOf, usesMap, viewOf } = from(geometry, "geometry");
    const { entityTip, forgetNodes, nodeScale, registerNode, wireNode, zoomGrowth } = from(nodes, "nodes");
    const { visible } = from(view, "view");
    // the one drawer of the regions of the subareas (area-class-regions.js, todo B535)
    const CR = window.AREA_CLASS_REGIONS.create({ el, insetPoly, classRegions, outlinePts, ptsD, KQ });
    // Several insides at once (todo B102, task B2): zone() gives the area drawn (folder, geo), the folders whose edges are not
    // drawn as edges to other areas (skip: the other areas side by side) and the offset of the layer (dx, dy); host the
    // element the layer hangs in (null: the svg); place the place of the nodes in the register ("focus" or "multi"). Without
    // these deps the inside of the area in focus (Z.folder, Z.geo).
    const place = deps.place || "focus", multi = place === "multi", host = deps.host || null, ground = deps.ground || null;
    const zone = deps.zone || (() => ({ folder: Z.folder, geo: Z.geo, skip: null, dx: 0, dy: 0 }));
    const F = () => zone().folder, GEO = () => zone().geo;
    // ids of clip paths and masks: one set per inside (several insides side by side)
    const idOf = (base) => (multi ? base + "-" + F() : base);
    let gZoom = null, gGround = null;
    // the table of thresholds of the inside (area-map-room.js; todo B1146); side by side the one of area-multi-areas.js
    const ROOM = window.AREA_MAP_ROOM.create({ svg, zoom: () => zoomGrowth().z, redraw: () => markInside() });
    // the layer of the regions (g.zoom-sektoren) of the inside: in the layer of the inside, or side by side in the element
    // ground, so that no region, outline or ground of one area lies over the names and nodes of another (todo B281, S114)
    function sectorsLayer() {
      const gs = el("g", { class: "zoom-sektoren" }, ground || gZoom);
      if (ground) gGround = gs;
      return gs;
    }
    // the layer of the inside of the area in focus: read by other modules only through layer() (todo B164, R1)
    function layer() { return gZoom; }
    // the fills of the regions: the tones of the landscapes with the switch "Landscape", else the shades (todo B993; the same
    // function as the regions of the map, area-subareas.js); the layer of the landscape of the inside
    // (the regions take the soft picture of the tones of area-landscape.js as their fill, todo B1018)
    const landShades = (P0, shades) => window.LANDSCAPE_RULES.shadesFor(F(), P0.classes.map((c) => c.name), shades, !!state.landscape && !(deps.roadmap && deps.roadmap.active()), window.SUBAREA_LANDSCAPES, null);
    const landHost = () => (C && C.gLand && C.gLand.isConnected ? C.gLand : null);
    // ------------------------------------------------------------ inside laid out like the map (layout B)
    // the edges drawn: inside (a, b given) only with "Show edges"; to other areas (b undefined) only with "Show edges" and the
    // check box "external edges" (todo B143; drawn as stubs, placeOutsideMap). Whether both ends show is decided in one place
    // for all edges, area-edge-ends.js (todo B233): each edge is linked to the elements of its nodes.
    // a node pinned by a click draws its neighbourhood in a layer of its own (neighbourhood, todo B164); the edges of the
    // inside do not change for it
    const edgeShown = (kind, a, b) => inSel(Z.edges, kind) && edgesOn() && (b === undefined ? !!state.ext : true) && inSelClass(a, b);
    // bands from the open area to its neighbours (S6, user, 7 November 2026: "Nur wenn keine Entitäten sichtbar sind, Edges
    // zwischen Gebieten"): with "Show edges", while no entities are shown, one band per neighbour and kind
    const bandsInArea = () => edgesOn() && areaBandsAllowed();
    // a selected sub-area (S3) keeps only the edges of its nodes
    const inSelClass = (a, b) => { const sc = selClass(); return sc == null || !C || !C.cls || C.cls[a] === sc || (b != null && C.cls[b] === sc); };
    let C = null; // the contents drawn: centre, radius, scale, rotation, node positions, edges
    // C is read by other modules only through contents() and cleared only through clearInterior() (removes the layer) and
    // forgetInterior() (after a drawing of the page, whose svg is new) (todo B164, R1)
    function contents() { return C; }
    // the bands, which lie inside the layer in focus (todo B194), go back to the svg (api.placeBands)
    // side by side the module of the areas forgets the nodes of all insides at once (area-multi-areas.js)
    function clearInterior() { if (gZoom) gZoom.remove(); if (gGround) gGround.remove(); gZoom = gGround = null; C = null; if (!multi) forgetNodes("focus"); if (api.placeBands) api.placeBands(); }
    function forgetInterior() { gZoom = gGround = null; C = null; if (!multi) forgetNodes("focus"); }
    // the nodes in the register at their places in the picture (side by side with the offset of the layer)
    function registerAll() {
      if (!C || !C.nodeEls) return;
      const z = zone(), dx = z.dx || 0, dy = z.dy || 0;
      C.P.forEach((p, i) => registerNode(keyOfInside(i), { place, g: C.nodeEls[i], x: p.x + dx, y: p.y + dy, r: p.r, folder: F(), ci: C.cls ? C.cls[i] : null, src: i, kind: p.dk, paint: { fill: p.fill, rim: p.stroke } }));
    }
    // the lines inside shown: those of edgeShown, and of them, when more than EDGE_CAP have both nodes drawn, only the EDGE_CAP
    // with the most important ends (capEdges of area-graph-build.js, the upper bound of a kind switched on, todo B630)
    function linesShown() {
      const on = C.lines.filter((l) => edgeShown(l.kind, l.a, l.b) && !nodeAside(l.a) && !nodeAside(l.b)), out = new Set(on), CAP = window.AREA_GRAPH_BUILD;
      const both = on.filter((l) => !nodeHidden(l.a) && !nodeHidden(l.b));
      if (both.length <= CAP.EDGE_CAP) return out;
      const D0 = TZ && TZ.data(), id = (i) => C.P[i].n[0];
      const rank = (x) => { const e = nodeData(F(), x, D0), D = e && window.NODE_SHAPES.difficulty(e); return e ? { imp: e.importance || 0, ease: D ? 6 - D.d : 0 } : null; };
      const kept = new Set(CAP.capEdges(both, (l) => [id(l.a), id(l.b)], rank));
      both.forEach((l) => { if (!kept.has(l)) out.delete(l); });
      return out;
    }
    // a node not drawn (kind, importance, difficulty or list not chosen)
    const nodeHidden = (i) => !!(C && C.hidden && C.hidden[i]);
    // a node of another subarea than the one in focus (todo B535, B938): pale, without name, edges and mouse
    const nodeAside = (i) => !!(C && C.aside && C.aside[i]);
    // the choice of the chips applied to the drawn inside: the nodes and edges shown, the edges to other areas, the names
    function applyShown() {
      if (!C || !gZoom) return;
      choose();
      const S = linesShown();
      C.lines.forEach((l) => { l.line.style.display = S.has(l) ? "" : "none"; });
      placeOutside();
      markInside();
    }
    // The inside drawn: its layer with regions, edges, nodes and names. It only draws (todo B341, finding R5 of the review
    // B295; R2): the choice of the kinds is checked by the transition before (checkChoice of area-model.js), and what follows a
    // new inside (proofs and methods, the picture of the selection, the chips of the toolbar) is done by its caller (showInterior
    // of area-zoom.js for the area in focus; the areas side by side draw their own). Returns whether an inside was drawn.
    function buildInterior() {
      removeInterior();
      if (!F() || !GEO() || !api.isMap()) return false;
      const I = interior(F(), Z.inner);
      if (!I) return false;
      const g0 = GEO();
      // at the view of the area: start again from its first view (the rings widen it afterwards as far as they need)
      const E = edgesOf(F(), Z.inner);
      if (usesMap(F())) buildMap(I, E); else buildLevels(I, E);
      const P = C.P;
      // the kinds of nodes not chosen are hidden with their edges (only the drawing; the layout stays)
      const V = viewOf(F(), Z.inner);
      // p.kind the kind of the data (menus, filters), p.dk the kind drawn (todo B371.7: a theorem with a claimed proof, a concept
      // whose definition is not settled)
      const D0 = TZ && TZ.data();
      P.forEach((p, i) => { p.kind = V && V.nodes[i] ? V.nodes[i].kind : null; p.dk = p.kind ? drawKindAt(nodeData(F(), p.n[0], D0), p.kind) : null; });
      // the signs of proof graphs in the colour of their graph and of one size, that of the nodes of importance 4 (todo B1234)
      const signR = P.map((p) => p.r).sort((a, b) => a - b)[Math.floor(P.length * 0.9)];
      P.forEach((p, i) => { const sp = window.NODE_DRAW.proofSignPaint(p.dk, keyOfInside(i)); if (sp) { p.fill = sp.fill; p.stroke = sp.rim; p.r = signR; } });
      choose();
      C.gOut = el("g", { class: "zoom-aussen" }, gZoom);
      const gIn = el("g", { class: "zoom-innen" }, gZoom);
      C.gIn = gIn; C.gSec = gGround || gZoom.querySelector(".zoom-sektoren");
      C.lines = E.inside.map(([a, b, kind]) => {
        const cv = edgeCurve(P[a], P[b], P[a].r, P[b].r, kind);
        const line = edgePath(gIn, cv.d, { kind, cls: "zoom-kante " + kind, colour: "style" });
        const tips = window.AREA_TIP;
        tips.wireEdge(line, () => tips.mapEdge(kind, P[a].n[6], P[b].n[6]), api);
        return { a, b, kind, line, seg: [cv.x1, cv.y1, cv.x2, cv.y2] };
      });
      const shownNow = linesShown();
      C.lines.forEach((l) => { if (!shownNow.has(l)) l.line.style.display = "none"; });
      // todo B117: the names of the classes in a layer of their own above the edges and below the nodes; the edges are
      // pale in the boxes of the names (a mask, set in labelInside)
      if (C.classNames && C.classNames.length) {
        C.gClassNames = el("g", { class: "zoom-klassennamen" }, gZoom);
        C.classNames.forEach((cn) => C.gClassNames.appendChild(cn.el.parentNode));
        // the region of the mask covers the whole map (user, 7 November 2026: "Ich sehe keine Pfeile." – the white rectangle
        // was the visible part at the last placement of the names, so edges outside it, after a pan or zoom without a new
        // placement, were hidden)
        const mask = el("mask", { id: idOf("zoom-namen-maske"), maskUnits: "userSpaceOnUse", x: -1e5, y: -1e5, width: 2e5, height: 2e5 }, el("defs", {}, gZoom));
        C.nameMask = { mask, all: el("rect", { fill: "#fff" }, mask), g: el("g", {}, mask) };
      }
      // the names of the nodes in the layer of names of this group, above all nodes (todo B636)
      const gN = window.NODE_DRAW.nameHost(el("g", { class: "zoom-knoten" }, gZoom));
      C.gN = gN;
      C.nodeEls = P.map((p, i) => {
        const key = keyOfInside(i);
        const g = window.NODE_DRAW.drawNode(gN, { cls: "zknoten", data: { id: p.n[0], key, kind: p.kind || "" }, transform: `translate(${p.x.toFixed(2)},${p.y.toFixed(2)})`, kind: p.dk, r: p.r, fill: p.fill, rim: p.stroke, hidden: C.hidden[i], name: p.n[6] });
        wireNode(g, key, {
          isTheorem: isT(p.n[0]),
          tip: () => {
            if (!C.imp) C.imp = importanceLevels();
            const ci = C.cls ? C.cls[i] : null, sec = ci != null && C.secs ? C.secs[ci] : null;
            return entityTip(p.n[6], F(), sec ? sec.name : "", p.dk, C.imp[i], nodeData(F(), p.n[0], TZ && TZ.data()), key);
          },
        });
        return g;
      });
      registerAll();
      // the ends of the edges inside: the elements of their nodes (area-edge-ends.js, todo B233)
      C.lines.forEach((l) => window.AREA_EDGE_ENDS.link(l.line, C.nodeEls[l.a], C.nodeEls[l.b]));
      C.gMarks = el("g", { class: "zoom-marken" }, gZoom);
      // a click on the ground of the area in focus ends no selection (todo B646); it only does not reach the map behind
      [gZoom, gGround].forEach((g) => { if (g) g.addEventListener("click", (ev) => { ev.stopPropagation(); }); });
      placeOutside();
      markInside();
      // the bands of the area in focus above the regions of the subareas (todo B194)
      if (api.placeBands) api.placeBands();
      return true;
    }
    // Layout B (map-like): the class regions with organic borders and white gaps in shades of the colour of the group,
    // their names, the nodes at the stored places, shaded by their logical depth in this view
    function buildMap(I, E) {
      const g0 = GEO(), u = g0.u, P0 = mapLayout(F()), V = viewOf(F(), Z.inner);
      // gap between the classes: about 2 px on each side at the view of the area
      // gap between the classes from the slider "gap" of the map (0 … 40, default 20): gap / 10 px on each side at the view
      // of the area, so 2 px by default (user, 5 November 2026: the slider acts on the map and inside the area)
      const k0 = frameMap(g0, P0, 1).k, gapCells = Math.min(0.45, ((state.gap / 10) * api.scale()) / k0);
      const R = classRegions(F(), P0, gapCells, false);
      const fm = frameMap(g0, P0, Math.min(1, 0.985 / (R.rhoMax || 1)));
      const base = hexHsl(u.F.color), shades = landShades(P0, classShades(F(), P0));
      const sy = g0.B / I.R;
      const P = I.nodes.map((n, i) => {
        const vn = V.nodes[i], q = P0.positions[vn.bi];
        let p = fm.to(q[0], q[1]);
        // shape not star-shaped from its centre: a node beyond the outline goes to the nearest cell of its class inside it
        let movedIn = false;
        if (!g0.inside(p.x, p.y)) {
          let bd = Infinity;
          movedIn = true;
          const p0 = p;
          R.byClass[vn.cls].forEach((c) => { const m = fm.to(c.x, c.y), d = Math.hypot(m.x - p0.x, m.y - p0.y); if (d < bd && g0.inside(m.x, m.y)) { bd = d; p = m; } });
        }
        // the colours of the one colour rule (node-draw.js, todo B204)
        const pc = window.NODE_DRAW.paint({ kind: vn.kind, base, t: cxT(F(), n[0]), depth: vn.depth, maxDepth: V.maxDepth });
        return { x: p.x, y: p.y, movedIn, r: Math.max(0.6, n[3] * sy), n, depth: vn.depth, fill: pc.fill, stroke: pc.rim, fx: q[0], fy: q[1] };
      });
      // a class named by the list of its classes (the sector "Smaller classes" of the reference page) is called so here
      const secs = P0.classes.map((c, ci) => {
        const multi = c.name.includes("\n"), name = multi ? "Smaller classes" : c.name;
        const members = multi ? c.name.split("\n") : c.members.filter((x) => !/^Smaller classes|^Other classes/.test(x));
        return Object.assign({ name, members, a0: 0, a1: 0, fill: shades[ci].fill, count: V.nodes.filter((n) => n.cls === ci).length }, splitMsc(name));
      });
      C = { cx: g0.c.x, cy: g0.c.y, A: g0.A, B: g0.B, theta: 0, P, E, I, u, secs, deg: degrees(P, E), map: { fm, P0, maxDepth: V.maxDepth, base }, cls: V.nodes.map((n) => n.cls) };
      gZoom = el("g", { class: "zoom-ebene zoom-karte" }, host || svg);
      // borders and outlines of the classes in the colour of the group (user, 7 November 2026: "Ränder nicht schwarz, sondern
      // in der Grundfarbe der Gruppe")
      gZoom.style.setProperty("--gc", u.F.color);
      const gs = sectorsLayer();
      gs.style.setProperty("--gc", u.F.color);
      // the layer of the landscape of the area in focus above its regions (area-landscape.js, area-mountains.js; todo B993)
      C.gLand = ground ? null : el("g", { class: "landschaft-host" }, gZoom);
      Object.assign(C.map, { gs, k0, s0: api.scale(), shades });
      drawClassRegions();
      C.cellCount = P0.qr.length;
      // names of the classes, placed with the names of the nodes (labelInside): first, at the place of the class that
      // covers the fewest points; long names on two lines
      // todo B117 (user, 6 November 2026): full opacity and a darker ink (lightness 16 %), a narrow halo in the colour of
      // the region as it appears (its shade at the opacity of the regions over the light ground)
      const ink = hsl(base.h, Math.min(60, base.s), 16);
      C.classNames = secs.map((sec, ci) => {
        const t = el("text", { class: "zklasse-name", fill: ink, stroke: `color-mix(in srgb, ${sec.fill} 50%, #fffdf8)`, "text-anchor": "middle" }, el("g", { class: "zklasse-name-g", "data-ci": ci }, gs));
        // the short name: the code and the title up to a colon; longer than 38 characters cut at a word (the full name is
        // the tooltip of the region)
        // without the MSC code (user, 6 November 2026: the code only in the tooltip)
        // the full name in the area in focus (user, 10 November 2026: "hier ist der volle Name besser"; until then cut at 38
        // characters and at most two lines): broken at words into lines of at most about 22 characters
        const short = subareaName(sec.title.split(":")[0].trim()), lines = [];
        short.split(" ").forEach((w) => { const L = lines.length ? lines[lines.length - 1] : null; if (L != null && (L + " " + w).length <= 22) lines[lines.length - 1] = L + " " + w; else lines.push(w); });
        // the name stands in a group of its own, moved to its place; its lines follow a gentle curve after the shape of the
        // subarea, written by the one drawer of curved names (area-curved-names.js; todo B1141, rule 3 of the cloud prompt:
        // "geschwungen zentriert in ihren Regionen"; before, flat arcs of their own, todo B452)
        const cells = R.byClass[ci], cm = cells.reduce((a, q) => ({ x: a.x + q.x / cells.length, y: a.y + q.y / cells.length }), { x: 0, y: 0 });
        return { el: t, ci, lines, anchors: R.anchors[ci].map((q) => fm.to(q.x, q.y)), centre: cells.length ? fm.to(cm.x, cm.y) : null };
      });
      // subarea nodes (user, 10 November 2026: "subarea-knoten ohne Symbol darauf in der Mitte ihrer Teilgebiete anzeigen (als
      // mögliche Quellen und Ziele von Pfeilen)"): a small hexagon in the shade of the subarea at the centre of its cells, of a
      // fixed size on the screen (CSS scale by --px); shown with the button Subareas (class tg-knoten-an, area-toolbar-*.js)
      const gk = el("g", { class: "teilgebiet-knoten" }, gZoom);
      // the hexagon from the one drawer of all nodes (kind "subarea", todo B204); mouse and clicks as on the hexagon on the map
      // (area-map-nodes.js; click rule): a click selects the subarea, a right click opens its context menu (todo B487), a double click
      // enlarges it; a second click on the subarea selected after 1 s ends the selection (todo B479, click of area-select.js)
      const tipHost = { show(html, ev) { api.tip.innerHTML = html; api.tip.hidden = false; api.moveTip(ev); }, move: (ev) => api.moveTip(ev), hide() { api.tip.hidden = true; } };
      C.hex = new Map();
      C.classNames.forEach((cn) => {
        if (!cn.centre) return;
        const g1 = window.NODE_DRAW.drawNode(gk, { cls: "tg-knoten", transform: `translate(${cn.centre.x.toFixed(2)},${cn.centre.y.toFixed(2)})`, data: { class: cn.ci }, kind: "subarea", r: 7, fill: secs[cn.ci].fill, rim: ink, formCls: "tg-form" });
        const T = { kind: "subarea", key: F() + "|" + cn.ci };
        C.hex.set(cn.ci, { x: cn.centre.x, y: cn.centre.y, g: g1 });
        window.NODE_DRAW.wire(g1, {
          host: tipHost, tip: () => classTip(cn.ci), dragged: () => api.dragged(), enter: () => hoverEnter(T), leave: (ev) => hoverLeave(ev),
          click: () => click(T), right: (ev) => menu(T, ev), dbl: () => openTarget(T),
        });
      });
    }
    // The class regions of layout B in a layer of their own at the bottom of the sectors (todo B106: "gap", "organic |
    // hexagonal" and "show grid" renew only this layer), drawn by the one drawer of area-class-regions.js (todo B535)
    function drawClassRegions() {
      const M = C && C.map, g0 = GEO();
      if (!M || !g0 || !M.gs) return;
      const gapCells = Math.min(0.45, ((state.gap / 10) * M.s0) / M.k0);
      if (M.gRegions) M.gRegions.remove();
      M.shades = landShades(M.P0, classShades(F(), M.P0));
      if (C.secs) C.secs.forEach((s, ci) => { if (M.shades[ci]) s.fill = M.shades[ci].fill; });
      const D = CR.draw(M.gs, { folder: F(), geo: g0, P0: M.P0, fm: M.fm, shades: M.shades, gapCells, smoothLines: !!state.organic, grid: state.grid, idOf, wire: wireClass });
      Object.assign(M, { gRegions: D.layer, clipD: D.clipD, clipPath: D.clipPath, regionPaths: D.regionPaths, outlines: D.outlines });
      classOutlines();
    }
    // a sub-area (class) after the click rule (todo B1142), as the hexagon of the subarea: hovering shows only the tooltip; a
    // click selects it, a right click opens its context menu, a second click ends the selection; a double click opens its card.
    // The zoom never changes.
    function wireClass(path, ci) {
      const T = { kind: "subarea", key: F() + "|" + ci };
      path.addEventListener("mouseenter", (ev) => { if (Z.anim) return; api.tip.innerHTML = classTip(ci); api.tip.hidden = false; api.moveTip(ev); });
      path.addEventListener("mousemove", api.moveTip);
      path.addEventListener("mouseleave", () => { api.tip.hidden = true; });
      path.addEventListener("click", (ev) => { ev.stopPropagation(); if (api.dragged() || Z.anim || ev.detail > 1) return; click(T); });
      path.addEventListener("contextmenu", (ev) => { ev.preventDefault(); ev.stopPropagation(); if (api.dragged() || Z.anim) return; menu(T, ev); });
      path.addEventListener("dblclick", (ev) => { ev.stopPropagation(); if (api.dragged()) return; openTarget(T); });
    }
    // tooltip of a sub-area: its name and kind, without its MSC class (todo B1138)
    function classTip(ci) {
      const sec = C.secs[ci];
      const small = sec.name === "Smaller classes";
      return `<b>${esc(small ? subareaName(sec.name) : sec.title)}</b>` + window.AREA_TIP.typeLine("Subarea");
    }
    // the lit outlines of the subarea selected and of the one under the mouse (drawn by area-class-regions.js)
    function classOutlines() {
      const M = C && C.map;
      if (!M || !M.gRegions || !M.outlines) return;
      // the subarea in focus (todo B535): its outline, and its region marked so that the others are toned down
      const fs = multi || Z.sub == null ? null : Z.sub;
      M.regionPaths.forEach((p, ci) => p.classList.toggle("im-fokus", ci === fs));
      M.outlines([[fs, "fokus"], [selClass(), "gewaehlt"]]);
    }
    // Layout A (levels): the layout of the reference page in sectors and rings, turned so that the edges to other areas are
    // short
    function buildLevels(I, E) {
      // the layout of the reference page (a disk of radius I.R) mapped radially into the shape of the area: turned first,
      // then each node at its radius fraction of the outline in its direction (diskPt)
      const g0 = GEO(), u = g0.u, cx = g0.c.x, cy = g0.c.y, sy = g0.B / I.R;
      const place = (x, y, t) => { const ct = Math.cos(t), st = Math.sin(t), xr = x * ct - y * st, yr = x * st + y * ct; return diskPt(g0, Math.hypot(xr, yr) / I.R, Math.atan2(yr, xr)); };
      // the turn makes the edges to other areas short: weighted sum of the angles between each own node (seen from the
      // centre, after stretching) and the direction of the other area, the weight growing with the distance of the node
      // from the centre (5° steps)
      let theta = 0, best = Infinity;
      for (let step = 0; step < 72; step++) {
        const t = (step * TAU) / 72;
        let cost = 0;
        E.outside.forEach((list, ou) => {
          const q = { x: ou.x, y: ou.y }, phi = Math.atan2(q.y - cy, q.x - cx);
          list.forEach((e) => { const n = I.nodes[e.node], rho = Math.hypot(n[1], n[2]) / I.R, p = place(n[1], n[2], t); cost += rho * angDist(Math.atan2(p.y - cy, p.x - cx), phi); });
        });
        if (cost < best - 1e-9) { best = cost; theta = t; }
      }
      // Sectors (Subareas) in shades of the colour of the group of the area, as on the map (user, 5 November 2026):
      // lightness levels from dark to light dealt out alternately (0, k/2, 1, k/2 + 1, …), so that neighbouring sectors
      // differ clearly. The angles of each sector are read from its path in the reference page.
      const secs = I.sectors.map(([d, , name]) => {
        const nums = d.match(/-?\d+(?:\.\d+)?/g).map(Number);
        // M p0 L p1 A rx ry rot large sweep p2 L p3 A …: p0, p3 inner, p1, p2 outer
        const p0 = [nums[0], nums[1]], p1 = [nums[2], nums[3]], p3 = [nums[11], nums[12]];
        return { name, a0: Math.atan2(p0[1], p0[0]), a1: Math.atan2(p3[1], p3[0]), rin: Math.hypot(...p0) / I.R, rout: Math.hypot(...p1) / I.R };
      });
      const base = hexHsl(u.F.color), k = secs.length, half = Math.ceil(k / 2);
      const levels = secs.map((_, i) => (k === 1 ? 62 : 40 + (i * 40) / (k - 1)));
      secs.forEach((sec, i) => {
        const L = levels[i % 2 ? half + (i - 1) / 2 : i / 2];
        sec.fill = hsl(base.h, Math.min(70, base.s), L);
        sec.node = hsl(base.h, Math.min(85, base.s + 10), Math.max(22, L - 16));
      });
      // the sector of a node by its angle in the reference page (between two sectors: the nearer one)
      const sectorOf = (x, y) => {
        if (Math.hypot(x, y) < 1e-6 || !secs.length) return null;
        const a = Math.atan2(y, x);
        let bestS = null, bestD = Infinity;
        secs.forEach((sec) => {
          const w = ((sec.a1 - sec.a0) % TAU + TAU) % TAU, rel = ((a - sec.a0) % TAU + TAU) % TAU;
          const d = rel <= w ? 0 : Math.min(rel - w, TAU - rel);
          if (d < bestD) { bestD = d; bestS = sec; }
        });
        return bestS;
      };
      g0.moved = 0;
      const P = I.nodes.map((n) => { const q = place(n[1], n[2], theta), sec = sectorOf(n[1], n[2]); return { x: q.x, y: q.y, r: Math.max(0.6, n[3] * sy), n, fill: sec ? sec.node : u.F.color }; });
      C = { cx, cy, A: g0.A, B: g0.B, theta, P, E, I, u, secs };
      gZoom = el("g", { class: "zoom-ebene" }, host || svg);
      // organic borders between the sectors: each border bends a little to one side and back (a soft wave that vanishes
      // at both ends), its phase fixed by its angle; the outer edge follows the outline
      const gs = sectorsLayer();
      const border = (a, inward) => {
        const pts = [], ph = g0.ph[0] + 7.3 * a;
        for (let j = 0; j <= 12; j++) {
          const v = j / 12, sec = 0.026 * Math.sin(Math.PI * v) * (0.6 + 0.4 * Math.sin(2 * Math.PI * 1.3 * v + ph));
          pts.push([v, a + sec]);
        }
        return inward ? pts.reverse() : pts;
      };
      secs.forEach((sec) => {
        const b0 = sec.a0 + theta, w = ((sec.a1 - sec.a0) % TAU + TAU) % TAU, b1 = b0 + w, r0 = sec.rin, pts = [];
        const at = (rho, b) => diskPt(g0, rho, b);
        border(b0, false).forEach(([v, b]) => pts.push(at(r0 + (1 - r0) * v, b)));
        const steps = Math.max(2, Math.ceil(w / 0.03));
        for (let j = 1; j < steps; j++) pts.push(at(1, b0 + (w * j) / steps));
        border(b1, true).forEach(([v, b]) => pts.push(at(r0 + (1 - r0) * v, b)));
        for (let j = steps - 1; j > 0; j--) pts.push(at(r0, b0 + (w * j) / steps));
        const path = el("path", { d: "M" + pts.map((q) => q.x.toFixed(2) + "," + q.y.toFixed(2)).join("L") + "Z", fill: sec.fill, class: "zoom-sektor" }, gs);
        el("title", {}, path).textContent = sec.name === "Smaller classes" ? subareaName(sec.name) : sec.title;
      });
      C.deg = degrees(P, E);
    }
    // the names inside placed again (a node pinned by a click is drawn in its own layer, todo B164)
    function markInside() {
      if (!C || !gZoom) return;
      labelInside();
    }
    // ------------------------------------------------------------ names inside
    // Names by zoom level, as on the maps and on the map of the areas (user, 5 November 2026): constant size on the screen;
    // the nodes with most edges (in both directions, also to other areas) are named first, a marked node and its
    // neighbours before all; a name is placed below, above, right or left of its point where it overlaps no name, no
    // point and no name of a mark; otherwise it is hidden. Again at every change of the view; the points always stay.
    // the nodes chosen before the room is given: the buttons of the groups, the lists and the difficulty (as on the map,
    // area-map-nodes.js); the menus of the kinds and the chips of importance only hide, they never let others move up
    function chosenNodes() {
      if (!C) return [];
      if (!C.imp) C.imp = importanceLevels();
      const I = interior(F(), Z.inner);
      const D0u = TZ && TZ.data(), diffOf = (i) => (I && I.nodes[i] ? ((window.NODE_SHAPES.difficulty(nodeData(F(), I.nodes[i][0], D0u)) || {}).d || 0) : 0);
      // statementShown (area-model.js) decides for a statement under the facet "Person" (todo B360.8, B589), else its button
      const p_isT = (i) => !!(I && I.nodes[i] && isT(I.nodes[i][0]));
      return C.P.map((p, i) => {
        const key = keyOfInside(i), P = p_isT(i) ? statementShown(key, nodeData(F(), I.nodes[i][0], D0u)) : null;
        const st = (P === null ? showNode(p_isT(i) ? "theorems" : "concepts", p.dk || p.kind) : P) && diffPass(diffOf(i));
        return !!st && facetPass(key);
      });
    }
    // the focus on a subarea (todo B535; not side by side): the nodes of the other subareas recede, pale and without names, as
    // the nodes of the other areas in focus (todo B938; user, 6 December 2026, F4 b)
    function asideNodes() {
      if (!C) return [];
      return C.P.map((p, i) => !multi && !!C.cls && !window.AREA_SELECTION.inFocusSub(Z.sub, C.cls[i]));
    }
    // the nodes not drawn whatever the scale: not chosen, or their kind or their level of importance not chosen (todo B123:
    // filter by importance, only the drawing; "all" or levels separated by commas)
    function hiddenNodes(chosen) {
      if (!C) return [];
      const ch = chosen || chosenNodes();
      return C.P.map((p, i) => !ch[i] || !inSel(Z.kinds, p.kind) || !inSel(Z.imp, String(C.imp[i])));
    }
    // the choice applied: C.chosen (the candidates for the room), C.aside and C.hidden
    function choose() {
      C.aside = asideNodes();
      C.chosen = chosenNodes();
      C.hidden = hiddenNodes(C.chosen);
    }
    function importanceLevels() {
      const out = C.P.map(() => 0), concepts = [], D0 = TZ && TZ.data();
      C.P.forEach((p, i) => {
        const id = p.n[0];
        // a sign of a proof graph: one level for all (todo B1234)
        if (p.dk === "proof-graph") { out[i] = 4; return; }
        if (isT(id) && D0) { const t = D0.get(D0.resolve(id.slice(2), F())); if (t && t.importance >= 1 && t.importance <= 5) { out[i] = t.importance; return; } }
        // The importance of a concept comes from the data in every view, also for an area side by side (folder of the drawn
        // area F(); user, 15 November 2026: "Wichtigkeit IMMER aus den Daten"; finding R11 of the review B295). The estimate
        // from the degree below is left only for a node without a value.
        if (!isT(id)) { const c = conceptOf(id, F()); if (c && c.importance >= 1 && c.importance <= 5) { out[i] = c.importance; return; } }
        concepts.push(i);
      });
      const n = concepts.length;
      concepts.forEach((i) => {
        const d = C.deg[i] || 0, below = concepts.filter((j) => (C.deg[j] || 0) < d).length, same = concepts.filter((j) => (C.deg[j] || 0) === d).length;
        const q = (below + same / 2) / (n || 1);
        out[i] = 1 + Math.max(0, IMP_CUM.findIndex((c) => q <= c));
      });
      return out;
    }
    // The size of the shapes of the inside and the ends of its edges at the current scale; returns kz. Called by labelInside
    // and, at once when a view is applied, by onView of area-zoom.js (todo B484: the names follow a frame later; the shapes
    // must not, else they show one frame in the size of the start of an animation after --zk has ended).
    function sizeInside() {
      if (!C || !gZoom) return null;
      const ref = api.zoomReference();
      // todo B120: the importance (1 … 5) of every node
      if (!C.imp) C.imp = importanceLevels();
      // the points grow less than the view: radius × f^-0.75 at the zoom factor f (1 … 6), so that they stay points
      // times the factor of the slider "node size" (user, 5 November 2026; only the drawing)
      // constant size on the screen at every zoom (user, 7 November 2026): kz turns pixels into graph units
      const kz = ref ? ref.s * ref.g * (state.scale || 1) : api.scale() * nodeScale();
      if (C.kz !== kz) {
        C.kz = kz;
        // the radius by the importance 1 … 5 (todo B120, user, 6 November 2026; the switch "Scale node size by importance" is
        // gone, todo B909); p.m: the radius on the screen (NODE_SHAPES.radius by importance) over the stored radius p.r
        C.P.forEach((p, i) => { p.m = window.NODE_SHAPES.radius(C.imp[i]) / (p.r || 1); });
        // the shape with its sign (form-mark of a derived kind, todo B371.7)
        C.nodeEls.forEach((g, i) => { const k = kz * C.P[i].m; g.querySelectorAll(".form, .form-mark").forEach((sh) => sh.setAttribute("transform", k === 1 ? "" : `scale(${k.toFixed(4)})`)); });
        C.lines.forEach((l) => {
          const A = C.P[l.a], B = C.P[l.b], cv = edgeCurve(A, B, A.r * kz * A.m, B.r * kz * B.m, l.kind);
          l.line.setAttribute("d", cv.d); l.seg = [cv.x1, cv.y1, cv.x2, cv.y2];
        });
      }
      return kz;
    }
    function labelInside() {
      if (!C || !gZoom) return;
      // the visible part in the coordinates of the layer (side by side it is moved by the offset of the area)
      const s = api.scale(), taken = [], V0 = visible(), z0 = zone();
      const V = Object.assign({}, V0, { x: V0.x - (z0.dx || 0), y: V0.y - (z0.dy || 0) });
      if (!C.chosen) choose();
      sizeInside();
      // the names and circles of the marks are obstacles as well (their screen boxes in graph units, moved as V)
      const inv = svg.getScreenCTM().inverse(), toG = (x, y) => { const q = svg.createSVGPoint(); q.x = x; q.y = y; return q.matrixTransform(inv); };
      const pxBox = (b) => { const a = toG(b.left, b.top), c = toG(b.right, b.bottom); return { x0: a.x - (z0.dx || 0), y0: a.y - (z0.dy || 0), x1: c.x - (z0.dx || 0), y1: c.y - (z0.dy || 0) }; };
      const boxOf = (e) => pxBox(e.getBoundingClientRect());
      const fixed = [...gZoom.querySelectorAll(".zmarke-name, .zkreis")].map(boxOf);
      const meets = (r, t) => r.x0 < t.x1 && t.x0 < r.x1 && r.y0 < t.y1 && t.y0 < r.y1;
      // Names of the classes (layout B), after the nodes and their names (todo B1141, rule 2 of the cloud prompt; user,
      // 10 December 2026: "Area- und Subarea Namen dürfen Knoten und Label nicht verdrängen"): only where they meet no shape and
      // no name of a node shown; 0.85 times the names of the nodes, at least 15 px. Todo B117
      // (user, 6 November 2026): every place of the class (its cells nearest to its centroid) inside the visible part whose
      // box meets no other name is scored, and the best taken: points covered (3 each), edges crossed (1 each), samples of a
      // margin around the box outside the own region (2 each), distance from the centroid (1 per 40 px). Only a box that lies
      // wholly in its own subarea (its region cut by the clip of the regions, samples every 3 px on the box and its middle
      // line) is a place (todo B240, user, 12 November 2026: "Teilgebietsnamen in dieser Auflösung wohl besser ganz
      // ausblenden, Grenzen genügen"); hidden if there is no place, the borders suffice. Then the edges are pale in the boxes
      // of the names shown (mask).
      // switch "Labels": without the names of the areas (here the classes) and of the nodes, they need no room
      const noAreaNames = !state.classNames, noNodeNames = !state.nodeNames;
      // the edges as their chords (they are curves since todo B166; the chord is near enough for the scores of the names)
      const segs = C.lines.filter((l) => l.line.style.display !== "none").map((l) => l.seg);
      // does the segment meet the box (Liang–Barsky)
      const crosses = ([x1, y1, x2, y2], r) => {
        let t0 = 0, t1 = 1;
        const dx = x2 - x1, dy = y2 - y1;
        for (const [pp, qq] of [[-dx, x1 - r.x0], [dx, r.x1 - x1], [-dy, y1 - r.y0], [dy, r.y1 - y1]]) {
          if (pp === 0) { if (qq < 0) return false; continue; }
          const u = qq / pp;
          if (pp < 0) { if (u > t1) return false; if (u > t0) t0 = u; } else { if (u < t0) return false; if (u < t1) t1 = u; }
        }
        return true;
      };
      const regionPaths = (C.map && C.map.regionPaths) || [], pt = svg.createSVGPoint();
      const inRegion = (ci, x, y) => { const path = regionPaths[ci]; if (!path || !path.isPointInFill) return true; pt.x = x; pt.y = y; return path.isPointInFill(pt); };
      const clipPath = C.map && C.map.clipPath, inClip = (x, y) => { if (!clipPath || !clipPath.isPointInFill) return true; pt.x = x; pt.y = y; return clipPath.isPointInFill(pt); };
      // the box of a name wholly in the subarea ci: samples every 3 px of the screen on its sides and its middle line
      const boxInside = (ci, r) => {
        const st = 3 * s, nx = Math.max(2, Math.ceil((r.x1 - r.x0) / st)), ny = Math.max(2, Math.ceil((r.y1 - r.y0) / st)), ym = (r.y0 + r.y1) / 2;
        const ok = (x, y) => inRegion(ci, x, y) && inClip(x, y);
        for (let i = 0; i <= nx; i++) { const x = r.x0 + ((r.x1 - r.x0) * i) / nx; if (!ok(x, r.y0) || !ok(x, r.y1) || !ok(x, ym)) return false; }
        for (let j = 1; j < ny; j++) { const y = r.y0 + ((r.y1 - r.y0) * j) / ny; if (!ok(r.x0, y) || !ok(r.x1, y)) return false; }
        return true;
      };
      const GR0 = zoomGrowth(), CN = window.AREA_CURVED_NAMES, bendK = 1 + 2 * CN.MAX_BEND;
      // occ: the boxes of the shapes and names of the nodes shown (pixels of the screen), given by placeInside once decided
      placeInside(V, s, noNodeNames, (occPx) => placeClassNames(occPx.map(pxBox)));
      function placeClassNames(occ) {
      const shownNames = [];
      (C.classNames || []).forEach((cn) => {
        // larger than before (13.5 px) and growing with the zoom as the names of the nodes do: 0.85 times their size, at least
        // 15 px (todo B452, S414)
        const t = cn.el, cfs = Math.max(15, 0.85 * 11 * GR0.f * (state.fontSize || 1)) * s;
        if (noAreaNames) { t.style.visibility = "hidden"; return; }
        t.style.fontSize = cfs.toFixed(4) + "px";
        t.style.strokeWidth = (3 * s).toFixed(4) + "px";
        // The name is written straight and centred at the origin of its group and measured once (getBBox); the box at an
        // anchor is that box moved there, made higher by the bend of the curve (as placeNamesInside of area-subareas.js).
        // Without a free anchor the name is hidden.
        const gt = t.parentNode, NS = "http://www.w3.org/2000/svg";
        t.textContent = ""; t.setAttribute("x", 0); t.setAttribute("y", 0); t.setAttribute("text-anchor", "middle"); t.setAttribute("dominant-baseline", "central");
        cn.lines.forEach((line, k) => { const ts = document.createElementNS(NS, "tspan"); ts.setAttribute("x", 0); ts.setAttribute("y", ((k - (cn.lines.length - 1) / 2) * 1.15 * cfs).toFixed(3)); ts.textContent = line; t.appendChild(ts); });
        const bb = t.getBBox(), hw = bb.width / 2 + s, hh = (bb.height * bendK + bb.width * CN.MAX_BEND) / 2;
        let pick = null;
        for (const q of cn.anchors) {
          if (q.x < V.x || q.x > V.x + V.w || q.y < V.y || q.y > V.y + V.h) continue;
          const r = { x0: q.x - hw, x1: q.x + hw, y0: q.y - hh, y1: q.y + hh };
          if (r.x0 < V.x || r.x1 > V.x + V.w || r.y0 < V.y || r.y1 > V.y + V.h || taken.some((o) => meets(r, o)) || fixed.some((o) => meets(r, o)) || occ.some((o) => meets(r, o)) || !boxInside(cn.ci, r)) continue;
          let score = segs.filter((g) => crosses(g, r)).length;
          // a margin of 6 px around the box in its region
          const m = 6 * s;
          [r.x0 - m, (r.x0 + r.x1) / 2, r.x1 + m].forEach((x) => [r.y0 - m, (r.y0 + r.y1) / 2, r.y1 + m].forEach((yy) => { if (!inRegion(cn.ci, x, yy)) score += 2; }));
          if (cn.centre) score += Math.hypot(q.x - cn.centre.x, q.y - cn.centre.y) / (40 * s);
          if (!pick || score < pick.score) pick = { q, r, score };
        }
        t.style.visibility = pick ? "" : "hidden";
        if (!pick) return;
        gt.setAttribute("transform", `translate(${pick.q.x.toFixed(3)},${pick.q.y.toFixed(3)})`);
        taken.push(pick.r);
        shownNames.push(pick.r);
        // the curve after the shape of the region (read after the write of the place, written last)
        const path = regionPaths[cn.ci], mo = path && path.getScreenCTM(), mp = gt.getScreenCTM();
        const cv = mo && mp ? CN.measureCurve(CN.outlineSamples("zk-" + F() + "-" + cn.ci, path), mp.inverse().multiply(mo), bb, cn.lines) : null;
        if (cv) CN.writeCurve(idOf("zk-kurve-" + cn.ci), t, cn.lines, cv);
      });
      // the edges inside pale in the boxes of the names shown (black in the mask: 25 % of the edge stays)
      if (C.nameMask && C.gIn && !Z.trans) {
        const M2 = C.nameMask;
        Object.entries({ x: -1e5, y: -1e5, width: 2e5, height: 2e5 }).forEach(([k, v]) => M2.all.setAttribute(k, String(v)));
        M2.g.innerHTML = "";
        shownNames.forEach((r) => el("rect", { x: (r.x0 - 2 * s).toFixed(2), y: (r.y0 - s).toFixed(2), width: (r.x1 - r.x0 + 4 * s).toFixed(2), height: (r.y1 - r.y0 + 2 * s).toFixed(2), rx: (3 * s).toFixed(2), fill: "#404040" }, M2.g));
        C.gIn.setAttribute("mask", `url(#${idOf("zoom-namen-maske")})`);
      }
      }
    }
    // Which nodes show and where their names stand: the one table of thresholds of map, focus and areas side by side
    // (area-map-room.js, NODE_ROOM.table; todo B260, B1146; todo B235, user: "es drüfen der Zoomstufe entsprechend einzelne
    // Knoten auch wieder ausgeblendet werden sonst wird es zu eng!"). Candidates of the table are all nodes chosen (C.chosen)
    // outside the other subareas, at their places on the map; shown are those of the picture and its rim (PAN_RIM) that the
    // table shows at the zoom of the growth. The selected node always shows and comes first (its neighbourhood is drawn in a
    // layer of its own, area-pin.js); the methods of this area (area-map-nodes.js) always show and place their names in the
    // room the nodes leave. The names of subareas and marks are background and take no room from the nodes (todo B1141). Nodes without room
    // are not drawn (display none), so their edges and names go with them (area-edge-ends.js).
    // With a kind switched on the nodes with an edge of the kind chosen come first (roomLinks, todo B241). Sets C.noRoom and
    // C.room (the candidates for tests/test-basics.js, rules 13 and 20). The names are written at the places decided: those
    // of the nodes in units of the picture (unit s), those of methods in pixels.
    function placeInside(V, s, noNames, after) {
      // the road map view (todo B667): the nodes as in the diagram, the important ones in a white circle (RMd.ringOf, dress)
      const RMd = deps.roadmap, RMx = RMd && RMd.active() ? RMd : null;
      const GR = zoomGrowth(), m = 20 * s, S = state.selection, ND = window.NODE_DRAW, D0u = TZ && TZ.data(), names = !noNames;
      const shortOf = (nm) => cutName(nm, 30), first = C.nodeEls.find(Boolean), lctm = first ? first.parentNode.getScreenCTM() : null;
      const extras = (deps.extraNames ? deps.extraNames(F()) : []).filter((it) => it.g.isConnected);
      const units = [], tAll = [];
      // the unit of the node i of the inside for the decision (pixels of the screen)
      const nodeUnit = (p, i) => {
        const key = keyOfInside(i), q = new DOMPoint(p.x, p.y).matrixTransform(lctm), r = window.NODE_SHAPES.radius(C.imp[i]) * nodeScale();
        const keep = !!S && S.kind === "node" && S.key === key;
        return { i, key, id: F() + "|" + key, x: q.x, y: q.y, r, ring: RMx ? RMx.ringOf(C.imp[i] || 1, r) : 0, kind: p.kind, ext: 0, imp: C.imp[i] || 1, ord: i, keep, always: keep, linkable: !C.hidden[i],
          label: p.n[6], labelShort: shortOf(p.n[6]), mx: p.x, my: p.y };
      };
      // the candidates of the table at their places on the map (units of the <svg>), whatever the view; units: those of the
      // picture and its rim (PAN_RIM of its width and height outside it, so that a pan shows them at once; todo B295)
      const toMap = lctm ? svg.getScreenCTM().inverse().multiply(lctm) : null;
      const rx = ND.PAN_RIM * V.w, ry = ND.PAN_RIM * V.h, asideIdx = [];
      if (lctm) C.P.forEach((p, i) => {
        if (!C.chosen[i]) return;
        const inPic = p.x > V.x - m && p.x < V.x + V.w + m && p.y > V.y - m && p.y < V.y + V.h + m;
        // the nodes of the other subareas are decided after the others, without names (placeAside)
        if (C.aside[i]) { if (!C.hidden[i] && inPic) asideIdx.push(i); return; }
        const u = nodeUnit(p, i), q = new DOMPoint(p.x, p.y).matrixTransform(toMap);
        tAll.push({ id: u.id, key: u.key, mx: q.x, my: q.y, r: u.r, kind: u.kind, ext: 0, imp: u.imp, ord: u.ord, linkable: u.linkable, keep: u.keep, label: u.label, labelShort: u.labelShort });
        if (inPic || (p.x > V.x - rx && p.x < V.x + V.w + rx && p.y > V.y - ry && p.y < V.y + V.h + ry)) { u.pic = inPic; units.push(u); }
      });
      // the methods and theories of the area: candidates of the table like the nodes, by their importance (todo B1393)
      const sctm = svg.getScreenCTM(), extra = [], placedUnits = [];
      extras.filter((it) => it.g.classList.contains("em-methode")).forEach((it, j) => {
        const q = new DOMPoint(it.x, it.y).matrixTransform(sctm), keep = !!S && S.kind === "node" && S.key === it.key;
        const u = { it, key: it.key, id: F() + "|" + it.key, x: q.x, y: q.y, r: it.rs || 4, kind: it.kind || "method", ext: 0, imp: it.imp || 1, ord: 1e6 + j, keep, always: keep, linkable: true, label: it.name, labelShort: shortOf(it.name), mx: it.x, my: it.y, pic: true };
        tAll.push({ id: u.id, key: u.key, mx: u.mx, my: u.my, r: u.r, kind: u.kind, ext: 0, imp: u.imp, ord: u.ord, linkable: true, keep, label: u.label, labelShort: u.labelShort });
        units.push(u); placedUnits.push(u);
      });
      const all = units.concat(extra);
      const met = names ? ND.nameMetrics(svg, all.flatMap((u) => [u.label, u.labelShort]), 11 * GR.f) : [];
      all.forEach((u, j) => {
        u.places = ND.namePlaces(u.ring || u.r, GR.f, { ext: u.ext || 0 });
        if (names) { u.m = met[2 * j]; u.m1 = u.labelShort !== u.label ? met[2 * j + 1] : null; }
      });
      const links = roomLinks();
      const opts = { GR, s: api.scale(), gnf: state.fontSize || 1, named: names, all: Z.allNodes, ends: shownEnds(tAll), links, linkKey: links ? roomKey() : "",
        ringOf: RMx ? (imp, r) => RMx.ringOf(imp, r) : null, ringKey: RMx ? "roadmap" : "", frame: window.NODE_ROOM.FREE, taken: [], namesExtra: names, linkedOf: linkedKeys };
      // Side by side one decision for the nodes of all areas shown (todo B463, S167; R3): deps.room (area-multi-areas.js) gathers
      // the jobs of every inside, decides once with all of them (one table) and gives each inside the common result (apply);
      // so no name lies over a name or a node of another area. Alone the inside decides by itself.
      if (deps.room) deps.room({ all: tAll, units, extra, opts, apply }); else apply(ROOM.decide({ all: tAll, units, extra, opts }), []);
      // the boxes a later decision must leave free: those taken before, the borders, and the shapes and names of the decision got
      function takenBy(got, takenAll, font, gnf) {
        const t = takenAll.slice();
        got.forEach((v, u) => {
          const a = Math.max(1.2 * u.r, u.ring || 0), e = u.ext || 0;
          t.push({ left: u.x - a, right: u.x + a + e, top: u.y - a - e, bottom: u.y + a });
          if (v.place && (v.short ? u.m1 : u.m)) t.push(ND.nameBox(v.short ? u.m1 : u.m, font, gnf, u.x, u.y, v.place));
        });
        return t;
      }
      // the nodes of the other subareas (C.aside) where their shapes have room beside the shapes and names decided, without names
      // (as showNeighbours of area-map-nodes.js does for the other areas)
      function placeAside(got, takenAll) {
        if (!asideIdx.length) return;
        const font = 11 * GR.f, gnf = state.fontSize || 1, au = asideIdx.map((i) => nodeUnit(C.P[i], i));
        au.forEach((u) => { u.places = ND.namePlaces(u.ring || u.r, GR.f, {}); });
        window.NODE_ROOM.placeNodes(au, { font, gnf, frame: window.NODE_ROOM.FREE, taken: takenBy(got, takenAll, font, gnf), all: Z.allNodes, names: false, links: null })
          .forEach((res, u) => { C.noRoom[u.i] = false; });
      }
      // got: Map unit → result (side by side also the units of the other areas), takenAll: the boxes taken of all areas
      function apply(got, takenAll) {
        C.noRoom = C.P.map(() => true);
        units.forEach((u) => { if (u.i != null && got.has(u)) C.noRoom[u.i] = false; });
        placedUnits.forEach((u) => { const hide = !got.has(u); if ((u.it.g.style.display === "none") !== hide) u.it.g.style.display = hide ? "none" : ""; });
        placeAside(got, takenAll || []);
        C.nodeEls.forEach((g, i) => {
          const off = C.hidden[i] || C.noRoom[i];
          g.style.display = off ? "none" : "";
          g.classList.toggle("abseits", !!C.aside[i]);
          // an important node in its white circle (road map view, todo B667) or without it
          if (RMd) { if (RMx && !off) RMd.dress(g, { imp: C.imp[i], r: window.NODE_SHAPES.radius(C.imp[i]) * nodeScale(), scale: s }); else if (g.__rm) RMd.undress(g); }
        });
        // the candidates of the picture for tests/test-basics.js (rules 13 and 20)
        C.room = all.filter((u) => u.pic).map((u) => ({ zone: F(), key: u.key, folder: F(), mx: u.mx, my: u.my, name: u.label, short: u.labelShort, kind: u.kind, x: u.x, y: u.y, r: u.r, ext: u.ext || 0, n: 0, side: null, imp: u.imp,
          keep: !!u.keep, always: !!u.always, wants: !!(u.always || u.linkable), room: got.has(u), shown: got.has(u) && !!(u.always || u.linkable), names, at: got.has(u) ? got.get(u).at : null,
          box: got.get(u) && got.get(u).place ? ND.nameBox(got.get(u).short ? u.m1 : u.m, 11 * GR.f, state.fontSize || 1, u.x, u.y, got.get(u).place) : null }));
        // the obstacles of the names of the areas in focus (todo B1220; user, 14 December 2026, S531): these nodes shown and their
        // names, in pixels of the screen of this decision (read by nameObstacles of area-map-nodes.js)
        if (F() === Z.folder) C.occupied = { el: svg, ctm: svg.getScreenCTM(), boxes: C.room.filter((c) => c.shown).flatMap((c) => [{ left: c.x - c.r, right: c.x + c.r, top: c.y - c.r, bottom: c.y + c.r }].concat(c.box ? [c.box] : [])) };
        if (F() === Z.folder && api.scheduleDeclutter) api.scheduleDeclutter();
        // the names written at their places (hidden where there is none)
        const fs = 11 * s * GR.f;
        C.nodeEls.forEach((g) => { const t = ND.nameOf(g); if (t) t.style.visibility = "hidden"; });
        extras.forEach((it) => { if (it.text) it.text.style.visibility = "hidden"; });
        // the name of a unit written at the place res of the decision
        const writeName = (u, res) => {
          if (!res || !res.place || (u.i != null && C.hidden[u.i])) return;
          const [x, y, anchor] = res.place;
          // the text: the name of the node or of the method (pixels)
          const ex = u.it;
          let t, unit = s;
          if (ex) {
            if (!ex.text) ex.text = ND.nodeName(ex.lift || ex.g, ex.name, { cls: "mk-name", node: ex.g });
            t = ex.text; unit = 1;
            const nm = res.short ? ex.shortName || shortOf(ex.name) : ex.name;
            if (ex.shownName !== nm) { ND.setName(t, nm); ex.shownName = nm; }
          } else {
            t = ND.nameOf(C.nodeEls[u.i]);
            if (!t) return;
            t.style.fontSize = fs.toFixed(4) + "px"; t.style.strokeWidth = (3 * s).toFixed(4) + "px";
            const nm = res.short ? u.labelShort : u.label;
            if (t.dataset.shown !== nm) { ND.setName(t, nm); t.dataset.shown = nm; }
          }
          t.setAttribute("x", (x * unit).toFixed(3)); t.setAttribute("y", (y * unit).toFixed(3)); t.setAttribute("text-anchor", anchor); t.style.visibility = "";
        };
        if (names) all.forEach((u) => writeName(u, got.get(u)));
        ND.syncNames();
        // the names of the subareas after the nodes, beside their shapes and names (labelInside)
        if (after) after(all.filter((u) => got.has(u)).flatMap((u) => {
          const a = Math.max(1.2 * u.r, u.ring || 0), res = got.get(u), out = [{ left: u.x - a, right: u.x + a, top: u.y - a, bottom: u.y + a }];
          if (names && res.place && (res.short ? u.m1 : u.m)) out.push(ND.nameBox(res.short ? u.m1 : u.m, 11 * GR.f, state.fontSize || 1, u.x, u.y, res.place));
          return out;
        }));
      }
    }
    // a neighbouring area around the open area (island or circle on the ring; S2, S3): tooltip as on the map with the number
    // of edges; a click selects the area as on the map (click rule, todo B189), a double click enlarges it
    function wireMark(g, m) {
      const T = { kind: "area", key: m.ou.key }, S = state.selection;
      if (S && S.kind === "area" && S.key === m.ou.key) g.classList.add("gewaehlt");
      g.addEventListener("click", (ev) => { ev.stopPropagation(); if (api.dragged() || ev.detail > 1) return; click(T); });
      g.addEventListener("contextmenu", (ev) => { ev.preventDefault(); ev.stopPropagation(); if (!api.dragged()) menu(T, ev); });
      g.addEventListener("dblclick", (ev) => { ev.stopPropagation(); if (api.dragged() || Z.anim) return; api.tip.hidden = true; openTarget(T); });
      g.addEventListener("mouseenter", (ev) => {
        C.gOut.classList.add("fokus"); C.outLines.forEach((l) => l.el.classList.toggle("zhell", l.ou === m.ou));
        const n = m.list ? m.list.length : m.n;
        api.tip.innerHTML = api.areaTip(m.ou) + (n ? `<br><small>${num(n)} edge${n === 1 ? "" : "s"} with this area</small>` : ""); api.tip.hidden = false; api.moveTip(ev);
      });
      g.addEventListener("mousemove", api.moveTip);
      g.addEventListener("mouseleave", () => { api.tip.hidden = true; C.gOut.classList.remove("fokus"); C.outLines.forEach((l) => l.el.classList.remove("zhell")); markInside(); });
    }
    // Without islands and rings (S5, S6): the edges to other areas end at the points of these areas on the toned map (the
    // map stays under the open area); a target outside the picture lets its edge run out at the border. "Bring targets
    // into view" (Z.bring, &bring=1) sets such a target at the border of the picture where its edge crosses it (a small
    // circle with the symbol of the area), moved a little where two would overlap; the edges then end there.
    function placeOutsideMap() {
      const V = visible(), s = V.s, AL0 = window.AREA_LAYOUT;
      const kz = sizeInside();
      C.gOut.innerHTML = ""; C.gMarks.innerHTML = "";
      C.outLines = []; C.marks = [];
      const KR = 10, pad = 22 * s, box = { x0: V.x + pad, y0: V.y + pad + 0, x1: V.x + V.w - pad, y1: V.y + V.h - pad };
      const inBox = (q) => q.x >= box.x0 && q.x <= box.x1 && q.y >= box.y0 && q.y <= box.y1;
      // the point where the segment from a to b leaves the box (a inside)
      const cross = (a, b) => {
        let t = 1;
        const dx = b.x - a.x, dy = b.y - a.y;
        if (dx > 0) t = Math.min(t, (box.x1 - a.x) / dx); else if (dx < 0) t = Math.min(t, (box.x0 - a.x) / dx);
        if (dy > 0) t = Math.min(t, (box.y1 - a.y) / dy); else if (dy < 0) t = Math.min(t, (box.y0 - a.y) / dy);
        return { x: a.x + dx * t, y: a.y + dy * t };
      };
      const marks = [], bandOn = bandsInArea(), minN = state.min.areas || 1;
      // the bands of a neighbour: per kind chosen, the number of single edges (both directions), at least the threshold of
      // the panel "Relations" (todo B873)
      // (the methods, todo B152, and the theories, todo B314: their counts from C.E.placed, kind → neighbour → number; a
      // neighbour joined only by them has no single edges)
      const placedOn = [...(C.E.placed || new Map())].filter(([k]) => inSel(Z.edges, k));
      const bandsOf = (list, ou) => { const c = new Map(); list.forEach((e) => { if (inSel(Z.edges, e.kind)) c.set(e.kind, (c.get(e.kind) || 0) + 1); }); placedOn.forEach(([k, m]) => { if (m.get(ou)) c.set(k, m.get(ou)); }); return [...c.entries()].filter(([, n]) => n >= minN); };
      const outs = new Map(C.E.outside);
      placedOn.forEach(([, m]) => m.forEach((n, ou) => { if (!outs.has(ou)) outs.set(ou, []); }));
      // side by side (todo B102): the edges to the other areas shown are drawn by area-multi-areas.js; the points of the areas
      // not shown keep their direction (in the coordinates of the moved layer); no marks at the border
      const z0 = zone(), skip = z0.skip;
      outs.forEach((list, ou) => {
        if (skip && ou.folder && skip.has(ou.folder.folder)) return;
        const target = multi ? { x: ou.x - (z0.dx || 0), y: ou.y - (z0.dy || 0) } : { x: ou.x, y: ou.y }, m = { ou, list, n: list.length, x: target.x, y: target.y, onMap: true, bands: bandOn ? bandsOf(list, ou) : [] };
        const anyShown = m.bands.length > 0 || list.some((e) => edgeShown(e.kind, e.node, undefined, !!e.out) && !nodeHidden(e.node));
        if (Z.bring && !multi && anyShown && !inBox(target)) {
          const q = cross({ x: C.cx, y: C.cy }, target);
          Object.assign(m, { x: q.x, y: q.y, onMap: false });
        }
        marks.push(m);
      });
      // marks at the border that overlap are moved apart along the border (a few rounds)
      const atBorder = marks.filter((m) => !m.onMap), gap = (2 * KR + 6) * s;
      for (let round = 0; round < 8; round++) {
        let moved = false;
        for (let i = 0; i < atBorder.length; i++) for (let j = i + 1; j < atBorder.length; j++) {
          const a = atBorder[i], b = atBorder[j], d = Math.hypot(b.x - a.x, b.y - a.y);
          if (d >= gap) continue;
          const onV = (q) => Math.abs(q.x - box.x0) < 1e-6 || Math.abs(q.x - box.x1) < 1e-6, push = (gap - d) / 2 + 0.5 * s;
          [[a, -1], [b, 1]].forEach(([q, sg]) => { if (onV(q)) q.y = Math.max(box.y0, Math.min(box.y1, q.y + sg * push * Math.sign((b.y - a.y) || 1))); else q.x = Math.max(box.x0, Math.min(box.x1, q.x + sg * push * Math.sign((b.x - a.x) || 1))); });
          moved = true;
        }
        if (!moved) break;
      }
      // the bands to the neighbours are the bands of the map (area-graph-bands.js, todo B188); m.bands only says whether a
      // neighbour has any, for its mark at the border
      // the external edges of the check box "external edges" (todo B143) end as stubs about STUB_PX beyond the outline of the
      // area, toward the point of the other area (AREA_STUBS.cut; the same curve and drawer as the whole edge, R3); the test
      // switch bring keeps their whole edges; side by side the edges to the areas not shown are only stubs, with
      // the check box "external edges" (todo B102, decision 12 of the plan)
      const STUB_PX = 40, stubs = (multi ? !!state.ext : !!state.ext && !Z.bring) && window.AREA_STUBS && GEO();
      const outline = stubs ? outlinePts(GEO()) : null, ST = window.AREA_STUBS;
      const insideArea = (q) => ST.inPoly(outline, q), away = (q) => ST.outlineDist(outline, q);
      const outShown = (e) => edgeShown(e.kind, e.node, undefined, !!e.out) && (!multi || !!stubs) && !nodeAside(e.node);
      marks.forEach((m) => {
        const stop = m.onMap ? (m.ou.r || 8) * 0.6 : (KR + 1.5) * s;
        m.list.forEach((e) => {
          const p = C.P[e.node], cv = outCurve({ x: p.x, y: p.y, r: p.r * kz * p.m }, m, stop, !!e.out, e.kind);
          const st = stubs && outShown(e) ? ST.cut(cv, insideArea, STUB_PX * s, !e.out, away) : null;
          const l = edgePath(C.gOut, st ? st.d : cv.d, { kind: e.kind, cls: "zoom-aussen-kante " + e.kind + (st ? " stummel" : ""), colour: "style" });
          const tips = window.AREA_TIP;
          tips.wireEdge(l, () => {
            const entry = model.lookupAny(e.other.type + "|" + e.other.f.prefix + ":" + e.other.id);
            const name = entry && entry.e ? entry.e.name : m.ou.label;
            return tips.mapEdge(e.kind, ...(e.out ? [p.n[6], name] : [name, p.n[6]]));
          }, api);
          if (!outShown(e) || (multi && !st)) l.style.display = "none";
          // a stub has one end (its free end lies beyond the outline by design); a whole edge ends at the point of the other area
          // on the map or at its mark at the border (area-edge-ends.js, todo B233)
          if (st) window.AREA_EDGE_ENDS.link(l, C.nodeEls[e.node]);
          else window.AREA_EDGE_ENDS.link(l, C.nodeEls[e.node], () => (m.onMap ? m.ou.g : m.g) || null);
          C.outLines.push({ el: l, ou: m.ou, node: e.node, kind: e.kind, out: !!e.out, seg: [cv.x1, cv.y1, cv.x2, cv.y2] });
        });
        if (m.onMap) return;
        const g = el("g", { class: "zmarke zrand", "data-folder": m.ou.folder.folder, transform: `translate(${m.x.toFixed(2)},${m.y.toFixed(2)})` }, C.gMarks);
        el("circle", { r: (KR * s).toFixed(3), fill: m.ou.F.color, class: "zkreis-form" }, g);
        if (AL0) el("g", { class: "symbol-mark" }, g).innerHTML = AL0.symbolMarkup(AL0.SYMBOL[m.ou.folder.folder], KR * s, m.ou.F.color);
        wireMark(g, m);
        m.g = g;
        C.marks.push(m);
      });
    }
    function placeOutside() {
      if (!C) return;
      placeOutsideMap();
    }
    // the hexagon of the subarea sk ("<folder>|<ci>") of the inside drawn: { x, y, g }, null for another area (the waves of the
    // dictionaries, area-analogy.js, todo B486)
    const subareaPlace = (sk) => { const [f, ci] = String(sk).split("|"); return C && C.hex && f === F() ? C.hex.get(+ci) || null : null; };
    const keyOfInside = (i) => { const id = C.P[i].n[0], t = isT(id), raw = t ? id.slice(2) : id, a = areaOf(F()); return keyOf(t, a ? a.prefix : "", raw); };
    return { layer, landHost, edgeShown, contents, clearInterior, forgetInterior, buildInterior, drawClassRegions, classOutlines, markInside, hiddenNodes, importanceLevels, labelInside, sizeInside, placeOutside, keyOfInside, nodeHidden, registerAll, applyShown, subareaPlace };
  } };
})();
