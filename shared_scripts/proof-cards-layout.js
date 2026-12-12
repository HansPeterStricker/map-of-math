// The arrangement of the proof graph as cards (todo B699.16): ELK layered from top to bottom (premises above, the theorem below;
// graphs/CLAUDE.md, "Beweisschritte sind nummeriert; der Satz steht unten"), lines at right angles (elk.edgeRouting ORTHOGONAL,
// STYLEGUIDE.md B8), the cards of a layer with the same top (elk.alignment TOP; user, 30 November 2026, S327: "Karten einer
// Schicht oben bündig"), groups as boxes with a head band (a section, "From other sections", the sections of the whole graph).
// Pure: no DOM except loading ELK (ready); the sizes of the cards come from the caller (measured in the browser).
//   layout(spec) -> Promise of CL = { pos: Map id -> { x, y, w, h, g (the key of its group) }, groups: Map key -> { x, y, w, h, head, title }, edges:
//     [{ a, b, pts }], W, H }. spec = { nodes: [{ id, w, h, group? }], edges: [[a, b]], groups: [{ key, title, head }] }: head
//     the height of the head band of a group; the nodes and groups in the order the picture should keep where ELK is free
//     (the order of the steps). Coordinates of the whole picture with a margin of PAD.
//   alignTops(CL) the cards of one group whose vertical extents overlap moved up to the smallest top of their layer, the ends of
//     their lines with them (the repair of the sketch, used only where ELK leaves cards of a layer at different tops)
//   path(pts, r, hops) the SVG path of a line at right angles with round corners of radius r (at most half the shorter segment);
//     hops: [{ i, x, w }] a bridge above the line on segment i from x - w to x + w (half circle of radius K.HOP, wider over
//     neighbouring lines closer than 2 K.HOP)
//   bridges(edges) each edge gets hops: where one of its horizontal segments crosses a vertical segment of another edge, the
//     horizontal one makes a bridge over it (todo B822; user, 30 November 2026, S328: "Hier wollte ich doch eine Brücke sehen")
//   ready() a promise: ELK is loaded (vendor/elkjs-0.12.1 beside this script; in node through require)
// Classic script (window.PROOF_CARDS_LAYOUT), also module.exports.
(function () {
  "use strict";
  const W = typeof window !== "undefined" ? window : globalThis;
  const K = { PAD: 12, GAP: 16, LAYER_GAP: 34, GROUP_PAD: 12, GROUP_GAP: 24, R: 6, HOP: 4, END_H: 12, END_V: 2 };
  const SELF = typeof document !== "undefined" && document.currentScript ? document.currentScript.src : null;
  let elk = null, loading = null;
  function ready() {
    if (elk) return Promise.resolve(true);
    if (W.ELK) { elk = new W.ELK(); return Promise.resolve(true); }
    if (typeof require !== "undefined" && typeof document === "undefined") { const E = require("./vendor/elkjs-0.12.1/elk.bundled.js"); elk = new E(); return Promise.resolve(true); }
    if (!SELF) return Promise.reject(new Error("ELK is not loaded"));
    if (!loading) loading = new Promise((res, rej) => {
      const sc = document.createElement("script");
      sc.src = SELF.replace(/[^/]*$/, "vendor/elkjs-0.12.1/elk.bundled.js");
      sc.onload = () => { elk = new W.ELK(); res(true); };
      sc.onerror = () => rej(new Error("ELK did not load"));
      document.head.appendChild(sc);
    });
    return loading;
  }
  const ROOT = {
    "elk.algorithm": "layered", "elk.direction": "DOWN", "elk.edgeRouting": "ORTHOGONAL", "elk.hierarchyHandling": "INCLUDE_CHILDREN",
    "elk.json.edgeCoords": "ROOT", "elk.json.shapeCoords": "ROOT", "elk.layered.spacing.nodeNodeBetweenLayers": String(K.LAYER_GAP),
    "elk.spacing.nodeNode": String(K.GAP), "elk.layered.spacing.edgeNodeBetweenLayers": "12", "elk.spacing.edgeNode": "12", "elk.spacing.edgeEdge": "8",
    "elk.layered.spacing.edgeEdgeBetweenLayers": "8", "elk.layered.nodePlacement.strategy": "NETWORK_SIMPLEX", "elk.separateConnectedComponents": "false",
    "elk.layered.considerModelOrder.strategy": "NODES_AND_EDGES", "elk.padding": "[top=0,left=0,bottom=0,right=0]",
  };
  function layout(spec) {
    return ready().then(() => {
      const groups = spec.groups || [], inGroup = new Map(groups.map((g) => [g.key, []]));
      const kid = (n) => ({ id: n.id, width: n.w, height: n.h, layoutOptions: { "elk.alignment": "TOP" } });
      const top = [];
      spec.nodes.forEach((n) => { if (n.group != null && inGroup.has(n.group)) inGroup.get(n.group).push(kid(n)); else top.push(kid(n)); });
      groups.forEach((g, i) => {
        const ch = inGroup.get(g.key);
        if (!ch.length) return;
        top.push({ id: "\u0002g" + i, children: ch, layoutOptions: { "elk.padding": `[top=${g.head + K.GROUP_PAD},left=${K.GROUP_PAD},bottom=${K.GROUP_PAD},right=${K.GROUP_PAD}]`, "elk.alignment": "TOP" } });
      });
      const known = new Set(spec.nodes.map((n) => n.id));
      // plain arrays of this realm (the importer of ELK tests instanceof Array; the tests build the spec in another realm)
      const edges = Array.from(spec.edges, (e) => [e[0], e[1]]).filter(([a, b]) => known.has(a) && known.has(b) && a !== b).map(([a, b], i) => ({ id: "e" + i, sources: [a], targets: [b] }));
      const opts = Object.assign({}, ROOT, groups.length ? { "elk.spacing.nodeNode": String(K.GROUP_GAP), "elk.layered.spacing.nodeNodeBetweenLayers": String(K.LAYER_GAP) } : {});
      return elk.layout({ id: "root", layoutOptions: opts, children: top, edges }).then((r) => {
        const pos = new Map(), gr = new Map();
        (r.children || []).forEach((c) => {
          if (c.id.startsWith("\u0002g")) {
            const g = groups[+c.id.slice(2)];
            gr.set(g.key, { x: c.x + K.PAD, y: c.y + K.PAD, w: c.width, h: c.height, head: g.head, title: g.title });
            (c.children || []).forEach((d) => pos.set(d.id, { x: d.x + K.PAD, y: d.y + K.PAD, w: d.width, h: d.height, g: g.key }));
          } else pos.set(c.id, { x: c.x + K.PAD, y: c.y + K.PAD, w: c.width, h: c.height });
        });
        const out = [];
        (r.edges || []).forEach((e) => {
          const [a] = e.sources, [b] = e.targets, s = (e.sections || [])[0];
          if (!s) return;
          out.push({ a, b, pts: [s.startPoint, ...(s.bendPoints || []), s.endPoint].map((p) => ({ x: p.x + K.PAD, y: p.y + K.PAD })) });
        });
        const CL = { pos, groups: gr, edges: out, W: r.width + 2 * K.PAD, H: r.height + 2 * K.PAD };
        alignTops(CL);
        bridges(CL.edges);
        return CL;
      });
    });
  }
  // the cards of one layer of one group at one top (only where ELK did not already do it); a group keeps its frame. The groups
  // are laid out side by side and have layers of their own: cards of two groups are never one layer
  function alignTops(CL) {
    const dy = new Map(), byGroup = new Map();
    CL.pos.forEach((p, id) => { const k = p.g == null ? "" : p.g; if (!byGroup.has(k)) byGroup.set(k, []); byGroup.get(k).push({ id, top: p.y, bottom: p.y + p.h, dy: 0 }); });
    byGroup.forEach((list) => {
      list.sort((a, b) => a.top - b.top);
      let layer = [], low = -Infinity;
      const flush = () => { const t = Math.min(...layer.map((n) => n.top)); layer.forEach((n) => { n.dy = t - n.top; }); };
      list.forEach((n) => { if (layer.length && n.top >= low) { flush(); layer = []; low = -Infinity; } layer.push(n); low = Math.max(low, n.bottom); });
      if (layer.length) flush();
      list.forEach((n) => { if (Math.abs(n.dy) > 0.01) dy.set(n.id, n.dy); });
    });
    if (!dy.size) return 0;
    dy.forEach((d, id) => { CL.pos.get(id).y += d; });
    CL.edges.forEach((e) => {
      if (dy.has(e.a)) e.pts[0].y += dy.get(e.a);
      if (dy.has(e.b)) e.pts[e.pts.length - 1].y += dy.get(e.b);
    });
    return dy.size;
  }
  // a line at right angles with round corners (user, 30 November 2026: "rechtwinklig mit runden Ecken")
  function path(pts, r, hops) {
    r = r == null ? K.R : r;
    const f = (v) => +v.toFixed(1);
    if (!pts || pts.length < 2) return "";
    let d = "M" + f(pts[0].x) + "," + f(pts[0].y);
    // the bridges of segment i (from pts[i] to pts[i + 1], horizontal) in the direction of the line; the arc runs above the line
    const bridgesOn = (i) => {
      if (!hops || !hops.length) return;
      const p = pts[i], q = pts[i + 1], s = q.x >= p.x ? 1 : -1, H = K.HOP;
      hops.filter((h) => h.i === i).sort((a, b) => s * (a.x - b.x)).forEach((h) => {
        const w = h.w || H;
        d += "L" + f(h.x - s * w) + "," + f(p.y) + "A" + f(w) + "," + H + " 0 0 " + (s > 0 ? 1 : 0) + " " + f(h.x + s * w) + "," + f(p.y);
      });
    };
    for (let i = 1; i < pts.length - 1; i++) {
      const p = pts[i - 1], q = pts[i], n = pts[i + 1];
      bridgesOn(i - 1);
      const l1 = Math.hypot(q.x - p.x, q.y - p.y), l2 = Math.hypot(n.x - q.x, n.y - q.y), k = Math.min(r, l1 / 2, l2 / 2);
      if (k < 0.5) { d += "L" + f(q.x) + "," + f(q.y); continue; }
      const a = { x: q.x - ((q.x - p.x) / l1) * k, y: q.y - ((q.y - p.y) / l1) * k }, b = { x: q.x + ((n.x - q.x) / l2) * k, y: q.y + ((n.y - q.y) / l2) * k };
      d += "L" + f(a.x) + "," + f(a.y) + "Q" + f(q.x) + "," + f(q.y) + " " + f(b.x) + "," + f(b.y);
    }
    bridgesOn(pts.length - 2);
    const z = pts[pts.length - 1];
    return d + "L" + f(z.x) + "," + f(z.y);
  }
  // a bridge needs room on the horizontal segment for the corner (K.R), the bridge (K.HOP) and, at the end of a line, the
  // arrowhead (7 px): K.END_H from its ends; on the vertical segment a crossing counts up to K.END_V from its ends (beyond, the
  // lines only touch)
  const END_H = K.END_H, END_V = K.END_V;
  function segments(e) {
    const H = [], V = [];
    for (let i = 0; i + 1 < e.pts.length; i++) {
      const a = e.pts[i], b = e.pts[i + 1];
      // ELK leaves some segments a fraction of a pixel off the axis
      if (Math.abs(a.y - b.y) < 0.5 && Math.abs(a.x - b.x) >= 0.5) H.push({ i, y: a.y, lo: Math.min(a.x, b.x), hi: Math.max(a.x, b.x) });
      else if (Math.abs(a.x - b.x) < 0.5 && Math.abs(a.y - b.y) >= 0.5) V.push({ x: (a.x + b.x) / 2, lo: Math.min(a.y, b.y), hi: Math.max(a.y, b.y) });
    }
    return { H, V };
  }
  function bridges(edges) {
    const S = edges.map(segments);
    edges.forEach((e, k) => {
      const hops = [];
      S[k].H.forEach((h) => {
        const xs = [];
        S.forEach((o, m) => {
          if (m === k) return;
          o.V.forEach((v) => {
            const inside = v.x >= h.lo + END_H - 0.01 && v.x <= h.hi - END_H + 0.01 && h.y >= v.lo + END_V - 0.01 && h.y <= v.hi - END_V + 0.01;
            if (inside) xs.push(v.x);
          });
        });
        // crossings closer than one bridge share a wider bridge
        xs.sort((a, b) => a - b).forEach((x) => {
          const last = hops.length && hops[hops.length - 1].i === h.i ? hops[hops.length - 1] : null;
          if (last && x - (last.x + last.w - K.HOP) < 2 * K.HOP) { const lo = last.x - last.w + K.HOP; last.x = (lo + x) / 2; last.w = (x - lo) / 2 + K.HOP; } else hops.push({ i: h.i, x, w: K.HOP });
        });
      });
      e.hops = hops;
    });
    return edges;
  }
  const API = { K, layout, alignTops, path, bridges, ready };
  W.PROOF_CARDS_LAYOUT = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})();
