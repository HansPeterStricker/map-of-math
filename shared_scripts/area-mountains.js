// The mountains of the important statements on the page areas.html (todo B993, plan reports/B993 2026-12-07 Berge und
// Landschaften/plan.md, task 7; GLOSSAR.md "Berg"): with the switch "Landscape" a statement of importance 5 or 4 (todo
// B1018, correction 4: wherever its node is drawn; 48 and 32 px wide) stands at the right foot of a mountain whose height is
// the difficulty of its easiest proof (a conjecture: of its statement, with a cloud on the peak). Rules in landscape-rules.js, shapes in landscape-shapes.js; this
// file only turns them into SVG. One drawer for the map and the area in focus (R3).
// A mountain shows also without its node (todo B1039; user, 7 December 2026: "Berge sollen auch ohne Knoten sichtbar sein",
// replacing answer 1 b of the same day): the drawer reads the places of the statements (the register of area-nodes.js) and draws
// nothing that decides them (R2). The mountains lie below edges, nodes
// and names; their shapes take the mouse only for the tooltip of their statement, the one of its node (NODE_DRAW.tipOf; todo
// B1076; user, 9 December 2026: "Berge sollen auch Tooltips (der zugehörigen Entitäten haben)"), no click and no preview
// (area-graph.css); they keep their size on the screen like the nodes (times G(z)). Where two
// mountains would cover each other by more than a quarter, the less important (then the lower) one gives way (as the third
// sketch).
//   State: the groups drawn per key, the specs per key (the data do not change while the page is open).
//   draw(parent, spec) -> g     the shape of one mountain (spec { key, imp, height, cloud, base? }) in px, node at the origin
//   create(deps) -> { sync(on), info() }
//     deps: svg, Z, MN (items of the map), lookup (area-model.js), findNode and keysAt (area-nodes.js), landHost() (the layer of the
//           landscape of the area in focus, area-interior.js, or null), visible() (area-view.js), zoomGrowth (area-nodes.js)
//     sync(on): the mountains of the nodes drawn now, or none when on is false (the buildings of todo B1088 were taken out of
//       the page with todo B1111; their generator tests/make-buildings.js stays for the backlog)
//     info(): { candidates, undrawn, shown, thinned, keys } for tests
// Loaded after landscape-rules.js and landscape-shapes.js and before area-landscape.js, which creates it.
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg", INK = "#3f372f", PAPER = "#fbf8f1";
  const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
  const f2 = (v) => (Math.round(v * 100) / 100).toString();

  function draw(parent, spec) {
    const m = window.LANDSCAPE_SHAPES.mountain(spec.key, spec.imp, spec.height, spec.cloud, spec.base);
    const g = el("g", { class: "berg-s" }, parent);
    el("path", { d: m.fill, fill: PAPER, stroke: "none" }, g);
    el("path", { d: m.shade, fill: INK, opacity: 0.16 }, g);
    el("path", { d: m.hatch.join(""), fill: "none", stroke: INK, "stroke-width": 0.7, opacity: 0.8 }, g);
    el("path", { d: m.outline, fill: "none", stroke: INK, "stroke-width": spec.imp >= 5 ? 1.5 : 1.2, "stroke-linejoin": "round", "stroke-linecap": "round" }, g);
    if (m.cloud) {
      const c = el("g", { fill: "#fff", stroke: INK, "stroke-width": 0.9 }, g);
      m.cloud.circles.forEach((q) => el("circle", { cx: f2(q.cx), cy: f2(q.cy), r: f2(q.r) }, c));
      const r = m.cloud.rect;
      el("rect", { x: f2(r.x), y: f2(r.y), width: f2(r.width), height: f2(r.height), fill: "#fff", stroke: "none" }, c);
    }
    g.__box = m.box;
    g.__shape = m;
    return g;
  }

  function create(deps) {
    const { svg, Z, MN, lookup, findNode, keysAt, landHost, visible, zoomGrowth } = (window.AREA_DEPS || ((d) => d))(deps, "area-mountains.js");
    const LR = window.LANDSCAPE_RULES;
    const drawn = new Map(), specs = new Map();
    let layer = null, focusLayer = null, last = { shown: 0, thinned: 0, keys: [] }, mapCands = null;
    // the spec of a statement at a place ("map" or "focus"), null for none
    function specOf(key, place) {
      const id = key + "|" + place;
      if (specs.has(id)) return specs.get(id);
      const L = lookup(key), e = L && L.e, easiest = e && window.FORMAL_AI ? window.FORMAL_AI.summary(e).easiestProofComplexity : null;
      const m = e ? LR.mountainOf(e, easiest, place) : null;
      specs.set(id, m);
      return m;
    }
    const shownEl = (g) => !!g && g.isConnected && g.style.display !== "none";
    // the layer of the map directly below the nodes of the map; the layer of the area in focus last in its landscape layer
    function mapLayer() {
      if (!MN.g || !MN.g.parentNode) return null;
      if (!layer) { layer = el("g", { class: "berge" }); tips(layer); }
      if (layer.nextSibling !== MN.g || layer.parentNode !== MN.g.parentNode) MN.g.parentNode.insertBefore(layer, MN.g);
      return layer;
    }
    function hostLayer() {
      const host = landHost();
      if (!host) return null;
      if (!focusLayer) { focusLayer = el("g", { class: "berge berge-fokus" }); tips(focusLayer); }
      if (focusLayer.parentNode !== host || host.lastChild !== focusLayer) host.appendChild(focusLayer);
      return focusLayer;
    }
    // the tooltip of a mountain (todo B1076): the tooltip of the node of its statement, shown on entering the mountain, moved
    // with the mouse, hidden on leaving it; the node is looked up at the moment (it may be drawn again in between)
    let tipNow = null;
    function tips(L) {
      const bergOf = (t) => t && t.closest && t.closest("g.berg");
      L.addEventListener("mouseover", (ev) => {
        const b = bergOf(ev.target);
        if (!b || (tipNow && tipNow.b === b)) return;
        if (tipNow) tipNow.t.hide();
        const n = b.__node && b.__node(), t = n && window.NODE_DRAW.tipOf(n);
        tipNow = t ? { b, t } : null;
        if (t) t.show(ev);
      });
      L.addEventListener("mousemove", (ev) => { if (tipNow) tipNow.t.move(ev); });
      L.addEventListener("mouseout", (ev) => {
        if (!tipNow || bergOf(ev.relatedTarget) === tipNow.b) return;
        tipNow.t.hide(); tipNow = null;
      });
    }
    function clear() {
      drawn.forEach((d) => d.g.remove());
      drawn.clear();
      if (layer) layer.remove();
      if (focusLayer) focusLayer.remove();
      last = { shown: 0, thinned: 0, keys: [] };
    }
    // While a highlight holds (class hover-solo of the <svg>, area-pin.js and area-analogy.js), only the mountains
    // of the nodes in its layer stay (class beteiligt; the rule in area-graph.css hides the others), as the other nodes are hidden
    // (todo B1106; user, 10 December 2026: "Auf jeden Fall müssen die Gebäude auch ausgeblendet werden"). The keys are read from
    // the layer in the same task as the class changes (a MutationObserver, as hangSolo of area-map-nodes.js) and kept for the
    // groups that sync draws while the highlight holds.
    let involved = null;
    const mark = (g) => g.classList.toggle("beteiligt", !!involved && involved.has(g.getAttribute("data-key")));
    function markAll() {
      involved = svg.classList.contains("hover-solo") ? new Set([...svg.querySelectorAll("g.schwebe-praemissen [data-key]")].map((e) => e.getAttribute("data-key"))) : null;
      drawn.forEach((d) => mark(d.g));
    }
    new MutationObserver(markAll).observe(svg, { attributes: true, attributeFilter: ["class"] });
    // A mountain of the map covers the other nodes and names of the map, also in part; only its own node and its name stay over
    // it (todo B1117; user, 10 December 2026, S488: "es gibt immer noch knoten, die einen Berg überdecken", "Berge sollen auch
    // \"fremde\" Label überdecken"; the same way as the buildings of todo B1104 before). The layer of the mountains lies below the
    // nodes (their own node must stay clickable), so the covering is a mask on the layer of the nodes of the map (MN.g, with the
    // layer of their names): white everywhere, black over the outline of each mountain (its fill and its cloud), white again over
    // its own node and its own name. A node or name whose centre lies inside another mountain takes no mouse (class unter-berg,
    // area-graph.css), so the mountain keeps its tooltip there.
    let maskEl = null, under = new Set();
    // All geometry is read first and the mask written after, so that the page lays out once (a write between two reads would
    // lay it out again); the mask is written again only when its content changes; a point is tested against the outline of a
    // mountain (isPointInFill of its drawn fill) only inside the box of the mountain.
    let maskSig = "";
    function coverNodes(list, V) {
      const host = MN.g;
      if (!list.length || !host || !layer) {
        if (host && host.hasAttribute("mask")) host.removeAttribute("mask");
        under.forEach((g) => g.classList.remove("unter-berg")); under.clear(); maskSig = "";
        return;
      }
      // read: the mountains with their boxes in the coordinates of the map, the boxes of their own nodes and names
      const shapes = [], own = new Set();
      for (const w of list) {
        const d = drawn.get(w.key), b = d && d.g.firstChild, m = b && b.__shape;
        if (!m) continue;
        shapes.push({ w, d, m, p: b.firstChild, x0: V.x + w.box.x0 * V.s, x1: V.x + w.box.x1 * V.s, y0: V.y + w.box.y0 * V.s, y1: V.y + w.box.y1 * V.s });
        if (w.it && w.it.vis && w.it.g.isConnected) own.add(w.it);
      }
      const ctm = host.getScreenCTM(), inv = ctm && ctm.inverse();
      const toMap = (x, y) => (inv ? new DOMPoint(x, y).matrixTransform(inv) : { x, y });
      const boxOf = (e) => {
        if (!e || !e.isConnected || e.style.visibility === "hidden") return null;
        const r = e.getBoundingClientRect();
        if (!r.width) return null;
        const a = toMap(r.left, r.top), z = toMap(r.right, r.bottom);
        return { x0: Math.min(a.x, z.x), y0: Math.min(a.y, z.y), x1: Math.max(a.x, z.x), y1: Math.max(a.y, z.y) };
      };
      const whites = [];
      own.forEach((it) => { [it.g, it.text].forEach((e) => { const r = boxOf(e); if (r) whites.push(r); }); });
      const pad = 1.5 * V.s, reach = 240 * V.s; // reach: the longest name beside its node, in the units of the map
      const near = (x, y, e) => shapes.some((S) => x >= S.x0 - e && x <= S.x1 + e && y >= S.y0 - e && y <= S.y1 + e);
      const inside = (x, y, key) => shapes.some((S) => S.w.src !== key && x >= S.x0 && x <= S.x1 && y >= S.y0 && y <= S.y1 && S.p.isPointInFill(new DOMPoint((x - S.w.x) / S.w.k, (y - S.w.y) / S.w.k)));
      const now = new Set();
      for (const it of MN.items) {
        if (!it.vis || own.has(it) || !near(it.x, it.y, reach)) continue;
        if (inside(it.x, it.y, it.key)) now.add(it.g);
        const r = boxOf(it.text);
        if (r && inside((r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2, it.key)) now.add(it.text);
      }
      // write: the mask (only when it changes) and the classes
      const sig = shapes.map((S) => S.w.key + S.d.t).join(";") + "|" + whites.map((r) => [r.x0, r.y0, r.x1, r.y1].map((v) => Math.round(v * 10)).join(",")).join(";");
      if (sig !== maskSig) {
        maskSig = sig;
        if (!maskEl) {
          const defs = el("defs", {});
          maskEl = el("mask", { id: "berg-maske", maskUnits: "userSpaceOnUse", maskContentUnits: "userSpaceOnUse", x: -1e6, y: -1e6, width: 2e6, height: 2e6 }, defs);
          maskEl.__defs = defs;
        }
        if (maskEl.__defs.parentNode !== layer) layer.insertBefore(maskEl.__defs, layer.firstChild);
        maskEl.textContent = "";
        el("rect", { x: -1e6, y: -1e6, width: 2e6, height: 2e6, fill: "#fff" }, maskEl);
        for (const { d, m } of shapes) {
          const g = el("g", { transform: d.t, fill: "#000" }, maskEl);
          el("path", { d: m.fill }, g);
          if (m.cloud) {
            m.cloud.circles.forEach((q) => el("circle", { cx: f2(q.cx), cy: f2(q.cy), r: f2(q.r + 0.5) }, g));
            const r = m.cloud.rect;
            el("rect", { x: f2(r.x), y: f2(r.y), width: f2(r.width), height: f2(r.height) }, g);
          }
        }
        whites.forEach((r) => el("rect", { x: f2(r.x0 - pad), y: f2(r.y0 - pad), width: f2(r.x1 - r.x0 + 2 * pad), height: f2(r.y1 - r.y0 + 2 * pad), fill: "#fff" }, maskEl));
      }
      if (host.getAttribute("mask") !== "url(#berg-maske)") host.setAttribute("mask", "url(#berg-maske)");
      under.forEach((g) => { if (!now.has(g)) g.classList.remove("unter-berg"); });
      now.forEach((g) => { if (!under.has(g)) g.classList.add("unter-berg"); });
      under = now;
    }
    function sync(on) {
      if (!on || !MN.items || !MN.items.length) { coverNodes([]); clear(); return; }
      const V = visible(), G = zoomGrowth().g, k = V.s * G, want = [];
      let cands = 0, undrawn = 0;
      // the statements of the map outside the area in focus, and those of the inside of the area in focus (the register)
      // the statements of importance 4 and 5 of the map, filtered once per list of items and area in focus
      if (!mapCands || mapCands.items !== MN.items || mapCands.folder !== Z.folder) {
        mapCands = { items: MN.items, folder: Z.folder, list: MN.items.filter((it) => it.grp === "theorems" && it.imp >= 4 && !(Z.folder && it.A && it.A.folder === Z.folder) && specOf(it.key, "map")).map((it) => ({ key: it.key, place: "map", it })) };
      }
      const items = mapCands.list.slice();
      if (Z.folder) keysAt("focus").forEach((key) => { if (key[0] === "t") items.push({ key, place: "focus", it: null }); });
      for (const { key, place, it } of items) {
        const m = specOf(key, place);
        if (!m) continue;
        cands++;
        const f = place === "focus" ? findNode(key, "focus") : null;
        // a mountain also without its node (todo B1039; user, 7 December 2026: "Berge sollen auch ohne Knoten sichtbar sein"):
        // only a place is needed; undrawn counts the mountains whose node is not drawn
        if (place === "focus" ? !f : !(it.vis && shownEl(it.g))) undrawn++;
        if (place === "focus" && !f) continue;
        const x = f ? f.x : it.x, y = f ? f.y : it.y;
        const b = LR.MOUNTAIN_BASE[m.imp], h = LR.heightOf(b, m.height);
        // the box on the screen (px), as landscape-shapes.js lays the mountain out
        const sx = (x - V.x) / V.s, sy = (y - V.y) / V.s;
        const box = { x0: sx + (0.18 * b - b) * G, x1: sx + 0.18 * b * G, y0: sy - (h + (m.cloud ? 11 * b / 104 : 0)) * G, y1: sy + 5 * G };
        if (box.x1 < -b * G || box.x0 > V.w / V.s + b * G || box.y1 < -b * G || box.y0 > V.h / V.s + b * G) continue;
        want.push({ key: key + "|" + place, src: key, m, place, x, y, box, it, k });
      }
      // the thinning: the more important, then the higher mountain first
      want.sort((a, b) => b.m.imp - a.m.imp || b.m.height - a.m.height || (a.key < b.key ? -1 : 1));
      const placed = [], area = (r) => (r.x1 - r.x0) * (r.y1 - r.y0);
      const cover = (a, b) => Math.max(0, Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0)) * Math.max(0, Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0));
      let thinned = 0;
      for (const w of want) {
        if (placed.some((p) => cover(w.box, p.box) > 0.25 * area(p.box))) { thinned++; continue; }
        placed.push(w);
      }
      const ML = mapLayer(), FL = Z.folder ? hostLayer() : null;
      if (!Z.folder && focusLayer) focusLayer.remove();
      const keep = new Set();
      for (const w of placed) {
        const parent = w.place === "focus" ? FL : ML;
        if (!parent) continue;
        let d = drawn.get(w.key);
        if (!d) {
          const g = el("g", { class: "berg", "data-key": w.src });
          // the node of the statement, for the tooltip (todo B1076)
          const src = w.src, it = w.it;
          g.__node = w.place === "focus" ? () => { const f = findNode(src, "focus"); return f && f.g; } : () => it && it.g;
          draw(g, { key: w.src, imp: w.m.imp, height: w.m.height, cloud: w.m.cloud });
          d = { g, t: "" };
          drawn.set(w.key, d);
          mark(g);
        }
        if (d.g.parentNode !== parent) parent.appendChild(d.g);
        const t = `translate(${f2(w.x)},${f2(w.y)}) scale(${k.toFixed(5)})`;
        if (d.t !== t) { d.g.setAttribute("transform", t); d.t = t; }
        keep.add(w.key);
      }
      drawn.forEach((d, key) => { if (!keep.has(key)) { d.g.remove(); drawn.delete(key); } });
      coverNodes(placed.filter((w) => w.place === "map" && keep.has(w.key)), V);
      last = { candidates: cands, undrawn, shown: keep.size, thinned, keys: placed.filter((w) => keep.has(w.key)).map((w) => w.src) };
    }
    return { sync, info: () => last };
  }
  window.AREA_MOUNTAINS = { draw, create };
})();
