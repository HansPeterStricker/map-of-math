// The panel "Filters" of the toolbar of areas.html and the line of the active filters (todo B334; user, 14 November 2026:
// "Filter für Konzepte und Sätze a) leichter zugänglicher b) einheitlicher c) ergonomischer"; variant B of
// skizzen/filters-b339-b2.html: "B finde ich gut", "1 nein 2 ja"). Importance and difficulty stay as chips in the
// toolbar (area-toolbar-*.js); every other filter is a facet of the panel, and every active facet is a chip in row 1 of the
// toolbar, ending 8 px before "↶ Back" (the button "Filters" stands in the row of the toolbar before "↶ Back", todo B409, B873): name, value, ×. The
// chips take only the room free there before; the rest folds into "+ n more ▾", which unfolds them in a small list below it
// (todo B408), so that the height of the toolbar never depends on the filters (todo B400). The panel stands at the place of
// the info card, with its width and frame (todos B401, B409).
//   SECTIONS    the rubrics of the panel in their order, each with its grey line (todo B759.1.1, proposal A): People and prizes,
//               Explained elsewhere, Proofs, Formalization; above them the rubric "Importance and difficulty" of
//               area-toolbar-zoom.js. The facets of the section "experimental" stand in the hidden tab Experimental (Shift+E),
//               drawn by experimentalHtml into the row "c-filters" of area-toolbar-map.js
//   LABELS      the visible names of the facets and of the choices of "Awarded" and "Video", in one place
//   FACETS      the one table of the facets, in the order of the panel: key (also the parameter of the address), name,
//               section, applies (the groups of groupOf it filters), control, options, def (the value without a filter; only
//               facets with def are kept in Z.facets), tip (the tooltip of its row) and test(value, n) (pure; called only when
//               value !== def and the group of n is in applies), optional chip(value) (the text of the value, which counts
//               it in "Filters · n"). applies may name every group of groupOf, "proof" too (a node n with type "proof"). A
//               new facet is one row here and, if it reads a new field of a node, one line in facetNode of area-model.js; a
//               new kind of control adds one branch to control, norm and sync. Every facet is one row: its name at the left,
//               its control at the right (STYLEGUIDE L9). Controls: "switch" the small slider of the page (class toggle),
//               value "1" or "" (todo B617); "pick" a dropdown whose first entry is blank (no filter); "atleast" a dropdown of
//               numbers; "choice" small buttons, several options, all or none chosen is no filter; "levels" the chips ●1 … ●5
//               of the toolbar; "person" a field with suggestions; "one" exactly one option without a control in the panel
//               (the list chosen in Explore). The row "until" (control "timeline", todo B470) has no control in the panel: the
//               slider at the lower border (area-timeline.js) sets it; it replaces the facet "Year" of B350.
//   DEFAULTS    the values of the facets kept in Z.facets (area-zoom.js) while nothing is filtered: def of the rows
//   LEVEL_DEFAULTS     the defaults of importance (Z.imp, chips ★) and statement difficulty (Z.diff, chips ●) of the rubric
//                      "Importance and difficulty": all levels; area-zoom.js reads them for Z and the address (imp=, diff=)
//   activeLevels(Z)    the keys of the two ("imp", "diff") that differ from LEVEL_DEFAULTS; each counts 1 in "Filters · n"
//                      (todo B1131)
//   groupOf(n)  "concept" | "statement" | "conjecture" | "method" | "theory" | "proof" from n.type and n.kind
//   norm(key, value)   a value of the address or of a control as kept in Z.facets; anything invalid gives the default
//   stepLevels(value, level)   a facet with control "levels" (the chips ●1 … ●5 of the toolbar, todo B501.9) after a click on
//                      a chip: the rule diffStep of area-toolbar-rules.js; optional tip of a row: the tooltip of its title
//   passes(f, n)       pure: whether a node passes the facets f, by the test of every row; n = { type: "concept" | "theorem" |
//                      "method" | "theory", kind, proofs, year, stated, size, formalSystem, used, origProof, proofGraph,
//                      statedIn, provenIn, aiProof, sites, videos } (area-model.js builds n, facetNode); origProof, proofGraph
//                      and aiProof the facts of the switches; statedIn and provenIn the libraries of "Stated in" and "Proven in" (todo B1162); sites the reference works with a page of the node (todo B759.2.1) (todo B617, B942, B1012, B1081); lists the lists of the node (the facets
//                      "Listed in" and "Awarded"); videos the sources of its links in expositions.js (the facet "With video", B1081)
//   facetsFor(groups), effective(f, groups)   the facets of the groups shown and the active ones among them (todo B501)
//   experimentalHtml() the rows of the facets of the section "experimental", in the form of the settings of the tabs
//   create(deps)       panelHtml(KG), chipsHtml(), sync(groups), close(), chipList(): the panel, its controls and the
//                      chips in the page; sync(groups) with the groups shown (filterGroups of area-model.js, passed by
//                      area-toolbar-zoom.js) shows only the facets of these groups, in the panel and in the tab
//                      Experimental, and only they count in "Filters · n" (todo B501, F1 B, F3 A); without groups every
//                      facet is shown
//   deps: api (controls), Z (facets, imp, diff), setFacet(key, value), setLevels(values) (importance and difficulty, the
//         transition of area-toolbar-zoom-handlers.js; "Clear all"), showCollection(id), resetPage(), wholeMap() (end of the
//         focus and the whole map after every choice in the panel, todo B1293)
// The panel has no facet of the types of statements, of the kinds of concepts or of the tags (todos B713, B714; user,
// 25 November 2026: "Type(s) für Sätze und Konzepte: erst mal entfernen -> Backlog", "► Tags: erst mal entfernen -> Backlog
// (sowohl Filter als auch Info-Karte)"); the parameters types=, kind= and tags= of older addresses are ignored. Filters have no chips (user, 16 November 2026: "Filter nicht als Pills"; todo B558, F4):
// the line of the chips in row 1 stays empty, "Filters · n" counts the active facets. No DOM outside create; loads in Node for
// tests/test-filters.js.
(function () {
  "use strict";
  // the rubrics of the panel (todo B759.1.1; user, 9 December 2026: proposal A of reports/B759.1.1 2026-12-09 Panel
  // Filters/vorschlag.md with his changes; replaces the rubrics per kind of entity of todo B560): one rubric per question of the
  // reader, its grey line (line) under its title; its facets are rows, none a collapsible subsection (STYLEGUIDE A10)
  const SECTIONS = [
    { id: "people", title: "People and prizes", line: "Who stated, proved, defined or introduced an entity (statement, concept, method, theory), and which prizes cite it" },
    { id: "elsewhere", title: "Explained elsewhere", line: "Show only entities explained elsewhere" },
    // Formalization before Proofs, because its rows are dropdowns as those of the rubrics above (todo B1162)
    { id: "formal", title: "Formalization", line: "Show only entities formalized in a proof assistant" },
    { id: "proofs", title: "Proofs", line: "Show only statements with a proof that has …" }];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const G = typeof window !== "undefined" ? window : globalThis;
  // the rules of the timeline (area-timeline-rules.js after dating.js, loaded before this file; in Node read here; todo B470)
  if (!G.AREA_TIMELINE_RULES && typeof require === "function") G.AREA_TIMELINE_RULES = require("./area-timeline-rules.js");
  const TLR = G.AREA_TIMELINE_RULES;
  // the persons (todo B360.8): the register (persons.js, window.PERSONS; in Node globalThis.PERSONS) through person-roles.js,
  // loaded before this file; in Node read here. Built at the first call and kept.
  if (!G.PERSON_ROLES && typeof require === "function") G.PERSON_ROLES = require("./person-roles.js");
  let REG = null;
  const persons = () => REG || (REG = G.PERSON_ROLES.register(G.PERSONS || { persons: [] }));
  // the visible names of the facets and of the choices of "Awarded" and "Video", in one place (todo B1081, B759.1.1; user via the
  // coordinator, 9 December 2026: "Proven in Lean", rows "Awarded", "Video", "AI proof", "In Wikipedia"; no name begins with "With")
  const LABELS = { person: "By person", prize: "Awarded", site: "Encyclopedia", video: "Video", proofdiff: "Proof difficulty",
    orig: "Original paper", pgraph: "Proof graph", ai: "AI proof", fstate: "Stated in", formal: "Proven in", anyLibrary: "Any library", anyLean: "Any Lean library",
    oread: "Original paper readable here", adhoc: "Ad hoc", pstatus: "Proof status", proofs: "Number of proofs", used: "Used by", mkind: "Kind of method", ykind: "Kind of theory",
    anyPrize: "Any prize", anyChannel: "Any channel", anySite: "Any source", prizes: { fields: "Fields Medal", abel: "Abel Prize", wolf: "Wolf Prize", shaw: "Shaw Prize" } };
  const ALL = ["concept", "statement", "conjecture", "method", "theory"];
  // the sets of the facet "Ad hoc" (todo B1312): keys of statements chosen by hand. for-andreas: the statements with a proof graph
  // after B (yellow) or from a blueprint (blue) among the showcases for Andreas Holmström (todo B744)
  const AD_HOC = {
    "for-andreas": { name: "For Andreas", keys: ["t|ar:prime-number-theorem", "t|ar:dirichlet-primes-in-progressions", "t|ar:zeta-no-zeros-on-re1",
      "t|ag:weil-rationality", "t|ag:lefschetz-trace-formula", "t|ag:deligne-riemann-hypothesis", "t|ag:hasse-weil-bound", "t|dio:apery-theorem"] } };
  const FACETS = [
    // the person (todo B360.8; user, 17 November 2026: "Einbau der Personensuche im Filter, als Autocomplete", "Personensuche für
    // alle Entities"; plan reports/B360 2026-11-16 Personen/plan.md, task 9): the id of a person of the register, "" without a
    // filter. An entity passes when the person has a role at it or at one of its proofs (n.persons, facetNode of area-model.js);
    // whether a statement shows (the person stated it or took part in a proof that passes) decides statementShown of
    // area-model.js (todo B589). The control: a field with at most ten suggestions, always visible (todo B759.1.1). chip gives
    // the name, so that the facet counts in "Filters · n"
    { key: "person", name: LABELS.person, section: "people", applies: ALL, control: "person", def: "",
      tip: "Entities this person stated, proved, defined or introduced, also through one of the proofs", test: (v, n) => !!n.persons && n.persons.has(v), chip: (v) => { const p = persons().byId.get(v); return p ? p.name : v; } },
    // "Awarded" (key prize, todo B1081): the members of the list of the prize in collections.js / collections-data.js, as the
    // list of Explore (n.lists, the collections of the node; a theorem also by its proofs); "any" a member of one of the four
    // lists (todo B759.1.1: "Any prize")
    { key: "prize", name: LABELS.prize, section: "people", applies: ALL, control: "pick",
      get options() { return prizeOptions(); }, def: "", tip: "Entities named in the citation of a major prize.\nThe prizes honour people, not statements.",
      test: (v, n) => !!n.lists && (v === "any" ? Object.values(PRIZES).some((id) => n.lists.has(id)) : n.lists.has(PRIZES[v])), chip: (v) => (prizeOptions().find(([k]) => k === v) || [v, v])[1] },
    // "Encyclopedia" (key site, todo B759.2.1; user, 10 December 2026, S484: "Statt Wikipedia ein dropbox mit den See
    // also-Quellen", "Any source: ja", "Video bleibt separat"): a page of the node of its own in one of the reference works of the
    // group "Encyclopedias" of "See also" on the card (COLLECTION_DATA.wikipedia and COLLECTION_DATA.pages, the tables the card
    // links with; n.sites, facetNode of area-model.js); "any" a page in one of them. Replaces the switch "In Wikipedia"
    // (todo B1081); the address wiki=1 of before is read as site=wikipedia (area-zoom.js)
    { key: "site", name: LABELS.site, section: "elsewhere", applies: ALL, control: "pick",
      get options() { return siteOptions(); }, def: "", tip: "Entities with a page of their own in an online encyclopedia (the group Encyclopedias of See also on the card)",
      test: (v, n) => !!n.sites && (v === "any" ? n.sites.size > 0 : n.sites.has(v)), chip: (v) => (siteOptions().find(([k]) => k === v) || [v, v])[1] },
    // "Video" (key video, todo B1081): a link in shared_scripts/expositions.js (n.videos, the sources of the links of the node,
    // facetNode of area-model.js), "any" any of its sources, else the source of one list of the section "Video expositions" of
    // Explore (field channel of collections.js)
    { key: "video", name: LABELS.video, section: "elsewhere", applies: ALL, control: "pick",
      get options() { return videoOptions(); }, def: "", tip: "Entities with a video, an animation or an interactive page on the web that explains them",
      test: (v, n) => !!n.videos && (v === "any" ? n.videos.size > 0 : n.videos.has(v)), chip: (v) => (videoOptions().find(([k]) => k === v) || [v, v])[1] },
    // the list a node is listed in (todo B558, B591.6; user, 22 November 2026, F4: "Zugehörigkeit zu einer Liste wird über Tags
    // oder andere Filtereigenschaften gesteuert. Im Filter-Panel sollten also diese Tags zu sehen und auswählbar sein"): the id
    // of one list of collections.js, "" without; an older address with several lists takes the first (single; todo B437: one
    // list at a time). A node passes when it is a member (n.lists, facetNode of area-model.js; a theorem also by one of its
    // proofs); a list with filterOnly lets every node pass, the filters of its row of graphs/ACTIONS.md do the work (n.listAll).
    // Choosing a list in "Explore" sets this facet; the settings it switches besides are its row list:<id> of
    // graphs/ACTIONS.md. Not counted in "Filters · n" (todo B437), no chip
    { key: "lists", name: "Listed in", section: null /* not in the panel (user, 23 November 2026: "Listed in steht noch immer in Filters - raus!"); chosen in Explore, taken away by the chip "List: … ×" (B620) */, applies: ALL.concat("proof"), control: "one", single: true,
      get options() { return listOptions(); }, def: "", test: (v, n) => !!n.listAll || (!!n.lists && n.lists.has(v)) },
    // "Stated in" and "Proven in" (keys fstate and formal, todo B942, B1012; dropdowns since todo B1162, user, 11 December 2026:
    // "statt checkbox für LEAN dropbox mit allen Libraries"): a library of formal-ai.js (LIBRARY_NAMES), "lean" any library of
    // Lean, "any" any library; n.statedIn and n.provenIn the libraries of the node (facetNode of area-model.js). The value "1"
    // of older addresses and of the presets of Explore reads as "lean" (Stated in) and "any" (Proven in), as the switches did.
    // A formalization of only a special case or a part does not count.
    { key: "fstate", name: LABELS.fstate, section: "formal", applies: ["concept", "statement", "conjecture"], control: "pick",
      get options() { return libraryOptions(); }, def: "",
      tip: "Stated or defined in this library, proved or not.\nA formalization of only a special case or a part does not count.", test: (v, n) => !!n.statedIn && n.statedIn.has(v), chip: (v) => libraryLabel(v) },
    { key: "formal", name: LABELS.formal, section: "formal", applies: ["statement"], control: "pick",
      get options() { return libraryOptions(); }, def: "",
      tip: "Statements with a complete formalization in this library (with Any library also a proof graph derived from a Lean proof)", test: (v, n) => !!n.provenIn && n.provenIn.has(v), chip: (v) => libraryLabel(v) },
    // the difficulty of the easiest proof (todo B501; todo B697: key proofdiff, the address proofund of before still read; user, 17 November 2026: "Filter, der nur die Sätze anzeigen soll,
    // deren einfachster Beweis komplex ist (nach der Einschätzung)"; F4 A): n.easiestProof is
    // FORMAL_AI.summary(t).easiestProofComplexity (formal-ai.js); a statement without a proof with a value does not pass.
    // The control: the chips ●1 … ●5 of the toolbar with their click rule (control "levels"; todo B501.9); area-toolbar-zoom.js
    // moves them into the rubric "Importance and difficulty" (todo B816), its own row is hidden (area-graph.css)
    { key: "proofdiff", name: LABELS.proofdiff, section: "proofs", applies: ["statement"], control: "levels",
      tip: "The difficulty of the easiest proof of a statement counts.\nStatements without a rated proof do not pass.",
      options: [["1", "1 (easy)"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5 (hard)"]], def: "all",
      test: (v, n) => n.easiestProof != null && v.split(",").includes(String(n.easiestProof)) },
    // Three switches of the proofs and two of the formalization (todo B617, B942, B1012; user, 22 November 2026: "zwei
    // checkbox-Slider with original proof (gemeint ist: an einem der Beweise ein Original-Paper oder so) und with proof graphs
    // und with formalizations (wird für die entsprechenden Explore-Listen gebraucht)"): value "1" on, "" off (no filter); the
    // rules are those of originalProofs, writtenProofGraphs, aiProofs, formalizedStatements and leanFormalized of
    // tests/collection-rules.js, the facts come from facetNode of area-model.js. The lists of the section "In depth" of the
    // panel "Explore" are presets of them (filterOnly, their rows in graphs/ACTIONS.md)
    { key: "orig", name: LABELS.orig, section: "proofs", applies: ["statement"], control: "switch", def: "",
      tip: "Statements with a proof whose original paper the data link", test: (v, n) => !!n.origProof, chip: () => "on" },
    { key: "pgraph", name: LABELS.pgraph, section: "proofs", applies: ["statement"], control: "switch", def: "",
      tip: "Statements with a proof whose premises an AI model derived from a written proof", test: (v, n) => !!n.proofGraph, chip: () => "on" },
    // "AI proof" (key ai, todo B1081): FORMAL_AI.summary(t).aiProof (a proof with the field ai that is not withdrawn); n.aiProof
    // from facetNode of area-model.js
    { key: "ai", name: LABELS.ai, section: "proofs", applies: ["statement", "conjecture"], control: "switch", def: "",
      tip: "Statements with a proof that an AI system found wholly or in substantial part, confirmed or only claimed.\nWithdrawn proofs do not count.", test: (v, n) => !!n.aiProof, chip: () => "on" },
    // The facets of the hidden tab Experimental (todo B759.1.1, decision of the coordinator; user, 9 December 2026: "Status"
    // and "Kind" leave the panel; proposal A: "Number of proofs" and "Used by" to Experimental); their addresses stay.
    // The state of the proofs of a statement or conjecture (todo B610.11, D4 a): n.proofStatus of facetNode (area-model.js),
    // judged in the mode of the switch "Lean-checked proofs count as proved" (facet proved); a conjecture without a proof
    // ("open") passes no choice
    { key: "pstatus", name: LABELS.pstatus, section: "experimental", applies: ["statement", "conjecture"], control: "choice",
      options: [["proved", "Proved"], ["claimed", "Claimed"], ["conditional", "Conditional"]], def: "all",
      tip: "Proved: a proof confirmed by experts (or checked in Lean, when Lean-checked proofs count as proved).\nClaimed: only proofs that are not yet confirmed.\nConditional: a proof that assumes a conjecture.",
      test: (v, n) => v.split(",").includes(n.proofStatus) },
    // "Original paper readable here" (todo B1165; user, 11 December 2026: "‚Original paper readable here' aber nur experimental"):
    // a paper of the section "Original paper" of the card that the reading panel shows (n.origRead of facetNode, area-model.js)
    { key: "oread", name: LABELS.oread, section: "experimental", applies: ["statement"], control: "switch", def: "",
      tip: "Statements whose original paper can be read right here, in the panel that the button Read here of the info card opens", test: (v, n) => !!n.origRead, chip: () => "on" },
    // "Ad hoc" (todo B1312; user, 15 December 2026: "Ad-hoc-Filter, der genau obige Sätze anzeigt (nenne ihn "for-andreas" oder
    // so), der nicht in Filters steht, nur in Experimental, den Du aber in der URL setzen kannst"): a fixed set of statements
    // chosen by hand for one reader, in AD_HOC; address &adhoc=<id>. Not in the panel Filters
    { key: "adhoc", name: LABELS.adhoc, section: "experimental", applies: ALL, control: "pick",
      options: [["", ""]].concat(Object.keys(AD_HOC).map((id) => [id, AD_HOC[id].name])), def: "",
      tip: "Statements chosen by hand for one reader", test: (v, n) => !!AD_HOC[v] && AD_HOC[v].keys.includes(n.key), chip: (v) => (AD_HOC[v] ? AD_HOC[v].name : v) },
    { key: "proofs", name: LABELS.proofs, section: "experimental", applies: ["statement"], control: "atleast", options: [2, 3, 4, 5], def: 0,
      tip: "Statements with at least this many proofs", test: (v, n) => (n.proofs || 0) >= v },
    { key: "used", name: LABELS.used, section: "experimental", applies: ["concept", "statement", "conjecture", "method"], control: "atleast", options: [5, 10, 20, 50], def: 0,
      tip: "Entities used by at least this many others.\nA concept counts the concepts defined with it and the statements that mention it.\nA statement counts the statements that use it in one of their proofs.\nA method counts the statements whose proofs use it.",
      test: (v, n) => (n.used || 0) >= v },
    { key: "mkind", name: LABELS.mkind, section: "experimental", applies: ["method"], control: "choice", options: [["tool", "Tools"], ["step", "Steps"]], def: "all",
      test: (v, n) => v.split(",").includes(n.size) },
    { key: "ykind", name: LABELS.ykind, section: "experimental", applies: ["theory"], control: "choice", options: [["theory", "Theories"], ["formal", "Formal systems"], ["program", "Programs"]], def: "all",
      test: (v, n) => v.split(",").includes(n.formalSystem ? "formal" : n.kind) },
    // the timeline (todo B470; user, 17 November 2026: "Der Regler soll den Filter ersetzen", the facet "Year" of B350): the
    // year of the slider at the lower border (area-timeline.js), null while the slider is hidden; a node passes when it was
    // known by that year (AREA_TIMELINE_RULES.knownAt). No control in the panel, no chip (user, 17 November 2026: "FILTER HABEN
    // keinen Chip"), not counted in "Filters · n", not taken away by "Clear all"
    { key: "until", name: "Until", section: null, applies: ALL, control: "timeline", def: null,
      test: (v, n) => TLR.knownAt(n, v), chip: () => null },
    // the start of the interval of the timeline (todo B679; user, 24 November 2026: "2 Timeslider, nur für Zeitintervalle, nur
    // der erste läuft"): the year of the second slider, null at its left end (2000 BC) and while the timeline is hidden; with
    // until a node passes when one of its events lies in [from, until] (AREA_TIMELINE_RULES.eventIn). As "until": no control in
    // the panel, no chip, not counted, not taken away by "Clear all"
    { key: "from", name: "From", section: null, applies: ALL, control: "timeline", def: null,
      test: (v, n, f) => TLR.eventIn(n, v, f && f.until), chip: () => null },
    // what counts as proved (todo B610.11; user, 25 November 2026, and 7 December 2026: "GO", decision D1 a): "people" (the
    // default, proofs confirmed by experts) or "lean" (a Lean-checked proof counts as proved, FORMAL_AI.leanChecked). Read only
    // by drawKindAt of area-model.js and the card; set by the switch "Lean-checked proofs count as proved" of the panel
    // "Entities" (area-toolbar-map.js). No control in the panel Filters, a test that lets every node pass (it hides nothing;
    // applies is empty), no chip, not counted, not taken away by "Clear all"; address &proved=lean
    { key: "proved", name: "Proofs count as proved", section: null, applies: [], control: "standard", def: "people", test: () => true, chip: () => null },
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
  // the options of "Video" and "Awarded" (todo B1081, B759.1.1): [value, name]; the blank entry "" first (no filter; user,
  // 9 December 2026: blank instead of "Off"), then "any". The channels are those of the lists of the section "Video expositions"
  // of Explore (field channel of collections.js); the prizes the four lists of the section "Prize-winning work". The channels
  // are read from window.COLLECTIONS at the first call with data and kept.
  const PRIZES = { fields: "fields-medal", abel: "abel-prize", wolf: "wolf-prize", shaw: "shaw-prize" };
  let VIDEO_OPTIONS = null;
  function videoOptions() {
    if (VIDEO_OPTIONS) return VIDEO_OPTIONS;
    const C = G.COLLECTIONS;
    const out = [["", ""], ["any", LABELS.anyChannel]].concat(((C && C.items) || []).filter((it) => it.kind === "list" && it.channel).map((it) => [it.channel, it.title]));
    if (C) VIDEO_OPTIONS = out;
    return out;
  }
  // the options of "Encyclopedia" (todo B759.2.1): the reference works of COLLECTIONS.elsewhere with a table of pages in
  // collections-data.js (Wikipedia, Wolfram MathWorld, PlanetMath, ProofWiki), in the order of that list; SITE_IDS for area-model.js
  let SITE_OPTIONS = null, LIBRARY_OPTIONS = null;
  // the choices of "Stated in" and "Proven in" (todo B1162): any library, any library of Lean, then the libraries of
  // FORMAL_AI.LIBRARY_NAMES (not the lists wiedijk-100 and erdos-problems, not unknown)
  function libraryOptions() {
    if (LIBRARY_OPTIONS) return LIBRARY_OPTIONS;
    // in Node formal-ai.js is read here (it sets globalThis.FORMAL_AI)
    if (!G.FORMAL_AI && typeof require === "function") require("./formal-ai.js");
    const FA = G.FORMAL_AI, N = (FA && FA.LIBRARY_NAMES) || {};
    const out = [["", ""], ["any", LABELS.anyLibrary], ["lean", LABELS.anyLean]].concat(Object.keys(N).filter((k) => N[k] && !["wiedijk-100", "erdos-problems", "unknown"].includes(k)).map((k) => [k, N[k]]));
    if (FA) LIBRARY_OPTIONS = out;
    return out;
  }
  const libraryLabel = (v) => (libraryOptions().find(([k]) => k === v) || [v, v])[1];
  function siteOptions() {
    if (SITE_OPTIONS) return SITE_OPTIONS;
    const C = G.COLLECTIONS, D = G.COLLECTION_DATA || {};
    const has = (id) => (id === "wikipedia" ? !!D.wikipedia : !!(D.pages && D.pages[id]));
    const out = [["", ""], ["any", LABELS.anySite]].concat(((C && C.elsewhere) || []).filter((w) => w.url && has(w.id)).map((w) => [w.id, w.name]));
    if (C && G.COLLECTION_DATA) SITE_OPTIONS = out;
    return out;
  }
  const PRIZE_OPTIONS = [["", ""], ["any", LABELS.anyPrize]].concat(Object.keys(PRIZES).map((k) => [k, LABELS.prizes[k]]));
  const prizeOptions = () => PRIZE_OPTIONS;
  // the rule of the chips ● (area-toolbar-rules.js, loaded before this file; in Node read here)
  if (!G.AREA_TOOLBAR_RULES && typeof require === "function") G.AREA_TOOLBAR_RULES = require("./area-toolbar-rules.js");
  // stepLevels(value, level): the value of a facet with control "levels" after a click on the chip of level, by the rule of
  // the chips ● of the toolbar (diffStep); the value unchanged for an invalid level
  const stepLevels = (value, level) => { const v = G.AREA_TOOLBAR_RULES.diffStep(value == null ? "all" : value, level); return v == null ? value : v; };
  const DEFAULTS = Object.fromEntries(FACETS.filter((F) => "def" in F).map((F) => [F.key, F.def]));
  // Importance and statement difficulty are no facets (fields Z.imp and Z.diff, set by the chips ★ and ● of the rubric
  // "Importance and difficulty", todo B816), but filters all the same: their defaults in one place, and each one that differs
  // counts in "Filters · n"; "Clear all" gives the defaults back (todo B1131; user, 10 December 2026: "Importance Filter wird
  // nicht mitgezählt")
  const LEVEL_DEFAULTS = { imp: "all", diff: "all" };
  const activeLevels = (Z) => Object.keys(LEVEL_DEFAULTS).filter((k) => Z && Z[k] != null && Z[k] !== LEVEL_DEFAULTS[k]);
  const facetOf = (key) => FACETS.find((f) => f.key === key);
  const groupOf = (n) => (n.type === "theorem" ? (n.kind === "conjecture" ? "conjecture" : "statement") : n.type);
  function norm(key, value) {
    const F = facetOf(key), v = value == null ? "" : String(value);
    if (!F || !("def" in F)) return undefined;
    if (F.control === "atleast") { const n = Math.floor(Number(v)); return n >= 2 && n <= 999 ? n : 0; }
    if (F.control === "timeline") return key === "from" ? TLR.normFrom(v) : TLR.norm(v);
    if (F.control === "person") return persons().byId.has(v) ? v : "";
    if (F.control === "switch") return v === "1" ? "1" : "";
    // the switches "Stated in Lean" and "Proven in Lean" of before (todo B1162)
    if (v === "1" && key === "fstate") return "lean";
    if (v === "1" && key === "formal") return "any";
    if (F.control === "standard") return v === "lean" ? "lean" : "people";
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

  // The control of one facet (no numbers in the panel, todo B560; user, 19 November 2026: "In filters die Zahlen rausnehmen.
  // Verwirren nur"); the state of every control is set by sync
  function control(F) {
    // a dropdown; its first entry blank, no filter (todo B759.1.1; user, 9 December 2026: blank instead of "Off")
    if (F.control === "pick") return `<select data-facet="${F.key}">${F.options.map(([k, t]) => `<option value="${esc(k)}">${esc(t)}</option>`).join("")}</select>`;
    if (F.control === "atleast") return `<select data-facet="${F.key}"><option value="0"></option>${F.options.map((n) => `<option value="${n}">≥ ${n}</option>`).join("")}</select>`;
    if (F.control === "switch") return `<input type="checkbox" data-facet-switch="${F.key}"><span class="regler"></span>`;
    // small buttons, one per option, as the choices of the tabs (class stufen); a click switches one option (choiceStep)
    if (F.control === "choice") return `<span class="stufen">${F.options.map(([k, t]) => `<button data-facet-chip="${F.key}" data-value="${esc(k)}">${esc(t)}</button>`).join("")}</span>`;
    // the chips ●1 … ●5 of the toolbar, drawn by the same function (todo B501.9, R3), in a group of the same classes
    if (F.control === "levels") { const T = window.AREA_TOOLBAR.common; return `<span class="fs-gruppe fs-schwierig">${T.diffChips(T.PROOF_DIFF_TIP, (l) => `data-facet-level="${F.key}" data-level="${l}"`)}</span>`; }
    // a field with suggestions (todo B360.8): one person at a time, the name of the person chosen stands in the field, × takes
    // the filter away
    // a search field as the search of the toolbar (class suchfeld, magnifier, the cross of the browser inside; todo B1120)
    if (F.control === "person") return `<span class="fp-person suchfeld"><span class="sw-lupe" aria-hidden="true">⌕</span><input type="search" data-facet-person="${F.key}" placeholder="Name of a person" autocomplete="off" spellcheck="false">` +
      `<div class="fp-vorschlaege" hidden></div></span>`;
    return "";
  }
  // One row per facet (todo B759.1.1; STYLEGUIDE L9): the name at the left, the control at the right, the rule in the tooltip of
  // the row (A5); a row of a switch is a label, so that a click on the name switches it. data-psec and data-fp-sub let sync hide
  // the row of a group not shown. In the panel the class fp-zeile; in the tab Experimental the form of its settings (zeile,
  // feld-name, 12 px, area-graph.css)
  function rowHtml(F, experimental) {
    const tag = F.control === "switch" ? "label" : "div", tip = F.tip ? ` title="${esc(F.tip)}"` : "";
    const attrs = `data-facette="${F.key}" data-psec="filter-${F.key}" data-fp-sub="1"${tip}`;
    if (experimental) return `<${tag} class="zeile fp-facette fp-ezeile${F.control === "switch" ? " toggle" : ""}" ${attrs}><span class="feld-name">${esc(F.name)}</span>${control(F)}</${tag}>`;
    return `<${tag} class="fp-facette fp-zeile${F.control === "switch" ? " toggle" : ""}${F.control === "person" ? " fp-zeile-person" : ""}" ${attrs}><span class="fp-zname">${esc(F.name)}</span><span class="fp-rechts">${control(F)}</span></${tag}>`;
  }
  // the rows of the hidden tab Experimental (the row "c-filters" of ROWS in area-toolbar-map.js)
  const experimentalHtml = () => FACETS.filter((F) => F.section === "experimental").map((F) => rowHtml(F, true)).join("");
  // choiceStep(F, value, option): the value of a facet with control "choice" after a click on the button of option: the option
  // switched; all or none chosen is "all" (norm)
  function choiceStep(F, value, option) {
    const on = new Set(value === "all" || value == null ? F.options.map(([k]) => k) : String(value).split(","));
    if (on.has(option)) on.delete(option); else on.add(option);
    return norm(F.key, [...on].join(","));
  }

  function create(deps) {
    const { api, Z } = (window.AREA_DEPS || ((d) => d))(deps, "area-filters.js");
    // every choice in the panel (a facet, "Clear all") shows the whole map, out of a focus too (todo B1293, S561; user,
    // 15 December 2026: "Auswahl im Filter soll Weltkarte zeigen"); the chip of a list keeps its own way (resetPage)
    const wholeMap = deps.wholeMap || (() => {});
    const setFacet = (key, value) => { deps.setFacet(key, value); wholeMap(); };
    const setLevels = (values) => { if (deps.setLevels) deps.setLevels(values); wholeMap(); };
    // the panel "Explore" at its section of a list (showCollection of area-explore.js), for a click on the chip of a list (B620)
    const showCollection = deps.showCollection || (() => {});
    // closing a list leads to the whole start state, as "Reset" (todo B1212)
    const resetPage = deps.resetPage || (() => {});
    const C = () => api.controls;
    // the funnel of the button "Filters" (todo B409; user, 16 November 2026: "Filters Knopf mit Trichter statt Dreieck"), 16 px
    // in the colour of the text of the button, as the signs of the buttons of the groups
    const FUNNEL = window.TOOLBAR_ICONS.funnel;
    // the button "Filters" with its panel (afterControls of area-toolbar-zoom.js puts it into the row of the toolbar; the panel
    // is fixed at the place of the info card, area-graph.css): head .pkopf with its ×, the rubrics, "Clear all"
    function panelHtml() {
      // every rubric a collapsible section (PANEL_UI.section) with its grey line and its rows in a light box, in the order of
      // SECTIONS and FACETS; a rubric whose rows are all hidden is hidden (sync)
      const rubric = (S) => { const fs = FACETS.filter((F) => F.section === S.id); return fs.length ? window.PANEL_UI.section("filter-rubric-" + S.id, S.title, `<div class="fp-erkl">${esc(S.line)}</div><div class="fp-kasten">${fs.map((F) => rowHtml(F)).join("")}</div>`, { attrs: ` data-fp-rubric="${S.id}"` }) : ""; };
      return `<span class="filter-wahl"><button class="typ-knopf" id="c-filters"><span class="knopf-text">Filters</span><b class="filter-zahl"></b>${FUNNEL}</button>` +
        `<div class="filter-panel schwebe-karte" hidden><div class="pkopf schwebe-kopf"><span>Filters</span>${window.PANEL_UI ? window.PANEL_UI.minButton(null) : ""}<button class="zu-knopf" data-filter-close="1">×</button></div>` +
        `<p class="fp-leer" hidden>No entities shown. Switch on concepts, statements, conjectures, methods or theories to filter them.</p>${SECTIONS.map(rubric).join("")}` +
        `<div class="fp-fuss"><button class="typ-alle-knopf" data-filter-clear="1">Clear all</button></div></div></span>`;
    }
    // the chips of the active filters, in the one row of the toolbar before "Filters" (afterControls of area-toolbar-zoom.js)
    const chipsHtml = () => `<span class="filter-chips"></span>`;
    const panel = () => C().querySelector(".filter-panel");
    // open or closed is state here, so that the panel drawn again with the toolbar keeps it (sync). The panel covers the info card
    // while it is open (todo B401); "Explore" and "Filters" do not close one another, may overlap and can be moved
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
      // the address says whether the panel is open (filters=1; todo B1214; user, 13 December 2026: "URLs sollte auch enthalten,
      // ob Filter geöffnet sind"); like "Explore" not an entry of its own in the history
      if (api.writeHash) api.writeHash();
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
      // a number of the address that is no option of its dropdown is added to it (&proofs=7)
      root.querySelectorAll("select[data-facet]").forEach((s) => { const v = f[s.dataset.facet] == null ? "" : String(f[s.dataset.facet]); if (![...s.options].some((o) => o.value === v)) s.insertAdjacentHTML("beforeend", `<option value="${esc(v)}">≥ ${esc(v)}</option>`); s.value = v; });
      root.querySelectorAll("[data-facet-chip]").forEach((b) => { const v = f[b.dataset.facetChip]; b.classList.toggle("an", v === "all" || String(v).split(",").includes(b.dataset.value)); });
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
      // importance and statement difficulty count while entities are shown (todo B1131): they filter every group
      const counted = chips.filter((c) => c[0] !== "lists" && on.includes(c[0])).length + (lastGroups && !lastGroups.length ? 0 : activeLevels(Z).length);
      if (z) z.textContent = counted ? " · " + counted : "";
      if (btn) btn.classList.toggle("an", isOpen);
      root.querySelectorAll(".fp-facette").forEach((x) => x.classList.toggle("aktiv", on.includes(x.dataset.facette) && chips.some((c) => c[0] === x.dataset.facette)));
      // the row of every facet, in the panel and in the tab Experimental
      FACETS.filter((F) => F.section).forEach((F) => root.querySelectorAll(`[data-psec="filter-${F.key}"]`).forEach((row) => { row.hidden = !on.includes(F.key); }));
      // a rubric is hidden while all its rows are hidden (todo B560)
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
    // "Clear all" leaves the timeline and the switch "Lean-checked proofs count as proved" alone: they do not stand in the
    // panel (todo B470, B610.11); importance and statement difficulty go back to LEVEL_DEFAULTS (todo B1131)
    const reset = () => {
      setLevels(LEVEL_DEFAULTS);
      Object.keys(DEFAULTS).filter((k) => facetOf(k).control !== "timeline" && facetOf(k).control !== "standard" && k !== "lists" /* the list chosen stays: it is not in the panel, its chip takes it away (23 November 2026) */).forEach((k) => setFacet(k, DEFAULTS[k]));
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
      // and shows the whole start state as "Reset" (todo B1212; user, 13 December 2026: "Explore-Panel soll beim Schließen auch
      // zugehen", "Auch die Legende soll zugehen: der KOMPLETTE Startzustand!!!")
      if (t.closest("[data-zlist-off]")) { deps.setFacet("lists", ""); resetPage(); return; }
      const lc = t.closest("[data-filter-list]");
      if (lc) { showCollection(lc.dataset.filterList); return; }
      const lv = t.closest("[data-facet-level]");
      if (lv) { const key = lv.dataset.facetLevel; setFacet(key, stepLevels((Z.facets || DEFAULTS)[key], lv.dataset.level)); return; }
      const fc = t.closest("[data-facet-chip]");
      if (fc) { const key = fc.dataset.facetChip; setFacet(key, choiceStep(facetOf(key), (Z.facets || DEFAULTS)[key], fc.dataset.value)); return; }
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
    // an emptied field (typed away or the cross of the browser) takes the filter away (todo B1120, instead of the button ×)
    C().addEventListener("input", (ev) => {
      const x = ev.target.closest && ev.target.closest("input[data-facet-person]");
      if (!x) return;
      if (!x.value) { listOf(x).hidden = true; if ((Z.facets || DEFAULTS)[x.dataset.facetPerson]) setFacet(x.dataset.facetPerson, ""); return; }
      pick = 0; showSuggestions(x);
    });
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
      if (d.facetSwitch) setFacet(d.facetSwitch, t.checked ? "1" : "");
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
  const FILTERS = { SECTIONS, LABELS, FACETS, DEFAULTS, LEVEL_DEFAULTS, activeLevels, groupOf, norm, stepLevels, choiceStep, passes, active, facetsFor, effective, suggest, personName, experimentalHtml, create };
  if (typeof window !== "undefined") // the symbols of the buttons "Explore" and "Filters" in one place (todo B427; user, 16 November 2026: "in gleicher
// Größe und Anmutung wie Filter, insbesondere grau"): 16 px, line width 1.4, currentColor; grey by the class leisten-symbol
window.TOOLBAR_ICONS = (() => {
  const svg = (cls, body) => `<svg class="leisten-symbol ${cls}" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  return {
    funnel: svg("trichter", '<path d="M2.5 3.5h11l-4.3 5v4.2l-2.4 1.3v-5.5z"/>'),
    compass: svg("kompass", '<circle cx="8" cy="8" r="6.2"/><path d="M10.6 5.4l-1.5 3.7-3.7 1.5 1.5-3.7z"/>')
  };
})();
// one collapsible section for the panels "Filters" and "Areas · Entities · Relations" (todo B428, B873; user, 16 November 2026: "Alle Abschnitte (auch in
// Display und Filter) auf- und zuklappbar (wie in Legende/Areas und Explore) - große Vereinheitlichung"): a <details> with the
// triangle, the title and an optional ⓘ; no grey line under the title (user, 16 November 2026: "graue Erläuterungen in Filters
// raus"). Which sections
// are closed is kept in the browser, not in the address. o.closed: the section is folded until the reader opens it (the
// section "Experimental" of the panel Areas, todo B873: "Nur das ganz experimentelle soll tief verborgen bleiben").
if (typeof window !== "undefined") window.PANEL_UI = (() => {
  // The stack of the panels "Explore", "Filters" and the card (todo B453; user, 16 November 2026: "Explore, Filter, Display
  // dürfen nicht exakt gleiche Breite und x-Abstand haben, sonst sieht man die untere Grenze nicht"; "Ja, so umsetzen mit
  // Schatten und Grundtönen"): the panel opened or touched last lies on top at its place (class vorn, a stronger shadow); each
  // open panel below it moves 14 px to the left and 10 px down per step, so that a strip of it shows in every one of the six
  // orders. order: the kinds from the top; front(el) puts the panel of el on top, restack() applies the order (after opening,
  // closing and drawing a panel anew).
  // the panel of the tabs "Areas · Nodes · Edges" (#c-inhalt, todo B833; user, 30 November 2026: "Wenn Filter oder Display offen
  // sind und Areas oder Nodes geklickt werden: müssen sich drüber legen … das zuletzt gewählte Element muss ganz oben sein") takes
  // part with its box .inhalt-wahl (the tabs and the panel), which keeps its place (no shift)
  // the panel "Display" is gone since todo B873; an order kept in the history with "display" is read without it (restoreOrder)
  const KINDS = [["card", "infokarte"], ["explore", "explore-panel"], ["filters", "filter-panel"], ["content", "inhalt-panel"]];
  const order = KINDS.map(([k]) => k);
  const kindOf = (el) => (KINDS.find(([, c]) => el && el.classList && el.classList.contains(c)) || [])[0];
  const isOpen = (el) => !!el && !el.hidden && (!el.classList.contains("inhalt-panel") || el.classList.contains("offen"));
  const boxOf = (el) => (el.classList.contains("inhalt-panel") && el.closest(".inhalt-wahl")) || el;
  // The panel of a tab takes part only in the order on top (z-index), not in the shift: opening or closing it moves no panel at
  // the right edge (todo B1054; user, 8 December 2026, S447/S448: "Öffnen von Area darf Panel rechts (egal welche) nicht
  // bewegen!"); the shift counts the open card, "Explore" and "Filters" only.
  // Minimize of Explore and Filters (todo B1240; user, 14 December 2026: "Auch Explore und Filters mit Minimize. Mehrere
  // minimierte Panels untereinander, nicht überlappend"), as the card (todo B1225): the sign left of × (minButton, written by the
  // panel into its head), a click on it or anywhere on the minimized panel except × toggles the class panel-minimiert; a panel
  // closed is no longer minimized. The card minimized has the class ik-minimiert of area-infocard.js.
  const isMin = (el) => !!el && (el.classList.contains("panel-minimiert") || el.classList.contains("ik-minimiert"));
  const minButton = (el) => { const on = !!el && el.classList.contains("panel-minimiert"); return `<button type="button" class="pn-min bf-symbol" data-sym="${on ? "restore" : "min"}" title="${on ? "Restore" : "Minimize"}" aria-label="${on ? "Restore" : "Minimize"}">${on ? "❐" : "▁"}</button>`; };
  function setMinimized(el, on) {
    el.classList.toggle("panel-minimiert", on);
    const b = el.querySelector(".schwebe-kopf > .pn-min");
    if (b) b.outerHTML = minButton(el);
    restack();
  }
  document.addEventListener("click", (ev) => {
    const el = ev.target && ev.target.closest ? ev.target.closest(".explore-panel, .filter-panel") : null;
    if (!el || ev.target.closest(".zu-knopf")) return;
    if (!ev.target.closest(".pn-min") && !el.classList.contains("panel-minimiert")) return;
    ev.stopPropagation(); ev.preventDefault();
    setMinimized(el, !el.classList.contains("panel-minimiert"));
  }, true);
  // the minimized panels and the minimized card one below the other at the upper right, 6 px apart, in the order of KINDS (card,
  // Explore, Filters); they take no part in the shift of the open panels
  function stackMinimized(mins) {
    let y = null;
    // the place without the shift now on it (a transition of transform may be running: matrixOf, not a reset and a read)
    mins.forEach((el) => {
      const R = el.getBoundingClientRect(), top = R.top - matrixOf(el).f;
      if (y === null) { el.style.transform = ""; y = top + R.height + 6; return; }
      el.style.transform = `translateY(${Math.round(y - top)}px)`;
      y += R.height + 6;
    });
  }
  function restack() {
    let rank = 0, shift = 0;
    const mins = [];
    order.forEach((k) => {
      const el = document.querySelector("." + KINDS.find(([x]) => x === k)[1]);
      if (!el) return;
      const box = boxOf(el);
      if (!isOpen(el)) { el.classList.remove("vorn", "panel-minimiert"); box.style.transform = ""; box.style.zIndex = ""; return; }
      const r = rank++;
      el.classList.toggle("vorn", r === 0);
      if (box === el && isMin(el)) mins.push(el);
      else if (box === el) { const s = shift++; el.style.transform = s ? `translate(${-14 * s}px, ${10 * s}px)` : ""; }
      // one scale for all four (the toolbar makes no stacking level of its own, area-graph.css): on top 35, each below one less
      box.style.zIndex = String(35 - r);
    });
    stackMinimized(KINDS.map(([, c]) => document.querySelector("." + c)).filter((el) => mins.includes(el)));
    shiftTabs();
  }
  // the tabs "Areas · Entities · Relations" (.inhalt-wahl) move to the left of an open card, "Explore" or "Filters" they would
  // lie under (todo B1049; user, 8 December 2026, S444: "nach links verschieben, wenn Infokarte oder Filter oder Explore
  // geöffnet sind"), 8 px apart; back to their place when none is open. Once per frame, all boxes read before the one write
  // (todo B1061: until then each call wrote the shift of the tabs and read the boxes after it, a layout of the page each time)
  let tabsFrame = 0;
  function shiftTabs() { if (!tabsFrame) tabsFrame = requestAnimationFrame(() => { tabsFrame = 0; placeTabs(); }); }
  const matrixOf = (el) => { const t = getComputedStyle(el).transform; return new DOMMatrix(t === "none" ? undefined : t); };
  function placeTabs() {
    const tabs = document.querySelector(".inhalt-wahl");
    if (!tabs) return;
    // the box of the tabs without their own shift
    const B = tabs.getBoundingClientRect(), MT = matrixOf(tabs), T = { left: B.left - MT.e, right: B.right - MT.e, top: B.top - MT.f, bottom: B.bottom - MT.f };
    let left = Infinity;
    KINDS.slice(0, 3).forEach(([, c]) => {
      const el = document.querySelector("." + c);
      if (!isOpen(el)) return;
      // the place the panel goes to: its box now, without the shift of a running transition, with the shift restack set
      const R = el.getBoundingClientRect(), M = matrixOf(el);
      const goal = (String(el.style.transform).match(/translate\((-?[\d.]+)px,\s*(-?[\d.]+)px\)/) || [0, 0, 0]).slice(1).map(Number);
      const L = R.left - M.e + goal[0], top = R.top - M.f + goal[1];
      if (R.width && top + R.height > T.top && top < T.bottom && L + R.width > T.left) left = Math.min(left, L);
    });
    const want = left < T.right ? `translateX(${Math.round(left - 8 - T.right)}px)` : "";
    if (tabs.style.transform !== want) tabs.style.transform = want;
  }
  if (typeof window !== "undefined") window.addEventListener("resize", () => shiftTabs());
  function front(el) {
    const k = kindOf(el);
    if (!k) return;
    order.splice(order.indexOf(k), 1);
    order.unshift(k);
    restack();
  }
  const KEY = "areas-panel-closed";
  const KEY_OPENED = "areas-panel-opened";
  const load = (k) => { try { return new Set(JSON.parse(localStorage.getItem(k) || "[]")); } catch (e) { return new Set(); } };
  // the sections closed by the reader, and the sections folded by default (o.closed) that the reader opened
  const closed = load(KEY), opened = load(KEY_OPENED);
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify([...closed])); localStorage.setItem(KEY_OPENED, JSON.stringify([...opened])); } catch (e) { /* storage blocked */ } };
  const section = (id, title, inner, o) => {
    o = o || {};
    const open = o.closed ? opened.has(id) : !closed.has(id);
    return `<details class="p-abschnitt" data-psec="${id}"${o.closed ? ' data-pfolded="1"' : ""}${open ? " open" : ""}${o.attrs || ""}><summary class="p-skopf"><span class="p-titel">${title}</span>` +
      `</summary>` +
      `<div class="p-inhalt">${inner}</div></details>`;
  };
  document.addEventListener("toggle", (ev) => {
    const d = ev.target;
    if (!d || !d.matches || !d.matches("details.p-abschnitt")) return;
    if (d.dataset.pfolded) { if (d.open) opened.add(d.dataset.psec); else opened.delete(d.dataset.psec); }
    else if (d.open) closed.delete(d.dataset.psec); else closed.add(d.dataset.psec);
    keep();
  }, true);
  const defaultOrder = KINDS.map(([key]) => key);
  function restoreOrder(saved = defaultOrder) {
    const known = saved.filter((k) => defaultOrder.includes(k));
    order.splice(0, order.length, ...known, ...defaultOrder.filter((k) => !known.includes(k)));
    restack();
  }
  return { section, front, restack, minButton, order: () => order.slice(), restoreOrder };
})();
  if (typeof window !== "undefined") window.AREA_FILTERS = FILTERS;
  if (typeof module !== "undefined") module.exports = FILTERS;
})();
