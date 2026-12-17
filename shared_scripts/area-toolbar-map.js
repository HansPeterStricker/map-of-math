// Toolbar of graphs/areas.html, part "map" (todo B150, 9 November 2026: taken out of area-graph.js and area-zoom.js; todo
// B341, finding M2 of the review B295: area-toolbar.js split at its six factories into one file each, the text of the
// factories unchanged). drawControls (the row of the toolbar and the panels of the tabs "Areas · Entities · Relations"
// with the settings of the picture, todo B873), the height of the toolbar (keepPlace), the tab open, the chips of the edges
// on the map, the clicks on the toolbar, and what follows from a transition (applyTransition for area-show-rules.js,
// applyDisplay for area-toolbar-rules.js).
// Interface: window.AREA_TOOLBAR.map(deps); deps is a plain object without getters (todo B164), read once at the start
// through AREA_DEPS, which names a member without a value. The factory runs at the place where its code stood before, so
// that the order of the listeners and of the first drawings is unchanged.
//   called from area-graph.js
//   deps: AL, MX, USED_KINDS, applyView, assignView, getView, chooseEdgeKind, drawLegend, esc, hooks, legend, refresh, resize,
//         paintBg, setGrid, sizes, state, svg, syncClasses, update, paintMatrix, writeHash; getSizeMix, setSizeMix,
//         getSizeAnim, setSizeAnim of area-graph-layout.js
//   returns: controls, drawControls, block, syncEdgeChips, applyTransition, applyDisplay
// Loaded after area-toolbar-common.js (window.AREA_TOOLBAR and the names shared by the parts) and before area-zoom.js and
// area-graph.js, which call the factory (list extra of tests/make-overview.js).
(function () {
  "use strict";
  const { edgeEnds, edgeTip, edgeSymbol, SHOW_RULES, RULES } = window.AREA_TOOLBAR.common;
// ---- map: the toolbar on the map and the panels of its tabs
function map(deps) {
  const { AL, applyView, chooseEdgeKind, drawLegend, esc, hooks, legend, MX, refresh, resize, paintBg, setGrid, sizes, state, svg, syncClasses, update, paintMatrix, getSizeMix, setSizeMix, getSizeAnim, setSizeAnim, USED_KINDS, writeHash, getView, assignView } = (window.AREA_DEPS || ((d) => d))(deps, "area-toolbar-map.js");
  // ------------------------------------------------------------ sidebar: level, kinds, threshold, legend
  const block = (title, items, o = {}) =>
    `<details class="block"${o.closed ? "" : " open"}><summary class="block-titel">${title}</summary><div class="eintraege">${items.join("")}</div></details>`;
  const controls = document.getElementById("controls");
  // Fixed (user, 5 November 2026): frame ellipse 1.7 : 1, one colour per group, symbols, level of areas, without
  // alternative proofs and definitions.
  // the page shows the grouping "By subject (8)"; other groupings rest (todo B573, B574)
  // The ids of the inputs are those of the former toolbar, so that the handlers below change only what they change (todo
  // B106). Controls without effect in a state are not drawn there (data-only with data-collapse).
  // the titles as in the tabs of the legend (todo B851; user, 1 December 2026: "Vereinheitlichen Nodes -> Entities, Edges -> Relations")
  // the tabs "Nodes" and "Edges" (todo B1203; user, 13 December 2026: "Entities -> Nodes , Relations -> Edges")
  const CONTENT_TITLE = { areas: "Areas", nodes: "Nodes", edges: "Edges", experimental: "Experimental" }, CONTENT_KEY = "areas-content-tab";
  // the tab kept in the browser is opened again only on a load without a state in the address or on a reload; a link with a
  // state opens no tab it does not name (todo B1388; user, 17 December 2026: "Das soll nicht sein", option a)
  const keepTab = () => { try { const nav = performance.getEntriesByType("navigation")[0]; return !/[#&]\w+=/.test(location.hash) || (nav && nav.type === "reload"); } catch (e) { return true; } };
  let contentTab = (() => { try { const v = localStorage.getItem(CONTENT_KEY); return keepTab() && ["areas", "nodes", "edges"].includes(v) ? v : null; } catch (e) { return null; } })();
  // the fourth tab "Experimental" (background, shape of the borders, gap, hexagon cells, threshold of the bands; todo B928) is
  // hidden; the key Shift+E (not Ctrl+E, which the browsers take for the search of the address bar) shows it with its panel
  // open, pressing it again hides it (todo B909; user, 3 December 2026, S379: "Experimental erst mal verstecken, gehört nicht
  // nach Areas, evt. irgendwo ein Zahnrad verstecken (als Easteregg)"; decided the same day: no gear, a key). Not in the
  // address and not kept in the browser: every load starts without it.
  let experimentalOn = false;
  function drawControls() {
    const seg = (items) => `<div class="stufen">${items.join("")}</div>`;
    const btn = (attr, val, on, label) => `<button ${attr}="${val}" class="${on ? "an" : ""}">${label}</button>`;
    // every setting of the panels as one row: its name at the left, its control at the right (todo B928; the order on the
    // screen is set by area-graph.css, the name stands in .feld-name)
    const sw = (id, on, label) => `<label class="toggle"><input type="checkbox" id="${id}"${on ? " checked" : ""}><span class="regler"></span><span class="feld-name">${label}</span></label>`;
    const zoomed = !!(hooks.zoomed && hooks.zoomed());
    const mode = zoomed ? "zoom" : state.layout === "matrix" ? "matrix" : state.layout === "circle" ? "circle" : "map";
    // title row: the view (hidden while zoomed, where the path › group › area stands there)
    const h1 = document.querySelector("header.leiste h1"), info = h1 && h1.querySelector(".info");
    // the ⓘ at the right of the toolbar, before "⌂ Overview" (user, 6 November 2026)
    if (info && h1.contains(info)) { const ov = document.querySelector("header.leiste a.uebersicht"); if (ov) { ov.parentNode.insertBefore(info, document.getElementById("local-home-slot") || ov); info.classList.add("info-rechts"); } }
    // the switch "Map | Circle | Matrix" left the title row on 11 November 2026 (todo B185, user: "a propos map circle matrix
    // sofort raus"); Circle and Matrix stay reachable by the address (&layout=circle|matrix)
    // row "Edges" (todo B175, variant B of skizzen/toolbar-b175.html): a short heading, then the segments of the kinds of edges
    // (Concept → Concept, Concept → Statement, Statement → Statement, Method → Statement …), each in the colour of its edges.
    // A click on a segment switches its kind on and shows all its edges at once, a second click switches it off; the start
    // view has none on (todo B985, which removed the button "Show all edges"). A segment shows as chosen only while its kind is
    // switched on (SHOW_RULES.kindOn); one state, state.kinds and "edges" in state.show, changed only by chooseEdgeKind.
    const edgeTipAttrs = (key) => ` data-edge-tip${window.AREA_TIP.rich(edgeTip(key))}`;
    const alpha = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${a})`; };
    // the check box "external edges" is not in the toolbar for now (todo B447; user, 16 November 2026: "external edges kann erst
    // mal entfallen"); the address &ext=1 still acts
    // the switch "Hide orphans" after the kinds of edges (todo B612, B612.3): one transition, setOrphans of area-show-rules.js;
    // disabled and drawn back while no kind of edges is switched on (syncShow of area-toolbar-zoom.js); a switch like every
    // on/off setting of the panels (todo B928)
    // the switch "Show all edges" before it (todo B1056): Z.allEdges of area-zoom.js, on by default, set by the change
    // listener of area-toolbar-zoom-handlers.js; disabled and drawn back like "Hide orphans" (syncShow)
    const allEdges = `<label class="toggle orphans-schalter alledges-schalter${state.show.has("edges") ? "" : " zurueck"}" data-only="map zoom"><input type="checkbox" id="c-alledges" checked${state.show.has("edges") ? "" : " disabled"}><span class="regler"></span><span class="feld-name">Show all edges</span></label>`;
    const orphans = `<label class="toggle orphans-schalter${state.show.has("edges") ? "" : " zurueck"}" data-only="map zoom"><input type="checkbox" id="c-orphans"${state.hideOrphans ? " checked" : ""}${state.show.has("edges") ? "" : " disabled"}><span class="regler"></span><span class="feld-name">Hide orphans</span></label>`;
    const chips = `<span class="etikett" data-only="map zoom">Edges</span>` +
      `<span class="kanten-segmente">` + USED_KINDS.map((k) => `<button class="seg${SHOW_RULES.kindOn(state, k.key) ? " an" : ""}" data-chip="${k.key}" data-ends="${k.key}" aria-label="${esc(k.pair)}" style="--f:${k.color};--f12:${alpha(k.color, 0.13)}"${edgeTipAttrs(k.key)}>${edgeSymbol(edgeEnds(k.key, state))}<span class="seg-name">${esc(k.name)}</span></button>`).join("") + `</span>` + allEdges + orphans;
    // the toolbar in one row (todo B772.1.3, after variant A "Atlas" of the review B772.1.1; user, 30 November 2026: "Variante A
    // von Codex war schon ganz gut", "Umsetzen mit einfacher Möglichkeit des Rollbacks"): title, path and search at the left, at
    // the right the row z0 with the chips of the lists, Timeline, Explore, Filters (area-toolbar-zoom.js moves them here), Back
    // and Reset. The rows "Edges" and "Nodes" stand in the floating panel of the choice of content at the upper right of the map,
    // opened by the tabs "Areas · Entities · Relations" (contentTab below); the three panels also hold the settings of the
    // picture of the former panel "Display" (todo B873), drawn below with the rows of ROWS in the places of PANE_LAYOUT.
    // Back and Forward as two small arrow buttons joined in a group, Reset as a sign, each with the page's tooltip (todo B1262,
    // answer 4 b; user, 15 December 2026)
    const tip = (b, t) => window.AREA_TIP.rich('<div class="edge-tip"><b>' + b + "</b><div>" + t + "</div></div>");
    const RESET_SIGN = `<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3.2 8a4.8 4.8 0 1 0 1.5-3.5M3.2 2.6v2.3h2.3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const head = `<div class="leiste-zeile z0" data-only="map circle matrix zoom" data-collapse="1"><button class="knopf knopf-pfeil" id="c-back" aria-label="Back"${tip("Back", "Undo the last change of the view")}${window.AREA_UNDO && window.AREA_UNDO.canBack(history.state) ? "" : " disabled"}>↶</button><button class="knopf knopf-pfeil" id="c-forward" aria-label="Forward"${tip("Forward", "Redo the change undone by Back")}${window.AREA_UNDO && window.AREA_UNDO.canForward(history.state, window.navigation && typeof window.navigation.entries === "function" ? window.navigation : null, null) ? "" : " disabled"}>↷</button><button class="knopf knopf-pfeil" id="c-reset" aria-label="Reset"${tip("Reset", "Back to the start: the whole map, nothing selected, no filters")}>${RESET_SIGN}</button></div>`;
    const row1 = `<div class="leiste-zeile z1" data-only="map circle matrix zoom" data-collapse="1">${chips}</div><!--edges-->` +
      `<div class="zoom-knotenwahl" id="c-nodes-slot" data-only="map zoom" data-collapse="1"></div><!--nodes-->`;
    const tabBtn = (t, only) => `<button data-inhalt="${t}" role="tab"${only ? ` data-only="${only}" data-collapse="1"` : ""}>${CONTENT_TITLE[t]}</button>`;
    const choice = `<div class="inhalt-wahl" data-only="map circle matrix zoom" data-collapse="1"><div class="reiter-leiste inhalt-reiter" role="tablist">${tabBtn("areas")}${tabBtn("nodes", "map zoom")}${tabBtn("edges")}${tabBtn("experimental")}</div>` +
      `<aside class="inhalt-panel schwebe-karte" id="c-inhalt"><!--areas-->${row1}</aside></div>`;
    // the sections and rows of each panel come from the one table PANE_LAYOUT of area-toolbar-rules.js (todo B873); each row is
    // drawn by ROWS below with the states it acts in (data-only), a section shows where one of its rows acts. The sections are
    // collapsible like every section of the panels (window.PANEL_UI of area-filters.js; todo B428)
    const sec = (id, h, inner, only, closed) => window.PANEL_UI.section(id, h, inner, { closed, attrs: only ? ` data-only="${only}" data-collapse="1"` : "" });
    const zl = (x, only) => `<div class="zeile"${only ? ` data-only="${only}" data-collapse="1"` : ""}>${x}</div>`;
    // a slider with its value at the right; step 1 shows whole numbers (the gap), else one decimal
    const slider = (id, label, min, max, v, step = 0.1) => `<label class="feld"><span class="feld-name">${label}</span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}"><b class="feld-wert" id="${id}-wert">${step === 1 ? v : (+v).toFixed(1)}</b></label>`;
    // a field or a choice with its name at the left; a choice of buttons in a div (a label would pass a click on the name
    // to its first button)
    const field = (label, control, tag = "label") => `<${tag} class="feld"><span class="feld-name">${label}</span>${control}</${tag}>`;
    const minWord = state.layout === "matrix" ? "cell" : "band";
    const nodeSize = hooks.nodeSize ? hooks.nodeSize() : 1;
    const R = window.AREA_TOOLBAR_RULES;
    // one row per id of PANE_LAYOUT: the states it acts in and its html ("" when it has nothing to show here)
    const row = (only, html) => ({ only, html });
    // the hint under "Hatching" when the browser draws without its graphics card (todo B1068): a grey line, shown by syncLandscape
    const glHint = () => `<div class="gl-hinweis"${glHintOn() ? "" : " hidden"}>Graphics acceleration is off in this browser, so this surface is drawn as a slower picture. Chrome: chrome://settings/system</div>`;
    const ROWS = {
      // the choice "Style" at the end of the tab Areas (todo B1101; user, 10 December 2026): four surfaces of the transition
      // setSurface, the same as the buttons of the tab Experimental (R3); options and state by styleOptions and syncLandscape
      "c-style": () => row("map zoom", zl(field("Style", `<select id="c-style">${styleOptions()}</select>`))),
      // one slider for the points of the areas and the nodes of the entities (decision E4): it sets scale and nodeSize to the
      // same value (area-toolbar-zoom-handlers.js) and shows the value of the entities
      // one small button for both sliders, between their rows at the right, with the sign of Reset (todo B1395): both back to 1
      "c-size-all": () => row("map circle zoom", zl(slider("c-size-all", "Node size", 0.4, 10, nodeSize) +
        `<button type="button" id="c-sizes-reset" class="groessen-reset" aria-label="Reset sizes"${tip("Reset sizes", "Node size and font size back to 1")}${nodeSize === 1 && state.fontSize === 1 ? " disabled" : ""}>${RESET_SIGN.replace('width="15" height="15"', 'width="12" height="12"')}</button>`)),
      "c-fontsize": () => row("map circle zoom", zl(slider("c-fontsize", "Font size", 0.5, 2.5, state.fontSize))),
      // thin borders between groups, areas and subareas on or off (user, 7 November 2026; address &lines=1, since &borders= is
      // taken by smooth/hexagonal); only the drawing (class ohne-grenzen); once, in General (decision E2)
      "c-lines": () => row("map zoom", zl(sw("c-lines", state.lines, "Show borders"))),
      // the names of the entities and of the subareas (todo B833: "Show labels subareas WEG, steht jetzt bei Show labels von Nodes")
      "c-labels-nodes": () => row("map zoom", zl(sw("c-labels-nodes", state.nodeNames, "Show labels"))),
      "c-names-areas": () => row("map circle zoom", zl(sw("c-names-areas", state.names, "Show names"))),
      // the regions of the subareas (todo B820, B839): the transition setSubregions, the only switch of the regions
      "c-subregions": () => row("map zoom", zl(sw("c-subregions", state.subregions, "Show subareas"))),
      // the landscapes of the subareas and the mountains of the important statements (todo B993), greyed in the road map view
      // the freehand hatchings (todo B1064): more buttons of the same choice (data-surface), in a row of their own
      "c-hatching": () => row("map zoom", zl(field("Hatching", seg([["ink", "Ink"], ["pens", "Coloured hatching"], ["cross", "Cross-hatching"], ["tint", "Hatching on tint"], ["pencil", "Coloured pencils"], ["long", "Long lines"], ["crayon", "Coloured in"]].map(([k, l]) => btn("data-surface", k, RULES.surfaceOf(state) === k, l))), "div")) + glHint()),
      // the surface of the regions (todo B1063): flat tones, the watercolour washes A, C, D, the landscape; replaces the switch
      // "Landscape"
      // the mountains of the important statements over any surface (todo B1067), in the tab Entities (todo B1111): the transition
      // setMountains
      "c-mountains": () => row("map zoom", zl(sw("c-mountains", !!state.mountains, "Important statements as mountains"))),
      "c-surface": () => row("map zoom", zl(field("Surface", seg([["flat", "Flat"], ["wash", "Washes"], ["bloom", "Wet in wet"], ["glaze", "Watercolour"], ["landscape", "Landscape"]].map(([k, l]) => btn("data-surface", k, RULES.surfaceOf(state) === k, l))), "div"))),
      // what counts as proved (todo B610.11, decision D1 a): the facet proved of area-filters.js through hooks.proved and
      // hooks.setProved of area-zoom.js
      "c-proved": () => row("map zoom", zl(sw("c-proved", !!(hooks.proved && hooks.proved()), "Lean-checked proofs count as proved"))),
      // todo B554: the threshold of the bands between areas and subareas (in the matrix: of its cells), in the hidden tab
      // Experimental (todo B928; user, 4 December 2026: "Show bands nach Experimental"); the name at the left, the number at
      // the right like every setting
      "c-min": () => row("map circle matrix", zl(field(`Minimum edges per ${minWord}`, `<input type="number" id="c-min" min="1" max="20" value="${state.min[state.level]}">`))),
      "c-numbers": () => row("matrix", MX ? zl(sw("c-numbers", state.numbers, "Numbers in cells")) : ""),
      // in the hidden tab Experimental (todo B928; user, 4 December 2026: "Show hexagon cells nach Experimental")
      "c-grid": () => row("map zoom", zl(sw("c-grid", state.grid, "Show hexagon cells"))),
      // background of the picture (user, 7 November 2026: "Auswahl für Farbe des Hintergrunds: Weiss, Schwarz, das aktuelle
      // Blau"), in every layout; light beige the default since todo B812; in the hidden tab Experimental (todo B909)
      "c-bg": () => row("map circle matrix zoom", zl(field("Background", seg([["beige", "Beige"], ["blue", "Blue"], ["white", "White"], ["black", "Black"]].map(([k, l]) => btn("data-bg", k, state.bg === k, l))), "div"))),
      // the shape of the borders, in the hidden tab Experimental (todo B909)
      // the form of the borders as a switch right after "Show borders" (todo B1114; user, 10 December 2026: "areas nach show
      // borders \"smooth borders\""): on smooth, off hexagonal
      "c-borders": () => row("map zoom", zl(sw("c-smooth", state.organic, "Smooth borders"))),
      "c-gap": () => row("map zoom", zl(slider("c-gap", "Gap between regions", 0, 40, state.gap, 1))),
      // the maximum zoom of the zoom button that fits the highlighted subgraph (todo B983; user, 7 December 2026: "Mit Option
      // auf 5 oder 4"), in the hidden tab Experimental
      "c-fitmax": () => row("map zoom", zl(field("Maximum zoom of Fit highlight", seg(RULES.FIT_MAX.map((x) => btn("data-fitmax", x, state.fitMax === x, String(x)))), "div"))),
      // the filters taken out of the panel Filters (todo B759.1.1, decision of the coordinator): Proof status, Number of
      // proofs, Used by, Kind of method, Kind of theory; drawn, set and synced by area-filters.js (experimentalHtml, sync)
      "c-filters": () => row("map circle matrix zoom", window.AREA_FILTERS.experimentalHtml()),
    };
    // ---- end of ROWS (tests/test-display-tabs.js reads the ids above)
    // the rows have no tooltip, they only operate the display (todo B704; user, 24 November 2026: "Nur inhaltliche
    // Erklärungen, keine Bedienhinweise!!")
    // a panel of the tabs: its rows above the sections, then its sections (todo B873)
    const pane = (t) => R.PANE_LAYOUT[t].map((s) => {
      const rows = s.rows.map((id) => ROWS[id]()).filter((r) => r.html);
      if (!rows.length) return "";
      const inner = rows.map((r) => `<div data-only="${r.only}" data-collapse="1">${r.html}</div>`).join("");
      if (!s.title) return inner;
      const only = [...new Set(rows.flatMap((r) => r.only.split(" ")))].join(" ");
      return sec(t + "-" + s.title.toLowerCase(), s.title, inner, only, !!s.closed);
    }).join("");
    // the box of a pane only where it has rows (the pane Relations has none since todo B928)
    const box = (cls, t) => { const x = pane(t); return x ? `<div class="${cls}">${x}</div>` : ""; };
    const areasPane = box("inhalt-gebiete", "areas");
    const nodesPane = box("inhalt-knoten-zeilen", "nodes");
    const edgesPane = box("inhalt-kanten-zeilen", "edges");
    const experimentalPane = box("inhalt-experimentell", "experimental");
    controls.innerHTML = head + choice.replace("<!--areas-->", areasPane + experimentalPane).replace("<!--nodes-->", nodesPane).replace("<!--edges-->", edgesPane);
    syncContentTabs();
    syncLandscape();
    const hd = controls.closest("header");
    if (hooks.afterControls) hooks.afterControls();
    // the state the controls are for: map, circle, matrix or zoom; data-only names one or more of them
    const only = mode;
    // "multi": also while areas stand side by side (todo B102: the check box "external edges")
    const multiOn = !!(hooks.multiFolders && hooks.multiFolders());
    controls.querySelectorAll("[data-only]").forEach((x) => {
      const on = x.dataset.only.split(" ").some((k) => k === only || (k === "multi" && multiOn));
      if (x.dataset.collapse) x.style.display = on ? "" : "none"; else x.style.visibility = on ? "" : "hidden";
    });
    if (!legend.childElementCount) drawLegend();
    legend.classList.toggle("rechts", mode === "matrix");
    legend.hidden = !AL;
    // the height of the toolbar at once (the graph below it and the rings of a zoomed area depend on it)
    if (hd) document.documentElement.style.setProperty("--leiste-h", hd.offsetHeight + "px");
    // the legend and the height of the picture may have changed: the sizes kept are taken again (todo B168, area-sizes.js)
    sizes.invalidate();
    keepPlace();
  }
  // The toolbar is one row (todo B772.1.3), but its height can still change (a path that is cut, a font loaded late), and the
  // picture below it with it. The view is adjusted at once so that every point of the picture keeps its place on the screen (no
  // jump); a change of the window itself is left to the page (it draws again).
  let placeBox = null;
  function keepPlace() {
    // the box without the transform of a gesture of the map (todo B1061)
    const r = window.AREA_GRAPH_VIEW.rest(svg), win = innerWidth + "x" + innerHeight;
    const P = placeBox;
    placeBox = { left: r.left, top: r.top, width: r.width, height: r.height, win };
    if (!P || P.win !== win || !getView() || !r.width || !r.height || !P.width || !P.height) return;
    if (Math.abs(r.top - P.top) < 0.5 && Math.abs(r.height - P.height) < 0.5 && Math.abs(r.width - P.width) < 0.5) return;
    const s = Math.max(getView().w / P.width, getView().h / P.height);
    const cx = getView().x + getView().w / 2 + (r.left + r.width / 2 - (P.left + P.width / 2)) * s, cy = getView().y + getView().h / 2 + (r.top + r.height / 2 - (P.top + P.height / 2)) * s;
    assignView({ x: cx - (r.width * s) / 2, y: cy - (r.height * s) / 2, w: r.width * s, h: r.height * s });
    applyView();
  }
  // the choice of content (todo B772.1.3): the tab open, "areas", "nodes" or "edges" or none, kept in the browser; the three
  // tabs alike (todo B820)
  function syncContentTabs() {
    const p = document.getElementById("c-inhalt");
    if (p) { p.dataset.zeigt = contentTab || ""; p.classList.toggle("offen", !!contentTab); }
    controls.querySelectorAll("button[data-inhalt]").forEach((b) => { b.classList.toggle("an", b.dataset.inhalt === contentTab); if (b.dataset.inhalt === "experimental") b.hidden = !experimentalOn; });
  }
  function setContentTab(t) {
    contentTab = contentTab === t ? null : t;
    // the hidden tab Experimental is not kept (a load starts without it)
    try { localStorage.setItem(CONTENT_KEY, contentTab === "experimental" ? "" : contentTab || ""); } catch (e) { /* storage blocked */ }
    syncContentTabs();
    // the panel chosen last lies on top of Filters, Explore and the card (todo B833)
    const pc = document.getElementById("c-inhalt");
    if (contentTab && pc) window.PANEL_UI.front(pc); else window.PANEL_UI.restack();
  }
  // the panel of a tab open and on top, never closed (a click on the line "Edges" opens "Relations"; todo B1007, decision 7 a)
  function openContentTab(t) {
    if (contentTab !== t) setContentTab(t);
    else { const pc = document.getElementById("c-inhalt"); if (pc) window.PANEL_UI.front(pc); }
  }
  // the tab open (null: none) and setting it exactly, for Reset and its Back (area-graph.js, hooks.resetPanels)
  const contentTabNow = () => contentTab;
  function setContentTabTo(t) { if (contentTab !== (t || null)) setContentTab(t || contentTab); }
  controls.addEventListener("click", onControlClick);
  // Shift+E shows the tab Experimental with its panel open and hides it again (todo B909); not while a text is typed into a
  // field (search, the numbers of the panels, the person of Filters), and not with Ctrl, Alt or Meta
  const typing = (t) => !!t && (t.isContentEditable || /^(TEXTAREA|SELECT)$/.test(t.tagName) || (t.tagName === "INPUT" && !/^(checkbox|radio|range|button|submit|reset|color|file)$/.test(t.type)));
  document.addEventListener("keydown", (ev) => {
    if (!ev.shiftKey || ev.ctrlKey || ev.altKey || ev.metaKey || ev.repeat || ev.code !== "KeyE" || typing(ev.target)) return;
    ev.preventDefault();
    experimentalOn = !experimentalOn;
    if (experimentalOn ? contentTab !== "experimental" : contentTab === "experimental") setContentTab("experimental"); else syncContentTabs();
  });
  // the check box "external edges" (todo B143): one transition, setExt of area-show-rules.js
  // the check box "Show points of the areas" (todo B477): the setter of the button Areas (setShow "areas")
  controls.addEventListener("change", (ev) => {
    if (ev.target.id === "c-ext") applyTransition(SHOW_RULES.setExt(state, ev.target.checked));
    if (ev.target.id === "c-orphans") applyTransition(SHOW_RULES.setOrphans(state, ev.target.checked));
    // the regions of the subareas (todo B820, B839): the transition setSubregions (hooks.setSubregions of area-zoom.js)
    if (ev.target.id === "c-proved" && hooks.setProved) hooks.setProved(ev.target.checked);
    if (ev.target.id === "c-mountains") applyDisplay(RULES.setMountains(state, ev.target.checked));
    // the choice "Style" of the tab Areas (todo B1101)
    if (ev.target.id === "c-style") applyDisplay(RULES.setSurface(state, ev.target.value));
    if (ev.target.id === "c-subregions") { if (hooks.setSubregions) hooks.setSubregions(ev.target.checked); else applyDisplay(RULES.setSubregions(state, ev.target.checked)); }
  });
  // the segments of the edges after a change of the kind or of "edges" (chooseEdgeKind of area-graph-address.js): the one
  // switched on is chosen (todo B985)
  function syncEdgeChips() {
    controls.querySelectorAll("button[data-chip]").forEach((x) => x.classList.toggle("an", SHOW_RULES.kindOn(state, x.dataset.chip)));
  }
  // after one setter of area-show-rules.js (a button of a group, a segment of the kinds of edges) or the
  // values an action set (area-actions-run.js, todo B558): the buttons, the picture (syncShow and the nodes through
  // hooks.onShow with the keys changed; hooks.onEdgeKind when the kind changed), the bands and the address follow from the
  // state (R1, R8; todo B175); r.on and r.off are the groups an action switched, with the yellow ring (feedback)
  function applyTransition(r) {
    if (!r || !r.changed.length) return r;
    // the settings of the picture an action set (the switch "Subarea regions" of the legend, "Show labels" of the subareas;
    // todos B551, B552): what follows from them as after their own controls, first, so that the nodes and names drawn below
    // see them
    const disp = r.changed.filter((k) => window.AREA_ACTIONS_RUN.DISPLAY.includes(k));
    if (disp.length) {
      applyDisplay({ changed: disp });
      const cb = controls.querySelector("#c-labels-nodes");
      if (cb) cb.checked = !!state.nodeNames;
      const cn = controls.querySelector("#c-names-areas");
      if (cn) cn.checked = !!state.names;
    }
    const keys = r.changed.filter((k) => k !== "uses" && k !== "ext" && !disp.includes(k));
    if (r.changed.includes("uses") || r.changed.includes("edges")) syncEdgeChips();
    if ((r.changed.includes("uses") || r.changed.includes("ext")) && hooks.onEdgeKind) hooks.onEdgeKind();
    if (keys.length && hooks.onShow) hooks.onShow(keys);
    else if (hooks.syncShow) hooks.syncShow();
    refresh({ bands: true });
    writeHash();
    feedback(r);
    return r;
  }
  // Feedback without text (todo B175, spec section 4; todo B558, plan F3 A: at every action, the tooltip names no reason): a
  // button an action switched pulses (a yellow ring twice, about 1 s; class puls for 2.2 s); the nodes switched on fade in
  // with their edges (hooks.fadeIn of area-zoom.js)
  const PULSE_MS = 2200;
  function pulse(keys) {
    keys.forEach((k) => {
      const b = controls.querySelector(k === "areas" ? "button[data-areas]" : `button[data-show="${k}"]`);
      if (!b) return;
      b.classList.remove("puls");
      void b.offsetWidth; // the animation starts again on a second pulse
      b.classList.add("puls");
      clearTimeout(b.pulsTimer);
      b.pulsTimer = setTimeout(() => { b.classList.remove("puls"); }, PULSE_MS);
    });
  }
  function feedback(r) {
    const on = r.on || [], off = r.off || [];
    if (on.length) {
      pulse(on);
      if (hooks.fadeIn) hooks.fadeIn(on);
    }
    if (off.length) pulse(off);
  }
  // whether an open card, Explore or Filters lies over the pane pc (overlapping boxes, higher z-index)
  function coveredPane(pc) {
    const P = pc.getBoundingClientRect(), z = (el) => +getComputedStyle(el.closest(".inhalt-wahl") || el).zIndex || 0, zp = z(pc);
    if (!P.width || !P.height) return false;
    return [...document.querySelectorAll(".infokarte, .explore-panel, .filter-panel")].some((el) => {
      if (el.hidden || getComputedStyle(el).display === "none") return false;
      const R = el.getBoundingClientRect();
      return R.width > 0 && R.left < P.right && R.right > P.left && R.top < P.bottom && R.bottom > P.top && z(el) > zp;
    });
  }
  function onControlClick(ev) {
    const ct = ev.target.closest("button[data-inhalt]");
    // the tab of the open pane: it closes the pane; only when Filters, Explore or the card really lies over the pane (their
    // boxes overlap and theirs is higher) it brings the pane on top first (todo B833, rule L7 of STYLEGUIDE.md: the element
    // chosen last lies on top). Until todo B1255 the class vorn alone decided, so a pane beside the card or after a load
    // took two clicks to close (user, 14 December 2026: "muss man zweimal klicken")
    if (ct) {
      const pc = document.getElementById("c-inhalt");
      if (ct.dataset.inhalt === contentTab && pc && coveredPane(pc)) { window.PANEL_UI.front(pc); return; }
      setContentTab(ct.dataset.inhalt);
      return;
    }
    // the buttons of the groups (Areas, Subareas, Concepts, Statements, Methods, Theories, Conjectures): one setter each (setShow of area-show-rules.js); what they switch besides are rows of graphs/ACTIONS.md (todo B558)
    const ab = ev.target.closest("button[data-areas]");
    if (ab) { applyTransition(SHOW_RULES.setShow(state, "areas", !!state.areasOff)); return; }
    const sb = ev.target.closest("button[data-show]");
    if (sb) {
      if (sb.disabled) return;
      applyTransition(SHOW_RULES.setShow(state, sb.dataset.show, !state.show.has(sb.dataset.show)));
      return;
    }
    // Reset (todo B129, user, 6 November 2026: "URL leeren einfach per [Reset]-Knopf für alles"): the address is emptied
    // and the page loaded again, so that view, area, theorem, layout, kinds of edges, sizes, borders, gap and names are at
    // their defaults; the grouping stays (it is a choice of the map, not of a view). It is a step: a new entry of the
    // history, so that "↶ Back" returns to the state before (todo B399, T6).
    // "↶ Back" (todo B399; user, 16 November 2026: "einen Zurückknopf anbieten, der alles rückgängig macht"): one entry of
    // the history back, with its view (back of area-graph-address.js)
    if (ev.target.closest("#c-back")) { ev.target.closest("#c-back").blur(); hooks.back(); return; }
    // "Forward ↷" (todo B1009)
    if (ev.target.closest("#c-forward")) { ev.target.closest("#c-forward").blur(); hooks.forward(); return; }
    if (ev.target.closest("#c-reset")) { hooks.reset(); return; }
    // a chip of a kind of edges, on the map, in the area in focus, in the circle and in the matrix alike (todo B152)
    const ch = ev.target.closest("button[data-chip]");
    if (ch) { chooseEdgeKind(ch.dataset.chip); return; }
    const bgb = ev.target.closest("button[data-bg]");
    if (bgb) { applyDisplay(RULES.setBg(state, bgb.dataset.bg)); return; }
    const su = ev.target.closest("button[data-surface]");
    if (su) { if (su.disabled) return; applyDisplay(RULES.setSurface(state, su.dataset.surface)); return; }
    const fm = ev.target.closest("button[data-fitmax]");
    if (fm) { applyDisplay(RULES.setFitMax(state, fm.dataset.fitmax)); return; }
  }
  // After one transition of area-toolbar-rules.js (a setting of the picture in the panels of the tabs): what follows from each field changed,
  // in one place (todo B341, finding R4 of the review B295; R1). Until then every listener decided itself whether to call
  // writeHash, refresh, resize or applyView. also: fields whose consequences are drawn although the value stayed (the change
  // event of a slider after its input events, which have set the value already).
  const DISPLAY_EFFECTS = {
    min: () => refresh({ bands: true }),
    // the names are placed again
    names: () => { syncClasses(); writeHash(); applyView(); },
    classNames: () => { syncClasses(); writeHash(); applyView(); },
    nodeNames: () => { syncClasses(); writeHash(); applyView(); },
    numbers: () => { paintMatrix(); writeHash(); },
    // "Show borders": in the road map view also the borders of the subareas, drawn by the layer of the subareas (todo B667)
    // a hatching draws the borders itself (todo B1064): its pictures are made again
    lines: () => { syncClasses(); writeHash(); if (hooks.onSubregions) hooks.onSubregions(); if (RULES.HATCHES.includes(state.paint) && hooks.onLandscape) hooks.onLandscape(); },
    grid: () => { setGrid(); if (hooks.afterRefresh) hooks.afterRefresh({ grid: true }); update(); },
    gap: () => refresh({ sectors: true, points: true }),
    organic: () => {
      const sm = controls.querySelector("#c-smooth");
      if (sm) sm.checked = !!state.organic;
      refresh({ sectors: true, points: true });
    },
    bysize: () => {
      // on the map the points grow or shrink in an animation of 0.5 s (user, 5 November 2026); the places stay
      if (!(state.level === "areas" && AL && state.mix === 1)) { resize(); return; }
      cancelAnimationFrame(getSizeAnim());
      const from = getSizeMix() != null ? getSizeMix() : state.bysize ? 0 : 1, to = state.bysize ? 1 : 0, t0 = performance.now();
      const step = (now) => {
        const a = Math.max(0, Math.min(1, (now - t0) / 500)), e = a < 0.5 ? 2 * a * a : 1 - 2 * (1 - a) * (1 - a);
        setSizeMix(from + (to - from) * e);
        if (a < 1) { refresh({ points: true }); setSizeAnim(requestAnimationFrame(step)); } else { setSizeMix(null); resize(); }
      };
      setSizeAnim(requestAnimationFrame(step));
    },
    // the symbols of the subareas follow the factor of the areas (user, 19 November 2026: "Node size bezieht sich auf alle
    // Knoten: Area und subarea smbole und nodes"): the CSS variable --tgs at .tg-form
    scale: () => { svg.style.setProperty("--tgs", state.scale); resize(); },
    // size of all names (user, 6 November 2026: "Slider vergrößert/verkleinert alle Schriften gleicher Art"): only the CSS
    // variable changes, the places stay
    fontSize: () => { svg.style.setProperty("--gnf", state.fontSize); writeHash(); },
    // the style of the picture (todo B490.7): the class of the svg, the address, then the layers of the road map view and the
    // nodes (hooks.onStyle of area-zoom.js)
    style: () => { syncClasses(); writeHash(); if (hooks.onStyle) hooks.onStyle(); syncLandscape(); },
    // the switch "Subarea regions" of the legend (todo B535): the class of the svg, the address, then the regions of the subareas on
    // the map, the legend and the small world map (hooks.onSubregions of area-zoom.js)
    // and the hexagons of the subareas follow "Show subareas" (subareaNodesShown, syncShow; todo B1082)
    subregions: () => { syncClasses(); writeHash(); if (hooks.onSubregions) hooks.onSubregions(); if (hooks.syncShow) hooks.syncShow(); /* with "Areas or subareas" the switch chooses between the bands of the areas and of the subareas (todo B1185) */ refresh({ bands: true }); const cb = controls.querySelector("#c-subregions"); if (cb) cb.checked = !!state.subregions; },
    // the switch "Landscape" (todo B993): the class of the svg, the address, then the layers (hooks.onLandscape of area-zoom.js)
    landscape: () => { syncClasses(); writeHash(); if (hooks.onLandscape) hooks.onLandscape(); syncLandscape(); },
    // the watercolour washes and the mountains (todo B1063): the same layers as the landscape
    paint: () => DISPLAY_EFFECTS.landscape(),
    mountains: () => DISPLAY_EFFECTS.landscape(),
    // whether the mountains came with the landscape (todo B1067): only the address
    mountainsAuto: () => writeHash(),
    bg: () => { paintBg(); controls.querySelectorAll("button[data-bg]").forEach((x) => x.classList.toggle("an", x.dataset.bg === state.bg)); writeHash(); },
    // the maximum zoom of the button that fits the highlighted subgraph (todo B983): only the buttons and the address
    fitMax: () => { controls.querySelectorAll("button[data-fitmax]").forEach((x) => x.classList.toggle("an", +x.dataset.fitmax === state.fitMax)); writeHash(); },
  };
  // the buttons of the surface show the state and are greyed in the road map view, which has its own ground (todos B993, B1063)
  // the hint on software rendering (todo B1068, plan E5): only for the surfaces WebGL draws and only when the browser renders
  // without its graphics card (without WebGL 2 at all the reader can switch nothing on, so no hint)
  function glHintOn() {
    const R2 = window.SURFACE_GL_RULES, G = window.AREA_SURFACE_GL;
    return !!(R2 && G && R2.usesGl(state.paint || "") && G.probe().status === "software");
  }
  // the options of the choice "Style" (todo B1101): a surface of the tab Experimental only shows as a last entry
  // "Other (Experimental)", chosen and not selectable, so that the choice never names a surface that is not drawn
  function styleOptions() {
    const k = RULES.surfaceOf(state), own = RULES.STYLE_SURFACES.some(([s]) => s === k);
    return RULES.STYLE_SURFACES.map(([s, l]) => `<option value="${s}"${s === k ? " selected" : ""}>${l}</option>`).join("") +
      (own ? "" : `<option value="" selected disabled>Other (Experimental)</option>`);
  }
  function syncLandscape() {
    const k = RULES.surfaceOf(state), off = !!(hooks.roadmapOn && hooks.roadmapOn());
    const hint = controls.querySelector(".gl-hinweis");
    if (hint) hint.hidden = !glHintOn();
    controls.querySelectorAll("button[data-surface]").forEach((b) => { b.classList.toggle("an", b.dataset.surface === k); b.disabled = off; });
    const mo = controls.querySelector("#c-mountains");
    if (mo) { mo.checked = !!state.mountains; mo.disabled = off; }
    // the choice "Style" of the tab Areas (todo B1101), greyed like the rest
    const st = controls.querySelector("#c-style");
    if (st) { st.innerHTML = styleOptions(); st.disabled = off; }
  }
  function applyDisplay(r, also) {
    const keys = r.changed.concat((also || []).filter((k) => !r.changed.includes(k)));
    keys.forEach((k) => DISPLAY_EFFECTS[k]());
    return r;
  }
  return { controls, drawControls, block, syncEdgeChips, applyTransition, applyDisplay, syncLandscape, openContentTab, contentTabNow, setContentTabTo };
}
  window.AREA_TOOLBAR.map = map;
})();
