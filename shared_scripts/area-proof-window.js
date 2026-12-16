// The floating window of the proof graph on the page areas.html (todo B584; plan reports/B584 2026-11-20 Beweisgraph im
// schwebenden Fenster/plan.md, step 2; user, 20 November 2026: "Beweisgraph in einem schwebenden Fenster über der Weltkarte,
// das man schließen kann … Öffnen des Beweisbaums ist wie ein erweiterter Tooltip"). Only the element and its handling: what
// stands in it draws area-tree-view.js (one proof graph); its state lies in
// state.proofWindow (area-proof-window-rules.js).
//   - div.beweis-fenster.schwebe-karte in the parent of the map: a head and a body. The head (todo B853, plan task 4): the button
//     "‹" (o.back), div.bf-titel with the name of the theorem and below it in grey the lines given by head(o) (for a tree
//     "Proof: <name>", in the S-Graph "Proof: <name> › <title of the part>", persons and year, the text read), and at the right
//     div.bf-rechts with the symbols of the window (div.bf-knoepfe: ▁, ☐, ×) and below them the button "About this proof graph"
//     with the line of the verdict (head(o) with o.about, the markup of AREA_ABOUT_CARD.headHtml; todo B957, which replaced the
//     status box of todo B647.4). No foot (todo B633). The buttons "Expand all", "Collapse all",
//     "Whole graph" and "Download for review" are removed (todo B559.24, B647, B853).
//   - The body: an svg (class tz-overlay pt, the paper of the trees; a group g.pt-welt moved by wheel and drag), at its top left
//     the legend of the signs (head(o) with o.legend, PROOF_GRAPH_LEGEND, todo B559.25, B706), at its bottom left the bar of the
//     drawing area div.bf-werkzeuge (todo B853, E8 to E10) with the buttons "Fit in window", "Fit width", "100%" (view(kind):
//     the scale and place of viewFor, not state and not in the address), "Extended cards" (pressed while cards and boxes show
//     their extended form, o.tools.extended; todos B878, B883); the icons of AREA_ICONS, the buttons drawn like
//     the zoom buttons of the map. Without o.tools (the grid) the bar is hidden.
//   - The right column (glossary "rechte Spalte"; todo B559.29, B853): div.bf-schritte at the right of the body, beside the svg
//     (the svg ends at its left edge), scrolled on its own, not moved or zoomed with the picture; 340 px wide at first, its
//     width changes by dragging its left edge (div.bf-schritte-griff) between 220 px and the width of the body minus 240 px and
//     stays while the page lives (not in the address). The arrow to the right at its top (button.bf-schritte-zu, "Minimize
//     column") hides it, the narrow vertical tab "Steps" (button.bf-lasche, "Proof idea" for a single step) at the right edge of
//     the picture shows it again; both call o.tools.steps.run(). steps(o) writes it: o null hides it, o { html, scroll } shows
//     the markup of PROOF_STEPS.html and keeps the scroll position unless o.scroll names an entry to scroll to. The mouse over
//     an item with a tooltip (data-tip: "Applied to …", the role of a method or an auxiliary object; todo B886) calls
//     deps.onTip(text, ev), leaving it deps.onTip(null); a click on a folded entry (div.bs-eintrag) or on the head of an unfolded one
//     (todo B1118) deps.onStepClick(key), on the head of a part (div.bs-teil-karte) deps.onPart(title), a double click on the head of a
//     part deps.onPartOpen(title) (todo B907; user, 3 December 2026: "Doppelklick auf P-Kasten in der Spalte wie Doppelklick im
//     Graphen: öffnet S-Graphen"); the second click of a double click is not a click of its own. A right click on the column
//     has no effect of the page (the sub-tree is gone, todo B907). light(key) marks the entry of the node under the mouse
//     (class vorschau); scrollTo(key, top) scrolls the column to an entry (key "n:<n>", "p:<id>") or to the frame of a part
//     (key "part:<title>"): without top only when it is not wholly in the column, a third below its top; with top always, its
//     upper edge at the top of the column (todo B907: "am besten ganz nach oben").
//   - A click on empty space of the picture (not on a node, a name, an edge or a fork, not after dragging) calls deps.onEmpty()
//     (todo B907: it ends the part chosen or the card held).
//   - glide(t) moves the picture to the scale and place t in about 0.3 s (todo B907, decision 6); freeTop() the upper edge of
//     the free picture below the head of the folded legend (todo B1022).
//   - Moved by its head with the mouse, kept inside the picture; its size changes at the lower right corner (CSS resize; F1 B).
//     Each opening uses the map's usual margins and stops just before the info card.
//   - Its events do not reach the map (as at the small world map); a pointer down on it lays it above the card and the panels.
//     Moving, keeping inside the picture and these two rules are the code of area-floating.js, shared with the comparison
//     window (todo B647.4).
//   - It draws nothing on its own and changes no state: its buttons call the callbacks of deps.
//   - The three states of a window (todo B680.1; user, 25 November 2026: "die typischen Windows-Fenstersymbole minimiert, custom
//     size, maximized"; 26 November 2026: "Maximize überdecke auch die Toolbar!", "Minimiert auch verschiebbar"): two symbols
//     left of × as in Windows, button.bf-min ▁ (minimize; ❐ restore while minimized) calls deps.onMin(), button.bf-max ☐
//     (maximize; ❐ restore while maximized) calls deps.onMax(). setMode(mode) draws the state:
//       "custom"  the size and place the user sets (moved by the head, resized at the lower right corner), kept while the
//                 window is open;
//       "max"     class bf-maximiert: the whole page, the toolbar included (position fixed), no moving, no resizing; the
//                 custom size and place come back with the next mode;
//       "min"     class bf-minimiert: the mini head, only the head (the name of the theorem, the line "Proof: …", the grey
//                 lines with authors and reference, and the button "About this proof graph"; todo B902, S376, B957); body, buttons and legend hidden. It
//                 starts where the
//                 custom window stands, centred across the map between its left edge and the info card (todo B902), and can
//                 be moved by its head; that place is kept apart from the custom place while the window is open (miniPlace).
//   - wheel(o) (todo B687): the progress wheel (the one drawer PROGRESS_WHEEL) in the middle of the body while a large graph is
//     laid out; o { title, phase, fraction } shows or changes it, null removes it; hide() removes it too.
//   window.AREA_PROOF_WINDOW.create(deps) with deps { host, el, onClose(), onBack(), onResize(), onMax(), onMin(), onTip(text, ev),
//     onStepClick(key), onPart(title), onPartOpen(title), onEmpty(), onEnt(key, ev) and onEntTip(key, ev) the name of an entity
//     (span.pk-ent: its menu, its tooltip; todo B1266) }
//   returns { element, svg, world, show(), hide(), shown(), size(), bodyWidth(), setT(T), glide(T), freeTop(), T(), extent(o), view(kind), moved(), head(o),
//     setMode(mode), mode(), maximized(), steps(o), light(key), scrollTo(key), wheel(o), colWidth() (the width of the column when shown) }
//   window.AREA_PROOF_WINDOW.viewFor(kind, S, B, T, o) -> { k, x, y } or null, pure (todo B853, E8): the scale and place of a
//     picture of the size B = { w, h } in the area S = { w, h }, T the scale and place now, o = { m (margin), top (the lower
//     edge of the legend), kMax }. "open" the opening and "width" the button "Fit width" (todo B900;
//     STYLEGUIDE.md B7): the width of the picture equal to the width of the area, but never above the scale 1 (user,
//     3 December 2026: "sinnvolle Breite = Breite bei 100%, breiter soll der Graph nie werden"); below the legend, a
//     narrower picture centred across. "fit" the
//     largest scale at which the whole picture fits, at most kMax, centred. "one" the scale 1, the point in the middle of the area kept.
//   window.AREA_PROOF_WINDOW.revealFor(S, R, G, T, o) -> { k, x, y } or null (nothing to move), pure (todo B907, decision 6; user,
//     4 December 2026: "wenn nötig in den Mittelpunkt rücken. Falls er schon hinreichend nah am Zentrum des Bildes ist, nicht
//     unnötig verschieben … es sei er steht ganz am Rand des Graphen. dann nur so weit, dass er deutlich im Bild ist"): R the
//     box of a card or part and G the whole picture in the units of the picture, T the scale and place now, S the area,
//     o = { top (the upper edge of the free area), inner (0.6), edge (40) }. R stays when it lies wholly in the free area and
//     its centre in the inner part (inner of width and height around the centre); else, on each axis where it does not, its centre moves to the centre of the
//     free area, a box larger than the area with its left or upper edge at the margin, but on each axis only so far that the
//     edge of the picture comes at most edge px into the area. The scale stays.
// Loaded after area-tree-model.js and before area-tree-view.js.
(function () {
  "use strict";
  // MINI_MIN the least width of the minimized head (todo B908)
  const MIN_W = 320, MIN_H = 220, GAP = 12, MINI_MIN = 360;
  window.AREA_PROOF_WINDOW = { create(deps) {
    const { host, el } = (window.AREA_DEPS || ((d) => d))(deps, "area-proof-window.js");
    const box = document.createElement("div");
    box.className = "beweis-fenster schwebe-karte";
    box.hidden = true;
    const I = window.AREA_ICONS, tool = (k, label, icon, pressable) => `<button type="button" data-tool="${k}" title="${label}" aria-label="${label}"${pressable ? ' aria-pressed="false"' : ""}>${icon}</button>`;
    const ARROW = '<svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><path d="M5 2.5 9.5 7 5 11.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    box.innerHTML = `<div class="bf-kopf schwebe-kopf"><button type="button" class="bf-zurueck" aria-label="Back" hidden><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M9 2.5L4.5 7L9 11.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>` +
      `<div class="bf-titel"><h3></h3><div class="bf-unter ik-leise"></div></div>` +
      `<div class="bf-rechts"><div class="bf-knoepfe"><button type="button" class="bf-min bf-symbol" data-sym="min">▁</button><button type="button" class="bf-max bf-symbol" data-sym="max" aria-pressed="false">☐</button><button type="button" class="bf-zu zu-knopf">×</button></div><div class="bf-about-kopf" hidden></div></div></div>` +
      `<div class="bf-koerper"><div class="bf-legende" hidden><button type="button" class="bf-lg-falten"></button><div class="bf-lg-inhalt"></div></div>` +
      // the bar of the drawing area (todo B853, E8 to E10): no tooltip for "100%", its text says it (STYLEGUIDE.md A5)
      `<div class="bf-werkzeuge" hidden>${tool("fit", "Fit in window", I.FIT)}${tool("width", "Fit width", I.WIDTH)}<button type="button" data-tool="one">100%</button>${tool("extended", "Extended cards", I.TEXTS, true)}</div>` +
      `<button type="button" class="bf-lasche" data-tool="steps" hidden>Steps</button><div class="bf-schritte" hidden><div class="bf-schritte-griff"></div><div class="bf-schritte-liste bs-liste"></div><button type="button" class="bf-schritte-zu" data-tool="steps" aria-label="Minimize column">${ARROW}</button></div></div>`;
    host.appendChild(box);
    const body = box.querySelector(".bf-koerper"), headEl = box.querySelector(".bf-kopf");
    // the legend of the graph (todo B706; user, 26 November 2026: "selbe Position wie Legende der Karte"): at the top left of the
    // drawing area like the legend of the map, folded to its head by a click; folded at every opening of the window, the click
    // is not kept (todo B1022; user, 7 December 2026: "Beweisgraph immer mit zugeklappter Legende zeichnen")
    const legendEl = box.querySelector(".bf-legende"), foldBtn = legendEl.querySelector(".bf-lg-falten");
    let folded = true;
    const paintFold = () => { legendEl.classList.toggle("zu", folded); foldBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 14 14"><path d="' + (folded ? "M4 1.5V12.5L11.5 7Z" : "M1.5 4H12.5L7 11.5Z") + '" fill="currentColor"/></svg><span>Legend</span>'; };
    paintFold();
    foldBtn.addEventListener("click", () => { folded = !folded; paintFold(); });
    // the upper edge of the picture: below the head of the legend, whether the legend is folded or not; the opened legend lies
    // over the picture and does not push it down (todo B1022: "Selbst wenn aufgeklappt: trotzdem oben ausrichten")
    // headH: the height of the folded legend, measured while it is folded (every opening starts folded)
    let headH = 0;
    const legendTop = () => { if (legendEl.hidden) return 0; if (folded && legendEl.offsetHeight) headH = legendEl.offsetHeight; return legendEl.offsetTop + headH + 6; };
    // the mouse on the legend and on the bar of the drawing area does not move the graph
    const barEl = box.querySelector(".bf-werkzeuge");
    ["pointerdown", "wheel", "dblclick"].forEach((t) => [legendEl, barEl].forEach((x) => x.addEventListener(t, (ev) => ev.stopPropagation())));
    const svg = el("svg", { class: "tz-overlay pt" }, body), world = el("g", { class: "pt-welt" }, svg);
    let tools = null, T = { k: 1, x: 0, y: 0 }, drag = null, dragMoved = false;
    // moving by the head, keeping inside the picture, lying on top, no events to the map: shared with the comparison window
    // (area-floating.js, todo B647.4)
    const FL = window.AREA_FLOATING.attach({ box, head: headEl, host, skip: "button, a, label, input", locked: () => box.classList.contains("bf-maximiert") });
    // the button "About this proof graph" and the line of the verdict (todo B957; AREA_ABOUT_CARD handles its clicks)
    const aboutEl = box.querySelector(".bf-about-kopf");
    box.addEventListener("click", (ev) => {
      if (ev.target.closest(".bf-zu")) { deps.onClose(); return; }
      if (ev.target.closest(".bf-zurueck")) { deps.onBack(); return; }
      if (ev.target.closest(".bf-max")) { if (deps.onMax) deps.onMax(); return; }
      if (ev.target.closest(".bf-min")) { if (deps.onMin) deps.onMin(); return; }
      const tb = ev.target.closest("[data-tool]");
      if (!tb || tb.disabled) return;
      const k = tb.dataset.tool;
      if (k === "fit" || k === "width" || k === "one") view(k);
      else if (tools && tools[k] && tools[k].on) tools[k].run();
    });
    // ---- wheel and drag move the picture in the body (the tree or the grid)
    // As on the map (area-graph-view.js; todo B699.10, user, 26 November 2026: "Karte zoomt mit Mausrad, ohne Strg"): the wheel
    // zooms at the mouse by the step 1.15 per notch, a drag moves the picture (grab cursor); there are no scroll bars. The scale
    // stays between ext.min (the whole picture fits the body, set by view) and ZOOM_MAX. The scale is local to the window and not
    // part of the state, like the place of the picture.
    const ZOOM_STEP = 1.15, ZOOM_MAX = 4, ZOOM_MIN = 0.2, K_MIN = 11 / 13, K_MAX = 1.2;
    let ext = null;
    // the scale and place of a kind of viewFor for the picture of extent(o): at the opening ("open") and by the buttons of the bar
    function view(kind) {
      if (!ext) return;
      const S = size(), top = !legendEl.hidden ? legendTop() : GAP;
      const t = viewFor(kind, S, ext, T, { m: GAP, top, kMax: K_MAX });
      if (!t) return;
      ext.min = Math.min(K_MIN, (S.w - 2 * GAP) / ext.w, (S.h - 2 * GAP) / ext.h);
      T = t; applyT();
    }
    // the picture moved to t in GLIDE ms (todo B907, decision 6), eased; a drag, the wheel or setT stops it
    const GLIDE = 300;
    let glideTo = null;
    function glide(t) {
      const from = Object.assign({}, T), t0 = performance.now(), to = { k: t.k, x: t.x, y: t.y };
      glideTo = to;
      const step = (now) => {
        if (glideTo !== to) return;
        const u = Math.min(1, (now - t0) / GLIDE), e = 1 - Math.pow(1 - u, 3);
        T = { k: from.k + (to.k - from.k) * e, x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e }; applyT();
        if (u < 1) requestAnimationFrame(step); else glideTo = null;
      };
      requestAnimationFrame(step);
    }
    // the upper edge of the free picture: below the head of the legend when it is shown (as view does it)
    const freeTop = legendTop;
    const applyT = () => { world.setAttribute("transform", `translate(${T.x.toFixed(1)},${T.y.toFixed(1)}) scale(${T.k.toFixed(4)})`); };
    svg.addEventListener("wheel", (ev) => {
      ev.preventDefault(); glideTo = null;
      const r = svg.getBoundingClientRect(), mx = ev.clientX - r.left, my = ev.clientY - r.top, f = ev.deltaY > 0 ? 1 / ZOOM_STEP : ZOOM_STEP;
      const lo = Math.min(ext && ext.min ? ext.min : ZOOM_MIN, T.k), k = Math.max(lo, Math.min(ZOOM_MAX, T.k * f)), s = k / T.k;
      T = { k, x: mx - (mx - T.x) * s, y: my - (my - T.y) * s };
      applyT();
    }, { passive: false });
    svg.addEventListener("pointerdown", (ev) => { if (ev.button !== 0 || window.AREA_FLOATING.overText(ev) || (ev.target.closest && ev.target.closest(".pk-knoten, foreignObject"))) return; /* only empty areas move the picture; cards and heads of groups never (todo B965; user, 5 December 2026: „die Kästen für die Verschiebemaus komplett tabu“) */ drag = { x: ev.clientX, y: ev.clientY, tx: T.x, ty: T.y }; dragMoved = false; });
    window.addEventListener("pointermove", (ev) => {
      if (!drag) return;
      const dx = ev.clientX - drag.x, dy = ev.clientY - drag.y;
      if (!dragMoved && Math.hypot(dx, dy) < 4) return;
      dragMoved = true; glideTo = null; svg.classList.add("pt-zieht");
      T.x = drag.tx + dx; T.y = drag.ty + dy; applyT();
    });
    window.addEventListener("pointerup", () => { if (!drag) return; drag = null; svg.classList.remove("pt-zieht"); setTimeout(() => { dragMoved = false; }, 0); });
    // ---- the size of the picture: a new size fits the picture again (onResize). The svg is observed: it changes with the body
    // and with the column of the steps; while the edge of the column is dragged the picture is fitted only once at the end
    let lastSize = "";
    // the mini head has no picture: its size is no new size (todo B680.1), so the picture keeps its place when it is restored
    const resized = () => { const s = size(), k = s.w + "x" + s.h; if (box.hidden || mode === "min" || k === lastSize) return; lastSize = k; deps.onResize(); };
    const ro = window.ResizeObserver ? new ResizeObserver(() => { if (!colDrag) resized(); }) : null;
    // ---- the column of the steps (todo B559.29)
    const COL_W = 340, COL_MIN = 220, COL_REST = 240;
    const col = box.querySelector(".bf-schritte"), colList = box.querySelector(".bf-schritte-liste"), grip = box.querySelector(".bf-schritte-griff");
    let colW = COL_W, colDrag = null;
    if (ro) ro.observe(svg);
    const bodyWidth = () => body.getBoundingClientRect().width;
    const clampW = (w) => Math.round(Math.max(COL_MIN, Math.min(w, bodyWidth() - COL_REST)));
    const applyW = () => { const w = clampW(colW); col.style.width = w + "px"; svg.style.width = col.hidden ? "" : `calc(100% - ${w}px)`; };
    function steps(o) {
      if (!o) { col.hidden = true; colList.innerHTML = ""; applyW(); return; }
      const top = colList.scrollTop;
      col.hidden = false;
      colList.innerHTML = o.html || "";
      applyW();
      colList.scrollTop = top;
      if (o.scroll) scrollTo(o.scroll);
    }
    const entryOf = (key) => [...colList.querySelectorAll(".bs-eintrag")].find((x) => x.dataset.entry === key) || null;
    // the column scrolled so that the entry stands in it, a third below its top (the page itself does not scroll)
    const frameOf = (key) => (/^part:/.test(key) ? [...colList.querySelectorAll(".bs-teil[data-part]")].find((x) => x.dataset.part === key.slice(5)) || null : entryOf(key));
    function scrollTo(key, top) {
      const e = key && frameOf(key);
      if (!e || col.hidden) return;
      const r = e.getBoundingClientRect(), c = colList.getBoundingClientRect();
      if (top) colList.scrollTop += r.top - c.top - 4;
      else if (r.top < c.top + 4 || r.bottom > c.bottom - 4) colList.scrollTop += r.top - c.top - Math.max(8, (c.height - r.height) / 3);
    }
    colList.addEventListener("click", (ev) => {
      if (ev.detail > 1) return;
      // the name of an entity (span.pk-ent, todo B1266): its menu "Show info card"
      const ent = ev.target.closest(".pk-ent[data-ent]");
      if (ent && deps.onEnt) { ev.stopPropagation(); deps.onEnt(ent.dataset.ent, ev); return; }
      // the entry of a part (todo B853, E3): a single click chooses it or ends the choice
      const part = ev.target.closest(".bs-teil-karte");
      if (part) { const t = part.closest(".bs-teil[data-part]"); if (t && deps.onPart) deps.onPart(t.dataset.part); return; }
      // an unfolded entry reacts only at its head (the line "Proof step" and the name; todo B1118, S490: "Nur der Kopf oder Titel
      // dieser Karte sollte Maussensitiv sein und die Karte zuklappen"); a folded entry is its head
      const e = ev.target.closest(".bs-eintrag");
      if (!e || (!e.classList.contains("zu") && !ev.target.closest(".pk-schritt > .pk-lab, .pk-schritt-kopf"))) return;
      if (deps.onStepClick) deps.onStepClick(e.dataset.entry);
    });
    // a double click on the head of a part opens its S-Graph (todo B907)
    colList.addEventListener("dblclick", (ev) => {
      const part = ev.target.closest(".bs-teil-karte"), t = part && part.closest(".bs-teil[data-part]");
      if (t && deps.onPartOpen) deps.onPartOpen(t.dataset.part);
    });
    // the tooltips of the column (todo B886): "Applied to …" at a used result, the role of a method or an auxiliary object
    // the name of an entity: its tooltip as on the info card (todo B1266)
    const tipAt = (ev) => {
      const ent = ev.target.closest && ev.target.closest(".pk-ent[data-ent]");
      if (ent && deps.onEntTip) { deps.onEntTip(ent.dataset.ent, ev); return; }
      const t = ev.target.closest && ev.target.closest("[data-tip]"); if (deps.onTip) deps.onTip(t ? t.dataset.tip : null, ev);
    };
    colList.addEventListener("mouseover", tipAt);
    colList.addEventListener("mousemove", tipAt);
    colList.addEventListener("mouseleave", () => { if (deps.onTip) deps.onTip(null); });
    // a click on empty space of the picture (todo B907)
    svg.addEventListener("click", (ev) => {
      if (dragMoved || ev.target.closest("g.knoten, .nd-namen, .kanten-treffer, g.gabel, g.pt-teil")) return;
      if (deps.onEmpty) deps.onEmpty();
    });
    // dragging the left edge changes the width; the pointer is captured, so the picture below does not move
    grip.addEventListener("pointerdown", (ev) => { if (ev.button !== 0) return; ev.preventDefault(); ev.stopPropagation(); colDrag = { x: ev.clientX, w: clampW(colW) }; if (grip.setPointerCapture) grip.setPointerCapture(ev.pointerId); col.classList.add("bf-zieht"); });
    grip.addEventListener("pointermove", (ev) => { if (!colDrag) return; colW = clampW(colDrag.w - (ev.clientX - colDrag.x)); applyW(); });
    const dragEnd = () => { if (!colDrag) return; colDrag = null; col.classList.remove("bf-zieht"); resized(); };
    grip.addEventListener("pointerup", dragEnd);
    grip.addEventListener("pointercancel", dragEnd);
    // Set the window against the map's margins and the left edge of the info card: the whole free room; with an info card the
    // window reaches its left edge without a gap, so that no click falls on the map between them (todo B893, S348)
    function firstPlace() {
      const hr = host.getBoundingClientRect(), card = host.querySelector(".infokarte")?.getBoundingClientRect();
      const atCard = !!card && card.width > 0 && card.left < hr.right;
      const right = atCard ? card.left : hr.right;
      // the window touches the upper, left and lower edge of the picture (todo B984)
      const w = Math.max(MIN_W, right - hr.left - (atCard ? 0 : GAP)), h = Math.max(MIN_H, hr.height);
      FL.place({ x: 0, y: 0 });
      box.style.width = Math.round(w) + "px"; box.style.height = Math.round(h) + "px";
    }
    function show() {
      const was = box.hidden;
      // every opening starts at the default place and size; moving and resizing are not kept after closing (user,
      // 23 November 2026: "Veränderte Größe des Panel für Beweisgraph nicht speichern, immer von neuem default (Größe und
      // Position) öffnen")
      if (was || !FL.place()) firstPlace();
      if (was) { folded = true; paintFold(); }
      box.hidden = false;
      if (was) box.classList.add("vorn");
      FL.clamp();
    }
    // the place of the mini head is forgotten when the window closes, like the custom place (every opening starts anew)
    function hide() { box.hidden = true; world.innerHTML = ""; steps(null); wheel(null); if (mode === "min") { setMode("custom"); } miniPlace = null; }
    // the progress wheel in the body (todo B687)
    let wheelEl = null;
    function wheel(o) {
      if (!o) { if (wheelEl) { wheelEl.remove(); wheelEl = null; } return; }
      if (!wheelEl) wheelEl = window.PROGRESS_WHEEL.create(body, o);
      else wheelEl.set(o);
    }
    // the three states (todo B559.23, B680.1): the custom size stays in the inline style of the element and holds again when
    // the class of max or min goes; the custom place and the place of the mini head are kept apart (customPlace, miniPlace),
    // the head moves whichever is shown (AREA_FLOATING)
    let mode = "custom", customPlace = null, miniPlace = null;
    function setMode(m) {
      m = m === "max" || m === "min" ? m : "custom";
      const centre = m === "min" && mode !== "min" && !miniPlace;
      if (m !== mode) {
        if (mode === "custom") customPlace = FL.place() && Object.assign({}, FL.place());
        if (mode === "min") miniPlace = FL.place() && Object.assign({}, FL.place());
        if (m === "custom" && customPlace) FL.place(customPlace);
        // the mini head starts where the custom window stands
        if (m === "min") FL.place(miniPlace || customPlace || FL.place() || { x: GAP, y: GAP });
        mode = m;
      }
      box.classList.toggle("bf-maximiert", m === "max");
      box.classList.toggle("bf-minimiert", m === "min");
      if (m !== "min") box.style.maxWidth = "";
      const bMax = box.querySelector(".bf-max"), bMin = box.querySelector(".bf-min");
      bMax.setAttribute("aria-pressed", String(m === "max")); bMax.classList.toggle("an", m === "max");
      // the sign drawn by CSS (data-sym, area-graph.css), the character for the text of the button
      bMax.textContent = m === "max" ? "❐" : "☐"; bMax.dataset.sym = m === "max" ? "restore" : "max";
      bMin.textContent = m === "min" ? "❐" : "▁"; bMin.dataset.sym = m === "min" ? "restore" : "min";
      // the mini head not yet moved by hand: centred across the map, between the left edge and the info card (todo B902; user,
      // 3 December 2026: "Minimierter Beweisgraphkopf zentriert über der Karte")
      // (the map of "Proof graph on the map" stands centred between the left edge and the card, mapView of area-select.js); always at the
      // top (S376: "Beweiskasten soll oben bündig sein"); it is never wider than the room centred between the folded legend
      // and the info card, so that it stays centred and covers neither (todo B908, S377: "Karte und Kopf sollen im Bereich vom
      // linken Bildschirmrand bis zur Infokarte zentriert sein. Kopf oben"); its lines wrap within that width
      if (centre) {
        const hr = host.getBoundingClientRect(), card = host.querySelector(".infokarte")?.getBoundingClientRect();
        const right = card && card.width > 0 && card.left < hr.right ? card.left : hr.right;
        const lg = host.querySelector(".legende-gruppen"), L = lg && !lg.hidden ? lg.getBoundingClientRect() : null;
        const minX = L && L.width > 0 ? Math.round(L.right - hr.left + GAP) : GAP, room = right - hr.left;
        box.style.maxWidth = Math.max(MINI_MIN, Math.floor(room - 2 * minX)) + "px";
        FL.place({ x: Math.max(minX, Math.round((room - box.offsetWidth) / 2)), y: GAP });
      }
      FL.clamp();
    }
    function size() { const r = svg.getBoundingClientRect(); return { w: r.width, h: r.height }; }
    // the head: title (HTML), the grey lines below it (HTML, escaped by the caller), the button "‹" (o.back), the button "About
    // this proof graph" with the line of the verdict (o.about, HTML; todo B957), the legend (o.legend, HTML) and the bar of a tree (o.tools { steps, extended }, each { run(), on, pressed,
    // label? }: a button without effect is disabled; the tab "Steps" shows while the column is hidden, label its text; without
    // o.tools, as in the grid, the bar is hidden)
    function head(o) {
      tools = o.tools || null;
      barEl.hidden = !tools;
      // o.pulse: the buttons of the bar that light up once, the ring of the buttons of the bar of the page (class puls, todo B1321)
      if (tools && o.pulse) o.pulse.forEach((k) => { const b = barEl.querySelector(`button[data-tool="${k}"]`); if (!b) return; b.classList.remove("puls"); void b.offsetWidth; b.classList.add("puls"); clearTimeout(b.pulsTimer); b.pulsTimer = setTimeout(() => b.classList.remove("puls"), 1200); });
      if (tools) barEl.querySelectorAll("button[data-tool]").forEach((b) => { const L = tools[b.dataset.tool]; if (!L) return; b.disabled = !L.on; b.setAttribute("aria-pressed", String(!!L.pressed)); b.classList.toggle("an", !!L.pressed); });
      const tab = box.querySelector(".bf-lasche"), S = tools && tools.steps;
      tab.hidden = !S || !S.on || !!S.pressed;
      if (S && S.label) tab.textContent = S.label;
      box.querySelector(".bf-titel h3").innerHTML = o.title || "";
      const sub = box.querySelector(".bf-unter");
      sub.innerHTML = o.sub || ""; sub.hidden = !o.sub;
      const b = box.querySelector(".bf-zurueck");
      b.hidden = !o.back;
      aboutEl.innerHTML = o.about || ""; aboutEl.hidden = !o.about;
      legendEl.querySelector(".bf-lg-inhalt").innerHTML = o.legend || ""; legendEl.hidden = !o.legend;
    }
    return {
      element: box, svg, world, show, hide, head, size, setMode, mode: () => mode, steps, scrollTo, bodyWidth, colWidth: () => clampW(colW), wheel,
      maximized: () => box.classList.contains("bf-maximiert"),
      shown: () => !box.hidden,
      setT: (t) => { glideTo = null; T = { k: t.k, x: t.x, y: t.y }; applyT(); }, glide, freeTop, extent: (o) => { ext = o ? { w: o.w, h: o.h, min: o.min != null ? o.min : ZOOM_MIN } : null; }, view,
      T: () => Object.assign({}, T),
      moved: () => dragMoved,
      // the box of the window on the screen (tests)
      rect: () => (box.hidden ? null : box.getBoundingClientRect()),
    };
  }, viewFor, revealFor };
  // the place that brings the box R into view (todo B907, decision 6; see the head of the file)
  function revealFor(S, R, G, T, o) {
    const top = o.top || 0, inner = o.inner != null ? o.inner : 0.6, edge = o.edge != null ? o.edge : 40, m = 12;
    if (!(S.w > 0 && S.h - top > 0 && R && R.w >= 0)) return null;
    // per axis: lo and hi the free area, a and b the box and ga and gb the picture on the screen
    const axis = (lo, hi, a, b, ga, gb) => {
      const size = hi - lo, c = (a + b) / 2, half = (size * inner) / 2, mid = (lo + hi) / 2;
      return { inside: a >= lo && b <= hi && Math.abs(c - mid) <= half, d: () => {
        let d = b - a > size - 2 * m ? lo + m - a : mid - c;
        // the edge of the picture at most edge px into the area: only when the picture is larger than the area without it
        const dMin = hi - edge - gb, dMax = lo + edge - ga;
        if (dMin <= dMax) d = Math.max(dMin, Math.min(dMax, d));
        return d;
      } };
    };
    const k = T.k, X = axis(0, S.w, T.x + R.x * k, T.x + (R.x + R.w) * k, T.x + G.x * k, T.x + (G.x + G.w) * k);
    const Y = axis(top, S.h, T.y + R.y * k, T.y + (R.y + R.h) * k, T.y + G.y * k, T.y + (G.y + G.h) * k);
    if (X.inside && Y.inside) return null;
    // only the axis on which the box is not well inside moves (user: "nicht unnötig verschieben")
    const dx = X.inside ? 0 : X.d(), dy = Y.inside ? 0 : Y.d();
    return Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5 ? null : { k, x: T.x + dx, y: T.y + dy };
  }
  // the scale and place of the picture for the kinds "open", "fit", "width" and "one" (todo B853, E8; see the head of the file)
  function viewFor(kind, S, B, T, o) {
    const m = o.m, w = S.w - 2 * m, h = S.h - 2 * m, bw = B.w, bh = B.h;
    if (!(w > 0 && h > 0 && bw > 0 && bh > 0)) return null;
    if (kind === "fit") { const k = Math.min(o.kMax, w / bw, h / bh); return { k, x: m + (w - bw * k) / 2, y: m + (h - bh * k) / 2 }; }
    if (kind === "one") { const cx = S.w / 2, cy = S.h / 2; return { k: 1, x: cx - (cx - T.x) / T.k, y: cy - (cy - T.y) / T.k }; }
    // "open" and "width"
    const k = Math.min(1, w / bw);
    return { k, x: m + Math.max(0, (w - bw * k) / 2), y: Math.max(m, o.top) };
  }
})();
