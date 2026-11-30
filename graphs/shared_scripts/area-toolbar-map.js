// Toolbar of graphs/areas.html, part "map" (todo B150, 9 November 2026: taken out of area-graph.js and area-zoom.js; todo
// B341, finding M2 of the review B295: area-toolbar.js split at its six factories into one file each, the text of the
// factories unchanged). drawControls (rows of the toolbar, panel "Display"), the height of the toolbar (keepPlace), the panel open or
// closed, the chips of the edges on the map, the clicks on the toolbar, and what follows from a transition (applyTransition
// for area-show-rules.js, applyDisplay for area-toolbar-rules.js).
// Interface: window.AREA_TOOLBAR.map(deps); deps is a plain object without getters (todo B164), read once at the start
// through AREA_DEPS, which names a member without a value. The factory runs at the place where its code stood before, so
// that the order of the listeners and of the first drawings is unchanged.
//   called from area-graph.js
//   deps: AL, MX, USED_KINDS, applyView, assignView, getView, chooseEdgeKind, drawLegend, esc, hooks, legend, refresh, resize,
//         paintBg, setGrid, sizes, state, svg, syncClasses, update, paintMatrix, writeHash; getSizeMix, setSizeMix,
//         getSizeAnim, setSizeAnim of area-graph-layout.js
//   returns: controls, drawControls, block, syncEdgeChips, applyTransition, applyDisplay, closePanel
// Loaded after area-toolbar-common.js (window.AREA_TOOLBAR and the names shared by the parts) and before area-zoom.js and
// area-graph.js, which call the factory (list extra of tests/make-overview.js).
(function () {
  "use strict";
  const { edgeEnds, edgeTip, edgeSymbol, SHOW_RULES, RULES } = window.AREA_TOOLBAR.common;
// ---- map: the toolbar on the map, panel "Display"
function map(deps) {
  const { AL, applyView, chooseEdgeKind, drawLegend, esc, hooks, legend, MX, refresh, resize, paintBg, setGrid, sizes, state, svg, syncClasses, update, paintMatrix, getSizeMix, setSizeMix, getSizeAnim, setSizeAnim, USED_KINDS, writeHash, getView, assignView } = (window.AREA_DEPS || ((d) => d))(deps, "area-toolbar-map.js");
  // ------------------------------------------------------------ sidebar: level, kinds, threshold, legend
  const block = (title, items, o = {}) =>
    `<details class="block"${o.closed ? "" : " open"}><summary class="block-titel">${title}</summary><div class="eintraege">${items.join("")}</div></details>`;
  const controls = document.getElementById("controls");
  // Fixed (user, 5 November 2026): frame ellipse 1.7 : 1, one colour per group, symbols, level of areas, without
  // alternative proofs and definitions.
  // the choice of the grouping is gone from the panel Display (user, 20 November 2026: "Nein, ganz raus"; todo B573): the
  // page shows "By subject (8)"; other groupings rest (todo B574)
  // Toolbar "B+C" (todo B123, user, 6 November 2026; sketch skizzen/toolbar-mockups.html, report
  // reports/2026-11-06 Toolbar-Mockups/bericht.md); it replaces the three rows EDGES, DISPLAY and LABELS of 5 November 2026.
  // On the map one row: title with ⓘ, "Show uses of" with one coloured chip per kind of edges
  // (each switched on its own, several at once), "Display ⚙" and "⌂ Overview". Everything set seldom stands in the panel
  // "Display" (groups, threshold of the bands, borders, gap, hexagon cells, node size, names), each section with one
  // sentence. Inside an area the path needs the title row; the chips and "Display ⚙" stand in the second row, the nodes
  // (chips per kind, area-zoom.js) below. The window of the proof graph changes nothing here (todo B584). Controls without
  // effect in a state are not drawn there (in Circle: borders, gap, cells; data-only with data-collapse). The ids of the
  // inputs are those of the former toolbar, so that the handlers below change only what they change (todo B106).
  let panelOpen = (() => { try { return localStorage.getItem("areas-display-panel") === "1"; } catch (e) { return false; } })();
  const CONTENT_TITLE = { areas: "Areas", nodes: "Nodes", edges: "Edges" }, CONTENT_KEY = "areas-content-tab";
  let contentTab = (() => { try { const v = localStorage.getItem(CONTENT_KEY); return ["areas", "nodes", "edges"].includes(v) ? v : null; } catch (e) { return null; } })();
  function drawControls() {
    const seg = (items) => `<div class="stufen">${items.join("")}</div>`;
    const btn = (attr, val, on, label) => `<button ${attr}="${val}" class="${on ? "an" : ""}">${label}</button>`;
    const sw = (id, on, label) => `<label class="toggle"><input type="checkbox" id="${id}"${on ? " checked" : ""}><span class="regler"></span>${label}</label>`;
    const zoomed = !!(hooks.zoomed && hooks.zoomed());
    const mode = zoomed ? "zoom" : state.layout === "matrix" ? "matrix" : state.layout === "circle" ? "circle" : "map";
    // title row: the view (hidden while zoomed, where the path › group › area stands there)
    const h1 = document.querySelector("header.leiste h1"), info = h1 && h1.querySelector(".info");
    // the ⓘ at the right of the toolbar, before "⌂ Overview" (user, 6 November 2026)
    if (info && h1.contains(info)) { const ov = document.querySelector("header.leiste a.uebersicht"); if (ov) { ov.parentNode.insertBefore(info, document.getElementById("local-home-slot") || ov); info.classList.add("info-rechts"); } }
    // the switch "Map | Circle | Matrix" left the title row on 11 November 2026 (todo B185, user: "a propos map circle matrix
    // sofort raus"); Circle and Matrix stay reachable by the address (&layout=circle|matrix)
    // row "Edges" (todo B175, variant B of skizzen/toolbar-b175.html): a short heading, the button "Show all edges", then one
    // joined bar of segments with the four kinds of edges (Concept → Concept, Concept → Statement, Statement → Statement,
    // Method → Statement), each in the colour of its edges: not chosen a light ground with the sign in colour, chosen filled
    // with a white sign. Exactly one kind is always chosen (user: "none MUSS entfallen"); one state, state.kinds of
    // area-graph.js, changed only by chooseEdgeKind. "Show all edges" only switches the drawing; the kind chosen stays.
    const edgeTipAttrs = (key) => ` data-edge-tip${window.AREA_TIP.rich(edgeTip(key))}`;
    const showEdges = `<button class="show-knopf${state.show.has("edges") ? " an" : ""}" data-show="edges" data-only="map zoom"${edgeTipAttrs("all")}>Show all edges</button>`;
    const alpha = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${a})`; };
    // the check box "external edges" is not in the toolbar for now (todo B447; user, 16 November 2026: "external edges kann erst
    // mal entfallen"); the address &ext=1 still acts
    // the check box "Hide orphans" after the kinds of edges (todo B612, B612.3): one transition, setOrphans of area-show-rules.js;
    // disabled and drawn back while "Show all edges" is off (syncShow of area-toolbar-zoom.js)
    const orphans = `<label class="kasten ext-kasten orphans-kasten${state.show.has("edges") ? "" : " zurueck"}" data-only="map zoom"><input type="checkbox" id="c-orphans"${state.hideOrphans ? " checked" : ""}${state.show.has("edges") ? "" : " disabled"}> Hide orphans</label>`;
    const chips = `<span class="etikett" data-only="map zoom">Edges</span>` + showEdges +
      `<span class="kanten-segmente">` + USED_KINDS.map((k) => `<button class="seg${state.kinds.has(k.key) ? " an" : ""}" data-chip="${k.key}" data-ends="${k.key}" aria-label="${esc(k.pair)}" style="--f:${k.color};--f12:${alpha(k.color, 0.13)}"${edgeTipAttrs(k.key)}>${edgeSymbol(edgeEnds(k.key, state))}</button>`).join("") + `</span>` + orphans;
    // the toolbar in one row (todo B772.1.3, after variant A "Atlas" of the review B772.1.1; user, 30 November 2026: "Variante A
    // von Codex war schon ganz gut", "Umsetzen mit einfacher Möglichkeit des Rollbacks"): title, path and search at the left, at
    // the right the row z0 with the chips of the lists, Timeline, Explore, Filters (area-toolbar-zoom.js moves them here),
    // Display, Back and Reset. The rows "Edges" and "Nodes" stand in the floating panel of the choice of content at the upper
    // right of the map, opened by the tabs "Areas · Nodes · Edges" (contentTab below); "Areas" holds the settings of the level of
    // the areas (todo B820; user, 30 November 2026: "B815 und Areas wie empfohlen umsetzen"), drawn below with the rows of ROWS.
    const head = `<div class="leiste-zeile z0" data-only="map circle matrix zoom" data-collapse="1"><button class="knopf${panelOpen ? " an" : ""}" id="c-display"><span class="knopf-text">Display</span>${window.TOOLBAR_ICONS.sliders}</button><button class="knopf" id="c-back"${window.AREA_UNDO && window.AREA_UNDO.canBack(history.state) ? "" : " disabled"}>↶ Back</button><button class="knopf" id="c-reset">Reset</button></div>`;
    const row1 = `<div class="leiste-zeile z1" data-only="map circle matrix zoom" data-collapse="1">${chips}</div>` +
      `<div class="zoom-knotenwahl" id="c-nodes-slot" data-only="map zoom" data-collapse="1"></div><!--nodes-->`;
    const tabBtn = (t, only) => `<button data-inhalt="${t}" role="tab"${only ? ` data-only="${only}" data-collapse="1"` : ""}>${CONTENT_TITLE[t]}</button>`;
    const choice = `<div class="inhalt-wahl" data-only="map circle matrix zoom" data-collapse="1"><div class="reiter-leiste inhalt-reiter" role="tablist">${tabBtn("areas")}${tabBtn("nodes", "map zoom")}${tabBtn("edges")}</div>` +
      `<aside class="inhalt-panel schwebe-karte" id="c-inhalt"><!--areas-->${row1}</aside></div>`;
    // the panel "Display" (todo B550, plan reports/B550 2026-11-19 Display aufraeumen/plan.md, decisions E1 to E12; user,
    // 19 November 2026: "Display aufräumen. Neben Titel Reiter … Basic | Advanced | Experimental"): three tabs beside the title
    // in the tab bar of the legend (class reiter-leiste, E11); the sections and rows of each tab come from the one table
    // DISPLAY_LAYOUT of area-toolbar-rules.js, each row is drawn by ROWS below with the states it acts in (data-only). A section
    // shows where one of its rows acts; a tab without a row that acts in this state is greyed, not hidden (E10). The sections
    // are collapsible like every section of the panels (window.PANEL_UI of area-filters.js; todo B428), the explanation of each
    // behind an ⓘ (user, 7 November 2026: "Erklärtexte hinter (i) verstecken um Platz zu schaffen")
    const sec = (h, erkl, inner, only) => window.PANEL_UI.section("display-" + h.toLowerCase().replace(/[^a-z]+/g, "-"), h, inner, { info: esc(erkl), attrs: only ? ` data-only="${only}" data-collapse="1"` : "" });
    const zl = (x, only) => `<div class="zeile"${only ? ` data-only="${only}" data-collapse="1"` : ""}>${x}</div>`;
    // grey explanatory text in its own line below what it explains, without brackets (todo B428)
    const grey = (t) => `<div class="exp-erkl">${t}</div>`;
    const slider = (id, label, min, max, v) => `<label class="feld">${label} <input type="range" id="${id}" min="${min}" max="${max}" step="0.1" value="${v}"> <b id="${id}-wert">${(+v).toFixed(1)}</b></label>`;
    const minWord = state.layout === "matrix" ? "cells" : "bands";
    const nodeSize = hooks.nodeSize ? hooks.nodeSize() : 1, byImp = hooks.byImp ? hooks.byImp() : true;
    const R = window.AREA_TOOLBAR_RULES;
    // one row per id of DISPLAY_LAYOUT: the states it acts in and its html ("" when it has nothing to show here)
    const row = (only, html) => ({ only, html });
    const ROWS = {
      // the box "Shown: n of m …" at the lower left (todo B372, area-node-count.js); at the top of Basic (decision E3)
      "c-nodecount": () => row("map", zl(sw("c-nodecount", !window.AREA_NODE_COUNT || window.AREA_NODE_COUNT.isOn(), "Show counter of visible nodes")) +
        grey("The box at the lower left: “Shown: n of m” nodes that pass the filters.")),
      // one slider for the points of the areas and the nodes of the entities (decision E4): it sets scale and nodeSize to the
      // same value (area-toolbar-zoom-handlers.js) and shows the value of the entities
      "c-size-all": () => row("map circle zoom", zl(slider("c-size-all", "Node size", 0.4, 10, nodeSize))),
      "c-fontsize": () => row("map circle zoom", zl(slider("c-fontsize", "Font size", 0.5, 2.5, state.fontSize))),
      // thin borders between groups, areas and subareas on or off (user, 7 November 2026; address &lines=1, since &borders= is
      // taken by smooth/hexagonal); only the drawing (class ohne-grenzen); once, in General (decision E2)
      "c-lines": () => row("map zoom", zl(sw("c-lines", state.lines, "Show borders"))),
      "c-byimp": () => row("map zoom", zl(`<label class="toggle"><input type="checkbox" id="c-byimp"${byImp ? " checked" : ""}><span class="regler"></span>Scale node size by importance</label>`)),
      "c-labels-nodes": () => row("map zoom", zl(sw("c-labels-nodes", state.nodeNames, "Show labels"))),
      // the points of the areas on or off (todo B477): the setter of the button Areas, setShow "areas"
      "c-areas": () => row("map zoom", zl(sw("c-areas", !state.areasOff, "Show nodes"))),
      "c-names-areas": () => row("map circle zoom", zl(sw("c-names-areas", state.names, "Show labels"))),
      // todo B209 (user, 11 November 2026: "Unter Node size Areas: "Scale by number of entities"")
      "c-bysize": () => row("map circle", zl(`<label class="toggle"><input type="checkbox" id="c-bysize"${state.bysize ? " checked" : ""}><span class="regler"></span>Scale node size by number of entities</label>`)),
      // only inside an area (decision E7)
      // also on the map (user, 19 November 2026: "Display: Rubrik Subareas mit Show labels fehlt", "Rubrik auch auf der Karte zeigen");
      // there the names of the hexagons, as many as have room (todo B552, area-subareas.js); switched on with the button
      // "Subareas" of the row "Nodes" (area-show-rules.js)
      "c-names-classes": () => row("map zoom", zl(sw("c-names-classes", state.classNames, "Show labels"))),
      // todo B554: "Bands between areas and subareas for ≥ n edges"; in the matrix its cells
      // the long caption in a line of its own above "only for ≥ n edges" (user, 20 November 2026: "Bands between areas and
      // subareas for mit Zeilenumbruch", "Show bands ... only for ...", "areas or subareas")
      "c-min": () => row("map circle matrix", zl(minWord === "cells" ? `<label class="feld">Cells for ≥ <input type="number" id="c-min" min="1" max="20" value="${state.min[state.level]}"> edges</label>` : `<label class="feld feld-zweizeilig"><span>Show bands between areas or subareas</span><span class="feld-zeile">only for ≥ <input type="number" id="c-min" min="1" max="20" value="${state.min[state.level]}"> edges</span></label>`)),
      "c-numbers": () => row("matrix", MX ? zl(sw("c-numbers", state.numbers, "Numbers in cells")) : ""),
      "c-grid": () => row("map zoom", zl(sw("c-grid", state.grid, "Show hexagon cells"))),
      // background of the picture (user, 7 November 2026: "Auswahl für Farbe des Hintergrunds: Weiss, Schwarz, das aktuelle
      // Blau"), in every layout; light beige the default since todo B812
      "c-bg": () => row("map circle matrix zoom", zl(seg([["beige", "Beige"], ["blue", "Blue"], ["white", "White"], ["black", "Black"]].map(([k, l]) => btn("data-bg", k, state.bg === k, l))))),
      // grouping and colours: the page reloads ("MSC (7)" greyed, 6.1; todo B467*)
      "c-borders": () => row("map zoom", zl(seg([btn("data-borders", "organic", state.organic, "Smooth"), btn("data-borders", "hex", !state.organic, "Hexagonal")]))),
      "c-gap": () => row("map zoom", zl(`<label class="feld">Gap between regions <input type="range" id="c-gap" min="0" max="40" step="1" value="${state.gap}"> <b id="c-gap-wert">${state.gap}</b></label>`)),
    };
    // ---- end of ROWS (tests/test-display-tabs.js reads the ids above)
    // the explanation of each section behind its ⓘ; General, Entities and Areas have none (user, 19 November 2026: "Info für
    // General, Entities, Areas weg"); the rows have no tooltip, they only operate the display (todo B704; user, 24 November 2026:
    // "Nur inhaltliche Erklärungen, keine Bedienhinweise!!")
    const INFO = {
      "Subareas": "The names of the subareas inside an area and beside their hexagons on the map.",
      "Areas and subareas": minWord === "cells" ? "A cell shows its number only if Y uses X at least this many times." : "A band from X to Y is drawn only if Y uses X at least this many times (single edges of the kind shown).",
      Background: "The colour of the sea around the map, in every layout.",
      Groups: "How the areas are grouped into regions and colours.",
      "Border shape": "The regions of the groups and areas on the map, and of the subareas inside an area: rounded or along the hexagonal cells, and the white gap between them.",
    };
    // a row acts in this state: on the map, in the circle, in the matrix or inside an area
    const acts = (only) => only.split(" ").includes(mode);
    const tabs = R.DISPLAY_TABS.map((t) => {
      const secs = R.DISPLAY_LAYOUT[t].map((s) => ({ s, rows: s.rows.map((id) => ROWS[id]()).filter((r) => r.html) })).filter((x) => x.rows.length);
      const live = secs.some((x) => x.rows.some((r) => acts(r.only)));
      const html = secs.map(({ s, rows }) => {
        const inner = rows.map((r) => `<div data-only="${r.only}" data-collapse="1">${r.html}</div>`).join(""), only = [...new Set(rows.flatMap((r) => r.only.split(" ")))].join(" ");
        const title = s.title === "Areas and subareas" && minWord === "cells" ? "Cells" : s.title;
        return s.title ? sec(title, INFO[s.title] || "", inner, only) : inner;
      }).join("") + (live ? "" : grey("Nothing on this tab acts in this view."));
      return { t, live, html };
    });
    const tab = R.DISPLAY_TABS.includes(state.displayTab) ? state.displayTab : "basic";
    const bar = `<div class="reiter-leiste" role="tablist">${tabs.map(({ t, live }) => `<button data-dtab="${t}" role="tab" class="${[t === tab ? "an" : "", live ? "" : "aus"].filter(Boolean).join(" ")}" aria-selected="${t === tab}">${R.DISPLAY_TAB_TITLE[t]}</button>`).join("")}</div>`;
    const panel = `<aside class="display-panel schwebe-karte${panelOpen ? " offen" : ""}" id="c-panel" data-only="map circle matrix zoom" data-collapse="1"><div class="pkopf schwebe-kopf"><span>Display</span>${bar}<button id="c-panel-close" class="zu-knopf">×</button></div>` +
      `<div class="d-reiter-gitter">${tabs.map(({ t, html }) => `<div class="d-reiter${t === tab ? " aktiv" : ""}" data-dtab-pane="${t}">${html}</div>`).join("")}</div></aside>`;
    // the pane "Areas" (todo B820): the points and names of the areas, their size by number of entities, the threshold of the
    // bands (the rows of ROWS, which therefore stand in no tab of "Display") and the regions of the subareas (the transition
    // setSubregions, as the switch of the legend)
    const areaRows = R.AREAS_PANE_ROWS.map((id) => ROWS[id]()).filter((r) => r.html).map((r) => `<div data-only="${r.only}" data-collapse="1">${r.html}</div>`).join("");
    const areasPane = `<div class="inhalt-gebiete">${areaRows}<div data-only="map zoom" data-collapse="1">${zl(sw("c-subregions", state.subregions, "Subarea regions"))}</div></div>`;
    const paneRows = (ids) => ids.map((id) => ROWS[id]()).filter((r) => r.html).map((r) => `<div data-only="${r.only}" data-collapse="1">${r.html}</div>`).join("");
    const nodesPane = `<div class="inhalt-knoten-zeilen">${paneRows(R.NODES_PANE_ROWS)}</div>`;
    controls.innerHTML = head + choice.replace("<!--areas-->", areasPane).replace("<!--nodes-->", nodesPane) + panel;
    syncContentTabs();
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
    const r = svg.getBoundingClientRect(), win = innerWidth + "x" + innerHeight;
    const P = placeBox;
    placeBox = { left: r.left, top: r.top, width: r.width, height: r.height, win };
    if (!P || P.win !== win || !getView() || !r.width || !r.height || !P.width || !P.height) return;
    if (Math.abs(r.top - P.top) < 0.5 && Math.abs(r.height - P.height) < 0.5 && Math.abs(r.width - P.width) < 0.5) return;
    const s = Math.max(getView().w / P.width, getView().h / P.height);
    const cx = getView().x + getView().w / 2 + (r.left + r.width / 2 - (P.left + P.width / 2)) * s, cy = getView().y + getView().h / 2 + (r.top + r.height / 2 - (P.top + P.height / 2)) * s;
    assignView({ x: cx - (r.width * s) / 2, y: cy - (r.height * s) / 2, w: r.width * s, h: r.height * s });
    applyView();
  }
  // the panel "Display" opens and closes; the choice is kept in the browser
  function setPanel(open) {
    panelOpen = open;
    // the panel "Filters" stays open (todo B453: no panel closes another)
    // the panel and the card take turns (7 November 2026): covered while the panel is open, back when it closes (todo B274)
    try { localStorage.setItem("areas-display-panel", open ? "1" : "0"); } catch (e) { /* storage blocked */ }
    const p = document.getElementById("c-panel"), b = document.getElementById("c-display");
    if (p) p.classList.toggle("offen", open);
    if (b) b.classList.toggle("an", open);
    if (open && p) window.PANEL_UI.front(p); else window.PANEL_UI.restack(); // the panel opened last on top (todo B453)

  }
  // the panel "Display" closed from outside (a step of "↶ Back" or Escape); true when the panel was open
  function closePanel() {
    if (!panelOpen) return false;
    setPanel(false);
    return true;
  }
  // the choice of content (todo B772.1.3): the tab open, "nodes" or "edges" or none, kept in the browser like the panel
  // "Display"; the three tabs alike (todo B820)
  function syncContentTabs() {
    const p = document.getElementById("c-inhalt");
    if (p) { p.dataset.zeigt = contentTab || ""; p.classList.toggle("offen", !!contentTab); }
    controls.querySelectorAll("button[data-inhalt]").forEach((b) => b.classList.toggle("an", b.dataset.inhalt === contentTab));
  }
  function setContentTab(t) {
    contentTab = contentTab === t ? null : t;
    try { localStorage.setItem(CONTENT_KEY, contentTab || ""); } catch (e) { /* storage blocked */ }
    syncContentTabs();
  }
  controls.addEventListener("click", onControlClick);
  // the check box "external edges" (todo B143): one transition, setExt of area-show-rules.js
  // the check box "Show points of the areas" (todo B477): the setter of the button Areas (setShow "areas")
  controls.addEventListener("change", (ev) => {
    if (ev.target.id === "c-ext") applyTransition(SHOW_RULES.setExt(state, ev.target.checked));
    if (ev.target.id === "c-orphans") applyTransition(SHOW_RULES.setOrphans(state, ev.target.checked));
    if (ev.target.id === "c-areas") applyTransition(SHOW_RULES.setShow(state, "areas", ev.target.checked));
    // the regions of the subareas (todo B820): the transition of the switch of the legend (hooks.setSubregions of area-zoom.js)
    if (ev.target.id === "c-subregions") { if (hooks.setSubregions) hooks.setSubregions(ev.target.checked); else applyDisplay(RULES.setSubregions(state, ev.target.checked)); }
  });
  // the segments of the edges after a change of the kind (chooseEdgeKind of area-graph-address.js): the one chosen on
  function syncEdgeChips() {
    controls.querySelectorAll("button[data-chip]").forEach((x) => x.classList.toggle("an", state.kinds.has(x.dataset.chip)));
  }
  // after one setter of area-show-rules.js (a button of a group, "Show all edges", a segment of the kinds of edges) or the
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
      const cb = controls.querySelector("#c-names-classes");
      if (cb) cb.checked = !!state.classNames;
    }
    const keys = r.changed.filter((k) => k !== "uses" && k !== "ext" && !disp.includes(k));
    if (r.changed.includes("uses")) syncEdgeChips();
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
  function onControlClick(ev) {
    if (ev.target.closest("#c-display")) {
      if (panelOpen) window.PANEL_UI.front(document.getElementById("c-panel")); else setPanel(true);
      return;
    }
    if (ev.target.closest("#c-panel-close")) { setPanel(false); return; }
    const ct = ev.target.closest("button[data-inhalt]");
    if (ct) { setContentTab(ct.dataset.inhalt); return; }
    // a tab of the panel (todo B550): one transition, setDisplayTab
    const dt = ev.target.closest("button[data-dtab]");
    if (dt) { applyDisplay(RULES.setDisplayTab(state, dt.dataset.dtab)); return; }
    // the buttons of the groups (Areas, Subareas, Concepts, Statements, Methods, Theories, Conjectures) and "Show all edges":
    // one setter each (setShow of area-show-rules.js); what they switch besides are rows of graphs/ACTIONS.md (todo B558)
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
    if (ev.target.closest("#c-reset")) { hooks.reset(); return; }
    // a chip of a kind of edges, on the map, in the area in focus, in the circle and in the matrix alike (todo B152)
    const ch = ev.target.closest("button[data-chip]");
    if (ch) { chooseEdgeKind(ch.dataset.chip); return; }
    const bgb = ev.target.closest("button[data-bg]");
    if (bgb) { applyDisplay(RULES.setBg(state, bgb.dataset.bg)); return; }
    const bo = ev.target.closest("button[data-borders]");
    if (bo) { applyDisplay(RULES.setOrganic(state, bo.dataset.borders !== "hex")); return; }
  }
  // After one transition of area-toolbar-rules.js (a control of the panel "Display"): what follows from each field changed,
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
    lines: () => { syncClasses(); writeHash(); if (hooks.onSubregions) hooks.onSubregions(); },
    grid: () => { setGrid(); if (hooks.afterRefresh) hooks.afterRefresh({ grid: true }); update(); },
    gap: () => refresh({ sectors: true, points: true }),
    organic: () => {
      controls.querySelectorAll("button[data-borders]").forEach((x) => x.classList.toggle("an", (x.dataset.borders !== "hex") === state.organic));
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
    // the tab of the panel "Display" (todo B550): the buttons of the bar and the pane shown, the address
    displayTab: () => {
      controls.querySelectorAll("button[data-dtab]").forEach((b) => { const on = b.dataset.dtab === state.displayTab; b.classList.toggle("an", on); b.setAttribute("aria-selected", String(on)); });
      controls.querySelectorAll("[data-dtab-pane]").forEach((p) => p.classList.toggle("aktiv", p.dataset.dtabPane === state.displayTab));
      writeHash();
    },
    // the style of the picture (todo B490.7): the class of the svg, the address, then the layers of the road map view and the
    // nodes (hooks.onStyle of area-zoom.js)
    style: () => { syncClasses(); writeHash(); if (hooks.onStyle) hooks.onStyle(); },
    // the switch "Subarea regions" of the legend (todo B535): the class of the svg, the address, then the regions of the subareas on
    // the map, the legend and the small world map (hooks.onSubregions of area-zoom.js)
    subregions: () => { syncClasses(); writeHash(); if (hooks.onSubregions) hooks.onSubregions(); const cb = controls.querySelector("#c-subregions"); if (cb) cb.checked = !!state.subregions; },
    bg: () => { paintBg(); controls.querySelectorAll("button[data-bg]").forEach((x) => x.classList.toggle("an", x.dataset.bg === state.bg)); writeHash(); },
  };
  function applyDisplay(r, also) {
    const keys = r.changed.concat((also || []).filter((k) => !r.changed.includes(k)));
    keys.forEach((k) => DISPLAY_EFFECTS[k]());
    return r;
  }
  return { controls, drawControls, block, syncEdgeChips, applyTransition, applyDisplay, closePanel, setPanel, panelOpen: () => panelOpen };
}
  window.AREA_TOOLBAR.map = map;
})();
