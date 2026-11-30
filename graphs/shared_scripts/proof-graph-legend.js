// The proof window uses the shapes of the map legend (todo B706, S286).
// The rows describe signs present in the visible graph. Colour has one meaning for all entity shapes.
// The graph as cards (todo B699.16; the legend of the sketch graphs/skizzen/2026-11-30 1015 proof-mermaid-pfr-cards.html): the
// number on a card is the step that proves its result in the text, a card without a number is assumed without proof, the card
// of the theorem has a dark border, a section with a core step a red one. There are no proof nodes in the window any more.
// Classic script (window.PROOF_GRAPH_LEGEND), also module.exports.
(function () {
  "use strict";
  const W = typeof window !== "undefined" ? window : globalThis;
  const GREY = "#9a9285";
  const cap = (x) => String(x || "").replace(/^[a-z]/, (c) => c.toUpperCase());
  const home = (o) => (o && o.colours && o.colours[0]) || GREY;
  const some = (m, f) => m.nodes.some(f);
  const drawn = (m, k) => some(m, (n) => (n.drawKind || n.kind) === k);
  const kindRow = (key, kind, has, label) => ({
    key, has, entity: true,
    sign: (o) => W.NODE_DRAW.symbolHtml(kind, home(o)),
    text: () => label || cap((W.NODE_SHAPES.KINDS[kind] || {}).one),
    title: () => (W.NODE_SHAPES.KINDS[kind] || {}).help || "",
  });
  // a small card with a border of the width and colour of the card of the theorem or of a section with a core step
  const boxSign = (colour, width) => `<svg class="bf-lg-karte" viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><rect x="${width / 2}" y="${width / 2}" width="${24 - width}" height="${16 - width}" rx="3" fill="#f1eadd" stroke="${colour}" stroke-width="${width}"/></svg>`;
  const ROWS = [
    kindRow("result", "theorem", (m) => some(m, (n) =>
      n.type === "theorem" && ["theorem", "intermediate", "unlinked"].includes(n.drawKind || n.kind)), "Statement"),
    kindRow("conjecture", "conjecture", (m) => drawn(m, "conjecture")),
    kindRow("claimed", "claimed", (m) => drawn(m, "claimed")),
    kindRow("conditional", "conditional", (m) => drawn(m, "conditional")),
    kindRow("method", "method", (m) => some(m, (n) => n.type === "method"), "Method"),
    // a concept of the data the proof uses, and an auxiliary object of the proof alone (light grey; todo B811)
    kindRow("concept", "konstruktion", (m) => some(m, (n) => n.type === "construction" && !n.auxiliary), "Concept"),
    kindRow("auxiliary", "auxiliary", (m) => some(m, (n) => n.auxiliary), "Auxiliary object"),
    { key: "tacit", entity: true, has: (m) => some(m, (n) => n.tacit),
      sign: (o) => W.NODE_DRAW.symbolHtml("theorem", home(o), { tacit: true }),
      text: () => "Tacitly assumed statement",
      title: () => "The text uses the entity without naming it. The ring can also surround a method or an auxiliary object." },
    // the numbered square is the proof step (Beweisschritt), a square without a number a proof node (Beweisknoten) of a result
    // unfolded by a click or of a graph without numbers (todo B699.2, coordinator, 25 November 2026: one name each)
    { key: "number", has: (m) => some(m, (n) => n.type === "proof" && n.step), sign: () => W.PROOF_TREE.numberHtml(1, false), text: () => "Proved in the text", title: () => "The number of the step that proves the result: every step after the steps it uses, the theorem last." },
    // only in a graph with more than one step (todo B692.3; PROOF_TREE_RECON.steps clears core with one step)
    { key: "core", has: (m) => (m.steps || []).length > 1 && some(m, (n) => n.step && n.stepInfo && n.stepInfo.core), sign: () => W.PROOF_TREE.numberHtml(2, true), text: () => "Core step", title: () => "A step the proof depends on: after it the rest is routine, before it the task has another form." },
    { key: "assumed", has: (m) => some(m, (n) => n.type === "theorem" && n.id !== m.root && !m.nodes.some((q) => q.type === "proof" && q.of === n.id)), sign: (o) => W.NODE_DRAW.symbolHtml("theorem", home(o)),
      text: () => "No number: assumed without proof", title: () => "The text uses the statement without proving it." },
    { key: "theorem", has: (m) => !!m.root, sign: () => boxSign("#26221d", 2), text: () => "The theorem", title: () => "The statement the proof proves." },
    { key: "sec-core", has: (m, o) => !!(o && o.coreSection), sign: () => boxSign("#c8372d", 2),
      text: () => "Section with a core step", title: () => "The red border marks a section containing a core step." },
  ];
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  function html(model, o) {
    if (!model) return "";
    const keys = o && o.keys ? new Set(o.keys) : null, rows = ROWS.filter((r) => (!keys || keys.has(r.key)) && r.has(model, o));
    if (!rows.length) return "";
    const signs = rows.map((r) => '<span class="bf-zeichen" data-sign="' + r.key + '" title="' + esc(r.title ? r.title() : "") + '">' + r.sign(o) + esc(r.text()) + "</span>").join("");
    const shapes = '<div class="bf-legende-rubrik">Shapes</div>';
    const colours = rows.some((r) => r.entity) ? '<p class="bf-legende-farben">Entities in the database use the colour of their area.<br>Grey entities are outside the database.</p>' : "";
    return '<div class="bf-legende-zeilen">' + shapes + signs + colours + "</div>";
  }
  const API = { ROWS, html };
  W.PROOF_GRAPH_LEGEND = API;
  if (typeof module !== "undefined") module.exports = API;
})();
