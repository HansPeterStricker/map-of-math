// Address of the graph of the areas (graphs/areas.html; todo B164, plan reports/2026-11-10 B164 Umbau area-zoom/plan.md,
// task 28; spec spec.md there, section 4): the kind of edges chosen (edgeKind, kindFromAddress, chooseEdgeKind) and the
// address written and read (writeHash, fromHash). Moved unchanged out of area-graph.js. DEFAULT_EDGE_KIND stands outside
// create and is also a member of window.AREA_GRAPH_ADDRESS, because area-graph.js needs it for its state before it can
// create this module.
//   State: none.
//   deps: see the line const { … } = deps below (objects of fixed identity of area-graph.js, the api of the modules created
//         before, callbacks into area-graph.js and modules created later).
//   api: see the return at the end.
// Loaded before area-graph.js, which creates it (window.AREA_GRAPH_ADDRESS.create).
(function () {
  "use strict";
  // The segments of the kinds of edges: exactly one kind is always chosen (todo B175, user, 11 November 2026: "none MUSS
  // entfallen"); a click on the chosen one does nothing. state.kinds holds exactly one kind, for the map, the area in focus,
  // the circle and the matrix alike (area-zoom.js derives Z.edges from it). Default Statement → Statement ("proof").
  const DEFAULT_EDGE_KIND = "proof";
  // The parameters of an address, "#a=1&b=x" → Map a → "1", b → "x" (todo B295, R1). A value that cannot be decoded (a lone
  // "%" of a cut or hand-written link) stays as written, a parameter without "=" has the value "": before, the first threw
  // URIError in fromHash and left the page empty, the second lost the last letter of its name.
  function parseHash(hash) {
    const dec = (v) => { try { return decodeURIComponent(v); } catch (e) { return v; } };
    return new Map(String(hash || "").replace(/^#/, "").split("&").filter(Boolean).map((p) => { const i = p.indexOf("="); return i < 0 ? [p, ""] : [p.slice(0, i), dec(p.slice(i + 1))]; }));
  }
  // The start view (todo B772.1.3, S1 of the brainstorming: "Startansicht optimieren (schon möglichst viel zeigen)"): an
  // address without anything but the level and the grouping (loading, "Reset") shows the statements, with the default filter
  // of importance (all levels since todo B815, DEFAULT_IMP of area-zoom.js). The same view without any group is written show=none, so that the
  // address keeps standing for the state (R1); every other address without show= shows no group, as before.
  const START_SHOW = ["statements"];
  const isStartLook = (keys) => keys.every((k) => k === "level" || k === "fields");
  window.AREA_GRAPH_ADDRESS = { DEFAULT_EDGE_KIND, START_SHOW, parseHash, create(deps) {
    const { AL, G, MX, TB, USED_KINDS, growCircles, hooks, paintBg, state, svg, syncClasses, update, draw, refresh } = (window.AREA_DEPS || ((d) => d))(deps, "area-graph-address.js");
  const edgeKind = () => [...state.kinds][0] || DEFAULT_EDGE_KIND;
  // the first kind of a list in the order of the chips (older addresses with several kinds: the first chosen holds)
  const firstKind = (list) => USED_KINDS.map((k) => k.key).find((k) => list.includes(k)) || null;
  // the kind of an address: uses=<kind>; older addresses: uses= with several kinds, or only edges= of the area in focus
  // (def, statement, proof, all); medges= is ignored (the method chip is a kind like the others); uses=none and edges=none
  // of older addresses give the default (todo B175)
  function kindFromAddress(q) {
    if (q.has("uses")) return firstKind(q.get("uses").split(",")) || DEFAULT_EDGE_KIND;
    if (q.has("edges")) { const e = q.get("edges"); return (e === "all" ? firstKind(USED_KINDS.map((k) => k.key)) : firstKind(e.split(",").map((x) => (x === "statement" ? "stmt" : x)))) || DEFAULT_EDGE_KIND; }
    return DEFAULT_EDGE_KIND;
  }
  // the one setter of the kind of edges: a segment clicked chooses its kind; the chosen one clicked again does nothing
  // (todo B175: setEdgeKind of area-show-rules.js; the groups of nodes a kind switches are rows of graphs/ACTIONS.md, todo
  // B558; the toolbar derives the rest, applyTransition)
  function chooseEdgeKind(k) {
    if (!USED_KINDS.some((u) => u.key === k)) return;
    TB.applyTransition(window.AREA_SHOW_RULES.setEdgeKind(state, k));
  }
  function writeHash() {
    // while an address is read, its state is only partly set: written once at the end of readHash (todo B399)
    if (reading) return;
    // the actions of graphs/ACTIONS.md, in this one place (todo B558, plan T4): when they put values, the picture follows and
    // the address is written by the call of writeHash at the end of settle; while they put values, nothing is written
    if (hooks.settleActions && hooks.settleActions() !== "none") return;
    const auto = state.auto || null;
    const parts = ["level=" + state.level];
    if (AL && AL.GROUPING !== (AL.DEFAULT_GROUPING || "msc")) parts.push("fields=" + AL.GROUPING);
    if (state.layout === "circle" || state.layout === "matrix") parts.push("layout=" + state.layout);
    if (!state.numbers) parts.push("numbers=0");
    if (!state.names) parts.push("names=0");
    if (!state.classNames) parts.push("classnames=0");
    if (!state.nodeNames) parts.push("nodenames=0");
    if (state.grid) parts.push("grid=1");
    // the thin borders are off by default since 10 November 2026 (user: "show border off by default"); &lines=1 turns them on
    if (state.lines) parts.push("lines=1");
    if (state.bg !== "beige") parts.push("bg=" + state.bg);
    if (state.gap !== 0) parts.push("gap=" + state.gap);
    if (state.organic) parts.push("borders=organic");
    if (!state.bysize) parts.push("size=same");
    if (state.scale !== 1) parts.push("scale=" + state.scale);
    if (state.fontSize !== 1) parts.push("fontsize=" + state.fontSize);
    // the tab of the panel "Display" (todo B550)
    if (state.displayTab && state.displayTab !== "basic") parts.push("dtab=" + state.displayTab);
    // the points of the areas off (button Areas, user, 10 November 2026); on by default, so only the deviation
    // Areas (todo B184): "areas=0" while off as before; "areas=1" while on beside a group that switches it off by default or
    // in focus (todo B226: entering an area switches it off)
    const offByDefault = window.AREA_SHOW_RULES.areasOffByDefault(state.show, hooks.focusFolder && hooks.focusFolder());
    if (state.areasOff) parts.push("areas=0");
    else if (offByDefault) parts.push("areas=1");
    // the kind of edges only when different from the default (todo B152, B175)
    if (edgeKind() !== DEFAULT_EDGE_KIND) parts.push("uses=" + edgeKind());
    // the check box "external edges" (todo B143)
    if (state.ext) parts.push("ext=1");
    // the check box "Hide orphans" (todo B612): with Show all edges on it is on unless switched off (ACTIONS.md, row orphans), so
    // that state is written as orphans=show (todo B725)
    if (state.hideOrphans) parts.push("orphans=hide");
    else if (state.show.has("edges")) parts.push("orphans=show");
    // the tab of the legend (todo B374)
    if (state.legendTab && state.legendTab !== "areas") parts.push("legend=" + state.legendTab);
    // the road map view (todo B490.7)
    if (state.style === "roadmap") parts.push("style=roadmap");
    // the switch "Subareas" of the legend (todo B535)
    if (state.subregions) parts.push("subareas=1");
    if (state.show.size) parts.push("show=" + window.AREA_SHOW_RULES.SHOW_KEYS.filter((k) => state.show.has(k)).join(","));
    // the arrangement Circle or Bipartite (todo B163); the circle of the areas is layout=circle
    if (state.arrange) parts.push("arrange=" + state.arrange);
    if (state.min[state.level] !== (state.level === "areas" ? 3 : 2)) parts.push("min=" + state.min[state.level]);
    if (hooks.hashParts) parts.push(...hooks.hashParts());
    // the selection (click rule, todos B189, B193): the one place of its address, node=, sub=, sel= or group= (area-selection.js)
    if (state.selection) parts.push(...window.AREA_SELECTION.toHash(state.selection));
    else if (state.pair) parts.push("pair=" + encodeURIComponent(state.pair.from + ">" + state.pair.to));
    if (!state.show.size && isStartLook(parts.map((p) => p.split("=")[0]))) parts.push("show=none");
    const h = "#" + parts.join("&");
    // one entry of the history per step of the user (todo B399, T1 to T3): the first change after an input of the user is
    // a new entry; the entry left keeps the view of the moment of the input
    // the memory of the actions goes with every entry (todo B558, plan T6): the new one, or the current one when replaced
    const how = UNDO.decide({ armed, from: location.hash, to: h });
    if (how === "push") {
      try {
        history.replaceState(UNDO.leaving(history.state, viewAtArm), "", location.href);
        history.pushState(UNDO.entered(history.state, auto), "", h);
      } catch (e) { noPush(e); history.replaceState(UNDO.withAuto(history.state, auto), "", h); }
      armed = false;
    } else if (how === "replace" || !UNDO.sameAuto(history.state, auto)) {
      try { history.replaceState(UNDO.withAuto(history.state, auto), "", h); } catch (e) { noPush(e); }
    }
    lastHash = location.hash;
    lastDepth = UNDO.own(history.state) ? history.state.depth : 0;
    syncBack();
  }
  // ------------------------------------------------------------ the button "↶ Back" (todo B399)
  // armed: an input of the user (pointerdown of the left or right button, a key) since the last entry; its view is the view
  // the entry left keeps. The button itself does not arm; the mark goes after a while without a change of the address, so
  // that the end of an animation of an earlier step after a click without effect makes no entry (plan, point 1 of the review)
  const UNDO = window.AREA_UNDO;
  let armed = false, viewAtArm = null, disarmTimer = 0, lastHash = location.hash, lastDepth = 0, lastReset = UNDO.resetEpoch(history.state), warned = false;
  const ARM_MS = 900;
  function arm(ev) {
    if (ev.target && ev.target.closest && ev.target.closest("#c-back")) { armed = false; return; }
    if (ev.type === "pointerdown" && ev.button !== 0 && ev.button !== 2) return;
    armed = true;
    const v = deps.getView && deps.getView();
    viewAtArm = v ? { x: v.x, y: v.y, w: v.w, h: v.h } : null;
    clearTimeout(disarmTimer);
  }
  // the mark lasts ARM_MS after the button or key is released (the delayed click of area-select.js waits 250 ms)
  function release() { clearTimeout(disarmTimer); disarmTimer = setTimeout(() => { armed = false; }, ARM_MS); }
  // a click without a pointerdown before it (a button activated from the keyboard or by a script) arms as well; after a
  // pointerdown the view of the pointerdown stays
  function armClick(ev) { if (!armed) arm(ev); if (armed) release(); }
  window.addEventListener("pointerdown", arm, true);
  window.addEventListener("click", armClick, true);
  window.addEventListener("dblclick", armClick, true);
  window.addEventListener("keydown", arm, true);
  window.addEventListener("pointerup", release, true);
  window.addEventListener("keyup", release, true);
  function noPush(e) { if (!warned) { warned = true; console.warn("history.pushState is not allowed here; the button Back stays disabled", e); } }
  if (!UNDO.own(history.state)) { try { history.replaceState({ b399: 1, depth: 0 }, "", location.href); } catch (e) { noPush(e); } }
  lastDepth = UNDO.own(history.state) ? history.state.depth : 0;
  function syncBack() {
    const b = document.getElementById("c-back");
    if (b) b.disabled = !UNDO.canBack(history.state);
  }
  // "Back": the current view kept in the current entry (for forward in the browser), then one entry back; the rest does
  // hashchange (onHashChange)
  function back() {
    if (!UNDO.canBack(history.state)) return;
    armed = false;
    try { history.replaceState(UNDO.leaving(history.state, deps.getView ? deps.getView() : null), "", location.href); } catch (e) { noPush(e); }
    history.back();
  }
  // A change of the address that the page did not write: the back and forward buttons, "Back", a link or an address typed.
  // The panel "Explore" and the tab of the legend stay as they are (T4); another grouping loads the page again (T6).
  function onHashChange() {
    armed = false;
    // an entry the browser made (a link, an address typed, location.hash set): a step after the entry before it
    if (!UNDO.own(history.state)) { try { history.replaceState(UNDO.entered({ b399: 1, depth: lastDepth, resetEpoch: lastReset }), "", location.href); } catch (e) { noPush(e); } }
    lastDepth = UNDO.own(history.state) ? history.state.depth : 0;
    if (AL && UNDO.reloadNeeded(location.hash, AL.GROUPING, AL.DEFAULT_GROUPING || "msc")) { location.reload(); return; }
    const epoch = UNDO.resetEpoch(history.state), crossedReset = epoch !== lastReset;
    lastReset = epoch;
    const h = crossedReset ? location.hash : UNDO.carry(location.hash, lastHash);
    if (h !== location.hash) history.replaceState(history.state, "", h);
    lastHash = location.hash;
    fromHash({ restore: true, instant: crossedReset, navigation: true, crossedReset });
  }
  // Reset is a history step within the current document. The epoch also separates entries with identical addresses.
  function reset() {
    const grouping = AL && AL.GROUPING !== (AL.DEFAULT_GROUPING || "msc") ? "#fields=" + AL.GROUPING : "";
    const h = location.pathname + location.search + grouping;
    const before = UNDO.leaving(history.state, deps.getView());
    if (hooks.resetPanels) before.resetPanels = hooks.resetPanels();
    const next = { ...UNDO.entered(history.state), resetEpoch: lastReset + 1 };
    try {
      history.replaceState(before, "", location.href);
      history.pushState(next, "", h);
    } catch (e) { noPush(e); history.replaceState({ ...next, depth: before.depth }, "", h); }
    onHashChange();
  }
  function onPopState() { if (location.hash === lastHash && UNDO.resetEpoch(history.state) !== lastReset) onHashChange(); }
  function fromHash(o) {
    const saved = UNDO.own(history.state) && history.state.view ? history.state.view : null;
    const restore = !!saved && (!!(o && o.restore) || !fromHash.done);
    readHash({ ...o, instant: restore || !!(o && o.instant) });
    if (restore && deps.setView) deps.setView(Object.assign({}, saved));
    else if (o && o.instant) deps.setView(deps.home());
    syncBack();
  }
  function readHash(o) {
    reading = true;
    try {
      if (o.navigation && deps.stopAnimation) deps.stopAnimation();
      if (o.crossedReset && hooks.restoreResetPanels) hooks.restoreResetPanels(history.state.resetPanels);
      readParts(o);
    } finally { reading = false; }
    // the memory of the actions of the entry (todo B558, plan T6): kept with it, or none (a link, a bookmark, an address typed):
    // then the rows whose Start holds are running without values kept, and their end puts nothing back
    // the settings the address does not state: orphans= is written in both states while Show all edges is on (todo B725)
    if (hooks.adoptActions) hooks.adoptActions(UNDO.own(history.state) ? history.state.auto : null, parseHash(location.hash).has("orphans") ? [] : ["orphans"]);
    // the address written once, from the whole state read (before todo B399 update() wrote it before the hooks had read their
    // parameters, imp, kind, inner …, and a step back kept the values of before in the address)
    fromHash.done = true;
    writeHash();
  }
  let reading = false;
  function readParts(o) {
    const q = parseHash(location.hash);
    // the level of MSC classes is no longer offered on this page (user, 5 November 2026); #level=classes is ignored
    const level = "areas";
    state.level = level;
    if (AL) {
      state.layout = q.get("layout") === "circle" ? "circle" : q.get("layout") === "matrix" && MX ? "matrix" : "e2"; state.mix = state.layout === "circle" ? 0 : 1;
      state.numbers = q.get("numbers") !== "0";
      // one switch for each kind of name (7 November 2026): groups, areas, classes, entities
      // groupnames=0 of older addresses is ignored (the names of the groups stand only in the legend)
      state.names = q.get("names") !== "0";
      state.classNames = q.get("classnames") !== "0";
      state.nodeNames = q.get("nodenames") !== "0";
      state.grid = q.get("grid") === "1";
      state.lines = q.get("lines") === "1";
      // the style of the picture (todo B490.7): the road map view is made for the grouping "themes" only (decision E12 of the
      // plan); another grouping draws as before and says so, the field stays (case 4 of the plan)
      state.style = q.get("style") === "roadmap" ? "roadmap" : "graph";
      if (state.style === "roadmap" && AL.GROUPING !== window.AREA_TOOLBAR_RULES.ROADMAP_GROUPING) console.warn("address: style=roadmap is drawn only with the grouping " + window.AREA_TOOLBAR_RULES.ROADMAP_GROUPING + ", not " + AL.GROUPING);
      // the switch "Subareas" of the legend (todo B535)
      window.AREA_TOOLBAR_RULES.setSubregions(state, q.get("subareas") === "1");
      // the classes of the <svg> follow the state (syncClasses of area-graph.js; todo B341, R4 step 3)
      syncClasses();
      state.bg = ["blue", "white", "black"].includes(q.get("bg")) ? q.get("bg") : "beige";
      paintBg();
      state.gap = q.has("gap") ? Math.max(0, Math.min(40, Math.round(+q.get("gap")) || 0)) : 0;
      state.organic = q.get("borders") === "organic";
      state.fontSize = Math.max(0.5, Math.min(2.5, +q.get("fontsize") || 1));
      state.kinds = new Set([kindFromAddress(q)]);
      // since 9 November 2026 (todo B148) statements and conjectures are two buttons; "theorems" of older addresses stands
      // for both
      // keys of show= that the page does not know are left out: said aloud (todo B295, R7; "theorems" of older addresses is known)
      const SHOWN = window.AREA_SHOW_RULES.SHOW_KEYS, showParam = q.has("show") ? q.get("show") : isStartLook([...q.keys()]) ? START_SHOW.join(",") : "";
      const strange = showParam.split(",").filter((k) => k && k !== "none" && k !== "theorems" && k !== "proofs" && !SHOWN.includes(k));
      if (strange.length) console.warn("address: unknown keys in show=: " + strange.join(", "));
      // Subareas (show=…,subareas) beside entities only with uses=analogy (todo B494, rule 2; normKinds)
      // an older "proofs" stands for the statements (normShow, todo B589)
      state.show = window.AREA_SHOW_RULES.normKinds(window.AREA_SHOW_RULES.normShow(new Set(showParam.split(",").flatMap((k) => (k === "theorems" ? ["statements", "conjectures"] : [k])).filter((k) => SHOWN.includes(k) || k === "proofs"))), [...state.kinds][0]);
      // Areas: "areas=0" off, "areas=1" on, else off in focus (focus=, older zoom=; todo B226: an address with focus= enters the
      // area as a double click does); always off while a group of entities or Subareas is on (todo B494, rule 5: an older
      // areas=1 beside them is not followed)
      state.ext = q.get("ext") === "1";
      // without orphans= the row orphans of ACTIONS.md is not adopted but begins after reading (AREA_ACTIONS.adopt, unstated;
      // todo B725), so that it remembers the state before
      state.hideOrphans = q.get("orphans") === "hide";
      // the arrangement (todo B163): area-arrange.js takes it back when nothing can be arranged (no edges drawn)
      state.arrange = ["circle", "bipartite"].includes(q.get("arrange")) ? q.get("arrange") : null;
      state.areasOff = window.AREA_SHOW_RULES.kindShown(state.show) || q.get("areas") === "0" || (q.get("areas") !== "1" && window.AREA_SHOW_RULES.areasOffByDefault(state.show, q.has("focus") || q.has("zoom")));
      svg.style.setProperty("--gnf", state.fontSize);
      // the symbols of the subareas follow the factor of the areas (todo B550, area-toolbar-map.js)
      // the size of all nodes, areas and entities alike (one field state.scale and one parameter &scale=, todo B554); an older
      // address with only &nodesize= keeps its value, one with both keeps &scale=
      const marks = "symbols", bysize = q.get("size") !== "same", scale = Math.max(0.4, Math.min(10, +q.get("scale") || +q.get("nodesize") || 1));
      if (marks !== state.marks || bysize !== state.bysize || scale !== state.scale) { Object.assign(state, { marks, bysize, scale }); growCircles(); }
      svg.style.setProperty("--tgs", state.scale);
    }
    state.min[level] = q.has("min") ? Math.max(1, Math.min(20, +q.get("min") || 1)) : 3;
    // the tab of the legend (todo B374); an unknown value gives the tab Areas, said aloud as unknown keys of show=
    const LT = window.AREA_LEGEND_KEYS ? window.AREA_LEGEND_KEYS.normTab(q.get("legend")) : { tab: "areas", unknown: false };
    if (LT.unknown) console.warn("address: unknown value of legend=: " + q.get("legend"));
    state.legendTab = LT.tab;
    // the tab of the panel "Display" (todo B550, decision E10); an unknown value gives Basic, said aloud
    const DT = window.AREA_TOOLBAR_RULES.normDisplayTab(q.get("dtab"));
    if (DT.unknown) console.warn("address: unknown value of dtab=: " + q.get("dtab"));
    state.displayTab = DT.tab;
    // the selection is read by area-zoom.js (hooks.fromHash, AREA_SELECTION.fromHash), which knows the nodes; a pair only
    // without a selection in the address
    const p = q.has("pair") ? q.get("pair").split(">") : null, anySel = ["node", "sub", "sel", "group", "analogy"].some((k) => q.has(k));
    state.pair = !anySel && p && p.length === 2 ? { from: p[0], to: p[1] } : null;
    // the toolbar first: its height decides the size of the picture the map is fitted into (todo B123)
    TB.drawControls();
    draw();
    TB.drawControls();
    update();
    if (hooks.fromHash) hooks.fromHash(q, { instant: !!(o && o.instant) });
  }
    return { edgeKind, chooseEdgeKind, writeHash, fromHash, onHashChange, onPopState, back, reset, syncBack,
      history: () => ({ depth: UNDO.own(history.state) ? history.state.depth : null, canBack: UNDO.canBack(history.state), view: history.state && history.state.view ? history.state.view : null }) };
  } };
})();
