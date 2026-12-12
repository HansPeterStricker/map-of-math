// Toolbar of graphs/areas.html, part "mapChange" (todo B150, 9 November 2026: taken out of area-graph.js and area-zoom.js; todo
// B341, finding M2 of the review B295: area-toolbar.js split at its six factories into one file each, the text of the
// factories unchanged). The change listener of the toolbar for the map (check boxes, sliders, numbers of the panels
// of the tabs "Areas · Entities · Relations", todo B873): one transition of area-toolbar-rules.js per control.
// Interface: window.AREA_TOOLBAR.mapChange(deps); deps is a plain object without getters (todo B164), read once at the start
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
// ---- mapChange: change listener of the toolbar (map): one transition of area-toolbar-rules.js per control
function mapChange(deps) {
  const { controls, applyDisplay, state } = (window.AREA_DEPS || ((d) => d))(deps, "area-toolbar-map-change.js");
  controls.addEventListener("change", (ev) => {
    const t = ev.target;
    if (t.id === "c-min") applyDisplay(RULES.setMin(state, t.value));
    // one switch per kind of name: of the areas (inside a zoomed area also of the neighbours), of the subareas, of the entities
    else if (t.id === "c-names-areas") applyDisplay(RULES.setNames(state, "names", t.checked));
    // "Show labels" of the pane "Nodes": the names of the entities and of the subareas together (todo B833)
    else if (t.id === "c-labels-nodes") { const a = RULES.setNames(state, "nodeNames", t.checked), b = RULES.setNames(state, "classNames", t.checked); applyDisplay({ changed: a.changed.concat(b.changed) }); }
    else if (t.id === "c-numbers") applyDisplay(RULES.setNumbers(state, t.checked));
    else if (t.id === "c-lines") applyDisplay(RULES.setLines(state, t.checked));
    else if (t.id === "c-smooth") applyDisplay(RULES.setOrganic(state, t.checked));
    else if (t.id === "c-grid") applyDisplay(RULES.setGrid(state, t.checked));
    else if (t.id === "c-gap") applyDisplay(RULES.setGap(state, t.value));
    // the selects of the section "Experimental" change no state; they open a variant in a new tab (todo B546.10, listener
    // in area-toolbar-map.js, which has writeHash)
  });
  return {  };
}
  window.AREA_TOOLBAR.mapChange = mapChange;
})();
