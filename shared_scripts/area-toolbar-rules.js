// Rules of the settings of the picture and of the filters of the toolbar of graphs/areas.html as pure transitions (todo B341, finding
// R4 of the review B295, steps 1 to 3; guideline R1 of graphs/CLAUDE.md). No DOM: the file also loads in Node
// (tests/test-toolbar-rules.js). The pattern is that of area-show-rules.js: every control of the settings and every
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
//                        setFontSize, setBg, setStyle (todo B490.7), setSubregions (todo B535), setLandscape (todo B993), setSurface,
//                        setMountains and setFitMax (todo B983).
//   PANE_LAYOUT          the one table of the places of the settings in the panels of the tabs "Areas · Entities ·
//                        Relations" (todo B873; the rows are drawn by ROWS of area-toolbar-map.js)
//   Transitions on Z (state of area-zoom.js): setImportance, setDifficulty, setLevels (both at once, for "Clear all" of the
//                        panel Filters, todo B1131), setBring, setAllEdges.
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
  // The places of the settings of the picture (todo B873; user, 2 December 2026: "eigentlich würde ich auf Display ganz
  // verzichten und alles auf die Areas Entities Relations Panels verschieben. Nur das ganz experimentelle soll tief verborgen
  // bleiben"; decisions in reports/B873 2026-12-02 Display aufloesen/brainstorming.md). One entry per panel of the tabs, each a
  // list of sections in order: title null for the rows above the sections, closed: true for a section folded until the reader
  // opens it. Every row of ROWS of area-toolbar-map.js stands in exactly one place (tests/test-display-tabs.js).
  //   areas: the switches of the areas and their regions (todo B820, B833, B839)
  //   nodes: the names of the entities and subareas (todo B833), node size and font size (todo B909; user, 3 December 2026,
  //          S379: "node und font-size nach Entities")
  //   edges: no rows of its own; the pane shows the kinds of edges (a click switches one on and off, todo B985) and "Hide orphans" (area-toolbar-map.js)
  //   experimental: the background, the shape of the borders, the gap, the hexagon cells, the threshold of the bands (in the
  //          matrix: of the cells) and the numbers in the cells of the matrix, a hidden fourth tab that Shift+E shows and
  //          hides (todo B909; user, 3 December 2026, S379: "Beige ... nach Experimental, Experimental erst mal verstecken,
  //          gehört nicht nach Areas"; todo B928; user, 4 December 2026: "Show bands nach Experimental", "Show hexagon cells
  //          nach Experimental"; area-toolbar-map.js), the switch "Lean-checked proofs count as proved" (todo B1010; user,
  //          7 December 2026: "Lean-checked proofs count as proved -> Experimental"), the maximum zoom of the zoom button that
