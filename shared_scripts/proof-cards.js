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
//   partsView(C, P) -> { boxes, from, edges }: the boxes of a P-Graph (the keys P.names), the keys of the other sections whose
//     results enter them, in the order of their numbers (an inner P of the second level, PROOF_GRAPH_SECTIONS.parts, todo
//     B896: the parts it uses, in the group "From other sections"; at the first level none), and one line per pair of keys
//     where a result of the one enters the other (none from a statement P.shared)
//   cardHtml(o) the markup of a card (todo B886, P5; target picture graphs/skizzen/2026-12-03 1000 proof-window-zielbild-v2.html,
//     variant (a), decisions 10, 11, 13 and 26): two zones, each with a small line in capitals above it ("Proof step", "Result",
//     div.pk-lab). The zone of the step (o.step, stepZoneHtml) on the darker beige, the zone of the result (o.result,
//     resultZoneHtml) below it; a card from another section has instead of its zone of the step only the grey line o.from
//     ("Proof step 19 in §4", fromZoneHtml); a result without a proof in the graph has no zone of the step. o = { step, from,
//     result, core, theorem } (HTML; numbers and signs drawn by NODE_DRAW).
//   stepZoneHtml(o) the zone of a step, on the card and in the right column alike (R3): the number field and the name of the step
//     in one line (div.pk-schritt-kopf; o.tail HTML after the name, the button of the column), then o.idea in the white box
//     (div.pk-weiss), then the lists o.lists [{ title, items: [{ sign, name, tip, attrs }], more }] (listHtml), then o.extra
//     (HTML: the further blocks of the column). o = { number, name, idea, lists, extra, tail, marks }; marks (HTML) the signs
//     of the open points at the bottom right of a zone or head (todo B957), also in resultZoneHtml and sectionHeadHtml
//   resultZoneHtml(o) the zone of a result: the sign of the area at the top right in the line "Result" (span.pk-zeichen in
//     div.pk-lab, float; todo B911), the name, below it the
//     grey sub-line o.sub, then o.statement in the white box. o = { name, sign, sub, statement }
//   fromZoneHtml(text) the grey line of a card from another section in place of its zone of the step
//   listHtml(l) a list with its heading: div.pk-liste-kopf and ul.pk-liste, the sign before each name like a bullet at its first
//     line (S347); an item with a tooltip carries data-tip (the column; the picture has no tooltips but the sign, B886 P0.3),
//     "+k more" when l.more
//   sectionHeadHtml(o) the head of the box of a section (div.pk-kopf; todo B853): the title on the left, the red numbers of its
//     core steps at the top right, the grey line "Steps n–m" with n and m in number fields. The box in the P-Graph and the entry
//     of the section in the right column show this one markup (STYLEGUIDE.md A9). o = { title, lo, hi, core: [n], number(n, core) }.
//   rangeHtml(o) the range of the steps of a section ("Steps n–m" with number fields), the grey line of sectionHeadHtml and
//     the head band of the section in the S-Graph (todo B882). o as for sectionHeadHtml.
//   sectionHtml(o) the markup of the box of a section in the P-Graph (decision 5; todos B805, B878, B886): the head of
//     sectionHeadHtml, below it the short text of the section in the white box (o.body), below that on the ground of the box the
//     list "Proven results" (decision 7: the main result of the section and the results later sections use; o.list: [{ sign,
//     name, attrs }], o.more: "+k more"; S347). Without list and body the box has only its head.
//   subLine(o) the parts of the grey sub-line of a result (todo B853.4, B886): { kind, designation, usual }. kind is "Statement
//     without proof" for a statement without a proof in the graph (o.assumed) without a designation; with one, kind is empty
//     and the designation reads "Eq. A.3 (without proof)" (todo B916; user, 3 December 2026); "Statement" when nothing else follows, else
//     empty (todo B898; user, 3 December 2026, S356: "Wenn nach Statement noch etwas folgt … kann es entfallen. Ausnahme:
//     Statement without proof. Wenn nichts folgt, soll da einfach Statement stehen"); designation is the designation of the text (o.designation) only when it tells the result apart (a number or a
//     numeral, PROOF_VARIANTS.distinguishes: a bare "Claim", taken from the wording "We claim", is none) and differs from the
//     name (o.name, compared as plain text), written as PROOF_VARIANTS.designationShown writes it ("(5.9)" -> "Eq. 5.9"); usual
//     is the usual name of a node of the data (o.usual) when it differs from the name. o = { assumed, designation, name, usual }.
//   signTip(kind, type, area) the tooltip of the sign of a card: "Statement in <area>", "Concept in <area>", "Method in <area>"
//     (the names of the kinds of NODE_SHAPES.KINDS, the area of areas.js; decision 2).
//   LONG the number of visible characters above which a card shows the short form of a statement where there is one.
// Classic script (window.PROOF_CARDS), also module.exports.
(function () {
  "use strict";
  const W = typeof window !== "undefined" ? window : globalThis;
  const LONG = 190;
  const plain = (s) => String(s == null ? "" : s).replace(/<\/?[A-Za-z][^>]*>/g, "");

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
  const distinguishes = (d) => (W.PROOF_VARIANTS && W.PROOF_VARIANTS.distinguishes ? !!W.PROOF_VARIANTS.distinguishes(d) : /\d|\b[IVXL]+\b/.test(String(d || "")));
  // a bare number gets a word before it ("(9.2)" -> "Eq. 9.2"; NAMING.md N2, PROOF_VARIANTS.designationShown)
  const shown = (d) => (W.PROOF_VARIANTS && W.PROOF_VARIANTS.designationShown ? W.PROOF_VARIANTS.designationShown(d) : d);
  function subLine(o) {
    const d = String(o.designation || "").trim(), u = String(o.usual || "").trim();
    const designation = d && distinguishes(d) && plain(d) !== plain(o.name || "") ? shown(d) : "";
    const usual = u && plain(u).toLowerCase() !== plain(o.name || "").toLowerCase() ? u : "";
    // a statement without proof with a designation: "Eq. A.3 (without proof)" (todo B916; user, 3 December 2026)
    if (o.assumed && designation) return { kind: "", designation: designation + " (without proof)", usual };
    return { kind: o.assumed ? "Statement without proof" : designation || usual ? "" : "Statement", designation, usual };
  }

  // the two zones of a card (todo B886, P5): the small line in capitals above each, the content below it
  const LAB = { step: "Proof step", result: "Result" };
  // right: what stands at the right end of the small line (the sign of the area in the zone of the result; todo B911); marks:
  // the signs of the open points of the zone at its bottom right (todo B957, AREA_ABOUT_CARD.signsHtml)
  const zone = (kind, inner, cls, right, marks) => `<div class="pk-zone ${kind === "step" ? "pk-schritt" : "pk-ergebnis"}${cls ? " " + cls : ""}${marks ? " pk-mit-mks" : ""}"><div class="pk-lab">${LAB[kind]}${right || ""}</div><div class="pk-inh">${inner}</div>${marks || ""}</div>`;
  // the heading of a list in the singular when it holds one entry and nothing more (user, 5 December 2026: „Proven result wenn es
  // nur eines gibt“): "Proven result", "Used result", "Method", "Auxiliary object", "Definition"
  const SINGULAR = { "Proven results": "Proven result", "Used results": "Used result", Methods: "Method", "Auxiliary objects": "Auxiliary object", Definitions: "Definition" };
  const titleFor = (l) => (l.items.length === 1 && !l.more && SINGULAR[l.title]) || l.title;
  function listHtml(l) {
    if (!l || !(l.items || []).length) return "";
    const li = (x) => `<li${x.tip ? ` data-tip="${x.tip}"` : ""}${x.attrs || ""}>${x.sign || ""}<span>${x.name}</span></li>`;
    return `<div class="pk-liste-kopf">${titleFor(l)}</div><ul class="pk-liste">${l.items.map(li).join("")}` + (l.more ? `<li class="pk-mehr">+${l.more} more</li>` : "") + `</ul>`;
  }
  function stepZoneHtml(o) {
    return zone("step", `<div class="pk-schritt-kopf">${o.number ? o.number + " " : ""}<span class="pk-schritt-name">${o.name || ""}</span>${o.tail || ""}</div>` +
      (o.idea ? `<div class="pk-weiss math-content">${o.idea}</div>` : "") + (o.lists || []).map(listHtml).join("") + (o.extra || ""), "", "", o.marks);
  }
  function resultZoneHtml(o) {
    // the sign of the area at the top right, in the line of "Result" (todo B911, S381: "Symbol in der oberen rechten Ecke, auf
    // Höhe mit RESULT")
    return zone("result", `<div class="pk-name-erg"><span class="pk-name">${o.name || ""}</span></div>` +
      (o.sub ? `<div class="pk-unter">${o.sub}</div>` : "") + (o.statement ? `<div class="pk-weiss pk-aussage math-content">${o.statement}</div>` : ""), "", `<span class="pk-zeichen">${o.sign || ""}</span>`, o.marks);
  }
  const fromZoneHtml = (text) => `<div class="pk-zone pk-schritt pk-fremd"><div class="pk-inh">${text}</div></div>`;
  function cardHtml(o) {
    const cls = "pk-karte" + (o.theorem ? " pk-satz" : "") + (o.core ? " pk-kern" : "");
    return `<div class="${cls}">` + (o.from ? fromZoneHtml(o.from) : o.step ? stepZoneHtml(o.step) : "") + resultZoneHtml(o.result || {}) + `</div>`;
  }
  // the range of the steps of a section: "Steps n–m" with n and m in number fields, "Step n", or "Cited results only"
  function rangeHtml(o) {
    const num = (n, core) => o.number(n, core);
    return o.lo == null ? "Cited results only" : o.lo === o.hi ? "Step " + num(o.lo) : "Steps " + num(o.lo) + "–" + num(o.hi);
  }
  function sectionHeadHtml(o) {
    const num = (n, core) => o.number(n, core), range = rangeHtml(o);
    const core = (o.core || []).length ? `<span class="pk-zeichen">${o.core.map((n) => num(n, true)).join("")}</span>` : "";
    return `<div class="pk-kopf${o.marks ? " pk-mit-mks" : ""}">${core}<div class="pk-titel">${o.title}</div><div class="pk-unter pk-bereich">${range}</div>${o.marks || ""}</div>`;
  }
  function sectionHtml(o) {
    const inner = (o.body ? `<div class="pk-weiss math-content">${o.body}</div>` : "") + listHtml({ title: "Proven results", items: o.list || [], more: o.more });
    return `<div class="pk-karte pk-abschnitt${(o.core || []).length ? " pk-kern" : ""}${inner ? "" : " pk-nur-kopf"}">` + sectionHeadHtml(o) + (inner ? `<div class="pk-kasten-inhalt">${inner}</div>` : "") + `</div>`;
  }

  function partsView(C, P) {
    const own = new Set(P.names), pairs = new Set(), from = [];
    C.edges.forEach(([a, b]) => {
      const x = P.partOf.get(a), y = P.partOf.get(b);
      if (!x || !y || x === y || P.shared.has(a) || !own.has(y)) return;
      if (!own.has(x) && !from.includes(x)) from.push(x);
      pairs.add(x + "\u0001" + y);
    });
    const low = (k) => Math.min(...(P.members.get(k) || []).map((n) => (Number.isInteger(n.step) ? n.step : 1e9)));
    return { boxes: P.names.slice(), from: from.sort((a, b) => low(a) - low(b)), edges: [...pairs].map((s) => s.split("\u0001")) };
  }
  const API = { LONG, merge, sectionView, partsView, cardHtml, stepZoneHtml, resultZoneHtml, fromZoneHtml, listHtml, sectionHeadHtml, rangeHtml, sectionHtml, signTip, subLine, kindName, plain };
  W.PROOF_CARDS = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})();
