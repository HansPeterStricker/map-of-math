// Toolbar of graphs/areas.html, part "zoom" (todo B150, 9 November 2026: taken out of area-graph.js and area-zoom.js; todo
// B341, finding M2 of the review B295: area-toolbar.js split at its six factories into one file each, the text of the
// factories unchanged). The path in the heading, the buttons of the groups of nodes, the block of the filters,
// afterControls, syncShow, onShow.
// Interface: window.AREA_TOOLBAR.zoom(deps); deps is a plain object without getters (todo B164), read once at the start
// through AREA_DEPS, which names a member without a value. The factory runs at the place where its code stood before, so
// that the order of the listeners and of the first drawings is unchanged.
//   called from area-zoom.js
//   deps: Z, state, api, INTER, syncNodeBoxes, setChoice, applyChoice; util (esc, cap, NS, inSel), model (KIND_ORDER,
//         KIND_HELP, GROUPS, KIND_SHORT, EDGE_KINDS, groupChosen, collectionIndex, filterGroups), geometry (viewOf, unitOf, isT, interior),
//         nodes, inner (contents), mapNodes (updateMapNodes), search (setupSearch), filters (the panel "Filters", a function);
//         callbacks zoomOut, syncZoomButtons, the steps of the path (pathSteps, stepName) and
//         zoomTarget (zoomTo of area-select.js)
//   returns: updateTitle, syncEdgeChips, kindsByGroup, chosenKinds, syncShow, EDGE_FROM_MAP, fromChosen, afterControls, onShow,
//         syncListChips
// Loaded after area-toolbar-common.js (window.AREA_TOOLBAR and the names shared by the parts) and before area-zoom.js and
// area-graph.js, which call the factory (list extra of tests/make-overview.js).
(function () {
  "use strict";
  const { IMP_HEAD, IMP_TIP, DIFF_HEAD, DIFF_TIP, levelTip, headTip, diffChips, edgeEnds, edgeTip, edgeSymbol, SHOW_RULES } = window.AREA_TOOLBAR.common;
  // ---- zoom: path in the heading, chips of the nodes, afterControls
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
    const { zoomOut, syncZoomButtons, pathSteps, stepName, zoomTarget } = (window.AREA_DEPS || ((d) => d))(deps, "area-toolbar-zoom.js");
    // ------------------------------------------------------------ toolbar and panel while zoomed
    // The path in the heading (click rule, todo B193, decisions 2, 3, 11 and 17; plan task 7): "Landscape of Mathematics ›
    // <group> › <area> › <subarea> › <node>" as far as they exist for the selected object, without a selection for the area in
    // focus (AREA_SELECTION.pathOf); the first step is the title itself. A click on a step acts as a double click on its object
    // (zoomTo of area-select.js: enlarged, bold in the legend; the selection stays, the path belongs to it); "Landscape of
    // Mathematics" shows the whole map without
    // focus and keeps the selection; a click on the last step fits the view again. In the area in focus a small × behind its
    // step ends the focus without moving the view. "‹ Whole map" is gone
    // (decision 3).
    let titlePath = null;
    function setupTitle() {
      const h1 = document.querySelector("header.leiste h1");
      if (!h1) return;
      const tn = [...h1.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
      if (!tn) return;
      titlePath = document.createElement("span");
      titlePath.className = "pfad";
      h1.replaceChild(titlePath, tn);
      h1.insertBefore(document.createTextNode(" "), titlePath.nextSibling);
      titlePath.addEventListener("click", (ev) => {
        const x = ev.target.closest(".pfad-zu");
        if (x) { ev.preventDefault(); if (x.dataset.level === "multi") dropMulti(x.dataset.key); else if (x.dataset.level === "sub") { if (deps.leaveSub) deps.leaveSub(); } else if (Z.folder) zoomOut(true); return; }
        const b = ev.target.closest(".pfad-stufe");
        if (!b) return;
        ev.preventDefault();
        zoomTarget({ kind: b.dataset.kind, key: b.dataset.key }, { keep: true });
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
      if (rest) zoomTarget({ kind: "area", key: rest }, { keep: true });
    }
    function updateTitle() {
      if (!titlePath) return;
      const mf = multiFolders();
      if (mf) {
        // the first step, the areas side by side with their × (the selection is not in the path, todo B570)
        const name = (t) => String(stepName(t)).replace(/<[^>]*>/g, "");
        const step = (t, last) => `<button class="pfad-stufe pfad-${t.kind}${last ? " letzte" : ""}" data-kind="${t.kind}" data-key="${esc(t.key)}">${esc(name(t))}</button>`;
        const areas = mf.map((f) => unitOf(f)).filter(Boolean).map((u) => `<span class="pfad-multi">${esc(u.label)}</span><button class="pfad-zu" data-level="multi" data-key="${esc(u.key)}">×</button>`).join(`<span class="pfad-trenner">+</span>`);
        titlePath.innerHTML = step({ kind: "landscape", key: "" }, false) + `<span class="pfad-trenner">›</span>` + areas;
        return;
      }
      const steps = pathSteps(), focusArea = Z.folder ? unitOf(Z.folder) : null;
      const focusSubKey = Z.folder && Z.sub != null ? Z.folder + "|" + Z.sub : null;
      const subClose = `<button class="pfad-zu" data-level="sub">×</button>`;
      const html = steps.map((t, i) => {
        const full = String(stepName(t)).replace(/<[^>]*>/g, ""), cut = full;
        const btn = `<button class="pfad-stufe pfad-${t.kind}${i === steps.length - 1 ? " letzte" : ""}" data-kind="${t.kind}" data-key="${esc(t.key)}">${esc(cut)}</button>`;
        const close = t.kind === "area" && focusArea && t.key === focusArea.key ? `<button class="pfad-zu">×</button>` : "";
        // the subarea in focus (todo B535): its own ×, which leaves only this focus (the area stays in focus)
        const closeSub = t.kind === "subarea" && t.key === focusSubKey ? subClose : "";
        return (i ? `<span class="pfad-trenner">›</span>` : "") + btn + close + closeSub;
      }).join("");
      titlePath.innerHTML = html;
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
    // of depth and importance); the name of a group switches the whole group. In the panel "Display": Node size and
    // "scale by importance".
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
        const tipAttr = (g) => (g.tip ? window.AREA_TIP.rich(esc(g.tip)) : "");
        const btn = (g) => g.key === "areas" ? `<button class="${cls(g)}${state.areasOff ? "" : " an"}" data-areas="1"${tipAttr(g)}>${groupIcon(g.key)}${g.name}</button>` : `<button class="${cls(g)}" data-show="${g.key}"${tipAttr(g)}>${groupIcon(g.key)}${g.name}</button>`;
        // order (user, 9 November 2026): "Subareas Theories Concepts Statements Proofs Methods Conjectures"
        const groups = [
          // user, 10 November 2026: "Für alle Fälle: auch Knopf für Areas (kann meistens an sein, weil der Gebietsknoten abgetönt wird)"
          { key: "areas", name: "Areas", tip: MAP_TIPS.areas },
          { key: "subareas", name: "Subareas", tip: MAP_TIPS.subareas },
          { key: "concepts", name: "Concepts" },
          { key: "statements", name: "Statements", tip: "Axioms, theorems, lemmas and corollaries" },
          // no button "Proofs" (todo B589; user, 21 November 2026: "Beweisknoten nur in landKarte weglassen", "ja" to dropping the
          // button): the squares of the proofs show on the map only with a list in Explore whose members are proofs
          { key: "methods", name: "Methods", tip: "The proof methods, as triangles in their home subarea." },
          // the theories and programs (todo B305, stage 1; user, 14 November 2026: "Übrigens als Fünfecke!")
          { key: "theories", name: "Theories", tip: "The theories and formal systems, as pentagons in their home subarea; a program is white inside." },
          { key: "conjectures", name: "Conjectures", tip: "Open conjectures, statements with unconfirmed proofs, and conditional results." },
        ];
        // row 2 (todo B447; user, 16 November 2026: "Dann fängt die zweite Zeile an Nodes Show all nodes und Show entfällt wohl.
        // Alle heisst alle (nach Filtern) aber unabhängig von Platz und Wichtigkeit"): "Nodes", the button "Show all nodes"
        // (Z.allNodes, setAllNodes of area-map-nodes.js, address &allnodes=1), then the groups of entities. The buttons Areas and
        // Areas ("Map") is not in the toolbar ("Map und die zwei Knöpfe werden woanders hin müssen"; its check box stands in the
        // panel "Display", todo B477); Subareas is a kind of nodes of the row since todo B494 (user, 17 November 2026: "Füge
        // Knopf 'Subareas' hinzu"), before the groups of entities as in the order of 9 November 2026
        const allBtn = `<button class="show-knopf${Z.allNodes ? " an" : ""}" data-allnodes="1">Show all nodes</button>`;
        slotN.innerHTML = `<div class="leiste-zeile knoten-zeile"><span class="etikett">Nodes</span>${allBtn}<span class="knoten-gruppe gruppe-zeige">${groups.filter((g) => g.key !== "areas").map(btn).join("")}</span></div>` +
          `<span class="fs-chips">${filters().chipsHtml()}</span>` + filters().panelHtml();
        // the chips of the list chosen and "Filters" (with Timeline and Explore) stand in the one row of the toolbar before
        // "Display" (todo B772.1.3)
        const head = api.controls.querySelector(".leiste-zeile.z0"), disp = head && head.querySelector("#c-display");
        if (head) slotN.querySelectorAll(".fs-chips, .filter-wahl").forEach((x) => head.insertBefore(x, disp));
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
      subareas: "A small hexagon at the centre of every subarea on the whole map",
    };
    // the small sign of each group in its button (symbols of todo B145, 9 November 2026): concept diamond, statement circle,
    // conjecture empty circle, method triangle, theory pentagon, subarea small hexagon, proof
    // square ∎
    function groupIcon(key) {
      const NSH = window.NODE_SHAPES, f = (x) => x.toFixed(2), r = 5.4;
      let inner = "";
      if (key === "areas") inner = `<circle r="${r * 1.05}" fill="none" stroke="currentColor" stroke-width="1.4"/>`;
      else if (key === "concepts") inner = `<path d="${NSH.path("objekt", r)}" fill="currentColor"/>`;
      else if (key === "statements") inner = `<path d="${NSH.path("theorem", r * 1.15)}" fill="currentColor"/>`;
      else if (key === "conjectures") inner = `<path d="${NSH.path("conjecture", r * 1.15)}" fill="#fff" stroke="currentColor" stroke-width="1.2"/>`;
      else if (key === "methods") inner = `<path d="${NSH.path("method", r * 1.1)}" fill="currentColor"/>`;
      else if (key === "theories") inner = `<path d="${NSH.path("theory", r * 1.05)}" fill="currentColor"/>`;
      else if (key === "subareas") {
        const pts = [0, 1, 2, 3, 4, 5].map((i) => { const a = Math.PI / 6 + (i * Math.PI) / 3; return f(r * Math.cos(a)) + "," + f(r * Math.sin(a)); });
        inner = `<path d="M${pts.join("L")}Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>`;
      }
      return `<svg class="form-svg" viewBox="-9 -9 18 18" width="16" height="16">${inner}</svg>`;
    }
    // the groups of the buttons and their keys in state.show: concepts, statements (theorems without conjectures),
    // conjectures; the group of the data (concepts, theorems) each belongs to
    const GROUP_OF = { concepts: "concepts", statements: "theorems", conjectures: "theorems" };
    // the buttons "Show …" and of the groups: pressed when on; "Show edges" greyed (disabled) while no kind of edges is chosen
    function syncShow() {
      // the button Areas (todo B184: changed only by setShow, the address by areasOffByDefault)
      const abt = api.controls.querySelector("button[data-areas]");
      if (abt) abt.classList.toggle("an", !state.areasOff);
      // its check box in the panel "Display" (todo B477)
      const abx = api.controls.querySelector("#c-areas");
      if (abx) {
        // while a kind of nodes is shown the check box has no effect: drawn back and disabled (todo B494, rule 5)
        const lock = SHOW_RULES.kindShown(state), lb = abx.closest("label");
        abx.checked = !state.areasOff; abx.disabled = lock;
        if (lb) lb.classList.toggle("zurueck", lock);
      }
      // "Show all nodes" (todo B447) after Z.allNodes, also when the address set it
      const all = api.controls.querySelector("button[data-allnodes]");
      if (all) all.classList.toggle("an", !!Z.allNodes);
      // its class of the picture, also when the address or a list set it
      const svgAll = document.querySelector("svg.area-graph");
      if (svgAll) {
        svgAll.classList.toggle("alle-knoten", !!Z.allNodes);
        svgAll.classList.toggle("analogy-overview", SHOW_RULES.analogyOverview(state.show, [...state.kinds][0]) && SHOW_RULES.kindShown(state));
      }
      // Areas and Subareas on beside entities stand only faint behind them (todo B184), the points of the areas also in focus
      // (todo B226, areasFaint): their button has the class blass (todo B175)
      const ents = SHOW_RULES.entityGroupsOn(state);
      MAP_GROUPS.forEach((k) => {
        const b = api.controls.querySelector(k === "areas" ? "button[data-areas]" : `button[data-show="${k}"]`);
        if (!b) return;
        const on = k === "areas" ? !state.areasOff : state.show.has(k), faint = k === "areas" ? SHOW_RULES.areasFaint(state, Z.folder) : ents;
        b.classList.toggle("blass", on && faint);
        b.title = MAP_TIPS[k];
      });
      // the signs and tooltips of the chips of the edges follow "Proofs" and "Statements" (see EDGE_ENDS)
      // the segment chosen is hatched while "Show all edges" is on and a group of nodes it needs is not shown (todo B175, spec
      // sections 2 and 4, decision 4; only on the map layout, where nodes are drawn)
      const missing = state.layout === "e2" && SHOW_RULES.edgesHatched(state) ? SHOW_RULES.missingFor(state, [...state.kinds][0]) : [];
      api.controls.querySelectorAll("button[data-ends]").forEach((b) => {
        const k = b.dataset.ends, hatched = missing.length > 0 && state.kinds.has(k);
        b.innerHTML = edgeSymbol(edgeEnds(k, state));
        b.classList.toggle("schraffiert", hatched);
        window.AREA_TIP.setRich(b, edgeTip(k));
      });
      api.controls.querySelectorAll("button[data-show]").forEach((b) => {
        const k = b.dataset.show;
        b.classList.toggle("an", state.show.has(k));
      });
      // the check box "external edges": checked as chosen, drawn back while "Show all edges" is off (todo B143)
      const ext = api.controls.querySelector("#c-ext");
      if (ext) { ext.checked = !!state.ext; ext.closest("label").classList.toggle("zurueck", !state.show.has("edges")); }
      // the check box "Hide orphans" (todo B612): checked as chosen, disabled and drawn back while "Show all edges" is off
      const orph = api.controls.querySelector("#c-orphans");
      if (orph) { orph.checked = !!state.hideOrphans; orph.disabled = !state.show.has("edges"); orph.closest("label").classList.toggle("zurueck", !state.show.has("edges")); }
      // the points of the areas: hidden while Areas is off (class ohne-gebietsknoten); in focus faint (class fokus-knoten, the
      // rule areasFaint of the button above; todo B226), on the map beside entities faint through entitaeten-sichtbar
      // (area-map-nodes.js)
      const pic = document.querySelector("svg.area-graph");
      if (pic) { pic.classList.toggle("ohne-gebietsknoten", !!state.areasOff); pic.classList.toggle("gebietsnamen-ohne-knoten", !!state.areasOff && !SHOW_RULES.kindShown(state) && !Z.folder); pic.classList.toggle("fokus-knoten", !!Z.folder && SHOW_RULES.areasFaint(state, Z.folder)); pic.classList.toggle("tg-knoten-an", state.show.has("subareas")); }
      // the road map view (todo B490.8, B667): in the panel "Display" background, form of the borders, gap and cells have no
      // effect there, because the ground replaces them; "Show borders" draws the borders of the diagram on the ground;
      // everything else acts as in the diagram
      const rm = !!(deps.roadmapOn && deps.roadmapOn());
      api.controls.querySelectorAll('button[data-bg], button[data-borders], #c-gap, #c-grid').forEach((b) => {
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
