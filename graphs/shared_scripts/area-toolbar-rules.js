// Rules of the panel "Display" and of the filters of the toolbar of graphs/areas.html as pure transitions (todo B341, finding
// R4 of the review B295, steps 1 to 3; guideline R1 of graphs/CLAUDE.md). No DOM: the file also loads in Node
// (tests/test-toolbar-rules.js). The pattern is that of area-show-rules.js: every control of the panel "Display" and every
// chip of importance and difficulty calls exactly one transition; the toolbar derives picture, controls and address
// from the Result afterwards (applyDisplay of area-toolbar-map.js for the fields of state, applyNodeFilter of
// area-toolbar-zoom-handlers.js for the fields of Z).
//   initialState(kind)   the state of the page (state of area-graph.js) with every field at its default; kind is the kind of
//                        edges chosen at the start
//   classesOf(state, where)   the classes of the <svg> that follow from the state: { class: on }; the page sets exactly
//                        these (syncClasses of area-graph.js), nothing reads a class as state; where as for roadmapActive
//   roadmapActive(state, where)   whether the road map view is drawn (todo B490.7, plan reports/B490 2026-11-17
//                        Kartenansicht/plan.md, task 7): the field style is "roadmap", the layout is Map, and where
//                        ({ grouping, multi, tree }) names the grouping "themes", no areas side by side and no proof tree
//                        (decision E12 of the plan); the field style stays when the view cannot be drawn (case 4)
//   Transitions on state: setMin, setNames, setNumbers, setLines, setGrid, setGap, setOrganic, setBySize, setScale,
//                        setFontSize, setBg, setStyle (todo B490.7), setSubregions (todo B535) and setDisplayTab
//                        (todo B550).
//   DISPLAY_TABS, DISPLAY_TAB_TITLE, DISPLAY_LAYOUT   the tabs of the panel "Display" and the one table of their sections
//                        and rows (todo B550; the rows are drawn by ROWS of area-toolbar-map.js); normDisplayTab(v) → { tab,
//                        unknown } for the address
//   Transitions on Z (state of area-zoom.js): setImportance, setDifficulty, setByImp, setBring,
//                        setAllEdges.
//   diffStep(sel, level) the choice of difficulty after a click on a chip ● (pure; also the facet proofdiff)
//   normKinds(sel, kinds, isStatementKind)   the choice of kinds Z.kinds (parameter kind=) brought into its form, a pure
//                        function (todo B333): statements always pass, only the kinds of concepts are a choice
//   Each returns a Result { changed: [keys] }: the keys of the fields changed, empty when the value stays. Values are brought
//   into their range first (the ranges of the address, area-graph-address.js).
// Loaded before area-toolbar-*.js, area-graph-address.js and area-graph.js (list extra of tests/make-overview.js).
(function () {
  "use strict";
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const RANGES = { min: [1, 20], gap: [0, 40], scale: [0.4, 10], fontSize: [0.5, 2.5] };
  // The tabs of the panel "Display" (todo B550, plan reports/B550 2026-11-19 Display aufraeumen/plan.md, decisions E1 to E12;
  // user, 19 November 2026: "Neben Titel Reiter (wie Areas, Entities, RElations in Legende) Basic | Advanced | Experimental";
  // the second tab "More" for "seldom used", decision E1). Each tab: its sections in order, each with its title (null: rows
  // above the sections) and the ids of its rows; every row of the panel stands in exactly one place (tests/test-display-tabs.js).
  // The title "Areas and subareas" reads "Cells" in the matrix (area-toolbar-map.js).
  const DISPLAY_TABS = ["basic", "more", "experimental"];
  const DISPLAY_TAB_TITLE = { basic: "Basic", more: "More", experimental: "Experimental" };
  // in every section the same order: Show labels first, then the size, Show nodes last (user, 19 November 2026: "show labels
  // immer zuerst, show nodes als letztes")
  // the rows of the pane "Areas" of the tabs on the map (todo B820): drawn by ROWS of area-toolbar-map.js like the rows of the
  // panel "Display", in this order; they stand in no tab of "Display"
  // the threshold of the bands stays in "More" of "Display" (user, 30 November 2026: "Das Display Panel kann viel schmaler sein,
  // wenn die >3 Regel wegfällt, also raus damit nach More")
  const AREAS_PANE_ROWS = ["c-names-areas", "c-areas"];
  // the rows below the buttons of the pane "Nodes" (user, 30 November 2026: "Scale node size gehört zu Nodes")
  const NODES_PANE_ROWS = ["c-bysize"];
  const DISPLAY_LAYOUT = {
    basic: [
      { title: null, rows: ["c-nodecount"] },
      { title: "General", rows: ["c-size-all", "c-fontsize", "c-lines"] },
      { title: "Entities", rows: ["c-labels-nodes", "c-byimp"] },
      // the rows of the areas stand in the panel of the tab "Areas" of the map (todo B820)
      { title: "Subareas", rows: ["c-names-classes"] },
    ],
    // todo B554 (user, 19 November 2026: "„Bands“ versteht man hier nicht. Besser: ► Areas and subareas … ► Borders entfällt
    // als Rubrik // Node size by kind entfällt, steht schon als gemeinsame Node basesize in Basic")
    more: [
      { title: "Areas and subareas", rows: ["c-min", "c-numbers", "c-grid"] },
      { title: "Background", rows: ["c-bg"] },
    ],
    experimental: [
      { title: "Border shape", rows: ["c-borders", "c-gap"] },
    ],
  };
  // the tab of an address: an unknown value gives Basic and is said aloud by the caller
  const normDisplayTab = (v) => (v == null || v === "" ? { tab: "basic", unknown: false } : DISPLAY_TABS.includes(v) ? { tab: v, unknown: false } : { tab: "basic", unknown: true });
  const BACKGROUNDS = ["beige", "blue", "white", "black"];
  // the switches of the names: field of state → parameter of the address
  const NAME_FIELDS = { names: "names", classNames: "classnames", nodeNames: "nodenames" };

  function initialState(kind) {
    return {
      level: "areas",
      // the threshold of the bands per level; address &min=
      min: { areas: 3, classes: 2 },
      // the one kind of edges chosen (todo B152), exactly one; changed only by chooseEdgeKind; address &uses= when different
      kinds: new Set([kind]),
      // the buttons of the groups of nodes and "Show all edges" (S1), all off by default; address &show=
      show: new Set(),
      // the memory of the actions of graphs/ACTIONS.md (todo B558, area-actions.js): the rows running and the values they set
      // with their values before; null until an address is read (area-actions-run.js, adopt); not in the address, but in
      // every entry of the history
      auto: null,
      // check box "external edges" in focus (todo B143), changed only by setExt; address &ext=1
      ext: false,
      // check box "Hide orphans" of the row Edges (todo B612), changed only by setOrphans of area-show-rules.js and the row
      // orphans of graphs/ACTIONS.md; acts only with "Show all edges"; address &orphans=hide
      hideOrphans: false,
      // the arrangement of the subareas or entities shown, or the bipartite diagram (todo B163): null, "circle" or
      // "bipartite", changed only by toggle of area-arrange.js; the circle of the areas is state.layout; address &arrange=
      arrange: null,
      // the tab of the legend (todo B374): "areas", "entities" or "relations", changed only by setLegendTab of
      // area-legend-keys.js; address &legend= when not "areas"
      legendTab: "areas",
      // the one selected object (click rule, todos B189, B192, B193): node, area, subarea or group, a Target of
      // area-selection.js; changed only by the transitions of area-select.js; address node=, sub=, sel=, group=
      selection: null,
      // the object shown provisionally by the mouse over (area-select.js)
      preview: null,
      // the goal of the last enlargement, bold in the legend (area-select.js); not in the address
      zoomGoal: null,
      // the pair of areas selected in the matrix; address &pair=
      pair: null,
      // "e2" (map), "circle" or "matrix"; mix 1 on the map, 0 on the circle, between them during the change
      layout: "e2", mix: 1,
      // the numbers in the cells of the matrix; address &numbers=0
      numbers: true,
      marks: "symbols",
      // the points of the areas by the number of their entities, and their factor; address &size=same, &scale=
      bysize: true, scale: 1,
      // the factor of all names; address &fontsize=
      fontSize: 1,
      // the tab of the panel "Display" (todo B550, decision E10): "basic", "more" or "experimental", changed only by
      // setDisplayTab; address &dtab= when not "basic"
      displayTab: "basic",
      frame: "ellipse",
      // hexagonal borders and no gap by default (user, 7 November 2026); address &borders=organic, &gap=
      organic: false, gap: 0,
      // the hexagonal cells as thin lines; address &grid=1
      grid: false,
      // the colour of the sea; address &bg=
      bg: "beige",
      // the button Areas off: the points of the areas hidden; changed only by the transitions of area-show-rules.js and by
      // fromHash; address areas= (todo B184)
      areasOff: false,
      // the names shown: of the areas, of the subareas, of the entities (one switch per kind of name, user, 7 November 2026);
      // address &names=0, &classnames=0, &nodenames=0
      names: true, classNames: true, nodeNames: true,
      // the thin borders between groups, areas and subareas, off by default (user, 10 November 2026: "show border off by
      // default"); address &lines=1
      lines: false,
      // the style of the picture (todo B490.7): "graph" (default) or "roadmap", the road map view; changed only by setStyle;
      // address &style=roadmap
      style: "graph",
      // the switch "Subareas" of the legend (todo B535): the regions of the subareas of all areas as shades on the whole map;
      // changed only by setSubregions; address &subareas=1
      subregions: false,
    };
  }
  // the styles of the picture (todo B490.7) and the grouping the road map view is made for (decision E12 of the plan)
  const STYLES = ["graph", "roadmap"], ROADMAP_GROUPING = "themes";
  function roadmapActive(state, where) {
    const w = where || {};
    return state.style === "roadmap" && state.layout === "e2" && w.grouping === ROADMAP_GROUPING && !w.multi && !w.tree;
  }
  // the classes of the <svg> that stand for a switch of the state
  function classesOf(state, where) {
    return { "ohne-namen": !state.names, "ohne-klassennamen": !state.classNames, "ohne-knotennamen": !state.nodeNames, "ohne-grenzen": !state.lines, roadmap: roadmapActive(state, where), "teilgebiete-an": !!state.subregions };
  }

  const none = { changed: [] };
  const put = (obj, key, v) => { if (obj[key] === v) return none; obj[key] = v; return { changed: [key] }; };
  const num = (v, key, round) => { const [lo, hi] = RANGES[key], x = clamp(+v || 0, lo, hi); return round ? Math.round(x) : x; };

  // ---- the panel "Display" (fields of state)
  // the threshold of the bands of the level shown
  function setMin(state, v) {
    const x = clamp(Math.round(+v) || 1, RANGES.min[0], RANGES.min[1]);
    if (state.min[state.level] === x) return none;
    state.min[state.level] = x;
    return { changed: ["min"] };
  }
  // which: "names" (areas), "classNames" (subareas) or "nodeNames" (entities)
  function setNames(state, which, on) { return NAME_FIELDS[which] ? put(state, which, !!on) : none; }
  function setNumbers(state, on) { return put(state, "numbers", !!on); }
  function setLines(state, on) { return put(state, "lines", !!on); }
  function setGrid(state, on) { return put(state, "grid", !!on); }
  function setGap(state, v) { return put(state, "gap", num(v, "gap", true)); }
  function setOrganic(state, on) { return put(state, "organic", !!on); }
  function setBySize(state, on) { return put(state, "bysize", !!on); }
  function setScale(state, v) { return put(state, "scale", num(v, "scale")); }
  function setFontSize(state, v) { return put(state, "fontSize", num(v, "fontSize")); }
  // the tab of the panel "Display": only the three tabs; another value changes nothing (todo B550)
  function setDisplayTab(state, tab) { return DISPLAY_TABS.includes(tab) ? put(state, "displayTab", tab) : none; }
  function setBg(state, bg) { return put(state, "bg", BACKGROUNDS.includes(bg) ? bg : "beige"); }
  // the style of the picture: only the two styles; another value changes nothing (todo B490.7)
  function setStyle(state, style) { return STYLES.includes(style) ? put(state, "style", style) : none; }

  // the switch "Subareas" of the legend (todo B535)
  function setSubregions(state, on) { return put(state, "subregions", !!on); }

  // ---- the filters of the nodes (fields of Z)
  const LEVELS = ["1", "2", "3", "4", "5"];
  const chosen = (sel) => (sel === "all" ? LEVELS.slice() : sel === "none" ? [] : String(sel).split(",").filter((l) => LEVELS.includes(l)));
  // Importance is a threshold (user, 7 November 2026: "Abwählen einer Importance wählt auch alle niedrigeren ab"): taking off a
  // level takes off all lower ones, choosing a level chooses all higher ones; at least one level stays chosen
  function setImportance(Z, level) {
    const l = String(level), on = new Set(chosen(Z.imp));
    if (!LEVELS.includes(l)) return none;
    if (on.has(l)) LEVELS.forEach((x) => { if (x <= l) on.delete(x); });
    else LEVELS.forEach((x) => { if (x >= l) on.add(x); });
    if (!on.size) return none;
    return put(Z, "imp", on.size === 5 ? "all" : [...on].sort().join(","));
  }
  // The chips of difficulty choose a range that can be narrowed from both ends (todo B167; user, 10 November 2026:
  // "understandability von zwei seiten setzen. 1 muss erlaubt sein (imp 1 nicht)"). Range lo..hi, click on level l:
  // all chosen → only l; l outside → the range grows to l; l the only one → all again; l an end → it drops out;
  // l inside → l becomes the end on the nearer side (on a tie the lower levels, the easy side since todo B697, drop).
  const diffRange = (lo, hi, l) => {
    if (lo === 1 && hi === 5) return [l, l];
    if (l < lo) return [l, hi];
    if (l > hi) return [lo, l];
    if (lo === hi) return [1, 5];
    if (l === lo) return [lo + 1, hi];
    if (l === hi) return [lo, hi - 1];
    return l - lo <= hi - l ? [l, hi] : [lo, l];
  };
  // diffStep(sel, level): the choice ("all" or levels separated by commas) after a click on a chip by diffRange, null for an
  // invalid level; used by the chips ● of the toolbar (Z.diff) and of the facet "Proof difficulty" of the panel
  // "Filters" (Z.facets.proofdiff, area-filters.js; todo B501.9: "selbe Klick logik")
  function diffStep(sel, level) {
    const l = Number(level), on = chosen(sel).map(Number);
    if (!(l >= 1 && l <= 5)) return null;
    const r = diffRange(on.length ? Math.min(...on) : 1, on.length ? Math.max(...on) : 5, l);
    return r[0] === 1 && r[1] === 5 ? "all" : [1, 2, 3, 4, 5].filter((x) => x >= r[0] && x <= r[1]).join(",");
  }
  function setDifficulty(Z, level) {
    const v = diffStep(Z.diff, level);
    return v == null ? none : put(Z, "diff", v);
  }
  // The choice of the kinds (Z.kinds, address kind=; todo B333, plan part 3, decision 1): the kinds of statements (theorem,
  // conjecture) are no choice any more; whether statements and conjectures show is told by their buttons. sel the choice
  // ("all", "none" or kinds separated by commas), kinds the kinds of the view as [[kind, …]], isStatementKind(kind) true for
  // a kind of statements. A kind not in the view gives "all" (an old address, kind=lemma); the kinds of concepts chosen,
  // all of them "all", else these and every kind of statements of the view in the order of kinds; nothing chosen "none".
  function normKinds(sel, kinds, isStatementKind) {
    if (sel === "all") return "all";
    const present = kinds.map(([k]) => k), picked = !sel || sel === "none" ? [] : String(sel).split(",");
    if (picked.some((k) => !present.includes(k))) return "all";
    const conceptKinds = present.filter((k) => !isStatementKind(k));
    if (conceptKinds.every((k) => picked.includes(k))) return "all";
    const out = present.filter((k) => isStatementKind(k) || picked.includes(k));
    return out.length ? out.join(",") : "none";
  }
  function setByImp(Z, on) { return put(Z, "byImp", !!on); }
  function setBring(Z, on) { return put(Z, "bring", !!on); }
  function setAllEdges(Z, on) { return put(Z, "allEdges", !!on); }

  const api = { RANGES, BACKGROUNDS, DISPLAY_TABS, DISPLAY_TAB_TITLE, DISPLAY_LAYOUT, AREAS_PANE_ROWS, NODES_PANE_ROWS, normDisplayTab, setDisplayTab, NAME_FIELDS, STYLES, ROADMAP_GROUPING, initialState, classesOf, roadmapActive, setStyle, setSubregions, diffRange, diffStep, normKinds, setMin, setNames, setNumbers, setLines, setGrid, setGap, setOrganic, setBySize, setScale, setFontSize, setBg, setImportance, setDifficulty, setByImp, setBring, setAllEdges };
  if (typeof window !== "undefined") window.AREA_TOOLBAR_RULES = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
