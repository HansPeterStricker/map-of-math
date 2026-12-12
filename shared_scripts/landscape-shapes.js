// Shapes of the mountains of the important statements on the page areas.html (todo B993, plan
// reports/B993 2026-12-07 Berge und Landschaften/plan.md, task 3), after the second sketch
// (skizzen/2026-12-07 1200 b993-mountains-landscapes-v2.js: mountain(), structures(); the scattered forms of the landscapes were removed with todo B1060, the raster picture of
// landscape-raster.js replaces them). Pure: path data and points only, no
// DOM; the file also loads in Node (tests/test-landscape-shapes.js). The drawers of the page (area-mountains.js,
// the legend) turn the result into SVG elements; nothing else draws these shapes (R3).
//   hash(str) -> uint32; rng(seed) -> () => [0, 1)   fixed chance, as in the sketch
//   mountain(key, imp, height, cloud, base)  the mountain of a statement in px with its node at the origin, the node at the
//        foot bottom right and the peak up left (user, 7 December 2026: "Knoten am Fuss rechts unten"); base defaults to
//        LANDSCAPE_RULES.MOUNTAIN_BASE[imp], the height is LANDSCAPE_RULES.heightOf(base, height). Returns
//        { outline (open line over the ridges), fill (closed outline, paper), shade (the right flank), hatch: [d],
//          cloud: { circles: [{ cx, cy, r }], rect: { x, y, width, height } } | null, box: { x0, y0, x1, y1 }, peak: { x, y } }
//   FOOT                 the foot line lies FOOT px below the node
(function (root) {
  "use strict";
  const LR = typeof module !== "undefined" && module.exports ? require("./landscape-rules.js") : root.LANDSCAPE_RULES;
  const FOOT = 5;
  const f1 = (v) => (Math.round(v * 10) / 10).toString();
  const pt = (p) => f1(p[0]) + "," + f1(p[1]);
  const line = (ps) => "M" + ps.map(pt).join("L");

  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  // ---- the mountain of a statement: the shape of the sketch mirrored, so that the node stands at the right foot
  function mountain(key, imp, height, cloud, base) {
    const r = rng(hash(key)), b = base || LR.MOUNTAIN_BASE[imp], h = LR.heightOf(b, height);
    const x1 = 0.18 * b, x0 = x1 - b, y0 = FOOT;
    const px = x0 + b * (0.5 + (r() - 0.5) * 0.16), py = y0 - h;
    const sl = [x0 + (px - x0) * (0.45 + r() * 0.15), y0 - h * (0.45 + r() * 0.2)];
    const s2 = [px + (x1 - px) * (0.35 + r() * 0.2), y0 - h * (0.6 + r() * 0.2)];
    const ridge = [[x0, y0], sl, [px, py], s2, [x1, y0]];
    const hatch = [], steps = Math.round(4 + height * 2.2);
    for (let i = 1; i < steps; i++) {
      const t = i / steps, ax = px + (x1 - px) * t, ay = t < 0.5 ? py + (s2[1] - py) * (t / 0.5) : s2[1] + (y0 - s2[1]) * ((t - 0.5) / 0.5);
      const len = (y0 - ay) * (0.55 + r() * 0.25);
      hatch.push(line([[ax, ay + 1.2], [ax - len * 0.18, ay + len]]));
    }
    const k = b / 104;
    const out = {
      outline: line(ridge), fill: line(ridge) + "Z", shade: line([[px, py], s2, [x1, y0], [px + 2, y0]]) + "Z", hatch,
      cloud: null, box: { x0, y0: py, x1, y1: y0 }, peak: { x: px, y: py },
    };
    if (cloud) {
      out.cloud = { circles: [[-9, 2, 7], [0, -2, 9], [10, 2, 7]].map(([dx, dy, rr]) => ({ cx: px + dx * k, cy: py + dy * k, r: rr * k })),
        rect: { x: px - 15 * k, y: py + k, width: 30 * k, height: 8 * k } };
      out.box.y0 = Math.min(py, py - 11 * k);
    }
    return out;
  }

  const API = { hash, rng, FOOT, mountain };
  if (typeof module !== "undefined" && module.exports) module.exports = API; else root.LANDSCAPE_SHAPES = API;
})(this);
