// Geometry of the page areas.html (todo B164, plan reports/2026-11-10 B164 Umbau area-zoom/plan.md, task 9; spec spec.md
// there, section 3): the regions of the areas from layout E2, the smoothed outlines and their tones, the shape of an area
// (keepShape, diskPt), the boxes of areas, groups and classes, the contents of an area and its stored layouts (interior,
// viewOf, mapLayout, classRegions, frameMap), the places of the nodes of an area on the map, the shades of the subareas and
// the subarea of a method. Moved unchanged out of area-zoom.js.
//   State: caches only (regionCache, toneCache, softCache, viewCache, viewsCache, regionsB, placesCache).
//   deps: api, state, allAreas, SZ, INTER, Z (objects of the root) and from area-util.js TAU, hsl, hexHsl, bboxOf, pArea,
//         pCentroid, pEdgeDist, extendCells.
//   api: the names returned at the end of create (unitOf, nameOf, regions, geoFor, keepShape, diskPt, areaBox, groupBox,
//        classBox, interior, isT, viewOf, mapLayout, usesMap, classRegions, frameMap, outlinePts, ptsD, splitMsc,
//        subareaName, classShades, areaPlaces, methodClass, classFills and the constants the root still reads).
// Loaded after area-util.js and before area-zoom.js, which creates it after Z.
(function () {
  "use strict";
  window.AREA_GEOMETRY = { create(deps) {
    const { INTER, SZ, TAU, Z, allAreas, api, bboxOf, extendCells, hexHsl, hsl, pArea, pCentroid, pEdgeDist, state } = (window.AREA_DEPS || ((d) => d))(deps, "area-geometry.js");
    const unitOf = (folder) => allAreas.find((u) => u.folder.folder === folder);
    const nameOf = (folder) => { const u = unitOf(folder); return u ? u.label : folder; };
    // ------------------------------------------------------------ regions of the areas (cells of layout E2)
    const SQ3 = Math.sqrt(3), RC = 1 / SQ3;
    const DIRS = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]];
    const DANG = DIRS.map(([q, r]) => Math.atan2((SQ3 / 2) * r, q + r / 2));
    let regionCache = null;
    function regions() {
      const EL = api.layoutE();
      if (!EL) return null;
      if (regionCache && regionCache.EL === EL) return regionCache.list;
      const { res, scale } = EL, f = (x) => (x * scale).toFixed(1);
      const corner = (c, a) => f(res.cells[c].x + RC * Math.cos(a)) + "," + f(res.cells[c].y + RC * Math.sin(a));
      const list = allAreas.map(() => ({ fill: "", outline: "", cells: [], segs: [] }));
      const cxy = (c, a) => [(res.cells[c].x + RC * Math.cos(a)) * scale, (res.cells[c].y + RC * Math.sin(a)) * scale];
      res.cells.forEach((c, i) => {
        const R = list[res.lab[i]];
        R.cells.push(c);
        R.group = res.group[i];
        const pts = [];
        for (let k = 0; k < 6; k++) pts.push(corner(i, Math.PI / 6 + (k * Math.PI) / 3));
        R.fill += "M" + pts.join("L") + "Z";
        res.nb[i].forEach((d, k) => {
          if (d >= 0 && res.lab[d] === res.lab[i]) return;
          R.outline += "M" + corner(i, DANG[k] - Math.PI / 6) + "L" + corner(i, DANG[k] + Math.PI / 6);
          R.segs.push(cxy(i, DANG[k] - Math.PI / 6).concat(cxy(i, DANG[k] + Math.PI / 6)));
        });
      });
      list.forEach((R) => {
        const xs = R.cells.map((c) => c.x * scale), ys = R.cells.map((c) => c.y * scale), m = RC * scale;
        R.box = { x0: Math.min(...xs) - m, x1: Math.max(...xs) + m, y0: Math.min(...ys) - m, y1: Math.max(...ys) + m };
        // radius of the disk of the contents: a circle with the area of the cells (hexagon area √3/2)
        R.disk = Math.sqrt((R.cells.length * SQ3) / 2 / Math.PI) * scale;
      });
      regionCache = { EL, list };
      return list;
    }
    // the view that shows the region of an area as large as possible (S5): the box of the region fills the picture right of
    // the legend of the groups, with a margin
    function targetView(folder) {
      const i = allAreas.indexOf(unitOf(folder)), R = regions()[i];
      const cw = SZ.width() || 1600, ch = SZ.height() || 900, L = document.querySelector(".legende-gruppen");
      const lw = L && !L.hidden ? SZ.legendWidth(L) + 24 : 0, mx = 30, my = 30, bw = R.box.x1 - R.box.x0, bh = R.box.y1 - R.box.y0;
      const sc = Math.max(bw / Math.max(50, cw - lw - 2 * mx), bh / Math.max(50, ch - 2 * my));
      const bx = (R.box.x0 + R.box.x1) / 2, by = (R.box.y0 + R.box.y1) / 2, w = cw * sc, h = ch * sc;
      // the centre of the box at the centre of the free part of the picture
      return { x: bx - ((lw + cw) / 2) * sc, y: by - h / 2, w, h };
    }
    function geoFor(folder) {
      const u = unitOf(folder), tv = targetView(folder), c = { x: u.x, y: u.y };
      // fixed phases of the soft waves of the borders of layout A (sectors), from the name of the folder
      let h = 2166136261;
      for (const ch of folder) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
      const ph = [0, 1, 2].map((i) => (((h >>> (i * 9)) & 511) / 512) * TAU);
      const g = { folder, u, c, tv, tv0: tv, ph };
      keepShape(g);
      return g;
    }
    // The shape of the area: its largest smoothed outline loop; in each of NK directions from the
    // centre the first crossing of the ray with the outline (rin; the contents are mapped up to 94 % of it) and the
    // farthest crossing (rout). A direction with several crossings makes the area not star-shaped seen from its centre.
    const NK = 360;
    function keepShape(g) {
      smoothUnits(api.layoutE());
      const loops = softCache.pts[allAreas.indexOf(g.u)] || [];
      const areaOf = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p.x * q.y - q.x * p.y; }, 0)) / 2;
      const P = loops.slice().sort((a, b) => areaOf(b) - areaOf(a))[0] || [];
      // the same outline along the edges of the cells (drawn with "hexagonal"; user, 5 November 2026)
      const hexPoly = (softCache.raw[allAreas.indexOf(g.u)] || []).slice().sort((a, b) => areaOf(b) - areaOf(a))[0] || P;
      g.hexPoly = hexPoly;
      // every loop of that outline: also the loop around a hole in which another area lies (the groups of the areas side by
      // side, area-multi-layout.js groupsOf; todo B354)
      g.hexLoops = softCache.raw[allAreas.indexOf(g.u)] || [hexPoly];
      g.hexD = "M" + hexPoly.map((p) => p.x.toFixed(1) + "," + p.y.toFixed(1)).join("L") + "Z";
      const rin = new Float64Array(NK), rout = new Float64Array(NK);
      let multi = 0;
      for (let k = 0; k < NK; k++) {
        const t = (k * TAU) / NK, dx = Math.cos(t), dy = Math.sin(t), hits = [];
        P.forEach((p, i) => {
          const q = P[(i + 1) % P.length], ex = q.x - p.x, ey = q.y - p.y, den = dx * ey - dy * ex;
          if (Math.abs(den) < 1e-12) return;
          const qx = p.x - g.c.x, qy = p.y - g.c.y, tt = (qx * ey - qy * ex) / den, v = (qx * dy - qy * dx) / den;
          if (tt > 1e-9 && v >= 0 && v < 1) hits.push(tt);
        });
        hits.sort((a, b) => a - b);
        rin[k] = hits.length ? hits[0] : 1;
        rout[k] = hits.length ? hits[hits.length - 1] : 1;
        if (hits.length > 1) multi++;
      }
      const inPoly = (Q, x, y) => { let r = false; for (let i = 0, j = Q.length - 1; i < Q.length; j = i++) { const a = Q[i], b = Q[j]; if ((a.y > y) !== (b.y > y) && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) r = !r; } return r; };
      // inside both drawn outlines, the smoothed one and the one along the cells ("organic | hexagonal"): the smoothed outline
      // reaches beyond the cells at inner corners, so a node placed only by it could lie up to about 5 px outside the outline
      // drawn with "hexagonal" (todo B242; rule 2 of tests/test-basics.js). The places do not depend on the switch.
      const inside = (x, y) => inPoly(P, x, y) && inPoly(hexPoly, x, y);
      const xs = P.map((p) => p.x), ys = P.map((p) => p.y);
      Object.assign(g, { poly: P, rin, rout, nonStar: multi, centreInside: inside(g.c.x, g.c.y), inside, moved: 0,
        outlineD: "M" + P.map((p) => p.x.toFixed(1) + "," + p.y.toFixed(1)).join("L") + "Z",
        A: (Math.max(...xs) - Math.min(...xs)) / 2, B: (Math.max(...ys) - Math.min(...ys)) / 2 });
    }
    const atK = (arr, t) => { const f = ((((t % TAU) + TAU) % TAU) / TAU) * NK, k = Math.floor(f) % NK, w = f - Math.floor(f); return arr[k] * (1 - w) + arr[(k + 1) % NK] * w; };
    const KEEP_MARGIN = 0.94;
    // free: no correction into the shape (only for the cells added around the grid, which are cut at the outline anyway)
    const diskPt = (g, rho, b, free) => {
      const r = rho * KEEP_MARGIN * atK(g.rin, b);
      if (free) return { x: g.c.x + r * Math.cos(b), y: g.c.y + r * Math.sin(b) };
      // radially into the shape: radius fraction rho of the first crossing in the direction b (with a margin inside); a
      // point that would still lie outside the region (centre outside the region) goes inward along its ray to the
      // nearest point inside
      let x = g.c.x + r * Math.cos(b), y = g.c.y + r * Math.sin(b);
      if (!g.inside(x, y)) {
        for (let f = 0.95; f > 0.04; f -= 0.05) { const xx = g.c.x + f * r * Math.cos(b), yy = g.c.y + f * r * Math.sin(b); if (g.inside(xx, yy)) { x = xx; y = yy; break; } }
        g.moved++;
      }
      return { x, y };
    };
    // the largest radius fraction of the cell corners and of the nodes relative to the frame (the contraction to the
    // centre of buildMap, independent of the gap and of the borders)
    function rhoMaxOf(res, P0, cF, Fc) {
      let m = 0;
      const rho = (x, y) => Math.hypot(x, y) / (ZL.rayDist(Fc, Math.atan2(y, x)) || 1);
      res.cells.forEach((c) => { for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + (k * Math.PI) / 3; m = Math.max(m, rho(c.x + Math.cos(a) / Math.sqrt(3) - cF.x, c.y + Math.sin(a) / Math.sqrt(3) - cF.y)); } });
      P0.positions.forEach(([px, py]) => { m = Math.max(m, rho(px - cF.x, py - cF.y)); });
      return m;
    }
    // The areas toned against each other on the map (user, 7 November 2026: "Töne die Gebiete gegeneinander ab schon in der
    // großen Karte"): over the pale fill of its group each area gets a layer of the colour of its group at one of TONES
    // opacities; neighbouring areas of the same group get levels as far apart as possible (greedy, the areas with most
    // neighbours first). Under the borders of the areas, cut to the drawn regions of the groups as the regions that take
    // the clicks.
    const TONES = [0, 0.1, 0.2, 0.3];
    let toneCache = null;
    function toneLevels(EL) {
      if (toneCache && toneCache.EL === EL) return toneCache.lv;
      const res = EL.res, n = allAreas.length, nb = [...Array(n)].map(() => new Set());
      res.cells.forEach((c, i) => res.nb[i].forEach((d) => { if (d < 0) return; const a = res.lab[i], b = res.lab[d]; if (a !== b && res.group[i] === res.group[d]) { nb[a].add(b); nb[b].add(a); } }));
      const lv = new Array(n).fill(-1);
      [...Array(n).keys()].sort((a, b) => nb[b].size - nb[a].size || a - b).forEach((a) => {
        let best = 0, bestD = -1;
        TONES.forEach((_, t) => {
          const used = [...nb[a]].filter((b) => lv[b] >= 0).map((b) => lv[b]);
          const d = used.length ? Math.min(...used.map((x) => Math.abs(x - t))) : 9 - t;
          if (d > bestD) { bestD = d; best = t; }
        });
        lv[a] = best;
      });
      toneCache = { EL, lv };
      return lv;
    }
    // the outline of every area as a path: smoothed (Chaikin), or with hex = true along the edges of its cells (the same loops
    // before smoothing, drawn with "hexagonal"; the small world map follows the switch with it, todo B306)
    let softCache = null;
    function smoothUnits(EL, hex) {
      if (softCache && softCache.EL === EL) return hex ? softCache.hex : softCache.list;
      const { res, scale } = EL, C0 = window.AREA_CELLS;
      const mids = (P) => P.map((p, i) => { const q = P[(i + 1) % P.length]; return { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }; });
      const chaikin = (P) => { const Q = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; Q.push({ x: 0.75 * p.x + 0.25 * q.x, y: 0.75 * p.y + 0.25 * q.y }, { x: 0.25 * p.x + 0.75 * q.x, y: 0.25 * p.y + 0.75 * q.y }); }); return Q; };
      // groupLoops with the areas as labels gives the outline loops of every area (labelLoops of area-cells.js)
      const loops = C0.groupLoops({ cells: res.cells, nb: res.nb, group: res.lab, groupKeys: { length: allAreas.length } });
      const raw = loops.map((ls) => ls.map((l) => l.map((p) => ({ x: p.x * scale, y: p.y * scale }))));
      // the shared smoothed borders (todo B435): every area put together from the chains it shares with its neighbours
      const CB = window.AREA_CELL_BORDERS, S = CB ? CB.smooth(res, scale) : null;
      const pts = S ? raw.map((ls, i) => S.areaLoops[i] || []) : raw.map((ls) => ls.map((l) => chaikin(mids(l))));
      const toD = (L) => L.map((ls) => ls.map((P) => "M" + P.map((p) => p.x.toFixed(1) + "," + p.y.toFixed(1)).join("L") + "Z").join(""));
      const list = toD(pts), hexList = toD(raw);
      softCache = { EL, list, hex: hexList, pts, raw };
      return hex ? hexList : list;
    }
    function areaBox(folder) { const R = regions()[allAreas.indexOf(unitOf(folder))]; return R && R.box; }
    const groupBox = (key) => {
      const boxes = allAreas.filter((u) => u.F && u.F.key === key && u.folder).map((u) => areaBox(u.folder.folder)).filter(Boolean);
      return boxes.length ? { x0: Math.min(...boxes.map((b) => b.x0)), x1: Math.max(...boxes.map((b) => b.x1)), y0: Math.min(...boxes.map((b) => b.y0)), y1: Math.max(...boxes.map((b) => b.y1)) } : null;
    };
    // the box of a class: its path reaches beyond the outline (cells added for drawing, cut by the clip), so it is cut to the
    // box of the area
    const classBox = (path) => { const b = bboxOf(path), A = Z.folder && areaBox(Z.folder); return A ? { x0: Math.max(b.x0, A.x0), x1: Math.min(b.x1, A.x1), y0: Math.max(b.y0, A.y0), y1: Math.min(b.y1, A.y1) } : b; };
    // The contents of an area for "concepts", "theorems" or "both": the nodes of one view per folder
    // (concepts and theorems in one picture, see tests/make-area-interiors.js), so that the sectors and the places stay the same
    // when switching (user, 5 November 2026); theorems have ids "t.<id>"
    const viewCache = new Map();
    const isT = (id) => id.startsWith("t.");
    function interior(folder, inner) {
      const key = folder + "|" + inner;
      if (!viewCache.has(key)) {
        const I = INTER[folder];
        viewCache.set(key, I && { R: I.R, sectors: I.sectors, nodes: I.nodes.filter((n) => inner === "both" || (inner === "theorems") === isT(n[0])) });
      }
      return viewCache.get(key);
    }
    // Since 5 November 2026 (user: layout B of the sketch skizzen/zoom-layouts.html taken over) the inside of an area is
    // laid out by the method of the map one level deeper: the subareas are regions with organic borders and white
    // gaps, the own nodes lie in them, placed by their edges; the logical depth is shown by the shade of the nodes. Since
    // the second step of 5 November 2026 (user) the regions are sized by the importance of their nodes (1 + √degree) and
    // the nodes lie freely in their regions (freeNodes in area-interior-layouts.js), not on a regular grid. The
    // layouts are computed in advance (tests/make-area-interiors-map.js → shared_scripts/area-interiors-map-shape.js), one per folder,
    // for "both"; concepts and theorems show only their nodes of it. Frame: the shape of the area on the map. Layout A (sectors and rings): inner layout
    // "levels".
    const MAPDATA = window.AREA_INTERIORS_MAP || {}, ZL = window.ZOOM_LAYOUTS;
    const FRAME_KEY = "shape";
    // the entry of the register of a folder (area-data.js, todo B295)
    const areaOf = (folder) => window.AREA_DATA.get().areaOfFolder(folder);
    // the view of a folder (nodes with kind and depth, classes, edges; area-interior-layouts.js), in the order of
    // interior(folder, inner).nodes
    const viewsCache = new Map();
    function viewOf(folder, inner) {
      const key = folder + "|" + inner;
      if (!viewsCache.has(key)) {
        const a = areaOf(folder);
        viewsCache.set(key, ZL && a && INTER[folder] ? ZL.buildView(INTER[folder], window.AREA_DATA.get().data(a, "concepts") || {}, window.AREA_DATA.get().data(a, "theorems") || {}, inner) : null);
      }
      return viewsCache.get(key);
    }
    // the stored layout B of a folder for the frame of this page and the chosen layout (null if missing or made for other
    // nodes): "map" the layout by importance (shape), "even" the one with equal cells (shapeEven)
    function mapLayout(folder, layout) {
      const key = FRAME_KEY + ((layout || Z.layout) === "even" ? "Even" : "");
      const P0 = MAPDATA[folder] && MAPDATA[folder][key], I = INTER[folder];
      if (!P0 || !I || !ZL || P0.ids.length !== I.nodes.length || P0.ids.some((id, i) => id !== I.nodes[i][0])) return null;
      return P0;
    }
    const usesMap = (folder) => Z.layout !== "levels" && !!mapLayout(folder);
    // The class regions of a stored layout (organicShapes of area-cells.js, as on the map) in cell units times KQ, centred
    // on the frame; the largest radius fraction of their points relative to the frame (rhoMax, so that they can be pulled
    // a little inward and stay inside the outline); per class its cells, nearest to the centroid of the class first (places
    // for its name). Cached per folder and gap.
    const KQ = 20, regionsB = new Map();
    function classRegions(folder, P0, gapCells, organic) {
      const key = folder + "|" + Z.layout + "|" + gapCells.toFixed(2) + "|" + (organic ? "o" : "h");
      if (regionsB.has(key)) return regionsB.get(key);
      const res = ZL.unpack(P0);
      const F = res.frame, cF = pCentroid(F), Fc = F.map((p) => ({ x: p.x - cF.x, y: p.y - cF.y }));
      // organic borders (smoothed) or the raw edges of the hexagons, as on the map (switch "organic | hexagonal"). The grid
      // holds only the cells whose centres lie in the frame, so its border is a staircase of cell edges inside the outline
      // (user's report, 5 November 2026: white saw-tooth strip at "hexagonal"). The regions are therefore drawn on the grid
      // widened by a few rings of cells (each added cell takes the class most frequent among its neighbours) and cut at the
      // outline (clip path in buildMap); the stored cells and the places of the nodes stay as they are.
      const ext = extendCells(res, 16);
      const sh = window.AREA_CELLS.organicShapes(ext, KQ, gapCells * KQ, organic);
      // the corners of all cells and the nodes (independent of the gap and of the borders, so that switching them does not
      // move the nodes): the regions lie within them
      const rhoMax = rhoMaxOf(res, P0, cF, Fc);
      const anchors = P0.classes.map((c, ci) => {
        const cells = res.cells.filter((cell, i) => res.group[i] === ci);
        const mx = cells.reduce((s, q) => s + q.x, 0) / (cells.length || 1), my = cells.reduce((s, q) => s + q.y, 0) / (cells.length || 1);
        return cells.map((q) => ({ x: q.x, y: q.y, d: Math.hypot(q.x - mx, q.y - my) })).sort((a, b) => a.d - b.d).slice(0, 80);
      });
      const byClass = P0.classes.map((c, ci) => res.cells.filter((cell, i) => res.group[i] === ci).map((q) => ({ x: q.x, y: q.y })));
      // the edges of the stored cells (switch "show grid"), each once, in cell units
      const SQ = Math.sqrt(3), seen = new Set(), grid = [];
      res.cells.forEach((c) => {
        const pts = [...Array(6)].map((_, k) => { const a = Math.PI / 6 + (k * Math.PI) / 3; return [c.x + Math.cos(a) / SQ, c.y + Math.sin(a) / SQ]; });
        pts.forEach((p, k) => { const q = pts[(k + 1) % 6], key = Math.round((p[0] + q[0]) * 500) + "," + Math.round((p[1] + q[1]) * 500); if (!seen.has(key)) { seen.add(key); grid.push([p, q]); } });
      });
      const out = { res, d: sh.d, rhoMax, cF, Fc, anchors, byClass, grid, cellsAll: ext.cells.length };
      // room for the regions of every area at once (the layer of the whole map, area-subareas.js, todo B535) in a few settings
      if (regionsB.size > 4 * allAreas.length) regionsB.clear();
      regionsB.set(key, out);
      return out;
    }
    // the drawn outline of the zoomed area as points: the smoothed outline of the area or, with "hexagonal", its outline
    // along the edges of the cells
    const outlinePts = (g) => (state.organic === false && g.hexPoly ? g.hexPoly : g.poly);
    const ptsD = (P, dig = 2) => "M" + P.map((p) => p.x.toFixed(dig) + "," + p.y.toFixed(dig)).join("L") + "Z";
    // The map from the frame of a stored layout (cell units) to the picture: to(x, y) and back inv(x, y). The stored frame is the outline of the
    // area moved to its centroid and scaled, so a similarity carries it onto today's outline; if today's outline differs
    // (another grouping of the map, or the map computed again), the layout is mapped radially into it (diskPt). A
    // contraction m about the centre of the frame keeps the regions inside the outline.
    function frameMap(g, P0, m) {
      const F = P0.frame.map(([x, y]) => ({ x, y })), cF = pCentroid(F);
      const pre = (x, y) => ({ x: cF.x + (x - cF.x) * m, y: cF.y + (y - cF.y) * m });
      // a contraction about the centroid would carry points of a shape that is not star-shaped across its outline; the
      // similarity therefore keeps m = 1 (the regions end at the outline as the cells do)
      m = 1;
      const P = g.poly, cP = pCentroid(P), s = Math.sqrt(Math.abs(pArea(P) / pArea(F))), unit = Math.sqrt(Math.abs(pArea(P)));
      const dev = Math.max(...F.map((p) => pEdgeDist(P, cP.x + (p.x - cF.x) * s, cP.y + (p.y - cF.y) * s))) / unit;
      if (dev <= 0.02) return {
        mode: "similar", k: s * m, dev,
        to: (x, y) => { const q = pre(x, y); return { x: cP.x + (q.x - cF.x) * s, y: cP.y + (q.y - cF.y) * s }; },
        inv: (x, y) => ({ x: cF.x + (x - cP.x) / s / m, y: cF.y + (y - cP.y) / s / m }),
      };
      const Fc = F.map((p) => ({ x: p.x - cF.x, y: p.y - cF.y }));
      return {
        mode: "radial", k: s * m, dev, inv: null,
        to: (x, y) => { const q = pre(x, y), dx = q.x - cF.x, dy = q.y - cF.y, phi = Math.atan2(dy, dx); return diskPt(g, Math.hypot(dx, dy) / (ZL.rayDist(Fc, phi) || 1) / KEEP_MARGIN, phi); },
        toFree: (x, y) => { const q = pre(x, y), dx = q.x - cF.x, dy = q.y - cF.y, phi = Math.atan2(dy, dx); return diskPt(g, Math.hypot(dx, dy) / (ZL.rayDist(Fc, phi) || 1) / KEEP_MARGIN, phi, true); },
      };
    }
    // shades of the classes as in layout A (lightness 40 … 80 dealt out alternately); the nodes by depth, light (depth 1)
    // to dark (largest depth), in the colour of the group of the area (as the sketch)
    // The name of a subarea split into its code(s) and its title ("14A Foundations" -> code "14A", title "Foundations";
    // also lists and ranges such as "03C07, 03C13 …" or "05C05–05C60 …"); tip "Foundations (MSC 14A)" (user, 6 November
    // 2026: names without MSC codes, the code only in the tooltip). A name without a code stays as it is.
    // the classes inside an area are called subareas on the page (user, 7 November 2026: "Class -> Subarea"); the internal name
    // "Smaller classes" of the stored layouts is shown as "Smaller subareas"
    const subareaName = (n) => (n === "Smaller classes" ? "Smaller subareas" : n);
    function splitMsc(name) {
      const m = /^((?:\d{2}(?:[A-Z](?:\d{2})?)?)(?:\s*[,–-]\s*\d{2}(?:[A-Z](?:\d{2})?)?)*)\s+(\S[\s\S]*)$/.exec(name || "");
      if (!m || name.indexOf(String.fromCharCode(10)) >= 0) return { code: "", title: name, tip: name };
      return { code: m[1], title: m[2], tip: m[2] + " (MSC " + m[1] + ")" };
    }
    function classShades(base, k) {
      const half = Math.ceil(k / 2), levels = [...Array(k)].map((_, i) => (k === 1 ? 62 : 40 + (i * 40) / (k - 1)));
      return [...Array(k)].map((_, i) => { const L = levels[i % 2 ? half + (i - 1) / 2 : i / 2]; return { fill: hsl(base.h, Math.min(70, base.s), L), L }; });
    }
    // ------------------------------------------------------------ places of the nodes of an area on the map
    // (The landmarks of todo B122, the most important theorems drawn on the map, were removed on 7 November 2026: the
    // nodes on the map come with the most important first anyway.)
    // The places of all nodes of an area on the map, computed as inside the area (buildMap): the stored layout shapeEven,
    // the frame of the area (keepShape, frameMap), a node beyond the outline on the nearest cell of its class inside it.
    // Cached per layout of the map.
    let placesCache = null;
    function areaPlaces(folder) {
      const EL = api.layoutE();
      if (!EL || !ZL) return null;
      if (!placesCache || placesCache.EL !== EL) placesCache = { EL, m: new Map() };
      if (placesCache.m.has(folder)) return placesCache.m.get(folder);
      let out = null;
      const u = unitOf(folder), P0 = mapLayout(folder, "even"), I = interior(folder, "both"), V = viewOf(folder, "both");
      if (u && P0 && I && V) {
        smoothUnits(EL);
        const g = { folder, u, c: { x: u.x, y: u.y } };
        keepShape(g);
        if (g.poly && g.poly.length >= 3) {
          g.tv = targetView(folder);
          const fm = frameMap(g, P0, 1), res = ZL.unpack(P0), sy = g.B / I.R;
          const P = I.nodes.map((n, i) => {
            const vn = V.nodes[i], q = P0.positions[vn.bi];
            let p = fm.to(q[0], q[1]);
            if (!g.inside(p.x, p.y)) {
              let bd = Infinity;
              const p0 = p;
              res.cells.forEach((cell, ci) => { if (res.group[ci] !== vn.cls) return; const m = fm.to(cell.x, cell.y), d = Math.hypot(m.x - p0.x, m.y - p0.y); if (d < bd && g.inside(m.x, m.y)) { bd = d; p = m; } });
            }
            return { x: p.x, y: p.y, r: Math.max(0.6, n[3] * sy), n, vn };
          });
          out = { u, g, P0, fm, V, P, res, base: hexHsl(u.F.color) };
        }
      }
      placesCache.m.set(folder, out);
      return out;
    }
    // The box of a subarea on the map (click rule, todo B189: a double click on a subarea or a node fills FILL_SHARE of the free
    // picture with it): the region of its class as the area in focus draws it (classRegions without a gap, mapped with the frame
    // of the stored layout, fm.toFree or fm.to as in drawClassRegions of area-interior.js), cut to the box of the area as the
    // region is cut to the outline of the area
    const subBoxCache = new Map();
    function subareaBox(folder, ci) {
      const AP = areaPlaces(folder), A = areaBox(folder);
      if (!AP) return A || null;
      const ck = folder + "|" + ci;
      if (subBoxCache.has(ck) && subBoxCache.get(ck).AP === AP) return subBoxCache.get(ck).B;
      const R = classRegions(folder, AP.P0, 0, state.organic !== false), d = R && R.d[ci], toR = AP.fm.toFree || AP.fm.to;
      let B = A || null;
      if (d) {
        const NUM = /(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, xs = [], ys = [];
        let m;
        while ((m = NUM.exec(d))) { const q = toR(+m[1] / KQ, +m[2] / KQ); xs.push(q.x); ys.push(q.y); }
        if (xs.length) {
          B = { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
          if (A) B = { x0: Math.max(B.x0, A.x0), x1: Math.min(B.x1, A.x1), y0: Math.max(B.y0, A.y0), y1: Math.min(B.y1, A.y1) };
        }
      }
      subBoxCache.set(ck, { AP, B });
      return B;
    }
    // the subarea of a method in its home area: its codes (subarea if it is an MSC code, msc5, msc) against the codes of the members
    // of every class, also a class of a shorter code (26 for 26A15); else the first class of the same main number; -1 without
    // any (the map, the methods on the map and the legend of the proof tree use it alike)
    function methodClass(folder, m) {
      const AP = areaPlaces(folder);
      if (!AP || !m) return -1;
      const codeOf = (x) => (/^(\d{2}[A-Z]?\d{0,2})/.exec(String(x || "")) || [])[1] || "";
      const mem = AP.P0.classes.map((cl) => (cl.members || [cl.name]).map(codeOf).filter(Boolean));
      const cands = [m.subarea, m.msc5].concat(m.msc || []).filter((x) => /^\d{2}/.test(x || ""));
      for (const code of cands) { const i = mem.findIndex((L) => L.some((y) => y === code || y.startsWith(code) || code.startsWith(y))); if (i >= 0) return i; }
      for (const code of cands) { const i = mem.findIndex((L) => L.some((y) => y.slice(0, 2) === code.slice(0, 2))); if (i >= 0) return i; }
      return -1;
    }
    // the shades of the subareas of an area (as on the map in focus)
    function classFills(folder) {
      const P0 = mapLayout(folder), u = unitOf(folder);
      if (!P0 || !u || !u.F) return [];
      return classShades(hexHsl(u.F.color), P0.classes.length);
    }
    return { unitOf, nameOf, regions, geoFor, keepShape, atK, KEEP_MARGIN, diskPt, TONES, toneLevels, smoothUnits, areaBox, groupBox, classBox, isT, interior, MAPDATA, ZL, FRAME_KEY, areaOf, viewOf, mapLayout, usesMap, KQ, classRegions, outlinePts, ptsD, frameMap, subareaName, splitMsc, classShades, areaPlaces, subareaBox, methodClass, classFills };
  } };
})();
