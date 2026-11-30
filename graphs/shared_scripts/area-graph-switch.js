// Change of layout of the graph of the areas (graphs/areas.html; todo B164, plan reports/2026-11-10 B164 Umbau
// area-zoom/plan.md, task 27; spec spec.md there, section 4): the animated change Map ⇄ Circle (setLayout), the layout
// "Matrix" (drawMatrix, paintMatrix, markMatrix) and the animated change to and from it (matrixChange). Moved unchanged out
// of area-graph.js.
//   State: animating, layoutView, matrixAnim, mView, mLayer.
//   deps: see the line const { … } = deps below (objects of fixed identity of area-graph.js, the api of the modules created
//         before, callbacks into area-graph.js and modules created later).
//   api: see the return at the end (isAnimating, layoutViewNow, matrixAnimating instead of the variables).
// Loaded before area-graph.js, which creates it (window.AREA_GRAPH_SWITCH.create).
(function () {
  "use strict";
  window.AREA_GRAPH_SWITCH = { create(deps) {
    const { AL, G, GEO, MX, allAreas, bandPts, circleIsStale, clear, dragged, esc, fit, fmt, getView, layers, layoutE, regrowCircles, roomForLegend, hooks, selectPair, setView, state, svg, tip, draw, edgeKind, el, moveTip, redraw } = (window.AREA_DEPS || ((d) => d))(deps, "area-graph-switch.js");
  // animated change between A and C (about 1.4 seconds); the picture is drawn again for every frame
  // window.AREA_ANIM_SLOW stretches the changes of layout (only for pictures of their middle in tests)
  const SLOW = () => Math.max(1, +window.AREA_ANIM_SLOW || 1);
  // the easing, the duration and the matching of loops: the rules of the circle (area-circle-rules.js, todo B163)
  const CR = window.AREA_CIRCLE_RULES, ease = CR.ease, matchLoop = CR.matchLoop;
  let animating = false, layoutView = null, layoutFrame = null;
  // a running change of layout and its view, read by the other parts through these (todo B164, stage 20, R1)
  function isAnimating() { return animating; }
  function layoutViewNow() { return layoutView; }
  function cancelLayout() {
    if (layoutFrame === null) return;
    cancelAnimationFrame(layoutFrame);
    layoutFrame = layoutView = null;
    animating = false;
    svg.classList.remove("unterwegs", "wechsel");
    svg.style.removeProperty("--namen");
  }
  function setLayout(layout, instant) {
    if (!AL || animating || layout === state.layout) return;
    // to and from the matrix at once (user, 7 November 2026: "Keine Animation hin und weg von der Matrix mehr!")
    if (layout === "matrix" || state.layout === "matrix") { if (MX) matrixChange(layout, true); return; }
    state.layout = layout;
    const from = state.mix, to = layout === "e2" ? 1 : 0;
    if (instant) { state.mix = to; redraw(); return; }
    layoutE();
    // the circle is grown before the first frame (not after the last), so that the target of the animation is the end
    if (circleIsStale()) regrowCircles();
    animating = true;
    svg.classList.add("unterwegs", "wechsel");
    // todo B109: the view goes from the present one (perhaps zoomed or moved) to the frame of the target; at the end it
    // is exactly that frame, which draw() then sets
    const v0 = { ...getView() };
    let e = 0;
    layoutView = { at: () => { const f = fit(to); return { x: v0.x + (f.x - v0.x) * e, y: v0.y + (f.y - v0.y) * e, w: v0.w + (f.w - v0.w) * e, h: v0.h + (f.h - v0.h) * e }; } };
    const t0 = performance.now();
    const step = (now) => {
      const x = Math.max(0, Math.min(1, (now - t0) / (CR.DURATION * SLOW())));
      e = ease(x);
      state.mix = from + (to - from) * e;
      // the names of the points fade in during the last 30 % (they no longer move much), instead of appearing at once
      const n = Math.max(0, (x - 0.7) / 0.3);
      svg.style.setProperty("--namen", (n * n * (3 - 2 * n)).toFixed(3));
      draw();
      if (x < 1) { layoutFrame = requestAnimationFrame(step); return; }
      cancelLayout();
      redraw();
    };
    layoutFrame = requestAnimationFrame(step);
  }
  // The matrix layer (shared_scripts/area-matrix.js) is drawn by draw() in the layout "Matrix" and during a change to or
  // from it; in the layout "Matrix" the layers of the map or circle stay in the picture but are hidden (class matrix-an),
  // so that the change back starts from them. Kind of the cells: the kinds of edges of the toolbar (all, one kind, none);
  // threshold: "at least n edges"; switch "numbers". Clicks: a cell marks that pair (state.pair: row, column and cell),
  // a name selects the area (state.selection, click rule: its row and column); a click beside clears, as on the map.
  let matrixAnim = false, mView = null, mLayer = null;
  // the running change to or from the matrix, for the frame of the view (todo B164, stage 20, R1)
  function matrixAnimating() { return matrixAnim; }
  const matrixOff = () => ({ x: -MX.geo.WIDTH / 2, y: -MX.geo.HEIGHT / 2 });
  const matrixBox = () => { const o = matrixOff(), pad = 24; return roomForLegend({ x: o.x - pad, y: o.y - pad, w: MX.geo.WIDTH + 2 * pad, h: MX.geo.HEIGHT + 2 * pad }, true); };
  // the one kind chosen in the toolbar (todo B152, B175; the sum of several kinds is gone)
  const matrixKind = () => edgeKind();
  function drawMatrix() {
    mView = mLayer = null;
    svg.classList.toggle("matrix-an", !!MX && state.layout === "matrix" && !matrixAnim);
    if (!MX || state.level !== "areas" || (state.layout !== "matrix" && !matrixAnim)) return;
    const o = matrixOff();
    mLayer = el("g", { class: "matrix-lage", transform: `translate(${o.x},${o.y})` }, svg);
    mView = MX.render(mLayer);
    paintMatrix();
    mLayer.addEventListener("mousemove", (ev) => {
      if (matrixAnim) return;
      const z = ev.target.closest(".mx-zelle"), n = ev.target.closest("[data-area]"), st = ev.target.closest(".mx-strip, .mx-gruppenname");
      const u = n && MX.byKey.get(n.dataset.area);
      const html = z ? MX.cellTip(MX.order[+z.dataset.r], MX.order[+z.dataset.c], matrixKind())
        : u ? MX.nameTip(u, matrixKind(), mView.sums.get(u))
        : st ? esc(st.dataset.tip) : null;
      if (!html) { tip.hidden = true; return; }
      tip.innerHTML = html; tip.hidden = false; moveTip(ev);
      // the tooltip of the matrix is larger: it turns to the other side of the pointer at the edge of the window
      const r = tip.getBoundingClientRect();
      if (r.right > innerWidth - 4) tip.style.left = ev.clientX - r.width - 10 + "px";
      if (r.bottom > innerHeight - 4) tip.style.top = ev.clientY - r.height - 10 + "px";
    });
    mLayer.addEventListener("mouseleave", () => { tip.hidden = true; });
    mLayer.addEventListener("click", (ev) => {
      const z = ev.target.closest(".mx-zelle"), n = ev.target.closest("[data-area]");
      if (!z && !n) return;
      ev.stopPropagation();
      if (dragged() || matrixAnim) return;
      if (z) {
        const a = MX.order[+z.dataset.r], b = MX.order[+z.dataset.c];
        if (state.pair && state.pair.from === a.key && state.pair.to === b.key) clear(); else selectPair(a.key, b.key);
      } else if (hooks.selectClick) hooks.selectClick({ kind: "area", key: n.dataset.area });
    });
  }
  function paintMatrix() {
    if (!mView) return;
    mView.paint({ kind: matrixKind(), min: state.min.areas, numbers: state.numbers });
    markMatrix();
  }
  function markMatrix() {
    if (!mView) return;
    const i = (k) => { const u = MX.byKey.get(k); return u ? MX.idx.get(u) : null; };
    const sk = state.selection && state.selection.kind === "area" ? state.selection.key : null;
    if (sk != null && i(sk) != null) mView.mark({ rows: [i(sk)], cols: [i(sk)] });
    else if (state.pair && i(state.pair.from) != null && i(state.pair.to) != null) { const r = i(state.pair.from), c = i(state.pair.to); mView.mark({ rows: [r], cols: [c], cell: [r, c] }); }
    else mView.mark({});
  }
  // Animated change to or from the matrix (todo B103), with the duration and easing of Circle ⇄ Map: every point glides
  // to the head of its row and a copy of it to the head of its column (both shrink to the symbols of the matrix); every
  // band contracts into its cell and becomes its square; the regions and names of the map or circle fade out, the
  // matrix fades in at the end; the view goes from the present one to the frame of the target. Backwards the same.
  function matrixChange(to, instant) {
    const toM = to === "matrix";
    if (instant) { state.layout = to; if (!toM) state.mix = to === "circle" ? 0 : 1; redraw(); return; }
    animating = true; matrixAnim = true;
    tip.hidden = true;
    const v0 = { ...getView() };
    if (!toM) {
      state.layout = to; state.mix = to === "circle" ? 0 : 1;
      if (state.mix) layoutE();
      if (circleIsStale()) regrowCircles();
    }
    draw();
    const vT = toM ? matrixBox() : fit(state.mix);
    setView(v0);
    svg.classList.add("unterwegs", "wechsel");
    [layers.gSectors, layers.gEdges, layers.gNodes, layers.gCircleNames, mLayer].forEach((g) => { if (g) g.style.transition = "none"; });
    const o = matrixOff(), geo = MX.geo, units = allAreas.filter((u) => u.g && MX.idx.has(u));
    units.forEach((u) => {
      const i = MX.idx.get(u), rh = MX.rowHead(i), ch = MX.colHead(i);
      u.mx = { x0: u.x, y0: u.y, s1: geo.R_SYM / (u.r || geo.R_SYM), row: { x: rh.x + o.x, y: rh.y + o.y }, col: { x: ch.x + o.x, y: ch.y + o.y } };
      const copy = u.g.cloneNode(true);
      copy.classList.add("matrix-kopie");
      copy.style.pointerEvents = "none";
      layers.gNodes.insertBefore(copy, layers.gNodes.firstChild);
      u.mx.copy = copy;
    });
    const bands = [...G.edges.areas.values()].filter((e) => e.path && MX.idx.has(e.from) && MX.idx.has(e.to)).map((e) => {
      const src = bandPts(e, GEO.areas), b = MX.cellBox(MX.idx.get(e.from), MX.idx.get(e.to));
      const sq = [{ x: b.x + o.x, y: b.y + o.y }, { x: b.x + b.w + o.x, y: b.y + o.y }, { x: b.x + b.w + o.x, y: b.y + b.h + o.y }, { x: b.x + o.x, y: b.y + b.h + o.y }];
      return { e, src, dst: matchLoop(src, sq) };
    });
    const smooth = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
    const lerp = (a, b, t) => a + (b - a) * t;
    const frame = (p, e) => {
      units.forEach((u) => {
        const m = u.mx, s = lerp(1, m.s1, p);
        u.g.setAttribute("transform", `translate(${lerp(m.x0, m.row.x, p).toFixed(1)},${lerp(m.y0, m.row.y, p).toFixed(1)}) scale(${s.toFixed(3)})`);
        m.copy.setAttribute("transform", `translate(${lerp(m.x0, m.col.x, p).toFixed(1)},${lerp(m.y0, m.col.y, p).toFixed(1)}) scale(${s.toFixed(3)})`);
        m.copy.style.opacity = p > 0.01 ? 1 : 0;
      });
      bands.forEach((b) => b.e.path.setAttribute("d", "M" + b.src.map((a, i) => fmt({ x: lerp(a.x, b.dst[i].x, p), y: lerp(a.y, b.dst[i].y, p) })).join("L") + "Z"));
      layers.gSectors.style.opacity = (1 - smooth(p / 0.6)).toFixed(3);
      if (layers.gCircleNames) layers.gCircleNames.style.opacity = layers.gSectors.style.opacity;
      layers.gEdges.style.opacity = (1 - smooth((p - 0.75) / 0.25)).toFixed(3);
      layers.gNodes.style.opacity = (1 - smooth((p - 0.85) / 0.15)).toFixed(3);
      mLayer.style.opacity = smooth((p - 0.55) / 0.45).toFixed(3);
      svg.style.setProperty("--namen", (1 - smooth(p / 0.3)).toFixed(3));
      setView({ x: lerp(v0.x, vT.x, e), y: lerp(v0.y, vT.y, e), w: lerp(v0.w, vT.w, e), h: lerp(v0.h, vT.h, e) });
    };
    frame(toM ? 0 : 1, 0);
    const t0 = performance.now();
    const step = (now) => {
      const x = Math.max(0, Math.min(1, (now - t0) / (CR.DURATION * SLOW()))), e = ease(x);
      frame(toM ? e : 1 - e, e);
      if (x < 1) { requestAnimationFrame(step); return; }
      animating = false; matrixAnim = false;
      if (toM) state.layout = "matrix";
      svg.classList.remove("unterwegs", "wechsel");
      svg.style.removeProperty("--namen");
      units.forEach((u) => { delete u.mx; });
      redraw();
    };
    requestAnimationFrame(step);
  }
    return { isAnimating, layoutViewNow, setLayout, cancelLayout, matrixAnimating, matrixBox, drawMatrix, paintMatrix, markMatrix };
  } };
})();
