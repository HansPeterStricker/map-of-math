// The area in focus on the page areas.html (todo B164, plan reports/2026-11-10 B164 Umbau area-zoom/plan.md, task 15; spec
// spec.md there, section 3): entering and leaving the focus (focusOn, zoomOut, dropFocus), the regions
// of the areas that take the clicks, the outline of the area in focus and its tones, the own point, the order of the
// layers, the wheel on the map, the zoom buttons. Moved out of area-zoom.js. Zooming never ends the focus (todo B229).
//   State: gMorph (outline layer), gHit (regions taking the clicks), pendingShow (the inside still to appear after
//          focusOn); read by other modules through morphLayer(), changed through forgetFocusLayers() and redrawRegions().
//          Writes Z.folder, Z.geo, Z.e, Z.anim, Z.rebuild, Z.first and the pending fields of Z.
//   deps: objects of the root (api, svg, state, G, allAreas, INTER, Z, IK, TBZ), names of area-util.js, area-geometry.js,
//         area-view.js and area-interior.js, and callbacks into area-pin.js and area-select.js (created later) and the root
//         (card); updateMapNodes of area-map-nodes.js (todo B221); endMulti (the areas side by side, B102);
//         for the zoom buttons (todos B225, B232) zoomGoals() ({ area, sub }, each { view } or { enter } or null).
//   api: the names returned at the end of create (focusOn, zoomOut, setInner, drawRegions,
//        redrawRegions, morphLayer, drawMorph, markOwnPoint, removeInterior, layerOrder, showRegion, afterMark,
//        forgetFocusLayers, syncZoomButtons, zoomStep, stopAnimation). The regions and the own point take the clicks of the
//        click rule (area-select.js).
//   Registers when created the wheel listener of the map on the svg and the zoom buttons (their listeners and their element);
//   the root creates the module where the wheel listener stood, after the toolbar of the focus (TBZ, TBH), so that the
//   order of the listeners per target and event and the order of the elements stay.
// Loaded after area-map-nodes.js and before area-zoom.js.
(function () {
  "use strict";
  window.AREA_FOCUS = { create(deps) {
    const { G, IK, INTER, TBZ, TONES, Z, allAreas, animate, cancelAnimation, api, areaBox, checkChoice, showInterior, clearInterior, contents, el, focusView, freeRect, geoFor, layer, regions, smoothUnits, state, stepFactor, svg, toneLevels, unitOf, visible, card, neighbourhoodLayer, click, menu, hoverEnter, hoverLeave, zoomTarget, redrawSelection, updateMapNodes } = (window.AREA_DEPS || ((d) => d))(deps, "area-focus.js");
    // ------------------------------------------------------------ the geometry of the zoomed area
    // the outline of the zoomed area over the map (its smoothed shape, with "hexagonal" its outline along the edges of the
    // cells of the map); the map itself is not changed
    let gMorph = null;
    // the outline of the area in focus: read by other modules only through morphLayer() (todo B164, R1)
    function morphLayer() { return gMorph; }
    // the drawn outline of an area as in focus: its smoothed shape, with "hexagonal" along the edges of the cells; one rule for
    // the area in focus and the areas side by side (todo B102, R3; user, 12 November 2026, S94/S95)
    function areaOutlineD(g) { return state.organic === false && g.hexD ? g.hexD : g.outlineD; }
    function drawMorph() {
      const g = Z.geo, e = g ? Z.e : 0;
      if (gMorph) { gMorph.remove(); gMorph = null; }
      if (!g || e <= 0) return;
      gMorph = el("g", { class: "zoom-morph" });
      // above the pale points of the other areas (they stay on the map while zoomed, todo B107), below the inside
      svg.insertBefore(gMorph, layer() && layer().parentNode === svg ? layer() : null);
      // without the subareas (todo B510) the outline is the area itself: a click selects it, a double click enlarges it and
      // shows its subareas (setSubareas through zoomTo); with them a click on it (a gap between the subareas) does nothing (todo B646)
      const T = { kind: "area", key: g.u.key };
      gMorph.style.setProperty("--gc", g.u.F.color);
      gMorph.addEventListener("click", (ev) => {
        ev.stopPropagation();
        if (api.dragged()) return;
        // with the subareas a click on a gap ends no selection (todo B646)
        if (Z.subs === false && ev.detail <= 1) click(T);
      });
      gMorph.addEventListener("dblclick", (ev) => { ev.stopPropagation(); if (!api.dragged() && Z.subs === false) zoomTarget(T); });
      // the map stays as it is; the outline of the area is filled lightly as the background. The background and the outline
      // fade in with the change (todo B107: no white picture first), so that the region keeps its colour at the start.
      const op = { "fill-opacity": (0.95 * e).toFixed(3), "stroke-opacity": Math.min(1, 1.5 * e).toFixed(3) };
      el("path", Object.assign({ d: areaOutlineD(g), class: "zoom-umriss-gebiet", stroke: g.u.F.color }, op), gMorph);
    }
    // ------------------------------------------------------------ layers drawn after every drawing of the page
    let gHit = null;
    // the regions taking the clicks: drawn again after a refresh of the sectors through redrawRegions() (todo B164, R1)
    function redrawRegions() { if (gHit) gHit.remove(); drawRegions(); }
    function drawRegions() {
      gHit = null;
      if (!api.isMap()) return;
      const list = regions();
      if (!list) return;
      // below the bands; in focus the bands lie inside the interior (placeBands of area-graph-bands.js), then below the nodes
      const before = svg.querySelector(":scope > g.kanten") || svg.querySelector(":scope > g.karten-knoten") || svg.querySelector(":scope > g.knoten-alle");
      gHit = el("g", { class: "zoom-regionen" });
      svg.insertBefore(gHit, before);
      // the regions end where the drawn regions of the groups end (organic borders and the gap between the groups), so
      // that a click into the white gap counts as a click on an empty place
      const EL = api.layoutE(), shapes = state.organic || state.gap > 0 ? window.AREA_CELLS.organicShapes(EL.res, EL.scale, state.gap / 2, state.organic) : null;
      const defs = el("defs", {}, gHit);
      if (shapes) shapes.d.forEach((d, g) => el("path", { d, "clip-rule": "evenodd" }, el("clipPath", { id: "zoom-clip-" + g }, defs)));
      // the smoothed outline of every area exactly as the borders of the areas are drawn (organicShapes in
      // area-cells.js: midpoints of the hexagon edges, one round of Chaikin), so that the lit outline and the area that
      // takes the click are the visible ones (user's report, 5 November 2026: a jagged outline was lit)
      const soft = shapes && shapes.units ? smoothUnits(EL) : null;
      drawTones(list, soft, shapes);
      requestAnimationFrame(afterMark);
      list.forEach((R, i) => {
        const u = allAreas[i], folder = u.folder.folder;
        if (!INTER[folder]) return;
        // the fill is cut to the drawn region of the group (a click into the gap is a click on an empty place); the outline is
        // not cut, so that the lit outline is a closed line (user, 7 November 2026)
        const g = el("g", { class: "zoom-region", "data-folder": folder }, gHit);
        el("path", Object.assign({ d: soft ? soft[i] : R.fill, class: "zoom-flaeche", "fill-rule": "evenodd" }, shapes ? { "clip-path": `url(#zoom-clip-${R.group})` } : {}), g);
        el("path", { d: soft ? soft[i] : R.outline, class: "zoom-umriss", stroke: u.F.color }, g);
        // Mouse and clicks after the click rule (todo B189, 11 November 2026): hovering lights the outline and shows the tooltip
        // at once; the bands as a preview only over the point of the area, not over its region (user, 11 November 2026: "Pfeile
        // nur wenn Maus over Gebietsknoten, nicht über Fläche"); a click selects the area (its bands "in", its card), a right
        // click with the bands "out", a second click after 1 s ends the selection (todo B479); a double click enlarges it (focus). The view never
        // moves on a click.
        const T = { kind: "area", key: u.key };
        // the region lies above the point of the area and takes its clicks: a click on the point shows the bands (bands: true),
        // a click elsewhere on the region only marks the outline (todo B426); the point is its shape (.form), without its sign
        // and name (todo B478: the box of the whole group lay off the point, over the name); a point hidden under the picture of a
        // node or an analogy (hover-solo) is no point (todo B478, second round: the click on its invisible place showed bands)
        const onPoint = (ev) => pointHit(u, ev);
        const target = (ev) => (onPoint(ev) ? Object.assign({ bands: true }, T) : T);
        // the mouse over the point: tooltip and bold outline, no bands (todo B593; user, 21 November 2026: "gebiete: tooltip
        // plus border fett"); hoverEnter only ends a preview standing (an analogy). The bands appear by a click.
        let overPoint = false;
        const pointHover = (ev) => {
          const on = Z.folder !== folder && onPoint(ev);
          if (on === overPoint) return;
          overPoint = on;
          if (on) hoverEnter(target(ev), { over: true }); else hoverLeave(ev);
        };
        // the tooltip of the area after a moment (tipSoon of area-tip.js), the outline at once
        g.addEventListener("mouseenter", (ev) => { if (Z.folder === folder) return; g.classList.add("zeige"); rowOutline(folder, true); api.tipSoon(() => api.areaTip(u), ev); pointHover(ev); });
        g.addEventListener("mousemove", (ev) => { api.tipMove(ev); pointHover(ev); });
        g.addEventListener("mouseleave", (ev) => { g.classList.remove("zeige"); rowOutline(folder, false); api.tipOff(); if (overPoint) { overPoint = false; hoverLeave(ev); } });
        g.addEventListener("click", (ev) => {
          ev.stopPropagation();
          if (api.dragged() || Z.folder === folder || ev.detail > 1) return;
          click(target(ev));
        });
        g.addEventListener("contextmenu", (ev) => {
          if (Z.folder === folder) return;
          ev.preventDefault(); ev.stopPropagation();
          if (!api.dragged()) menu(target(ev), ev);
        });
        g.addEventListener("dblclick", (ev) => {
          ev.stopPropagation();
          if (api.dragged() || Z.folder === folder || Z.anim) return;
          zoomTarget(T);
        });
      });
    }
    // whether the mouse of the event is on the point of the area u (its shape .form); one rule for the region of the area and
    // for the regions of its subareas on the map (area-subareas.js, todo B535)
    function pointHit(u, ev) { if (svg.classList.contains("hover-solo")) return false; const f = u.g && (u.g.querySelector(".form") || u.g), b = f && f.getBoundingClientRect(); return !!b && b.width > 0 && Math.hypot(ev.clientX - (b.left + b.width / 2), ev.clientY - (b.top + b.height / 2)) <= Math.max(b.width, b.height) / 2 + 2; }
    // whether the mouse is on the area of folder: its region, its point, its row of the legend or its area on the small map
    function hovered(folder) {
      const u = allAreas.find((x) => x && x.folder && x.folder.folder === folder);
      if (u && u.g && u.g.matches(":hover")) return true;
      return [...document.querySelectorAll(`[data-folder="${folder}"]`)].some((x) => x.matches(":hover"));
    }
    // the region of an area lit while its point is under the mouse (S2), and the region of the selected area (S3)
    // the row of the area in the legend lit while the area is lit on the map (todo B426): the mouse over its region, its point or
    // its row of the legend
    function rowOutline(folder, on) { window.AREA_LEGEND.hoverRow(folder, null, on); }
    function showRegion(u, on) {
      if (u && u.folder) rowOutline(u.folder.folder, on);
      if (!gHit || !u || !u.folder || u.folder.folder === Z.folder) return;
      const g = gHit.querySelector(`.zoom-region[data-folder="${u.folder.folder}"]`);
      if (g) g.classList.toggle("zeige", !!on);
    }
    // the top layers of the picture, always in this order at its end: the copy of the own point in focus (.eigen-kopie; the bands
    // lie inside the interior below it, todo B194), the proofs and methods (g.extra-knoten), the neighbourhood of a node
    // (NB, todo B164). One function for every caller, so that the order does not depend on which ran last (test-pin.js found
    // the copy above the methods after an api.update)
    function layerOrder() {
      const cp = svg.querySelector(".eigen-kopie"), ex = svg.querySelector(":scope > g.extra-knoten"), NB = neighbourhoodLayer(), top = NB && NB.g.parentNode === svg ? NB.g : null;
      const want = [cp, ex, top].filter(Boolean);
      let x = svg.lastElementChild, ok = true;
      for (let i = want.length - 1; i >= 0; i--, x = x && x.previousElementSibling) if (x !== want[i]) { ok = false; break; }
      if (ok) return;
      want.forEach((w) => svg.appendChild(w));
    }
    function afterMark() {
      // the copy of the own point above the inside; the layer of the neighbourhood of a node (todo B164) stays above it, so that
      // the picture of a pin is the picture of its mouse over; between them the layer of the proofs and methods (button Proofs,
      // Methods), the top layer of the picture itself (order: copy, extra nodes, neighbourhood; the same after every call)
      layerOrder();
      if (!gHit) return;
      const S = state.selection, u = S && S.kind === "area" && G.units.areas.get(S.key), f = u && u.folder ? u.folder.folder : null;
      gHit.querySelectorAll(".zoom-region").forEach((g) => g.classList.toggle("gewaehlt", g.dataset.folder === f));
      // a lit outline without the mouse on its area is a leftover (S132: the outline of an area stayed after its card closed;
      // todo B426, R10): it stays only while the region, the point of the area or its row of the legend is under the mouse
      gHit.querySelectorAll(".zoom-region.zeige").forEach((g) => { if (!hovered(g.dataset.folder)) g.classList.remove("zeige"); });
    }
    function drawTones(list, soft, shapes) {
      const sek = svg.querySelector("g.sektoren");
      if (!sek) return;
      const old = sek.querySelector("g.gebiet-toene");
      if (old) old.remove();
      const lv = toneLevels(api.layoutE()), gT = el("g", { class: "gebiet-toene" });
      sek.insertBefore(gT, sek.querySelector(".zell-grenze"));
      list.forEach((R, i) => {
        const u = allAreas[i];
        if (!u || !u.F || !TONES[lv[i]]) return;
        el("path", Object.assign({ d: soft ? soft[i] : R.fill, fill: u.F.color, "fill-opacity": TONES[lv[i]], "fill-rule": "evenodd" }, shapes ? { "clip-path": `url(#zoom-clip-${R.group})` } : {}), gT);
      });
    }
    function markOwnPoint() {
      allAreas.forEach((u) => { if (u.g) u.g.classList.toggle("zoom-eigen", !!Z.geo && u === Z.geo.u); });
      ownPointCopy();
    }
    // In focus the point of the area itself lies under the inside of the area and is faded out; a copy above the inside
    // takes its clicks (user, 7 November 2026: a click on the point of an area shows its bands into it, a right click opens
    // its context menu (todo B487), also for the area in focus)
    function ownPointCopy() {
      svg.querySelectorAll(".eigen-kopie").forEach((x) => x.remove());
      const u = Z.folder && Z.geo && Z.geo.u;
      if (!u || !u.g) return;
      const c = u.g.cloneNode(true);
      c.classList.remove("zoom-eigen", "hell", "gewaehlt");
      c.classList.add("eigen-kopie");
      c.querySelectorAll("text:not(.symbol)").forEach((t) => t.remove());
      svg.appendChild(c);
      // the bands of the area end at the copy (the end of an edge and its stand-in, area-edge-ends.js, todo B233)
      u.g.standIn = c;
      const T = { kind: "area", key: u.key, bands: true };
      // the mouse over: tooltip only (todo B593); hoverEnter ends a preview standing
      c.addEventListener("mouseenter", (ev) => { api.tip.innerHTML = api.areaTip(u); api.tip.hidden = false; api.moveTip(ev); hoverEnter(T, { over: true }); });
      c.addEventListener("mousemove", api.moveTip);
      c.addEventListener("mouseleave", (ev) => { api.tip.hidden = true; hoverLeave(ev); });
      c.addEventListener("click", (ev) => { ev.stopPropagation(); if (api.dragged() || ev.detail > 1) return; click(T); });
      c.addEventListener("contextmenu", (ev) => { ev.preventDefault(); ev.stopPropagation(); if (api.dragged()) return; menu(T, ev); });
      c.addEventListener("dblclick", (ev) => { ev.stopPropagation(); if (!api.dragged()) zoomTarget(T); });
    }
    function removeInterior() { clearInterior(); }
    // The focus on an area (click rule, todo B189: a change of focus keeps the selection). view: the view to go to (zoomTo of
    // area-select.js), else the area as large as possible in the free picture (focusView 0.92)
    // The inside of the area entered appears only when the animation of focusOn ends (show). An animation stopped before
    // (zoomTo and returnTo of area-select.js to an object of the same area) left the area in focus without outline, subareas
    // and nodes (todo B295, R3): pendingShow keeps the step that is still due, stopAnimation stops the animation and takes the
    // step at once; leaving the focus (dropFocus) drops it.
    let pendingShow = null;
    function stopAnimation() {
      cancelAnimation();
      const p = pendingShow;
      pendingShow = null;
      if (p && p.folder === Z.folder && Z.geo) p.show();
    }
    function focusOn(folder, user, instant, view) {
      if (!api.isMap() || !INTER[folder] || !unitOf(folder) || Z.folder === folder) return;
      // a focus ends the areas side by side without their way back (todo B102)
      if (deps.endMulti) deps.endMulti();
      state.zoomGoal = null;
      cancelAnimation();
      api.tip.hidden = true;
      // another area in focus: its classes go, without any change of the view
      if (Z.geo) dropFocus();
      setSubareas(true);
      Z.folder = folder;
      Z.geo = geoFor(folder); Z.e = 1;
      // the kinds chosen must be kinds of the new area (todo B341, R5: part of the transition, not of the drawing)
      checkChoice();
      svg.classList.add("gezoomt", "zoom-blass");
      // the nodes of the map follow the class at once, not only after the next change of the view (todo B221, R2)
      updateMapNodes();
      markOwnPoint();
      api.drawControls(); api.update();
      // as large as possible in the free picture (user, 7 November 2026: "Doppelklick soll Gebiet max. möglich vergrößern")
      const target = view || focusView(folder, true, 0.92);
      Z.geo.tv = Z.geo.tv0 = target || api.getView();
      // the classes and nodes appear in about 0.3 s, without any change of their shape
      const show = () => {
        pendingShow = null;
        drawMorph(); showInterior(); ownPointCopy();
        [gMorph, layer()].forEach((g) => { if (!g) return; g.style.opacity = "0"; g.style.transition = "opacity .3s"; requestAnimationFrame(() => requestAnimationFrame(() => { g.style.opacity = ""; })); });
        api.update();
      };
      if (instant || !target) { if (target) api.setView(target); show(); return; }
      pendingShow = { folder, show };
      animate(target, () => {}, show, 700);
    }
    // The subareas of the area in focus shown or not (todo B510; user, 17 November 2026: "Teilgebiete seines Gebietes werden
    // erst gar nicht angezeigt", "Wenn sie schon sichtbar sind, sollen sie bleiben"): Z.subs (true by default), changed only
    // here; the regions and names of the subareas follow the class ohne-teilgebiete of the svg (only the drawing, R2); the
    // address says subs=0 (hashParts of area-zoom.js). zoomTo of area-select.js decides the value (AREA_SELECTION.subareasAfter),
    // the address sets it, the focus on a subarea sets it by the row focus-sub of graphs/ACTIONS.md (todo B558), leaving the
    // focus gives true again.
    function setSubareas(on) {
      Z.subs = on !== false;
      svg.classList.toggle("ohne-teilgebiete", !Z.subs);
    }
    // The focus on a subarea of the area in focus (todo B535; user, 18 November 2026: "Teilgebiet doppelklicken -> Teilgebiet in
    // den Fokus nur seine Knoten anzeigen"): Z.sub (the index of the subarea, null without one), changed only here and in
    // dropFocus; a refinement of the focus on its area, which stays as it is. The nodes of the other subareas are not drawn
    // (AREA_SELECTION.inFocusSub in area-interior.js and area-map-nodes.js), the class teilgebiet-fokus of the svg tones their
    // regions down; then the path, the legend and the address follow. The view never moves. Returns whether the value changed.
    function setFocusSub(ci) {
      const v = Z.folder && ci != null && ci >= 0 ? +ci : null;
      if (v === (Z.sub == null ? null : Z.sub)) return false;
      Z.sub = v;
      svg.classList.toggle("teilgebiet-fokus", v != null);
      if (deps.applyChoice) deps.applyChoice();
      if (deps.classOutlines) deps.classOutlines();
      TBZ.updateTitle(); syncZoomButtons();
      api.syncLegend(); api.update(); api.writeHash();
      return true;
    }
    const leaveSub = () => setFocusSub(null);
    // the area in focus dropped: classes, nodes and edges of the area go, the view stays
    function dropFocus() {
      pendingShow = null;
      setSubareas(true);
      Z.sub = null; svg.classList.remove("teilgebiet-fokus");
      removeInterior(); Z.geo = null; Z.e = 0; drawMorph(); Z.folder = null; markOwnPoint();
    }
    // ------------------------------------------------------------ the change map ⇄ area
    // gMorph forgotten after a drawing of the page, whose svg is new (todo B164, R1)
    function forgetFocusLayers() { gMorph = null; }
    // Areas gets the value before the focus by the end of the row focus of graphs/ACTIONS.md (todos B477, B558)
    function zoomOut(user, instant, then) {
      state.zoomGoal = null;
      if (!Z.geo) { if (then) then(); return; }
      cancelAnimation();
      dropFocus();
      svg.classList.remove("gezoomt", "zoom-blass");
      // the nodes of the map derived from the state on every way out of the focus (×, ↶ Back, sea, zoom out, address): before,
      // only a later change of the view (onView) drew them, so a way without one left the map empty (todo B221, R2)
      updateMapNodes();
      TBZ.updateTitle(); api.drawControls(); api.update();
      // the selection stays: its picture at the places of the map
      redrawSelection();
      if (then) then();
    }
    function setInner(inner, user) {
      if (inner === Z.inner) return;
      Z.inner = inner;
      checkChoice();
      if (Z.folder && !Z.anim) showInterior();
      api.drawControls(); api.update();
    }
    // ------------------------------------------------------------ zooming within an area (user, 5 November 2026)
    // The wheel on the map only enlarges the map (user, 6 November 2026: "in die Gebietskarte gelangt man nur noch per Klick in
    // die Fläche"); it neither announces nor enters an area. Not in "Circle".
    svg.addEventListener("wheel", (ev) => {
      if (Z.folder || Z.anim || !api.isMap()) return;
      ev.preventDefault();
      ev.stopImmediatePropagation();
      const v = api.getView(), f = stepFactor(ev), rect = svg.getBoundingClientRect(), s = api.scale();
      // the map itself, around the mouse (as the page's own wheel)
      const cx = v.x + v.w / 2 + (ev.clientX - rect.left - rect.width / 2) * s, cy = v.y + v.h / 2 + (ev.clientY - rect.top - rect.height / 2) * s;
      // only the view box until the wheel rests (todo B168, area-graph.js)
      api.setView({ x: cx - (cx - v.x) * f, y: cy - (cy - v.y) * f, w: v.w * f, h: v.h * f }, { provisional: true });
    }, { capture: true, passive: false });
    // Zoom buttons at the bottom right of the picture (S3, user, 7 November 2026; todo B225, 12 November 2026): + and − enlarge
    // or reduce about the centre of the picture by 1.5, animated (the keys + and − act alike). Zooming only changes the view; in focus
    // nothing ends the focus however small the area gets (todo B229). Three buttons only zoom, everything else stays (todo B232): the world map
    // (the whole map), the area (a circle with an aleph: the area of the selection, in focus without a selection the area in focus,
    // with areas side by side all of them as when the view opened) and the subarea (a small hexagon: the subarea of the selection,
    // for a node its subarea; outside the focus on its area it enters the focus on the subarea and keeps the selection, todo
    // B565); greyed without such a goal (zoomGoals of area-zoom.js gives both).
    // user, 12 November 2026: "Schematisierte Weltkarte mit ein paar Gruppengrenzen / GEbiet als Kreis mit einem Symbol darin,
    // z.B. dem Aleph / Teilgebiet als kleines sechseck"
    const ICON_MAP = `<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><ellipse cx="10" cy="10" rx="8.6" ry="6" fill="currentColor" fill-opacity=".1" stroke="currentColor" stroke-width="1.5"/><path d="M8 4.2 C9.6 7 7.4 9.4 9.4 11.6 C10.8 13.2 10 14.6 10.6 15.9 M9.4 11.6 C12 10.6 14.6 11.4 18.4 10.4 M8.6 7.8 C6.4 8.4 4 7.6 1.8 8.6" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round"/></svg>`;
    const ICON_AREA = `<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="8.2" fill="currentColor" fill-opacity=".14" stroke="currentColor" stroke-width="1.5"/><text x="10" y="14.2" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">ℵ</text></svg>`;
    const ICON_SUB = `<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M10 4.6 L14.7 7.3 L14.7 12.7 L10 15.4 L5.3 12.7 L5.3 7.3 Z" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
    const zoomButtons = document.createElement("div");
    zoomButtons.className = "zoom-knoepfe";
    zoomButtons.innerHTML = `<button data-zstep="in">+</button><button data-zstep="out">−</button><button data-zstep="map">${ICON_MAP}</button><button data-zstep="area">${ICON_AREA}</button><button data-zstep="sub">${ICON_SUB}</button>`;
    svg.parentNode.appendChild(zoomButtons);
    const goalButtons = { area: zoomButtons.querySelector('[data-zstep="area"]'), sub: zoomButtons.querySelector('[data-zstep="sub"]') };
    zoomButtons.addEventListener("click", (ev) => {
      const b = ev.target.closest("button[data-zstep]");
      if (!b) return;
      ev.stopPropagation();
      const k = b.dataset.zstep;
      if (k === "map") showMap();
      else if (k === "area" || k === "sub") showGoal(k);
      else zoomStep(k === "in" ? 1 / 1.5 : 1.5);
    });
    zoomButtons.addEventListener("dblclick", (ev) => ev.stopPropagation());
    // visible only on the map and in focus; a goal button greyed (aria-disabled) without its goal
    const syncZoomButtons = () => {
      zoomButtons.style.display = Z.folder || api.isMap() ? "" : "none";
      const goals = deps.zoomGoals ? deps.zoomGoals() : {};
      Object.entries(goalButtons).forEach(([k, b]) => {
        const g = goals[k];
        b.setAttribute("aria-disabled", g ? "false" : "true");
      });
    };
    function zoomStep(f) {
      if (Z.anim || (!Z.folder && !api.isMap())) return;
      const v = api.getView(), cx = v.x + v.w / 2, cy = v.y + v.h / 2;
      let w = v.w * f;
      // in focus − never leaves the area (todo B229, user, 12 November 2026: "Zoomen macht nur eins: Zoomen + Knoten und Label
      // ein- und ausblenden")
      const k = w / v.w;
      if (Math.abs(k - 1) < 1e-6) return;
      animate({ x: cx - w / 2, y: cy - (v.h * k) / 2, w, h: v.h * k }, () => {}, () => {}, 350);
    }
    // both buttons only zoom: selection, marks, focus and the areas side by side stay (user, 12 November 2026: "Klick auf
    // Ellipse und GEbiet soll nur Zoomen, alle anderen Einstellungen bleiben gleich, insbesonder Auswahl und Markierungen")
    function showMap() {
      if (Z.anim || (!Z.folder && !api.isMap())) return;
      // the whole map in the free picture beside legend and card (todo B396)
      const v = api.home();
      if (v) animate(v, () => {}, () => {}, 450);
    }
    function showGoal(k) {
      if (Z.anim) return;
      const g = deps.zoomGoals ? deps.zoomGoals()[k] : null;
      // a subarea outside its area: the focus on it as a double click on it gives, the selection kept (todo B565)
      if (g && g.enter) { deps.zoomTarget(g.enter, { keep: true }); return; }
      if (g && g.view) animate(g.view, () => {}, () => {}, 450);
    }
    return { areaOutlineD, setSubareas, setFocusSub, leaveSub, onPoint: pointHit, morphLayer, drawMorph, redrawRegions, drawRegions, showRegion, layerOrder, afterMark, markOwnPoint, removeInterior, focusOn, forgetFocusLayers, zoomOut, setInner, syncZoomButtons, zoomStep, stopAnimation };
  } };
})();