//          fits the highlighted subgraph (todo B983; user, 7 December 2026: "Mit Option auf 5 oder 4")
  //          and, in a section "Filters", the filters Proof status, Number of proofs, Used by, Kind of method and Kind of theory
  //          (todo B759.1.1; their rows are drawn by area-filters.js)
  // In every section the same order: Show labels first, then the size, Show nodes last (user, 19 November 2026)
  const PANE_LAYOUT = {
    // the choice "Style" at the end (todo B1101; user, 10 December 2026: "Style und Towers am Ende!")
    areas: [
      { title: null, rows: ["c-names-areas", "c-lines", "c-borders", "c-subregions", "c-style"] },
    ],
    // the switch "Important statements as mountains" at the end of the tab Entities (todo B1111, S485; user, 10 December 2026:
    // "Statt dessen Important statements as moutains auf dem Panel Entities")
    nodes: [{ title: null, rows: ["c-labels-nodes", "c-size-all", "c-fontsize", "c-mountains"] }],
    edges: [],
    experimental: [{ title: null, rows: ["c-bg", "c-gap", "c-grid", "c-min", "c-numbers", "c-proved", "c-fitmax", "c-surface", "c-hatching"] },
      // the filters taken out of the panel Filters (todo B759.1.1)
      { title: "Filters", rows: ["c-filters"] }],
  };
  const BACKGROUNDS = ["beige", "blue", "white", "black"];
  // the maximum zooms of the zoom button that fits the highlighted subgraph (todo B983, decision 1 a): 6 (NODE_ZOOM of
  // area-selection.js) by default, 5 or 4 by the setting of the tab Experimental
  const FIT_MAX = [6, 5, 4];
  // the switches of the names: field of state → parameter of the address
  const NAME_FIELDS = { names: "names", classNames: "classnames", nodeNames: "nodenames" };

  function initialState(kind) {
    return {
      level: "areas",
      // the threshold of the bands per level; address &min=
      min: { areas: 3, classes: 2 },
      // the one kind of edges chosen (todo B152), exactly one; changed only by chooseEdgeKind; address &uses= when different
      kinds: new Set([kind]),
      // the buttons of the groups of nodes and the marker "edges" of a kind switched on (S1, todo B985), all off by default; address &show=
      show: new Set(),
      // the memory of the actions of graphs/ACTIONS.md (todo B558, area-actions.js): the rows running and the values they set
      // with their values before; null until an address is read (area-actions-run.js, adopt); not in the address, but in
      // every entry of the history
      auto: null,
      // check box "external edges" in focus (todo B143), changed only by setExt; address &ext=1
      ext: false,
      // check box "Hide orphans" of the row Edges (todo B612), changed only by setOrphans of area-show-rules.js and the row
      // orphans of graphs/ACTIONS.md; acts only with a kind of edges switched on; address &orphans=hide
      hideOrphans: false,
      // the one selected object (click rule, todos B189, B192, B193): node, area, subarea or group, a Target of
      // area-selection.js; changed only by the transitions of area-select.js; address node=, sub=, sel=, group=
      selection: null,
      // the object shown provisionally by the mouse over (area-select.js)
      preview: null,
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
      frame: "ellipse",
      // smooth borders and no gap by default (todo B1171; user, 12 December 2026: "Watercolor show borders und smooth borders soll künftiger Default sein!"); changed only by setOrganic, never by choosing a
      // surface (todo B1099; user, 10 December 2026: "Ja, automatisches Umschalten rausnehmen"); address &borders=hex, &gap=
      organic: true, gap: 0,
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
      // the thin borders between groups, areas and subareas, on by default (todo B1171; user, 12 December 2026: "Watercolor show borders und smooth borders soll künftiger Default sein!"); address &lines=0
      lines: true,
      // the style of the picture (todo B490.7): "graph" (default) or "roadmap", the road map view; changed only by setStyle;
      // address &style=roadmap
      style: "graph",
      // the switch "Subareas" of the legend (todo B535): the regions of the subareas of all areas as shades on the whole map;
      // changed only by setSubregions; address &subareas=1
      subregions: false,
      // the switch "Landscape" (todo B993; in the hidden tab "Experimental" since todo B1019, user, 7 December 2026: "Landscape
      // erst mal nach Experimental"): the landscapes of the subareas and the mountains of the important
      // statements; changed only by setLandscape; address &landscape=1
      landscape: false,
      // the surface of the regions in the tab Experimental (todo B1063; user, 8 December 2026, 23:30: "1 A C D, mit Umstellung
      // in Experimental. Landscape bleibt erst mal"): paint, the watercolour washes "wash" (A), "bloom" (C), "glaze" (D) or ""
      // (flat tones); with landscape changed only by setSurface; address &paint=wash|bloom|glaze|flat, &landscape=1. Default the
      // watercolour "glaze" (todo B1171; user, 12 December 2026: "Watercolor show borders und smooth borders soll künftiger Default sein!").
      paint: "glaze",
      // the mountains of the important statements, a switch of its own for every surface (todo B1067; user, 9 December 2026:
      // "Berge immer als Zusatzoption für alle Texturen (inkl. Landscape)"); changed by setMountains and, when the landscape is
      // chosen or left, by setSurface: choosing the landscape turns them on (mountainsAuto), leaving it turns them off again
      // unless they were switched by hand in between (graphs/CLAUDE.md, undo of a coupled setting); address &mountains=1 without
      // the landscape, &mountains=0 with it
      mountains: false,
      mountainsAuto: false,
      // the maximum zoom of the zoom button that fits the highlighted subgraph (todo B983): one of FIT_MAX; changed only by
      // setFitMax; address &fitmax= when not 6
      fitMax: 6,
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
    return { "ohne-namen": !state.names, "ohne-klassennamen": !state.classNames, "ohne-knotennamen": !state.nodeNames, "ohne-grenzen": !state.lines, roadmap: roadmapActive(state, where), "teilgebiete-an": !!state.subregions, "landschaft-an": !!state.landscape || !!state.paint, "aquarell-an": !!state.paint, "schraffur-an": HATCHES.includes(state.paint), "glatte-grenzen": !!state.organic };
  }

  const none = { changed: [] };
  const put = (obj, key, v) => { if (obj[key] === v) return none; obj[key] = v; return { changed: [key] }; };
  const num = (v, key, round) => { const [lo, hi] = RANGES[key], x = clamp(+v || 0, lo, hi); return round ? Math.round(x) : x; };

  // ---- the settings of the picture (fields of state)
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
  // "Node size" and "Font size" kept in the browser across sessions; Reset leaves them, their own small button sets both to 1
  // (todo B1395; user, 17 December 2026: "Node und Font size mit Reset nicht löschen, sondern über Sessions hinweg speichern.
  // Aber ein kleiner Resetknopf neben den Slidern (einer für beide)"). storedSize(field) the value kept or null; keepSizes(state)
  // keeps state.scale and state.fontSize (a value 1 is not kept); an address with scale= or fontsize= goes before the value kept
  const SIZE_KEYS = { scale: "areas-node-size", fontSize: "areas-font-size" };
  function storedSize(field) {
    try { const v = +localStorage.getItem(SIZE_KEYS[field]); return v > 0 ? num(v, field) : null; } catch (e) { return null; }
  }
  function keepSizes(state) {
    for (const f of Object.keys(SIZE_KEYS)) {
      try { if (state[f] === 1) localStorage.removeItem(SIZE_KEYS[f]); else localStorage.setItem(SIZE_KEYS[f], String(state[f])); } catch (e) { /* storage blocked */ }
    }
  }
  function setBg(state, bg) { return put(state, "bg", BACKGROUNDS.includes(bg) ? bg : "beige"); }
  // the style of the picture: only the two styles; another value changes nothing (todo B490.7)
  function setStyle(state, style) { return STYLES.includes(style) ? put(state, "style", style) : none; }

  // the switch "Subareas" of the legend (todo B535)
  function setSubregions(state, on) { return put(state, "subregions", !!on); }
  // the switch "Landscape" of the panel Areas (todo B993)
  function setLandscape(state, on) { return setSurface(state, on ? "landscape" : "flat"); }
  // the surface of the regions (todo B1063): flat tones, three watercolour washes, the landscape (the mountains are a switch of
  // their own since todo B1067; the old key "landscape-flat" of addresses is the landscape without mountains)
  // the freehand hatchings (todo B1064): A ink, B coloured pens, C cross-hatching, D tint and ink, E coloured pencils, F coloured
  // pens with long lines, G coloured in with coloured pencils; painted like the washes (state.paint, hatch-raster.js)
  const HATCHES = ["ink", "pens", "cross", "tint", "pencil", "long", "crayon"];
  const SURFACES = ["flat", "wash", "bloom", "glaze", "landscape"].concat(HATCHES), PAINTS = ["wash", "bloom", "glaze"].concat(HATCHES);
  function surfaceOf(state) { return state.paint ? state.paint : state.landscape ? "landscape" : "flat"; }
  function setSurface(state, key) {
    const flat = key === "landscape-flat", k = flat ? "landscape" : SURFACES.includes(key) ? key : "flat", changed = [];
    const isL = k === "landscape", was = !!state.landscape;
    let m = !!state.mountains, auto = !!state.mountainsAuto;
    // the landscape brings no mountains (todo B1241; user, 14 December 2026: "Landscape ohne Berge!"); mountains turned on with
    // it before (mountainsAuto, older states) go when it is left
    if (flat) { m = false; auto = false; } else if (!isL && was && auto) { m = false; auto = false; }
    [["landscape", isL], ["paint", PAINTS.includes(k) ? k : ""], ["mountains", m], ["mountainsAuto", auto]].forEach(([f, v]) => { if (put(state, f, v).changed.length) changed.push(f); });
    return { changed };
  }
  // the switch "Mountains" (todo B1067): by hand, so leaving the landscape keeps it
  function setMountains(state, on) {
    const changed = [];
    [["mountains", !!on], ["mountainsAuto", false]].forEach(([f, v]) => { if (put(state, f, v).changed.length) changed.push(f); });
    return { changed };
  }
  // the choices of "Style" in the tab Areas (todo B1101; user, 10 December 2026): [surface, name]; the other surfaces stay in
  // the tab Experimental, the landscape too (todo B1243; user, 14 December 2026: "Landschaften wieder rausnehmen")
  const STYLE_SURFACES = [["flat", "Flat"], ["glaze", "Watercolour"], ["pens", "Coloured hatching"], ["tint", "Hatching on tint"]];
  // the mountains from the address (todo B1067): with the landscape on unless &mountains=0 (then as chosen with it), without
  // it only with &mountains=1
  function mountainsFromAddress(state, value) {
    // only with &mountains=1, also with the landscape (todo B1241)
    const m = value === "1", changed = [];
    [["mountains", m], ["mountainsAuto", false]].forEach(([f, v]) => { if (put(state, f, v).changed.length) changed.push(f); });
    return { changed };
  }
  // the maximum zoom of the zoom button that fits the highlighted subgraph (todo B983); another value gives the default 6
  function setFitMax(state, v) { return put(state, "fitMax", FIT_MAX.includes(+v) ? +v : FIT_MAX[0]); }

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
  // setLevels(Z, values): importance and difficulty set at once to values.imp and values.diff ("all" or levels separated by
  // commas; a missing one stays); "Clear all" of the panel Filters gives them back their defaults, AREA_FILTERS.LEVEL_DEFAULTS
  // (todo B1131)
  function setLevels(Z, values) {
    const changed = [];
    ["imp", "diff"].forEach((k) => { if (values && values[k] != null && put(Z, k, String(values[k])).changed.length) changed.push(k); });
    return { changed };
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
  function setBring(Z, on) { return put(Z, "bring", !!on); }
  function setAllEdges(Z, on) { return put(Z, "allEdges", !!on); }

  const api = { RANGES, BACKGROUNDS, FIT_MAX, PANE_LAYOUT, NAME_FIELDS, STYLES, ROADMAP_GROUPING, initialState, classesOf, roadmapActive, setStyle, setSubregions, setLandscape, SURFACES, HATCHES, surfaceOf, setSurface, setMountains, mountainsFromAddress, STYLE_SURFACES, setFitMax, diffRange, diffStep, normKinds, setMin, setNames, setNumbers, setLines, setGrid, setGap, setOrganic, setBySize, setScale, setFontSize, storedSize, keepSizes, setBg, setImportance, setDifficulty, setLevels, setBring, setAllEdges };
  if (typeof window !== "undefined") window.AREA_TOOLBAR_RULES = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
