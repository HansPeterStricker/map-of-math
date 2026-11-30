// Sizes of the picture of areas.html and of its legend, kept between two changes of size (todo B168; plan
// reports/B168 2026-11-10 Zoomen und Namen beschleunigen/plan.md, task 2).
//
// Reading svg.clientWidth, svg.clientHeight or the width of the legend right after a write (view box, CSS variables,
// transforms) makes the browser compute style and layout of the whole picture at once; in a step of zooming that happened four
// to nine times, about 40 ms each. Here each size is read only once after an invalidation.
//
// window.AREA_SIZES.create(svg) → { width(), height(), legendWidth(L), invalidate() }
//   width(), height()   svg.clientWidth, svg.clientHeight (read at the first call after an invalidation)
//   legendWidth(L)      L.offsetWidth of the legend L, kept in the same way; 0 for a hidden legend; the legend beside which
//                       the reference of the zoom leaves room (roomForLegend, todo B312*)
//   invalidate()        drops all values kept
// Invalidated by a ResizeObserver on the svg and on each legend asked for, by the event resize of the window and by explicit
// calls of everyone who writes the legend (area-legend.js, area-zoom.js): a ResizeObserver reports only in the next frame, so
// a change of the legend within the same task must invalidate itself. No MutationObserver (its callbacks come only after the
// running task).
(function () {
  "use strict";
  function create(svg) {
    let w = null, h = null;
    const legends = new Map();
    const invalidate = () => { w = null; h = null; legends.clear(); };
    window.addEventListener("resize", invalidate);
    const RO = typeof ResizeObserver !== "undefined" ? new ResizeObserver(invalidate) : null;
    const watched = new WeakSet();
    const watch = (e) => { if (RO && e && !watched.has(e)) { watched.add(e); RO.observe(e); } };
    watch(svg);
    const read = () => { if (w == null) { w = svg.clientWidth; h = svg.clientHeight; } };
    return {
      width() { read(); return w; },
      height() { read(); return h; },
      legendWidth(L) {
        if (!L) return 0;
        watch(L);
        if (!legends.has(L)) legends.set(L, L.hidden ? 0 : L.offsetWidth);
        return legends.get(L);
      },
      invalidate,
    };
  }
  window.AREA_SIZES = { create };
})();
