// The proof graph in the floating window over the map of the page areas.html (todo B584; plan reports/B584 2026-11-20
// Beweisgraph im schwebenden Fenster/plan.md, steps 3, 4 and 7; before since todo B164 the proof tree over the faded map). The
// one place of the state state.proofWindow (area-proof-window-rules.js): every change goes through set(), which draws the window
// from the state (R1, R2) and writes the address. The map, the legend and the toolbar stay as they are while the window is open
// (user, 20 November 2026: "Keine gedoppelte Legende, wir fassen diese durch Öffnen eines Beweises erst mal nicht an. Auch
// Toolbar bleibt unverändert: Öffnen des Beweisbaums ist wie ein erweiterter Tooltip").
// Only the maximized window greys the controls of the toolbar that act on the map alone (todo B694, area-toolbar-inert.js).
//   - A link "Proof graph" of a reconstruction on the card (openGraph) opens the window; a second link replaces its content, a
//     link of the same proof switches the reconstruction. The card highlights the link of the graph shown (shownRec).
//   - The graph as cards (todo B699.16; one card per result, PROOF_CARDS; the pictures of AREA_PROOF_CARDS_VIEW, arranged by
//     PROOF_CARDS_LAYOUT with ELK, drawn by PROOF_CARDS_DRAW). The P-Graph and the S-Graph (todo B853; plan reports/B853
//     2026-12-01 P-Graph S-Graph rechte Spalte/plan.md; glossary "P-Graph", "S-Graph"): a graph with at least two parts of the
//     written proof opens with the P-Graph, one box per part (picture kind "parts"). A single click on a box or on the entry of
//     its part in the right column chooses that part (state field chosen: the box marked, the entry unfolded with its steps), a
//     second single click or a click on empty space ends the choice (todo B907); a click on a box brings its entry to the top
//     of the column, a click on the entry moves the picture until the box is well in sight (AREA_PROOF_WINDOW.revealFor). A
//     double click on a box or on the head of its entry opens the S-Graph of its part in the same window (state
//     field sections; kind "steps": its cards below the group "From other sections"); "‹" leads back to the P-Graph (no Escape: user, 1 December 2026, "esc weg").
//     A part with more than 12 steps split into sections of the second level (todo B896; P.inner) opens instead the P-Graph of
//     these sections (kind "parts" with the part as key, the parts it uses in "From other sections"); a single click and a
//     double click there do the same as in the P-Graph, the double click opens the S-Graph of a section; "‹" goes back one
//     level. The head shows "Proof: … › <part> › <section>"; a box and the state name a section by its path
//     (PROOF_GRAPH_SECTIONS.pathOf).
//     A graph with fewer than two parts shows every card (kind "all"). The switch "Extended cards" of the bar of the drawing
//     area (todos B878, B883, B886) holds for both graphs: on, the boxes show their short text and "Proven results" and the
//     cards the short idea, "Used results" and the short statement; off, the boxes show their head and the cards the number
//     and name of the step and the name of the result. Every opening of a proof graph starts compact (todo B900; user,
//     3 December 2026: "Am Anfang immer compact"); the switch holds until the window closes or shows another proof, not
//     kept in the browser or the address. The entries of "Proven results" with a node of the data are names of entities (todo B1315), the others and "Used results" plain text (todo B906).
//   - The window has no list of premises of its own (user, 25 November 2026: "Aber warum kann es Abweichungen geben. Das sollte
//     nicht sein!"); the mouse over a premise on the info card highlights nothing in the window (todo B907, decision 4).
//   - The S-Graph does as the P-Graph (todo B907; user, 4 December 2026: "es soll einheitlich mit den P-Graphen sein"): a click
//     on a card holds it (state node; a card with a proof with its lines and neighbours, a card without a proof only its
//     frame, B745) and brings its entry unfolded to the top of the column, every other entry folded; a click on an entry holds
//     its card and moves the picture until the card is well in sight; a second click or a click on empty space ends it; a
//     double click does what a single click does. A right click on a card opens the context menu of the page with "Open info
//     card" alone. Wheel and drag move the picture (area-proof-window.js).
//   - The right column (todo B559.29, B853; PROOF_STEPS, the element of area-proof-window.js): shown when the window opens
//     (state field steps null) and by hand (steps true), hidden by its arrow (steps false). With parts a frame per part with
//     the head of its box (CV.boxHeadOf, the same markup as the box), the chosen part with its long text and its steps; without
//     parts the steps. An entry is built like a card (PROOF_STEPS, todo B886). The mouse over an entry changes nothing in the
//     picture; a click anywhere on an entry whose card is in the picture holds that card (see above), on another entry unfolds
//     or folds it. The entries unfolded by hand are state of this module (cols), not of the address, like the width of the
//     column; a new root, proof or reconstruction folds every entry. The highlight of a sub-tree (todo B559.31) is gone (todo B907).
//   - The window closes with its ×, with "↶ Back" (the address) and when the card shows another object (cardChanged, F3 B).
//   - The head of a tree carries the button "About this proof graph" with the line of the verdict; it opens the card over the
//     right column (AREA_ABOUT_CARD, todo B957, in place of the status box of todo B647.4). The open points of the tree
//     (PROOF_OPEN_POINTS, pointsOf) put their signs "!" and "?" on cards, boxes and entries of the column; a click on the place
//     of a point in the card holds its card (opening its section). The address may open the comparison window beside the proof
//     window (area-compare-window.js, drawCompare, state field compare), whose × closes only that window.
//   - Address (F8 A): hashParts and fromAddress of area-proof-window-rules.js, outside the part of focus=.
//   - Arranging (todo B687, B699.16): every picture is arranged by PROOF_CARDS_LAYOUT (ELK), a promise; meanwhile the window
//     shows its head and the progress wheel (WIN.wheel). The pictures are a cache of this module, not state: the same state
//     gives the same picture.
//   deps: api, svg (the map), state, TZ, IK, el, esc, richHtml, cap, treeModel (AREA_TREE_MODEL), card(),
//         select(t, o) and selected() of the selection
//         (area-select.js; the diagram and the proof graph on the map exclude each other, todo B977).
//   api: openGraph, cardChanged, selectionChanged, shownRec, stepsOf (the steps of a proof), hashParts, graphParts (todo B996),
//        fromAddress, close, info, model, window.
// Loaded after area-proof-window.js and area-proof-cards-view.js, before area-zoom.js.
(function () {
  "use strict";
  window.AREA_TREE_VIEW = { create(deps) {
    const { api, svg, state, TZ, IK, el, esc, richHtml, cap, treeModel, card, select, selected, menu } = (window.AREA_DEPS || ((d) => d))(deps, "area-tree-view.js");
    const RULES = window.AREA_PROOF_WINDOW_RULES, PT = window.PROOF_TREE;
    // the picture is fitted (fit) only at the opening, at a new root, reconstruction, picture kind, part or the switch "Extended cards"
    // and at a new size of the window; after a click on a card the card keeps its place on the screen. fitted: the picture last
    // fitted ("root|proof|rec|kind|part|extended"); refits the window with a new size
    const fitted = new Map(), refits = new Set();
    // the pictures of this module (todo B699.16, B853): the P-Graph, the S-Graph of a part and the picture of all cards, as cards
    // (AREA_PROOF_CARDS_VIEW.picture, arranged by PROOF_CARDS_LAYOUT with ELK), promises; a cache, not state: the same state gives
    // the same picture. One cache per tree (root, proof, reconstruction), emptied when it changes or "Extended cards" is switched.
    const SC = window.PROOF_GRAPH_SECTIONS, cache = new Map();
    let cacheFor = null;
    // The arrangement is a promise: until it is there the body shows the progress wheel (WIN.wheel, todo B687) and render draws
    // the head only; then the window is drawn again. waiting counts the arrangements under way of the tree shown.
    let waiting = 0;
    const treeKey = (p, rec) => p.root + "|" + p.proof + "|" + rec;
    // the tree for which the switch "Extended cards" last lit up: it lights up once when a proof graph opens, not when the
    // window changes between P-Graph and S-Graph (todo B1321; user, 15 December 2026: "Beim Öffnen eines Beweisgraphen den
    // Extended-Knopf einmal kurz aufleuchten lassen (wie an anderer Stelle auch schon)"); emptied when the window closes
    let pulsedFor = null;
    const pulseOnce = (k) => { if (pulsedFor === k) return null; pulsedFor = k; return ["extended"]; };
    const viewKey = (p) => "|" + (p.open || []).join(",") + "|" + (p.closed || []).join(",");
    function stopWheel() { waiting = 0; WIN.wheel(null); }
    function useCache(tk) { if (cacheFor !== tk) { cache.clear(); cacheFor = tk; stopWheel(); } }
    function arranged(p, model, k, make) {
      const tk = treeKey(p, model.rec);
      useCache(tk);
      if (cache.has(k)) return cache.get(k).value;
      const v = { value: null };
      cache.set(k, v);
      if (!waiting++) WIN.wheel({ title: "Arranging the graph", phase: "", fraction: null });
      const done = () => { if (cacheFor !== tk) return false; if (waiting > 0 && !--waiting) WIN.wheel(null); return true; };
      // after the wheel is painted: ELK holds the page while it runs
      setTimeout(() => make().then((x) => { v.value = x; if (done() && pw()) draw(); }, (e) => { done(); cache.delete(k); console.error(e); }), 30);
      return null;
    }
    const ideaHtml = (x) => (window.IDEA_TEX ? window.IDEA_TEX.html(x, { cap: true }) : richHtml(x));
    const CV = window.AREA_PROOF_CARDS_VIEW.create({ treeModel, TZ, richHtml, esc, idea: ideaHtml }), DR = window.PROOF_CARDS_DRAW;
    // kind "parts", "steps" (key the part) or "all"; the cards are measured in the proof window; extended the switch "Extended cards"
    // compact at every opening (todo B900): extendedFor the tree for which the switch was last set
    // the switch is part of the state (pw.extended, todo B1316)
    const extOn = () => !!(pw() && pw().extended);
    const pictureFor = (p, model, C, P, kind, key, marks) => { const extended = !!p.extended; return arranged(p, model, kind + ":" + (key || "") + ":" + (extended ? "x" : "") + viewKey(p), () => CV.picture(WIN.element, model, C, P, kind, key, { extended, marks })); };
    const WIN = window.AREA_PROOF_WINDOW.create({ host: svg.parentNode, el,
      onClose: () => close(), onBack: () => set(RULES.back(pw())), onResize: () => resized(WIN),
      // the button "Maximize" (todo B559.23): a change by hand
      onMax: () => { const p = pw(); if (p) set(RULES.setMax(p, p.min ? true : !p.max)); },
      // the symbol ▁ / ❐ (todo B680.1): minimized or restored by hand
      onMin: () => { const p = pw(); if (p) set(RULES.setMin(p, !p.min)); },
      // the right column (todo B853, B907): a single click on the entry of a part chooses it or ends the choice (E3) and brings
      // its box into sight; a double click opens its S-Graph
      onPart: (k) => clickPart(k, false),
      onPartOpen: (k) => { const p = pw(); if (p) set(RULES.openPart(p, k)); },
      // the tooltips of the column (todo B886): "Applied to …", the role of a method or an auxiliary object
      onEnt: (key, ev) => entMenu(key, ev), onEntTip: (key, ev) => entTip(key, ev),
      onTip: (text, ev) => { if (!text) { api.tip.hidden = true; return; } api.tip.innerHTML = `<div class="tip-zeile"><span>${esc(text)}</span></div>`; api.tip.hidden = false; api.moveTip(ev); },
      onStepClick: (key) => clickStep(key),
      // a click on empty space ends the part chosen in the P-Graph or the card held in the S-Graph (todo B907, decision 5)
      onEmpty: () => { const p = pw(); if (!p || p.view !== "tree") return; if (p.node) set(RULES.setNode(p, null)); else if (p.chosen && view && view.kind === "parts") set(RULES.choosePart(p, p.chosen)); else return; unfoldAgain(); } });
    // the comparison window beside the tree (todo B647.4, task 8): opened by compare=1 in the address (the link "Comparison" of
    // the status box is hidden for now, todo B637), closed by its × (state.proofWindow.compare, E7)
    const CMP = window.AREA_COMPARE_WINDOW.create({ host: svg.parentNode, onClose: () => set(RULES.setCompare(pw(), false)) });
    // the card "About this proof graph" (todo B957): its open state is its own (not the address); a click on the place of a
    // point holds its card, opening the section whose S-Graph shows it
    const AB = window.AREA_ABOUT_CARD.create({ win: WIN, host: svg.parentNode, esc, onChange: () => draw(), onPlace: (x) => {
      const p = pw();
      if (!p || !x.card || !view) return;
      if (drawnNode(x.card)) { if (p.node !== drawnNode(x.card)) selectNode(x.card, "picture"); return; }
      const path = view.P && view.P.partOf.has(x.card) ? SC.pathAt(view.P, x.card) : null;
      if (path) set(RULES.setNode(RULES.openPart(p, path), x.card));
    } });
    // the open points of the tree shown (PROOF_OPEN_POINTS) and the signs of a card, a box or an entry of the column
    function pointsOf(model, C, P) {
      const OP = window.PROOF_OPEN_POINTS, o = OP.of(model), located = OP.locate(model, C, P, o.points);
      const marks = (q) => AB.signsHtml(located.filter((x) => x.card && (q.card ? x.card === q.card && (x.zone === "result" ? "result" : "step") === q.zone : q.P.partOf.get(x.card) === q.part)));
      return { recorded: o.recorded, points: o.points, located, counts: OP.counts(o.points), verdict: OP.verdict(o.points, located), marks };
    }
    state.proofWindow = null;
    const pw = () => state.proofWindow || null;
    // the controls of the toolbar without effect while the window covers the map, drawn from the state (todo B694)
    const INERT = window.AREA_TOOLBAR_INERT ? window.AREA_TOOLBAR_INERT.attach(document.querySelector("header.leiste"), pw) : null;
    // KaTeX is loaded with defer: when a window was drawn from the address before it arrived, its column of the steps is
    // written again, so that the ideas show their formulas (the only part of the window with KaTeX; todo B687: before, the
    // whole graph was drawn again, about 0.8 s after the first picture)
    // the extended cards show the proof ideas too (todo B883): then the picture is drawn again
    if (!window.katex) window.addEventListener("load", () => { if (window.katex && pw() && pw().view === "tree") { if (extOn()) { cache.clear(); draw(); } else rewriteColumn(); } }, { once: true });
    // a new size of the picture fits the tree again; the size the tree was last drawn at is no new size (todo B687: the first
    // report of the ResizeObserver after opening drew the graph a second time, about 0.3 s after the first picture)
    const drawnSize = new Map();
    const sizeKey = (win) => { const S = win.size(); return Math.round(S.w) + "x" + Math.round(S.h); };
    function resized(win) {
      if (!pw()) return;
      if (pw().view === "tree" && sizeKey(win) === drawnSize.get(win)) return;
      refits.add(win); draw();
    }
    // the model drawn in the window (tests, the export), null without a tree
    let view = null;
    const bestOf = (k, i) => (window.PROOF_VARIANTS ? window.PROOF_VARIANTS.bestGraph(treeModel.recsOf(k, i)) : null);
    // a state as drawn: an unknown theorem closes, the reconstruction one the proof has (the default otherwise); the comparison
    // window only for a reconstruction with a comparison (todo B647.4, E7)
    function normal(next) {
      if (!next || next.view !== "tree") return next;
      if (!TZ.data().get(next.root)) return null;
      next = RULES.withRec(next, treeModel.recsOf(next.root, next.proof).map((x) => x.key), bestOf(next.root, next.proof));
      if (next.compare) { const st = statusOf(next); if (!st || !st.compare) next = RULES.setCompare(next, false); }
      return next;
    }
    // the status of the reconstruction of a tree state, without the text read (the comparison only needs the data)
    const statusOf = (p) => (window.PROOF_GRAPH_STATUS && p.rec ? window.AREA_DATA.get().proofStatus(treeModel.cardKeyOf(p.root), p.proof, p.rec, "") : null);
    // the one transition of the state (R1): the window drawn from it, the card again (its link highlighted), the address
    // (quiet: the caller writes it, or the address is being read)
    function set(next, o = {}) {
      next = normal(next);
      const prev = pw();
      if (RULES.same(prev, next)) return;
      state.proofWindow = next;
      draw();
      const touches = (p) => !!p && !!card() && p.card === card().key;
      if (touches(prev) || touches(next)) IK.renderCard();
      if (!o.quiet) api.writeHash();
    }
    function close() { set(null); }
    // ---- drawing (R2: from the state, without changing it)
    function draw() {
      const p = pw();
      api.tip.hidden = true;
      if (INERT) INERT.draw();
      // a closed window: the next graph is fitted anew (fit at every opening)
      if (!p) { loadingProof = null; stopWheel(); view = null; fitted.clear(); AB.reset(); WIN.hide(); CMP.hide(); pulsedFor = null; return; }
      WIN.show();
      WIN.setMode(p.min ? "min" : p.max ? "max" : "custom");
      if (render(p) !== false) drawCompare(p);
      else CMP.hide();
    }
    // the comparison window from the state (todo B647.4, task 8): the sentence on the disagreement, the legend and the two
    // tables of PROOF_COMPARE; below its title in grey the theorem, the proof and the mark and headline of the reconstruction
    function drawCompare(p) {
      const st = p.compare ? statusOf(p) : null, PC = window.PROOF_COMPARE, K = window.PROOF_CHECKS;
      if (!st || !st.compare || !PC || !K) { CMP.hide(); return; }
      const AD = window.AREA_DATA.get(), ck = treeModel.cardKeyOf(p.root), m = /^t\|([a-z]+):/.exec(ck || ""), t0 = TZ.data().get(p.root);
      const q = ((t0 && t0.proofs) || [])[p.proof];
      if (!m || !q) { CMP.hide(); return; }
      const pkey = m[1] + ":" + String(q.id).replace(/^[a-z]+:/, "");
      // the names keep <sub> and <sup>; tableHtml shows them with richHtml (todo B659)
      const nameOf = (k) => { const L = AD.lookup("t|" + k) || AD.lookup("m|" + k); return L && L.e ? L.e.name : null; };
      const matrix = PC.matrix(AD.variantEntryOf(ck, p.proof), (K.checks || {})[pkey] || null, (K.lean || {})[pkey] || null, { nameOf });
      const symbol = (r) => {
        if (!r.node) return window.NODE_DRAW.symbolHtml("unlinked", window.NODE_SHAPES.grey());
        const a = AD.areaOfPrefix(r.node.split(":")[0]);
        return window.NODE_DRAW.symbolHtml(r.kind, (a && a.color) || window.NODE_SHAPES.grey());
      };
      CMP.show({ title: "Comparison",
        sub: `<div class="vf-zeile">${richHtml(t0.name)}</div><div class="vf-zeile">Proof: ${richHtml(proofName(t0, p.proof))}</div>` + window.PROOF_GRAPH_STATUS.markHtml(st, { esc }),
        html: PC.introHtml(matrix, { esc }) + PC.tableHtml(matrix, { esc, rich: richHtml, symbol }), beside: WIN.rect() });
    }
    // a theorem without proof that a theory assumes says so (todo B333): "Axiom of ZF, ZFC: no proof"
    const axiomNames = (t) => window.AREA_DATA.get().axiomTheories(t).map((k) => { const L = window.AREA_DATA.get().lookupAny(k); return String((L && L.e.name) || k).replace(/<[^>]*>/g, ""); });
    const reason = (t, p) => (!p ? (t.kind !== "conjecture" && axiomNames(t).length ? `Axiom of ${axiomNames(t).join(", ")}: no proof` : `${cap(t.kind)}: no proof`) : p.fromDefinitions ? "No premises: the proof uses only definitions and axioms of the area" : p.foundation || t.foundation ? "No premises in these graphs: the proof rests on a theory outside them" : "No premises");
    const proofName = (t, i) => { const q = (t.proofs || [])[i]; return q ? q.name || (i ? "Proof " + (i + 1) : "Standard proof") : ""; };
    // The legend of the cards (PROOF_GRAPH_LEGEND): the signs of the graph; in the P-Graph the red border of a part with a core step
    function legendOf(model, kind, P, OPS) {
      const LG = window.PROOF_GRAPH_LEGEND, Pal = treeModel.palette([model], model.home), colours = [Pal.areaColour.get(Pal.folders[0])];
      const coreSection = kind === "parts" && !!P && P.names.some((k) => SC.facts(model, P, k).core.length > 0);
      return LG.html(model, { colours, coreSection, openGroups: OPS && OPS.recorded ? OPS.points.map((x) => x.group) : [] });
    }
    let loadingProof = null;
    function probeProofs(needed) {
      const data = window.AREA_DATA.get();
      if (!window.AREA_PROOF_LOAD) return null;
      return (key, i) => {
        const a = data.pendingProofArea(key, i);
        if (a) needed.add(a);
      };
    }
    function loadProofData(p, needed, head, models) {
      const loader = window.AREA_ENTITY_LOAD, entities = new Map(), data = window.AREA_DATA.get();
      if (loader) for (const model of models) {
        const want = (key) => { const pending = key && loader.pendingKey(key); if (pending) entities.set(pending.global, pending); };
        for (const n of model.nodes) {
          if (n.type === "theorem" && !n.external && !n.intermediate) want(treeModel.cardKeyOf(n.id));
          // the auxiliary objects of a step with a concept of the data: the right column names them (todo B886, decision 15)
          const ref = n.type === "proof" && n.stepRef, a = data.areaOfFolder(n.folder);
          if (ref && window.PROOF_STEP_DATA) window.PROOF_STEP_DATA.constructions(ref.v, ref.result).forEach((x) => {
            const r = typeof x === "string" ? x : x && x.node;
            if (r) want("c|" + (window.AREA_DATA.hasPrefix(r) ? r : ((a && a.prefix) || n.folder) + ":" + r));
          });
        }
      }
      if (!needed.size && !entities.size) return false;
      if (loadingProof?.state === p) return true;
      const request = { state: p };
      loadingProof = request;
      view = null;
      WIN.world.innerHTML = "";
      WIN.steps(null);
      WIN.head(head);
      WIN.wheel({ title: "Loading proof details", phase: "", fraction: null });
      const loads = [...needed].map((a) => window.AREA_PROOF_LOAD.ensure(a));
      for (const entity of entities.values()) loads.push(loader.ensure(entity));
      Promise.all(loads).then(() => {
        if (loadingProof !== request) return;
        loadingProof = null;
        if (pw() === p) { stopWheel(); draw(); }
      }, () => {
        if (loadingProof !== request || pw() !== p) return;
        stopWheel();
        WIN.head({ ...head, sub: "Proof data could not be loaded. Reopen the graph to retry." });
      });
      return true;
    }
    // the handlers of a picture of cards in the window win (todo B699.16): tooltips only at the sign of a card ("Statement in
    // Combinatorics", decision 2) and at the names of entities (todo B1266, see entTip); a click holds the card (the second click of a double click is none, todo
    // B907, decision 9), a right click opens the menu of the page
    // the name of an entity in the proof window (todo B1266; user, 15 December 2026: "Entitäten im Beweisgraphen wie in Infokarte:
    // onmouseover gestrichelt unterstreichen, reduzierter Tooltip und onclick Kontextmenü, aber nur Eintrag "Show info card""):
    // the tooltip of the info card (without the extra information), a click the menu with "Show info card" alone
    function entTip(key, ev) {
      const html = IK.tipOf ? IK.tipOf(key) : "";
      api.tip.innerHTML = html; api.tip.hidden = !html; if (html) api.moveTip(ev);
    }
    function entMenu(key, ev) {
      const L = window.AREA_DATA.get().lookupAny(key);
      if (!L) return;
      api.tip.hidden = true;
      // only "Show info card", without the name as title; it opens a new tab on the info card as the menu of a name in the card
      // (todo B1315 quickfix, user, 15 December 2026: "ohne Wiederholung des Namens, nur Show info card. Das soll wie sonst auch
      // einen neuen Reiter auf der vorhandenen Info-Karte öffnen, keine neue Infokarte"); without selecting the node on the map,
      // which would close the proof window (user: "Show info card darf beweisgraph nicht schließen!")
      menu.open({ kind: "node", key }, ev, [{ section: "", items: [{ label: "Show info card", plain: true, run: () => IK.openTarget({ kind: "node", key }, { from: "card" }) }] }], " ");
    }
    function cardHandlers(win, model, C) {
      return {
        onEnt: (key, ev) => { if (!win.moved()) entMenu(key, ev); }, onEntTip: (key, ev) => entTip(key, ev),
        cardClass: (id) => (C.byId.get(id).n.type === "theorem" && !C.byId.get(id).proof && id !== model.root ? "pk-ohne" : ""),
        onSign: (id, ev) => { api.tip.innerHTML = `<div class="tip-zeile"><span>${esc(CV.signTipOf(C.byId.get(id)))}</span></div>`; api.tip.hidden = false; api.moveTip(ev); },
        onSignMove: (ev) => api.moveTip(ev), onSignLeave: () => { api.tip.hidden = true; },
        // a click holds the card and brings its entry to the top of the column; it does not move the graph (B745, B907); the
        // entries of "Used results" are plain text, a click on them holds the card itself (todo B899, B906)
        onClick: (id, ev) => {
          ev.stopPropagation(); if (ev.detail > 1 || win.moved()) return; api.tip.hidden = true;
          selectNode(id, "column");
        },
        // the menu of the page: "Show info card" alone (todo B907, decision 2)
        onRight: (id, ev) => {
          if (win.moved() || !view || !view.CL) return;
          api.tip.hidden = true;
          const n = C.byId.get(id).n, D = window.AREA_DATA.get(), ck = n.type === "theorem" ? treeModel.cardKeyOf(id) : "";
          if (!ck || !D.lookupAny(ck)) return;
          menu.open({ kind: "proof-node", key: id }, ev, [{ section: "", items: [{ label: "Show info card", run: () => IK.openAdditional(ck) }] }], n.name || n.label);
        },
      };
    }
    // the handlers of the boxes of the P-Graph (todo B853, E3; B907): a single click chooses the part or ends the choice and
    // brings its entry to the top of the column (the second click of a double click is ignored), a double click opens its
    // S-Graph; boxes and lines have no tooltip
    function boxHandlers(model, P, p) {
      return {
        // the names of entities in "Proven results" as on the cards (todo B1315, S573; replaces the plain text of todo B906)
        onEnt: (key, ev) => { if (!WIN.moved()) entMenu(key, ev); }, onEntTip: (key, ev) => entTip(key, ev),
        cardClass: (id) => (CV.sectionOfBox(id) === p.chosen ? "pk-offen" : ""),
        onClick: (id, ev) => {
          ev.stopPropagation(); if (ev.detail > 1 || WIN.moved()) return; api.tip.hidden = true; const k = CV.sectionOfBox(id); if (!k) return;
          // an entry of "Proven results" without a node of the data is plain text: a click on it chooses the part like any click
          // on the box (todo B906); a name of an entity opens its menu (onEnt, todo B1315)
          // "+n more" of "Proven results" (todo B895): the part chosen and its entry in the right column unfolded, where all its
          // steps stand; never ends the choice
          const more = ev.target.closest && ev.target.closest(".pk-mehr");
          if (more && pw().chosen === k) return;
          clickPart(k, true);
        },
        onDouble: (id, ev) => { ev.stopPropagation(); if (WIN.moved()) return; api.tip.hidden = true; const k = CV.sectionOfBox(id); if (k) set(RULES.openPart(pw(), k)); },
      };
    }
    function render(p) {
      const D0 = TZ.data(), t0 = D0.get(p.root), needed = new Set();
      const record = probeProofs(needed);
      if (record) record(treeModel.cardKeyOf(p.root), p.proof);
      // The index lets the model identify the proofs it reads, including proofs in other areas.
      const model = treeModel.modelOf(p.root, p.proof, p.rec, { open: p.open || [], closed: p.closed || [] }, record);
      if (model && loadProofData(p, needed, { title: richHtml(t0.name), sub: subLine(t0, p, "", ""), back: RULES.canBack(p) }, [model])) return false;
      if (!model) { stopWheel(); view = null; WIN.world.innerHTML = ""; WIN.steps(null); return; }
      // the parts (E4): a graph with fewer than two parts besides the final step has no P-Graph (SC.shown, todo B1305)
      const P = SC.shown(model);
      // Resolve an older graph=steps address once the complete proof is available.
      if (p.sections.includes(RULES.CORE_PART)) {
        set(RULES.resolveCore(p, P ? SC.firstPart(model, P) : null), { quiet: true });
        return false;
      }
      const C = window.PROOF_CARDS.merge(model);
      // the part of the state, when the graph has it (an unknown title shows the P-Graph): its S-Graph, or for a part split into
      // sections of the second level (todo B896) the P-Graph of these sections, or the S-Graph of the section of the state
      const top = P && p.sections.length && P.members.has(p.sections[0]) ? p.sections[0] : null, Q = top ? P.inner.get(top) : null;
      const sub = Q && p.sections[1] && Q.names.includes(p.sections[1]) ? p.sections[1] : null, sec = top ? SC.pathOf(top, sub) : null;
      const OPS = pointsOf(model, C, P);
      const kind = !P ? "all" : !top || (Q && !sub) ? "parts" : "steps", pic = pictureFor(p, model, C, P, kind, sec, OPS.marks);
      const head = (lv) => WIN.head({ title: richHtml(t0.name), sub: subLine(t0, p, lv ? lv.refText : "", top ? "Section: " + [P.title(top)].concat(sub ? [Q.title(sub)] : []).join(" › ") : "", lv ? lv.read : null, lv ? lv.cite : null), about: lv ? (lv.about || "") + pdfPill(p, model.rec) : "", back: RULES.canBack(p),
        tools: lv ? toolsOf(p, model) : null, pulse: lv ? pulseOnce(treeKey(p, model.rec)) : null, legend: lv && window.PROOF_GRAPH_LEGEND ? legendOf(model, kind, P, OPS) : "" });
      // the arrangement is not yet there: the head and an empty picture under the progress wheel
      if (!pic) { view = null; WIN.world.innerHTML = ""; WIN.steps(null); head(null); return; }
      const M = CV.drawPicture(WIN, pic, kind === "parts" ? boxHandlers(model, P, p) : cardHandlers(WIN, model, C));
      // the cards in the window (S-Graph or all cards), else the boxes of the P-Graph
      const D = kind === "parts" ? null : M, CL = pic.CL;
      // the box held by a click: a frame drawn over the picture whose width does not shrink with the zoom (S405)
      if (kind === "parts" && p.chosen) M.cardEls.forEach((_, id) => { if (CV.sectionOfBox(id) === p.chosen) DR.mark(M.g, CL, { cards: [id], edges: [], cls: "pk-gewaehlt" }); });
      // a theorem without premises: the reason below its card
      if (D && C.cards.length === 1) { const q = CL.pos.get(p.root); if (q) { const tx = el("text", { class: "pt-grund", x: q.x, y: q.y + q.h + 18 }, D.g); tx.textContent = reason(t0, (t0.proofs || [])[p.proof]); } }
      // the right column (todo B559.29, B853, PROOF_STEPS): its entries for the cards in the picture
      const inPicture = (id) => !!D && CL.pos.has(C.cardOf(id));
      const E = window.PROOF_STEPS.entries(model, { inPicture });
      colsFor(p, model);
      const before = view && view.tk === treeKey(p, model.rec) ? view : null;
      view = { C, P, kind, model, E, OPS, CL: D ? CL : null, W: CL.W, H: CL.H, g: M.g, win: D ? WIN : null, L: CL, sec, boxEls: kind === "parts" ? M.cardEls : null, tk: treeKey(p, model.rec) };
      writeColumn(p, !!sec && (!before || before.sec !== sec));
      // the step highlighted (B559.17 rule 4): the card of its result and the lines into it (R10); in the P-Graph its box
      const lit = p.step ? E.list.find((e) => e.n === p.step) : null;
      if (D && lit && lit.anchors.length) DR.mark(D.g, CL, DR.into(CL, C.cardOf(lit.anchors[0])));
      else if (lit) markBoxes([lit.n]);
      // the card held (todo B699.9, finding 3; B745): a card with a proof with its lines and neighbours, a card without a proof
      // only its frame; a proof node held (a click on an entry of the column): its step, the lines into its card
      if (D && p.node && CL.pos.has(C.cardOf(p.node))) {
        const k = C.cardOf(p.node), proofHeld = model.nodes.find((n) => n.id === p.node)?.type === "proof";
        DR.mark(D.g, CL, proofHeld ? DR.into(CL, k) : C.byId.get(k).proof ? DR.around(CL, k) : { cards: [k], edges: [] });
      }
      // "Theorem: <name>" above "Proof: <name>" (user, 23 November 2026: "Der Einheitlichkeit halber Theorem: vor den Namen")
      // the button "About this proof graph" and its card (todo B957, in place of the status box of todo B647.4): the status of
      // the reconstruction shown gives the origin, its "Text read" names the same text as the line "Reference"
      const ref = referenceOf(t0, p, model), refText = ref && ref.cite ? window.AREA_INFOCARD_REFS.compact(ref.cite) : "";
      const PS = window.PROOF_GRAPH_STATUS, st = PS ? window.AREA_DATA.get().proofStatus(treeModel.cardKeyOf(p.root), p.proof, model.rec, refText) : null;
      const shown = (treeModel.recsOf(model.root, model.proof || 0) || []).find((x) => x.key === model.rec), v = (shown && shown.variant) || {};
      const info = Object.assign({ key: treeKey(p, model.rec), way: model.rec, status: st, origin: v.origin && typeof v.origin === "object" ? v.origin : null, reviews: v.reviews }, OPS);
      head({ refText, cite: ref && ref.cite, about: AB.headHtml(info), read: readOf(t0, p, ref) });
      AB.draw(info);
      // a new picture kind, part, the switch "Extended cards" or size fits the picture anew (todo B699.2, B699.4, B853)
      fitWindow(WIN, CL, [treeKey(p, model.rec), kind, sec || "", p.extended ? "x" : ""].join("|"));
    }
    // the picture of a window fitted when it is new or the window has a new size. The size counts also when it changed in
    // the same step as the drawing (the column closed or opened, the window maximized: the svg takes its new size at once, so
    // the observer of the size finds it already drawn and did not fit; todo B1156; user, 11 December 2026: "Schließen der Spalte
    // des Beweisgraphen oder Fullscreen: Graph soll den so gewonnenen Raum sofort nutzen")
    function fitWindow(win, B, key) {
      if (refits.has(win) || fitted.get(win) !== key || (drawnSize.has(win) && drawnSize.get(win) !== sizeKey(win))) { fit(win, B); win.world.classList.remove("pt-neu"); void win.world.getBoundingClientRect(); win.world.classList.add("pt-neu"); }
      fitted.set(win, key); refits.delete(win);
      drawnSize.set(win, sizeKey(win));
    }
    // the right column (todo B559.29, B853, E5): only with numbered steps; shown unless hidden by hand (steps false)
    const WIDE = 900;
    const columnShown = (p, model) => (model.steps || []).length > 0 && p.steps !== false;
    // the entries unfolded by hand (todo B559.31): tk the tree they belong to, open their keys
    let cols = { tk: null, open: new Set() };
    function colsFor(p, model) {
      const tk = p.root + "|" + p.proof + "|" + model.rec;
      if (cols.tk !== tk) cols = { tk, open: new Set() };
    }
    // the entry of the card held: of the node held, else of the proof on its card; or of the step held
    const heldKey = (p) => {
      if (!p?.node) return p?.step ? "n:" + p.step : null;
      const c = view?.C?.byId.get(view.C.cardOf(p.node));
      return view?.E.byNode.get(p.node) || (c && c.proof ? view.E.byNode.get(c.proof.id) : null) || null;
    };
    // the keys of the entries shown unfolded: those unfolded by hand and the entry of the step held
    const openKeys = (p) => {
      const open = new Set(cols.open), h = heldKey(p);
      if (h) open.add(h);
      return open;
    };
    // the largest number of the graph: every square of the column as large as the squares of the graph (B1, todo B699.2)
    const maxNumOf = (E) => Math.max(1, ...E.list.map((e) => e.n || 0));
    // the paths of the boxes of the steps ns: of their parts and, of a part split into sections of the second level, of their
    // sections (todo B896)
    const pathsOf = (ns) => ns.flatMap((n) => { const x = view.model.nodes.find((y) => y.step === n); return x && view.P.partOf.has(x.id) ? [view.P.partOf.get(x.id), SC.pathAt(view.P, x.id)] : []; });
    // the boxes of the sections of the steps ns marked (class pk-bezug): a step held whose card is in no window
    function markBoxes(ns) {
      if (!view || !view.boxEls) return;
      const at = new Set(view.P ? pathsOf(ns) : []);
      view.boxEls.forEach((b, id) => b.classList.toggle("pk-bezug", at.has(CV.sectionOfBox(id)) && CV.sectionOfBox(id) !== view.sec));
    }
    // the right column (todo B853, E5 to E7, B886): with parts a frame per part with the head of its box (CV.boxHeadOf, A9), the
    // chosen part with its long text and its steps, the part of the open S-Graph marked; without parts the steps. The signs and
    // the zone of the result come from the code of the cards (CV.signOf, CV.resultOf; R3)
    function columnHtml(p, E) {
      const max = maxNumOf(E), M = view.model, P = view.P, colour = CV.colourOf(M), byId = new Map(M.nodes.map((n) => [n.id, n]));
      const symbol = (n) => CV.signOf(M, n, colour);
      const result = (e) => { const n = byId.get(e.result); return n ? CV.resultOf(M, n, colour, true, true) : null; };
      // a method or auxiliary object of a step: with a node of the data its name and the sign of its kind in the colour of its
      // area, else its name from the reconstruction and the grey sign (decision 11)
      const D = window.AREA_DATA.get(), entity = (x, letter) => {
        const ref = typeof x === "string" ? x : x && x.node, folder = M.home;
        const key = ref ? letter + "|" + (window.AREA_DATA.hasPrefix(ref) ? ref : ((D.areaOfFolder(folder) || {}).prefix || folder) + ":" + ref) : "", L = key ? D.lookupAny(key) : null;
        const name = L ? L.e.name : (x && (x.shortName || x.name)) || ref || "";
        const kind = letter === "m" ? "method" : L ? L.e.kind || "konstruktion" : window.NODE_SHAPES.drawKind("konstruktion", { auxiliary: true });
        const html = richHtml(name.replace(/^[a-z]/, (c) => c.toUpperCase()));
        return { name: L ? `<span class="pk-ent" data-ent="${esc(key)}">${html}</span>` : html, sign: window.NODE_DRAW.symbolHtml(kind, L ? colour(L.a.folder) : window.NODE_SHAPES.grey()) };
      };
      // a part split into sections of the second level (todo B896) shows unfolded the heads of its sections (subs), a chosen
      // one its steps; the part is unfolded while itself or one of its sections is chosen
      const chosenIn = (k) => !!p.chosen && (p.chosen === k || SC.splitPath(p.chosen)[0] === k);
      const groupOf = (Q, g, within) => { const T = CV.sectionText(M, g.key, within), path = within ? SC.pathOf(within, g.key) : g.key, sub = !within && P.inner.get(g.key);
        return { key: path, keys: g.keys, head: CV.boxHeadOf(M, view.C, Q, g.key, view.OPS.marks), long: T ? T.long || T.text || "" : "", core: SC.facts(M, Q, g.key).core.length > 0,
          chosen: within ? path === p.chosen : chosenIn(g.key), open: path === view.sec || (!within && !!view.sec && SC.splitPath(view.sec)[0] === g.key), subs: sub ? SC.groups(M, sub, []).map((x) => groupOf(sub, x, g.key)) : null }; };
      const groups = P ? SC.groups(M, P, []).map((g) => groupOf(P, g, null)) : null;
      const idea = (x) => window.IDEA_TEX ? window.IDEA_TEX.html(x, { cap: true }) : richHtml(x);
      // the place of a step in the text read opens it there in the reading panel (todo B1075, answer 3 a)
      const t0 = TZ.data().get(p.root), ref = t0 ? referenceOf(t0, p, M) : null, target = ref && ref.cite && ref.cite.url ? { url: ref.cite.url, title: window.AREA_INFOCARD_REFS.compact(ref.cite) } : null;
      const place = target && window.AREA_READING ? (loc, text) => window.AREA_READING.placeHtml(target, loc, text) : null;
      return window.PROOF_STEPS.html(E.list, { esc, symbol, result, entity: CV.entHtml, method: (x) => entity(x, "m"), construction: (x) => entity(x, "c"), rich: richHtml, idea, number: (n, core) => PT.numberHtml(n, core, max), lit: p.step,
        selectedProof: heldKey(p), open: openKeys(p), groups, place,
        // the signs of the open points of the card of an entry, at the bottom right of its zone of the step (todo B957)
        marks: (e) => AB.signsHtml(view.OPS.located.filter((x) => x.card && x.card === view.C.cardOf(e.proof || e.result))) });
    }
    // the right column from the state (the picture stays); first: scroll it to the first entry of the part whose S-Graph opened
    // since the last picture
    function writeColumn(p, first) {
      if (!p || !view || p.view !== "tree") return;
      const lo = view.sec ? SC.factsAt(view.model, view.P, view.sec).lo : null;
      WIN.steps(columnShown(p, view.model) ? { html: columnHtml(p, view.E), scroll: first && lo != null ? "n:" + lo : null } : null);
    }
    function rewriteColumn() { writeColumn(pw(), false); }
    // a click on the head of an entry without a card in the picture: unfolded it folds, folded it unfolds
    function foldEntry(key) {
      const p = pw();
      if (!key || !view) return;
      if (openKeys(p).has(key)) cols.open.delete(key);
      else cols.open.add(key);
      rewriteColumn();
    }
    const entryFor = (key) => view?.E.list.find((entry) => entry.key === key);
    // the card of a node of the model in the window with the cards, or null
    const drawnNode = (id) => {
      const c = id && view && view.CL ? view.C.cardOf(id) : null;
      return c && view.CL.pos.has(c) ? c : null;
    };
    // the entries folded by a click (todo B907: "alle anderen zugeklappt") come back unfolded when the hold or the choice ends,
    // unless an entry was unfolded by hand meanwhile (graphs/CLAUDE.md, Grundsatzentscheidungen: undoing an action restores the
    // settings it changed)
    let foldedByClick = null;
    function foldOthers() { if (cols.open.size && !foldedByClick) foldedByClick = { tk: cols.tk, keys: new Set(cols.open) }; cols.open.clear(); }
    function unfoldAgain() {
      const f = foldedByClick; foldedByClick = null;
      if (!f || f.tk !== cols.tk || cols.open.size) return;
      cols.open = new Set(f.keys); rewriteColumn();
    }
    // a click on a card or on the entry of its step (todo B907): the card held, or the hold ended by the same card again. from
    // "column" (a click on the card): its entry unfolded at the top of the column, every other entry folded; from "picture" (a
    // click on the entry): the picture moved until the card is well in sight
    function selectNode(id, from) {
      const p = pw(), drawn = drawnNode(id);
      if (!p || !drawn) return;
      const next = RULES.setNode(p, drawn);
      if (next.node && from === "column") foldOthers();
      set(next);
      if (!next.node) { unfoldAgain(); return; }
      const entry = heldKey(next);
      if (from === "column" && entry) WIN.scrollTo(entry, true);
      if (from === "picture") reveal(drawn);
    }
    // a click anywhere on an entry: its card in the picture is held (again: the hold ends), else the entry unfolds or folds
    function clickStep(key) {
      const entry = entryFor(key);
      if (!entry) return;
      const card = drawnNode(entry.proof) || (entry.anchors || []).map(drawnNode).find(Boolean);
      if (card) selectNode(card, "picture");
      else foldEntry(key);
    }
    // a click on a box of the P-Graph (fromPicture) or on the entry of its part (todo B907): the part chosen or the choice ended;
    // chosen from the picture its entry stands at the top of the column, from the column its box is moved into sight
    function clickPart(k, fromPicture) {
      const p = pw();
      if (!p || !k) return;
      const next = RULES.choosePart(p, k);
      if (next.chosen) foldOthers();
      set(next);
      if (next.chosen !== k) { unfoldAgain(); return; }
      if (fromPicture) WIN.scrollTo("part:" + k, true);
      else if (view && view.boxEls) { const id = [...view.boxEls.keys()].find((b) => CV.sectionOfBox(b) === k); if (id) reveal(id); }
      else WIN.scrollTo("part:" + k);
    }
    // the picture moved until the card or box id is well in sight (AREA_PROOF_WINDOW.revealFor, todo B907, decision 6), the
    // scale unchanged
    function reveal(id) {
      const L = view && view.L, q = L && L.pos.get(id);
      if (!q) return;
      const t = window.AREA_PROOF_WINDOW.revealFor(WIN.size(), q, { x: 0, y: 0, w: L.W, h: L.H }, WIN.T(), { top: WIN.freeTop() });
      if (t) WIN.glide(t);
    }
    // the switches of the bar of the drawing area and of the column (todo B853, E5, E9; plan task 4): steps the right column
    // (the tab "Steps" and the arrow; in a narrow window showing it by hand maximizes the window, hiding it restores the size,
    // setSteps), extended the switch "Extended cards" ("On the map" is removed, todo B977). A button without effect is disabled, without a tooltip
    // giving the reason (user, 24 November 2026: "Nur inhaltliche Erklärungen, keine Bedienhinweise!!").
    function toolsOf(p, model) {
      const has = (model.steps || []).length > 0, shown = columnShown(p, model);
      return {
        steps: { on: has, pressed: shown, label: (model.steps || []).length === 1 ? "Proof idea" : "Steps", run: () => set(RULES.setSteps(pw(), !shown, WIN.bodyWidth() < WIDE)) },
        // the switch "Extended cards" (E9, todos B878, B883, B900): a new arrangement and a new fit; compact at every opening
        extended: { on: true, pressed: extOn(), run: () => set(RULES.setExtended(pw(), !extOn())) },
      };
    }
    // The picture at its opening (todo B900; user, 3 December 2026: "Seitenbreite als default", "nur bis zu maximaler sinnvoller
    // Breite eines Kastens"): AREA_PROOF_WINDOW.viewFor "open", the width of the body, at most the scale 1 (also "Fit width"); the rest is
    // reached by moving the picture or by the buttons of the bar (todo B853).
    function fit(win, L) {
      win.extent({ w: L.W, h: L.H });
      win.view("open");
    }
    // the grey line under the title of a tree (todo B633; user, 23 November 2026: "Unterzeile: "Proof: Ultraproducts, Autor und
    // Jahr wiederholen, Referenz angeben - Reconstruction B from... komplett raus"): "Proof: <name>", the persons and the
    // year of the proof, the year only with persons (AREA_INFOCARD_PROOF.byline), at B the text read
    // (AREA_INFOCARD_SOURCES.proofReference) as "Reference: <title> (<author, year>)", the compact form of the one citation
    // format (AREA_INFOCARD_REFS.compact; todo B639, S214), not linked; at B′ the work of the reference read with coverage
    // "section" (todo B647.4); at A, A′ and C no reference. Parts joined by " · "; returns HTML.
    let SRC = null;
    function referenceOf(t0, p, model) {
      const it = model.rec === "B" || model.rec === "BP" || model.rec === "Bp" ? treeModel.recsOf(p.root, p.proof).find((x) => x.key === model.rec) : null, q = (t0.proofs || [])[p.proof];
      const ck = treeModel.cardKeyOf(p.root), m = /^t\|([a-z]+):/.exec(ck || "");
      if (it && it.key === "Bp" && it.work && window.AREA_INFOCARD_REFS) return { cite: window.AREA_INFOCARD_REFS.citeWork(window.GRAPH_REFERENCES || {}, it.work), kind: "" };
      if (!it || !it.variant || !q || !m || !window.AREA_INFOCARD_SOURCES) return null;
      if (!SRC) SRC = window.AREA_INFOCARD_SOURCES.create({ RF: window.AREA_INFOCARD_REFS, WPR: window.WRITTEN_PROOF_RULES, works: window.GRAPH_REFERENCES });
      const WP = window.WRITTEN_PROOFS || {};
      return SRC.proofReference({ key: ck, e: t0, pre: m[1], written: (WP.items || {})[ck] || [], variants: { [m[1] + ":" + q.id]: { B: it.variant } }, sources: WP.sources || [] }, p.proof);
    }
    // the sign of the pill "Annotated proof graph as PDF": an arrow down onto a line, drawn like the sign of "Read here" (area-reading.js)
    const DOWNLOAD_SIGN = `<svg class="ik-lese-zeichen" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M6 1.5v6.5M3.2 5.4 6 8.2l2.8-2.8M2 10.5h8" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    // the PDF of this graph, when tests/export-proof-graph-pdf.js --publish has made one (todo B1193; user, 13 December 2026:
    // "Download link für Proof graph PDF"): a pill that opens the file in a new tab (todo B1226), on the right under "About this
    // proof graph", labelled "Annotated proof graph as PDF" (todo B1311), without the sign of an external link (todo B1259; user, 15 December 2026, S554:
    // "Sie sollte rechts stehen (unter About) und beschriftet sein mit "Proof graph as PDF" ohne extern-Pfeil (download ist ok)")
    function pdfPill(p, rec) {
      const ck = /^t\|(.+)$/.exec(treeModel.cardKeyOf(p.root) || ""), pdf = ck && rec && window.PROOF_GRAPH_PDFS ? window.PROOF_GRAPH_PDFS.files[ck[1] + "|" + p.proof + "|" + rec] : null;
      return pdf ? `<a class="ik-graph-link bf-pdf" href="${esc(pdf)}" target="_blank" rel="noopener">${DOWNLOAD_SIGN}Annotated proof graph as PDF</a>` : "";
    }
    function subLine(t0, p, refText, part, read, cite) {
      // persons and year as on the card, the year only together with persons (AREA_INFOCARD_PROOF.byline; user, 23 November 2026:
      // "Jahreszahl nur, wenn auch Author")
      const by = window.AREA_INFOCARD_PROOF.byline(t0, p.proof, treeModel.cardKeyOf(p.root));
      // lines as on the card (user, 23 November 2026): "Proof: <name>" in the size of the name of a proof on the card, below it
      // the persons in grey without a label, then "Reference: <title> (<surname>, <year>)" in grey, not linked here (user,
      // 23 November 2026: "Reference im Kopf des Graphen mit Autor und ggf. Jahr in Klammern dahinter")
      // in the S-Graph the title of its part after "›" (todo B853, E2)
      // the text read is opened by the title of the reference itself, without persons and year, followed by the sign of an external
      // link, or by the sign of the reading panel when the panel can show it (todo B1322; user, 15 December 2026, S575: "Read the
      // text weg", "den Titel der Reference (ohne Autor)" "mit extern-Pfeil dahinter"); without a reference with an address the
      // button "Read the original" opens the original paper (todo B1075, answer 3 a)
      const RD = window.AREA_READING, RF = window.AREA_INFOCARD_REFS;
      const linked = !!(read && read.fromRef && cite && cite.title && RD);
      const btn = read && RD && !linked ? " " + RD.buttonHtml(read, read.label) : "";
      let refHtml = esc(refText);
      if (linked) {
        const title = RF.capLine(cite.title), rest = refText.slice(title.length);
        const a = RD.readerOf(read.url) ? `<a class="lp-stelle-link"${RD.attrs(read)} href="#">${RF.glue(esc(title), RD.READ_SIGN)}</a>` : RF.externalLink(read.url, esc(title), { cls: "lp-stelle-link" });
        refHtml = a + esc(rest);
      }
      return `<div class="bf-beweis">Proof: ${richHtml(proofName(t0, p.proof))}${part ? " › " + esc(part) : ""}${btn}</div>` + (by ? `<div class="bf-meta">${esc(by)}</div>` : "") + (refText ? `<div class="bf-meta">Reference: ${refHtml}</div>` : "");
    }
    // what the button of the head opens (todo B1075): the text read by B (label "Read the original" when it is an original paper,
    // else "Read the text"), without one the first original paper of the proof with an address; null without either. The button
    // opens the document at its beginning: an anchor such as #page=102 is taken away (todo B1119; user, 10 December 2026, S491:
    // "sollte an den Anfang des Dokumentes springen"); only the places of the steps keep their page
    function readOf(t0, p, ref) {
      const RF = window.AREA_INFOCARD_REFS, whole = (u) => String(u).replace(/#.*$/, "");
      const papers = ((t0.proofs || [])[p.proof] || {}).originalPaper || [];
      const isOriginal = (c) => c.original || papers.some((o) => window.AREA_READING.samePaper(o.title, c.cite.title));
      if (ref && ref.cite && ref.cite.url) return { url: whole(ref.cite.url), title: RF.compact(ref.cite), label: isOriginal(ref) ? "Read the original" : "Read the text", fromRef: true };
      const o = papers.find((x) => x && x.url);
      return o ? { url: whole(o.url), title: RF.compact(RF.citeOriginal(o, window.JOURNAL_ABBREVIATIONS || {})), label: "Read the original" } : null;
    }
    // ---- the ways into the window
    // the key "<folder>:<id>" of a card key "t|<prefix>:<id>", or null
    const rootOf = (tkey) => { const m = /^t\|([a-z]+):(.+)$/.exec(tkey || ""), D0 = TZ.data(), f = m && D0.byPrefix[m[1]]; return f && D0.get(f + ":" + m[2]) ? f + ":" + m[2] : null; };
    // "Diagram" of the card or "Proof graph as diagram" of the context menu for the theorem tkey: proof j, reconstruction rec
    // (always given on the card). The diagram and the proof graph on the map exclude each other (todo B977; user, 6 December
    // 2026: "Beide Arten sind gewissermaßen gleichwertig"): a selection with rec ends first, the statement alone is selected,
    // so that its end gives the view and the legend back (proofGraphView of area-select.js)
    function openGraph(tkey, j, rec) {
      const root = rootOf(tkey);
      if (!root) return;
      const s = selected();
      if (s && s.kind === "node" && s.rec) select({ kind: "node", key: tkey, dir: "in" }, { keepTrail: true });
      const p = pw();
      if (p && p.view === "tree" && p.card === tkey && p.root === root && p.proof === j) { set(RULES.setRec(p, rec)); return; }
      set(RULES.open(p, { card: tkey, root, proof: j, rec }));
    }
    // the card shows another target (F3 B; called by area-infocard.js at the one place where its target changes)
    function cardChanged(target, tabs) {
      const p = pw(), next = RULES.cardChanged(p, target, tabs);
      if (next !== p) set(next);
    }
    // the numbered steps of proof j of the theorem tkey after B (PROOF_TREE_RECON.steps): the card shows the idea of a proof of
    // one step (todo B692.8)
    function stepsOf(tkey, j) { const root = rootOf(tkey); return root ? treeModel.stepsOf(root, j, "B") : []; }
    // the reconstruction whose graph the window shows for proof j of the theorem tkey, else null (the card highlights its link)
    function shownRec(tkey, j) {
      const p = pw();
      return p && p.view === "tree" && treeModel.cardKeyOf(p.root) === tkey && p.proof === j ? p.rec || "" : null;
    }
    // the address: written from the state, read into it (after the selection of the address); an older address with
    // multi=proofs~… or multi=recons~… opens the first proof or reconstruction alone (todo B807, RULES.fromAddress)
    const hashParts = () => RULES.hashParts(pw(), (k) => TZ.data().refOf(k, null));
    // the parameters of the window opened on proof j of the theorem tkey with the reconstruction rec, as openGraph opens it from
    // no window (todo B996: the href of the part "Diagram" of the card, area-new-tab.js)
    const graphParts = (tkey, j, rec) => { const root = rootOf(tkey); return root ? RULES.hashParts(RULES.open(null, { card: tkey, root, proof: j, rec }), (k) => TZ.data().refOf(k, null)) : []; };
    function fromAddress(q) {
      const D0 = TZ.data();
      const resolve = (ref, home) => { const m = /^([a-z]+):(.+)$/.exec(ref || ""), k = m && D0.byPrefix[m[1]] ? D0.byPrefix[m[1]] + ":" + m[2] : home ? home + ":" + ref : null; return k && D0.get(k) ? k : null; };
      const proofsOf = (k) => (D0.get(k) || {}).proofs || [];
      const spec = RULES.fromAddress(q, { resolve, proofCount: (k) => proofsOf(k).length, proofIds: (k) => proofsOf(k).map((x) => String(x.id)) });
      // an older address with the proof graph on the map and the window (mini=auto of the removed button "On the map"): the map
      // holds, the window stays closed (todo B977: the two exclude each other)
      const s = selected();
      set(spec && !(s && s.kind === "node" && s.rec) ? RULES.open(null, Object.assign({ card: treeModel.cardKeyOf(spec.root) }, spec)) : null, { quiet: true });
    }
    // for the tests: the state, the box of the window, the nodes of the tree drawn, the box of the comparison window
    const box = () => { const r = WIN.rect(); return r ? { left: r.left, top: r.top, width: r.width, height: r.height } : null; };
    const info = () => ({ state: pw() ? JSON.parse(JSON.stringify(pw())) : null, rect: box(), nodes: view ? view.model.nodes.map((n) => ({ id: n.id, type: n.type, folder: n.folder })) : null, layout: waiting ? { wheel: true } : null, level: view ? view.kind : null, boxes: view && view.boxEls ? [...view.boxEls.keys()].map((id) => CV.sectionOfBox(id)) : null,
      cards: view && view.CL ? view.CL.pos.size : null, section: view ? view.sec || null : null, chosen: pw() && pw().view === "tree" ? pw().chosen : null, extended: extOn(), picture: view ? { w: view.W, h: view.H } : null, rec: view ? view.model.rec || null : null, scale: WIN.T().k,
      compare: CMP.rect() ? (({ left, top, width, height }) => ({ left, top, width, height }))(CMP.rect()) : null });
    // The proof graph on the map ends the diagram (todo B977; user, 6 December 2026: "Beide sollten immer alternativ
    // nebeneinander angeboten werden"): a selection with rec (AREA_SELECTION.proofGraphTarget, by the switch of the card or the
    // entry of the context menu) closes the window. Called by the selection (area-select.js) before it writes the address, so
    // set is quiet; a selection read from the address changes nothing (fromAddress decides).
    function selectionChanged(prev, next, o = {}) {
      const p = pw();
      if (!p || o.from === "address") return;
      const isRec = (t) => !!t && t.kind === "node" && !!t.rec;
      if (isRec(next) && !window.AREA_SELECTION.same(prev, next)) set(RULES.close(p), { quiet: true });
    }
    return { openGraph, cardChanged, selectionChanged, redraw: () => { if (pw()) draw(); }, shownRec, stepsOf, hashParts, graphParts, fromAddress, close, info, model: () => (view ? view.model : null), window: WIN };
  } };
})();
