// Toolbar of graphs/areas.html: the object window.AREA_TOOLBAR and the names shared by its parts (todo B341, finding M2 of
// the review B295: area-toolbar.js split into one file per factory). The parts add their factories to the object:
//   map (area-toolbar-map.js), mapChange (area-toolbar-map-change.js), mapInput (area-toolbar-map-input.js), called from
//   area-graph.js; search (area-toolbar-search.js), zoom (area-toolbar-zoom.js), zoomHandlers (area-toolbar-zoom-handlers.js),
//   called from area-zoom.js.
// Todo B148 (9 November 2026): the rows of the nodes are one row of buttons of the groups (Concepts, Statements, Conjectures,
// Methods, Theories, Subareas; no button Proofs since todo B589) and the filters of importance and difficulty (todo B697).
//   common: the tooltips of importance and difficulty, the drawer of the chips ● (diffChips), the signs and tooltips of the chips of the edges (edgeSymbol,
//           edgeEnds, edgeTip, kindRow), the names of the groups, and the two modules of rules (SHOW_RULES: area-show-rules.js,
//           RULES: area-toolbar-rules.js)
// Loaded after area-show-rules.js and area-toolbar-rules.js and before the parts (list extra of tests/make-overview.js).
(function () {
  "use strict";

// ---- signs and tooltips of the chips of the edges (shared by map and zoom)
  // The chips of the edges show only signs in the colour of their arrows (user, 9 November 2026: "Button nur mit Symbolen
  // (in der gleichen Farbe wie die Pfeile), Jetzige Beschriftung als Tooltip"): the sign of the used node, an arrow, the
  // sign of the using one (concept diamond, statement circle, method triangle, theory pentagon)
  // The chips name exactly the kinds of nodes they join (user, 10 November 2026, on B152 and B153: "Die Knöpfe sollen genau
  // zeigen, welche Typen verbunden werden. der dritte soll sein Statement -> Statement …, Method -> Statement …, Theories ->
  // Statements …")
  // Tooltips of the filters (todo B170, user, 10 November 2026: "Tooltips vereinfachen: Very easy to understand, e.g. ...
  // Label der Chips mit kurzer Erklärung bzgl. der Kriterien"): the criteria of skill 20 (importance) and skill 50 (the
  // statement, not the proof); the examples are statements of the data with exactly this level (importance, or
  // difficulty = statementComplexity)
  const IMP_HEAD = "Importance in mathematics as a whole, not within an area. Weighed are historical significance, milestones (long open problems, prizes, famous lists), how widely a result is known, and how often it is used in other areas.";
  const IMP_TIP = { 1: "A technical step without fame of its own, e.g. Pitot theorem, Pizza theorem", 2: "Known mainly to specialists, e.g. Gauss's lemma, Ore's theorem", 3: "A well-known textbook result, e.g. Ceva's theorem, Fatou's lemma", 4: "Central to a large area, e.g. Sylow theorems, Stokes' theorem", 5: "A landmark of mathematics, e.g. Pythagorean theorem, Fundamental theorem of algebra" };
  const DIFF_HEAD = "How much background a reader needs to understand what a statement or definition says, not why it is true.";
  const DIFF_TIP = { 1: "Very easy (school mathematics), e.g. Pythagorean theorem, Infinitude of primes", 2: "Easy (first university courses), e.g. Fermat's little theorem, Chinese remainder theorem", 3: "Moderate (bachelor level), e.g. Zorn's lemma, Gödel's completeness theorem", 4: "Hard (master level), e.g. Serre duality, Bott periodicity theorem", 5: "Very hard (research level), e.g. Weil conjectures, Atiyah–Singer index theorem" };
  // the same levels for the facet "Proof difficulty" of the panel "Filters" (todo B501.9): the easiest proof of a statement
  const PROOF_DIFF_TIP = { 1: "The easiest proof is very easy (school mathematics)", 2: "The easiest proof is easy (first university courses)", 3: "The easiest proof is moderate (bachelor level)", 4: "The easiest proof is hard (master level)", 5: "Even the easiest proof is very hard (research level)" };
  // the tooltip of ★ and ● names only the criterion; the levels are explained at their chips, no list of levels in the tooltip of
  // the sign (user, 24 November 2026: "Importance-Stufen nicht im Tooltip des Labels erklären, werden schon für jede Stufe erklärt")
  // The tooltips of ★, ● and their chips are the page's own tooltip (AREA_TIP.rich, todo B513; user, 17 November 2026: "geht FETT
  // in Tooltips, dann die Ziffern fett"): the digits of the levels in bold. levelTip(sign, l, text): "★5 <text>" with the digit
  // in bold; headTip(word, text): the word in bold, then the text with every digit of a level ("5 school mathematics, 4 …") in
  // bold. Only the fixed texts of this file go in (escaped all the same).
  const escT = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const levelTip = (sign, l, text) => `${sign}<b>${l}</b> ${escT(text)}`;
  const headTip = (word, text) => `<b>${escT(word)}</b>\n` + escT(text).replace(/(^|\n|, )([1-5]) /g, "$1<b>$2</b> ");
  // The five chips ●1 … ●5 of difficulty, one drawer for the toolbar and the panel "Filters" (todo B501.9, R3): tips the
  // tooltip per level, attrs(l) the data attributes of the chip of level l; the state (class an) is set by its owner
  const diffChips = (tips, attrs) => [1, 2, 3, 4, 5].map((l) => `<button class="kchip impchip" ${attrs(l)}${window.AREA_TIP.rich(levelTip("●", l, tips[l]))}><span class="filter-zeichen">●</span>${l}</button>`).join("");
  // The kinds of edges: ends, tooltips and the two ends in words stand in the one table KINDS of area-graph-build.js (todo B295,
  // K4), read when a chip is drawn (the table is loaded after this file).
  const kindRow = (key) => window.AREA_GRAPH_BUILD.KINDS.find((k) => k.key === key) || {};
  // an undirected kind (the analogies, todo B377.7): the letter X at both ends, as at the chip of the theories, joined by the
  // wave (todo B485; user, 17 November 2026: "Symbol für Analogien-Kante muss x – x sein"): its ends are two concepts, two
  // statements or two theories; the third element true draws the chip without a direction
  const edgeEnds = (key) => { const K = kindRow(key); return K.undirected ? ["x", "x", true] : K.ends; };
  // the tooltips of the chips (user, 9 November 2026, wording given)
  const edgeTip = (key) => {
    if (key === "all") return '<div class="edge-tip"><b>Show all edges</b><div>Show the selected kind of edge between visible nodes.</div></div>';
    const K = kindRow(key);
    const description = String(K.tip || K.text || "").split("\n")[0];
    return '<div class="edge-tip"><b>' + escT(K.pair || K.name || key) + '</b><div>' +
      escT(description.replace(/^./, (c) => c.toUpperCase())) + '</div></div>';
  };
  // short names of the groups (the rows of the legend)
  const GROUP_NAME = { concepts: "Concepts", statements: "Statements", methods: "Methods", theories: "Theories", conjectures: "Conjectures" };
  // undirected (third element of edgeEnds): a short wave between the two signs, no arrow head (todo B377.7; plan B178,
  // "gewellte Linie": the sign ∼)
  function edgeSymbol([from, to, undirected]) {
    const NSH = window.NODE_SHAPES;
    // the end "x" of the kinds at theories is the letter X: any concept, statement or method (user, 14 November 2026: "X IST
    // WIRKLICH ein X")
    const sign = (kind, x) => kind === "x"
      ? `<path d="M-3.6,-4.4L3.6,4.4M3.6,-4.4L-3.6,4.4" transform="translate(${x},0)" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`
      : `<path d="${NSH.path(kind, kind === "method" ? 5.6 : kind === "theory" ? 5.2 : 4.6)}" transform="translate(${x},0)" fill="currentColor"/>`;
    const line = undirected ? `<path d="M-11,0q2.5,-4 5,0t5,0t5,0t5,0t2,0" fill="none" stroke="currentColor" stroke-width="2"/>` : `<path d="M-11,0H7" stroke="currentColor" stroke-width="2"/><path d="M6,-4.5L12,0L6,4.5Z" fill="currentColor"/>`;
    return `<svg class="kanten-symbol" viewBox="-27 -8 54 16" width="50" height="16">${sign(from, -19)}${line}${sign(to, 19)}</svg>`;
  }

// the rules of the buttons of the rows "Edges" and of the groups of nodes as pure transitions: shared_scripts/area-show-rules.js
// (todo B175), loaded before this file; also offered as AREA_TOOLBAR.SHOW_RULES
const SHOW_RULES = window.AREA_SHOW_RULES;
// the rules of the panel "Display" and of the filters of the nodes as pure transitions: shared_scripts/area-toolbar-rules.js
// (todo B341), loaded before this file
const RULES = window.AREA_TOOLBAR_RULES;
  window.AREA_TOOLBAR = { IMP_TIP, DIFF_TIP, SHOW_RULES, common: { IMP_HEAD, IMP_TIP, DIFF_HEAD, levelTip, headTip, DIFF_TIP, PROOF_DIFF_TIP, diffChips, kindRow, edgeEnds, edgeTip, GROUP_NAME, edgeSymbol, SHOW_RULES, RULES } };
})();
