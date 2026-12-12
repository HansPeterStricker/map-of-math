// The controls of the toolbar of graphs/areas.html that have no effect while the proof window covers the map (todo B694; user,
// 24 November 2026: "Im Beweismodus alle Knöpfe in der Toolbar deaktivieren, die nichts bewirken würden"; "REGEL: nicht das
// Offensichtliche erklären!", so no tooltip with a reason, STYLEGUIDE.md A5). One rule at one place (R1, R3):
//   CONTROLS   the one table of the controls: key, the selector of its elements inside header.leiste, and what it acts on:
//              "map" (only the picture of the map, the legend and the small world map below the window), "page" (also the
//              proof window, the card or the address in a way the reader sees: Back, Reset, the search)
//   inert(pw)  the keys of the controls without effect for the state pw of the proof window (state.proofWindow,
//              area-proof-window-rules.js): with the window maximized (pw.max, not minimized, pw.min; todo B680.1) every
//              control that acts on the map only, since the window covers the whole page with the toolbar; otherwise none, since
//              the map beside the window or below its mini head shows the effect (measured control by control, reports/B694 2026-11-24 Knoepfe im Beweismodus/bericht.md). Pure; also
//              loads in Node (tests/test-toolbar-inert.js).
//   attach(root, getPw) → { draw() }   the drawing (R2): every element of an inert control gets aria-disabled="true" and
//              data-inert="proof" (style in area-graph.css, STYLEGUIDE.md L5), every other element loses both; a click, an input
//              or a key on such an element does nothing. draw() runs at every drawing of the proof window (area-tree-view.js) and
//              when the toolbar writes its markup anew (a MutationObserver on the children of root, not on attributes). Nothing
//              of the state changes, so closing or restoring the window brings every control back as it was (graphs/ACTIONS.md).
// Loaded before area-tree-view.js.
(function () {
  "use strict";
  const PANEL_ROWS = "input, select, button:not(.zu-knopf):not(.fc-weg)";
  const CONTROLS = [
    { key: "path", sel: ".pfad .pfad-stufe, .pfad .pfad-zu", acts: "map" },
    { key: "search", sel: "#suche-feld", acts: "page" },
    { key: "edges", sel: "#controls .seg, #c-alledges, #c-orphans", acts: "map" },
    { key: "nodes", sel: "#c-nodes-slot .knoten-knopf, #c-nodes-slot > .show-knopf, #c-inhalt .inhalt-knoten-zeilen input", acts: "map" },
    { key: "levels", sel: "#controls .impchip", acts: "map" },
    // the panels of the tabs hold the settings of the picture of the former panel "Display" (todo B873)
    { key: "areas", sel: "#c-inhalt .inhalt-gebiete input, #c-inhalt .inhalt-gebiete .stufen button", acts: "map" },
    // the hidden tab Experimental (Shift+E; switches and the surface, todos B1019, B1063, B1067)
    { key: "experimental", sel: "#c-inhalt .inhalt-experimentell input, #c-inhalt .inhalt-experimentell button", acts: "map" },
    { key: "relations", sel: "#c-inhalt .inhalt-kanten-zeilen input", acts: "map" },
    { key: "back", sel: "#c-back", acts: "page" },
    { key: "forward", sel: "#c-forward", acts: "page" },
    { key: "reset", sel: "#c-reset", acts: "page" },
    { key: "timeline", sel: "#c-timeline", acts: "map" },
    { key: "explore", sel: "#c-explore, .explore-panel " + PANEL_ROWS.split(", ").join(", .explore-panel "), acts: "map" },
    { key: "filters", sel: "#c-filters, .filter-panel " + PANEL_ROWS.split(", ").join(", .filter-panel "), acts: "map" },
  ];
  function inert(pw) {
    if (!pw || !pw.max || pw.min) return [];
    return CONTROLS.filter((c) => c.acts === "map").map((c) => c.key);
  }
  const MARK = "proof";
  function attach(root, getPw) {
    if (!root) return { draw() {} };
    let busy = false;
    function draw() {
      if (busy) return;
      busy = true;
      const on = new Set(inert(getPw()));
      const want = new Set();
      CONTROLS.forEach((c) => { if (on.has(c.key)) root.querySelectorAll(c.sel).forEach((e) => want.add(e)); });
      root.querySelectorAll('[data-inert="' + MARK + '"]').forEach((e) => { if (!want.has(e)) { e.removeAttribute("data-inert"); e.removeAttribute("aria-disabled"); } });
      want.forEach((e) => { if (e.getAttribute("data-inert") !== MARK) { e.setAttribute("data-inert", MARK); e.setAttribute("aria-disabled", "true"); } });
      busy = false;
    }
    const stop = (ev) => { const t = ev.target && ev.target.closest && ev.target.closest('[data-inert="' + MARK + '"]'); if (!t) return; if (ev.type === "keydown" && (ev.key === "Tab" || ev.key === "Escape")) return; ev.preventDefault(); ev.stopImmediatePropagation(); };
    ["click", "mousedown", "pointerdown", "input", "change", "keydown"].forEach((t) => root.addEventListener(t, stop, true));
    if (typeof MutationObserver !== "undefined") new MutationObserver(draw).observe(root, { childList: true, subtree: true });
    draw();
    return { draw };
  }
  const api = { CONTROLS, inert, attach };
  if (typeof window !== "undefined") window.AREA_TOOLBAR_INERT = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
