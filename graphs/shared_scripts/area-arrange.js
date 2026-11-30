// The arrangements "Circle" and "Bipartite" of what "Show all edges" draws (todo B163; plan reports/B163 2026-11-18 Circle und
// Bipartite/plan.md, tasks 4 and 5). User, 10 November 2026, screenshot 57: "Wenn "Show all edges" (entweder zwischen Areas,
// Subareas oder Knoten), dann sollen zwei schöne große Knöpfe … aktiv sein, einer für das circle diagramm und einer für das
// bipartite diagram und alle verbundenen Knoten sollen dann auf ihre Positionen"; decided: in the bipartite diagram the used
// nodes of every edge on the left, the using ones on the right, a node that is both appears twice; the circle ordered by group
// or subarea; a second click on the same button leads back. User, 11 November 2026: the circle uses the code of the circle of
// the areas (R3): the geometry comes from area-circle-rules.js, the names of the groups from drawGroupArc of
// area-graph-draw.js. User, 18 November 2026 ("Wie empfohlen"): up to about 40 nodes the names stand flat outside with leaders,
// beyond that radially, names of low importance only while the mouse is over their node; the names of the groups or subareas
// as arcs outside; Bipartite flat, the left column right-aligned, the right column left-aligned.
// User, 18 November 2026: "Die Knöpfe sollen auch funktionieren, wenn show all edges ausgeschaltet ist. Die Toolbar soll sich
// nicht verändern … Die Knöpfe unten rechts sollen bleiben. Die legende soll bleiben. Für den Übergang: Karte -> Kreis;
// Bipartite: 1. Meer verschwindet sofort, Knoten und Kanten bleiben und bewegen sich dann geschmeidig zu ihren Zielorten,
// Gebiete verformen sich gleichzeitig zu Kreissegmenten // Kreis <-> Bipartite: Karte darf zwischendurch nicht auftauchen".
// Every arrangement, also the circle of the areas, is a layer that covers the map at once (an <svg> of its own over the
// picture and under the legend, in pixels of the picture), whose nodes come from the one drawer of all
// nodes (NODE_DRAW), whose edges from edgePath (area-util.js) and whose visibility from AREA_EDGE_ENDS. The connected nodes
// glide from their places on the map to the circle or to the two columns (CR.DURATION, CR.ease) and back; in the circle the
// region of every group glides to its arc (task 5).
//   The regions gliding to their arcs: regionsOf.
//   State: state.arrange of area-graph.js (null, "circle", "bipartite"; changed only by toggle and by the row arrange-blocked
//          of graphs/ACTIONS.md, which takes it back while nothing can be arranged and gives it back after; todo B558, A12), the
//          layer drawn (cur) and the running animation.
//   deps: svg, host (the box of the picture), state, Z, api (of the page: writeHash, setLayout, drawGroupArc), collect(target)
//         (collectShown of area-nodes.js), free() (freeRect of area-view.js), tipHost, edgePath, select(t).
//   api: sync() (after every drawing of the toolbar and of the nodes: the buttons, and the layer following the state),
//        toggle(mode), close(instant), blocked() (nothing can be arranged: the fact arrangeBlocked), info() (for tests).
// Loaded after area-circle-rules.js, node-draw.js and area-util.js and before area-zoom.js (list extra of
// tests/make-overview.js).
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const FS = 11, ARC_FS = 12.5, MAX_NAME = 26, MAX_FLAT = 46;
  window.AREA_ARRANGE = { create(deps) {
    const { svg, host, state, Z, api, collect, free, tipHost, edgePath, select } = (window.AREA_DEPS || ((d) => d))(deps, "area-arrange.js");
    const CR = window.AREA_CIRCLE_RULES, RULES = window.AREA_SHOW_RULES, ND = window.NODE_DRAW;
    const SLOW = () => Math.max(1, +window.AREA_ANIM_SLOW || 1);
    // ------------------------------------------------------------ the buttons (user, 10 November 2026: "Knöpfe für Circle und
    // bipartite in die Toolbar, immer anzeigen, aber nur für show all edges aktivieren"; since 18 November 2026 at the lower right)
    const TIPS = {
      circle: "Circle: the connected nodes on a circle, by group",
      bipartite: "Bipartite: the used nodes of every edge on the left, the using ones on the right",
    };
    const icon = (k) => (k === "circle"
      ? `<svg viewBox="-12 -12 24 24" width="16" height="16"><circle r="9" fill="none" stroke="currentColor" stroke-width="1.4"/>${[0, 1, 2, 3, 4, 5].map((i) => { const a = (i * Math.PI) / 3; return `<circle cx="${(9 * Math.cos(a)).toFixed(1)}" cy="${(9 * Math.sin(a)).toFixed(1)}" r="2.2" fill="currentColor"/>`; }).join("")}<path d="M9,0Q0,0 -4.5,7.8M-4.5,-7.8Q0,0 4.5,7.8" fill="none" stroke="currentColor" stroke-width="1"/></svg>`
      : `<svg viewBox="-12 -12 24 24" width="16" height="16">${[-8, -2.7, 2.7, 8].map((y) => `<circle cx="-8" cy="${y}" r="2.2" fill="currentColor"/><circle cx="8" cy="${y}" r="2.2" fill="currentColor"/>`).join("")}<path d="M-8,-8L8,2.7M-8,-2.7L8,-8M-8,2.7L8,8M-8,8L8,-2.7" stroke="currentColor" stroke-width="1"/></svg>`);
    const bar = document.createElement("span");
    bar.className = "arrange-knoepfe";
    bar.innerHTML = ["circle", "bipartite"].map((m) => `<button class="arrange-knopf" data-arrange="${m}" disabled title="${TIPS[m].replace(/"/g, "&quot;")}">${icon(m)}</button>`).join("");
    ["pointerdown", "wheel", "dblclick"].forEach((t) => bar.addEventListener(t, (ev) => ev.stopPropagation()));
    bar.addEventListener("click", (ev) => { const b = ev.target.closest("button[data-arrange]"); ev.stopPropagation(); if (b && !b.disabled) toggle(b.dataset.arrange); });
    // at the lower right, left of the switch of the road map view, without a caption (user, 18 November 2026: "Knöpfe für circle und Bipartite ohne Beschriftung nach unten rechts neben die Strassenkarte"); hidden with the proof tree and the matrix
    svg.parentNode.appendChild(bar);
    const mount = () => { bar.style.display = state.layout === "matrix" ? "none" : ""; };
    // what an arrangement orders now (AREA_SHOW_RULES.arrangeTarget)
    const target = () => RULES.arrangeTarget(state, { focus: !!Z.folder, matrix: state.layout === "matrix" });
    // A button is usable while there is something to arrange: on the map or in focus (not in the matrix)
    // and an edge of the kind chosen between the nodes shown. The button of the arrangement that stands is always usable (it
    // leads back). While the older layout "circle" of the areas stands (an address with layout=circle) Circle leads back to
    // the map.
    const has = (D) => !!(D && D.nodes.length && D.edges.length);
    function syncButtons(t, D) {
      const old = state.layout === "circle";
      bar.querySelectorAll("button").forEach((b) => {
        const m = b.dataset.arrange, on = RULES.arrangeOn(state, t, m), ok = old ? m === "circle" : on || (!!t && state.layout === "e2" && has(D));
        b.disabled = !ok;
        b.classList.toggle("an", on);
        b.title = TIPS[m];
      });
    }
    // ------------------------------------------------------------ the one transition (R1)
    function toggle(mode) {
      if (state.layout === "circle") { if (mode === "circle") { api.setLayout("e2"); api.writeHash(); } return; }
      const t = target();
      if (!t || state.layout !== "e2") return;
      const D = collect(t);
      if (state.arrange !== mode && !has(D)) return;
      state.arrange = state.arrange === mode ? null : mode;
      api.writeHash();
      if (state.arrange) open(state.arrange, t, true, D); else close(false);
      syncButtons(t, D);
    }
    // after every drawing of the toolbar and of the nodes: the buttons, and the layer follows the state without animation (an
    // address read, "↶ Back", another kind of edges, a filter, another size of the window); nothing to arrange: the layer
    // goes, and the row arrange-blocked of graphs/ACTIONS.md takes state.arrange back until something can be arranged again
    const blocked = () => { const t = target(); return !t || state.layout !== "e2"; };
    function sync() {
      mount();
      const t = target();
      if (anim && anim.closing) return;
      if (blocked()) {
        if (cur) close(true);
        syncButtons(t, null);
        if (state.arrange) api.writeHash();
        return;
      }
      const D = t && state.layout === "e2" ? collect(t) : null;
      syncButtons(t, D);
      if (!state.arrange) { if (cur) close(true); return; }
      if (anim) return;
      const sig = signature(state.arrange, t, D);
      if (!cur || cur.sig !== sig) open(state.arrange, t, false, D);
      else mark();
    }
    const signature = (mode, t, D) => { const F = free(); return [mode, t, F.x0, F.y0, F.x1, F.y1, D ? D.nodes.map((n) => n.id).join(",") : "", D ? D.edges.map((e) => e.a + ">" + e.b + ">" + e.kind + ">" + e.n).join(",") : ""].join("|"); };
    // ------------------------------------------------------------ the places
    // the width of a text estimated from its letters (the serif of the page is about 0.6 em per letter)
    const width = (s, fs) => String(s).length * fs * 0.6;
    const cut = (s, n) => (String(s).length <= n ? String(s) : String(s).slice(0, n - 1).replace(/[\s,;:]+\S*$/, "") + " …");
    // the circle: groups in the order of D.groups, the nodes of a group by importance, then the order of the groups with the
    // least sum of weight × angular distance (CR.optimise); the radius as small as the nodes allow (CR.growRadius) and as large
    // as the free picture with the names; the names after CR.circleLabels; the names of the groups on arcs just outside the
    // nodes, the names of the nodes beyond them
    function circlePlaces(D, used, F) {
      const W = F.x1 - F.x0, H = F.y1 - F.y0, cx = (F.x0 + F.x1) / 2, cy = (F.y0 + F.y1) / 2;
      const byGroup = new Map(D.groups.map((g) => [g.key, []]));
      D.nodes.filter((n) => used.has(n.id)).forEach((n) => { if (!byGroup.has(n.group)) byGroup.set(n.group, []); byGroup.get(n.group).push({ n }); });
      const info = new Map(D.groups.map((g) => [g.key, g]));
      const groups = [...byGroup.entries()].filter(([, g]) => g.length).map(([k, g]) => { g.sort((a, b) => (b.n.imp || 0) - (a.n.imp || 0) || String(a.n.label).localeCompare(String(b.n.label))); g.key = k; g.G = info.get(k) || { key: k, name: "", colour: "#9a9285" }; return g; });
      const units = groups.flat(), at = new Map(units.map((u) => [u.n.id, u]));
      units.forEach((u) => { u.r = u.n.r; });
      const pairs = D.edges.map((e) => [at.get(e.a), at.get(e.b), e.n || 1]).filter((p) => p[0] && p[1] && p[0] !== p[1]);
      const opts = { gap: groups.length > 1 ? 1 : 0 };
      CR.slots(groups, opts);
      CR.optimise(groups, pairs, opts);
      const flat = units.length <= CR.FLAT_MAX, rMax = Math.max(4, ...units.map((u) => u.r));
      const named = groups.length > 1 || (groups[0] && groups[0].G.name), arcBand = named ? ARC_FS * 2.4 : 0;
      const maxW = Math.max(30, ...units.map((u) => width(cut(u.n.label, flat ? MAX_FLAT : MAX_NAME), FS))), nameW = Math.min(maxW, width("x".repeat(MAX_NAME), FS));
      // flat: the arcs of the groups just outside the nodes, the names in a column beyond them; radial: the names just outside
      // the nodes, the arcs beyond the names (there they are longer)
      const band = flat ? rMax + 4 + arcBand : rMax + 6;
      // room round the circle (user, 18 November 2026, S174: "Kreis ist etwas zu gross"), with flat names: above and below
      // the band of the arcs and 28 px, at the sides the names and 16 px
      const Rfit = flat ? Math.min(H / 2 - band - 28, W / 2 - band - 2 * FS - maxW - 16) : Math.min(W, H) / 2 - band - nameW - arcBand - 8;
      // flat: a circle about as large as the free picture allows; radial (many nodes): as large as it allows, the nodes smaller
      // (down to 35 %) where they would overlap on it
      const R = flat ? Math.max(40, Math.min(Math.max(40, Rfit), CR.growRadius(units, 0.85 * Math.max(40, Rfit), (u) => u.r, 4))) : Math.max(40, Rfit);
      const need = flat ? R : CR.growRadius(units, 0, (u) => u.r, 2), k = need > R ? Math.max(0.35, R / need) : 1;
      units.forEach((u) => { u.r *= k; });
      const L = CR.circleLabels(units, { R, fs: FS, cx, cy, importanceOf: (u) => u.n.imp, column: band + FS, off: 5 });
      const arcR = flat ? R + rMax + 2 : R + band + nameW + 4;
      const T = units.map((u, i) => ({ n: u.n, r: u.r, side: "", x: cx + R * Math.cos(u.angle), y: cy + R * Math.sin(u.angle), angle: u.angle, label: L.labels[i] }));
      const step = (2 * Math.PI) / groups.total;
      const arcs = named ? groups.map((g) => {
        const a0 = -Math.PI / 2 + (g.from - 0.4) * step, a1 = -Math.PI / 2 + (g.to + 0.4) * step, r0 = arcR;
        // a name longer than its arc in two lines, each line cut to the arc; no name on an arc with room for less than four letters
        const len = (a1 - a0) * (r0 + ARC_FS), room = Math.floor(len / (ARC_FS * 0.56));
        const lines = room < 4 ? [] : CR.groupLines(g.G.name || "", len, (s) => width(s, ARC_FS * 1.02)).map((l) => cut(l, room));
        return { g: g.G, a0, a1, r0, lines };
      }) : [];
      return { mode: "circle", flat: L.mode === "flat", T, cx, cy, R, arcs, groups };
    }
    // the two columns at 30 % and 70 % of the free picture, the slots of CR.bipartiteColumns spread over its height
    function columnPlaces(D, F) {
      // 50 px at the lower border stay free for the buttons and notes there
      const W = F.x1 - F.x0, H = F.y1 - F.y0, cy = (F.y0 + F.y1) / 2 - 25;
      const res = CR.bipartiteColumns(D.nodes, D.edges, D.groups.map((g) => g.key)), byId = new Map(D.nodes.map((n) => [n.id, n]));
      const rows = Math.max(1, ...res.left.map((x) => x.y + 1), ...res.right.map((x) => x.y + 1));
      const h = Math.min(26, (H - 90) / rows), xl = F.x0 + 0.3 * W, xr = F.x0 + 0.7 * W, T = [];
      const col = (list, x, side) => { const span = (Math.max(0, ...list.map((q) => q.y)) * h) / 2; list.forEach((q) => { const n = byId.get(q.id), y = cy - span + q.y * h; T.push({ n, side, x, y, label: { x: side === "L" ? x - n.r - 5 : x + n.r + 5, y, anchor: side === "L" ? "end" : "start", rotate: 0, leader: null, hidden: false } }); }); };
      col(res.left, xl, "L"); col(res.right, xr, "R");
      // names that would lie over one another: only the most important stay (user, 18 November 2026: "in bipartite überlagern
      // sich die Namen, also zeigen im Zweifel nur die wichtigsten an"), by importance, then by the weight of their edges;
      // the others while the mouse is over their node or a neighbour
      const weight = new Map();
      D.edges.forEach((e) => { weight.set(e.a + "|L", (weight.get(e.a + "|L") || 0) + (e.n || 1)); weight.set(e.b + "|R", (weight.get(e.b + "|R") || 0) + (e.n || 1)); });
      const score = (t) => (t.n.imp || 0) * 1e6 + (weight.get(t.n.id + "|" + t.side) || 0);
      ["L", "R"].forEach((side) => {
        const shown = [];
        T.filter((t) => t.side === side).sort((a, b) => score(b) - score(a) || a.y - b.y).forEach((t) => { if (shown.some((y) => Math.abs(y - t.y) < FS * 1.2)) t.label.hidden = true; else shown.push(t.y); });
      });
      return { mode: "bipartite", T, arcs: [] };
    }
    // ------------------------------------------------------------ the layer
    // hover: the node under the mouse, kept over a drawing of the page in between (the tooltip of an area draws)
    let layer = null, cur = null, anim = null, hover = null;
    const selectedKey = () => (state.selection ? state.selection.key : null);
    const targetOf = (what, id) => (what === "subareas" ? { kind: "subarea", key: id } : what === "areas" ? { kind: "area", key: id } : { kind: "node", key: id });
    function open(mode, t, animated, D0) {
      const D = D0 || collect(t);
      // nothing to arrange now (the page is being built, or no edge of the kind chosen between the nodes shown): the map stays
      // visible and the arrangement waits; the next drawing calls sync again (a change of the kind of edges draws the map in
      // several steps, an edge may be missing in between)
      if (!D || !D.nodes.length || !D.edges.length) { if (layer) close(true); cur = null; return; }
      const F = free(), used = new Set();
      D.edges.forEach((e) => { used.add(e.a); used.add(e.b); });
      const place = mode === "circle" ? circlePlaces(D, used, F) : columnPlaces(D, F);
      if (!layer) {
        layer = el("svg", { class: "arrange-ebene" });
        host.appendChild(layer);
        host.classList.add("arr-an");
        ["pointerdown", "wheel", "dblclick", "contextmenu", "click"].forEach((ty) => layer.addEventListener(ty, (ev) => ev.stopPropagation()));
      }
      const sr = svg.getBoundingClientRect(), hr = host.getBoundingClientRect();
      Object.assign(layer.style, { left: sr.left - hr.left + "px", top: sr.top - hr.top + "px", width: sr.width + "px", height: sr.height + "px" });
      layer.setAttribute("viewBox", `0 0 ${sr.width} ${sr.height}`);
      // from where the nodes start: their places on the map, or (switching between the two) their places in the other one
      const from = new Map();
      if (cur && !animated) cur.items.forEach((x) => from.set(x.t.n.id + "|" + x.t.side, { x: x.t.x, y: x.t.y }));
      else if (cur) cur.items.forEach((x) => { const q = x.at(); from.set(x.t.n.id + "|" + x.t.side, q); if (!from.has(x.t.n.id)) from.set(x.t.n.id, q); });
      layer.innerHTML = "";
      el("rect", { x: 0, y: 0, width: sr.width, height: sr.height, class: "arr-grund" }, layer);
      const gR = el("g", { class: "arr-regionen" }, layer), gA = el("g", { class: "arr-boegen" }, layer), gE = el("g", { class: "arr-kanten" }, layer);
      const gF = el("g", { class: "arr-fuehrungen" }, layer), gN = el("g", { class: "arr-knoten-ebene" }, layer), gL = el("g", { class: "arr-namen" }, layer);
      const items = place.T.map((t) => {
        const n = t.n, st = from.get(n.id + "|" + t.side) || from.get(n.id) || { x: n.x, y: n.y };
        const g = ND.drawNode(gN, { cls: "arr-knoten", data: { key: n.id }, kind: n.kind, r: t.r || n.r, fill: n.fill, rim: n.rim });
        const L = t.label;
        const name = ND.nameText(gL, mode === "circle" ? cut(n.label, place.flat ? MAX_FLAT : MAX_NAME) : n.label, { cls: "arr-name" + (L.hidden ? " verborgen" : ""), x: L.x.toFixed(1), y: L.y.toFixed(1), anchor: L.anchor, attrs: { dy: ".35em", "data-key": n.id } });
        if (L.rotate) name.setAttribute("transform", `rotate(${L.rotate.toFixed(2)} ${L.x.toFixed(1)} ${L.y.toFixed(1)})`);
        const lead = L.leader ? el("path", { class: "arr-fuehrung", d: `M${L.leader[0].toFixed(1)},${L.leader[1].toFixed(1)}L${L.leader[2].toFixed(1)},${L.leader[3].toFixed(1)}`, "data-key": n.id }, gF) : null;
        const x = { t, g, st, name, lead, f: 0 };
        x.at = () => ({ x: st.x + (t.x - st.x) * x.f, y: st.y + (t.y - st.y) * x.f });
        ND.wire(g, { host: tipHost, enter: (ev) => { deps.showKeyTip(n.id, n.tip || (() => n.label), ev); hover = n.id; light(n.id); },
          leave: () => { hover = null; light(selectedKey()); }, click: () => select(targetOf(D.what, n.id)) });
        return x;
      });
      const byEnd = new Map(items.map((x) => [x.t.n.id + "|" + x.t.side, x]));
      const end = (id, side) => byEnd.get(id + "|" + side) || byEnd.get(id + "|");
      const maxN = Math.max(1, ...D.edges.map((e) => e.n || 1));
      const edges = D.edges.map((e) => {
        const A = end(e.a, "L"), B = end(e.b, "R");
        if (!A || !B || A === B) return null;
        const w = e.n > 1 ? 1 + 5 * Math.sqrt(e.n / maxN) : 1.2;
        const p = edgePath(gE, "M0,0", { kind: e.kind, cls: "arr-kante", colour: "stroke", attrs: { "stroke-width": w.toFixed(2), "data-a": e.a, "data-b": e.b } });
        window.AREA_EDGE_ENDS.link(p, A.g, B.g);
        const tips = window.AREA_TIP;
        tips.wireEdge(p, () => tips.mapEdge(e.kind, A.t.n.label, B.t.n.label), api);
        return { e, A, B, p };
      }).filter(Boolean);
      const arcs = place.arcs.filter((a) => a.lines.length && a.lines[0]).map((a) => {
        const g = api.drawGroupArc(gA, { a0: a.a0, a1: a.a1, r0: a.r0, lines: a.lines, colour: a.g.colour, FSC: ARC_FS, LH: ARC_FS * 1.15, width: (s) => width(s, ARC_FS), idPrefix: "arr-bogen-" + String(a.g.key).replace(/[^\w-]/g, "_") });
        g.setAttribute("transform", `translate(${place.cx.toFixed(1)},${place.cy.toFixed(1)})`);
        g.classList.add("arr-bogen");
        return g;
      });
      const regions = place.mode === "circle" ? regionsOf(gR, place, sr) : null;
      const frame = (f) => {
        items.forEach((x) => { x.f = f; const q = x.at(); x.g.setAttribute("transform", `translate(${q.x.toFixed(1)},${q.y.toFixed(1)})`); });
        edges.forEach((x) => { const a = x.A.at(), b = x.B.at(); x.p.setAttribute("d", place.mode === "circle" ? CR.circleEdge(a, b, { x: place.cx, y: place.cy }, 1 - 0.75 * f) : CR.columnEdge(a, b)); });
        const n = Math.max(0, (f - 0.7) / 0.3), k = n * n * (3 - 2 * n);
        layer.style.setProperty("--arr-f", f.toFixed(3));
        layer.style.setProperty("--arr-namen", k.toFixed(3));
        if (regions) regions.frame(f);
      };
      cur = { mode, t, what: D.what, sig: signature(mode, t, D), items, edges, arcs, frame, place, regions, D };
      layer.classList.add("an");
      stop();
      mark();
      if (!animated) { frame(1); return; }
      run(0, 1, () => mark());
    }
    // Task 5 of the plan (as the circle of the areas, morphData and drawMorph of area-graph-draw.js, todo B109): the region of
    // every group (a subarea in focus, an area on the map) glides to its arc on the ring from R − 26 to R + 24. Its outline is
    // read from the path drawn (360 points along its length, in pixels of the layer) and paired with the arc by CR.pairLoops;
    // every frame draws the linear blend, pale in the colour of the group.
    function regionsOf(parent, place, sr) {
      const step = (2 * Math.PI) / place.groups.total, list = [];
      place.groups.forEach((g) => {
        const P = g.G.region;
        if (!P || !P.isConnected || !P.getTotalLength) return;
        const L = P.getTotalLength(), M = P.getScreenCTM();
        if (!L || !M) return;
        const src = [];
        for (let i = 0; i < 360; i++) { const q = P.getPointAtLength((i * L) / 360), s = new DOMPoint(q.x, q.y).matrixTransform(M); src.push({ x: s.x - sr.left, y: s.y - sr.top }); }
        const a0 = -Math.PI / 2 + (g.from - 0.4) * step, a1 = -Math.PI / 2 + (g.to + 0.4) * step;
        const ring = CR.arcRing(a0, a1, place.R - 26, place.R + 24).map((q) => ({ x: q.x + place.cx, y: q.y + place.cy }));
        const o = CR.pairLoops([src], ring, 360);
        if (!o) return;
        o.path = el("path", { class: "arr-region", fill: g.G.colour || "#9a9285", "fill-opacity": "0.18", "data-group": String(g.key) }, parent);
        list.push(o);
      });
      return {
        count: list.length,
        frame(f) { list.forEach((o) => o.path.setAttribute("d", "M" + o.src.map((a, i) => { const b = o.dst[i]; return (a.x + (b.x - a.x) * f).toFixed(1) + "," + (a.y + (b.y - a.y) * f).toFixed(1); }).join("L") + "Z")); },
      };
    }
    function run(a, b, done, closing) {
      const t0 = performance.now(), c = cur;
      anim = { closing: !!closing, id: 0 };
      const step = (now) => {
        const x = Math.max(0, Math.min(1, (now - t0) / (CR.DURATION * SLOW()))), f = a + (b - a) * CR.ease(x);
        c.frame(f);
        if (x < 1) { anim.id = requestAnimationFrame(step); return; }
        anim = null;
        done();
      };
      c.frame(a);
      anim.id = requestAnimationFrame(step);
    }
    function stop() { if (anim) { cancelAnimationFrame(anim.id); anim = null; } }
    // the edges and neighbours of a node lit (mouse over: provisionally; the node selected: held, R10)
    function light(id) {
      if (!layer || !cur) return;
      const on = !!id && cur.items.some((x) => x.t.n.id === id);
      layer.classList.toggle("arr-licht", on);
      const near = new Set(on ? [id] : []);
      cur.edges.forEach((x) => { const hit = on && (x.e.a === id || x.e.b === id); x.p.classList.toggle("an", hit); if (hit) { near.add(x.e.a); near.add(x.e.b); } });
      cur.items.forEach((x) => { const lit = near.has(x.t.n.id); x.g.classList.toggle("an", lit); x.name.classList.toggle("an", lit); if (x.lead) x.lead.classList.toggle("an", lit); });
    }
    function mark() {
      if (!cur) return;
      // without "Show all edges" only the edges of the node under the mouse or selected, as on the map
      layer.classList.toggle("ohne-kanten", !state.show.has("edges"));
      const k = selectedKey();
      cur.items.forEach((x) => x.g.classList.toggle("gewaehlt", x.t.n.id === k));
      light(hover && cur.items.some((x) => x.t.n.id === hover) ? hover : k);
    }
    // back to the map: the nodes glide back to their places, then the layer goes; instant without animation
    function close(instant) {
      stop();
      if (!layer) { cur = null; return; }
      const done = () => { if (layer) layer.remove(); layer = null; cur = null; host.classList.remove("arr-an"); };
      if (instant || !cur) { done(); return; }
      run(1, 0, done, true);
    }
    // for tests (tests/test-arrange.js)
    function info() {
      if (!cur) return null;
      const F = free();
      return { mode: cur.mode, target: cur.t, what: cur.what, flat: !!cur.place.flat, nodes: cur.items.length, edges: cur.edges.length, arcs: cur.arcs.length, R: cur.place.R || null, cx: cur.place.cx || null, cy: cur.place.cy || null, regions: cur.regions ? cur.regions.count : 0, animating: !!anim,
        free: { x0: F.x0, y0: F.y0, x1: F.x1, y1: F.y1 }, groups: cur.place.groups ? cur.place.groups.length : 0,
        items: cur.items.map((x) => ({ id: x.t.n.id, side: x.t.side, r: x.t.r || x.t.n.r, rOriginal: x.t.n.r, imp: x.t.n.imp, fill: x.t.n.fill, x: x.t.x, y: x.t.y, hidden: !!x.t.label.hidden, leader: !!x.lead, rotate: x.t.label.rotate || 0, anchor: x.t.label.anchor })),
        data: { nodes: cur.D.nodes.length, edges: cur.D.edges.map((e) => [e.a, e.b]) } };
    }
    return { sync, toggle, close, blocked, info };
  } };
})();
