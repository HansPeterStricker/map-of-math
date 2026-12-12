// The one drawer of the regions of the subareas of an area on the page areas.html (todo B535, plan reports/B535 2026-11-18
// Schalter Teilgebiete/plan.md, T2; guideline R3 of graphs/CLAUDE.md): the class regions of a stored layout with the gap and
// the borders of the toolbar, cut at the outline of the area, and the lit outlines of single subareas. Moved out of
// area-interior.js (drawClassRegions, classOutlines). The inside of an area (in focus, side by side; area-interior.js) and the
// layer of the whole map (the switch "Subareas", area-subareas.js) call it; they differ only in its input.
//   State: none.
//   deps: el, insetPoly of area-util.js; classRegions, outlinePts, ptsD, KQ of area-geometry.js.
//   api: draw(parent, spec) -> { layer, regionPaths, clipD, clipPath, outlines(marks) }
//     spec: folder; geo (the geometry of the area: keepShape of area-geometry.js); P0 (the stored layout); fm (frameMap of geo
//           and P0); shades ([{ fill }] per subarea, classShades); gapCells (the gap between the subareas in cells); smoothLines
//           (the borders as smoothed lines over the hexagonal regions, "Smooth borders", todo B1135, or along the cells); grid (the cells as thin lines); idOf(base) (the ids of the clip paths, one
//           set per drawing); wire(path, ci) (the mouse on the region of the subarea ci, or nothing)
//     layer: g.zoom-klassen-ebene, the first child of parent; regionPaths: path.zoom-sektor.zoom-klasse per subarea;
//     clipD, clipPath: the outline of the area moved inward by the gap, as path data and as the path of the clip;
//     outlines(marks): the closed outlines of the subareas named, marks [[ci, cls]] with cls a class beside klasse-umriss
//     ("gewaehlt", "zeige", "fokus"); an entry with ci null draws nothing; every call replaces the outlines drawn before
// Loaded after area-geometry.js and before area-interior.js.
(function () {
  "use strict";
  window.AREA_CLASS_REGIONS = { create(deps) {
    const { el, insetPoly, classRegions, outlinePts, ptsD, KQ } = (window.AREA_DEPS || ((d) => d))(deps, "area-class-regions.js");
    // The class regions of layout B with the gap and the borders of the toolbar and the grid of the inside, in a layer of
    // their own at the bottom of parent (todo B106: "gap", "organic | hexagonal" and "show grid" renew only this layer; the
    // nodes keep their places, since the map of the frame does not depend on the gap or the borders)
    const LINE_INSET = 1 / 3;
    // the parts of the polylines of d (M, L and Z only) inside the polygon poly ([{x, y}] or [[x, y]]), as path data
    function cutToPoly(d, poly) {
      const P = poly.map((p) => (Array.isArray(p) ? { x: p[0], y: p[1] } : p)), n = P.length;
      const inside = (x, y) => { let c = false; for (let i = 0, j = n - 1; i < n; j = i++) { const a = P[i], b = P[j]; if ((a.y > y) !== (b.y > y) && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) c = !c; } return c; };
      // the parameters t in (0, 1) where the segment p-q crosses an edge of the polygon, sorted
      const cuts = (p, q) => {
        const ts = [], rx = q.x - p.x, ry = q.y - p.y;
        for (let i = 0, j = n - 1; i < n; j = i++) {
          const a = P[j], sx = P[i].x - a.x, sy = P[i].y - a.y, den = rx * sy - ry * sx;
          if (!den) continue;
          const t = ((a.x - p.x) * sy - (a.y - p.y) * sx) / den, u = ((a.x - p.x) * ry - (a.y - p.y) * rx) / den;
          if (t > 0 && t < 1 && u >= 0 && u <= 1) ts.push(t);
        }
        return ts.sort((x, y) => x - y);
      };
      const lines = [], f = (v) => v.toFixed(2);
      let cur = null;
      const put = (p) => { if (!cur) lines.push((cur = [])); cur.push(p); };
      d.split(/(?=M)/).forEach((part) => {
        const pts = (part.match(/-?\d+(?:\.\d+)?/g) || []).map(Number), L = [];
        for (let k = 0; k + 1 < pts.length; k += 2) L.push({ x: pts[k], y: pts[k + 1] });
        if (/Z\s*$/i.test(part) && L.length) L.push(L[0]);
        cur = null;
        L.forEach((q, k) => {
          if (!k) { if (inside(q.x, q.y)) put(q); return; }
          const p = L[k - 1];
          let inNow = inside(p.x, p.y);
          cuts(p, q).forEach((t) => { const c = { x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t }; if (inNow) { put(c); cur = null; } else put(c); inNow = !inNow; });
          if (inNow) put(q); else cur = null;
        });
      });
      return lines.filter((l) => l.length > 1).map((l) => "M" + l.map((p) => f(p.x) + "," + f(p.y)).join("L")).join("");
    }
    function draw(parent, spec) {
      const { folder, geo, P0, fm, shades, gapCells, smoothLines, grid, idOf, wire } = spec;
      const NUM = /(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g;
      const R = classRegions(folder, P0, gapCells, false);
      const w = el("g", { class: "zoom-klassen-ebene" });
      parent.insertBefore(w, parent.firstChild);
      // the regions reach the outline (the grid widened in classRegions, cut here at the outline, which is moved inward by
      // the gap between the classes); only the drawing, the nodes keep their places
      const toR = fm.toFree || fm.to, clipId = idOf("zoom-klassen-clip");
      const clipD = ptsD(insetPoly(outlinePts(geo), gapCells * fm.k));
      const clipPath = el("path", { d: clipD }, el("clipPath", { id: clipId }, el("defs", {}, w)));
      const gR = el("g", { class: "zoom-klassen", "clip-path": `url(#${clipId})` }, w);
      const regionPaths = [], toD = (d) => d.replace(NUM, (m, x, y) => { const q = toR(+x / KQ, +y / KQ); return q.x.toFixed(2) + "," + q.y.toFixed(2); });
      // The regions keep their cells and draw no border; the borders between two subareas are one line, each border once
      // (todo B1141; user, 10 December 2026: "Borders dürfen nur einmal erscheinen, nicht hex und smooth gleichzeitig"):
      // with "Smooth borders" the chains smoothed close to the cells (organic "near"; todo B1135, S465, S503), else the chains
      // along the cells. The borders of the area itself are the lines of the map (or of the focus). The stroke of a region
      // stays only where a style gives it --klasse-strich (the soft edge of the landscapes, area-graph.css). With a gap
      // (Experimental) the white gap is the border.
      const once = R.lines ? R.lines(smoothLines ? "near" : "raw") : null;
      const loopD = smoothLines ? classRegions(folder, P0, gapCells, "near").d.map(toD) : null;
      R.d.forEach((d, ci) => {
        const path = regionPaths[ci] = el("path", { d: toD(d), fill: shades[ci].fill, style: "--lt:" + shades[ci].fill + ";stroke:var(--klasse-strich, none) !important", "fill-rule": "evenodd", class: "zoom-sektor zoom-klasse mit-linie", "data-ci": ci }, gR);
        if (wire) wire(path, ci);
      });
      // The lines are cut at the outline moved inward by a third of a cell: the regions are drawn on the widened grid, so in the
      // strip between the cells of the area and its outline a border between two widened cells can run along the outline,
      // next to the border of the area (twice, todo B1141); a border that meets the outline ends a third of a cell before it.
      if (once != null) el("path", { d: cutToPoly(toD(once), insetPoly(outlinePts(geo), (gapCells + LINE_INSET) * fm.k)), class: "zoom-klasse-linie", style: "fill:none !important" }, gR);
      // switch "show grid": the cells of the inside as thin lines (an own, finer grid, not a division of the cells of the map)
      if (grid) el("path", { class: "zell-gitter", d: R.grid.map(([p, q]) => { const a = toR(p[0], p[1]), b = toR(q[0], q[1]); return "M" + a.x.toFixed(2) + "," + a.y.toFixed(2) + "L" + b.x.toFixed(2) + "," + b.y.toFixed(2); }).join("") }, gR);
      // The lit outline of a class (hovered or selected) as a closed line (user, 7 November 2026: "Grenze des Teilgebietes …
      // vollständig ziehen"): inside along the fine border of its cells, cut where the regions are cut; where the class meets
      // the border of the area along that border (the outline of the area, cut to the class). The strokes are cut in half by
      // the clips, hence twice as wide.
      let gHi = null;
      function outlines(marks) {
        if (gHi) gHi.remove();
        gHi = el("g", { class: "klassen-umrisse" }, w);
        marks.forEach(([ci, cls]) => {
          if (ci == null || !regionPaths[ci]) return;
          const d = regionPaths[ci].getAttribute("d"), id = idOf("klasse-clip-" + cls);
          el("path", { d, "clip-rule": "evenodd" }, el("clipPath", { id }, el("defs", {}, gHi)));
          el("path", { d: loopD ? loopD[ci] : d, class: "klasse-umriss " + cls, "clip-path": `url(#${clipId})` }, gHi);
          el("path", { d: clipD, class: "klasse-umriss " + cls, "clip-path": `url(#${id})` }, gHi);
        });
      }
      return { layer: w, regionPaths, clipD, clipPath, outlines };
    }
    return { draw };
  } };
})();
