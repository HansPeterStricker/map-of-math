// Toolbar of graphs/areas.html, part "zoom" (todo B150, 9 November 2026: taken out of area-graph.js and area-zoom.js; todo
// B341, finding M2 of the review B295: area-toolbar.js split at its six factories into one file each, the text of the
// factories unchanged). The focus in the heading, the buttons of the groups of nodes, the block of the filters,
// afterControls, syncShow, onShow.
// Interface: window.AREA_TOOLBAR.zoom(deps); deps is a plain object without getters (todo B164), read once at the start
// through AREA_DEPS, which names a member without a value. The factory runs at the place where its code stood before, so
// that the order of the listeners and of the first drawings is unchanged.
//   called from area-zoom.js
//   deps: Z, state, api, INTER, syncNodeBoxes, setChoice, applyChoice; util (esc, cap, NS, inSel), model (KIND_ORDER,
//         KIND_HELP, GROUPS, KIND_SHORT, EDGE_KINDS, groupChosen, collectionIndex, filterGroups), geometry (viewOf, unitOf, isT, interior),
//         nodes, inner (contents), mapNodes (updateMapNodes), search (setupSearch), filters (the panel "Filters", a function);
//         callbacks zoomOut, syncZoomButtons, focusOn, leaveSub
//   returns: updateTitle, syncEdgeChips, kindsByGroup, chosenKinds, syncShow, EDGE_FROM_MAP, fromChosen, afterControls, onShow,
//         syncListChips
// Loaded after area-toolbar-common.js (window.AREA_TOOLBAR and the names shared by the parts) and before area-zoom.js and
// area-graph.js, which call the factory (list extra of tests/make-overview.js).
(function () {
  "use strict";
  const { IMP_HEAD, IMP_TIP, DIFF_HEAD, DIFF_TIP, levelTip, headTip, diffChips, edgeEnds, edgeTip, edgeSymbol, SHOW_RULES } = window.AREA_TOOLBAR.common;
  // ---- zoom: focus in the heading, chips of the nodes, afterControls
  function zoom(deps) {
    const { Z, state, api, INTER, syncNodeBoxes, setChoice, applyChoice, util, model, geometry, nodes, inner, mapNodes, search, filters } = (window.AREA_DEPS || ((d) => d))(deps, "area-toolbar-zoom.js");
    const { esc, cap, NS, inSel } = util;
    const { KIND_ORDER, KIND_HELP, GROUPS, KIND_SHORT, EDGE_KINDS, groupChosen, collectionIndex } = model;
    const { viewOf, unitOf, isT, interior } = geometry;
    // the shape of a kind: the one drawer of all nodes (node-draw.js, todo B204)
    const shape = (...a) => window.NODE_DRAW.shape(...a);
    void nodes;
    const { contents } = inner;
    const { updateMapNodes } = mapNodes;
    const { setupSearch } = search;
    // callbacks into modules created later (area-focus.js, area-pin.js, area-tree-view.js, area-infocard.js)
    const { zoomOut, syncZoomButtons, focusOn } = (window.AREA_DEPS || ((d) => d))(deps, "area-toolbar-zoom.js");
    // ------------------------------------------------------------ toolbar and panel while zoomed
    // The focus in the heading (todo B1142; user, 10 December 2026: "Der Pfad oben wird obsolet"): no path of steps, the title
    // "Landscape of Mathematics" stays. Only while an area is in focus its name follows with a × that ends the focus without
    // moving the view, a subarea in focus with its own × (todo B535); the areas side by side each with their × (todo B463).
    let titlePath = null, titleText = "";
    function setupTitle() {
      const h1 = document.querySelector("header.leiste h1");
      if (!h1) return;
      const tn = [...h1.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
      if (!tn) return;
      titleText = tn.textContent.trim();
      titlePath = document.createElement("span");
      titlePath.className = "pfad";
      h1.replaceChild(titlePath, tn);
      h1.insertBefore(document.createTextNode(" "), titlePath.nextSibling);
      titlePath.addEventListener("click", (ev) => {
        const x = ev.target.closest(".pfad-zu");
        if (!x) return;
        ev.preventDefault();
        if (x.dataset.level === "multi") dropMulti(x.dataset.key); else if (x.dataset.level === "sub") { if (deps.leaveSub) deps.leaveSub(); } else if (Z.folder) zoomOut(true);
      });
    }
    // Areas side by side (todo B463; user, 17 November 2026: "Es gibt keinen einfachen Weg zurück, die Doppelauswahl
    // aufzuheben. Dazu müssten beide Gebiete im Pfad oben stehen mit Schließ-x"): the path names every area of the view, each
    // with its ×. The × takes this area out of the view; when one area is left, the view side by side ends and that area
    // stands alone in focus. deps.multi: { folders() (the folders shown side by side, or null), drop(prefix), end() }.
    const multiFolders = () => (deps.multi && deps.multi.folders()) || null;
    function dropMulti(key) {
      const fs = multiFolders(), keys = fs ? fs.map((f) => (unitOf(f) || {}).key).filter(Boolean) : [];
      if (!keys.includes(key)) return;
      if (keys.length > 2) { deps.multi.drop(key); return; }
      const rest = keys.find((k) => k !== key);
      deps.multi.end();
      const u = rest && [...unitsByKey()].find((x) => x.key === rest);
      if (u && u.folder) focusOn(u.folder.folder, true);
    }
    const unitsByKey = () => Object.keys(INTER).map((f) => unitOf(f)).filter(Boolean);
    function updateTitle() {
      if (!titlePath) return;
      const mf = multiFolders();
      const sep = `<span class="pfad-trenner">›</span>`, title = `<span class="pfad-titel">${esc(titleText)}</span>`;
      if (mf) {
        const areas = mf.map((f) => unitOf(f)).filter(Boolean).map((u) => `<span class="pfad-multi">${esc(u.label)}</span><button class="pfad-zu" data-level="multi" data-key="${esc(u.key)}">×</button>`).join(`<span class="pfad-trenner">+</span>`);
        titlePath.innerHTML = title + sep + areas;
        return;
      }
      const u = Z.folder ? unitOf(Z.folder) : null;
      if (!u) { titlePath.innerHTML = title; return; }
      const subName = Z.sub != null && deps.subName ? deps.subName(Z.folder, Z.sub) : "";
      titlePath.innerHTML = title + sep + `<span class="pfad-multi">${esc(u.label)}</span><button class="pfad-zu" title="End the focus">×</button>` +
        (subName ? sep + `<span class="pfad-multi">${esc(subName)}</span><button class="pfad-zu" data-level="sub" title="End the focus on the subarea">×</button>` : "");
    }
    setupTitle();
    // Toolbar while zoomed (user, 5 November 2026): row 2 the layout of the inside and the kinds of nodes, row 3 (after the
    // display of borders, gap, grid and labels) the edges and the size of the nodes. The page (area-graph.js) hides the
    // controls that have no effect while zoomed (data-only="map") and shows those for the zoom (data-only="zoom").
    // Kinds of nodes: the kinds of the concepts and of the theorems of the area, with numbers, each kind as a check box
    // under a check box of its group (concepts, theorems); a group box switches all its kinds, partly chosen it is
    // indeterminate. A menu may have no kind chosen (todo B183). Only the drawing changes, not the layout.
    // the kinds of nodes per group (from the view "both"), most frequent first: [kind, name, number]; inside an area of the
    // area, on the whole map of all areas (user, 7 November 2026: the switches of the nodes also on the whole map)
    function kindsByGroup() {
      const out = { concepts: [], theorems: [] }, count = { concepts: new Map(), theorems: new Map() };
      (Z.folder ? [Z.folder] : Object.keys(INTER)).forEach((folder) => {
        const V = viewOf(folder, "both"), I = interior(folder, "both");
        if (!V || !I) return;
        V.nodes.forEach((n, i) => { const grp = isT(I.nodes[i][0]) ? "theorems" : "concepts", m = count[grp]; m.set(n.kind, (m.get(n.kind) || 0) + 1); });
      });
      // a fixed order of the kinds (7 November 2026), kinds not in it at the end, the most frequent first
      const rank = (k) => { const i = KIND_ORDER.indexOf(k); return i < 0 ? KIND_ORDER.length : i; };
      GROUPS.forEach(([grp]) => { const m = count[grp]; out[grp] = [...m.keys()].sort((x, y) => rank(x) - rank(y) || m.get(y) - m.get(x) || (x < y ? -1 : 1)).map((k) => [k, KIND_SHORT[k] || k, m.get(k)]); });
      return out;
    }
    // the kinds chosen now (inner and kinds of the state) as a set per group
    function chosenKinds(KG) {
      const on = new Set();
      GROUPS.forEach(([grp]) => { if (Z.inner === grp || Z.inner === "both") KG[grp].forEach(([k]) => { if (inSel(Z.kinds, k)) on.add(grp + "|" + k); }); });
      return on;
    }
    // inner and kinds from a set of chosen kinds: only concepts, only theorems, or both; kinds "all" when every kind of the
    // groups chosen is on
    function fromChosen(on, KG) {
      const has = (grp) => KG[grp].some(([k]) => on.has(grp + "|" + k));
      const inner = has("concepts") && has("theorems") ? "both" : has("theorems") ? "theorems" : "concepts";
      const pool = inner === "both" ? KG.concepts.map(([k]) => "concepts|" + k).concat(KG.theorems.map(([k]) => "theorems|" + k)) : KG[inner].map(([k]) => inner + "|" + k);
      const chosen = [...new Set(pool.filter((x) => on.has(x)).map((x) => x.split("|")[1]))];
      const kinds = !chosen.length ? "none" : pool.every((x) => on.has(x)) ? "all" : chosen.join(",");
      return { inner, kinds };
    }
    // Toolbar "B+C" inside an area (todo B123, user, 6 November 2026): the chips of the kinds of edges of the page
    // (area-graph.js, data-chip) act on the edges inside the area and to other areas; a chip whose nodes are not shown is
    // hidden (definitions need concepts, statements need concepts and theorems, proofs need theorems). Below, the nodes as
    // chips per kind with shape and number, grouped as Concepts | Theorems (variant (b) of the sketch, without the filters
    // of depth and importance); the name of a group switches the whole group. In the panel Areas: Node size; in the panel
    // Entities: "Scale node size by importance" (todo B873).
    const EDGE_FROM_MAP = Object.assign(Object.fromEntries(window.AREA_GRAPH_BUILD.KINDS.filter((k) => k.inside).map((k) => [k.key, k.inside])), { all: "all", none: "none" });
    // icon of a kind in the chips; since 6 November 2026 without the second outline of theorems (stars and polygons
    // already tell them apart)
    function shapeIcon(kind) {
      const sv = document.createElementNS(NS, "svg");
      sv.setAttribute("viewBox", "-9 -9 18 18"); sv.setAttribute("width", "16"); sv.setAttribute("height", "16"); sv.setAttribute("class", "form-svg");
      shape(sv, kind, 5.4, "currentColor").setAttribute("stroke", "#3d4a4a");
      return sv.outerHTML;
    }
    function afterControls() {
      updateTitle();
      setupSearch();
      syncZoomButtons();
      if (!Z.folder && !api.isMap()) return;
      // in the proof view the toolbar of the area stays as it is; area-graph.js greys what has no effect there (9 November
      // 2026: the rows of the former zoom into a theorem, theoremControls, are gone)
      if (Z.folder) syncEdgeChips();
      const slotN = api.controls.querySelector("#c-nodes-slot");
      const KG = kindsByGroup();
      if (slotN) {
        // Toolbar with buttons of the groups (todo B148, user, 9 November 2026: "Statement und Conjecture werden zwei Typen //
        // Die All-Knöpfe können verschwinden. Es bleiben: Show edges (+ drei Typen), concepts, statements, conjectures, methods,
        // theories, subareas. Offen: proofs"; "Filter werden sein: Importance, Complexity"; "Filter außerdem: concept type,
        // statement type"). Row 2: one button per group with the small sign of the group; row 3: the four filters. Both rows
        // always, so that the toolbar keeps its height from one area to another.
        // no counts in the tooltips (user, 24 November 2026: "keine Zählungen in Tooltips")
        // the group "Map" (Areas, Subareas) grey with outlined signs (class ebene), the group "Show" (the entities) square
        // buttons (class eckig), a vertical line between them (todo B175, variant B)
        const cls = (g) => "show-knopf knoten-knopf " + (g.key === "areas" ? "ebene" : "eckig");
        // the tooltip of a kind of nodes: the name in bold, below it what the kind holds (todo B928; user, 4 December 2026:
        // "Einheitliche Beschriftung und Tooltips")
        const tipAttr = (g) => (g.tip ? window.AREA_TIP.rich(`<div class="edge-tip"><b>${esc(g.name)}</b><div>${esc(g.tip)}</div></div>`) : "");
        const btn = (g) => g.key === "areas" ? `<button class="${cls(g)}${state.areasOff ? "" : " an"}" data-areas="1"${tipAttr(g)}>${groupIcon(g.key)}${g.name}</button>` : `<button class="${cls(g)}" data-show="${g.key}"${tipAttr(g)}>${groupIcon(g.key)}${g.name}</button>`;
        // order (user, 9 November 2026): "Subareas Theories Concepts Statements Proofs Methods Conjectures"
        const groups = [
          // user, 10 November 2026: "Für alle Fälle: auch Knopf für Areas (kann meistens an sein, weil der Gebietsknoten abgetönt wird)"
          { key: "areas", name: "Areas", tip: MAP_TIPS.areas },
          { key: "subareas", name: "Areas/Subareas", tip: MAP_TIPS.subareas },
          { key: "concepts", name: "Concepts", tip: "Defined notions, in their home subarea" },
          { key: "statements", name: "Statements", tip: "Axioms, theorems, lemmas and corollaries" },
          // the button "Proofs" (todo B1221; before B589 the squares of the proofs): each statement with a proof graph as the sign
          // of its best graph at its place; Proofs and Statements exclude each other (rows proofs and statements of ACTIONS.md)
          { key: "proofs", name: "Proofs", tip: "The best proof graph of each statement that has one, at the place of the statement" },
          { key: "methods", name: "Methods", tip: "Proof methods, in their home subarea" },
          // the theories and programs (todo B305, stage 1; user, 14 November 2026: "Übrigens als Fünfecke!"); the button says
          // "Theories and programs", the legend keeps the short "Theories" (todo B1365; user, 17 December 2026: "Unter Nodes:
          // Theories and programs", "Nicht aber in der Legende, die soll schlank bleiben")
          { key: "theories", name: "Theories and programs", tip: "Theories, formal systems and programs, in their home subarea; a program is white inside" },
          { key: "conjectures", name: "Conjectures", tip: "Open conjectures, statements with unconfirmed proofs, and conditional results" },
        ];
        // row 2 (todo B447; user, 16 November 2026: "Dann fängt die zweite Zeile an Nodes Show all nodes und Show entfällt wohl.
        // Alle heisst alle (nach Filtern) aber unabhängig von Platz und Wichtigkeit"): "Nodes", the button "Show all nodes"
        // (Z.allNodes, setAllNodes of area-map-nodes.js, address &allnodes=1), then the groups of entities. The buttons Areas and
        // Areas ("Map") is not in the toolbar ("Map und die zwei Knöpfe werden woanders hin müssen"; its check box "Show nodes" stands in
        // the panel Areas, todo B477, B873); Subareas is a kind of nodes of the row since todo B494 (user, 17 November 2026: "Füge
        // Knopf 'Subareas' hinzu"), before the groups of entities as in the order of 9 November 2026
        const allBtn = `<button class="show-knopf${Z.allNodes ? " an" : ""}" data-allnodes="1"${window.AREA_TIP.rich('<div class="edge-tip"><b>Show all nodes of the selected types</b><div>Every node of these types that passes the filters, regardless of space and importance</div></div>')}><span>Show all nodes</span></button>`;
        slotN.innerHTML = `<div class="leiste-zeile knoten-zeile"><span class="etikett">Nodes</span>${allBtn}<span class="knoten-gruppe gruppe-zeige">${groups.filter((g) => g.key !== "areas").map(btn).join("")}</span></div>` +
          `<span class="fs-chips">${filters().chipsHtml()}</span>` + filters().panelHtml();
        // the chips of the list chosen and "Filters" (with Timeline and Explore) stand in the one row of the toolbar before
        // "↶ Back" (todo B772.1.3, B873)
        const head = api.controls.querySelector(".leiste-zeile.z0"), back = head && head.querySelector("#c-back");
        if (head) slotN.querySelectorAll(".fs-chips, .filter-wahl").forEach((x) => head.insertBefore(x, back));
        // importance and difficulty only in the panel "Filters" (todo B816; user, 30 November 2026: "Diff und imp nur im
        // Filter", "Diff getrennt nach statement und proof, aber beisammen"): one rubric at its top with the chips ★ (importance),
        // ● of the statement and ● of the proof (the facet proofdiff, moved here from the rubric Statements); the chips keep
        // their attributes, so the handlers and the address stay (data-zimp, data-zdiff, proofdiff=)
        const fp = api.controls.querySelector(".filter-panel");
        if (fp && !fp.querySelector('[data-psec="filter-rank"]')) {
          const row = (name, tip, chips) => `<div class="fp-rang-zeile"><span class="fp-rang-name"${tip}>${name}</span>${chips}</div>`;
          const imp = `<span class="fs-gruppe">` + [1, 2, 3, 4, 5].map((l) => `<button class="kchip impchip" data-zimp="${l}"${window.AREA_TIP.rich(levelTip("★", l, IMP_TIP[l]))}><span class="filter-zeichen">★</span>${l}</button>`).join("") + `</span>`;
          const diff = `<span class="fs-gruppe fs-schwierig">` + diffChips(DIFF_TIP, (l) => `data-zdiff="${l}"`) + `</span>`;
          const inner = row(IMPORTANCE_WORD, window.AREA_TIP.rich(headTip(IMPORTANCE_WORD, IMP_HEAD)), imp) + row(DIFFICULTY_WORD, window.AREA_TIP.rich(headTip(DIFFICULTY_WORD, DIFF_HEAD)), diff) + row("Proof difficulty", window.AREA_TIP.rich(esc("The difficulty of the easiest proof of a statement counts. Statements without a rated proof do not pass.")), `<span class="fp-rang-beweis"></span>`);
          const kopf = fp.querySelector(".pkopf");
          kopf.insertAdjacentHTML("afterend", window.PANEL_UI.section("filter-rank", "Importance and difficulty", inner));
          // the chips of the facet proofdiff move into the row (they keep their attributes; area-filters.js syncs and handles them
          // wherever they stand); its own subsection in the rubric Statements is hidden (area-graph.css)
          const pd = fp.querySelector('[data-psec="filter-proofdiff"] .fs-gruppe'), slot = fp.querySelector(".fp-rang-beweis");
          if (pd && slot) slot.replaceWith(pd);
        }
        syncNodeBoxes();
      }
      syncShow();
    }
    // The words of the two filters, in the tooltips of their signs ★ and ● (todo B343*). Statement difficulty (todo B697): the
    // complexity of the data as it is, 1 easy to 5 hard.
    const IMPORTANCE_WORD = "Importance", DIFFICULTY_WORD = "Statement difficulty";
    // the buttons of the group "Map": the levels of the map behind the entities (todo B175)
    const MAP_GROUPS = ["areas", "subareas"];
    const MAP_TIPS = {
      areas: "The point of every area with its sign and name",
      subareas: "A hexagon for every area, or for every subarea while “Show subareas” is on, and the edges between them",
    };
    // the small sign of each group in its button (symbols of todo B145, 9 November 2026): concept diamond, statement circle,
    // conjecture empty circle, method triangle, theory pentagon, subarea small hexagon (filled); grey, drawn by the one drawer
    // of the signs of the legend (AREA_LEGEND_KEYS.kindSign; todo B1011, R3; user, 7 December 2026, S422: "alle Symbole hier
    // grau (wie in Legende), Subareas gefüllt")
    const GROUP_KIND = { areas: "area", subareas: "subarea", concepts: "objekt", statements: "theorem", proofs: "proof-graph", conjectures: "conjecture", methods: "method", theories: "theory" };
    const groupIcon = (key) => window.AREA_LEGEND_KEYS.kindSignHtml(GROUP_KIND[key] || key, "form-svg", 16);
    // the groups of the buttons and their keys in state.show: concepts, statements (theorems without conjectures),
    // conjectures; the group of the data (concepts, theorems) each belongs to
    const GROUP_OF = { concepts: "concepts", statements: "theorems", proofs: "theorems", conjectures: "theorems" };
    // the buttons "Show …" and of the groups: pressed when on; "Show edges" greyed (disabled) while no kind of edges is chosen
    function syncShow() {
      // the button Areas (todo B184: changed only by setShow, the address by areasOffByDefault)
      const abt = api.controls.querySelector("button[data-areas]");
      if (abt) abt.classList.toggle("an", !state.areasOff);
      // no check box "Show nodes" in the panel Areas (removed with todo B1203; user, 13 December 2026: "Show nodes in Areas weg!"):
      // the points of the areas follow areasOffByDefault and the address (areas=0|1)
      // "Show all nodes" (todo B447) after Z.allNodes, also when the address set it
      const all = api.controls.querySelector("button[data-allnodes]");
      if (all) all.classList.toggle("an", !!Z.allNodes);
      // its class of the picture, also when the address or a list set it
      const svgAll = document.querySelector("svg.area-graph");
      if (svgAll) {
        svgAll.classList.toggle("alle-knoten", !!Z.allNodes);
        svgAll.classList.toggle("analogy-overview", SHOW_RULES.analogyOverview(state.show, SHOW_RULES.soleKind(state)) && SHOW_RULES.kindShown(state));
      }
      // Areas and Subareas on beside entities stand only faint behind them (todo B184), the points of the areas also in focus
      // (todo B226, areasFaint): their button has the class blass (todo B175)
      const ents = SHOW_RULES.entityGroupsOn(state);
      MAP_GROUPS.forEach((k) => {
        const b = api.controls.querySelector(k === "areas" ? "button[data-areas]" : `button[data-show="${k}"]`);
        if (!b) return;
        const on = k === "areas" ? !state.areasOff : state.show.has(k), faint = k === "areas" ? SHOW_RULES.areasFaint(state, Z.folder) : ents;
        b.classList.toggle("blass", on && faint);
      });
      // the signs and tooltips of the chips of the edges follow "Proofs" and "Statements" (see EDGE_ENDS)
      // the segment switched on (todo B985) is chosen, and hatched while a group of nodes it needs is not shown (todo B175, spec
      // sections 2 and 4, decision 4; only on the map layout, where nodes are drawn)
      const missing = state.layout === "e2" && SHOW_RULES.edgesHatched(state) ? SHOW_RULES.missingFor(state, [...state.kinds][0]) : [];
      api.controls.querySelectorAll("button[data-ends]").forEach((b) => {
        const k = b.dataset.ends, hatched = missing.length > 0 && k === [...state.kinds][0];
        // the name of the kind (todo B772.3.2) stays; only the sign changes
        const name = b.querySelector(".seg-name");
        b.innerHTML = edgeSymbol(edgeEnds(k, state));
        if (name) b.appendChild(name);
        b.classList.toggle("schraffiert", hatched);
        b.classList.toggle("an", SHOW_RULES.kindOn(state, k));
        window.AREA_TIP.setRich(b, edgeTip(k));
      });
      api.controls.querySelectorAll("button[data-show]").forEach((b) => {
        const k = b.dataset.show;
        b.classList.toggle("an", state.show.has(k));
      });
      // the check box "external edges": checked as chosen, drawn back while no kind of edges is switched on (todo B143, B985)
      const ext = api.controls.querySelector("#c-ext");
      if (ext) { ext.checked = !!state.ext; ext.closest("label").classList.toggle("zurueck", !state.show.has("edges")); }
      // the check box "Hide orphans" (todo B612): checked as chosen, disabled and drawn back while no kind of edges is switched on (todo B985)
      const orph = api.controls.querySelector("#c-orphans");
      if (orph) { orph.checked = !!state.hideOrphans; orph.disabled = !state.show.has("edges"); orph.closest("label").classList.toggle("zurueck", !state.show.has("edges")); }
      // the switch "Show all edges" (todo B1056) alike, checked as Z.allEdges
      const alle = api.controls.querySelector("#c-alledges");
      if (alle) { alle.checked = !!Z.allEdges; alle.disabled = !state.show.has("edges"); alle.closest("label").classList.toggle("zurueck", !state.show.has("edges")); }
      // the points of the areas: hidden while Areas is off (class ohne-gebietsknoten); in focus faint (class fokus-knoten, the
      // rule areasFaint of the button above; todo B226), on the map beside entities faint through entitaeten-sichtbar
      // (area-map-nodes.js)
      const pic = document.querySelector("svg.area-graph");
      const pointsOff = !SHOW_RULES.areaPointsShown(state);
      // edges shown (group Edges): the veil of a highlight over the picture (class kanten-schleier, todo B1202)
      if (pic) pic.classList.toggle("kanten-schleier", state.show.has("edges"));
      if (pic) { pic.classList.toggle("ohne-gebietsknoten", pointsOff); pic.classList.toggle("gebietsnamen-ohne-knoten", pointsOff); pic.classList.toggle("fokus-knoten", !!Z.folder && SHOW_RULES.areasFaint(state, Z.folder)); pic.classList.toggle("tg-knoten-an", window.AREA_SHOW_RULES.subareaNodesShown(state)); pic.classList.toggle("tg-nur-namen", window.AREA_SHOW_RULES.subareaNamesOnly(state) && !Z.folder); }
      // the road map view (todo B490.8, B667): in the panel Experimental background, form of the borders, gap and cells have no
      // effect there, because the ground replaces them; "Show borders" draws the borders of the diagram on the ground;
      // everything else acts as in the diagram
      const rm = !!(deps.roadmapOn && deps.roadmapOn());
      api.controls.querySelectorAll('button[data-bg], #c-smooth, #c-gap, #c-grid').forEach((b) => {
        b.disabled = rm;
      });
      // the panel "Filters" after the groups shown (todo B334, B501)
      filters().sync(model.filterGroups());
    }
    // groups switched (applyTransition of the toolbar has changed state.show and draws the bands afterwards; keys: the keys
    // changed, todo B175); a group switched on whose data are not chosen (an older address with inner=… or kind=none) brings
    // them in
    function onShow(keys) {
      const k = [].concat(keys).find((x) => GROUP_OF[x] && state.show.has(x) && !groupChosen(GROUP_OF[x]));
      const grp = k && GROUP_OF[k];
      if (grp) { setChoice(null, Z.kinds === "none" ? "all" : null, Z.inner === grp || Z.inner === "both" ? null : "both"); syncShow(); return; }
      if (Z.folder && contents() && !Z.anim) applyChoice();
      if (!Z.folder) updateMapNodes();
      syncShow();
    }
    // the segments of the edges inside the area: on as chosen; none is hidden (todo B175: the kind chosen stays, a missing group
    // of nodes is shown by the hatching of the segment)
    function syncEdgeChips() {
      api.controls.querySelectorAll("button[data-chip]").forEach((x) => x.classList.toggle("an", inSel(Z.edges, EDGE_FROM_MAP[x.dataset.chip])));
      syncShow();
    }
    // the chips of the active filters right of the button "Filters", among them the lists chosen (area-filters.js, todo B400)
    function syncListChips() { filters().sync(model.filterGroups()); }
    return { updateTitle, syncEdgeChips, kindsByGroup, chosenKinds, syncShow, EDGE_FROM_MAP, fromChosen, afterControls, onShow, syncListChips };
  }
  window.AREA_TOOLBAR.zoom = zoom;
})();
