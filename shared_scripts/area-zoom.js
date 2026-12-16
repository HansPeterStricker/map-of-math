// Zoom into an area in the graph of the areas (graphs/areas.html, layout "Map"; todo B101 step 1, user, 5 November
// 2026; specification in reports/2026-11-05 B101 Gemeinsame Geographie/spec.md).
//   - Pointing at the region of an area (its cells, outside its point) lights its outline; a click zooms into it
//     (DURATION): the map is only moved and enlarged, the area keeps its shape (its smoothed outline) and the other
//     areas stay in their places; the bands are hidden. Since 6 November 2026 (user) this is the only version; the
//     version in which the outline turned into an ellipse 1.7 : 1 (areas.html until then, beside areas-shape.html) is
//     archived in the tag stand/2026-11-06-ellipse and is brought back only when needed.
//   - In the area the own nodes of the area appear with their edges inside the area, laid out exactly as in the
//     reference graph (tests/layout-reference.js, shared_scripts/concept-graph.js), read out by tests/make-area-interiors.js into
//     shared_scripts/area-interiors.js; turned as a whole so that the edges to other areas are short, then stretched
//     horizontally by 1.7. Check boxes of the kinds of nodes (concepts, theorems) in the toolbar.
//   - An edge between an own node and a node of another area ends at the point of that area if the point is in the
//     picture, else at a mark at the border of the picture in its direction (an arc in the colour of its group with its
//     name and the number of edges; one mark per area, marks do not overlap). A click on a mark zooms into that area.
//   - A click on an own node marks it with its direct neighbours in the area.
//   - Back out: ↶ Back, "‹ All areas", a click on an empty place outside the regions, the back button of the browser.
//     Address #…&zoom=<folder>[&inner=theorems].
// Loaded before shared_scripts/area-graph.js, which calls window.AREA_ZOOM(api) and uses the hooks returned. The
// reference graphs themselves are not changed.
(function () {
  "use strict";
  window.AREA_ZOOM = function (api) {
    const { svg, state, G, allAreas } = api;
    // the sizes of the picture and of the legend, kept by area-graph.js (todo B168, shared_scripts/area-sizes.js)
    const SZ = api.sizes;
    // pure helpers (area-util.js, todo B164)
    const U = window.AREA_UTIL.create();
    // callbacks into modules created later: each fails with the name of its module when called before the module is created
    // (AREA_LATE of area-util.js; todo B341, finding R6); late.check() at the end of this function
    const late = window.AREA_LATE("area-zoom.js");
    const { NS, el, esc, plain, richHtml, richText, cutName, TAU, angDist, hsl, hexHsl, ease, bboxOf, pArea, pCentroid, pEdgeDist, extendCells, insetPoly, inSel, degrees, starsHtml, edgeCurve, outCurve, edgePath, pinLine, arrowMarkers, arrowFits, arrowHead, cap } = U;

    const INTER = window.AREA_INTERIORS || {};
    // The area keeps its shape (user, 5 November 2026, the only version since 6 November 2026): the map is only enlarged
    // and moved; the outline of the area stays its smoothed shape, the neighbours stay in their places; the contents are
    // mapped radially into the shape; the rings of the neighbours follow the shape.
    // state of the zoom: the area zoomed into (folder), the kind of nodes inside, the marked node, a running animation;
    // layout of the inside ("map": B, laid out like the map, nodes by importance; "even": B with equal cells per node, the
    // nodes at the centroids of their cells; "levels": A, sectors and rings; user, 5 November 2026), the edges and kinds of nodes
    // drawn ("all", "none" or kinds separated by commas) and whether check boxes are shown instead of radio buttons
    // (since 5 November 2026 the kinds of nodes are check boxes grouped by concepts and theorems; `inner` follows from the
    // kinds chosen: only kinds of concepts, only kinds of theorems, or both) and the factor of the size of the nodes
    // importance levels shown by default: all (todo B815; user, 30 November 2026: "Default Imp 1-5, beim Zoomen kommen nach und
    // nach die anderen weniger wichtigen ins Bild"; the places are given by importance first, so the nodes of 4 and 5 keep theirs)
    // the defaults of importance and difficulty in one place, LEVEL_DEFAULTS of area-filters.js (todo B1131: they count in
    // "Filters · n" when they differ)
    const DEFAULT_IMP = window.AREA_FILTERS.LEVEL_DEFAULTS.imp, DEFAULT_DIFF = window.AREA_FILTERS.LEVEL_DEFAULTS.diff;
    // the layer of the subareas of the whole map is drawn in idle time (fallback 1 of the plan of todo B535, 5.3: all 43 areas
    // at once took 3.5 to 5.3 s at the first time)
    const SUB_IDLE = true;
    // the size of the nodes the inside was last built with (state.scale; todo B554), compared by fromAddress
    let builtScale = 1;
    const Z = { facets: Object.assign({}, window.AREA_FILTERS.DEFAULTS) /* the facets of the panel "Filters" (area-filters.js, todo B334), changed only by setFacet and fromAddress; address &proofs= &until= &mkind= &ykind= &used= */, diff: DEFAULT_DIFF, folder: null, inner: "both" /* concepts and theorems on by default (user, 7 November 2026, screenshot 40; from S1 until then "theorems") */, anim: null, first: true, geo: null, e: 0, layout: "even", kinds: "all", imp: DEFAULT_IMP, allEdges: true /* the switch "Show all edges" of the panel Relations (todo B1056), on by default; address &alledges=0 */, bring: false /* "Bring targets into view"; address &bring=1 */, allNodes: false /* test switch "Show all nodes", changed only by setAllNodes of area-map-nodes.js; address &allnodes=1 */, sub: null /* the subarea in focus, its index (todo B535), changed only by setFocusSub of area-focus.js; address &fsub= */, subs: true /* the subareas of the area in focus shown (todo B510), changed only by setSubareas of area-focus.js; address &subs=0 */, pendingProof: 0 /* the proof of the address (&proof=), for the card opened next */, rebuild: false /* the inside is to be built again when the running animation ends (afterDraw) */, trans: false };
    // the kind of edges inside, in the names of the inside (def, statement, proof, method; none): derived from the one kind of
    // the toolbar, state.kinds of area-graph.js (todo B152: radio buttons for map, focus, circle and matrix alike); no setter
    const EDGE_INSIDE = Object.fromEntries(G.KINDS.filter((k) => k.inside).map((k) => [k.key, k.inside]));
    Object.defineProperty(Z, "edges", { enumerable: true, get: () => EDGE_INSIDE[api.edgeKind()] });
    // geometry of areas, outlines and stored layouts (area-geometry.js, todo B164)
    const GM = window.AREA_GEOMETRY.create({ INTER, SZ, TAU, Z, allAreas, api, bboxOf, extendCells, hexHsl, hsl, pArea, pCentroid, pEdgeDist, state, roadmapOn: () => RM.active() });
    const { unitOf, nameOf, regions, geoFor, keepShape, atK, KEEP_MARGIN, diskPt, areaTones, smoothUnits, areaBox, groupBox, classBox, isT, interior, MAPDATA, ZL, FRAME_KEY, areaOf, viewOf, mapLayout, usesMap, KQ, classRegions, outlinePts, ptsD, frameMap, subareaName, splitMsc, classShades, areaPlaces, subareaBox, methodClass, classFills } = GM;
    // data model of nodes and edges, filters (area-model.js, todo B164)
    const MD = window.AREA_MODEL.create({ G, Z, areaOf, hsl, inSel, interior, isT, state, viewOf });
    const { diffPass, facetPass, edgesOf, depthFill, depthStroke, cxT, EDGE_KINDS, KIND_NAMES, checkChoice, groupChosen, showNode, entitiesShown, entityGroupsShown, areaBandsAllowed, edgesOn, IMP_FACTOR, IMP_CUM, conceptOf, nodeImportance, nodeData, entityIndex, roomLinks, edgeColour, KIND_COLOUR, lookup, keyOf, methodIndex, isMethodKey, isPlacedKey, placedShown, lookupAny, kindOfKey, ARROW_KINDS, dirFor, methodEdgesOn, partnersOf, proofsOfItem, subEdges, GROUPS, KIND_SHORT, KIND_HELP, KIND_ORDER, TZ } = MD;
    // the nodes on the map (drawMapNodes): an object of fixed identity of the root, read by area-nodes.js and the map
    // (todo B164)
    const MN = { g: null, gc: null, items: [], areas: [], pending: false, alpha: {} };
    // the common model of the nodes drawn on the map and in focus (area-nodes.js, todo B164, R3)
    const NODES = window.AREA_NODES.create({ G, KIND_SHORT, MN, SZ, Z, allAreas, api, cap, el, entitiesShown, entityIndex, esc, isPlacedKey, lookup, nameOf, richHtml, richText, splitMsc, starsHtml, state, subEdges, subareaName, svg, unitOf, card: (...a) => card(...a), contents: late.fn("interior", "contents"), hoverEnter: late.fn("select", "hoverEnter"), hoverLeave: late.fn("select", "hoverLeave"), keyOfInside: late.fn("interior", "keyOfInside"), click: late.fn("select", "click"), menu: late.fn("menu", "open"), openTarget: late.fn("select", "open"), focusArea: (f, t) => late.of("focus").focusByDouble(f, t), multiOn: () => !!(AREAS && AREAS.open()) });
    const { registerNode, forgetNodes, registered, findNode, wireNode, tipHost, entityTip, entityTipCls, zoomGrowth, nodeScale, classTitle } = NODES;
    // "Hide orphans" (todo B612.3): decided after the drawers on the edges drawn (area-edge-ends.js), for map and focus alike;
    // the node or subarea selected stays (its elements), the count of the nodes shown follows
    window.AREA_EDGE_ENDS.orphans(() => {
      if (!window.AREA_SHOW_RULES.orphansActive(state)) return null;
      const t = state.selection, keep = [];
      if (t && t.kind === "node") { registered().forEach(([k, g]) => { if (k === t.key && g) keep.push(g); }); svg.querySelectorAll("[data-key]").forEach((g) => { if (g.dataset.key === t.key) keep.push(g); }); }
      if (t && t.kind === "subarea") { const [f, ci] = String(t.key).split("|"); svg.querySelectorAll("g.tg-knoten").forEach((g) => { if (g.dataset.sub === t.key || (Z.folder === f && g.dataset.class === ci)) keep.push(g); }); }
      return { keep, after: () => { if (window.AREA_NODE_COUNT) window.AREA_NODE_COUNT.refresh(); } };
    });
    // the view: free picture, animation, reveal, wheel inside an area (area-view.js, todo B164)
    const VIEW = window.AREA_VIEW.create({ SZ, Z, api, areaBox, ease, svg, zoomGrowth: NODES.zoomGrowth, showInterior: (...a) => showInterior(...a), layer: late.fn("interior", "layer") });
    const { animate, cancelAnimation, freeRect, focusView, visible, zoomView, stepFactor } = VIEW;
    // the road map view (todo B490.7): where the page stands for roadmapActive of area-toolbar-rules.js (grouping, areas side
    // by side; the window of the proof graph changes nothing, todo B584), and its switch beside the zoom buttons (area-focus.js)
    const roadmapWhere = () => ({ grouping: window.AREA_LAYOUT && window.AREA_LAYOUT.GROUPING, multi: !!(AREAS && AREAS.open()) });
    // the ground of the road map view and the circles of its important places (area-roadmap.js, todo B490.7, B667); new data draw again
    const RM = window.AREA_ROADMAP.create({ svg, api, state, Z, geometry: GM, view: VIEW, rules: window.ROADMAP_RULES, where: roadmapWhere, onData: () => rmRedraw() });
    // the layers, the nodes of the map and the inside in focus anew (a new style, the data arrived; the importance chips act
    // only outside the road map view, so the inside chooses again)
    const rmRedraw = () => { RM.sync(); if (MN.g) updateMapNodes(); if (Z.folder && contents() && !Z.anim) applyChoice(); else relabelInsides(); };
    // the inside of the area in focus (area-interior.js, todo B164)
    // its deps are kept: the areas side by side create one inside per area with the same deps (todo B102, task B3)
    const INNER_DEPS = { Z, api, state, svg, util: U, model: MD, geometry: GM, nodes: NODES, view: VIEW, roadmap: RM,
      extraNames: (folder) => (MN.methodItems || []).filter((it) => it.folder === folder),
      removeInterior: late.fn("focus", "removeInterior"), click: late.fn("select", "click"), menu: late.fn("menu", "open"), hoverEnter: late.fn("select", "hoverEnter"), hoverLeave: late.fn("select", "hoverLeave"),
      openTarget: late.fn("select", "open"), unselect: late.fn("select", "unselect"), selClass: () => (SELECT ? SELECT.selClass() : null) };
    const INNER = late.set("interior", window.AREA_INTERIOR.create(INNER_DEPS));
    const { layer, edgeShown, contents, clearInterior, forgetInterior, buildInterior, drawClassRegions, classOutlines, markInside, hiddenNodes, importanceLevels, labelInside, sizeInside, placeOutside, keyOfInside } = INNER;
    // the selection (area-select.js, created after area-pin.js); the modules created before call it through late.fn; var: read
    // directly only where a call before its creation is meant to do nothing (redrawSelection, selClass, the path)
    var SELECT = null, ANALOGY = null;
    // the picture of the selection drawn again (a new view, a new inside, the map drawn again)
    function redrawSelection() { if (SELECT) SELECT.redraw(); }
    // the areas side by side (area-multi-areas.js, todo B102), created after the focus; var: modules created before ask it
    // through callbacks
    var AREAS = null;
    // the insides drawn, for the proofs and methods (area-map-nodes.js): the areas side by side, the area in focus, or null (map)
    // the names of the insides drawn placed again (after the methods were drawn, area-map-nodes.js; todo B204)
    function relabelInsides() {
      late.opt("landscape", "schedule")();
      if (AREAS && AREAS.open()) AREAS.zones().forEach((z) => { if (z.inner) z.inner.markInside(); });
      else if (Z.folder) markInside();
    }
    function extraZones() {
      if (AREAS && AREAS.open()) return AREAS.zones();
      return Z.folder ? [{ folder: Z.folder, C: contents(), key: keyOfInside, importance: importanceLevels, dx: 0, dy: 0 }] : null;
    }

    // search field in the title row: shared_scripts/area-toolbar-*.js (todo B150)
    const TBS = window.AREA_TOOLBAR.search({
      allAreas, state, api, Z, INTER, util: U, model: MD, geometry: GM, nodes: NODES, view: VIEW, inner: INNER,
      openTarget: late.fn("select", "open"), revealNode, showProof: late.fn("select", "showProof"),
    });
    // the subareas of all areas: their names for the legend, the card and the path, and the layer of the whole map with their
    // regions (switch "Subareas", state.subregions; area-subareas.js, todo B535)
    const SUB = window.AREA_SUBAREAS.create({ svg, state, Z, api, MN, G, allAreas, INTER, el, esc, cutName, richText, hexHsl, insetPoly, areaPlaces, areaBox, classRegions, classShades, mapLayout, outlinePts, smallD: GM.smallD, ptsD, KQ, splitMsc, subareaName, unitOf, lookupAny, freeRect, roadmapOn: () => RM.active(), idleBuild: SUB_IDLE, placeAgain: () => { if (MN.g && !Z.folder) updateMapNodes(); },
      click: late.fn("select", "click"), menu: late.fn("menu", "open"), hoverEnter: late.fn("select", "hoverEnter"), hoverLeave: late.fn("select", "hoverLeave"), openTarget: late.fn("select", "open"), onPoint: late.fn("focus", "onPoint"), focusArea: (f, t) => late.of("focus").focusByDouble(f, t) });
    const { classesOf, classTipOf, classMscOf } = SUB;
    // the card shown: its state lies in area-infocard.js (todo B164, stage 18); card() and setCard(v) pass it on to the
    // modules that get them as callbacks
    function card() { return IK.card(); }
    function setCard(v) { IK.setCard(v); }
    // the multiple selection "Select several" of the areas (area-multi.js, todo B102): its state and address
    const MULTI = window.AREA_MULTI.create({ esc, writeHash: () => api.writeHash(), onChange: (prev, next) => multiChanged(prev, next), areaOrder: () => (api.areaOrder ? api.areaOrder() : []) });
    // a change of the multiple selection: the card, the legend (its switch and check boxes), the areas side by side (todo B102)
    // and the panel "Explore" (todo B276) follow its state
    let multiFromAddress = false;
    function multiChanged(prev, next) {
      if (card()) IK.renderCard();
      if (AREAS) AREAS.sync({ instant: multiFromAddress });
      LOC.sync();
      if (api.redrawLegend && ((prev && prev.list === "areas") || (next && next.list === "areas"))) api.redrawLegend();
      // the cards of the related areas in the panel "Explore" (todo B276)
      if ((prev && prev.list === "areas") || (next && next.list === "areas")) EXP.sync();
    }
    // the window of the proof graph (area-tree-view.js, todo B584), created after the card; var: the card calls it through
    // callbacks
    var TREE = null;
    // card of a selected entity: shared_scripts/area-infocard.js (todo B150); deps without getters (todo B164, stage 18)
    const IK = window.AREA_INFOCARD.create({
      svg, api, Z, INTER, MN, util: U, model: MD, geometry: GM, nodes: NODES, view: VIEW, inner: INNER,
      G, returnTo: late.fn("select", "returnTo"), showOnMap: late.fn("select", "showOnMap"), dismissCard: () => {
        if (Z.facets.lists) {
          stopAnimation();
          AREAS.setOrigin("none");
        } else if (!SELECT.unselect()) IK.closeCard(true);
      }, reveal: (t) => revealTarget(t), selected: late.fn("select", "selected"),
      hoverEnter: late.fn("select", "hoverEnter"), hoverLeave: late.fn("select", "hoverLeave"), showProof: late.fn("select", "showProof"), menu: late.fn("menu", "open"),
      areaOfNode: (k) => late.of("select").info.areaOfNode(k), classesOf: (f) => classesOf(f), classTipOf: (f, ci) => classTipOf(f, ci), classMscOf: (f, ci) => classMscOf(f, ci), select: late.fn("select", "select"),
      // the window of the proof graph (todo B584): a link "Proof graph"; the one place where the target of the card changes
      // (F3 B); the reconstruction whose graph is shown (its link highlighted)
      openGraph: (tk, j, rec) => TREE.openGraph(tk, j, rec), closeGraph: () => { if (TREE) TREE.close(); }, cardChanged: (t, tabs) => { if (TREE) TREE.cardChanged(t, tabs); }, shownRec: (tk, j) => (TREE ? TREE.shownRec(tk, j) : null),
      // the numbered steps of a proof and the step highlighted in the window (todo B509.12.9)
      stepsOf: (tk, j) => (TREE ? TREE.stepsOf(tk, j) : []),
      // v.1 / v.2 switched (todo B989): the proof graph shown, in the window or on the map, drawn again from the data
      versionChanged: () => { if (TREE) TREE.redraw(); late.fn("select", "redraw")(); api.writeHash(); },
    });
    // the nodes on the map; registers the listeners of the bands of a subarea (area-map-nodes.js, todo B164)
    const MAPN = window.AREA_MAP_NODES.create({ INTER, MN, Z, allAreas, api, state, svg, util: U, model: MD, geometry: GM, nodes: NODES, view: VIEW, roadmap: RM,
      hoverLeave: late.fn("select", "hoverLeave"), hoverEnter: late.fn("select", "hoverEnter"), layerOrder: late.fn("focus", "layerOrder"), click: late.fn("select", "click"), menu: late.fn("menu", "open"), openTarget: late.fn("select", "open"), focusArea: (f, t) => late.of("focus").focusByDouble(f, t), showProof: late.fn("select", "showProof"), redrawSelection: () => redrawSelection(), syncNodeBoxes: (...a) => syncNodeBoxes(...a), subareas: () => SUB, zones: () => extraZones(), relabel: () => relabelInsides(), afterNodes: () => { if (AREAS) AREAS.refresh(); late.opt("arrange", "sync")(); late.opt("landscape", "schedule")(); }, analogy: () => ANALOGY });
    const { drawExtraNodes, setAllNodes, drawMapNodes, updateMapNodes, pointFactor, drawSubBands } = MAPN;
    // the landscape and the mountains (switch "Landscape", todo B993): drawn one frame after the nodes of map and focus are decided
    const LAND = late.set("landscape", window.AREA_LANDSCAPE.create({ svg, api, state, Z, MN, areaPlaces, contents: late.fn("interior", "contents"), landHost: late.fn("interior", "landHost"), visible: VIEW.visible, zoomGrowth, roadmapOn: () => RM.active(), multiOn: () => !!(AREAS && AREAS.open()), lookup, findNode, keysAt: NODES.keysAt }));
    // a web font loaded after a decision of the room changes the measures of the names (NODE_DRAW.nameMetrics): nodes and names
    // are decided again (todo B260); not for a font the names do not use (the fonts of formulas, KaTeX, which a card loads;
    // todo B1061), the families of the names in the variable --bild-schrift of style.css
    const nameFont = (e) => { const fam = getComputedStyle(document.documentElement).getPropertyValue("--bild-schrift"); return !e.fontfaces || !e.fontfaces.length || e.fontfaces.some((f) => fam.includes(String(f.family).replace(/"/g, ""))); };
    if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", (e) => { if (!nameFont(e)) return; if (MN.g) updateMapNodes(); relabelInsides(); });
    // a panel opened, closed or changed in size decides nothing again: the panels take no room from nodes and names, they only
    // cover them (todo B1148; user, 11 December 2026: "Panels sollen NICHTS verdrängen, nur verdecken")

    // ------------------------------------------------------------ size of the points of the other areas while zoomed
    let viewPending = false;
    // a change of the view only zooms: it shows and hides nodes and names by the scale and never ends the focus (todo B229,
    // user, 12 November 2026: "Zoomen macht nur eins: Zoomen + Knoten und Label ein- und ausblenden")
    function onView() {
      // the layers of the road map view at the level of the view at rest, before the places (todo B490.7)
      RM.sync();
      // also in focus: the points of the areas keep their size on the screen
      if (MN.g) updateMapNodes();
      // the areas side by side: their names and edges follow the view (todo B102)
      if (AREAS) AREAS.onView();
      // the picture of the selection follows the view: only its layer is drawn again (todo B164)
      redrawSelection();
      LAND.frame(false);
      LOC.sync();
      if (!contents() || Z.anim || Z.trans) return;
      // the shapes of the inside at once, their names a frame later (todo B484: the end of an animation without a jump)
      sizeInside();
      if (viewPending) return;
      viewPending = true;
      requestAnimationFrame(() => { viewPending = false; if (contents() && !Z.anim && !Z.trans) { placeOutside(); markInside(); } });
    }

    // focus in the heading, chips of the nodes, afterControls: shared_scripts/area-toolbar-*.js (todo B150)
    const TBZ = window.AREA_TOOLBAR.zoom({
      Z, state, api, roadmapOn: () => RM.active(), INTER, syncNodeBoxes, setChoice, applyChoice, util: U, model: MD, geometry: GM, nodes: NODES, inner: INNER,
      mapNodes: MAPN, search: TBS, filters: () => FILT,
      zoomOut: late.fn("focus", "zoomOut"), focusOn: (f, user) => late.of("focus").focusOn(f, user),
      leaveSub: late.fn("focus", "leaveSub"), multi: { folders: () => (AREAS && AREAS.open() ? AREAS.folders() : null), drop: (key) => MULTI.check(key, false), end: () => AREAS.end() },
      subName: (f, ci) => { const c = classesOf(f)[+ci]; return c ? c.title : ""; },
      syncZoomButtons: late.fn("focus", "syncZoomButtons"),
    });
    // The inside of the area in focus built again, with what follows a new inside (todo B341, finding R5 of the review B295;
    // R2: buildInterior of area-interior.js only draws). Every transition that needs a new inside calls this: setChoice,
    // setLayoutInner, fromAddress, the page drawn again (afterDraw), focusOn and setInner of area-focus.js, the end of an
    // animation (area-view.js).
    function showInterior() {
      // proofs and methods follow the new inside once it stands
      requestAnimationFrame(() => requestAnimationFrame(() => { if (Z.folder) drawExtraNodes(); }));
      if (!buildInterior()) return;
      // the selection (also one made before the inside stood: address, card, search) drawn again for the new inside
      redrawSelection();
      // the numbers of the importance chips need the nodes drawn (todo B123)
      syncNodeBoxes();
    }
    // a new choice of edges or kinds of nodes: the inside drawn again (same layout)
    // (todo B106) the same set of nodes (concepts, theorems or both unchanged): only the visibility of nodes and edges
    // changes; another set of nodes builds the layer of the inside again (and the toolbar, whose edges depend on it)
    // the first argument (edges) is no longer used: the kind of edges is chosen by chooseEdgeKind of area-graph.js (todo B152)
    function setChoice(edges, kinds, inner) {
      const innerChanged = inner != null && inner !== Z.inner;
      if (kinds != null) Z.kinds = kinds;
      if (innerChanged) Z.inner = inner;
      checkChoice();
      if (Z.folder && !Z.anim) { if (innerChanged || !contents()) showInterior(); else applyChoice(); }
      if (!Z.folder) updateMapNodes();
      if (innerChanged) api.drawControls(); else { syncNodeBoxes(); TBZ.syncEdgeChips(); }
      // whether entities are shown decides whether the bands show (step S1)
      if (!Z.folder) api.refresh({ bands: true }); else api.update();
    }
    // the choice of edges and kinds of nodes applied to the drawn inside: display of the nodes, of the edges inside and of
    // the edges to other areas; the names are placed again
    function applyChoice() {
      if (!contents() || !layer()) return;
      INNER.applyShown();
      drawExtraNodes();
    }
    // the check boxes of the kinds of nodes after a change (the group boxes: all, none or some of their kinds)
    function syncNodeBoxes() {
      const KG = TBZ.kindsByGroup(), on = TBZ.chosenKinds(KG);
      api.controls.querySelectorAll("[data-zkind]").forEach((x) => { x.classList.toggle("an", on.has(x.dataset.zkindGroup + "|" + x.dataset.zkind)); });
      api.controls.querySelectorAll("[data-zgroup]").forEach((b) => {
        const list = KG[b.dataset.zgroup], k = list.filter(([x]) => on.has(b.dataset.zgroup + "|" + x)).length;
        b.classList.toggle("an", k === list.length); b.classList.toggle("teils", k > 0 && k < list.length); b.classList.toggle("aus", k === 0);
      });
      // the switch "Lean-checked proofs count as proved" (todo B610.11)
      const cp = api.controls.querySelector("#c-proved");
      if (cp) cp.checked = Z.facets.proved === "lean";
      // importance: on or off, and the number of nodes of each level among the kinds shown
      api.controls.querySelectorAll("[data-zdiff]").forEach((b) => b.classList.toggle("an", inSel(Z.diff, b.dataset.zdiff)));
      // the chips "Only: <list> ×" of the lists chosen (todo B156)
      TBZ.syncListChips();
      api.controls.querySelectorAll("[data-zimp]").forEach((b) => {
        const l = b.dataset.zimp;
        b.classList.toggle("an", inSel(Z.imp, l));
        // the page's own tooltip with the digit in bold (todo B513); no count (user, 24 November 2026: "keine Zählungen in Tooltips,
        // z.B. der Importance-Stufen!!")
        window.AREA_TIP.setRich(b, window.AREA_TOOLBAR.common.levelTip("★", l, window.AREA_TOOLBAR.IMP_TIP[l]));
      });
      TBZ.syncShow();
    }
    function setLayoutInner(layout) {
      if (layout === Z.layout || !["map", "even", "levels"].includes(layout)) return;
      Z.layout = layout;
      // another layout of the inside: only the layer of the inside is built again
      if (Z.folder && !Z.anim) showInterior();
      api.update();
    }
    // a facet of the panel "Filters" (todo B334): the one transition of Z.facets besides fromAddress; the value is normalised
    // (AREA_FILTERS.norm); nothing happens when it stays the same
    function setFacet(key, value) {
      setFacets({ [key]: value });
    }
    function setFacets(values) {
      const changed = new Set();
      for (const [key, value] of Object.entries(values)) {
        const v = window.AREA_FILTERS.norm(key, value);
        if (v === undefined || v === Z.facets[key]) continue;
        Z.facets[key] = v;
        changed.add(key);
      }
      if (!changed.size) { syncNodeBoxes(); return; }
      if (Z.folder && !Z.anim) { if (changed.has("until") || changed.has("proved")) showInterior(); else applyChoice(); } // the year of the timeline and what counts as proved change the kinds drawn (B470, B610.11)
      if (!Z.folder) updateMapNodes();
      syncNodeBoxes();
      if (changed.has("proved") && card()) IK.renderCard();
      api.update();
      // the entries of the person (todo B360.7) and the list chosen (todo B558) in the panel "Explore"
      if (changed.has("person") || changed.has("lists")) { EXP.sync(); late.opt("focus", "syncZoomButtons")(); }
    }
    // a list chosen by a pill under "► Tags" of a card (todos B459, B652) or in the panel "Explore" (todo B420): the facet "Listed in"
    // (todo B558, B591.6); its row list:<id> of graphs/ACTIONS.md ends selection, card and focus, goes to the whole map and sets
    // the groups and levels of the list (origin=none, C0), and gives them back when the list is taken away; one step of the
    // history
    function showList(id) { setFacet("lists", id); }
    // a theorem, concept or method shown on the map as by a double click (click rule): the group of nodes it needs shown inside, then
    // open (selected with its arrows in direction dir and its card, into view at the same zoom, todo B1142). The one way for a
    // hit of the search and an entry of the panel "Explore" (todo B156, task K6; spec 5)
    function revealNode(key, dir) {
      if (!key) return;
      needKind(key);
      SELECT.open(Object.assign({ kind: "node", key }, dir === "out" || dir === "in" ? { dir } : {}));
      api.drawControls();
    }
    // the kind of nodes the node of key needs shown, by the rows reveal-theorem and reveal-concept of graphs/ACTIONS.md (todo
    // B558, B4); a method is not one of the inner kinds (theorems, concepts), its key leaves Z.inner as it is (todo B259)
    function needKind(key) {
      const need = key[0] === "t" ? "theorems" : key[0] === "c" ? "concepts" : null;
      if (need && Z.inner !== need && Z.inner !== "both") ACT.mark(need === "theorems" ? "reveal-theorem" : "reveal-concept");
    }
    // the element of a node drawn: inside the area in focus or side by side (findNode), else on the map; null if none
    function nodeElement(k) {
      const it = findNode(k);
      if (!it) return null;
      if (it.place !== "map") return it.g;
      return it.src.g.isConnected ? it.src.g : null;
    }
    // the element that shows a node: its original when drawn and not hidden, else its copy in the layer of the neighbourhood
    // (area-pin.js: a node selected without an original drawn shows as a copy at its place); null if neither
    function nodeShown(k) {
      const e = nodeElement(k), r = e && e.getBoundingClientRect();
      if (r && r.width > 0) return e;
      return svg.querySelector(`g.schwebe-praemissen .hv-knoten[data-key="${CSS.escape(k)}"]`);
    }
    // a link of the card (area-infocard.js; todo B419): a node selected and brought into view without a change of the zoom
    // (SELECT.showNode, todo B929); an area, subarea or group by open as a double click on its object (selected, its card,
    // into view at the same zoom; todo B1142)
    function revealTarget(t) {
      if (!t) return;
      if (t.kind === "node") {
        needKind(t.key);
        SELECT.showNode(Object.assign({ kind: "node", key: t.key }, t.dir === "out" || t.dir === "in" ? { dir: t.dir } : {}));
        api.drawControls();
        return;
      }
      SELECT.open(Object.assign({ kind: t.kind, key: t.key }, t.dir === "out" || t.dir === "in" ? { dir: t.dir } : {}));
      api.drawControls();
    }
    // the panel "Explore" (area-explore.js, todo B156)
    const EXP = late.set("explore", window.AREA_EXPLORE.create({
      api, svg, SZ, Z, util: U, model: MD, multi: MULTI, setFacets,
    }));
    // the timeline at the lower border, the facet until (area-timeline.js, todo B470); no effect in Circle and Matrix
    const TL = window.AREA_TIMELINE.create({ Z, setFacet, layoutIsMap: () => !["circle", "matrix"].includes(state.layout) });
    // the locator map at the lower left (area-locator-map.js, todo B1318): follows every view
    const LOC = window.AREA_LOCATOR_MAP.create({ svg, host: svg.closest(".graph") || svg.parentNode, multiFolders: () => (AREAS && AREAS.open() ? AREAS.folders() : null), focusFolder: () => Z.folder, outlineOf: (f) => GM.areaOutlineD(geoFor(f)), layoutIsMap: () => !["circle", "matrix"].includes(state.layout) });
    // listeners of the toolbar for the nodes and the area in focus: shared_scripts/area-toolbar-*.js (todo B150)
    const TBH = window.AREA_TOOLBAR.zoomHandlers({
      api, Z, state, applyChoice, setChoice, syncNodeBoxes, util: U, model: MD, geometry: GM, inner: INNER, mapNodes: MAPN, zoom: TBZ, filters: () => FILT,
      // a link to an area enters it as a double click does (Areas off, todo B226)
      focusOn: late.fn("select", "enterArea"),
    });
    // the panel "Filters" and the chips of the active filters: shared_scripts/area-filters.js (todo B334)
    // a choice in the panel ends the focus and shows the whole map (todo B1293, S561; user, 15 December 2026: "Auswahl im Filter soll Weltkarte zeigen")
    const wholeMap = () => { if (Z.folder) zoomOut(false, true); FOCUS.showMap(); };
    const FILT = window.AREA_FILTERS.create({ api, Z, util: U, setFacet, setLevels: TBH.setLevels, showCollection: (id) => EXP.showCollection(id), resetPage: () => api.resetPage(), wholeMap });

    // the area in focus; registers the wheel listeners and the zoom buttons (area-focus.js, todo B164)
    const FOCUS = late.set("focus", window.AREA_FOCUS.create({ G, IK, INTER, TBZ, Z, allAreas, animate, cancelAnimation, api, areaBox, areaOutlineD: GM.areaOutlineD, smallD: GM.smallD, smallOn: GM.smallOn, smallLineD: GM.smallLineD, checkChoice, showInterior, clearInterior, contents, el, focusView, freeRect, geoFor, layer, regions, smoothUnits, state, stepFactor, svg, areaTones, unitOf, visible, card: (...a) => card(...a), neighbourhoodLayer: late.fn("pin", "neighbourhoodLayer"), click: late.fn("select", "click"), menu: late.fn("menu", "open"), hoverEnter: late.fn("select", "hoverEnter"), hoverLeave: late.fn("select", "hoverLeave"), openTarget: late.fn("select", "open"), unselect: late.fn("select", "unselect"), redrawSelection: () => redrawSelection(), updateMapNodes, endMulti: () => { if (AREAS) AREAS.end(); }, applyChoice: () => applyChoice(), classOutlines: () => classOutlines(),
      // the goals of the zoom buttons area and "Fit highlight" (todos B232, B983): { area, fit }; area { view } or null: the
      // area of the selection (in focus without one the area in focus, with areas side by side all of them); fit: whether a
      // subgraph is highlighted (its view is measured at the click, fitHighlight of area-select.js)
      zoomGoals: () => {
        const SL = window.AREA_SELECTION, info = SELECT && SELECT.info;
        if (!info) return {};
        const as = (g) => (g ? { view: SELECT.viewOfBox(SELECT.boxOf(g)) } : null);
        const t = SELECT.selected() || (Z.folder && Z.sub != null ? { kind: "subarea", key: Z.folder + "|" + Z.sub } : Z.folder && Z.geo && Z.geo.u ? { kind: "area", key: Z.geo.u.key } : null);
        const g = t ? SL.goal(t, info) : null;
        const area = g && g.focus ? { kind: "area", key: g.kind === "area" ? g.key : info.areaOfFolder(g.focus), focus: g.focus } : null;
        const multi = AREAS && AREAS.open() ? { view: AREAS.view() } : null;
        return { area: multi || as(area), fit: SELECT.hasHighlight() };
      },
      fitHighlight: late.fn("select", "fitHighlight") }));
    const { morphLayer, drawMorph, redrawRegions, drawRegions, layerOrder, afterMark, markOwnPoint, removeInterior, focusOn, forgetFocusLayers, zoomOut, setInner, syncZoomButtons, zoomStep, stopAnimation } = FOCUS;
    // the nodes of an area marked by a click come first on the map (todo B1218, area-map-nodes.js): a new mark decides them again
    let markedArea = null;
    function markAndPlace() {
      afterMark();
      const S = state.selection, now = S && S.kind === "area" ? S.key : null;
      if (now === markedArea) return;
      markedArea = now;
      if (MN.g && !Z.folder) updateMapNodes();
    }
    // the neighbourhood of a node (area-pin.js, todo B164, R10)
    const PINM = late.set("pin", window.AREA_PIN.create({ ARROW_KINDS, KIND_COLOUR, Z, api, pinLine, arrowMarkers, arrowFits, arrowHead, classTitle, contents, cutName, dirFor, drawRef: VIEW.drawRef, edgeCurve, edgePath, el, entityTipCls, showKeyTip: NODES.showKeyTip, findNode, hexHsl, isPlacedKey, kindOfKey, lookupAny, partnersOf, richHtml, svg, unitOf, click: late.fn("select", "click"), menu: late.fn("menu", "open"), hoverLeave: late.fn("select", "hoverLeave"), openTarget: late.fn("select", "open"), multiFrame: (k) => multiFrame(k) }));
    const { neighbourhood, neighbourhoodLayer } = PINM;
    // the analogies as objects of their own: waves of the dictionaries, their twins, the highlight (area-analogy.js, todo B486)
    ANALOGY = window.AREA_ANALOGY.create({ svg, state, Z, api, MN, util: U, methodClass, mapLayout, unitOf, nodeScale, tipHost, drawRef: VIEW.drawRef, copyOf: PINM.copyOf, copyEvents: PINM.copyEvents, subareaPlace: INNER.subareaPlace, placedAt: MAPN.placedAt,
      click: late.fn("select", "click"), hoverEnter: late.fn("select", "hoverEnter"), hoverLeave: late.fn("select", "hoverLeave"), openTarget: late.fn("select", "open") });
    // the selection, the preview and the click rule (area-select.js; todos B189, B192, B193)
    SELECT = late.set("select", window.AREA_SELECT.create({ api, svg, state, Z, IK, MN, G, kindOfKey: MD.kindOfKey, unitOf, areaBox, groupBox, subareaBox, lookupAny, isMethodKey, freeRect, animate, neighbourhood, contents, applyChoice, classOutlines, drawSubBands, focusOn, zoomOut, stopAnimation, analogy: ANALOGY, drawPath: () => { TBZ.updateTitle(); syncZoomButtons(); }, endMulti: () => { if (AREAS) AREAS.end(); }, multiOpen: () => !!(AREAS && AREAS.open()), multiKeeps: (t) => multiKeeps(t), multiCtrl: (key, base) => (api.isMap() ? MULTI.ctrlArea(key, base) : null), nodeElement: (k) => nodeShown(k), subareaOutlines: () => SUB.outlines(), isCollective: SUB.isCollective, markAction: (e) => ACT.mark(e), defaultDir: late.opt("menu", "defaultDir"), neighbourhoodLayer,
      // the proof graph on the map closes the proof window (todo B977, area-tree-view.js selectionChanged)
      onSelection: (p, n, o) => { if (TREE) TREE.selectionChanged(p, n, o); } }));
    // the context menu of the right click (area-context-menu.js, todo B487), after the selection whose transitions it calls
    const MENU = late.set("menu", window.AREA_CONTEXT_MENU.create({ select: SELECT, model: MD, api, mapNodes: MAPN, state, svg, esc,
      openGraph: (key, proof, rec) => TREE.openGraph(key, proof, rec), closeGraph: () => TREE.close(), shownRec: (key, proof) => (TREE ? TREE.shownRec(key, proof) : null) }));
    // the model and palette of the proof graph (area-tree-model.js)
    const TMODEL = late.set("treeModel", window.AREA_TREE_MODEL.create({ TZ, MN, IK, areaOf, methodClass, unitOf, lookup }));
    // the window of the proof graph over the map (area-tree-view.js, todo B584)
    // select and selected: the diagram and the proof graph on the map exclude each other (todo B977)
    TREE = window.AREA_TREE_VIEW.create({ api, svg, state, TZ, IK, el, esc, richHtml, cap, treeModel: TMODEL, card: (...a) => card(...a),
      select: (t, o) => SELECT.select(t, o), selected: () => SELECT.selected(), menu: MENU });
    // the links of the card in a new tab (area-new-tab.js, todo B996)
    const NEWTAB = window.AREA_NEW_TAB.create({ graphParts: (tk, j, rec) => TREE.graphParts(tk, j, rec) });
    // two or three areas side by side (area-multi-areas.js, todo B102): one inside per area with the deps of the area in focus
    AREAS = window.AREA_MULTI_AREAS.create({
      api, svg, Z, multi: MULTI, util: U, geoFor, outlinePts, unitOf, freeRect, animate, forgetNodes, drawExtraNodes, layerOrder,
      makeInterior: (over) => window.AREA_INTERIOR.create(Object.assign({}, INNER_DEPS, over)),
      folderOf: (prefix) => { const u = G.units.areas.get(prefix); return u && u.folder && INTER[u.folder.folder] ? u.folder.folder : null; },
      IK, focusOn, setFocusSub: FOCUS.setFocusSub, updateMapNodes, selected: SELECT.selected, restoreSelection: SELECT.restore, card: (...a) => card(...a), setCard: (...a) => setCard(...a), zoomOut, redrawSelection: () => redrawSelection(),
      selClassOf: late.fn("select", "selClass"), click: late.fn("select", "click"), unselect: late.fn("select", "unselect"), openTarget: late.fn("select", "open"),
      chooseSig: () => [Z.inner, Z.kinds, Z.imp, Z.diff, JSON.stringify(Z.facets), [...state.show].sort().join(","), api.edgeKind(), !!state.ext, !!Z.allEdges, state.scale, [...state.kinds].sort().join(",")].join("|"),
      edgeColour, edgesOn, outlinePaths: FOCUS.outlinePaths,
    });
    // the actions of graphs/ACTIONS.md (area-actions-run.js, todo B558): settled in writeHash of area-graph-address.js (T4)
    const ACT = window.AREA_ACTIONS_RUN.create({ state, Z, applyTransition: (r) => api.applyTransition(r), writeHash: () => api.writeHash(), update: () => api.update(),
      roadmap: () => RM.active(), multi: () => (MULTI.isOpen() ? "areas" : "none"),
      related: () => !!late.opt("explore", "relatedShown")(), central: () => !!MD.centralOf(), getOrigin: () => AREAS.origin(), putOrigin: (o) => AREAS.setOrigin(o),
      setAllNodes, applyChoice, updateMapNodes, syncNodeBoxes, showInterior, setChoice: (kinds, inner) => setChoice(null, kinds, inner), setSubareas: FOCUS.setSubareas,
      syncExplore: () => EXP.sync(), syncTimeline: () => TL.sync() });
    // a target of a link of the card stays in the view side by side when its area is chosen (spec 8.1)
    function multiKeeps(t) {
      if (!AREAS || !AREAS.open() || !t) return true;
      const f = t.kind === "node" ? (SELECT.info.areaOfNode(t.key) || {}).folder : t.kind === "area" ? SELECT.info.folderOfArea(t.key) : t.kind === "subarea" ? String(t.key).split("|")[0] : null;
      return !!f && AREAS.has(f);
    }
    // the outline of the area of a node side by side, moved with its area, and the map units per pixel (stubs of the
    // neighbourhood, area-pin.js), or null
    function multiFrame(key) {
      if (!AREAS || !AREAS.open()) return null;
      const a = SELECT.info.areaOfNode(key), z = a && (AREAS.zones() || []).find((x) => x.folder === a.folder);
      return z ? { poly: z.poly.map((p) => ({ x: p.x + z.dx, y: p.y + z.dy })), px: visible().s, folders: AREAS.folders() } : null;
    }

    // the rows of the toolbar of the former zoom into a theorem (proofs, numbers, step by step) are gone since 9 November 2026
    // (user: "Build up … etc. verschwindet ersatzlos"); the proof is switched in the card

    // ------------------------------------------------------------ leaving the zoom; address; history
    // The Escape key has no handler on this page (todo B399; user, 16 November 2026: "Esc weglassen weil seine Bedeutung nicht
    // selbst erkärend ist"): every step is undone by the button "↶ Back" (area-graph-address.js), panels, card and focus close
    // with their ×.
    const isSearchField = (t) => !!t && (t.id === "search" || t.id === "suche-feld");
    // keys + and − as the zoom buttons; not in a search field
    document.addEventListener("keydown", (ev) => {
      if (isSearchField(ev.target)) return;
      if ((ev.key === "+" || ev.key === "-" || ev.key === "−") && !(ev.target && /^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName))) zoomStep(ev.key === "+" ? 1 / 1.5 : 1.5);
    });
    svg.addEventListener("mouseleave", () => { api.tip.hidden = true; });
    svg.addEventListener("dblclick", (ev) => {
      if (api.dragged() || Z.anim || !Z.folder) return;
      if (ev.target.closest(".zoom-region, .zoom-ebene, .zoom-morph, .knoten, .band, .zmarke")) return;
      zoomOut(true);
    });
    svg.addEventListener("click", (ev) => {
      // a step taken before by the same click (bands of a subarea, selection of the map: preventDefault) ends it (todo B191)
      if (api.dragged() || Z.anim || ev.defaultPrevented) return;
      if (ev.target.closest(".zoom-region, .zoom-ebene, .knoten, .band")) return;
      // a click into the sea or a gap first ends a group, an area or a subarea selected (SELECT.seaClick, todo B1139); it leaves
      // the selection of a node, the card and the proof graph as they are (todo B646; user, 23 November 2026: "Ins Meer klicken
      // soll Beweisgraphen und Info-Karte nicht schließen!!"); without a card it leaves the area in focus or the view side by
      // side (user, 10 November 2026; B463), whose way back may give back an area selected before: that one ends as well
      if (SELECT.seaClick({ card: !!card() })) return;
      if (card()) return;
      if (Z.folder) zoomOut(true); else if (AREAS && AREAS.open() && !ev.target.closest(".multi-ebene")) { MULTI.switchOff(); SELECT.seaClick({ card: !!card() }); }
    });
    // the subarea in focus of an address (fsub=<index>; todo B535): a whole number, a subarea of the area, not the sum "Smaller
    // subareas"; else none, said in the console
    function subOfAddress(v, folder) {
      if (v == null || v === "") return null;
      const ok = /^\d+$/.test(v) && +v < classesOf(folder).length && !SUB.isCollective(folder + "|" + v);
      if (!ok) console.warn("address: fsub=" + v + " is no subarea of " + folder + " that can take the focus, left out");
      return ok ? +v : null;
    }
    // o.later (the first load, area-graph-address.js readParts): runs a part of the reading in a later task (todo B1061: no task
    // of the load over 1 s); the parts keep their order, o.done follows the last. Without it every part runs at once.
    function fromAddress(q, o) {
      const later = (o && o.later) || ((f) => f());
      // an older address whose buttons switch on a group that inner leaves out (show=theorems&inner=concepts) shows both
      // (todo B148: the buttons of the groups decide what is shown)
      const inner0 = ["concepts", "theorems"].includes(q.get("inner")) ? q.get("inner") : "both";
      const otherOn = inner0 === "concepts" ? state.show.has("statements") || state.show.has("conjectures") : inner0 === "theorems" ? state.show.has("concepts") : false;
      const want = q.get("focus") || q.get("zoom"), inner = otherOn ? "both" : inner0;
      // without animation on the first load and on a step back (todo B399: "Back" sets the view of the entry after it)
      const instant = Z.first || !!(o && o.instant);
      Z.first = false;
      // the layout of the inside is always "even" (user, 5 November 2026: "we stay with even distribution, the switches
      // can go"); the parameter interior of older addresses is ignored; so is kind=, the choice of the kinds of concepts, whose
      // facet "Type of concept" is gone (todo B713): every kind is shown
      const layout = "even", kinds = "all";
      // the size of the nodes is state.scale (one field and one parameter &scale= for areas and entities, todo B554; read by
      // area-graph-address.js); the inside is built again when it differs from the value it was built with
      const nodeSize = state.scale, sizeChanged = nodeSize !== builtScale;
      builtScale = nodeSize;
      // filter by importance (todo B123): &imp=3,4,5 only when not all levels are shown
      const impQ = (q.get("imp") || "").split(",").filter((x) => /^[1-5]$/.test(x)), imp = q.get("imp") === "all" ? "all" : impQ.length && impQ.length < 5 ? [...new Set(impQ)].sort().join(",") : impQ.length ? "all" : DEFAULT_IMP;
      // filter by difficulty (user, 10 November 2026; todo B697): &diff=1,2 only when not all levels are shown; an older address
      // with &und= (understandability 6 − difficulty) and &proofund= is read with the levels turned round
      const flip = (s) => (s || "").split(",").filter((x) => /^[1-5]$/.test(x)).map((x) => String(6 - Number(x))).join(",");
      const diffQ = (q.has("diff") ? q.get("diff") || "" : flip(q.get("und"))).split(",").filter((x) => /^[1-5]$/.test(x)), diff = diffQ.length && diffQ.length < 5 ? [...new Set(diffQ)].sort().join(",") : DEFAULT_DIFF;
      // the facets of the panel "Filters" (todo B334): &proofs=2 &until=1800 &mkind=tool &ykind=program &used=10
      // wiki=1 of before (the switch "In Wikipedia", todo B1081) is read as site=wikipedia (todo B759.2.1)
      const legacy = (k) => (k === "proofdiff" && !q.has(k) && q.has("proofund") ? flip(q.get("proofund")) : k === "site" && !q.has(k) && q.get("wiki") === "1" ? "wikipedia" : null);
      const AF = window.AREA_FILTERS, facets = Object.fromEntries(Object.keys(AF.DEFAULTS).map((k) => [k, q.has(k) ? AF.norm(k, q.get(k)) : legacy(k) != null ? AF.norm(k, legacy(k)) : AF.DEFAULTS[k]]));
      const changed = inner !== Z.inner || layout !== Z.layout || kinds !== Z.kinds || sizeChanged || imp !== Z.imp || diff !== Z.diff || JSON.stringify(facets) !== JSON.stringify(Z.facets);
      const provedChanged = facets.proved !== Z.facets.proved; // the card names the kind drawn (todo B610.11)
      Object.assign(Z, { inner, layout, kinds, imp, diff, facets });
      // the kinds chosen must be kinds of the area that stays in focus (another area: focusOn below checks them for it)
      if (Z.folder && want === Z.folder) checkChoice();
      if (changed && Z.folder && want === Z.folder && !Z.anim) { showInterior(); api.drawControls(); api.update(); }
      if (changed && !want && MN.g) updateMapNodes();
      // the buttons "Show …" of the address (state.show, read by area-graph.js before): nodes and edges again (step S1)
      if (!changed && Z.folder && want === Z.folder && contents() && !Z.anim) applyChoice();
      if (!changed && !want && MN.g) updateMapNodes();
      if (want && INTER[want] && api.isMap()) { if (want !== Z.folder) focusOn(want, false, instant, undefined, o && o.later); FOCUS.setSubareas(q.get("subs") !== "0"); FOCUS.setFocusSub(subOfAddress(q.get("fsub"), want)); }
      else if (Z.folder) zoomOut(false, instant);
      // "Bring targets into view" has no switch any more (user, 10 November 2026: "Bring targets into view kann weg"); only the
      // address sets it. "Show all edges" (todo B1056) is on unless the address says &alledges=0
      window.AREA_TOOLBAR_RULES.setAllEdges(Z, q.get("alledges") !== "0");
      window.AREA_TOOLBAR_RULES.setBring(Z, q.get("bring") === "1");
      later(() => {
      // the selection of the address (node=, sub=, sel=, group=; click rule, area-selection.js) is selected as by a click; its
      // picture follows when the inside of the area in focus stands (redrawSelection after buildInterior); without one the
      // selection ends
      Z.pendingProof = Math.max(0, (+q.get("proof") || 1) - 1);
      Z.pendingLean = q.has("lean") ? Math.max(0, (+q.get("lean") || 1) - 1) : null; // the tab of the Lean card (todo B931)
      const st = window.AREA_SELECTION.fromHash(q, KNOWN);
      // a node of the address covered by the card is moved into the free picture (todo B528*)
      if (st) { if (!window.AREA_SELECTION.same(st, state.selection)) { SELECT.select(st, { from: "address" }); if (st.kind === "node") SELECT.revealSelected(st.key); } else if (card() && card().key === st.key) { IK.setLean(Z.pendingLean); Z.pendingLean = null; } }
      else if (!SELECT.unselect({ restoreProofView: false }) && card()) IK.closeCard(true);
      later(() => {
      if (MN.g) updateMapNodes();
      later(() => {
      // in focus the inside follows as with the button (area-toolbar-zoom-handlers.js); until todo B1061 only the second drawing
      // of the page after the web fonts had loaded built it again with the switch
      if ((q.get("allnodes") === "1") !== !!Z.allNodes) { setAllNodes(q.get("allnodes") === "1"); if (MN.g) updateMapNodes(); if (Z.folder && contents() && !Z.anim) applyChoice(); }
      later(() => {
      // the panel "Explore" (explore=1, explore=<id>; todo B156)
      EXP.fromAddress(q);
      // the panel "Filters" (filters=1; todo B1214)
      FILT.setOpen(q.get("filters") === "1");
      // the multiple selection after the selection and the card of the address
      multiFromAddress = true;
      MULTI.fromAddress(q);
      multiFromAddress = false;
      // the window of the proof graph (todo B584, F8 A): after the selection and its card; an older address multi=proofs~… or
      // multi=recons~… opens the first of its proofs or reconstructions alone (todo B807)
      TREE.fromAddress(q);
      // the versions of the address (v1=, todo B996, B1332; v.2 the default): loaded later, then card and proof graphs drawn again
      if (window.PROOF_VERSIONS) window.PROOF_VERSIONS.fromAddress(q, () => { if (card()) IK.renderCard(); TREE.redraw(); late.fn("select", "redraw")(); api.writeHash(); });
      // the chips of importance, difficulty and the kinds of nodes follow the address read (todo B399: after a step
      // back the chips ★ and ● kept the state of before, although the nodes and the address had changed)
      if (provedChanged && card()) IK.renderCard();
      syncNodeBoxes(); TL.sync();
      // the button "Fit highlight" follows the selection and the list of the address (todo B983)
      late.opt("focus", "syncZoomButtons")();
      // the former address parameter landmarks=0 (todo B122, removed 7 November 2026) is ignored
      if (o && o.done) o.done();
      });
      });
      });
      });
    }
    // the back button: hashchange alone (area-graph.js, which calls fromHash and through it fromAddress). A listener of
    // popstate here read the address a second time, before fromHash had read state.show and state.areasOff, left the focus
    // with the state of before and wrote that state into the address fromHash read afterwards (todo B295, R2: after focus and
    // back the button Areas stayed off). A step back that does not change the address has nothing to read.
    // the objects an address may select (AREA_SELECTION.fromHash)
    const KNOWN = {
      node: (k) => !!lookupAny(k),
      subarea: (k) => { const [f, ci] = String(k).split("|"); const P0 = INTER[f] && mapLayout(f); return !!P0 && /^\d+$/.test(ci) && +ci < P0.classes.length; },
      area: (k) => { const u = G.units.areas.get(k); return !!(u && u.folder); },
      group: (k) => ((window.AREA_LAYOUT && window.AREA_LAYOUT.GROUPS) || []).some((F) => F.key === k && !F.gray),
      analogy: (k) => ANALOGY.known(k), pair: (k, p) => !!window.AREA_DATA.get().analogyPair(p), via: (v) => v === "proof-recursive" || (G.KINDS || []).some((K) => K.key === v && K.inside) || !!(window.RELATION_KINDS || {})[v],
    };

    // for tests
    window.AREA_ZOOM_STATE = {
      // the settings by the names of graphs/ACTIONS.md and the memory of the actions (todo B558, tests/test-actions-page.js)
      actions: () => ({ snap: ACT.snapshot(), memo: state.auto }),
      revealNode: (k) => revealNode(k), showList: (id) => showList(id), toggleList: (id) => EXP.toggleList(id), chooseAreas: (prefixes) => (prefixes.length ? MULTI.choose("areas", null, prefixes) : MULTI.switchOff()),
      // the road map view (todo B490.7, B667, tests/test-roadmap-view.js): level, ground, circles of the places
      roadmap: RM,
      // the regions of the subareas on the whole map (todo B535, tests/test-subarea-map.js, tests/measure-subarea-map.js)
      subareas: { info: () => SUB.info(), rebuild: (o) => SUB.rebuild(o) }, landscape: { info: () => LAND.info(), regionAt: (x, y) => LAND.glRegionAt(x, y), startData: () => LAND.startData() },
      // the outlines of the areas along the small hexagons (todo B1055, tests/test-subarea-borders.js)
      smallBorders: GM.smallTest,
      // the selection and the preview of the click rule (Target or null), the target of the card; select, unselect, open as the
      // transitions of area-select.js (zoomTo with the folder of an area: only the focus; with a target: open); the box of a target
      selected: () => (SELECT.selected() ? Object.assign({}, SELECT.selected()) : null), preview: () => (SELECT.previewed() ? Object.assign({}, SELECT.previewed()) : null),
      select: (t) => SELECT.select(t), unselect: () => SELECT.unselect(),
      // the transition of a left click (tests/test-click-direction.js, todo B681.4)
      clickTarget: (t) => SELECT.click(t), menuOpen: (t, at) => MENU.open(t, at), menuClose: () => MENU.close(), menuOpenNow: () => MENU.isOpen(), boxOf: (t) => SELECT.boxOf(window.AREA_SELECTION.goal(t, SELECT.info)),
      cardTarget: () => IK.cardTarget(), analogyMid: (k) => ANALOGY.midpoint(k), classCount: (f) => classesOf(f).length,
      // the area and subarea of a node (as the page reads them) and the nodes of the graph in the window of the proof graph,
      // each { folder, ci } (ci −1: "Other"), or null
      areaOfNode: (k) => SELECT.info.areaOfNode(k),
      treeNodes: () => {
        const p = state.proofWindow, m = TREE.model();
        return p && m ? m.nodes.filter((n) => n.type !== "case").map((n) => ({ folder: n.folder, ci: TMODEL.ciOf(n.id) })) : null;
      },
      // the first concept built in a proof (constructions), for the test of the card of a concept (cell B4)
      firstConstruction: () => { for (const a of window.AREA_DATA.get().areas()) for (const t of ((window.AREA_DATA.get().data(a, "theorems") || {}).theorems || [])) for (const P of t.proofs || []) for (const id of P.constructions || []) { const k = keyOf(false, a.prefix, id); if (lookup(k)) return { concept: k }; } return null; },
      methodUses: (k) => (methodIndex().usedIn.get(k) || []).length, partners: (k, d, via, rec) => partnersOf(k, dirFor(k, d || "in"), via, rec).length, nodeKeys: () => [...new Set(registered().map(([k]) => k))],
      // the element of a node (inside the area in focus, else on the map)
      // the outline of the area in focus and the map units per pixel, for the length of the stubs (tests/test-ext-edges.js, B143)
      stubFrame: () => (Z.geo ? { poly: outlinePts(Z.geo), px: visible().s } : null),
      // the one drawer of all nodes (todo B204, tests/test-node-drawer.js): the factor of the node size and the register entry
      // of a node (kind, radius, colours)
      nodeScale: () => nodeScale(),
      // the zoom of the view against the whole map (tests/test-fit-subgraph.js), whether the subareas of the area in focus show
      viewZoom: () => { const b = api.frame(), F = freeRect(); return Math.max(b.w / F.cw, b.h / F.ch) / api.scale(); }, subareasShown: () => Z.subs !== false,
      nodeEntry: (k, place) => { const it = findNode(k, place); return it ? { place: it.place, kind: it.kind || null, r: it.r, paint: it.paint || null } : null; },
      nodeElement: (k) => nodeElement(k),
      // the state of the multiple selection (todo B165)
      multi: () => MULTI.state(),
      // the areas side by side (todo B102): folders, offsets, nodes drawn per folder, areas faded out, edges between them
      multiAreas: () => AREAS.info(),
      // the free picture and the state of the panel "Explore" (todo B156)
      freeRect: () => freeRect(), explore: () => EXP.panelState(),
      get folder() { return Z.folder; }, get focusSub() { return Z.sub; }, get inner() { return Z.inner; }, get animating() { return !!Z.anim; },
      mapFactor: () => api.fit().w / api.getView().w,
      // the outline drawn, the outline of the area, and whether the area is star-shaped seen from its centre
      shapeInfo: () => (Z.geo ? { drawn: morphLayer() ? morphLayer().querySelector("path").getAttribute("d") : null, outline: Z.geo.outlineD, soft: smoothUnits(api.layoutE())[allAreas.indexOf(Z.geo.u)], nonStar: Z.geo.nonStar, centreInside: Z.geo.centreInside, moved: Z.geo.moved } : null),
      // the shape of every area: directions with several crossings, centre inside
      allShapes: () => (allAreas.filter((u) => INTER[u.folder.folder]).map((u) => { const g = { folder: u.folder.folder, u, c: { x: u.x, y: u.y } }; keepShape(g); return { folder: g.folder, nonStar: g.nonStar, centreInside: g.centreInside, aspect: g.A / g.B }; })),
      // no area is announced by the wheel any more (area-focus.js); kept for tests/test-area-zoom-names.js
      announced: () => null,
      // layout B: the stored outline of every folder compared with today's outline on the map: the
      // largest distance after a similarity, relative to the size of the area
      shapeFits: () => (allAreas.filter((u) => INTER[u.folder.folder] && mapLayout(u.folder.folder)).map((u) => { const g = { folder: u.folder.folder, u, c: { x: u.x, y: u.y } }; keepShape(g); const fm = frameMap(g, mapLayout(g.folder), 1); return { folder: g.folder, mode: fm.mode, dev: fm.dev }; })),
      // the window of the proof graph (todo B584): its state, box and nodes; openGraph as a link "Proof graph" of the card of the
      // theorem tk ("t|<prefix>:<id>"), closeProofWindow as its ×
      proofWindow: () => TREE.info(), proofWindowModel: () => TREE.model(), openGraph: (tk, j, rec) => TREE.openGraph(tk, j || 0, rec), closeProofWindow: () => TREE.close(),
      // the level of importance of every node inside and whether it is drawn (todo B123, filter by importance)
      importance: () => (contents() ? contents().P.map((p, i) => ({ id: p.n[0], imp: (contents().imp || [])[i], shown: !(contents().hidden || [])[i] })) : []),
      layout: () => Z.layout, choice: () => ({ edges: Z.edges, kinds: Z.kinds, inner: Z.inner, nodeSize: state.scale }),
      setLayout: (l) => setLayoutInner(l), setChoice: (e, k, i) => setChoice(e, k, i),
      zoomTo: (f) => (typeof f === "string" ? SELECT.enterArea(f, true) : SELECT.open(f)), open: (t) => SELECT.open(t), zoomOut: () => zoomOut(true), setInner: (i) => setInner(i, true),
      // the view of the area enlarged by a factor (1 … 6) around a point (default: the centre of the area)
      setZoom: (f, x, y) => { if (!Z.geo) return; const tv = Z.geo.tv; api.setView(tv); zoomView(1 / f, x == null ? Z.geo.c.x : x, y == null ? Z.geo.c.y : y); },
      zoomFactor: () => (Z.geo ? Z.geo.tv.w / api.getView().w : 1),
      // the candidates of the last decision of the room (rules 13 and 20 of tests/test-basics.js, todo B260): the map, the area
      // in focus or the areas side by side; per candidate key, zone, folder, place on the map (mx, my), name and short form,
      // kind, centre and radius in pixels of the screen, importance, keep, always, wants,
      // room, shown and whether names count
      roomCands: () => { const zs = AREAS && AREAS.open() ? AREAS.zones().map((z) => z.C) : Z.folder ? [contents()] : null, out = []; if (zs) zs.forEach((C) => { if (C && C.room) out.push(...C.room); }); else if (MN.room) out.push(...MN.room); return out; },
      // a view set at once with the full run after it (tests/test-leave-focus.js: a fresh load at the same view; todo B221)
      setView: (v) => api.setView(v),
      // nodes with their drawn position and the position mapped back into the unstretched disk without the waves
      // (inverse of diskPt), for the comparison with the reference page
      // the map after zooming out: moved or not, distance of the area from the middle of the picture (now and in the
      // whole view), and the parts of the width and height of the map that stand outside the picture
      mapInfo: (folder) => {
        const f = api.fit(), v = api.getView(), cw = SZ.width() || 1, ch = SZ.height() || 1;
        const vis = (q) => { const s = Math.max(q.w / cw, q.h / ch), W = cw * s, H = ch * s; return { x0: q.x + q.w / 2 - W / 2, x1: q.x + q.w / 2 + W / 2, y0: q.y + q.h / 2 - H / 2, y1: q.y + q.h / 2 + H / 2 }; };
        const EL = api.layoutE(), xs = EL.res.cells.map((c) => c.x * EL.scale), ys = EL.res.cells.map((c) => c.y * EL.scale);
        const m = { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }, u = unitOf(folder);
        const V = vis(v), F = vis(f), dist = (R) => Math.hypot(u.x - (R.x0 + R.x1) / 2, u.y - (R.y0 + R.y1) / 2);
        return { shifted: false, dist: dist(V), fitDist: dist(F), outX: (Math.max(0, V.x0 - m.x0) + Math.max(0, m.x1 - V.x1)) / (m.x1 - m.x0), outY: (Math.max(0, V.y0 - m.y0) + Math.max(0, m.y1 - V.y1)) / (m.y1 - m.y0), isFit: Math.abs(v.x - f.x) + Math.abs(v.y - f.y) < 1e-3 * f.w };
      },
      // layout B: layout "map", the map of the frame (mode similar or radial; dev: deviation of the stored outline
      // from today's, relative to the size of the area), and per node its stored place (fx, fy, cell units of the frame)
      // and its drawn place mapped back into the frame (bx, by; null in the mode radial)
      contents: () => (contents() ? { layout: contents().map ? Z.layout : "levels", stored: contents().map ? FRAME_KEY + (Z.layout === "even" ? "Even" : "") : null, frameMode: contents().map ? contents().map.fm.mode : null, frameDev: contents().map ? contents().map.fm.dev : null, maxDepth: contents().map ? contents().map.maxDepth : null,
        hidden: (contents().hidden || []).filter(Boolean).length, edgesShown: contents().lines.filter((l) => l.line.style.display !== "none").map((l) => l.kind),
        classNames: (contents().classNames || []).map((cn) => ({ text: cn.el.textContent, shown: cn.el.style.visibility !== "hidden" })),
        cx: contents().cx, cy: contents().cy, A: contents().A, B: contents().B, R: contents().I.R, theta: contents().theta, sectors: contents().secs.map((x) => [x.name, +x.a0.toFixed(4), +x.a1.toFixed(4)]), nodes: contents().P.map((p) => {
        if (contents().map) { const b = contents().map.fm.inv ? contents().map.fm.inv(p.x, p.y) : null; return { id: p.n[0], x: p.x, y: p.y, r: p.r, kind: p.kind, depth: p.depth, fx: p.fx, fy: p.fy, bx: b && b.x, by: b && b.y, movedIn: !!p.movedIn }; }
        const b = Math.atan2(p.y - contents().cy, p.x - contents().cx), rho = Math.hypot(p.x - contents().cx, p.y - contents().cy) / (KEEP_MARGIN * atK(Z.geo.rin, b));
        return { id: p.n[0], x: p.x, y: p.y, r: p.r, rx: p.n[1], ry: p.n[2], dx: rho * Math.cos(b), dy: rho * Math.sin(b) };
      }),
        outline: morphLayer() ? morphLayer().querySelector("path").getAttribute("d").slice(1, -1).split("L").map((q) => q.split(",").map(Number)) : [] } : null),
      marks: () => (contents() ? contents().marks.map((m) => ({ folder: m.ou.folder.folder, phi: m.phi, a: m.a, h: m.h, ring: m.ring, x: m.x, y: m.y, n: m.list.length, label: m.label })) : []),
      toPoint: () => (contents() ? contents().toPoint.slice() : []),
      // the lit outline of an area and the drawn borders of the areas (for the test: the outline is part of them)
      outlineOf: (folder) => { const g = svg.querySelector(`.zoom-region[data-folder="${folder}"] .zoom-umriss`); return g ? g.getAttribute("d") : null; },
      drawnBorders: () => { const p = svg.querySelector("path.zell-grenze"); return p ? p.getAttribute("d") : null; },
      regionPoints: (folder) => {
        // the cells of the region, the farthest from the point of the area first (for clicks in tests)
        const i = allAreas.indexOf(unitOf(folder)), R = regions()[i], u = allAreas[i], sc = api.layoutE().scale;
        return R.cells.map((c) => ({ x: c.x * sc, y: c.y * sc })).sort((a, b) => Math.hypot(b.x - u.x, b.y - u.y) - Math.hypot(a.x - u.x, a.y - u.y));
      },
    };

    // every module a callback above names is created and has the function named
    late.check();
    return {
      // the obstacles of the names of the areas from the decision of the nodes of the map (todo B1148; placeAreaNames)
      nameObstacles: () => (Z.folder ? (contents() && contents().occupied ? MAPN.nameObstacles(contents().occupied) : []) : MAPN.nameObstacles()),
      // the first load (todo B1061, area-graph-address.js readParts): what the drawing needs computed in a task before it,
      // results kept by their modules (the borders along the small hexagons, fillSectors)
      prepare() { if (api.isMap()) GM.smallSectors(); },
      // opts.place false (the first load): the nodes of the map are built, their places decided by the address read after
      afterDraw(opts) {
        forgetInterior(); forgetFocusLayers(); Z.trans = false; svg.classList.remove("zoom-wechsel");
        drawRegions();
        if (Z.geo && !api.isMap()) {
          cancelAnimation();
          Z.folder = null; Z.geo = null; Z.e = 0; svg.classList.remove("gezoomt", "zoom-blass"); api.drawControls();
        }
        markOwnPoint();
        RM.sync();
        drawMapNodes(opts);
        // the areas side by side again in the new svg (todo B102)
        if (AREAS) AREAS.afterDraw();
        LOC.sync();
        if (!Z.geo) return;
        drawMorph();
        // a drawing of the page during an animation (fonts loaded, address) dropped the inside of the area in focus; it is
        // built again when the animation ends (7 November 2026: &focus=…&node=… showed an empty area)
        if (Z.folder && !Z.anim) showInterior();
        else if (Z.folder) Z.rebuild = true;
      },
      // after a refresh of single layers of the page (todo B106): the regions taking the clicks again if the sectors changed,
      // the outline of the zoomed area, inside the area the class regions again if the gap, the borders or the grid changed
      // the sectors of the map along the small hexagons of the subareas (todo B1055; fillSectors of area-graph-draw.js)
      smallSectors: () => GM.smallSectors(),
      afterRefresh(parts) {
        if (parts.sectors) redrawRegions();
        if (Z.geo) drawMorph();
        markOwnPoint();
        if (Z.folder && contents() && contents().map && !Z.anim && (parts.sectors || parts.grid)) drawClassRegions();
        if (parts.sectors || parts.points) drawMapNodes();
        if (parts.sectors) api.syncLegend();
      },
      nodeSize: () => state.scale,
      // the actions of graphs/ACTIONS.md (todo B558): settle in writeHash, the memory of an entry of the history after an
      // address is read
      settleActions: () => ACT.settle(), adoptActions: (auto, unstated) => ACT.adopt(auto, unstated),
      // a new kind of edges (chooseEdgeKind of area-graph.js, todo B152) or the check box "external edges" (todo B143): the
      // chips inside, the edges of the inside and to other areas, the methods with their arrows and the picture of the selection
      onEdgeKind: () => {
        if (AREAS) AREAS.refresh();
        if (Z.folder && contents() && !Z.anim) applyChoice(); else drawExtraNodes();
        if (Z.folder) TBZ.syncEdgeChips();
        redrawSelection();
      },
      // groups switched on with a kind of edges (todo B175, spec section 4): their nodes and all edges between entities fade in
      // (class neu, 0.3 s in area-graph.css), the class goes after 700 ms (the first paint after a large drawing may come a few
      // hundred ms late); nothing is kept for the drawers
      fadeIn: (groups) => {
        const PT = Object.values(window.AREA_DATA.TYPES).filter((T) => T.placed);
        const pre = new Set(groups.map((g) => { const T = PT.find((x) => x.group === g); return (T ? T.letter : g === "concepts" ? "c" : "t") + "|"; }));
        const els = registered().filter(([k, g]) => g && pre.has(k.slice(0, 2))).map(([, g]) => g)
          .concat([...svg.querySelectorAll(".zoom-kante, .karten-kanten path.kk, .em-kante")]);
        els.forEach((e) => e.classList.add("neu"));
        setTimeout(() => els.forEach((e) => e.classList.remove("neu")), 700);
      },
      onView,
      // every frame of the view, also a provisional one: the surfaces drawn with WebGL follow it (todo B1068)
      onViewBox: (provisional) => { LAND.frame(provisional); LOC.sync(); },
      // the sizes on the screen of the map at the rest of a gesture, in the frame of the view box (todo B1061)
      onViewStyle: () => { if (MN.g) MAPN.zoomStyle(); },
      zoomPanels: () => ({ filters: FILT.isOpen(), explore: EXP.folds() }),
      restoreZoomPanels: (saved = {}) => { MENU.close(); SELECT.clearPreview(); FILT.setOpen(!!saved.filters); EXP.restoreFolds(saved.explore); },
      zoomGrowth,
      sizeAreaPoints: MAPN.sizeAreaPoints,
      // the road map view (todo B490.7): where the page stands (syncClasses of area-graph.js), a new style (DISPLAY_EFFECTS)
      // the switch "Subareas" of the legend (todo B535): the one transition, then what follows it (DISPLAY_EFFECTS)
      // what counts as proved (todo B610.11): the switch of the panel "Entities", the facet proved
      proved: () => Z.facets.proved === "lean", setProved: (on) => setFacet("proved", on ? "lean" : "people"),
      setLandscape: (on) => api.applyDisplay(window.AREA_TOOLBAR_RULES.setLandscape(state, on)), onLandscape: () => { FOCUS.syncSmall(); SUB.sync(); if (Z.folder) INNER.drawClassRegions(); if (MN.g) updateMapNodes(); LAND.schedule(); api.redrawLegend(); },
      setSubregions: (on) => api.applyDisplay(window.AREA_TOOLBAR_RULES.setSubregions(state, on)), onSubregions: () => { FOCUS.syncSmall(); SUB.sync(); if (MN.g) updateMapNodes(); LAND.schedule(); api.syncLegend(); },
      roadmapWhere, roadmapOn: () => RM.active(), onStyle: () => { rmRedraw(); FOCUS.syncSmall(); SUB.sync(); syncZoomButtons(); TBZ.syncShow(); api.redrawLegend(); },
      // an animation of the view runs (area-view.js): area-graph-view.js applies no view before its last frame (todo B484)
      animating: () => !!Z.anim,
      // the toolbar is drawn anew: the buttons of the panel "Explore" and of the timeline follow their state
      afterControls: function () { const r = TBZ.afterControls.apply(this, arguments); EXP.syncButton(); TL.sync(); return r; },
      areaBandsAllowed, entityGroupsShown, syncShow: TBZ.syncShow, onShow: TBZ.onShow, afterMark: markAndPlace,
      // the click rule for the layers of area-graph.js (points, legend, matrix, panel): area-select.js
      selectClick: (t) => SELECT.click(t), menuOpen: (t, ev) => MENU.open(t, ev), selectTarget: (t) => SELECT.select(t), unselect: () => SELECT.unselect(), openTarget: (t) => SELECT.open(t),
      // a double click on an area brings it into focus (todo B1167)
      focusArea: (f, t) => FOCUS.focusByDouble(f, t),
      // hoverTarget: only the points of the areas; their preview shows also while something is selected (todo B478, second round)
      hoverTarget: (t) => SELECT.hoverEnter(t, { over: true }), leaveTarget: (ev) => SELECT.hoverLeave(ev), shownTarget: () => SELECT.shown(),
      nodeSelected: () => !!(state.selection && state.selection.kind === "node"),
      zoomed: () => !!Z.folder,
      // while an area is in focus, drawing the page again keeps the view (one continuous map)
      // the view stays when the page is drawn again in focus and with areas side by side (todo B102)
      keepView: () => !!Z.folder || !!(AREAS && AREAS.open()),
      // the pixels covered at the left and right border of the picture, for the view of the whole map (home of area-graph-view.js,
      // todo B396; the one rule of the free picture: freeRect of area-view.js)
      focusFolder: () => Z.folder, focusSub: () => Z.sub,
      // the folders side by side (todo B102): only bands between them
      multiFolders: () => (AREAS && AREAS.open() ? AREAS.folders() : null),
      // the tooltip of an area while the areas of a proof are shown: its number of theorems of the proof tree (7 November 2026)
      // in focus with "Bring targets into view": the end of a band at a point outside the picture moves to the border of
      // the picture, on the line from the centre of the picture to the point
      // the radius of the drawn point of an area: the bands end there (todo B188)
      // the end at the hexagon of a subarea (hex: true) has its radius at the current scale already (todo B146, area-map-nodes.js)
      pointRadius: (u) => (u && u.g && !u.hex ? (u.r || 0) * pointFactor(u) : u ? u.r || 0 : 0),
      bandEnd: (u) => {
        // side by side the bands end at the moved point of the area (todo B102)
        if (u && u.folder && AREAS && AREAS.has(u.folder.folder)) { const o = AREAS.offsets().get(u.folder.folder); return { x: u.x + o.dx, y: u.y + o.dy, r: u.r, angle: u.angle, g: u.g, folder: u.folder }; }
        if (!Z.folder || !Z.bring || !u) return null;
        const V = visible(), pad = 22 * V.s, x0 = V.x + pad, x1 = V.x + V.w - pad, y0 = V.y + pad, y1 = V.y + V.h - pad;
        if (u.x >= x0 && u.x <= x1 && u.y >= y0 && u.y <= y1) return null;
        const cx = V.x + V.w / 2, cy = V.y + V.h / 2, dx = u.x - cx, dy = u.y - cy;
        let t = 1;
        if (dx > 0) t = Math.min(t, (x1 - cx) / dx); else if (dx < 0) t = Math.min(t, (x0 - cx) / dx);
        if (dy > 0) t = Math.min(t, (y1 - cy) / dy); else if (dy < 0) t = Math.min(t, (y0 - cy) / dy);
        return { x: cx + dx * t, y: cy + dy * t, r: 0, angle: u.angle };
      },
      // the tone of an area on the map (opacity of the colour of its group over its pale fill), for the legend (todo B138)
      toneOf: (folder) => {
        const EL = api.layoutE && api.layoutE(), i = allAreas.indexOf(unitOf(folder));
        if (!EL || i < 0) return null;
        return areaTones(EL)[i] || 0;
      },
      // the legend of the sub-areas (7 November 2026)
      classesOf: (folder) => classesOf(folder),
      classTipOf: (folder, ci) => classTipOf(folder, ci),
      // the area and subarea of a selected node (for the legend)
      selectedEntity: () => {
        const S = state.selection;
        if (!S || S.kind !== "node") return null;
        const a = SELECT.info.areaOfNode(S.key);
        return a ? { folder: a.folder, ci: a.ci != null && a.ci >= 0 ? a.ci : null } : null;
      },

      // address: the area and the kind of nodes; the layout of the inside only if it is A (levels); the choice of edges and
      // the size of the nodes when not 1
      hashParts: () => [].concat(Z.inner !== "both" ? ["inner=" + Z.inner] : [], Z.imp !== DEFAULT_IMP ? ["imp=" + Z.imp] : [], Z.diff !== DEFAULT_DIFF ? ["diff=" + Z.diff] : [], window.AREA_FILTERS.active(Z.facets).map((k) => k + "=" + Z.facets[k]),
        Z.folder ? ["focus=" + Z.folder].concat(Z.sub != null ? ["fsub=" + Z.sub] : [], Z.subs === false ? ["subs=0"] : []) : [], TREE.hashParts(), Z.allNodes ? ["allnodes=1"] : [], FILT.isOpen() ? ["filters=1"] : [], Z.allEdges ? [] : ["alledges=0"], Z.bring ? ["bring=1"] : [], card() && card().proof ? ["proof=" + (card().proof + 1)] : [], card() && card().lean != null ? ["lean=" + (card().lean + 1)] : [], EXP.hashParts(), MULTI.hashParts(), window.PROOF_VERSIONS ? window.PROOF_VERSIONS.hashParts() : []),
      fromHash: fromAddress,
      // a running animation stopped with its last step, before a step back is read (todo B399)
      stopAnimation: () => stopAnimation(),
      panel: TBH.panelHtml,
    };
  };
})();
