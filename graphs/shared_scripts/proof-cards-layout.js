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
//   path(pts, r) the SVG path of a line at right angles with round corners of radius r (at most half the shorter segment)
//   ready() a promise: ELK is loaded (vendor/elkjs-0.12.1 beside this script; in node through require)
// Classic script (window.PROOF_CARDS_LAYOUT), also module.exports.
(function () {
  "use strict";
  const W = typeof window !== "undefined" ? window : globalThis;
  const K = { PAD: 12, GAP: 16, LAYER_GAP: 34, GROUP_PAD: 12, GROUP_GAP: 24, R: 6 };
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
  function path(pts, r) {
    r = r == null ? K.R : r;
    const f = (v) => +v.toFixed(1);
    if (!pts || pts.length < 2) return "";
    let d = "M" + f(pts[0].x) + "," + f(pts[0].y);
    for (let i = 1; i < pts.length - 1; i++) {
      const p = pts[i - 1], q = pts[i], n = pts[i + 1];
      const l1 = Math.hypot(q.x - p.x, q.y - p.y), l2 = Math.hypot(n.x - q.x, n.y - q.y), k = Math.min(r, l1 / 2, l2 / 2);
      if (k < 0.5) { d += "L" + f(q.x) + "," + f(q.y); continue; }
      const a = { x: q.x - ((q.x - p.x) / l1) * k, y: q.y - ((q.y - p.y) / l1) * k }, b = { x: q.x + ((n.x - q.x) / l2) * k, y: q.y + ((n.y - q.y) / l2) * k };
      d += "L" + f(a.x) + "," + f(a.y) + "Q" + f(q.x) + "," + f(q.y) + " " + f(b.x) + "," + f(b.y);
    }
    const z = pts[pts.length - 1];
    return d + "L" + f(z.x) + "," + f(z.y);
  }
  const API = { K, layout, alignTops, path, ready };
  W.PROOF_CARDS_LAYOUT = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})();
