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
//         for the zoom buttons (todos B225, B232, B983, B1334) zoomGoals() ({ area, fit, centre }: area { view } or null, fit and
//         centre true or false), fitHighlight() and centreSelected() (area-select.js, todos B983, B1334).
//   api: the names returned at the end of create (focusOn, zoomOut, setInner, drawRegions,
//        redrawRegions, morphLayer, drawMorph, markOwnPoint, removeInterior, layerOrder, afterMark,
//        forgetFocusLayers, syncZoomButtons, zoomStep, stopAnimation). The regions and the own point take the clicks of the
//        click rule (area-select.js).
//   Registers when created the wheel listener of the map on the svg and the zoom buttons (their listeners and their element);
//   the root creates the module where the wheel listener stood, after the toolbar of the focus (TBZ, TBH), so that the
//   order of the listeners per target and event and the order of the elements stay.
// Loaded after area-map-nodes.js and before area-zoom.js.
(function () {
  "use strict";
  window.AREA_FOCUS = { create(deps) {
    const { G, IK, INTER, TBZ, Z, allAreas, animate, cancelAnimation, api, areaBox, areaOutlineD, smallD, smallOn, smallLineD, checkChoice, showInterior, clearInterior, contents, el, focusView, freeRect, geoFor, layer, regions, smoothUnits, state, stepFactor, svg, areaTones, unitOf, visible, card, neighbourhoodLayer, click, menu, hoverEnter, hoverLeave, openTarget, redrawSelection, updateMapNodes } = (window.AREA_DEPS || ((d) => d))(deps, "area-focus.js");
    // ------------------------------------------------------------ the geometry of the zoomed area
    // the outline of the zoomed area over the map (its smoothed shape, with "hexagonal" its outline along the edges of the
    // cells of the map); the map itself is not changed
    let gMorph = null;
    // the outline of the area in focus: read by other modules only through morphLayer() (todo B164, R1)
    function morphLayer() { return gMorph; }
    function drawMorph() {
      const g = Z.geo, e = g ? Z.e : 0;
      if (gMorph) { gMorph.remove(); gMorph = null; }
      if (!g || e <= 0) return;
      gMorph = el("g", { class: "zoom-morph" });
      // above the pale points of the other areas (they stay on the map while zoomed, todo B107), below the inside
      svg.insertBefore(gMorph, layer() && layer().parentNode === svg ? layer() : null);
      // without the subareas (todo B510) the outline is the area itself: a click selects it, a double click opens its card
      // (todo B1142); with them a click on it (a gap between the subareas) does nothing (todo B646)
      const T = { kind: "area", key: g.u.key };
      gMorph.style.setProperty("--gc", g.u.F.color);
      gMorph.addEventListener("click", (ev) => {
        ev.stopPropagation();
        if (api.dragged()) return;
        // with the subareas a click on a gap ends no selection (todo B646)
        if (Z.subs === false && ev.detail <= 1) click(T);
      });
      gMorph.addEventListener("dblclick", (ev) => { ev.stopPropagation(); if (!api.dragged() && Z.subs === false) openTarget(T); });
      // the map stays as it is; the outline of the area is filled lightly as the background. The background and the outline
      // fade in with the change (todo B107: no white picture first), so that the region keeps its colour at the start.
      const op = { "fill-opacity": (0.95 * e).toFixed(3), "stroke-opacity": Math.min(1, 1.5 * e).toFixed(3) };
      outlinePaths(g, gMorph, "", op);
    }
    // The ground of an area as in focus, also for the areas side by side (area-multi-areas.js): the region along its cells
    // (areaOutlineD) without a stroke of its own, and above it its outline as one line: with "Smooth borders" the smoothed
    // line, else along the cells (todo B1135; user, 10 December 2026, S465: only the zigzag border smoothed, the regions stay
    // hexagonal; todo B1141: one line in both cases, the strength of the borders of the areas, area-graph.css). Returns the region.
    function outlinePaths(g, parent, cls, attrs) {
      const p = el("path", Object.assign({ d: areaOutlineD(g), class: "zoom-umriss-gebiet" + (cls ? " " + cls : ""), stroke: g.u.F.color }, attrs), parent);
      el("path", Object.assign({ d: state.organic ? smallLineD(g.folder) || g.outlineD : areaOutlineD(g), class: "zoom-umriss-linie", stroke: g.u.F.color }, attrs["stroke-opacity"] ? { "stroke-opacity": attrs["stroke-opacity"] } : {}), parent);
      return p;
    }
    // ------------------------------------------------------------ layers drawn after every drawing of the page
    let gHit = null;
    // the regions taking the clicks: drawn again after a refresh of the sectors through redrawRegions() (todo B164, R1)
    function redrawRegions() { if (gHit) gHit.remove(); drawRegions(); }
    // the outlines of the areas follow "Border shape", the gap and the road map view (todo B1080) (smallOn of
    // area-geometry.js, todo B1055): when that changes, the sectors are drawn again, and after them (afterRefresh of
    // area-zoom.js) the regions of the areas, the outline of the area in focus and its subareas
    let smallWas = false;
    function syncSmall() { if (smallOn() !== smallWas) api.refresh({ sectors: true }); }
    function drawRegions() {
      gHit = null;
      smallWas = smallOn();
      if (!api.isMap()) return;
      const list = regions();
      if (!list) return;
      // below the bands; in focus the bands lie inside the interior (placeBands of area-graph-bands.js), then below the nodes
      const before = svg.querySelector(":scope > g.kanten") || svg.querySelector(":scope > g.karten-knoten") || svg.querySelector(":scope > g.knoten-alle");
      gHit = el("g", { class: "zoom-regionen" });
      svg.insertBefore(gHit, before);
      // the regions end where the drawn regions of the groups end (organic borders and the gap between the groups), so
      // that a click into the white gap counts as a click on an empty place
      const EL = api.layoutE(), shapes = state.gap > 0 ? window.AREA_CELLS.organicShapes(EL.res, EL.scale, state.gap / 2, false) : null;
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
        // with the subareas drawn along the small hexagons (smallD of area-geometry.js, todo B1055): fill and outline along them
        const small = smallD(folder);
        el("path", Object.assign({ d: small || (soft ? soft[i] : R.fill), class: "zoom-flaeche", "fill-rule": "evenodd" }, shapes ? { "clip-path": `url(#zoom-clip-${R.group})` } : {}), g);
        // the outline is a line: with "Smooth borders" the smoothed line over the cells, else along them (todo B1135, S503)
        el("path", { d: (state.organic && smallLineD(folder)) || small || (soft ? soft[i] : R.outline), class: "zoom-umriss", stroke: u.F.color }, g);
        // Mouse and clicks after the click rule (todo B1142): hovering shows only the tooltip, the bands as a preview never; a
        // click selects the area (on its point with its bands "in"), a right click opens its context menu, a second click ends
        // the selection; a double click brings the area into focus (todo B1167; user, 12 December 2026: "Doppelklick auf Area
        // bringt in den Fokus").
        const T = { kind: "area", key: u.key };
        // the region lies above the point of the area and takes its clicks: a click on the point shows the bands (bands: true),
        // a click elsewhere on the region only marks the outline (todo B426); the point is its shape (.form), without its sign
        // and name (todo B478: the box of the whole group lay off the point, over the name); a point hidden under the picture of a
        // node or an analogy (hover-solo) is no point (todo B478, second round: the click on its invisible place showed bands)
        const onPoint = (ev) => pointHit(u, ev);
        const target = (ev) => (onPoint(ev) ? Object.assign({ bands: true }, T) : T);
        // the mouse over the point: only the tooltip (todo B1142); hoverEnter only ends a preview standing (an analogy). The
        // bands appear by a click.
        let overPoint = false;
        const pointHover = (ev) => {
          const on = Z.folder !== folder && onPoint(ev);
          if (on === overPoint) return;
          overPoint = on;
          if (on) hoverEnter(target(ev), { over: true }); else hoverLeave(ev);
        };
        // the tooltip of the area after a moment (tipSoon of area-tip.js); nothing else is marked (todo B1142)
        g.addEventListener("mouseenter", (ev) => { if (Z.folder === folder) return; api.tipSoon(() => api.areaTip(u), ev); pointHover(ev); });
        g.addEventListener("mousemove", (ev) => { api.tipMove(ev); pointHover(ev); });
        g.addEventListener("mouseleave", (ev) => { api.tipOff(); if (overPoint) { overPoint = false; hoverLeave(ev); } });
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
          focusByDouble(folder, T);
        });
      });
    }
    // whether the mouse of the event is on the point of the area u (its shape .form); one rule for the region of the area and
    // for the regions of its subareas on the map (area-subareas.js, todo B535)
    function pointHit(u, ev) { if (svg.classList.contains("hover-solo")) return false; const f = u.g && (u.g.querySelector(".form") || u.g), b = f && f.getBoundingClientRect(); return !!b && b.width > 0 && Math.hypot(ev.clientX - (b.left + b.width / 2), ev.clientY - (b.top + b.height / 2)) <= Math.max(b.width, b.height) / 2 + 2; }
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
    }
    function drawTones(list, soft, shapes) {
      const sek = svg.querySelector("g.sektoren");
      if (!sek) return;
      const old = sek.querySelector("g.gebiet-toene");
      if (old) old.remove();
      const lv = areaTones(api.layoutE()), gT = el("g", { class: "gebiet-toene" });
      sek.insertBefore(gT, sek.querySelector(".zell-grenze"));
      list.forEach((R, i) => {
        const u = allAreas[i];
        if (!u || !u.F || !lv[i]) return;
        el("path", Object.assign({ d: smallD(u.folder.folder) || (soft ? soft[i] : R.fill), fill: u.F.color, "fill-opacity": lv[i], "fill-rule": "evenodd" }, shapes ? { "clip-path": `url(#zoom-clip-${R.group})` } : {}), gT);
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
      c.addEventListener("dblclick", (ev) => { ev.stopPropagation(); if (!api.dragged()) openTarget(T); });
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
    // later (the first load, area-zoom.js fromAddress): the classes and nodes of an instant focus in a later task (todo B1061)
    // subs: the subareas of the area shown in focus (default true; focusByDouble: as the switch "Subareas" of the map)
    function focusOn(folder, user, instant, view, later, subs) {
      if (!api.isMap() || !INTER[folder] || !unitOf(folder) || Z.folder === folder) return;
      // a focus ends the areas side by side without their way back (todo B102)
      if (deps.endMulti) deps.endMulti();
      cancelAnimation();
      api.tip.hidden = true;
      // another area in focus: its classes go, without any change of the view
      if (Z.geo) dropFocus();
      setSubareas(subs === undefined ? true : subs);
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
      if (instant || !target) { if (target) api.setView(target); if (later) { pendingShow = { folder, show }; later(() => { if (pendingShow && pendingShow.show === show) show(); }); } else show(); return; }
      pendingShow = { folder, show };
      animate(target, () => {}, show, 700);
    }
    // The subareas of the area in focus shown or not (todo B510; user, 17 November 2026: "Teilgebiete seines Gebietes werden
    // erst gar nicht angezeigt", "Wenn sie schon sichtbar sind, sollen sie bleiben"): Z.subs (true by default), changed only
    // here; the regions and names of the subareas follow the class ohne-teilgebiete of the svg (only the drawing, R2); the
    // address says subs=0 (hashParts of area-zoom.js). The address sets it, the focus on a subarea sets it by the row focus-sub of graphs/ACTIONS.md (todo B558), leaving the
    // focus gives true again.
    // A double click on an area, a subarea or a node outside the focus brings its area into focus (todo B1167; user,
    // 12 December 2026: "Doppelklick auf Area bringt in den Fokus", "GENAUSO Knoten", "kein automatisches Einblenden der
    // Subareas, das nur explizit"): the subareas in focus only when the switch "Subareas" of the map shows them. t: the object
    // double-clicked (the area, or the node); its card opens as before (todo B1170; user, 12 December 2026: "Doppeklick auf
    // GEbiet öffnet Infokarte nicht mehr").
    function focusByDouble(folder, t) {
      if (t) openTarget(t);
      focusOn(folder, true, undefined, undefined, undefined, !!state.subregions);
    }
    function setSubareas(on) {
      Z.subs = on !== false;
      svg.classList.toggle("ohne-teilgebiete", !Z.subs);
    }
    // The focus on a subarea of the area in focus (todo B535; user, 18 November 2026: "Teilgebiet doppelklicken -> Teilgebiet in
    // den Fokus nur seine Knoten anzeigen"): Z.sub (the index of the subarea, null without one), changed only here and in
    // dropFocus; a refinement of the focus on its area, which stays as it is. The nodes of the other subareas recede, pale and
    // without names (C.aside in area-interior.js, todo B938; their methods and theories are not drawn, area-map-nodes.js), the
    // class teilgebiet-fokus of the svg tones their regions down; then the path, the legend and the address follow. The view never moves. Returns whether the value changed.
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
      const v = api.getView(), f = stepFactor(ev), rect = api.rest(), s = api.scale();
      // the map itself, around the mouse (as the page's own wheel)
      const cx = v.x + v.w / 2 + (ev.clientX - rect.left - rect.width / 2) * s, cy = v.y + v.h / 2 + (ev.clientY - rect.top - rect.height / 2) * s;
      // only a transform of the picture until the wheel rests (todo B168, B1061: a gesture, area-graph-view.js)
      api.setView({ x: cx - (cx - v.x) * f, y: cy - (cy - v.y) * f, w: v.w * f, h: v.h * f }, { gesture: true });
      if (api.userMoved) api.userMoved();
    }, { capture: true, passive: false });
    // Zoom buttons at the bottom right of the picture (S3, user, 7 November 2026; todo B225, 12 November 2026): + and − enlarge
    // or reduce about the centre of the picture by 1.5, animated (the keys + and − act alike). Zooming only changes the view; in focus
    // nothing ends the focus however small the area gets (todo B229). Three buttons only zoom, everything else stays (todo B232): the whole
    // map (the real map of the grouping By subject (8) inside the four corners of a frame), the area (the real outline of one area
    // with a dot inside the four corners: the area of the selection, in focus without a selection the area in focus, with areas side
    // by side all of them as when the view opened) and "Fit highlight" (four corners of a frame around a small graph: the whole highlighted subgraph in the free picture, at most at the zoom of the tab Experimental, fitHighlight of
    // area-select.js; todo B983, in the place of the button of the subarea, decisions 2 a and 3 a); greyed without such a goal
    // (zoomGoals of area-zoom.js gives both).
    // the three icons as one family with equal strokes of 1.2 px (todo B1103; user, 10 December 2026: "Beide Symbole sind nicht
    // selbsterklärend", "die Striche sind zu fett", "variante C"): the icons of the whole map and of the area from AREA_ICONS
    // (the map shared with "On the map" of the info card, todo B977)
    const ICON_MAP = window.AREA_ICONS.MAP;
    const ICON_AREA = window.AREA_ICONS.AREA;
    const ICON_FIT = window.AREA_ICONS.FIT_HIGHLIGHT;
    const ICON_CENTRE = window.AREA_ICONS.CENTRE;
    const zoomButtons = document.createElement("div");
    zoomButtons.className = "zoom-knoepfe";
    // the tooltips of the five buttons, the page's own rich tooltip as in the toolbar (todo B1021; user, 7 December 2026: "Die
    // fünf Knöpfe unten rechts brauchen Tooltips"); no line on the greyed state (user, 7 December 2026: „"Greyed when..." ist
    // typischer redundanter Scheiß“)
    const ZOOM_TIPS = {
      in: ["Zoom in", ""],
      out: ["Zoom out", ""],
      map: ["Whole map", ""],
      area: ["Area of the selection", "Shows the whole area of the selected entity, or the area in focus."],
      fit: ["Fit highlight", "Shows the highlighted nodes and edges completely."],
      centre: ["Centre the marked node", "Moves the marked node to the middle without zooming; then + enlarges around it."],
    };
    const zoomTip = (k) => window.AREA_TIP.rich('<div class="edge-tip"><b>' + ZOOM_TIPS[k][0] + "</b>" + (ZOOM_TIPS[k][1] ? "<div>" + ZOOM_TIPS[k][1] + "</div>" : "") + "</div>");
    zoomButtons.innerHTML = `<button data-zstep="in"${zoomTip("in")}>+</button><button data-zstep="out"${zoomTip("out")}>−</button><button data-zstep="map"${zoomTip("map")}>${ICON_MAP}</button><button data-zstep="area"${zoomTip("area")}>${ICON_AREA}</button><button data-zstep="fit"${zoomTip("fit")}>${ICON_FIT}</button><button data-zstep="centre"${zoomTip("centre")}>${ICON_CENTRE}</button>`;
    svg.parentNode.appendChild(zoomButtons);
    // Panels may cover the row of the zoom buttons; the buttons then stand left of them (todo B1215; user, 13 December 2026,
    // S526: "Auch Filter, Explore etc. dürfen Zoom-Knöpfe verdecken, diese rutschen dann nach Links (wie für Infokarte)"; for the
    // card todo B1107): measured at their place at the right and moved left of every panel that reaches their row and overlaps
    // them, until none does. One rule for all panels (R8); the class ik-deckt of the card went with it.
    const COVERING = ".infokarte, .explore-panel, .filter-panel, .inhalt-panel, .lean-fenster, .lese-panel";
    function placeZoomButtons() {
      if (!zoomButtons.isConnected || zoomButtons.style.display === "none") return;
      zoomButtons.style.right = "";
      const host = zoomButtons.parentElement.getBoundingClientRect(), base = parseFloat(getComputedStyle(zoomButtons).right) || 12;
      const panels = [...document.querySelectorAll(COVERING)].filter((p) => !p.hidden && p.offsetWidth > 0 && getComputedStyle(p).display !== "none" && getComputedStyle(p).visibility !== "hidden").map((p) => p.getBoundingClientRect());
      let right = base;
      for (let i = 0; i <= panels.length; i++) {
        const w = zoomButtons.offsetWidth, h = zoomButtons.offsetHeight, x1 = host.right - right, x0 = x1 - w, y1 = host.bottom - (parseFloat(getComputedStyle(zoomButtons).bottom) || 12), y0 = y1 - h;
        const hit = panels.find((r) => r.bottom > y0 - 4 && r.top < y1 && r.left < x1 && r.right > x0);
        if (!hit) break;
        right = host.right - hit.left + base;
      }
      zoomButtons.style.right = right === base ? "" : right + "px";
    }
    // after any change of the panels (shown, hidden, resized, moved) and of the window, once per frame
    let placing = 0;
    const placeSoon = () => { if (!placing) placing = requestAnimationFrame(() => { placing = 0; placeZoomButtons(); }); };
    new MutationObserver((ms) => { if (ms.some((m) => m.target !== zoomButtons && !zoomButtons.contains(m.target))) placeSoon(); })
      .observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["hidden", "class", "style", "open"] });
    window.addEventListener("resize", placeSoon);
    const goalButtons = { area: zoomButtons.querySelector('[data-zstep="area"]'), fit: zoomButtons.querySelector('[data-zstep="fit"]'), centre: zoomButtons.querySelector('[data-zstep="centre"]') };
    zoomButtons.addEventListener("click", (ev) => {
      const b = ev.target.closest("button[data-zstep]");
      if (!b) return;
      ev.stopPropagation();
      const k = b.dataset.zstep;
      if (k === "map") showMap();
      else if (k === "area" || k === "fit" || k === "centre") showGoal(k);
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
      animate({ x: cx - w / 2, y: cy - (v.h * k) / 2, w, h: v.h * k }, () => {}, () => { if (api.userMoved) api.userMoved(); }, 350);
    }
    // both buttons only zoom: selection, marks, focus and the areas side by side stay (user, 12 November 2026: "Klick auf
    // Ellipse und GEbiet soll nur Zoomen, alle anderen Einstellungen bleiben gleich, insbesonder Auswahl und Markierungen")
    function showMap() {
      if (Z.anim || (!Z.folder && !api.isMap())) return;
      // the whole map in the free picture beside legend and card (todo B396)
      const v = api.home();
      // the whole map: the page chooses the view again, the address loses at= (todo B1219)
      if (v) animate(v, () => {}, () => { if (api.setOwnView) api.setOwnView(false); api.writeHash(); }, 450);
    }
    function showGoal(k) {
      if (Z.anim) return;
      const g = deps.zoomGoals ? deps.zoomGoals()[k] : null;
      // the highlighted subgraph: its view is measured at the click (todo B983)
      if (k === "fit") { if (g && deps.fitHighlight) deps.fitHighlight(); return; }
      // the marked node to the middle of the free picture, without zoom (todo B1334, centreSelected of area-select.js)
      if (k === "centre") { if (g && deps.centreSelected) deps.centreSelected(); return; }
      if (g && g.view) animate(g.view, () => {}, () => { if (api.userMoved) api.userMoved(); }, 450);
    }
    return { outlinePaths, syncSmall, setSubareas, focusByDouble, setFocusSub, leaveSub, onPoint: pointHit, morphLayer, drawMorph, redrawRegions, drawRegions, layerOrder, afterMark, markOwnPoint, removeInterior, focusOn, forgetFocusLayers, zoomOut, setInner, syncZoomButtons, zoomStep, stopAnimation, showMap };
  } };
})();
