// Toolbar of graphs/areas.html, part "mapInput" (todo B150, 9 November 2026: taken out of area-graph.js and area-zoom.js; todo
// B341, finding M2 of the review B295: area-toolbar.js split at its six factories into one file each, the text of the
// factories unchanged). The input listener of the toolbar for the map: the sliders act while they are dragged.
// Interface: window.AREA_TOOLBAR.mapInput(deps); deps is a plain object without getters (todo B164), read once at the start
// through AREA_DEPS, which names a member without a value. The factory runs at the place where its code stood before, so
// that the order of the listeners and of the first drawings is unchanged.
//   called from area-graph.js
//   deps: controls, applyDisplay (of the part "map"), state
//   returns: nothing (only a listener)
// Loaded after area-toolbar-common.js (window.AREA_TOOLBAR and the names shared by the parts) and before area-zoom.js and
// area-graph.js, which call the factory (list extra of tests/make-overview.js).
(function () {
  "use strict";
  const { RULES } = window.AREA_TOOLBAR.common;
// ---- mapInput: input listener of the toolbar (map): the sliders act while they are dragged (user, 7 November 2026)
function mapInput(deps) {
  const { controls, applyDisplay, state } = (window.AREA_DEPS || ((d) => d))(deps, "area-toolbar-map-input.js");
  let gapFrame = 0;
  // a click on the free part of the track of "Node size" or "Font size" moves the value only one small step towards the
  // click, not to the place of the click; a press on the thumb drags as usual (todo B1366; user, 17 December 2026:
  // "Klick auf den freien Teil soll nur um 0.1 oder 0.2 pt erhöhen")
  const CLICK_STEP = { "c-size-all": 0.2, "c-fontsize": 0.1 };
  controls.addEventListener("pointerdown", (ev) => {
    const t = ev.target, step = CLICK_STEP[t.id];
    if (!step || ev.button !== 0) return;
    const r = t.getBoundingClientRect(), min = +t.min, max = +t.max, v = +t.value, thumb = 16;
    const x = r.left + thumb / 2 + ((v - min) / (max - min)) * (r.width - thumb);
    if (Math.abs(ev.clientX - x) <= thumb / 2 + 2) return;
    ev.preventDefault();
    const next = Math.min(max, Math.max(min, Math.round((v + (ev.clientX > x ? step : -step)) * 10) / 10));
    if (next === v) return;
    t.value = String(next);
    t.dispatchEvent(new Event("input", { bubbles: true }));
    t.dispatchEvent(new Event("change", { bubbles: true }));
  });
  // "Node size" and "Font size" kept in the browser across sessions (todo B1395): at the end of each change of a slider;
  // the small button beside them sets both to 1 through the paths of the sliders themselves
  const syncReset = () => { const b = document.getElementById("c-sizes-reset"); if (b) b.disabled = state.scale === 1 && state.fontSize === 1; };
  controls.addEventListener("change", (ev) => {
    if (ev.target.id !== "c-size-all" && ev.target.id !== "c-fontsize") return;
    RULES.keepSizes(state);
    syncReset();
  });
  controls.addEventListener("click", (ev) => {
    if (!ev.target.closest("#c-sizes-reset")) return;
    for (const id of ["c-size-all", "c-fontsize"]) {
      const t = document.getElementById(id);
      if (!t || +t.value === 1) continue;
      t.value = "1";
      t.dispatchEvent(new Event("input", { bubbles: true }));
      t.dispatchEvent(new Event("change", { bubbles: true }));
    }
    RULES.keepSizes(state);
    syncReset();
  });
  controls.addEventListener("input", (ev) => {
    if (ev.target.id === "c-size-all" || ev.target.id === "c-fontsize") requestAnimationFrame(syncReset);
    if (ev.target.id === "c-fontsize") {
      applyDisplay(RULES.setFontSize(state, ev.target.value), ["fontSize"]);
      const w = document.getElementById("c-fontsize-wert"); if (w) w.textContent = state.fontSize.toFixed(1);
      return;
    }
    // gap acts while the slider is dragged (user, 5 November 2026), once per frame
    if (ev.target.id === "c-gap") {
      const w = document.getElementById("c-gap-wert"); if (w) w.textContent = ev.target.value;
      if (+ev.target.value !== state.gap && !gapFrame) gapFrame = requestAnimationFrame(() => { gapFrame = 0; applyDisplay(RULES.setGap(state, document.getElementById("c-gap").value)); });
      return;
    }
    if (ev.target.id !== "c-min") return;
    // while typing only a whole number of the range counts
    const v = Math.round(+ev.target.value);
    if (v >= 1 && v <= 20) applyDisplay(RULES.setMin(state, v));
  });
  return {  };
}
  window.AREA_TOOLBAR.mapInput = mapInput;
})();
