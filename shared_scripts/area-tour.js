// The paths of areas.html (todo B994.3; report reports/B994 2026-12-07 Pfade vom Einstieg/brainstorming.md, section 2 and V1;
// specification of the tours reports/2026-11-10 Explore Kollektionen/spec.md, 1.6 and 3; glossary "Pfad", "Station", "Stufe").
// A path is an entry of the kind "tour" of collections.js with its stops; each stop is a state of the page written as an object
// of address parameters. The page reaches a stop on the one path of every address (R1): go(n) sets the address of the stop
// with tour=<id>&stop=<n> as a new entry of the history, the hashchange reads it as any address (back and forward step through
// the stops), and fromAddress here reads tour= and stop= and draws the bar. The bar stands at the bottom of the picture: the
// title of the path and ×, a row with the level of every stop (the current one marked, a click goes there), the title and
// text of the stop, and ‹ › with "Stop n of N". Leaving the stop by a click on the map keeps the path in the address and the
// bar on the screen; × ends the path (the address loses tour= and stop=, the view stays). A path changes nothing the reader
// could not set by hand. Not done (spec 1.6): the declarative frame of a stop; a stop shows what its address shows.
//   State: TOUR = { id, stop } (stop from 0) or null; in the address tour=<id>&stop=<n> (n from 1).
//   Transitions: start(id), go(n), end().
//   window.AREA_TOUR.create({ host, writeHash, esc, richHtml, item(id) }) -> { start, go, end, hashOf, hashParts, fromAddress, state }
//   window.AREA_TOUR.stopHash(stop) the address of a stop without "#"; window.AREA_TOUR.LEVELS the levels a stop may name.
// Created by area-explore.js (which owns the entries of the panel "Explore"); loaded before it.
(function () {
  "use strict";
  const LEVELS = ["world map", "area", "node", "Lean", "proof graph", "section", "step", "list", "relation"];
  const stopHash = (stop) => Object.keys((stop && stop.state) || {}).map((k) => k + "=" + encodeURIComponent(String(stop.state[k]))).join("&");
  function create(deps) {
    const { host, writeHash, esc, richHtml, item } = deps;
    let TOUR = null, bar = null;
    const stopsOf = (id) => { const it = item(id); return it && it.kind === "tour" && Array.isArray(it.stops) ? it.stops : []; };
    // ------------------------------------------------------------ transitions
    // the address of stop n of the path id (the current path without id), else null; also the href of the card of the path in
    // the panel "Explore" (todo B996)
    function hashOf(n, id) {
      const tid = id || (TOUR && TOUR.id), S = stopsOf(tid);
      return S.length && n >= 0 && n < S.length ? "#" + stopHash(S[n]) + "&tour=" + encodeURIComponent(tid) + "&stop=" + (n + 1) : null;
    }
    function go(n, id) {
      const h = hashOf(n, id);
      if (h) location.hash = h;
    }
    function start(id) { go(0, id); }
    function end() { if (!TOUR) return; TOUR = null; render(); writeHash(); }
    // ------------------------------------------------------------ address
    const hashParts = () => (TOUR ? ["tour=" + encodeURIComponent(TOUR.id), "stop=" + (TOUR.stop + 1)] : []);
    function fromAddress(q) {
      const id = q.get("tour"), n = parseInt(q.get("stop") || "1", 10) - 1, S = id ? stopsOf(id) : [];
      TOUR = S.length ? { id, stop: Math.min(Math.max(Number.isFinite(n) ? n : 0, 0), S.length - 1) } : null;
      render();
    }
    // ------------------------------------------------------------ drawing (no side effects, R2)
    function render() {
      if (!TOUR) { if (bar) bar.hidden = true; return; }
      if (!bar) {
        bar = document.createElement("div"); // not aside: the general rule for aside in style.css (sticky, top 0, max-height) stretched the bar over the map (todo B1189)
        bar.className = "tour-leiste schwebe-karte";
        host.appendChild(bar);
        bar.addEventListener("click", onClick);
      }
      const it = item(TOUR.id), S = stopsOf(TOUR.id), s = S[TOUR.stop], n = TOUR.stop;
      bar.hidden = false;
      bar.innerHTML = `<div class="tl-kopf"><span class="tl-titel">${esc(it.title)}</span><button class="tl-zu zu-knopf">×</button></div>` +
        `<div class="tl-stufen">${S.map((x, i) => `<button class="tl-stufe${i === n ? " an" : ""}" data-stop="${i}" title="${esc(x.title)}">${esc(cap(x.level || ""))}</button>`).join('<span class="tl-pfeil">›</span>')}</div>` +
        `<div class="tl-station">${richHtml(s.title)}</div><div class="tl-text">${richHtml(s.text || "")}</div>` +
        `<div class="tl-nav"><button class="tl-zurueck" data-stop="${n - 1}"${n > 0 ? "" : " disabled"}>‹ Previous</button>` +
        `<span class="tl-zahl">Stop ${n + 1} of ${S.length}</span>` +
        `<button class="tl-weiter" data-stop="${n + 1}"${n < S.length - 1 ? "" : " disabled"}>Next ›</button></div>`;
    }
    const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
    function onClick(ev) {
      if (ev.target.closest(".tl-zu")) { end(); return; }
      const b = ev.target.closest("[data-stop]");
      if (b && !b.disabled) go(+b.dataset.stop);
    }
    return { start, go, end, hashOf, hashParts, fromAddress, state: () => (TOUR ? { id: TOUR.id, stop: TOUR.stop } : null) };
  }
  window.AREA_TOUR = { LEVELS, stopHash, create };
})();
