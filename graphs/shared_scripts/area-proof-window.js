// The floating window of the proof graph on the page areas.html (todo B584; plan reports/B584 2026-11-20 Beweisgraph im
// schwebenden Fenster/plan.md, step 2; user, 20 November 2026: "Beweisgraph in einem schwebenden Fenster über der Weltkarte,
// das man schließen kann … Öffnen des Beweisbaums ist wie ein erweiterter Tooltip"). Only the element and its handling: what
// stands in it draw area-tree-view.js (one proof graph) and area-tree-grid.js (the grid of trees); its state lies in
// state.proofWindow (area-proof-window-rules.js).
//   - div.beweis-fenster.schwebe-karte in the parent of the map: a head (the name of the theorem, below it in grey the line
//     given by head(o), for a tree "Proof: <name>", persons and year, the text read; below them only "Whole graph" (todo B699.4,
//     decision 3: only for a graph with sections; pressed, the whole graph as a tree, else the sections) and the switch "On the
//     map" (todo B692.11: the proof graph on the map, as the context menu)
//     (head(o) with o.levels; the buttons "Expand all", "Collapse all", "Expand next level" and "Collapse next level" are removed,
//     todo B559.24, user, 23 November 2026: "Die Expand/collapse knöpfe alle raus"); below them the legend of the signs in the
//     graph (head(o) with o.legend, PROOF_GRAPH_LEGEND, todo B559.25); between
//     the grey line and the buttons the status box of the reconstruction shown (head(o) with o.status, todo B647.4; its
//     "Details" stay open or closed when the head is written anew, E8; no link "Comparison" for now, todo B637); the
//     button "‹" and ×; the button "Download for review" is removed, todo B647, user, 23 November 2026: "download-knopf kann erst
//     mal weg"; PROOF_EXPORT stays for a later return) and a body with an svg (class tz-overlay pt, the paper of the trees; a group g.pt-welt moved by wheel and drag).
//     No foot (todo B633; user, 23 November 2026: "Fusszeile erst mal komplett raus, inkl. Checkboxen").
//   - The column of the steps is opened by a narrow vertical tab "Steps" (button.bf-lasche, "Proof idea" for a single step) at the
//     right edge of the picture while it is hidden and closed by the × at its top (button.bf-schritte-zu; todo B699.4, F1 a);
//     both call o.levels.steps of head(o).
//   - The column of the steps (todo B559.29; user, 24 November 2026: "in der Beweiskarte in rechter Spalte stehen zum Scrollen
//     und synchronisieren mit dem Baum … Zoomt nicht mit mit dem Graphen"): div.bf-schritte at the right of the body, beside the
//     svg (the svg ends at its left edge), scrolled on its own, not moved or zoomed with the picture; 340 px wide at first, its
//     width changes by dragging its left edge (div.bf-schritte-griff) between 220 px and the width of the body minus 240 px and
//     stays while the page lives (not in the address). steps(o) writes it: o null hides it, o { html, scroll } shows the markup
//     of PROOF_STEPS.html and keeps the scroll position unless o.scroll names an entry to scroll to. The mouse over an entry
//     calls deps.onStepHover(key or null, kind), kind "below" over its button ↧ (todo B559.31), else "step"; a click
//     deps.onStepClick(key), a click on its arrow ▸/▾ deps.onStepFold(key), on its button ↧ and a right click on the entry
//     deps.onStepBelow(key), on "Expand all"/"Collapse all" deps.onStepAll(on), on the summary of a group of a section
//     deps.onSection(title) (todo B699.4); light(key) marks the entry of the node under
//     the mouse (class vorschau), scrollTo(key) scrolls the column to an entry.
//   - A click on empty space of the picture (not on a node, a name, an edge or a fork, not after dragging) calls deps.onEmpty()
//     (todo B559.31: it ends the highlight of a sub-tree).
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
//       "min"     class bf-minimiert: the mini head, only the first two lines of the head (the name of the theorem, the line
//                 "Proof: …" and the status box); body, buttons, legend and the further grey lines hidden. It starts where the
//                 custom window stands and can be moved by its head; that place is kept apart from the custom place while the
//                 window is open (miniPlace).
//   - wheel(o) (todo B687): the progress wheel (the one drawer PROGRESS_WHEEL) in the middle of the body while a large graph is
//     laid out; o { title, phase, fraction } shows or changes it, null removes it; hide() removes it too.
//   - A second window of the same code shows one section of the written proof (todo B699.16, area-tree-view.js): deps.cls an
//     additional class of the element (bf-abschnitt), deps.place(w, h) its first place inside the free room of the size w x h.
//   window.AREA_PROOF_WINDOW.create(deps) with deps { host, el, cls, place(w, h), onClose(), onBack(), onResize(), onMax(), onMin(), onStepHover(key, kind),
//     onStepClick(key), onStepFold(key), onStepBelow(key), onStepAll(on), onSection(title), onEmpty() }
//   returns { element, svg, world, show(), hide(), shown(), size(), bodyWidth(), setT(T), T(), moved(), head(o), setMode(mode),
//     mode(), maximized(), steps(o), light(key), scrollTo(key), wheel(o), colWidth() (the width of the column of the steps when shown) }
// Loaded after area-tree-model.js and before area-tree-view.js.
(function () {
  "use strict";
  const MIN_W = 320, MIN_H = 220, GAP = 12;
  window.AREA_PROOF_WINDOW = { create(deps) {
    const { host, el } = (window.AREA_DEPS || ((d) => d))(deps, "area-proof-window.js");
    const box = document.createElement("div");
    box.className = "beweis-fenster schwebe-karte" + (deps.cls ? " " + deps.cls : "");
    box.hidden = true;
    box.innerHTML = `<div class="bf-kopf schwebe-kopf"><button type="button" class="bf-zurueck" hidden>‹</button>` +
      `<div class="bf-titel"><h3></h3><div class="bf-unter ik-leise"></div><div class="bf-status" hidden></div><div class="bf-ebenen" hidden>` +
      `<button type="button" data-level="whole">Whole graph</button><button type="button" data-level="map">On the map</button></div></div>` +
      `<button type="button" class="bf-min bf-symbol" data-sym="min">▁</button><button type="button" class="bf-max bf-symbol" data-sym="max" aria-pressed="false">☐</button><button type="button" class="bf-zu zu-knopf">×</button></div>` +
      `<div class="bf-koerper"><div class="bf-legende" hidden><button type="button" class="bf-lg-falten"></button><div class="bf-lg-inhalt"></div></div><button type="button" class="bf-lasche" data-level="steps" hidden>Steps</button><div class="bf-schritte" hidden><div class="bf-schritte-griff"></div><div class="bf-schritte-liste bs-liste"></div><button type="button" class="bf-schritte-zu zu-knopf" data-level="steps">×</button></div></div>`;
    host.appendChild(box);
    const body = box.querySelector(".bf-koerper"), headEl = box.querySelector(".bf-kopf");
    // the legend of the graph (todo B706; user, 26 November 2026: "selbe Position wie Legende der Karte"): at the top left of the
    // drawing area like the legend of the map, folded to its head by a click, kept in the browser; folded at the first visit
    const legendEl = box.querySelector(".bf-legende"), foldBtn = legendEl.querySelector(".bf-lg-falten"), FOLD_KEY = "areas-proof-legend-folded";
    let folded = (() => { try { return localStorage.getItem(FOLD_KEY) !== "0"; } catch (e) { return true; } })();
    const paintFold = () => { legendEl.classList.toggle("zu", folded); foldBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 14 14"><path d="' + (folded ? "M4 1.5V12.5L11.5 7Z" : "M1.5 4H12.5L7 11.5Z") + '" fill="currentColor"/></svg><span>Legend</span>'; };
    paintFold();
    foldBtn.addEventListener("click", () => { folded = !folded; try { localStorage.setItem(FOLD_KEY, folded ? "1" : "0"); } catch (e) { /* storage blocked */ } paintFold(); });
    // the mouse on the legend does not move the graph
    ["pointerdown", "wheel", "dblclick"].forEach((t) => legendEl.addEventListener(t, (ev) => ev.stopPropagation()));
    const svg = el("svg", { class: "tz-overlay pt" }, body), world = el("g", { class: "pt-welt" }, svg);
    let levels = null, T = { k: 1, x: 0, y: 0 }, drag = null, dragMoved = false;
    // moving by the head, keeping inside the picture, lying on top, no events to the map: shared with the comparison window
    // (area-floating.js, todo B647.4)
    const FL = window.AREA_FLOATING.attach({ box, head: headEl, host, skip: "button, a, label, input, .ps-box", locked: () => box.classList.contains("bf-maximiert") });
    // the status box (todo B647.4): whether its "Details" are open (E8), the callback of its link "Comparison"
    const statusEl = box.querySelector(".bf-status");
    let statusOpen = false;
    statusEl.addEventListener("toggle", (ev) => { if (ev.target && ev.target.tagName === "DETAILS" && statusEl.contains(ev.target)) statusOpen = ev.target.open; }, true);
    // a click on "Details" is noted at once: opening it changes the size of the body, and the head written anew before the
    // event toggle would close it again
    statusEl.addEventListener("click", (ev) => { const s = ev.target.closest("summary"), d = s && s.parentNode; if (d && d.tagName === "DETAILS") statusOpen = !d.open; });
    box.addEventListener("click", (ev) => {
      if (ev.target.closest(".bf-zu")) { deps.onClose(); return; }
      if (ev.target.closest(".bf-zurueck")) { deps.onBack(); return; }
      if (ev.target.closest(".bf-max")) { if (deps.onMax) deps.onMax(); return; }
      if (ev.target.closest(".bf-min")) { if (deps.onMin) deps.onMin(); return; }
      const lv = ev.target.closest(".bf-ebenen button, .bf-lasche, .bf-schritte-zu");
      if (lv) { if (!lv.disabled && levels && levels[lv.dataset.level]) levels[lv.dataset.level].run(); return; }
    });
    // ---- wheel and drag move the picture in the body (the tree or the grid)
    // As on the map (area-graph-view.js; todo B699.10, user, 26 November 2026: "Karte zoomt mit Mausrad, ohne Strg"): the wheel
    // zooms at the mouse by the step 1.15 per notch, a drag moves the picture (grab cursor); there are no scroll bars. The scale
    // stays between ext.min (the whole picture fits the body, set by fit through extent(o)) and ZOOM_MAX. The scale is local
    // to the window and not part of the state, like the place of the picture.
    const ZOOM_STEP = 1.15, ZOOM_MAX = 4, ZOOM_MIN = 0.2;
    let ext = null;
    const applyT = () => { world.setAttribute("transform", `translate(${T.x.toFixed(1)},${T.y.toFixed(1)}) scale(${T.k.toFixed(4)})`); };
    svg.addEventListener("wheel", (ev) => {
      ev.preventDefault();
      const r = svg.getBoundingClientRect(), mx = ev.clientX - r.left, my = ev.clientY - r.top, f = ev.deltaY > 0 ? 1 / ZOOM_STEP : ZOOM_STEP;
      const lo = Math.min(ext && ext.min ? ext.min : ZOOM_MIN, T.k), k = Math.max(lo, Math.min(ZOOM_MAX, T.k * f)), s = k / T.k;
      T = { k, x: mx - (mx - T.x) * s, y: my - (my - T.y) * s };
      applyT();
    }, { passive: false });
    svg.addEventListener("pointerdown", (ev) => { if (ev.button !== 0) return; drag = { x: ev.clientX, y: ev.clientY, tx: T.x, ty: T.y }; dragMoved = false; });
    window.addEventListener("pointermove", (ev) => {
      if (!drag) return;
      const dx = ev.clientX - drag.x, dy = ev.clientY - drag.y;
      if (!dragMoved && Math.hypot(dx, dy) < 4) return;
      dragMoved = true; svg.classList.add("pt-zieht");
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
    function scrollTo(key) {
      const e = key && entryOf(key);
      if (!e || col.hidden) return;
      const r = e.getBoundingClientRect(), c = colList.getBoundingClientRect();
      if (r.top < c.top + 4 || r.bottom > c.bottom - 4) colList.scrollTop += r.top - c.top - Math.max(8, (c.height - r.height) / 3);
    }
    colList.addEventListener("click", (ev) => {
      if (ev.detail > 1) return;
      const all = ev.target.closest(".bs-alle");
      if (all) { if (deps.onStepAll) deps.onStepAll(all.dataset.alle === "open"); return; }
      // the head of the group of a section (todo B699.4): the section opens or closes (the state draws the column, not the
      // toggle of the browser)
      const ph = ev.target.closest(".bs-teil-kopf[data-part]");
      if (ph) { ev.preventDefault(); if (deps.onSection) deps.onSection(ph.dataset.part); return; }
      const e = ev.target.closest(".bs-eintrag");
      if (!e) return;
      const input = ev.target.closest("[data-step-node]");
      if (input) { if (deps.onStepInput) deps.onStepInput(input.dataset.stepNode, e.dataset.entry); return; }
      const wf = ev.target.closest("[data-fold]");
      if (wf) {
        if (wf.dataset.fold.startsWith("proves:") && deps.onProves) deps.onProves(e.dataset.entry);
        else if (deps.onStepFold) deps.onStepFold(wf.dataset.fold);
        return;
      }
      if (ev.target.closest(".bs-unter")) { if (deps.onStepBelow) deps.onStepBelow(e.dataset.entry); return; }
      if (ev.target.closest(".bs-kopf") && deps.onStepClick) deps.onStepClick(e.dataset.entry);
    });
    // a right click on an entry: its sub-tree (todo B559.31), not the menu of the browser
    colList.addEventListener("contextmenu", (ev) => { const e = ev.target.closest(".bs-eintrag"); if (!e) return; ev.preventDefault(); if (deps.onStepBelow) deps.onStepBelow(e.dataset.entry); });
    // a click on empty space of the picture (todo B559.31)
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
    // Set the window against the map's margins and the left edge of the info card.
    function firstPlace() {
      const hr = host.getBoundingClientRect(), card = host.querySelector(".infokarte")?.getBoundingClientRect();
      const right = card && card.width > 0 ? Math.min(hr.right, card.left) : hr.right;
      // deps.place(width, height) -> { x, y, w, h }: the first place of a second window inside the free room (todo B699.16: the
      // window of a section beside the graph of the sections); without it the whole free room
      const R = deps.place ? deps.place(right - hr.left - 2 * GAP, hr.height - 2 * GAP) : null;
      const w = Math.max(MIN_W, R ? R.w : right - hr.left - 2 * GAP);
      const h = Math.max(MIN_H, R ? R.h : hr.height - 2 * GAP);
      FL.place({ x: GAP + (R ? R.x : 0), y: GAP + (R ? R.y : 0) });
      box.style.width = Math.round(w) + "px"; box.style.height = Math.round(h) + "px";
    }
    function show() {
      const was = box.hidden;
      // every opening starts at the default place and size; moving and resizing are not kept after closing (user,
      // 23 November 2026: "Veränderte Größe des Panel für Beweisgraph nicht speichern, immer von neuem default (Größe und
      // Position) öffnen")
      if (was || !FL.place()) firstPlace();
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
      const bMax = box.querySelector(".bf-max"), bMin = box.querySelector(".bf-min");
      bMax.setAttribute("aria-pressed", String(m === "max")); bMax.classList.toggle("an", m === "max");
      // the sign drawn by CSS (data-sym, area-graph.css), the character for the text of the button
      bMax.textContent = m === "max" ? "❐" : "☐"; bMax.dataset.sym = m === "max" ? "restore" : "max";
      bMin.textContent = m === "min" ? "❐" : "▁"; bMin.dataset.sym = m === "min" ? "restore" : "min";
      FL.clamp();
    }
    function size() { const r = svg.getBoundingClientRect(); return { w: r.width, h: r.height }; }
    // the head: title (HTML), the grey line below it (HTML, escaped by the caller), the button "‹", the buttons
    // of a tree (o.levels { whole, steps, map }, each { run(), on, title, pressed, label?, hide? }: a button without effect is
    // disabled, with hide hidden (todo B699.4: "Whole graph" without sections); the tab "Steps" shows while the column is
    // hidden; its tooltip only where the reason is not obvious (graphs/CLAUDE.md, B694); label the text of the button; without o.levels, as in the grid, none), the legend (o.legend, HTML)
    function head(o) {
      levels = o.levels || null;
      const lv = box.querySelector(".bf-ebenen");
      lv.hidden = !levels;
      if (levels) lv.querySelectorAll("button").forEach((b) => { const L = levels[b.dataset.level]; b.disabled = !L || !L.on; b.hidden = !L || (!!L.hide && !L.on); b.title = (L && L.title) || ""; if (L && L.label) b.textContent = L.label; if (L && L.pressed != null) { b.setAttribute("aria-pressed", String(!!L.pressed)); b.classList.toggle("an", !!L.pressed); } });
      const tab = box.querySelector(".bf-lasche"), S = levels && levels.steps;
      tab.hidden = !S || !S.on || !!S.pressed;
      if (S && S.label) tab.textContent = S.label;
      box.querySelector(".bf-titel h3").innerHTML = o.title || "";
      const sub = box.querySelector(".bf-unter");
      sub.innerHTML = o.sub || ""; sub.hidden = !o.sub;
      const b = box.querySelector(".bf-zurueck");
      b.hidden = !o.back;
      statusEl.innerHTML = o.status || ""; statusEl.hidden = !o.status;
      legendEl.querySelector(".bf-lg-inhalt").innerHTML = o.legend || ""; legendEl.hidden = !o.legend;
      const d = statusEl.querySelector("details");
      if (d) d.open = statusOpen;
    }
    return {
      element: box, svg, world, show, hide, head, size, setMode, mode: () => mode, steps, scrollTo, bodyWidth, colWidth: () => clampW(colW), wheel,
      maximized: () => box.classList.contains("bf-maximiert"),
      shown: () => !box.hidden,
      setT: (t) => { T = { k: t.k, x: t.x, y: t.y }; applyT(); }, extent: (o) => { ext = o ? { w: o.w, h: o.h, min: o.min } : null; },
      T: () => Object.assign({}, T),
      moved: () => dragMoved,
      // the box of the window on the screen (tests)
      rect: () => (box.hidden ? null : box.getBoundingClientRect()),
    };
  } };
})();
