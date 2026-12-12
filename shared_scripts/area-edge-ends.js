// The one place that decides whether a drawn edge of the page areas.html shows (todo B233, basic rule 1 of todo B228: "Jede
// sichtbare Kante hat zwei sichtbare Endknoten"). Every drawer of edges (edges of the map, method edges, edges inside the
// area in focus, external edges and their stubs, edges between areas side by side, the neighbourhood, bands and their arrow heads) links each edge to the elements of its ends; this module hides an edge whose end is not shown
// (class edge-end-hidden, display none in area-graph.css). The drawers decide only what they draw (kind chosen, "Show all
// edges", selected subarea); whether a node shows is never asked again by a drawer.
//   An end is an element (the group of a node, the point of an area, a mark at the border) or a function returning one at
//   the time of the decision (an end drawn later). An element may name a stand-in (field standIn): the copy of the own point in
//   focus.
//   The end shows if the element or its stand-in shows. A stub of an external edge has one end only (its free end lies beyond
//   the outline by design).
//   "Shows" is the measure of the test (tests/test-basics.js, rule 1): the element is in the document, neither it nor any
//   ancestor has display none or an opacity below 0.02, and its shape (child .form) does not have visibility hidden.
//   The decision is taken again one frame after any change of a class, a style or the children inside an svg, and after the
//   end of a transition of the opacity (the points of the areas fade).
//   "Hide orphans" (todo B612.3; user, 22 November 2026: "Hide orphans funktioniert nicht stabil"): the same decision then hides
//   every node drawn (NODES: map, methods and theories, hexagons of the subareas, inside the area in focus) that
//   is an end of no edge shown (class waise, display none in area-graph.css; the rule orphansOf of area-show-rules.js). It acts
//   after all drawers and after all other rules (buttons, filters, room, zoom), on the edges really drawn, so map and focus
//   follow one rule. An orphan has no edge shown, so hiding it hides no edge: one pass, independent of the order. The rule
//   comes from the page (orphans(fn): fn() → null while the box does not act, else { keep: [elements never hidden],
//   after() }); the marks are taken off before every decision, so a node joined again shows again.
//   State: the set of the edges linked (an edge leaves it when it is no longer in the document), the observer, the orphans
//   marked.
//   api (window.AREA_EDGE_ENDS): link(edge, ...ends) → edge; sync() (the decision for all edges now); shown(element);
//   drawnAt(key, element) (the edges drawn at a node, by the key or element of the other end; todo B474); edgesAt(element)
//   (the edges shown with the element as an end, also those with one end, for tests); orphans(fn).
//   setZoom(factor) applies the same scale as the node shapes to their incident path endpoints.
// Loaded before area-interior.js (list extra of tests/make-overview.js).
(function () {
  "use strict";
  const HIDDEN = "edge-end-hidden", ORPHAN = "waise";
  const edges = new Set();
  // These are the node groups whose shapes use --zk in area-graph.css.
  const zoomable = "g.hv-knoten, g.mk-knoten, g.of-mk-knoten, g.zknoten, g.em-methode, g.of-zknoten, g.of-em-methode";
  const edgeZoom = new Map();
  let zoom = 1, zoomPending = false;
  let pending = false, observer = null;
  // "Hide orphans": the rule of the page, the nodes marked; the elements of the nodes drawn, not their copies in the layers of a
  // highlight or of the stand-ins of the waves
  let orphanRule = null, marked = new Set(), afterOrphans = null;
  const NODES = "svg.area-graph g.mk-knoten, svg.area-graph g.em-methode, svg.area-graph g.tg-knoten, svg.area-graph g.zknoten";
  const COPIES = "g.schwebe-praemissen, g.ana-enden-kopien";
  // shown: the element and its ancestors (memo per decision: element → the chain from it up is shown)
  // the layers of edges and marks that the rule hover-solo of area-graph.css hides only for a highlight (todo B938)
  const SOLO_LAYERS = "g.karten-kanten, g.kanten, g.zoom-innen, g.zoom-aussen, g.zoom-beweis-kanten, g.zoom-marken, g.zoom-klassennamen";
  // keep: a selector of elements whose opacity does not count (their display does)
  function chainShown(n, memo, keep) {
    const chain = [];
    let ok = true;
    for (let x = n; x && x.nodeType === 1; x = x.parentNode) {
      if (memo.has(x)) { ok = memo.get(x); break; }
      chain.push(x);
      const cs = getComputedStyle(x);
      if (cs.display === "none" || (+cs.opacity < 0.02 && !(keep && x.matches(keep)))) { ok = false; break; }
    }
    chain.forEach((c) => memo.set(c, ok));
    return ok;
  }
  function shown(n, memo) {
    if (!n || !n.isConnected) return false;
    const m = memo || new Map();
    if (!chainShown(n, m)) return false;
    const f = (n.querySelector && n.querySelector(":scope > .form")) || n;
    return getComputedStyle(f).visibility !== "hidden";
  }
  function endShown(e, memo) {
    const n = typeof e === "function" ? e() : e;
    if (!n) return false;
    return shown(n, memo) || (!!n.standIn && shown(n.standIn, memo));
  }
  // the one decision: an edge shows only while all its ends show; then the orphans
  let analogyBandEnds = new Set();
  function sync() {
    pending = false;
    const was = marked;
    marked = new Set();
    was.forEach((n) => n.classList.remove(ORPHAN));
    const memo = new Map();
    const nextBandEnds = new Set();
    edges.forEach((x) => {
      if (!x.isConnected) { edges.delete(x); edgeZoom.delete(x); return; }
      const ok = x.edgeEnds.every((e) => endShown(e, memo));
      if (x.classList.contains(HIDDEN) === ok) x.classList.toggle(HIDDEN, !ok);
      if (ok && x.edgeKind === "analogy" && x.closest(".analogy-overview") && shown(x, memo)) {
        x.edgeEnds.forEach((end) => {
          const node = typeof end === "function" ? end() : end;
          if (node && node.classList.contains("tg-knoten")) nextBandEnds.add(node);
        });
      }
    });
    analogyBandEnds.forEach((n) => { if (!nextBandEnds.has(n)) n.classList.remove("analogy-band-end"); });
    nextBandEnds.forEach((n) => { if (!analogyBandEnds.has(n)) n.classList.add("analogy-band-end"); });
    analogyBandEnds = nextBandEnds;
    const R = orphanRule && orphanRule();
    if (R) {
      // under a highlight (class hover-solo) the layers of the edges are hidden only for the highlight while the other nodes stay
      // pale (todo B938): an edge counts as drawn as without the highlight, so the orphans do not change under it
      const solo = !!document.querySelector("svg.area-graph.hover-solo"), memo2 = solo ? new Map() : memo;
      const drawnShown = (x) => (solo ? chainShown(x, memo2, SOLO_LAYERS) : shown(x, memo));
      // the nodes of the other subareas in the focus on a subarea (class abseits) have no edges by design and stay
      const nodes = [...document.querySelectorAll(NODES)].filter((n) => !n.closest(COPIES) && !n.classList.contains("abseits") && shown(n, memo)), drawn = [];
      edges.forEach((x) => { if (!x.classList.contains(HIDDEN) && !x.closest(COPIES) && drawnShown(x)) drawn.push(x.edgeEnds.map((e) => (typeof e === "function" ? e() : e))); });
      window.AREA_SHOW_RULES.orphansOf(nodes, drawn, R.keep || []).forEach((n) => { n.classList.add(ORPHAN); marked.add(n); });
      afterOrphans = R.after || null;
      if (afterOrphans && (marked.size !== was.size || [...marked].some((n) => !was.has(n)))) afterOrphans();
    } else if (was.size && afterOrphans) afterOrphans();
    if (observer) observer.takeRecords();
  }
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(sync);
  }
  function watch() {
    if (observer || typeof MutationObserver === "undefined") return;
    observer = new MutationObserver((records) => {
      if (!edges.size && !marked.size && !(orphanRule && orphanRule())) return;
      if (records.some((r) => r.target instanceof SVGElement)) schedule();
    });
    observer.observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "style", "hidden"] });
    document.addEventListener("transitionend", (ev) => { if (ev.propertyName === "opacity" && edges.size) schedule(); }, true);
  }
  // link the edge to its ends; the decision follows in the next frame (and with every later change)
  function link(edge, ...ends) {
    if (!edge) return edge;
    edge.edgeEnds = ends;
    edges.add(edge);
    if (edge.localName === "path" && ends.some((n) => n?.matches?.(zoomable))) {
      edgeZoom.set(edge, null);
      if (zoom !== 1 && !zoomPending) {
        zoomPending = true;
        queueMicrotask(() => { zoomPending = false; updateZoom(); });
      }
    }
    watch();
    schedule();
    return edge;
  }
  // Retain the unscaled path for highlight copies and for the return to a settled view.
  function basePath(edge) {
    const d = edge.getAttribute("d"), saved = edgeZoom.get(edge);
    return saved && saved.written === d ? saved.base : d;
  }
  const commands = /^M([-\d.,e+]+)(Q([-\d.,e+]+) ([-\d.,e+]+)|((?:L[-\d.,e+]+)+))$/i;
  const pair = (s) => s.split(",").map(Number);
  const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  function zoomGeometry(edge, d, centres, inverses) {
    const p = commands.exec(d || "");
    if (!p) return null;
    const points = p[5] ? [p[1], ...p[5].slice(1).split("L")].map(pair) : [pair(p[1]), pair(p[4])];
    const first = points[0], last = points.at(-1);
    const layer = edge.hasAttribute("transform") ? edge : edge.parentNode;
    if (!inverses.has(layer)) inverses.set(layer, layer.getScreenCTM()?.inverse());
    const inv = inverses.get(layer);
    if (!inv) return null;
    const anchors = edge.edgeEnds.map((end) => {
      const node = typeof end === "function" ? end() : end;
      if (!node || !node.isConnected) return null;
      if (!centres.has(node)) centres.set(node, node.getScreenCTM());
      const m = centres.get(node);
      if (!m) return null;
      const c = new DOMPoint(m.e, m.f).matrixTransform(inv);
      return { c: [c.x, c.y], scales: node.matches(zoomable) };
    }).filter(Boolean);
    if (!anchors.length) return null;
    const [a, b] = anchors;
    const aFirst = !b ? distance(first, a.c) <= distance(last, a.c)
      : distance(first, a.c) + distance(last, b.c) <= distance(last, a.c) + distance(first, b.c);
    const offset = (anchor, end) => anchor?.scales ? [end[0] - anchor.c[0], end[1] - anchor.c[1]] : [0, 0];
    return { base: d, written: null, points, control: p[3], start: offset(aFirst ? a : b, first), end: offset(aFirst ? b : a, last) };
  }
  const xy = (p, dx, dy) => (p[0] + dx).toFixed(4) + "," + (p[1] + dy).toFixed(4);
  function zoomedPath(g) {
    const k = zoom - 1, ax = k * g.start[0], ay = k * g.start[1], bx = k * g.end[0], by = k * g.end[1];
    if (g.control) return "M" + xy(g.points[0], ax, ay) + "Q" + g.control + " " + xy(g.points[1], bx, by);
    // An analogy is sampled as a polyline. Distribute the displacement along it to keep its wave continuous.
    const n = g.points.length - 1;
    return "M" + g.points.map((p, i) => xy(p, ax + (bx - ax) * i / n, ay + (by - ay) * i / n)).join("L");
  }
  function updateZoom() {
    if (zoom === 1 || !edgeZoom.size) return;
    const centres = new Map(), inverses = new Map(), writes = [];
    for (const [edge, saved] of edgeZoom) {
      if (!edge.isConnected) { edgeZoom.delete(edge); continue; }
      const d = edge.getAttribute("d"), unchanged = saved && saved.written === d;
      if (unchanged && saved.factor === zoom) continue;
      const base = unchanged ? saved.base : d;
      const g = saved?.base === base ? saved : zoomGeometry(edge, base, centres, inverses);
      if (!g) continue;
      g.factor = zoom;
      g.written = zoomedPath(g);
      edgeZoom.set(edge, g);
      writes.push([edge, g.written]);
    }
    // Read all matrices before changing any paths.
    writes.forEach(([edge, d]) => edge.setAttribute("d", d));
  }
  function setZoom(factor) {
    if (factor === zoom) return;
    zoom = factor;
    if (zoom !== 1) { updateZoom(); return; }
    for (const [edge, saved] of edgeZoom) {
      if (!edge.isConnected) { edgeZoom.delete(edge); continue; }
      if (saved && saved.written === edge.getAttribute("d")) edge.setAttribute("d", saved.base);
      edgeZoom.set(edge, null);
    }
  }
  // an end as its key (data-key of the element or of its nearest ancestor: nodes of the map, copies), else as the element
  // itself (nodes inside the area in focus have no key)
  function endId(e) {
    const n = typeof e === "function" ? e() : e, k = n && n.closest && n.closest("[data-key]");
    return k ? k.getAttribute("data-key") : n || null;
  }
  // the edges drawn at a node outside the layer of the neighbourhood (todo B474: the neighbourhood makes a line shown only
  // stronger, with its path): key the key of the node, el its element (or null); Map other end (its key, else its element)
  // → [path], each path with its kind (property edgeKind, edgePath of area-util.js)
  function drawnAt(key, el) {
    const out = new Map(), me = (v) => v != null && (v === key || v === el);
    edges.forEach((x) => {
      if (!x.isConnected || !x.edgeEnds || x.edgeEnds.length !== 2 || x.closest("g.schwebe-praemissen")) return;
      const a = endId(x.edgeEnds[0]), b = endId(x.edgeEnds[1]);
      const o = me(a) ? b : me(b) ? a : null;
      if (o == null || me(o)) return;
      if (!out.has(o)) out.set(o, []);
      out.get(o).push(x);
    });
    return out;
  }
  // the edges shown (not hidden by this module, shown themselves, outside the layers of copies) with the element as an end
  function edgesAt(n) {
    const memo = new Map(), out = [];
    edges.forEach((x) => { if (x.isConnected && !x.classList.contains(HIDDEN) && !x.closest(COPIES) && x.edgeEnds.some((e) => (typeof e === "function" ? e() : e) === n) && shown(x, memo)) out.push(x); });
    return out;
  }
  // the rule of "Hide orphans" from the page (area-zoom.js); the decision follows in the next frame
  function orphans(fn) {
    orphanRule = fn;
    watch();
    schedule();
  }
  window.AREA_EDGE_ENDS = { link, sync, shown: (n) => shown(n), drawnAt, edgesAt, orphans, setZoom, basePath };
})();
