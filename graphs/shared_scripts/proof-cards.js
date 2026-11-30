// The proof graph with one node per result, drawn as cards (todo B699.16; graphs/CLAUDE.md, Grundsatzentscheidungen "Im
// Beweisgraphen ein Knoten je Ergebnis, der Beweis im Knoten"; target picture graphs/skizzen/2026-11-30 1015
// proof-mermaid-pfr-cards.html with bg=Y). Pure, without the DOM: the cards of a model of the page and their markup; the
// arrangement is PROOF_CARDS_LAYOUT (ELK), the drawing PROOF_CARDS_DRAW.
//   merge(model) -> C = { root, cards: [card], byId: Map id -> card, edges: [[a, b]], cardOf(id) }: every node of the model that
//     is no proof node is a card; a proof node and the result it proves (its one edge to a theorem) are one card, the card of
//     the result, which carries the proof (card.proof) with its number (card.step) and whether it is a core step (card.core);
//     an edge into a proof node becomes an edge into its card, the edge from the proof node to its result goes. A proof node
//     without such an edge (none in the data of 30 November 2026) stays a card of its own. cardOf(id) the card of a node of
//     the model (of a proof node the card of its result). card = { id, n (the node of the model), proof (proof node or null),
//     step (number or null), core, part (the section of the written proof, n.part) }.
//   sectionView(C, P, k) -> { own, from, edges }: the cards of the window of the section k (own: its cards and the known
//     statements it shares with other sections, P.shared), the cards of other sections it uses (from) and the lines between them
//   cardHtml(o) the markup of a card (user, 29 and 30 November 2026, decision 2 of the handover): the head with the heading (the
//     name of the result, 13 px, 600) over the full width, the number and the sign of the area in one group at the top right
//     (float), the heading flowing around them; below it the grey sub-line (12 px) when there is one; below a line from border
//     to border the statement in the white box of the mathematical content (.math-content). o = { name, sub, statement, number,
//     sign, kind, core, theorem } (HTML; number and sign drawn by NODE_DRAW). Without a number only the sign.
//   sectionHtml(o) the markup of the box of a section on the level of the sections (decision 5): head with the title on the
//     left, the red numbers of its core steps at the top right, the grey line "Steps n–m" with n and m in number fields; below it
//     the text of the section in the white box. o = { title, lo, hi, core: [n], number(n, core), body }.
//   signTip(kind, type, area) the tooltip of the sign of a card: "Statement in <area>", "Concept in <area>", "Method in <area>"
//     (the names of the kinds of NODE_SHAPES.KINDS, the area of areas.js; decision 2).
//   LONG the number of visible characters above which a card shows the short form of a statement where there is one.
// Classic script (window.PROOF_CARDS), also module.exports.
(function () {
  "use strict";
  const W = typeof window !== "undefined" ? window : globalThis;
  const LONG = 190;
  const plain = (s) => String(s == null ? "" : s).replace(/<[^>]+>/g, "");

  function merge(model) {
    const nodes = (model && model.nodes) || [], edges = (model && model.edges) || [], byNode = new Map(nodes.map((n) => [n.id, n]));
    // the result of every proof node: the end of its one edge to a theorem
    const resultOf = new Map();
    edges.forEach(([a, b]) => { const A = byNode.get(a), B = byNode.get(b); if (A && B && A.type === "proof" && B.type === "theorem" && !resultOf.has(a)) resultOf.set(a, b); });
    const cardOf = (id) => resultOf.get(id) || id;
    const cards = [], byId = new Map();
    nodes.forEach((n) => {
      if (n.type === "proof" && resultOf.has(n.id)) return;
      const c = { id: n.id, n, proof: null, step: null, core: false, part: n.part || null };
      cards.push(c); byId.set(n.id, c);
    });
    resultOf.forEach((r, p) => {
      const c = byId.get(r), q = byNode.get(p);
      if (!c || c.proof) return;
      c.proof = q;
      c.step = Number.isInteger(q.step) ? q.step : null;
      c.core = !!(q.stepInfo && q.stepInfo.core && c.step != null);
    });
    const seen = new Set(), out = [];
    edges.forEach(([a, b]) => {
      const x = cardOf(a), y = cardOf(b);
      if (x === y || !byId.has(x) || !byId.has(y) || resultOf.get(a) === b) return;
      const k = x + "\u0001" + y;
      if (!seen.has(k)) { seen.add(k); out.push([x, y]); }
    });
    return { root: model && model.root, cards, byId, edges: out, cardOf };
  }

  // the cards of the window of the section k (decision 4 of the handover): own the cards of k and the known statements without a
  // proof that several sections use (P.shared) when k uses them (each such section shows its own card of them, PROOF_GRAPH_SECTIONS),
  // from the cards of other sections with a line into own, edges the lines into own from own and from
  function sectionView(C, P, k) {
    const users = (id) => C.edges.filter(([a]) => a === id).map(([, b]) => b);
    const own = C.cards.filter((c) => P.partOf.get(c.id) === k || (P.shared.has(c.id) && users(c.id).some((u) => P.partOf.get(u) === k))), ids = new Set(own.map((c) => c.id));
    const from = [...new Set(C.edges.filter(([a, b]) => ids.has(b) && !ids.has(a)).map(([a]) => a))].map((id) => C.byId.get(id));
    const fromIds = new Set(from.map((c) => c.id));
    return { own, from, edges: C.edges.filter(([a, b]) => ids.has(b) && (ids.has(a) || fromIds.has(a))) };
  }
  // the name of a kind for the tooltip of the sign: the entity of its row in NODE_SHAPES.KINDS ("Statement", "Concept"), else
  // "Method", "Theory", "Program", "Case" (the types of the tooltips of the page, STYLEGUIDE.md A5)
  function kindName(kind, type) {
    const S = W.NODE_SHAPES, row = S && S.KINDS ? S.KINDS[kind] : null, entity = row && row.entity;
    if (type === "method" || kind === "method") return "Method";
    // an auxiliary object of the proof alone is no concept of the data (glossary "Hilfsobjekt"; todo B811)
    if (kind === "auxiliary") return "Auxiliary object";
    if (type === "construction" || entity === "concept") return "Concept";
    if (type === "case") return "Case";
    if (kind === "program") return "Program";
    if (entity === "theory" || type === "theory") return "Theory";
    return "Statement";
  }
  const signTip = (kind, type, area) => kindName(kind, type) + (area ? " in " + area : "");

  function cardHtml(o) {
    const cls = "pk-karte" + (o.theorem ? " pk-satz" : "") + (o.core ? " pk-kern" : "");
    return `<div class="${cls}"><div class="pk-kopf"><span class="pk-zeichen">${o.number || ""}${o.sign || ""}</span>` +
      `<div class="pk-name">${o.name || ""}</div>` + (o.sub ? `<div class="pk-unter">${o.sub}</div>` : "") + `</div>` +
      (o.statement ? `<div class="pk-aussage math-content">${o.statement}</div>` : "") + `</div>`;
  }
  function sectionHtml(o) {
    const num = (n, core) => o.number(n, core);
    const range = o.lo == null ? "Cited results only" : o.lo === o.hi ? "Step " + num(o.lo) : "Steps " + num(o.lo) + "–" + num(o.hi);
    const core = (o.core || []).length ? `<span class="pk-zeichen">${o.core.map((n) => num(n, true)).join("")}</span>` : "";
    return `<div class="pk-karte pk-abschnitt${(o.core || []).length ? " pk-kern" : ""}"><div class="pk-kopf">${core}<div class="pk-titel">${o.title}</div>` +
      `<div class="pk-unter pk-bereich">${range}</div></div>` + (o.body ? `<div class="pk-aussage math-content">${o.body}</div>` : "") + `</div>`;
  }

  const API = { LONG, merge, sectionView, cardHtml, sectionHtml, signTip, kindName, plain };
  W.PROOF_CARDS = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})();
