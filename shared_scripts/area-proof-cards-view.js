// The pictures of the proof graph as cards in the proof window of areas.html (todo B699.16, B853, B886 P5; plan reports/B853
// 2026-12-01 P-Graph S-Graph rechte Spalte/plan.md, task 3; target picture graphs/skizzen/2026-12-03 1000
// proof-window-zielbild-v2.html). The state and the window are the code of area-tree-view.js; this module only turns a model
// into a picture and draws it, and gives the right column the parts of a card it shares with it (R3).
//   picture(host, model, C, P, kind, key, o) -> Promise of pic = { kind, key, CL, html: Map id -> markup, ids: Set of the cards }:
//     kind "parts"  the P-Graph (glossary): one box per part of the written proof (ids "§|<part>"), a plain line between two
//                   parts where a result of the one enters the other (no counts; user, 30 November 2026: "Was sollen die Zahlen
//                   an den Pfeilen"; PROOF_CARDS.partsView). With key a part split into sections of the second level (P.inner,
//                   todo B896): the boxes of these sections (ids "§|<path>", PROOF_GRAPH_SECTIONS.pathOf) in the head band of the
//                   part, below the group "From other sections" with the boxes of the parts it uses (decision F2 a)
//     kind "steps"  the S-Graph of the part or section of the second level with the path key: its cards below the group "From
//                   other sections" with the cards of other parts and sections it uses; such a card shows instead of its zone
//                   of the step the grey line "Proof step n in §k" (O8)
//     kind "all"    every card (PROOF_CARDS.merge) without groups: a proof graph with fewer than two parts (plan E4)
//     host the element whose CSS the cards take while they are measured (the window); C the cards, P the parts
//     (PROOF_GRAPH_SECTIONS.parts) or null; o.extended (default true) the switch "Extended cards" of both graphs (todos B878,
//     B883, B886 decision 13): compact, a box shows only its head and a card the number and name of its step and the name and
//     grey sub-line of its result; extended, a box adds its short text and the list "Proven results", a card the short idea of
//     its step, the list "Used results" and the short statement of its result; o.marks(q) the signs of the open points (todo
//     B957, AREA_ABOUT_CARD.signsHtml) for q = { card, zone } (zone "step" or "result") or q = { part, P }, "" without
//   boxHeadOf(model, C, P, k, marks) the markup of the head of the box of the part k (PROOF_CARDS.sectionHeadHtml); the box in the
//     P-Graph and the entry of the part in the right column use it (STYLEGUIDE.md A9)
//   drawPicture(win, pic, o) -> { g, cardEls, groupEls }: the picture into the world of the window (PROOF_CARDS_DRAW.draw with the
//     handlers o), the window marked as a window of cards (class bf-karten: the background of scheme Y, decision 3)
//   sectionOfBox(id) the path of the section of the id of a box, else null; boxId(path)
//   sectionText(model, k, within) -> { text, long } of the section k from the field sectionTexts of the reconstruction shown
//     (graphs/DATENMODELL.md 2.3, "Texte der Karten"), or null; a section of the second level within the part `within` first
//     from the reconstruction of the row whose steps it holds (todo B896)
//   signTipOf(card) the tooltip of the sign of a card ("Statement in Combinatorics")
//   signOf(model, n, colour) the sign of a result: the shape of its kind in the colour of its area, grey for a result without a
//     node of the data (decision 11); the card, the lists and the right column draw it with this one function
//   resultOf(model, n, colour, long) -> { name, sign, sub, statement } the zone of a result (PROOF_CARDS.resultZoneHtml): the short
//     name, the grey sub-line (PROOF_CARDS.subLine: "Statement without proof", the designation, the usual name of a node of the
//     data), the statement (long: the full statement, the right column; else the short form, the extended card)
// deps: treeModel (recsOf, palette), TZ (data), richHtml, esc, idea (the markup of a proof idea with its formulas, IDEA_TEX).
(function () {
  "use strict";
  window.AREA_PROOF_CARDS_VIEW = { create(deps) {
    const { treeModel, TZ, richHtml, esc } = deps, idea = deps.idea || richHtml;
    const PC = window.PROOF_CARDS, LAY = window.PROOF_CARDS_LAYOUT, DR = window.PROOF_CARDS_DRAW, PT = window.PROOF_TREE;
    const PSD = () => window.PROOF_STEP_DATA;
    // the widths of a card and of the box of a section (the sketch: 240 px and 298 px), the height of the head band of a group
    // HEAD_OWN the taller head band of the section in the S-Graph: its title larger, then "Steps n–m" (todo B882)
    const CARD_W = 240, BOX_W = 298, HEAD = 26, HEAD_OWN = 34, BOX = "§|";
    const boxId = (k) => BOX + k, sectionOfBox = (id) => (String(id).startsWith(BOX) ? String(id).slice(BOX.length) : null);
    const capFirst = (s) => String(s == null ? "" : s).replace(/^((?:<[^>]+>|\s)*)([a-z])/, (m, a, c) => a + c.toUpperCase());
    const visible = (s) => PC.plain(s).length;
    const areaOf = (folder) => { const a = window.AREA_DATA.get().areaOfFolder(folder); return a ? a.name : ""; };
    // the texts of the reconstruction shown (sectionTexts at the reconstruction; graphs/DATENMODELL.md 2.3)
    // a section k of the second level within the part `within` (todo B896, plan 1.4): the texts of the reconstruction of the row
    // whose steps it holds (the variant of a step of the part, stepRef), else of the reconstruction shown
    function sectionText(model, k, within) {
      const r = (treeModel.recsOf(model.root, model.proof || 0) || []).find((x) => x.key === model.rec), T = r && r.variant && r.variant.sectionTexts;
      if (within) for (const n of model.nodes) {
        const X = n.part === within && n.stepRef && n.stepRef.v && n.stepRef.v.sectionTexts;
        if (X && X[k]) return X[k];
      }
      return T && T[k] ? T[k] : null;
    }
    // the theorem of the data behind a node of the model, or null (an intermediate result, an entry outside the map)
    const dataOf = (n) => (n.type === "theorem" && !n.intermediate && !n.external ? TZ.data().get(n.key || n.id) : null);
    // the name of a result with a node of the data marked as an entity (span.pk-ent with the key of its info card): underlined
    // under the mouse, its tooltip, a click its menu "Show info card" (todo B1266; user, 15 December 2026: "Entitäten im
    // Beweisgraphen wie in Infokarte"); the card, its lists and the right column mark it with this one function
    function entHtml(n, html) {
      const k = dataOf(n) ? treeModel.cardKeyOf(n.key || n.id) : "";
      return k && window.AREA_DATA.get().lookupAny(k) ? `<span class="pk-ent" data-ent="${esc(k)}">${html}</span>` : html;
    }
    // the statement of a result: long the full statement (the right column), else of an intermediate result its short form
    // (statementShort), of a statement of the data its field short, when the full one is long (PC.LONG)
    function statementOf(n, long) {
      if (n.type !== "theorem") return "";
      const t = dataOf(n), full = (t && (t.text || t.statement)) || n.statement || "";
      if (long) return capFirst(full);
      const short = n.statementShort || (t && t.short) || "";
      return capFirst(short && visible(full) > PC.LONG ? short : full);
    }
    // the sign of a card: the shape of its kind in the colour of its area; an intermediate result or a result without a node
    // of the data is grey (decision 11); a node the text only assumes tacitly carries "tacit" after its name (todo B692.4, B970)
    const GREY = window.NODE_SHAPES.grey(); // the one setting --c-node-grey (todo B1264)
    const signKind = (n) => (["intermediate", "unlinked"].includes(n.drawKind) ? "theorem" : n.drawKind || n.kind || n.type);
    const dataNode = (n) => !n.intermediate && !n.external && !["intermediate", "unlinked"].includes(n.drawKind);
    const signOf = (model, n, colour) => window.NODE_DRAW.symbolHtml(signKind(n), dataNode(n) ? colour(n.folder) : GREY);
    const signTipOf = (c) => PC.signTip(c.n.drawKind || c.n.kind, c.n.type, areaOf(c.n.folder));
    const nameOf = (n) => capFirst(n.type === "theorem" ? n.name || n.label : n.name || n.label || "");
    // the zone of a result (todo B886): short name, grey sub-line, statement
    function resultOf(model, n, colour, long, proved) {
      const name = nameOf(n), t = dataOf(n);
      const line = PC.subLine({ assumed: n.type === "theorem" && !proved && n.id !== model.root, designation: n.designation, name, usual: t && t.name !== n.name ? t.name : "" });
      const sub = [line.kind && esc(line.kind), line.designation && richHtml(line.designation), line.usual && richHtml(capFirst(line.usual))].filter(Boolean).join(" · ");
      return { name: entHtml(n, richHtml(name)) + window.NODE_DRAW.tacitHtml(!!n.tacit), sign: signOf(model, n, colour), sub, statement: richHtml(statementOf(n, long)) };
    }
    // "§4" of "§4 Fibring lemma": the line of a card from another section (O8)
    const shortTitle = (t) => { const m = /^(§\S+|App\.\s\S+)/.exec(PC.plain(t)); return m ? m[1] : PC.plain(t); };
    // the step of a card: its proof node, the step of the text (stepRef: the reconstruction and the result of the step)
    const refOf = (c) => (c.proof && c.proof.stepRef) || null;
    // the own name of the step, "" without one (the reconstructions A, A′ and B′ have no texts of their steps)
    const ownStepName = (c) => { const r = refOf(c); return (c.proof && (c.proof.stepName || (r ? PSD().name(r.v, r.result) : ""))) || ""; };
    const stepName = (c) => capFirst(ownStepName(c) || nameOf(c.n));
    // the card (todo B886, P5): the zone of the step (number field, name; extended the short idea and "Used results": the
    // statements of the cards with a line into it, at most four, "+k more"), the zone of the result (extended its short
    // statement); a card from another section the line "Proof step n in §k" instead of its zone of the step
    const USED_MAX = 4;
    function cardMarkup(c, ctx) {
      const n = c.n, res = resultOf(ctx.model, n, ctx.colour, false, !!c.proof);
      if (!ctx.extended) res.statement = "";
      // the signs of the open points (todo B957): a card without a zone of its step shows those of the step at its result
      const mk = (zone) => (ctx.marks ? ctx.marks({ card: c.id, zone }) : "");
      res.marks = mk("result");
      const number = c.step != null ? PT.numberHtml(c.step, c.core, ctx.max) : "";
      const base = { result: res, theorem: n.id === ctx.model.root, core: c.core };
      if (ctx.from) return PC.cardHtml(Object.assign(base, { from: c.step != null && ctx.P ? "Proof step " + c.step + " in " + esc(shortTitle(ctx.P.title(ctx.P.partOf.get(c.id)))) : "" }));
      // a card without a step of its own (no name and no number; todo B903, S375: "Proof step und Ergebnis heißen immer gleich,
      // das macht keinen Sinn"): only the zone of the result; the lines into it show that it is proved in the graph
      if (!c.proof || (c.step == null && !ownStepName(c))) { res.marks = mk("result") + mk("step"); return PC.cardHtml(base); }
      const step = { number, name: richHtml(stepName(c)), marks: mk("step") };
      if (ctx.extended) {
        const r = refOf(c), short = r ? PSD().ideaShort(r.v, r.result) : "";
        if (short) step.idea = idea(short);
        const ins = ctx.C.edges.filter(([, b]) => b === c.id).map(([a]) => ctx.C.byId.get(a)).filter((x) => x && x.n.type === "theorem")
          .sort((x, y) => (x.step || 1e9) - (y.step || 1e9));
        step.lists = [{ title: "Used results", items: ins.slice(0, USED_MAX).map((x) => ({ sign: signOf(ctx.model, x.n, ctx.colour), name: entHtml(x.n, richHtml(nameOf(x.n))) + window.NODE_DRAW.tacitHtml(!!x.n.tacit) })), more: Math.max(0, ins.length - USED_MAX) }];
      }
      return PC.cardHtml(Object.assign(base, { step }));
    }
    // the data of the head of the box of a part (todo B853): title, red numbers of its core steps, "Steps n–m"
    const maxOf = (C) => Math.max(1, ...C.cards.map((c) => c.step || 0));
    function headOf(k, ctx) {
      const f = window.PROOF_GRAPH_SECTIONS.facts(ctx.model, ctx.P, k);
      // a part named after a proved theorem of the graph (not the root) is headed "Proof of …" (todo B932; user, 4 December 2026:
      // answer a; since todo B927 the theorem lies in its part)
      const plain = (n) => String(n.name || n.label || n.id).replace(/^((?:<[^>]+>|s)*)([a-z])/, (m, x, c) => x + c.toUpperCase()).replace(/<\/?[A-Za-z][^>]*>/g, "");
      const ofTheorem = ctx.model.nodes.some((n) => n.type === "theorem" && !n.intermediate && ctx.P.partOf.get(n.id) === k && n.id !== ctx.model.nodes[0].id && plain(n) === ctx.P.title(k));
      return { title: (ofTheorem ? "Proof of " : "") + esc(ctx.P.title(k)), lo: f.lo, hi: f.hi, core: f.core, number: (n, core) => PT.numberHtml(n, core, ctx.max) };
    }
    const boxHeadOf = (model, C, P, k, marks) => PC.sectionHeadHtml(Object.assign(headOf(k, { model, C, P, max: maxOf(C) }), { marks: marks ? marks({ part: k, P }) : "" }));
    // the head band of the part or section of the second level in its S-Graph or in the P-Graph of its sections (todo B882,
    // B896): the title 16 px, 600, then the range of its steps as in its box
    const bandOf = (k, ctx) => { const h = headOf(k, ctx); return `<span class="pk-gruppe-titel">${h.title}</span><span class="pk-unter pk-bereich">${PC.rangeHtml(h)}</span>`; };
    // the box of a part (todos B805, B878, B886 decision 7): its head; extended below it in the white box the short text of the
    // part (sectionTexts), in the part of the theorem the short form of the theorem, and below that "Proven results": the main
    // results of the part (its results no other result of the part uses) and the results other parts use, in the order of
    // their numbers, at most five, "+k more", each with its sign (grey for an intermediate result, decision 11), also the one
    // named like the part (todo B926; user, 4 December 2026, S388: "darf das proven result den Namen des parts wiederholen");
    // a name with a node of the data is an entity as on the cards (entHtml; todo B1315, S573), otherwise plain text. Compact only the head.
    const LIST_MAX = 5;
    function boxMarkup(k, ctx) {
      const head = headOf(k, ctx);
      head.marks = ctx.marks ? ctx.marks({ part: k, P: ctx.P }) : "";
      if (!ctx.extended) return PC.sectionHtml(head);
      const own = ctx.C.cards.filter((c) => ctx.P.partOf.get(c.id) === k), ids = new Set(own.map((c) => c.id));
      const users = (id) => ctx.C.edges.filter(([a]) => a === id).map(([, b]) => b);
      const proven = own.filter((c) => c.proof && (c.id === ctx.model.root || users(c.id).some((u) => !ids.has(u)) || !users(c.id).some((u) => ids.has(u))))
        .sort((a, b) => (a.step || 0) - (b.step || 0));
      const list = proven.slice(0, LIST_MAX).map((c) => ({ name: entHtml(c.n, richHtml(nameOf(c.n))), sign: signOf(ctx.model, c.n, ctx.colour) }));
      const root = own.find((c) => c.id === ctx.model.root), T = sectionText(ctx.model, k, ctx.within);
      const body = root ? richHtml(statementOf(root.n, false)) : T && T.text ? richHtml(T.text) : "";
      return PC.sectionHtml(Object.assign(head, { list, more: Math.max(0, proven.length - LIST_MAX), body }));
    }
    const colourOf = (model) => { const Pal = treeModel.palette([model], model.home); return (f) => Pal.areaColour.get(f) || GREY; };
    function picture(host, model, C, P, kind, key, o) {
      const colour = colourOf(model);
      const ctx = { model, C, P, max: maxOf(C), colour, extended: !o || o.extended !== false, marks: (o && o.marks) || null };
      const html = new Map(), nodes = [], groups = [];
      let edges = [];
      const add = (id, markup, w, group) => { html.set(id, markup); nodes.push({ id, w, group }); };
      const SC = window.PROOF_GRAPH_SECTIONS;
      if (kind === "parts") {
        // key null: the P-Graph of the proof; key a part split into sections of the second level (todo B896): their boxes below
        // the group "From other sections" with the boxes of the parts it uses (decision F2 a), in the head band of the part
        const Q = key ? P.inner.get(key) : P, qctx = key ? Object.assign({}, ctx, { P: Q, within: key }) : ctx, V = PC.partsView(C, Q);
        const idOf = (q) => (SC.outerOf(q) !== null ? boxId(SC.outerOf(q)) : boxId(key ? SC.pathOf(key, q) : q));
        if (V.from.length) groups.push({ key: "from", title: "Results from other sections", head: HEAD });
        if (key) groups.push({ key: "own", title: P.title(key), head: HEAD_OWN, html: bandOf(key, ctx) });
        V.from.forEach((q) => add(idOf(q), boxMarkup(SC.outerOf(q), ctx), BOX_W, "from"));
        V.boxes.forEach((q) => add(idOf(q), boxMarkup(q, qctx), BOX_W, key ? "own" : null));
        edges = V.edges.map((e) => e.map(idOf));
      } else if (kind === "steps") {
        // key the path of a part or of a section of the second level (todo B896)
        const [k, sub] = SC.splitPath(key), Q = sub ? P.inner.get(k) : P, sk = sub || k, qctx = sub ? Object.assign({}, ctx, { P: Q, within: k }) : ctx;
        const { own, from, edges: inside } = PC.sectionView(C, Q, sk);
        if (from.length) groups.push({ key: "from", title: "Results from other sections", head: HEAD });
        // the head band of the section (todo B882; user, 2 December 2026: "im S-Graphen: im kopf des P-Kastens Name des Parts
        // größer und markanter + Steps [n]-[m]")
        groups.push({ key: "own", title: Q.title(sk), head: HEAD_OWN, html: bandOf(sk, qctx) });
        from.forEach((c) => add(c.id, cardMarkup(c, Object.assign({ from: true }, qctx)), CARD_W, "from"));
        own.forEach((c) => add(c.id, cardMarkup(c, qctx), CARD_W, "own"));
        edges = inside;
      } else {
        C.cards.forEach((c) => add(c.id, cardMarkup(c, ctx), CARD_W, null));
        edges = C.edges;
      }
      const H = window.PROOF_CARDS_DRAW.measure(host, nodes.map((x) => ({ id: x.id, html: html.get(x.id), w: x.w })));
      nodes.forEach((x) => { x.h = H.get(x.id) || 40; });
      return LAY.layout({ nodes, edges, groups }).then((CL) => {
        CL.titles = new Map(groups.map((g) => [g.key, g.title]));
        CL.heads = new Map(groups.map((g) => [g.key, g.html || esc(g.title)]));
        return { kind, key, CL, html, ids: new Set(nodes.map((x) => x.id)) };
      });
    }
    function drawPicture(win, pic, o) {
      win.world.innerHTML = "";
      win.element.classList.add("bf-karten");
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.setAttribute("class", "pt-baum pk-bild");
      win.world.appendChild(g);
      const r = DR.draw(g, pic.CL, Object.assign({ html: (id) => pic.html.get(id), groupHead: (k) => (pic.CL.heads && pic.CL.heads.get(k)) || esc(pic.CL.titles.get(k) || "") }, o));
      return Object.assign({ g }, r);
    }
    return { picture, drawPicture, sectionOfBox, boxId, boxHeadOf, sectionText, signTipOf, signOf, resultOf, entHtml, colourOf, statementOf };
  } };
})();
