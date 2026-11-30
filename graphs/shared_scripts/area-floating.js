// The common behaviour of the floating windows over the map of areas.html (todo B647.4, task 6; plan reports/B647 2026-11-23
// Statusbox/plan.md, E7): the window of the proof graph (area-proof-window.js) and the comparison window
// (area-compare-window.js) share it (R3, R6).
//   - The events of the window do not reach the map (as at the small world map).
//   - A pointer down on the window lays it on top (class vorn); a pointer down on another floating card (schwebe-karte) takes
//     the class away again.
//   - The window moves by its head with the mouse and stays inside the picture of the host (clamp); a pointer down on an
//     element matching skip (buttons, links, by default) does not move it.
//   window.AREA_FLOATING.attach({ box, head, host, skip?, locked?, fitHeight? }) -> { place(p?), clamp() }; locked() true: the head does not
//   move the window (the maximized proof window, todo B559.23)
//     place(p) sets the place { x, y } in the host (without p it only returns it; null before the first placing), clamp()
//     keeps it inside the picture and writes it to the element.
// Loaded before area-proof-window.js.
(function () {
  "use strict";
  window.AREA_FLOATING = { attach(o) {
    const { box, head, host } = o, skip = o.skip || "button, a";
    let place = null, move = null;
    // ---- the events do not reach the map; the window lies on top after a pointer down on it, below a card touched after it
    ["pointerdown", "wheel", "click", "dblclick", "contextmenu", "mousedown"].forEach((t) => box.addEventListener(t, (ev) => ev.stopPropagation()));
    document.addEventListener("pointerdown", (ev) => {
      const t = ev.target;
      if (box.contains(t)) box.classList.add("vorn"); else if (t && t.closest && t.closest(".schwebe-karte")) box.classList.remove("vorn");
    }, true);
    // ---- moving the window by its head, inside the picture
    function clamp() {
      // a locked window (maximized) keeps its place for later: its width now would push it to the left edge
      if (!place || (o.locked && o.locked())) return;
      const W = host.clientWidth, H = host.clientHeight, w = box.offsetWidth;
      place.x = Math.max(0, Math.min(place.x, W - Math.min(w, W)));
      place.y = Math.max(0, Math.min(place.y, H - (o.fitHeight ? box.offsetHeight : 40)));
      box.style.left = Math.round(place.x) + "px"; box.style.top = Math.round(place.y) + "px";
    }
    head.addEventListener("pointerdown", (ev) => {
      if (ev.button !== 0 || !place || ev.target.closest(skip) || (o.locked && o.locked())) return;
      move = { x: ev.clientX, y: ev.clientY, px: place.x, py: place.y };
      head.setPointerCapture(ev.pointerId);
      ev.preventDefault();
    });
    head.addEventListener("pointermove", (ev) => { if (!move) return; place.x = move.px + ev.clientX - move.x; place.y = move.py + ev.clientY - move.y; clamp(); });
    head.addEventListener("lostpointercapture", () => { move = null; });
    window.addEventListener("resize", () => { if (!box.hidden) clamp(); });
    return {
      place: (p) => { if (p) place = { x: p.x, y: p.y }; return place; },
      clamp,
    };
  } };
})();
