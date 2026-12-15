// The drawer of the proof graph as cards (todo B699.16, B853): the one drawer of the cards, the boxes of the parts, the frames of
// the groups and the lines in the P-Graph and the S-Graph of the proof window (R3). The arrangement comes from
// PROOF_CARDS_LAYOUT, the markup of a card from PROOF_CARDS; the signs in it (number, sign of the area) are drawn by NODE_DRAW.
//   measure(host, items, width) -> Map id -> height: the height of every card markup items [{ id, html, w }] laid out in a hidden
//     box inside host (so that it takes the CSS of the window), the width w of the card; one pass for all cards
//   draw(g, CL, o) -> { cardEls: Map id -> g.knoten, groupEls: Map key -> g.pk-gruppe }: into the svg group g
//     - the frames of the groups (CL.groups): a frame of 2 px in --c-meta on --karte-grund, the head band with the title
//       (o.groupHead(key), HTML) and a line --c-edge below it (decision 4 of the handover); g.pk-gruppe[data-group]
//     - the lines (CL.edges): at right angles with round corners and bridges at crossings (PROOF_CARDS_LAYOUT.path, E.hops;
//       todo B822), an arrowhead at the end, 2 px before the card (STYLEGUIDE.md B4)
//     - the cards: g.knoten.pk-knoten[data-key] with a foreignObject holding the markup o.html(id); class o.cardClass(id)
//     events: o.onEnt(key, ev) a click on the name of an entity (span.pk-ent), o.onEntTip(key, ev) the mouse on it (todo B1266),
//     o.onClick(id, ev), o.onDouble(id, ev) (dblclick; todo B853: the box of a part opens its S-Graph), o.onRight(id, ev),
//     o.onSign(id, ev), o.onSignMove(ev), o.onSignLeave() (the mouse over the sign at the top right of a card: its tooltip, the
//     only tooltip of the picture; user, 2 December 2026)
//   mark(g, CL, sel) -> the overlay g.pk-markierung (R10: one drawer for the preview and the held state): sel = { cards: [ids],
//     edges: [[a, b]], dim } a frame around every card, the lines on top in the colour of the highlight; dim: the rest of the
//     picture pale (class pk-gedimmt at g). Removing the overlay ends it (the caller removes the class with it: unmark).
//   unmark(g, el) removes an overlay and the paleness it set
//   around(CL, id) -> { cards, edges }: a card with its incoming and outgoing lines and its neighbours (the node held)
//   into(CL, id) -> { cards, edges }: a card and the lines into it with their sources (a step: what it uses)
//   ends(pts) -> { line, head }: the points of a line shortened to end 2 px before the card, and the path of its arrowhead (also
//     used by the click graph of start.html, todo B1000: the same lines as the proof graph)
// Classic script (window.PROOF_CARDS_DRAW); needs the DOM except the functions of the graph (around, into).
(function () {
  "use strict";
  const W = typeof window !== "undefined" ? window : globalThis;
  const NS = "http://www.w3.org/2000/svg", XH = "http://www.w3.org/1999/xhtml";
  const LAY = () => W.PROOF_CARDS_LAYOUT;
  const mk = (tag, at, parent) => { const e = document.createElementNS(NS, tag); Object.entries(at || {}).forEach(([k, v]) => e.setAttribute(k, v)); if (parent) parent.appendChild(e); return e; };
  const ARROW = 5, GAP = 2;

  function measure(host, items) {
    const box = document.createElement("div");
    box.className = "pk-messen";
    box.setAttribute("aria-hidden", "true");
    host.appendChild(box);
    const out = new Map();
    items.forEach((it) => { const d = document.createElement("div"); d.className = "pk-mess"; d.style.width = it.w + "px"; d.innerHTML = it.html; box.appendChild(d); it.el = d; });
    items.forEach((it) => out.set(it.id, Math.ceil(it.el.firstElementChild ? it.el.firstElementChild.getBoundingClientRect().height : it.el.getBoundingClientRect().height)));
    box.remove();
    return out;
  }
  // the end of a line 2 px before the card with an arrowhead pointing along its last segment
  function ends(pts) {
    const p = pts.slice(), z = p[p.length - 1], y = p[p.length - 2] || z, L = Math.hypot(z.x - y.x, z.y - y.y) || 1, ux = (z.x - y.x) / L, uy = (z.y - y.y) / L;
    const tip = { x: z.x - ux * GAP, y: z.y - uy * GAP }, base = { x: tip.x - ux * ARROW, y: tip.y - uy * ARROW };
    p[p.length - 1] = base;
    const f = (v) => +v.toFixed(1), nx = -uy * ARROW * 0.6, ny = ux * ARROW * 0.6;
    return { line: p, head: `M${f(tip.x)},${f(tip.y)}L${f(base.x + nx)},${f(base.y + ny)}L${f(base.x - nx)},${f(base.y - ny)}Z` };
  }
  function draw(g, CL, o) {
    const cardEls = new Map(), groupEls = new Map(), on = (el, t, f) => { if (f) el.addEventListener(t, f); };
    const groups = mk("g", { class: "pk-gruppen" }, g), lines = mk("g", { class: "pk-linien" }, g), cards = mk("g", { class: "pk-karten" }, g);
    CL.groups.forEach((G, key) => {
      const e = mk("g", { class: "pk-gruppe" + (o.groupClass ? " " + o.groupClass(key) : ""), "data-group": key }, groups);
      mk("rect", { class: "pk-rahmen", x: G.x, y: G.y, width: G.w, height: G.h, rx: 4 }, e);
      // the head band in the darker beige of the cards (todo B812), inside the frame
      mk("rect", { class: "pk-kopfband", x: G.x + 1, y: G.y + 1, width: Math.max(0, G.w - 2), height: Math.max(0, G.head - 1), rx: 3 }, e);
      mk("line", { class: "pk-kopflinie", x1: G.x + 1, x2: G.x + G.w - 1, y1: G.y + G.head, y2: G.y + G.head }, e);
      const fo = mk("foreignObject", { x: G.x + 10, y: G.y + 2, width: Math.max(10, G.w - 20), height: Math.max(10, G.head - 3) }, e), d = document.createElementNS(XH, "div");
      d.className = "pk-gruppe-kopf";
      d.innerHTML = o.groupHead ? o.groupHead(key) : "";
      fo.appendChild(d);
      groupEls.set(key, e);
    });
    CL.edges.forEach((E) => {
      const e = mk("g", { class: "pk-kante", "data-a": E.a, "data-b": E.b }, lines), x = ends(E.pts), d = LAY().path(x.line, null, E.hops);
      mk("path", { class: "pk-linie", d }, e);
      mk("path", { class: "pk-pfeil", d: x.head }, e);
      E.el = e;
    });
    CL.pos.forEach((p, id) => {
      const e = mk("g", { class: "knoten pk-knoten" + (o.cardClass ? " " + o.cardClass(id) : ""), "data-key": id }, cards);
      const fo = mk("foreignObject", { x: p.x, y: p.y, width: p.w, height: p.h }, e), d = document.createElementNS(XH, "div");
      d.className = "pk-fo";
      d.innerHTML = o.html(id);
      fo.appendChild(d);
      // a click that ends a selection of text on the card selects nothing (todo B965: text on the cards can be copied)
      // a name of an entity (span.pk-ent, todo B1266): its tooltip under the mouse, a click its menu instead of the click on the card
      if (o.onEnt) d.querySelectorAll(".pk-ent[data-ent]").forEach((x) => { on(x, "mouseenter", (ev) => o.onEntTip(x.dataset.ent, ev)); on(x, "mousemove", o.onSignMove); on(x, "mouseleave", o.onSignLeave); });
      on(e, "click", o.onClick && ((ev) => {
        const x = o.onEnt && ev.target.closest && ev.target.closest(".pk-ent[data-ent]");
        if (x) { ev.stopPropagation(); if (ev.detail < 2) o.onEnt(x.dataset.ent, ev); return; }
        if (!String(window.getSelection ? window.getSelection() : "").trim()) o.onClick(id, ev);
      }));
      on(e, "dblclick", o.onDouble && ((ev) => o.onDouble(id, ev)));
      on(e, "contextmenu", o.onRight && ((ev) => { ev.preventDefault(); o.onRight(id, ev); }));
      const sign = d.querySelector(".pk-zeichen .ik-sym");
      if (sign && o.onSign) { on(sign, "mouseenter", (ev) => o.onSign(id, ev)); on(sign, "mousemove", o.onSignMove); on(sign, "mouseleave", o.onSignLeave); }
      cardEls.set(id, e);
    });
    return { cardEls, groupEls };
  }
  function mark(g, CL, sel) {
    const ov = mk("g", { class: "pk-markierung" + (sel.cls ? " " + sel.cls : "") + (sel.dim ? " pk-dimmt" : "") }, g);
    (sel.edges || []).forEach(([a, b]) => { const E = CL.edges.find((x) => x.a === a && x.b === b); if (!E) return; const x = ends(E.pts); mk("path", { class: "pk-linie-an", d: LAY().path(x.line, null, E.hops) }, ov); mk("path", { class: "pk-pfeil-an", d: x.head }, ov); });
    (sel.cards || []).forEach((id) => { const p = CL.pos.get(id); if (p) mk("rect", { class: "pk-rand-an", x: p.x - 3, y: p.y - 3, width: p.w + 6, height: p.h + 6, rx: 7 }, ov); });
    if (sel.dim) { g.classList.add("pk-gedimmt"); (sel.cards || []).forEach((id) => { const e = g.querySelector(`g.pk-knoten[data-key="${CSS.escape(id)}"]`); if (e) e.classList.add("an"); }); }
    return ov;
  }
  function unmark(g, el) {
    if (el) el.remove();
    if (!g.querySelector(".pk-markierung.pk-dimmt")) { g.classList.remove("pk-gedimmt"); g.querySelectorAll("g.pk-knoten.an").forEach((e) => e.classList.remove("an")); }
  }
  // the parts of the graph for the highlights
  function around(CL, id) {
    const edges = CL.edges.filter((e) => e.a === id || e.b === id).map((e) => [e.a, e.b]);
    return { cards: [...new Set([id].concat(edges.flat()))], edges };
  }
  function into(CL, id) {
    const edges = CL.edges.filter((e) => e.b === id).map((e) => [e.a, e.b]);
    return { cards: [id].concat(edges.map((e) => e[0])), edges };
  }
  W.PROOF_CARDS_DRAW = { measure, draw, mark, unmark, around, into, ends };
})();
