// Layout of the graph of the areas (graphs/areas.html; todo B164, plan reports/2026-11-10 B164 Umbau area-zoom/plan.md, task
// 22; spec spec.md there, section 4): the groups of the areas (area-layout.js), the order on the circle (optimise), the radii
// of the points and the growing circle of layout A (growCircles), the layout E2 of the map (layoutE, stored cells of
// area-map-cells.js or computed with area-cells.js), the places of the points (placeUnits). Moved unchanged out of
// area-graph.js. The default view computes only the circles it uses (B775).
//   State: sizeMix, sizeAnim (animation of the switch "size by number"), posE (layouts E2 per frame), circleStale.
//   deps: AL (window.AREA_LAYOUT), G (the counted graph), state (the state of the page).
//   api: P, GEO, GROUPS, allAreas, layoutE, radius, circleIsStale, regrowCircles, placeUnits, markCircleStale, posEOf,
//        R_MAP, byCode, grayList, getSizeAnim, setSizeAnim, getSizeMix, setSizeMix, growCircles.
// Loaded before area-graph.js, which creates it (window.AREA_GRAPH_LAYOUT.create).
(function () {
  "use strict";
  window.AREA_GRAPH_LAYOUT = { create(deps) {
    const { AL, G, state } = (window.AREA_DEPS || ((d) => d))(deps, "area-graph-layout.js");
  // the kinds of edges whose single edges weigh in the order on the circle and on the map (KINDS, field weight; todo B295, K7)
  const WEIGHS = new Set(G.KINDS.filter((k) => k.weight).map((k) => k.key));
  const GAP = { areas: 1, classes: 1.6 }; // empty slots between the sectors and before the grey nodes
  // the slots on the circle and the order inside the groups: the rules of the circle (area-circle-rules.js, todo B163, R3); at
  // the level of areas a grey node takes less than half the room of an area
  const CR = window.AREA_CIRCLE_RULES;
  const slotOpts = (level) => ({ room: (u) => (u.gray && level === "areas" ? 0.38 : 1), gap: GAP[level] });
  const slots = (level, groups) => CR.slots(groups, slotOpts(level));
  function optimise(level, groups) {
    const w = new Map();
    // the methods (todo B152) do not weigh, so that the order of the circle stays as before
    G.edges[level].forEach((e) => { if (!WEIGHS.has(e.kind)) return; const k = e.from.key < e.to.key ? e.from.key + "\n" + e.to.key : e.to.key + "\n" + e.from.key; w.set(k, (w.get(k) || 0) + e.singles.length); });
    const pairs = [...w.entries()].map(([k, n]) => { const [a, b] = k.split("\n"); return [G.units[level].get(a), G.units[level].get(b), n]; });
    return CR.optimise(groups, pairs, slotOpts(level));
  }
  const byCode = (a, b) => (a.code < b.code ? -1 : a.code > b.code ? 1 : 0);
  const grayList = (level) => [...G.units[level].values()].filter((u) => u.gray).sort(byCode);
  // todo B110 (user, 5 November 2026): on this page only the names, without the MSC classes in brackets that the register
  // of the groups (area-layout.js) carries; the full name stays in fullName
  if (AL && AL.GROUPS) AL.GROUPS.forEach((F) => { if (F.fullName == null && F.name) { F.fullName = F.name; F.name = F.name.replace(/\s*\([^)]*\)\s*$/, ""); } });
  const pairsAreas = (() => {
    const w = new Map();
    // the methods (todo B152) do not weigh, so that the map stays as before
    G.edges.areas.forEach((e) => { if (!WEIGHS.has(e.kind)) return; const [a, b] = e.from.key < e.to.key ? [e.from, e.to] : [e.to, e.from], k = a.key + "\n" + b.key; const x = w.get(k) || { a, b, w: 0 }; x.w += e.singles.length; w.set(k, x); });
    return [...w.values()];
  })();
  let areaGroups;
  // The layouts are computed exactly as in the sketch (skizzen/area-layouts.js; user, 4 November 2026: "do it just like
  // the sketch"): without the grey points (they are not drawn at all; their edges stay in the data), the start of C
  // from the angles of A as the sketch computes them.
  const allAreas = [...G.units.areas.values()].filter((u) => !u.gray);
  const pairsColoured = pairsAreas.filter((p) => !p.a.gray && !p.b.gray);
  function sortedAreaGroups() {
    // Bump the version when circleSorted or its ordering rules change (and regenerate the bundled orders).
    const version = 1, key = "areas-circle-order-v" + version;
    const fresh = /[#&]circleorder=fresh(?:&|$)/.test(location.hash);
    const input = JSON.stringify([AL.GROUPING, AL.GROUPS.map((f) => [f.key, f.folders]),
      allAreas.map((u) => [u.key, u.code, u.F.key]), pairsColoured.map(({ a, b, w }) => [a.key, b.key, w])]);
    function restore(saved) {
      if (saved && saved.input === input) {
        const byKey = new Map(allAreas.map((u) => [u.key, u]));
        const used = new Set(), fields = new Set(), groups = [];
        for (const group of saved.groups) {
          const field = byKey.get(group[0][0]).F;
          if (fields.has(field)) throw new Error("Duplicate circle group");
          fields.add(field);
          groups.push(group.map(([id, angle]) => {
            const unit = byKey.get(id);
            if (!unit || unit.F !== field || used.has(unit) || !Number.isFinite(angle)) throw new Error("Invalid circle slot");
            used.add(unit);
            return { unit, angle };
          }));
        }
        if (used.size === allAreas.length) return groups.map((group) => group.map(({ unit, angle }) => { unit.angleA = angle; return unit; }));
      }
      return null;
    }
    if (!fresh) {
      try {
        const bundled = window.AREA_CIRCLE_ORDER_DATA;
        const order = bundled && bundled.version === version && restore(bundled.orders[AL.GROUPING]);
        if (order) return order;
      } catch (error) { /* the bundled data may be outdated or invalid */ }
      try {
        const order = restore(JSON.parse(sessionStorage.getItem(key)));
        if (order) return order;
      } catch (error) { /* unavailable storage or an invalid cache: recompute below */ }
    }
    const groups = AL.circleSorted(allAreas, pairsColoured);
    try { sessionStorage.setItem(key, JSON.stringify({ input, groups: groups.map((g) => g.map((u) => [u.key, u.angleA])) })); }
    catch (error) { /* the computed layout still works if storage is unavailable */ }
    return groups;
  }
  if (AL) {
    G.units.areas.forEach((u) => { u.F = u.gray ? AL.GRAY : AL.groupOf(u.folder.folder); const c = !u.gray && AL.shade(u.folder.folder); if (c) u.color = c; });
    areaGroups = sortedAreaGroups();
    areaGroups.forEach((g) => { g.F = g[0].F; });
    slots("areas", areaGroups);
  } else {
    areaGroups = [G.folders.map((f) => G.units.areas.get(f.prefix)).filter(Boolean), grayList("areas")].filter((g) => g.length);
    optimise("areas", areaGroups);
  }
  let classGroups = null;
  const classGeo = { R: 470, r: (n) => 2.5 + 1.15 * Math.sqrt(n), w: (n) => 0.7 + 0.9 * Math.sqrt(n), side: 250, pad: 245 };
  // The older MSC class view is still available to callers of setLevel and circle(), but the default view does not use it.
  function ensureClassLayout() {
    if (classGroups) return classGroups;
    const folderOrder = areaGroups.flat().filter((u) => !u.gray).map((u) => u.folder);
    const units = [...G.units.classes.values()];
    const groups = folderOrder.map((f) => {
      const g = units.filter((u) => u.folder === f).sort(byCode);
      g.folder = f;
      return g;
    }).filter((g) => g.length);
    const grayClasses = grayList("classes");
    if (grayClasses.length) { grayClasses.gray = true; groups.push(grayClasses); }
    optimise("classes", groups);
    classGroups = groups;
    growClassCircle();
    return groups;
  }
  const GROUPS = { areas: areaGroups, get classes() { return ensureClassLayout(); } };
  const GEO = {
    areas: { R: 300, r: (n) => 5 + 2.2 * Math.sqrt(n), w: (n) => 1 + 1.25 * Math.sqrt(n), side: 330, pad: 70 },
    get classes() { ensureClassLayout(); return classGeo; },
  };
  // size of a point (level of areas: switches "point size" and "size by number", as in the sketch; user, 4 November
  // 2026): by the number of concepts and theorems, or the same for all (larger with symbols, which need room)
  const areaRadius = GEO.areas.R, classRadius = classGeo.R;
  let sizeMix = null, sizeAnim = 0;
  // the running animation of the switch "size by number", read and set by the toolbar only through these (todo B164,
  // stage 20, R1)
  function getSizeMix() { return sizeMix; }
  function setSizeMix(v) { sizeMix = v; }
  function getSizeAnim() { return sizeAnim; }
  function setSizeAnim(v) { sizeAnim = v; }
  const radius = (u, level) => {
    const g = GEO[level];
    if (level !== "areas") return g.r(Math.max(1, u.items.length));
    const byNum = g.r(Math.max(1, u.items.length)), same = state.marks === "symbols" ? 20 : 13;
    // sizeMix: running animation of the switch "size by number" (0 = same size, 1 = by number)
    const t = sizeMix != null ? sizeMix : state.bysize ? 1 : 0;
    return state.scale * (same + (byNum - same) * t);
  };
  // more than thirty areas (3 November 2026): the circle of each level grows until neighbouring points no longer
  // overlap (with 13 areas the fixed radii were large enough and stay as they were); again after a change of size
  function growClassCircle() { classGeo.R = CR.growRadius(classGroups.flat(), classRadius, (u) => radius(u, "classes"), 1.5); }
  function growCircles() {
    GEO.areas.R = CR.growRadius(areaGroups.flat(), areaRadius, (u) => radius(u, "areas"), 6);
    if (classGroups) growClassCircle();
  }
  growCircles();
  // the scale of the map: from the circle at the default size of the points (todo B106: the places on the map do not
  // depend on the size of the points, so that the map stands still when it changes)
  const R_MAP = GEO.areas.R;
  // Layout E2 (user, 5 November 2026: the default of this page; C₃ is no longer offered here): cells without gaps,
  // every group with κ ≥ 0.8, computed exactly as E2 of the sketch skizzen/area-layouts.html (shared_scripts/area-cells.js:
  // the same start from the angles of A with a gap of 1.2 between the groups, the same parameters), so that the
  // measures agree. Frame "circle" (default) or "ellipse" (1.7 : 1, as E4 of the sketch). Scaled so that the disk has
  // 1.2 times the radius of the circle A. Computed once per frame (again after a change of the size of the points, which
  // changes only the scale).
  let posE = {};
  // the layout E2 computed for a frame (or undefined), for the other parts (todo B164, stage 20, R1)
  function posEOf(key) { return posE[key]; }
  const startAngles = (() => {
    const gap = 1.2, total = areaGroups.reduce((s, g) => s + g.length, 0) + gap * areaGroups.length, m = new Map();
    let pos = gap / 2;
    areaGroups.forEach((g) => { g.forEach((u) => { m.set(u, -Math.PI / 2 + (2 * Math.PI * (pos + 0.5)) / total); pos += 1; }); pos += gap; });
    return m;
  })();
  const layoutE = () => {
    const key = state.frame;
    // stored map (9 November 2026, user: "alles vorabberechnen"): shared_scripts/area-map-cells.js, written by
    // tests/make-chrono-layout.js, holds the result per grouping and frame; the page computes it only when the file has no entry
    // for these areas (another set or order of areas) or with the address parameter mapcells=fresh (the generator). New data
    // change the map only after the generator has run, together with the insides of the areas.
    const stored = window.AREA_MAP_CELLS && AL && window.AREA_MAP_CELLS[AL.GROUPING] && window.AREA_MAP_CELLS[AL.GROUPING][key];
    const fresh = /[#&?]mapcells=fresh/.test(location.href);
    if (!posE[key] && window.AREA_CELLS && AL && stored && !fresh) {
      if (stored.keys.join("|") === allAreas.map((u) => u.key).join("|")) {
        const C = window.AREA_CELLS, res = C.restore(stored.res), scale = (R_MAP * 1.2) / res.R;
        const pos = new Map(allAreas.map((u, i) => [u, { x: res.positions[i].x * scale, y: res.positions[i].y * scale }]));
        posE[key] = { res, scale, pos, segs: C.groupBorderSegments(res).map((s) => s.map((x) => x * scale)) };
      } else console.warn("area-map-cells.js does not fit the areas of today; the map is computed (run tests/make-chrono-layout.js)");
    }
    if (!posE[key] && window.AREA_CELLS && AL) {
      const C = window.AREA_CELLS, keep = allAreas.map((u) => u.angle);
      allAreas.forEach((u) => { u.angle = startAngles.get(u); });
      const S = C.forceStart(allAreas, pairsColoured, 150, 700, 0.25, 10);
      allAreas.forEach((u, i) => { u.angle = keep[i]; });
      const idx = new Map(allAreas.map((u, i) => [u, i]));
      const pairs = pairsColoured.map((p) => ({ a: idx.get(p.a), b: idx.get(p.b), w: p.w }));
      // unitRho*, unitKappa* (todo B370, 15 November 2026): the outline of an area costs 2 · (ρ − 3)² above ρ = 3 and may not
      // grow above ρ = 3.5, so that no area becomes a long, narrow strip (B348: game-theory ρ 6.3, commutative-algebra 5.5);
      // its convexity κ may not fall below 0.8 (the limit of ρ alone bent some outlines, κ down to 0.44)
      // The limits hold for every swap, not for the start of the annealing: an outline that starts above them may stay there.
      // Then the annealing runs again with the seeds 1 … 5 and the result with the fewest outlines outside the limits (then
      // the smallest largest ρ) is kept (todo B370, 16 November 2026; as --seeds for the subareas); stats.seed names it.
      const unitsIn = allAreas.map((u, i) => ({ x: S[i].x, y: S[i].y, group: u.F.key, key: u.key }));
      const optOf = (seed) => Object.assign({ N: 800, lambda: 0.3, lambdaUnit: 0.06, spread: 0.75, compact: 0, sweeps: 800, kappaMin: 0.8, unitRhoFrom: 3, unitRhoPenalty: 2, unitRhoMax: 3.5, unitKappaMin: 0.8, unitKappaPenalty: 1, seed }, key === "ellipse" ? { aspect: 1.7 } : {});
      const outlineScore = (r) => {
        const GR = window.AREA_CELLS_GRID, kt = GR.kappaTools(r.cells, r.nb);
        let bad = 0, rhoMax = 0;
        for (let u = 0; u < allAreas.length; u++) {
          const list = [], m = { n: 0, sx: 0, sy: 0, sxx: 0, syy: 0, sxy: 0 };
          r.lab.forEach((l, c) => { if (l !== u) return; list.push(c); const p = r.cells[c]; m.n++; m.sx += p.x; m.sy += p.y; m.sxx += p.x * p.x; m.syy += p.y * p.y; m.sxy += p.x * p.y; });
          const rho = GR.rhoOf(m), kap = kt.kappa(r.lab, u, list, -1, -1);
          if (rho > 3.5 + 1e-9 || kap < 0.8 - 1e-9) bad++;
          rhoMax = Math.max(rhoMax, rho);
        }
        return { bad, rhoMax };
      };
      let res = null, best = null;
      for (const seed of [12345, 1, 2, 3, 4, 5]) {
        const r = C.layout(unitsIn, pairs, optOf(seed)), sc = outlineScore(r);
        if (!best || sc.bad < best.bad || (sc.bad === best.bad && sc.rhoMax < best.rhoMax)) { res = r; best = sc; if (r.stats) r.stats.seed = seed; }
        if (!sc.bad) break;
      }
      const scale = (R_MAP * 1.2) / res.R;
      const pos = new Map(allAreas.map((u, i) => [u, { x: res.positions[i].x * scale, y: res.positions[i].y * scale }]));
      posE[key] = { res, scale, pos, segs: C.groupBorderSegments(res).map((s) => s.map((x) => x * scale)) };
    }
    return posE[key];
  };
  // largest drawn radius of a point in E2 (only the drawing): neighbouring points and the borders of the groups stay
  // free, but never below 40 % of the intended radius (as in the sketch)
  const segDist = (p, [x1, y1, x2, y2]) => { const dx = x2 - x1, dy = y2 - y1, t = Math.max(0, Math.min(1, ((p.x - x1) * dx + (p.y - y1) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(p.x - x1 - t * dx, p.y - y1 - t * dy); };
  function capsE(EL, shapes) {
    const caps = new Map();
    EL.pos.forEach((p, u) => {
      let d = Infinity;
      EL.pos.forEach((q, w) => { if (w !== u) d = Math.min(d, Math.hypot(p.x - q.x, p.y - q.y) / 2); });
      EL.segs.forEach((s) => { d = Math.min(d, segDist(p, s)); });
      if (shapes) d = Math.min(d, shapes.dist(p));
      const full = radius(u, "areas");
      caps.set(u, Math.max(0.4 * full, Math.min(full, d - 2)));
    });
    return caps;
  }
  const P = (r, a) => ({ x: r * Math.cos(a), y: r * Math.sin(a) });
  // The drawing in parts (todo B106, user, 5 November 2026: a check box or slider changes only the elements it concerns,
  // without drawing the whole picture again; the map stands still). placeUnits: radius and place of every point;
  // fillSectors: the regions of the groups, the borders and the grid (layer "sektoren"); drawBands: the bands (layer
  // "kanten"); fillNode: shape, symbol and name inside the group of a point (the group itself stays, with its listeners
  // and classes); drawGroupNames: the names of the groups in a layer of their own at the end of the sectors. draw()
  // builds everything (start, change of layout, address); refresh() renews only the parts named.
  let circleStale = false;
  // read and changed by the drawing, the change of layout and the size of the window only through these (todo B164,
  // stage 20, R1); regrowCircles grows the circle and marks it as fresh
  function markCircleStale() { circleStale = true; }
  function circleIsStale() { return circleStale; }
  function regrowCircles() { growCircles(); circleStale = false; }
  function placeUnits() {
    const level = state.level, geo = GEO[level], R = geo.R, units = GROUPS[level].flat();
    const EL = level === "areas" && AL && state.mix ? layoutE() : null, C = EL && EL.pos;
    // the regions always along the cells, drawn in only by the gap (todo B1135: "Smooth borders" chooses only the lines)
    const shapes = EL && state.gap > 0 ? window.AREA_CELLS.organicShapes(EL.res, EL.scale, state.gap / 2, false) : null;
    const caps = EL ? capsE(EL, shapes) : null;
    units.forEach((u) => {
      u.r = radius(u, level);
      if (caps && caps.has(u)) u.r += (caps.get(u) - u.r) * state.mix;
      const p = P(R, u.angle), q = C && C.get(u);
      u.x = q ? p.x + (q.x - p.x) * state.mix : p.x; u.y = q ? p.y + (q.y - p.y) * state.mix : p.y;
    });
    return { EL, shapes };
  }
    return { byCode, grayList, allAreas, GROUPS, GEO, getSizeMix, setSizeMix, getSizeAnim, setSizeAnim, radius, growCircles, R_MAP, posEOf, layoutE, P, markCircleStale, circleIsStale, regrowCircles, placeUnits };
  } };
})();
