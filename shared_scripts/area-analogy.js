// The analogies on the page areas.html as objects of their own (todo B486; plan reports/B486 2026-11-17 Woerterbuecher/plan.md,
// P4 to P8, P12 to P14; user, 17 November 2026: "Analogie-Kante muss klickbar sein (anders als andere Kanten), evtl. ein Knoten
// in der Mitte"): the waves of the dictionaries with their book, the invisible twins that let every analogy wave take the
// mouse, and the one drawer of the highlight of an analogy (R3, R10: the mouse over shows it provisionally, a click holds it).
//   Target { kind: "analogy", key, pair? }: key a dictionary "<prefix>:<id>" (AREA_DATA.analogyIndex) or a single analogy pair
//   "<a>~<b>" between two theories (AREA_DATA.analogyPair, analogyShown; todo B566); pair the key of a row of the dictionary.
//   Waves of the dictionaries (P4, P5, P13, P14): drawn while the kind of edges "analogy" is chosen, the kind is switched on (as
//   every kind of edges; todo B612.3) or the dictionary is selected, and, on the whole map, the group of their ends is shown
//   (Subareas or Theories; todo B494), on the whole map between
//   the hexagons of the two subareas (or the pentagons of the two theories), in focus from the hexagon of the area in focus to
//   the point of the other area (between two hexagons when both lie in it); the ends get the class ana-ende, which shows them
//   although the buttons Subareas and Theories are off (area-graph.css; the theories are drawn by area-map-nodes.js through
//   forcedPlaced). A subarea of the data that is no subarea of its own on the page (its class under "Smaller classes") has no
//   wave (P14, warning R-h of check-relations.js). The book (kind "dictionary" of node-shapes.js) stands at the point t = 0.5
//   of the curve, 16 × 11 px at every zoom; a second dictionary between the same ends moves its book 18 px along the normal.
//   Twins (P7): a path with the line of the wave, transparent, 10 px wide, class ana-treffer, in the layer of the edges below
//   the nodes; the mouse over shows the tooltip and, after HOVER_DELAY, the highlight; click and right click select, double
//   click enlarges (area-select.js).
//   Highlight (P8): a layer g.schwebe-praemissen.ana-hervorhebung over the unchanged picture (class hover-solo, as the
//   neighbourhood of a node): copies of the two ends, the strong wave and the book of a dictionary; with a row chosen, and of a
//   single pair, only the copies of the two nodes of the pair with their names and their wave (todo B521). The
//   copies act as their originals (copyEvents of area-pin.js; the hexagons pass their events on themselves).
//   Under any highlight (hover-solo) the layer of the waves stays, paler, with copies of the ends as their stand-ins (todo B495).
//   State: the layer of the waves, the geometry of the waves drawn, the layer of the highlight, the ends with a copy (standIns).
//   deps: objects of the root (svg, state, Z, api, MN), util (area-util.js), methodClass, mapLayout, unitOf (area-geometry.js),
//         nodeScale, tipHost (area-nodes.js), drawRef (area-view.js), copyOf, copyEvents (area-pin.js), subareaPlace
//         (area-interior.js), placedAt (area-map-nodes.js), callbacks click, hoverEnter, hoverLeave, openTarget.
//   api: draw, clear, forcedPlaced, joins, wirePair, highlight, box, midpoint, endsOf, known.
// Loaded after area-pin.js and before area-select.js (list extra of tests/make-overview.js).
(function () {
  "use strict";
  window.AREA_ANALOGY = { create(deps) {
    const { svg, state, Z, api, MN, util, methodClass, mapLayout, unitOf, nodeScale, tipHost, drawRef, copyOf, copyEvents, subareaPlace, placedAt, click, hoverEnter, hoverLeave, openTarget } = (window.AREA_DEPS || ((d) => d))(deps, "area-analogy.js");
    const { edgeCurve, edgePath, el, richHtml } = util;
    const D = () => window.AREA_DATA.get(), AI = () => D().analogyIndex();
    const BOOK_R = 7, HEX_R = 7, RIM = "#d65db1", NL = String.fromCharCode(10);
    const QUAD = /^M(-?[\d.e+-]+),(-?[\d.e+-]+)Q(-?[\d.e+-]+),(-?[\d.e+-]+) (-?[\d.e+-]+),(-?[\d.e+-]+)$/;
    let layer = null, HL = null, drawnG = new Map();
    // on the whole map only while a kind of nodes is shown (Subareas or entities): never beside the points of the areas and
    // their bands (todo B494, rule 5, S163); in focus as before
    const shown = () => state.kinds.has("analogy") && (!!Z.folder || window.AREA_SHOW_RULES.kindShown(state));
    // the rule of every kind of edges (todo B612.3; user, 23 November 2026: "Analogie-Kanten NOK (werden sofort gezeigt, auch
    // ohne show all edges)"): the waves only with the kind switched on (todo B985); the dictionary selected always (todo B531: an analogy
    // selected shows itself, its ends through the class ana-ende whatever the buttons)
    const selectedDict = () => (state.selection && state.selection.kind === "analogy" ? state.selection.key : null);
    // a dictionary on the whole map only while the group of its ends is shown: between subareas with Subareas, between theories
    // with Theories; beside other groups the kind "analogy" shows only the analogies in the neighbourhood (todo B494, bug of
    // 17 November 2026: "Statements angezeigt, o->o ausgewählt, auf x -- x (Analogie) gewechselt. Erwartet: Nichts passiert");
    // the subareas only as hexagons of the subareas ("Show subareas" on), not beside the hexagons of the areas, which show only
    // their bands (todo B1224; user, 14 December 2026: "Wenn Areas angezeigt werden und Analogies ausgewählt: NUR die Bänder
    // anzeigen."); in focus as before
    const groupShown = (A) => (A.between === "theories" ? state.show.has("theories") : window.AREA_SHOW_RULES.subareasChosen(state));
    const drawable = (A) => state.kinds.has("analogy") && (selectedDict() === A.key || (shown() && state.show.has("edges") &&
      (groupShown(A) || !!Z.folder && !window.AREA_SHOW_RULES.kindShown(state))));
    // the subarea of the page "<folder>|<ci>" of an end of the data { folder, cls }, null without one or under "Smaller
    // classes" (P14; the rule of the methods, methodClass)
    function subKey(E) {
      const ci = methodClass(E.folder, { msc: [E.cls] }), P0 = ci >= 0 ? mapLayout(E.folder) : null, c = P0 && P0.classes[ci];
      if (!c) return null;
      const small = c.name === "Smaller classes" || String(c.name || "").includes(NL) || (c.members || []).some((x) => String(x).includes(NL));
      return small ? null : E.folder + "|" + ci;
    }
    // the theories at the ends of the dictionaries whose wave is drawn (P4)
    function forcedPlaced() {
      const out = new Set();
      if (!state.kinds.has("analogy")) return out;
      AI().byKey.forEach((A) => { if (A.between === "theories" && drawable(A)) A.ends.forEach((E) => out.add(E.key)); });
      return out;
    }
    function subareasWithAnalogies() {
      const out = new Set();
      AI().byKey.forEach((A) => {
        if (A.between !== "subareas" || !drawable(A)) return;
        const keys = A.ends.map(subKey);
        if (keys.every(Boolean)) keys.forEach((k) => out.add(k));
      });
      D().analogyEdges().forEach(([a, b]) => {
        const left = MN.subKey.get(a), right = MN.subKey.get(b);
        if (left && right && left !== right) { out.add(left); out.add(right); }
      });
      return out;
    }
    // whether a wave of a dictionary drawn joins the subareas sa and sb of the page (P12)
    let JOIN = null;
    function joins(sa, sb) {
      if (!JOIN) { JOIN = new Map(); AI().byKey.forEach((A) => { if (A.between !== "subareas") return; const k = A.ends.map(subKey); if (!k[0] || !k[1]) return; const j = k.slice().sort().join(">"); if (!JOIN.has(j)) JOIN.set(j, []); JOIN.get(j).push(A); }); }
      return (JOIN.get([sa, sb].sort().join(">")) || []).some(drawable);
    }
    const focusOn = () => !!(Z.folder && svg.classList.contains("gezoomt"));
    // the place of an end at the scale s: { x, y, rad (distance of the line from the centre), g (the element of the end), own
    // (the end lies on the map or in the area in focus) }, null without one
    function endPlace(E, s) {
      const focus = focusOn();
      if (E.type === "subarea") {
        const sk = subKey(E);
        if (!sk) return null;
        const P = focus ? subareaPlace(sk) : MN.subPos && MN.subPos.get(sk);
        if (P) return { x: P.x, y: P.y, rad: (HEX_R + 2) * s, g: P.g, own: true };
        if (!focus) return null;
      } else {
        const q = placedAt(E.key);
        if (q && (!focus || q.g.isConnected)) return { x: q.x, y: q.y, rad: (q.r * nodeScale() + 1.5) * s, g: q.g, own: true };
        if (!focus) return null;
      }
      // in focus an end in another area: the point of that area (as the edges to other areas)
      const folder = E.type === "subarea" ? E.folder : (D().lookupAny(E.key) || { a: {} }).a.folder, u = folder && unitOf(folder);
      return u ? { x: u.x, y: u.y, rad: (u.r || 8) * 0.6, g: u.g || null, own: false } : null;
    }
    // the geometry of every dictionary that can be drawn now: key → { A, ends, d (the curve before the wave), mid (the book) }
    function geometries() {
      const s = api.scale(), out = new Map(), mids = [];
      AI().byKey.forEach((A) => {
        if (!drawable(A)) return;
        const ends = A.ends.map((E) => endPlace(E, s));
        if (!ends[0] || !ends[1] || (!ends[0].own && !ends[1].own)) return;
        const cv = edgeCurve(ends[0], ends[1], ends[0].rad, ends[1].rad, "analogy"), m = QUAD.exec(cv.d);
        if (!m) return;
        const [x0, y0, cx, cy, x2, y2] = m.slice(1).map(Number);
        const at = (t) => ({ x: (1 - t) * (1 - t) * x0 + 2 * t * (1 - t) * cx + t * t * x2, y: (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * cy + t * t * y2 });
        let mid = at(0.5);
        // in focus a wave to another area: the book in the middle of the part of the curve inside the picture (P13)
        if (!ends[0].own || !ends[1].own) {
          const V = api.getView(), pad = 30 * s, inV = (q) => q.x > V.x + pad && q.x < V.x + V.w - pad && q.y > V.y + pad && q.y < V.y + V.h - pad;
          const ts = []; for (let i = 0; i <= 64; i++) if (inV(at(i / 64))) ts.push(i / 64);
          if (ts.length) mid = at((ts[0] + ts[ts.length - 1]) / 2);
        }
        // two books at one place: the second one moves 18 px along the normal of the curve
        if (mids.some((q) => Math.hypot(q.x - mid.x, q.y - mid.y) < 12 * s)) { const tx = x2 - x0, ty = y2 - y0, L = Math.hypot(tx, ty) || 1; mid = { x: mid.x - (ty / L) * 18 * s, y: mid.y + (tx / L) * 18 * s }; }
        mids.push(mid);
        out.set(A.key, { A, ends, d: cv.d, mid });
      });
      return out;
    }
    // ------------------------------------------------------------ tooltips and events
    const nameOf = (k) => { const L = D().lookupAny(k); return L ? L.e.name : k; };
    function tipOf(t) {
      const { mathText } = window.AREA_TIP;
      const A = AI().byKey.get(t.key);
      if (A) return `<b>${richHtml(A.name)}</b><div class="tip-grau">Analogy with dictionary</div>${mathText(A.text, richHtml)}`;
      const P = D().analogyPair(t.key);
      return P ? `<b>${richHtml(nameOf(P.a))} ↔ ${richHtml(nameOf(P.b))}</b>${mathText(P.text, richHtml, "Analogy") || window.AREA_TIP.typeLine("Analogy")}` : "";
    }
    // a wave, its twin or its book: tooltip, mouse over, click and right click (an analogy has no direction), double click
    function wire(e, T) {
      window.NODE_DRAW.wire(e, { host: tipHost, tip: () => tipOf(T), dragged: () => api.dragged(), enter: () => hoverEnter(T), leave: (ev) => hoverLeave(ev), click: () => click(T), right: () => click(T), dbl: () => openTarget(T) });
    }
    // the twin shows exactly while its wave shows (the ends of the wave, area-edge-ends.js)
    const twin = (parent, line, T) => { const h = el("path", { class: "ana-treffer", d: line.getAttribute("d"), "data-ana": T.key }, parent); wire(h, T); if (line.edgeEnds) window.AREA_EDGE_ENDS.link(h, ...line.edgeEnds); return h; };
    const book = (parent, mid, T, s) => { const b = window.NODE_DRAW.drawNode(parent, { cls: "nd-dictionary", data: { ana: T.key }, transform: `translate(${mid.x.toFixed(2)},${mid.y.toFixed(2)}) scale(${s.toFixed(5)})`, kind: "dictionary", r: BOOK_R, fill: "#fff", rim: RIM }); wire(b, T); return b; };
    // the twin of a wave of a single pair drawn by area-map-nodes.js (P7); a pair of a dictionary opens the card of the pair
    function wirePair(line, from, to) {
      const ref = (k) => String(k).replace(/^[a-z]\|/, "");
      twin(line.parentNode, line, { kind: "analogy", key: AI().pairKey(ref(from), ref(to)) });
    }
    // ------------------------------------------------------------ drawing
    // The copies of the ends (todo B495; rule R10, user, 17 November 2026: "Wenn ich unter areas.html#level=areas&uses=analogy
    // einen Knoten anklicke, verschwindet das Buch"): while a highlight hides the nodes of the map (class hover-solo), the layer
    // of the waves stays, paler (area-graph.css). A wave shows only while its ends show (basic rule 1, AREA_EDGE_ENDS), so every
    // end of the map gets a copy in the layer, without key and without events, shown only under hover-solo, as its stand-in.
    let standIns = [];
    function endCopy(parent, g) {
      if (g.standIn) return;
      // the transform from the end to the layer (the group of the copies has none and no CTM while it is hidden)
      const c = g.cloneNode(true), M = parent.parentNode.getCTM(), N = g.getCTM();
      [c, ...c.querySelectorAll("[data-key], [id]")].forEach((x) => { x.removeAttribute("data-key"); x.removeAttribute("id"); });
      c.classList.remove("ana-ende", "nd-maus");
      if (M && N) { const T = M.inverse().multiply(N); c.setAttribute("transform", `matrix(${[T.a, T.b, T.c, T.d, T.e, T.f].map((v) => +v.toFixed(4)).join(",")})`); }
      parent.appendChild(c);
      g.standIn = c;
      standIns.push(g);
    }
    function clear() {
      if (layer) layer.remove();
      standIns.forEach((g) => { delete g.standIn; });
      standIns = [];
      layer = null; drawnG = new Map();
      svg.querySelectorAll(".ana-ende").forEach((x) => x.classList.remove("ana-ende"));
      svg.querySelectorAll(".ana-enden").forEach((x) => x.classList.remove("ana-enden"));
    }
    function draw() {
      clear();
      if (!state.kinds.has("analogy") || !api.isMap() || svg.classList.contains("multi-an")) return;
      const focus = focusOn(), host = focus ? svg.querySelector("g.zoom-ebene g.teilgebiet-knoten") : MN.g;
      if (!host || !host.parentNode) return;
      const s = api.scale();
      layer = el("g", { class: "ana-woerterbuecher" });
      host.parentNode.insertBefore(layer, host);
      drawnG = geometries();
      // the waves and their twins below, the books above all waves (a twin never covers a book)
      const gw = el("g", {}, layer), ge = el("g", { class: "ana-enden-kopien" }, layer), gb = el("g", {}, layer);
      drawnG.forEach((G, key) => {
        const T = { kind: "analogy", key };
        G.ends.forEach((E) => { if (E.own && E.g) { E.g.classList.add("ana-ende"); if (E.g.parentNode) E.g.parentNode.classList.add("ana-enden"); endCopy(ge, E.g); } });
        const line = edgePath(gw, G.d, { kind: "analogy", cls: "kk analogy woerterbuch", colour: "stroke", attrs: { "data-ana": key } });
        // an end at the point of another area (in focus) does not hide the wave: the points may be off there
        window.AREA_EDGE_ENDS.link(line, ...G.ends.filter((E) => E.own).map((E) => E.g));
        twin(gw, line, T);
        window.AREA_EDGE_ENDS.link(book(gb, G.mid, T, s), ...line.edgeEnds);
      });
    }
    // ------------------------------------------------------------ the highlight (P8; R10: one drawer for mouse over and click)
    // a copy of a hexagon passes its events on to its original (the copies of nodes do so through copyEvents)
    function passOn(c, g) {
      ["mouseenter", "mouseleave", "mousemove", "click", "contextmenu", "dblclick"].forEach((type) => c.addEventListener(type, (ev) => {
        ev.stopPropagation();
        if (type === "contextmenu") ev.preventDefault();
        g.dispatchEvent(new MouseEvent(type, { bubbles: false, cancelable: true, clientX: ev.clientX, clientY: ev.clientY, button: ev.button, detail: ev.detail, relatedTarget: ev.relatedTarget }));
      }));
    }
    // the copies of the two nodes of a pair with their names and their wave (P8, P10)
    function drawPair(gl, gn, gt, P, T, pts) {
      const R = drawRef(), s = R.s, ND = window.NODE_DRAW;
      const C = [P.a, P.b].map((k) => { const q = copyOf(k); return q && Object.assign(q, { key: k }); });
      if (!C[0] || !C[1]) return;
      const line = edgePath(gl, edgeCurve(C[0], C[1], (C[0].r + 2) * s, (C[1].r + 2) * s, "analogy").d, { kind: "analogy", cls: "hv-linie", colour: "stroke", attrs: { "stroke-width": (2 * s).toFixed(3), "data-ana": T.key }, clsLast: true });
      const ends = C.map((q) => ND.drawNode(gn, { cls: "hv-knoten", data: { key: q.key }, transform: `translate(${q.x.toFixed(2)},${q.y.toFixed(2)}) scale(${s.toFixed(5)})`, kind: q.kind, r: q.r, fill: q.paint.fill, rim: q.paint.rim }));
      window.AREA_EDGE_ENDS.link(line, ...ends);
      twin(gl, line, T);
      // the names: the first place of the rings of NODE_DRAW.namePlaces whose box meets no name and no shape of the layer
      const meet = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
      const taken = [...gl.parentNode.querySelectorAll("text, path.form")].map((e) => e.getBoundingClientRect()).filter((b) => b.width);
      C.forEach((q) => {
        const t = ND.nameText(gt, nameOf(q.key), { cls: "hv-name", attrs: { "data-key": q.key } });
        t.style.fontSize = (12 * R.f * s).toFixed(3) + "px"; t.style.strokeWidth = (3 * s).toFixed(3) + "px";
        const put = (pl) => { t.setAttribute("x", (q.x + pl[0] * s).toFixed(2)); t.setAttribute("y", (q.y + pl[1] * s).toFixed(2)); t.setAttribute("text-anchor", pl[2] || "start"); return t.getBoundingClientRect(); };
        let done = false;
        for (let k = 0; k < 6 && !done; k++) for (const pl of ND.namePlaces(q.r, R.f, { ring: k })) { const b = put(pl); if (!taken.some((x) => meet(x, b))) { taken.push(b); done = true; break; } }
        if (!done) taken.push(put(ND.namePlaces(q.r, R.f, {})[0] || [q.r + 3, 4, "start"]));
        pts.push({ x: q.x, y: q.y });
      });
    }
    // An analogy alone (todo B521; user, 18 November 2026, S170: "Ausgewähltes Analogie-Paar BUG nicht ausgewähltes wird
    // trotzdem angezeigt"): with a row of a dictionary chosen, or a single analogy pair, the highlight shows only that pair,
    // without the wave, the book and the ends of the dictionary. Under the highlight of every analogy, a dictionary too, the
    // paler layer of the other waves, books and ends goes (class ana-allein of the svg, area-graph.css; todo B531, S172: "Es
    // werden auch andere analogie ausser der gewählten angezeigt"); it comes back when the highlight ends.
    function highlight(t) {
      if (HL) { HL.g.remove(); svg.classList.remove("hover-solo", "ana-allein"); HL = null; }
      if (!t || t.kind !== "analogy") return;
      const A = AI().byKey.get(t.key), row = A && t.pair ? D().analogyPair(t.pair) : null, P = A ? row : D().analogyPair(t.key);
      if (!A && !P) return;
      svg.classList.add("hover-solo", "ana-allein");
      const g = el("g", { class: "schwebe-praemissen ana-hervorhebung" }, svg);
      copyEvents(g);
      const gl = el("g", {}, g), gn = el("g", {}, g), gt = el("g", {}, g), pts = [];
      HL = { g, key: t.key, pts };
      if (P) drawPair(gl, gn, gt, P, { kind: "analogy", key: A ? t.pair : t.key }, pts);
      else {
        const G = geometries().get(A.key);
        if (G) {
          G.ends.forEach((E) => {
            pts.push({ x: E.x, y: E.y });
            if (!E.own || !E.g) return;
            const c = E.g.cloneNode(true);
            c.classList.add("ana-kopie");
            gn.appendChild(c);
            if (!c.hasAttribute("data-key")) passOn(c, E.g);
          });
          const line = edgePath(gl, G.d, { kind: "analogy", cls: "hv-linie woerterbuch", colour: "stroke", attrs: { "data-ana": A.key } });
          twin(gl, line, { kind: "analogy", key: A.key });
          book(gn, G.mid, { kind: "analogy", key: A.key }, api.scale());
        }
      }
    }
    // the box of a target in the coordinates of the map (the goal of a double click): the ends of a dictionary, with a row only
    // its pair (todo B521)
    function box(t) {
      if (!t) return null;
      const pts = [], A = AI().byKey.get(t.key), P = A ? (t.pair ? D().analogyPair(t.pair) : null) : D().analogyPair(t.key);
      const G = A && !P ? geometries().get(A.key) : null;
      if (G) G.ends.forEach((E) => pts.push(E));
      if (P) [P.a, P.b].forEach((k) => { const q = copyOf(k); if (q) pts.push(q); });
      if (!pts.length) return null;
      const xs = pts.map((q) => q.x), ys = pts.map((q) => q.y);
      return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
    }
    const midpoint = (key) => { const G = drawnG.get(key); return G ? { x: G.mid.x, y: G.mid.y } : null; };
    const endsOf = (key) => { const G = drawnG.get(key); return G ? G.ends.map((E) => E.g) : null; };
    const known = (key) => !!AI().byKey.get(key) || !!D().analogyPair(key);
    return { draw, clear, forcedPlaced, subareasWithAnalogies, joins, wirePair, highlight, box, midpoint, endsOf, known };
  } };
})();
