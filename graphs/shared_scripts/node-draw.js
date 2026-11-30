// The one drawer of all nodes of the page areas.html and of the proof tree (todo B204; user, 11 November 2026: "alle Knoten
// werden mit demselben Code gezeichnet und behandelt"; plan reports/B204 2026-11-11 Ein Zeichner fuer alle Knoten/plan.md).
// Map, focus, areas side by side, methods, the copies of the neighbourhood, the arrangements Circle and
// Bipartite (area-arrange.js, todo B163), the proof tree (also its grid and the sketches of the tree) only call it; what differs between them is only the input they give
// (place, scale, colours, handlers; rule R3 of graphs/CLAUDE.md).
//   State: none (AREA_UTIL is created once at the first call).
//   Depends on: window.NODE_SHAPES (node-shapes.js), window.AREA_UTIL (area-util.js), loaded before.
//   Interface (window.NODE_DRAW; in Node the same object through module.exports):
//     TREE_K                     the scale of the proof tree (importance 5 has the former radius 9 there)
//     radius(imp, byImp, scale)  the radius by importance ("Scale by importance" off: the middle level), times scale
//     paint({ kind, base, t, depth, maxDepth }) -> { fill, rim, open }
//                                the one colour rule "colour = origin, lightness = difficulty" (harder darker)
//     proofShade(d)              the grey of a proof by its difficulty d
//     wrap(name, width)          lines of a name; a <sub>…</sub> or <sup>…</sup> is never split
//     namePlaces(r, F, o)        the twelve places of a name round a node of radius r (pixels), o.ext an extension right and up, o.ring a ring
//     shapePoly(kind, r, ext)    the outline of a shape as a convex polygon round its centre (pixels)
//     polysMeet(P, Q, tol)       whether two convex polygons overlap
//     nameMetrics(svg, names, f) the measures of names at the font size f, divided by f (kept)
//     nameBox(m, f, g, x, y, place)   the box of a name at a place of its node (pixels of the screen)
//     placeNodes(cands, o)       which nodes show and where their names stand: the one decision of map, focus and areas side
//                                by side (pixels of the screen), see there
//     keepSides(sides, cands, got)   the decision of placeNodes kept for the next one (the sides of the names)
//     placeNames(cands, taken, frame)   the placement of the names of the copies of a neighbourhood (area-pin.js), see there
//     watchPanels(cb)            cb after a change of the size of a panel found by panelBoxes
//     panelBoxes()               the screen boxes of legend, panels, card, toolbar, zoom buttons and small world map (no name
//                                lies under them)
//     nameFrame(svg, rim)        the frame of the names of a picture: its box with the panel boxes as blocks, wider by rim
//     PAN_RIM                    the share of the picture round it that is decided with it (nodes and names ready for a pan)
//     wire(g, h)                 the events of a node (tooltip, click, right click, double click)
//     fitHits()                  the hit areas of all nodes fitted now (else by itself after every change of the pictures)
//     shapeRect(g)               the screen box of the shapes of a node (without its hit area and name)
//     shape(parent, kind, r, fill, rim, width)   the shape alone (menus and legends)
//     symbolHtml(kind, colour)   the markup of the symbol of a node in a list (svg.ik-sym; card)
//     RING_PAD, ring(parent, R, w)   the white circle with a black rim round a place of importance 4 or 5 (road map view)
//     drawNode(parent, item)     a node: shape, colours, optional ring and name
//     nameText(g, name, o)       a name as SVG text with <sub>/<sup> and optional line breaks, in g
//     nameHost(el)               el holds the nodes of a picture: the names of its nodes stand in its layer of names (todo B636)
//     nodeName(at, name, o)      the name of a node: nameText in the layer of names of the host above at (o.node the node)
//     nameOf(node), nodeOf(text) the name of a node, the node of a name; syncNames() all layers of names equal to their nodes now
//     setName(t, name)           the same text element with another name (the short form)
(function () {
  "use strict";
  const W = typeof window !== "undefined" ? window : global;
  let U0 = null;
  const U = () => U0 || (U0 = W.AREA_UTIL.create());
  const NSH = () => W.NODE_SHAPES;
  const TREE_K = 9 / 7;

  // ---- size and colour --------------------------------------------------------------------------------------------
  // Size = importance everywhere (graphs/CLAUDE.md, 6): the radius of NODE_SHAPES by importance, the middle level when
  // "Scale by importance" is off, times the scale of the place (nodeScale on the map and in focus, TREE_K in the tree)
  const radius = (imp, byImp, scale) => NSH().radius(byImp ? imp : 3) * (scale == null ? 1 : scale);
  // the grey of a proof square by the difficulty d of its proof (3 without a value; todo B697): 1 light, 5 dark
  const proofShade = (d) => `hsl(30, 10%, ${(84 - 62 * (((d || 3) - 1) / 4)).toFixed(0)}%)`;
  const depthT = (d, maxD) => (maxD > 1 ? (d - 1) / (maxD - 1) : 0);
  // Colour = origin, lightness = difficulty (user, 9 November 2026: "Verständlichere Knoten sind hell, komplexere
  // dunkel"): base { h, s } the colour of the area, t = (difficulty − 1) / 4 or null; without a value the logical depth
  // (depth of maxDepth). A proof is grey by its own difficulty. An outlined kind (a conjecture) is white inside, its
  // rim keeps the colour of the rim of the other nodes, so that a light conjecture stays visible (todo B204, task 1).
  function paint(o) {
    const { kind, base, t } = o;
    if (kind === "proof") return { fill: proofShade(t == null ? null : 1 + 4 * t), rim: "#fff", open: false };
    const b = base || { h: 30, s: 30 }, hsl = U().hsl, k = t == null ? depthT(o.depth, o.maxDepth) : t;
    const fill = hsl(b.h, Math.min(80, b.s + 5), 84 - 62 * k), rim = hsl(b.h, Math.min(80, b.s), Math.max(12, 45 - 33 * k));
    return NSH().outlined(kind) ? { fill: "#fff", rim, open: true } : { fill: (NSH().fillOf && NSH().fillOf(kind)) || fill, rim, open: false };
  }

  // ---- names --------------------------------------------------------------------------------------------------------
  // the words of a name: spaces inside <sub>…</sub> or <sup>…</sup> do not part words
  function words(name) {
    const out = [], s = String(name);
    let cur = "", depth = 0;
    for (let i = 0; i < s.length; i++) {
      const rest = s.slice(i), open = /^<su[bp]>/.exec(rest), close = /^<\/su[bp]>/.exec(rest);
      if (open) { depth++; cur += open[0]; i += open[0].length - 1; continue; }
      if (close) { depth = Math.max(0, depth - 1); cur += close[0]; i += close[0].length - 1; continue; }
      if (s[i] === " " && depth === 0) { out.push(cur); cur = ""; continue; }
      cur += s[i];
    }
    out.push(cur);
    return out;
  }
  // lines of at most width characters of plain text (a longer word stands alone), as the former lines of proof-tree.js
  function wrap(name, width) {
    const plain = (x) => String(x).replace(/<[^>]+>/g, ""), out = [];
    words(name).forEach((w) => { const l = out[out.length - 1]; if (l != null && plain(l + " " + w).length <= width) out[out.length - 1] = l + " " + w; else out.push(w); });
    return out;
  }
  // The places of a name round a node, [dx, dy of the baseline, anchor] in pixels from its centre: right, left, below, above,
  // the four diagonals, right or left moved by 0.6 lines up or down (the places of the names of the map since 7 November
  // 2026). o.ext: a shape reaching ext pixels further to the right and up (0 for every node drawn today; the stacks of proofs that
  // used it went with todo B589); o.ring: k rings further out by
  // 16 px each (the copies of the neighbourhood, which draw a leader line to a name away from its node). F: the growth of the
  // names with the zoom.
  function namePlaces(r, F, o) {
    const ext = (o && o.ext) || 0, R = r + 16 * ((o && o.ring) || 0), d = R * 0.75 + 2, lh = 0.6 * 12 * F, y = 3.5 * F;
    return [[R + 3 + ext, y, "start"], [-R - 3, y, "end"], [0, R + 10 * F, "middle"], [ext / 2, -R - 3 - ext, "middle"],
      [d + ext, d + 8 * F, "start"], [-d, d + 8 * F, "end"], [d + ext, -d - ext, "start"], [-d, -d - ext, "end"],
      [R + 3 + ext, y - lh, "start"], [R + 3 + ext, y + lh, "start"], [-R - 3, y - lh, "end"], [-R - 3, y + lh, "end"]];
  }
  // ---- room of the nodes and their names -----------------------------------------------------------------------------
  // The outline of a shape as a convex polygon round its centre (pixels, y down), after the paths of node-shapes.js: a
  // statement a circle (a 12-gon round it), a concept a diamond reaching 1.2 r, a method a triangle pointing up, a proof a
  // square of 0.85 r (with ext the hull of the square and its copy moved by ext right and up), a subarea a
  // hexagon; an unknown kind (a cross) its square.
  // the form of a kind (NODE_SHAPES.form, the one table of the shapes, todo B295): "circle", "diamond", "triangle", "square",
  // "hexagon", "pentagon", "book" (the sign of a dictionary, todo B486) or, for a kind without an entry, "cross"
  const formOf = (kind) => NSH().form(kind);
  const ngon = (n, R, rot) => Array.from({ length: n }, (_, i) => { const a = rot + (2 * Math.PI * i) / n; return [R * Math.cos(a), R * Math.sin(a)]; });
  function shapePoly(kind, r, ext) {
    const fm = formOf(kind);
    if (fm === "circle") return ngon(12, r / Math.cos(Math.PI / 12), 0);
    if (fm === "diamond") return [[1.2 * r, 0], [0, 1.2 * r], [-1.2 * r, 0], [0, -1.2 * r]];
    if (fm === "triangle") return ngon(3, 1.2 * r, -Math.PI / 2);
    if (fm === "hexagon") return ngon(6, r, Math.PI / 6);
    if (fm === "pentagon") return ngon(5, 1.1 * r, -Math.PI / 2);
    if (fm === "book") { const w = 1.15 * r, h = 0.79 * r; return [[-w, -h], [w, -h], [w, h], [-w, h]]; }
    const a = fm === "square" ? 0.85 * r : r, e = ext || 0;
    return e > 0 ? [[-a, a], [-a, -a], [-a + e, -a - e], [a + e, -a - e], [a + e, a - e], [a, a]] : [[-a, a], [-a, -a], [a, -a], [a, a]];
  }
  // Whether two convex polygons ([[x, y]], pixels) overlap by more than tol: no axis of their edges separates them
  // (touching is allowed)
  function polysMeet(P, Q, tol) {
    for (const S of [P, Q]) for (let i = 0; i < S.length; i++) {
      const [x1, y1] = S[i], [x2, y2] = S[(i + 1) % S.length], nx = y1 - y2, ny = x2 - x1, L = Math.hypot(nx, ny) || 1;
      let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity;
      P.forEach(([x, y]) => { const d = (x * nx + y * ny) / L; if (d < a0) a0 = d; if (d > a1) a1 = d; });
      Q.forEach(([x, y]) => { const d = (x * nx + y * ny) / L; if (d < b0) b0 = d; if (d > b1) b1 = d; });
      if (a1 <= b0 + tol || b1 <= a0 + tol) return false;
    }
    return true;
  }
  // The measures of names (browser; todo B260: the hidden nodes need the size of their names without an element of their own,
  // at every zoom step without a layout of all names), divided by the font size f, so that the same name at the same font
  // size always gives the same box: the width (box and advance) measured once per name at 100 px and scaled (the names have
  // one optical size, area-graph.css); the height measured once per font size with a probe, since the box of a line is the
  // same for every name; a name with <sub> or <sup> measured whole at the font size. Measured with the class of the names of
  // the map (mk-name) in a group whose unit is a pixel of the screen (getBoundingClientRect, as the names shown are
  // measured). Nothing is kept while the fonts are loading; a font loaded later clears all (the page decides again,
  // area-zoom.js).
  const WIDTHS = new Map(), LINES = new Map(), RICH = new Map();
  if (typeof document !== "undefined" && document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", () => { WIDTHS.clear(); LINES.clear(); RICH.clear(); });
  function nameMetrics(svgEl, names, f) {
    const fk = f.toFixed(3), rich = (n) => /<su[bp]>/.test(n);
    const needW = [...new Set(names.filter((n) => n != null && !rich(n) && !WIDTHS.has(n)))];
    const needR = [...new Set(names.filter((n) => n != null && rich(n) && !RICH.has(n + "|" + fk)))];
    const needL = !LINES.has(fk);
    if ((needW.length || needR.length || needL) && svgEl && typeof document !== "undefined") {
      const keep = !(document.fonts && document.fonts.status === "loading");
      const M = svgEl.getScreenCTM().inverse();
      const g = U().el("g", { class: "name-measure", style: "visibility: hidden", transform: `matrix(${M.a},${M.b},${M.c},${M.d},${M.e},${M.f})` }, svgEl);
      const text = (n, size) => { const t = nameText(g, n, { cls: "mk-name", x: 0, y: 0, anchor: "start" }); t.style.display = "inline"; t.style.scale = "none"; t.style.fontSize = size + "px"; return t; };
      const tw = needW.map((n) => text(n, 100)), tr = needR.map((n) => text(n, f)), tl = needL ? text("Hg", f) : null;
      const W = new Map(), R = new Map();
      tw.forEach((t, k) => { const b = t.getBoundingClientRect(); W.set(needW[k], { x0: b.left / 100, x1: b.right / 100, adv: t.getComputedTextLength() / 100 }); });
      tr.forEach((t, k) => { const b = t.getBoundingClientRect(); R.set(needR[k] + "|" + fk, { x0: b.left / f, x1: b.right / f, y0: b.top / f, y1: b.bottom / f, adv: t.getComputedTextLength() / f }); });
      const L = tl ? (() => { const b = tl.getBoundingClientRect(); return { y0: b.top / f, y1: b.bottom / f }; })() : null;
      g.remove();
      if (keep) { W.forEach((m, n) => WIDTHS.set(n, m)); R.forEach((m, n) => RICH.set(n, m)); if (L) LINES.set(fk, L); }
      return names.map((n) => (n == null ? null : rich(n) ? RICH.get(n + "|" + fk) || R.get(n + "|" + fk) : Object.assign({}, WIDTHS.get(n) || W.get(n), LINES.get(fk) || L)));
    }
    return names.map((n) => (n == null ? null : rich(n) ? RICH.get(n + "|" + fk) : Object.assign({}, WIDTHS.get(n), LINES.get(fk))));
  }
  // The box of a name (measures m of nameMetrics) at a place [dx, dy, anchor] of a node at x, y (pixels of the screen): font
  // size f, stretched by g about its centre (slider "Font size", CSS scale of the names)
  function nameBox(m, f, g, x, y, [dx, dy, anchor]) {
    const sx = x + dx - (anchor === "end" ? 1 : anchor === "middle" ? 0.5 : 0) * m.adv * f, cx = ((m.x0 + m.x1) / 2) * f, cy = ((m.y0 + m.y1) / 2) * f;
    const hw = ((m.x1 - m.x0) / 2) * f * g, hh = ((m.y1 - m.y0) / 2) * f * g;
    return { left: sx + cx - hw, right: sx + cx + hw, top: y + dy + cy - hh, bottom: y + dy + cy + hh };
  }
  // Which nodes show and where their names stand: one decision for map, focus and areas side by side (todo B260; user,
  // 12 November 2026: "Es geht nicht nur um Integer, sondern allgemein! Das Label HAT Platz wo ist das Problem"; before
  // todos B235, B241, B257: user, 7 November 2026: "Beim Zoomen werden jederzeit so viele Knoten angezeigt wie gut Platz haben,
  // bei gewählter Knoten- und Schriftgröße"). In the order of the decision (keep first; with "Show all edges" (links) the
  // candidates joined by an edge of the kind chosen to another candidate, and the partners of a candidate shown at once after
  // it; then the more important first, then by ord) a candidate shows if (1) its shape overlaps no shape and no name of a
  // candidate shown (touching allowed) and (2) its whole name, else its short form, stands free at one of its places (namePlaces): inside the
  // frame, over none of the boxes taken (names of areas, subareas and marks, the panels over the picture: frame.blocks) and
  // over no name and no shape of a candidate shown. The name then stands at that place. Which free place (todo B299; user,
  // 13 November 2026: "Warum springt das Label von Fund. TH. Alg. ohne Not zwischen zwei Zoomstufen von links nach rechts und
  // verdeckt dadurch "Graph". Links IST genug Platz."): the places are tried with the place of the name in the decision before
  // first (o.sides, the decision before as the caller keeps it, keepSides), then in the order of namePlaces. The place
  // before is kept while it is free and covers neither the shape nor the name before of a rival; else the free place that
  // displaces least is taken (the first of them). Rivals are the candidates not decided yet that were shown before or are at
  // least as important, whose shape no object shown covers yet; a place displaces 100 for a rival whose shape it covers, 10
  // for one whose name at its place before it covers (both only while the whole name of the rival still has a free place
  // beside it), and for every rival the share of its places it covers. keep (the
  // selected node) and always
  // (methods, which take no part in the room) show in any case, a name only where it is free; o.all ("Show all nodes") shows
  // every candidate. Without names (o.names false or no measures) only (1) counts. A candidate with linkable false (hidden
  // afterwards by the menus of the kinds or the chips) takes room as any other, but takes no precedence and gives none.
  //   cands: [{ x, y, r, kind, ext?, imp, ord, keep?, always?, obstacle?, key?, id?, linkable?, places, m?, m1? }] in pixels
  //          of the screen (centre, radius; id the key of the memory of the sides; places of namePlaces; m, m1 the measures of
  //          the whole and the short name, nameMetrics); obstacle (with always): the shape stands in the way of every name and
  //          shape from the start, not only once the candidate is decided (the hexagons of the subareas, todo B552)
  //   o: { font (size of the names in pixels), gnf (stretch of the slider "Font size"), frame { left, right, top, bottom,
  //        blocks }, taken [boxes], all, names, links (null or Map key → set of the keys of its partners, roomLinks), sides
  //        (null or the decision before, keepSides: Map id → index of the place of its name, -1 shown without a name) }
  //   returns Map cand → { place, at, short } for every candidate shown, place null without a name, at its index in places,
  //   in the order of the decision
  //   cand.ring (the road map view, todo B667): the radius in pixels of the white circle round the shape (NODE_DRAW.ring); the
  //   candidate then takes the room of that circle
  function placeNodes(cands, o) {
    const TOL = 0.5, CELL = 40, grid = new Map(), out = new Map(), f = o.font, g = o.gnf || 1, fr = o.frame, sides = o.sides || null;
    // the objects in cells of 40 px (numeric keys); an object { b (box), t (type: "box", "circle" with x, y, R, "diamond"
    // with x, y, a, "poly" with poly), shape?, c?, name? }; grid holds the objects shown, ahead the candidates (their shapes
    // and their names at the place of the decision before), read only for those not decided yet
    const each = (b, fn) => { for (let cx = Math.floor(b.left / CELL), x1 = Math.floor(b.right / CELL); cx <= x1; cx++) for (let cy = Math.floor(b.top / CELL), y1 = Math.floor(b.bottom / CELL); cy <= y1; cy++) if (fn(cx * 100003 + cy)) return true; return false; };
    const addTo = (G, ob) => each(ob.b, (k) => { let L = G.get(k); if (!L) G.set(k, (L = [])); L.push(ob); return false; });
    const add = (ob) => addTo(grid, ob);
    const polyOf = (q) => (q.t === "box" ? [[q.b.left, q.b.top], [q.b.right, q.b.top], [q.b.right, q.b.bottom], [q.b.left, q.b.bottom]] : q.t === "poly" ? q.poly
      : q.t === "diamond" ? [[q.x + q.a, q.y], [q.x, q.y + q.a], [q.x - q.a, q.y], [q.x, q.y - q.a]] : ngon(12, q.R / Math.cos(Math.PI / 12), 0).map(([x, y]) => [q.x + x, q.y + y]));
    // the distance of a point from a box, along the axes
    const gapX = (x, b) => Math.max(0, b.left - x, x - b.right), gapY = (y, b) => Math.max(0, b.top - y, y - b.bottom);
    // whether two objects overlap by more than TOL (touching allowed): exact for boxes, circles and diamonds among each
    // other, else the separating axes of their polygons
    function meets(p, q) {
      if (!(p.b.left < q.b.right - TOL && q.b.left < p.b.right - TOL && p.b.top < q.b.bottom - TOL && q.b.top < p.b.bottom - TOL)) return false;
      if (p.t === "box" && q.t === "box") return true;
      if (p.t !== "box" && q.t === "box") return meets(q, p);
      if (p.t === "box" && q.t === "circle") return Math.hypot(gapX(q.x, p.b), gapY(q.y, p.b)) < q.R - TOL;
      if (p.t === "box" && q.t === "diamond") return gapX(q.x, p.b) + gapY(q.y, p.b) < q.a - TOL * Math.SQRT2;
      if (p.t === "circle" && q.t === "circle") return Math.hypot(p.x - q.x, p.y - q.y) < p.R + q.R - TOL;
      if (p.t === "diamond" && q.t === "diamond") return Math.abs(p.x - q.x) + Math.abs(p.y - q.y) < p.a + q.a - TOL * Math.SQRT2;
      return polysMeet(polyOf(p), polyOf(q), TOL);
    }
    // whether ob meets an object of the grid that passes the test which
    const hits = (ob, which) => { const seen = new Set(); return each(ob.b, (k) => { for (const q of grid.get(k) || []) { if (seen.has(q)) continue; seen.add(q); if (which(q) && meets(ob, q)) return true; } return false; }); };
    (o.taken || []).concat(fr.blocks || []).forEach((b) => add({ t: "box", b: { left: b.left, right: b.right, top: b.top, bottom: b.bottom } }));
    // the shape of a candidate (shapePoly; a circle and a diamond without a polygon)
    function shapeOf(c) {
      const fm = formOf(c.kind);
      if (c.ring) return { t: "circle", x: c.x, y: c.y, R: c.ring, b: { left: c.x - c.ring, right: c.x + c.ring, top: c.y - c.ring, bottom: c.y + c.ring }, c, shape: true };
      if (fm === "circle") return { t: "circle", x: c.x, y: c.y, R: c.r, b: { left: c.x - c.r, right: c.x + c.r, top: c.y - c.r, bottom: c.y + c.r }, c, shape: true };
      if (fm === "diamond") { const a = 1.2 * c.r; return { t: "diamond", x: c.x, y: c.y, a, b: { left: c.x - a, right: c.x + a, top: c.y - a, bottom: c.y + a }, c, shape: true }; }
      const poly = shapePoly(c.kind, c.r, c.ext).map(([x, y]) => [c.x + x, c.y + y]);
      let l = Infinity, r = -Infinity, t = Infinity, bt = -Infinity;
      poly.forEach(([x, y]) => { if (x < l) l = x; if (x > r) r = x; if (y < t) t = y; if (y > bt) bt = y; });
      return { t: "poly", poly, b: { left: l, right: r, top: t, bottom: bt }, c, shape: true };
    }
    const shapes = new Map(cands.map((c) => [c, shapeOf(c)]));
    // the shapes of the obstacles first (todo B552): no name of an earlier candidate is laid over them
    cands.forEach((c) => { if (c.always && c.obstacle) add(shapes.get(c)); });
    const inside = (b) => b.left >= fr.left && b.right <= fr.right && b.top >= fr.top && b.bottom <= fr.bottom;
    const links = o.links, byKey = new Map();
    if (links) cands.forEach((c) => { if (c.key != null && c.linkable !== false) byKey.set(c.key, c); });
    const partners = (c) => { const L = links && links.get(c.key), P = []; if (L) L.forEach((k) => { const q = byKey.get(k); if (q && q !== c) P.push(q); }); return P; };
    const lk = new Map(cands.map((c) => [c, links && c.linkable !== false && partners(c).length ? 1 : 0]));
    // pref: the nodes of an area selected come before the others (todo B819)
    const rank = (p, q) => (q.keep ? 1 : 0) - (p.keep ? 1 : 0) || (q.pref ? 1 : 0) - (p.pref ? 1 : 0) || lk.get(q) - lk.get(p) || q.imp - p.imp || p.ord - q.ord;
    const order = cands.slice().sort(rank), done = new Set();
    // the place of the name in the decision before (index into places), null without one; whether c was shown then
    const before = (c) => { const k = sides && c.id != null ? sides.get(c.id) : null; return k != null && c.places[k] ? k : null; };
    const shownBefore = (c) => !!sides && c.id != null && sides.has(c.id);
    // The rivals of the names: every candidate with its shape, its name at its place before and the boxes of its name at all
    // its places (reach: their hull), in one grid per level: 0 the candidates shown before, else the importance 1 to 5, so
    // that a name of c reads only the levels of its rivals (shown before or at least as important as c); a grid is built
    // when it is first read
    const level = (c) => (shownBefore(c) ? 0 : Math.max(1, Math.min(5, Math.round(c.imp) || 1)));
    const byLevel = [[], [], [], [], [], []], ahead = [], boxes = new Map();
    if (o.names) cands.forEach((c) => { if (!c.keep && !c.always) byLevel[level(c)].push(c); });
    function aheadOf(l) {
      if (ahead[l]) return ahead[l];
      const G = (ahead[l] = new Map());
      byLevel[l].forEach((c) => {
        addTo(G, shapes.get(c));
        if (!c.m) return;
        const B = c.places.map((pl) => nameBox(c.m, f, g, c.x, c.y, pl)), k = before(c), h = { left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity };
        B.forEach((x) => { if (x.left < h.left) h.left = x.left; if (x.right > h.right) h.right = x.right; if (x.top < h.top) h.top = x.top; if (x.bottom > h.bottom) h.bottom = x.bottom; });
        boxes.set(c, B);
        if (k != null) addTo(G, { t: "box", b: B[k], c, name: true });
        addTo(G, { t: "reach", b: h, B, c });
      });
      return G;
    }
    const overlap = (a, b) => a.left < b.right - TOL && b.left < a.right - TOL && a.top < b.bottom - TOL && b.top < a.bottom - TOL;
    // What the box b of a name of c displaces among its rivals (not decided yet, shown before or at least as important as c,
    // the shape not covered by an object shown): hard 100 for a rival whose shape it covers and 10 for one whose name at its
    // place before it covers, both only while the rival could still show beside b (its whole name has a place inside the
    // frame, over nothing shown and not over b); soft for every rival the share of its places it covers
    function displaces(b, c) {
      const ob = { t: "box", b }, seen = new Set(), lv = [0].concat([4, 5].filter((l) => l >= Math.round(c.imp)));
      let hard = 0, soft = 0;
      const open = (q) => !hits(shapes.get(q), (x) => !!x.c);
      const could = (q) => (boxes.get(q) || []).some((x) => inside(x) && !overlap(b, x) && !hits({ t: "box", b: x }, (y) => y.c !== q));
      lv.forEach((l) => { const G = aheadOf(l); each(b, (k) => {
        for (const q of G.get(k) || []) {
          if (seen.has(q) || q.c === c || done.has(q.c)) continue;
          seen.add(q);
          if (q.t === "reach") { if (overlap(b, q.b) && open(q.c)) soft += q.B.filter((x) => overlap(b, x)).length / q.B.length; }
          else if (meets(ob, q) && open(q.c) && (q.name || could(q.c))) hard += q.name ? 10 : 100;
        }
        return false;
      }); });
      return { hard, n: hard + soft };
    }
    function decide(c) {
      if (done.has(c)) return false;
      done.add(c);
      const shape = shapes.get(c);
      const free = c.keep || c.always || o.all;
      // the shape over no shape and no name of a candidate shown (names and shapes never overlap, in either order)
      if (!free && hits(shape, (q) => !!q.c)) return false;
      let place = null, at = null, short = false, box = null;
      const named = o.names && c.m;
      if (named) {
        // the place of the decision before first (kept while it is free and displaces no shape and no name), then the order
        // of namePlaces
        const k0 = before(c), all = c.places.map((_, k) => k), tries = k0 == null ? all : [k0].concat(all.filter((k) => k !== k0));
        for (const [m, sh] of [[c.m, false], [c.m1, true]]) {
          if (!m || place) continue;
          let best = null;
          for (const k of tries) {
            const b = nameBox(m, f, g, c.x, c.y, c.places[k]);
            if (!inside(b) || hits({ t: "box", b }, (q) => q.c !== c)) continue;
            const d = displaces(b, c);
            if (!best || d.n < best.n) best = { k, b, n: d.n };
            if (d.n === 0 || (k === k0 && d.hard === 0)) { best = { k, b, n: d.n }; break; }
          }
          if (best) { at = best.k; place = c.places[at]; short = sh; box = best.b; }
        }
      }
      if (named && !place && !free) return false;
      if (!(c.always && c.obstacle)) add(shape);
      if (box) add({ t: "box", b: box, c });
      out.set(c, { place, at, short });
      return true;
    }
    order.forEach((c) => {
      const next = [c];
      while (next.length) {
        const q = next.shift();
        if (decide(q) && links && q.linkable !== false) next.push(...partners(q).filter((p) => !done.has(p)).sort(rank));
      }
    });
    return out;
  }
  // The decision before for the next one (todo B299): for every candidate of cands with an id the index of the place of its
  // name in got (the result of placeNodes), -1 when it is shown without a name; a candidate not shown is removed. sides is the
  // Map the caller keeps in its state (Z.nameSides of area-zoom.js); candidates of other calls (another area side by side)
  // keep their entries.
  function keepSides(sides, cands, got) {
    if (!sides) return;
    cands.forEach((c) => {
      if (c.id == null) return;
      const v = got.get(c);
      if (!v) sides.delete(c.id); else sides.set(c.id, v.at == null ? -1 : v.at);
    });
  }
  // The placement of the names of the copies of a neighbourhood (area-pin.js, its own rule, todo B251): the more important
  // candidates first (then by ord); each takes the first free place of its places with its whole name, else with its short
  // form; free means inside the frame and over no box taken (names, the shapes of the other candidates, the panels).
  //   cands: [{ imp, ord, places, B, adv, B1?, adv1?, box? }]: B the box of the text written at the origin of the node with
  //          anchor start, adv its advance (getComputedTextLength), B1 and adv1 of the short form, box the shape
  //   taken: [{ left, right, top, bottom }]; frame: the same for the picture, optional blocks [{ left, right, top, bottom }]
  //          (the panels over it, nameFrame), taken like the boxes of taken
  //   returns Map cand -> { place, short }
  // The parts of the page over the picture under which no name may lie (todo B242; rule 6 of tests/test-basics.js; user,
  // 7 November 2026, for the names of the areas): the legend, the toolbar, the zoom buttons and the small world map (todo
  // B300). The info card and the panels "Explore", "Display" and "Filters" at the right may cover names (todo B476; user,
  // 17 November 2026: "Die Panels rechts dürfen Namen (aber nicht die Weltkarte in Grundeinstellung) überlappen"; todo B480:
  // "Überlagern ist dann immer erlaubt"), so opening and closing them decides no name again. The legend takes the room of the
  // open legend also while it is folded (todo B476: "seine Position muss auch bei zugeklappter Legende so berechnet werden,
  // als wäre sie auf"): the box of the open legend (legendRoom).
  // The one list for the names of nodes (placeNodes through nameFrame), of the neighbourhood (area-pin.js) and of the areas
  // (placeAreaNames). Returns their boxes on the screen; [] outside a browser.
  const PANELS = ".legende-gruppen, header.leiste, .zoom-knoepfe";
  // a change of the size of a panel (wider, the legend folded with its rows changed) calls the function given to watchPanels
  // (the page decides the room again, area-zoom.js; todo B260): every panel found by panelBoxes is watched from then on
  let panelRO = null, panelCb = null;
  const panelsWatched = new WeakSet();
  function watchPanels(cb) {
    panelCb = cb;
    if (!panelRO && typeof ResizeObserver !== "undefined") panelRO = new ResizeObserver(() => { if (panelCb) panelCb(); });
  }
  // the legend at the left (not the one of the matrix at the right), open or folded: the box of the open legend (its width and
  // height while it was open last, e.__openW and e.__openH), so that folding and opening it change no name (todo B476). Since
  // the legend is small at the start (todo B817) it no longer takes a column down to the lower border.
  function legendRoom(e, r) {
    if (!e.classList.contains("legende-gruppen") || e.classList.contains("rechts")) return r;
    if (!e.classList.contains("zu")) { e.__openW = r.width; e.__openH = r.height; }
    const w = Math.max(r.width, e.__openW || 0), h = Math.max(r.height, e.__openH || 0);
    return { left: r.left, top: r.top, right: r.left + w, bottom: r.top + h, width: w, height: h, x: r.left, y: r.top };
  }
  function panelBoxes() {
    if (typeof document === "undefined") return [];
    const all = [...document.querySelectorAll(PANELS)];
    if (panelRO) all.forEach((e) => { if (!panelsWatched.has(e)) { panelsWatched.add(e); panelRO.observe(e); } });
    return all.filter((e) => {
      if (e.hidden) return false;
      const cs = getComputedStyle(e);
      return cs.display !== "none" && cs.visibility !== "hidden" && +cs.opacity >= 0.02;
    }).map((e) => legendRoom(e, e.getBoundingClientRect())).filter((r) => r.width > 0 && r.height > 0);
  }
  // the frame of the names of a picture (pixels of the screen): the box of its svg, the panels as blocks, each 2 px larger:
  // placeNodes lets boxes touch up to 0.5 px, and the box of a name measured before a web font loaded can be about 1 px
  // narrower than the text drawn (todo B306: "Real number" ended 1.2 px under the card, rule 6)
  // rim (optional): the frame wider than the picture by this share of its width and height on every side (PAN_RIM)
  function nameFrame(svgEl, rim) {
    const R = svgEl.getBoundingClientRect(), PAD = 2, dx = (rim || 0) * R.width, dy = (rim || 0) * R.height;
    const blocks = panelBoxes().map((b) => ({ left: b.left - PAD, right: b.right + PAD, top: b.top - PAD, bottom: b.bottom + PAD }));
    return { left: R.left - dx, right: R.right + dx, top: R.top - dy, bottom: R.bottom + dy, blocks };
  }
  // The rim of the picture decided with it (todo B295; user, 14 November 2026: "Wenn man schnell schwenkt, erscheinen Label erst
  // mit Verzögerung"): while the map is dragged only the view box changes, nodes and names are decided again when the view
  // rests (area-graph-view.js). So that a pan shows nodes and names at once, the decision of map and focus (placeNodes) takes
  // the nodes up to this share of the width and height of the picture outside it, and their names may stand there. The panels
  // over the picture block the names as before; a name of the rim that comes to lie under a panel by the pan gives way when
  // the view rests.
  const PAN_RIM = 0.25;
  // The four edges of a picture as thin boxes, for the names of its rim: a name there stands wholly outside the picture or
  // wholly inside it, never across its border, where it would show cut off (rule 6 of tests/test-basics.js)
  function borderBoxes(svgEl) {
    const R = svgEl.getBoundingClientRect(), dx = PAN_RIM * R.width + 1, dy = PAN_RIM * R.height + 1, h = 0.5;
    return [{ left: R.left - h, right: R.left + h, top: R.top - dy, bottom: R.bottom + dy }, { left: R.right - h, right: R.right + h, top: R.top - dy, bottom: R.bottom + dy },
      { left: R.left - dx, right: R.right + dx, top: R.top - h, bottom: R.top + h }, { left: R.left - dx, right: R.right + dx, top: R.bottom - h, bottom: R.bottom + h }];
  }
  function placeNames(cands, taken, frame) {
    const meets = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
    const order = cands.slice().sort((a, b) => b.imp - a.imp || a.ord - b.ord);
    // the boxes taken in cells of 40 px: a trial looks only at the boxes of the cells it covers
    const CELL = 40, grid = new Map();
    const cellKeys = (b) => { const L = []; for (let cx = Math.floor(b.left / CELL); cx <= Math.floor(b.right / CELL); cx++) for (let cy = Math.floor(b.top / CELL); cy <= Math.floor(b.bottom / CELL); cy++) L.push(cx + "," + cy); return L; };
    const take = (o) => cellKeys(o.b || o).forEach((k) => { let L = grid.get(k); if (!L) grid.set(k, (L = [])); L.push(o); });
    const hit = (b, c) => { for (const k of cellKeys(b)) for (const o of grid.get(k) || []) if (o.c !== c && meets(b, o.b || o)) return true; return false; };
    taken.forEach(take);
    (frame.blocks || []).forEach((b) => take({ left: b.left, right: b.right, top: b.top, bottom: b.bottom }));
    order.forEach((c) => { if (c.box) take({ b: c.box, c }); });
    const inside = (b) => b.left >= frame.left && b.right <= frame.right && b.top >= frame.top && b.bottom <= frame.bottom;
    // the box of a place: the box at the origin moved by dx − a · adv and dy (a = 0, 1, 0.5 for start, end, middle)
    const boxAt = (B, adv, [dx, dy, anchor]) => { const x = dx - (anchor === "end" ? 1 : anchor === "middle" ? 0.5 : 0) * adv; return { left: B.left + x, right: B.right + x, top: B.top + dy, bottom: B.bottom + dy }; };
    const named = new Map();
    order.forEach((c) => {
      for (const [B, adv, sh] of [[c.B, c.adv, false], [c.B1, c.adv1, true]]) {
        if (!B || named.has(c)) continue;
        // keepFirst: the first place is the place the name had before (the selected node, todo B460): kept whatever it covers,
        // as long as it lies in the picture
        for (const [i, pl] of c.places.entries()) { const b = boxAt(B, adv, pl); if (!inside(b) || (hit(b, c) && !(c.keepFirst && i === 0))) continue; take(b); named.set(c, { place: pl, short: sh }); break; }
      }
    });
    return named;
  }

  // ---- events -------------------------------------------------------------------------------------------------------
  // The events of a node: the tooltip shown, moved and hidden (h.host with show(html, ev), move(ev), hide(); h.tip() its
  // html); a click, right click or double click does not reach the picture below, does nothing after a drag (h.dragged()),
  // and a click that is part of a double click does nothing; the tooltip goes before every action. The action comes from the
  // caller (h.enter, h.leave, h.move, h.click, h.right, h.dbl); a click, right click or double click is caught only when the
  // caller gives an action for it.
  // The name of a node takes clicks but no mouse over (todo B454; user, 16 November 2026: "Knotenlabel sollen nicht onmouseover
  // reagieren, aber trotzdem klickbar sein"): the name stands in the layer of names (nodeName, todo B636), outside the group
  // of its node, so the mouse over it reaches no node; its text takes the mouse (class of-nd-maus of its copy, area-graph.css),
  // and the layer gives a click on it to the node (forward).
  function wire(g, h) {
    const host = h.host, hide = () => { if (host) host.hide(); }, dragged = () => !!(h.dragged && h.dragged());
    g.classList.add("nd-maus");
    g.addEventListener("mouseenter", (ev) => { if (host && h.tip) host.show(h.tip(), ev); if (h.enter) h.enter(ev); });
    g.addEventListener("mousemove", (ev) => { if (host) host.move(ev); if (h.move) h.move(ev); });
    g.addEventListener("mouseleave", (ev) => { hide(); if (h.leave) h.leave(ev); });
    if (h.click) g.addEventListener("click", (ev) => { ev.stopPropagation(); if (dragged() || ev.detail > 1) return; hide(); h.click(ev); });
    if (h.right) g.addEventListener("contextmenu", (ev) => { ev.preventDefault(); ev.stopPropagation(); if (dragged()) return; hide(); h.right(ev); });
    if (h.dbl) g.addEventListener("dblclick", (ev) => { ev.stopPropagation(); if (dragged()) return; hide(); h.dbl(ev); });
  }

  // ---- the hit area (browser) ----------------------------------------------------------------------------------------
  // Names take no mouse over (todo B275; a click on a name reaches its node since todo B454, wire above; user, 13 November 2026: "Label sollen doch nicht mehr maussensitiv sein. Was meinst Du?
  // Ein ausreichend großer Hof um die Knoten genügt"; the CSS rule in area-graph.css). Every node gets from drawNode an
  // invisible hit area (path.treffer, transparent fill) after its shape, in the coordinates of the shape: a circle round the
  // centre of the shape with the radius max(radius of the shape + HIT_PAD, HIT_MIN) in pixels of the screen, whatever the
  // zoom. Where two circles overlap, the line between them lies in the middle between the two centres (the nearer centre
  // wins), moved only so far that it cuts neither shape (a shape always belongs to its node; shapes that overlap part in the
  // middle of their overlap). So the hit areas do not overlap, and the order of drawing does not matter. Only hit areas that
  // take the mouse (rendered, visible, pointer-events not none) take part. fitHits reads the screen matrices of all hit areas
  // and writes their outlines. It runs by itself: a MutationObserver on transforms, view boxes, classes, styles and elements
  // (the attribute d of the hit areas is not watched) and a change of the window mark them as changed; they are fitted 60 ms
  // after the last change or at the next move of the mouse (onMove), so the hit areas follow every zoom and every redraw.
  // When hit areas are added, all are fitted at once, before the next picture (a copy of the neighbourhood over its original
  // takes the mouse at once with its full hit area, cut by its neighbours).
  const HIT_PAD = 6, HIT_MIN = 12, HIT_N = 32;
  const HITS = typeof WeakMap !== "undefined" ? new WeakMap() : null;
  let fitTimer = 0, hitWatch = null;
  const f3 = (v) => v.toFixed(3);
  const circleD = (cx, cy, r) => `M${f3(cx + r)},${f3(cy)}A${f3(r)},${f3(r)} 0 1 0 ${f3(cx - r)},${f3(cy)}A${f3(r)},${f3(r)} 0 1 0 ${f3(cx + r)},${f3(cy)}Z`;
  // shapeEl: the shape when it is scaled on its own (map and focus scale the shape, not its group), else the hit area
  // stands in the coordinates of its shapes
  // first: the hit area keeps its whole circle against its neighbours (the copy of the node of a neighbourhood: partners that
  // appear round it do not take the mouse away from it)
  function hitArea(host, kind, r, ext, shapeEl, first) {
    const P = shapePoly(kind, r, ext);
    const xs = P.map((q) => q[0]), ys = P.map((q) => q[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    const rr = formOf(kind) === "circle" ? r : Math.max(...P.map(([x, y]) => Math.hypot(x - cx, y - cy)));
    const h = U().el("path", { class: "treffer", d: circleD(cx, cy, Math.max(rr + HIT_PAD, HIT_MIN)) }, host);
    h.style.fill = "transparent";
    h.style.stroke = "none";
    HITS.set(h, { cx, cy, rr, d: "", shape: shapeEl || null, first: !!first });
    watchHits();
    return h;
  }
  // after a change the hit areas are fitted 60 ms after the last change, or earlier at the next move of the mouse; while the
  // mouse moves and the pictures change (dragging the map) at most every 100 ms
  let fitDirty = false, lastFit = 0;
  function scheduleFit() {
    fitDirty = true;
    clearTimeout(fitTimer);
    fitTimer = setTimeout(() => { if (fitDirty) fitHits(); }, 60);
  }
  function onMove() {
    if (!fitDirty) return;
    const wait = 100 - (performance.now() - lastFit);
    clearTimeout(fitTimer);
    if (wait <= 0) fitHits(); else fitTimer = setTimeout(() => { if (fitDirty) fitHits(); }, wait);
  }
  function watchHits() {
    if (hitWatch) return;
    hitWatch = typeof MutationObserver !== "undefined" ? new MutationObserver(onChange) : {};
    if (hitWatch.observe) hitWatch.observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["transform", "viewBox", "class", "style", "hidden", "width", "height"] });
    window.addEventListener("resize", scheduleFit);
    document.addEventListener("pointermove", onMove, true);
    scheduleFit();
  }
  // hit areas added: all are fitted at once, before the next picture, with their neighbours
  const addsHits = (r) => { for (const n of r.addedNodes) if (n.nodeType === 1 && (n.classList.contains("treffer") || n.getElementsByClassName("treffer").length)) return true; return false; };
  // The tooltip of the page follows the mouse (its style) and gets a new text: no hit area changes by that, but every move
  // counted as a change and fitted all hit areas at the next move of the mouse (todo B295, A1)
  const inTip = (r) => { const e = r.target.nodeType === 1 ? r.target : r.target.parentElement; return !!(e && e.closest && e.closest(".knoten-tip")); };
  function onChange(recs) {
    if (recs.every(inTip)) return;
    if (recs.some((r) => r.type === "childList" && r.addedNodes.length && addsHits(r))) fitHits();
    else scheduleFit();
  }
  // the convex polygon Q (screen pixels) cut to the half-plane (p − c) · u ≤ x
  function clipHalf(Q, c, u, x) {
    const out = [], f = (p) => (p[0] - c.x) * u.x + (p[1] - c.y) * u.y - x;
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b);
      if (fa <= 0) out.push(a);
      if ((fa <= 0) !== (fb <= 0)) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
    }
    return out;
  }
  function fitHits() {
    clearTimeout(fitTimer);
    fitDirty = false;
    lastFit = typeof performance !== "undefined" ? performance.now() : 0;
    if (typeof document === "undefined" || !HITS) return;
    const live = [];
    document.querySelectorAll("path.treffer").forEach((h) => {
      // a hit area not rendered (display none) is left as it is; it is fitted when it is shown (a change of the pictures)
      const H = HITS.get(h);
      if (!H || !h.getClientRects().length) return;
      const m = h.getScreenCTM(), ms = H.shape ? H.shape.getScreenCTM() : m;
      if (!m || !ms) return;
      const k = Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)), ks = Math.sqrt(Math.abs(ms.a * ms.d - ms.b * ms.c));
      if (!(k > 1e-9)) return;
      const cs = getComputedStyle(h), on = cs.pointerEvents !== "none" && cs.visibility === "visible";
      const c = new DOMPoint(H.cx, H.cy).matrixTransform(ms), rs = H.rr * ks;
      live.push({ h, H, m, k, x: c.x, y: c.y, rs, R: Math.max(rs + HIT_PAD, HIT_MIN), on, root: h.ownerSVGElement });
    });
    const on = live.filter((q) => q.on), cell = 2 * Math.max(HIT_MIN, ...on.map((q) => q.R)), grid = new Map();
    const key = (i, j) => i + "," + j;
    on.forEach((q) => { const k = key(Math.floor(q.x / cell), Math.floor(q.y / cell)); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(q); });
    live.forEach((q) => {
      let Q = null;
      if (q.on) {
        const i0 = Math.floor(q.x / cell), j0 = Math.floor(q.y / cell);
        for (let i = i0 - 1; i <= i0 + 1; i++) for (let j = j0 - 1; j <= j0 + 1; j++) for (const o of grid.get(key(i, j)) || []) {
          if (o === q || o.root !== q.root) continue;
          const dx = o.x - q.x, dy = o.y - q.y, d = Math.hypot(dx, dy);
          if (d >= q.R + o.R || d < 0.01) continue;
          // the middle, moved so that it cuts neither shape; against a hit area that comes first, the edge of its circle (but
          // not into the own shape)
          const lo = q.rs, hi = d - o.rs, x = o.H.first && !q.H.first ? Math.max(d - o.R, q.rs) : q.H.first && !o.H.first ? d - Math.max(d - q.R, o.rs) : lo <= hi ? Math.min(hi, Math.max(lo, d / 2)) : (lo + hi) / 2;
          if (x >= q.R) continue;
          if (!Q) { const Rc = q.R / Math.cos(Math.PI / HIT_N); Q = []; for (let n = 0; n < HIT_N; n++) { const a = (2 * Math.PI * n) / HIT_N; Q.push([q.x + Rc * Math.cos(a), q.y + Rc * Math.sin(a)]); } }
          Q = clipHalf(Q, q, { x: dx / d, y: dy / d }, x);
        }
      }
      let dStr;
      if (Q) {
        const inv = q.m.inverse();
        dStr = Q.length < 3 ? "M0,0Z" : "M" + Q.map(([x, y]) => { const p = new DOMPoint(x, y).matrixTransform(inv); return f3(p.x) + "," + f3(p.y); }).join("L") + "Z";
      } else { const p = new DOMPoint(q.x, q.y).matrixTransform(q.m.inverse()); dStr = circleD(p.x, p.y, q.R / q.k); }
      if (dStr !== q.H.d) { q.H.d = dStr; q.h.setAttribute("d", dStr); }
    });
  }
  // the screen box of the shapes of a node, without its hit area and its name
  function shapeRect(g) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    g.querySelectorAll(".form").forEach((f) => { const b = f.getBoundingClientRect(); if (!b.width && !b.height) return; x0 = Math.min(x0, b.left); y0 = Math.min(y0, b.top); x1 = Math.max(x1, b.right); y1 = Math.max(y1, b.bottom); });
    return x0 === Infinity ? g.getBoundingClientRect() : { left: x0, top: y0, right: x1, bottom: y1, width: x1 - x0, height: y1 - y0, x: x0, y: y0 };
  }

  // ---- drawing (browser) --------------------------------------------------------------------------------------------
  // The shape of a kind with its colours (class "form"): the colour of the rim as a style, so that it wins over the rules
  // of the stylesheet; its width an attribute that the stylesheet may refine (0.8 px on map and focus). An outlined kind
  // (a conjecture) is white inside with a visible rim; a kind with a fill of its own (NODE_SHAPES.fillOf: intermediate results
  // and results without a node, light grey; todo B559.7) is filled with it.
  // The sign of a derived kind (NODE_SHAPES.mark, todo B371.7) after the shape, in the same parent, as a path of the class
  // form-mark that takes no mouse: "inner" a white circle of the radius max(0.4 r, 1) in the middle (begun, not finished),
  // "stroke" a line from (−0.75 r, 0.75 r) to (0.75 r, −0.75 r) in the colour of the rim, of the width of the rim, with round
  // ends (given up), "dot" a filled circle of the radius max(0.4 r, 1) in the colour of the area (conditional proof). The hit area and shapePoly stay those of the shape.
  function shape(parent, kind, r, fill, rim, width, cls) {
    const S = NSH(), open = S.outlined(kind), own = S.fillOf ? S.fillOf(kind) : null;
    const f = U().el("path", { class: "form" + (cls ? " " + cls : ""), d: S.path(kind, r), fill: open ? "#fff" : own || fill, "stroke-width": width == null ? 1 : width }, parent);
    if (rim) f.style.stroke = rim;
    if (open) {
      const isVisible = (colour) => colour && !/^(?:none|transparent|white|#fff(?:fff)?|rgb\(255,\s*255,\s*255\))$/i.test(colour);
      f.style.stroke = isVisible(rim) ? rim : isVisible(fill) ? fill : "#4b443b";
      f.style.strokeWidth = (S.form(kind) === "circle" ? 1 : S.rimWidth(r)) + "px";
    }
    const mk = S.mark ? S.mark(kind) : null;
    if (mk === "inner") {
      const q = Math.max(0.4 * r, 1), n = (v) => v.toFixed(2);
      U().el("path", { class: "form-mark", d: `M${n(q)},0A${n(q)},${n(q)} 0 1,1 ${n(-q)},0A${n(q)},${n(q)} 0 1,1 ${n(q)},0Z`, fill: "#fff", stroke: "none", "pointer-events": "none" }, parent);
    } else if (mk === "dot") {
      // a filled dot of the radius max(0.4 r, 1) in the colour of the area (conditional proof, todo B525)
      const q = Math.max(0.4 * r, 1), n = (v) => v.toFixed(2), c = (fill && fill !== "#fff" ? fill : f.style.stroke) || rim || "#555";
      U().el("path", { class: "form-mark", d: `M${n(q)},0A${n(q)},${n(q)} 0 1,1 ${n(-q)},0A${n(q)},${n(q)} 0 1,1 ${n(q)},0Z`, fill: c, stroke: "none", "pointer-events": "none" }, parent);
    } else if (mk === "stroke") {
      const a = (0.75 * r).toFixed(2), c = f.style.stroke || rim || fill || "#555";
      U().el("path", { class: "form-mark", d: `M${-a},${a}L${a},${-a}`, fill: "none", stroke: c, "stroke-width": S.rimWidth(r).toFixed(2), "stroke-linecap": "round", "pointer-events": "none" }, parent);
    }
    return f;
  }
  // The symbol of a node before its name in a list (the card of areas.html; todos
  // B252, B270, B255): an svg.ik-sym with the shape of the kind, radius 5, rim 1; the base colour of its area with the rim of
  // the proof tree (PROOF_TREE.rim), the square of a proof one grey with a white rim. Returns the markup.
  function symbolHtml(kind, colour, options = {}) {
    const s = U().el("svg", { class: options.cls || "ik-sym", viewBox: options.tacit ? "-9 -9 18 18" : "-7 -7 14 14", "aria-hidden": "true" });
    if (kind === "proof") shape(s, kind, 5, proofShade(3), "#fff", 1);
    else shape(s, kind, 5, colour, W.PROOF_TREE.rim(colour), 1);
    if (options.tacit) tacitRing(s, 0, 0, 8);
    return s.outerHTML;
  }
  // The sign of an important place in the road map view (todo B667; user, 23 November 2026: "Imp 4 und 5 in einen kleineren
  // bzw. größeren äußeren weißen Kreis einpassen (als weißer Rand + schwarze Linie ganz aussenrum)"): a white circle of the
  // radius R with a black rim of the width w (default 1.2), centred at 0, 0, as the first child of parent (under the shape);
  // it takes no mouse. RING_PAD: how much larger than the shape the circle is, in pixels, by importance.
  const RING_PAD = { 4: 3, 5: 5.5 };
  function ring(parent, R, w) {
    const c = U().el("circle", { class: "form-ring", cx: 0, cy: 0, r: R.toFixed(2), fill: "#fff", stroke: "#1c1917", "stroke-width": w == null ? 1.2 : w, "pointer-events": "none" }, null);
    parent.insertBefore(c, parent.firstChild);
    return c;
  }
  // A node. item = { cls, data, transform, kind, r, fill?, rim?, base?, t?, depth?, maxDepth?, width?, formCls?,
  // ring?, inner?, name?, nameCls?, hidden? }; without fill the colours of paint(item); ring the radius of a white circle
  // with a black rim under the shape (ring, the road map view, todo B667); data gives the attributes data-<name>;
  // inner puts the shape into a group of its own
  // (the map scales it); name a centred name (nodeName, in the layer of names of its host); hidden: display none. parent may be null. Every node gets its hit area
  // (hitArea) after its shape, in the group of the shape (todo B275); hitFirst: it keeps its whole circle.
  function drawNode(parent, item) {
    const el = U().el, attrs = { class: item.cls || "" };
    Object.keys(item.data || {}).forEach((k) => { attrs["data-" + k] = item.data[k]; });
    if (item.transform) attrs.transform = item.transform;
    const g = el("g", attrs, parent), host = item.inner ? el("g", {}, g) : g, r = item.r;
    if (item.ring) ring(host, item.ring);
    const p = item.fill ? { fill: item.fill, rim: item.rim } : paint(item);
    hitArea(host, item.kind, r, 0, shape(host, item.kind, r, p.fill, p.rim, item.width, item.formCls), item.hitFirst);
    if (item.hidden) g.style.display = "none";
    if (item.name != null) nodeName(g, item.name, { cls: item.nameCls || "zname", anchor: "middle" });
    return g;
  }
  // The name of a node: one text (class o.cls) with <sub>/<sup> as tspans (richText of area-util.js); with o.width one line
  // per result of wrap, each a tspan at o.x moved down by o.lineHeight. o.x, o.y, o.anchor, o.attrs place it.
  function nameText(g, name, o) {
    o = o || {};
    const el = U().el, attrs = Object.assign({}, o.attrs || {});
    if (o.cls) attrs.class = o.cls;
    if (o.anchor) attrs["text-anchor"] = o.anchor;
    if (o.x != null) attrs.x = o.x;
    if (o.y != null) attrs.y = o.y;
    const t = el("text", attrs, g);
    if (!o.width) return U().richText(t, name);
    wrap(name, o.width).forEach((line, i) => { const ts = el("tspan", { x: o.x || 0, dy: i ? o.lineHeight || 12 : 0 }, t); U().richText(ts, line); });
    return t;
  }

  // the text of a name written again into the same element (the short form and back)
  const setName = (t, name) => U().richText(t, name);

  // ---- the layer of names (browser; todo B636) -----------------------------------------------------------------------
  // User, 23 November 2026: "Timeline: ist es unvermeidbar, dass Label durch Knoten verdeckt werden. Liegen sie nicht in
  // verschiedenen Layern?" The name of a node (nodeName) does not stand in the group of its node, where every node drawn later
  // covered it, but in the layer of names (g.nd-namen) of the nearest host above it (nameHost: the group of the nodes of one
  // picture: the nodes of the map, the methods and theories, the inside of an area in focus, a proof graph). The layer is always
  // the last child of its host, so every name lies above every node of the host. In the layer a name stands in copies of the
  // groups from the host down to the group it was given (at): the same transform and style attributes, the classes with the
  // prefix "of-" (rules of area-graph.css that reach a name through its node name the copy, e.g. .of-zknoten:not(.of-zhell)),
  // no data attributes, so that no selector of nodes finds a copy. A MutationObserver on the host keeps the copies equal to their
  // groups (a node taken out of the host: its name is not drawn; a name removed: its copies go) and the layer the last child;
  // syncNames does it at once (before names are measured). Without a host the name stands in at.
  // A click, right click or double click on a name is given to its group at as a new event of the same kind (B454).
  const NAME_OF = typeof WeakMap !== "undefined" ? new WeakMap() : null, NODE_OF = NAME_OF && new WeakMap();
  const BY_EL = NAME_OF && new WeakMap(), BY_TEXT = NAME_OF && new WeakMap(), HOSTS = new Set();
  const nameHost = (h) => { if (!h.__ndNames) h.__ndNames = { el: h, layer: null, recs: new Set(), obs: null }; return h; };
  function hostOf(at) { for (let e = at.parentNode; e; e = e.parentNode) if (e.__ndNames) return e.__ndNames; return null; }
  function layerOf(H) {
    let L = H.layer;
    if (!L || L.parentNode !== H.el) {
      [...H.recs].forEach(dropRec);
      L = H.layer = U().el("g", { class: "nd-namen" }, H.el);
      ["click", "dblclick", "contextmenu"].forEach((type) => L.addEventListener(type, forward));
    } else if (H.el.lastChild !== L) H.el.appendChild(L);
    if (!H.obs && typeof MutationObserver !== "undefined") {
      H.obs = new MutationObserver((ms) => onNames(H, ms));
      H.obs.observe(H.el, { subtree: true, childList: true, attributes: true, attributeFilter: ["transform", "style", "class"] });
    }
    HOSTS.add(H);
    return L;
  }
  function forward(ev) {
    const t = ev.target && ev.target.closest && ev.target.closest("text"), r = t && BY_TEXT.get(t);
    if (!r) return;
    ev.stopPropagation();
    const e2 = new MouseEvent(ev.type, { bubbles: true, cancelable: true, view: window, detail: ev.detail, clientX: ev.clientX, clientY: ev.clientY, screenX: ev.screenX, screenY: ev.screenY, button: ev.button, buttons: ev.buttons, ctrlKey: ev.ctrlKey, shiftKey: ev.shiftKey, altKey: ev.altKey, metaKey: ev.metaKey });
    if (!r.at.dispatchEvent(e2)) ev.preventDefault();
  }
  const ofClasses = (e) => [...e.classList].map((c) => "of-" + c).join(" ");
  const setAttr = (e, k, v) => { if (v == null) { if (e.hasAttribute(k)) e.removeAttribute(k); } else if (e.getAttribute(k) !== v) e.setAttribute(k, v); };
  function syncRec(r) {
    if (!r.wrap || r.wrap.parentNode !== r.H.layer || r.text.parentNode !== r.copies[r.copies.length - 1]) { dropRec(r); return; }
    const chain = [];
    let e = r.at;
    for (; e && e !== r.H.el; e = e.parentNode) chain.unshift(e);
    if (!e) { r.wrap.style.display = "none"; return; }
    if (chain.length !== r.chain.length || chain.some((x, i) => x !== r.chain[i])) { buildCopies(r, chain); return; }
    chain.forEach((x, i) => {
      const c = r.copies[i];
      setAttr(c, "class", (i ? "" : "nd-name ") + ofClasses(x));
      setAttr(c, "transform", x.getAttribute("transform"));
      setAttr(c, "style", x.getAttribute("style"));
    });
  }
  function buildCopies(r, chain) {
    r.chain.forEach((x) => { const s = BY_EL.get(x); if (s) s.delete(r); });
    const el = U().el, copies = [];
    chain.forEach((x, i) => { copies.push(el("g", {}, i ? copies[i - 1] : null)); const s = BY_EL.get(x) || new Set(); s.add(r); BY_EL.set(x, s); });
    copies[copies.length - 1].appendChild(r.text);
    if (r.wrap && r.wrap.parentNode === r.H.layer) r.H.layer.replaceChild(copies[0], r.wrap); else r.H.layer.appendChild(copies[0]);
    Object.assign(r, { chain, copies, wrap: copies[0] });
    syncRec(r);
  }
  function dropRec(r) {
    r.H.recs.delete(r);
    r.chain.forEach((x) => { const s = BY_EL.get(x); if (s) s.delete(r); });
    if (r.wrap && r.wrap.parentNode) r.wrap.remove();
    r.wrap = null;
  }
  // the changes ms of the host H: the names of the groups changed, added or removed synchronised, the layer kept last
  function onNames(H, ms) {
    const L = H.layer, dirty = new Set(), mark = (e) => { const s = BY_EL.get(e); if (s) s.forEach((r) => dirty.add(r)); };
    const gone = (n) => { const r = BY_TEXT.get(n); if (r) dirty.add(r); else if (n.nodeType === 1) n.querySelectorAll("text").forEach((x) => { const q = BY_TEXT.get(x); if (q) dirty.add(q); }); };
    let order = false;
    for (const m of ms) {
      const t = m.target;
      if (L && (t === L || L.contains(t))) { if (m.type === "childList") m.removedNodes.forEach(gone); continue; }
      if (m.type === "childList") { if (t === H.el && m.addedNodes.length) order = true; m.addedNodes.forEach(mark); m.removedNodes.forEach(mark); } else mark(t);
    }
    if (order && L && L.parentNode === H.el && H.el.lastChild !== L) H.el.appendChild(L);
    dirty.forEach((r) => { if (H.recs.has(r)) syncRec(r); });
  }
  // all layers of names in the page equal to their nodes now (the changes the observers have not yet seen); a host no longer
  // in the page leaves the list (its observer goes on; the next name in it brings it back)
  function syncNames() { HOSTS.forEach((H) => { if (!H.el.isConnected) { HOSTS.delete(H); return; } const ms = H.obs ? H.obs.takeRecords() : []; if (ms.length) onNames(H, ms); }); }
  // The name of a node: nameText with the options o in the layer of names of the host above at (o.node the node whose name it
  // is, default at); returns the text.
  function nodeName(at, name, o) {
    o = o || {};
    const H = typeof document !== "undefined" && NAME_OF ? hostOf(at) : null, node = o.node || at;
    if (!H) { const t0 = nameText(at, name, o); if (NAME_OF) { NAME_OF.set(node, t0); NODE_OF.set(t0, node); } return t0; }
    layerOf(H);
    const t = nameText(null, name, o), r = { H, at, node, text: t, chain: [], copies: [], wrap: null };
    H.recs.add(r); BY_TEXT.set(t, r); NAME_OF.set(node, t); NODE_OF.set(t, node);
    const chain = [];
    for (let e = at; e && e !== H.el; e = e.parentNode) chain.unshift(e);
    buildCopies(r, chain);
    return t;
  }
  const nameOf = (node) => (NAME_OF && NAME_OF.get(node)) || null;
  const nodeOf = (text) => (NODE_OF && NODE_OF.get(text)) || null;

  // The number of a step of a proof graph inside its shape (todo B699.2; user, 24 November 2026: "Quadrate so groß, dass die
  // Zahl … hineinpasst"): font the size of the digits (PROOF_GRAPH_TREE.squareOf), white on a filled circle, dark (o.dark) on a
  // light one, o.colour on the white square of a step (todo B699.4). No events. Returns the group g.pt-nummer (o.core: class kern).
  function numberIn(g, n, font, o) {
    o = o || {};
    const c = U().el("g", { class: "pt-nummer" + (o.core ? " kern" : ""), "pointer-events": "none" }, g);
    U().el("text", { y: (font * 0.36).toFixed(2), "text-anchor": "middle", style: `font-size:${font}px;font-weight:700;fill:${o.colour || (o.dark ? "#2b2620" : "#fff")};stroke:none` }, c).textContent = String(n);
    return c;
  }
  // The square of a proof step (todo B699.4; user, 25 November 2026: "Beweisschritte werden weiße Quadrate mit schwarzem Rand und
  // Zahl darin!"): white, rim and number in the colour of the text, a core step (core) the red of STYLEGUIDE.md (--c-core, todo B699.9); stepPaint for the graph
  // (PROOF_TREE.draw), stepHtml(n, o) the same square as a small svg.pt-nr for HTML (the column, the card, tooltips, the legend;
  // o.r the radius of the square of the graph, o.font its digits): one drawer for both (A9)
  const STEP_INK = "#2b2620", STEP_CORE = "#c8372d";
  // a core step is filled with white digits (todo B699.8; user, 25 November 2026: "Kernbeweisschritte voll rot mit weißer Ziffer")
  const stepPaint = (core) => ({ fill: core ? STEP_CORE : "#fff", rim: core ? STEP_CORE : STEP_INK, width: core ? 1.4 : 1.1, ink: core ? "#fff" : STEP_INK });
  function stepHtml(n, o) {
    const P = stepPaint(o.core), w = +(1.7 * o.r).toFixed(2), s = U().el("svg", { class: "pt-nr" + (o.core ? " kern" : ""), viewBox: `${-w / 2} ${-w / 2} ${w} ${w}`, width: w, height: w, "aria-hidden": "true" });
    shape(s, "proof", o.r, P.fill, P.rim, P.width);
    numberIn(s, n, o.font, { core: o.core, colour: P.ink });
    return s.outerHTML;
  }
  // the ring of a step highlighted in a proof graph (todo B509.12.9, B559.17 rule 4): radius R around x, y, no events
  // since todo B559.31 with a pale halo inside and a broader rim, clearly stronger than before; returns the ring
  const stepRing = (parent, x, y, R, square = false) => {
    const tag = square ? "rect" : "circle";
    const geometry = square ? { x: x - R, y: y - R, width: 2 * R, height: 2 * R, rx: 2 } : { cx: x, cy: y, r: R };
    U().el(tag, { ...geometry, class: "pt-schritt-hof", fill: "#b5523b", "fill-opacity": 0.16, stroke: "none", "pointer-events": "none" }, parent);
    return U().el(tag, { ...geometry, class: square ? "pt-schritt-quadrat" : "pt-schritt-ring", fill: "none", stroke: "#b5523b", "stroke-width": 2.6, "pointer-events": "none" }, parent);
  };
  // the mark of a node the text read only assumes tacitly (todo B692.4; user, 24 November 2026: "eine dezente Markierung nur
  // für diese mutmaßlich wenigen"): a thin grey ring of radius R around x, y (class pt-still, area-graph.css), no events
  const tacitRing = (parent, x, y, R) => U().el("circle", { class: "pt-still", cx: x, cy: y, r: R, "pointer-events": "none" }, parent);
  const api = { numberIn, stepPaint, stepHtml, stepRing, tacitRing, TREE_K, PAN_RIM, borderBoxes, radius, paint, proofShade, wrap, namePlaces, shapePoly, polysMeet, nameMetrics, nameBox, placeNodes, keepSides, placeNames, panelBoxes, watchPanels, nameFrame, wire, fitHits, shapeRect, shape, symbolHtml, RING_PAD, ring, drawNode, nameText, setName, nameHost, nodeName, nameOf, nodeOf, syncNames };
  W.NODE_DRAW = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
