// View of the graph of the areas (graphs/areas.html; todo B164, plan reports/2026-11-10 B164 Umbau area-zoom/plan.md, task
// 24; spec spec.md there, section 4): the view box (view, fit, roomForLegend), its application with the pause of rest
// (applyView, settleView, REST_MS), the names of the areas (declutter, placeAreaNames), the scale, the mouse wheel and the
// drag. Moved unchanged out of area-graph.js; create registers the listeners of the wheel, the drag and the click on the svg
// and of the fonts, at the place where they stood before.
//   State: view, declutterPending, declutterRetry, settleTimer, drag, moved.
//   deps: AL, G, LG, MX, NS, SZ, box, hooks, state, svg (objects of fixed identity of area-graph.js); GEO, GROUPS, R_MAP,
//         posEOf, radius (area-graph-layout.js); GROUP_NAMES_IN_PICTURE, GROUP_NAMES_ON_CIRCLE, circleNames (area-graph-draw.js); arrowHead, band,
//         clear, matrixAnimating, matrixBox (callbacks into area-graph.js, later the modules of bands, selection, switch).
//   api: getView, setView, assignView (instead of the variable view), fit, home (the view of the whole map), frame, roomForLegend, scheduleDeclutter, applyView,
//        scale, dragged.
// Loaded before area-graph.js, which creates it (window.AREA_GRAPH_VIEW.create).
(function () {
  "use strict";
  window.AREA_GRAPH_VIEW = { create(deps) {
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
  // the names placed again in the next frame, once (todo B164, stage 20: the transition for the other parts)
  function scheduleDeclutter() { if (!declutterPending) { declutterPending = true; requestAnimationFrame(declutter); } }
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
    if (state.level === "areas") { if (state.mix > 0.5) placeAreaNames(names, taken); return; }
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
  // already placed and the free picture (inside the picture, not under the legend, the card of an entity, the panel
  // "Display", the zoom buttons or the sentence about the bands). Places, all at the point (todo B506; user, 17 November 2026,
  // S162: "Label … zu weit weg - ohne Not"): right, left, below, above, the four diagonals, about 4 px from the outline of the
  // point on the screen; first the side chosen at the last placement (u.nameSide, so that a name keeps its side while it has
  // room; todo B460), else the side nearest to the direction away from the middle of the points. Until B506 the first place
  // was the one where the name stood, an offset in units of the picture, which grew on the screen with every step of zooming
  // in. A long name then the same places in two lines. Larger areas first, marked points before all; a name without a place
  // is hidden (its tooltip still names it), except the name of a marked point, which stays where fillNode put it.
  // Test: tests/test-area-name-gap.js.
  function placeAreaNames(names, taken) {
    const S = svg.getBoundingClientRect(), M = 2;
    const meets = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
    // the panels over the picture: the one list of all names (NODE_DRAW.panelBoxes; todo B242)
    const blocks = window.NODE_DRAW.panelBoxes();
    const pts = names.map(([u]) => { const f = u.g.querySelector(".form"), c = f && f.getBoundingClientRect(); return c && c.width ? { u, x: c.left + c.width / 2, y: c.top + c.height / 2, r: c.width / 2 } : null; }).filter(Boolean);
    const ptOf = new Map(pts.map((p) => [p.u, p]));
    const hitsPoint = (bx, own) => pts.some((c) => { const dx = Math.max(bx.left - c.x, 0, c.x - bx.right), dy = Math.max(bx.top - c.y, 0, c.y - bx.bottom), rr = c === own ? c.r + 1 : c.r + 3; return dx * dx + dy * dy < rr * rr; });
    const okBox = (bx, own) => bx.left >= S.left + M && bx.right <= S.right - M && bx.top >= S.top + M && bx.bottom <= S.bottom - M && !blocks.some((o) => meets(o, bx)) && !taken.some((o) => meets(o, bx)) && !hitsPoint(bx, own);
    const NS = "http://www.w3.org/2000/svg";
    const oneLine = (t, u) => { if (t.childElementCount) t.textContent = u.label; };
    const twoLines = (t, u) => {
      const w = u.label.split(" "), half = u.label.length / 2;
      let i = 1, best = Infinity;
      for (let k = 1; k < w.length; k++) { const d = Math.abs(w.slice(0, k).join(" ").length - half); if (d < best) { best = d; i = k; } }
      t.textContent = "";
      [w.slice(0, i).join(" "), w.slice(i).join(" ")].forEach((line, k) => { const sp = document.createElementNS(NS, "tspan"); sp.setAttribute("x", t.getAttribute("x")); if (k) sp.setAttribute("dy", "1.15em"); sp.textContent = line; t.appendChild(sp); });
    };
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
  // Rest of the gesture (todo B168): while the wheel turns, the map is dragged or an animation runs, only the view box changes
  // (opts.provisional); nodes and names move with it. REST_MS after the last such change, or at once on a call without
  // opts, the whole view is applied once: CSS variables, the hook onView (places of the nodes, edges, focus), bands, names.
  // DRAG_REST_MS: the rest after dragging the map is shorter, so that nodes and names follow a pan sooner (todo B295); the
  // wheel keeps REST_MS, whose events come further apart
  const REST_MS = 100, DRAG_REST_MS = 50;
  let settleTimer = 0, drawn = null, correcting = false, frameScale = null;
  const zoomReference = () => correcting ? drawn : null;
  const applyView = (opts) => {
    const provisional = opts && opts.provisional === true;
    let factor = 1;
    if (provisional && drawn) {
      const s = scale();
      // The existing shapes are in units of the last fully drawn view (B715). Apply their screen size before changing the viewBox.
      correcting = Math.abs(s / drawn.s - 1) > 1e-6;
      svg.classList.toggle("zoom-unterwegs", correcting);
      const growth = hooks.zoomGrowth();
      if (correcting) {
        factor = +(s / drawn.s * growth.g / drawn.g).toFixed(6);
        svg.style.setProperty("--zk", factor);
      }
      else svg.style.removeProperty("--zk");
      if (state.layout === "e2" && s !== frameScale) {
        svg.style.setProperty("--px", s.toFixed(5));
        hooks.sizeAreaPoints(s, fit().w / view.w, growth.p);
        updateBandPaths();
        frameScale = s;
      }
    }
    svg.setAttribute("viewBox", `${view.x} ${view.y} ${view.w} ${view.h}`);
    if (provisional) window.AREA_EDGE_ENDS.setZoom(factor);
    clearTimeout(settleTimer);
    settleTimer = 0;
    // while an animation of the view runs (hooks.animating) nothing is applied in between: a frame later than the rest would
    // otherwise draw nodes with the scale of that frame, which --zk then shrinks a second time (todo B484, S151); the last
    // frame applies the whole view
    if (provisional) { if (!(hooks.animating && hooks.animating())) settleTimer = setTimeout(settleView, opts.rest || REST_MS); return; }
    settleView();
  };
  function settleView() {
    settleTimer = 0;
    const f = fit();
    svg.style.setProperty("--zf", (view.w / f.w).toFixed(4));
    // units of the picture per pixel of the screen: names of a fixed size on the screen (user, 7 November 2026)
    const s = scale();
    svg.style.setProperty("--px", s.toFixed(5));
    correcting = false;
    svg.classList.remove("zoom-unterwegs");
    svg.style.removeProperty("--zk");
    window.AREA_EDGE_ENDS.setZoom(1);
    drawn = hooks.zoomGrowth ? { s, ...hooks.zoomGrowth() } : null;
    if (hooks.onView) hooks.onView();
    // the bands on the map and in focus: their ends at the drawn points and their width follow the view (todo B188)
    if (state.layout === "e2") { updateBandPaths(); frameScale = s; }
    if (!declutterPending) { declutterPending = true; requestAnimationFrame(declutter); }
  }
  svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
  // the widths of the names change when a web font arrives: place them again
  if (document.fonts) {
    const again = () => { if (!declutterPending) { declutterPending = true; requestAnimationFrame(declutter); } };
    document.fonts.addEventListener("loadingdone", again);
    document.fonts.ready.then(again);
  }
  const scale = () => Math.max(view.w / SZ.width(), view.h / SZ.height());
  svg.addEventListener("wheel", (ev) => {
    ev.preventDefault();
    const f = ev.deltaY > 0 ? 1.15 : 1 / 1.15, rect = svg.getBoundingClientRect(), s = scale();
    const cx = view.x + view.w / 2 + (ev.clientX - rect.left - rect.width / 2) * s;
    const cy = view.y + view.h / 2 + (ev.clientY - rect.top - rect.height / 2) * s;
    view = { x: cx - (cx - view.x) * f, y: cy - (cy - view.y) * f, w: view.w * f, h: view.h * f };
    applyView({ provisional: true });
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
    applyView({ provisional: true, rest: DRAG_REST_MS });
  });
  // the end of a drag applies the whole view at once, without waiting for the rest
  window.addEventListener("pointerup", () => { if (drag && moved) applyView(); drag = null; box.classList.remove("dragging"); setTimeout(() => { moved = false; }, 0); });
  // a click into the sea ends no selection (todo B646; user, 23 November 2026: "Ins Meer klicken soll Beweisgraphen und Info-Karte
  // nicht schließen!!"); a selection ends by the × of the card, ↶ Back or a second click on its object
    return { getView, setView, assignView, fit, home, frame, roomForLegend, scheduleDeclutter, applyView, scale, dragged, zoomReference };
  } };
})();
