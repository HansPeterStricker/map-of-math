// The comparison window beside the window of the proof graph on the page areas.html (todo B647.4, task 8; plan
// reports/B647 2026-11-23 Statusbox/plan.md, E6 and E7). Only the element and its handling: area-tree-view.js draws it from
// state.proofWindow.compare and gives its content (PROOF_COMPARE.tableHtml).
//   - div.vergleich-fenster.schwebe-karte in the parent of the map: a head ("Comparison", below it in grey the lines given by
//     show(o), ×) and a body that scrolls.
//   - Moving by the head, keeping inside the picture, lying on top after a pointer down and keeping its events from the map are
//     the code of area-floating.js, shared with the window of the proof graph.
//   - Place and size belong to this module, not to the address: at the first opening right of the proof window when at least
//     420 px are free there, else left of it, else 40 px shifted over it (below its head, so that its × stays free); at most
//     640 × 560 px. Its size changes at the lower right corner (CSS resize).
//   - Its × calls onClose; it changes no state itself.
//   window.AREA_COMPARE_WINDOW.create({ host, onClose }) -> { element, show(o), hide(), shown(), rect() }
//     o = { title (HTML), sub (HTML), html (HTML of the body), beside (the rectangle of the proof window on the screen) }
// Loaded after area-floating.js and before area-proof-window.js.
(function () {
  "use strict";
  const MAX_W = 640, MAX_H = 560, MIN_W = 420, GAP = 12, SHIFT = 40;
  window.AREA_COMPARE_WINDOW = { create(deps) {
    const { host } = deps;
    const box = document.createElement("div");
    box.className = "vergleich-fenster schwebe-karte";
    box.hidden = true;
    box.innerHTML = `<div class="vf-kopf schwebe-kopf"><div class="vf-titel"><h3>Comparison</h3><div class="vf-unter"></div></div>` +
      `<button type="button" class="vf-zu zu-knopf">×</button></div><div class="vf-koerper"></div>`;
    host.appendChild(box);
    const headEl = box.querySelector(".vf-kopf"), body = box.querySelector(".vf-koerper");
    const FL = window.AREA_FLOATING.attach({ box, head: headEl, host });
    box.addEventListener("click", (ev) => { if (ev.target.closest(".vf-zu")) deps.onClose(); });
    // the first place: beside the proof window (E7)
    function firstPlace(beside) {
      const hr = host.getBoundingClientRect(), W = hr.width, H = hr.height;
      const h = Math.min(MAX_H, H - 2 * GAP);
      let x, y, w;
      if (!beside) { w = Math.min(MAX_W, W - 2 * GAP); x = W - w - GAP; y = GAP; }
      else {
        const left = beside.left - hr.left, right = beside.right - hr.left, top = beside.top - hr.top;
        const freeRight = W - right - 2 * GAP, freeLeft = left - 2 * GAP;
        if (freeRight >= MIN_W) { w = Math.min(MAX_W, freeRight); x = right + GAP; y = top; }
        else if (freeLeft >= MIN_W) { w = Math.min(MAX_W, freeLeft); x = left - GAP - w; y = top; }
        else { w = Math.min(MAX_W, W - 2 * GAP); x = Math.min(left + SHIFT, W - w - GAP); y = top + SHIFT; }
      }
      box.style.width = Math.round(w) + "px";
      box.style.height = Math.round(Math.max(200, Math.min(h, H - y - GAP))) + "px";
      FL.place({ x, y });
    }
    function show(o) {
      const was = box.hidden;
      box.querySelector(".vf-titel h3").innerHTML = o.title || "Comparison";
      box.querySelector(".vf-unter").innerHTML = o.sub || "";
      body.innerHTML = o.html || "";
      if (!FL.place()) firstPlace(o.beside || null);
      box.hidden = false;
      if (was) { box.classList.add("vorn"); body.scrollTop = 0; }
      FL.clamp();
    }
    function hide() { box.hidden = true; body.innerHTML = ""; }
    return { element: box, show, hide, shown: () => !box.hidden, rect: () => (box.hidden ? null : box.getBoundingClientRect()) };
  } };
})();
