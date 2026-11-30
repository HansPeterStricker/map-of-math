// The nodes on the map of the page areas.html (todo B164, plan reports/2026-11-10 B164 Umbau area-zoom/plan.md, task 14;
// spec spec.md there, section 3): the nodes of the areas on the whole map with their places and names (no proofs since
// todo B589), the methods (triangles) and their edges, the edges between entities, the test switch "All nodes" and the bands
// between subareas (drawn for the subarea selected or previewed, click rule of area-select.js). Moved out of area-zoom.js.
//   State: MM (the methods drawn) and the fields of MN, the object of the nodes on the map that the root keeps (fixed
//          identity, also read by area-nodes.js).
//   deps: objects of the root (api, svg, state, allAreas, INTER, Z, MN), names of area-util.js, area-geometry.js,
//         area-model.js, area-nodes.js, area-view.js and area-interior.js, and callbacks into modules created later and
//         the root (hoverEnter, hoverLeave, click, menu (area-context-menu.js, todo B487), zoomTarget, redrawSelection, layerOrder,
//         syncNodeBoxes), zones (the insides drawn, root; todo B102) and afterNodes (after updateMapNodes).
//   api: drawMapNodes, updateMapNodes, drawExtraNodes, setAllNodes, drawSubBands, subBandPairs, pointFactor, placedAt (a method or theory
//        drawn: { x, y, r, fill, g } or null). Optional deps.analogy() (area-analogy.js, todo B486).
// Loaded after area-interior.js and before area-zoom.js.
(function () {
  "use strict";
  window.AREA_MAP_NODES = { create(deps) {
    // deps: objects of fixed identity of the root, callbacks into modules created later, and the modules created before as a
    // whole (util: area-util.js, model: area-model.js, geometry: area-geometry.js, nodes: area-nodes.js, view: area-view.js;
    // todo B341, finding M1 of the review B295: until then every name of theirs was passed singly). The names read from a
    // module are checked like those of deps: one without a value is reported (AREA_DEPS)
    const { INTER, MN, Z, allAreas, api, state, svg, hoverLeave, hoverEnter, layerOrder, click, menu, zoomTarget, redrawSelection, syncNodeBoxes, util, model, geometry, nodes, view } = (window.AREA_DEPS || ((d) => d))(deps, "area-map-nodes.js");
    const from = (o, name) => (window.AREA_DEPS || ((d) => d))(o, "area-map-nodes.js, " + name);
    const { arrowFits, arrowHead, arrowMarkers, pinLine, cutName, edgeCurve, edgePath, el, esc, hsl, inSel, richHtml, richText, starsHtml } = from(util, "util");
    const { ARROW_KINDS, centralEdges, areaBandsAllowed, IMP_FACTOR, KIND_COLOUR, TZ, cxT, edgesOn, entitiesShown, drawnEdges, kindShown, facetPass, lookup, methodEdgesOn, methodIndex, nodeData, nodeImportance, placedShown, proofsOfItem, statementShown, roomLinks, showNode, subEdges, diffPass, drawKindAt } = from(model, "model");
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
    // their logical depth (depthFill, depthStroke), shapes and radii (radius by importance as with "scale by importance",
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
        // for a theory or program) of the size of its importance (slider "Entities" and "Scale by importance" as every
        // node), coloured by the colour of its area and its difficulty
        const mg = window.NODE_DRAW.drawNode(gt, { cls: "em-methode", data: { key: mkey }, transform: `translate(${E.x.toFixed(2)},${E.y.toFixed(2)}) scale(${ms.toFixed(5)})`, kind: E.kind, r, fill: paint.fill, rim: paint.rim });
        MM.set(mkey, { x: E.x, y: E.y, r, fill: paint.fill, g: mg });
        // its name stands where the decision of the room put it (updateMapNodes on the map, labelInside in focus and side by
        // side; todo B260); the group of the name undoes the factor of the node size, so that a unit of the name is a pixel of
        // the screen as at the other nodes
        const k = ms / s;
        MN.methodItems.push({ g: mg, sh: mg.firstChild, lift: el("g", k === 1 ? {} : { transform: `scale(${(1 / k).toFixed(5)})` }, mg), name: m.name, imp: E.imp, rs: r * nodeScale(), x: E.x, y: E.y, vis: true, key: mkey, folder: E.folder });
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
      const overview = window.AREA_SHOW_RULES.analogyOverview(state.show, [...state.kinds][0]);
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
              r: window.NODE_DRAW.radius(m.importance, Z.byImp, 1), paint: window.NODE_DRAW.paint({ kind, base: AP.base, t: (((D && D.d) || 3) - 1) / 4 }) });
          });
        });
      });
      return out;
    }
    // "Show all edges" with the placed nodes (methods, theories) shown, for the kind chosen: "method" an edge from every
    // method drawn to every statement shown whose proofs use it; "theory" (todo B314) the edges of AREA_DATA.theoryIndex whose two ends
    // are drawn, one of them a theory. Curved like all edges between nodes,
    // without arrow heads (as the other edges of "Show all edges"), in the colour of the chip; below the placed nodes
    // importance and ease (6 − difficulty) of a node by its key, for the upper bound of "Show all edges" (todo B630)
    const rankOfKey = (k) => { const L = window.AREA_DATA.get().lookupAny(k), e = L && (L.e || L.m), D = e && window.NODE_SHAPES.difficulty(e); return e ? { imp: e.importance || 0, ease: D ? 6 - D.d : 0 } : null; };
    function drawPlacedEdges(g, s) {
      const ref = api.zoomReference(), edgeScale = ref ? ref.s : s;
      const growthRatio = ref ? ref.g / zoomGrowth().g : 1;
      if (!state.show.has("edges")) return;
      const kind = [...state.kinds][0], ofTheories = kind === "theory", analogy = kind === "analogy";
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
      const line = (a, b) => {
        const A = end(a), B = end(b);
        if (A && B) {
          const edge = window.AREA_EDGE_ENDS.link(edgePath(ge, edgeCurve(A, B, A.rad, B.rad, kind).d, { kind, cls: "em-kante", colour: "stroke" }), A.g, B.g);
          if (analogy && ana()) { ana().wirePair(edge, a, b); return; }
          const tips = window.AREA_TIP;
          const name = (key) => { const entry = model.lookupAny(key); return entry && entry.e && entry.e.name; };
          tips.wireEdge(edge, () => tips.mapEdge(kind, name(a), name(b)), api);
        }
      };
      const pairs = [];
      if (analogy) window.AREA_DATA.get().analogyEdges().forEach(([a, b]) => { if (MM.has(a) && MM.has(b)) pairs.push([a, b]); });
      else if (ofTheories) window.AREA_DATA.get().theoryIndex().edges.forEach((e) => { if ((MM.has(e[0]) || MM.has(e[1])) && end(e[0]) && end(e[1])) pairs.push([e[0], e[1]]); });
      else { const MI = methodIndex(); MM.forEach((q, mkey) => (MI.usedIn.get(mkey) || []).forEach((tk) => { if (target(tk)) pairs.push([mkey, tk]); })); }
      // the upper bound of "Show all edges" (capEdges of area-graph-build.js, todo B630)
      window.AREA_GRAPH_BUILD.capEdges(pairs, (p) => p, rankOfKey).forEach(([x, y]) => line(x, y));
    }
    // the edges drawn on the map (the neighbourhood of a pinned node is a layer of its own, todo B164): with "Show all edges" all of the kinds chosen; with "Show edges" and
    // entities shown the edges between the entities shown (S6). Lines from the user to the used node with an arrow head;
    // an edge to a node outside the picture runs out at its border.
    function drawEntityEdges() {
      if (!MN.g) return;
      if (MN.gE) MN.gE.remove();
      MN.gE = null;
      const zoomed = svg.classList.contains("gezoomt");
      if (zoomed) return;
      const byKey = MN.byKey || new Map();
      let list = [];
      // the analogies (todo B377.7) are edges between entities as well, without a direction (a wavy line, edgePath)
      // the premise edges from the reconstruction of the facet "Edges from statement to statement" (drawnEdges of area-model.js, todo B540.8)
      const all = state.kinds.has("analogy") ? window.AREA_DATA.get().analogyEdges(edgesOn()) : drawnEdges();
      // a list with central nodes chosen in Explore (todo B610.8): "Show all edges" draws only the edges between a central node
      // and the other members (centralEdges of area-model.js), with arrow heads where the kind has them (ARROW_KINDS)
      const central = edgesOn() && entitiesShown() ? centralEdges() : null;
      if (Z.allEdges && !state.kinds.has("analogy")) list = all.filter((e) => state.kinds.has(e[2]));
      else if (central) list = central.filter((e) => state.kinds.has(e[2]) && byKey.has(e[0]) && byKey.has(e[1]) && byKey.get(e[0]).vis && byKey.get(e[1]).vis);
      else if (edgesOn() && entitiesShown()) list = all.filter((e) => state.kinds.has(e[2]) && byKey.has(e[0]) && byKey.has(e[1]) && byKey.get(e[0]).vis && byKey.get(e[1]).vis);
      // the upper bound of "Show all edges" (capEdges of area-graph-build.js, todo B630): of the edges whose two nodes are
      // drawn, at most EDGE_CAP, those with the most important ends
      const CAP = window.AREA_GRAPH_BUILD;
      if (list.length > CAP.EDGE_CAP) {
        const drawn = list.filter(([from, to]) => { const A = byKey.get(from), B = byKey.get(to); return A && B && A !== B && A.vis && B.vis; });
        list = CAP.capEdges(drawn, (e) => [e[0], e[1]], (k) => { const it = byKey.get(k); return it ? { imp: it.imp, ease: it.diff ? 6 - it.diff : 0 } : null; });
      }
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
        const d = edgeCurve(A, B, ((A.rs || 4) * growthRatio + 1.5) * s, ((B.rs || 4) * growthRatio + 2.5) * s, kind).d;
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
      MN.gE.dataset.n = n;
    }
    // the choice of the chips of the nodes (inner, kinds) for a node of the map, as hiddenNodes inside an area
    // test switch "Show all nodes" (user, 7 November 2026): every node of the map shows, whatever the zoom, still
    // filtered by the chips of the nodes; the class alle-knoten hides the points of the areas of the graph view (g.knoten-alle),
    // which the map does not show; address &allnodes=1. A list chosen in Explore switches it on by its row list:<id> of
    // graphs/ACTIONS.md (todo B621)
    // The count of the nodes shown (todo B372, area-node-count.js; user, 16 November 2026: "count of nodes shown funktioniert
    // nicht robust. Box wird trotz checkmark nicht angezeigt. EIN FÜR ALLE MAL LÖSEN!"): counted from the state alone whenever the
    // box asks, on the map and in focus alike. m: the nodes of a group (concepts, statements, conjectures) that pass the
    // buttons, lists and filters, in focus only those of the area in focus; n: those of them drawn now inside the picture (an
    // element with their key outside the layer of the neighbourhood; in focus a node of the area by its id, "t." before the id
    // of a statement, area-interior-layouts.js; todo B467*). groups: the groups whose button is on. single: a single node is
    // selected; the box shows only while a set of nodes is shown (todo B499). none: the layouts Matrix and Circle draw no node,
    // the box hides (todo B467*).
    function nodeCounts() {
      if (["circle", "matrix"].includes(state.layout)) return { counts: {}, none: true };
      const grpOf = (it) => (it.grp === "concepts" ? "concepts" : it.kind === "conjecture" ? "conjectures" : "statements");
      const S = svg.getBoundingClientRect(), drawn = new Set();
      svg.querySelectorAll("[data-key]").forEach((e) => {
        const k = e.getAttribute("data-key");
        if (!k || (k[0] !== "c" && k[0] !== "t") || e.closest("g.schwebe-praemissen")) return;
        const b = e.getBoundingClientRect();
        if (b.width > 0 && b.right > S.left && b.left < S.right && b.bottom > S.top && b.top < S.bottom && getComputedStyle(e).display !== "none" && getComputedStyle(e).visibility !== "hidden") drawn.add(k);
      });
      // in focus the nodes of the area carry their id without key (g.zknoten, area-interior.js)
      const ids = new Set();
      if (Z.folder) svg.querySelectorAll("g.zknoten[data-id]").forEach((e) => { const b = e.getBoundingClientRect(); if (b.width > 0 && b.right > S.left && b.left < S.right && b.bottom > S.top && b.top < S.bottom && getComputedStyle(e).display !== "none") ids.add(e.getAttribute("data-id")); });
      const C = {}, seen = new Set();
      ["concepts", "statements", "conjectures"].forEach((g) => { if (state.show.has(g)) C[g] = [0, 0]; });
      MN.items.forEach((it) => {
        if (seen.has(it.key) || (Z.folder && it.A.folder !== Z.folder)) return;
        if (!(showNode(it.grp, it.dk || it.kind) && kindShown(it) && facetPass(it.key) && diffPass(it.diff) && inSel(Z.imp, String(it.imp)))) return;
        seen.add(it.key);
        const g = grpOf(it);
        if (!C[g]) C[g] = [0, 0];
        C[g][1]++;
        if (drawn.has(it.key) || (Z.folder && ids.has((it.grp === "concepts" ? "" : "t.") + it.key.slice(it.key.indexOf(":") + 1)))) C[g][0]++;
      });
      return { counts: C, all: !!Z.allNodes, single: !!(state.selection && state.selection.kind === "node") };
    }
    if (window.AREA_NODE_COUNT) window.AREA_NODE_COUNT.provide(nodeCounts);
    const setAllNodes = (on) => { Z.allNodes = !!on; svg.classList.toggle("alle-knoten", Z.allNodes); };
    // Bands between subareas (user, 10 November 2026: "Rechts und Linksklick auf Teilgebietknoten!!"; click rule, todo B189):
    // for the subarea selected or previewed (t, from area-select.js) a band from every subarea it builds on (edges of the kinds
    // chosen into its nodes; dir "in"), or to every subarea that uses it (dir "out"); one band per pair and kind, width by the
    // number of single edges, colour of the kind, arrow head at the using subarea (todo B198: the same drawer as the bands
    // between areas, bandList). In focus the layer lies above the regions of the subareas (as the bands of the areas, todo
    // B194), else under the hexagons. No bands of subareas while entities are shown (todo B184, rule 4). t null: the bands of
    // "Show all edges" again.
    let subShown = null;
    // The end of a band at the hexagon of a subarea (todo B146; user, 19 November 2026, S178: "Show all edges für Subareas: die
    // Kanten enden nicht auf den Knoten"): the hexagon has a fixed size on the screen (radius SUB_R px times "Node size", CSS
    // scale --px · --tgs of .tg-form), so the end lies at that radius in units of the current scale; hex: true keeps the
    // factor of the points of the areas (pointRadius of area-zoom.js) away from it, which made the ends 15 px instead of 7 px
    // from the centre on the whole map. One rule for the bands of a selection and of "Show all edges" (R3); with g the
    // hexagon is the end for area-edge-ends.js. subScale: the scale the bands were drawn for, drawn again when it changes.
    const SUB_R = 7;
    const subScale = () => Math.round(Math.log(api.scale() * (state.scale || 1)) * 50);
    const hexEnd = (P, withG) => ({ x: P.x, y: P.y, r: SUB_R * api.scale() * (state.scale || 1), angle: 0, hex: true, g: withG ? P.g : null });
    // the layer of the bands of a selected subarea: in focus above the regions of the subareas, on the map above the bands of
    // the areas (the hexagons may be hidden, button Subareas); the bands of "Show all edges" stay under the hexagons
    function placeSubBands() {
      if (!MN.subBands) return;
      if (subShown) {
        const sec = Z.folder ? svg.querySelector(":scope > g.zoom-ebene > g.zoom-sektoren") : svg.querySelector(":scope > g.kanten");
        if (sec) { if (MN.subBands.previousElementSibling !== sec) sec.after(MN.subBands); return; }
      }
      const home = svg.querySelector("g.karte-teilgebiete");
      if (home && MN.subBands.parentNode !== home) home.insertBefore(MN.subBands, home.firstChild);
    }
    // the kinds without a direction (KINDS of area-graph-build.js, field undirected)
    const UNDIRECTED = new Set(((window.AREA_GRAPH_BUILD && window.AREA_GRAPH_BUILD.KINDS) || []).filter((k) => k.undirected).map((k) => k.key));
    // the tooltip of a band between two subareas; the dictionaries are named by their book, not here (todo B486, P12)
    function subBandTip(sa, sb, k) {
      const A = MN.subPos.get(sa), B = MN.subPos.get(sb);
      const join = UNDIRECTED.has(k) ? " and " : " → ";
      const kind = window.AREA_GRAPH_BUILD.KINDS.find((entry) => entry.key === k);
      const meaning = ((kind && kind.tip) || "").split("\n")[0];
      return `<b>${esc(A.name)}${join}${esc(B.name)}</b><div class="tip-grau">${esc(A.area)}${join}${esc(B.area)}</div>` +
        (meaning ? `<div class="tip-satz">${esc(meaning)}</div>` : "");
    }
    // no band of the kind analogy between two subareas joined by the wave of a dictionary (todo B486, P12: one connection, one
    // object)
    const dictBand = (sa, sb, k) => k === "analogy" && !!ana() && ana().joins(sa, sb);
    // the bands of the subarea sk in the direction dir of one kind: pair "<from>><to>" → number of single edges; one rule for
    // drawing (drawSubBands) and counting (the context menu, todo B487, P3)
    function subBandPairs(sk, dir, kind) {
      const cnt = new Map();
      subEdges().forEach(([a, b, k]) => {
        if (k !== kind) return;
        let sa = MN.subKey.get(a), sb = MN.subKey.get(b);
        // an undirected kind (the analogies, todo B377.7) counts at either end, its partner first
        if (UNDIRECTED.has(k) && (dir === "in" ? sa === sk : sb === sk)) [sa, sb] = [sb, sa];
        if (!sa || !sb || sa === sb || (dir === "in" ? sb !== sk : sa !== sk) || dictBand(sa, sb, k)) return;
        const kk = sa + ">" + sb;
        cnt.set(kk, (cnt.get(kk) || 0) + 1);
      });
      return cnt;
    }
    function drawSubBands(t) {
      subShown = t && t.kind === "subarea" && areaBandsAllowed() ? t : null;
      svg.querySelectorAll(".tg-knoten.gewaehlt, .tg-knoten.partner").forEach((x) => x.classList.remove("gewaehlt", "partner"));
      if (!subShown) { MN.subSig = null; if (MN.subBands) while (MN.subBands.firstChild) MN.subBands.removeChild(MN.subBands.firstChild); placeSubBands(); syncSubBands(); return; }
      if (!MN.subBands || !api.bandList) return;
      placeSubBands();
      const S = { sk: subShown.key, dir: subShown.dir === "out" ? "out" : "in" };
      MN.subSig = "sel"; MN.subScale = subScale();
      // the kind of the via of the selection (the context menu, todo B487, P1), else the kind chosen
      const k = window.AREA_SELECTION.viaOf(subShown, [...state.kinds][0]);
      const cnt = subBandPairs(S.sk, S.dir, k);
      const list = [], partners = new Set();
      cnt.forEach((n, kk) => {
        const [sa, sb] = kk.split(">"), A = MN.subPos.get(sa), B = MN.subPos.get(sb);
        if (!A || !B) return;
        partners.add(S.dir === "in" ? sa : sb);
        // the hexagons as the ends (todo B189, 21 November 2026): area-edge-ends.js hides a band without an element at an end,
        // so the bands of a selected subarea never showed; they show while the hexagons show (basic rule 1 of todo B228)
        list.push({ from: hexEnd(A, true), to: hexEnd(B, true), n, kind: k, tip: subBandTip(sa, sb, k) });
      });
      api.bandList(MN.subBands, list, true);
      const me = MN.subPos.get(S.sk);
      if (me) me.g.classList.add("gewaehlt");
      partners.forEach((p) => { const P = MN.subPos.get(p); if (P) P.g.classList.add("partner"); });
    }
    // "Show all edges" with the subarea nodes on the map and no other nodes (user, 10 November 2026: "Show all edges sollen
    // zwischen Area oder subarea angezeigt werden, wenn es keine anderen Knoten gibt"): the bands between all subareas, one per
    // pair and kind with at least "Only bands with ≥ n uses"; drawn again only when kinds, threshold or buttons change
    function syncSubBands() {
      if (!MN.subBands || !api.bandList) return;
      // entities switched on after a subarea was selected: its bands go (todo B184, rule 4)
      if (subShown && !areaBandsAllowed()) { subShown = null; MN.subSig = null; svg.querySelectorAll(".tg-knoten.gewaehlt, .tg-knoten.partner").forEach((x) => x.classList.remove("gewaehlt", "partner")); }
      // a selected subarea: its bands again when the scale changed (todo B146)
      if (subShown) { if (MN.subScale !== subScale()) drawSubBands(subShown); return; }
      const on = state.show.has("edges") && state.show.has("subareas") && !Z.folder && areaBandsAllowed();
      const sig = on ? [...state.kinds].sort().join(",") + "|" + state.min.areas : "";
      // counted again only when kinds, threshold or buttons change; drawn again also when the scale changes (todo B146)
      if (MN.subSig === sig && (!on || MN.subScale === subScale())) return;
      if (MN.subSig !== sig || !MN.subCnt) {
        MN.subSig = sig;
        MN.subCnt = new Map();
        if (on) subEdges().forEach(([a, b, k]) => {
          if (!state.kinds.has(k)) return;
          let sa = MN.subKey.get(a), sb = MN.subKey.get(b);
          if (!sa || !sb || sa === sb || dictBand(sa, sb, k)) return;
          // an undirected kind: one band per pair of subareas
          if (UNDIRECTED.has(k) && sb < sa) [sa, sb] = [sb, sa];
          const kk = sa + ">" + sb + ">" + k;
          MN.subCnt.set(kk, (MN.subCnt.get(kk) || 0) + 1);
        });
      }
      MN.subScale = subScale();
      while (MN.subBands.firstChild) MN.subBands.removeChild(MN.subBands.firstChild);
      if (!on) return;
      const list = [];
      MN.subCnt.forEach((n, kk) => {
        if (n < (state.min.areas || 1)) return;
        const [sa, sb, k] = kk.split(">"), A = MN.subPos.get(sa), B = MN.subPos.get(sb);
        // the hexagons as the ends of the band (g; area-edge-ends.js hid every band of the subareas without them, todo B494)
        if (A && B) list.push({ from: hexEnd(A, true), to: hexEnd(B, true), n, kind: k, tip: subBandTip(sa, sb, k) });
      });
      // the same bands as those between areas under "Show all edges": not strong, no arrow heads (todo B198)
      api.bandList(MN.subBands, list, false);
    }
    // What the nodes of the map are built from: the layout of the map and the data (by identity), "Scale by importance", the
    // borders and the gap of the toolbar, place and radius of the point of every area
    let builtFrom = null;
    const buildKey = () => JSON.stringify([Z.byImp, state.organic, state.gap, allAreas.map((u) => [u.x, u.y, u.r])]);
    function drawMapNodes() {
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
        updateMapNodes();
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
          const res = AP.res || (AP.res = ZL.unpack(P0)), sh = classShades(base, P0.classes.length), acc = P0.classes.map(() => ({ x: 0, y: 0, n: 0 }));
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
            const p = fm.to(a.x / a.n, a.y / a.n), cn0 = String(P0.classes[ci].name || "").split(String.fromCharCode(10))[0], sm = cn0 && cn0 !== "Smaller classes" ? splitMsc(cn0) : null, name = sm ? sm.title.split(":")[0].trim() : subareaName(cn0), mscCode = sm && sm.code ? " (MSC " + sm.code + ")" : "";
            const sk = folder + "|" + ci;
            // the hexagon of the subarea from the one drawer of all nodes (kind "subarea", todo B204)
            const g1 = window.NODE_DRAW.drawNode(gSub, { cls: "tg-knoten", transform: `translate(${p.x.toFixed(2)},${p.y.toFixed(2)})`, data: { sub: sk }, kind: "subarea", r: SUB_R, fill: sh[ci].fill, rim: ink, formCls: "tg-form" });
            MN.subPos.set(sk, { x: p.x, y: p.y, r: 0, angle: 0, name, area: u.name || folder, g: g1 });
            // the click rule (todo B189) as on the point of an area: mouse over with tooltip and the bold rim of the hexagon
            // (area-graph.css), no bands (todo B593); a click selects it with the bands in (what it builds on), a right click opens its context menu (todo
            // B487); a double click enlarges
            const T = { kind: "subarea", key: sk };
            window.NODE_DRAW.wire(g1, {
              host: tipHost, tip: () => `<b>${esc(sm ? sm.title : name)}</b>${esc(mscCode)}` + window.AREA_TIP.typeLine("Subarea"), dragged: () => api.dragged(),
              enter: () => hoverEnter(T), leave: (ev) => hoverLeave(ev),
              click: () => click(T), right: (ev) => menu(T, ev), dbl: () => zoomTarget(T),
            });
          });
        }
        const rs = P.map((p) => p.r).sort((x, y) => x - y), rMed = rs[Math.floor(rs.length / 2)] || 1;
        P.forEach((p) => {
          const id = p.n[0], imp = nodeImportance(folder, id, D0), d = nodeData(folder, id, D0);
          if (!d) return;
          // the kind of the data first, so that a new kind needs no new layouts (7 November 2026)
          // kind the kind of the data (menus, filters), dk the kind drawn (todo B371.7: a theorem with a claimed proof)
          const kind = d.kind || p.vn.kind, dk = drawKindAt(d, kind), rg = rMed * (Z.byImp ? IMP_FACTOR[imp - 1] : 1);
          // not appended: a node hangs in MN.g only while it is shown (updateMapNodes; todo B168: the hidden nodes, about
          // 21 800 elements, made every change of style cost about 40 ms)
          const nkey = (isT(id) ? "t|" : "c|") + (window.AREA_DATA.hasPrefix(isT(id) ? id.slice(2) : id) ? (isT(id) ? id.slice(2) : id) : (areaOf(folder) || {}).prefix + ":" + (isT(id) ? id.slice(2) : id));
          const t = cxT(folder, id);
          const paint = window.NODE_DRAW.paint({ kind: dk, base, t, depth: p.vn.depth, maxDepth: V.maxDepth });
          const gi = window.NODE_DRAW.drawNode(null, { cls: "mk-knoten stufe-" + imp, data: { key: nkey }, kind: dk, r: rg, fill: paint.fill, rim: paint.rim, inner: true });
          const sh = gi.firstChild;
          // the area is no longer opened by a click on a node
          wireNode(gi, nkey, { isTheorem: isT(id), tip: () => { const ci = p.vn.cls, cn = ci != null && P0.classes[ci] ? P0.classes[ci].name : ""; return entityTip(d.name, folder, cn, dk, imp, d); } });
          MN.items.push({ ci: p.vn.cls, cn: p.vn.cls != null && P0.classes[p.vn.cls] ? P0.classes[p.vn.cls].name : "", g: gi, sh, A, x: p.x, y: p.y, rg, imp, diff: ((window.NODE_SHAPES.difficulty(d) || {}).d || 0), kind, dk, paint, grp: isT(id) ? "theorems" : "concepts", name: d.name, text: null, rs: 0, key: gi.dataset.key });
        });
      });
      // the nodes of each area, the most important first (within a level in the order of the layout)
      MN.items.forEach((it, i) => { it.ord = i; it.A.items.push(it); });
      MN.byKey = new Map(MN.items.map((it) => [it.key, it]));
      forgetNodes("map");
      MN.items.forEach((it) => registerNode(it.key, { place: "map", g: it.g, x: it.x, y: it.y, r: it.rs, folder: it.A.folder, ci: it.ci, src: it, kind: it.dk || it.kind, paint: it.paint }));
      MN.areas.forEach((A) => A.items.sort((x, y) => y.imp - x.imp));
      updateMapNodes();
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
          g.querySelectorAll(":scope > text").forEach((t) => {
            const x = +t.getAttribute("x") || 0, y = +t.getAttribute("y") || 0;
            t.setAttribute("transform", kp === 1 ? "" : `translate(${(x * (kp - 1)).toFixed(2)},${(y * (kp - 1)).toFixed(2)})`);
          });
        }
      });
    }
    function updateMapNodes() {
      if (!MN.g) return;
      // the kind drawn at the year of the timeline (todo B470): a theorem not yet proved then gets the shape of its derived
      // kind ("open-then") from the one drawer, in the same element; the place, the wiring and the scale stay
      if (MN.until !== Z.facets.until) {
        MN.until = Z.facets.until;
        MN.items.forEach((it) => {
          const NKi = window.NODE_SHAPES.KINDS[it.kind], L = it.kind === "theorem" || (NKi && NKi.entity === "concept" && !NKi.of) ? lookup(it.key) : null, dk = L ? drawKindAt(L.e, it.kind) : it.dk;
          if (dk === it.dk) return;
          const ng = window.NODE_DRAW.drawNode(null, { kind: dk, r: it.rg, fill: it.paint.fill, rim: it.paint.rim, inner: true }), t = it.sh.getAttribute("transform");
          it.g.replaceChild(ng.firstChild, it.sh); it.sh = it.g.firstChild; if (t) it.sh.setAttribute("transform", t); it.dk = dk;
          registerNode(it.key, { place: "map", g: it.g, x: it.x, y: it.y, r: it.rs, folder: it.A.folder, ci: it.ci, src: it, kind: dk, paint: it.paint });
        });
      }
      const ZG = zoomGrowth();
      svg.style.setProperty("--zgf", ZG.f.toFixed(4));
      // the names of the areas grow with the zoom (A(z) of zoomGrowth; todo B572)
      svg.style.setProperty("--zaf", ZG.a.toFixed(4));
      const zoomed = svg.classList.contains("gezoomt");
      // in focus the nodes of the other areas stay as pale points without names (todo B819; user, 30 November 2026: "Auswahl
      // Gebiet soll Knoten anderer Gebiete nicht mehr ausblenden, nur ihre Label"); the area in focus draws its own nodes
      MN.g.style.display = "";
      MN.g.classList.toggle("nachbarn", zoomed);
      // the regions of the subareas of the other areas stay in focus while the switch "Subareas" is on (todo B535)
      MN.gc.style.display = zoomed && !state.subregions ? "none" : "";
      if (deps.subareas) deps.subareas().mark();
      // the road map view (todo B667): the nodes as in the diagram, the important ones in a white circle (RMd.ringOf, dress)
      const RMd = deps.roadmap, RMx = RMd && RMd.active() ? RMd : null;
      const s = api.scale(), f = api.fit().w / api.getView().w, V = visible(), m = 20 * s, view = api.getView();
      // the points of the areas keep their size on the screen (pointFactor)
      sizeAreaPoints(s, f, ZG.p);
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
      // Which nodes show and where their names stand: the one decision of map, focus and areas side by side
      // (NODE_DRAW.placeNodes; todo B260, user, 12 November 2026: "Es geht nicht nur um Integer, sondern allgemein! Das Label
      // HAT Platz wo ist das Problem"; user, 7 November 2026: "Beim Zoomen werden jederzeit so viele Knoten angezeigt wie gut
      // Platz haben, bei gewählter Knoten- und Schriftgröße"). Candidates are the nodes chosen in the picture; the methods
      // shown take part with their shapes and names but always show. "Show all nodes" shows every node chosen.
      const overview = window.AREA_SHOW_RULES.analogyOverview(state.show, [...state.kinds][0]);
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
        it.rs = window.NODE_SHAPES.radius(Z.byImp ? it.imp : 3) * (state.scale || 1) * GR.g;
        const q = new DOMPoint(it.x, it.y).matrixTransform(ctm);
        it.sx = q.x; it.sy = q.y;
        it.linkable = kindShown(it) && inSel(Z.imp, String(it.imp));
        // it.cand, it.wants: a candidate, shown if it has room (tests/test-basics.js, rule 20)
        it.cand = true; it.wants = it.linkable;
        it.label = it.name; it.labelShort = cutName(it.name, 30);
        return true;
      };
      // rimItems: the nodes outside the picture up to the share PAN_RIM of its width and height, decided afterwards (decideRim)
      const RIM = window.NODE_DRAW.PAN_RIM, rx = RIM * V.w, ry = RIM * V.h, rimItems = [];
      MN.items.forEach((it) => {
        it.vis = false; it.cand = false; it.room = false; it.rim = false;
        if (!(it.x > V.x - m && it.x < V.x + V.w + m && it.y > V.y - m && it.y < V.y + V.h + m)) {
          if (it.x > V.x - rx && it.x < V.x + V.w + rx && it.y > V.y - ry && it.y < V.y + V.h + ry) rimItems.push(it);
          return;
        }
        if (consider(it)) cand.push(it);
      });
      // the methods shown (button Methods) in the picture, in pixels of the screen
      const forced = ana() ? ana().forcedPlaced() : new Set();
      const sctm = svg.getScreenCTM(), meths = placedEntries(forced).filter((E) => {
        if (overview && links && state.hideOrphans && E.key !== selected && !forced.has(E.key) && !links.has(E.key)) return false;
        return E.x > V.x - m && E.x < V.x + V.w + m && E.y > V.y - m && E.y < V.y + V.h + m;
      }).map((E, j) => {
        const q = new DOMPoint(E.x, E.y).matrixTransform(sctm);
        return { E, key: E.key, id: E.folder + "|" + E.key, x: q.x, y: q.y, r: E.r * nodeScale(), kind: "method", imp: E.imp, ord: 1e6 + j, always: true, label: E.name, labelShort: cutName(E.name, 30) };
      });
      // the places are found for all kinds and levels together (user, 7 November 2026: "Erst berechnen, welche Knoten
      // angezeigt werden könnten, wenn alle Typen angezeigt werden. Wenn man dann einen Typ abwählt, bleiben die anderen
      // stehen."); the chips only hide nodes, they never let others move up
      // the area selected (a single click on it): its nodes come first in the places of the names (todo B819)
      const AG = window.AREA_GRAPH, selArea = state.selection && state.selection.kind === "area" && AG && AG.data ? (AG.data.units.areas.get(state.selection.key) || {}).folder : null, prefFolder = selArea ? selArea.folder : null;
      const unitOf = (it) => ({ it, pref: !!prefFolder && it.A.folder === prefFolder, key: it.key, id: it.A.folder + "|" + it.key, x: it.sx, y: it.sy, r: it.rs, ring: RMx ? RMx.ringOf(it.imp, it.rs) : 0, kind: it.kind, ext: 0, imp: it.imp, ord: it.ord, linkable: it.linkable, label: it.label, labelShort: it.labelShort });
      // the hexagons of the subareas with their names (button "Subareas", todo B552; area-subareas.js), radius as drawn
      const SUBN = deps.subareas ? deps.subareas() : null;
      const hexes = SUBN ? SUBN.hexUnits(V, m, ctm, SUB_R * (state.scale || 1)) : [];
      const analogySubareas = overview && state.hideOrphans && ana() ? ana().subareasWithAnalogies() : null;
      const units = cand.map(unitOf).concat(meths, analogySubareas ? hexes.filter((u) => analogySubareas.has(u.key)) : hexes);
      // a name is measured and placed for the entities with "Show labels" of Entities, for a hexagon with that of subareas
      const wantsName = (u) => (u.hx ? u.named : named), anyNamed = units.some(wantsName);
      const met = anyNamed ? window.NODE_DRAW.nameMetrics(svg, units.flatMap((u) => [u.label, u.labelShort]), 11 * GR.f) : [];
      units.forEach((u, i) => {
        u.places = window.NODE_DRAW.namePlaces(u.ring || u.r, GR.f, { ext: u.ext || 0 });
        if (wantsName(u)) { u.m = met[2 * i]; u.m1 = u.labelShort !== u.label ? met[2 * i + 1] : null; }
      });
      // obstacles of the names: the names of the groups and the landmarks shown, the panels over the picture (nameFrame)
      // (a name with an opacity below 2 % is not seen and takes no room)
      const seen = (t) => { const cs = getComputedStyle(t); return t.style.visibility !== "hidden" && cs.display !== "none" && cs.visibility !== "hidden" && +cs.opacity >= 0.02 && +(t.getAttribute("opacity") || 1) >= 0.02; };
      const taken = anyNamed ? [...svg.querySelectorAll("text.gruppe-name, text.mk-klassenname")].filter(seen).map((t) => t.getBoundingClientRect()).filter((b) => b.width) : [];
      // every node shown with "Show all nodes" and with a list chosen (user, 16 November 2026: "Es sollten dann auch wirklich alle
      // Element angezeigt werden!"); the names as always where they have room ("Show all soll die bereits sichtbaren Label nicht
      // ausblenden - und weitere anzeigen beim Reinzoomen")
      const got = window.NODE_DRAW.placeNodes(units, { font: 11 * GR.f, gnf: state.fontSize || 1, frame: window.NODE_DRAW.nameFrame(svg), taken, all: Z.allNodes, names: anyNamed, links, sides: Z.nameSides });
      window.NODE_DRAW.keepSides(Z.nameSides, units, got);
      // the result by folder and key (a node shared by two areas stands twice on the map with one key, todo B257), read by
      // writeMapNames for the nodes and methods drawn
      const at = (folder, key) => folder + "|" + key, room = new Map();
      got.forEach((v, u) => room.set(u.hx ? "sub|" + u.key : at(u.it ? u.it.A.folder : u.E.folder, u.key), v));
      MN.names = room; MN.nameScale = s;
      // vis: the circle shows
      cand.forEach((it) => {
        it.room = room.has(at(it.A.folder, it.key));
        it.vis = it.room && it.wants;
      });
      // the candidates of the decision for tests/test-basics.js (rules 13 and 20; AREA_ZOOM_STATE.roomCands)
      MN.room = units.filter((u) => !u.hx).map((u) => {
        const it = u.it, want = it ? it.wants : true;
        return { zone: "map", key: u.key, folder: it ? it.A.folder : u.E.folder, mx: it ? it.x : u.E.x, my: it ? it.y : u.E.y, name: u.label, short: u.labelShort, kind: u.kind, x: u.x, y: u.y, r: u.r, ext: u.ext || 0, n: 0, side: null,
          imp: u.imp, keep: false, always: !!u.always, wants: want, room: got.has(u), shown: it ? it.vis : true, names: named, at: got.has(u) ? got.get(u).at : null,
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
      MN.items.forEach((it) => {
        if (!it.vis) { if (it.g.parentNode) { it.g.remove(); changed = true; } return; }
        if (!it.g.parentNode) changed = true;
        if (it.g.style.display) it.g.style.display = "";
        it.g.setAttribute("transform", `translate(${it.x.toFixed(2)},${it.y.toFixed(2)}) scale(${shapeScale.toFixed(5)})`);
        it.sh.setAttribute("transform", `scale(${(growthRatio * it.rs / it.rg).toFixed(5)})`);
      });
      if (changed) { const frag = document.createDocumentFragment(); MN.items.forEach((it) => { if (it.vis) frag.appendChild(it.g); }); MN.g.appendChild(frag); }
      // the important nodes in their white circle (road map view, todo B667); without it when the view ends
      if (RMd) MN.items.forEach((it) => (RMx && it.vis ? RMd.dress(it.g, { imp: it.imp, r: growthRatio * it.rs }) : it.g.__rm && RMd.undress(it.g)));
      drawEntityEdges();
      // the areas side by side follow a new choice of the chips (todo B102; area-multi-areas.js through the root)
      if (deps.afterNodes) deps.afterNodes();
      drawExtraNodes();
      syncSubBands();
      writeMapNames();
      // the count of the nodes shown (todo B372, area-node-count.js): per group the nodes drawn in the picture (n) and all
      // nodes that pass the buttons, lists and filters at full resolution (m)
      if (window.AREA_NODE_COUNT) window.AREA_NODE_COUNT.refresh();
      if (!ref) planRim({ items: rimItems, consider, s, GR, named, taken, got, at });
    }
    // In focus (todo B819): the nodes of the map outside the area in focus, chosen as on the map (buttons, lists, filters,
    // importance), shown where their shapes have room, without names and pale (class nachbarn of the layer, area-graph.css);
    // the area in focus draws its own nodes, so its nodes of the map stay out
    function showNeighbours(V, m) {
      const GR = zoomGrowth(), ctm = MN.g.getScreenCTM(), units = [];
      MN.items.forEach((it) => {
        it.vis = it.cand = it.room = it.rim = false;
        if (it.A.folder === Z.folder || !(it.x > V.x - m && it.x < V.x + V.w + m && it.y > V.y - m && it.y < V.y + V.h + m)) return;
        const P = it.grp === "theorems" ? statementShown(it.key, proofsOfItem(it)) : null;
        if (!((P === null ? showNode(it.grp, it.dk || it.kind) : P) && diffPass(it.diff) && facetPass(it.key) && kindShown(it) && inSel(Z.imp, String(it.imp)))) return;
        it.rs = window.NODE_SHAPES.radius(Z.byImp ? it.imp : 3) * (state.scale || 1) * GR.g;
        const q = new DOMPoint(it.x, it.y).matrixTransform(ctm);
        units.push({ it, key: it.key, id: it.A.folder + "|" + it.key, x: q.x, y: q.y, r: it.rs, ring: 0, kind: it.kind, ext: 0, imp: it.imp, ord: it.ord, linkable: false, label: it.name, labelShort: it.name });
      });
      units.forEach((u) => { u.places = window.NODE_DRAW.namePlaces(u.r, GR.f, {}); });
      const got = units.length ? window.NODE_DRAW.placeNodes(units, { font: 11 * GR.f, gnf: state.fontSize || 1, frame: window.NODE_DRAW.nameFrame(svg), taken: [], all: Z.allNodes, names: false, links: null, sides: new Map() }) : new Map();
      got.forEach((v, u) => { u.it.vis = u.it.room = true; });
      const ref = api.zoomReference(), shapeScale = ref ? ref.s : api.scale(), growthRatio = ref ? ref.g / GR.g : 1;
      const frag = document.createDocumentFragment();
      MN.items.forEach((it) => {
        if (!it.vis) { if (it.g.parentNode) it.g.remove(); return; }
        it.g.setAttribute("transform", `translate(${it.x.toFixed(2)},${it.y.toFixed(2)}) scale(${shapeScale.toFixed(5)})`);
        it.sh.setAttribute("transform", `scale(${(growthRatio * it.rs / it.rg).toFixed(5)})`);
        if (it.text) { it.text.remove(); it.text = null; }
        frag.appendChild(it.g);
      });
      MN.g.appendChild(frag);
    }
    // The rim of the picture (todo B295; user, 14 November 2026: "Wenn man schnell schwenkt, erscheinen Label erst mit
    // Verzögerung"). While the map is dragged only the view box changes; nodes and names are decided again when the view rests
    // (area-graph-view.js), so a pan showed an empty strip until then. After the decision of the picture (updateMapNodes, as
    // before and at its cost) the nodes of the rim (NODE_DRAW.PAN_RIM) are decided when the page is idle: against the shapes
    // and names shown in the picture, which stay as they are, in a frame wider by the rim. They hang in the layer like the nodes
    // shown (it.rim), so a pan shows them at once; the next rest decides the picture anew. Methods are not
    // part of the rim, and the candidates of the picture for tests (MN.room) stay those of the picture.
    let rimPlan = null, rimJob = 0;
    const whenIdle = (fn) => (window.requestIdleCallback ? window.requestIdleCallback(fn, { timeout: 400 }) : setTimeout(fn, 60));
    const dropIdle = (id) => { if (window.cancelIdleCallback) window.cancelIdleCallback(id); else clearTimeout(id); };
    function planRim(plan) {
      if (rimJob) dropIdle(rimJob);
      rimJob = 0; rimPlan = null;
      if (!plan.items.length) return;
      rimPlan = Object.assign(plan, { view: svg.getAttribute("viewBox") });
      rimJob = whenIdle(decideRim);
    }
    function decideRim() {
      const P = rimPlan;
      rimJob = 0; rimPlan = null;
      // only for the view of the decision of the picture (a drag under way or a new view plans again when it rests)
      if (!P || !MN.g || !MN.g.isConnected || svg.classList.contains("gezoomt") || svg.getAttribute("viewBox") !== P.view) return;
      const ND = window.NODE_DRAW, font = 11 * P.GR.f, gnf = state.fontSize || 1;
      const cand = P.items.filter((it) => { const ok = P.consider(it) && it.wants; it.cand = false; return ok; });
      if (!cand.length) return;
      const RMr = deps.roadmap && deps.roadmap.active() ? deps.roadmap : null;
      const units = cand.map((it) => ({ it, key: it.key, id: it.A.folder + "|" + it.key, x: it.sx, y: it.sy, r: it.rs, ring: RMr ? RMr.ringOf(it.imp, it.rs) : 0, kind: it.kind, ext: 0, imp: it.imp, ord: it.ord, linkable: it.linkable, label: it.label, labelShort: it.labelShort }));
      const met = P.named ? ND.nameMetrics(svg, units.flatMap((u) => [u.label, u.labelShort]), font) : [];
      units.forEach((u, i) => {
        u.places = ND.namePlaces(u.ring || u.r, P.GR.f, {});
        if (P.named) { u.m = met[2 * i]; u.m1 = u.labelShort !== u.label ? met[2 * i + 1] : null; }
      });
      // taken: what the decision of the picture found taken, and the shapes (their boxes) and names it shows
      const taken = P.taken.concat(ND.borderBoxes(svg));
      P.got.forEach((v, u) => {
        const a = Math.max(1.2 * u.r, u.ring || 0), e = u.ext || 0;
        taken.push({ left: u.x - a, right: u.x + a + e, top: u.y - a - e, bottom: u.y + a });
        if (v.place && (v.short ? u.m1 : u.m)) taken.push(ND.nameBox(v.short ? u.m1 : u.m, font, gnf, u.x, u.y, v.place));
      });
      const got = ND.placeNodes(units, { font, gnf, frame: ND.nameFrame(svg, ND.PAN_RIM), taken, all: Z.allNodes, names: P.named, links: roomLinks(), sides: Z.nameSides });
      ND.keepSides(Z.nameSides, units, got);
      const frag = document.createDocumentFragment();
      got.forEach((v, u) => {
        const it = u.it;
        it.room = it.vis = it.rim = true;
        MN.names.set(P.at(it.A.folder, it.key), v);
        if (it.g.style.display) it.g.style.display = "";
        it.g.setAttribute("transform", `translate(${it.x.toFixed(2)},${it.y.toFixed(2)}) scale(${P.s.toFixed(5)})`);
        it.sh.setAttribute("transform", `scale(${(it.rs / it.rg).toFixed(5)})`);
        if (RMr) RMr.dress(it.g, { imp: it.imp, r: it.rs });
        frag.appendChild(it.g);
      });
      if (!got.size) return;
      MN.g.appendChild(frag);
      drawEntityEdges();
      writeMapNames();
    }
    // The names of the nodes and methods of the map written at the places of the decision (MN.names of updateMapNodes;
    // todo B260: one decision of nodes and names, no placement of its own); a name without a place stays hidden. The whole
    // name or its short form (cutName, 30 characters; todo B181) as decided.
    function writeMapNames() {
      if (!MN.g || svg.classList.contains("gezoomt")) return;
      const items = MN.items.filter((it) => it.vis).concat(MN.methodItems || []);
      items.forEach((it) => {
        const got = MN.names && MN.names.get((it.A ? it.A.folder : it.folder) + "|" + it.key), pl = got && got.place;
        if (!pl) { if (it.text) it.text.style.visibility = "hidden"; return; }
        if (!it.text) it.text = window.NODE_DRAW.nodeName(it.lift || it.g, it.name, { cls: "mk-name", node: it.g });
        const nm = got.short ? it.shortName || cutName(it.name, 30) : it.name;
        if (it.shownName !== nm) { richText(it.text, nm); it.shownName = nm; }
        const t = it.text;
        t.setAttribute("x", pl[0]); t.setAttribute("y", pl[1]); t.setAttribute("text-anchor", pl[2]); t.style.visibility = "";
      });
      // the names of the hexagons of the subareas (todo B552)
      if (deps.subareas) deps.subareas().writeHexNames(MN.names, MN.nameScale || api.scale());
      window.NODE_DRAW.syncNames();
    }
    return { drawExtraNodes, setAllNodes, drawMapNodes, updateMapNodes, pointFactor, sizeAreaPoints, drawSubBands, subBandPairs, placedAt: (k) => MM.get(k) || null };
  } };
})();
