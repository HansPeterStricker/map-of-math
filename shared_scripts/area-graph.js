// Landscape of Mathematics (G3, graphs/areas.html; user, 3 November 2026). Computed in the browser from the concept and
// theorem data of all folders of graphs/ (list in shared_scripts/areas.js); there is no data file of its own.
//
// Nodes. Level "areas": one node per folder, plus a grey node per two-digit MSC class for nodes without a home folder
// (area "basic" whose first MSC class has no folder, e.g. "15 Linear and multilinear algebra"). Level "classes": one
// node per folder and three-digit MSC class (the first entry of `msc`), grouped by folder in sectors, and the same grey
// nodes in a sector of their own. A node belongs to the folder of its file; a node with area "basic" whose class does
// have a home folder (13A, 52B, 14M …) counts for that folder. The home folder of a class is the folder with nodes of
// that class whose MSC list in areas.js names it most precisely (then: most nodes); a class without nodes belongs to
// the folder whose MSC list names it (13P -> 13), else to no folder (grey).
//
// Edges, from X to Y (Y uses X); between two nodes at most one edge per kind and direction, its strength the number of
// single edges:
//   def    a concept of X is in `uses` or `isA` of a concept of Y (also in alternative definitions)
//   stmt   a concept of X is in `concepts` of a theorem of Y
//   proof  a theorem of X is a premise of a proof of a theorem of Y (`premises` of the entries of `proofs`; the first
//          entry is the standard proof, the further proofs are counted apart)
//   method a method of X (data/methods.js of folder X, its home) is named in `methods` of some proof of a theorem of Y
//          (todo B152, user, 10 November 2026: "Methoden->Satz funktioniert nicht auf Gebietsebene"); every proof counts
//          (no alternative-only part), as for the arrows from methods on the map; only where the page loads methods.js
//   msc    a node of Y has, not in the first place, an MSC class whose home is X (stands in for "correspondence" and
//          "analogy", which have no fields in the data yet)
// References with a prefix (top:manifold) point to the node in the folder of the prefix (prefixes in the register,
// shared_scripts/areas.js, which also holds the colours of the classes).
//
// Layout: the nodes on a circle; the order makes the sum of strength × angular distance small (pairs exchanged as long
// as the sum falls; deterministic). At the level of classes the folders keep the order of the level of areas and only
// the classes within a sector are exchanged. Edges are bands curved towards the centre, wide at X and narrow at Y.
// Address: #level=areas|classes, &layout=force, &min=<n>, &sel=<node key> or &pair=<from key>><to key>.
// Since 4 November 2026 (todo B92) the level of areas uses shared_scripts/area-layout.js: seven groups with colours,
// layout A (circle sorted by group) and C₃ (force-directed), switched with an animated change.
(function () {
  "use strict";
  if (typeof document === "undefined" || !document.getElementById("areas")) return;

  // ------------------------------------------------------------ page
  const G = window.AREA_GRAPH_BUILD(window);
  if (G.missing.length) console.warn("graph of areas: unknown references\n" + G.missing.join("\n"));
  // folders whose data or settings did not load (todo B295, R7; area-graph-build.js)
  // They are said in the console and, so that a page with missing areas is not taken for the whole map, in a line of the
  // toolbar (todo B341, finding R7 of the review B295); without a problem the line does not exist.
  const loadProblems = window.AREA_GRAPH_BUILD.loadProblems(window, G);
  loadProblems.forEach((m) => console.warn(m));
  if (loadProblems.length) {
    const head = document.querySelector("header.leiste"), note = document.createElement("div");
    note.className = "lade-hinweis";
    note.setAttribute("role", "alert");
    note.textContent = "The page is incomplete: " + loadProblems.map((m) => m.replace(/^graph of areas: /, "")).join("; ");
    if (head) head.appendChild(note);
  }
  const NS = "http://www.w3.org/2000/svg";
  const el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const SUP = { 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹", "+": "⁺", "-": "⁻", "−": "⁻", n: "ⁿ", i: "ⁱ", d: "ᵈ", k: "ᵏ", m: "ᵐ", p: "ᵖ", e: "ᵉ", r: "ʳ", x: "ˣ", "*": "*" };
  const SUB = { 0: "₀", 1: "₁", 2: "₂", 3: "₃", 4: "₄", 5: "₅", 6: "₆", 7: "₇", 8: "₈", 9: "₉", "+": "₊", "-": "₋", "−": "₋", n: "ₙ", k: "ₖ", p: "ₚ", i: "ᵢ", m: "ₘ", e: "ₑ", x: "ₓ" };
  const conv = (t, map, mark) => ([...t].every((ch) => map[ch]) ? [...t].map((ch) => map[ch]).join("") : mark + t);
  const plain = (n) => n.replace(/<sup>(.*?)<\/sup>/g, (m, t) => conv(t, SUP, "^")).replace(/<sub>(.*?)<\/sub>/g, (m, t) => conv(t, SUB, "_")).replace(/<\/?[A-Za-z][^>]*>/g, "");
  // the kinds with a chip: all but msc; a kind with whenUsed only when the data have a single edge of it (todo B610.4)
  const USED_KINDS = G.KINDS.filter((k) => k.key !== "msc" && (!k.whenUsed || G.singles.some((s) => s.kind === k.key)));
  // every number of the page with a thousands comma, "2,803" (user, 7 November 2026); one place for all scripts of the page
  window.FMT_NUM = (n) => Number(n).toLocaleString("en-US");
  const fmtN = window.FMT_NUM;
  const KIND = new Map(G.KINDS.map((k, i) => [k.key, Object.assign(k, { i })]));
  // the default kind of edges, needed by the state before area-graph-address.js is created (todo B164)
  const { DEFAULT_EDGE_KIND } = window.AREA_GRAPH_ADDRESS;

  // The state of the page: every field with its default in initialState of area-toolbar-rules.js (todo B341, finding R4 of the
  // review B295; R1). Hexagonal borders and no gap by default (user, 7 November 2026).
  const state = window.AREA_TOOLBAR_RULES.initialState(DEFAULT_EDGE_KIND);
  // the classes of the <svg> that stand for a switch of the state (names of areas, subareas and entities, thin borders): set
  // here from the state and nowhere else; nothing reads them as state (todo B341, R4 step 3)
  function syncClasses() {
    // where: the grouping, the areas side by side and the proof tree, which decide whether the road map view is drawn (todo B490.7)
    const C = window.AREA_TOOLBAR_RULES.classesOf(state, hooks.roadmapWhere ? hooks.roadmapWhere() : { grouping: AL && AL.GROUPING });
    Object.keys(C).forEach((c) => svg.classList.toggle(c, C[c]));
  }

  // ------------------------------------------------------------ order on the circle
  // level of areas (todo B92, user, 4 November 2026): with shared_scripts/area-layout.js the areas stand in seven
  // groups, each a shade of the colour of its group, on the circle sorted by group (layout A); a switch moves them to
  // the force-directed layout C₃ and back. Without that file the old order (one group, arc length only) stays.
  const AL = window.AREA_LAYOUT;
  // groups, order on the circle, radii, layout E2 of the map (area-graph-layout.js, todo B164)
  const GL = window.AREA_GRAPH_LAYOUT.create({ AL, G, state });
  const { byCode, grayList, allAreas, GROUPS, GEO, getSizeMix, setSizeMix, getSizeAnim, setSizeAnim, radius, growCircles, R_MAP, posEOf, layoutE, P, markCircleStale, circleIsStale, regrowCircles, placeUnits } = GL;
  // Layout "Matrix" (todo B103, user, 6 November 2026): order, cells, colours and drawing in shared_scripts/area-matrix.js
  // (shared with the sketch skizzen/area-matrix.html); the matrix stands centred at 0,0 in the coordinates of the map
  const MX = AL && window.AREA_MATRIX ? window.AREA_MATRIX.create(G, AL) : null;

  // ------------------------------------------------------------ drawing
  const svg = document.getElementById("areas");
  const box = svg.parentNode;
  svg.classList.add("area-graph");
  // the sizes of the picture and of the legend, read once per change of size (todo B168, shared_scripts/area-sizes.js)
  const SZ = window.AREA_SIZES.create(svg);
  // functions of the zoom into an area (shared_scripts/area-zoom.js), set at the end
  const hooks = {};
  // the page's own tooltip (one element for the page) and its delayed form tipSoon, tipMove, tipOff: shared_scripts/area-tip.js
  // (todo B513; also the rich tooltips of the toolbar)
  const { tip, moveTip, tipSoon, tipMove, tipOff } = window.AREA_TIP.create();
  const layers = {};
  // sectors, regions, change map and circle, points, names and outlines of the groups, background (area-graph-draw.js, todo B164)
  const GD = window.AREA_GRAPH_DRAW.create({ AL, GEO, GROUPS, P, SZ, allAreas, box, layers, layoutE, radius, state, svg, tip, el: (...a) => el(...a), moveTip: (...a) => moveTip(...a), smallSectors: () => (hooks.smallSectors ? hooks.smallSectors() : null) });
  const { fmt, fillSectors, setGrid, fillNode, GROUP_NAMES_IN_PICTURE, GROUP_NAMES_ON_CIRCLE, circleNames, groupOutlines, paintBg, drawGroupNames, groupLabelList, morphData } = GD;

  // which bands show, their outlines, arrow heads and drawing, the sentence below the picture (area-graph-bands.js, todo B164)
  const GB = window.AREA_GRAPH_BANDS.create({ G, GEO, GROUPS, KIND, P, SZ, USED_KINDS, box, fmt, fmtN, hooks, layers, state, tip, dragged: (...a) => dragged(...a), el: (...a) => el(...a), esc: (...a) => esc(...a), fit: (...a) => fit(...a), getView: (...a) => getView(...a), moveTip: (...a) => moveTip(...a), selectPair: (...a) => selectPair(...a) });
  const { strength, band, bandPts, arrowHead, bandList, drawBands, bandsStale, placeBands, visibleEdges, bandCounts } = GB;
  // legend of the groups: shared_scripts/area-legend.js (todo B150)
  // (todo B164, stage 29: a plain object; esc, areaTip, clear and select of area-graph-select.js, created later, as callbacks)
  const LG = window.AREA_LEGEND.groups({
    AL, G, GROUPS, box, groupOutlines, hooks, moveTip, sizes: SZ, state, svg, tip,
    areaTip: (...a) => areaTip(...a), esc: (...a) => esc(...a), writeHash: (...a) => writeHash(...a), tipSoon, tipMove, tipOff
  });

  // o.later (the first load, area-graph-address.js readParts): the hook afterDraw (the nodes of the map) is left to a later task
  function draw(o) {
    const level = state.level;
    if (circleIsStale()) regrowCircles();
    svg.innerHTML = "";
    svg.classList.toggle("klassen", level === "classes");
    const gSectors = el("g", { class: "sektoren" }, svg), gEdges = el("g", { class: "kanten" }, svg), gNodes = el("g", { class: "knoten-alle" }, svg);
    Object.assign(layers, { gSectors, gEdges, gNodes });
    const units = GROUPS[level].flat();
    const { EL, shapes } = placeUnits();
    fillSectors(EL, shapes);
    drawBands();
    // nodes and names
    units.forEach((u) => {
      const g = el("g", { class: "knoten" + (u.gray ? " grau" : "") + (u.items.length ? "" : " leer"), "data-key": u.key, transform: `translate(${u.x.toFixed(1)},${u.y.toFixed(1)})` }, gNodes);
      u.g = g;
      fillNode(u);
      // On the map (step S2, user, 7 November 2026) the point is treated as its region: the outline of the area is lit and
      // the tooltip names the area (no MSC classes, todo B1138); nothing is darkened. In Circle and Matrix as before (the
      // delayed highlight after 0.5 s).
      // the map with or without an area in focus (one continuous map since 7 November 2026)
      const onMap = () => state.layout === "e2";
      // the click rule (todo B189, area-select.js): after a pause the bands of the area (preview); a click selects it with the
      // bands into it, a right click opens its context menu (todo B487), a second click after 1 s ends the selection (todo B479); a double click
      // brings the area into focus (todo B1167)
      const T = { kind: "area", key: u.key, bands: true };
      g.addEventListener("mouseenter", (ev) => {
        if (onMap()) { tipSoon(() => areaTip(u), ev); if (hooks.hoverTarget) hooks.hoverTarget(T); }
        else { tip.textContent = unitTip(u); hoverSoon(u); tip.hidden = false; moveTip(ev); }
      });
      g.addEventListener("mousemove", tipMove);
      g.addEventListener("mouseleave", (ev) => { tipOff(); clearHoverTimer(); hover(null); if (onMap() && hooks.leaveTarget) hooks.leaveTarget(ev); });
      // a click stops the pending highlight of the hover, which would otherwise light the point again after the marking ends
      g.addEventListener("click", (ev) => { ev.stopPropagation(); clearHoverTimer(); if (dragged() || ev.detail > 1) return; if (hooks.selectClick) hooks.selectClick(T); });
      // right click on the point on the map: the context menu of the area (todo B487); the menu of the browser is suppressed there
      g.addEventListener("contextmenu", (ev) => { if (!onMap()) return; ev.preventDefault(); ev.stopPropagation(); if (dragged()) return; if (hooks.menuOpen) hooks.menuOpen(T, ev); });
      g.addEventListener("dblclick", (ev) => { ev.stopPropagation(); if (dragged() || !onMap() || !hooks.focusArea || !u.folder) return; tip.hidden = true; hooks.focusArea(u.folder.folder, T); });
    });
    drawGroupNames(EL);
    drawMatrix();
    setView(layoutViewNow() ? layoutViewNow().at() : getView() && hooks.keepView && hooks.keepView() ? getView() : home());
    mark();
    if (o && o.later) return;
    if (hooks.afterDraw) hooks.afterDraw();
  }
  // Only the parts named (todo B106): sectors (regions, borders, grid; with "organic | hexagonal" and gap), points
  // (radii, symbols and names of the points, the ends of the bands, the names of the groups; the places stay on the map),
  // bands (the set of bands: kinds and threshold), circle (the circle of layout A grows or shrinks with the size of the
  // points: the points and the arcs are moved, the view keeps its framing). Zoom, pan and selection stay; the zoom
  // (area-zoom.js) renews its own layers in the hook afterRefresh.
  function refresh(parts) {
    if (isAnimating()) { if (parts.circle) markCircleStale(); return; } // the running change of layout draws every frame anyway
    const level = state.level, geo = GEO[level], f0 = fit();
    if (parts.circle) regrowCircles();
    let EL = null;
    if (parts.points || parts.sectors) {
      const r = placeUnits();
      EL = r.EL;
      if (parts.sectors) fillSectors(r.EL, r.shapes);
      if (parts.points) GROUPS[level].flat().forEach((u) => { if (!u.g) return; u.g.setAttribute("transform", `translate(${u.x.toFixed(1)},${u.y.toFixed(1)})`); fillNode(u); });
    }
    if (parts.bands) { drawBands(); paintMatrix(); }
    else if (parts.points) G.edges[level].forEach((e) => { if (e.path) e.path.setAttribute("d", band(e, geo)); if (e.arrow) e.arrow.setAttribute("d", arrowHead(e, geo)); });
    if (parts.points || parts.sectors) drawGroupNames(EL);
    if (parts.circle) {
      // the same framing of the larger or smaller circle: the view scaled about the centre of the picture
      const f1 = fit(), k = f1.w / f0.w;
      if (Math.abs(k - 1) > 1e-9) { const v = getView(); assignView({ x: v.x * k, y: v.y * k, w: v.w * k, h: v.h * k }); }
    }
    applyView();
    if (hooks.afterRefresh) hooks.afterRefresh(parts);
    update();
  }

  // view box, rest, names of the areas, wheel and drag; registers their listeners (area-graph-view.js, todo B164)
  const GV = window.AREA_GRAPH_VIEW.create({ AL, G, GEO, GROUPS, GROUP_NAMES_IN_PICTURE, GROUP_NAMES_ON_CIRCLE, LG, MX, NS, R_MAP, SZ, box, circleNames, hooks, posEOf, radius, state, svg, updateBandPaths: GB.updateBandPaths, clear: (...a) => clear(...a), clearSelection: (...a) => clearSelection(...a), matrixAnimating: (...a) => matrixAnimating(...a), matrixBox: (...a) => matrixBox(...a) });
  const { getView, setView, assignView, fit, home, frame, roomForLegend, scheduleDeclutter, applyView, scale, dragged, zoomReference } = GV;

  // selection of areas, pairs and groups, the panel of the areas, the older search; registers their listeners (area-graph-select.js, todo B164)
  const GS = window.AREA_GRAPH_SELECT.create({ AL, G, GROUPS, LG, box, byCode, bandsStale, drawBands, placeBands, fmtN, grayList, hooks, layers, scheduleDeclutter, state, strength, svg, tip, visibleEdges, markMatrix: (...a) => markMatrix(...a), moveTip: (...a) => moveTip(...a), setLevel: (...a) => setLevel(...a), writeHash: (...a) => writeHash(...a) });
  const { clearHoverTimer, hoverSoon, unitTip, areaTip, hover, mark, selectPair, clear, clearSelection, update, panel, esc } = GS;

  // toolbar on the map and the panels of its tabs: shared_scripts/area-toolbar-*.js (todo B150, B873)
  // (todo B164, stage 29: a plain object; setLayout, writeHash and chooseEdgeKind of modules created later as callbacks)
  const TB = window.AREA_TOOLBAR.map({
    AL, MX, USED_KINDS, applyView, assignView, drawLegend: LG.drawLegend, esc, getView, hooks, legend: LG.legend, refresh,
    resize, paintBg, setGrid, sizes: SZ, state, svg, syncClasses, update, getSizeAnim, getSizeMix, setSizeAnim, setSizeMix,
    chooseEdgeKind: (...a) => chooseEdgeKind(...a), setLayout: (...a) => setLayout(...a), writeHash: (...a) => writeHash(...a),
    paintMatrix: (...a) => paintMatrix(...a)
  });
  // change Map ⇄ Circle, layout "Matrix" and the change to and from it (area-graph-switch.js, todo B164)
  const GW = window.AREA_GRAPH_SWITCH.create({ AL, G, GEO, MX, allAreas, bandPts, circleIsStale, clear, dragged, esc, fit, fmt, getView, layers, layoutE, regrowCircles, roomForLegend, hooks, selectPair, setView, state, svg, tip, draw: (...a) => draw(...a), edgeKind: (...a) => edgeKind(...a), el: (...a) => el(...a), moveTip: (...a) => moveTip(...a), redraw: (...a) => redraw(...a) });
  const { isAnimating, layoutViewNow, setLayout, matrixAnimating, matrixBox, drawMatrix, paintMatrix, markMatrix } = GW;
  // change listener of the toolbar: shared_scripts/area-toolbar-*.js (todo B150)
  // (todo B164, stage 29: a plain object; writeHash of area-graph-address.js, created later, as a callback)
  window.AREA_TOOLBAR.mapChange({ controls: TB.controls, applyDisplay: TB.applyDisplay, state });
  // A change of the size of the points (todo B106): on the map the places stay, only the points, their names and the ends
  // of the bands change; on the circle (A) its radius is computed again and the points and arcs are moved. The circle
  // is grown again only when it is shown (circleStale), so that the frame of the map does not change.
  function resize() {
    document.body.classList.remove("marken-shades", "marken-shapes", "marken-symbols");
    document.body.classList.add("marken-" + state.marks);
    if (state.level === "areas" && AL && state.mix === 1) { markCircleStale(); refresh({ points: true }); }
    else refresh({ points: true, sectors: true, circle: true });
  }
  // input listener of the toolbar: shared_scripts/area-toolbar-*.js (todo B150)
  window.AREA_TOOLBAR.mapInput({ controls: TB.controls, applyDisplay: TB.applyDisplay, state });
  function redraw() {
    document.body.classList.remove("marken-shades", "marken-shapes", "marken-symbols");
    document.body.classList.add("marken-" + state.marks);
    draw(); TB.drawControls(); update();
  }
  function setLevel(level) {
    if (level !== "areas" && level !== "classes") level = "areas";
    if (level === state.level) return;
    state.level = level;
    state.selection = null;
    if (state.pair && !(G.units.areas.has(state.pair.from) && G.units.areas.has(state.pair.to))) state.pair = null;
    redraw();
  }
  document.getElementById("legend").innerHTML =
    (AL ? TB.block("Groups", AL.GROUPS.map((F) => `<span class="gruppe-legende"><i style="background:${F.color}"></i><b>${esc(F.name)}</b></span>` + F.folders.map((f) => {
      const a = (window.GRAPH_AREAS || []).find((x) => x.folder === f) || { name: f };
      const mark = `<svg class="mini" viewBox="-12 -12 24 24"><circle r="10" fill="${AL.shade(f)}" class="m-shades"/><path d="${AL.shapePath(AL.shapeOf(f), 7)}" fill="${F.color}" class="m-shapes"/><circle r="11" fill="${F.color}" class="m-symbols"/>${typeof AL.SYMBOL[f] === "object" ? `<g class="m-symbols">${AL.symbolMarkup(AL.SYMBOL[f], 11, F.color)}</g>` : `<text class="symbol m-symbols" style="font-size:${(AL.SYMBOL[f] || "").length > 2 ? 9 : (AL.SYMBOL[f] || "").length > 1 ? 11 : 14}px">${AL.SYMBOL[f] || ""}</text>`}</svg>`;
      return `<span class="gebiet-legende">${mark}${esc(a.name)} <span class="msc">${esc(a.msc || "")}</span></span>`;
    }).join("")), { closed: true }) : "") +
    // name and tip of each kind from the one table KINDS (todo B1121, decision 4 a)
    TB.block("Meaning of the kinds", G.KINDS.map((k) => `<span><i style="background:${k.color}"></i><b>${esc(k.name)}:</b> ${esc(k.tip)}</span>`), { closed: true }) +
    TB.block("Points, bands and colours", [
      `<span class="hinweis">Each point is an area of these graphs or, at the level of MSC classes, one of its classes (the first MSC class of a concept or statement); its size grows with the number of its concepts and statements.</span>`,
      `<span class="hinweis">A band leads from X to Y when Y uses X. It is wide at X and narrow at Y; its width grows with the number of single edges (square root).</span>`,
      `<span><i style="background:color-mix(in srgb, #9a9286 22%, #fbfaf6);border:2px solid #9a9286"></i>Grey, pale inside: an MSC main class without a folder of these graphs; its concepts and theorems stand provisionally in other folders. They show where folders are missing.</span>`,
      `<span class="hinweis">A click on a point marks it with its neighbours and lists the connections in the panel, each with its single edges. A click on a band or on a number of the table marks that connection. A click beside the points clears the marking.</span>`,
    ], { closed: true });
  // kind of edges and address (area-graph-address.js, todo B164)
  // getView, setView and stopAnimation for the button "↶ Back" (todo B399): the view of each entry of the history
  const GA = window.AREA_GRAPH_ADDRESS.create({ AL, G, MX, TB, USED_KINDS, growCircles, hooks, paintBg, state, svg, syncClasses, update, draw: (...a) => draw(...a), refresh: (...a) => refresh(...a), getView: () => getView(), setView: (v) => setView(v), home, ownView: () => GV.ownView(), setOwnView: (on) => GV.setOwnView(on), stopAnimation: () => { GW.cancelLayout(); if (hooks.stopAnimation) hooks.stopAnimation(); } });
  const { edgeKind, chooseEdgeKind, writeHash, fromHash } = GA;
  // the view chosen by the reader rests: the address gets at= (todo B1219)
  hooks.ownViewChanged = () => writeHash();
  // the line "Edges" of the kind switched on in the panel "Relations" (area-node-count.js; todo B1007, decision 6 a: the second
  // line after the selection; the name and the tooltip of the kind as in the panel, todo B1121, decisions 1 a and 2 a); a click on the line does nothing (todo B1384)
  if (window.AREA_NODE_COUNT) {
    const C = window.AREA_TOOLBAR.common;
    window.AREA_NODE_COUNT.relationEdges(() => {
      if (!state.show.has("edges")) return null;
      // every kind switched on, in the order chosen (todo B1392, decision 3 a); the kind "theory" with one entry per group of its
      // lines, named, coloured and drawn as in the line "Edges" of a selected theory (THEORY_RELATIVES.kindGroups, decision 1 a)
      const entries = [...state.kinds].flatMap((k) => {
        const K = C.kindRow(k);
        if (!K.key) return [];
        if (K.key === "theory" && window.THEORY_RELATIVES) return window.THEORY_RELATIVES.kindGroups(window.AREA_DATA.get()).map((g) => ({ id: g.id, label: g.label, tip: g.tip, kind: "theory", ends: g.ends, colour: g.colour }));
        return [{ id: K.key, label: K.name, tipHtml: C.edgeTip(K.key), kind: K.key, ends: C.edgeEnds(K.key), colour: K.color }];
      });
      return { entries };
    });
  }
  // the button "↶ Back" of the toolbar and the steps that load the page again (area-toolbar-map.js)
  hooks.back = () => GA.back();
  hooks.forward = () => GA.forward();
  // Reset closes also the panel of the tabs Areas, Entities, Relations (user, 12 December 2026: "Reset soll auch Area etc.
  // schließen!"); its state before stays in the history for "↶ Back" (resetPanels)
  // "Reset": the whole start state, the legend folded too (todo B1213; user, 13 December 2026: "Ja, Reset soll die Legende auch
  // zuklappen. Das wurde schon mehrfach verlangt!!")
  hooks.reset = () => { GA.reset(); TB.setContentTabTo(null); LG.setFolded(true); };
  hooks.syncBack = () => GA.syncBack();

  // Zoom into an area (todo B101 step 1, user, 5 November 2026): shared_scripts/area-zoom.js, loaded before this file,
  // defines window.AREA_ZOOM; it gets the parts of this page it needs and returns its hooks (afterDraw, onView,
  // afterControls, hashParts, fromHash)
  if (window.AREA_ZOOM && AL && window.AREA_CELLS) Object.assign(hooks, window.AREA_ZOOM({
    svg, state, G, allAreas, layoutE, edgeKind, chooseEdgeKind, tip, moveTip, clear, clearSelection, writeHash, draw, drawControls: TB.drawControls, update,
    // the whole start state as after "Reset", legend folded (closing a list or a person of Explore, todo B1212; user,
    // 13 December 2026: "Auch die Legende soll zugehen: der KOMPLETTE Startzustand!!!")
    resetPage: () => hooks.reset(),
    // the view chosen by the reader (zoom buttons; todo B1219): userMoved marks it and writes at= when it rests, setOwnView(false)
    // gives the view back to the page (the whole map)
    userMoved: () => GV.userMoved(), setOwnView: (on) => GV.setOwnView(on),
    // a setting of the picture (panels of the tabs, todo B873) or the switch of the road map view applied (area-toolbar-rules.js; todo B490.7), the
    // classes of the svg after a change of where the page stands
    applyDisplay: (r) => TB.applyDisplay(r), syncClasses,
    // a transition of the buttons of the groups applied (area-show-rules.js; entering an area switches Areas off, todo B226)
    applyTransition: (r) => TB.applyTransition(r),
    // the selection drawn on the layers of the map (area-select.js): the bands of the area shown, outlines, legend, panel, address
    markSelection: () => { if (state.layout === "e2") drawBands(); update(); }, syncLegend: () => LG.syncLegend(),
    // the whole legend folded or open ("On the map", todo B902)
    legendFolded: () => LG.folded(), setLegendFolded: (on) => LG.setFolded(on),
    // the names of the areas placed again (once per frame), after a new decision of the nodes of the map (area-map-nodes.js)
    scheduleDeclutter,
    dragged, fit, home, frame, scale, sizes: SZ, rest: GV.rest, getView, setView, zoomReference, controls: TB.controls, panel, refresh: (parts) => refresh(parts), areaTip, tipSoon, tipMove, tipOff, bandList, placeBands, bandCounts,
    // the areas with a folder in the order of the legend, and the legend drawn again (the multiple selection, todo B102)
    areaOrder: () => GROUPS.areas.filter((g) => g.F && !g.F.gray).flat().filter((u) => u.folder).map((u) => u.key),
    redrawLegend: () => { const list = () => LG.legend.querySelector(".lg-liste"), t = list() ? list().scrollTop : 0; LG.drawLegend(); LG.syncLegend(); if (list()) list().scrollTop = t; },
    isMap: () => state.level === "areas" && state.layout === "e2" && state.mix === 1 && !isAnimating(),
  }));
  // Cards that can be moved at their head (user, 7 November 2026: "Legende und Karte rechts verschiebbar", "Ziehen
  // funktioniert für alle drei Karten nicht"): the legend (its head with the tabs), the card of an entity (row
  // "‹ Back" and ×), "Explore" and "Filters", outside their buttons. Each keeps its place until the
  // page is loaded again (also when the card shows another node or the panel is drawn again; "Reset" loads the page again
  // and so gives the defaults), and stays wholly inside the picture. The offset is a CSS variable on the root element
  // (--zieh-<name>-x/-y, property translate of .schwebe-karte), so that cards drawn again keep it. While a card does not
  // lie at its border, the class <name>-frei on the root element takes away its room (zoom buttons; freeRect in
  // area-zoom.js reads the actual places).
  const DRAG_CARDS = [["lg", ".legende-gruppen", ".lg-kopf", "left"], ["ik", ".infokarte:not(.ik-zusatz)", ".ik-kopf", "right"], ["ex", ".explore-panel", ".ex-kopf", "left"], ["fp", ".filter-panel", ".pkopf", "right"]];
  const dragOff = { lg: { x: 0, y: 0 }, ik: { x: 0, y: 0 }, ex: { x: 0, y: 0 }, fp: { x: 0, y: 0 } };
  // "Filters" and "Explore" may overlap (todo B453): the one last touched lies on top
  document.addEventListener("mousedown", (ev) => {
    const p = ev.target.closest && ev.target.closest(".filter-panel, .explore-panel");
    if (p && !p.classList.contains("vorn")) window.PANEL_UI.front(p);
  }, true);
  const rootStyle = document.documentElement.style;
  const setDrag = (name) => { rootStyle.setProperty(`--zieh-${name}-x`, dragOff[name].x + "px"); rootStyle.setProperty(`--zieh-${name}-y`, dragOff[name].y + "px"); };
  document.addEventListener("mousedown", (ev) => {
    if (ev.button !== 0 || ev.target.closest("button, a, input, select, label, summary")) return;
    // a press on text of the head selects text instead of moving the card (todo B965; AREA_FLOATING.overText)
    if (window.AREA_FLOATING && window.AREA_FLOATING.overText(ev)) return;
    const d = DRAG_CARDS.find(([, cardSel, headSel]) => ev.target.closest(cardSel + " " + headSel));
    if (!d) return;
    const [name, cardSel, , side] = d, el0 = ev.target.closest(cardSel), B = box.getBoundingClientRect(), r0 = el0.getBoundingClientRect();
    const start = { x: ev.clientX, y: ev.clientY, ox: dragOff[name].x, oy: dragOff[name].y };
    ev.preventDefault();
    document.body.classList.add("karte-ziehen");
    const move = (e) => {
      // the card wholly inside the picture: its rectangle at the start, moved by the mouse, clamped to the picture
      let dx = e.clientX - start.x, dy = e.clientY - start.y;
      dx = Math.max(B.left - r0.left, Math.min(B.right - r0.right, dx));
      dy = Math.max(B.top - r0.top, Math.min(B.bottom - r0.bottom, dy));
      dragOff[name] = { x: start.ox + dx, y: start.oy + dy };
      setDrag(name);
    };
    const up = () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseup", up);
      document.body.classList.remove("karte-ziehen");
      const r = el0.getBoundingClientRect(), B1 = box.getBoundingClientRect();
      // the card "Areas of this proof" (todo B137) takes no room from the free picture wherever it lies
      if (side !== "none") document.documentElement.classList.toggle(name + "-frei", side === "left" ? r.left - B1.left >= 40 : B1.right - r.right >= 40);
    };
    document.addEventListener("mousemove", move);
    document.addEventListener("mouseup", up);
  });
  window.AREA_CARDS = { offsets: () => JSON.parse(JSON.stringify(dragOff)) };
  hooks.resetPanels = () => ({ zoom: hooks.zoomPanels && hooks.zoomPanels(), tab: TB.contentTabNow(),
    positions: window.AREA_CARDS.offsets(), floating: DRAG_CARDS.filter(([name]) => document.documentElement.classList.contains(name + "-frei")).map(([name]) => name),
    order: window.PANEL_UI.order() });
  hooks.restoreResetPanels = (saved = {}) => {
    if (hooks.restoreZoomPanels) hooks.restoreZoomPanels(saved.zoom);
    for (const [name] of DRAG_CARDS) {
      dragOff[name] = saved.positions?.[name] || { x: 0, y: 0 };
      setDrag(name);
      document.documentElement.classList.toggle(name + "-frei", !!saved.floating?.includes(name));
    }
    tipOff(); clearHoverTimer();
    window.PANEL_UI.restoreOrder(saved.order);
    TB.setContentTabTo(saved.tab || null);
  };
  window.addEventListener("hashchange", () => GA.onHashChange());
  window.addEventListener("popstate", GA.onPopState);
  // The first load reads the address in several tasks (todo B1061, area-graph-address.js readParts). Until the last of them
  // the object of the tests AREA_ZOOM_STATE is not offered (tests wait for it as the sign of a page drawn), and the page
  // says the end by the event "area-map-ready" (the progress wheel of areas.html waits for it). The fonts are loaded before
  // this script (area-start-fonts.js); a font still loading then draws the map once more when it is there, as before.
  const testState = window.AREA_ZOOM_STATE;
  window.AREA_ZOOM_STATE = undefined;
  fromHash({ staged: true, done() {
    window.AREA_ZOOM_STATE = testState;
    document.dispatchEvent(new Event("area-map-ready"));
    if (document.fonts && document.fonts.ready && document.fonts.status !== "loaded") document.fonts.ready.then(() => draw());
  } });

  // for tests and preview images
  window.AREA_GRAPH = {
    data: G, state, selectPair, clear, setLevel, setLayout, matrix: MX, getView: () => Object.assign({}, getView()), history: () => GA.history(),
    animating: isAnimating,
    level: () => state.level,
    // strength of the edge of a kind between two nodes of the current level (0 if none)
    count: (kind, from, to) => { const e = G.edges[state.level].get(kind + "|" + from + "|" + to); return e ? e.singles.length : 0; },
    edges: (level) => [...G.edges[level || state.level].values()].map((e) => ({ kind: e.kind, from: e.from.key, to: e.to.key, n: e.singles.length, alt: e.alt })),
    units: (level) => GROUPS[level || state.level].flat().map((u) => ({ key: u.key, label: u.label, n: u.items.length, gray: !!u.gray })),
    // square picture without names and sidebars (preview images)
    preview() {
      state.names = false; syncClasses();
      svg.classList.add("vorschau");
      let R = GEO[state.level].R + (state.level === "classes" ? 30 : 50);
      const EL = state.level === "areas" && state.mix > 0 && posEOf(state.frame);
      if (EL) R = Math.max(...EL.res.cells.map((c) => Math.hypot(c.x, c.y))) * EL.scale + 30;
      setView({ x: -R, y: -R, w: 2 * R, h: 2 * R });
    },
    // the numbers of the circle of the areas (todo B163, tests/test-circle-areas.js): radius, slots, angles, places and radii of
    // the points, the names of the groups on the circle, the loops of the regions gliding to their arcs (morphData), the circle
    // of the classes
    circle: () => {
      const EL = AL ? layoutE() : null, M = EL ? morphData(EL, null, GEO.areas.R) : null, sum = (Q) => Q.reduce((s, p) => s + p.x + 2 * p.y, 0);
      const CN = circleNames();
      return {
        R: GEO.areas.R, total: GROUPS.areas.total, classesR: GEO.classes.R,
        groups: GROUPS.areas.map((g) => ({ from: g.from, to: g.to, units: g.map((u) => ({ key: u.key, angle: u.angle, x: u.x, y: u.y, r: u.r })) })),
        classes: GROUPS.classes.map((g) => g.map((u) => [u.key, u.angle])),
        names: GROUPS.areas.filter((g) => CN.groups.has(g)).map((g) => ({ key: g.F.key, r: CN.groups.get(g).r, lines: CN.groups.get(g).lines })),
        extent: { xMax: CN.xMax, yMax: CN.yMax, labelFs: CN.labelFs || null, FSC: CN.FSC },
        morph: M ? { groups: M.groups.map((o) => [o.src.length, sum(o.src), sum(o.dst), o.cen.x, o.cen.y, o.cenDst.x, o.cenDst.y, o.extra.length]), units: M.units.map((o) => [sum(o.src), sum(o.dst)]) } : null,
      };
    },
    // names of the groups on the map: kind (outer, inner, leader), place, centre and cells of the group
    groupLabels: () => groupLabelList().map((g) => ({ key: g.key, name: g.name, kind: g.kind, x: g.x, y: g.y, cx: g.cx, cy: g.cy, from: g.from, cells: g.cells })),
    // E2 for tests: positions (unscaled cell units) and the measures' inputs
    e2: () => { const EL = layoutE(); return EL ? { positions: EL.res.positions, keys: allAreas.map((u) => u.key), stats: { groupsConnected: EL.res.stats.groupsConnected, unitsConnected: EL.res.stats.unitsConnected } } : null; },
  };
})();
