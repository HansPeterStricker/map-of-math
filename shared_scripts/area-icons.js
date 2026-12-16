// The icons of the buttons that two views of the page areas.html use (todo B853, plan E10; STYLEGUIDE.md A9: one sign, one
// drawer): MAP the whole map (the zoom button "Whole map" of the map, area-focus.js, and the part "On the map" of the
// switch "Proof graph:" of the info card, area-infocard-proof.js, todo B977), AREA "Area of the selection" (zoom button of
// area-focus.js), FIT "Fit in window" (four corners of a frame), WIDTH "Fit width" (a horizontal double arrow between two
// vertical strokes), TEXTS "Extended cards" (a small card with three lines of text). Each an SVG string of 20 x 20 px in
// currentColor.
// MAP and AREA (todo B1103; user, 10 December 2026: the former icons "nicht selbsterklärend", "die Striche sind zu fett";
// "variante C"): the real map of the grouping By subject (8), its coast and the borders of the 8 groups, and the real
// outline of one area with a dot for the selected entity, each inside the four corners of "Fit highlight" (1.2 px). The path
// data are generated offline from area-map-cells.js by graphs/skizzen/2026-12-10 0830 b1103-zoom-icons-make.js --icons
// (the source; rerun it when the map changes a lot).
// GRAPH_SIGN the graph sign (12 px, class ik-graph-zeichen) and FIT_HIGHLIGHT "Fit highlight" (zoom button of area-focus.js) (the same graph inside the four corners):
// one drawing of the graph (todo B1140: one drawer everywhere), a roof Λ of three nodes, one above and two below (todo B1153;
// user, 11 December 2026: "Graph-Symbol als V ist doch nicht so gut: wieder auf den Kopf stellen").
// Classic script (window.AREA_ICONS); loaded before area-infocard-proof.js, area-focus.js and area-proof-window.js.
(function () {
  "use strict";
  const svg = (inner) => `<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">${inner}</svg>`;
  // the graph: the roof from (x, y + h) to (x + w, y + h) with the top node at (x + w/2, y); r the radius of the nodes, sw the edges
  const graph = (x, y, w, h, r, sw) => {
    const N = [[x, y + h], [x + w, y + h], [x + w / 2, y]];
    return `<path d="M${N[0].join(" ")} ${N[2].join(" ")} ${N[1].join(" ")}" fill="none" stroke="currentColor" stroke-width="${sw}"/>` + N.map(([a, b]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="currentColor"/>`).join("");
  };
  window.AREA_ICONS = {
    GRAPH_SIGN: `<svg class="ik-graph-zeichen" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">${graph(3, 2.5, 6, 7, 1.8, 1.2)}</svg>`,
    FIT_HIGHLIGHT: svg(`<path d="M2.5 6V2.5H6M14 2.5H17.5V6M17.5 14V17.5H14M6 17.5H2.5V14" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>${graph(7, 7, 6, 6, 1.6, 1)}`),
    // CENTRE "Centre the marked node" (zoom button of area-focus.js, todo B1334; user: "eingekreister Kreis im Quadrat", "DAS NEUE
    // Quadrat gebrochen wie die anderen!": the four corners of the frame as at the other buttons)
    CENTRE: svg(`<path d="M2.5 6V2.5H6M14 2.5H17.5V6M17.5 14V17.5H14M6 17.5H2.5V14" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="10" r="4.2" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="10" cy="10" r="1.7" fill="currentColor"/>`),
    MAP: svg(`<path d="M2.5 6V2.5H6M14 2.5H17.5V6M17.5 14V17.5H14M6 17.5H2.5V14" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.17 6.8L10.28 6.8M9.17 13.2L10.28 13.2M6.81 7.52L5.7 8.16M6.81 7.52L8.2 7.04M6.81 12.48L8.2 12.96M6.81 12.48L5.57 11.76M5.7 8.16L5.27 8.33L4.87 9.12M5.57 11.76L4.72 10.73L4.73 10.32M4.87 9.12L4.5 9.71L4.73 10.32M9.17 6.8L8.2 7.04M9.17 13.2L8.2 12.96M10.28 6.8L11.8 7.04M10.28 13.2L11.25 12.96M13.19 7.52L11.8 7.04M13.19 12.48L14.3 11.84M13.05 12.56L13.19 12.48M13.05 12.56L12.1 13L11.25 12.96M13.19 7.52L14.3 8.16M14.3 11.84L14.73 11.67L15.13 10.88M14.3 8.16L14.73 8.33L15.13 9.12M15.13 9.12L15.5 9.71L15.13 10.88" fill="currentColor" fill-opacity=".1"/><path d="M10.28 8.24L10.42 8.16M9.45 7.76L10.28 8.24M9.45 7.76L9.17 6.8M10 10.64L10.7 10.56M9.59 10.56L10 10.64M9.59 10.56L8.89 10.64M8.89 10.64L8.62 10.32M8.89 9.36L8.62 10.32M9.03 9.12L8.89 9.36M9.17 8.24L9.03 9.12M9.45 7.76L9.17 8.24M8.34 10.64L8.06 11.12M6.95 10.8L8.06 11.12M8.06 11.12L8.06 11.76M6.95 10.8L6.54 10.88M8.2 12L8.06 11.76M8.2 12.96L8.2 12M6.54 10.88L6.26 10.88M6.26 10.88L5.43 10.56M5.43 10.56L4.73 10.32M8.62 10.32L8.34 10.64M10.7 10.56L10.83 10.64M10.42 8.16L10.56 8.24M10.56 8.24L11.39 8.72M11.39 8.72L11.53 9.12M11.25 12.96L11.39 12.08M12.64 9.44L12.64 10.08M12.91 8.64L12.64 9.44M11.53 9.12L11.67 9.2M11.39 8.72L12.22 8.24M12.91 8.16L12.22 8.24M12.91 8.64L12.91 8.16M12.91 8.16L13.19 7.52M12.36 10.88L12.64 11.36M12.36 10.88L12.64 10.08M13.19 12.48L12.64 11.36M11.53 12L12.08 10.88M12.08 10.88L12.36 10.88M11.39 12.08L11.53 12M11.67 9.2L11.8 10.56M10.83 10.64L11.8 10.56M11.8 10.56L12.08 10.88" fill="none" stroke="currentColor" stroke-width="0.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.17 6.8L10.28 6.8M9.17 13.2L10.28 13.2M6.81 7.52L5.7 8.16M6.81 7.52L8.2 7.04M6.81 12.48L8.2 12.96M6.81 12.48L5.57 11.76M5.7 8.16L5.27 8.33L4.87 9.12M5.57 11.76L4.72 10.73L4.73 10.32M4.87 9.12L4.5 9.71L4.73 10.32M9.17 6.8L8.2 7.04M9.17 13.2L8.2 12.96M10.28 6.8L11.8 7.04M10.28 13.2L11.25 12.96M13.19 7.52L11.8 7.04M13.19 12.48L14.3 11.84M13.05 12.56L13.19 12.48M13.05 12.56L12.1 13L11.25 12.96M13.19 7.52L14.3 8.16M14.3 11.84L14.73 11.67L15.13 10.88M14.3 8.16L14.73 8.33L15.13 9.12M15.13 9.12L15.5 9.71L15.13 10.88" fill="none" stroke="currentColor" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"/>`),
    AREA: svg(`<path d="M2.5 6V2.5H6M14 2.5H17.5V6M17.5 14V17.5H14M6 17.5H2.5V14" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.32 5.53L11.88 5L12.79 5.53L13.59 7.43L12.91 9.01L13.59 10.99L12.79 12.89L11.2 14.74L9.15 15L6.41 14.47L7.21 12.57L6.52 10.59L8.12 7.83Z" fill="currentColor" fill-opacity=".16"/><path d="M7.32 5.53L11.88 5L12.79 5.53L13.59 7.43L12.91 9.01L13.59 10.99L12.79 12.89L11.2 14.74L9.15 15L6.41 14.47L7.21 12.57L6.52 10.59L8.12 7.83Z" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10.06" cy="10.04" r="1.5" fill="currentColor"/>`),
    FIT: svg(`<path d="M3 7.5V3h4.5 M12.5 3H17v4.5 M17 12.5V17h-4.5 M7.5 17H3v-4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`),
    WIDTH: svg(`<path d="M2.5 4v12 M17.5 4v12 M5.5 10h9 M8 7.5 5.5 10 8 12.5 M12 7.5l2.5 2.5-2.5 2.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`),
    TEXTS: svg(`<rect x="3" y="3.5" width="14" height="13" rx="2" fill="currentColor" fill-opacity=".1" stroke="currentColor" stroke-width="1.4"/><path d="M6 8h8 M6 11h8 M6 14h5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>`),
  };
})();
