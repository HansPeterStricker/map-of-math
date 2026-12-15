// The timeline of areas.html (todo B470; user, 17 November 2026: "Schieberegler am unteren Bildschirmrand, mit dem man die Zeit
// von rechts nach links zurücklaufen lassen kann und jeweils nur die Knoten angezeigt werden, die vor der jeweiligen Zeit
// bekannt waren"; "Abspielen als Animation: JA"; plan reports/B470 2026-11-17 Zeitleiste/plan.md, task 3). A field over the
// whole width of the picture, 12 px from its lower, left and right border, 48 px high: the button ▶ / ❚❚ at the left, the
// track with two handles and the labels of the scale below it, the year of each handle above it, a × at the right end (hides
// the timeline, as a second click on "Timeline"). The button "Timeline" in row 2 of the toolbar, before "Explore", shows and
// hides it. No chip (user, 17 November 2026: "FILTER HABEN keinen Chip").
//   Two handles (todo B679; user, 24 November 2026: "2 Timeslider, nur für Zeitintervalle, nur der erste läuft"): the handle
//          "until" (the first, the slider of B470) and the handle "from", the start of the interval; shown are the nodes with an
//          event in [from, until] (AREA_TIMELINE_RULES.inInterval). "from" at the left end (2000 BC) is null: everything as
//          with one slider, no from= in the address. ▶ moves only "until"; "from" stays. The handles do not cross: "until" stops
//          at "from", "from" at "until". Both are drawn by drawHandle (one drawer, R3); the band between them marks the interval.
//          Where the two handles lie on each other, "until" takes the mouse, unless it stands at the right end.
//   State of the page: only Z.facets.until and Z.facets.from (the facets "until" and "from" of area-filters.js; both null while
//          the timeline is hidden), changed only by setFacet of the root and by fromAddress; the address &from=<year>&until=<year>
//          follows them. The rules (scale, known by, interval, events) are area-timeline-rules.js.
//   State here, of the operation only: playing, raf, last (the years this module set last, per facet), lastDraw, minGap, draws,
//          events, timer (a year of a handle waiting for the next allowed drawing).
//   Drawing while the time runs or a handle is dragged: the handle and its year move in every frame; the facet is set only
//          when an event (TLR.events) lies between the year set last and the new one, at most every minGap ms (max(250 ms,
//          2 × the duration of the last drawing, 2 × the time until the browser showed it)). The time until the picture is
//          shown (from the setting to the second animation frame after it) counts the painting and the work of the graphics
//          process, which the duration of the script does not: in a real window the run otherwise set years faster than the
//          browser could paint them, the work piled up and went on after the tab was closed (todo B1157; user, 11 December
//          2026: "Timeline Lauf bleibt bei 2007 stecken, Lüfter läuft laut", "ab 2010 geht der Lüfter an"). The whole run takes 40 s, even in the place of the slider.
//   In Circle and Matrix the timeline has no effect: field and buttons greyed (class pt-gesperrt); its ×
//          acts there as everywhere. A change of until or from from outside (Back, address) stops the animation.
//   deps: Z, setFacet(key, value) of the root; layoutIsMap.
//   api: sync() (after every drawing of the toolbar and after a change of the address), toggle(), play(), pause(), focus(),
//        stop(). Test interface: window.AREA_TIMELINE_STATE = { playing, until, from, draws, minGap, shownMs }.
// Loaded after area-explore.js and before area-zoom.js, which creates it.
(function () {
  "use strict";
  const RUN_MS = 40000, MIN_GAP = 250, H = "56px", THUMB = 14, LABEL_GAP = 6;
  // the sign of the button "Timeline" in the form of TOOLBAR_ICONS (area-filters.js): 16 px, line width 1.4, currentColor; below
  // 1400 px the buttons show only their sign
  const CLOCK = '<svg class="leisten-symbol uhr" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6.2"/><path d="M8 4.6V8l2.4 1.6"/></svg>';
  window.AREA_TIMELINE = { create(deps) {
    const { Z, setFacet, layoutIsMap } = (window.AREA_DEPS || ((d) => d))(deps, "area-timeline.js");
    const TLR = window.AREA_TIMELINE_RULES, DATING = window.DATING;
    let playing = false, raf = 0, lastDraw = 0, minGap = MIN_GAP, shownMs = 0, draws = 0, events = null, timer = 0, labelW = 0;
    const last = { until: Z.facets.until, from: Z.facets.from };
    const until = () => Z.facets.until, from = () => Z.facets.from;
    // the events of all data loaded (once, at the first use)
    function eventList() {
      if (events) return events;
      // through area-data.js, the one access to the data (todo B547*, rule of B295)
      const AD = window.AREA_DATA.get(), all = [];
      AD.areas().forEach((a) => [["concepts", "concepts"], ["theorems", "theorems"], ["methods", "methods"], ["theories", "theories"]].forEach(([f, g]) => {
        const d = AD.data(a, f);
        if (d && Array.isArray(d[g])) d[g].forEach((e) => all.push(e));
      }));
      events = TLR.events(all);
      return events;
    }
    // ------------------------------------------------------------ the field
    let field = null;
    function build() {
      const graph = document.querySelector(".graph");
      if (!graph) return null;
      field = document.createElement("div");
      field.className = "zeitleiste";
      field.hidden = true;
      // "until" first: it is the slider of B470 (.zl-regler, .zl-jahr), "from" after it, so that its handle lies above
      field.innerHTML = `<button class="zl-play">▶</button>` +
        `<div class="zl-spur"><span class="zl-jahr" data-end="until"></span><span class="zl-jahr zl-jahr-ab" data-end="from"></span><div class="zl-schiene"></div><div class="zl-band"></div>` +
        `<input type="range" class="zl-regler" data-end="until" min="0" max="1000" step="1" aria-label="Year of the timeline: until">` +
        `<input type="range" class="zl-regler zl-ab" data-end="from" min="0" max="1000" step="1" aria-label="Year of the timeline: from" title="Start of the interval; at the left end: from the beginning">` +
        `<div class="zl-marken"></div></div>` +
        `<button class="zl-zu zu-knopf">×</button>`;
      graph.appendChild(field);
      field.querySelector(".zl-play").addEventListener("click", () => (playing ? pause() : play()));
      field.querySelector(".zl-zu").addEventListener("click", () => hide());
      ["until", "from"].forEach((end) => {
        const range = handle(end);
        range.addEventListener("input", () => { pause(); const y = yearOf(end); drawHandles(end === "until" ? y : shown("until"), end === "from" ? y : shown("from")); want(end, y, false); });
        range.addEventListener("change", () => { const y = yearOf(end); drawHandles(end === "until" ? y : shown("until"), end === "from" ? y : shown("from")); want(end, y, true); });
      });
      return field;
    }
    const part = (sel) => field && field.querySelector(sel);
    const handle = (end) => part(`.zl-regler[data-end="${end}"]`);
    // the year a handle shows: "until" a year, "from" null at the left end
    const shown = (end) => { const r = handle(end); return r ? posYear(end, r.value / 1000) : end === "until" ? until() : from(); };
    const posYear = (end, p) => (end === "from" ? TLR.normFrom(TLR.fromPos(p)) : TLR.fromPos(p));
    // the year of a handle after an input, kept on its side of the other handle (the handles do not cross)
    function yearOf(end) {
      const r = handle(end), y = posYear(end, r.value / 1000);
      if (end === "until") { const f = shown("from"); return f != null && y < f ? f : y; }
      const u = shown("until");
      return y != null && u != null && y > u ? u : y;
    }
    // the one drawer of both handles (R3): the place of the handle (unless it has the focus and is being dragged) and its year
    function drawHandle(end, y) {
      const r = handle(end), j = part(`.zl-jahr[data-end="${end}"]`);
      if (!r || !j) return;
      const p = y == null ? 0 : TLR.toPos(y);
      // while it is dragged only when it was held back at the other handle (yearOf), so that the thumb does not jitter
      if (document.activeElement !== r || posYear(end, r.value / 1000) !== y) r.value = String(Math.round(p * 1000));
      j.hidden = y == null;
      j.textContent = y == null ? "" : DATING.format(y);
      j.style.left = `calc(${THUMB / 2}px + ${p} * (100% - ${THUMB}px))`;
      j.dataset.pos = String(p);
    }
    // both handles, the band between them, and the two years: when they would overlap, the year of "until" shows the interval
    // "from – until" between the two handles and that of "from" is hidden
    function drawHandles(u, f) {
      if (u == null) return;
      drawHandle("until", u);
      drawHandle("from", f);
      const band = part(".zl-band"), pu = TLR.toPos(u), pf = f == null ? 0 : TLR.toPos(f);
      if (band) { band.style.left = `calc(${THUMB / 2}px + ${pf} * (100% - ${THUMB}px))`; band.style.width = `calc(${pu - pf} * (100% - ${THUMB}px))`; }
      const ju = part('.zl-jahr[data-end="until"]'), jf = part('.zl-jahr[data-end="from"]'), spur = part(".zl-spur");
      if (!ju || !jf || !spur) return;
      const w = spur.clientWidth - THUMB;
      let joined = false;
      if (f != null && w > 0) {
        const xu = THUMB / 2 + pu * w, xf = THUMB / 2 + pf * w;
        joined = xf + jf.offsetWidth / 2 + LABEL_GAP > xu - ju.offsetWidth / 2;
      }
      if (joined) {
        jf.hidden = true;
        ju.textContent = DATING.format(f) + " – " + DATING.format(u);
        ju.style.left = `calc(${THUMB / 2}px + ${(pu + pf) / 2} * (100% - ${THUMB}px))`;
      }
      // the handle "from" takes the mouse unless it lies on "until" and "until" can still move to the right
      const onTop = Math.abs(pu - pf) * Math.max(w, 1) < THUMB;
      field.classList.toggle("zl-bis-oben", onTop && pu < 1);
    }
    function drawLabels() {
      const box = part(".zl-marken"), r = handle("until");
      if (!box || !r) return;
      const w = r.clientWidth - THUMB;
      if (w <= 0 || Math.abs(w - labelW) < 1) return;
      labelW = w;
      box.innerHTML = TLR.labels(w).map((L) => `<span style="left: calc(${THUMB / 2}px + ${L.pos} * (100% - ${THUMB}px))">${DATING.format(L.year)}</span>`).join("");
    }
    // ------------------------------------------------------------ setting the facets
    // the one place where this module sets a facet ("until" or "from"); with the time it took (minGap)
    function set(end, y) {
      clearTimeout(timer); timer = 0;
      last[end] = y;
      const t0 = performance.now();
      setFacet(end, y);
      const dt = performance.now() - t0;
      lastDraw = performance.now();
      minGap = Math.max(MIN_GAP, 2 * dt);
      draws++;
      // the time until the browser showed the new picture (todo B1157); a later setting measures anew
      const n = draws;
      requestAnimationFrame(() => requestAnimationFrame(() => { if (n !== draws) return; shownMs = performance.now() - t0; minGap = Math.max(minGap, 2 * shownMs); }));
      sync();
    }
    // whether a year of a handle changes the nodes shown: "until" counts the events in (a, b], "from" those in [a, b)
    function changes(end, a, b) {
      if (end === "until") return TLR.changes(eventList(), a, b);
      const lo = a == null ? TLR.MIN : a, hi = b == null ? TLR.MIN : b;
      return TLR.changes(eventList(), lo - 1, hi - 1);
    }
    // a year of a handle or of the animation: set at once when it changes the nodes shown and the last drawing is far enough
    // back; else, while dragging, the latest year waits for the next allowed moment. final: the end of a drag, always set
    function want(end, y, final) {
      if (final) { if (y !== last[end]) set(end, y); return; }
      if (!changes(end, last[end], y)) return;
      const wait = lastDraw + minGap - performance.now();
      if (wait <= 0) { set(end, y); return; }
      if (!playing) { clearTimeout(timer); timer = setTimeout(() => set(end, handle(end) ? yearOf(end) : y), wait); }
    }
    // ------------------------------------------------------------ the animation
    function play() {
      if (playing || blocked()) return;
      // the first year one step of the slider further, set at once: the click is the input of the user, so this change of the
      // address is the one entry of the history for "↶ Back" (UNDO.decide); the following years replace it. Only "until"
      // runs; it starts at "from" when it stands at the right end (todo B679)
      const u = until(), f = from(), lo = f == null ? 0 : TLR.toPos(f);
      const start = u == null || u >= TLR.now() ? lo : Math.max(lo, TLR.toPos(u)), y1 = TLR.fromPos(start + 0.001), p0 = TLR.toPos(y1), t0 = performance.now();
      playing = true;
      set("until", y1);
      const step = () => {
        if (!playing) return;
        // until or from changed from outside (Back, the address): stop
        if (until() !== last.until || from() !== last.from) { stop(); sync(); return; }
        const p = Math.min(1, p0 + (performance.now() - t0) / RUN_MS), y = TLR.fromPos(p);
        drawHandles(y, from());
        if (p >= 1) { playing = false; set("until", TLR.now()); return; }
        want("until", y, false);
        raf = requestAnimationFrame(step);
      };
      syncPlay();
      raf = requestAnimationFrame(step);
    }
    function pause() {
      if (!playing) return;
      playing = false; cancelAnimationFrame(raf); raf = 0;
      // the year reached stays
      const y = handle("until") ? yearOf("until") : null;
      if (y != null && y !== last.until) set("until", y); else syncPlay();
    }
    const stop = () => { playing = false; cancelAnimationFrame(raf); raf = 0; clearTimeout(timer); timer = 0; syncPlay(); };
    function syncPlay() {
      const b = part(".zl-play");
      if (!b) return;
      b.textContent = playing ? "❚❚" : "▶";
      b.classList.toggle("an", playing);
    }
    // ------------------------------------------------------------ showing and hiding
    // both handles go; one input of the user, so one entry of the history (UNDO.decide)
    function hide() { stop(); last.from = null; last.until = null; setFacet("from", null); setFacet("until", null); sync(); }
    // switched on, the slider starts at the left end, 2000 BC, shortly before the earliest node (TLR.MIN; user, 23 November 2026:
    // "Timeline setzt Slider auf 2.000 BC bzw. auf die Zeit 1 Jahr vor der ersten Entität"); "from" at the left end as well
    function toggle() { if (until() !== null) hide(); else { last.until = TLR.MIN; last.from = null; setFacet("from", null); setFacet("until", TLR.MIN); sync(); } }
    const blocked = () => !layoutIsMap();
    const focus = () => { const r = handle("until"); if (r && !r.disabled) r.focus(); };
    function syncButton(on, off) {
      const fw = document.querySelector("header.leiste .filter-wahl");
      let b = document.getElementById("c-timeline");
      if (!b && fw) {
        b = document.createElement("button");
        b.id = "c-timeline"; b.className = "typ-knopf timeline-knopf"; b.innerHTML = '<span class="knopf-text">Timeline</span>' + CLOCK;
        b.addEventListener("click", () => toggle());
      }
      if (!b || !fw) return;
      const ex = document.getElementById("c-explore"), before = ex && ex.parentElement === fw ? ex : fw.firstChild;
      if (b.parentElement !== fw || b.nextSibling !== before) fw.insertBefore(b, before);
      b.disabled = off; b.classList.toggle("an", on && !off);
    }
    function sync() {
      const u = until(), on = u !== null, off = blocked();
      // a change from outside (Back, the address): the animation stops
      if (u !== last.until || from() !== last.from) { stop(); last.until = u; last.from = from(); }
      syncButton(on, off);
      if (!field && on) build();
      // while the timeline is shown, the names of the areas are out (todo B1328; user, 15 December 2026: "Für die Timeline die
      // Area-Namen ausblenden"); the setting "Show names" stays as it is
      const map = document.querySelector(".area-graph");
      if (map) map.classList.toggle("zeitleiste-an", on);
      const root = document.documentElement.style;
      if (on) { if (root.getPropertyValue("--zl-h") !== H) root.setProperty("--zl-h", H); }
      else if (root.getPropertyValue("--zl-h")) root.removeProperty("--zl-h");
      if (!field) return;
      field.hidden = !on;
      if (!on) return;
      field.classList.toggle("pt-gesperrt", off);
      part(".zl-play").disabled = off; handle("until").disabled = off; handle("from").disabled = off;
      drawLabels();
      if (!playing) drawHandles(u, from());
      syncPlay();
    }
    // Back and a new address change until after the toolbar was drawn: sync once more after them
    const later = () => requestAnimationFrame(() => sync());
    window.addEventListener("popstate", () => { stop(); later(); });
    window.addEventListener("hashchange", later);
    window.addEventListener("resize", () => { labelW = 0; if (field && !field.hidden) { drawLabels(); if (!playing) drawHandles(until(), from()); } });
    window.AREA_TIMELINE_STATE = {
      get playing() { return playing; }, get until() { return until(); }, get from() { return from(); }, get draws() { return draws; }, get minGap() { return minGap; }, get shownMs() { return shownMs; },
    };
    return { sync, toggle, play, pause, focus, stop };
  } };
})();
