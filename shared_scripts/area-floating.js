// The common behaviour of the floating windows over the map of areas.html (todo B647.4, task 6; plan reports/B647 2026-11-23
// Statusbox/plan.md, E7): the window of the proof graph (area-proof-window.js) and the comparison window
// (area-compare-window.js) share it (R3, R6).
//   - The events of the window do not reach the map (as at the small world map). This holds also for the click that the browser
//     sends to the common ancestor when a press inside the window ends outside it (selecting text of the head and releasing
//     over the map; todo B978: the page was reset): such a click is stopped in the capture phase.
//   - A pointer down on the window lays it on top (class vorn); a pointer down on another floating card (schwebe-karte) takes
//     the class away again.
//   - The window moves by its head with the mouse and stays inside the picture of the host (clamp); a pointer down on an
//     element matching skip (buttons, links, by default) does not move it.
//   - A press on text of a head does not move the window: the text can be selected and copied (todo B965; user, 5 December 2026:
//     „Kann man es nicht so einrichten, dass der Verschieben-Modus nur scharf geschaltet ist, wenn sich die Maus nicht über Text
//     befindet?“). overText(ev) decides it for every head of the page, also for the cards of area-graph.js (R3); over text the
//     head shows the text cursor (class ueber-text, set on pointer move for the heads of HEADS).
//   window.AREA_FLOATING.overText(ev) -> true when the pointer of ev lies on the glyphs of a text node (not on white space)
//   window.AREA_FLOATING.attach({ box, head, host, skip?, locked?, fitHeight? }) -> { place(p?), clamp() }; locked() true: the head does not
//   move the window (the maximized proof window, todo B559.23)
//     place(p) sets the place { x, y } in the host (without p it only returns it; null before the first placing), clamp()
//     keeps it inside the picture and writes it to the element.
// Loaded before area-proof-window.js.
(function () {
  "use strict";
  // the heads by which a window or card moves (area-graph.js: DRAG_CARDS; this file: attach)
  // and the picture of the proof window, whose cards carry text (B965, comment of the user of 5 December 2026)
  const HEADS = ".ik-kopf, .lg-kopf, .ex-kopf, .pkopf, .bf-kopf, .vf-kopf, .lf-kopf, .pf-kopf, .lp-kopf, .ab-kopf, .schwebe-kopf, .beweis-fenster svg.tz-overlay";
  function overText(ev) {
    // the text of a control (button, link, switch, tab) is no text to select: it keeps its pointing finger (S407); a tab of the
    // info card as a whole, not only its symbol (user, 14 December 2026: "Tabs auf Info-Karte sollen komplett auf mouseover
    // reagieren (Mauszeiger) nicht nur das Symbol")
    if (ev.target && ev.target.closest && ev.target.closest("button, a, label, input, select, summary, [role=tab]")) return false;
    const x = ev.clientX, y = ev.clientY;
    let node = null;
    if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); node = p && p.offsetNode; }
    else if (document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(x, y); node = r && r.startContainer; }
    if (!node || node.nodeType !== 3 || !node.textContent.trim()) return false;
    const range = document.createRange();
    range.selectNodeContents(node);
    return [...range.getClientRects()].some((b) => x >= b.left && x <= b.right && y >= b.top && y <= b.bottom);
  }
  document.addEventListener("pointermove", (ev) => {
    const h = ev.target && ev.target.closest && ev.target.closest(HEADS);
    if (h) h.classList.toggle("ueber-text", overText(ev));
  }, true);
  window.AREA_FLOATING = { overText, attach(o) {
    const { box, head, host } = o, skip = o.skip || "button, a, label, input";
    let place = null, move = null;
    // ---- the events do not reach the map; the window lies on top after a pointer down on it, below a card touched after it
    ["pointerdown", "wheel", "click", "dblclick", "contextmenu", "mousedown"].forEach((t) => box.addEventListener(t, (ev) => ev.stopPropagation()));
    let pressedInside = false;
    document.addEventListener("pointerdown", (ev) => {
      const t = ev.target;
      pressedInside = box.contains(t);
      if (pressedInside) box.classList.add("vorn"); else if (t && t.closest && t.closest(".schwebe-karte")) box.classList.remove("vorn");
    }, true);
    // a press inside the window released outside it: its click belongs to the window, not to the map (todo B978)
    document.addEventListener("click", (ev) => {
      if (pressedInside && !box.contains(ev.target)) { ev.stopPropagation(); ev.preventDefault(); }
      pressedInside = false;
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
      if (ev.button !== 0 || !place || ev.target.closest(skip) || (o.locked && o.locked()) || overText(ev)) return;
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
