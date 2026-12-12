// The proof window uses the shapes of the map legend (todo B706, S286).
// The rows of the steps and boxes describe signs present in the visible graph, the entity signs are always shown. Colour has one meaning for all entity shapes. The rows have no tooltip
// (user, 2 December 2026: no tooltips in the proof graph except at the sign at the top right of a card).
// The graph as cards (todo B699.16; the legend of the sketch graphs/skizzen/2026-11-30 1015 proof-mermaid-pfr-cards.html): the
// number on a card is the step that proves its result in the text, the card of the theorem has a dark border, a section with a
// core step a red one (the caller gives o.coreSection only in the P-Graph, picture kind "parts", todo B853). There are no proof
// nodes in the window any more.
// Todo B905 (user, 30 November 2026: "Legend: "Shapes" kann weg; [n] Proof step in the text (statt "1" "n"); darunter weißes n
// in rotem Kasten Key step; dann horizontale Trennlinie, darunter Erklärtext: The fat-bordered box contains a key step (besseres
// Englisch!!), Entities in the database use the colour of their area. Grey entities are outside the database. No number-Eintrag
// weg"): no heading "Shapes", no row for a card without a number; below the rows a line and the grey text, which says what the
// red border of a section means (only in the P-Graph) and what the colours mean (only when a row is an entity).
// Todo B1005 (user, 7 December 2026, S420): rows "Step" and "Key step", then the four entity signs always and always grey
// (Statement, Conjecture, Concept / auxiliary object, Method), the blue box of the selected section or step, the red box of a
// section with a key step (only in the P-Graph); no row for the theorem and none for a tacit statement; below the line three
// sentences (colours, grey entities, "tacit").
// The signs of the open points (todo B957): "!" a possible error, "?" an open question, only when the graph has such points
// (o.openGroups).
// Classic script (window.PROOF_GRAPH_LEGEND), also module.exports.
(function () {
  "use strict";
  const W = typeof window !== "undefined" ? window : globalThis;
  const GREY = "#9a9285";
  const some = (m, f) => m.nodes.some(f);
  // an entity sign: always shown, always grey (todo B1005)
  const kindRow = (key, kind, label) => ({ key, has: () => true, sign: () => W.NODE_DRAW.symbolHtml(kind, GREY), text: () => label });
  // a small card with a border of the width and colour of a selected card or section (blue) or of a section with a core step (red)
  const boxSign = (colour, width) => `<svg class="bf-lg-karte" viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><rect x="${width / 2}" y="${width / 2}" width="${24 - width}" height="${16 - width}" rx="3" fill="#f1eadd" style="stroke:${colour}" stroke-width="${width}"/></svg>`;
  // the square of a step with the letter n (todo B905: "[n] Proof step in the text (statt \"1\" \"n\")")
  const letterStep = (core) => { const S = W.PROOF_TREE.squareOf(1); return W.NODE_DRAW.stepHtml("n", { r: S.half, font: S.font, core }); };
  // the rows of the steps first, then the signs of the entities and the boxes (todo B905, B1005)
  const ROWS = [
    // the numbered square is the proof step (Beweisschritt), a square without a number a proof node (Beweisknoten) of a result
    // unfolded by a click or of a graph without numbers (todo B699.2, coordinator, 25 November 2026: one name each)
    { key: "number", has: (m) => some(m, (n) => n.type === "proof" && n.step), sign: () => letterStep(false), text: () => "Step" },
    // only in a graph with more than one step (todo B692.3; PROOF_TREE_RECON.steps clears core with one step)
    { key: "core", has: (m) => (m.steps || []).length > 1 && some(m, (n) => n.step && n.stepInfo && n.stepInfo.core), sign: () => letterStep(true), text: () => "Key step" },
    kindRow("result", "theorem", "Statement"),
    kindRow("conjecture", "conjecture", "Conjecture"),
    kindRow("concept", "objekt", "Concept / auxiliary object"),
    kindRow("method", "method", "Method"),
    { key: "selected", has: () => true, sign: () => boxSign("var(--c-link-node)", 3), text: () => "Selected section or step" },
    // only in the P-Graph (o.coreSection, todo B853)
    { key: "core-section", has: (m, o) => !!(o && o.coreSection), sign: () => boxSign("var(--c-core)", 2.5), text: () => "Section with a key step" },
    // the signs of the open points (todo B957): o.openGroups the groups of the points of the graph ("A", "B")
    { key: "error", has: (m, o) => !!(o && o.openGroups && o.openGroups.includes("A")), sign: () => '<span class="pk-mk pk-mk-A">!</span>', text: () => "Possible error" },
    { key: "question", has: (m, o) => !!(o && o.openGroups && o.openGroups.includes("B")), sign: () => '<span class="pk-mk pk-mk-B">?</span>', text: () => "Open question" },
  ];
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  function html(model, o) {
    if (!model) return "";
    const keys = o && o.keys ? new Set(o.keys) : null, rows = ROWS.filter((r) => (!keys || keys.has(r.key)) && r.has(model, o));
    if (!rows.length) return "";
    const signs = rows.map((r) => '<span class="bf-zeichen" data-sign="' + r.key + '">' + r.sign(o) + esc(r.text()) + "</span>").join("");
    const notes = ["Entities in the database use the colour of their area.", "Grey entities are outside the database.",
      "Tacitly assumed statements are marked as “tacit”."];
    // the grey text below a line (todo B905: "dann horizontale Trennlinie, darunter Erklärtext")
    const text = notes.length ? '<hr class="bf-legende-linie"><p class="bf-legende-farben">' + notes.join("<br>") + "</p>" : "";
    return '<div class="bf-legende-zeilen">' + signs + text + "</div>";
  }
  const API = { ROWS, html };
  W.PROOF_GRAPH_LEGEND = API;
  if (typeof module !== "undefined") module.exports = API;
})();
