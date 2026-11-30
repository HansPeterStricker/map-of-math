// The one drawer of the progress wheel (todo B687; user, 24 November 2026: "Große Graphen dürfen brauchen, dann aber
// rotierendes Fortschrittsrad mit Fortschrittsanzeige? Übrigens auch beim Laden der Weltkarte!!"). Used by the start of the
// page areas.html (the inline scripts there: "Loading data", "Laying out the map") and by the window of the proof graph
// (area-proof-window.js, wheel(o), while PROOF_GRAPH_LAYOUT.layoutAsync arranges a large graph).
//   - A card in the middle of its host (the host must be positioned): a ring that turns all the time (an HTML element turned by
//     a CSS animation of transform, so that it keeps turning while a long script holds the page), the share done as an arc
//     on the ring with the per cent in its middle, beside it the title and below it in grey the phase. Without a share (null)
//     the ring only turns and the per cent is left out.
//   - It takes no events (pointer-events: none) and changes nothing but its own element. The styles: area-graph.css,
//     section "progress wheel".
//   window.PROGRESS_WHEEL.create(host, o) -> { element, set(o), remove() }
//     o: { title, phase, fraction }: title and phase are plain text (written with a capital first letter), fraction a number
//     from 0 to 1 or null; set(o) changes only the fields given.
// Classic script, loaded in the head of areas.html (before the data, so that the start of the page can show it).
(function () {
  "use strict";
  const R = 17, C = 2 * Math.PI * R;
  const cap = (s) => { s = String(s == null ? "" : s); return s ? s[0].toUpperCase() + s.slice(1) : s; };
  function create(host, o) {
    const box = document.createElement("div");
    box.className = "progress-wheel";
    box.setAttribute("role", "status");
    box.setAttribute("aria-live", "polite");
    box.innerHTML = `<div class="pw-rad"><svg viewBox="0 0 44 44" aria-hidden="true"><circle class="pw-spur" cx="22" cy="22" r="${R}"></circle>` +
      `<circle class="pw-anteil" cx="22" cy="22" r="${R}" transform="rotate(-90 22 22)" stroke-dasharray="0 ${C.toFixed(2)}"></circle></svg>` +
      `<div class="pw-dreh"></div><div class="pw-zahl"></div></div><div class="pw-text"><div class="pw-titel"></div><div class="pw-phase"></div></div>`;
    const arc = box.querySelector(".pw-anteil"), num = box.querySelector(".pw-zahl"), title = box.querySelector(".pw-titel"), phase = box.querySelector(".pw-phase");
    const now = { title: "", phase: "", fraction: null };
    function set(p) {
      p = p || {};
      if ("title" in p) now.title = cap(p.title);
      if ("phase" in p) now.phase = cap(p.phase);
      if ("fraction" in p) now.fraction = p.fraction == null || !isFinite(p.fraction) ? null : Math.max(0, Math.min(1, p.fraction));
      title.textContent = now.title;
      phase.textContent = now.phase;
      phase.hidden = !now.phase;
      const f = now.fraction;
      arc.setAttribute("stroke-dasharray", `${(f == null ? 0 : f * C).toFixed(2)} ${C.toFixed(2)}`);
      num.textContent = f == null ? "" : Math.floor(f * 100) + " %";
    }
    set(o);
    host.appendChild(box);
    return { element: box, set, remove: () => box.remove() };
  }
  window.PROGRESS_WHEEL = { create };
})();
