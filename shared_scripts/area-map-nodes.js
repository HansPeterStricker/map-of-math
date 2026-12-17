// The nodes on the map of the page areas.html (todo B164, plan reports/2026-11-10 B164 Umbau area-zoom/plan.md, task 14;
// spec spec.md there, section 3): the nodes of the areas on the whole map with their places and names (no proofs since
// todo B589), the methods (triangles) and their edges, the edges between entities, the test switch "All nodes" and the bands
// between subareas (drawn for the subarea selected or previewed, click rule of area-select.js). Moved out of area-zoom.js.
//   State: MM (the methods drawn) and the fields of MN, the object of the nodes on the map that the root keeps (fixed
//          identity, also read by area-nodes.js).
//   deps: objects of the root (api, svg, state, allAreas, INTER, Z, MN), names of area-util.js, area-geometry.js,
//         area-model.js, area-nodes.js, area-view.js and area-interior.js, and callbacks into modules created later and
//         the root (hoverEnter, hoverLeave, click, menu (area-context-menu.js, todo B487), openTarget, redrawSelection, layerOrder,
//         syncNodeBoxes), zones (the insides drawn, root; todo B102) and afterNodes (after updateMapNodes).
//   api: drawMapNodes, updateMapNodes, zoomStyle (the sizes that follow the zoom, todo B1061), drawExtraNodes, setAllNodes, drawSubBands, subBandPairs, pointFactor, placedAt (a method or theory
//        drawn: { x, y, r, fill, g } or null). Optional deps.analogy() (area-analogy.js, todo B486).
// Loaded after area-interior.js and before area-zoom.js.
(function () {
  "use strict";
  window.AREA_MAP_NODES = { create(deps) {
    // deps: objects of fixed identity of the root, callbacks into modules created later, and the modules created before as a
    // whole (util: area-util.js, model: area-model.js, geometry: area-geometry.js, nodes: area-nodes.js, view: area-view.js;
    // todo B341, finding M1 of the review B295: until then every name of theirs was passed singly). The names read from a
    // module are checked like those of deps: one without a value is reported (AREA_DEPS)
    const { INTER, MN, Z, allAreas, api, state, svg, hoverLeave, hoverEnter, layerOrder, click, menu, openTarget, focusArea, redrawSelection, syncNodeBoxes, util, model, geometry, nodes, view } = (window.AREA_DEPS || ((d) => d))(deps, "area-map-nodes.js");
    const from = (o, name) => (window.AREA_DEPS || ((d) => d))(o, "area-map-nodes.js, " + name);
    const { arrowFits, arrowHead, arrowMarkers, pinLine, cutName, edgeCurve, edgePath, el, esc, hsl, inSel, richHtml, richText, starsHtml } = from(util, "util");
    const { ARROW_KINDS, centralEdges, centralOf, areaBandsAllowed, IMP_FACTOR, KIND_COLOUR, TZ, cxT, edgesOn, entitiesShown, drawnEdges, kindShown, facetPass, lookup, methodEdgesOn, methodIndex, nodeData, nodeImportance, placedShown, proofsOfItem, statementShown, roomLinks, roomKey, shownEnds, linkedKeys, rankOfKey, showNode, subEdges, diffPass, drawKindAt } = from(model, "model");
    // the importance a sign of a proof graph is drawn with (todo B1234)
    const SIGN_IMP = 4;
    const { MAPDATA, ZL, areaOf, areaPlaces, classShades, interior, isT, methodClass, smoothUnits, splitMsc, subareaName } = from(geometry, "geometry");
    const { classTitle, entityTip, entityTipCls, forgetNodes, nodeScale, registerNode, wireNode, tipHost, zoomGrowth } = from(nodes, "nodes");
    const { visible } = from(view, "view");
    // the places of the methods and theories drawn (drawExtraNodes, buttons Methods and Theories): key "m|<prefix>:<id>" or
    // "y|<prefix>:<id>" → { x, y, r, fill, g }
    const MM = new Map();
    // the insides drawn: [{ folder, C (contents), key(i), importance(), dx, dy }] of the area in focus or of the areas side by
    // side (todo B102), null on the map; proofs and methods are drawn for them with one code (R3)
    const zones = deps.zones;
    // the waves of the analogies (area-analogy.js, todo B486), created later: null before
    const ana = () => (deps.analogy ? deps.analogy() : null);
    // the names of the insides placed again once the methods stand (labelInside of each inside drawn, todo B204),
    // once per frame for any number of calls
    let relabelPending = false;
    const relabel = () => { if (relabelPending) return; relabelPending = true; requestAnimationFrame(() => { relabelPending = false; if (deps.relabel) deps.relabel(); }); };
    // ------------------------------------------------------------ all nodes and the classes on the map (todo B125)
    // Zooming into the map shows more and more nodes (user, 6 November 2026: "probiere es einfach aus"). Since the evening
    // of 6 November 2026 (user, screenshots 23 and 24: "24.png ist das Ziel und genau so soll das Gebiet auch in der vollen
    // Karte aussehen") an area on the map is drawn with the same code as its own map: the stored layout shapeEven
    // (window.AREA_INTERIORS_MAP, mapLayout), the same frame (keepShape, frameMap), class regions (classRegions with the
    // gap and borders of the toolbar, cut at the outline moved inward by the gap), shades (classShades), nodes coloured by
    // their logical depth (depthFill, depthStroke), shapes and radii (radius by importance,
    // growing with the zoom as inside the area: f^-0.75 from the view of the area on). So the map at the zoom of the area
    // looks like the area itself. Before the area is large enough for its classes, only its more important nodes show, at
    // a size on the screen by importance (5 from the whole view, 4 from 1.5 times, 3 from 2.5, 2 from 4, 1 from 6 times;
    // the theorems of importance 4 and 5 are the landmarks there); the regions of the classes fade in when the area is
    // MN_CLS0 px wide or high on the screen (fully from MN_CLS1 px), then all
    // nodes of the area show and its landmarks give way to them. The points of the areas step back from 2.5 times.
    const MN_CLS0 = 300, MN_CLS1 = 450, MN_PT_MAX = 1.5;
    // the methods and theories, then the waves of the dictionaries, which end at the theories drawn (todo B486)
    function drawExtraNodes() {
      drawExtra();
      if (ana()) ana().draw();
    }
    function drawExtra() {
      MM.clear(); forgetNodes("method"); MN.methodItems = [];
      const ZS = zones();
      let g = svg.querySelector(":scope > g.extra-knoten");
      const forced = ana() ? ana().forcedPlaced() : new Set(), wantM = placedShown() || forced.size > 0;
      svg.classList.toggle("extra-an", wantM && api.isMap());
      if (!wantM || !api.isMap()) { if (g) g.remove(); return; }
      if (!g) g = el("g", { class: "extra-knoten" }, svg); else while (g.firstChild) g.removeChild(g.firstChild);
      // the names of methods and theories in the layer of names of this group, above all of them (todo B636)
      window.NODE_DRAW.nameHost(g);
      // always the top layer: the inside of an area in focus is built after it (user, 10 November 2026: "Methodenknoten sind
      // hinter Teilgebietsfläche versteckt")
      layerOrder();
      requestAnimationFrame(() => { if (g.isConnected) layerOrder(); });
      const s = api.scale(), ref = api.zoomReference(), NSH = window.NODE_SHAPES;
      const ms = ref ? ref.s * ref.g * (state.scale || 1) : s * nodeScale();
      const groups = new Map();
      placedEntries(forced).forEach((E) => {
        if (!groups.has(E.group)) groups.set(E.group, el("g", { class: "em-gruppe" }, g));
        const gt = groups.get(E.group), m = E.m, mkey = E.key, r = E.r, paint = E.paint;
        // the one drawer of all nodes (todo B204, rest of B202): the shape of its kind (a triangle for a method, a pentagon
        // for a theory or program) of the size of its importance (slider "Node size" as every
        // node), coloured by the colour of its area and its difficulty
        const mg = window.NODE_DRAW.drawNode(gt, { cls: "em-methode", data: { key: mkey }, transform: `translate(${E.x.toFixed(2)},${E.y.toFixed(2)}) scale(${ms.toFixed(5)})`, kind: E.kind, r, fill: paint.fill, rim: paint.rim });
        MM.set(mkey, { x: E.x, y: E.y, r, fill: paint.fill, g: mg, folder: E.folder, grp: E.type === "method" ? "methods" : "theories" });
        // its name stands where the decision of the room put it (updateMapNodes on the map, labelInside in focus and side by
        // side; todo B260); the group of the name undoes the factor of the node size, so that a unit of the name is a pixel of
        // the screen as at the other nodes
        const k = ms / s;
        MN.methodItems.push({ g: mg, sh: mg.firstChild, lift: el("g", k === 1 ? {} : { transform: `scale(${(1 / k).toFixed(5)})` }, mg), name: m.name, imp: E.imp, kind: E.kind, rs: r * nodeScale(), x: E.x, y: E.y, vis: true, key: mkey, folder: E.folder });
        registerNode(mkey, { place: "method", g: mg, x: E.x, y: E.y, r, folder: E.folder, ci: E.ci, src: MM.get(mkey), kind: E.kind, paint });
        // a click selects the method (dir "in"), a right click opens its context menu (todo B487); its picture is always the statements whose
        // proofs use it (dirFor); a double click enlarges (click rule, todo B189)
        wireNode(mg, mkey, { tip: () => entityTipCls(m.name, E.sub, E.kind, m.importance, m, E.word) });
      });
      drawPlacedEdges(g, s);
      if (ZS) relabel(); else writeMapNames();
    }
    // The entities of the placed types to draw (AREA_DATA.TYPES: the methods with the button Methods, the theories and
    // programs with the button Theories), a function of the state only, so that the decision of the room knows them before
    // they are drawn (todo B260): per entity (field m) its type, kind of node, folder, key, place in map coordinates (side by
    // side moved with its area), radius (units of NODE_DRAW.radius; times nodeScale on the screen), colours, subarea, the
    // name of its subarea and the word of its kind in the tooltip; group the entities of one subarea
    // forced: keys drawn whatever the buttons and filters (the theories at the ends of a dictionary, todo B486, P4)
    function placedEntries(forced) {
      const out = [], must = forced || new Set();
      // with the kind Analogies alone the map shows no methods, they have no analogies (the button stays)
      const overview = window.AREA_SHOW_RULES.analogyOverview(state.show, window.AREA_SHOW_RULES.soleKind(state));
      const TYPES = window.AREA_DATA.TYPES, on = (t) => state.show.has(TYPES[t].group) && !(overview && TYPES[t].group === "methods"), types = Object.keys(TYPES).filter((t) => TYPES[t].placed && (on(t) || [...must].some((k) => k[0] === TYPES[t].letter)));
      if (!types.length) return out;
      const ZS = zones(), NSH = window.NODE_SHAPES, cap1 = (w) => w.charAt(0).toUpperCase() + w.slice(1);
      const zoneOf = new Map((ZS || []).map((z) => [z.folder, z]));
      const folders = ZS ? ZS.map((z) => z.folder) : MN.areas.map((A) => A.folder);
      folders.forEach((folder) => {
        // side by side the places move with the area (todo B102)
        const zf = zoneOf.get(folder), ox = zf ? zf.dx : 0, oy = zf ? zf.dy : 0, ZC = zf ? zf.C : null;
        const a = areaOf(folder), AP = areaPlaces(folder);
        const found = !a || !AP ? [] : types.flatMap((type) => { const D = window.AREA_DATA.get().data(a, TYPES[type].field); return ((D && D[TYPES[type].field]) || []).map((m) => ({ m, type })); });
        if (!found.length) return;
        // the subarea of a method (user, 10 November 2026: "Warum sind die Methoden manchmal kreisförmig um Gebietknoten
        // angeordnet? … und bleiben da gefangen"): its codes (area if it is an MSC code, msc5, msc) against the codes of the
        // members of every class, also a class of a shorter code (26 for 26A15); else the first class of the same main number;
        // only without any the point of the area
        const classes = AP.P0.classes, bySub = new Map();
        found.forEach(({ m, type }) => {
          const D = NSH.difficulty(m);
          // the chosen list holds for methods and theories as for the other nodes (user, 16 November 2026: "Peakmath-Liste zeigt
          // immer noch viel zu viele Elemente an": all theories showed)
          const pk = window.AREA_DATA.get().placedKey(type, a.prefix, m.id);
          if (!must.has(pk) && (!on(type) || !inSel(Z.imp, String(m.importance || 1)) || !diffPass(D && D.d) || !facetPass(pk, false))) return;
          const ci = methodClass(folder, m), sk = ci >= 0 ? folder + "|" + ci : folder;
          // in the focus on a subarea only the entries of that subarea (todo B535)
          if (!must.has(pk) && folder === Z.folder && !window.AREA_SELECTION.inFocusSub(Z.sub, ci)) return;
          if (!bySub.has(sk)) bySub.set(sk, []);
          // Reserve the same cells across timeline years so new entities do not move the existing ones (B764.4.1).
          bySub.get(sk).push({ m, ci, type, key: pk, shown: must.has(pk) || facetPass(pk) });
        });
        bySub.forEach((list, sk) => {
          const ci = list[0].ci;
          let c = null;
          if (ZC && ZC.classNames && ci >= 0) { const cn = ZC.classNames.find((x) => x.ci === ci); c = cn && cn.centre; }
          if (!c && MN.subPos.has(sk)) c = MN.subPos.get(sk);
          if (!c) c = { x: AP.u.x, y: AP.u.y };
          // places in map coordinates, so that the methods move apart when zooming (user, 10 November 2026: "Manche Methoden
          // liegen auf Kreisen und bleiben darauf fix, die Kreise wachsen nicht mit beim Zoomen"): one cell of the subarea per
          // entity (methods and theories shown together share the cells), spread from its centre to its rim; without a
          // subarea a ring of map size round the point of the area
          let places = null;
          if (ci >= 0) {
            const res = AP.res || (AP.res = ZL.unpack(AP.P0));
            const cells = []; res.cells.forEach((cell, i) => { if (res.group[i] === ci) cells.push(AP.fm.to(cell.x, cell.y)); });
            const cx = cells.reduce((s0, q) => s0 + q.x, 0) / (cells.length || 1), cy = cells.reduce((s0, q) => s0 + q.y, 0) / (cells.length || 1);
            cells.sort((p, q) => Math.hypot(p.x - cx, p.y - cy) - Math.hypot(q.x - cx, q.y - cy));
            if (cells.length) places = list.map((_, j) => cells[Math.min(cells.length - 1, Math.floor(((j + 0.5) * cells.length) / list.length))]);
          }
          if (!places) { const Rm = list.length > 1 ? 0.08 * (AP.g && AP.g.poly ? Math.max(...AP.g.poly.map((p) => p.x)) - Math.min(...AP.g.poly.map((p) => p.x)) : 20) : 0; places = list.map((_, j) => { const an = -Math.PI / 2 + (2 * Math.PI * j) / list.length; return { x: c.x + Rm * Math.cos(an), y: c.y + Rm * Math.sin(an) }; }); }
          const sub = ci >= 0 ? splitMsc(String(classes[ci].name || "").split(String.fromCharCode(10))[0]).title.split(":")[0].trim() : (AP.u.label || folder);
          list.forEach(({ m, type, key, shown }, j) => {
            if (!shown) return;
            // the kind drawn: a program by its state (todo B371.7, AREA_DATA.drawKindOf)
            const D = NSH.difficulty(m), q = places[j], kind = window.AREA_DATA.drawKindOf(m, TYPES[type].kind || m.kind || type), NK = NSH.KINDS[kind];
            out.push({ m, type, kind, word: m.formal ? "Formal system" : cap1((NK && NK.one) || kind), folder, group: sk, ci, sub, key, x: q.x + ox, y: q.y + oy, imp: m.importance || 1, name: m.name,
              r: window.NODE_DRAW.radius(m.importance, 1), paint: window.NODE_DRAW.paint({ kind, base: AP.base, t: (((D && D.d) || 3) - 1) / 4 }) });
          });
        });
      });
      return out;
    }
    // a kind switched on with the placed nodes (methods, theories) shown, for the kind chosen: "method" an edge from every
    // method drawn to every statement shown whose proofs use it; "theory" (todo B314) the edges of AREA_DATA.theoryIndex whose two ends
    // are drawn, one of them a theory, and the relations between two theories drawn (THEORY_RELATIVES.relationPairs), each line
    // in the colour of its group of the line "Edges" (THEORY_RELATIVES.edgeGroup, attribute data-group; todo B1392, decisions
    // 1 a, 2 a). Curved like all edges between nodes, without arrow heads (as the other edges of a kind switched on), the
    // methods in the colour of the chip; below the placed nodes
    // several kinds at once (todo B1392, decision 3 a): one layer per kind of methods, theories or analogies switched on
    function drawPlacedEdges(g, s) {
      if (!state.show.has("edges")) return;
      ["method", "theory", "analogy"].filter((k) => state.kinds.has(k)).forEach((k) => drawPlacedKind(g, s, k));
    }
    function drawPlacedKind(g, s, kind) {
      const ref = api.zoomReference(), edgeScale = ref ? ref.s : s;
      const growthRatio = ref ? ref.g / zoomGrowth().g : 1;
      const ofTheories = kind === "theory", analogy = kind === "analogy";
      if (ofTheories || analogy) {
        if (!state.show.has("theories")) return;
      } else if (!methodEdgesOn() || !state.show.has("statements")) return;
      const ZS = zones(), idx = ZS ? new Map() : null;
      if (ZS) ZS.forEach((z) => { if (z.C && z.C.P) z.C.P.forEach((_, j) => idx.set(z.key(j), [z, j])); });
      // the place of a statement and the element of its node (an end for area-edge-ends.js, todo B233)
      const target = (k) => {
        if (idx) { const zj = idx.get(k); if (!zj) return null; const [z, i] = zj, C = z.C, p = C.P[i]; return { x: p.x + z.dx, y: p.y + z.dy, r: p.r * (C.kz || 1) * (p.m || 1), g: C.nodeEls[i] }; }
        const it = MN.byKey && MN.byKey.get(k);
        return it && it.vis ? { x: it.x, y: it.y, r: (it.rs || 4) * growthRatio * edgeScale, g: it.g } : null;
      };
      const ge = el("g", { class: "em-kanten" });
      g.insertBefore(ge, g.firstChild);
      // an end: a placed node where it is drawn, else a node of the map or of the inside; rad the distance its line keeps
      const end = (k) => { const q = MM.get(k); if (q) return { x: q.x, y: q.y, g: q.g, rad: (q.r * nodeScale() * growthRatio + 1.5) * edgeScale }; const T = target(k); return T && { x: T.x, y: T.y, g: T.g, rad: T.r + 2.5 * edgeScale }; };
      const TR = ofTheories ? window.THEORY_RELATIVES : null, D0 = window.AREA_DATA.get();
      const line = (a, b, rel) => {
        const A = end(a), B = end(b);
        if (A && B) {
          const edge = window.AREA_EDGE_ENDS.link(edgePath(ge, edgeCurve(A, B, A.rad, B.rad, kind).d, { kind, cls: analogy ? "em-kante analogy" : "em-kante", colour: "stroke" }), A.g, B.g);
          if (TR) { const grp = rel || TR.edgeGroup(D0, a, b); edge.setAttribute("stroke", TR.groupColour(grp)); edge.setAttribute("data-group", grp); }
          if (analogy && ana()) { ana().wirePair(edge, a, b); return; }
          const tips = window.AREA_TIP;
          const name = (key) => { const entry = model.lookupAny(key); return entry && entry.e && entry.e.name; };
          // a line of a theory says what its group means (THEORY_RELATIVES.between, else the sentence of the group)
          const said = () => { if (!TR) return ""; const t = /^y\|/.test(a) ? a : b, x = t === a ? b : a, bt = TR.between(D0, a, b); if (bt.length) return tips.mathBox(bt.map((q) => tips.plain(q)).join(" "), "tip-satz");
            const S = { members: "{x} belongs to {t}.", definition: "{t} is formulated with {x}.", using: "{x} uses {t}." }[rel || TR.edgeGroup(D0, a, b)];
            return S ? tips.mathBox(S.replace("{x}", "<b>" + tips.plain(name(x)) + "</b>").replace("{t}", "<b>" + tips.plain(name(t)) + "</b>"), "tip-satz") : ""; };
          tips.wireEdge(edge, () => said() || tips.mapEdge(kind, name(a), name(b)), api);
        }
      };
      const pairs = [];
      if (analogy) window.AREA_DATA.get().analogyEdges().forEach(([a, b]) => { if (MM.has(a) && MM.has(b)) pairs.push([a, b]); });
      else if (ofTheories) window.AREA_DATA.get().theoryIndex().edges.forEach((e) => { if ((MM.has(e[0]) || MM.has(e[1])) && end(e[0]) && end(e[1])) pairs.push([e[0], e[1]]); });
      else { const MI = methodIndex(); MM.forEach((q, mkey) => (MI.usedIn.get(mkey) || []).forEach((tk) => { if (target(tk)) pairs.push([mkey, tk]); })); }
      // the upper bound of a kind switched on (capEdges of area-graph-build.js, todo B630)
      window.AREA_GRAPH_BUILD.capEdges(pairs, (p) => p, rankOfKey).forEach(([x, y]) => line(x, y));
      if (TR) TR.relationPairs(D0).forEach(([x, y, rk]) => { if ((MM.has(x) || MM.has(y)) && end(x) && end(y)) line(x, y, rk); });
    }
    // the edges drawn on the map (the neighbourhood of a pinned node is a layer of its own, todo B164): with a kind switched on all of its edges; with "Show edges" and
    // entities shown the edges between the entities shown (S6). Lines from the user to the used node with an arrow head;
    // an edge to a node outside the picture runs out at its border.
    function drawEntityEdges() {
      if (!MN.g) return;
      if (MN.gE) MN.gE.remove();
      MN.gE = null;
      const zoomed = svg.classList.contains("gezoomt");
      if (window.AREA_NODE_COUNT) window.AREA_NODE_COUNT.relationOwn(null);
      if (zoomed) return;
      const byKey = MN.byKey || new Map();
      let list = [];
      // the analogies (todo B377.7) are edges between entities as well, without a direction (a wavy line, edgePath)
      // the premise edges from the reconstruction of the facet "Edges from statement to statement" (drawnEdges of area-model.js, todo B540.8)
      // several kinds at once (todo B1392, decision 3 a): the analogies beside the edges of the other kinds
      const all = (state.kinds.has("analogy") ? window.AREA_DATA.get().analogyEdges(edgesOn()) : []).concat([...state.kinds].some((k) => k !== "analogy") ? drawnEdges() : []);
      // a list with central nodes chosen in Explore (todo B610.8): a kind switched on draws only the edges between a central node
      // and the other members (centralEdges of area-model.js), with arrow heads where the kind has them (ARROW_KINDS)
      const central = edgesOn() && entitiesShown() ? centralEdges() : null;
      if (central) list = central.filter((e) => state.kinds.has(e[2]) && byKey.has(e[0]) && byKey.has(e[1]) && byKey.get(e[0]).vis && byKey.get(e[1]).vis);
      else if (edgesOn() && entitiesShown()) list = all.filter((e) => state.kinds.has(e[2]) && byKey.has(e[0]) && byKey.has(e[1]) && byKey.get(e[0]).vis && byKey.get(e[1]).vis);
      // the upper bound of a kind switched on (capEdges of area-graph-build.js, todo B630): of the edges whose two nodes are
      // drawn, at most EDGE_CAP, those with the most important ends
      const CAP = window.AREA_GRAPH_BUILD;
      if (list.length > CAP.EDGE_CAP) {
        const drawn = list.filter(([from, to]) => { const A = byKey.get(from), B = byKey.get(to); return A && B && A !== B && A.vis && B.vis; });
        list = CAP.capEdges(drawn, (e) => [e[0], e[1]], (k) => { const it = byKey.get(k); return it ? { imp: it.imp, ease: it.diff ? 6 - it.diff : 0 } : null; });
      }
      // the central node of the edges drawn (todo B1046; user, 8 December 2026, S440: "der markierte Knoten pi hat keine fette
      // Hervorhebung"): drawn with the ring of a selected node, and the line "Relations" of area-node-count.js shows it as
      // the selected node of the line "Edges" (relationOwn)
      // With several central nodes (a list such as the generalized Riemann hypothesis, todo B1235; user, 14 December 2026, S541:
      // "Die Kantenlegende hier sieht anders aus als die "normale" (mit markierten und farbigen Knoten und anderen Labeln)") the
      // line shows the one with the most edges, and the directions seen from the central nodes (dirs: "out" when a central node
      // is the start of an edge, "in" when it is its end), as the line of a selected node.
      const hubCount = new Map();
      if (central) list.forEach((e) => { const k = centralOf().has(e[0]) ? e[0] : e[1]; hubCount.set(k, (hubCount.get(k) || 0) + 1); });
      const hubs = [...hubCount.keys()].sort((a, b) => hubCount.get(b) - hubCount.get(a)).map((k) => byKey.get(k)).filter(Boolean);
      const dirs = central ? [...new Set(list.map((e) => (centralOf().has(e[0]) ? "out" : "in")))] : [];
      if (window.AREA_NODE_COUNT) window.AREA_NODE_COUNT.relationOwn(hubs.length ? { kind: hubs[0].dk || hubs[0].kind, fill: hubs[0].paint.fill, rim: hubs[0].paint.rim, dirs } : null);
      if (!list.length || !MN.g.parentNode) return;
      const ref = api.zoomReference(), s = ref ? ref.s : api.scale();
      const growthRatio = ref ? ref.g / zoomGrowth().g : 1;
      MN.gE = el("g", { class: "karten-kanten" });
      MN.g.parentNode.insertBefore(MN.gE, MN.g);
      // the arrow heads of the edges of a central node: a layer above the lines of the layer, one marker per kind (area-util.js)
      const heads = central ? el("g", { class: "kk-pfeile" }) : null;
      if (heads) arrowMarkers(el("defs", {}, heads), "kk-pfeil-", ARROW_KINDS, s, KIND_COLOUR);
      let n = 0;
      list.forEach(([from, to, kind]) => {
        const A = byKey.get(from);
        const B = byKey.get(to);
        if (!A || !B || A === B) return;
        // from the used node to the user (the arrow points at the user: "used in"); shortened by the radii on the screen
        // its ends are the groups of the two nodes; the one decision whether it shows is area-edge-ends.js (todo B233: in focus
        // the layer of the nodes of the map is hidden)
        // the edges of a central node as the lines of a pinned node (pinLine of area-util.js, todo B610.8), the others as edges of the map
        const ringed = (X, pad) => (hubs.includes(X) ? (X.rs || 4) * growthRatio + 6.6 : (X.rs || 4) * growthRatio + pad) * s;
        const d = edgeCurve(A, B, ringed(A, 1.5), ringed(B, 2.5), kind).d;
        const line = window.AREA_EDGE_ENDS.link(heads ? pinLine(MN.gE, d, kind, s, { cls: "kk-zentral", attrs: { "data-from": from } }) : edgePath(MN.gE, d, { kind, cls: "kk " + kind, colour: "stroke", attrs: { "data-from": from } }), A.g, B.g);
        // an analogy takes the mouse through its invisible twin (todo B486, P7)
        if (kind === "analogy" && ana()) ana().wirePair(line, from, to);
        else {
          const tips = window.AREA_TIP;
          tips.wireEdge(line, () => tips.mapEdge(kind, A.name, B.name), api);
        }
        // the arrow head of an edge of a central node (todo B610.8): at the user, only on a line at least four heads long
        if (heads && ARROW_KINDS.includes(kind) && arrowFits(Math.hypot(B.x - A.x, B.y - A.y), A.rs || 4, B.rs || 4, s)) {
          window.AREA_EDGE_ENDS.link(arrowHead(heads, line, "kk-pfeil-", kind, "kk-pfeilspitze"), A.g, B.g);
        }
        // no arrow heads here (user, 7 November 2026: "Mit Show Edges keine Pfeilspitzen zeigen, diese nur, wenn es um einen
        // einzelnen Knoten geht"; those are drawn by neighbourhood)
        n++;
      });
      if (heads) MN.gE.appendChild(heads);
      // the ring of the central node (stepRing of node-draw.js without its filling, as the selection of area-pin.js), shown with its node
      hubs.forEach((H) => {
        const m = el("g", { class: "kk-zentrum", transform: `translate(${H.x.toFixed(2)},${H.y.toFixed(2)}) scale(${s.toFixed(5)})` }, MN.gE);
        window.NODE_DRAW.stepRing(m, 0, 0, (H.rs || 4) * growthRatio + 5);
        m.firstElementChild.remove();
        window.AREA_EDGE_ENDS.link(m, H.g);
      });
      MN.gE.dataset.n = n;
    }
    // the choice of the chips of the nodes (inner, kinds) for a node of the map, as hiddenNodes inside an area
    // test switch "Show all nodes" (user, 7 November 2026): every node of the map shows, whatever the zoom, still
    // filtered by the chips of the nodes; the class alle-knoten hides the points of the areas of the graph view (g.knoten-alle),
    // which the map does not show; address &allnodes=1. A list chosen in Explore switches it on by its row list:<id> of
    // graphs/ACTIONS.md (todo B621)
    // the count of the nodes shown: area-map-counts.js (todo B1061)
    const counts = window.AREA_MAP_COUNTS.create({ MM, MN, Z, state, svg, util, model });
    // the table of thresholds of the map (area-map-room.js; todo B1146): its levels after the first are computed when the page is idle
    const ROOM = window.AREA_MAP_ROOM.create({ svg, zoom: () => zoomGrowth().z, redraw: () => { if (MN.g && MN.g.isConnected && !svg.classList.contains("gezoomt")) updateMapNodes(); } });
    if (window.AREA_NODE_COUNT) window.AREA_NODE_COUNT.provide(counts.nodeCounts);
    const setAllNodes = (on) => { Z.allNodes = !!on; svg.classList.toggle("alle-knoten", Z.allNodes); };
    // Bands between subareas (user, 10 November 2026: "Rechts und Linksklick auf Teilgebietknoten!!"; click rule, todo B189):
    // the bands of the subareas (area-sub-bands.js, todo B1149: moved out unchanged); SUB_R the radius of the hexagon of a
    // subarea in px, for its drawing here and the ends of the bands there
    const SUB_R = 7;
    const SB = window.AREA_SUB_BANDS.create({ MN, Z, api, state, svg, subEdges, areaBandsAllowed, esc, analogy: ana, SUB_R });
    const { drawSubBands, syncSubBands, subBandPairs } = SB;
    // What the nodes of the map are built from: the layout of the map and the data (by identity), the borders and the gap of
    // the toolbar, place and radius of the point of every area
    let builtFrom = null;
    const buildKey = () => JSON.stringify([state.organic, state.gap, allAreas.map((u) => [u.x, u.y, u.r])]);
    // o.place false: the nodes built (or hung again) without deciding their places; the caller decides them (area-zoom.js afterDraw)
    function drawMapNodes(o) {
      const place = !(o && o.place === false);
      const can = api.isMap() && Object.keys(MAPDATA).length && ZL, EL0 = can ? api.layoutE() : null, D00 = can ? TZ && TZ.data() : null;
      // A drawing of the page (draw of area-graph.js empties the svg) with everything unchanged that the nodes are built from:
      // the two layers are hung into the new svg again instead of building all 7357 nodes with their hit areas and listeners
      // once more (0.35 to 0.5 s; while loading the page is drawn twice, the second time when the fonts are ready; todo B295,
      // L3). What a new layer starts without is taken back: the bands and marks of the subareas.
      if (EL0 && D00 && MN.g && builtFrom && builtFrom.EL === EL0 && builtFrom.D0 === D00 && builtFrom.key === buildKey()) {
        smoothUnits(EL0);
        const sek0 = svg.querySelector("g.sektoren");
        svg.insertBefore(MN.gc, sek0 ? sek0.nextSibling : svg.firstChild);
        svg.insertBefore(MN.g, svg.querySelector("g.knoten-alle"));
        MN.alpha = {}; MN.subSig = null;
        while (MN.subBands.firstChild) MN.subBands.removeChild(MN.subBands.firstChild);
        MN.g.querySelectorAll(".tg-knoten.gewaehlt, .tg-knoten.partner").forEach((x) => x.classList.remove("gewaehlt", "partner"));
        // and every node as it is built: not in the layer, without place, size and name (updateMapNodes hangs in those shown)
        MN.items.forEach((it) => {
          it.g.remove(); it.g.removeAttribute("transform"); it.sh.removeAttribute("transform"); it.g.style.display = "";
          if (it.text) { it.text.remove(); it.text = null; }
          it.shownName = undefined; it.rs = 0; it.vis = it.cand = it.room = false;
        });
        if (deps.subareas) deps.subareas().sync();
        if (place) updateMapNodes();
        if (!Z.folder) syncNodeBoxes();
        redrawSelection();
        return;
      }
      builtFrom = null;
      if (MN.g) MN.g.remove();
      if (MN.gc) MN.gc.remove();
      MN.g = MN.gc = null; MN.items = []; MN.areas = []; MN.alpha = {};
      if (!api.isMap() || !Object.keys(MAPDATA).length || !ZL) return;
      const EL = api.layoutE(), D0 = TZ && TZ.data();
      if (!EL || !D0) return;
      builtFrom = { EL, D0, key: buildKey() };
      smoothUnits(EL);
      MN.gc = el("g", { class: "karten-klassen" });
      const sek = svg.querySelector("g.sektoren");
      svg.insertBefore(MN.gc, sek ? sek.nextSibling : svg.firstChild);
      MN.g = el("g", { class: "karten-knoten" });
      // the names of the nodes and hexagons of the map in the layer of names of this group, above all nodes (todo B636)
      window.NODE_DRAW.nameHost(MN.g);
      svg.insertBefore(MN.g, svg.querySelector("g.knoten-alle"));
      MN.defs = el("defs", {}, MN.gc);
      // the regions of the subareas of all areas in this layer (switch "Subareas", area-subareas.js; todo B535)
      if (deps.subareas) deps.subareas().sync();
      // the subarea nodes of every area on the whole map (user, 10 November 2026: "Anzeige Subarea-Knoten geht noch nicht"):
      // the same hexagons as in the area in focus, at the centre of the cells of each subarea; shown with the button Subareas
      const gSub = el("g", { class: "teilgebiet-knoten karte-teilgebiete" }, MN.g);
      // bands between subareas (click and right click on a subarea node, below): their layer under the hexagons
      MN.subBands = el("g", { class: "tg-baender" }, gSub); MN.subSig = null; MN.subKey = new Map(); MN.subPos = new Map();
      allAreas.forEach((u, ai) => {
        const folder = u.folder && u.folder.folder, AP = folder && INTER[folder] && areaPlaces(folder);
        if (!AP) return;
        const { g, P0, fm, V, P, base } = AP;
        const A = { u, folder, g, P0, fm, base, w: Math.max(Math.max(...g.poly.map((q) => q.x)) - Math.min(...g.poly.map((q) => q.x)), Math.max(...g.poly.map((q) => q.y)) - Math.min(...g.poly.map((q) => q.y))), built: false, a: 0, layer: null, names: [] };
        A.items = [];
        MN.areas.push(A);
        {
          // the cells of the stored layout as areaPlaces unpacked them (AP.res; unpacked a second time here until todo B295, L5)
          const res = AP.res || (AP.res = ZL.unpack(P0)), sh = classShades(folder, P0), acc = P0.classes.map(() => ({ x: 0, y: 0, n: 0 }));
          res.cells.forEach((c, i) => { const a = acc[res.group[i]]; if (a) { a.x += c.x; a.y += c.y; a.n++; } });
          const ink = hsl(base.h, Math.min(60, base.s), 16);
          // the subarea of every node of this area (key as on the map, "t|pre:id" or "c|pre:id")
          P.forEach((pp) => {
            const id = pp.n[0], raw = isT(id) ? id.slice(2) : id;
            MN.subKey.set((isT(id) ? "t|" : "c|") + (window.AREA_DATA.hasPrefix(raw) ? raw : (areaOf(folder) || {}).prefix + ":" + raw), folder + "|" + pp.vn.cls);
          });
          // the subarea of every method of this area (todo B152), as for the triangles of the button Methods
          window.AREA_DATA.get().placedIndex().forEach((M, mk) => { if (M.a.folder !== folder) return; const ci = methodClass(folder, M.e); if (ci >= 0) MN.subKey.set(mk, folder + "|" + ci); });
          acc.forEach((a, ci) => {
            if (!a.n) return;
            const p = fm.to(a.x / a.n, a.y / a.n), cn0 = String(P0.classes[ci].name || "").split(String.fromCharCode(10))[0], sm = cn0 && cn0 !== "Smaller classes" ? splitMsc(cn0) : null, name = sm ? sm.title.split(":")[0].trim() : subareaName(cn0);
            const sk = folder + "|" + ci;
            // the hexagon of the subarea from the one drawer of all nodes (kind "subarea", todo B204)
            const g1 = window.NODE_DRAW.drawNode(gSub, { cls: "tg-knoten", transform: `translate(${p.x.toFixed(2)},${p.y.toFixed(2)})`, data: { sub: sk }, kind: "subarea", r: SUB_R, fill: sh[ci].fill, rim: ink, formCls: "tg-form" });
            MN.subPos.set(sk, { x: p.x, y: p.y, r: 0, angle: 0, name, area: u.name || folder, g: g1 });
            // the click rule (todo B189) as on the point of an area: mouse over with tooltip and the bold rim of the hexagon
            // (area-graph.css), no bands (todo B593); a click selects it with the bands in (what it builds on), a right click opens its context menu (todo
            // B487); a double click brings its area into focus (todo B1167)
            const T = { kind: "subarea", key: sk };
            window.NODE_DRAW.wire(g1, {
              host: tipHost, tip: () => `<b>${esc(sm ? sm.title : name)}</b>` + window.AREA_TIP.typeLine("Subarea"), dragged: () => api.dragged(),
              enter: () => hoverEnter(T), leave: (ev) => hoverLeave(ev),
              click: () => click(T), right: (ev) => menu(T, ev), dbl: () => focusArea(folder, { kind: "area", key: u.key }),
            });
          });
        }
        const rs = P.map((p) => p.r).sort((x, y) => x - y), rMed = rs[Math.floor(rs.length / 2)] || 1;
        P.forEach((p) => {
          const id = p.n[0], d = nodeData(folder, id, D0);
          if (!d) return;
          // a sign of a proof graph has one size, large enough to be seen: importance 4 for its radius, room and level (todo B1234;
          // user, 14 December 2026: "Symbole sind jetzt schlecht zu erkennen. War vorher besser. Alle gleiche größe")
          // imp: the importance of the statement (room, order, filter, tooltip) for every kind drawn; size: the size drawn, the one
          // size SIGN_IMP for a sign (todo B1250: until then the sign took importance 4 for everything, so FLT lost its priority)
          const imp = nodeImportance(folder, id, D0), size = drawKindAt(d, d.kind || p.vn.kind) === "proof-graph" ? SIGN_IMP : imp;
          // the kind of the data first, so that a new kind needs no new layouts (7 November 2026)
          // kind the kind of the data (menus, filters), dk the kind drawn (todo B371.7: a theorem with a claimed proof)
          const kind = d.kind || p.vn.kind, dk = drawKindAt(d, kind), rg = rMed * IMP_FACTOR[size - 1];
          // not appended: a node hangs in MN.g only while it is shown (updateMapNodes; todo B168: the hidden nodes, about
          // 21 800 elements, made every change of style cost about 40 ms)
          const nkey = (isT(id) ? "t|" : "c|") + (window.AREA_DATA.hasPrefix(isT(id) ? id.slice(2) : id) ? (isT(id) ? id.slice(2) : id) : (areaOf(folder) || {}).prefix + ":" + (isT(id) ? id.slice(2) : id));
          const t = cxT(folder, id);
          // size and colour of a node for a kind drawn (look): the sign of a proof graph in the colour of its graph and of one size,
          // every other kind in the colour of its area and the size of its importance; updateMapNodes takes it when the kind drawn
          // changes without a new layout (button Proofs on or off), so that the picture is the same as after a fresh drawing (todo
          // B1250; until then the signs kept the colours and sizes of the statements and the statements those of the signs, S547, S548)
          const look = (k) => { const sz = k === "proof-graph" ? SIGN_IMP : imp; return { size: sz, rg: rMed * IMP_FACTOR[sz - 1], paint: window.NODE_DRAW.proofSignPaint(k, nkey) || window.NODE_DRAW.paint({ kind: k, base, t, depth: p.vn.depth, maxDepth: V.maxDepth }) }; };
          const paint = look(dk).paint;
          const gi = window.NODE_DRAW.drawNode(null, { cls: "mk-knoten stufe-" + size, data: { key: nkey }, kind: dk, r: rg, fill: paint.fill, rim: paint.rim, inner: true });
          const sh = gi.firstChild;
          signClass(gi, paint);
          // the area is no longer opened by a click on a node
          wireNode(gi, nkey, { isTheorem: isT(id), tip: () => { const ci = p.vn.cls, cn = ci != null && P0.classes[ci] ? P0.classes[ci].name : ""; return entityTip(d.name, folder, cn, dk, imp, d, nkey); } });
          MN.items.push({ ci: p.vn.cls, cn: p.vn.cls != null && P0.classes[p.vn.cls] ? P0.classes[p.vn.cls].name : "", g: gi, sh, A, x: p.x, y: p.y, rg, imp, size, diff: ((window.NODE_SHAPES.difficulty(d) || {}).d || 0), kind, dk, paint, look, grp: isT(id) ? "theorems" : "concepts", name: d.name, text: null, rs: 0, key: gi.dataset.key });
        });
      });
      // the nodes of each area, the most important first (within a level in the order of the layout)
      MN.items.forEach((it, i) => { it.ord = i; it.A.items.push(it); });
      MN.byKey = new Map(MN.items.map((it) => [it.key, it]));
      forgetNodes("map");
      MN.items.forEach((it) => registerNode(it.key, { place: "map", g: it.g, x: it.x, y: it.y, r: it.rs, folder: it.A.folder, ci: it.ci, src: it, kind: it.dk || it.kind, paint: it.paint }));
      MN.areas.forEach((A) => A.items.sort((x, y) => y.imp - x.imp));
      if (place) updateMapNodes();
      if (!Z.folder) syncNodeBoxes();
      // a node selected before the nodes of the map stood (address): its picture now
      redrawSelection();
    }
    // the factor of the drawn point of an area (shape, symbol, distance of its name): on the screen the point grows with the
    // zoom by P(z) of zoomGrowth (todo B572; user, 20 November 2026: "1. ja"), also in focus, at most about 40 px across (user,
    // 7 November 2026: "Gebietsknoten sollen niemals so groß erscheinen"). The one place of this rule: updateMapNodes scales the points by it, the bands of the areas end at
    // u.r · pointFactor(u) (todo B188, area-graph-bands.js)
    // f, s: the zoom against the whole map and the scale, when the caller has them (updateMapNodes for all areas: api.fit reads
    // the width of the small world map and forced a layout per area, todo B295, Z2)
    function pointFactor(u, f = api.fit().w / api.getView().w, s = api.scale(), growth = zoomGrowth().p) {
      return Math.min(growth / Math.max(f, 1e-6), (20 * s) / Math.max(1e-6, u.r || 10));
    }
    function sizeAreaPoints(s, f, growth) {
      if (!MN.g) return;
      allAreas.forEach((u) => {
        if (!u.g) return;
        const kp = pointFactor(u, f, s, growth), transform = kp === 1 ? "" : `scale(${kp.toFixed(4)})`;
        for (const g of [u.g, u.g.standIn]) {
          if (!g || !g.isConnected) continue;
          g.querySelectorAll(":scope > .form, :scope > .symbol-mark").forEach((e) => e.setAttribute("transform", transform));
          // the names placed inside their regions (class gebietsnamen-ohne-knoten) belong to placeAreaNames of area-graph-view.js,
          // which moves them by a transform of their own: not touched here (todo B1220; until then a later zoomStyle without a new
          // placement wrote translate(0,0) over that place, and the name stood at its point, outside the picture or under a panel)
          if (!svg.classList.contains("gebietsnamen-ohne-knoten")) g.querySelectorAll(":scope > text").forEach((t) => {
            const x = +t.getAttribute("x") || 0, y = +t.getAttribute("y") || 0;
            t.setAttribute("transform", kp === 1 ? "" : `translate(${(x * (kp - 1)).toFixed(2)},${(y * (kp - 1)).toFixed(2)})`);
          });
        }
      });
    }
    // the sizes on the screen that follow the zoom: the CSS variables of the names and the points of the areas; also called at
    // the rest of a gesture together with the view box, so that the browser lays them out in the same frame (todo B1061)
    function zoomStyle() {
      const ZG = zoomGrowth();
      svg.style.setProperty("--zgf", ZG.f.toFixed(4));
      // the names of the areas grow with the zoom (A(z) of zoomGrowth; todo B572)
      svg.style.setProperty("--zaf", ZG.a.toFixed(4));
      // the points of the areas keep their size on the screen (pointFactor)
      sizeAreaPoints(api.scale(), api.fit().w / api.getView().w, ZG.p);
      return ZG;
    }
    // the class ps-c-<colour> of the sign of a proof graph (paint.colour of NODE_DRAW.proofSignPaint), none on any other node:
    // area-graph.css fixes the colour of the sign with it (STYLEGUIDE.md K11, todo B1250)
    function signClass(g, paint) {
      [...g.classList].filter((c) => c.startsWith("ps-c-")).forEach((c) => g.classList.remove(c));
      if (paint && paint.colour) g.classList.add("ps-c-" + paint.colour);
    }
    // the priority of a sign of a proof graph among the candidates for room of equal importance (todo B1252; user, 14 December
    // 2026, S550: "Gelb hat Vorrang vor Rot", "Noch wichtiger als gelb ist blau!!"; "Es hätte schon vorher nicht sein dürfen, dass Wichtigkeit 4 Knoten der Wichtigkeit
    // 5 verdrängen"): green, blue, yellow, red, grey; every other node counts as yellow, so that it ranks with the signs of read texts by its importance
    // blue (a Lean blueprint) before yellow (user, 14 December 2026: "Noch wichtiger als gelb ist blau!!")
    const SIGN_RANK = { green: 5, blue: 4, yellow: 3, red: 2, grey: 1 };
    const signRank = (it) => (it.paint && it.paint.colour ? SIGN_RANK[it.paint.colour] || 1 : 0);
    // the priority of a node for room (todo B1252; user, 14 December 2026: "Für show proofs zählt als erstes blau vor gelb vor rot.
    // Wenn es schon zu viele gelbe gibt zählt danach die Wichtigkeit. Wenn es zuviele Rote gibt, auch"; replaces variant D of the
    // same evening): a sign of a proof graph first by the colour of its graph (green, blue, yellow, red, grey), within a colour
    // by importance; every other node counts as yellow and by its importance, so that without signs only importance decides
    const signPri = (it) => 10 * (it.paint && it.paint.colour ? SIGN_RANK[it.paint.colour] || 1 : SIGN_RANK.yellow) + it.imp;
    function updateMapNodes() {
      if (!MN.g) return;
      // the kind drawn at the year of the timeline (todo B470) and with what counts as proved (todo B610.11): a theorem not yet
      // proved then gets the shape of its derived kind ("open-then") from the one drawer, in the same element; the place, the
      // wiring and the scale stay
      // and with the group Proofs (todo B1221: a statement with a proof graph drawn as the sign of a graph)
      const drawnFor = Z.facets.until + "|" + Z.facets.proved + "|" + state.show.has("proofs");
      if (MN.drawnFor !== drawnFor) {
        MN.drawnFor = drawnFor;
        MN.items.forEach((it) => {
          const NKi = window.NODE_SHAPES.KINDS[it.kind], L = it.kind === "theorem" || (NKi && NKi.entity === "concept" && !NKi.of) ? lookup(it.key) : null, dk = L ? drawKindAt(L.e, it.kind) : it.dk;
          if (dk === it.dk) return;
          if (it.look) { const L2 = it.look(dk); if (L2.size !== it.size) { it.g.classList.remove("stufe-" + it.size); it.g.classList.add("stufe-" + L2.size); } it.size = L2.size; it.rg = L2.rg; it.paint = L2.paint; }
          const ng = window.NODE_DRAW.drawNode(null, { kind: dk, r: it.rg, fill: it.paint.fill, rim: it.paint.rim, inner: true }), t = it.sh.getAttribute("transform");
          it.g.replaceChild(ng.firstChild, it.sh); it.sh = it.g.firstChild; if (t) it.sh.setAttribute("transform", t); it.dk = dk;
          signClass(it.g, it.paint);
          registerNode(it.key, { place: "map", g: it.g, x: it.x, y: it.y, r: it.rs, folder: it.A.folder, ci: it.ci, src: it, kind: dk, paint: it.paint });
        });
      }
      const ZG = zoomStyle();
      const zoomed = svg.classList.contains("gezoomt");
      // in focus the nodes of the other areas stay as pale points without names (todo B819; user, 30 November 2026: "Auswahl
      // Gebiet soll Knoten anderer Gebiete nicht mehr ausblenden, nur ihre Label"); the area in focus draws its own nodes
      MN.g.style.display = "";
      // the regions of the subareas of the other areas stay in focus while the switch "Subareas" or "Landscape" is on (todo B535, B993)
      MN.gc.style.display = zoomed && !state.subregions && !state.landscape && !state.paint ? "none" : "";
      if (deps.subareas) deps.subareas().mark();
      // the road map view (todo B667): the nodes as in the diagram, the important ones in a white circle (RMd.ringOf, dress)
      const RMd = deps.roadmap, RMx = RMd && RMd.active() ? RMd : null;
      const s = api.scale(), f = api.fit().w / api.getView().w, V = visible(), m = 20 * s, view = api.getView();
      // in focus: the nodes of the other areas without names (showNeighbours); their circles go when the road map view ends there
      if (zoomed) { if (RMd && !RMx) MN.items.forEach((it) => it.g.__rm && RMd.undress(it.g)); showNeighbours(V, m); drawExtraNodes(); return; }
      svg.classList.toggle("karte-tief", f >= 2.5);
      // the classes of each area: fade in by its size on the screen; built when first needed
      MN.areas.forEach((A) => {
        const w = A.w / s, a = Math.max(0, Math.min(1, (w - MN_CLS0) / (MN_CLS1 - MN_CLS0)));
        A.a = a; MN.alpha[A.folder] = a;
        // the classes (sub-areas) are not shown on the map; they appear only when jumping into the area by a click (user,
        // 7 November 2026)
        // the point of the area steps back as its own map appears (inside the area it is hidden as well)
        // all points of the areas alike (user, 7 November 2026: no fading by the size of the area on the screen)
        if (A.u.g) A.u.g.style.opacity = "";
      });
      // Which nodes show and where their names stand (NODE_ROOM.placeNodes through the table of thresholds below; todo B260,
      // B1146; user, 7 November 2026: "Beim Zoomen werden jederzeit so viele Knoten angezeigt wie gut Platz haben, bei
      // gewählter Knoten- und Schriftgröße"). Candidates are the nodes chosen, the methods and theories among them by their
      // importance (todo B1393). "Show all nodes" shows every node chosen.
      const overview = window.AREA_SHOW_RULES.analogySubareas(state);
      const GR = zoomGrowth(), cand = [], ctm = MN.g.getScreenCTM(), named = state.nodeNames && !overview;
      const links = roomLinks();
      const selected = state.selection && state.selection.kind === "node" ? state.selection.key : null;
      // whether a node of the map is a candidate (the buttons, lists and filters), with its size, place on the screen and names
      const consider = (it) => {
        if (overview && links && state.hideOrphans && it.key !== selected && !links.has(it.key)) return false;
        // the buttons of the groups (Concepts, Statements, Conjectures), the lists (Wikipedia, THE BOOK) and the difficulty
        // choose before the places are given (user, 10 November 2026, screenshot 52: "Warum werden nur so wenige Sätze
        // angezeigt. Es ist doch genug platz da."): until then hidden concepts held the room of the statements; only the
        // menus of the kinds and the chips of importance keep the rule of 7 November 2026 below (nothing moves up)
        // statementShown (area-model.js): whether a statement shows under the facet "Person" (todo B360.8, B589), else its button
        const P = it.grp === "theorems" ? statementShown(it.key, proofsOfItem(it)) : null;
        const stOn = (P === null ? showNode(it.grp, it.dk || it.kind) : P) && diffPass(it.diff);
        if (!stOn || !facetPass(it.key)) return false;
        // constant size on the screen at every zoom, as inside the area (user, 7 November 2026)
        it.rs = window.NODE_SHAPES.radius(it.size || it.imp) * (state.scale || 1) * GR.g;
        const q = new DOMPoint(it.x, it.y).matrixTransform(ctm);
        it.sx = q.x; it.sy = q.y;
        it.linkable = kindShown(it) && inSel(Z.imp, String(it.imp));
        // it.wants: shown if it has room (tests/test-basics.js, rule 20)
        it.wants = it.linkable;
        it.label = it.name; it.labelShort = cutName(it.name, 30);
        return true;
      };
      // every node of the map chosen is a candidate of the table (area-map-room.js); cand: those in the picture, rim: those
      // outside it up to the share PAN_RIM of its width and height, shown with it so that a pan shows them at once (todo B295)
      const RIM = window.NODE_DRAW.PAN_RIM, rx = RIM * V.w, ry = RIM * V.h, every = [], rim = [];
      MN.items.forEach((it) => {
        it.vis = false; it.cand = false; it.room = false; it.rim = false; it.solo = false;
        if (!consider(it)) return;
        every.push(it);
        if (it.x > V.x - m && it.x < V.x + V.w + m && it.y > V.y - m && it.y < V.y + V.h + m) { it.cand = true; cand.push(it); }
        else if (it.x > V.x - rx && it.x < V.x + V.w + rx && it.y > V.y - ry && it.y < V.y + V.h + ry) rim.push(it);
      });
      // the methods and theories shown (buttons Methods, Theories): candidates of the table like every node, by their importance
      // (todo B1393; user, 17 December 2026: "B1393 go"; before they took the room the nodes left and so gave way to concepts of
      // importance 2). In the order of placedEntries, a function of the state; the ends of a dictionary (forced) and the node
      // selected come first. In pixels of the screen
      const forced = ana() ? ana().forcedPlaced() : new Set(), sctm = svg.getScreenCTM();
      const placed = placedEntries(forced).filter((E) => !(overview && links && state.hideOrphans && E.key !== selected && !forced.has(E.key) && !links.has(E.key)))
        .map((E, j) => ({ E, key: E.key, id: E.folder + "|" + E.key, r: E.r * nodeScale(), kind: E.kind, imp: E.imp, ord: 1e6 + j, keep: forced.has(E.key) || E.key === selected, label: E.name, labelShort: cutName(E.name, 30) }));
      const meths = placed.filter(({ E }) => E.x > V.x - rx - m && E.x < V.x + V.w + rx + m && E.y > V.y - ry - m && E.y < V.y + V.h + ry + m).map((P) => {
        const q = new DOMPoint(P.E.x, P.E.y).matrixTransform(sctm);
        return Object.assign({}, P, { x: q.x, y: q.y, ext: 0, linkable: true });
      });
      const unitOf = (it) => ({ it, key: it.key, id: it.A.folder + "|" + it.key, x: it.sx, y: it.sy, r: it.rs, ring: RMx ? RMx.ringOf(it.imp, it.rs) : 0, kind: it.kind, ext: 0, imp: it.imp, pri: signPri(it), sgn: signRank(it), ord: it.ord, linkable: it.linkable, label: it.label, labelShort: it.labelShort });
      // the hexagons of the subareas with their names (button "Subareas", todo B552; area-subareas.js), radius as drawn
      const SUBN = deps.subareas ? deps.subareas() : null;
      const hexes = SUBN ? SUBN.hexUnits(V, m, ctm, SUB_R * (state.scale || 1)) : [];
      const analogySubareas = overview && state.hideOrphans && ana() ? ana().subareasWithAnalogies() : null;
      const nodeUnits = cand.concat(rim).map(unitOf).concat(meths), extra = analogySubareas ? hexes.filter((u) => analogySubareas.has(u.key)) : hexes;
      const units = nodeUnits.concat(extra);
      // a name is measured and placed for the entities with "Show labels" of Entities, for a hexagon with that of subareas
      const wantsName = (u) => (u.hx ? u.named : named), anyNamed = units.some(wantsName);
      const font = 11 * GR.f, gnf = state.fontSize || 1;
      const met = anyNamed ? window.NODE_DRAW.nameMetrics(svg, units.flatMap((u) => [u.label, u.labelShort]), font) : [];
      units.forEach((u, i) => {
        u.places = window.NODE_DRAW.namePlaces(u.ring || u.r, GR.f, { ext: u.ext || 0 });
        if (wantsName(u)) { u.m = met[2 * i]; u.m1 = u.labelShort !== u.label ? met[2 * i + 1] : null; }
      });
      // The nodes of the map from the table of thresholds (todo B1146; user, 10 December 2026: "Wie empfohlen"; area-map-room.js,
      // NODE_ROOM.table): a node shows at the zoom of the growth (GR.z) if the table shows it on the level of that zoom, its name
      // at the place and in the form of the table. The table is a function of its input alone (the candidates chosen, the size
      // of the nodes and of the font, "Show all nodes", "Show all edges", the kind of the links), not of the view, of the way to
      // it or of the decision before; a node once shown stays shown when zooming in, its name keeps its place. No frame and no
      // panels: the panels cover what lies under them. The places are found for all kinds and levels together (user,
      // 7 November 2026: "Erst berechnen, welche Knoten angezeigt werden könnten, wenn alle Typen angezeigt werden. Wenn man dann
      // einen Typ abwählt, bleiben die anderen stehen."); the chips only hide nodes, they never let others move up. The names
      // of groups, areas and subareas are background and take no room from the nodes (todo B1141).
      // the nodes of an area marked by a click (red outline) come first (first, todo B1218; user, 13 December 2026, S527: "Wenn ein
      // Gebiet markiert ist, in dem keine Knoten sichtbar sind, dann sollten hier Knoten angezeigt werden, die sonst durch Label
      // aus anderen Gebieten verdeckt würden"): names and nodes of other areas give way to them; a preview (hover) does not
      const S = state.selection, marked = S && S.kind === "area" ? ((window.GRAPH_AREAS || []).find((a) => a.prefix === S.key) || {}).folder || null : null;
      const tAll = every.map((it) => ({ id: it.A.folder + "|" + it.key, key: it.key, mx: it.x, my: it.y, r: it.rs, kind: it.kind, ext: 0, imp: it.imp, pri: signPri(it), sgn: signRank(it), ord: it.ord, linkable: it.linkable, first: it.A.folder === marked, label: it.label, labelShort: it.labelShort }))
        .concat(placed.map((P) => ({ id: P.id, key: P.key, mx: P.E.x, my: P.E.y, r: P.r, kind: P.kind, ext: 0, imp: P.imp, ord: P.ord, linkable: true, keep: P.keep, first: P.E.folder === marked, label: P.label, labelShort: P.labelShort })));
      // the methods shown and the hexagons of the subareas (button "Subareas", todo B552; area-subareas.js) in the room the
      // nodes and their names leave; the names of the subareas alone (hexagons hidden, "Show subareas" with "Show nodes" off)
      // after them in what is left (todo B1136: "Subarea namen dürfen Knoten und Label nicht verdrängen")
      const hexLater = window.AREA_SHOW_RULES.subareaNamesInside(state);
      // beside a marked node the names of the subareas stand in their regions while the hexagons are nodes (class tg-namen-innen,
      // area-graph.css; todo B1370)
      const pic = MN.g.ownerSVGElement || document.querySelector("svg.area-graph");
      if (pic) pic.classList.toggle("tg-namen-innen", hexLater && !window.AREA_SHOW_RULES.subareaNamesOnly(state));
      const got = ROOM.decide({ all: tAll, units: nodeUnits, extra: hexLater ? extra.filter((u) => !u.hx) : extra, opts: { GR, s, gnf, named, all: Z.allNodes, ends: shownEnds(tAll), links,
        linkKey: links ? roomKey() : "", ringOf: RMx ? (imp, r) => RMx.ringOf(imp, r) : null, ringKey: RMx ? "roadmap" : "", frame: window.NODE_ROOM.FREE, taken: [], namesExtra: anyNamed, linkedOf: linkedKeys } });
      if (hexLater) {
        const boxes = [];
        got.forEach((v, u) => {
          boxes.push({ left: u.x - u.r, right: u.x + u.r, top: u.y - u.r, bottom: u.y + u.r });
          const m = v.short ? u.m1 : u.m;
          if (v.place && m) boxes.push(window.NODE_DRAW.nameBox(m, 11 * GR.f, state.fontSize || 1, u.x, u.y, v.place));
        });
        SUBN.placeNamesInside(units.filter((u) => u.hx), boxes, window.NODE_ROOM.FREE, 11 * GR.f, state.fontSize || 1).forEach((v, u) => got.set(u, v));
      }
      // the result by folder and key (a node shared by two areas stands twice on the map with one key, todo B257), read by
      // writeMapNames for the nodes and methods drawn
      const at = (folder, key) => folder + "|" + key, room = new Map();
      got.forEach((v, u) => room.set(u.hx ? "sub|" + u.key : at(u.it ? u.it.A.folder : u.E.folder, u.key), v));
      MN.names = room; MN.nameScale = s;
      // the obstacles of the names of the areas (todo B1148, part 5 of the plan of B1146): the circles of the nodes shown and
      // the boxes of their names from this decision, not from the drawn DOM (placeAreaNames of area-graph-view.js, through the
      // hook nameObstacles); the hexagons of the subareas and the nodes hung only under hover-solo are no obstacles
      // vis: the circle shows
      cand.concat(rim).forEach((it) => {
        it.room = room.has(at(it.A.folder, it.key));
        it.vis = it.room && it.wants;
        it.rim = it.vis && !it.cand;
      });
      // solo: a node that has room only when no names are drawn; it hangs in the layer with the class nur-solo only while a
      // node is highlighted (hover-solo: all others pale and without names; hangSolo), so the picture without highlight does
      // not change (R10; todo B938, S419) and the many hidden nodes take no style and layout at every rest (todo B1061)
      if (anyNamed) {
        const entityUnits = units.filter((u) => u.it && u.it.cand);
        const free = window.NODE_ROOM.placeNodes(entityUnits, { font, gnf, frame: window.NODE_ROOM.FREE, taken: [], all: Z.allNodes, ends: shownEnds, names: false, links });
        free.forEach((v, u) => { if (!u.it.vis && u.it.wants) u.it.solo = true; });
      }
      const occ = [];
      got.forEach((v, u) => {
        if (u.hx || (u.it && !u.it.vis)) return;
        occ.push({ left: u.x - u.r, right: u.x + u.r, top: u.y - u.r, bottom: u.y + u.r });
        const nm = v.place ? (v.short ? u.m1 : u.m) : null;
        if (nm) occ.push(window.NODE_DRAW.nameBox(nm, 11 * GR.f, state.fontSize || 1, u.x, u.y, v.place));
      });
      MN.occupied = { ctm, boxes: occ };
      // the names of the areas take the room these leave: placed again with the new obstacles (todo B1206: on the first load the
      // names were placed before the first decision of the nodes, without obstacles, and stayed so until the next rest)
      if (api.scheduleDeclutter) api.scheduleDeclutter();
      // the candidates of the decision for tests/test-basics.js (rules 13 and 20; AREA_ZOOM_STATE.roomCands)
      MN.room = units.filter((u) => !u.hx && (!u.it || u.it.cand)).map((u) => {
        const it = u.it, want = it ? it.wants : true;
        return { zone: "map", key: u.key, folder: it ? it.A.folder : u.E.folder, mx: it ? it.x : u.E.x, my: it ? it.y : u.E.y, name: u.label, short: u.labelShort, kind: u.kind, x: u.x, y: u.y, r: u.r, ext: u.ext || 0, n: 0, side: null,
          imp: u.imp, keep: false, always: !!u.always, wants: want, room: got.has(u), shown: it ? it.vis : got.has(u), names: named, at: got.has(u) ? got.get(u).at : null,
          box: got.get(u) && got.get(u).place ? window.NODE_DRAW.nameBox(got.get(u).short ? u.m1 : u.m, 11 * GR.f, state.fontSize || 1, u.x, u.y, got.get(u).place) : null };
      });
      // Entities first (user, 7 November 2026, screenshot 26: "Sobald Entitäten sichtbar sind, haben sie Vorrang vor
      // Gebietsknoten, die ausgegraut werden und in den Hintergrund rücken. Label dürfen sie überdecken."): while at least one
      // node shows, the points of the areas (shape, symbol, name) are greyed (class entitaeten-sichtbar) and the layer of
      // the nodes lies above them; they stay clickable where no node covers them
      const anyVis = MN.items.some((it) => it.vis), gPts = svg.querySelector("g.knoten-alle");
      svg.classList.toggle("entitaeten-sichtbar", anyVis);
      if (gPts && gPts.parentNode === MN.g.parentNode) {
        if (anyVis && gPts.nextSibling !== MN.g) svg.insertBefore(MN.g, gPts.nextSibling);
        else if (!anyVis && MN.g.nextSibling !== gPts) svg.insertBefore(MN.g, gPts);
      }
      // only the nodes shown hang in the layer (todo B168), in the order of the layout behind the hexagons of the subareas
      let changed = false;
      const ref = api.zoomReference(), shapeScale = ref ? ref.s : s, growthRatio = ref ? ref.g / GR.g : 1;
      soloHung = svg.classList.contains("hover-solo");
      const hangs = (it) => it.vis || (it.solo && soloHung);
      MN.items.forEach((it) => {
        if (!it.vis && !it.solo) { it.g.classList.remove("nur-solo"); if (it.g.parentNode) { it.g.remove(); changed = true; } return; }
        if (it.g.classList.contains("nur-solo") !== !it.vis) { it.g.classList.toggle("nur-solo", !it.vis); changed = true; }
        if (!hangs(it)) { if (it.g.parentNode) { it.g.remove(); changed = true; } } else if (!it.g.parentNode) changed = true;
        if (it.g.style.display) it.g.style.display = "";
        it.g.setAttribute("transform", `translate(${it.x.toFixed(2)},${it.y.toFixed(2)}) scale(${shapeScale.toFixed(5)})`);
        it.sh.setAttribute("transform", `scale(${(growthRatio * it.rs / it.rg).toFixed(5)})`);
      });
      if (changed) { const frag = document.createDocumentFragment(); MN.items.forEach((it) => { if (hangs(it)) frag.appendChild(it.g); }); MN.g.appendChild(frag); }
      // the important nodes in their white circle (road map view, todo B667); without it when the view ends
      if (RMd) MN.items.forEach((it) => (RMx && it.vis ? RMd.dress(it.g, { imp: it.size || it.imp, r: growthRatio * it.rs }) : it.g.__rm && RMd.undress(it.g)));
      drawEntityEdges();
      // the areas side by side follow a new choice of the chips (todo B102; area-multi-areas.js through the root)
      if (deps.afterNodes) deps.afterNodes();
      drawExtraNodes();
      syncSubBands();
      writeMapNames();
      // the count of the nodes shown (todo B372, area-node-count.js): per group the nodes drawn in the picture (n) and all
      // nodes that pass the buttons, lists and filters at full resolution (m)
      if (window.AREA_NODE_COUNT) window.AREA_NODE_COUNT.refresh();
    }
    // The nodes with room only without names (it.solo) are taken into the layer when a highlight begins (class hover-solo of
    // the <svg>, set by area-pin.js and area-analogy.js) and out when it ends, in the same task before the next picture (a
    // MutationObserver), at the end of the layer (todo B1061, second stage; plan task 5). Their element stays in MN.items with
    // its places, which updateMapNodes writes also while it is out.
    let soloHung = false;
    function hangSolo() {
      const on = svg.classList.contains("hover-solo") && !!MN.g && MN.g.isConnected;
      if (on === soloHung || !MN.items) return;
      soloHung = on;
      if (!on) { MN.items.forEach((it) => { if (it.solo && !it.vis && it.g.parentNode) it.g.remove(); }); return; }
      const frag = document.createDocumentFragment();
      MN.items.forEach((it) => { if (it.solo && !it.vis && !it.g.parentNode) frag.appendChild(it.g); });
      MN.g.appendChild(frag);
    }
    new MutationObserver(hangSolo).observe(svg, { attributes: true, attributeFilter: ["class"] });
    // In focus (todo B819): the nodes of the map outside the area in focus, chosen as on the map (buttons, lists, filters,
    // importance), shown where their shapes have room, without names and pale (rule .gezoomt .karten-knoten of area-graph.css, --blass);
    // the area in focus draws its own nodes, so its nodes of the map stay out
    function showNeighbours(V, m) {
      const GR = zoomGrowth(), ctm = MN.g.getScreenCTM(), units = [];
      MN.items.forEach((it) => {
        it.vis = it.cand = it.room = it.rim = it.solo = false;
        if (it.A.folder === Z.folder || !(it.x > V.x - m && it.x < V.x + V.w + m && it.y > V.y - m && it.y < V.y + V.h + m)) return;
        const P = it.grp === "theorems" ? statementShown(it.key, proofsOfItem(it)) : null;
        if (!((P === null ? showNode(it.grp, it.dk || it.kind) : P) && diffPass(it.diff) && facetPass(it.key) && kindShown(it) && inSel(Z.imp, String(it.imp)))) return;
        it.rs = window.NODE_SHAPES.radius(it.size || it.imp) * (state.scale || 1) * GR.g;
        const q = new DOMPoint(it.x, it.y).matrixTransform(ctm);
        units.push({ it, key: it.key, id: it.A.folder + "|" + it.key, x: q.x, y: q.y, r: it.rs, ring: 0, kind: it.kind, ext: 0, imp: it.imp, pri: signPri(it), sgn: signRank(it), ord: it.ord, linkable: false, label: it.name, labelShort: it.name });
      });
      units.forEach((u) => { u.places = window.NODE_DRAW.namePlaces(u.r, GR.f, {}); });
      const got = units.length ? window.NODE_ROOM.placeNodes(units, { font: 11 * GR.f, gnf: state.fontSize || 1, frame: window.NODE_ROOM.FREE, taken: [], all: Z.allNodes, names: false, links: null }) : new Map();
      got.forEach((v, u) => { u.it.vis = u.it.room = true; });
      // in focus the pale nodes of the other areas, without names, are background and no obstacles of the names of the areas;
      // the obstacles are the nodes of the area in focus and their names (focusOccupied of area-interior.js; todo B1220, S531)
      MN.occupied = null;
      const ref = api.zoomReference(), shapeScale = ref ? ref.s : api.scale(), growthRatio = ref ? ref.g / GR.g : 1;
      const frag = document.createDocumentFragment();
      MN.items.forEach((it) => {
        if (!it.vis) { if (it.g.parentNode) it.g.remove(); return; }
        it.g.setAttribute("transform", `translate(${it.x.toFixed(2)},${it.y.toFixed(2)}) scale(${shapeScale.toFixed(5)})`);
        it.sh.setAttribute("transform", `scale(${(growthRatio * it.rs / it.rg).toFixed(5)})`);
        if (it.text) { it.text.remove(); it.text = null; }
        it.g.classList.remove("nur-solo");
        frag.appendChild(it.g);
      });
      MN.g.appendChild(frag);
    }
    // The names of the nodes and methods of the map written at the places of the decision (MN.names of updateMapNodes;
    // todo B260: one decision of nodes and names, no placement of its own); a name without a place stays hidden. The whole
    // name or its short form (cutName, 30 characters; todo B181) as decided. On the world map (no focus, the first level of the
    // growth, below the zoom √2) a name stands only whole and whole in the picture: a short form and a name that crosses the
    // border of the picture are left out, the node stays (todo B1262, answer 6 b; user, 15 December 2026; on the world map only,
    // so the decision of B1146 "names at the border may be cut" stays for every closer view)
    function writeMapNames() {
      // the methods and theories the decision of the map leaves out (todo B1393); before a decision all stand; in focus the
      // decision of the inside (area-interior.js) shows those of the area
      if (MN.names && !svg.classList.contains("gezoomt")) (MN.methodItems || []).forEach((it) => { const hide = !MN.names.has(it.folder + "|" + it.key); if ((it.g.style.display === "none") !== hide) it.g.style.display = hide ? "none" : ""; });
      if (!MN.g || svg.classList.contains("gezoomt")) return;
      const items = MN.items.filter((it) => it.vis).concat(MN.methodItems || []);
      const world = !Z.folder && zoomGrowth().z < Math.SQRT2 - 1e-9, written = [];
      items.forEach((it) => {
        const got = MN.names && MN.names.get((it.A ? it.A.folder : it.folder) + "|" + it.key), pl = got && got.place;
        if (!pl || (world && got.short && (it.shortName || cutName(it.name, 30)) !== it.name)) { if (it.text) it.text.style.visibility = "hidden"; return; }
        if (!it.text) it.text = window.NODE_DRAW.nodeName(it.lift || it.g, it.name, { cls: "mk-name", node: it.g });
        const nm = got.short ? it.shortName || cutName(it.name, 30) : it.name;
        if (it.shownName !== nm) { richText(it.text, nm); it.shownName = nm; }
        const t = it.text;
        t.setAttribute("x", pl[0]); t.setAttribute("y", pl[1]); t.setAttribute("text-anchor", pl[2]); t.style.visibility = "";
        written.push(t);
      });
      if (world && written.length) {
        const B = svg.getBoundingClientRect();
        written.map((t) => [t, t.getBoundingClientRect()]).forEach(([t, r]) => { if (r.width && (r.left < B.left || r.right > B.right || r.top < B.top || r.bottom > B.bottom)) t.style.visibility = "hidden"; });
      }
      // the names of the hexagons of the subareas (todo B552)
      if (deps.subareas) deps.subareas().writeHexNames(MN.names, MN.nameScale || api.scale());
      window.NODE_DRAW.syncNames();
    }
    // the obstacles of the names of the areas in pixels of the screen now (todo B1148): the boxes of the last decision moved
    // by the change of the view since (the matrix of then inverted, the one of now applied); null before the first decision
    // O: another decision { ctm, boxes } with the element whose matrix ctm was (el; the nodes in focus, todo B1220)
    function nameObstacles(O = MN.occupied) {
      const now = O && O.el ? O.el.getScreenCTM() : MN.g && MN.g.getScreenCTM();
      if (!O || !now) return null;
      const T = now.multiply(O.ctm.inverse());
      return O.boxes.map((b) => {
        const p = new DOMPoint(b.left, b.top).matrixTransform(T), q = new DOMPoint(b.right, b.bottom).matrixTransform(T);
        return { left: Math.min(p.x, q.x), right: Math.max(p.x, q.x), top: Math.min(p.y, q.y), bottom: Math.max(p.y, q.y) };
      });
    }
    return { nameObstacles, drawExtraNodes, setAllNodes, drawMapNodes, updateMapNodes, zoomStyle, pointFactor, sizeAreaPoints, drawSubBands, subBandPairs, placedAt: (k) => MM.get(k) || null };
  } };
})();
