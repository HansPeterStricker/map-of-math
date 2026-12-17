// View of the graph of the areas (graphs/areas.html; todo B164, plan reports/2026-11-10 B164 Umbau area-zoom/plan.md, task
// 24; spec spec.md there, section 4): the view box (view, fit, roomForLegend), its application with the pause of rest
// (applyView, settleView, REST_MS), the names of the areas (declutter, placeAreaNames), the scale, the mouse wheel and the
// drag. Moved unchanged out of area-graph.js; create registers the listeners of the wheel, the drag and the click on the svg
// and of the fonts, at the place where they stood before.
//   State: view, shown (the view in the view box), moving (a gesture by transform), cost (the path of a gesture, B1097), declutterPending, declutterRetry, settleTimer, drag, moved.
//   deps: AL, G, LG, MX, NS, SZ, box, hooks, state, svg (objects of fixed identity of area-graph.js); GEO, GROUPS, R_MAP,
//         posEOf, radius (area-graph-layout.js); GROUP_NAMES_IN_PICTURE, GROUP_NAMES_ON_CIRCLE, circleNames (area-graph-draw.js); arrowHead, band,
//         clear, matrixAnimating, matrixBox (callbacks into area-graph.js, later the modules of bands, selection, switch).
//   api: getView, setView, assignView (instead of the variable view), rest (the box of the <svg> without a gesture), fit, home (the view of the whole map), frame, roomForLegend, scheduleDeclutter, applyView,
//        scale, dragged.
// Loaded before area-graph.js, which creates it (window.AREA_GRAPH_VIEW.create).
(function () {
  "use strict";
  // the box of an <svg> on the screen without the transform of a gesture: the box of .graph, which the <svg> fills (todo
  // B1061); for the modules that have no api (area-map-counts.js, area-toolbar-map.js)
  const restOf = (svg) => (svg.parentNode || svg).getBoundingClientRect();
  window.AREA_GRAPH_VIEW = { rest: restOf, create(deps) {
    const { AL, G, GEO, GROUPS, GROUP_NAMES_IN_PICTURE, GROUP_NAMES_ON_CIRCLE, LG, MX, NS, R_MAP, SZ, box, circleNames, hooks, posEOf, radius, state, svg, updateBandPaths, clear, matrixAnimating, matrixBox } = (window.AREA_DEPS || ((d) => d))(deps, "area-graph-view.js");
  // ------------------------------------------------------------ view box, pan and zoom (as in the circle graphs)
  let view = null;
  // the view: read by the other parts through getView, changed through setView (with applyView) or assignView (without:
  // the caller applies it afterwards) (todo B164, stage 20, R1)
  function getView() { return view; }
  function setView(v, opts) { view = v; applyView(opts); }
  function assignView(v) { view = v; }
  // mix: the frame for this share of the map (default: the current one). Todo B109: between the circle and the map the
  // frame is interpolated, so that it does not change at once at the beginning or at the end of the change of layout
  // (the cause of the jump at the end: the map is wider than the circle, and in a window narrower than about 1.7 : 1 the
  // whole picture was scaled at once when mix reached 0)
  const fit = (mix) => {
    if (mix == null && state.layout === "matrix" && MX && !matrixAnimating()) return matrixBox();
    return roomForLegend(frame(mix), false);
  };
  // the frame of the whole map (or circle) for this share of the map, without the room for the legend: it depends only on
  // the state (level, layout, frame, size of the points), not on the legend (todo B237: the reference of zoomGrowth)
  function frame(mix) {
    if (mix == null) mix = state.mix;
    // large points (slider "point size" up to 10; user, 6 November 2026): the circle keeps room for the part of their
    // radius beyond the default size; the frame of the map starts from the circle at the default size (R_MAP), so that
    // it does not depend on the size of the points (B106)
    const g = GEO[state.level], R = g.R, big = state.level === "areas" && state.scale > 1 ? Math.max(0, ...GROUPS.areas.flat().map((u) => radius(u, "areas"))) * (1 - 1 / state.scale) : 0;
    let b = { x: -R - g.side - big, y: -R - g.pad - big, w: 2 * (R + g.side + big), h: 2 * (R + g.pad + big) };
    // room for the names of the groups and of the areas outside the ring (only the circle; the map keeps its frame; todo B163)
    if (GROUP_NAMES_ON_CIRCLE && state.level === "areas" && AL && mix < 1) {
      const cn = circleNames(), hw = Math.max(-b.x, cn.xMax + 12 + big), hh = Math.max(-b.y, cn.yMax + 12 + big);
      b = { x: -hw, y: -hh, w: 2 * hw, h: 2 * hh };
    }
    // E2 (above all in the ellipse) can be wider than the circle
    const EL = state.level === "areas" && mix > 0 && posEOf(state.frame);
    if (EL) {
      // margins: without the names of the groups around the map (legend, 7 November 2026) only room for the names of the points
      const side = GROUP_NAMES_IN_PICTURE ? g.side : 240, pad = GROUP_NAMES_IN_PICTURE ? g.pad : 22;
      const ps = [...EL.pos.values()], ex = Math.max(...ps.map((p) => Math.abs(p.x))) + side, ey = Math.max(...ps.map((p) => Math.abs(p.y))) + pad;
      const m = { x: -R_MAP - side, y: -R_MAP - pad, w: 2 * (R_MAP + side), h: 2 * (R_MAP + pad) };
      if (ex > -m.x) { m.x = -ex; m.w = 2 * ex; }
      if (ey > -m.y) { m.y = -ey; m.h = 2 * ey; }
      ["x", "y", "w", "h"].forEach((k) => { b[k] += (m[k] - b[k]) * mix; });
    }
    return b;
  }
  // the reference of the zoom leaves room for the legend of the groups (at the left, in the matrix at the right; user,
  // 7 November 2026)
  function roomForLegend(b, right) {
    const L = typeof LG !== "undefined" ? LG.legend : null;
    // both widths kept by SZ until a resize (todo B312*: fit() runs once per area in every zoom step, between writes of the
    // points; a read of offsetWidth there forced a layout at every call)
    const L0 = L ? SZ.legendWidth(L) : 0, cw = SZ.width(), ch = SZ.height();
    if (!L || L.hidden || !L0 || !cw || !ch) return b;
    // the scale with which the box fits exactly into the part of the picture beside the legend
    const lw = right ? 0 : L0 + 16, rw = right ? L0 + 16 : 0;
    const s = Math.max(b.w / Math.max(50, cw - lw - rw), b.h / ch);
    return { x: b.x - lw * s, y: b.y, w: b.w + (lw + rw) * s, h: b.h };
  }
  // The view of the whole map (todo B772.1.3; user, 30 November 2026: "Weltkarte bildschirmfüllend, kein Platz für Legende und
  // Panels rechts reservieren, dürfen die Karte jederzeit überlagern"): the frame of the map fills the picture; the legend, the
  // card and the panels lie over it. Used only by the transitions to the whole map (drawing the map, the button of the whole map,
  // the landscape as goal, and so loading and "Reset"); opening or closing a card does not move the view (R2). fit stays the
  // reference of the zoom (size of the points, growth of the nodes).
  function home(mix) {
    if (mix == null && state.layout === "matrix") return fit(mix);
    // the whole map at 95 % of the height of the picture, centred in both directions (todo B1204; user, 13 December 2026: "Wir
    // machen es einfacher: setze sie auf 95% der verfügbaren Höhe, zentriere in beide Richtungen"); narrower only when its width
    // would exceed 95 % of the width. Legend, card and panels lie over it and never move it ("Die offene Legende verdrängt die
    // Karte wieder. DAS DARF NICHT SEIN!!"); names of the outer points may reach to the edge of the window (B772.1.3). Only the
    // whole map of the areas; the circle, the change of layout and a map not yet drawn keep the frame
    const sec = state.level === "areas" && (mix == null ? state.mix : mix) >= 1 ? svg.querySelector(":scope > g.sektoren") : null, bb = sec && sec.getBBox ? sec.getBBox() : null;
    if (bb && bb.width > 0 && bb.height > 0) {
      // the timeline at the bottom may cover the map; the map keeps its size and place when it opens or closes (todo B1329;
      // user, 15 December 2026: "Karte wieder wie vorher, Zeitleiste darf sie überdecken - ENTSCHIEDEN"; replaces the shrinking
      // of todo B834)
      const W = SZ.width(), H = SZ.height(), HA = H;
      let v = { x: bb.x - 0.025 * bb.width, y: bb.y - 0.025 * bb.height, w: 1.05 * bb.width, h: 1.05 * bb.height };
      if (W > 0 && H > 0) {
        // one pixel of the screen is s units of the map; the centre of the box in the centre of the picture
        const s = Math.max(bb.height / (0.95 * HA), bb.width / (0.95 * W)), cx = bb.x + bb.width / 2, cy = bb.y + bb.height / 2;
        v = { x: cx - (W / 2) * s, y: cy - (HA / 2) * s, w: W * s, h: H * s };
      }
      if (mix == null) lastHome = v;
      return v;
    }
    // a margin of 6 % above and below: the frame ends at the outer points, the cells around them reach beyond it
    const b = frame(mix), v = { x: b.x, y: b.y - 0.06 * b.h, w: b.w, h: 1.12 * b.h };
    if (mix == null) lastHome = v;
    return v;
  }
  // The whole map stays centred when the window changes its size (todo B450; user, 16 November 2026: "Landkarte robust
  // zentrieren"): before, the view box was kept and the map moved under the legend or off the middle, because the room of the
  // legend is in pixels. If the view is the last view of the whole map when the size begins to change, it becomes the view of
  // the whole map for the new size once the size rests (150 ms); a view the user has zoomed or moved stays as it is.
  let lastHome = null, resizeT = 0, resizeAtHome = false;
  const sameView = (a, b) => !!a && !!b && ["x", "y", "w", "h"].every((k) => Math.abs(a[k] - b[k]) <= 1e-3 * Math.max(1, Math.abs(b.w)));
  window.addEventListener("resize", () => {
    if (!resizeT) resizeAtHome = sameView(view, lastHome);
    clearTimeout(resizeT);
    resizeT = setTimeout(() => { resizeT = 0; if (resizeAtHome && state.layout !== "matrix") setView(home()); }, 150);
  });

  // Names by zoom level, as on the maps (user, 4 November 2026): names keep their size on the screen; a name is shown
  // only where it has room, the names of the groups first, then the larger points; the points are always shown
  let declutterPending = false;
  const groupNames = window.AREA_GROUP_NAMES.create({ svg });
  // the names placed again in the next frame, once (todo B164, stage 20: the transition for the other parts)
  function scheduleDeclutter() { if (!declutterPending) { declutterPending = true; requestAnimationFrame(declutter); } }
  // a highlight that begins or ends (class hover-solo, set by area-pin.js and area-analogy.js) and "Show all nodes" (class
  // alle-knoten) change the obstacles of the names of the areas: placed again (todo B1220, S532: one place for every setter)
  const SOLO_CLASSES = ["hover-solo", "alle-knoten"];
  let soloWas = SOLO_CLASSES.map((c) => svg.classList.contains(c)).join();
  new MutationObserver(() => { const now = SOLO_CLASSES.map((c) => svg.classList.contains(c)).join(); if (now !== soloWas) { soloWas = now; scheduleDeclutter(); } }).observe(svg, { attributes: true, attributeFilter: ["class"] });
  let declutterRetry = 0;
  function declutter() {
    declutterPending = false;
    if (!state.names) return;
    // during an animation without names: try again afterwards, so that the names never keep places of an earlier view
    if (svg.classList.contains("unterwegs") && !(+svg.style.getPropertyValue("--namen") > 0)) { clearTimeout(declutterRetry); declutterRetry = setTimeout(() => { if (!declutterPending) { declutterPending = true; requestAnimationFrame(declutter); } }, 300); return; }
    const taken = [], free = (r) => taken.every((t) => r.right < t.left || r.left > t.right || r.bottom < t.top || r.top > t.bottom);
    const groups = [...svg.querySelectorAll("text.gruppe-name")].filter((t) => +(t.getAttribute("opacity") || 1) > 0.5);
    const names = GROUPS[state.level].flat().filter((u) => u.g).sort((a, b) => b.items.length - a.items.length).map((u) => [u, u.g.querySelector("text:not(.symbol)")]).filter(([, t]) => t);
    groups.concat(names.map(([, t]) => t)).forEach((t) => { t.style.visibility = ""; });
    // the names of the groups on the circle (text paths) are placed by their arcs and always shown; their bounding boxes
    // only keep the names of the points away
    groups.forEach((t) => { const r = t.getBoundingClientRect(); if (t.classList.contains("kreis")) { if (r.width) taken.push(r); } else if (r.width && free(r)) taken.push(r); else t.style.visibility = "hidden"; });
    // on the circle of the areas the names have their places from the rules of the circle (circleNames, todo B163)
    // the names of the groups on the world map stand while the names of the areas do not (AREA_GROUP_NAMES; todo B1262), not
    // beside a highlight (todo B938; B1369: there the names of the areas are mostly out, the highlight stands alone), nor while
    // only a part of the nodes stands (partOnly)
    if (state.level === "areas") { const all = state.mix > 0.5 ? placeAreaNames(names, taken) : undefined; groupNames.update(all === false && !svg.classList.contains("zoom-blass") && !partOnly()); return; }
    groupNames.update(false);
    names.forEach(([u, t]) => {
      if (u.g.classList.contains("hell")) { taken.push(t.getBoundingClientRect()); return; } // marked points keep their names
      const r = t.getBoundingClientRect();
      if (!r.width) return;
      const q = { left: r.left - 2, right: r.right + 2, top: r.top - 1, bottom: r.bottom + 1 };
      if (free(q)) taken.push(q); else t.style.visibility = "hidden";
    });
  }
  // The names of the areas (user, 7 November 2026: names must not cover the points of other areas nor reach beyond the edge
  // of the picture): each name is tested against the points of all areas (their circle and a margin of 3 px), the names
  // already placed and the free picture (inside the picture, not under the legend, the card of an entity, the
  // zoom buttons or the sentence about the bands). Places, all at the point (todo B506; user, 17 November 2026,
  // S162: "Label … zu weit weg - ohne Not"): right, left, below, above, the four diagonals, about 4 px from the outline of the
  // point on the screen; first the side chosen at the last placement (u.nameSide, so that a name keeps its side while it has
  // room; todo B460), else the side nearest to the direction away from the middle of the points. Until B506 the first place
  // was the one where the name stood, an offset in units of the picture, which grew on the screen with every step of zooming
  // in. A long name then the same places in two lines. Larger areas first, marked points before all; a name without a place
  // is hidden (its tooltip still names it), except the name of a marked point, which stays where fillNode put it.
  // Test: tests/test-area-name-gap.js.
  // A name inside its region set along a gentle curve that follows the shape of the region, as names of countries on maps
  // (todo B874; user, 2 December 2026: "Die Gebietsnamen auf der Karte leicht geschwungen und der Form des Gebietes angepasst -
  // wie auf Landkarten"). The direction is the main axis of the outline (its points sampled, principal axis, at most 20° from
  // the horizontal and only as far as the region is elongated, always read from left to right); the bend comes from the middles of the region across that axis at the
  // two ends of the name, at most a tenth of the length of the name. The name stays centred on the place of its point. lines:
  // the lines of the name (one or two); returns false when the region has no outline (the name stays straight).
  // Todo B1061: the work is split so that placeAreaNames reads all geometry first and writes afterwards (until then every
  // name wrote its curve and the next one read a matrix, one full layout per name): outlineSamples (the outline sampled once
  // per region, in its own units, kept while its attribute d stays), measureCurve (pure arithmetic) and writeCurve, the one
  // drawer of curved names in area-curved-names.js (todo B1136).
  const { outlineSamples, measureCurve, writeCurve } = window.AREA_CURVED_NAMES;
  // the curve written last per name and the key it was computed for (folder, lines, font, matrix); a web font that arrives
  // changes the widths and counts up fontGen
  const curveKeyOf = new WeakMap();
  let fontGen = 0;
  const r3 = (x) => Math.round(x * 1000) / 1000;
  const splitTwo = (label) => {
    const w = label.split(" "), half = label.length / 2;
    let i = 1, best = Infinity;
    for (let k = 1; k < w.length; k++) { const d = Math.abs(w.slice(0, k).join(" ").length - half); if (d < best) { best = d; i = k; } }
    return [w.slice(0, i).join(" "), w.slice(i).join(" ")];
  };
  // the share of the glyphs of a name of an area (without "Show nodes") that nodes and their names may cover (todo B1145)
  // (todo B1145, 11 December 2026: raised from 0.2; user: "Stärkere Überdeckungen seien erlaubt")
  const COVER_MAX = 0.35;
  // a name that has no room at the place of its point looks for a place in the visible part of its region (todo B1145, S507;
  // user, 11 December 2026: "Hier ist wirklich genug Platz für Area-Labels"): the centres of a grid of SPOT_STEP px inside
  // the picture and the region, nearest to the middle of that visible part first, at most SPOT_TRIES of them; only when the
  // visible part of the region is at least SPOT_ROOM times the box of the name. The places free of every obstacle come first,
  // then by the share of the box the obstacles cover, then by the distance from the middle; only then the exact test of the
  // glyphs (todo B1220, S533: with the 24 places nearest to the middle only, a large region whose middle held the highlight,
  // as Elementary number theory, had no name although its lower half was empty)
  const SPOT_STEP = 18, SPOT_TRIES = 60, SPOT_ROOM = 4;
  // the last decision "all or none" of the names of the areas (todo B1246), kept for the margin between on and off
  let areaNamesAll = false, areaNamesNear = false;
  // a choice of nodes with edges stands: a node, its preview or an analogy highlighted (hover-solo), or a kind of edges switched
  // on. Then the names of the groups are out and those of the areas stand only with few areas in the picture (namesNear: an
  // area or two in focus with all their nodes and edges keep their names); a part chosen by filters does not count (todo
  // B1396, S600; user, 17 December 2026: "Wenn nur eine Auswahl von Knoten angezeigt wird (z.B. alle mit Kanten) werden
  // Gebiets- und Gruppennamen (!) ausgeblendet … Nicht aber, wenn die Auswahl durch Filter erfolgt!", "Besseres Kriterium:
  // Auswahl von Knoten + Kanten … wenn weniger als 10 sichtbar sind, das war das Kriterium - vielleicht genügt dieses")
  const partOnly = () => svg.classList.contains("hover-solo") || state.show.has("edges");
  function placeAreaNames(names, taken) {
    const S = svg.getBoundingClientRect(), M = 2;
    const meets = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
    // the panels over the picture take no room from the names: they only cover them (todo B1148; user, 11 December 2026:
    // "Panels sollen NICHTS verdrängen, nur verdecken")
    const pts = names.map(([u]) => { const f = u.g.querySelector(".form"), c = f && f.getBoundingClientRect(); return c && c.width ? { u, x: c.left + c.width / 2, y: c.top + c.height / 2, r: c.width / 2 } : null; }).filter(Boolean);
    const ptOf = new Map(pts.map((p) => [p.u, p]));
    const hitsPoint = (bx, own) => pts.some((c) => { const dx = Math.max(bx.left - c.x, 0, c.x - bx.right), dy = Math.max(bx.top - c.y, 0, c.y - bx.bottom), rr = c === own ? c.r + 1 : c.r + 3; return dx * dx + dy * dy < rr * rr; });
    const okBox = (bx, own) => bx.left >= S.left + M && bx.right <= S.right - M && bx.top >= S.top + M && bx.bottom <= S.bottom - M && !taken.some((o) => meets(o, bx)) && !hitsPoint(bx, own);
    const NS = "http://www.w3.org/2000/svg";
    // a name curved before (todo B874) loses its curve: its text paths go, its baseline is the usual one
    const oneLine = (t, u) => { t.removeAttribute("dominant-baseline"); t.removeAttribute("transform"); if (t.childElementCount) t.textContent = u.label; };
    const twoLines = (t, u) => {
      t.removeAttribute("dominant-baseline");
      t.textContent = "";
      splitTwo(u.label).forEach((line, k) => { const sp = document.createElementNS(NS, "tspan"); sp.setAttribute("x", t.getAttribute("x")); if (k) sp.setAttribute("dy", "1.15em"); sp.textContent = line; t.appendChild(sp); });
    };
    // "Show nodes" off (class gebietsnamen-ohne-knoten; todo B831; user, 30 November 2026, S331: "Show nodes ON als labels, Show
    // nodes OFF als Namen im Gebiet"): each name stands centred on the place of its point, inside its region, a long name in two
    // lines; larger areas first, a name that would cover another name, leave the picture or lie under a panel is hidden
    if (svg.classList.contains("gebietsnamen-ohne-knoten")) {
      // Each name set along the curve of its region (todo B874), in passes without a read after a write (todo B1061):
      // (1) read the matrices and the font of every name; a name whose curve was written for the same key keeps it;
      // (2) write the others straight; (3) read their boxes; (4) compute and write their curves
      const curved = new Set();
      const items = names.map(([u, t]) => {
        const two = u.label.length > 16 && u.label.includes(" "), lines = two ? splitTwo(u.label) : [u.label];
        const folder = u.folder && u.folder.folder, P = t.parentNode;
        const outline = folder && svg.querySelector(`.zoom-region[data-folder="${folder}"] .zoom-umriss`);
        const mo = outline && P && P.getScreenCTM ? outline.getScreenCTM() : null, mp = mo && P.getScreenCTM();
        const toP = mo && mp ? mp.inverse().multiply(mo) : null;
        const cs = toP && getComputedStyle(t);
        const key = toP && [folder, lines.join("\n"), cs.fontSize, cs.fontFamily, cs.fontWeight, fontGen, r3(toP.a), r3(toP.b), r3(toP.c), r3(toP.d), r3(toP.e), r3(toP.f)].join("|");
        const keep = !!key && curveKeyOf.get(t) === key && !!t.firstElementChild && t.firstElementChild.localName === "textPath";
        const samples = toP && !keep ? outlineSamples(folder, outline) : null;
        return { u, t, two, lines, folder, toP, key, keep, samples };
      });
      items.forEach(({ u, t, two, keep }) => {
        t.removeAttribute("transform");
        if (keep) return;
        curveKeyOf.delete(t);
        t.removeAttribute("dominant-baseline");
        if (two) { t.setAttribute("x", 0); twoLines(t, u); } else { t.textContent = u.label; }
        t.setAttribute("text-anchor", "middle"); t.setAttribute("x", 0); t.setAttribute("y", 0);
        t.querySelectorAll("tspan").forEach((sp) => sp.setAttribute("x", 0));
      });
      const curves = items.map((it) => it.keep || !it.samples ? null : measureCurve(it.samples, it.toP, it.t.getBBox(), it.lines));
      items.forEach((it, i) => {
        if (it.keep) { curved.add(it.t); return; }
        if (!curves[i]) return;
        writeCurve("gebietsname-kurve-" + it.folder, it.t, it.lines, curves[i]);
        curveKeyOf.set(it.t, it.key);
        curved.add(it.t);
      });
      // the names of the areas are background: they come after the nodes and their names and take only the room these leave,
      // whole inside their region (todo B1141; user, 10 December 2026: "Area- und Subarea Namen dürfen Knoten und Label nicht
      // verdrängen. Müssen geschwungen zentriert in ihren Regionen stehen"); a name without such room is hidden. The nodes and
      // their names stand over the name and may cover a small part of it: at most COVER_MAX of the area of its glyphs (todo
      // B1145; user, 10 December 2026: "Area Namen erscheinen erst, wenn sie nicht zu stark verdeckt sind, aber leichte
      // Verdeckungen sind erlaubt!")
      // The nodes and their names as obstacles come from the decision of the nodes of the map (hooks.nameObstacles,
      // area-map-nodes.js; todo B1148, part 5 of the plan of B1146), not from the drawn DOM: the same input gives the same names
      // of the areas, whatever was drawn before or hangs under the mouse (hover-solo)
      // while a highlight holds (hover-solo: the nodes of the map are out, the layer g.schwebe-praemissen shows the node and its
      // partners), the obstacles are the shapes and names of that layer (todo B1220, S532)
      const solo = svg.classList.contains("hover-solo") ? [...svg.querySelectorAll("g.schwebe-praemissen :is(.form, text)")] : null;
      // the lines of the highlight, as small boxes every 6 px along them: a name may not touch them at all (a name crossed by a
      // line is not readable)
      const lineBoxes = () => {
        const out = [];
        svg.querySelectorAll("g.schwebe-praemissen path.hv-linie").forEach((p) => {
          const mt = p.getScreenCTM(), L = mt && p.getTotalLength ? p.getTotalLength() : 0;
          if (!L) return;
          const k = Math.max(1, Math.hypot(mt.a, mt.b)), n = Math.min(400, Math.ceil((L * k) / 6));
          for (let i = 0; i <= n; i++) { const q = p.getPointAtLength((L * i) / n).matrixTransform(mt); out.push({ left: q.x - 3, right: q.x + 3, top: q.y - 3, bottom: q.y + 3 }); }
        });
        return out;
      };
      const lineObs = solo ? lineBoxes() : [];
      const nodeBoxes = solo ? solo.map((e) => e.getBoundingClientRect()).filter((b) => b.width && b.height).map((b) => ({ left: b.left - 2, right: b.right + 2, top: b.top - 1, bottom: b.bottom + 1 })) : (hooks.nameObstacles && hooks.nameObstacles()) || [];
      // below the zoom NAMES_FROM_Z (class namen-fern) a name may not be covered at all among the many nodes of the map, except
      // the name of a marked area (todo B1206; user, 13 December 2026, S524); beside a highlight (hover-solo, few nodes) it may be
      // covered up to COVER_MAX at every zoom (todo B1220, S533: "Immer noch Gebiete ohne Namen!")
      const growth = hooks.zoomGrowth ? hooks.zoomGrowth() : null;
      const far = !solo && state.layout === "e2" && !!growth && Number.isFinite(growth.z) && growth.z < NAMES_FROM_Z;
      const coverMax = (t) => (far && !(t.parentNode && t.parentNode.classList && t.parentNode.classList.contains("hell")) ? 0 : COVER_MAX);
      const covered = (t) => {
        const mt = t.getScreenCTM(), n = t.getNumberOfChars();
        if (!mt) return 0;
        let all = 0, hid = 0;
        for (let i = 0; i < n; i++) {
          let b;
          try { b = t.getExtentOfChar(i); } catch (e) { continue; }
          if (!b.width) continue;
          const q = [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]].map(([x, y]) => new DOMPoint(x, y).matrixTransform(mt));
          const g = { left: Math.min(...q.map((p) => p.x)), right: Math.max(...q.map((p) => p.x)), top: Math.min(...q.map((p) => p.y)), bottom: Math.max(...q.map((p) => p.y)) };
          if (lineObs.some((o) => g.left < o.right && o.left < g.right && g.top < o.bottom && o.top < g.bottom)) return 1;
          const area = (g.right - g.left) * (g.bottom - g.top);
          let over = 0;
          nodeBoxes.forEach((o) => { const w = Math.min(g.right, o.right) - Math.max(g.left, o.left), h = Math.min(g.bottom, o.bottom) - Math.max(g.top, o.top); if (w > 0 && h > 0) over += w * h; });
          all += area; hid += Math.min(area, over);
        }
        return all ? hid / all : 0;
      };
      const inRegion = (t, folder) => {
        const fill = folder && svg.querySelector(`.zoom-region[data-folder="${folder}"] .zoom-flaeche`), mf = fill && fill.getScreenCTM(), mt = t.getScreenCTM();
        if (!mf || !mt) return true;
        const iv = mf.inverse().multiply(mt), n = t.getNumberOfChars();
        for (let i = 0; i < n; i++) {
          let b;
          try { b = t.getExtentOfChar(i); } catch (e) { continue; }
          if (!b.width) continue;
          for (const [x, y] of [[b.x + 1, b.y + 1], [b.x + b.width - 1, b.y + 1], [b.x + 1, b.y + b.height - 1], [b.x + b.width - 1, b.y + b.height - 1]]) if (!fill.isPointInFill(new DOMPoint(x, y).matrixTransform(iv))) return false;
        }
        return true;
      };
      // the place in the visible part of the region (see SPOT_STEP): the name moved by a translation in the units of its
      // group (the property scale of "Font size" stays); returns its box on the screen, or null with the name back at its point
      const spotInRegion = (t, folder, bx, m, fits) => {
        const fill = folder && svg.querySelector(`.zoom-region[data-folder="${folder}"] .zoom-flaeche`), mf = fill && fill.getScreenCTM();
        if (!mf) return null;
        const fr = fill.getBoundingClientRect(), L = Math.max(fr.left, S.left + M), R = Math.min(fr.right, S.right - M), T = Math.max(fr.top, S.top + M), B = Math.min(fr.bottom, S.bottom - M);
        const w = bx.right - bx.left, h = bx.bottom - bx.top;
        if (R - L < w || B - T < h || (R - L) * (B - T) < SPOT_ROOM * w * h) return null;
        const inv = mf.inverse(), spots = [], cm = coverMax(t);
        const boxCover = (b) => { let o = 0; nodeBoxes.forEach((q) => { const ow = Math.min(b.right, q.right) - Math.max(b.left, q.left), oh = Math.min(b.bottom, q.bottom) - Math.max(b.top, q.top); if (ow > 0 && oh > 0) o += ow * oh; }); return o / (w * h); };
        // a finer grid where the visible part leaves little play around the name (at least 6 px)
        const step = Math.max(6, Math.min(SPOT_STEP, (R - L - w) / 3, (B - T - h) / 3));
        for (let y = T + h / 2; y <= B - h / 2; y += step) for (let x = L + w / 2; x <= R - w / 2; x += step) {
          if (!fill.isPointInFill(new DOMPoint(x, y).matrixTransform(inv))) continue;
          const b = { left: x - w / 2, right: x + w / 2, top: y - h / 2, bottom: y + h / 2 };
          if (!fits(b) || lineObs.some((o) => b.left + 2 < o.right && o.left < b.right - 2 && b.top + 1 < o.bottom && o.top < b.bottom - 1)) continue;
          // the corners of the box inside the region count too (the exact test of the glyphs follows)
          const out = [[b.left + 2, b.top + 2], [b.right - 2, b.top + 2], [b.left + 2, b.bottom - 2], [b.right - 2, b.bottom - 2]].filter(([a, c]) => !fill.isPointInFill(new DOMPoint(a, c).matrixTransform(inv))).length;
          const c = Math.min(boxCover(b), 0.99) + out;
          if (c - Math.floor(c) > Math.max(cm * 2, 0.5)) continue;
          spots.push({ x, y, b, c });
        }
        if (!spots.length) return null;
        const cx = spots.reduce((a, p) => a + p.x, 0) / spots.length, cy = spots.reduce((a, p) => a + p.y, 0) / spots.length;
        spots.sort((p, q) => (p.c > 0) - (q.c > 0) || p.c - q.c || Math.hypot(p.x - cx, p.y - cy) - Math.hypot(q.x - cx, q.y - cy));
        const mx = (bx.left + bx.right) / 2, my = (bx.top + bx.bottom) / 2;
        for (const { x, y, b } of spots.slice(0, SPOT_TRIES)) {
          t.setAttribute("transform", `translate(${((x - mx) / m.a).toFixed(2)} ${((y - my) / m.a).toFixed(2)})`);
          if (inRegion(t, folder) && covered(t) <= coverMax(t)) return b;
        }
        t.removeAttribute("transform");
        return null;
      };
      const at = names.map(([u, t]) => { const m = t.parentNode.getScreenCTM(); return { u, t, r: t.getBoundingClientRect(), m }; });
      // all or none (todo B1246, AREA_SHOW_RULES.namesAll): first each name with room as before (ok), then the decision over the
      // names whose region shows in the picture (inPic: the visible part of its region could hold the name); with "all" a name
      // without room stands pale in the middle of the visible part of its region, over the nodes' room, under the nodes; with
      // "none" only the names of marked areas with room stay
      const res = [];
      at.forEach(({ u, t, r, m }) => {
        t.classList.remove("name-blass");
        if (!m || !m.a || !r.width) { t.style.visibility = "hidden"; return; }
        // a curved name is centred on the place of its point by its curve (todo B874), a straight one by a shift of y
        const dy = curved.has(t) ? 0 : m.f - (r.top + r.height / 2), bx = { left: r.left - 2, right: r.right + 2, top: r.top + dy - 1, bottom: r.bottom + dy + 1 };
        if (!curved.has(t)) t.setAttribute("y", (dy / m.a).toFixed(2));
        const folder = u.folder && u.folder.folder;
        const fits = (b) => b.left >= S.left + M && b.right <= S.right - M && b.top >= S.top + M && b.bottom <= S.bottom - M && !taken.some((o) => meets(o, b));
        let ok = fits(bx) && inRegion(t, folder) && covered(t) <= coverMax(t), placed = bx;
        if (!ok) { const alt = spotInRegion(t, folder, bx, m, fits); if (alt) { ok = true; placed = alt; } }
        const fill = folder && svg.querySelector(`.zoom-region[data-folder="${folder}"] .zoom-flaeche`), fr = fill && fill.getBoundingClientRect();
        const vis = fr && { left: Math.max(fr.left, S.left + M), right: Math.min(fr.right, S.right - M), top: Math.max(fr.top, S.top + M), bottom: Math.min(fr.bottom, S.bottom - M) };
        const inPic = !!vis && vis.right - vis.left >= bx.right - bx.left && vis.bottom - vis.top >= bx.bottom - bx.top;
        res.push({ u, t, m, bx, ok, placed, inPic, vis, marked: !!(t.parentNode && t.parentNode.classList && t.parentNode.classList.contains("hell")) });
        t.style.visibility = ok ? "" : "hidden";
        if (ok) taken.push(placed);
      });
      const pic = res.filter((x) => x.inPic);
      areaNamesAll = window.AREA_SHOW_RULES.namesAll(pic.filter((x) => x.ok).length, pic.length, areaNamesAll);
      // beside a highlight only with few areas in the picture (todo B1369, AREA_SHOW_RULES.namesNear): counted are the areas
      // with a visible part of their region
      if (partOnly()) {
        const seen = res.filter((x) => x.vis && x.vis.right > x.vis.left && x.vis.bottom > x.vis.top).length;
        areaNamesNear = window.AREA_SHOW_RULES.namesNear(seen, areaNamesNear);
        if (!areaNamesNear) areaNamesAll = false;
      } else areaNamesNear = false;
      res.forEach((x) => {
        if (!areaNamesAll) { if (x.ok && !x.marked) x.t.style.visibility = "hidden"; return; }
        if (x.ok || !x.inPic) return;
        // the pale name in the middle of the visible part of its region (the name moved by a translation in the units of its group)
        const mx = (x.bx.left + x.bx.right) / 2, my = (x.bx.top + x.bx.bottom) / 2, cx = (x.vis.left + x.vis.right) / 2, cy = (x.vis.top + x.vis.bottom) / 2;
        x.t.setAttribute("transform", `translate(${((cx - mx) / x.m.a).toFixed(2)} ${((cy - my) / x.m.a).toFixed(2)})`);
        x.t.classList.add("name-blass");
        x.t.style.visibility = "";
      });
      return areaNamesAll;
    }
    const order = names.slice().sort((a, b) => (b[0].g.classList.contains("hell") ? 1 : 0) - (a[0].g.classList.contains("hell") ? 1 : 0));
    // Two passes of measuring (todo B169; until then every name was measured after each write, 186 layouts per placement):
    // (a) every name in one line at the place where it stands, then all boxes read; (b) every long name in two lines at
    // (0, 0) centred, then all boxes read. k, the units of the name per pixel of the screen, comes from the matrix of its point
    // to the screen (until then measured by a trial shift of 100 units). Then the places are chosen in the order as before,
    // only from these boxes, and at the end the state chosen is written for each name.
    const M0 = new Map();
    order.forEach(([u, t]) => { oneLine(t, u); });
    order.forEach(([u, t]) => {
      // the matrix of the point, not of the name: the name carries the CSS scale of the slider "Font size" about its centre,
      // which a shift of x does not scale
      const c = ptOf.get(u), r0 = t.getBoundingClientRect(), m = t.parentNode.getScreenCTM();
      M0.set(u, { c, r0, k: m && m.a ? 1 / m.a : 1, x0: t.getAttribute("x"), y0: t.getAttribute("y"), a0: t.getAttribute("text-anchor"), two: null });
    });
    const long = order.filter(([u]) => { const q = M0.get(u); return q.c && q.r0.width && u.label.length > 16 && u.label.includes(" "); });
    long.forEach(([u, t]) => { t.setAttribute("text-anchor", "middle"); t.setAttribute("x", 0); t.setAttribute("y", 0); twoLines(t, u); });
    long.forEach(([u, t]) => { M0.get(u).two = t.getBoundingClientRect(); });
    const chosen = new Map();
    // the directions of the eight places (right, left, below, above, the diagonals) and the middle of the points
    const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
    const mid = pts.length ? { x: pts.reduce((a, p) => a + p.x, 0) / pts.length, y: pts.reduce((a, p) => a + p.y, 0) / pts.length } : { x: 0, y: 0 };
    const sideOrder = (u, c) => {
      let first = Number.isInteger(u.nameSide) ? u.nameSide : -1;
      if (first < 0) {
        const ox = c.x - mid.x, oy = c.y - mid.y, on = Math.hypot(ox, oy) || 1;
        let best = -Infinity;
        DIRS.forEach(([dx, dy], i) => { const v = (dx * ox + dy * oy) / (on * Math.hypot(dx, dy)); if (v > best + 1e-9) { best = v; first = i; } });
      }
      return [first].concat(DIRS.map((_, i) => i).filter((i) => i !== first));
    };
    order.forEach(([u]) => {
      const q = M0.get(u), c = q.c, r0 = q.r0;
      if (!c || !r0.width) { chosen.set(u, { skip: true }); return; }
      const lines = [false].concat(q.two ? [true] : []);
      let done = null;
      const sides = sideOrder(u, c);
      for (const two of lines) {
        const b = two ? q.two : r0, w = b.width, h = b.height;
        const lx = two ? 0 : +q.x0 || 0, ly = two ? 0 : +q.y0 || 0;
        const R = c.r + 4, D = c.r * 0.72 + 4;
        const cand = [
          [c.x + R, c.y - h / 2], [c.x - R - w, c.y - h / 2], [c.x - w / 2, c.y + R - 1], [c.x - w / 2, c.y - R - h + 1],
          [c.x + D, c.y + D - h * 0.3], [c.x + D, c.y - D - h * 0.7], [c.x - D - w, c.y + D - h * 0.3], [c.x - D - w, c.y - D - h * 0.7]];
        for (const i of sides) {
          const [L, T] = cand[i], bx = { left: L - 2, right: L + w + 2, top: T - 1, bottom: T + h + 1 };
          if (!okBox(bx, c)) continue;
          done = { L, T, bx, b, k: q.k, lx, ly, two, side: i };
          break;
        }
        if (done) break;
      }
      if (done) u.nameSide = done.side;
      if (!done) {
        if (u.g.classList.contains("hell")) taken.push(r0);
        chosen.set(u, null);
        return;
      }
      taken.push(done.bx);
      chosen.set(u, done);
    });
    order.forEach(([u, t]) => {
      const q = M0.get(u), done = chosen.get(u);
      if (done && done.skip) return;
      if (!done) {
        oneLine(t, u);
        t.setAttribute("x", q.x0); t.setAttribute("y", q.y0); t.setAttribute("text-anchor", q.a0);
        t.style.visibility = u.g.classList.contains("hell") ? "" : "hidden";
        return;
      }
      const nx = done.lx + (done.L - done.b.left) * done.k, ny = done.ly + (done.T - done.b.top) * done.k;
      if (!done.two) { oneLine(t, u); t.setAttribute("text-anchor", q.a0); }
      t.setAttribute("x", nx.toFixed(2)); t.setAttribute("y", ny.toFixed(2));
      t.querySelectorAll("tspan").forEach((sp) => sp.setAttribute("x", nx.toFixed(2)));
      t.style.visibility = "";
    });
  }
  // Rest of the gesture (todo B168): while an animation runs, only the view box changes (opts.provisional); nodes and names
  // move with it. While the wheel turns or the map is dragged (opts.gesture), the path of the gesture is chosen by its cost
  // (choosePath below, todo B1097): on a light map the steps go the same way as an animation, with the sizes corrected; on a
  // heavy map (todo B1061, second stage; user, 9 December 2026, "wie empfohlen") not even the view box changes: the <svg> itself is moved and scaled by one CSS transform from the view
  // shown (the view box) to the view (moveByGesture), with the class geste (area-graph.css: its own layer, will-change, and
  // overflow visible, so that a pan or zooming out shows the map beyond its box; .graph clips it). No style and no layout of
  // the many nodes is computed again. A transform of the groups inside the <svg> was measured first: Chrome lays out every
  // text and shape below a group again when its scale changes (60 to 90 ms per step of the wheel). Nodes and names grow and
  // shrink with the map until the rest. The surfaces drawn with WebGL (canvas under the <svg>) are drawn anew in every frame
  // from the matrices of the groups, which getScreenCTM gives with the transform. The box of the <svg> without the transform
  // is the box of .graph (rest(), used by the wheel and the surfaces). REST_MS after the last such change, or at once on a call
  // without opts, the whole view is applied once: the transform goes, the view box is set (showView), then CSS variables,
  // the hook onView (places of the nodes, edges, focus), bands, names; at the rest of a gesture the part from onView on comes
  // in the next task (settleView, todo B1061).
  // The rest counts from the first frame after the last change (the browser begins it only when the picture of the change is
  // done) and is checked in a frame, after the input of that frame: a slow picture or a timer delayed by a long task does not
  // end a gesture whose next step is still on its way (todo B1061). Wheel and drag have the same rest: during a gesture the
  // nodes move with the view box or the transform (until then a drag rested after 50 ms, so that nodes and names followed a pan sooner; B295).
  const REST_MS = 100;
  let settleTimer = 0, restFrame = 0, lastChange = 0, drawn = null, correcting = false, frameScale = null;
  function stopRest() { clearTimeout(settleTimer); settleTimer = 0; cancelAnimationFrame(restFrame); restFrame = 0; }
  function restLater() {
    stopRest();
    if (hooks.animating && hooks.animating()) return;
    restFrame = requestAnimationFrame(() => { restFrame = 0; lastChange = performance.now(); settleTimer = setTimeout(checkRest, REST_MS); });
  }
  function checkRest() {
    settleTimer = 0;
    restFrame = requestAnimationFrame(() => {
      restFrame = 0;
      const left = REST_MS - (performance.now() - lastChange);
      if (left > 1) settleTimer = setTimeout(checkRest, left); else settleView({ split: true });
    });
  }
  // shown: the view in the view box; moving: a gesture under way (the CSS transform is set)
  let shown = null, moving = false;
  // shapes drawn during a gesture or a correction take the units of the view drawn last (B715)
  const zoomReference = () => correcting || moving ? drawn : null;
  // the box of the <svg> on the screen without the transform of a gesture
  const rest = () => restOf(svg);
  // the CSS transform of the <svg> (origin at its top left corner, in px) that shows the view `to` while the view box shows
  // `from` (preserveAspectRatio xMidYMid meet: scale min(W / w, H / h), centred)
  function gestureTransform(from, to) {
    const W = SZ.width(), H = SZ.height(), kf = Math.min(W / from.w, H / from.h), kt = Math.min(W / to.w, H / to.h);
    const s = kt / kf;
    const tx = kt * (from.x - to.x) + (W - kt * to.w) / 2 - s * (W - kf * from.w) / 2;
    const ty = kt * (from.y - to.y) + (H - kt * to.h) / 2 - s * (H - kf * from.h) / 2;
    return `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${+s.toFixed(6)})`;
  }
  // the class geste also marks the gesture for the count of the nodes, which waits for its end (area-node-count.js)
  function moveByGesture() {
    if (!moving) { moving = true; svg.classList.add("geste"); }
    svg.style.transform = gestureTransform(shown, view);
  }
  // the view into the view box; the transform of a gesture goes in the same task
  function showView() {
    if (moving) { moving = false; svg.style.removeProperty("transform"); svg.classList.remove("geste"); }
    svg.setAttribute("viewBox", `${view.x} ${view.y} ${view.w} ${view.h}`);
    shown = { ...view };
  }
  // The path of a gesture by its measured cost (todo B1097; user, 10 December 2026, "wie empfohlen"). The path "box" sets the
  // view box in every step and corrects the sizes (--zk, zoomGrowth, farNames, class zoom-unterwegs): nodes and names keep
  // the size they have at the rest and do not jump at its end. The path "transform" (moveByGesture) is cheap with many
  // nodes, but nodes and names grow with the map until the rest. The first step of a gesture chooses (choosePath): the
  // expected cost of a step of the path "box" is the number of elements in the <svg> times the cost per
  // element, the median of the last COST_SAMPLES measured steps (COST_RATE0 while fewer than three are measured). "box" when
  // it is at most COST_MS; a map whose last gesture went the path "box" keeps it up to 1.25 × COST_MS (no change back and
  // forth between gestures when the number of elements varies a little). A step costs its work in applyView plus style,
  // layout and paint of the frame after it (from requestAnimationFrame to a message posted there, which runs when that frame
  // is drawn); the first step of a gesture is not counted, it also pays for the beginning. Within a gesture the path changes
  // at most once, from "box" to "transform", when the median of its own steps exceeds COST_SLOW_MS; never back.
  // Measured on 10 December 2026 (reports/B1061 …/messwerte/verlauf.md, B1097): about 0.015 to 0.02 ms per element, mostly
  // the layout of the texts at their new size on the screen and the style of --zk.
  // window.AREA_GRAPH_VIEW.gestureCost: info() for tests and measurements, force ("box" or "transform") for measurements.
  const COST_MS = 16, COST_SLOW_MS = 24, COST_RATE0 = 0.015, COST_SAMPLES = 7;
  const cost = { rates: [], elements: 0, path: null, last: null, own: [], first: true, stepMs: 0, probe: false, force: null };
  const median = (a) => { const b = a.slice().sort((x, y) => x - y); return b.length ? b[b.length >> 1] : NaN; };
  const expected = () => cost.elements * (cost.rates.length >= 3 ? median(cost.rates) : COST_RATE0);
  // at the first step of a gesture: the number of elements of the picture (no style and no layout; below 1 ms)
  function choosePath() {
    cost.elements = svg.getElementsByTagName("*").length;
    if (cost.force) return cost.force;
    return expected() <= COST_MS * (cost.last === "box" ? 1.25 : 1) ? "box" : "transform";
  }
  // one measured step of the path "box": its work now, the frame after it in a message posted from that frame
  const costChannel = new MessageChannel();
  let probeStart = 0;
  costChannel.port1.onmessage = () => {
    cost.probe = false;
    const ms = cost.stepMs + (performance.now() - probeStart);
    cost.stepMs = 0;
    if (cost.path !== "box" || !cost.elements) return;
    if (cost.first) { cost.first = false; return; }
    cost.own.push(ms);
    cost.rates.push(ms / cost.elements);
    if (cost.rates.length > COST_SAMPLES) cost.rates.shift();
    if (!cost.force && cost.own.length >= 3 && median(cost.own.slice(-COST_SAMPLES)) > COST_SLOW_MS) cost.path = "transform";
  };
  function measureStep(ms) {
    cost.stepMs += ms;
    if (cost.probe) return;
    cost.probe = true;
    requestAnimationFrame(() => { probeStart = performance.now(); costChannel.port2.postMessage(0); });
  }
  window.AREA_GRAPH_VIEW.gestureCost = {
    info: () => ({ path: cost.path, next: cost.path ? null : choosePath(), expected: +expected().toFixed(1), steps: cost.own.slice(), rate: median(cost.rates), elements: cost.elements }),
    set force(p) { cost.force = p || null; }, get force() { return cost.force; },
  };
  const applyView = (opts) => {
    const t0 = performance.now();
    const asked = !!opts && opts.gesture === true;
    // the first step of a gesture chooses its path; the rest (settleView) ends the gesture
    if (asked && !cost.path) { cost.path = choosePath(); cost.own = []; cost.first = true; }
    const gesture = asked && cost.path === "transform" && !!shown && !!drawn && (!correcting || cost.own.length > 0);
    const provisional = gesture || (!!opts && (opts.provisional === true || opts.gesture === true));
    // the hit areas of the nodes wait for the end of the gesture (NODE_DRAW.holdHits, todo B1061)
    if (provisional) window.NODE_DRAW.holdHits(true);
    if (gesture) {
      moveByGesture();
      // the surfaces drawn with WebGL follow the transform: they take the matrices of the groups (todo B1068, B1061)
      if (hooks.onViewBox) hooks.onViewBox(true);
      restLater();
      return;
    }
    let factor = 1;
    if (provisional && drawn) {
      const s = scale();
      // The existing shapes are in units of the last fully drawn view (B715). Apply their screen size before changing the viewBox.
      correcting = Math.abs(s / drawn.s - 1) > 1e-6;
      svg.classList.toggle("zoom-unterwegs", correcting);
      const growth = hooks.zoomGrowth();
      farNames(growth);
      if (correcting) {
        factor = +(s / drawn.s * growth.g / drawn.g).toFixed(6);
        svg.style.setProperty("--zk", factor);
        // the names of the nodes grow with F(z) (--zgf), not with G(z): their own factor, so that they do not jump at the
        // rest of a gesture by the view box (todo B1097; area-graph.css)
        svg.style.setProperty("--zkn", +(s / drawn.s * growth.f / drawn.f).toFixed(6));
      }
      else { svg.style.removeProperty("--zk"); svg.style.removeProperty("--zkn"); }
      if (state.layout === "e2" && s !== frameScale) {
        svg.style.setProperty("--px", s.toFixed(5));
        hooks.sizeAreaPoints(s, fit().w / view.w, growth.p);
        updateBandPaths();
        frameScale = s;
      }
    }
    showView();
    // every frame of the view, also a provisional one (todo B1068: the surfaces drawn with WebGL follow it)
    if (hooks.onViewBox) hooks.onViewBox(provisional);
    if (provisional) window.AREA_EDGE_ENDS.setZoom(factor);
    // while an animation of the view runs (hooks.animating) nothing is applied in between: a frame later than the rest would
    // otherwise draw nodes with the scale of that frame, which --zk then shrinks a second time (todo B484, S151); the last
    // frame applies the whole view
    if (provisional) { if (asked && cost.path === "box") measureStep(performance.now() - t0); restLater(); return; }
    stopRest();
    settleView(opts && opts.split ? { split: true } : undefined);
  };
  // the names of the areas on the map only from the zoom NAMES_FROM_Z on, also with "Show names" (todo B1073; user, 9 December
  // 2026: "Area-Names erst ab einer bestimmten Zoomstufe anzeigen, auch wenn Show names ON. Entscheide selbst, welche sinnvoll
  // ist"): below it the class namen-fern on the <svg>, which area-graph.css fades the names out with; marked areas keep theirs.
  // z is the zoom against the whole map (zoomGrowth of area-nodes.js); 1.5 is about three steps of the wheel.
  const NAMES_FROM_Z = 1.5;
  function farNames(growth) {
    svg.classList.toggle("namen-fern", state.layout === "e2" && !!growth && Number.isFinite(growth.z) && growth.z < NAMES_FROM_Z);
  }
  // At the rest after a gesture (opts.split) the view goes into this frame and the rest of the work into the next task
  // (todo B1061): the browser lays out the picture of the new view box (about 50 to 100 ms with many names) and paints it,
  // with the nodes and names of the gesture, and only then the places of the nodes are decided; until then both came in one
  // task of about 270 ms. A gesture begun in between takes over (its own rest settles again); a whole settle in between
  // replaces the pending part.
  let settleRest = 0;
  function settleView(opts) {
    stopRest();
    clearTimeout(settleRest); settleRest = 0;
    if (moving) showView();
    if (cost.path) { cost.last = cost.path; cost.path = null; }
    const f = fit();
    svg.style.setProperty("--zf", (view.w / f.w).toFixed(4));
    // units of the picture per pixel of the screen: names of a fixed size on the screen (user, 7 November 2026)
    const s = scale();
    svg.style.setProperty("--px", s.toFixed(5));
    correcting = false;
    svg.classList.remove("zoom-unterwegs");
    svg.style.removeProperty("--zk");
    svg.style.removeProperty("--zkn");
    window.AREA_EDGE_ENDS.setZoom(1);
    drawn = hooks.zoomGrowth ? { s, ...hooks.zoomGrowth() } : null;
    farNames(drawn);
    if (hooks.onViewStyle) hooks.onViewStyle();
    if (opts && opts.split) settleRest = setTimeout(() => { settleRest = 0; if (!moving && !cost.path) settleWork(s); }, 0);
    else settleWork(s);
  }
  // the second part of the settle: places of the nodes (hook onView), bands, names of the areas, hit areas
  function settleWork(s) {
    if (hooks.onView) hooks.onView();
    // the bands on the map and in focus: their ends at the drawn points and their width follow the view (todo B188)
    if (state.layout === "e2") { updateBandPaths(); frameScale = s; }
    if (!declutterPending) { declutterPending = true; requestAnimationFrame(declutter); }
    window.NODE_DRAW.holdHits(false);
  }
  svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
  // the widths of the names change when a web font arrives: place them again
  if (document.fonts) {
    const again = () => { fontGen++; if (!declutterPending) { declutterPending = true; requestAnimationFrame(declutter); } };
    document.fonts.addEventListener("loadingdone", again);
    document.fonts.ready.then(again);
  }
  const scale = () => Math.max(view.w / SZ.width(), view.h / SZ.height());
  // own: the view was chosen by the reader (wheel, drag, zoom buttons), so the address carries it as at= (todo B1219; user,
  // 13 December 2026: "xy-versatz und Zoomstufe in die URL?"); written once the gesture rests (hooks.ownViewChanged)
  let own = false, ownTimer = 0;
  function userMoved() {
    own = true;
    clearTimeout(ownTimer);
    ownTimer = setTimeout(() => { if (hooks.ownViewChanged) hooks.ownViewChanged(); }, 450);
  }
  svg.addEventListener("wheel", (ev) => {
    ev.preventDefault();
    const f = ev.deltaY > 0 ? 1.15 : 1 / 1.15, rect = rest(), s = scale();
    const cx = view.x + view.w / 2 + (ev.clientX - rect.left - rect.width / 2) * s;
    const cy = view.y + view.h / 2 + (ev.clientY - rect.top - rect.height / 2) * s;
    view = { x: cx - (cx - view.x) * f, y: cy - (cy - view.y) * f, w: view.w * f, h: view.h * f };
    applyView({ gesture: true });
    userMoved();
  }, { passive: false });
  let drag = null, moved = false;
  const dragged = () => moved;
  svg.addEventListener("pointerdown", (ev) => { if (ev.button === 0) { drag = { x: ev.clientX, y: ev.clientY, v: { ...view } }; moved = false; } });
  window.addEventListener("pointermove", (ev) => {
    if (!drag) return;
    const s = scale(), dx = (ev.clientX - drag.x) * s, dy = (ev.clientY - drag.y) * s;
    if (Math.abs(ev.clientX - drag.x) + Math.abs(ev.clientY - drag.y) > 4) { moved = true; box.classList.add("dragging"); }
    if (!moved) return;
    view = { ...drag.v, x: drag.v.x - dx, y: drag.v.y - dy };
    applyView({ gesture: true });
  });
  // the end of a drag applies the whole view at once, without waiting for the rest
  window.addEventListener("pointerup", () => { if (drag && moved) { applyView({ split: true }); userMoved(); } drag = null; box.classList.remove("dragging"); setTimeout(() => { moved = false; }, 0); });
  // a click into the sea ends no selection (todo B646; user, 23 November 2026: "Ins Meer klicken soll Beweisgraphen und Info-Karte
  // nicht schließen!!"); a selection ends by the × of the card, ↶ Back or a second click on its object
    return { getView, setView, assignView, rest, fit, home, frame, roomForLegend, scheduleDeclutter, applyView, scale, dragged, zoomReference,
      ownView: () => own, setOwnView: (on) => { own = !!on; clearTimeout(ownTimer); }, userMoved };
  } };
})();
