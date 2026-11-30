// The selection on the page areas.html (click rule, todos B189, B192, B193, 11 November 2026; spec
// reports/B189 B192 B193 2026-11-11 Klickregel/spec.md, plan there, tasks 2–4; graphs/CLAUDE.md, 6.8): one state for every
// object that can be selected (node, area, subarea, group, analogy) and the transitions of the click rule:
//   mouse over   a node, area, subarea or group: only its tooltip and, for areas, subareas and groups, the bold outline drawn
//                by the caller (todo B593); no arrows or bands. Only an analogy (wave, book) still has a preview after
//                HOVER_DELAY ms
//   click        select (card of the object, connections in the direction of SEL.defaultDir: "in", without edges "in" of the
//                kind chosen "out"; todo B681.4); the view does not move
//   right click  the context menu (area-context-menu.js, todo B487): every kind of edges and relation with its direction; an
//                entry selects with dir and via (the kind it shows), its mouse over is the preview of the same target
//   second click on the same object with the same direction: ends the selection as the × of the card, if the object was
//                selected at least UNDO_AFTER ms (1 s) before, else nothing changes (todo B479; rule afterClick of
//                area-selection.js); the selection also ends by the × of the card, ↶ Back and a click on an empty place of the map
//   double click enlarge: select and zoomTo (the goal fills FILL_SHARE of the free picture, a node stands in the middle of it at
//                the zoom NODE_ZOOM, todo B510; focus on its area, legend bold; a node entering an area leaves its subareas off)
// A proof shown (showProof: a hit of the search, a link of the card) selects the theorem and opens its card with that proof
// unfolded (todo B584, question F7 A: the window of the proof graph opens only from the link "Proof graph" of a
// reconstruction on the card). The map draws no proofs (todo B589).
//   State: state.selection and state.preview (of area-graph.js; Target of area-selection.js or null), state.zoomGoal (the goal
//          of the last enlargement, for the zoom buttons; the legend follows the selection and the focus, todo B246), HV (the
//          waiting of the mouse over). Other modules read them through selected(),
//          previewed(), shown(), and change them only through select, unselect, click, preview, hoverEnter, hoverLeave, zoomTo,
//          returnTo, enterArea, showProof, restore.
//   deps: objects of the root (api, svg, state, Z, IK, MN, G), names of area-geometry.js, area-model.js, area-view.js,
//         area-pin.js, area-interior.js, area-map-nodes.js, area-focus.js; endMulti and multiKeeps(t) (the areas side by side, todo B102); multiCtrl(key, base) (a Ctrl-click on an area, todo B463); neighbourhoodBox (area-pin.js, todo B278); analogy
//         (area-analogy.js, todo B486: the highlight and the box of an analogy).
//   api: see the return at the end.
// Loaded after area-pin.js and before area-tree-view.js.
(function () {
  "use strict";
  window.AREA_SELECT = { create(deps) {
    const { api, svg, state, Z, IK, MN, G, unitOf, areaBox, groupBox, subareaBox, lookupAny, isMethodKey, freeRect, animate, neighbourhood, contents, applyChoice, classOutlines, drawSubBands, focusOn, zoomOut, stopAnimation, drawPath, analogy, setSubareas, markAction } = (window.AREA_DEPS || ((d) => d))(deps, "area-select.js");
    const SEL = window.AREA_SELECTION;
    const { FILL_SHARE, HOVER_DELAY, DOUBLE_WAIT, same } = SEL;
    const sig = (t) => (t ? t.kind + "|" + t.key + "|" + (t.dir === "out" ? "out" : "in") + "|" + (t.via || "") + (t.rec ? "|rec" + (+t.proof || 0) : "") : "");
    // the rec of a node selected for the neighbourhood (area-pin.js): { proof: j } for "Proof graph on the map" (todo B680), else false
    const recOf = (s) => (s && s.kind === "node" && s.rec ? { proof: +s.proof || 0 } : false);
    const withDir = (t) => Object.assign({}, t, { dir: t.dir === "out" ? "out" : "in" });
    // a target without a direction (a left click, a hit of the search, a link of the card) gets the direction of the rule
    // SEL.defaultDir (todo B681.4); deps.defaultDir(t) counts the edges of the kind chosen (area-context-menu.js)
    const withDefaultDir = (t) => (t && t.dir === undefined && deps.defaultDir ? Object.assign({}, t, { dir: deps.defaultDir(t) || "in" }) : t);
    // selectedAt: the time the selection was made (select, restore), read by click (todo B479); ending: the end of the
    // selection by a second click, waiting DOUBLE_WAIT ms for a double click that keeps it (zoomTo)
    let selectedAt = 0, ending = 0;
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
    // the view in which the box fills FILL_SHARE of the free picture in the tighter direction, centred in it
    function viewOfBox(B) {
      if (!B) return null;
      const F = freeRect(), sc = Math.max((B.x1 - B.x0) / (FILL_SHARE * (F.x1 - F.x0)), (B.y1 - B.y0) / (FILL_SHARE * (F.y1 - F.y0)));
      const fx = (F.x0 + F.x1) / 2, fy = (F.y0 + F.y1) / 2, cx = (B.x0 + B.x1) / 2, cy = (B.y0 + B.y1) / 2;
      return { x: cx - fx * sc, y: cy - fy * sc, w: F.cw * sc, h: F.ch * sc };
    }
    // the view with the node of key in the middle of the free picture at the zoom NODE_ZOOM against the whole map (api.frame,
    // the reference of zoomGrowth of area-nodes.js), so that every node enlarged has the same size on the screen (todo B510);
    // null without a place of the node
    function nodeView(key) {
      const c = deps.nodeCentre ? deps.nodeCentre(key) : null, b = api.frame(), F = freeRect();
      if (!c || !b || !F) return null;
      const sc = Math.max(b.w / F.cw, b.h / F.ch) / SEL.NODE_ZOOM, fx = (F.x0 + F.x1) / 2, fy = (F.y0 + F.y1) / 2;
      return { x: c.x - fx * sc, y: c.y - fy * sc, w: F.cw * sc, h: F.ch * sc };
    }
    // An address with node= (todo B528*): the node selected by the address is moved into the free picture when the card, the
    // legend or a panel covers it, as a hit of the search shows it, but at the zoom of the view (the address has no view). A
    // transition of loading the address (R1, R2), called by area-zoom.js after select; it waits for a running animation (the
    // focus entered by the address) and for the card to stand. The view moves only when the centre of the node lies outside
    // the free picture less a margin of MARGIN px; then the node goes to the middle of the free picture.
    function revealSelected(key) {
      const MARGIN = 40;
      let tries = 0;
      const run = () => {
        if (Z.anim && tries++ < 120) { requestAnimationFrame(run); return; }
        const s = state.selection;
        if (!s || s.kind !== "node" || s.key !== key || Z.anim) return;
        const c = deps.nodeCentre ? deps.nodeCentre(key) : null, F = freeRect(), v = api.getView();
        if (!c || !F || !v || !F.cw) return;
        const sc = v.w / F.cw, px = (c.x - v.x) / sc, py = (c.y - v.y) / sc;
        if (px >= F.x0 + MARGIN && px <= F.x1 - MARGIN && py >= F.y0 + MARGIN && py <= F.y1 - MARGIN) return;
        const fx = (F.x0 + F.x1) / 2, fy = (F.y0 + F.y1) / 2;
        api.setView({ x: c.x - fx * sc, y: c.y - fy * sc, w: v.w, h: v.h });
      };
      requestAnimationFrame(run);
    }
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
      selectedAt = performance.now();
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
      proofGraphView(prev, next, o.restoreProofView !== false);
      if (deps.onSelection) deps.onSelection(prev, next, o);
    }
    // The view of "On the map" (todo B680.1; user, 25 November 2026: "Zoomstufe gewählt, in der alle Knoten sichtbar sind
    // (alternativ: immer ganze Weltkarte)"; decision of the coordinator: the smallest view with all nodes, the whole map only
    // when they span it): selecting the proof graph on the map moves the view to the box of the node and its partners drawn
    // (neighbourhoodBox of area-pin.js), with a margin, filling FILL_SHARE of the free picture, never at a smaller scale than the whole map
    // (then at that scale with the middle of the box in the middle of the free picture); also after loading the
    // address, once a running animation has ended. Its end gives the view before back, unless the view was changed meanwhile
    // (graphs/CLAUDE.md, Grundsatzentscheidungen). PG: { sig, before, at } of the view set.
    let PG = null;
    const isRec = (t) => !!t && t.kind === "node" && !!t.rec;
    const sameView = (a, b) => !!a && !!b && Math.abs(a.w - b.w) <= 0.01 * b.w && Math.abs(a.x - b.x) <= 0.01 * b.w && Math.abs(a.y - b.y) <= 0.01 * b.w;
    function proofGraphView(prev, next, restoreView) {
      if (isRec(next) && sig(prev) !== sig(next)) {
        const before = PG ? PG.before : api.getView(), want = sig(next);
        let tries = 0;
        const run = () => {
          if (Z.anim && tries++ < 120) { requestAnimationFrame(run); return; }
          if (sig(state.selection) !== want) return;
          const B = deps.neighbourhoodBox ? deps.neighbourhoodBox() : null, all = api.fit();
          // the box of the centres with a margin of an eighth of its size on each side, so that the nodes and their names
          // stay clear of the edge of the free picture
          const mx = Math.max((B ? B.x1 - B.x0 : 0) / 8, 1), my = Math.max((B ? B.y1 - B.y0 : 0) / 8, 1);
          let view = B ? viewOfBox({ x0: B.x0 - mx, y0: B.y0 - my, x1: B.x1 + mx, y1: B.y1 + my }) : null;
          if (!view) return;
          // never smaller than the whole map: at its scale, the middle of the box in the middle of the free picture
          if (all && view.w > all.w) { const k = all.w / view.w, cx = (B.x0 + B.x1) / 2, cy = (B.y0 + B.y1) / 2; view = { x: cx - (cx - view.x) * k, y: cy - (cy - view.y) * k, w: view.w * k, h: view.h * k }; }
          PG = { sig: want, before, at: view };
          animate(view, () => {}, () => {}, 600);
        };
        requestAnimationFrame(run);
        return;
      }
      if (isRec(prev) && !isRec(next) && PG) {
        const back = PG.before, at = PG.at;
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
    // a click (the direction of SEL.defaultDir) or an entry of the context menu (dir, via): another object, direction or kind is selected; the same object and direction
    // again ends the selection when it was made at least UNDO_AFTER ms before, else nothing changes (todo B479, SEL.afterClick).
    // The end waits DOUBLE_WAIT ms: the double click on the object selected (zoomTo) keeps it, without closing and opening
    // its card
    let lastClick = null, lastDown = { x: -1e9, y: -1e9 };
    document.addEventListener("pointerdown", (ev) => { lastDown = { x: ev.clientX, y: ev.clientY }; }, true);
    // lastClick.before: the selection before the clicks of a double click (both clicks of it on the same object keep the one
    // before the first), read by zoomTo (todo B234)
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
    function click(t, o = {}) {
      if (ctrlClick(t)) return;
      t = withDefaultDir(t);
      const now = performance.now(), again = lastClick && now - lastClick.time < 600 && sameObject(lastClick.t, t);
      lastClick = { t, time: now, from: o.from || "map", x: lastDown.x, y: lastDown.y, before: again ? lastClick.before : state.selection };
      if (ending) { if (same(state.selection, t)) return; cancelEnding(); }
      const next = SEL.afterClick(state.selection, t, now - selectedAt);
      if (next === null) ending = setTimeout(() => { ending = 0; unselect(); }, DOUBLE_WAIT);
      else if (next !== state.selection) select(next, o);
    }
    function cancelEnding() { if (ending) { clearTimeout(ending); ending = 0; } }
    // The card opens with the first click of a double click and may then lie under the mouse (a node at the right of the
    // picture), or the first click on a link of the card draws the card anew: the double click that lands on the card enlarges
    // the object of that first click, if it lies where the first click was (Review Focus 1 of the plan)
    document.addEventListener("dblclick", (ev) => {
      const k = ev.target && ev.target.closest && ev.target.closest(".infokarte");
      if (!k || !lastClick || performance.now() - lastClick.time > 600 || Math.hypot(ev.clientX - lastClick.x, ev.clientY - lastClick.y) > 8) return;
      ev.stopPropagation();
      zoomTo(lastClick.t);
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
      hoverAfterRedraw();
    }
    // the selection of before put back without a card (the way back of the areas side by side: the card is restored by the
    // caller, area-multi-areas.js)
    function restore(sel) {
      const prev = shown();
      cancelEnding();
      state.selection = sel ? withDir(sel) : null;
      selectedAt = performance.now();
      state.preview = null;
      syncSelection(prev);
      changed(prev, state.selection);
      api.writeHash();
    }
    // ------------------------------------------------------------ enlarging (double click, path, search)
    // zoomTo: select t (never clears; the landscape keeps the selection), then the view goes to its goal: the goal fills
    // FILL_SHARE of the free picture, the focus moves to the area of the goal (none for a group and the landscape); the object
    // selected and the area in focus are bold in the legend (legendView, todo B246). One entry of the history.
    // o.keep: the selection stays as it is (a step of the path, which belongs to the selected object)
    // The area of the node selected (double click on the area or on its link in the card) keeps the node selected, also when the
    // first click of the double click selected the area (lastClick.before): the node, its arrows and its neighbourhood stay, the
    // other nodes of the area stay hidden until the selection ends (todo B234, SEL.keepsNode)
    function zoomTo(t, o = {}) {
      if (!t) return;
      t = withDefaultDir(t);
      cancelEnding();
      // every enlargement ends the areas side by side without the way back, then enlarges as on the map (todo B102, plan
      // decision 13)
      if (deps.endMulti) deps.endMulti();
      // a running animation stops; the inside of an area just entered appears at once (todo B295, R3)
      stopAnimation();
      const before = lastClick && performance.now() - lastClick.time < 600 && sameObject(lastClick.t, t) ? lastClick.before : state.selection;
      const kept = SEL.keepsNode(before, t, info);
      if (kept) { if (!SEL.same(state.selection, before)) select(before); }
      else if (t.kind !== "landscape" && !o.keep && !sameObject(state.selection, t)) select(t);
      const g = SEL.goal(t, info);
      if (!g) return;
      api.tip.hidden = true;
      // the legend first (legendView, todo B246: the object selected is the target): the entries it opens decide its width and
      // so the free picture the goal is fitted into
      state.zoomGoal = g.kind === "landscape" ? null : g;
      api.syncLegend();
      // a node (not the node kept by its area) in the middle of the free picture at the one zoom NODE_ZOOM (todo B510)
      const view = g.kind === "landscape" ? api.home() : (t.kind === "node" && !kept && nodeView(t.key)) || viewOfBox(boxOf(g));
      if (!view) return;
      const subs = SEL.subareasAfter(t, g, Z.folder, Z.subs !== false, !!state.subregions);
      if (g.focus && g.focus !== Z.folder) enterArea(g.focus, false, false, view);
      else if (!g.focus && Z.folder) { zoomOut(false); animate(view, () => {}, () => {}, 600); }
      else animate(view, () => {}, () => {}, 600);
      if (g.focus && subs !== (Z.subs !== false)) { setSubareas(subs); api.writeHash(); }
      // the focus on the subarea of the goal, or none (todo B535): one transition for every way (double click on a region, a
      // hexagon or a row of the legend, a step of the path, a hit of the search, a link of the card)
      if (deps.setFocusSub) deps.setFocusSub(g.focus && g.focus === Z.folder && g.focusSub != null ? g.focusSub : null);
      // with the node kept the area entered is the area in focus, bold as such; no goal of its own besides (as after loading
      // the address, which has no goal)
      state.zoomGoal = g.kind === "landscape" || kept ? null : g;
      api.syncLegend();
      if (drawPath) drawPath();
    }
    // A name of the trail of the card (todo B278; user, 13 November 2026: "Rücksprung auf erste Karte zentriert und skaliert nicht
    // mehr den Ausgangssatz (Knoten und Pfeile)"): the object is selected and its card opens with the
    // trail o.trail as a link of the card opens it, then the view goes to it: for a node the box of its goal (its subarea, as an
    // enlargement) joined with the centres of the node and its partners drawn (neighbourhoodBox of area-pin.js), so that the
    // node, its arrows and its partners are seen; for a subarea, area or group its box. The box fills FILL_SHARE of the free
    // picture; the focus stays. One entry of the history.
    function returnTo(t, o = {}) {
      if (!t) return;
      if (deps.multiKeeps && !deps.multiKeeps(t) && deps.endMulti) deps.endMulti();
      // a running animation stops; the inside of an area just entered appears at once (todo B295, R3)
      stopAnimation();
      select(t, o);
      const g = SEL.goal(t, info);
      let B = g && g.kind !== "landscape" ? boxOf(g) : null;
      const N = t.kind === "node" && deps.neighbourhoodBox ? deps.neighbourhoodBox() : null;
      if (N) B = B ? { x0: Math.min(B.x0, N.x0), y0: Math.min(B.y0, N.y0), x1: Math.max(B.x1, N.x1), y1: Math.max(B.y1, N.y1) } : N;
      const view = B && B.x1 > B.x0 && B.y1 > B.y0 ? viewOfBox(B) : null;
      if (!view) return;
      animate(view, () => {}, () => {}, 600);
    }
    // Entering an area by the user (double click, path, search, zoomTo, a link to an area): focusOn of area-focus.js; the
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
    return { selected, previewed, shown, hovered, selClass, select, unselect, click, preview, clearPreview, hoverEnter, hoverLeave, redraw, restore, zoomTo, returnTo, enterArea, showProof, boxOf, viewOfBox, revealSelected, info };
  } };
})();
