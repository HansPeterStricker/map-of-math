// The selection on the page areas.html (click rule, todos B189, B192, B193, 11 November 2026; spec
// reports/B189 B192 B193 2026-11-11 Klickregel/spec.md, plan there, tasks 2–4; graphs/CLAUDE.md, 6.8): one state for every
// object that can be selected (node, area, subarea, group, analogy) and the transitions of the click rule:
// One rule for nodes, groups, areas and subareas (todo B1142; user, 10 December 2026: "mouseover markiert nichts, zeigt
// höchstens Tooltip", "KLICK markiert nur (+ zeigt Kanten für Knoten), aber öffnet nicht Infokarte", "Doppelklick erst öffnet
// Infokarte", "zoom nur explizit durch die Knöpfe, absonsten mausrad und +-", "zweiter Einfachklick hebt Markierung auf - für
// alles"):
//   mouse over   only the tooltip of the object; no outline, no row of the legend, no arrows or bands (the caller). Only an
//                analogy (wave, book) still has a preview after HOVER_DELAY ms
//   click        select (connections in the direction of SEL.defaultDir: "in", without edges "in" of the kind chosen "out";
//                todo B681.4) and mark: a node its neighbourhood, a group, an area or a subarea tones down everything outside
//                it (the drawer area-select-dim.js). No card opens; a card open shows the new object (decision 6 a). The object
//                comes into view by the rule of bringIntoView (a node: todo B929, the zoom stays; a group, an area or a subarea:
//                whole, moved only as far as needed and zoomed out only when it does not fit, SEL.boxFit, todos B1122, B1188). A click on an object outside the area in focus ends the focus
//                first (SEL.endsFocus)
//   right click  the context menu (area-context-menu.js, todo B487): every kind of edges and relation with its direction; an
//                entry selects with dir and via (the kind it shows), its mouse over is the preview of the same target
//   second click on the same object with the same direction: ends the selection as the × of the card (rule afterClick of
//                area-selection.js), after DOUBLE_WAIT ms unless a double click follows; the selection also ends by the × of
//                the card, ↶ Back and a click on an empty place of the map
//   double click open: as the click and its card opens (open); the zoom, the focus and the areas side by side stay. A hit of
//                the search, an entry of Explore and a link of the card do the same (decision 3 a)
// A proof shown (showProof: a hit of the search, a link of the card) selects the theorem and opens its card with that proof
// unfolded (todo B584, question F7 A: the window of the proof graph opens only from the link "Proof graph" of a
// reconstruction on the card). The map draws no proofs (todo B589).
//   State: state.selection and state.preview (of area-graph.js; Target of area-selection.js or null), HV (the
//          waiting of the mouse over). Other modules read them through selected(),
//          previewed(), shown(), and change them only through select, unselect, click, seaClick, preview, hoverEnter, hoverLeave, open,
//          showNode, showOnMap, returnTo, enterArea, showProof, restore.
//   deps: objects of the root (api, svg, state, Z, IK, MN, G), names of area-geometry.js, area-model.js, area-view.js,
//         area-pin.js, area-interior.js, area-map-nodes.js, area-focus.js; endMulti and multiKeeps(t) (the areas side by side, todo B102); multiCtrl(key, base) (a Ctrl-click on an area, todo B463); analogy
//         (area-analogy.js, todo B486: the highlight and the box of an analogy); nodeElement(key) (the element that shows a node: its original or its copy, for bringIntoView);
//         neighbourhoodLayer() (the layer of the neighbourhood of area-pin.js, { g, … }: the highlighted subgraph of a node, todo B983).
//   api: see the return at the end.
// Loaded after area-pin.js and before area-tree-view.js.
(function () {
  "use strict";
  window.AREA_SELECT = { create(deps) {
    const { api, svg, state, Z, IK, MN, G, kindOfKey, unitOf, areaBox, groupBox, subareaBox, lookupAny, isMethodKey, freeRect, animate, neighbourhood, contents, applyChoice, classOutlines, drawSubBands, focusOn, zoomOut, stopAnimation, drawPath, analogy, markAction } = (window.AREA_DEPS || ((d) => d))(deps, "area-select.js");
    const SEL = window.AREA_SELECTION;
    const { FILL_SHARE, HOVER_DELAY, DOUBLE_WAIT, same } = SEL;
    const sig = (t) => (t ? t.kind + "|" + t.key + "|" + (t.dir === "out" ? "out" : "in") + "|" + (t.via || "") + (t.rec ? "|rec" + (+t.proof || 0) : "") : "");
    // the rec of a node selected for the neighbourhood (area-pin.js): { proof: j } for "Proof graph on the map" (todo B680), else false
    const recOf = (s) => (s && s.kind === "node" && s.rec ? { proof: +s.proof || 0 } : false);
    const withDir = (t) => Object.assign({}, t, { dir: t.dir === "out" ? "out" : "in" });
    // a target without a direction (a left click, a hit of the search, a link of the card) gets the direction of the rule
    // SEL.defaultDir (todo B681.4); deps.defaultDir(t) counts the edges of the kind chosen (area-context-menu.js)
    const withDefaultDir = (t) => (t && t.dir === undefined && deps.defaultDir ? Object.assign({}, t, { dir: deps.defaultDir(t) || "in" }) : t);
    // ending: the end of the selection by a second click, waiting DOUBLE_WAIT ms for a double click that keeps it (open)
    let ending = 0;
    // src: the element whose mouseenter began the mouse over (hoverSource below)
    const HV = { sig: "", t: null, timer: 0, leaveT: 0, src: null, inPicture: false, x: null, y: null, mx: null, my: null, held: false };
    // ------------------------------------------------------------ what belongs to a target
    const areaUnit = (key) => G.units.areas.get(key) || null;
    const folderOfArea = (key) => { const u = areaUnit(key); return u && u.folder ? u.folder.folder : null; };
    // the area and subarea of a node: its subarea as on the map (MN.subKey, nodes and methods), else the folder of its data
    function areaOfNode(key) {
      const sk = MN.subKey && MN.subKey.get(key), L = lookupAny(key), folder = sk ? sk.split("|")[0] : L && L.a ? L.a.folder : null, u = folder && unitOf(folder);
      if (!u) return null;
      return { area: u.key, folder, ci: sk ? +sk.split("|")[1] : null };
    }
    const info = {
      areaOfNode, folderOfArea, folderOfSub: (k) => String(k).split("|")[0],
      areaOfFolder: (f) => { const u = unitOf(f); return u ? u.key : null; },
      groupOfArea: (k) => { const u = areaUnit(k); return u && u.F ? u.F.key : null; },
      // the sum "Smaller subareas" takes no focus (todo B535)
      isCollective: (k) => !!(deps.isCollective && deps.isCollective(k)),
    };
    // the one drawer of the toning down around a group, an area or a subarea selected (todo B1122)
    const DIM = window.AREA_SELECT_DIM.create({ svg, Z, G, info, multiOpen: deps.multiOpen || (() => false) });
    // the box of a goal in the coordinates of the map
    function boxOf(g) {
      if (!g) return null;
      if (g.kind === "group") return groupBox(g.key);
      if (g.kind === "area") return areaBox(folderOfArea(g.key));
      if (g.kind === "subarea") { const [f, ci] = g.key.split("|"); return subareaBox(f, +ci); }
      if (g.kind === "analogy") return analogy.box(g);
      const v = api.fit();
      return { x0: v.x, y0: v.y, x1: v.x + v.w, y1: v.y + v.h };
    }
    // the view in which the box fills share (default FILL_SHARE) of the free picture in the tighter direction, centred in it;
    // o.area another free picture (freeArea: also beside the proof window), o.maxZoom the largest zoom against the whole map
    // (todo B983)
    function viewOfBox(B, share = FILL_SHARE, o = {}) {
      if (!B) return null;
      const F = o.area || freeRect(), fr = o.maxZoom ? api.frame() : null;
      let sc = Math.max((B.x1 - B.x0) / (share * (F.x1 - F.x0)), (B.y1 - B.y0) / (share * (F.y1 - F.y0)));
      if (fr) sc = Math.max(sc, Math.max(fr.w / F.cw, fr.h / F.ch) / o.maxZoom);
      if (!(sc > 0)) return null;
      const fx = (F.x0 + F.x1) / 2, fy = (F.y0 + F.y1) / 2, cx = (B.x0 + B.x1) / 2, cy = (B.y0 + B.y1) / 2;
      return { x: cx - fx * sc, y: cy - fy * sc, w: F.cw * sc, h: F.ch * sc };
    }
    // ------------------------------------------------------------ the highlighted subgraph into view (todo B983)
    // The zoom button "Fit highlight" (area-focus.js) chooses the view in which the whole highlighted subgraph lies in the free
    // picture (freeArea), at most at the zoom state.fitMax (6, or 5 or 4 by the tab Experimental) against the whole map (user,
    // 7 December 2026: "ein Knopf, der … einen Zoom-Ausschnitt wählt, der den ganzen Teilgraphen komplett zeigt (mit zentralem
    // Knoten nicht unbedingt in der Mitte). Dabei aber Zoom-Stufe nicht größer als X"; decisions 1 a to 3 a). The highlighted
    // subgraph: for a node selected the layer of its neighbourhood (area-pin.js: a click, "Show premises recursively", "Proof
    // graph on the map"), its copies with their names and arrows; for an analogy selected its box; without a selection the
    // nodes shown of a list of Explore or of a person (facets lists and person). Otherwise there is none and the button is
    // greyed. The button changes only the view: selection, focus, legend and card stay (todo B232).
    // the highlighted subgraph, or null: { core, all } elements measured on the screen (core: the nodes and lines, which grow
    // with the zoom; all: with the names, which keep about their size on the screen), or { box } in the coordinates of the map
    function highlighted() {
      const s = state.selection;
      if (s && s.kind === "node") {
        const N = deps.neighbourhoodLayer ? deps.neighbourhoodLayer() : null, L = N && N.g;
        const core = L && L.isConnected ? [...L.querySelectorAll(".hv-knoten, .hv-linie, .hv-auswahl")] : [];
        return core.length ? { core, all: [L] } : null;
      }
      if (s && s.kind === "analogy") { const g = SEL.goal(s, info), B = g ? boxOf(g) : null; return B ? { box: B } : null; }
      if (s || !Z.facets || !(Z.facets.lists || Z.facets.person)) return null;
      const shown = (e) => getComputedStyle(e).display !== "none" && getComputedStyle(e).visibility !== "hidden";
      const els = [...svg.querySelectorAll("[data-key]")].filter((e) => /^[ctm]\|/.test(e.getAttribute("data-key") || "") && !e.closest("g.schwebe-praemissen") && shown(e))
        .concat(Z.folder ? [...svg.querySelectorAll("g.zknoten[data-id]")].filter(shown) : []);
      return els.length ? { core: els, all: els } : null;
    }
    // whether a subgraph is highlighted (the button active), without measuring
    function hasHighlight() {
      const s = state.selection;
      if (s) return s.kind === "node" || s.kind === "analogy" ? !!highlighted() : false;
      return !!(Z.facets && (Z.facets.lists || Z.facets.person));
    }
    // the box of the elements drawn on the screen, in pixels of the svg, or null
    function pixelBox(els) {
      const S = svg.getBoundingClientRect();
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      els.forEach((e) => { const r = e.getBoundingClientRect(); if (!(r.width > 0 || r.height > 0)) return; x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom); });
      return x1 >= x0 ? { x0: x0 - S.left, y0: y0 - S.top, x1: x1 - S.left, y1: y1 - S.top } : null;
    }
    // The view that fits the highlighted subgraph, or null: the box of its nodes and lines (in the coordinates of the map,
    // viewBox with xMidYMid meet) in the free picture less the room its names take beyond them on each side. The names keep
    // about their size on the screen and are placed again after every move, so the room is measured once at the click
    // (margins of the first call, given back in out) and limited to MAX_NAME_ROOM of the free picture per side: the nodes and
    // lines are always wholly in the picture, a long name at the border may reach beyond it.
    const MAX_NAME_ROOM = 0.2;
    function fitView(margins, out) {
      const h = highlighted(), A = freeArea(), v = api.getView(), s = api.scale();
      if (!h || !v || !(s > 0)) return null;
      let B = h.box, area = A;
      if (!B) {
        const c = pixelBox(h.core), a = pixelBox(h.all) || c;
        if (!c) return null;
        const mx = (px) => v.x + v.w / 2 + (px - A.cw / 2) * s, my = (py) => v.y + v.h / 2 + (py - A.ch / 2) * s;
        B = { x0: mx(c.x0), y0: my(c.y0), x1: mx(c.x1), y1: my(c.y1) };
        const W = A.x1 - A.x0, H = A.y1 - A.y0, cap = (m, d) => Math.min(Math.max(0, m), MAX_NAME_ROOM * d);
        const M = margins || { l: cap(c.x0 - a.x0, W), r: cap(a.x1 - c.x1, W), t: cap(c.y0 - a.y0, H), b: cap(a.y1 - c.y1, H) };
        if (out) out.margins = M;
        area = Object.assign({}, A, { x0: A.x0 + M.l, x1: A.x1 - M.r, y0: A.y0 + M.t, y1: A.y1 - M.b });
      }
      const max = window.AREA_TOOLBAR_RULES.FIT_MAX.includes(state.fitMax) ? state.fitMax : SEL.NODE_ZOOM;
      return viewOfBox(B, FILL_SHARE, { area, maxZoom: max });
    }
    // The transition of the button: the view to fitView, animated. Nodes do not grow in proportion to the zoom (G(z)), so the
    // subgraph is measured again after the move, with the room of the names of the click, and the view corrected at most twice
    // when it differs by more than 3 %; a drag or a turn of the wheel on the map ends the correction (stopGlide).
    let fitRun = 0;
    // o.correct: only the corrections (the view went to fitView already, double click on a node, todo B1042)
    function fitHighlight(o = {}) {
      if (Z.anim) return;
      const run = ++fitRun, first = {};
      const pass = (n) => {
        if (run !== fitRun || Z.anim) return;
        const view = fitView(first.margins, first), v = api.getView();
        if (!view || !v) return;
        const near = Math.abs(view.w - v.w) <= 0.03 * v.w && Math.abs(view.x + view.w / 2 - v.x - v.w / 2) <= 0.03 * v.w && Math.abs(view.y + view.h / 2 - v.y - v.h / 2) <= 0.03 * v.w;
        if (n > 0 && near) return;
        animate(view, () => {}, () => { if (n < 2) setTimeout(() => pass(n + 1), 160); }, n ? 250 : 450);
      };
      pass(o.correct ? 1 : 0);
    }
    // ------------------------------------------------------------ a node into view (todo B929)
    // A click on a node of the map, a link to a node in the card, a name of the trail of the card and an address with node=
    // never change the zoom (todo B929; user, 4 December 2026: "Einen Knoten in der Karte oder einen Knotenlink in der
    // Info-Karte klicken soll NIE zum Zoomen führen, nur nach einer Regel wie dieser dazu führen, dass der Knoten ins Blickfeld
    // kommt … (Mutatis mutandis: Kasten = Knoten)"). The rule is the one of the proof window (AREA_PROOF_WINDOW.revealFor, todo
    // B907): the box is the drawn form of the node (without its name), the picture the whole map (api.frame), the area the free
    // picture (freeArea). A node wholly in it with its centre in the inner 60 % stays; else it moves towards the middle, but
    // the edge of the map comes at most 40 px into the free picture. The move takes REVEAL_MS with the easing of animate; a
    // drag or a turn of the wheel on the map stops it. The focus stays: a node selected without an original drawn (inside an
    // area not in focus, hidden by a filter) shows as its copy in the layer of the neighbourhood (area-pin.js), and that copy
    // is the box.
    const REVEAL_MS = 300;
    // the free picture in pixels of the svg (freeRect: beside legend, card and panels), less the window of the proof graph
    // when it covers a part of it: the largest of the four parts beside the window; cw, ch the size of the svg
    function freeArea() {
      const F = freeRect(), A = { x0: F.x0, y0: F.y0, x1: F.x1, y1: F.y1, cw: F.cw, ch: F.ch };
      const w = document.querySelector(".beweis-fenster");
      if (!w || w.hidden) return A;
      const B = svg.getBoundingClientRect(), r = w.getBoundingClientRect(), m = 8;
      const o = { x0: r.left - B.left - m, y0: r.top - B.top - m, x1: r.right - B.left + m, y1: r.bottom - B.top + m };
      if (!(r.width > 0) || o.x1 <= A.x0 || o.x0 >= A.x1 || o.y1 <= A.y0 || o.y0 >= A.y1) return A;
      const size = (p) => Math.max(0, p.x1 - p.x0) * Math.max(0, p.y1 - p.y0);
      const best = [{ x1: Math.min(A.x1, o.x0) }, { x0: Math.max(A.x0, o.x1) }, { y1: Math.min(A.y1, o.y0) }, { y0: Math.max(A.y0, o.y1) }]
        .map((p) => Object.assign({}, A, p)).reduce((a, b) => (size(b) > size(a) ? b : a));
      return size(best) > 0 ? best : A;
    }
    // the drawn form of the node of key (its original or its copy), or null
    function nodeForm(key) {
      const e = deps.nodeElement ? deps.nodeElement(key) : null, f = e && (e.querySelector(".form") || e);
      const r = f && f.getBoundingClientRect();
      return r && r.width > 0 ? r : null;
    }
    // the view that brings the node of key into the free picture by the rule above at the zoom of the view; null when nothing
    // moves or the node is not shown
    // whether the form of the node of key is seen whole: inside the picture and not under the legend, the info card or a panel
    // (their covered pixels, without the margins of the free picture)
    function inFree(key) {
      const f = nodeForm(key), F = freeRect(), B = svg.getBoundingClientRect();
      if (!f) return false;
      const x0 = f.left - B.left, y0 = f.top - B.top;
      return x0 >= F.left && y0 >= 0 && x0 + f.width <= F.cw - F.right && y0 + f.height <= F.ch;
    }
    function revealView(key) {
      const v = api.getView(), f = nodeForm(key), B = svg.getBoundingClientRect();
      return v && f ? revealOf(v, { x: f.left - B.left, y: f.top - B.top, w: f.width, h: f.height }) : null;
    }
    // A group, an area or a subarea selected (todos B1122, B1188): its box (boxOf of its goal) whole in the picture by
    // SEL.boxFit (moved only as far as needed, zoomed out only when it does not fit): the view changed, or null. The picture is
    // the whole svg: legend, card and panels of any kind only cover, they never move the map; the view of the whole map never
    // moves (todo B1204; user, 13 December 2026: "sorge dafür, dass sie bei Auswahl von Gruppen oder Gebieten nicht springt.
    // (Eigentlich gibt es keinen Grund!) Genauso wenig beim Öffnen von Panels jeglicher Art")
    function boxView(t) {
      const g = SEL.goal(t, info), B = g ? boxOf(g) : null, v = api.getView(), s = api.scale(), F = freeRect();
      if (!B || !v || !(s > 0)) return null;
      if (api.isMap() && state.level === "areas" && !Z.folder && sameView(v, api.home())) return null;
      const A = { x0: 0, y0: 0, x1: F.cw, y1: F.ch, cw: F.cw, ch: F.ch };
      const k = 1 / s, tx = A.cw / 2 - (v.x + v.w / 2) * k, ty = A.ch / 2 - (v.y + v.h / 2) * k;
      const d = SEL.boxFit({ x0: tx + B.x0 * k, y0: ty + B.y0 * k, x1: tx + B.x1 * k, y1: ty + B.y1 * k }, A, { x: A.cw / 2, y: A.ch / 2 });
      if (!d) return null;
      const w = v.w * d.z, h = v.h * d.z, s2 = s * d.z;
      return { x: v.x + (v.w - w) / 2 - d.dx * s2, y: v.y + (v.h - h) / 2 - d.dy * s2, w, h };
    }
    // the rule for the view v and the box R of a node in pixels of the svg: the view moved, or null when nothing moves
    function revealOf(v, R) {
      const s = api.scale(), A = freeArea(), fr = api.frame();
      if (!(s > 0) || !fr) return null;
      // the map in pixels of the svg (viewBox with xMidYMid meet): p = t + m k
      const k = 1 / s, tx = A.cw / 2 - (v.x + v.w / 2) * k, ty = A.ch / 2 - (v.y + v.h / 2) * k;
      // the rule in the pixels of the free picture, its upper left corner the origin
      const to = window.AREA_PROOF_WINDOW.revealFor({ w: A.x1 - A.x0, h: A.y1 - A.y0 }, { x: R.x - A.x0, y: R.y - A.y0, w: R.w, h: R.h },
        { x: tx + fr.x * k - A.x0, y: ty + fr.y * k - A.y0, w: fr.w * k, h: fr.h * k }, { k: 1, x: 0, y: 0 }, { top: 0 });
      return to ? { x: v.x - to.x * s, y: v.y - to.y * s, w: v.w, h: v.h } : null;
    }
    // the move to that view (t a node, a group, an area or a subarea): after a running animation (a focus entered) and once
    // the card stands, only while t is still selected; o.instant sets the view at once (the address). A drag or a wheel stops
    // the move (stopGlide).
    let revealRun = 0, glideEnd = 0;
    const stopGlide = () => { fitRun++; if (performance.now() < glideEnd) { glideEnd = 0; stopAnimation(); } };
    svg.addEventListener("pointerdown", stopGlide, true);
    svg.addEventListener("wheel", stopGlide, { capture: true, passive: true });
    function bringIntoView(t, o = {}) {
      const run = ++revealRun;
      let tries = 0;
      const go = () => {
        if (run !== revealRun) return;
        if (Z.anim && tries++ < 120) { requestAnimationFrame(go); return; }
        if (!sameObject(state.selection, t) || Z.anim) return;
        // a node clicked on the map moves only when it does not lie whole in the free picture (under the info card or a panel):
        // a click on a node one sees changes the nodes shown, not the view (todo B929; user, 7 December 2026: „Egal in welcher
        // Zoomstufe: auf einen markierten Knoten klicken ändert Karte nicht, nur angezeigte Knoten“)
        if (t.kind === "node" && o.ifHidden && inFree(t.key)) return;
        const view = t.kind === "node" ? revealView(t.key) : boxView(t);
        if (!view) return;
        if (o.instant) { api.setView(view); return; }
        glideEnd = performance.now() + REVEAL_MS + 50;
        animate(view, () => {}, () => { glideEnd = 0; }, REVEAL_MS);
      };
      requestAnimationFrame(go);
    }
    // The zoom button "Centre the marked node" (todo B1334; user, 16 December 2026: "Markierter Knoten in den Mittelpunkt …
    // Verschiebt ohne Zoom. Anschließend kann man mit + vergrößern. (Zur Auflösung dicht beieinanderliegender Knoten)"): the
    // view moved so that the middle of the drawn form of the selected node stands in the middle of the picture, the zoom
    // unchanged; + and − zoom about that middle (zoomStep of area-focus.js), so the node stays where it is. centreView() the view, or null without a selected node shown.
    function centreView() {
      const t = state.selection, v = t && t.kind === "node" ? api.getView() : null, s = v ? api.scale() : 0;
      if (!v || !(s > 0)) return null;
      const f = nodeForm(t.key), B = svg.getBoundingClientRect();
      if (!f) return null;
      const dx = f.left + f.width / 2 - (B.left + B.width / 2), dy = f.top + f.height / 2 - (B.top + B.height / 2);
      return { x: v.x + dx * s, y: v.y + dy * s, w: v.w, h: v.h };
    }
    function centreSelected() {
      const view = centreView();
      if (!view) return;
      glideEnd = performance.now() + REVEAL_MS + 50;
      animate(view, () => {}, () => { glideEnd = 0; if (api.userMoved) api.userMoved(); }, REVEAL_MS);
    }
    // An address with node= (todo B528*): the node selected by the address comes into view by the same rule, at once. A
    // transition of loading the address (R1, R2), called by area-zoom.js after select.
    function revealSelected(key) { bringIntoView({ kind: "node", key }, { instant: true }); }
    // ------------------------------------------------------------ reading the state
    const selected = () => state.selection;
    const previewed = () => state.preview;
    const shown = () => state.preview || state.selection;
    // the subarea selected inside the area in focus (its outline, only its edges inside), or null; with a folder inside that
    // area (an area side by side, todo B102)
    function selClass(folder) {
      const s = state.selection;
      if (!s || s.kind !== "subarea") return null;
      const [f, ci] = s.key.split("|");
      return f === (folder === undefined ? Z.folder : folder) ? +ci : null;
    }
    // ------------------------------------------------------------ drawing from the state (R2, R3, R10)
    // The one place that draws the selection or preview: the neighbourhood of a node, the bands of an area (pointBand of
    // area-graph-bands.js through api.markSelection), the bands of a subarea, the outlines, the legend. A change that touches
    // only nodes leaves the picture below the layer of the neighbourhood alone (test-pin.js).
    let wasSingle = false;
    function syncSelection(prev) {
      const s = shown(), ana = !!s && s.kind === "analogy";
      // the highlight of an analogy (area-analogy.js, todo B486) and the neighbourhood of a node share the class hover-solo: the
      // one going away first, then the one coming
      if (!ana) analogy.highlight(null);
      neighbourhood(s && s.kind === "node" ? s.key : null, s && s.kind === "node" ? s.dir : undefined, s && s.kind === "node" ? s.via : undefined, recOf(s));
      if (ana) analogy.highlight(s);
      const nodeOnly = (!prev || prev.kind === "node") && (!s || s.kind === "node") && !!prev === !!s;
      if (!nodeOnly) {
        drawSubBands(s && s.kind === "subarea" ? s : null);
        if (Z.folder && contents()) { classOutlines(); applyChoice(); }
        // the outline of a subarea selected on the whole map (switch "Subareas", area-subareas.js; todo B535)
        if (deps.subareaOutlines) deps.subareaOutlines();
        api.markSelection();
      } else api.syncLegend();
      // the box "Shown: …" hides while a single node is selected (todo B499, area-node-count.js): asked again when that changes
      const single = !!(state.selection && state.selection.kind === "node");
      if (single !== wasSingle && window.AREA_NODE_COUNT) { wasSingle = single; window.AREA_NODE_COUNT.refresh(); }
      DIM.draw(s);
      if (drawPath) drawPath();
    }
    // ------------------------------------------------------------ transitions
    function cancelHover() { if (HV.timer) clearTimeout(HV.timer); HV.timer = 0; if (HV.leaveT) clearTimeout(HV.leaveT); HV.leaveT = 0; }
    // select t; the card of t opens (o.card false: the caller sets the card); the view never moves
    function select(t, o = {}) {
      if (!t) return;
      // an analogy pair the page shows as no edge leads to its dictionary or to its first node (todo B566, E1)
      if (t.kind === "analogy") {
        const D = window.AREA_DATA.get();
        t = SEL.analogyTarget(t, { dictionary: (k) => D.analogyIndex().byKey.has(k), pair: (k) => D.analogyPair(k), shown: (a, b) => D.analogyShown(a, b, state.show.has("edges")) });
      }
      t = withDir(withDefaultDir(t));
      cancelHover();
      cancelEnding();
      const prev = shown();
      state.selection = t;
      state.preview = null;
      // an analogy shows itself whatever kind of edges was chosen (todo B531), also when the address selects it: the event
      // select-analogy begins the row analogy-selected of graphs/ACTIONS.md, which sets the kind "analogy" in
      // writeHash below and restores the previous kind when the selection ends (todo B558, A11)
      if (t.kind === "analogy") markAction("select-analogy");
      if (o.card !== false) openCardOf(t, o);
      syncSelection(prev);
      changed(prev, t, o);
      api.writeHash();
    }
    // after every change of the selection, before the address is written: the view of "On the map" and the proof window
    // (todo B680.1)
    function changed(prev, next, o = {}) {
      proofGraphView(prev, next, o.restoreProofView !== false, !!o.keepView);
      if (deps.onSelection) deps.onSelection(prev, next, o);
    }
    // The view of "On the map" (todo B1256; user, 14 December 2026: "der aktuelle Zoom sollte sich bei On the map nach
    // Möglichkeit gar nicht ändern, auf keinen Fall aber herauszoomen", answers 1 a and 2 a): selecting the proof graph on the
    // map folds the legend (todo B902) and keeps the zoom; the map moves only as far as needed (graphMove); the whole graph
    // shows the button "Fit highlight". Also after loading the address, once a running animation has ended. Its end gives the view before back, unless the view was changed meanwhile
    // (graphs/CLAUDE.md, Grundsatzentscheidungen), and the legend open again if it was open and is still folded.
    // PG: { sig, before, at, legend } of the view set (legend: the legend was open before).
    let PG = null;
    const isRec = (t) => !!t && t.kind === "node" && !!t.rec;
    // The move of "On the map" at the zoom of the view (todo B1256, answers 1 a and 2 a): the view moved, or null when nothing
    // moves. The picture is the whole svg less GRAPH_MARGIN (panels, card and legend only cover, they never move the map); the
    // boxes are the drawn forms of the statement of the proof graph t and of the nodes of its graph on the map
    // (AREA_DATA.proofOnMap), without names. Per axis: a graph that fits comes whole into the picture by the least move; one that
    // does not fit moves its middle towards the middle of the picture, but only so far that the statement stays whole in it.
    const GRAPH_MARGIN = 12;
    function graphMove(t) {
      const D = window.AREA_DATA && window.AREA_DATA.get(), P = D && D.proofOnMap(t.key, +t.proof || 0);
      const v = api.getView(), s = api.scale(), B = svg.getBoundingClientRect();
      if (!P || !v || !(s > 0)) return null;
      const box = (r) => (r ? { x0: r.left - B.left, y0: r.top - B.top, x1: r.right - B.left, y1: r.bottom - B.top } : null);
      const S = box(nodeForm(t.key)), boxes = [S].concat(P.nodes.map((k) => box(nodeForm(k)))).filter(Boolean);
      if (!boxes.length) return null;
      const G = { x0: Math.min(...boxes.map((b) => b.x0)), y0: Math.min(...boxes.map((b) => b.y0)), x1: Math.max(...boxes.map((b) => b.x1)), y1: Math.max(...boxes.map((b) => b.y1)) };
      const A = { x0: GRAPH_MARGIN, y0: GRAPH_MARGIN, x1: B.width - GRAPH_MARGIN, y1: B.height - GRAPH_MARGIN };
      const shift = (a0, a1, g0, g1, s0, s1) => {
        if (g1 - g0 <= a1 - a0) return g0 < a0 ? a0 - g0 : g1 > a1 ? a1 - g1 : 0;
        const d = (a0 + a1) / 2 - (g0 + g1) / 2;
        return s0 == null ? d : Math.min(Math.max(d, a0 - s0), a1 - s1);
      };
      const dx = shift(A.x0, A.x1, G.x0, G.x1, S && S.x0, S && S.x1), dy = shift(A.y0, A.y1, G.y0, G.y1, S && S.y0, S && S.y1);
      return Math.abs(dx) < 1 && Math.abs(dy) < 1 ? null : { x: v.x - dx * s, y: v.y - dy * s, w: v.w, h: v.h };
    }
    const sameView = (a, b) => !!a && !!b && Math.abs(a.w - b.w) <= 0.01 * b.w && Math.abs(a.x - b.x) <= 0.01 * b.w && Math.abs(a.y - b.y) <= 0.01 * b.w;
    // keepView: the proof graph selected by a click on the sign of a proof graph on the map (todo B1236; user, 14 December 2026,
    // S542/S543: "Klick auf Fermat's Theorem markiert zunächst richtig, zoomt dann aber unnötigerweise hinaus … Regel ggf.
    // anpassen"): the view stays as for a click on a node (todo B929); "On the map" of the card keeps the zoom and may move the map (graphMove)
    function proofGraphView(prev, next, restoreView, keepView) {
      if (isRec(next) && sig(prev) !== sig(next) && keepView) {
        const v = api.getView();
        PG = { sig: sig(next), before: v, at: v, legend: false };
        return;
      }
      if (isRec(next) && sig(prev) !== sig(next)) {
        const before = PG ? PG.before : api.getView(), want = sig(next);
        const legend = PG ? PG.legend : !!api.legendFolded && !api.legendFolded();
        if (legend) api.setLegendFolded(true);
        PG = { sig: want, before, at: null, legend };
        let tries = 0, waited = 0;
        const run = () => {
          if (Z.anim && tries++ < 120) { requestAnimationFrame(run); return; }
          if (sig(state.selection) !== want) return;
          // the zoom stays, the map moves only as far as needed (graphMove, todo B1256); the nodes are read once drawn
          if (waited < 2) { waited++; requestAnimationFrame(run); return; }
          const view = graphMove(next);
          PG = { sig: want, before, at: view || api.getView(), legend };
          if (view) animate(view, () => {}, () => {}, 400);
        };
        requestAnimationFrame(run);
        return;
      }
      if (isRec(prev) && !isRec(next) && PG) {
        const back = PG.before, at = PG.at;
        if (PG.legend && api.legendFolded()) api.setLegendFolded(false);
        PG = null;
        if (restoreView && back && sameView(api.getView(), at)) animate(back, () => {}, () => {}, 600);
      }
    }
    // the card of a target: theorems, concepts, methods, areas, subareas and groups (area-infocard.js; o.from "card" puts the
    // card before into its trail, o.from "trail" gives the trail o.trail)
    function openCardOf(t, o = {}) { IK.openTarget(t, o); }
    // the selection ends: picture as before, its card closes; true if something was selected
    function unselect(o = {}) {
      cancelEnding();
      if (!state.selection) return false;
      cancelHover();
      const prev = shown();
      state.selection = null;
      state.preview = null;
      IK.closeCard(false);
      syncSelection(prev);
      changed(prev, null, o);
      api.writeHash();
      return true;
    }
    // a click (the direction of SEL.defaultDir) or an entry of the context menu (dir, via): another object, direction or kind is
    // selected; the same object and direction again ends the selection (SEL.afterClick, todo B1142). The end waits DOUBLE_WAIT
    // ms: the double click on the object selected (open) keeps it
    let lastClick = null, lastDown = { x: -1e9, y: -1e9 };
    document.addEventListener("pointerdown", (ev) => { lastDown = { x: ev.clientX, y: ev.clientY }; }, true);
    const sameObject = (a, b) => !!a && !!b && a.kind === b.kind && a.key === b.key;
    // Ctrl (Cmd on the Mac) held at the click being dispatched: seen in the capture phase before any listener of the page calls
    // click, forgotten after the dispatch (todo B463)
    let ctrlHeld = false;
    document.addEventListener("click", (ev) => { ctrlHeld = !!(ev.ctrlKey || ev.metaKey); if (ctrlHeld) setTimeout(() => { ctrlHeld = false; }, 0); }, true);
    // A Ctrl-click on an area, alike on the map, in the legend and on the small world map (todo B463, with B313; user,
    // 17 November 2026: "Klick 1 markiert Gebiet, Strg Klick 2 anderes Gebiet: rückt beide nebeneinander in den Fokus"): the
    // area joins or leaves the areas side by side (multiCtrl, the state of area-multi.js); true when it was such a click. The
    // base is the area selected, else the area in focus; without a base it is an ordinary click. A subarea stands for its area
    // (the areas side by side are covered by their subareas).
    function ctrlClick(t) {
      if (!ctrlHeld || !t || (t.kind !== "area" && t.kind !== "subarea") || !deps.multiCtrl) return false;
      const key = t.kind === "area" ? t.key : info.areaOfFolder(info.folderOfSub(t.key));
      const S = state.selection, base = S && S.kind === "area" ? S.key : Z.folder ? info.areaOfFolder(Z.folder) : null;
      const r = key ? deps.multiCtrl(key, base) : null;
      if (!r) return false;
      cancelEnding();
      lastClick = null;
      // one area left: the view side by side ended (with the way back to the view one came from), the area stays selected
      if (r.select) select({ kind: "area", key: r.select });
      return true;
    }
    // a node drawn as the sign of a proof graph (group Proofs, todo B1221; user, 14 December 2026: "Link auf den Proof verhält
    // sich ähnlich wie für Statement mit kleinen Unterschieden: nur Kanten von im Beweis verwendeten Entitäten anzeigen.
    // Infokarte für den Beweis aufklappen"): its click selects the proof graph of its best proof on the map
    // (AREA_SELECTION.proofGraphTarget, the same as "On the map" of the card, which then shows that proof unfolded)
    // (the view stays: keepView of proofGraphView, todo B1236)
    function proofNodeTarget(t) {
      if (!t || t.kind !== "node" || t.rec || kindOfKey(t.key) !== "proof-graph") return t;
      const b = window.AREA_INFOCARD_PROOF && window.AREA_INFOCARD_PROOF.bestGraph(t.key);
      return b ? SEL.proofGraphTarget(t.key, b.j) : t;
    }
    // the kinds whose click opens their card (todo B1154, B1223)
    const CARD_ON_CLICK = new Set(["node", "analogy"]);
    function click(t, o = {}) {
      if (ctrlClick(t)) return;
      const sign = proofNodeTarget(t) !== t;
      t = withDefaultDir(proofNodeTarget(t));
      if (sign) o = Object.assign({}, o, { keepView: true });
      lastClick = { t, time: performance.now(), x: lastDown.x, y: lastDown.y };
      if (ending) { if (same(state.selection, t)) return; cancelEnding(); }
      const next = SEL.afterClick(state.selection, t);
      if (next === null) { ending = setTimeout(() => { ending = 0; unselect(); }, DOUBLE_WAIT); return; }
      // outside the area in focus the focus ends first, the view stays (todo B1122, decision 3 b)
      if (SEL.DIM_KINDS.has(next.kind) && Z.folder && SEL.endsFocus(next, Z.folder, info)) zoomOut(false);
      // a node opens its card (todo B1154; user, 11 December 2026: "Info-Karte öffnet sich für Knoten jetzt doch schon per
      // Einfachklick (und schließt sich automatisch wieder bei zweitem Einfachklick)"; the second click ends the selection, and
      // unselect closes the card); so does an analogy, its wave or its book, which has no context menu with "Show info card"
      // (todo B1223; user, 14 December 2026: "Klick auf Wörterbuchsymbol öffnet nicht Infokarte der Analogie"; B486); other
      // objects open no card, a card open shows the new object (todo B1142, decision 6 a)
      select(next, IK.cardTarget() || CARD_ON_CLICK.has(next.kind) ? o : Object.assign({}, o, { card: false }));
      bringIntoView(next, next.kind === "node" ? { ifHidden: (o.from || "map") === "map" } : {});
    }
    function cancelEnding() { if (ending) { clearTimeout(ending); ending = 0; } }
    // A click on the sea (todo B1139; user, 10 December 2026): it ends the selection of a group, an area or a subarea (its
    // outline, the toning down, its row of the legend, its card). Nodes and analogies stay selected (todo B646). True if a
    // selection ended.
    function seaClick() {
      const s = state.selection;
      if (!s || !SEL.DIM_KINDS.has(s.kind)) return false;
      return unselect();
    }
    // A card open shows the object of the first click of a double click and may then lie under the mouse (a node at the right
    // of the picture): the double click that lands on the card opens the object of that first click, if it lies where the
    // first click was (Review Focus 1 of the plan)
    document.addEventListener("dblclick", (ev) => {
      const k = ev.target && ev.target.closest && ev.target.closest(".infokarte");
      if (!k || !lastClick || performance.now() - lastClick.time > 600 || Math.hypot(ev.clientX - lastClick.x, ev.clientY - lastClick.y) > 8) return;
      ev.stopPropagation();
      open(lastClick.t);
    }, true);
    // the preview of t (null: none); without o.over no effect while something is selected
    function preview(t, o = {}) {
      if (state.selection && !o.over && t) return;
      if (sig(state.preview) === sig(t)) return;
      markChange();
      const prev = shown();
      state.preview = t ? withDir(t) : null;
      syncSelection(prev);
    }
    function clearPreview() {
      cancelHover();
      cancelEnding();
      Object.assign(HV, { sig: "", t: null, src: null, held: false });
      preview(null);
    }
    // The mouse over with a delay (user, 10 November 2026): the tooltip at once (the caller), the preview of an analogy only after
    // HOVER_DELAY ms of resting, also right after another preview (todo B587). Nodes, areas, subareas and groups have no
    // preview at all (todo B593, in hoverEnter).
    // Leaving a node takes the preview away at once; leaving an area, subarea or group after a moment (LEAVE_MS), so that the
    // way from its region onto its point does not flicker.
    const LEAVE_MS = 60;
    // A mouse over ends with the mouseleave of its element (hoverLeave). An element the page removes while the mouse rests on
    // it gets no mouseleave: the copy of a node in the layer of the neighbourhood is drawn anew with every view, so a wheel
    // step on it left the preview standing for good, all other nodes hidden (todo B353, state S114 of tests/test-basics.js;
    // R10: leaving takes the preview away). So the mouse over keeps the element that began it (HV.src: the target of the
    // mouseenter being dispatched, seen in the capture phase before the listener of the element calls hoverEnter), and the
    // next element the mouse is over (mouseover, also sent by the browser after a change of the layout under a resting
    // mouse) decides when that element is gone: an element of the same node (its copy drawn anew) takes its place, any
    // other ends the mouse over as hoverLeave does. The browser sends no such event while the mouse rests and the picture
    // only changes its view box, so after the copies were drawn for a new view (redraw) the element at the place of the
    // mouse (HV.x, HV.y, the last mousemove) decides in the same way (hoverAfterRedraw).
    let entering = null;
    document.addEventListener("mouseenter", (ev) => { entering = ev.target; }, true);
    // The preview changes only when the mouse moves (todo B576; user, 20 November 2026: "Mitunter beginnt das Bild stark zu
    // flackern … Die maus scheint nicht zu wissen was sie tun soll"). The copies of the neighbourhood drawn by a preview, and
    // the picture drawn anew, put other elements under a resting mouse; the browser then sends mouseover and mouseout, and
    // two nearby nodes took the preview from each other in turn. So a change of the preview to another object, and its end by
    // leaving, needs a move of at least MOVE_PX since the preview last changed (HV.mx, HV.my); an event without such a move
    // is kept (HV.held) and decided at the next move by the element under the mouse.
    const MOVE_PX = 3;
    const moved = () => HV.mx == null || HV.x == null || Math.hypot(HV.x - HV.mx, HV.y - HV.my) >= MOVE_PX;
    const markChange = () => { HV.mx = HV.x; HV.my = HV.y; };
    document.addEventListener("mousemove", (ev) => {
      HV.x = ev.clientX; HV.y = ev.clientY;
      if (HV.held && moved()) { HV.held = false; hoverDecide(document.elementFromPoint(HV.x, HV.y)); }
    }, true);
    // inPicture: the mouse over began on an element of the picture (not on a link of the card or a row of a list, where the
    // mouse stays while the picture is drawn anew)
    const hoverSource = () => { const e = entering && entering.nodeType === 1 ? entering : null; HV.inPicture = !!(e && svg.contains(e)); return e; };
    // after a move: the element under the mouse decides a held event (todo B576). The node of the preview: it stays; anything
    // else: the preview ends, and the element under the mouse begins its own mouse over as if the mouse had just come onto it
    // (mouseenter on it and its ancestors, from the outside in)
    function hoverDecide(e) {
      const k = state.preview && state.preview.kind === "node" ? state.preview.key : null, at = e && e.closest ? e.closest("[data-key]") : null;
      if (k && at && at.getAttribute("data-key") === k) { HV.src = at; return; }
      cancelHover();
      HV.sig = ""; HV.t = null; HV.src = null;
      if (state.preview) preview(null, { over: true });
      const chain = [];
      for (let x = e; x && x.nodeType === 1; x = x.parentNode) chain.unshift(x);
      chain.forEach((x) => x.dispatchEvent(new MouseEvent("mouseenter", { bubbles: false, clientX: HV.x, clientY: HV.y })));
    }
    // the mouse over goes on at the element e (an element of the node of the mouse over: it is its element from now on), or
    // ends
    function hoverAt(e) {
      const t = HV.t, at = t && t.kind === "node" && e && e.closest ? e.closest("[data-key]") : null;
      if (at && at.getAttribute("data-key") === t.key) { HV.src = at; return; }
      // an element under the resting mouse changed: decided at the next move (todo B576)
      if (state.preview && !moved()) { HV.held = true; return; }
      cancelHover();
      HV.sig = ""; HV.t = null; HV.src = null;
      if (state.preview) preview(null, { over: true });
    }
    // the context menu (area-context-menu.js, todo B487) sets its own preview: the mouse over its entries does not end it
    document.addEventListener("mouseover", (ev) => { if (ev.target.closest && ev.target.closest(".kontextmenue")) return; if (HV.src && !HV.src.isConnected && (state.preview || HV.timer || HV.leaveT)) hoverAt(ev.target); }, true);
    let afterRedraw = 0;
    function hoverAfterRedraw() {
      if (afterRedraw || !state.preview || state.preview.kind !== "node" || !HV.t || !HV.inPicture || HV.x == null) return;
      afterRedraw = requestAnimationFrame(() => {
        afterRedraw = 0;
        if (!state.preview || state.preview.kind !== "node" || !HV.t || api.dragged()) return;
        hoverAt(document.elementFromPoint(HV.x, HV.y));
      });
    }
    const NO_PREVIEW = new Set(["node", "area", "subarea", "group"]);
    function hoverEnter(t, o = {}) {
      if (api.dragged()) return;
      if (state.selection && !o.over) return;
      // a node, area, subarea or group has no preview at all, also not after resting (todo B593; user, 21 November 2026:
      // "keine Pfeile mehr bei mouseover, auch nicht nach Warten", for areas "tooltip plus border fett"): only its tooltip and
      // the bold outline (the caller); a preview of another object standing ends. Arrows and bands appear only by a click.
      // The context menu sets its own preview (area-context-menu.js) and is not a mouse over.
      if (t && NO_PREVIEW.has(t.kind)) { cancelHover(); HV.sig = ""; HV.t = null; HV.src = null; HV.held = false; if (state.preview) preview(null, { over: true }); return; }
      const s = sig(withDir(t));
      // another object while a preview stands and the mouse has not moved: decided at the next move (todo B576)
      if (state.preview && sig(state.preview) !== s && !moved()) { HV.held = true; return; }
      if (HV.leaveT && s === HV.sig) { clearTimeout(HV.leaveT); HV.leaveT = 0; HV.src = hoverSource(); return; }
      // the copy of the node under the mouse took over from its original: the same object, nothing changes (no flicker)
      if (state.preview && sig(state.preview) === s && HV.sig === s) { cancelHover(); HV.src = hoverSource(); return; }
      cancelHover();
      HV.sig = s; HV.t = t; HV.src = hoverSource();
      HV.timer = setTimeout(() => { HV.timer = 0; if (HV.sig === s && !api.dragged()) preview(t, o); }, HOVER_DELAY);
    }
    function hoverLeave(ev) {
      // from the original to its copy in the layer (the original takes no mouse while hover-solo holds): the same node
      const to = ev && ev.relatedTarget && ev.relatedTarget.closest && ev.relatedTarget.closest("g.schwebe-praemissen [data-key]");
      if (to && state.preview && state.preview.kind === "node" && to.getAttribute("data-key") === state.preview.key) return;
      if (HV.timer) clearTimeout(HV.timer);
      HV.timer = 0;
      const t = HV.t;
      if (!state.preview) { HV.sig = ""; HV.t = null; return; }
      // leaving without a move of the mouse (the element went away under it): decided at the next move (todo B576)
      if (!moved()) { HV.held = true; return; }
      const end = () => { HV.leaveT = 0; HV.sig = ""; HV.t = null; preview(null, { over: true }); };
      if (t && t.kind !== "node") { if (HV.leaveT) clearTimeout(HV.leaveT); HV.leaveT = setTimeout(end, LEAVE_MS); } else end();
    }
    // the picture of the selection drawn again for a new view (its shapes and names have a fixed size on the screen) or after
    // the inside of the area in focus was built again
    function redraw() {
      const s = shown();
      if (s && s.kind === "node") neighbourhood(s.key, s.dir, s.via, recOf(s));
      if (s && s.kind === "subarea") drawSubBands(s);
      if (s && s.kind === "analogy") analogy.highlight(s);
      DIM.draw(s);
      hoverAfterRedraw();
    }
    // the selection of before put back without a card (the way back of the areas side by side: the card is restored by the
    // caller, area-multi-areas.js)
    function restore(sel) {
      const prev = shown();
      cancelEnding();
      state.selection = sel ? withDir(sel) : null;
      state.preview = null;
      syncSelection(prev);
      changed(prev, state.selection);
      api.writeHash();
    }
    // ------------------------------------------------------------ opening (double click, search, Explore, links of the card)
    // open (todo B1142; user, 10 December 2026: "Doppelklick erst öffnet Infokarte // zoom nur explizit durch die Knöpfe …, kein
    // automatischer Zoom bei Doppelklick"): t is selected as by a click (when it is not selected already) and its card opens;
    // it comes into view by bringIntoView at the same zoom. Focus and areas side by side stay, except that an object outside
    // the area in focus ends the focus as a click does, and one outside the areas side by side ends them (multiKeeps).
    function open(t, o = {}) {
      if (!t) return;
      t = withDefaultDir(t);
      cancelEnding();
      if (deps.multiKeeps && !deps.multiKeeps(t) && deps.endMulti) deps.endMulti();
      stopAnimation();
      if (SEL.DIM_KINDS.has(t.kind) && Z.folder && SEL.endsFocus(t, Z.folder, info)) zoomOut(false);
      api.tip.hidden = true;
      if (!sameObject(state.selection, t)) select(t, o);
      else { const c = IK.cardTarget(); if (!c || !sameObject(c, t)) openCardOf(t, o); }
      bringIntoView(state.selection || t);
    }
    // A link to a node in the card (revealTarget of area-zoom.js; todo B929): the node is selected (the card before goes into
    // the trail, viaLink of area-infocard.js; the node selected already keeps its selection) and comes into view by
    // bringIntoView, the zoom and the focus stay. One entry of the history.
    function showNode(t, o = {}) {
      if (!t || t.kind !== "node") return;
      t = withDefaultDir(t);
      cancelEnding();
      if (deps.multiKeeps && !deps.multiKeeps(t) && deps.endMulti) deps.endMulti();
      // a running animation stops; the inside of an area just entered appears at once (todo B295, R3)
      stopAnimation();
      if (!sameObject(state.selection, t)) select(t, o);
      bringIntoView(t);
    }
    // "Show on the map" of the context menu of a name in the card (todo B1132, STYLEGUIDE.md H3): the node comes into view by
    // bringIntoView and is marked by the preview, held until the next mouse over ends it; selection and card stay
    function showOnMap(t) {
      if (!t) return;
      // an area, subarea, group or analogy of the menu of a name in the card (todo B1158): its box comes into view, the
      // selection stays
      if (t.kind !== "node") { const view = boxView(t); if (view) { stopAnimation(); animate(view, () => {}, () => {}, REVEAL_MS); } return; }
      t = withDefaultDir(t);
      stopAnimation();
      bringIntoView(t);
      preview(t, { over: true });
    }
    // A name of the trail of the card (todo B278): the object is selected and its card opens with the trail o.trail as a link
    // of the card opens it. It comes into view by bringIntoView, the zoom and the focus stay (todos B929, B1142). One entry of
    // the history.
    function returnTo(t, o = {}) {
      if (!t) return;
      if (deps.multiKeeps && !deps.multiKeeps(t) && deps.endMulti) deps.endMulti();
      // a running animation stops; the inside of an area just entered appears at once (todo B295, R3)
      stopAnimation();
      select(t, o);
      bringIntoView(state.selection || t);
    }
    // Entering an area (the address, a link "Edges to other areas" of the panel, the areas side by side): focusOn of area-focus.js; the
    // button Areas goes off by the row focus of graphs/ACTIONS.md and comes back with the value before when the focus ends
    // (todos B226, B558); switched on again in focus the points are faint (areasFaint of area-show-rules.js)
    function enterArea(folder, ...rest) {
      focusOn(folder, ...rest);
    }
    // A proof of a theorem shown (todo B584, question F7 A; a hit of the search, a link under "Used in proofs" of a card): the
    // theorem is selected and its card opens with this proof unfolded (IK.openCard with o.unfold); the window of the proof graph
    // does not open. From the card of a concept or method the card before goes into the trail (viaLink of area-infocard.js).
    function showProof(key, i) {
      if (!(state.selection && state.selection.kind === "node" && state.selection.key === key)) select({ kind: "node", key }, { card: false });
      IK.openCard(key, "in", { proof: i, unfold: "proof" + i });
      api.writeHash();
    }
    // the target under the mouse (the mouse over, also before its preview), for the context menu opened by the keyboard (todo B487, P9)
    const hovered = () => HV.t;
    // cardOnly: the card of t as a new tab, the selection stays (todo B1379: "Show info card" of a partner of the selection)
    const cardOnly = (t) => openCardOf({ kind: t.kind, key: t.key }, { from: "card" });
    return { selected, previewed, shown, hovered, selClass, select, unselect, click, seaClick, preview, clearPreview, hoverEnter, hoverLeave, redraw, restore, open, cardOnly, showNode, showOnMap, returnTo, enterArea, showProof, boxOf, viewOfBox, revealSelected, hasHighlight, fitHighlight, centreView, centreSelected, info };
  } };
})();
