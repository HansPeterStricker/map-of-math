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
  // The segments of the kinds of edges: state.kinds holds the kinds switched on in the order chosen, at least one (todo B175;
  // several at once since todo B1392, decision 3 a): the lines between nodes of the map and of the area in focus show all of
  // them (area-zoom.js derives Z.edges), the bands, the circle and the matrix the first (edgeKind). Default Statement → Statement
  // ("proof"). Whether its edges are drawn is "edges" in state.show (address show=…,edges): a click on a segment switches its
  // kind on, a click on the kind switched on switches it off (todo B985, which removed the button "Show all edges").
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
  // The address of another state of the map (todo B996, links that open that state in a new tab, area-new-tab.js): the address
  // now with the parameters of drop and those named in parts taken out and parts added at the end. The parts come from the
  // writers of their parameters (AREA_SELECTION.toHash, hashParts of the proof window, of the multiple selection, of a path),
  // so that no address is put together by hand. KEYS: the parameters of what a target replaces, each written by one writer:
  // the selection (AREA_SELECTION.toHash), the card (proof=, lean= of area-zoom.js), the window of the proof graph
  // (AREA_PROOF_WINDOW_RULES.hashParts), the area in focus (focus=, fsub=, subs=; zoom= of older addresses).
  const KEYS = {
    selection: ["node", "ndir", "sub", "dir", "sel", "group", "bands", "via", "recursive", "rproof", "analogy", "pair"],
    card: ["proof", "lean"],
    window: ["theorem", "proofs", "rec", "unfold", "fold", "sections", "chosen", "compare", "steps", "step", "hold", "max", "mini"],
    focus: ["focus", "zoom", "fsub", "subs"],
  };
  function targetHash(hash, drop, parts) {
    const out = new Set((drop || []).concat((parts || []).map((p) => p.split("=")[0])));
    const kept = String(hash || "").replace(/^#/, "").split("&").filter((p) => p && !out.has(p.split("=")[0]));
    return "#" + kept.concat(parts || []).join("&");
  }
  window.AREA_GRAPH_ADDRESS = { DEFAULT_EDGE_KIND, START_SHOW, KEYS, parseHash, targetHash, create(deps) {
    const { AL, G, MX, TB, USED_KINDS, growCircles, hooks, paintBg, state, svg, syncClasses, update, draw, refresh } = (window.AREA_DEPS || ((d) => d))(deps, "area-graph-address.js");
  const edgeKind = () => [...state.kinds][0] || DEFAULT_EDGE_KIND;
  // the first kind of a list in the order of the chips (older addresses with several kinds: the first chosen holds)
  const firstKind = (list) => USED_KINDS.map((k) => k.key).find((k) => list.includes(k)) || null;
  // the kinds of an address: uses=<kind>,<kind>… in the order chosen (todo B1392); older addresses: only edges= of the area in focus
  // (def, statement, proof, all); medges= is ignored (the method chip is a kind like the others); uses=none and edges=none
  // of older addresses give the default (todo B175)
  function kindsFromAddress(q) {
    if (q.has("uses")) { const known = USED_KINDS.map((k) => k.key), ks = [...new Set(q.get("uses").split(",").filter((k) => known.includes(k)))]; return ks.length ? ks : [DEFAULT_EDGE_KIND]; }
    return [kindFromAddress(q)];
  }
  function kindFromAddress(q) {
    if (q.has("uses")) return firstKind(q.get("uses").split(",")) || DEFAULT_EDGE_KIND;
    if (q.has("edges")) { const e = q.get("edges"); return (e === "all" ? firstKind(USED_KINDS.map((k) => k.key)) : firstKind(e.split(",").map((x) => (x === "statement" ? "stmt" : x)))) || DEFAULT_EDGE_KIND; }
    return DEFAULT_EDGE_KIND;
  }
  // the one setter of the kind of edges: a segment clicked chooses its kind and switches all its edges on, the kind switched
  // on clicked again switches it off (todo B985: toggleEdgeKind of area-show-rules.js; the groups of nodes a kind switches are
  // rows of graphs/ACTIONS.md, todo B558; the toolbar derives the rest, applyTransition)
  function chooseEdgeKind(k) {
    if (!USED_KINDS.some((u) => u.key === k)) return;
    TB.applyTransition(window.AREA_SHOW_RULES.toggleEdgeKind(state, k));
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
    // the thin borders, smooth borders and the watercolour are the default (todo B1171): written where they differ
    if (!state.lines) parts.push("lines=0");
    if (state.bg !== "beige") parts.push("bg=" + state.bg);
    if (state.gap !== 0) parts.push("gap=" + state.gap);
    if (!state.organic) parts.push("borders=hex");
    if (!state.bysize) parts.push("size=same");
    if (state.scale !== 1) parts.push("scale=" + state.scale);
    if (state.fontSize !== 1) parts.push("fontsize=" + state.fontSize);
    // the points of the areas off (button Areas, user, 10 November 2026); on by default, so only the deviation
    // Areas (todo B184): "areas=0" while off as before; "areas=1" while on beside a group that switches it off by default or
    // in focus (todo B226: entering an area switches it off)
    const offByDefault = window.AREA_SHOW_RULES.areasOffByDefault(state.show, hooks.focusFolder && hooks.focusFolder());
    if (state.areasOff) parts.push("areas=0");
    else if (offByDefault) parts.push("areas=1");
    // the kind of edges only when different from the default (todo B152, B175)
    const ks = [...state.kinds];
    if (ks.length > 1 || edgeKind() !== DEFAULT_EDGE_KIND) parts.push("uses=" + (ks.length ? ks.join(",") : edgeKind()));
    // the check box "external edges" (todo B143)
    if (state.ext) parts.push("ext=1");
    // the check box "Hide orphans" (todo B612): with a kind of edges on it is on unless switched off (ACTIONS.md, row orphans), so
    // that state is written as orphans=show (todo B725)
    if (state.hideOrphans) parts.push("orphans=hide");
    else if (state.show.has("edges")) parts.push("orphans=show");
    // the tab of the legend (todo B374)
    // the road map view (todo B490.7)
    if (state.style === "roadmap") parts.push("style=roadmap");
    // the switch "Subareas" of the legend (todo B535)
    if (state.subregions) parts.push("subareas=1");
    // the switch "Landscape" of the panel Areas (todo B993)
    if (state.landscape) parts.push("landscape=1");
    // the mountains (todo B1067): written where they differ from what the surface brings
    // only when on, also with the landscape (todo B1241: the landscape brings no mountains)
    if (state.mountains) parts.push("mountains=1");
    if (state.paint ? state.paint !== "glaze" : !state.landscape) parts.push("paint=" + (state.paint || "flat"));
    // the maximum zoom of the zoom button that fits the highlighted subgraph (todo B983)
    if (state.fitMax !== window.AREA_TOOLBAR_RULES.FIT_MAX[0]) parts.push("fitmax=" + state.fitMax);
    if (state.show.size) parts.push("show=" + window.AREA_SHOW_RULES.SHOW_KEYS.filter((k) => state.show.has(k)).join(","));
    if (state.min[state.level] !== (state.level === "areas" ? 3 : 2)) parts.push("min=" + state.min[state.level]);
    if (hooks.hashParts) parts.push(...hooks.hashParts());
    // the selection (click rule, todos B189, B193): the one place of its address, node=, sub=, sel= or group= (area-selection.js)
    if (state.selection) parts.push(...window.AREA_SELECTION.toHash(state.selection));
    else if (state.pair) parts.push("pair=" + encodeURIComponent(state.pair.from + ">" + state.pair.to));
    if (!state.show.size && isStartLook(parts.map((p) => p.split("=")[0]))) parts.push("show=none");
    // the view chosen by the reader (todo B1219): last, so that it does not change the start look
    const at = atOf();
    if (at) parts.push("at=" + at);
    const h = "#" + parts.join("&");
    // one entry of the history per step of the user (todo B399, T1 to T3): the first change after an input of the user is
    // a new entry; the entry left keeps the view of the moment of the input
    // the memory of the actions goes with every entry (todo B558, plan T6): the new one, or the current one when replaced
    const how = UNDO.decide({ armed, from: location.hash, to: h });
    if (how === "push") {
      try {
        history.replaceState(UNDO.leaving(history.state, viewAtArm), "", location.href);
        history.pushState(UNDO.entered(history.state, auto), "", h);
        noteTip();
      } catch (e) { noPush(e); history.replaceState(UNDO.withAuto(history.state, auto), "", h); }
      armed = false;
    } else if (how === "replace" || !UNDO.sameAuto(history.state, auto)) {
      try { history.replaceState(UNDO.withAuto(history.state, auto), "", h); } catch (e) { noPush(e); }
    }
    lastHash = location.hash;
    lastDepth = UNDO.own(history.state) ? history.state.depth : 0;
    syncBack();
  }
  // ------------------------------------------------------------ the buttons "↶ Back" (todo B399) and "Forward ↷" (todo B1009)
  // armed: an input of the user (pointerdown of the left or right button, a key) since the last entry; its view is the view
  // the entry left keeps. The button itself does not arm; the mark goes after a while without a change of the address, so
  // that the end of an animation of an earlier step after a click without effect makes no entry (plan, point 1 of the review)
  const UNDO = window.AREA_UNDO;
  let armed = false, viewAtArm = null, disarmTimer = 0, lastHash = location.hash, lastDepth = 0, lastReset = UNDO.resetEpoch(history.state), warned = false;
  const ARM_MS = 900;
  function arm(ev) {
    if (ev.target && ev.target.closest && ev.target.closest("#c-back, #c-forward")) { armed = false; return; }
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
  // the depth of the last entry of the current branch, for "Forward" where the browser has no Navigation API (todo B1009);
  // kept in sessionStorage so that it survives a reload; every new entry sets it
  const TIP_KEY = "area-history-tip", NAV = window.navigation && typeof window.navigation.entries === "function" ? window.navigation : null;
  let tip = null;
  try { const t = parseInt(sessionStorage.getItem(TIP_KEY), 10); if (Number.isInteger(t)) tip = t; } catch (e) { /* no storage */ }
  function noteTip() {
    tip = UNDO.own(history.state) ? history.state.depth : 0;
    try { sessionStorage.setItem(TIP_KEY, String(tip)); } catch (e) { /* no storage */ }
  }
  if (!NAV && !Number.isInteger(tip)) noteTip();
  // both buttons: "↶ Back" with an own entry before the current one, "Forward ↷" with one after it
  function syncBack() {
    const b = document.getElementById("c-back"), f = document.getElementById("c-forward");
    if (b) b.disabled = !UNDO.canBack(history.state);
    if (f) f.disabled = !UNDO.canForward(history.state, NAV, tip);
  }
  if (NAV) NAV.addEventListener("currententrychange", () => syncBack());
  // "Back": the current view kept in the current entry (for forward in the browser), then one entry back; the rest does
  // hashchange (onHashChange)
  function back() {
    if (!UNDO.canBack(history.state)) return;
    armed = false;
    try { history.replaceState(UNDO.leaving(history.state, deps.getView ? deps.getView() : null), "", location.href); } catch (e) { noPush(e); }
    history.back();
  }
  // "Forward" (todo B1009): as "Back", one entry forward; the rest does hashchange (onHashChange)
  function forward() {
    if (!UNDO.canForward(history.state, NAV, tip)) return;
    armed = false;
    try { history.replaceState(UNDO.leaving(history.state, deps.getView ? deps.getView() : null), "", location.href); } catch (e) { noPush(e); }
    history.forward();
  }
  // A change of the address that the page did not write: the back and forward buttons, "Back", a link or an address typed.
  // The panel "Explore" and the tab of the legend stay as they are (T4); another grouping loads the page again (T6).
  function onHashChange() {
    if (staging) { hashMissed = true; return; }
    armed = false;
    // an entry the browser made (a link, an address typed, location.hash set): a step after the entry before it
    if (!UNDO.own(history.state)) { try { history.replaceState(UNDO.entered({ b399: 1, depth: lastDepth, resetEpoch: lastReset }), "", location.href); noteTip(); } catch (e) { noPush(e); } }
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
    // the sizes of the info card and the panels (todo B850, area-panel-size.js)
    if (window.AREA_PANEL_SIZE) window.AREA_PANEL_SIZE.reset();
    // the panels outside the address close as after Ctrl+F5 (user, 12 December 2026: "Reset schließt auch alle Panel: exakt
    // selbe Ansicht wie nach Strg-F5"): the reading panel of an original
    if (window.AREA_READING) window.AREA_READING.close();
    // every search field of the page is empty again, its list of hits closed, as after Ctrl+F5 (todo B1335; user, 16 December
    // 2026: "Reset muss Suchfelder leeren!"): the search of the bar and the fields of the panels (a person under Filters)
    document.querySelectorAll('input[type="search"]').forEach((x) => { if (document.activeElement === x) x.blur(); x.value = ""; });
    document.querySelectorAll(".sw-liste, .fp-vorschlaege").forEach((l) => { l.hidden = true; });
    // the page chooses the view again: no at= (todo B1219)
    if (deps.setOwnView) deps.setOwnView(false);
    const next = { ...UNDO.entered(history.state), resetEpoch: lastReset + 1 };
    try {
      history.replaceState(before, "", location.href);
      history.pushState(next, "", h);
    } catch (e) { noPush(e); history.replaceState({ ...next, depth: before.depth }, "", h); }
    noteTip();
    onHashChange();
  }
  function onPopState() { if (location.hash === lastHash && UNDO.resetEpoch(history.state) !== lastReset) onHashChange(); syncBack(); }
  // o.staged (the first load only, todo B1061): the drawing after the state is read runs in several tasks (readParts), the
  // rest of reading follows the last of them and then o.done; a change of the address meanwhile is read after it (onHashChange)
  let staging = false, hashMissed = false;
  // The view in the address (todo B1219; user, 13 December 2026: "xy-versatz und Zoomstufe in die URL?"): at=<x>,<y>,<z>, the
  // centre relative to the whole map (home: its centre 0,0, its height 1) and the zoom as a multiple of the whole map, so that
  // the same link shows the same place in every window; written only while the reader chose the view (wheel, drag, zoom
  // buttons; ownView of area-graph-view.js), read before every other view of the address
  const r4 = (x) => String(Math.round(x * 10000) / 10000);
  function atOf() {
    if (!deps.ownView || !deps.ownView()) return "";
    const v = deps.getView && deps.getView(), H = deps.home && deps.home();
    if (!v || !H || !(v.h > 0) || !(H.h > 0)) return "";
    const at = [(v.x + v.w / 2 - (H.x + H.w / 2)) / H.h, (v.y + v.h / 2 - (H.y + H.h / 2)) / H.h, H.h / v.h].map(r4).join(",");
    // the whole map is the view the page chooses itself
    return at === "0,0,1" ? "" : at;
  }
  function viewOfAt(text) {
    const [x, y, z] = String(text || "").split(",").map(Number), H = deps.home && deps.home();
    if (!H || ![x, y, z].every(Number.isFinite) || !(z > 0)) return null;
    const w = H.w / z, h = H.h / z, cx = H.x + H.w / 2 + x * H.h, cy = H.y + H.h / 2 + y * H.h;
    return { x: cx - w / 2, y: cy - h / 2, w, h };
  }
  function fromHash(o) {
    const saved = UNDO.own(history.state) && history.state.view ? history.state.view : null;
    const restore = !!saved && (!!(o && o.restore) || !fromHash.done);
    // at= read before the address is written again while it is read (which drops it until the view is the reader's)
    const atText = parseHash(location.hash).get("at");
    const rest = () => {
      const atView = viewOfAt(atText);
      if (restore && deps.setView) deps.setView(Object.assign({}, saved));
      else if (atView && deps.setView) deps.setView(atView);
      else if (o && o.instant) deps.setView(deps.home());
      if (deps.setOwnView) deps.setOwnView(!!atView);
      // the address dropped at= while it was read: written again with the view of the link
      if (atView) writeHash();
      syncBack();
    };
    if (!(o && o.staged)) { readHash({ ...o, instant: restore || !!(o && o.instant) }); rest(); return; }
    staging = true;
    readHash({ ...o, instant: restore || !!(o && o.instant) }, () => {
      rest();
      staging = false;
      if (o.done) o.done();
      if (hashMissed) { hashMissed = false; onHashChange(); }
    });
  }
  function readHash(o, then) {
    reading = true;
    let later = false;
    try {
      if (o.navigation && deps.stopAnimation) deps.stopAnimation();
      if (o.crossedReset && hooks.restoreResetPanels) hooks.restoreResetPanels(history.state.resetPanels);
      later = readParts(o, () => { reading = false; afterRead(); if (then) then(); });
    } finally { if (!later) reading = false; }
    if (!later) afterRead();
  }
  function afterRead() {
    // the memory of the actions of the entry (todo B558, plan T6): kept with it, or none (a link, a bookmark, an address typed):
    // then the rows whose Start holds are running without values kept, and their end puts nothing back
    // the settings the address does not state: orphans= is written in both states while a kind of edges is on (todo B725, B985)
    if (hooks.adoptActions) hooks.adoptActions(UNDO.own(history.state) ? history.state.auto : null, parseHash(location.hash).has("orphans") ? [] : ["orphans"]);
    // the address written once, from the whole state read (before todo B399 update() wrote it before the hooks had read their
    // parameters, imp, kind, inner …, and a step back kept the values of before in the address)
    fromHash.done = true;
    writeHash();
  }
  let reading = false;
  // returns true when the drawing goes on in later tasks (o.staged), which call done at the end
  function readParts(o, done) {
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
      state.lines = q.get("lines") !== "0";
      // the style of the picture (todo B490.7): the road map view is made for the grouping "themes" only (decision E12 of the
      // plan); another grouping draws as before and says so, the field stays (case 4 of the plan)
      state.style = q.get("style") === "roadmap" ? "roadmap" : "graph";
      if (state.style === "roadmap" && AL.GROUPING !== window.AREA_TOOLBAR_RULES.ROADMAP_GROUPING) console.warn("address: style=roadmap is drawn only with the grouping " + window.AREA_TOOLBAR_RULES.ROADMAP_GROUPING + ", not " + AL.GROUPING);
      // the switch "Subareas" of the legend (todo B535)
      window.AREA_TOOLBAR_RULES.setSubregions(state, q.get("subareas") === "1");
      // the surface of the regions (todo B1063): a watercolour wash or hatching, else the landscape, else flat; then the mountains
      // (todo B1067)
      const paint = q.get("paint"), TR = window.AREA_TOOLBAR_RULES;
      // without paint= and landscape= the watercolour "glaze" (todo B1171); paint=flat the flat tones
      TR.setSurface(state, TR.SURFACES.includes(paint) && !paint.startsWith("landscape") && paint !== "flat" ? paint : q.get("landscape") === "1" ? "landscape" : paint === "flat" ? "flat" : "glaze");
      TR.mountainsFromAddress(state, q.get("mountains"));
      // landmarks=buildings of older addresses (todo B1088, buildings taken out with B1111) is ignored
      window.AREA_TOOLBAR_RULES.setFitMax(state, q.get("fitmax"));
      // the classes of the <svg> follow the state (syncClasses of area-graph.js; todo B341, R4 step 3)
      syncClasses();
      state.bg = ["blue", "white", "black"].includes(q.get("bg")) ? q.get("bg") : "beige";
      paintBg();
      state.gap = q.has("gap") ? Math.max(0, Math.min(40, Math.round(+q.get("gap")) || 0)) : 0;
      state.organic = q.get("borders") !== "hex";
      // without fontsize= the size kept in the browser (todo B1395)
      state.fontSize = Math.max(0.5, Math.min(2.5, +q.get("fontsize") || window.AREA_TOOLBAR_RULES.storedSize("fontSize") || 1));
      state.kinds = new Set(kindsFromAddress(q));
      state.kindAdded = {};
      // since 9 November 2026 (todo B148) statements and conjectures are two buttons; "theorems" of older addresses stands
      // for both
      // keys of show= that the page does not know are left out: said aloud (todo B295, R7; "theorems" of older addresses is known)
      const SHOWN = window.AREA_SHOW_RULES.SHOW_KEYS, showParam = q.has("show") ? q.get("show") : isStartLook([...q.keys()]) ? START_SHOW.join(",") : "";
      const strange = showParam.split(",").filter((k) => k && k !== "none" && k !== "theorems" && !SHOWN.includes(k));
      if (strange.length) console.warn("address: unknown keys in show=: " + strange.join(", "));
      // Subareas (show=…,subareas) beside entities only with uses=analogy (todo B494, rule 2; normKinds)
      state.show = window.AREA_SHOW_RULES.normKinds(new Set(showParam.split(",").flatMap((k) => (k === "theorems" ? ["statements", "conjectures"] : [k])).filter((k) => SHOWN.includes(k))), [...state.kinds][0]);
      // Areas: "areas=0" off, "areas=1" on, else off in focus (focus=, older zoom=; todo B226: an address with focus= enters the
      // area as a double click does); always off while a group of entities or Subareas is on (todo B494, rule 5: an older
      // areas=1 beside them is not followed)
      state.ext = q.get("ext") === "1";
      // without orphans= the row orphans of ACTIONS.md is not adopted but begins after reading (AREA_ACTIONS.adopt, unstated;
      // todo B725), so that it remembers the state before
      state.hideOrphans = q.get("orphans") === "hide";
      // arrange= of the removed arrangements Circle and Bipartite (todo B938) is ignored; the address is written without it
      state.areasOff = window.AREA_SHOW_RULES.kindShown(state.show) || q.get("areas") === "0" || (q.get("areas") !== "1" && window.AREA_SHOW_RULES.areasOffByDefault(state.show, q.has("focus") || q.has("zoom")));
      svg.style.setProperty("--gnf", state.fontSize);
      // the symbols of the subareas follow the factor of the areas (todo B550, area-toolbar-map.js)
      // the size of all nodes, areas and entities alike (one field state.scale and one parameter &scale=, todo B554); an older
      // address with only &nodesize= keeps its value, one with both keeps &scale=
      const marks = "symbols", bysize = q.get("size") !== "same", scale = Math.max(0.4, Math.min(10, +q.get("scale") || +q.get("nodesize") || window.AREA_TOOLBAR_RULES.storedSize("scale") || 1));
      if (marks !== state.marks || bysize !== state.bysize || scale !== state.scale) { Object.assign(state, { marks, bysize, scale }); growCircles(); }
      svg.style.setProperty("--tgs", state.scale);
    }
    state.min[level] = q.has("min") ? Math.max(1, Math.min(20, +q.get("min") || 1)) : 3;
    // legend= of older addresses (the tab of the legend, todo B374) is passed over since todo B1123 (one list without tabs)
    // dtab= of older addresses (the tab of the former panel "Display", todo B550) is passed over since todo B873
    // the selection is read by area-zoom.js (hooks.fromHash, AREA_SELECTION.fromHash), which knows the nodes; a pair only
    // without a selection in the address
    const p = q.has("pair") ? q.get("pair").split(">") : null, anySel = ["node", "sub", "sel", "group", "analogy"].some((k) => q.has(k));
    state.pair = !anySel && p && p.length === 2 ? { from: p[0], to: p[1] } : null;
    // the toolbar first: its height decides the size of the picture the map is fitted into (todo B123)
    if (!o.staged) { TB.drawControls(); draw(); TB.drawControls(); update(); if (hooks.fromHash) hooks.fromHash(q, { instant: !!(o && o.instant) }); return false; }
    // The first load in tasks of its own (todo B1061, third stage: no task of the load over 1 s): what the drawing will need
    // computed first (hooks.prepare), then toolbar and map without the nodes of the map, then the nodes built (their places are
    // left to the reading of the address, which decides them in every case), then the toolbar again and the address. The
    // order of the steps and of reading the address is that of a load at once; the picture at the end is the same.
    const staged = [
      () => { if (hooks.prepare) hooks.prepare(); },
      () => { TB.drawControls(); draw({ later: true }); },
      () => { if (hooks.afterDraw) hooks.afterDraw({ place: false }); },
      () => { TB.drawControls(); update(); },
    ];
    const inTask = (f) => setTimeout(() => { reading = true; try { f(); } finally { reading = false; } }, 0);
    // the address itself in several tasks as well (area-zoom.js fromAddress, o.later); done after its last part
    const address = () => { if (hooks.fromHash) hooks.fromHash(q, { instant: !!(o && o.instant), later: inTask, done }); else done(); };
    const next = (i) => inTask(() => { staged[i](); if (i + 1 < staged.length) next(i + 1); else inTask(address); });
    next(0);
    return true;
  }
    return { edgeKind, chooseEdgeKind, writeHash, fromHash, onHashChange, onPopState, back, forward, reset, syncBack,
      history: () => ({ depth: UNDO.own(history.state) ? history.state.depth : null, canBack: UNDO.canBack(history.state), canForward: UNDO.canForward(history.state, NAV, tip), view: history.state && history.state.view ? history.state.view : null }) };
  } };
})();
