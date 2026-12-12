// Drawing of the graph of the areas (graphs/areas.html; todo B164, plan reports/2026-11-10 B164 Umbau area-zoom/plan.md,
// task 23; spec spec.md there, section 4): the sectors and regions with their borders and the hexagon grid (fillSectors,
// setGrid), the change map ⇄ circle (morphData, drawMorph), the points (fillNode), the names of the groups and on the circle,
// the outlines of the groups, the background. Moved unchanged out of area-graph.js.
//   State: morphCache, groupLabelInfo (the names of the groups placed last).
//   deps: AL, SZ, box, layers, state, svg, tip (objects of fixed identity of area-graph.js); GEO, GROUPS, P, allAreas,
//         layoutE, radius (the api of area-graph-layout.js); el, moveTip (callbacks into area-graph.js); smallSectors() (the
//         regions of the groups, the borders of the areas and the coast along the small hexagons of the subareas, or null;
//         smallSectors of area-geometry.js, todo B1055).
//   api: fmt, fillSectors, setGrid, fillNode, GROUP_NAMES_IN_PICTURE, GROUP_NAMES_ON_CIRCLE, circleNames, groupOutlines, paintBg, drawGroupNames,
//        groupLabelList, morphData (for tests/test-circle-areas.js), drawGroupArc (the name of a group on an arc).
// Loaded before area-graph.js, which creates it (window.AREA_GRAPH_DRAW.create).
(function () {
  "use strict";
  window.AREA_GRAPH_DRAW = { create(deps) {
    const { AL, GEO, GROUPS, P, SZ, allAreas, box, layers, layoutE, radius, state, svg, tip, el, moveTip, smallSectors } = (window.AREA_DEPS || ((d) => d))(deps, "area-graph-draw.js");
  const fmt = (p) => p.x.toFixed(1) + "," + p.y.toFixed(1);
  const CR = window.AREA_CIRCLE_RULES;
  // the grid of the cells of the map (switch "show grid"), a single path in the layer of the sectors
  const gridPath = (EL, ps) => el("path", { class: "zell-gitter", d: (ps || window.AREA_CELLS.paths(EL.res, EL.scale)).grid, opacity: state.mix.toFixed(3) });
  function fillSectors(EL, shapes) {
    const level = state.level, R = GEO[level].R, gSectors = layers.gSectors;
    gSectors.innerHTML = "";
    // groups (level of areas): pale arcs on the circle (A), fading into pale areas around the points (C)
    if (level === "areas" && AL) {
      const step = (2 * Math.PI) / GROUPS.areas.total, fadeA = 1 - state.mix;
      // todo B109: between the two layouts every region morphs into its arc (see morphData)
      const M = EL && state.mix > 0 && state.mix < 1 ? morphData(EL, shapes, R) : null;
      if (M) drawMorph(M, gSectors);
      // the names of the groups on the circle (user, 7 November 2026: "Gruppenname im Kreis doch außerhalb des Kreises. Und
      // etwas klein."): in a layer above the bands, on arcs outside the ring of the points and their names, centred over
      // the arc of the group, turned on the lower half so that they read from left to right; in two lines when one does not
      // fit the arc; about 16 px on the screen (times "Font size"), semibold in a dark shade of the colour of the group,
      // no small capitals. No wide stroke behind a text path (the browser draws it letter by letter).
      if (layers.gCircleNames) layers.gCircleNames.remove();
      layers.gCircleNames = null;
      if (GROUP_NAMES_ON_CIRCLE && fadeA >= 0.02 && layers.gNodes && layers.gNodes.parentNode === svg) {
        layers.gCircleNames = el("g", { class: "kreis-namen" });
        svg.insertBefore(layers.gCircleNames, layers.gNodes);
      }
      const CN = circleNames(), FSC = CN.FSC, LH = CN.LH;
      GROUPS.areas.forEach((g) => {
        if (!g.F || g.F.gray || fadeA < 0.02) return;
        const a0 = -Math.PI / 2 + (g.from - 0.4) * step, a1 = -Math.PI / 2 + (g.to + 0.4) * step, rIn = R - 26, rOut = R + 24, large = a1 - a0 > Math.PI ? 1 : 0;
        if (!M) {
          const path = el("path", { class: "gruppe-flaeche", d: `M${fmt(P(rIn, a0))}L${fmt(P(rOut, a0))}A${rOut},${rOut} 0 ${large} 1 ${fmt(P(rOut, a1))}L${fmt(P(rIn, a1))}A${rIn},${rIn} 0 ${large} 0 ${fmt(P(rIn, a0))}Z`, fill: g.F.pale, "fill-opacity": (0.16 * fadeA).toFixed(3) }, gSectors);
          groupTip(path, g.F);
        }
        // the name glides from the middle of its region on the map to its place (todo B109): the whole name is moved
        if (!layers.gCircleNames) return;
        const info = CN.groups.get(g), wrap = drawGroupArc(layers.gCircleNames, { a0, a1, r0: info.r, lines: info.lines, colour: g.F.color, FSC, LH, width: CN.width, idPrefix: "kreis-bahn-" + g.F.key, opacity: fadeA });
        const c = wrap.firstBase, q = (M && M.groupCentre.get(g.F.key)) || c, k = state.mix;
        wrap.setAttribute("transform", `translate(${((q.x - c.x) * k).toFixed(1)},${((q.y - c.y) * k).toFixed(1)})`);
      });
      // E2: the regions of the groups from the cells, with organic borders and gaps as in the sketch (only the drawing)
      if (EL && !M && state.mix > 0.02) {
        const ps = window.AREA_CELLS.paths(EL.res, EL.scale), r = EL.res;
        let hexOutline = null;
        // while the subareas are drawn along the small hexagons (todo B1055) the regions and borders follow them
        const small = shapes ? null : smallSectors();
        // the regions keep their hexagons; with "Smooth borders" every border is drawn as a smoothed line (todo
        // B1135; user, 10 December 2026, S465: "nicht die kompletten gebiete, die bleiben hex wie sie sind: nur die
        // "Zickzack"-Grenze glätten"; S503: close to the cells): the staircase of the small hexagons smoothed (lines of
        // area-small-borders.js), else the shared chains smoothed close to the cells (area-cell-borders.js); fills without a stroke
        const lines = shapes || !state.organic ? null : small ? small.lines : window.AREA_CELLS.organicShapes(EL.res, EL.scale, 0, "near");
        // Each border once (todo B1141; user, 10 December 2026: "Borders dürfen nur einmal erscheinen, nicht hex und smooth
        // gleichzeitig"): along the small hexagons the borders are the chains between two areas, each drawn once, those between
        // two groups in the path karte-gruppe-linie, those inside a group in zell-grenze; the regions of the groups draw no
        // border (a lit group is drawn again by groupOutlines). Until then every region drew its closed outline, so every
        // inner border lay twice or three times on the map.
        const once = small && small.borders ? small.borders(!!state.organic) : null;
        AL.GROUPS.forEach((F) => {
          const g = r.groupKeys.indexOf(F.key);
          if (g < 0) return;
          // opaque land under the pale fill of the group, so that the marine blue sea does not shine through (user,
          // 6 November 2026)
          el("path", { class: "land", d: shapes ? shapes.d[g] : small ? small.groups[g] : ps.fill.get(g), "fill-rule": "evenodd", fill: "#fbfaf6", "fill-opacity": Math.min(1, state.mix).toFixed(3) }, gSectors);
          // the region of the group as one outline (also with hexagonal borders and no gap), so that a lit group shows only its
          // outer border, not the border of every cell (user, 7 November 2026)
          if (!shapes && !hexOutline) hexOutline = window.AREA_CELLS.organicShapes(EL.res, EL.scale, 0, false);
          const gp = el("path", { class: "gruppe-flaeche karte-gruppe", d: shapes ? shapes.d[g] : small ? small.groups[g] : hexOutline ? hexOutline.d[g] : ps.fill.get(g), "fill-rule": "evenodd", fill: F.pale, "fill-opacity": (0.16 * state.mix).toFixed(3) }, gSectors);
          // the border of the group always as a thin line in its colour (user, 7 November 2026)
          gp.style.setProperty("--gc", F.color);
          if (once) { gp.classList.add("mit-linie"); if (lines) gp.dataset.line = lines.d[g]; }
          else if (lines) {
            gp.classList.add("mit-linie");
            gp.dataset.line = lines.d[g];
            el("path", { class: "karte-gruppe-linie", d: lines.d[g], fill: "none" }, gSectors).style.setProperty("--gc", F.color);
          }
          groupTip(gp, F);
        });
        // borders between the areas: organic with "organic borders", cut to the drawn regions of the groups
        let clip = null;
        if (shapes) { const id = "e2-clip"; const cp = el("clipPath", { id }, el("defs", {}, gSectors)); el("path", { d: shapes.d.join(""), "clip-rule": "evenodd" }, cp); clip = `url(#${id})`; }
        if (once) {
          el("path", { class: "zell-grenze", d: once.area, opacity: state.mix.toFixed(3) }, gSectors);
          el("path", { class: "karte-gruppe-linie", d: once.group, fill: "none", opacity: state.mix.toFixed(3) }, gSectors);
        } else {
          el("path", Object.assign({ class: "zell-grenze", d: shapes ? shapes.units || ps.unitBorder : lines ? lines.units : ps.unitBorder, opacity: state.mix.toFixed(3) }, clip ? { "clip-path": clip } : {}), gSectors);
          el("path", { class: "gruppe-rand", d: shapes ? shapes.d.join("") : lines ? lines.d.join("") : ps.groupBorder, opacity: state.mix.toFixed(3) }, gSectors);
        }
        // the coast (outline of the whole land) always, thin and muted, on every background and independent of "Show borders"
        // (todo B433; user, 16 November 2026: "Küstenlinie IMMER zeichnen, aber dezent"); one line for map and small map
        if (!shapes && !lines && !small && !hexOutline) hexOutline = window.AREA_CELLS.organicShapes(EL.res, EL.scale, 0, false);
        el("path", { class: "kueste", d: shapes ? shapes.coast : lines ? lines.coast : small ? small.coast : hexOutline.coast, opacity: state.mix.toFixed(3) }, gSectors);
        // switch "show grid" (user, 5 November 2026): every edge of the cells of the map as a thin line
        if (state.grid) gSectors.appendChild(gridPath(EL, ps));
      }
    }
    // sectors (level of classes): pale wedges in the colour of the folder, the name on an arc outside the names
    if (level === "classes") {
      const step = (2 * Math.PI) / GROUPS.classes.total;
      GROUPS.classes.forEach((g, gi) => {
        const a0 = -Math.PI / 2 + (g.from - 0.35) * step, a1 = -Math.PI / 2 + (g.to + 0.35) * step;
        const rIn = R - 40, rOut = R + 195, large = a1 - a0 > Math.PI ? 1 : 0;
        el("path", { d: `M${fmt(P(rIn, a0))}L${fmt(P(rOut, a0))}A${rOut},${rOut} 0 ${large} 1 ${fmt(P(rOut, a1))}L${fmt(P(rIn, a1))}A${rIn},${rIn} 0 ${large} 0 ${fmt(P(rIn, a0))}Z`, class: "sektor" + (g.gray ? " grau" : ""), fill: g.gray ? "#b9ad9a" : g.folder.color }, gSectors);
        const m = (a0 + a1) / 2, low = Math.sin(m) > 0, rT = rOut + (low ? 26 : 10), half = Math.PI / 2;
        const id = "sektor-" + gi;
        el("path", { id, d: `M${fmt(P(rT, low ? m + half : m - half))}A${rT},${rT} 0 0 ${low ? 0 : 1} ${fmt(P(rT, low ? m - half : m + half))}`, fill: "none", stroke: "none" }, gSectors);
        const t = el("text", { class: "sektor-name" }, gSectors);
        const full = g.gray ? "No folder yet" : g.folder.name, room = Math.max(3, Math.floor(((a1 - a0) * rT) / 9.5));
        el("textPath", { href: "#" + id, startOffset: "50%", "text-anchor": "middle" }, t).textContent = full.length <= room ? full : full.slice(0, room - 1).replace(/[\s,;]+\S*$/, "") + " …";
        el("title", {}, t).textContent = full;
      });
    }
    // the names of the groups (E2) come last, after the names of the points (they avoid them)
    layers.gNames = el("g", { class: "gruppen-namen" }, gSectors);
  }
  // The name of a group on an arc outside a circle (the circle of the areas, todo B163): its lines centred over the arc from a0 to a1, turned on the lower half so that they read from left to
  // right. Radii of the base lines beyond r0: upper half, the first line outermost (the letters point outwards); lower half,
  // the first line innermost (the letters point inwards, the inner line is higher on the screen). o: a0, a1, r0, lines, colour
  // (of the group, the text in a dark shade of it), FSC (font size), LH (line height), width(line), idPrefix (of the paths),
  // opacity. Returns the group of the name; its member firstBase is the middle of the first base line (the caller moves it).
  function drawGroupArc(parent, o) {
    const { a0, a1, lines, FSC, LH, width } = o, m = (a0 + a1) / 2, low = Math.sin(m) > 0;
    const radii = lines.map((_, i) => (low ? o.r0 + 0.8 * FSC + i * LH : o.r0 + 0.2 * FSC + (lines.length - 1 - i) * LH));
    const wrap = el("g", {}, parent);
    lines.forEach((line, i) => {
      const r = radii[i], half = Math.min(Math.PI * 0.9, Math.max((a1 - a0) / 2, (0.65 * width(line)) / r)), id = o.idPrefix + "-" + i;
      const from = P(r, low ? m + half : m - half), to = P(r, low ? m - half : m + half);
      el("path", { id, d: `M${fmt(from)}A${r.toFixed(1)},${r.toFixed(1)} 0 0 ${low ? 0 : 1} ${fmt(to)}`, fill: "none", stroke: "none" }, wrap);
      const t = el("text", { class: "gruppe-name kreis", opacity: (o.opacity == null ? 1 : o.opacity).toFixed(3) }, wrap);
      t.style.fill = darkOf(o.colour);
      t.style.fontSize = `calc(${FSC.toFixed(2)}px * var(--zf, 1))`;
      el("textPath", { href: "#" + id, startOffset: "50%", "text-anchor": "middle" }, t).textContent = line;
    });
    wrap.firstBase = P(radii[0], m);
    return wrap;
  }
  // Todo B109 (user, 5 November 2026: "the areas should transform seamlessly into the arc segments"): every region of
  // the map becomes its segment of the circle. The circle A shows one arc per group (radii R - 26 to R + 24, 0.4 slots
  // beyond its first and last area); it is divided into one segment per area at the borders of the slots. The outline of
  // every region (group: the drawn loop with gap and organic borders; area: its smoothed outline) is resampled by arc
  // length to n points, its segment likewise, both with the same orientation, and the starting point is chosen so that
  // the two shapes, each about its centroid, are closest; every frame draws the linear blend (mix 1 = map). Further
  // loops of a region (rare) shrink towards its centroid. Computed once per map, radius, gap and kind of borders.
  let morphCache = null;
  function morphData(EL, shapes, R) {
    const key = [state.frame, R, state.gap].join("|");
    if (morphCache && morphCache.EL === EL && morphCache.key === key) return morphCache;
    const C = window.AREA_CELLS, res = EL.res, sc = EL.scale, step = (2 * Math.PI) / GROUPS.areas.total, rIn = R - 26, rOut = R + 24;
    const scaled = (l) => l.map((p) => ({ x: p.x * sc, y: p.y * sc }));
    const mids = (Q) => Q.map((p, i) => { const q = Q[(i + 1) % Q.length]; return { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }; });
    const chaikin = (Q) => { const out = []; Q.forEach((p, i) => { const q = Q[(i + 1) % Q.length]; out.push({ x: 0.75 * p.x + 0.25 * q.x, y: 0.75 * p.y + 0.25 * q.y }, { x: 0.25 * p.x + 0.75 * q.x, y: 0.25 * p.y + 0.75 * q.y }); }); return out; };
    const gLoops = shapes && shapes.pts ? shapes.pts : C.groupLoops(res).map((ls) => ls.map(scaled));
    const uLoops = C.groupLoops({ cells: res.cells, nb: res.nb, group: res.lab, groupKeys: { length: allAreas.length } }).map((ls) => ls.map(scaled));
    // the segment of the ring between two angles and the pairing of the loops: the rules of the circle (area-circle-rules.js,
    // todo B163, R3)
    const ring = (a0, a1) => CR.arcRing(a0, a1, rIn, rOut), pair = CR.pairLoops;
    const groups = [], units = [], groupCentre = new Map();
    GROUPS.areas.forEach((g) => {
      if (!g.F || g.F.gray) return;
      const gi = res.groupKeys.indexOf(g.F.key);
      if (gi < 0) return;
      const o = pair(gLoops[gi], ring(-Math.PI / 2 + (g.from - 0.4) * step, -Math.PI / 2 + (g.to + 0.4) * step), 360);
      if (!o) return;
      o.F = g.F;
      groups.push(o);
      groupCentre.set(g.F.key, o.cen);
      // the segments of the areas: from the borders of their slots; the first and the last reach the ends of the arc
      let pos = g.from;
      g.forEach((u, k) => {
        const end = 2 * ((u.angle + Math.PI / 2) / step) - pos, s0 = k === 0 ? g.from - 0.4 : pos, s1 = k === g.length - 1 ? g.to + 0.4 : end;
        pos = end;
        const i = allAreas.indexOf(u), ou = i >= 0 ? pair(uLoops[i], ring(-Math.PI / 2 + s0 * step, -Math.PI / 2 + s1 * step), 140) : null;
        if (ou) units.push(ou);
      });
    });
    morphCache = { EL, key, groups, units, groupCentre };
    return morphCache;
  }
  function drawMorph(M, gSectors) {
    const m = state.mix;
    const loopsAt = (o) => {
      const c = { x: o.cenDst.x + (o.cen.x - o.cenDst.x) * m, y: o.cenDst.y + (o.cen.y - o.cenDst.y) * m };
      const main = o.src.map((a, i) => { const b = o.dst[i]; return { x: b.x + (a.x - b.x) * m, y: b.y + (a.y - b.y) * m }; });
      return [main].concat(o.extra.map((E) => E.map((p) => ({ x: c.x + (p.x - o.cen.x) * m, y: c.y + (p.y - o.cen.y) * m }))));
    };
    const dOf = (ls) => ls.map((Q) => "M" + Q.map(fmt).join("L") + "Z").join("");
    const gd = M.groups.map((o) => dOf(loopsAt(o)));
    M.groups.forEach((o, i) => {
      el("path", { class: "land", d: gd[i], "fill-rule": "evenodd", fill: "#fbfaf6" }, gSectors);
      groupTip(el("path", { class: "gruppe-flaeche", d: gd[i], "fill-rule": "evenodd", fill: o.F.pale, "fill-opacity": "0.160" }, gSectors), o.F);
    });
    // the borders between the areas, cut to the regions of the groups as on the map; they fade out towards the circle
    const cp = el("clipPath", { id: "morph-clip" }, el("defs", {}, gSectors));
    el("path", { d: gd.join(""), "clip-rule": "evenodd" }, cp);
    el("path", { class: "zell-grenze", d: M.units.map((o) => dOf(loopsAt(o))).join(""), opacity: Math.sqrt(m).toFixed(3), "clip-path": "url(#morph-clip)" }, gSectors);
    el("path", { class: "gruppe-rand", d: gd.join(""), opacity: m.toFixed(3) }, gSectors);
  }
  // switch "show grid" on the map: only the path of the grid is added or removed
  function setGrid() {
    const old = layers.gSectors && layers.gSectors.querySelector(":scope > path.zell-gitter");
    if (old) old.remove();
    const EL = state.level === "areas" && AL && state.mix > 0.02 ? layoutE() : null;
    if (state.grid && EL && layers.gNames) layers.gSectors.insertBefore(gridPath(EL), layers.gNames);
  }
  // the contents of the group of a point: its shape (and symbol) and its name
  // the node of an area a large hexagon (todo B1185; user, 12 December 2026: "Die Symbole für Areas sollen jetzt große Hexagons
  // sein, nicht mehr Kreise"): the shape of the kind "area" of NODE_SHAPES (node-draw.js, shapePoly), round the circle of radius r
  const areaForm = (r, fill, g) => {
    const p = window.NODE_DRAW.shapePoly("area", r * 1.15);
    return el("path", { d: "M" + p.map(([x, y]) => x.toFixed(2) + "," + y.toFixed(2)).join("L") + "Z", class: "form", fill }, g);
  };
  function fillNode(u) {
    const level = state.level, g = u.g, folder = u.folder && u.folder.folder;
    while (g.firstChild) g.removeChild(g.firstChild);
    if (level === "areas" && AL && !u.gray && state.marks === "shapes") el("path", { d: AL.shapePath(AL.shapeOf(folder), u.r), class: "form", fill: u.F.color }, g);
    else if (level === "areas" && AL && !u.gray && state.marks === "symbols") {
      areaForm(u.r, u.F.color, g);
      // a text or a drawing (AL.symbolMarkup)
      const gs = el("g", { class: "symbol-mark" }, g);
      gs.innerHTML = AL.symbolMarkup(AL.SYMBOL[folder], u.r, u.F.color);
    } else if (level === "areas") areaForm(u.r, u.color, g);
    else el("circle", { r: u.r, class: "form", fill: u.color }, g);
    // grey points and points without data: solid border in their colour and a pale inside of it (area-graph.css, --edge)
    if (u.gray || !u.items.length) g.style.setProperty("--edge", level === "areas" && AL && !u.gray && (state.marks === "shapes" || state.marks === "symbols") ? u.F.color : u.color);
    // names point away from the middle: on the circle by the angle, in the force-directed layout by the position
    const la = level === "areas" && state.mix > 0.5 ? Math.atan2(u.y, u.x) : u.angle;
    const deg = (la * 180) / Math.PI, c = Math.cos(la), s = Math.sin(la);
    let t;
    const CL = level === "areas" && AL && state.mix <= 0.5 ? circleNames().labels.get(u) : null;
    if (CL) {
      // on the circle (todo B163): the name flat in its column with a leader from the rim of the point, relative to the place of
      // the point on the circle (the name glides with the point during the change of layout)
      const p = P(GEO.areas.R, u.angle), f1 = (v) => v.toFixed(1);
      if (CL.leader) el("path", { class: "kreis-fuehrung", d: `M${f1(CL.leader[0] - p.x)},${f1(CL.leader[1] - p.y)}L${f1(CL.leader[2] - p.x)},${f1(CL.leader[3] - p.y)}` }, g);
      t = el("text", { x: f1(CL.x - p.x), y: f1(CL.y - p.y), dy: ".35em", "text-anchor": CL.anchor }, g);
      // the font size the places were computed for (11 px at the view of the circle), not that of the present view
      t.style.fontSize = circleNames().labelFs.toFixed(2) + "px";
      t.textContent = u.label;
    } else if (level === "areas") {
      // names centred only at the very top and bottom, so that the names of neighbouring points do not run into
      // each other when there are many areas
      const d = u.r + 7, mid = 0.05, anchor = c > mid ? "start" : c < -mid ? "end" : "middle";
      t = el("text", { x: c * d, y: s * d + (Math.abs(c) <= mid ? (s > 0 ? 12 : -4) : 4), "text-anchor": anchor }, g);
      t.textContent = u.label;
    } else {
      const flip = c < 0, d = u.r + 5;
      t = el("text", { x: flip ? -d : d, y: 0, dy: ".35em", "text-anchor": flip ? "end" : "start", transform: `rotate(${flip ? deg + 180 : deg})` }, g);
      t.textContent = u.label.length > 31 ? u.label.slice(0, 30).replace(/[\s,;:]+\S*$/, "") + " …" : u.label;
    }
  }
  // The names on the circle of the areas (todo B163; user, 18 November 2026: "Wie empfohlen", F1 and F2 of the plan reports/B163
  // 2026-11-18 Circle und Bipartite/plan.md: "Zu B163 alles wie empfohlen"): the names of the areas flat outside with leaders
  // (CR.circleLabels: the right half left-aligned, the left half right-aligned, moved apart vertically; 43 areas are below
  // CR.FLAT_MAX), the names of the groups on arcs just outside the points (drawGroupArc), the names of the areas in a column
  // beyond the arcs. The names of the
  // groups stand on the circle only (GROUP_NAMES_ON_CIRCLE); on the map and in the matrix they stay in the legend
  // (GROUP_NAMES_IN_PICTURE; user, 7 November 2026: "Gruppennamen kommen jetzt ganz aus der Karte raus und in die Legende").
  // The font sizes in units of the picture give about 16 px (groups) and 11 px times "Font size" (areas) on the screen at the
  // view of the circle; the view (frame of area-graph-view.js) leaves room for all names. Computed again for another radius,
  // size of the picture or font size.
  const GROUP_NAMES_IN_PICTURE = false, GROUP_NAMES_ON_CIRCLE = true;
  let cnCache = null;
  function circleNames() {
    const g = GEO.areas, R = g.R, step = (2 * Math.PI) / GROUPS.areas.total, cw = SZ.width() || 1280, ch = SZ.height() || 626, fs = 16;
    // the width the view of the circle gets (home of area-graph-view.js): the picture without the legend at the left (the room
    // for the card and the panels at the right is kept only on the map, todo B163), so that the names have their size on the
    // screen
    const LE = document.querySelector(".legende-gruppen"), lw = LE && !LE.hidden && SZ.legendWidth ? SZ.legendWidth(LE) + 16 : 0;
    const cwFree = Math.max(300, cw - lw - 4);
    const key = [R, cw, ch, cwFree, state.fontSize, state.scale, state.bysize, state.marks, GROUPS.areas.total].join("|");
    if (cnCache && cnCache.key === key) return cnCache.out;
    const units = GROUPS.areas.flat().map((u) => ({ u, angle: u.angle, r: radius(u, "areas") }));
    let FSC = 27, labelFs = 11 * 2.3, out = null;
    for (let it = 0; it < 4; it++) {
      const LH = 1.15 * FSC, width = (t) => t.length * FSC * 0.56, lw = (t) => String(t || "").length * labelFs * 0.56;
      const rMax = Math.max(0, ...units.map((x) => x.r)), r0 = R + rMax + 4, groups = new Map();
      let arcOut = r0, xMax = 0, yMax = 0;
      GROUPS.areas.forEach((gr) => {
        if (!gr.F || gr.F.gray) return;
        const a = (gr.to - gr.from + 0.8) * step, lines = CR.groupLines(gr.F.name, a * (r0 + FSC), width);
        groups.set(gr, { r: r0, lines });
        const ro = r0 + FSC + (lines.length - 1) * LH + 0.4 * FSC, m = -Math.PI / 2 + ((gr.from + gr.to) / 2) * step;
        arcOut = Math.max(arcOut, ro);
        const half = Math.min(Math.PI, (0.55 * Math.max(...lines.map(width))) / ro);
        for (let k = -4; k <= 4; k++) { const b = m + (k / 4) * half; xMax = Math.max(xMax, Math.abs(ro * Math.cos(b))); yMax = Math.max(yMax, Math.abs(ro * Math.sin(b))); }
      });
      const L = CR.circleLabels(units, { R, fs: labelFs, column: arcOut - R + 0.6 * labelFs });
      const labels = new Map(L.labels.map((l) => [l.u.u, l]));
      L.labels.forEach((l) => { xMax = Math.max(xMax, Math.abs(l.x) + lw(l.u.u.label)); yMax = Math.max(yMax, Math.abs(l.y) + labelFs); });
      out = { FSC, LH, groups, width, rMax: arcOut, xMax, yMax, labels, labelFs };
      // the scale of the view of the circle with this room, and the font sizes that give 16 px and 11 px on the screen
      const hw = Math.max(R + g.side, xMax + 12), hh = Math.max(R + g.pad, yMax + 12), sc = Math.max((2 * hw) / cwFree, (2 * hh) / ch);
      FSC = fs * sc; labelFs = 11 * sc * (state.fontSize || 1);
    }
    cnCache = { key, out };
    return out;
  }
  // The lit outline of a group (hover, selection) is drawn again over the areas, since the region of the group lies under
  // the regions of its areas, which covered the inner half of its stroke (user, 7 November 2026: "Gruppengrenze muss dicker
  // sein, so dick wie Gebietsgrenze"); the same widths as the lit outline of an area
  function groupOutlines() {
    const old = svg.querySelector("g.gruppen-umrisse");
    if (old) old.remove();
    const lit = [...svg.querySelectorAll(".gruppe-flaeche.karte-gruppe.zeige, .gruppe-flaeche.karte-gruppe.gewaehlt")];
    // below the bands; in focus the bands lie inside the interior (placeBands of area-graph-bands.js, todo B194), then below
    // the nodes of the map
    const before = layers.gEdges && layers.gEdges.parentNode === svg ? layers.gEdges : svg.querySelector(":scope > g.karten-knoten") || (layers.gNodes && layers.gNodes.parentNode === svg ? layers.gNodes : null);
    if (!lit.length || !before) return;
    const g = el("g", { class: "gruppen-umrisse" });
    svg.insertBefore(g, before);
    lit.forEach((p) => {
      const c = el("path", { d: p.dataset.line || p.getAttribute("d"), "fill-rule": "evenodd", class: "gruppe-umriss" + (p.classList.contains("gewaehlt") ? " gewaehlt" : " zeige") }, g);
      c.style.setProperty("--gc", p.style.getPropertyValue("--gc"));
    });
  }
  // the background: a class on the box of the picture (bg-blue, bg-white, bg-black; light beige without a class, todo B812)
  // the background of the picture after state.bg (changed by setBg of area-toolbar-rules.js and by the address)
  function paintBg() {
    box.classList.toggle("bg-blue", state.bg === "blue");
    box.classList.toggle("bg-white", state.bg === "white");
    box.classList.toggle("bg-black", state.bg === "black");
  }
  function drawGroupNames(EL) {
    if (!layers.gNames) return;
    layers.gNames.innerHTML = "";
    if (!GROUP_NAMES_IN_PICTURE) return;
    if (EL && state.mix > 0.02) groupNames(EL, layers.gNames);
  }
  // ------------------------------------------------------------ names of the groups on the map (E2)
  // User, 5 November 2026: a group whose region touches the border of the map (the ellipse of the cells) has its name
  // outside the map, on an arc parallel to the border (a text path on a slightly larger concentric ellipse), centred
  // over its stretch of the border; small capitals, slightly spaced, in a dark shade of the colour of the group; always
  // readable from left to right (on the lower half the path runs the other way and lies further out). A group inside
  // has its name in its region along its main axis, slightly bent, pale and behind the points, if it fits (wholly in the
  // region, over no name of an area and at most two points); otherwise a thin line leads from inside the region to the
  // border and the name stands outside there. Names outside do not overlap: blocks along the border, overlapping blocks
  // merged and centred on their wishes.
  const TAU = 2 * Math.PI;
  const darkOf = (c) => {
    const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(c);
    if (!m) return "#4b3f33";
    const [r, g, b] = m.slice(1).map((h) => parseInt(h, 16) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    let h = 0, sat = 0;
    if (d) { sat = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; }
    return `hsl(${Math.round(h)},${Math.round(Math.min(60, 100 * sat))}%,26%)`;
  };
  let groupLabelInfo = [];
  // the names of the groups placed last, for the test interface (todo B164, stage 20)
  function groupLabelList() { return groupLabelInfo; }
  function groupNames(EL, layer) {
    // sizes of the names outside and inside (user, 6 November 2026: larger, until then 17 and 19); the places are computed
    // for these sizes, the slider "Font size" only stretches each name from its centre (CSS variable --gnf)
    const r = EL.res, sc = EL.scale, asp = r.aspect || 1, FS = 30, FI = 32, op = state.mix.toFixed(3);
    // the border of the map: ellipse of the cells (distance x²/aspect + y²·aspect = R², in cell units)
    const ea = r.R * Math.sqrt(asp) * sc, eb = (r.R / Math.sqrt(asp)) * sc;
    const ray = (t, extra) => { const a = ea + extra, b = eb + extra, d = (a * b) / Math.hypot(b * Math.cos(t), a * Math.sin(t)); return { x: d * Math.cos(t), y: d * Math.sin(t), d }; };
    const nodeBoxes = [], nameBoxes = [];
    GROUPS.areas.flat().forEach((u) => {
      if (!u.g) return;
      nodeBoxes.push({ x0: u.x - u.r, x1: u.x + u.r, y0: u.y - u.r, y1: u.y + u.r });
      const t = u.g.querySelector("text:not(.symbol)");
      if (t) { const b = t.getBBox(); nameBoxes.push({ x0: u.x + b.x, x1: u.x + b.x + b.width, y0: u.y + b.y, y1: u.y + b.y + b.height }); }
    });
    const hit = (a, b) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
    const outside = [];
    groupLabelInfo = [];
    AL.GROUPS.forEach((F) => {
      const g = r.groupKeys.indexOf(F.key);
      if (g < 0) return;
      const idx = r.cells.map((c, i) => i).filter((i) => r.group[i] === g);
      const pts = idx.map((i) => ({ x: r.cells[i].x * sc, y: r.cells[i].y * sc }));
      const cx = pts.reduce((t, p) => t + p.x, 0) / pts.length, cy = pts.reduce((t, p) => t + p.y, 0) / pts.length;
      const info = { key: F.key, name: F.name, cx, cy, cells: pts };
      groupLabelInfo.push(info);
      // stretches of the border: the border cells of the group by angle, in clusters; the largest one
      const border = idx.filter((i) => r.nb[i].some((d) => d < 0)).map((i) => Math.atan2(r.cells[i].y, r.cells[i].x)).sort((a, b) => a - b);
      if (border.length) {
        let cut = 0, gmax = -1;
        border.forEach((a, i) => { const nx = border[(i + 1) % border.length], gp = (((nx - a) % TAU) + TAU) % TAU || TAU; if (gp > gmax) { gmax = gp; cut = (i + 1) % border.length; } });
        const seq = border.slice(cut).concat(border.slice(0, cut)), runs = [[seq[0]]];
        for (let i = 1; i < seq.length; i++) { const gp = (((seq[i] - seq[i - 1]) % TAU) + TAU) % TAU; if (gp > 0.3) runs.push([seq[i]]); else runs[runs.length - 1].push(seq[i]); }
        const run = runs.sort((a, b) => b.length - a.length)[0], a0 = run[0];
        const span = (((run[run.length - 1] - a0) % TAU) + TAU) % TAU;
        outside.push({ F, info, want: a0 + span / 2, kind: "outer" });
        return;
      }
      // inside: along the main axis (principal component of the cells), slightly bent
      let sxx = 0, syy = 0, sxy = 0;
      pts.forEach((p) => { sxx += (p.x - cx) ** 2; syy += (p.y - cy) ** 2; sxy += (p.x - cx) * (p.y - cy); });
      let ang = 0.5 * Math.atan2(2 * sxy, sxx - syy);
      if (Math.cos(ang) < 0) ang += Math.PI;
      if (ang > Math.PI) ang -= TAU;
      if (Math.abs(ang) > Math.PI / 3) ang = 0; // nearly upright regions: the name stays horizontal
      const ux = Math.cos(ang), uy = Math.sin(ang), proj = pts.map((p) => (p.x - cx) * ux + (p.y - cy) * uy), across = pts.map((p) => -(p.x - cx) * uy + (p.y - cy) * ux);
      const len = Math.max(...proj) - Math.min(...proj) + sc, wid = Math.max(...across) - Math.min(...across) + sc;
      const tw = F.name.length * FI * 0.62, half = tw / 2 + 6, bend = 0.06 * tw;
      const id = "gruppe-bahn-" + g, p0 = { x: cx - ux * half, y: cy - uy * half }, p1 = { x: cx + ux * half, y: cy + uy * half };
      const box = { x0: Math.min(p0.x, p1.x) - FI * 0.6, x1: Math.max(p0.x, p1.x) + FI * 0.6, y0: Math.min(p0.y, p1.y) - FI * 0.9, y1: Math.max(p0.y, p1.y) + FI * 0.5 };
      const inRegion = [p0, p1, { x: cx, y: cy }].every((q) => pts.some((p) => Math.hypot(p.x - q.x, p.y - q.y) < sc * 0.75));
      const fits = tw <= 0.9 * len && wid >= 1.6 * FI && inRegion && !nameBoxes.some((b) => hit(b, box)) && nodeBoxes.filter((b) => hit(b, box)).length <= 2;
      if (fits) {
        el("path", { id, d: `M${p0.x.toFixed(1)},${p0.y.toFixed(1)}Q${(cx + uy * bend).toFixed(1)},${(cy - ux * bend).toFixed(1)} ${p1.x.toFixed(1)},${p1.y.toFixed(1)}`, fill: "none", stroke: "none" }, layer);
        const t = el("text", { class: "gruppe-name innen", opacity: op }, layer);
        t.style.fill = darkOf(F.color);
        el("textPath", { href: "#" + id, startOffset: "50%", "text-anchor": "middle" }, t).textContent = F.name;
        Object.assign(info, { kind: "inner", x: cx, y: cy });
        return;
      }
      // a thin line to the nearest stretch of the border, the name outside there
      let best = Infinity, tb = 0;
      for (let k = 0; k < 360; k++) { const t = (k * TAU) / 360, q = ray(t, 0), d = Math.hypot(q.x - cx, q.y - cy); if (d < best) { best = d; tb = t; } }
      outside.push({ F, info, want: tb, kind: "leader", from: { x: cx, y: cy } });
    });
    // names outside: room along the label ellipse, blocks merged where they overlap (as the marks of the zoom)
    const OFF = 16, halfOf = (o) => ((o.F.name.length * FS * 0.62) / 2 + 14) / ray(o.want, OFF).d;
    const list = outside.sort((a, b) => a.want - b.want);
    if (list.length) {
      let cut = 0, gmax = -1;
      list.forEach((o, i) => { const nx = list[(i + 1) % list.length], gp = list.length === 1 ? TAU : (((nx.want - o.want) % TAU) + TAU) % TAU; if (gp > gmax) { gmax = gp; cut = (i + 1) % list.length; } });
      const seq = list.slice(cut).concat(list.slice(0, cut)), want = [];
      let prev = null;
      seq.forEach((o) => { let w = o.want; if (prev != null) while (w < prev) w += TAU; want.push(w); prev = w; });
      const width = seq.map((o) => 2 * halfOf(o)), blocks = [];
      const place = (bk) => { let off = 0, sum = 0; bk.items.forEach((j) => { sum += want[j] - (off + width[j] / 2); off += width[j]; }); bk.start = sum / bk.items.length; };
      seq.forEach((o, i) => {
        let blk = { items: [i], width: width[i] };
        place(blk);
        while (blocks.length && blocks[blocks.length - 1].start + blocks[blocks.length - 1].width > blk.start) { const pb = blocks.pop(); blk = { items: pb.items.concat(blk.items), width: pb.width + blk.width }; place(blk); }
        blocks.push(blk);
      });
      blocks.forEach((bk) => { let off = bk.start; bk.items.forEach((j) => { seq[j].a = off + width[j] / 2; off += width[j]; }); });
    }
    list.forEach((o, k) => {
      const low = Math.sin(o.a) > 0, extra = OFF + (low ? FS * 0.75 : 0), dl = halfOf(o) * 1.4, pts = [];
      for (let j = 0; j <= 24; j++) { const t = low ? o.a + dl - (2 * dl * j) / 24 : o.a - dl + (2 * dl * j) / 24, q = ray(t, extra); pts.push(q.x.toFixed(1) + "," + q.y.toFixed(1)); }
      const id = "gruppe-rand-bahn-" + k;
      el("path", { id, d: "M" + pts.join("L"), fill: "none", stroke: "none" }, layer);
      const t = el("text", { class: "gruppe-name aussen", opacity: op }, layer);
        t.style.fill = darkOf(o.F.color);
      el("textPath", { href: "#" + id, startOffset: "50%", "text-anchor": "middle" }, t).textContent = o.F.name;
      const at = ray(o.a, OFF);
      Object.assign(o.info, { kind: o.kind, x: at.x, y: at.y, a: o.a, want: o.want, from: o.from });
      if (o.kind === "leader") { const q = ray(o.a, 4); el("path", { class: "gruppe-linie", d: `M${o.from.x.toFixed(1)},${o.from.y.toFixed(1)}L${q.x.toFixed(1)},${q.y.toFixed(1)}`, stroke: darkOf(o.F.color), opacity: op }, layer); }
    });
  }
  // tooltip on the pale area of a group
  function groupTip(path, F) {
    path.dataset.group = F.key;
    // only the name of the group (user, 5 November 2026)
    path.addEventListener("mouseenter", (ev) => { tip.textContent = F.name; tip.hidden = false; moveTip(ev); });
    path.addEventListener("mousemove", moveTip);
    path.addEventListener("mouseleave", () => { tip.hidden = true; });
  }
    return { fmt, fillSectors, setGrid, fillNode, GROUP_NAMES_IN_PICTURE, GROUP_NAMES_ON_CIRCLE, circleNames, groupOutlines, paintBg, drawGroupNames, groupLabelList, morphData, drawGroupArc };
  } };
})();
