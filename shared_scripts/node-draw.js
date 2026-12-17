// The one drawer of all nodes of the page areas.html and of the proof tree (todo B204; user, 11 November 2026: "alle Knoten
// werden mit demselben Code gezeichnet und behandelt"; plan reports/B204 2026-11-11 Ein Zeichner fuer alle Knoten/plan.md).
// Map, focus, areas side by side, methods, the copies of the neighbourhood, the proof tree (also its grid and the sketches of the tree) only call it; what differs between them is only the input they give
// (place, scale, colours, handlers; rule R3 of graphs/CLAUDE.md).
//   State: none (AREA_UTIL is created once at the first call).
//   Depends on: window.NODE_SHAPES (node-shapes.js), window.AREA_UTIL (area-util.js), loaded before.
//   Interface (window.NODE_DRAW; in Node the same object through module.exports):
//     TREE_K                     the scale of the proof tree (importance 5 has the former radius 9 there)
//     radius(imp, scale)         the radius by importance, times scale
//     paint({ kind, base, t, depth, maxDepth }) -> { fill, rim, open }
//                                the one colour rule "colour = origin, lightness = difficulty" (harder darker)
//     proofShade(d)              the grey of a proof by its difficulty d
//     wrap(name, width)          lines of a name; a <sub>…</sub> or <sup>…</sup> is never split
//     namePlaces(r, F, o)        the twelve places of a name round a node of radius r (pixels), o.ext an extension right and up, o.ring a ring
//     shapePoly(kind, r, ext)    the outline of a shape as a convex polygon round its centre (pixels)
//     polysMeet(P, Q, tol)       whether two convex polygons overlap
//     nameMetrics(svg, names, f, cls?) the measures of names at the font size f, divided by f (kept); cls a class of names
//                                with a font of its own (default mk-name)
//     nameBox(m, f, g, x, y, place)   the box of a name at a place of its node (pixels of the screen)
//     (which nodes show and where their names stand: node-room.js, NODE_ROOM.placeNodes and the table of thresholds; todo B1146)
//     placeNames(cands, taken, frame)   the placement of the names of the copies of a neighbourhood (area-pin.js), see there
//     PAN_RIM                    the share of the picture round it that is decided with it (nodes and names ready for a pan)
//     wire(g, h)                 the events of a node (tooltip, click, right click, double click)
//     tipOf(g)                   the tooltip of a wired node g for another element that stands for it (a mountain, todo B1076):
//                                { show(ev), move(ev), hide() }, or null when g has none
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
  // Size = importance everywhere (graphs/CLAUDE.md, 6): the radius of NODE_SHAPES by importance, times the scale of the place
  // (nodeScale on the map and in focus, TREE_K in the tree); the switch "Scale node size by importance" is gone (todo B909)
  const radius = (imp, scale) => NSH().radius(imp) * (scale == null ? 1 : scale);
  // the grey of a proof square by the difficulty d of its proof (3 without a value; todo B697): 1 light, 5 dark
  const proofShade = (d) => `hsl(30, 10%, ${(84 - 62 * (((d || 3) - 1) / 4)).toFixed(0)}%)`;
  const depthT = (d, maxD) => (maxD > 1 ? (d - 1) / (maxD - 1) : 0);
  // Colour = origin, lightness = difficulty (user, 9 November 2026: "Verständlichere Knoten sind hell, komplexere
  // dunkel"): base { h, s } the colour of the area, t = (difficulty − 1) / 4 or null; without a value the logical depth
  // (depth of maxDepth). A proof is grey by its own difficulty. An outlined kind (a conjecture) is white inside, its
  // rim keeps the colour of the rim of the other nodes, so that a light conjecture stays visible (todo B204, task 1).
  // The sign of a proof graph on the map (kind proof-graph, todo B1221) in the colour of its graph, not of its area, and of one
  // size (todo B1234; user, 14 December 2026: "Proof symbole auf Karte nur in den drei Farben gelb, rot, blau, nicht in
  // Gebietsfarben!", "Auch keine verschiedenen Größen"): the colours of the signs of the card (.ps-c-* of area-graph.css)
  // after AREA_INFOCARD_PROOF.bestGraph; null for another kind
  const SIGN_FILL = { yellow: "#d39b12", red: "#c8372d", blue: "#2f6fb3", green: "#2e8b3a", grey: "#9a948a" };
  function proofSignPaint(kind, key) {
    if (kind !== "proof-graph") return null;
    const IP = window.AREA_INFOCARD_PROOF, b = IP && key ? IP.bestGraph(key) : null;
    const colour = SIGN_FILL[b && b.colour] ? b.colour : "grey", fill = SIGN_FILL[colour];
    // the rim in the colour of the sign, so that no white rim takes room from the colour (user, 14 December 2026: "Weiße Kanten
    // nicht auf Kosten der farbigen")
    // colour: the class ps-c-<colour> that area-map-nodes.js sets on the sign, with which area-graph.css fixes the colour
    // (STYLEGUIDE.md K11, todo B1250)
    return { fill, rim: fill, open: false, colour };
  }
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
    const plain = (x) => String(x).replace(/<\/?[A-Za-z][^>]*>/g, ""), out = [];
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
    if (fm === "graph") return [[-1.26 * r, 1.11 * r], [-1.26 * r, 0.39 * r], [-0.36 * r, -1.21 * r], [0.36 * r, -1.21 * r], [1.26 * r, 0.39 * r], [1.26 * r, 1.11 * r]];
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
  // measured). The width of a name without <sub> and <sup> comes from a canvas in the font of the names (measureText; todo
  // B1061: until then one text element per name, 30 000 when the map loaded; test tests/test-name-metrics.js): the box of
  // such a text runs from its start over its advance. Nothing is kept while the fonts are loading; a font loaded later
  // clears all (the page decides again, area-zoom.js).
  const WIDTHS = new Map(), LINES = new Map(), RICH = new Map();
  let canvasFont = null, canvasCtx = null;
  // the names with a class of their own (cls, the subareas in a serif, todo B1137): measured whole as SVG text of that class at
  // 100 px (their font has one optical size, so the measure scales), kept per class and name; the line box with the probe "Hg"
  const OWN = new Map();
  if (typeof document !== "undefined" && document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", () => { WIDTHS.clear(); LINES.clear(); RICH.clear(); OWN.clear(); canvasFont = null; });
  function ownMetrics(svgEl, names, cls) {
    const key = (n) => cls + "\u0001" + n, probe = key("\u0000Hg");
    const need = [...new Set(names.filter((n) => n != null && !OWN.has(key(n))))];
    let got = null;
    if ((need.length || !OWN.has(probe)) && svgEl && typeof document !== "undefined") {
      const keep = !(document.fonts && document.fonts.status === "loading");
      const M = svgEl.getScreenCTM().inverse();
      const g = U().el("g", { class: "name-measure", style: "visibility: hidden", transform: `matrix(${M.a},${M.b},${M.c},${M.d},${M.e},${M.f})` }, svgEl);
      const text = (n) => { const t = nameText(g, n, { cls, x: 0, y: 0, anchor: "start" }); t.style.setProperty("display", "inline", "important"); t.style.scale = "none"; t.style.fontSize = "100px"; return t; };
      const ts = need.map(text), tl = text("Hg");
      got = new Map();
      ts.forEach((t, k) => { const b = t.getBoundingClientRect(), adv = t.getComputedTextLength() / 100, n = need[k]; got.set(key(n), /<su[bp]>/.test(n) ? { x0: b.left / 100, x1: b.right / 100, y0: b.top / 100, y1: b.bottom / 100, adv } : { x0: 0, x1: adv, adv }); });
      const bl = tl.getBoundingClientRect();
      got.set(probe, { y0: bl.top / 100, y1: bl.bottom / 100 });
      g.remove();
      if (keep) got.forEach((m, k) => OWN.set(k, m));
    }
    const get = (k) => OWN.get(k) || (got && got.get(k));
    return names.map((n) => (n == null ? null : /<su[bp]>/.test(n) ? get(key(n)) : Object.assign({}, get(key(n)), get(probe))));
  }
  function nameMetrics(svgEl, names, f, cls) {
    if (cls && cls !== "mk-name") return ownMetrics(svgEl, names, cls);
    const fk = f.toFixed(3), rich = (n) => /<su[bp]>/.test(n);
    const needW = [...new Set(names.filter((n) => n != null && !rich(n) && !WIDTHS.has(n)))];
    const needR = [...new Set(names.filter((n) => n != null && rich(n) && !RICH.has(n + "|" + fk)))];
    const needL = !LINES.has(fk);
    if ((needW.length || needR.length || needL) && svgEl && typeof document !== "undefined") {
      const keep = !(document.fonts && document.fonts.status === "loading");
      const M = svgEl.getScreenCTM().inverse();
      const g = U().el("g", { class: "name-measure", style: "visibility: hidden", transform: `matrix(${M.a},${M.b},${M.c},${M.d},${M.e},${M.f})` }, svgEl);
      const text = (n, size) => { const t = nameText(g, n, { cls: "mk-name", x: 0, y: 0, anchor: "start" }); t.style.display = "inline"; t.style.scale = "none"; t.style.fontSize = size + "px"; return t; };
      const tr = needR.map((n) => text(n, f)), tl = needL ? text("Hg", f) : null;
      const W = new Map(), R = new Map();
      if (needW.length) {
        if (!canvasFont) {
          const cs = getComputedStyle(text("Hg", 100));
          canvasCtx = canvasCtx || document.createElement("canvas").getContext("2d");
          canvasFont = { font: [cs.fontStyle, cs.fontVariantCaps === "normal" ? "" : cs.fontVariantCaps, cs.fontWeight, "100px", cs.fontFamily].filter(Boolean).join(" "), spacing: cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing, kerning: cs.fontKerning || "auto" };
        }
        canvasCtx.font = canvasFont.font;
        if ("letterSpacing" in canvasCtx) canvasCtx.letterSpacing = canvasFont.spacing;
        if ("fontKerning" in canvasCtx) canvasCtx.fontKerning = canvasFont.kerning;
        needW.forEach((n) => { const adv = canvasCtx.measureText(n).width / 100; W.set(n, { x0: 0, x1: adv, adv }); });
      }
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
  // The placement of the names of the copies of a neighbourhood (area-pin.js, its own rule, todo B251): the more important
  // candidates first (then by ord); each takes the first free place of its places with its whole name, else with its short
  // form; free means inside the frame and over no box taken (names, the shapes of the other candidates; never the panels).
  //   cands: [{ imp, ord, places, B, adv, B1?, adv1?, box? }]: B the box of the text written at the origin of the node with
  //          anchor start, adv its advance (getComputedTextLength), B1 and adv1 of the short form, box the shape
  //   taken: [{ left, right, top, bottom }]; frame: the same for the picture (NODE_ROOM.FREE: none), optional blocks
  //          [{ left, right, top, bottom }] taken like the boxes of taken
  //   returns Map cand -> { place, short }
  // The panels over the picture (legend, card, panels, toolbar, zoom buttons, count of the nodes) take no room from any name
  // or node: they only cover them (todo B1148; user, 11 December 2026: "Panels sollen NICHTS verdrängen, nur verdecken", "als
  // gäbe es die Panels nicht"; replaces the lists of todos B242, B300, B476, B1141).
  // The rim of the picture shown with it (todo B295; user, 14 November 2026: "Wenn man schnell schwenkt, erscheinen Label
  // erst mit Verzögerung"): while the map is dragged only the view box changes, nodes and names are decided again when the
  // view rests (area-graph-view.js). So that a pan shows nodes and names at once, map and focus show the nodes up to this
  // share of the width and height of the picture outside it, from the same table of thresholds (todo B1146).
  const PAN_RIM = 0.25;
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
  // A node outside a selected group, area or subarea (class dim-out in svg.dim-outside, area-select-dim.js; todo B1122): its
  // tooltip shows (todo B1187; user, 12 December 2026: "Wenn man in inaktivem Gebiet auf einen Knoten geht, sollte dessen
  // Tooltip erscheinen, nicht der des Gebiets"), but it gives no preview, and a click, right click or double click goes to
  // what lies below it (the region of its area, decision 1 a of B1122).
  const dimmed = (g) => !!(g.classList.contains && g.classList.contains("dim-out") && g.closest && g.closest("svg.dim-outside"));
  function passOn(g, ev) {
    const old = g.style.pointerEvents;
    g.style.pointerEvents = "none";
    const below = document.elementFromPoint(ev.clientX, ev.clientY);
    g.style.pointerEvents = old;
    if (below && !g.contains(below)) below.dispatchEvent(new MouseEvent(ev.type, ev));
  }
  function wire(g, h) {
    const host = h.host, hide = () => { if (host) host.hide(); }, dragged = () => !!(h.dragged && h.dragged());
    g.classList.add("nd-maus");
    ["click", "contextmenu", "dblclick"].forEach((type) => g.addEventListener(type, (ev) => {
      if (!dimmed(g)) return;
      ev.stopImmediatePropagation(); ev.preventDefault(); hide(); passOn(g, ev);
    }, true));
    // the tooltip of the node for its name in the layer of names (todo B1065, nameTip below): h.tip, or h.nameTip(ev) where the
    // caller shows the tooltip itself in h.enter
    if (host && (h.tip || h.nameTip)) g.__ndTip = { host, show: h.nameTip || ((ev) => host.show(h.tip(), ev)) };
    g.addEventListener("mouseenter", (ev) => {
      if (host && h.tip) host.show(h.tip(), ev);
      // outside a selection only the tooltip (the one of the name where the caller shows it in h.enter), no preview (todo B1187)
      if (dimmed(g)) { if (!h.tip && h.nameTip) h.nameTip(ev); return; }
      if (h.enter) h.enter(ev);
    });
    g.addEventListener("mousemove", (ev) => { if (host) host.move(ev); if (h.move) h.move(ev); });
    g.addEventListener("mouseleave", (ev) => { hide(); if (h.leave && !dimmed(g)) h.leave(ev); });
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
    fitTimer = setTimeout(() => { if (fitDirty && !held) fitHits(); }, 60);
  }
  // During a gesture of the map (applyView of area-graph-view.js with provisional) the hit areas are held: no change and no
  // move of the mouse fits them; settleView releases them and they are fitted in the next frame (todo B1061; until then
  // every move while dragging fitted all of them). A hold ends by itself HOLD_MS after it was last set.
  const HOLD_MS = 1000;
  let held = false, holdTimer = 0, fitFrame = 0;
  function holdHits(on) {
    clearTimeout(holdTimer);
    if (on) { held = true; holdTimer = setTimeout(() => holdHits(false), HOLD_MS); return; }
    if (!held) return;
    held = false;
    fitNextFrame();
  }
  // fitted in the next frame, before its picture, in the task of the frame and not in that of the change (todo B1061: the
  // nodes of the map added in one task of the load fitted there made it take over 1 s)
  function fitNextFrame() {
    fitDirty = true;
    if (!fitFrame) fitFrame = requestAnimationFrame(() => { fitFrame = 0; if (fitDirty && !held) fitHits(); });
  }
  function onMove() {
    if (!fitDirty || held) return;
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
  // hit areas added: all are fitted before the next picture, with their neighbours
  const addsHits = (r) => { for (const n of r.addedNodes) if (n.nodeType === 1 && (n.classList.contains("treffer") || n.getElementsByClassName("treffer").length)) return true; return false; };
  // The tooltip of the page follows the mouse (its style) and gets a new text: no hit area changes by that, but every move
  // counted as a change and fitted all hit areas at the next move of the mouse (todo B295, A1)
  const inTip = (r) => { const e = r.target.nodeType === 1 ? r.target : r.target.parentElement; return !!(e && e.closest && e.closest(".knoten-tip")); };
  function onChange(recs) {
    if (held) { fitDirty = true; return; }
    if (recs.every(inTip)) return;
    if (recs.some((r) => r.type === "childList" && r.addedNodes.length && addsHits(r))) fitNextFrame();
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
  // form-mark that takes no mouse: "inner" a white circle of the radius 0.4 r in the middle (begun, not finished),
  // "stroke" a line from (−0.75 r, 0.75 r) to (0.75 r, −0.75 r) in the colour of the rim, of the width 0.25 r, with round
  // ends (given up), "dot" a filled circle of the radius 0.4 r in the colour of the area (conditional proof). Every measure of a
  // sign is a share of r and has no lower bound: the map draws a node with a small r in its own units and scales it up, so a
  // bound of 1 made the dot larger than the circle and a conjecture looked like a theorem (todo B924, S387). The hit area and shapePoly stay those of the shape.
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
      const q = 0.4 * r, n = (v) => v.toFixed(3);
      U().el("path", { class: "form-mark", d: `M${n(q)},0A${n(q)},${n(q)} 0 1,1 ${n(-q)},0A${n(q)},${n(q)} 0 1,1 ${n(q)},0Z`, fill: "#fff", stroke: "none", "pointer-events": "none" }, parent);
    } else if (mk === "dot") {
      // a filled dot of the radius 0.4 r in the colour of the area (conditional proof, todo B525; no lower bound, todo B924)
      const q = 0.4 * r, n = (v) => v.toFixed(3), c = (fill && fill !== "#fff" ? fill : f.style.stroke) || rim || "#555";
      U().el("path", { class: "form-mark", d: `M${n(q)},0A${n(q)},${n(q)} 0 1,1 ${n(-q)},0A${n(q)},${n(q)} 0 1,1 ${n(q)},0Z`, fill: c, stroke: "none", "pointer-events": "none" }, parent);
    } else if (mk === "stroke") {
      const a = (0.75 * r).toFixed(3), c = f.style.stroke || rim || fill || "#555";
      U().el("path", { class: "form-mark", d: `M${-a},${a}L${a},${-a}`, fill: "none", stroke: c, "stroke-width": (0.25 * r).toFixed(3), "stroke-linecap": "round", "pointer-events": "none" }, parent);
    }
    return f;
  }
  // The symbol of a node before its name in a list (the card of areas.html; todos
  // B252, B270, B255): an svg.ik-sym with the shape of the kind, radius 5, rim 1; the base colour of its area with the rim of
  // the proof tree (PROOF_TREE.rim), the square of a proof one grey with a white rim. Returns the markup. options: cls (default
  // ik-sym), width and height in pixels (attributes of the svg; without them the CSS of cls sizes it; todo B1011).
  function symbolHtml(kind, colour, options = {}) {
    const attrs = { class: options.cls || "ik-sym", viewBox: "-7 -7 14 14", "aria-hidden": "true" };
    if (options.width) { attrs.width = options.width; attrs.height = options.height || options.width; }
    const s = U().el("svg", attrs);
    if (kind === "proof") shape(s, kind, 5, proofShade(3), "#fff", 1);
    else shape(s, kind, 5, colour, W.PROOF_TREE.rim(colour), 1);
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
      ["mouseover", "mousemove", "mouseout", "mousedown"].forEach((type) => L.addEventListener(type, nameTip));
    } else if (H.el.lastChild !== L) H.el.appendChild(L);
    if (!H.obs && typeof MutationObserver !== "undefined") {
      H.obs = new MutationObserver((ms) => onNames(H, ms));
      H.obs.observe(H.el, { subtree: true, childList: true, attributes: true, attributeFilter: ["transform", "style", "class"] });
    }
    HOSTS.add(H);
    return L;
  }
  // The tooltip of a name (todo B1065; user, 9 December 2026: "Auch Knotenlabel sollen mit 0.5-1sec Verzögerung den Tooltip
  // zeigen, etwas später als die Knoten selbst"): resting NAME_TIP_DELAY ms on a name shows the tooltip of its node (the one
  // of wire, through the same host); leaving the name or pressing the mouse hides it. No highlight, no preview: only the
  // tooltip; the node itself shows its tooltip at once.
  const NAME_TIP_DELAY = 800;
  let nameTimer = 0, nameShown = null, nameEv = null, tipText = null;
  function nameTip(ev) {
    const t = ev.target && ev.target.closest && ev.target.closest("text"), r = t && BY_TEXT.get(t);
    let w = null;
    for (let e = r && r.at; e && !w; e = e.parentNode) w = e.__ndTip || null;
    const stop = () => { clearTimeout(nameTimer); nameTimer = 0; tipText = null; if (nameShown) { nameShown.host.hide(); nameShown = null; } };
    if (ev.type === "mousedown") { stop(); return; }
    if (ev.type === "mouseout") { const to = ev.relatedTarget && ev.relatedTarget.closest && ev.relatedTarget.closest("text"); if (to !== t) stop(); return; }
    if (!w) return;
    nameEv = ev;
    if (ev.type === "mousemove") { if (nameShown) nameShown.host.move(ev); return; }
    if (t === tipText && (nameTimer || nameShown)) return;
    stop();
    tipText = t;
    nameTimer = setTimeout(() => { nameTimer = 0; if (!t.isConnected) return; w.show(nameEv); nameShown = w; }, NAME_TIP_DELAY);
  }
  // the tooltip of a wired node for another element (todo B1076): the same as at the node and at its name (R3)
  function tipOf(g) {
    const w = g && g.__ndTip;
    return w ? { show: (ev) => w.show(ev), move: (ev) => w.host.move(ev), hide: () => w.host.hide() } : null;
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
  // Zahl darin!"): white, rim and number in the colour of the text, a core step (core) the red of STYLEGUIDE.md (--c-core, todo B699.9); stepPaint its colours,
  // stepHtml(n, o) the square as a small svg.pt-nr for HTML (the column, the card, the legend; o.r the radius of the square,
  // o.font its digits): the one drawer of the number of a step (A9)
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
  // the mark of a statement the text read only assumes tacitly (todo B692.4): the small grey raised word "tacit" after its name,
  // on the card, in "Used results", in the right column and in the legend (todo B970; user, 5 December 2026, S406: „kleines
  // Zeichen ist besser“, „B970 wie empfohlen“); it replaces the grey ring around the sign, which looked like the signs of claimed
  // and conditional statements. tacitHtml(on) -> the markup with a leading space, or "" when on is false
  const tacitHtml = (on) => (on ? ' <sup class="pt-still">tacit</sup>' : "");
  const api = { numberIn, stepPaint, stepHtml, stepRing, tacitHtml, TREE_K, PAN_RIM, radius, paint, proofSignPaint, proofShade, wrap, namePlaces, shapePoly, polysMeet, nameMetrics, nameBox, placeNames, wire, tipOf, fitHits, holdHits, shapeRect, shape, symbolHtml, RING_PAD, ring, drawNode, nameText, setName, nameHost, nodeName, nameOf, nodeOf, syncNames };
  W.NODE_DRAW = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
