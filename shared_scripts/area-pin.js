// The neighbourhood of a node on the page areas.html (todo B164, R10; since the click rule, todos B189, B192, B193 of
// 11 November 2026, only the drawer): one drawer of the neighbourhood (a layer of its own over the unchanged picture) and the
// events of its copies, which act as their originals. The state of the selection and of the preview, the waiting of the
// mouse over and the transitions select, unselect and preview stand in area-select.js (graphs/CLAUDE.md, 6.8).
//   State: NB (the layer of the neighbourhood); read by other modules only through neighbourhoodLayer().
//   deps: objects of the root (api, svg, Z), names of area-util.js, area-model.js, area-nodes.js, area-interior.js and
//         area-view.js (drawRef), and
//         callbacks into area-select.js and area-context-menu.js (created later): click, menu,
//         hoverLeave, openTarget; multiFrame(key)
//         (root: the outline of the area of a node side by side, todo B102).
//   api: neighbourhood, neighbourhoodLayer, origOf, copyEvents, copyOf (the place of the copy of a node, todo
//        B486).
// Loaded after area-focus.js and before area-select.js.
(function () {
  "use strict";
  window.AREA_PIN = { create(deps) {
    const { ARROW_KINDS, KIND_COLOUR, Z, api, pinLine, arrowMarkers, arrowFits, arrowHead, classTitle, contents, cutName, dirFor, drawRef, edgeCurve, edgePath, el, entityTipCls, findNode, hexHsl, isPlacedKey, kindOfKey, lookupAny, partnersOf, richHtml, svg, unitOf, click, menu, hoverLeave, openTarget } = (window.AREA_DEPS || ((d) => d))(deps, "area-pin.js");
    // One drawing for the mouse over a node and for a click on it (rules R1, R3 and R10 of
    // reports/2026-11-10 Auswahl einfrieren/manoeverkritik.md; user, 10 November 2026: "Warum ist es nicht möglich, dass durch
    // Klick einfach die exakte Ansicht eingefroren ist. 100 %"). neighbourhood(key, dir) draws the layer g.schwebe-praemissen
    // over the unchanged picture: all other nodes, names, points and edges are hidden (class hover-solo; user, 8 November
    // 2026: "alle anderen Knoten und label werden komplett ausgeblendet"), the node and its partners are drawn as copies in
    // their size with their names and an arrow from the used to the using node, at every scale. Partners: partnersOf of
    // area-model.js; without a kind switched on in the panel "Relations" those of SELECTION_EDGES.choose (todo B1007: "Rests on",
    // "Used by", relations), each line carrying the group of its entry in the line "Edges" (edgeLine above)
    // The selection (area-select.js) holds the picture: the mouse over a node shows the neighbourhood "in" only while nothing
    // is selected; a click selects it as it is ("Wenn ich jetzt mit der Maus weggehe, soll alles so bleiben wie es ist"), a
    // right click opens the context menu (todo B487). Nothing below the layer is drawn again, so the picture after the selection
    // ends is the one before. Test: tests/test-pin.js.
    // var, not let: the root may draw before this line has run
    var NB = null;
    // the layer of the neighbourhood: read by other modules only through neighbourhoodLayer() (R1)
    function neighbourhoodLayer() { return NB; }
    // The place, kind, radius and colours of the copy of a node (the neighbourhood, and the pairs of an analogy, area-analogy.js;
    // todo B486): inside the area in focus, else on the map (all nodes of all areas have a place there, also those without
    // room), else the point of its area. Radius and colours are those of the original drawn (the register of area-nodes.js;
    // todo B204: a copy is as large as its original, also the node itself); a node without an original drawn gets the radius of
    // its importance and the colours of its area by the same rules (node-draw.js). frame: the outline of the area of the node
    // side by side (todo B102), null else. The scale and the growth of the nodes are those of the reference of the view
    // (drawRef of area-view.js): during an animation those of its start, which --zk turns into the sizes of the frame (todo
    // B484), else the current ones.
    function copyOf(k, frame) {
      const NSH = window.NODE_SHAPES, ND = window.NODE_DRAW, R = drawRef(), f = (api.state.scale || 1) * R.g;
      const own = (Lk, kind, u) => {
        const D = Lk && NSH.difficulty(Lk.e);
        return { r: ND.radius(Lk && Lk.e.importance, f), paint: ND.paint({ kind, base: u && u.F ? hexHsl(u.F.color) : null, t: D ? (D.d - 1) / 4 : null }) };
      };
      const Lk = lookupAny(k), u = Lk && Lk.a && unitOf(Lk.a.folder), kind = kindOfKey(k, Lk);
      const base = Object.assign({ L: Lk, kind }, own(Lk, kind, u));
      const withEntry = (n, q, r) => Object.assign(base, { x: q.x, y: q.y, r, kind: n.kind || kind }, n.paint && n.paint.fill ? { paint: n.paint } : {});
      // a method or theory where it is drawn (buttons Methods, Theories), else, like a premise without room, at the point
      // of its area
      // (atArea: the copy has no place of its own; neighbourhood spreads such copies around the point, todo B1377)
      if (Lk && Lk.placed) { const m = findNode(k, "method"); return m && m.src ? withEntry(m, m.src, m.r * f) : u ? Object.assign(base, { x: u.x, y: u.y, atArea: true }) : null; }
      const n = isPlacedKey(k) ? null : findNode(k);
      if (n && n.place === "focus") { const C = contents(), i = n.src; return withEntry(n, C.P[i], ND.radius(C.imp ? C.imp[i] : 3, f)); }
      // side by side (todo B102): a node of an area shown at its moved place; any other partner has no copy, its line ends as
      // a stub beyond the outline of the node (plan, decision 12)
      if (n && n.place === "multi") return withEntry(n, n, base.r);
      if (frame) { const it0 = n && n.src; const q = it0 && it0.x != null ? it0 : u; return q ? Object.assign(base, { x: q.x, y: q.y, stub: true }) : null; }
      const it = n && n.src;
      if (it) return withEntry(n, it, it.rs || base.r);
      return u ? Object.assign(base, { x: u.x, y: u.y, atArea: true }) : null;
    }
    // The tooltip of a line of a relation (todo B505; user, 17 November 2026: "Die Linie müsste mouse-sensitive sein und in
    // einem Satz erklären: X ist special case von Y"): the sentence of its kind (RELATION_SENTENCE of relation-kinds.js, the one
    // place of the sentences) with the names of the two ends, below it in a grey line of its own the text of the relation.
    // relationOf: the entry of AREA_DATA.relationIndex between the node key and the partner of the line P, or null when the
    // kind of the line is no relation.
    function relationOf(key, P) {
      if (!(window.RELATION_KINDS || {})[P.edge]) return null;
      return window.AREA_DATA.get().relationIndex().of(key).find((x) => x.kind === P.edge && x.partner === P.key) || null;
    }
    function relationTip(key, partner, x) {
      const nm = (k) => { const L = lookupAny(k); return `<b>${richHtml(String((L && L.e.name) || k))}</b>`; };
      const [from, to] = x.side === "to" ? [partner, key] : [key, partner];
      const s = window.RELATION_SENTENCE(x.kind, nm(from), nm(to));
      const tips = window.AREA_TIP, prose = x.text ? (window.IDEA_TEX ? window.IDEA_TEX.html(x.text) : richHtml(x.text)) : "";
      return tips.mathBox(s + (prose ? `<div>${prose}</div>` : ""), "tip-satz");
    }
    // the invisible twin of a line (class hv-treffer, 10 px wide on the screen, area-graph.css): mouse over shows the tooltip,
    // leaving hides it; it lies below the nodes and names, which keep their events
    function relationHit(parent, P, html) {
      const h = el("path", { d: P.line.getAttribute("d"), class: "hv-treffer", "data-rel": P.edge }, parent);
      h.addEventListener("mouseenter", (ev) => { api.tip.innerHTML = html; api.tip.hidden = false; api.moveTip(ev); });
      h.addEventListener("mousemove", (ev) => api.moveTip(ev));
      h.addEventListener("mouseleave", () => { api.tip.hidden = true; });
      return h;
    }
    // via: the kind chosen in the context menu (todo B487, P1), else the kind of the toolbar (partnersOf); rec: "Proof graph on the
    // map" (todo B680, B680.1, { proof: j } or false): the partners are the nodes of "► Used by the proof" of proof j, each with the
    // keys of the nodes it is joined to (the fourth field of a partner, AREA_DATA.proofOnMap); its lines go to those copies (the
    // node itself among them), not all to the node, and have no arrow heads
    // The line "Edges" of a selected node (todo B1007, decisions 4 b, 7 a, 8 a): one entry per group of lines drawn, with the
    // kind (colour and sample of edgeSymbol, the selected node at the left end, the arrow head where the map draws it) and its
    // meaning, without numbers (user, 7 December 2026, S428); the groups of SELECTION_EDGES.choose, or with a kind switched on,
    // through the context menu or the proof graph on the map, one entry per kind of the lines drawn. Shown by area-node-count.js in the place of the counter; hovering an entry
    // highlights its lines (class gruppe-an, the others fade).
    const KIND_ROW = (k) => ((window.AREA_GRAPH_BUILD && window.AREA_GRAPH_BUILD.KINDS) || []).find((q) => q.key === k || q.inside === k);
    function edgeLine(prem, items, stubs, dir, T) {
      const RK = window.RELATION_KINDS || {}, drawnIn = (id) => items.concat(stubs).filter((P) => (P.group || P.edge) === id).length;
      const C = prem.groups;
      let entries;
      // a group cut by its upper bound names the rest: "Used by (3 of 41)" (todo B1383; user, 17 December 2026: "Grenze 3 lassen,
      // Rest in der Zeile nennen")
      // a group with legend: false has lines but no entry (the second stage of a theory, todo B1386)
      if (C) entries = C.groups.filter((g) => g.legend !== false).map((g) => { const n = drawnIn(g.id); return { id: g.id, label: g.more > 0 && n > 0 ? g.label + " (" + n + " of " + (n + g.more) + ")" : g.label, tip: g.tip, kind: g.kind, ends: g.ends, n }; }).filter((e) => e.n > 0);
      else entries = [...new Set(items.concat(stubs).map((P) => P.edge))].map((k) => {
        const K = KIND_ROW(k), R = RK[k], P0 = items.concat(stubs).find((P) => P.edge === k), into = (P0.towards || dir) !== "out";
        // the selected node at the left: an edge into it (the node uses the partner) has its arrow head at the left ("back")
        const e0 = K ? window.AREA_TOOLBAR.common.edgeEnds(K.key) : R && !R.directed ? (k === "analogy" ? ["x", "x", true] : ["theorem", "theorem", "line"]) : ["theorem", "theorem"];
        const ends = e0[2] ? e0 : into ? [e0[1], e0[0], "back"] : e0;
        // the meaning seen from the selected node (fields out and in of the kind, todo B1048), as the groups of SELECTION_EDGES;
        // the tooltip of a kind is the one of its segment (edgeTip, todo B1121, decision 2 a)
        return { id: k, label: K ? (into ? K.in : K.out) || K.name : R ? R.name : k, tipHtml: K ? window.AREA_TOOLBAR.common.edgeTip(K.key) : undefined, tip: K ? "" : R ? R.help : "", kind: k, ends };
      });
      // own: the selected node as the map draws it, the left end of every sample (todo B1036)
      const own = T && T.paint ? { kind: T.kind, fill: T.paint.fill, rim: T.paint.rim } : null;
      // a group with a colour of its own (the groups of a theory, THEORY_RELATIVES.lineGroups; todo B1378, S590)
      const own2 = C ? new Map(C.groups.map((g) => [g.id, g.colour])) : new Map();
      return { entries: entries.map((e) => Object.assign(e, { colour: own2.get(e.id) || KIND_COLOUR(e.kind) })), own, hover: highlightGroup };
    }
    function highlightGroup(id) {
      if (!NB) return;
      NB.g.classList.toggle("gruppe-hervor", !!id);
      NB.g.querySelectorAll("[data-group]").forEach((x) => x.classList.toggle("gruppe-an", !!id && x.getAttribute("data-group") === id));
    }
    // the reconstructions of an area loaded for the key steps of a selection (chosenOf of area-model.js): the neighbourhood shown
    // is drawn again with the same arguments, now with its key steps
    window.addEventListener("area-proofs-loaded", () => { if (NB) neighbourhood(NB.key, NB.dir, NB.via, NB.rec); });
    // Copies without a place of their own (atArea: a method or theory while its button is off, a node without room) lie on the
    // point of their area. Several on one point, or one on the point of the node itself, are spread on a ring around it, the
    // first at the top, clockwise in the order of the partners, so that none is left out (todo B1377; until then a partner on
    // the point of the node was dropped: the theories of the area of a selected theory were missing). The radius keeps
    // neighbours 10 px apart on the screen and clear of the node; s: user units per pixel. Changes the copies in place.
    function spreadAtArea(list, T, s) {
      const groups = new Map();
      list.forEach((P) => { if (!P.atArea || P.stub) return; const id = P.x + "," + P.y; if (!groups.has(id)) groups.set(id, []); groups.get(id).push(P); });
      groups.forEach((G) => {
        const centre = G[0].x === T.x && G[0].y === T.y;
        if (G.length < 2 && !centre) return;
        const r = Math.max(...G.map((P) => P.r)), n = G.length;
        const R = Math.max((centre ? T.r : r) + r + 12, n > 1 ? (n * (2 * r + 10)) / (2 * Math.PI) : 0) * s;
        const x0 = G[0].x, y0 = G[0].y;
        G.forEach((P, i) => { const a = -Math.PI / 2 + (2 * Math.PI * i) / n; P.x = x0 + R * Math.cos(a); P.y = y0 + R * Math.sin(a); });
      });
      return list;
    }
    // Copies that overlap are pushed apart (todo B1380, S591; user, 17 December 2026: "Ja, und gleich umsetzen"): the selection
    // draws every partner at its place, also where the map has no room for it at this scale and leaves it out, so that e.g. 20
    // pairs of the 54 copies of the Langlands program overlapped. Rounds of the smallest moves: two copies closer than their
    // radii and GAP px apart each give way by half the overlap along the line between them, a copy at the node (fixed, rT its
    // radius, the ring of a selection) by the whole; equal places part in a direction by their order. At most ROUNDS rounds;
    // a copy moves at most MAX_MOVE px from its place, so that it stays by its own region. s: user units per pixel; changes the
    // copies in place.
    // A copy keeps at least LINE_GAP px from the selected node, so that its line can be seen (todo B1380; user, 17 December 2026,
    // S592: "Kanten, die nicht vorkommen, sollen auch in der Legende nicht vorkommen": the line to a copy right beside the node
    // had no visible length, its entry in the line "Edges" stood alone)
    const GAP = 2, LINE_GAP = 24, ROUNDS = 40, MAX_MOVE = 40;
    function pushApart(list, T, rT, s) {
      if (!list.length) return;
      const home = list.map((P) => [P.x, P.y]);
      for (let round = 0; round < ROUNDS; round++) {
        let moved = false;
        const all = [T].concat(list);
        for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
          const A = all[i], B = all[j], ra = A === T ? rT : A.r, rb = B.r, need = (ra + rb + (A === T ? LINE_GAP : GAP)) * s;
          let dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy);
          if (d >= need) continue;
          if (d < 1e-9) { const a = (2 * Math.PI * (j * 0.618)) % (2 * Math.PI); dx = Math.cos(a); dy = Math.sin(a); d = 1; }
          else { dx /= d; dy /= d; }
          const over = need - (d < 1e-9 ? 0 : d), fa = A === T ? 0 : 0.5, fb = A === T ? 1 : 0.5;
          A.x -= dx * over * fa; A.y -= dy * over * fa; B.x += dx * over * fb; B.y += dy * over * fb;
          moved = true;
        }
        list.forEach((P, i) => {
          const hx = P.x - home[i][0], hy = P.y - home[i][1], m = Math.hypot(hx, hy), cap = MAX_MOVE * s;
          if (m > cap) { P.x = home[i][0] + (hx / m) * cap; P.y = home[i][1] + (hy / m) * cap; }
        });
        if (!moved) break;
      }
    }
    function neighbourhood(key, dir, via, rec) {
      if (NB) { NB.g.remove(); svg.classList.remove("hover-solo"); NB = null; }
      if (window.AREA_NODE_COUNT) window.AREA_NODE_COUNT.selectionEdges(null);
      if (!key) return;
      dir = dirFor(key, dir);
      const L = lookupAny(key);
      if (!L) return;
      const prem = partnersOf(key, dir, via, rec);
      const NSH = window.NODE_SHAPES, ND = window.NODE_DRAW, frame = deps.multiFrame ? deps.multiFrame(key) : null, ST = window.AREA_STUBS;
      const R = drawRef(), s = R.s, F = R.f;
      const placeOf = (k) => copyOf(k, frame);
      const T = placeOf(key) && Object.assign(placeOf(key), { key });
      // A premise drawn as the sign of a proof graph (group Proofs, todo B1221) stands as a statement here: the only exception to
      // "Proofs or Statements" in one view (todo B1237; user, 14 December 2026, S544: "In dieser Ansicht (premises) müssen
      // Proof-Symbole für Premises durch Statement-Symbole ersetzt werden. Das ist die einzige Ausnahme für "Proof XOR
      // Statement" in einer Ansicht"); the node itself keeps its sign. Kind, radius and colours as for a node without an
      // original drawn (copyOf).
      const asStatement = (P) => {
        if (!P || P.kind !== "proof-graph" || !P.L) return P;
        const NSH = window.NODE_SHAPES, ND = window.NODE_DRAW, R = drawRef(), f = (api.state.scale || 1) * R.g, e = P.L.e;
        const kind = window.AREA_DATA.drawKindOf(e, e.kind, Z.facets && Z.facets.until, !!Z.facets && Z.facets.proved === "lean");
        const u = P.L.a && unitOf(P.L.a.folder), D = NSH.difficulty(e);
        return Object.assign(P, { kind, r: ND.radius(e.importance, f), paint: ND.paint({ kind, base: u && u.F ? hexHsl(u.F.color) : null, t: D ? (D.d - 1) / 4 : null }) });
      };
      if (!T) return;
      const selection = api.state.selection;
      const selected = selection && selection.kind === "node" && selection.key === key;
      const transformOf = (p) => `translate(${p.x.toFixed(2)},${p.y.toFixed(2)}) scale(${s.toFixed(5)})`;
      svg.classList.add("hover-solo");
      const g = el("g", { class: "schwebe-praemissen" }, svg);
      const defs = el("defs", {}, g);
      // a marker per kind with an arrow head: the kinds of ARROW_KINDS and every kind of a partner with towards (todo B377.7)
      // a group with a colour of its own (todo B1378, S590) draws its lines in it and has a marker "grp-<id>"
      const groupColour = new Map(((prem.groups && prem.groups.groups) || []).filter((x) => x.colour).map((x) => [x.id, x.colour]));
      const markerOf = (P) => (groupColour.has(P.group) ? "grp-" + P.group : P.edge);
      const colourOf = (k) => (/^grp-/.test(k) ? groupColour.get(k.slice(4)) : KIND_COLOUR(k));
      const arrowKinds = [...new Set(ARROW_KINDS.concat(prem.filter((p) => p[2]).map((p) => p[1])).concat([...groupColour.keys()].map((id) => "grp-" + id)))];
      arrowMarkers(defs, "hv-pfeil-", arrowKinds, s, colourOf);
      if (selected) arrowMarkers(defs, "hv-auswahl-pfeil-", arrowKinds, s, colourOf, true);
      NB = { g, key, dir, via, rec: rec || false };
      copyEvents(g);
      // layers: lines, nodes, names, and the arrow heads over the names (todo B505; user, 17 November 2026: "eine Pfeilspitze
      // … die vom Label verdeckt ist, was in disem Falle nicht sein dürfte")
      const gl = el("g", {}, g), gn = el("g", {}, g), gt = el("g", {}, g), ga = el("g", { class: "hv-pfeile" }, g);
      // a white rim of 1 px on the screen on each side of every line and arrow head (todo B1106; user, 10 December 2026: "B1106
      // wie empfohlen"), so that they stay readable on watercolour, hatching and buildings: one filter for the layers of lines
      // and heads, the outline of the layer widened by s (1 px at the scale s) and filled white under the layer
      const rim = el("filter", { id: "hv-saum", x: "-5%", y: "-5%", width: "110%", height: "110%" }, defs);
      el("feMorphology", { in: "SourceAlpha", operator: "dilate", radius: s.toFixed(4), result: "w" }, rim);
      el("feFlood", { "flood-color": "#fff", result: "f" }, rim);
      el("feComposite", { in: "f", in2: "w", operator: "in", result: "r" }, rim);
      const merge = el("feMerge", {}, rim);
      el("feMergeNode", { in: "r" }, merge); el("feMergeNode", { in: "SourceGraphic" }, merge);
      gl.setAttribute("filter", "url(#hv-saum)"); ga.setAttribute("filter", "url(#hv-saum)");
      let selectionRadius = 0;
      if (selected) {
        const transform = transformOf(T);
        const marker = el("g", { class: "hv-auswahl", transform }, g);
        const ring = ND.stepRing(marker, 0, 0, T.r + 5);
        // the ring without a filling (todo B848; user, 1 December 2026, S335/S336: "Ring ohne Füllung"): until then the halo was
        // filled with the colour of the node under the copies, so a light node showed a pale disc between node and ring; the
        // ring stays over everything (the last layer of g)
        marker.firstElementChild.remove();
        selectionRadius = +ring.getAttribute("r") + +ring.getAttribute("stroke-width") / 2;
      }
      const all0 = spreadAtArea(prem.map(([k, kind, towards, to, group, faint]) => { const P = asStatement(placeOf(k)); return P && Object.assign(P, { edge: kind, key: k, towards, group, faint: !!faint }, to ? { to } : {}); }).filter(Boolean), T, s)
        .filter((P) => !(P.x === T.x && P.y === T.y));
      const items = all0.filter((P) => !P.stub), stubs = all0.filter((P) => P.stub);
      pushApart(items, T, selected ? selectionRadius : T.r, s);
      const tr = T.r;
      const edgeRadius = (p, padding) => (selected && p === T ? selectionRadius : p.r + padding) * s;
      // arrows from the used node to the using node: into the node for "in", out of it for "out"; a partner with towards (a
      // relation, partOf and uses between theories; todo B377.7) by its own direction, always with an arrow head
      const way = (P) => P.towards || dir;
      // A line drawn already between the node and a partner (same kind, ends at the two places of the copies) is taken with its
      // path, only stronger (todo B474; user, 17 November 2026: "Mouseover eines Knoten soll sichtbare Kanten nur verstärken,
      // nicht neu berechnen"); with an arrow head only when it ends at the using node. Any other line is drawn by edgeCurve.
      const origEl = (k) => { const n = findNode(k); return !n ? null : n.place === "map" ? (n.src && n.src.g) || null : n.g || null; };
      const drawn = window.AREA_EDGE_ENDS.drawnAt(key, origEl(key));
      const KINDS = (window.AREA_GRAPH_BUILD && window.AREA_GRAPH_BUILD.KINDS) || [];
      const kindKey = (k) => { const K = KINDS.find((q) => q.key === k || q.inside === k); return K ? K.key : k; };
      const ends = (d) => { const n = String(d).match(/-?\d+(\.\d+)?/g); return n && n.length >= 4 ? [{ x: +n[0], y: +n[1] }, { x: +n[n.length - 2], y: +n[n.length - 1] }] : null; };
      const dist = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
      function drawnPath(P, A, B, arrow) {
        const L = dist(A, B);
        for (const x of (drawn.get(P.key) || []).concat(drawn.get(origEl(P.key)) || [])) {
          if (kindKey(x.edgeKind) !== kindKey(P.edge)) continue;
          const path = window.AREA_EDGE_ENDS.basePath(x), e = ends(path);
          if (!e) continue;
          const fwd = dist(e[0], A) < L / 3 && dist(e[1], B) < L / 3, back = dist(e[0], B) < L / 3 && dist(e[1], A) < L / 3;
          if (fwd || (back && !arrow)) return path;
        }
        return null;
      }
      // the lines: each partner to the node, or with to (rec) to each copy it is joined to (the node itself or another partner;
      // a partner whose ends have no copy goes to the node)
      const byKey = new Map(items.map((P) => [P.key, P]));
      const lines = [];
      items.forEach((P) => {
        const U = P.to ? P.to.map((u) => (u === key ? T : byKey.get(u))).filter((x) => x && x !== P) : [];
        (U.length ? U : [T]).forEach((Q) => lines.push({ P, Q }));
      });
      lines.forEach((Ln) => {
        const P = Ln.P, Q = Ln.Q, first = !P.line;
        const o = way(P) === "out", r = P.r, qr = Q === T ? tr : Q.r, A = o ? Q : P, B = o ? P : Q, ra = o ? qr : r, rb = o ? r : qr;
        // an arrow head (10 px) only on a line at least four arrow heads long (user, 17 November 2026: "Pfeilspitzen nur
        // anzeigen, wenn die Kante mindestens viermal so lang ist wie die Pfeilspitze. ÜBERALL"); the proof graph on the map has
        // none (todo B680.1, decision of the coordinator after the user's tendency: "mit/ohne Pfeile? Tendenz: ohne")
        const long = arrowFits(Math.hypot(B.x - A.x, B.y - A.y), ra, rb, s), arrow = long && !rec && (P.towards || ARROW_KINDS.includes(P.edge));
        const d0 = Q === T && !selected ? drawnPath(P, A, B, arrow) : null;
        // the second stage of a theory (todo B1352, decision 2 a) with lighter lines (class hv-zweite, area-graph.css)
        Ln.line = pinLine(gl, d0 || edgeCurve(A, B, edgeRadius(A, 2), edgeRadius(B, 3), P.edge).d, P.edge, s, { drawn: !!d0, cls: P.faint ? "hv-zweite" : "" });
        // the arrow head: the same path without a stroke, in the layer over the names; it ends where the line ends, before the
        // shape of the node it points at (todo B505)
        if (groupColour.has(P.group)) Ln.line.setAttribute("stroke", groupColour.get(P.group));
        if (arrow) Ln.head = arrowHead(ga, Ln.line, selected && B === T ? "hv-auswahl-pfeil-" : "hv-pfeil-", markerOf(P));
        // the group of the line "Edges" it belongs to (todo B1007): hovering its entry highlights it
        [Ln.line, Ln.head].forEach((x) => { if (x) x.setAttribute("data-group", P.group || P.edge); });
        // a line of a relation takes the mouse along a wider, invisible twin: its tooltip says in one sentence what holds
        const rel = Q === T ? relationOf(key, P) : null;
        // a line of a theory to another theory or to a central statement says in its tooltip what joins them, all kinds of
        // relation together (THEORY_RELATIVES.between; todo B1352; the colour of a line is the one of its group, todo B1378)
        const qk = Q === T ? key : Q.key, TR = window.THEORY_RELATIVES, tt = P.edge === "theory" && TR && (/^y\|/.test(qk) || /^y\|/.test(P.key)) ? TR.between(window.AREA_DATA.get(), qk, P.key) : [];
        if (rel) Ln.hit = relationHit(gl, Object.assign({}, P, { line: Ln.line }), relationTip(key, P.key, rel));
        else if (tt.length) Ln.hit = relationHit(gl, Object.assign({}, P, { line: Ln.line }), window.AREA_TIP.mathBox(tt.map((x) => richHtml(x)).join("<br>"), "tip-satz"));
        else {
          const tips = window.AREA_TIP;
          tips.wireEdge(Ln.line, () => tips.mapEdge(P.edge, A.L && A.L.e && A.L.e.name, B.L && B.L.e && B.L.e.name), api);
        }
        if (first) Object.assign(P, { line: Ln.line, head: Ln.head, hit: Ln.hit });
      });
      // the stubs side by side: from the node to about 40 px beyond the outline of its area, toward the partner (AREA_STUBS.cut,
      // the drawer of the stubs of the focus, todo B143)
      if (frame && ST) stubs.forEach((P) => {
        const o = way(P) === "out", A = o ? T : P, B = o ? P : T, cv = edgeCurve(A, B, o ? edgeRadius(T, 2) : 0, o ? 0 : edgeRadius(T, 3), P.edge);
        const st = ST.cut(cv, (q) => ST.inPoly(frame.poly, q), 40 * frame.px, !o, (q) => ST.outlineDist(frame.poly, q));
        if (st) P.line = pinLine(gl, st.d, P.edge, s, { cls: "hv-stummel", attrs: Object.assign({ "data-group": P.group || P.edge }, groupColour.has(P.group) ? { stroke: groupColour.get(P.group) } : {}) });
      });
      // the line "Edges" while the node is selected (todo B1007, decision 8 a), not during the preview of the mouse over
      // the line "Edges" names only groups with a line that can be seen, at least 6 px long (todo B1380; user, 17 December 2026,
      // S592: "Kanten, die nicht vorkommen, sollen auch in der Legende nicht vorkommen")
      const seen = new Set([...gl.querySelectorAll(".hv-linie")].filter((l) => { try { return l.getTotalLength() >= 6 * s; } catch (e) { return true; } }).map((l) => l.getAttribute("data-group")));
      if (selected && window.AREA_NODE_COUNT) window.AREA_NODE_COUNT.selectionEdges(edgeLine(prem, items.filter((P) => seen.has(P.group || P.edge)), stubs.filter((P) => P.line && seen.has(P.group || P.edge)), dir, T));
      // Nodes: the copies from the one drawer of all nodes (drawNode), with the shape, radius and colours of the original
      const all = [Object.assign({ root: true }, T)].concat(items);
      all.forEach((P) => {
        const sg = P.sg = ND.drawNode(gn, { cls: "hv-knoten", data: { key: P.key }, transform: transformOf(P), kind: P.kind, r: P.r, fill: P.paint.fill, rim: P.paint.rim, hitFirst: !!P.root });
        P.ext = +(sg.dataset.ext || 0);
      });
      // the node itself above its partners: no partner ever covers it (todo B1126, S494: "der markierte Knoten darf nie durch
      // andere überdeckt werden")
      gn.appendChild(all[0].sg);
      // the ends of the arrows: the copies of the node and of its partner (area-edge-ends.js, todo B233); a stub has one end
      const root = all[0];
      stubs.forEach((P) => { if (P.line) window.AREA_EDGE_ENDS.link(P.line, root.sg); });
      lines.forEach((Ln) => [Ln.line, Ln.head, Ln.hit].forEach((x) => { if (x) window.AREA_EDGE_ENDS.link(x, Ln.Q === T ? root.sg : Ln.Q.sg, Ln.P.sg); }));
      // Names: the one placement of all names (NODE_DRAW.placeNames; todo B242, R3), the node first, then the partners; the
      // places of the map (NODE_DRAW.namePlaces) and rings further out (16 px each) where the near places are taken; a name
      // away from its node gets a thin leader line, so that crowded partners stay readable at every scale. Obstacles are the
      // copies and the names placed before, the border of the picture, never the panels over it (todo B1148); a name
      // without a place is left out. The whole name first, else the short form
      // (cutName, 40 characters; todo B181).
      const texts = all.map((P, i) => {
        const full = String((P.L && P.L.e.name) || ""), short = cutName(full, 40), fsz = ((P.root ? 13 : 12) * F * s).toFixed(3) + "px";
        const mk = (nm) => { const t = ND.nameText(gt, nm, { cls: "hv-name" + (P.root ? " hv-wurzel" : ""), x: P.x.toFixed(2), y: P.y.toFixed(2), anchor: "start", attrs: { "data-key": P.key } }); t.style.fontSize = fsz; t.style.strokeWidth = (3 * s).toFixed(3) + "px"; return t; };
        return { P, imp: P.root ? 1 : 0, ord: i, t: mk(full), t1: short !== full ? mk(short) : null };
      });
      // all boxes read after one layout (pixels of the screen; the text written at the centre of its node)
      // the place of the name of the original first (todo B460; user, 16 November 2026, S139/S140: "Label spring nach rechts …
      // Das ein Label nicht die Seite wechseln soll, wenn es vorher schon Platz hatte"): the place of ring 0 whose anchor lies
      // nearest to the anchor of the name of the original node on the screen (map, area in focus), else the order of namePlaces
      const origName = (key) => {
        const node = (e) => ND.nodeOf(e) || e.closest("[data-key]");
        const t = [...svg.querySelectorAll("text")].find((e) => !e.closest("g.schwebe-praemissen") && node(e) && node(e).getAttribute("data-key") === key && e.textContent && !e.classList.contains("symbol"));
        const f = t && node(t).querySelector("path.form");
        if (!t || !f) return null;
        const b = t.getBoundingClientRect(), c = f.getBoundingClientRect(), anc = t.getAttribute("text-anchor") || "start";
        if (!b.width || !c.width) return null;
        return { anc, x: (anc === "end" ? b.right : anc === "middle" ? b.left + b.width / 2 : b.left) - (c.left + c.width / 2), y: b.top + b.height / 2 - (c.top + c.height / 2) };
      };
      texts.forEach((x) => {
        const P = x.P, places = [];
        for (let k = 0; k < 9; k++) ND.namePlaces(P.r, F, { ring: k, ext: P.ext }).forEach((pl) => { pl.k = k; places.push(pl); });
        const o = origName(P.key);
        if (o) {
          let best = -1, bd = Infinity;
          places.forEach((pl, i) => { if (pl.k !== 0 || (pl[2] || "start") !== o.anc) return; const d = Math.abs(pl[0] - o.x) + Math.abs(pl[1] - o.y); if (d < bd) { bd = d; best = i; } });
          if (best > 0) places.unshift(places.splice(best, 1)[0]);
          if (best >= 0 && P.root) x.keepFirst = true;
        }
        Object.assign(x, { places, B: x.t.getBoundingClientRect(), adv: x.t.getComputedTextLength() / s, box: ND.shapeRect(P.sg) });
        if (x.t1) { x.B1 = x.t1.getBoundingClientRect(); x.adv1 = x.t1.getComputedTextLength() / s; }
      });
      // as if there were no panels: they only cover the names (todo B1148; user, 11 December 2026: "auch Knotenlabel sollen
      // durch Panel nicht beeinflusst werden, sondern so platziert, als gäbe es die Panels nicht!!")
      const PR = svg.getBoundingClientRect(), named = ND.placeNames(texts, [], { left: PR.left, right: PR.right, top: PR.top, bottom: PR.bottom, blocks: [] });
      texts.forEach((x) => {
        const P = x.P, r = P.r, px = P.x / s, py = P.y / s, got = named.get(x);
        if (!got) { x.t.remove(); if (x.t1) x.t1.remove(); return; }
        const pl = got.place, t = got.short ? x.t1 : x.t, other = got.short ? x.t : x.t1, w = got.short ? x.adv1 : x.adv;
        if (other) other.remove();
        if (pl.k > 0) {
          // the leader line from the rim of the node to the side of the name toward it
          const l = px + pl[0] - (pl[2] === "end" ? w : pl[2] === "middle" ? w / 2 : 0), top = py + pl[1] - 11.5 * F, rt = l + w, bot = top + 15 * F;
          const ax = pl[2] === "start" ? l : pl[2] === "end" ? rt : (l + rt) / 2, ay = pl[2] === "middle" ? (top > py ? top : bot) : (top + bot) / 2;
          const dx = ax - px, dy = ay - py, dd = Math.hypot(dx, dy) || 1;
          el("line", { x1: ((px + (dx / dd) * (r + 1)) * s).toFixed(2), y1: ((py + (dy / dd) * (r + 1)) * s).toFixed(2), x2: (ax * s).toFixed(2), y2: (ay * s).toFixed(2), class: "hv-fuehrung", "stroke-width": (0.8 * s).toFixed(3) }, gl);
        }
        t.setAttribute("x", ((px + pl[0]) * s).toFixed(2)); t.setAttribute("y", ((py + pl[1]) * s).toFixed(2)); t.setAttribute("text-anchor", pl[2]);
      });
    }
    // Only what is seen takes the mouse (user, 10 November 2026, screenshot 63: "Mouse-sensitive sein sollen nur die
    // sichtbaren Knoten und Label und die Flächen der Gebiete!"; rule R10): while hover-solo holds, the hidden layers take no
    // mouse (area-graph.css), and the copies of the layer (shapes and names, data-key) act as their originals: every event on
    // a copy is passed on to the element of the original node (map, inside of the area in focus, method triangle), so
    // that tooltip, click, right click, double click and mouse over are those of the original (one code, R3). A node without
    // an element of its own (drawn at the point of its area) gets the tooltip of its data, a click selects it, a double click
    // enlarges it.
    function origOf(k) {
      if (isPlacedKey(k)) { const m = findNode(k); return m ? m.g : null; }
      const it = findNode(k);
      if (it && it.place === "multi") return it.g.style.display === "none" ? null : it.g;
      if (Z.folder) return it && it.place === "focus" && !(contents().hidden && contents().hidden[it.src]) ? it.g : null;
      return it && it.src.vis ? it.src.g : null;
    }
    // The names of the copies (text.hv-name) take clicks, right clicks and double clicks as their copies (todo B1379: the same
    // context menu on the node and on its name), but no mouse over: resting NAME_TIP ms on a name shows the tooltip of its node
    // and nothing else (as the names of node-draw.js, todo B454, B1065).
    const NAME_TIP = 800;
    let nameTimer = 0;
    function copyEvents(g) {
      const pass = (ev, type) => {
        const c = ev.target.closest && ev.target.closest("[data-key]");
        if (!c) return;
        if (c.classList.contains("hv-name")) {
          ev.stopPropagation();
          if (type === "mouseenter" || type === "mousemove") {
            if (type === "mouseenter" || !nameTimer) { clearTimeout(nameTimer); const k = c.getAttribute("data-key"), L = lookupAny(k), e0 = ev; nameTimer = setTimeout(() => { if (L && c.isConnected) deps.showKeyTip(k, () => entityTipCls(L.e.name, classTitle(k), kindOfKey(k, L), L.e.importance, L.e, k), e0); }, NAME_TIP); }
            api.moveTip(ev);
            return;
          }
          if (type === "mouseleave") { clearTimeout(nameTimer); nameTimer = 0; api.tip.hidden = true; return; }
          clearTimeout(nameTimer); nameTimer = 0;
        }
        const k = c.getAttribute("data-key"), o = origOf(k);
        if (type === "mouseleave" && ev.relatedTarget && c.contains(ev.relatedTarget)) return;
        if (type === "mouseenter" && ev.relatedTarget && c.contains(ev.relatedTarget)) return;
        ev.stopPropagation();
        if (type === "contextmenu") ev.preventDefault();
        if (o) { o.dispatchEvent(new MouseEvent(type, { bubbles: false, cancelable: true, clientX: ev.clientX, clientY: ev.clientY, button: ev.button, detail: ev.detail, relatedTarget: ev.relatedTarget })); return; }
        const L = lookupAny(k);
        if (type === "mouseenter" && L) deps.showKeyTip(k, () => entityTipCls(L.e.name, classTitle(k), kindOfKey(k, L), L.e.importance, L.e, k), ev);
        else if (type === "mousemove") api.moveTip(ev);
        // leaving such a copy takes the neighbourhood away as leaving an original does (R10; todo B164, stage 17a: the copy
        // could lie under the resting mouse when the layer appeared, and the layer stayed)
        else if (type === "mouseleave") { api.tip.hidden = true; hoverLeave(ev); }
        else if (type === "click" && ev.detail < 2) click({ kind: "node", key: k });
        else if (type === "contextmenu") menu({ kind: "node", key: k }, ev);
        else if (type === "dblclick") openTarget({ kind: "node", key: k });
      };
      g.addEventListener("mouseover", (ev) => pass(ev, "mouseenter"));
      g.addEventListener("mouseout", (ev) => pass(ev, "mouseleave"));
      ["mousemove", "click", "contextmenu", "dblclick"].forEach((t) => g.addEventListener(t, (ev) => pass(ev, t)));
      ["pointerdown", "mousedown"].forEach((t) => g.addEventListener(t, (ev) => { if (ev.target.closest && ev.target.closest("[data-key]")) ev.stopPropagation(); }));
    }
    return { neighbourhood, neighbourhoodLayer, origOf, copyEvents, copyOf: (k) => copyOf(k, null) };
  } };
})();
