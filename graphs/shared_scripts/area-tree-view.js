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
//     PROOF_CARDS_LAYOUT with ELK, drawn by PROOF_CARDS_DRAW). The levels (state fields level and sections): "whole" every card,
//     one group per section; "sections" one box per section of the written proof; without a level in the state the sections;
//     without the field section in the model only the whole graph and no button "Whole graph", which switches between the two.
//     A click on a box or on the head of a group in the column opens that section in its own floating window (SWIN, the same
//     code as the proof window), a click on the box of the section shown or the × of its window closes it; the picture of the
//     sections stays as it is (decision 6 of the handover). Each window has its own column of the steps, written by the same
//     code (columnHtml, writeColumns; decision 7). The window with the cards (view.win: the proof window with the whole graph,
//     else the window of the section) takes the mouse over, the clicks and the highlights.
//   - The premises on the card (todo B699.2): the mouse over an entry of "► Used by the proof" highlights, while the window
//     shows that proof, the cards of the steps the premise enters (previewUses, PROOF_USES.enters on the model drawn,
//     PROOF_CARDS_DRAW.mark in the overlay of the preview; the boxes of sections with such a step). The window has no list of
//     premises of its own (user, 25 November 2026: "Aber warum kann es Abweichungen geben. Das sollte nicht sein!").
//   - A click on a card holds it (state node): a card with a proof with its lines and neighbours, a card without a proof only
//     its frame (B745); a right click opens the context menu of the page with the highlights of the steps leading here or
//     following from here and "Open info card". Wheel and drag move the picture (area-proof-window.js).
//   - The grid of trees (F6 A) is drawn by area-tree-grid.js into the same window while the multiple selection has two or more
//     reconstructions or proofs (syncGrid); a head of a cell shows its tree alone, "‹" leads back to the grid; × ends both.
//   - The column of the steps right of the graph (todo B559.29; PROOF_STEPS, the element of area-proof-window.js): shown by
//     hand with the button "Steps" (state field steps) or by default in a body at least WIDE px wide. The mouse over an entry
//     highlights its step, a click on an entry with a number holds its step (the card and the lines into it) and moves the picture
//     until the node is in sight, the zoom unchanged; a click on a node scrolls the column to its entry.
//   - Folds of the entries (todo B559.31; user, 24 November 2026: "Kurzname sollte mit Pfeil den Rest auf- und zuklappen
//     können"): every entry folded to its number and short name, except the entry of the step held, which unfolds while it is
//     held (and folds again when the hold ends, unless it was unfolded by hand); the arrow ▸/▾ and "Expand all"/"Collapse
//     all" change them by hand. The folds are state of this module (cols), not of the address, like the width of the column;
//     a new root, proof or reconstruction folds every entry.
//   - The sub-tree of a step (todo B559.31, state field below): the entry "Sub-tree" of the menu of a node, a right click on an entry or its
//     button ↧ highlights the card and everything it depends on in the picture (PROOF_CARDS_DRAW.below and mark, the rest pale) and
//     marks the entries of the column it contains (class teil); the same again, Escape or a click on empty space ends it. The
//     mouse over ↧ shows the same as a preview (R10).
//   - The window closes with its ×, with "↶ Back" (the address) and when the card shows another object (cardChanged, F3 B).
//   - The head of a tree carries the status box of its reconstruction (todo B647.4; AREA_DATA.proofStatus,
//     PROOF_GRAPH_STATUS.boxHtml); its link "Comparison" opens the comparison window beside it (area-compare-window.js,
//     drawCompare, state field compare), whose × closes only that window.
//   - Address (F8 A): hashParts and fromAddress of area-proof-window-rules.js, outside the part of focus=.
//   - Arranging (todo B687, B699.16): every picture is arranged by PROOF_CARDS_LAYOUT (ELK), a promise; meanwhile the window
//     shows its head and the progress wheel (WIN.wheel). The pictures are a cache of this module, not state: the same state
//     gives the same picture.
//   deps: api, svg (the map), state, TZ, IK, el, esc, richHtml, cap, treeModel (AREA_TREE_MODEL), multi (AREA_MULTI), card(),
//         select(t, o) and selected() of the selection
//         (area-select.js; the switch "On the map", todo B692.11).
//   api: openGraph, cardChanged, syncGrid, shownRec, stepsOf (the steps of a proof), previewUses (todo B699.2), hashParts, fromAddress, close, info, grid.
// Loaded after area-proof-window.js and area-tree-grid.js, before area-zoom.js.
(function () {
  "use strict";
  window.AREA_TREE_VIEW = { create(deps) {
    const { api, svg, state, TZ, IK, el, esc, richHtml, cap, treeModel, multi, card, select, selected, menu } = (window.AREA_DEPS || ((d) => d))(deps, "area-tree-view.js");
    const RULES = window.AREA_PROOF_WINDOW_RULES, PT = window.PROOF_TREE;
    // the picture is fitted (fit) only at the opening, at a new root or reconstruction and at a new size of the window; after a
    // click on a node the node keeps its place on the screen (keep), after a button of the levels the root keeps it (todo
    // B559.7, task 6). fitted: per window the picture last fitted ("root|proof|rec|level|section"); refits the windows with a
    // new size
    const fitted = new Map(), refits = new Set();
    // the pictures of this module (todo B699.16): the whole graph, the boxes of the sections and the window of one section, all
    // as cards (AREA_PROOF_CARDS_VIEW.picture, arranged by PROOF_CARDS_LAYOUT with ELK), promises; a cache, not state: the same
    // state gives the same picture, and the picture of the sections stays the same while the window of a section opens or
    // closes (decision 6 of the handover). One cache per tree (root, proof, reconstruction), emptied when it changes.
    const SC = window.PROOF_GRAPH_SECTIONS, cache = new Map();
    let cacheFor = null;
    // The arrangement is a promise: until it is there the body shows the progress wheel (WIN.wheel, todo B687) and render draws
    // the head only; then the window is drawn again. waiting counts the arrangements under way of the tree shown.
    let waiting = 0;
    const treeKey = (p, rec) => p.root + "|" + p.proof + "|" + rec;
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
    const CV = window.AREA_PROOF_CARDS_VIEW.create({ treeModel, TZ, richHtml, esc }), DR = window.PROOF_CARDS_DRAW;
    // kind "whole", "sections" or "section" (key the section); host the element in which the cards are measured: the proof
    // window, which is shown while a picture is made (the window of a section may still be hidden)
    const pictureFor = (p, model, C, P, kind, key, host) => arranged(p, model, kind + ":" + (key || "") + viewKey(p), () => CV.picture(host, model, C, P, kind, key));
    // the callbacks of the column of the steps act on the window with the cards (view.win); the same for both windows
    const stepDeps = {
      onStepClick: (key) => clickStep(key), onProves: (key) => clickProves(key), onStepInput: (id, key) => {
        if (!drawnNode(id)) return;
        cols.open.add(key);
        selectNode(id, true);
      },
      // the folds of the entries and the sub-tree of a step (todo B559.31)
      onStepFold: (key) => foldEntry(key), onStepAll: (on) => foldAll(on), onStepBelow: (key) => belowEntry(key),
      onEmpty: () => { const p = pw(); if (p && p.below) set(RULES.setBelow(p, null)); } };
    const WIN = window.AREA_PROOF_WINDOW.create(Object.assign({ host: svg.parentNode, el,
      onClose: () => close(), onBack: () => set(RULES.backRoot(pw())), onResize: () => resized(WIN),
      // the button "Maximize" (todo B559.23): a change by hand
      onMax: () => { const p = pw(); if (p) set(RULES.setMax(p, p.min ? true : !p.max)); },
      // the symbol ▁ / ❐ (todo B680.1): minimized or restored by hand
      onMin: () => { const p = pw(); if (p) set(RULES.setMin(p, !p.min)); },
      // the head of a section in the column (todo B699.16, decision 7): its window opens, or closes when it is the open one
      onSection: (k) => { const p = pw(); if (p) set(RULES.toggleSection(p, k)); } }, stepDeps));
    // the window of one section (todo B699.12, B699.16, decision 6): the same code as the proof window, beside it; its × closes
    // only it; its size and place are those of the window, not state (like the place of the proof window); a head of another
    // section in its column shows that section in it
    const SWIN = window.AREA_PROOF_WINDOW.create(Object.assign({ host: svg.parentNode, el, cls: "bf-abschnitt",
      place: (w, h) => ({ x: Math.round(w * 0.38), y: 28, w: Math.round(w * 0.62), h: h - 28 }),
      onClose: () => { const p = pw(); if (p && p.sections.length) set(RULES.toggleSection(p, p.sections[0])); }, onBack: () => {}, onResize: () => resized(SWIN),
      onMax: () => SWIN.setMode(SWIN.mode() === "max" ? "custom" : "max"), onMin: () => SWIN.setMode(SWIN.mode() === "min" ? "custom" : "min"),
      onSection: (k) => { const p = pw(); if (p && p.sections[0] !== k) set(RULES.openSection(p, k)); } }, stepDeps));
    // Escape ends the highlight of a sub-tree (todo B559.31)
    document.addEventListener("keydown", (ev) => { const p = pw(); if (ev.key === "Escape" && p && p.view === "tree" && p.below) set(RULES.setBelow(p, null)); });
    // the comparison window beside the tree (todo B647.4, task 8): opened by compare=1 in the address (the link "Comparison" of
    // the status box is hidden for now, todo B637), closed by its × (state.proofWindow.compare, E7)
    const CMP = window.AREA_COMPARE_WINDOW.create({ host: svg.parentNode, onClose: () => set(RULES.setCompare(pw(), false)) });
    const GRID = window.AREA_TREE_GRID.create({ api, TZ, multi, model: treeModel, el, win: WIN, onCell: (c) => set(RULES.showTree(pw(), c)) });
    state.proofWindow = null;
    const pw = () => state.proofWindow || null;
    // the controls of the toolbar without effect while the window covers the map, drawn from the state (todo B694)
    const INERT = window.AREA_TOOLBAR_INERT ? window.AREA_TOOLBAR_INERT.attach(document.querySelector("header.leiste"), pw) : null;
    // KaTeX is loaded with defer: when a window was drawn from the address before it arrived, its column of the steps is
    // written again, so that the ideas show their formulas (the only part of the window with KaTeX; todo B687: before, the
    // whole graph was drawn again, about 0.8 s after the first picture)
    if (!window.katex) window.addEventListener("load", () => { if (window.katex && pw() && pw().view === "tree") rewriteColumn(); }, { once: true });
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
    // (quiet: the caller writes it, e.g. the multiple selection, or the address is being read)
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
    function close() {
      const p = pw();
      if (p && p.grid && gridWanted()) { set(null, { quiet: true }); multi.close(); return; }
      set(null);
    }
    // ---- drawing (R2: from the state, without changing it)
    function draw() {
      const p = pw();
      api.tip.hidden = true;
      preview = null; heldBelow = null;
      if (INERT) INERT.draw();
      // a closed window or the grid: the next tree is fitted anew (fit at every opening)
      if (!p) { loadingProof = null; stopWheel(); view = null; fitted.clear(); WIN.hide(); SWIN.hide(); CMP.hide(); return; }
      WIN.show();
      WIN.setMode(p.min ? "min" : p.max ? "max" : "custom");
      WIN.svg.classList.toggle("pt-raster", p.view === "grid");
      if (p.view === "grid") {
        view = null; fitted.clear();
        CMP.hide(); SWIN.hide();
        WIN.element.classList.remove("bf-karten");
        WIN.steps(null);
        const needed = new Set();
        const prepared = GRID.prepare(probeProofs(needed));
        if (loadProofData(p, needed, { title: richHtml(prepared.head.title), sub: esc(prepared.head.sub), back: false }, prepared.built.map((x) => x.m))) return;
        stopWheel();
        const g = GRID.render(prepared);
        WIN.head({ title: richHtml(g.title), sub: esc(g.sub), back: false });
        return;
      }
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
        if (!r.node) return window.NODE_DRAW.symbolHtml("unlinked", "#9a9285");
        const a = AD.areaOfPrefix(r.node.split(":")[0]);
        return window.NODE_DRAW.symbolHtml(r.kind, (a && a.color) || "#9a9285");
      };
      CMP.show({ title: "Comparison",
        sub: `<div class="vf-zeile">Theorem: ${richHtml(t0.name)}</div><div class="vf-zeile">Proof: ${richHtml(proofName(t0, p.proof))}</div>` + window.PROOF_GRAPH_STATUS.markHtml(st, { esc }),
        html: PC.introHtml(matrix, { esc }) + PC.tableHtml(matrix, { esc, rich: richHtml, symbol }), beside: WIN.rect() });
    }
    // a theorem without proof that a theory assumes says so (todo B333): "Axiom of ZF, ZFC: no proof"
    const axiomNames = (t) => window.AREA_DATA.get().axiomTheories(t).map((k) => { const L = window.AREA_DATA.get().lookupAny(k); return String((L && L.e.name) || k).replace(/<[^>]*>/g, ""); });
    const reason = (t, p) => (!p ? (t.kind !== "conjecture" && axiomNames(t).length ? `Axiom of ${axiomNames(t).join(", ")}: no proof` : `${cap(t.kind)}: no proof`) : p.fromDefinitions ? "No premises: the proof uses only definitions and axioms of the area" : p.foundation || t.foundation ? "No premises in these graphs: the proof rests on a theory outside them" : "No premises");
    const proofName = (t, i) => { const q = (t.proofs || [])[i]; return q ? q.name || (i ? "Proof " + (i + 1) : "Standard proof") : ""; };
    // the level drawn: the one of the state, else the sections (todo B699.8); without sections (no field section) always the
    // whole graph
    const levelOf = (p, model, P) => (!P ? "whole" : p.level || "sections");
    // The legend of the cards (PROOF_GRAPH_LEGEND): the signs of the graph; on the level of the sections the red border of a
    // section with a core step
    function legendOf(model, level, P) {
      const LG = window.PROOF_GRAPH_LEGEND, Pal = treeModel.palette([model], model.home), colours = [Pal.areaColour.get(Pal.folders[0])];
      const coreSection = level === "sections" && !!P && P.names.some((k) => SC.facts(model, P, k).core.length > 0);
      return LG.html(model, { colours, coreSection });
    }
    // the tooltip of a line between two sections (plan B699.4, section 1): the nodes of a that b uses, each with its number and
    // name (no count, A5)
    function lineTip(model, P, l) {
      const c = SC.crossing(model, P).get(l.a + "\u0001" + l.b);
      if (!c) return "";
      const sq = (id) => model.nodes.find((n) => n.type === "proof" && n.of === id && Number.isInteger(n.step));
      const row = (id) => { const n = model.nodes.find((x) => x.id === id) || {}, s = Number.isInteger(n.step) ? n : sq(id); return `<div class="tip-zeile"><span>${s ? PT.numberHtml(s.step, s.stepInfo && s.stepInfo.core) + " " : ""}${richHtml(n.name || n.label || "")}</span></div>`; };
      return `<div class="tip-zeile"><span><b>${esc(P.title(l.a))} → ${esc(P.title(l.b))}</b></span></div>` + c.nodes.map(row).join("");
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
        for (const n of model.nodes) {
          let key = null;
          if (n.type === "theorem" && !n.external && !n.intermediate) key = treeModel.cardKeyOf(n.id);
          if (n.type === "construction" && !n.auxiliary) {
            const [folder, , ...parts] = n.id.split(":"), a = data.areaOfFolder(n.folder || folder);
            if (n.ref || a) key = "c|" + (n.ref || a.prefix + ":" + parts.join(":"));
          }
          const pending = key && loader.pendingKey(key);
          if (pending) entities.set(pending.global, pending);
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
    // the handlers of a picture of cards in the window win (todo B699.16): the tooltip of a card (treeModel.tipOf: the name and the
    // full statement), of the sign of its area ("Statement in Combinatorics", decision 2) and of a line (the line into a card is
    // the line into its proof node in the model); a click holds the card, a right click opens the menu of the page
    function cardHandlers(win, model, C) {
      const tip = (h, ev) => { if (!h) return; api.tip.innerHTML = h; api.tip.hidden = false; api.moveTip(ev); };
      return {
        cardClass: (id) => (C.byId.get(id).n.type === "theorem" && !C.byId.get(id).proof && id !== model.root ? "pk-ohne" : ""),
        onEnter: (id, ev) => tip(treeModel.tipOf(id, model, model), ev),
        onSign: (id, ev) => tip(`<div class="tip-zeile"><span>${esc(CV.signTipOf(C.byId.get(id)))}</span></div>`, ev),
        onMove: (ev) => api.moveTip(ev), onLeave: () => { api.tip.hidden = true; },
        onEdgeEnter: (a, b, ev) => { const q = C.byId.get(b) && C.byId.get(b).proof; tip(treeModel.edgeTipOf(a, q ? q.id : b, model), ev); },
        onEdgeMove: (ev) => api.moveTip(ev), onEdgeLeave: () => { api.tip.hidden = true; },
        // a click holds the card; it does not move the graph (B745)
        onClick: (id, ev) => { ev.stopPropagation(); if (win.moved()) return; api.tip.hidden = true; selectNode(id); },
        // the menu of the page: the steps leading here or following from here, the info card
        onRight: (id, ev) => {
          if (win.moved() || !view || !view.CL) return;
          api.tip.hidden = true;
          const n = C.byId.get(id).n, items = [], sections = [];
          const highlight = (label, following) => {
            if (!DR.below(view.CL, id, following).edges.length) return;
            items.push({ label, run: () => { set(RULES.setBelow(pw(), id, following)); } });
          };
          if (n.type === "theorem") highlight("Highlight all steps leading here", false);
          highlight("Highlight steps that follow from here", true);
          if (items.length) sections.push({ section: "In this graph", items });
          const D = window.AREA_DATA.get(), [folder, type, rest] = id.split(":"), pre = D.areaOfFolder(folder)?.prefix || folder;
          const ck = n.type === "theorem" ? treeModel.cardKeyOf(id) : type === "method" ? "m|" + pre + ":" + rest : type === "construction" ? "c|" + pre + ":" + rest : "";
          if (ck && D.lookupAny(ck)) sections.push({ section: "", items: [{ label: "Open info card", run: () => IK.openAdditional(ck) }] });
          menu.open({ kind: "proof-node", key: id }, ev, sections, n.name || n.label);
        },
      };
    }
    // the handlers of the boxes of the sections: a click opens the section in its window or closes it (decision 6); the tooltip of
    // a box its longer text, of a line the results of the one section the other uses
    function boxHandlers(model, P, open) {
      const tip = (h, ev) => { if (!h) return; api.tip.innerHTML = h; api.tip.hidden = false; api.moveTip(ev); };
      return {
        cardClass: (id) => (CV.sectionOfBox(id) === open ? "pk-offen" : ""),
        onEnter: (id, ev) => { const k = CV.sectionOfBox(id), T = k && CV.sectionText(model, k); tip(T && T.long ? `<div class="tip-zeile"><span><b>${esc(P.title(k))}</b></span></div>` + window.AREA_TIP.mathText(T.long, richHtml) : "", ev); },
        onMove: (ev) => api.moveTip(ev), onLeave: () => { api.tip.hidden = true; },
        onEdgeEnter: (a, b, ev) => tip(lineTip(model, P, { a: CV.sectionOfBox(a), b: CV.sectionOfBox(b) }), ev),
        onEdgeMove: (ev) => api.moveTip(ev), onEdgeLeave: () => { api.tip.hidden = true; },
        onClick: (id, ev) => { ev.stopPropagation(); if (WIN.moved()) return; api.tip.hidden = true; const k = CV.sectionOfBox(id); if (k) set(RULES.toggleSection(pw(), k)); },
      };
    }
    function render(p) {
      const D0 = TZ.data(), t0 = D0.get(p.root), needed = new Set();
      const record = probeProofs(needed);
      if (record) record(treeModel.cardKeyOf(p.root), p.proof);
      // The index lets the model identify the proofs it reads, including proofs in other areas.
      const model = treeModel.modelOf(p.root, p.proof, p.rec, { open: p.open || [], closed: p.closed || [] }, record);
      if (model && loadProofData(p, needed, { title: "Theorem: " + richHtml(t0.name), sub: subLine(t0, p, ""), back: RULES.canBack(p) }, [model])) return false;
      if (!model) { stopWheel(); view = null; WIN.world.innerHTML = ""; WIN.steps(null); SWIN.hide(); return; }
      const P = SC.parts(model);
      // Resolve an older graph=steps address once the complete proof is available.
      if (p.sections.includes(RULES.CORE_PART)) {
        set(RULES.resolveCore(p, SC.firstPart(model, P)), { quiet: true });
        return false;
      }
      const level = levelOf(p, model, P), C = window.PROOF_CARDS.merge(model);
      // the section in its own window (decision 6): only on the level of the sections
      const sec = level === "sections" && p.sections.length && P.members.has(p.sections[0]) ? p.sections[0] : null;
      const main = pictureFor(p, model, C, P, level, null, WIN.element), side = sec ? pictureFor(p, model, C, P, "section", sec, WIN.element) : null;
      const head = (lv) => WIN.head({ title: "Theorem: " + richHtml(t0.name), sub: subLine(t0, p, lv ? lv.refText : ""), status: lv ? lv.status : "", back: RULES.canBack(p),
        levels: lv ? levelsOf(p, model, P, level, WIN) : null, legend: lv && window.PROOF_GRAPH_LEGEND ? legendOf(model, level, P) : "" });
      // the arrangement is not yet there: the head and an empty picture under the progress wheel
      if (!main || (sec && !side)) { view = null; WIN.world.innerHTML = ""; WIN.steps(null); head(null); if (!sec) SWIN.hide(); return; }
      // the picture of the proof window: the whole graph as cards, or the boxes of the sections
      const M = CV.drawPicture(WIN, main, level === "whole" ? cardHandlers(WIN, model, C) : boxHandlers(model, P, sec));
      // the window with the cards: the proof window with the whole graph, the window of the open section, else none
      const win = level === "whole" ? WIN : sec ? SWIN : null, pic = level === "whole" ? main : side;
      let D = level === "whole" ? M : null;
      if (sec) { SWIN.show(); SWIN.setMode(SWIN.mode()); D = CV.drawPicture(SWIN, side, cardHandlers(SWIN, model, C)); }
      else SWIN.hide();
      const CL = pic ? pic.CL : null;
      // a theorem without premises: the reason below its card
      if (D && C.cards.length === 1) { const q = CL.pos.get(p.root); if (q) { const tx = el("text", { class: "pt-grund", x: q.x, y: q.y + q.h + 18 }, D.g); tx.textContent = reason(t0, (t0.proofs || [])[p.proof]); } }
      // the column of the steps (todo B559.29, PROOF_STEPS): its entries for the cards in the picture of the window with cards
      const inPicture = (id) => !!CL && CL.pos.has(C.cardOf(id));
      const E = window.PROOF_STEPS.entries(model, { inPicture, theorem: (k) => D0.get(k) });
      // the sub-tree held (todo B559.31): the cards of PROOF_CARDS_DRAW.below with the proof nodes on them, and the entries
      const belowAt = p.below && CL && CL.pos.has(C.cardOf(p.below)) ? C.cardOf(p.below) : null;
      const belowSel = belowAt ? DR.below(CL, belowAt, p.following) : null;
      const belowNodes = belowSel ? new Set(belowSel.cards.concat(belowSel.cards.map((id) => C.byId.get(id).proof).filter(Boolean).map((q) => q.id))) : null;
      colsFor(p, model);
      const before = view && view.tk === treeKey(p, model.rec) ? view : null;
      view = { C, P, level, model, drawn: model, E, CL, g: D ? D.g : null, win, sec, boxEls: level === "sections" ? M.cardEls : null, belowNodes, tk: treeKey(p, model.rec), sections: p.sections.slice() };
      writeColumns(p, sec && (!before || before.sec !== sec));
      // the sub-tree held, the one drawer PROOF_CARDS_DRAW.mark with dim (R10), below the highlight of the step
      if (belowSel) heldBelow = DR.mark(D.g, CL, Object.assign({ dim: true }, belowSel));
      // the step highlighted (B559.17 rule 4): the card of its result and the lines into it (R10)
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
      // the status box of the reconstruction shown (todo B647.4): its "Text read" names the same text as the line "Reference"
      const ref = referenceOf(t0, p, model), refText = ref && ref.cite ? window.AREA_INFOCARD_REFS.compact(ref.cite) : "";
      const PS = window.PROOF_GRAPH_STATUS, st = PS ? window.AREA_DATA.get().proofStatus(treeModel.cardKeyOf(p.root), p.proof, model.rec, refText) : null;
      head({ refText, status: st ? PS.boxHtml(st, { esc, prefix: "" }) : "" });
      if (sec) {
        const f = SC.facts(model, P, sec);
        SWIN.head({ title: esc(P.title(sec)), sub: `<div class="bf-beweis">Theorem: ${richHtml(t0.name)}</div>` + (f.range ? `<div class="bf-meta">${esc(f.range)}</div>` : ""),
          levels: { steps: levelsOf(p, model, P, level, SWIN).steps }, legend: window.PROOF_GRAPH_LEGEND ? legendOf(model, "section", P) : "" });
      }
      // a new level, a new section or a new size fits the picture anew (todo B699.2, B699.4)
      const tk = treeKey(p, model.rec) + "|" + level;
      fitWindow(WIN, main.CL, tk);
      if (sec) fitWindow(SWIN, side.CL, tk + "|" + sec);
    }
    // the picture of a window fitted when it is new or the window has a new size
    function fitWindow(win, B, key) {
      if (refits.has(win) || fitted.get(win) !== key) { fit(win, B); win.world.classList.remove("pt-neu"); void win.world.getBoundingClientRect(); win.world.classList.add("pt-neu"); }
      fitted.set(win, key); refits.delete(win);
      drawnSize.set(win, sizeKey(win));
    }
    // the column of the steps (todo B559.29): only with numbered steps; by hand (steps true or false) or by default shown when
    // the body of the window is at least WIDE px wide (maximized, or a wide window)
    const WIDE = 900;
    const columnShown = (p, model, win) => (model.steps || []).length > 0 && (p.steps === true || (p.steps === null && (win || WIN).bodyWidth() >= WIDE));
    // the folds of the entries of the column (todo B559.31): tk the tree they belong to, open the keys unfolded by hand, held
    // the step held at the last drawing, heldShut its entry folded by hand while it is held
    let cols = { tk: null, open: new Set(), held: null, heldShut: false };
    function colsFor(p, model) {
      const tk = p.root + "|" + p.proof + "|" + model.rec;
      if (cols.tk !== tk) cols = { tk, open: new Set(), held: null, heldShut: false };
      const held = p.node || p.step;
      if (cols.held !== held) { cols.held = held; cols.heldShut = false; }
    }
    const heldKey = (p) => (p?.node ? view?.E.byNode.get(p.node) : p?.step ? "n:" + p.step : null);
    const selectedResult = (p) => p?.node && view?.model.nodes.some((n) => n.id === p.node && n.type === "theorem") && heldKey(p);
    // the keys of the entries shown unfolded: those unfolded by hand and the entry of the step held
    const openKeys = (p) => {
      const open = new Set(cols.open), h = heldKey(p), result = selectedResult(p);
      if (h && !cols.heldShut) open.add(h);
      if (result && !cols.heldShut) open.add("proves:" + result);
      return open;
    };
    // the largest number of the graph: every square of the column as large as the squares of the graph (B1, todo B699.2)
    const maxNumOf = (E) => Math.max(1, ...E.list.map((e) => e.n || 0));
    // the section of an entry: the section of the node with its number (null without sections)
    const partOfEntry = (e) => { if (!view || !view.P || e.n == null) return null; const n = view.model.nodes.find((x) => x.step === e.n); return n ? view.P.partOf.get(n.id) || null : null; };
    // the boxes of the sections of the steps ns marked (class pk-bezug): a step held or previewed whose card is in no window
    function markBoxes(ns) {
      if (!view || !view.boxEls) return;
      const at = new Set(ns.map((n) => partOfEntry({ n })).filter(Boolean));
      view.boxEls.forEach((b, id) => b.classList.toggle("pk-bezug", at.has(CV.sectionOfBox(id)) && CV.sectionOfBox(id) !== view.sec));
    }
    // the column of a window (decision 7 of the handover: one column with the same content on both levels, one output per
    // window by the same code): grouped by the sections, each head with "Steps n–m" and the text of the section (sectionTexts,
    // long, else text); in the proof window on the level of the sections every group folded, in the window of a section that
    // section unfolded and highlighted (current), the others folded heads; the whole graph shows every group
    function columnHtml(p, E, belowNodes, o) {
      const max = maxNumOf(E), M = view && view.model, P = view && view.P;
      const { colourOf } = treeModel.palette([M], M.home);
      const symbol = (n) => window.NODE_DRAW.symbolHtml(n.drawKind || n.kind || n.type, colourOf(n.id));
      const groups = P ? SC.groups(M, P, o.open).map((g) => { const T = CV.sectionText(M, g.key); return Object.assign(g, { text: T ? T.long || T.text : "", current: g.key === o.current }); }) : null;
      const elsewhere = new Set(P && o.fold ? E.list.filter((e) => e.away && partOfEntry(e)).map((e) => e.key) : []);
      const idea = (x) => window.IDEA_TEX ? window.IDEA_TEX.html(x, { cap: true }) : richHtml(x);
      const statement = (e) => window.AREA_TIP.contentOf({ formula: e.formula }, e.statement, idea);
      return window.PROOF_STEPS.html(E.list, { esc, symbol, rich: richHtml, idea, statement, number: (n, core) => PT.numberHtml(n, core, max), lit: p.step,
        selectedResult: selectedResult(p) ? "proves:" + selectedResult(p) : null,
        selectedProof: p.node && M.nodes.some((n) => n.id === p.node && n.type === "proof") ? heldKey(p) : null,
        open: openKeys(p), below: new Set(belowNodes ? window.PROOF_STEPS.belowEntries(E, belowNodes) : []), belowKey: p.below ? E.byNode.get(p.below) || null : null, groups, fold: o.fold, elsewhere });
    }
    // the columns of both windows from the state (the pictures stay); first: scroll the column of the window of a section to its
    // first entry (a section opened since the last picture)
    function writeColumns(p, first) {
      if (!p || !view || p.view !== "tree") return;
      const { model, E, P, level, sec } = view;
      if (level === "whole") { WIN.steps(columnShown(p, model, WIN) ? { html: columnHtml(p, E, view.belowNodes, { open: P ? P.names : [], fold: false }) } : null); return; }
      // the proof window on the level of the sections: no entry in its picture, every group folded
      const E0 = window.PROOF_STEPS.entries(model, { inPicture: () => false, theorem: (k) => TZ.data().get(k) });
      WIN.steps(columnShown(p, model, WIN) ? { html: columnHtml(p, E0, null, { open: [], fold: true, current: sec }) } : null);
      if (!sec) return;
      const lo = SC.facts(model, P, sec).lo;
      SWIN.steps(columnShown(p, model, SWIN) ? { html: columnHtml(p, E, view.belowNodes, { open: [sec], fold: true, current: sec }), scroll: first && lo != null ? "n:" + lo : null } : null);
    }
    function rewriteColumn() { writeColumns(pw(), false); }
    // the arrow of an entry: unfolded it folds, folded it unfolds
    function foldEntry(key) {
      const p = pw(), h = heldKey(p);
      if (!key || !view) return;
      if (openKeys(p).has(key)) { cols.open.delete(key); if (key === h) cols.heldShut = true; }
      else { cols.open.add(key); if (key === h) cols.heldShut = false; }
      rewriteColumn();
    }
    // "Expand all" (on) and "Collapse all"
    function foldAll(on) {
      if (!view) return;
      cols.open = on ? new Set(view.E.list.map((e) => e.key)) : new Set();
      cols.heldShut = !on;
      rewriteColumn();
    }
    // the sub-tree of an entry (its button ↧, a right click on it): from the top of its step (PROOF_TREE.stepTop of its first
    // node); the same entry again ends it
    const belowKeyOf = (key) => { const e = key && view && view.CL ? view.E.list.find((x) => x.key === key) : null; return e && e.anchors.length ? view.C.cardOf(e.anchors[0]) : null; };
    function belowEntry(key) {
      const p = pw(), k = belowKeyOf(key);
      if (!p || !k) return;
      endPreview();
      set(RULES.setBelow(p, k));
    }
    // the mouse over an entry of the column: its step highlighted in an overlay of its own, the one drawer of the step held
    // (PROOF_TREE.markStep, R10); over its button ↧ its sub-tree, the one drawer of the sub-tree held (PROOF_TREE.markBelow),
    // the sub-tree held hidden meanwhile; it goes with the mouse, nothing below changes
    let preview = null, heldBelow = null;
    function endPreview() { if (preview) { DR.unmark(view && view.g ? view.g : preview.parentNode, preview); preview = null; } if (heldBelow) heldBelow.style.display = ""; if (view && view.boxEls) view.boxEls.forEach((b) => b.classList.remove("pk-bezug")); }
    // the mouse over a premise under "► Used by the proof" on the card (todo B699.2): while the window shows proof j of tkey, the
    // premise and the nodes of the steps it enters (PROOF_USES.enters on the model drawn) in the overlay of the preview, in the
    // boxes of Parts the boxes with such a step; key null ends it
    const prefixOf = (f) => { const a = window.AREA_DATA.get().areaOfFolder(f); return a ? a.prefix : null; };
    function usesAt(key) {
      if (!view || !key) return null;
      const U = window.PROOF_USES.enters(view.model, key, prefixOf);
      return { id: U.id, nodes: view.model.nodes.filter((n) => U.steps.includes(n.step)).map((n) => n.id) };
    }
    function previewUses(tkey, j, key) {
      endPreview();
      const p = pw(), U = tkey && p && p.view === "tree" && treeModel.cardKeyOf(p.root) === tkey && p.proof === j ? usesAt(key) : null;
      if (!U || !U.id) return;
      if (view.CL && view.g) { const cards = [...new Set([U.id].concat(U.nodes).map((id) => view.C.cardOf(id)))].filter((id) => view.CL.pos.has(id)); if (cards.length) preview = DR.mark(view.g, view.CL, { cards, edges: [], cls: "pk-vorschau" }); }
      if (view.boxEls) { const at = new Set(U.nodes.map((id) => view.P && view.P.partOf.get(id))); view.boxEls.forEach((b, id) => b.classList.toggle("pk-bezug", at.has(CV.sectionOfBox(id)) && CV.sectionOfBox(id) !== view.sec)); }
    }
    const entryFor = (key) => view?.E.list.find((entry) => entry.key === key);
    // the card of a node of the model in the window with the cards, or null
    const drawnNode = (id) => {
      const c = id && view && view.CL ? view.C.cardOf(id) : null;
      return c && view.CL.pos.has(c) ? c : null;
    };
    function selectNode(id, reveal = false) {
      const p = pw(), drawn = drawnNode(id);
      if (!p || !drawn) return;
      const entry = view.E.byNode.get(id) || view.E.byNode.get(drawn);
      endPreview();
      const clicked = RULES.setNode(RULES.setBelow(p, null), id);
      set(clicked);
      if (!clicked.node) return;
      if (entry && view.win) view.win.scrollTo(entry);
      if (reveal) showNode(drawnNode(id));
    }
    function clickStep(key) {
      const entry = entryFor(key);
      if (!entry) return;
      if (drawnNode(entry.proof)) selectNode(entry.proof, true);
      else foldEntry(key);
    }
    function clickProves(key) {
      const p = pw(), id = entryFor(key)?.result, fold = "proves:" + key;
      if (!p || !drawnNode(id)) { foldEntry(fold); return; }
      if (openKeys(p).has(fold)) {
        cols.open.delete(fold);
        if (p.node === id) { cols.open.add(key); set(RULES.setNode(p, null)); }
        else rewriteColumn();
      } else selectNode(id, true);
    }
    // Scroll only if the node is clipped. Keep the zoom and move each axis just enough to reveal the outline.
    function showNode(id) {
      const CL = view?.CL, q = CL?.pos.get(id), win = view?.win;
      if (!q || !win) return;
      const T = win.T(), S = win.size(), r = (Math.max(q.w, q.h) / 2 + 7) * T.k;
      const shift = (c, size) => {
        if (r * 2 >= size) return size / 2 - c;
        if (c - r < 0) return r + 8 - c;
        if (c + r > size) return size - r - 8 - c;
        return 0;
      };
      const dx = shift(T.x + (q.x + q.w / 2) * T.k, S.w), dy = shift(T.y + (q.y + q.h / 2) * T.k, S.h);
      if (dx || dy) win.setT({ k: T.k, x: T.x + dx, y: T.y + dy });
    }
    // the buttons in the head of a tree (todo B699.4, decision 3): "Whole graph" (only with sections; pressed while the whole
    // graph is drawn, a click switches to the other level), the tab "Steps" at the right edge and the × of the column (F1 a) (todo B559.29, the column of the steps; user, 25 November 2026: "Ich würde die Spalte weiter 'Steps' nennen"; disabled without numbered steps; "Proof idea" when the proof has one step, todo B692, addendum
    // c) and "On the map". A button without effect is disabled, without a tooltip giving the reason (user, 24 November 2026:
    // "Nur inhaltliche Erklärungen, keine Bedienhinweise!!", "In allen Tooltips!!!!"); a click on a single node still folds or
    // unfolds it.
    function levelsOf(p, model, P, level, win) {
      const has = (model.steps || []).length > 0, shown = columnShown(p, model, win);
      return {
        whole: { on: !!P, hide: true, pressed: level === "whole", run: () => set(RULES.setLevel(pw(), level === "whole" ? "sections" : "whole")) },
        // the column of the steps (todo B559.29): in a narrow window switching it on maximizes the window, switching it off
        // restores it (setSteps); the new size of the picture fits it anew (onResize)
        steps: { on: has, pressed: shown, label: (model.steps || []).length === 1 ? "Proof idea" : "Steps", run: () => set(RULES.setSteps(pw(), !shown, win.bodyWidth() < WIDE)) },
        // the switch "On the map" (todo B692.11; user, 24 November 2026, S245: "Proof graph on the map muss als Link anders
        // aussehen, woanders stehen (vielleicht auf der Beweiskarte)"): the same selection as the entry "Proof graph on the map
        // (n)" of the context menu (AREA_SELECTION.proofGraphTarget, todo B680; address recursive=1, rproof=j); pressed while it
        // is selected, again the statement alone; only for a proof with something to show
        map: (() => {
          const SEL = window.AREA_SELECTION, ck = treeModel.cardKeyOf(p.root), t = ck && SEL ? SEL.proofGraphTarget(ck, p.proof) : null;
          // only for a proof with something to show: a node under "► Used by the proof" (AREA_DATA.proofUsedBy, todo B680.1)
          const U = t ? window.AREA_DATA.get().proofUsedBy(ck, p.proof) : null, any = !!U && U.keys.length + (U.concepts || []).length + U.methods.length > 0;
          const on = any && SEL.same(selected(), t);
          return { on: any, pressed: on, run: () => { select(on ? { kind: "node", key: ck, dir: "in" } : t, { keepTrail: true }); draw(); } };
        })(),
      };
    }
    // The picture of a window at its opening (user, 23 November 2026: "Beweisfenster immer gleich groß, aber Graph optimal
    // einpassen"; todo B699.16): as large as the body allows, centred; the text of a card has 13 px, so the picture is made
    // smaller only down to the scale at which it has 11 px (K_MIN, STYLEGUIDE.md B7) and larger only up to K_MAX. A picture larger
    // than the body stands at its top left; the rest is reached by moving the picture (drag) or by zooming out with the wheel
    // down to the scale at which the whole picture fits (extent.min; todo B699.10).
    const K_MIN = 11 / 13, K_MAX = 1.2;
    function fit(win, L) {
      const S = win.size(), m = 12, w = S.w - 2 * m, h = S.h - 2 * m, bw = L.W, bh = L.H;
      if (!(w > 0 && h > 0)) return;
      const k = Math.max(K_MIN, Math.min(K_MAX, w / bw, h / bh));
      const T = { k, x: m + w / 2 - (bw / 2) * k, y: m + h / 2 - (bh / 2) * k };
      // a picture larger than the body starts below the folded legend at the top left (it would cover the first title)
      const lg = win.element.querySelector(".bf-legende"), below = lg && !lg.hidden ? lg.offsetTop + lg.offsetHeight + 6 : m;
      if (bw * k > w) T.x = m;
      if (bh * k > h) T.y = Math.max(m, below);
      win.extent({ w: bw, h: bh, min: Math.min(K_MIN, w / bw, h / bh) });
      win.setT(T);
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
    function subLine(t0, p, refText) {
      // persons and year as on the card, the year only together with persons (AREA_INFOCARD_PROOF.byline; user, 23 November 2026:
      // "Jahreszahl nur, wenn auch Author")
      const by = window.AREA_INFOCARD_PROOF.byline(t0, p.proof, treeModel.cardKeyOf(p.root));
      // lines as on the card (user, 23 November 2026): "Proof: <name>" in the size of the name of a proof on the card, below it
      // the persons in grey without a label, then "Reference: <title> (<surname>, <year>)" in grey, not linked here (user,
      // 23 November 2026: "Reference im Kopf des Graphen mit Autor und ggf. Jahr in Klammern dahinter")
      return `<div class="bf-beweis">Proof: ${richHtml(proofName(t0, p.proof))}</div>` + (by ? `<div class="bf-meta">${esc(by)}</div>` : "") + (refText ? `<div class="bf-meta">Reference: ${esc(refText)}</div>` : "");
    }
    // ---- the ways into the window
    // the key "<folder>:<id>" of a card key "t|<prefix>:<id>", or null
    const rootOf = (tkey) => { const m = /^t\|([a-z]+):(.+)$/.exec(tkey || ""), D0 = TZ.data(), f = m && D0.byPrefix[m[1]]; return f && D0.get(f + ":" + m[2]) ? f + ":" + m[2] : null; };
    // a link "Proof graph" of the card of the theorem tkey: proof j, reconstruction rec (always given on the card)
    function openGraph(tkey, j, rec) {
      const root = rootOf(tkey), p = pw();
      if (!root) return;
      if (p && p.view === "tree" && p.card === tkey && p.root === root && p.proof === j) { set(RULES.setRec(p, rec)); return; }
      set(RULES.open(p, { card: tkey, root, proof: j, rec }));
    }
    // the card shows another target (F3 B; called by area-infocard.js at the one place where its target changes); a grid closed
    // with it ends the multiple selection
    function cardChanged(target) {
      const p = pw(), next = RULES.cardChanged(p, target);
      if (next === p) return;
      set(next);
      if (p.grid && gridWanted()) multi.close();
    }
    // the grid of trees follows the multiple selection (called after each of its changes, not while the address is read)
    const gridWanted = () => GRID.wanted();
    function syncGrid() {
      const p = pw(), want = gridWanted();
      if (want && !(p && p.grid)) set(RULES.openGrid(p, { card: GRID.ownerKey() }), { quiet: true });
      else if (!want && p && p.grid) set(RULES.gridGone(p), { quiet: true });
      else if (want && p && p.view === "grid") draw();
    }
    // the numbered steps of proof j of the theorem tkey after B (PROOF_TREE_RECON.steps): the card shows the idea of a proof of
    // one step (todo B692.8)
    function stepsOf(tkey, j) { const root = rootOf(tkey); return root ? treeModel.stepsOf(root, j, "B") : []; }
    // the reconstruction whose graph the window shows for proof j of the theorem tkey, else null (the card highlights its link)
    function shownRec(tkey, j) {
      const p = pw();
      return p && p.view === "tree" && treeModel.cardKeyOf(p.root) === tkey && p.proof === j ? p.rec || "" : null;
    }
    // the address: written from the state, read into it (after the selection and the multiple selection of the address)
    const hashParts = () => RULES.hashParts(pw(), (k) => TZ.data().refOf(k, null));
    function fromAddress(q) {
      const D0 = TZ.data();
      const resolve = (ref, home) => { const m = /^([a-z]+):(.+)$/.exec(ref || ""), k = m && D0.byPrefix[m[1]] ? D0.byPrefix[m[1]] + ":" + m[2] : home ? home + ":" + ref : null; return k && D0.get(k) ? k : null; };
      const spec = RULES.fromAddress(q, { resolve, proofCount: (k) => ((D0.get(k) || {}).proofs || []).length }), grid = gridWanted();
      const next = spec ? Object.assign(RULES.open(null, Object.assign({ card: grid ? GRID.ownerKey() : treeModel.cardKeyOf(spec.root) }, spec)), { grid }) : grid ? RULES.openGrid(null, { card: GRID.ownerKey() }) : null;
      set(next, { quiet: true });
    }
    // for the tests: the state, the box of the window, the nodes of the tree drawn, the box of the comparison window
    const box = () => { const r = WIN.rect(); return r ? { left: r.left, top: r.top, width: r.width, height: r.height } : null; };
    const info = () => ({ state: pw() ? JSON.parse(JSON.stringify(pw())) : null, rect: box(), nodes: view ? view.model.nodes.map((n) => ({ id: n.id, type: n.type, folder: n.folder })) : null, layout: waiting ? { wheel: true } : null, level: view ? view.level : null, boxes: view && view.boxEls ? [...view.boxEls.keys()].map((id) => CV.sectionOfBox(id)) : null, regions: view && view.sec ? [view.sec] : view ? [] : null,
      cards: view && view.CL ? view.CL.pos.size : null, section: view ? view.sec || null : null, sectionRect: SWIN.rect() ? (({ left, top, width, height }) => ({ left, top, width, height }))(SWIN.rect()) : null, rec: view ? view.model.rec || null : null, scale: WIN.T().k,
      compare: CMP.rect() ? (({ left, top, width, height }) => ({ left, top, width, height }))(CMP.rect()) : null });
    // "On the map" minimizes the window (todo B680.1; user, 25 November 2026: "Beweiskarte muss sich minimieren"): the
    // selection of the proof graph of the proof shown (AREA_SELECTION.proofGraphTarget, by the switch of the head or the
    // entry of the context menu) minimizes it with minAuto; its end restores the window when it was not minimized or
    // restored by hand meanwhile (RULES.endAutoMin; graphs/CLAUDE.md, Grundsatzentscheidungen). Called by the selection
    // (area-select.js) before it writes the address, so set is quiet; a selection read from the address changes nothing,
    // since the address holds min= itself.
    function selectionChanged(prev, next, o = {}) {
      const p = pw();
      if (!p || p.view !== "tree" || o.from === "address") return;
      const SEL = window.AREA_SELECTION, ck = treeModel.cardKeyOf(p.root), t = ck && SEL ? SEL.proofGraphTarget(ck, p.proof) : null;
      if (!t) return;
      const was = SEL.same(prev, t), is = SEL.same(next, t);
      if (is && !was && !p.min) set(RULES.setMin(p, true, true), { quiet: true });
      else if (was && !is) set(RULES.endAutoMin(p), { quiet: true });
    }
    return { openGraph, cardChanged, selectionChanged, syncGrid, shownRec, stepsOf, previewUses, hashParts, fromAddress, close, info, grid: GRID, model: () => (view ? view.model : null), window: WIN };
  } };
})();
