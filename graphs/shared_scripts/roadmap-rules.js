// Rules of the road map view of areas.html (todo B490.4; plan reports/B490 2026-11-17 Kartenansicht/plan.md, section 3; since
// todo B667 only the ground: the rules of lines, forms and names of places went with the roads, user, 23 November 2026: "Die
// Straßenkarte soll also keine Straßen enthalten und ansonsten genauso reagieren wie die andere Ansicht").
// Every threshold of the ground stands here and nowhere else; the generator (tests/make-roadmap.js) and the page read it.
// Units: one unit is the distance of two neighbouring cells of the map in page coordinates; "px per unit" is the number of
// screen pixels one unit takes in the current view.
(function (root) {
  "use strict";

  // Zoom levels of the ground (its resolution, groundRes): lower thresholds in px per unit. A scale exactly on a threshold
  // belongs to the higher level. The plan proposed
  // 45, 90, 160, 280; task 6 raised them to 70, 130, 200, 300 after measuring the names (with the old thresholds 55 %, 57 %,
  // 47 % of the places of levels 1 to 3 had no room for their name; limit of the plan 40 %). B490.10 raised levels 1 and 2
  // once more to 80 and 140, because the names of important places became larger (report, section 22).
  const LEVELS = [0, 80, 140, 200, 300];
  const levelOf = (pxPerUnit) => { let l = 0; for (let i = 1; i < LEVELS.length; i++) if (pxPerUnit >= LEVELS[i]) l = i; return l; };

  // Resolution of the ground picture (px per unit) shown at a level.
  // B490.10: 360 px per unit at level 4, so that the signs of the landscapes stay sharp (user: "ab einer bestimmten Zoomstufe
  // werden die Texturen unscharf")
  const GROUND_RES = [45, 90, 180, 180, 360];
  const groundRes = (level) => GROUND_RES[Math.max(0, Math.min(4, level))];

  // Landscapes: name, weight of the lot, base height; tone: the calm colour of its ground (B490.10: under the signs of the
  // landscapes, which roadmap-ground.js scatters in the picture). Eleven, as in variant 7 (report, section 18). The forest has
  // no signs and a stronger green, clearly apart from meadows and parkland (B490.10, user, 17 November 2026: "sind grüne
  // Kreise die richtige Darstellung für Wälder?").
  const LANDSCAPES = [
    { key: "forest", weight: 18, base: 0.14, wood: 0.462, tone: "#b7d394" }, { key: "uplands", weight: 14, base: 0.5, wood: 0.6, tone: "#f1e8d2" },
    { key: "mountains", weight: 10, base: 1, wood: 0.625, tone: "#e9e1d4" }, { key: "heath", weight: 8, base: 0.3, wood: 0.66, tone: "#f0e2da" },
    { key: "orchards", weight: 8, base: 0.2, wood: 0.7, tone: "#ecf0d3" }, { key: "meadows", weight: 8, base: 0.1, wood: 0.63, tone: "#e5efcc" },
    { key: "vineyards", weight: 7, base: 0.42, wood: 0.7, tone: "#f3eed2" }, { key: "lakeland", weight: 6, base: 0.08, wood: 0.56, tone: "#e2eeeb" },
    { key: "karst", weight: 6, base: 0.72, wood: 0.68, tone: "#ebe7de" }, { key: "farmland", weight: 9, base: 0.12, wood: 0.7, tone: "#f6eecb" },
    { key: "parkland", weight: 6, base: 0.18, wood: 0.66, tone: "#e9f1d8" },
  ];
  const NEIGHBOUR = 0.7;             // two subareas are neighbours if a node of one lies this close to a node of the other

  // Terrain (task 3 of the plan; values of variant 7 converted from px at 180 px per unit to units): one relief and one set of
  // rivers for the whole map on a grid of 1/45 unit (decision E3), from a fixed seed (decision E2: no node changes it).
  const TERRAIN = {
    seed: 1,
    grid: 1 / 45,                    // step of the grid of relief and rivers, in units
    lotSalt: 77,                     // salt of the first lot of a subarea; further tries take 77 + 2 t (t < lotTries)
    lotTries: 24,
    baseBlur: 4,                     // box blur of the base heights (cells of the grid, three passes)
    relief: { cell: 105 / 180, ridgeCell: 150 / 180, slowCell: 420 / 180, slow: 0.1, tiltCell: 8, tilt: 0.16 },
    sea: -1,                         // height of a cell outside every area (rivers end there)
    river: { density: 0.35, spacing: 1.1, margin: 0.45, minCells: 12, noiseCell: 85 / 180, flat: 0.015, steep: 26, wander: 5 },
    valley: { blur: 3, depth: 0.13 },
    lake: { perUnit2: 0.12, spacing: 1.05, r: [11 / 180, 13 / 180], ponds: 0.25, pondSpacing: 0.3, pondR: [3 / 180, 4 / 180], pondBase: 0.42 },
  };

  // The signs of the landscapes in the ground (roadmap-ground.js; B490.10, user, 17 November 2026: "Die grünen Kreise (für
  // Bäume) sind größer als die Kreise für Knoten"): the same size in px of the picture at every resolution of the ground, and
  // a radius of at most 1.3 px, half the smallest circle of a place when the limit was set; a pond counts as water and may be
  // larger.
  const GROUND_SIGNS = { maxRadius: 1.3, waterMaxRadius: 2.4 };
  const api = { LEVELS, levelOf, GROUND_RES, groundRes, LANDSCAPES, NEIGHBOUR, TERRAIN, GROUND_SIGNS };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.ROADMAP_RULES = api;
})(typeof window !== "undefined" ? window : globalThis);
