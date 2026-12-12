// Rules of the landscapes of the subareas and of the mountains of important statements on the page areas.html (todo B993,
// plan reports/B993 2026-12-07 Berge und Landschaften/plan.md, task 1; GLOSSAR.md "Berg", "Landschaft eines Teilgebiets",
// "Etabliertheit"). Pure: no DOM, no FORMAL_AI; the file also loads in Node (tests/test-landscape-rules.js) and is read by the
// generator tests/make-subarea-landscapes.js and by the drawers of the page. The formula stands only here.
//   LANDSCAPES            [{ key, name, what, tone, ink }] in the order fields, uplands, alpine, lakes, hills
//   MIDDLE, MIN_NODES, RECENT_YEAR   the band of the middle (hill country), the least number of nodes of a measured subarea,
//                         the first year that counts as recent
//   rankOf(values)        (v) -> percentile rank of v among values, ties counted half
//   measures(rows)        Map key -> { est, cplx, land } (rows [{ key, n, age, open, recent, meanCx }]); a row with fewer than
//                         MIN_NODES nodes or without age or meanCx gets { est: null, cplx: null, land: "hills", few: true }
//   landscapeOf(est, cplx)  "fields" | "uplands" | "alpine" | "lakes" | "hills"
//   MOUNTAIN_BASE         { 5, 4 }: the base of a mountain in px on the screen at G(z) = 1: 36 and 28 px (todo B1060, answer
//                         11 a; 48 and 32 px of B1018 were too large above the raster picture of the landscapes)
//   heightOf(base, level) the height of a mountain of the base and the difficulty level 1 to 5: base × (0.2 + 0.16 × level),
//                         0.36 to 1.0 times the base (todo B1018: higher than the peaks of the forms)
//   mountainOf(e, easiest, place)  { imp, height, cloud } or null: importance 5 and 4 wherever the node is drawn (todo B1018,
//                         correction 4; place, "map" or "focus", no longer decides); the
//                         height is the difficulty of the easiest proof (easiest, given by the caller from
//                         FORMAL_AI.summary(e).easiestProofComplexity), for a conjecture and for a statement without it the
//                         difficulty of the statement, else 1; a conjecture has a cloud on its peak
//   shadesFor(folder, classNames, fallback, on, data, warn)  the fills of the regions of the subareas of an area: with on
//                         the tones of their landscapes from data (window.SUBAREA_LANDSCAPES), else fallback unchanged (the raster
//                         picture of area-landscape.js lies under the regions and shows through them once it is there); a class
//                         whose name differs from the name in data (a layout newer than the data) is hill country, and warn
//                         (optional) is called once per call; the caller keeps it to once per area
(function (root) {
  "use strict";
  const LANDSCAPES = [
    // tones and inks of the recommendation of todo B1041 (report reports/B1041 2026-12-08 Texturen der Landschaften/bericht.md,
    // 2.1 to 2.5): fields less yellow, so that they do not read as sand; hill country lighter and uplands darker, so that they part
    { key: "fields", name: "Fields", what: "Established, not complex", tone: "#e7e3b4", ink: "#8c7b45" },
    { key: "uplands", name: "Uplands", what: "Established, complex", tone: "#cbd8a2", ink: "#5c5035" },
    { key: "alpine", name: "High mountains", what: "In flux, complex", tone: "#e2d8c8", ink: "#4a3f35" },
    // the lake district replaces the heath (todo B1060, answer 10 a; user, 8 December 2026: "verzichten auf Heath zugunsten einer
    // anderen Textur"): the same meaning, lakes on about a quarter of its ground in the raster picture
    { key: "lakes", name: "Lake district", what: "In flux, not complex", tone: "#dfe6d2", ink: "#6f8fa0" },
    { key: "hills", name: "Hill country", what: "Middle values of both", tone: "#e2ecc2", ink: "#6f6a3e" },
  ];
  const BY_KEY = Object.fromEntries(LANDSCAPES.map((l) => [l.key, l]));
  const MIDDLE = 0.17, MIN_NODES = 5, RECENT_YEAR = 1990;

  function rankOf(values) {
    const s = values.slice().sort((x, y) => x - y), n = s.length;
    return (v) => {
      let below = 0, same = 0;
      for (const x of s) { if (x < v) below++; else if (x === v) same++; else break; }
      return n ? (below + 0.5 * same) / n : 0.5;
    };
  }
  // the band of the middle includes its ends (EPS against rounding: 0.67 − 0.5 is 0.17000000000000004)
  const EPS = 1e-9;
  function landscapeOf(est, cplx) {
    if (Math.abs(est - 0.5) <= MIDDLE + EPS && Math.abs(cplx - 0.5) <= MIDDLE + EPS) return "hills";
    return est >= 0.5 ? (cplx >= 0.5 ? "uplands" : "fields") : (cplx >= 0.5 ? "alpine" : "lakes");
  }
  // establishment: the rank of (rank of the age, older higher, minus half the share of conjectures and half the share of nodes
  // dated RECENT_YEAR or later); complexity: the rank of the mean difficulty; both over the subareas measured
  function measures(rows) {
    const ok = (r) => r.n >= MIN_NODES && r.age != null && r.meanCx != null;
    const used = rows.filter(ok), out = new Map();
    const ageRank = rankOf(used.map((r) => -r.age));
    const est0 = new Map(used.map((r) => [r.key, ageRank(-r.age) - 0.5 * (r.open || 0) - 0.5 * (r.recent || 0)]));
    const estRank = rankOf([...est0.values()]), cxRank = rankOf(used.map((r) => r.meanCx));
    for (const r of rows) {
      if (!ok(r)) { out.set(r.key, { est: null, cplx: null, land: "hills", few: true }); continue; }
      const est = estRank(est0.get(r.key)), cplx = cxRank(r.meanCx);
      out.set(r.key, { est, cplx, land: landscapeOf(est, cplx) });
    }
    return out;
  }

  const MOUNTAIN_BASE = { 5: 36, 4: 28 };
  // steeper than in B993 (0.1 + 0.13 × level), so that the small mountains of todo B1018 stand above the peaks of the textures
const heightOf = (base, level) => base * (0.2 + 0.16 * level);
  const level = (v) => (Number.isInteger(v) && v >= 1 && v <= 5 ? v : null);
  function mountainOf(e, easiest, place) {
    if (!e) return null;
    const imp = e.importance;
    if (!(imp === 5 || imp === 4)) return null;
    const cloud = e.kind === "conjecture";
    const height = (cloud ? null : level(easiest)) || level(e.statementComplexity) || 1;
    return { imp, height, cloud };
  }

  function shadesFor(folder, classNames, fallback, on, data, warn) {
    if (!on) return fallback;
    const list = (data && data.areas && data.areas[folder]) || [];
    let stale = false;
    const out = classNames.map((name, ci) => {
      const d = list[ci], ok = d && d.name === name;
      if (!ok) stale = true;
      const land = ok ? d.land : "hills";
      const tone = BY_KEY[land].tone;
      return { fill: tone, tone, land };
    });
    if (stale && warn) warn("landscape: the classes of " + folder + " differ from shared_scripts/subarea-landscapes.js; run tests/make-subarea-landscapes.js");
    return out;
  }

  const API = { LANDSCAPES, BY_KEY, MIDDLE, MIN_NODES, RECENT_YEAR, rankOf, measures, landscapeOf, MOUNTAIN_BASE, heightOf, mountainOf, shadesFor };
  if (typeof module !== "undefined" && module.exports) module.exports = API; else root.LANDSCAPE_RULES = API;
})(this);
