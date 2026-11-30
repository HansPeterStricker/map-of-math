// The pictures of the proof graph as cards in the windows of areas.html (todo B699.16; plan reports/B699 2026-11-30 Umsetzung
// Kartengraph/plan-B699.16.md, sections 3 and 4). One picture per window, made and drawn by the same code for the proof window
// and the window of a section (decision 7 of the handover: "je Fenster eine eigene Ausgabe mit demselben Code"; R3). The state
// and the windows are the code of area-tree-view.js; this module only turns a model into a picture and draws it.
//   picture(host, model, C, P, kind, key) -> Promise of pic = { kind, key, CL, html: Map id -> markup, ids: Set of the cards }:
//     kind "whole"     every card (PROOF_CARDS.merge), with sections one group per section (title "§5 First estimate")
//     kind "sections"  one box per section (ids "§|<section>"), a plain line between two sections where a result of the one
//                      enters the other (no counts; user, 30 November 2026: "Was sollen die Zahlen an den Pfeilen")
//     kind "section"   the cards of the section key below the group "From other sections" with the cards of other sections it
//                      uses; their sub-line names the section they come from (decision 4)
//     host the element whose CSS the cards take while they are measured (the window); C the cards, P the sections
//     (PROOF_GRAPH_SECTIONS.parts) or null
//   drawPicture(win, pic, o) -> { g, cardEls, groupEls }: the picture into the world of the window (PROOF_CARDS_DRAW.draw with the
//     handlers o), the window marked as a window of cards (class bf-karten: the background of scheme Y, decision 3)
//   sectionOfBox(id) the section of the id of a box, else null; boxId(k)
//   sectionText(model, k) -> { text, long } of the section k from the field sectionTexts of the reconstruction shown
//     (graphs/DATENMODELL.md 2.3, "Texte der Karten"), or null
//   signTipOf(card) the tooltip of the sign of a card ("Statement in Combinatorics")
// deps: treeModel (recsOf, palette), TZ (data), richHtml, esc.
(function () {
  "use strict";
  window.AREA_PROOF_CARDS_VIEW = { create(deps) {
    const { treeModel, TZ, richHtml, esc } = deps;
    const PC = window.PROOF_CARDS, LAY = window.PROOF_CARDS_LAYOUT, DR = window.PROOF_CARDS_DRAW, PT = window.PROOF_TREE;
    // the widths of a card and of the box of a section (the sketch: 240 px and 298 px), the height of the head band of a group
    const CARD_W = 240, BOX_W = 298, HEAD = 26, BOX = "§|";
    const boxId = (k) => BOX + k, sectionOfBox = (id) => (String(id).startsWith(BOX) ? String(id).slice(BOX.length) : null);
    const capFirst = (s) => String(s == null ? "" : s).replace(/^((?:<[^>]+>|\s)*)([a-z])/, (m, a, c) => a + c.toUpperCase());
    const visible = (s) => PC.plain(s).length;
    const areaOf = (folder) => { const a = window.AREA_DATA.get().areaOfFolder(folder); return a ? a.name : ""; };
    // the texts of the reconstruction shown (sectionTexts at the reconstruction; graphs/DATENMODELL.md 2.3)
    function sectionText(model, k) {
      const r = (treeModel.recsOf(model.root, model.proof || 0) || []).find((x) => x.key === model.rec), T = r && r.variant && r.variant.sectionTexts;
      return T && T[k] ? T[k] : null;
    }
    // the statement on a card: of an intermediate result its short form when the statement is long (statementShort), of a
    // statement of the data its text (short form, field short, when the text is long); methods and concepts carry none
    // a method: its text in the data; a concept of the data (also one a proof uses as an auxiliary object): its short form,
    // else its text; an auxiliary object of the proof alone: its long name from the reconstruction when it differs from the
    // name on the card (todo B811: the description in the white box, never cut)
    function descriptionOf(n) {
      if (n.auxiliary) return PC.plain(n.label) && PC.plain(n.label) !== PC.plain(n.name) ? capFirst(n.label) : "";
      const ref = typeof n.ref === "string" && /^[a-z]+:/.test(n.ref) ? n.ref : null, D = window.AREA_DATA.get();
      const L = ref && D.lookupAny ? D.lookupAny((n.type === "method" ? "m|" : "c|") + ref) : null, e = L && L.e;
      return e ? capFirst(n.type === "method" ? e.text || e.short || "" : e.short || e.text || "") : "";
    }
    function statementOf(n) {
      if (n.type === "method" || n.type === "construction") return descriptionOf(n);
      if (n.type !== "theorem") return "";
      const t = !n.intermediate && !n.external ? TZ.data().get(n.key || n.id) : null, full = (t && (t.text || t.statement)) || n.statement || "";
      const short = n.statementShort || (t && t.short) || "";
      return capFirst(short && visible(full) > PC.LONG ? short : full);
    }
    // the sign of a card: the shape of its kind in the colour of its area; an intermediate result or a result without a node
    // of the data is a statement in the area of the proof (the sketch: the sign in the colour of the area, not grey)
    const signKind = (n) => (["intermediate", "unlinked"].includes(n.drawKind) ? "theorem" : n.drawKind || n.kind || n.type);
    const signTipOf = (c) => PC.signTip(c.n.drawKind || c.n.kind, c.n.type, areaOf(c.n.folder));
    // the sign: with the ring of a node the text only assumes tacitly (todo B692.4, the sign of the legend)
    // the sub-line: the designation of the text when it differs from the name, "Assumed without proof" for a statement without
    // a proof in the graph (STYLEGUIDE.md B3), the section of a card from another section
    function cardMarkup(c, ctx) {
      const n = c.n, name = capFirst(n.type === "theorem" ? n.label || n.name : n.name || n.label || "");
      const des = n.designation && PC.plain(n.designation) !== PC.plain(name) ? n.designation : "";
      const assumed = n.type === "theorem" && !c.proof && n.id !== ctx.model.root;
      const from = ctx.from && ctx.P ? ctx.P.title(ctx.P.partOf.get(c.id)) : "";
      const sub = [des && richHtml(des), assumed ? "Assumed without proof" : "", from && esc(from)].filter(Boolean).join(" · ");
      return PC.cardHtml({ name: richHtml(name), sub, statement: richHtml(statementOf(n)), theorem: n.id === ctx.model.root, core: c.core,
        number: c.step != null ? PT.numberHtml(c.step, c.core, ctx.max) : "", sign: window.NODE_DRAW.symbolHtml(signKind(n), ctx.colour(n.folder), { tacit: !!n.tacit }) });
    }
    // the box of a section: its text, else the results it passes on to other sections (the sketch; at most three, "+k more")
    function boxMarkup(k, ctx) {
      const f = window.PROOF_GRAPH_SECTIONS.facts(ctx.model, ctx.P, k), T = sectionText(ctx.model, k);
      let body = T && T.text ? richHtml(T.text) : "";
      if (!body) {
        const own = ctx.C.cards.filter((c) => ctx.P.partOf.get(c.id) === k), ids = new Set(own.map((c) => c.id));
        let main = own.filter((c) => c.proof && ctx.C.edges.some(([a, b]) => a === c.id && !ids.has(b)));
        if (!main.length) main = own.filter((c) => c.id === ctx.model.root);
        main.sort((a, b) => (a.step || 0) - (b.step || 0));
        const item = (c) => `<div>${richHtml(capFirst(c.n.designation ? c.n.designation + (PC.plain(c.n.label || c.n.name) !== PC.plain(c.n.designation) ? " " + (c.n.label || c.n.name) : "") : c.n.label || c.n.name))}</div>`;
        body = main.slice(0, 3).map(item).join("") + (main.length > 3 ? `<div class="pk-mehr">+${main.length - 3} more</div>` : "");
      }
      return PC.sectionHtml({ title: esc(ctx.P.title(k)), lo: f.lo, hi: f.hi, core: f.core, number: (n, core) => PT.numberHtml(n, core, ctx.max), body });
    }
    function picture(host, model, C, P, kind, key) {
      const Pal = treeModel.palette([model], model.home), colour = (f) => Pal.areaColour.get(f) || "#9a9285";
      const max = Math.max(1, ...C.cards.map((c) => c.step || 0)), ctx = { model, C, P, max, colour };
      const html = new Map(), nodes = [], groups = [];
      let edges = [];
      const add = (id, markup, w, group) => { html.set(id, markup); nodes.push({ id, w, group }); };
      if (kind === "sections") {
        P.names.forEach((k) => add(boxId(k), boxMarkup(k, ctx), BOX_W, null));
        const pairs = new Set();
        C.edges.forEach(([a, b]) => { const x = P.partOf.get(a), y = P.partOf.get(b); if (x && y && x !== y && !P.shared.has(a)) pairs.add(x + "\u0001" + y); });
        edges = [...pairs].map((s) => s.split("\u0001").map(boxId));
      } else if (kind === "section") {
        const { own, from, edges: inside } = PC.sectionView(C, P, key);
        if (from.length) groups.push({ key: "from", title: "From other sections", head: HEAD });
        groups.push({ key: "own", title: P.title(key), head: HEAD });
        from.forEach((c) => add(c.id, cardMarkup(c, Object.assign({ from: true }, ctx)), CARD_W, "from"));
        own.forEach((c) => add(c.id, cardMarkup(c, ctx), CARD_W, "own"));
        edges = inside;
      } else {
        if (P) P.names.forEach((k) => groups.push({ key: k, title: P.title(k), head: HEAD }));
        C.cards.forEach((c) => add(c.id, cardMarkup(c, ctx), CARD_W, P ? P.partOf.get(c.id) : null));
        edges = C.edges;
      }
      const H = window.PROOF_CARDS_DRAW.measure(host, nodes.map((x) => ({ id: x.id, html: html.get(x.id), w: x.w })));
      nodes.forEach((x) => { x.h = H.get(x.id) || 40; });
      return LAY.layout({ nodes, edges, groups }).then((CL) => {
        CL.titles = new Map(groups.map((g) => [g.key, g.title]));
        return { kind, key, CL, html, ids: new Set(nodes.map((x) => x.id)) };
      });
    }
    function drawPicture(win, pic, o) {
      win.world.innerHTML = "";
      win.element.classList.add("bf-karten");
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.setAttribute("class", "pt-baum pk-bild");
      win.world.appendChild(g);
      const r = DR.draw(g, pic.CL, Object.assign({ html: (id) => pic.html.get(id), groupHead: (k) => esc(pic.CL.titles.get(k) || "") }, o));
      return Object.assign({ g }, r);
    }
    return { picture, drawPicture, sectionOfBox, boxId, sectionText, signTipOf, statementOf };
  } };
})();
