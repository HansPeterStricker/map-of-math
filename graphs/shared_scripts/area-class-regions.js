// The one drawer of the regions of the subareas of an area on the page areas.html (todo B535, plan reports/B535 2026-11-18
// Schalter Teilgebiete/plan.md, T2; guideline R3 of graphs/CLAUDE.md): the class regions of a stored layout with the gap and
// the borders of the toolbar, cut at the outline of the area, and the lit outlines of single subareas. Moved out of
// area-interior.js (drawClassRegions, classOutlines). The inside of an area (in focus, side by side; area-interior.js) and the
// layer of the whole map (the switch "Subareas", area-subareas.js) call it; they differ only in its input.
//   State: none.
//   deps: el, insetPoly of area-util.js; classRegions, outlinePts, ptsD, KQ of area-geometry.js.
//   api: draw(parent, spec) -> { layer, regionPaths, clipD, clipPath, outlines(marks) }
//     spec: folder; geo (the geometry of the area: keepShape of area-geometry.js); P0 (the stored layout); fm (frameMap of geo
//           and P0); shades ([{ fill }] per subarea, classShades); gapCells (the gap between the subareas in cells); organic
//           (borders smoothed or along the cells); grid (the cells as thin lines); idOf(base) (the ids of the clip paths, one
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
    function draw(parent, spec) {
      const { folder, geo, P0, fm, shades, gapCells, organic, grid, idOf, wire } = spec;
      const NUM = /(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g;
      const R = classRegions(folder, P0, gapCells, organic);
      const w = el("g", { class: "zoom-klassen-ebene" });
      parent.insertBefore(w, parent.firstChild);
      // the regions reach the outline (the grid widened in classRegions, cut here at the outline, which is moved inward by
      // the gap between the classes); only the drawing, the nodes keep their places
      const toR = fm.toFree || fm.to, clipId = idOf("zoom-klassen-clip");
      const clipD = ptsD(insetPoly(outlinePts(geo), gapCells * fm.k));
      const clipPath = el("path", { d: clipD }, el("clipPath", { id: clipId }, el("defs", {}, w)));
      const gR = el("g", { class: "zoom-klassen", "clip-path": `url(#${clipId})` }, w);
      const regionPaths = [];
      R.d.forEach((d, ci) => {
        const path = regionPaths[ci] = el("path", { d: d.replace(NUM, (m, x, y) => { const q = toR(+x / KQ, +y / KQ); return q.x.toFixed(2) + "," + q.y.toFixed(2); }), fill: shades[ci].fill, "fill-rule": "evenodd", class: "zoom-sektor zoom-klasse" }, gR);
        if (wire) wire(path, ci);
      });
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
          el("path", { d, class: "klasse-umriss " + cls, "clip-path": `url(#${clipId})` }, gHi);
          el("path", { d: clipD, class: "klasse-umriss " + cls, "clip-path": `url(#${id})` }, gHi);
        });
      }
      return { layer: w, regionPaths, clipD, clipPath, outlines };
    }
    return { draw };
  } };
})();
