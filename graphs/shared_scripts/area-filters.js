// The panel "Filters" of the toolbar of areas.html and the line of the active filters (todo B334; user, 14 November 2026:
// "Filter für Konzepte und Sätze a) leichter zugänglicher b) einheitlicher c) ergonomischer"; variant B of
// skizzen/filters-b339-b2.html: "B finde ich gut", "1 nein 2 ja"). Importance and difficulty stay as chips in the
// toolbar (area-toolbar-*.js); every other filter is a facet of the panel, and every active facet is a chip in row 1 of the
// toolbar, ending 8 px before "↶ Back" (the button "Filters" stands in row 2 beside "Display ⚙", todo B409): name, value, ×. The
// chips take only the room free there before; the rest folds into "+ n more ▾", which unfolds them in a small list below it
// (todo B408), so that the height of the toolbar never depends on the filters (todo B400). The panel stands at the place of
// the info card and of the panel "Display", with their width and their frame; the three take turns (todos B401, B409).
//   SECTIONS    the rubrics of the panel in their order (todo B560): General, Statements (with the facets of their proofs), Methods, Theories; the edges
//               between statements last in Statements (user, 20 November 2026: "UnterRubrik Edges form statement to Statement muss
//               unter rubrik statements")
//   FACETS      the one table of the facets, in the order of the panel (at most twelve, todo B373, and the three switches of todo B617; no rubric Concepts since todo B713, its one facet "Type of concept" is gone): key (also the parameter
//               of the address), name, section, groups (the groups it applies to in words, shown in the panel), applies (the
//               groups of groupOf it filters), control, options, unit, def (the value without a filter; only facets with def
//               are kept in Z.facets) and test(value, n) (pure; called only when value !== def and the group of n is in
//               applies), optional chip(value) (the text of its chip, else the text of its control). applies may name
//               every group of groupOf, "proof" too (a node n with type "proof"). A new facet is one row here and, if it reads
//               a new field of a node, one line in facetNode of area-model.js; a new kind of control adds one branch to
//               control, norm and sync. Control "one": radio buttons, exactly one option (todo B540.8); control "pick": a dropdown, exactly one option (todo B560); control "switch": one check box drawn as the small slider of the page (class toggle), value "1" or "" (todo B617). The row "until" (control "timeline", todo B470) has no control in the panel: the
//               slider at the lower border (area-timeline.js) sets it; it replaces the facet "Year" of B350.
//   DEFAULTS    the values of the facets kept in Z.facets (area-zoom.js) while nothing is filtered: def of the rows
//   groupOf(n)  "concept" | "statement" | "conjecture" | "method" | "theory" | "proof" from n.type and n.kind
//   norm(key, value)   a value of the address or of a control as kept in Z.facets; anything invalid gives the default
//   stepLevels(value, level)   a facet with control "levels" (the chips ●1 … ●5 of the toolbar, todo B501.9) after a click on
//                      a chip: the rule diffStep of area-toolbar-rules.js; optional tip of a row: the tooltip of its title
//   passes(f, n)       pure: whether a node passes the facets f, by the test of every row; n = { type: "concept" | "theorem" |
//                      "method" | "theory", kind, proofs, year, stated, size, formalSystem, used, origProof, proofGraph,
//                      formalized } (area-model.js builds n, facetNode); origProof, proofGraph and formalized the facts of the
//                      three switches (todo B617); lists the lists of the node (the facet "Listed in")
//   facetsFor(groups), effective(f, groups)   the facets of the groups shown and the active ones among them (todo B501)
//   create(deps)       panelHtml(KG), chipsHtml(), sync(groups), close(), chipList(): the panel, its controls and the
//                      chips in the page; sync(groups) with the groups shown (filterGroups of area-model.js, passed by
//                      area-toolbar-zoom.js) shows only the facets of these groups; a facet set for a group not shown stays
//                      greyed (class ohne-wirkung) with the reason in the tooltip of its title, and only the facets with
//                      effect count in "Filters · n" (todo B501, F1 B, F3 A); without groups every facet is shown
//   deps: api (controls), Z (facets), util (esc, cap), setFacet(key, value)
// The panel has no facet of the types of statements, of the kinds of concepts or of the tags (todos B713, B714; user,
// 25 November 2026: "Type(s) für Sätze und Konzepte: erst mal entfernen -> Backlog", "► Tags: erst mal entfernen -> Backlog
// (sowohl Filter als auch Info-Karte)"); the parameters types=, kind= and tags= of older addresses are ignored. Filters have no chips (user, 16 November 2026: "Filter nicht als Pills"; todo B558, F4):
// the line of the chips in row 1 stays empty, "Filters · n" counts the active facets. No DOM outside create; loads in Node for
// tests/test-filters.js.
(function () {
  "use strict";
  // the rubrics of the panel (todo B560; user, 19 November 2026: "In Filters brauchen wir Rubriken für die verschiedenen Entitäten und eine
  // Rubrik General ganz oben. In General steht z.B. Person und Used by. Alle jetzigen Rubriken werden Unterrubriken"): General for the
  // facets of several kinds of entity, then one rubric per kind of entity; every facet a collapsible subsection of its rubric
  const SECTIONS = [{ id: "general", title: "General" }, { id: "statements", title: "Statements" },
    { id: "methods", title: "Methods" }, { id: "theories", title: "Theories" }];
  const G = typeof window !== "undefined" ? window : globalThis;
  // the rules of the timeline (area-timeline-rules.js after dating.js, loaded before this file; in Node read here; todo B470)
  if (!G.AREA_TIMELINE_RULES && typeof require === "function") G.AREA_TIMELINE_RULES = require("./area-timeline-rules.js");
  const TLR = G.AREA_TIMELINE_RULES;
  // the persons (todo B360.8): the register (persons.js, window.PERSONS; in Node globalThis.PERSONS) through person-roles.js,
  // loaded before this file; in Node read here. Built at the first call and kept.
  if (!G.PERSON_ROLES && typeof require === "function") G.PERSON_ROLES = require("./person-roles.js");
  let REG = null;
  const persons = () => REG || (REG = G.PERSON_ROLES.register(G.PERSONS || { persons: [] }));
  const FACETS = [
    // the person (todo B360.8; user, 17 November 2026: "Einbau der Personensuche im Filter, als Autocomplete", "Personensuche für
    // alle Entities"; plan reports/B360 2026-11-16 Personen/plan.md, task 9): the id of a person of the register, "" without a
    // filter. An entity passes when the person has a role at it or at one of its proofs (n.persons, facetNode of area-model.js);
    // whether a statement shows (the person stated it or took part in a proof that passes) decides statementShown of
    // area-model.js (todo B589). The control: a field with at most ten suggestions. No chip is drawn (only the chosen list
    // has one, sync); chip gives the name, so that the facet counts in "Filters · n"
    { key: "person", name: "Person", section: "general", groups: "all entities", applies: ["concept", "statement", "conjecture", "method", "theory"], control: "person", def: "",
      tip: "Entities by this person", test: (v, n) => !!n.persons && n.persons.has(v), chip: (v) => { const p = persons().byId.get(v); return p ? p.name : v; } },
    { key: "used", name: "Used by", section: "general", groups: "concepts, statements, methods", applies: ["concept", "statement", "conjecture", "method"], control: "atleast", options: [5, 10, 20, 50], unit: "others", def: 0,
      tip: "Entities used by at least this many others.\nA concept counts the concepts defined with it and the statements that mention it.\nA statement counts the statements that use it in one of their proofs.\nA method counts the statements whose proofs use it.",
      test: (v, n) => (n.used || 0) >= v },
    // the list a node is listed in (todo B558, B591.6; user, 22 November 2026, F4: "Zugehörigkeit zu einer Liste wird über Tags
    // oder andere Filtereigenschaften gesteuert. Im Filter-Panel sollten also diese Tags zu sehen und auswählbar sein"): the id
    // of one list of collections.js, "" without; radio buttons with every list (control "one"); an older address with several
    // lists takes the first (single; todo B437: one list at a time). A node passes when it is a member (n.lists, facetNode of
    // area-model.js; a theorem also by one of its proofs); a list with filterOnly lets every node pass, the filters of its row of
    // graphs/ACTIONS.md do the work (n.listAll). Choosing a list in "Explore" sets this facet; the settings it switches besides are
    // its row list:<id> of graphs/ACTIONS.md. Not counted in "Filters · n" (todo B437), no chip
    { key: "lists", name: "Listed in", section: null /* not in the panel (user, 23 November 2026: "Listed in steht noch immer in Filters - raus!"); chosen in Explore, taken away by the chip "List: … ×" (B620) */, groups: "all entities", applies: ["concept", "statement", "conjecture", "method", "theory", "proof"], control: "one", single: true,
      get options() { return listOptions(); }, def: "", tip: "Entities in this list", test: (v, n) => !!n.listAll || (!!n.lists && n.lists.has(v)) },
    { key: "proofs", name: "Number of proofs", section: "statements", groups: "statements", applies: ["statement"], control: "atleast", options: [2, 3, 4, 5], unit: "proofs", def: 0,
      test: (v, n) => (n.proofs || 0) >= v },
    // the difficulty of the easiest proof (todo B501; todo B697: key proofdiff, the address proofund of before still read; user, 17 November 2026: "Filter, der nur die Sätze anzeigen soll,
    // deren einfachster Beweis komplex ist (nach der Einschätzung)"; F4 A): n.easiestProof is
    // FORMAL_AI.summary(t).easiestProofComplexity (formal-ai.js); a statement without a proof with a value does not pass.
    // The control: the chips ●1 … ●5 of the toolbar with their click rule (control "levels"; todo B501.9; user, 17 November
    // 2026: "Auswahl identisch wie in der Toolbar (selbe Klick logik, select/unselect kann entfallen)", "Easiest kann auch weg")
    { key: "proofdiff", name: "Proof difficulty", section: "statements", groups: "statements", applies: ["statement"], control: "levels",
      tip: "The difficulty of the easiest proof of a statement counts.\nStatements without a rated proof do not pass.",
      options: [["1", "1 (easy)"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5 (hard)"]], def: "all",
      test: (v, n) => n.easiestProof != null && v.split(",").includes(String(n.easiestProof)) },
    // Three switches (todo B617; user, 22 November 2026: "zwei checkbox-Slider with original proof (gemeint ist: an einem der
    // Beweise ein Original-Paper oder so) und with proof graphs und with formalizations (wird für die entsprechenden
    // Explore-Listen gebraucht)"): value "1" on, "" off (no filter); the rules are those of originalProofs, writtenProofGraphs
    // and leanFormalized of tests/collection-rules.js, the facts come from facetNode of area-model.js. The lists of the section
    // "In depth" of the panel "Explore" are presets of them (filterOnly, their rows in graphs/ACTIONS.md)
    { key: "orig", name: "With original proof", section: "statements", groups: "statements", applies: ["statement"], control: "switch", def: "",
      tip: "Statements with a proof whose original paper the data link.", test: (v, n) => !!n.origProof, chip: () => "on" },
    { key: "pgraph", name: "With proof graphs", section: "statements", groups: "statements", applies: ["statement"], control: "switch", def: "",
      tip: "Statements with a proof whose premises an AI model derived from a written proof (reconstruction B).", test: (v, n) => !!n.proofGraph, chip: () => "on" },
    { key: "formal", name: "With formalizations", section: "statements", groups: "statements", applies: ["statement"], control: "switch", def: "",
      tip: "Statements with a complete formalization in Lean or another proof assistant, or with a proof graph derived from a Lean proof (reconstruction C).", test: (v, n) => !!n.formalized, chip: () => "on" },
    { key: "mkind", name: "Kind of method", section: "methods", groups: "methods", applies: ["method"], control: "choice", options: [["tool", "tools"], ["step", "steps"]], def: "all",
      test: (v, n) => v.split(",").includes(n.size) },
    { key: "ykind", name: "Kind of theory", section: "theories", groups: "theories", applies: ["theory"], control: "choice", options: [["theory", "theories"], ["formal", "formal systems"], ["program", "programs"]], def: "all",
      test: (v, n) => v.split(",").includes(n.formalSystem ? "formal" : n.kind) },
    // the timeline (todo B470; user, 17 November 2026: "Der Regler soll den Filter ersetzen", the facet "Year" of B350): the
    // year of the slider at the lower border (area-timeline.js), null while the slider is hidden; a node passes when it was
    // known by that year (AREA_TIMELINE_RULES.knownAt). No control in the panel, no chip (user, 17 November 2026: "FILTER HABEN
    // keinen Chip"), not counted in "Filters · n", not taken away by "Clear all"
    { key: "until", name: "Until", section: null, groups: "all nodes", applies: ["concept", "statement", "conjecture", "method", "theory"], control: "timeline", def: null,
      test: (v, n) => TLR.knownAt(n, v), chip: () => null },
    // the start of the interval of the timeline (todo B679; user, 24 November 2026: "2 Timeslider, nur für Zeitintervalle, nur
    // der erste läuft"): the year of the second slider, null at its left end (2000 BC) and while the timeline is hidden; with
    // until a node passes when one of its events lies in [from, until] (AREA_TIMELINE_RULES.eventIn). As "until": no control in
    // the panel, no chip, not counted, not taken away by "Clear all"
    { key: "from", name: "From", section: null, groups: "all nodes", applies: ["concept", "statement", "conjecture", "method", "theory"], control: "timeline", def: null,
      test: (v, n, f) => TLR.eventIn(n, v, f && f.until), chip: () => null },
  ];
  // the options of the facet "Listed in": none, then every list of collections.js (window.COLLECTIONS, loaded before this file;
  // in Node the caller sets globalThis.COLLECTIONS), read at the first call and kept
  let LIST_OPTIONS = null;
  function listOptions() {
    if (LIST_OPTIONS) return LIST_OPTIONS;
    const C = G.COLLECTIONS;
    const out = [["", "none"]].concat(((C && C.items) || []).filter((it) => it.kind === "list").map((it) => [it.id, it.title])); // also the hidden lists: their rows of ACTIONS.md and old addresses stay valid; the facet has no control in the panel (B629)
    if (C) LIST_OPTIONS = out;
    return out;
  }
  // the rule of the chips ● (area-toolbar-rules.js, loaded before this file; in Node read here)
  if (!G.AREA_TOOLBAR_RULES && typeof require === "function") G.AREA_TOOLBAR_RULES = require("./area-toolbar-rules.js");
  // stepLevels(value, level): the value of a facet with control "levels" after a click on the chip of level, by the rule of
  // the chips ● of the toolbar (diffStep); the value unchanged for an invalid level
  const stepLevels = (value, level) => { const v = G.AREA_TOOLBAR_RULES.diffStep(value == null ? "all" : value, level); return v == null ? value : v; };
  const DEFAULTS = Object.fromEntries(FACETS.filter((F) => "def" in F).map((F) => [F.key, F.def]));
  const facetOf = (key) => FACETS.find((f) => f.key === key);
  const groupOf = (n) => (n.type === "theorem" ? (n.kind === "conjecture" ? "conjecture" : "statement") : n.type);
  function norm(key, value) {
    const F = facetOf(key), v = value == null ? "" : String(value);
    if (!F || !("def" in F)) return undefined;
    if (F.control === "atleast") { const n = Math.floor(Number(v)); return n >= 2 && n <= 999 ? n : 0; }
    if (F.control === "timeline") return key === "from" ? TLR.normFrom(v) : TLR.norm(v);
    if (F.control === "person") return persons().byId.has(v) ? v : "";
    if (F.control === "switch") return v === "1" ? "1" : "";
    // single: an older address with several values takes the first known one; unknown ids drop out (the lists, todo B437,
    // B558.7)
    const w = F.single ? (v.split(",").find((x) => (F.options || []).some(([k]) => k === x)) || "") : v;
    if (F.control === "one" || F.control === "pick") return F.options.some(([k]) => k === w) ? w : F.def;
    // a choice: the options chosen in the order of the table; none or all of them is "all"
    const on = F.options.map(([k]) => k).filter((k) => v.split(",").includes(k));
    return !on.length || on.length === F.options.length ? "all" : on.join(",");
  }
  function passes(f, n, includeTimeline = true) {
    if (!f || !n) return true;
    const g = groupOf(n);
    return FACETS.every((F) => (!includeTimeline && (F.key === "from" || F.key === "until")) || !F.test || f[F.key] == null || f[F.key] === F.def || !F.applies.includes(g) || F.test(f[F.key], n, f));
  }
  const active = (f) => Object.keys(DEFAULTS).filter((k) => f && f[k] !== DEFAULTS[k] && f[k] != null);
  // The facets of the groups shown (todo B501; user, 17 November 2026: "Filter beschränken auf die Knotentypen, die gerade
  // angezeigt werden"): groups the groups of groupOf shown on the page (filterGroups of area-model.js). facetsFor(groups): the keys of the facets of the panel whose applies
  // names one of the groups, in the order of FACETS; effective(f, groups): the keys of active(f) among them. A facet set but
  // without effect stays in Z.facets and in the address and acts again when its group is shown (F2 A).
  const facetsFor = (groups) => FACETS.filter((F) => F.section && F.applies.some((g) => (groups || []).includes(g))).map((F) => F.key);
  const effective = (f, groups) => { const on = facetsFor(groups); return active(f).filter((k) => on.includes(k)); };

  function create(deps) {
    const { api, Z, util, setFacet } = (window.AREA_DEPS || ((d) => d))(deps, "area-filters.js");
    // the panel "Explore" at its section of a list (showCollection of area-explore.js), for a click on the chip of a list (B620)
    const showCollection = deps.showCollection || (() => {});
    const { esc, cap } = util;
    const C = () => api.controls;
    const head = (F, extra) => `<div class="fp-name"><b>${F.name}</b><span>${F.groups}</span>${extra || ""}</div>`;
    // the control of one facet
    // no numbers in the panel (todo B560; user, 19 November 2026: "In filters die Zahlen rausnehmen. Verwirren nur")
    function control(F) {
      if (F.control === "atleast") return `At least <select data-facet="${F.key}"><option value="0">any</option>${F.options.map((n) => `<option value="${n}">${n}</option>`).join("")}</select> ${F.unit}`;
      // the chips ●1 … ●5 of the toolbar, drawn by the same function (todo B501.9, R3), in a group of the same classes
      if (F.control === "levels") { const T = window.AREA_TOOLBAR.common; return `<span class="fs-gruppe fs-schwierig">${T.diffChips(T.PROOF_DIFF_TIP, (l) => `data-facet-level="${F.key}" data-level="${l}"`)}</span>`; }
      // every facet with check boxes has "Select all" and "Unselect all" (todo B406; user, 16 November 2026: "jede Filterrubrik mit
      // mehreren Checkboxen braucht Select/Unselect all")
      if (F.control === "choice") return `<div class="typ-alle"><button class="typ-alle-knopf" data-facet-all="${F.key}" data-on="1">Select all</button><button class="typ-alle-knopf" data-facet-all="${F.key}" data-on="0">Unselect all</button></div>` +
        F.options.map(([k, t, help]) => `<label${help ? ` title="${esc(help)}"` : ""}><input type="checkbox" data-facet-option="${F.key}" value="${k}"> ${cap(t)}</label>`).join("");
      // radio buttons, exactly one option (todo B540.8)
      // a dropdown, exactly one option (todo B560)
      if (F.control === "pick") return `<select data-facet="${F.key}">${F.options.map(([k, t]) => `<option value="${esc(k)}">${esc(t)}</option>`).join("")}</select>`;
      if (F.control === "one") return F.options.map(([k, t]) => `<label><input type="radio" name="facet-${F.key}" data-facet-one="${F.key}" value="${esc(k)}"> ${esc(t)}</label>`).join("");
      // a field with suggestions (todo B360.8): one person at a time, the name of the person chosen stands in the field, × takes
      // the filter away
      if (F.control === "person") return `<div class="fp-person"><input type="text" data-facet-person="${F.key}" placeholder="Name of a person" autocomplete="off" spellcheck="false" title="${esc(F.tip)}">` +
        `<button class="fc-weg" data-facet-person-clear="${F.key}">×</button><div class="fp-vorschlaege" hidden></div></div>`;
      return "";
    }
    // the funnel of the button "Filters" (todo B409; user, 16 November 2026: "Filters Knopf mit Trichter statt Dreieck"), 16 px
    // in the colour of the text of the button, as the signs of the buttons of the groups
    const FUNNEL = window.TOOLBAR_ICONS.funnel;
    // the button "Filters" with its panel (afterControls of area-toolbar-zoom.js puts it into row 2 beside "Display ⚙"; the panel
    // is fixed at the place of the info card, area-graph.css). The panel has the frame of the panel "Display" (todo B409; user:
    // "Filter-Karte wie Display-Karte gestalten (selbe Schriften für Überschriften etc. selbe Trenner)"): head .pkopf with
    // its ×, one <section> with an <h4> per section, one CSS for both (R3)
    function panelHtml() {
      // every facet one collapsible subsection (todo B428) in the box of its rubric (todo B560), both in the order of SECTIONS and
      // FACETS; a rubric without a facet is left out, a rubric whose facets are all hidden is hidden (sync)
      // a switch (todo B617) is one row without a collapsible subsection: the slider of the page and the name, the rule in its tooltip
      const switchRow = (F) => `<div class="fp-facette fp-schalter" data-facette="${F.key}" data-psec="filter-${F.key}" data-fp-sub="1"><label class="toggle" title="${esc(F.tip)}"><input type="checkbox" data-facet-switch="${F.key}"><span class="regler"></span><span class="p-titel">${esc(F.name)}</span></label></div>`;
      const facet = (F) => F.control === "switch" ? switchRow(F) : window.PANEL_UI.section("filter-" + F.key, F.name, `<div class="fp-facette" data-facette="${F.key}"><div class="fp-wert">${control(F)}</div></div>`, { attrs: ' data-fp-sub="1"' });
      const rubric = (S) => { const fs = FACETS.filter((F) => F.section === S.id); return fs.length ? window.PANEL_UI.section("filter-rubric-" + S.id, S.title, fs.map(facet).join(""), { attrs: ` data-fp-rubric="${S.id}"` }) : ""; };
      return `<span class="filter-wahl"><button class="typ-knopf" id="c-filters"><span class="knopf-text">Filters</span><b class="filter-zahl"></b>${FUNNEL}</button>` +
        `<div class="filter-panel schwebe-karte" hidden><div class="pkopf schwebe-kopf"><span>Filters</span><button class="zu-knopf" data-filter-close="1">×</button></div>` +
        `<p class="fp-leer" hidden>No entities shown. Switch on concepts, statements, conjectures, methods or theories to filter them.</p>${SECTIONS.map(rubric).join("")}` +
        `<div class="fp-fuss"><button class="typ-alle-knopf" data-filter-clear="1">Clear all</button></div></div></span>`;
    }
    // the chips of the active filters, in the one row of the toolbar before "Filters" (afterControls of area-toolbar-zoom.js)
    const chipsHtml = () => `<span class="filter-chips"></span>`;
    const panel = () => C().querySelector(".filter-panel");
    // open or closed is state here, so that the panel drawn again with the toolbar keeps it (sync). The panel covers the info card
    // while it is open (todo B401); "Explore", "Filters" and "Display" do not close one another, may overlap and can be moved
    // (todo B453; user, 16 November 2026: "Explore Filters Display überlagern einander, keiner schließt den anderen, alle drei
    // sind move-bar, auch Filter")
    let isOpen = false;
    function setOpen(on) {
      if (on === isOpen) return false;
      isOpen = on;
      const p = panel();
      if (p) p.hidden = !on;
      const fb = document.getElementById("c-filters");
      if (fb) fb.classList.toggle("an", on);
      if (on && p) window.PANEL_UI.front(p); else window.PANEL_UI.restack();
      return true;
    }
    const close = () => setOpen(false);
    // the active filters as chips: [key, name, value, attribute of its ×]
    function chipList() {
      const f = Z.facets || DEFAULTS, out = [];
      FACETS.forEach((F) => {
        const v = f[F.key];
        if (v === DEFAULTS[F.key] || v == null) return;
        if (F.control === "atleast") out.push([F.key, F.name, "≥ " + v]);
        else if (F.chip) { const c = F.chip(v); if (c != null) out.push([F.key, F.name, c]); }
        else out.push([F.key, F.name, v.split(",").map((k) => (F.options.find((o) => o[0] === k) || [k, k])[1]).join(", ")]);
      });
      return out;
    }
    // the controls of the panel, the number in the button and the chips after the state
    let lastGroups = null;
    function sync(groups) {
      if (groups !== undefined) lastGroups = groups;
      const root = C(), f = Z.facets || DEFAULTS;
      if (!root.querySelector(".filter-wahl")) { setOpen(false); return; }
      panel().hidden = !isOpen;
      // the toolbar drawn anew draws the panels anew: their places in the stack again (todo B453)
      window.PANEL_UI.restack();
      root.querySelectorAll("select[data-facet]").forEach((s) => { const v = String(f[s.dataset.facet] || 0); if (![...s.options].some((o) => o.value === v)) s.insertAdjacentHTML("beforeend", `<option value="${esc(v)}">${esc(v)}</option>`); s.value = v; });
      root.querySelectorAll("input[data-facet-option]").forEach((x) => { const v = f[x.dataset.facetOption]; x.checked = v === "all" || String(v).split(",").includes(x.value); });
      root.querySelectorAll("input[data-facet-one]").forEach((x) => { x.checked = String(f[x.dataset.facetOne]) === x.value; });
      root.querySelectorAll("input[data-facet-switch]").forEach((x) => { x.checked = f[x.dataset.facetSwitch] === "1"; });
      root.querySelectorAll("[data-facet-level]").forEach((b) => { const v = f[b.dataset.facetLevel]; b.classList.toggle("an", v === "all" || String(v).split(",").includes(b.dataset.level)); });
      // the field "Person": the name of the person chosen, unless someone is typing in it
      root.querySelectorAll("input[data-facet-person]").forEach((x) => { if (document.activeElement !== x) x.value = personName(f[x.dataset.facetPerson]); });
      const chips = chipList(), z = root.querySelector(".filter-zahl"), btn = root.querySelector("#c-filters");
      // the chosen list has its chip but does not count among the filters (todo B437; user, 16 November 2026: "Wenn
      // Explore-Einträge gewählt wurden (immer nur einer!), erhöht das die Zahl angewendeter Filter nicht!!")
      // only the facets of the groups shown are offered, counted and marked as active (todo B501): a facet of a group not shown
      // is hidden even while it is set, and its rubric is not marked (todo B560; user, 19 November 2026: "Statement Rubrik in
      // Filter: nicht rot und nicht zeigen, wenn [Statements nicht asugewählt sind"); it acts again when its group is shown
      const on = lastGroups ? facetsFor(lastGroups) : FACETS.map((F) => F.key);
      const counted = chips.filter((c) => c[0] !== "lists" && on.includes(c[0])).length;
      if (z) z.textContent = counted ? " · " + counted : "";
      if (btn) btn.classList.toggle("an", isOpen);
      root.querySelectorAll(".fp-facette").forEach((x) => x.classList.toggle("aktiv", on.includes(x.dataset.facette) && chips.some((c) => c[0] === x.dataset.facette)));
      FACETS.filter((F) => F.section).forEach((F) => {
        const sec = root.querySelector(`[data-psec="filter-${F.key}"]`);
        if (!sec) return;
        // the title of a subsection, or the label of a switch (todo B617)
        const shown = on.includes(F.key), sum = sec.querySelector("summary") || sec.querySelector("label.toggle");
        sec.hidden = !shown;
        if (sum) { if (F.tip) sum.title = F.tip; else sum.removeAttribute("title"); }
      });
      // a rubric is hidden while all its facets are hidden (todo B560)
      root.querySelectorAll("details[data-fp-rubric]").forEach((r) => { r.hidden = ![...r.querySelectorAll("[data-fp-sub]")].some((d) => !d.hidden); });
      const leer = root.querySelector(".fp-leer");
      const none = !!(lastGroups && !lastGroups.length);
      if (leer) leer.hidden = !none;
      // without entities shown there is nothing to clear (user, 20 November 2026: "Clear all weg wenn keine entities shown")
      const fuss = root.querySelector(".fp-fuss");
      if (fuss) fuss.hidden = none;
      // the chip of the list chosen, the one chip in row 1 (todo B620; user, 22 November 2026: "BUG Chip zum Schließen der
      // Explore-Liste ist verschwunden"; filters have no chips, todo B558 F4): "List: <name> ×"; a click on it opens "Explore"
      // at the list, the × takes the list away (setFacet, which gives back the settings of its row list:<id> of ACTIONS.md)
      const box = root.querySelector(".filter-chips");
      if (box) {
        const id = f.lists, it = id && window.COLLECTIONS ? window.COLLECTIONS.items.find((x) => x.id === id) : null;
        const html = it ? `<span class="filter-chip" data-filter-list="${esc(id)}" ${it.short && it.short !== it.title ? ` title="${esc(it.title)}"` : ""}><span>List: <b>${esc(it.short || it.title)}</b></span><button class="fc-weg" data-zlist-off="1">×</button></span>` : "";
        if (box.dataset.html !== html) { box.dataset.html = html; box.innerHTML = html; }
      }
    }
    // "Clear all" leaves the timeline alone: its slider does not stand in the panel (todo B470)
    const reset = () => {
      Object.keys(DEFAULTS).filter((k) => facetOf(k).control !== "timeline" && k !== "lists" /* the list chosen stays: it is not in the panel, its chip takes it away (23 November 2026) */).forEach((k) => setFacet(k, DEFAULTS[k]));
    };
    // the buttons of the panel act in every state: map, focus, proof tree, "Explore" open (todo B408)
    C().addEventListener("click", (ev) => {
      const t = ev.target;
      if (t.closest("#c-filters")) {
        if (isOpen) window.PANEL_UI.front(panel()); else setOpen(true);
        return;
      }
      if (t.closest("[data-filter-close]")) { close(); return; }
      if (t.closest("[data-filter-clear]")) { reset(); return; }
      // the chip of the list chosen (todo B620): × takes it away, a click elsewhere on it opens "Explore" at the list
      if (t.closest("[data-zlist-off]")) { setFacet("lists", ""); return; }
      const lc = t.closest("[data-filter-list]");
      if (lc) { showCollection(lc.dataset.filterList); return; }
      const lv = t.closest("[data-facet-level]");
      if (lv) { const key = lv.dataset.facetLevel; setFacet(key, stepLevels((Z.facets || DEFAULTS)[key], lv.dataset.level)); return; }
      const fa = t.closest("[data-facet-all]");
      // "Unselect all" only clears the boxes (none chosen means no filter, norm); the next box checked chooses that option alone
      if (fa) {
        const on = fa.dataset.on === "1";
        C().querySelectorAll(`input[data-facet-option="${fa.dataset.facetAll}"]`).forEach((x) => { x.checked = on; });
        if (on) setFacet(fa.dataset.facetAll, "all");
        return;
      }
    });
    // The field "Person" (todo B360.8): typing shows at most ten suggestions (suggest), ↓ and ↑ move the mark, Enter or a click
    // chooses; leaving the field hides them and shows the name chosen again
    let pick = 0;
    const listOf = (x) => x.parentNode.querySelector(".fp-vorschlaege");
    function showSuggestions(x) {
      const box = listOf(x), hits = suggest(x.value);
      pick = Math.max(0, Math.min(pick, hits.length - 1));
      // only the name, no number (todo B560; user, 19 November 2026: "In filters die Zahlen rausnehmen. Verwirren nur")
      box.innerHTML = hits.map((p, i) => `<div class="fp-vorschlag${i === pick ? " aktiv" : ""}" data-person-id="${esc(p.id)}" data-facet-key="${x.dataset.facetPerson}">${esc(p.name)}</div>`).join("");
      box.hidden = !hits.length;
    }
    const choosePerson = (key, id, x) => { if (x) { listOf(x).hidden = true; x.blur(); } setFacet(key, id); };
    C().addEventListener("input", (ev) => { const x = ev.target.closest && ev.target.closest("input[data-facet-person]"); if (x) { pick = 0; showSuggestions(x); } });
    C().addEventListener("keydown", (ev) => {
      const x = ev.target.closest && ev.target.closest("input[data-facet-person]");
      if (!x) return;
      ev.stopPropagation();
      const rows = [...listOf(x).querySelectorAll("[data-person-id]")];
      if (ev.key === "ArrowDown" || ev.key === "ArrowUp") { ev.preventDefault(); pick += ev.key === "ArrowDown" ? 1 : -1; showSuggestions(x); }
      else if (ev.key === "Enter") { ev.preventDefault(); const r = rows[pick] || rows[0]; if (r) choosePerson(x.dataset.facetPerson, r.dataset.personId, x); }
    });
    // a click on a suggestion must not take the focus from the field before it counts
    C().addEventListener("mousedown", (ev) => { if (ev.target.closest && ev.target.closest(".fp-vorschlaege")) ev.preventDefault(); });
    C().addEventListener("focusout", (ev) => {
      const x = ev.target.closest && ev.target.closest("input[data-facet-person]");
      if (x) { listOf(x).hidden = true; x.value = personName((Z.facets || DEFAULTS)[x.dataset.facetPerson]); }
    });
    C().addEventListener("click", (ev) => {
      const t = ev.target, r = t.closest("[data-person-id]"), cl = t.closest("[data-facet-person-clear]");
      if (r) { choosePerson(r.dataset.facetKey, r.dataset.personId, r.closest(".fp-person").querySelector("input")); return; }
      if (cl) { const x = cl.parentNode.querySelector("input"); x.value = ""; listOf(x).hidden = true; setFacet(cl.dataset.facetPersonClear, ""); }
    });
    C().addEventListener("change", (ev) => {
      const t = ev.target, d = t.dataset;
      if (d.facetPerson) return;
      if (d.facet) { setFacet(d.facet, t.value); return; }
      if (d.facetOne) { if (t.checked) setFacet(d.facetOne, t.value); return; }
      if (d.facetSwitch) { setFacet(d.facetSwitch, t.checked ? "1" : ""); return; }
      if (d.facetOption) setFacet(d.facetOption, [...C().querySelectorAll(`input[data-facet-option="${d.facetOption}"]`)].filter((x) => x.checked).map((x) => x.value).join(",") || "none");
    });
    return { panelHtml, chipsHtml, sync, close, chipList, setOpen, isOpen: () => isOpen };
  }
  // the number of entities of every person (PERSON_ROLES.index and countOf; statements and proofs independently, todo B532) over the data of
  // the page (AREA_DATA); empty without it (Node). Built at the first call and kept.
  let COUNT = null;
  function counts() {
    if (COUNT) return COUNT;
    COUNT = new Map();
    const D = G.AREA_DATA && G.AREA_DATA.get && G.AREA_DATA.get();
    if (!D) return COUNT;
    const L = (a, field) => (D.data(a, field) || {})[field] || [];
    const idx = G.PERSON_ROLES.index(D.areas().map((a) => ({ prefix: a.prefix, concepts: L(a, "concepts"), theorems: L(a, "theorems"), methods: L(a, "methods"), theories: L(a, "theories") })));
    idx.forEach((keys, id) => COUNT.set(id, G.PERSON_ROLES.countOf(keys)));
    return COUNT;
  }
  const countOf = (id) => counts().get(id) || 0;
  // the suggestions of the field "Person" for a text: at most ten persons whose name, short name or alias equals the text or
  // begins with it (also a word of it; PERSON_ROLES.register().find), the exact ones first, each part by the number of their
  // entities (most first, else in the order of the register); with the data of the page only persons with an entity; [] for an
  // empty text
  function suggest(text) {
    const exact = persons().find(text), C = counts(), by = (a, b) => countOf(b.id) - countOf(a.id);
    const rest = persons().find(text, { prefix: true }).filter((p) => !exact.includes(p));
    return exact.slice().sort(by).concat(rest.slice().sort(by)).filter((p) => !C.size || C.get(p.id)).slice(0, 10);
  }
  const personName = (id) => { const p = persons().byId.get(id); return p ? p.name : ""; };
  const FILTERS = { SECTIONS, FACETS, DEFAULTS, groupOf, norm, stepLevels, passes, active, facetsFor, effective, suggest, personName, create };
  if (typeof window !== "undefined") // the symbols of the buttons "Explore", "Filters" and "Display" in one place (todo B427; user, 16 November 2026: "in gleicher
// Größe und Anmutung wie Filter, insbesondere grau"): 16 px, line width 1.4, currentColor; grey by the class leisten-symbol
window.TOOLBAR_ICONS = (() => {
  const svg = (cls, body) => `<svg class="leisten-symbol ${cls}" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  return {
    funnel: svg("trichter", '<path d="M2.5 3.5h11l-4.3 5v4.2l-2.4 1.3v-5.5z"/>'),
    compass: svg("kompass", '<circle cx="8" cy="8" r="6.2"/><path d="M10.6 5.4l-1.5 3.7-3.7 1.5 1.5-3.7z"/>'),
    sliders: svg("regler", '<path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11"/><circle cx="5.5" cy="4.5" r="1.3" fill="#fff"/><circle cx="10.5" cy="8" r="1.3" fill="#fff"/><circle cx="7" cy="11.5" r="1.3" fill="#fff"/>')
  };
})();
// one collapsible section for the panels "Display" and "Filters" (todo B428; user, 16 November 2026: "Alle Abschnitte (auch in
// Display und Filter) auf- und zuklappbar (wie in Legende/Areas und Explore) - große Vereinheitlichung"): a <details> with the
// triangle, the title and an optional ⓘ; no grey line under the title (user, 16 November 2026: "graue Erläuterungen in Filters
// raus"). Which sections
// are closed is kept in the browser, not in the address.
if (typeof window !== "undefined") window.PANEL_UI = (() => {
  // The stack of the panels "Explore", "Filters" and "Display" (todo B453; user, 16 November 2026: "Explore, Filter, Display
  // dürfen nicht exakt gleiche Breite und x-Abstand haben, sonst sieht man die untere Grenze nicht"; "Ja, so umsetzen mit
  // Schatten und Grundtönen"): the panel opened or touched last lies on top at its place (class vorn, a stronger shadow); each
  // open panel below it moves 14 px to the left and 10 px down per step, so that a strip of it shows in every one of the six
  // orders. order: the kinds from the top; front(el) puts the panel of el on top, restack() applies the order (after opening,
  // closing and drawing a panel anew).
  const KINDS = [["card", "infokarte"], ["explore", "explore-panel"], ["filters", "filter-panel"], ["display", "display-panel"]];
  const order = KINDS.map(([k]) => k);
  const kindOf = (el) => (KINDS.find(([, c]) => el && el.classList && el.classList.contains(c)) || [])[0];
  const isOpen = (el) => !!el && !el.hidden && (!el.classList.contains("display-panel") || el.classList.contains("offen"));
  function restack() {
    let rank = 0;
    order.forEach((k) => {
      const el = document.querySelector("." + KINDS.find(([x]) => x === k)[1]);
      if (!el) return;
      if (!isOpen(el)) { el.classList.remove("vorn"); el.style.transform = ""; el.style.zIndex = ""; return; }
      const r = rank++;
      el.classList.toggle("vorn", r === 0);
      el.style.transform = r ? `translate(${-14 * r}px, ${10 * r}px)` : "";
      // one scale for all four (the toolbar makes no stacking level of its own, area-graph.css): on top 35, each below one less
      el.style.zIndex = String(35 - r);
    });
  }
  function front(el) {
    const k = kindOf(el);
    if (!k) return;
    order.splice(order.indexOf(k), 1);
    order.unshift(k);
    restack();
  }
  const KEY = "areas-panel-closed";
  const closed = (() => { try { return new Set(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch (e) { return new Set(); } })();
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify([...closed])); } catch (e) { /* storage blocked */ } };
  const section = (id, title, inner, o) => {
    o = o || {};
    return `<details class="p-abschnitt" data-psec="${id}"${closed.has(id) ? "" : " open"}${o.attrs || ""}><summary class="p-skopf"><span class="p-titel">${title}</span>` +
      (o.info ? `<span class="erkl-i" title="${o.info}">ⓘ</span>` : "") + `</summary>` +
      `<div class="p-inhalt">${inner}</div></details>`;
  };
  document.addEventListener("toggle", (ev) => {
    const d = ev.target;
    if (!d || !d.matches || !d.matches("details.p-abschnitt")) return;
    if (d.open) closed.delete(d.dataset.psec); else closed.add(d.dataset.psec);
    keep();
  }, true);
  const defaultOrder = KINDS.map(([key]) => key);
  function restoreOrder(saved = defaultOrder) {
    order.splice(0, order.length, ...saved);
    restack();
  }
  return { section, front, restack, order: () => order.slice(), restoreOrder };
})();
  if (typeof window !== "undefined") window.AREA_FILTERS = FILTERS;
  if (typeof module !== "undefined") module.exports = FILTERS;
})();
