// Bands of the graph of the areas (graphs/areas.html; todo B164, plan reports/2026-11-10 B164 Umbau area-zoom/plan.md, task
// 25; spec spec.md there, section 4): which bands show (strength, bandsOn, pointBand, shown), their outline (band, bandPts,
// bandZoom) and arrow heads, the bands of a list (bandList: the bands between subareas), the drawing of the bands (drawBands)
// and the tooltip of a band (edgeTip). Moved out of area-graph.js. The sentence at the bottom of the picture is gone with the
// click rule (todo B189, spec 2): the card of the area says what its bands show.
//   State: the bands and arrowheads currently drawn, for updates while zooming.
//   deps: see the line const { … } = deps below (objects of fixed identity of area-graph.js, the api of the modules created
//         before, callbacks into area-graph.js and modules created later).
//   api: see the return at the end.
// Loaded before area-graph.js, which creates it (window.AREA_GRAPH_BANDS.create).
(function () {
  "use strict";
  window.AREA_GRAPH_BANDS = { create(deps) {
    const { G, GEO, GROUPS, KIND, P, SZ, USED_KINDS, box, fmt, fmtN, hooks, layers, state, tip, dragged, el, esc, fit, getView, moveTip, selectPair } = (window.AREA_DEPS || ((d) => d))(deps, "area-graph-bands.js");
  // a band of a kind the table KINDS does not know is drawn as a proof; said once per kind as an error instead of silently
  // (todo B341, finding R7 of the review B295)
  const strange = new Set();
  const kindOrProof = (key) => {
    if (KIND.has(key)) return KIND.get(key);
    if (!strange.has(key)) { strange.add(key); console.error(`area-graph-bands.js: unknown kind of edges "${key}", drawn as "proof"`); }
    return KIND.get("proof");
  };
  // a kind without a direction (KINDS, field undirected; the analogies, todo B377.7): bands of one width, no arrow heads
  const undirected = (key) => !!(KIND.has(key) && KIND.get(key).undirected);
  // the single edges of the standard proofs and definitions; those of alternative ones alone (e.alt) are not counted
  const strength = (e) => e.singles.length - e.alt;
  const pointBandsOn = () => !(hooks.entityGroupsShown && hooks.entityGroupsShown()) && window.AREA_SHOW_RULES.areaPointsShown(state);
  // On the map (layout "Map") bands show only with "Show edges" and only while no entities are shown (step S1, user,
  // 7 November 2026: "Wenn Entitäten sichtbar sind, Show Edges nur zwischen diesen. Nur wenn keine Entitäten sichtbar sind,
  // Edges zwischen Gebieten."); in Circle and Matrix the chips act at once, as before
  // with the subarea nodes on the map a kind switched on shows the bands between subareas instead (user, 10 November 2026:
  // "Show all edges sollen zwischen Area oder subarea angezeigt werden, wenn es keine anderen Knoten gibt"; area-zoom.js)
  // since todo B184 (rules 4 and 5): only while no entities are shown and the points of the areas (or the subareas) are on
  // (areaBandsAllowed of area-model.js)
  const allowed = () => !hooks.areaBandsAllowed || hooks.areaBandsAllowed();
  const bandsOn = () => state.layout !== "e2" || (state.show.has("edges") && allowed() && !(window.AREA_SHOW_RULES.subareasChosen(state) && !(hooks.zoomed && hooks.zoomed())));
  // An area selected or previewed (step S4, user, 7 November 2026: "Klick auf Gebietsknoten soll Edges zeigen, egal ob Show
  // edges an oder aus ist"; click rule, todo B189: region, point and legend alike): its bands into it (click) or out of it
  // (right click) show in any case; not while entities are shown (todo B184, rule 4): the selection still holds
  const pointBand = (e) => {
    const S = hooks.shownTarget ? hooks.shownTarget() : state.selection;
    // only an area chosen by its point (bands: true; todo B426): its region, its row of the legend and the small map mark only its outline
    if (state.layout !== "e2" || !S || S.kind !== "area" || !S.bands || !pointBandsOn()) return false;
    const u = G.units[state.level].get(S.key);
    // an undirected kind (the analogies, todo B377.7) at either end
    if (undirected(e.kind)) return e.from === u || e.to === u;
    return S.dir === "out" ? e.from === u : e.to === u;
  };
  // the threshold "only bands with ≥ n uses" of the panel "Relations" (todo B873) holds for the bands of a selection as well (user,
  // 7 November 2026)
  // while a node of an entity is selected, all bands are hidden (S4)
  // In focus the same bands as on the map, only those of the area in focus (todo B188, user, 11 November 2026: "S72 falsch,
  // weil Linien nicht gebogen"; R3: one drawer for the map and the focus; before, area-interior.js drew straight lines)
  // side by side (todo B102) only the bands between the areas shown, at the width of the focus
  const multiNow = () => (hooks.multiFolders && hooks.multiFolders()) || null;
  const focusNow = () => (hooks.focusFolder && hooks.focusFolder()) || (multiNow() ? multiNow().join(",") : null);
  const ofFocus = (e) => {
    const M = multiNow();
    if (M) return [e.from, e.to].every((u) => u.folder && M.includes(u.folder.folder));
    const f = hooks.focusFolder && hooks.focusFolder();
    return !f || [e.from, e.to].some((u) => u.folder && u.folder.folder === f);
  };
  // the bands of the area selected show the kind of its via (chosen in the context menu, todo B487, P1), else the kind chosen
  const pointKind = () => window.AREA_SELECTION.viaOf(hooks.shownTarget ? hooks.shownTarget() : state.selection, [...state.kinds][0]);
  const pointShown = (e) => pointBand(e) && e.kind === pointKind();
  // the bands show the first kind switched on (todo B1392, decision 3 a: several kinds only for the lines between nodes)
  const bandKind = () => [...state.kinds][0];
  const shown = (e) => strength(e) > 0 && strength(e) >= state.min[state.level] && ((e.kind === bandKind() && bandsOn() && ofFocus(e)) || pointShown(e)) && !(state.layout === "e2" && hooks.nodeSelected && hooks.nodeSelected());
  // the entries of the context menu of the point of an area (todo B487, P3, P5): per kind of edges and direction the number of
  // bands its selection would show ([{ kind, dir, n }], n > 0; an undirected kind only "in"); none while no bands of a point show
  function bandCounts(unitKey) {
    const u = G.units.areas.get(unitKey);
    if (!u || state.level !== "areas" || !pointBandsOn()) return [];
    const out = [];
    USED_KINDS.forEach((K) => (undirected(K.key) ? ["in"] : ["in", "out"]).forEach((dir) => {
      const n = [...G.edges.areas.values()].filter((e) => e.kind === K.key && strength(e) > 0 && strength(e) >= state.min.areas && (undirected(e.kind) ? e.from === u || e.to === u : dir === "out" ? e.from === u : e.to === u)).length;
      if (n > 0) out.push({ kind: K.key, dir, n });
    }));
    return out;
  }
  // a band from a to b: quadratic curve bent towards the centre, wide at a, narrow at b; the two directions between two
  // nodes and the four kinds bend a little apart
  // On the map and in focus the bands keep the width they have on the screen at the view of the whole map (user, 7 November
  // 2026: "Warum sehe ich keine Pfeile, wenn ich auf den Gebiet-Knoten klicke?"; todo B188: also on the map zoomed in, as
  // the points keep their size); else they would be huge
  // In focus they are wider (todo B194, user, 11 November 2026: "S75: Teilgebiete überlagern Bänder"; screenshot 75): FOCUS_PX
  // pixels on the screen per unit of geo.w, about the width of the straight lines of the focus before B188
  // (1.5 + 1.3 · √n px); only the scale depends on the focus, the drawer is the same (R3)
  const FOCUS_PX = 1.1;
  function bandZoom() {
    const view = getView();
    if (state.layout !== "e2" || !view) return 1;
    const f = fit(), s0 = Math.max(f.w / (SZ.width() || 1), f.h / (SZ.height() || 1)), s1 = Math.max(view.w / (SZ.width() || 1), view.h / (SZ.height() || 1));
    return Math.min(1, focusNow() ? FOCUS_PX * s1 : s1 / (s0 || 1));
  }
  function band(e, geo, factor) { return "M" + bandPts(e, geo, null, factor).map(fmt).join("L") + "Z"; }
  // the outline of a band as a closed list of points (left side, then the right side backwards)
  function bandPts(e, geo, end, factor = bandZoom()) {
    const a = (hooks.bandEnd && hooks.bandEnd(e.from)) || e.from, b = (hooks.bandEnd && hooks.bandEnd(e.to)) || e.to, k = KIND.get(e.kind).i;
    let p0 = P(geo.R - a.r - 1, a.angle), p2 = P(geo.R - b.r - 1, b.angle);
    const dx = p2.x - p0.x, dy = p2.y - p0.y, len = Math.hypot(dx, dy) || 1;
    const beta = 0.62 - 0.08 * k;
    const off = (state.level === "areas" ? 9 : 5) * (1 + k * 0.6);
    let c = { x: ((p0.x + p2.x) / 2) * beta - (dy / len) * off, y: ((p0.y + p2.y) / 2) * beta + (dx / len) * off };
    // between the circle (A) and the force-directed layout (C): ends at the border of the points, slightly bent
    if (state.level === "areas" && state.mix) {
      const m = state.mix, ddx = b.x - a.x, ddy = b.y - a.y, L = Math.hypot(ddx, ddy) || 1, ux = ddx / L, uy = ddy / L, bend = L * 0.08 + off * 0.4;
      // the ends at the border of the drawn points, whose size on the screen is fixed (todo B188: "Linien nicht am Knoten enden")
      const ra = hooks.pointRadius ? hooks.pointRadius(a) : a.r, rb = hooks.pointRadius ? hooks.pointRadius(b) : b.r;
      // the margin of one unit times the factor of the point; none at the hexagon of a subarea, whose end lies on its rim at
      // every zoom (hex, todo B146)
      const ma = a.hex ? 0 : ra / (a.r || 1), mb = b.hex ? 0 : rb / (b.r || 1);
      const q0 = { x: a.x + ux * (ra + ma), y: a.y + uy * (ra + ma) }, q2 = { x: b.x - ux * (rb + mb), y: b.y - uy * (rb + mb) };
      const qc = { x: (q0.x + q2.x) / 2 - uy * bend, y: (q0.y + q2.y) / 2 + ux * bend };
      const lerp = (u, v) => ({ x: u.x + (v.x - u.x) * m, y: u.y + (v.y - u.y) * m });
      p0 = lerp(p0, q0); p2 = lerp(p2, q2); c = lerp(c, qc);
    }
    const w0 = geo.w(strength(e)) * factor, N = 28, left = [], right = [];
    const uniform = undirected(e.kind) ? Math.max(w0, geo.w(150) * factor) * 0.8 : null;
    let arc = 0, px0 = p0.x, py0 = p0.y;
    for (let i = 0; i <= N; i++) {
      const t = i / N, u = 1 - t;
      const x = u * u * p0.x + 2 * u * t * c.x + t * t * p2.x, y = u * u * p0.y + 2 * u * t * c.y + t * t * p2.y;
      arc += Math.hypot(x - px0, y - py0); px0 = x; py0 = y;
      let tx = 2 * u * (c.x - p0.x) + 2 * t * (p2.x - c.x), ty = 2 * u * (c.y - p0.y) + 2 * t * (p2.y - c.y);
      const tl = Math.hypot(tx, ty) || 1;
      tx /= tl; ty /= tl;
      // an undirected band (analogies, todo B377.7) has one width along it, at least that of a band of 150 uses (user,
      // 16 November 2026: "Die Analogiebänder sind viel zu dünn, man sieht fast gar nichts")
      const h = Math.max(0.35 * factor, uniform === null ? w0 * (1 - 0.8 * t) : uniform) / 2;
      left.push({ x: x - ty * h, y: y + tx * h });
      right.push({ x: x + ty * h, y: y - tx * h });
      if (end && i === N) Object.assign(end, { x, y, tx, ty, w: w0, arc });
    }
    return left.concat(right.reverse());
  }
  // The arrow head of a band of a selection (user, 7 November 2026: "Pfeilspitzen … für Bänder"): at the narrow end, at the
  // using area, in the colour of the kind; its width follows the width of the band, at least about 8 px on the screen.
  // Bands shown with "Show edges" and no selection have none.
  function arrowHead(e, geo, factor) {
    const q = {};
    bandPts(e, geo, q, factor);
    // before the first view one unit is one pixel (said openly instead of a try that hid any error; todo B341, finding R7)
    const v = getView(), px = v ? Math.max(v.w / SZ.width(), v.h / SZ.height()) || 1 : 1;
    const W = Math.max(8 * px, 0.75 * q.w), L = 1.15 * W, bx = q.x - q.tx * L, by = q.y - q.ty * L;
    // no arrow head on a band shorter than four arrow heads (user, 17 November 2026: "Pfeilspitzen nur anzeigen, wenn die
    // Kante mindestens viermal so lang ist wie die Pfeilspitze. ÜBERALL")
    if (q.arc < 4 * L) return "";
    return `M${fmt(q)}L${fmt({ x: bx - q.ty * W / 2, y: by + q.tx * W / 2 })}L${fmt({ x: bx + q.ty * W / 2, y: by - q.tx * W / 2 })}Z`;
  }
  // One drawer for every band (todo B198, user, 11 November 2026: "Gleiche Bänder für Subareas wie für Areas, insbesondere ohne
  // Pfeilspitzen. Grundsätzlich Show all edges immer ohne Pfeilspitzen"; R3): the element of one band e into the group g, in the
  // colour of its kind, with its tooltip (html or a function giving text) and click; strong (class kraeftig, at least 3 px) only
  // for the bands of a selected object. Arrow heads are drawn only for a selection (bandList with selected, pointBand in
  // drawBands), never for a kind switched on.
  // The ends of a band for the one decision whether an edge shows (area-edge-ends.js, todo B233): the drawn point of an area
  // (side by side the same point, moved), a subarea (its hexagon g), or, with "Bring targets into view" at the border of the
  // picture, the mark of the area there; found when the decision is taken, because the points are drawn after the bands
  function endOf(u) {
    return () => {
      if (!u) return null;
      const b = hooks.bandEnd && hooks.bandEnd(u), f = u.folder && u.folder.folder, svg = layers.gNodes && layers.gNodes.parentNode;
      if (b && !b.g && f && svg) return svg.querySelector(`.zmarke[data-folder="${f}"]`);
      return u.g || null;
    };
  }
  const linkEnds = (p, e) => window.AREA_EDGE_ENDS.link(p, endOf(e.from), endOf(e.to));
  const drawnPaths = new Map();
  function updateBandPaths() {
    if (!drawnPaths.size) return;
    const factor = bandZoom();
    for (const [path, { e, geo, geometry }] of drawnPaths) {
      if (!path.isConnected) { drawnPaths.delete(path); continue; }
      path.setAttribute("d", geometry(e, geo, factor));
    }
  }
  function arrowElement(g, e, geo) {
    const p = linkEnds(el("path", { class: "band-spitze", d: arrowHead(e, geo), fill: kindOrProof(e.kind).color }, g), e);
    drawnPaths.set(p, { e, geo, geometry: arrowHead });
    return p;
  }
  function bandElement(g, e, geo, o) {
    // a band of a kind that is not in KINDS is drawn as a band of proofs: said aloud (todo B295, R7)
    if (!KIND.has(e.kind)) console.warn("bands: unknown kind of edges \"" + e.kind + "\", drawn as \"proof\"");
    const K = kindOrProof(e.kind);
    const p = linkEnds(el("path", { class: "band k-" + e.kind + (o.strong ? " kraeftig" : ""), d: band(e, geo), fill: K.color }, g), e);
    drawnPaths.set(p, { e, geo, geometry: band });
    p.style.setProperty("--bc", K.color);
    if (o.tip) {
      p.addEventListener("mouseenter", (ev) => { if (typeof o.tip === "function") tip.textContent = o.tip(); else tip.innerHTML = o.tip; tip.hidden = false; moveTip(ev); });
      p.addEventListener("mousemove", moveTip);
      p.addEventListener("mouseleave", () => { tip.hidden = true; });
    }
    if (o.click) p.addEventListener("click", o.click);
    return p;
  }
  // The bands of a list into the group g (the bands between subareas, area-map-nodes.js): list { from, to, n, kind, tip } with
  // from and to an area (unit) or a place ({ x, y, r, angle }); n the number of single edges. The widest first. selected: the
  // bands of one selected object, strong and with arrow heads above all bands; else as the bands of a kind switched on between
  // areas, without arrow heads (todo B198).
  function bandList(g, list, selected) {
    while (g.firstChild) { drawnPaths.delete(g.firstChild); g.removeChild(g.firstChild); }
    if (state.level !== "areas") return;
    const geo = GEO.areas, es = list.map((b) => ({ from: b.from, to: b.to, kind: b.kind || "proof", singles: { length: b.n }, alt: 0, tip: b.tip })).sort((x, y) => y.singles.length - x.singles.length);
    es.forEach((e) => bandElement(g, e, geo, { strong: !!selected, tip: e.tip }));
    if (selected) es.forEach((e) => { if (!undirected(e.kind)) arrowElement(g, e, geo); });
  }
  // the area in focus the bands were drawn for (ofFocus): entering or leaving the focus needs them drawn again (todo B188,
  // S73: after the selection ended the bands of the focus stayed); bandsStale is asked by update() of area-graph-select.js
  let drawnFor = null;
  const bandsStale = () => drawnFor !== focusNow();
  // The layer of the bands (todo B194): in focus inside the layer of the interior, directly after the regions of the subareas
  // (g.zoom-sektoren), so that the bands lie above the regions and below the edges, names, nodes and marks of the interior, the
  // points of the areas and the copy of the own point; else a child of the svg below the nodes of the map and the points of the areas. The one place
  // that decides it; called after drawing the bands, after every marking (update of area-graph-select.js) and when the interior
  // is built or removed (area-interior.js through the api of area-zoom.js).
  function placeBands() {
    const gE = layers.gEdges, svg = layers.gNodes && layers.gNodes.parentNode;
    if (!gE || !svg) return;
    markBandEnds(svg);
    // side by side above the areas (bands show only while no entities are shown, todo B102)
    const ml = state.layout === "e2" && multiNow() ? svg.querySelector(":scope > g.multi-ebene") : null;
    if (ml) { if (gE.previousElementSibling !== ml) ml.after(gE); return; }
    const sec = state.layout === "e2" && focusNow() ? svg.querySelector(":scope > g.zoom-ebene > g.zoom-sektoren") : null;
    // in focus the points of the areas (g.knoten-alle) lie directly after the layer of the interior, so that no band and no
    // region lies over a point (todo B281, rule 32); the copy of the own point and the top layers stay above them (layerOrder)
    if (sec) { if (gE.previousElementSibling !== sec) sec.after(gE); const ze = sec.parentNode; if (ze.nextElementSibling !== layers.gNodes) ze.after(layers.gNodes); return; }
    if (gE.parentNode === svg) return;
    const ref = svg.querySelector(":scope > g.karten-knoten") || layers.gNodes;
    svg.insertBefore(gE, ref);
  }
  // The points of the areas at the ends of the bands drawn stay shown while the button Areas is off (class band-end,
  // area-graph.css; todo B233, basic rule 1: every edge shown has two ends shown), also the copy of the own point in focus.
  // Called by placeBands, which runs after the points are drawn.
  function markBandEnds(svg) {
    const want = new Set();
    G.edges[state.level].forEach((e) => { if (e.path) { want.add(e.from); want.add(e.to); } });
    svg.querySelectorAll(".band-end").forEach((x) => x.classList.remove("band-end"));
    want.forEach((u) => { if (u && u.g) u.g.classList.add("band-end"); });
    const f = hooks.focusFolder && hooks.focusFolder(), own = f && [...want].some((u) => u && u.folder && u.folder.folder === f);
    const cp = svg.querySelector(".eigen-kopie");
    if (cp && own) cp.classList.add("band-end");
  }
  // bands, the widest first so that thin ones stay visible on top
  function drawBands() {
    drawnFor = focusNow();
    const level = state.level, geo = GEO[level], gEdges = layers.gEdges, drawn = new Set(GROUPS[level].flat());
    while (gEdges.firstChild) { drawnPaths.delete(gEdges.firstChild); gEdges.removeChild(gEdges.firstChild); }
    G.edges[level].forEach((e) => { e.path = null; });
    [...G.edges[level].values()].filter((e) => shown(e) && drawn.has(e.from) && drawn.has(e.to)).sort((x, y) => strength(y) - strength(x)).forEach((e) => {
      e.path = bandElement(gEdges, e, geo, { tip: () => edgeTip(e), click: (ev) => { ev.stopPropagation(); if (dragged()) return; selectPair(e.from.key, e.to.key); } });
    });
    G.edges[level].forEach((e) => { e.arrow = null; });
    G.edges[level].forEach((e) => {
      if (!e.path || !pointShown(e) || undirected(e.kind)) return;
      e.arrow = arrowElement(gEdges, e, geo);
    });
    placeBands();
  }
  const visibleEdges = () => [...G.edges[state.level].values()].filter((e) => e.kind === bandKind() && strength(e) > 0);
  const edgeTip = (e) => {
    const k = kindOrProof(e.kind);
    const t = k.text.charAt(0).toUpperCase() + k.text.slice(1);
    return `${e.from.label} ${undirected(e.kind) ? "and" : "→"} ${e.to.label}: ${t}.`.replace(/\bof X\b/g, "from the first area").replace(/\bin Y\b/g, "in the second area").replace(/\bof Y\b/g, "from the second area");
  };
    return { strength, band, bandPts, arrowHead, bandList, drawBands, bandsStale, placeBands, visibleEdges, bandCounts, updateBandPaths };
  } };
})();
