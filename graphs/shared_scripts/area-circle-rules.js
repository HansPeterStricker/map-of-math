// The rules of the circle (todo B163; plan reports/B163 2026-11-18 Circle und Bipartite/plan.md, task 1): pure geometry
// without DOM, shared by the circle of the areas (area-graph-layout.js, area-graph-draw.js, area-graph-switch.js) and the
// arrangements "Circle" and "Bipartite" of the subareas and entities (area-arrange.js), so that both circles are computed by
// the same functions (R3). Taken over from area-graph-layout.js (slots, optimise, growCircles), area-graph-draw.js
// (circleNames, ring, resample, centre, pair of morphData) and area-graph-switch.js (resampleLoop, matchLoop, ease).
//   State: none.
//   api (window.AREA_CIRCLE_RULES, in Node module.exports):
//     slots(groups, { room, gap })           angle of every unit (u.angle), g.from, g.to of every group, groups.total
//     optimise(groups, pairs, { room, gap }) exchanges units inside every group that is not fixed until the sum of
//                                            weight × angular distance of the pairs [u, v, w] no longer falls; the sum
//     growRadius(units, R0, radiusOf, gap)   smallest radius ≥ R0 at which neighbouring units on the circle do not overlap
//     groupLines(name, arcLength, width)     the name in one line, or in two lines of about equal width when it does not fit
//     circleLabels(units, o)                 the names of the units of a circle: flat with leaders up to FLAT_MAX units,
//                                            else radial, names of low importance hidden where they would collide
//     arcRing, resampleLoop, loopCentre, pairLoops, matchLoop   loops of points for the regions gliding to their arcs
//     bipartiteColumns(nodes, edges, groupOrder)                the two columns of the bipartite diagram
//     circleEdge(a, b, c, k), columnEdge(a, b)                  the curves of an edge on the circle and between the columns
//     ease(x), DURATION                                         the easing and the duration of a change (ms)
// Loaded before area-graph-layout.js (list extra of tests/make-overview.js); tests/test-circle-rules.js.
(function () {
  "use strict";
  // up to this number of units the names stand flat outside with leaders, beyond it radially (user, 18 November 2026: "bis
  // etwa 40 Knoten waagerecht"; F1 of the plan: 45, so that the 43 areas stand flat)
  const FLAT_MAX = 45;
  const DURATION = 1400;
  const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const P = (r, a) => ({ x: r * Math.cos(a), y: r * Math.sin(a) });
  const one = () => 1;

  // groups: arrays of units; the angle of each unit from its slot, a gap between the groups; room(u) the share of a slot
  function slots(groups, o = {}) {
    const room = o.room || one, gap = o.gap == null ? 1 : o.gap;
    const total = groups.reduce((s, g) => s + g.reduce((t, u) => t + room(u), 0), 0) + gap * groups.length;
    let pos = gap / 2;
    groups.forEach((g) => {
      g.from = pos;
      g.forEach((u) => { u.angle = -Math.PI / 2 + (2 * Math.PI * (pos + room(u) / 2)) / total; pos += room(u); });
      g.to = pos;
      pos += gap;
    });
    groups.total = total;
  }
  function optimise(groups, pairs, o = {}) {
    const room = o.room || one;
    const sum = () => {
      let s = 0;
      for (const [a, b, n] of pairs) { let d = Math.abs(a.angle - b.angle); if (d > Math.PI) d = 2 * Math.PI - d; s += n * d; }
      return s;
    };
    const cost = () => { slots(groups, o); return sum(); };
    // While every unit takes the same room, exchanging two units of a group only exchanges their two angles: the angles of all
    // others stay, so slots need not run for every trial (todo B295, L2). The angles and the sum are the same numbers.
    const sameRoom = groups.every((g) => g.every((u) => room(u) === 1));
    const swap = (g, i, j) => {
      [g[i], g[j]] = [g[j], g[i]];
      if (sameRoom) { const a = g[i].angle; g[i].angle = g[j].angle; g[j].angle = a; }
    };
    let best = cost();
    for (let improved = true, rounds = 0; improved && rounds < 50; rounds++) {
      improved = false;
      groups.forEach((g) => {
        if (g.fixed) return;
        for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) {
          swap(g, i, j);
          const c = sameRoom ? sum() : cost();
          if (c < best - 1e-9) { best = c; improved = true; } else swap(g, i, j);
        }
      });
    }
    slots(groups, o);
    return best;
  }
  // the circle grows until neighbouring units no longer overlap (3 November 2026, more than thirty areas)
  function growRadius(units, R0, radiusOf, gap) {
    let R = R0;
    const list = units.slice().sort((a, b) => a.angle - b.angle);
    list.forEach((u, i) => {
      const v = list[(i + 1) % list.length];
      if (v === u) return;
      let d = Math.abs(v.angle - u.angle);
      if (d > Math.PI) d = 2 * Math.PI - d;
      const need = (radiusOf(u) + radiusOf(v) + gap) / (2 * Math.sin(d / 2) || 1e-9);
      if (need > R) R = Math.ceil(need);
    });
    return R;
  }
  // a name on an arc: two lines of about equal width when it is wider than the arc
  function groupLines(name, arcLength, width) {
    if (width(name) <= arcLength) return [name];
    const w = name.split(" ");
    if (w.length < 2) return [name];
    let best = 1, bestD = Infinity;
    for (let i = 1; i < w.length; i++) { const d = Math.abs(width(w.slice(0, i).join(" ")) - width(w.slice(i).join(" "))); if (d < bestD) { bestD = d; best = i; } }
    return [w.slice(0, best).join(" "), w.slice(best).join(" ")];
  }
  // positions of a column of names (one half of the circle), wished y in order, at least d apart, as close to their wishes
  // as possible: blocks of names that would collide are merged and centred on the mean of their wishes
  function spread(want, d) {
    const blocks = [];
    want.forEach((w, i) => {
      let b = { items: [i], sum: w };
      const start = (x) => x.sum / x.items.length - (d * (x.items.length - 1)) / 2;
      while (blocks.length) {
        const p = blocks[blocks.length - 1];
        if (start(p) + d * p.items.length <= start(b) + 1e-9) break;
        blocks.pop();
        b = { items: p.items.concat(b.items), sum: p.sum + b.sum };
      }
      blocks.push(b);
    });
    const out = new Array(want.length);
    blocks.forEach((b) => { const s = b.sum / b.items.length - (d * (b.items.length - 1)) / 2; b.items.forEach((j, k) => { out[j] = s + k * d; }); });
    return out;
  }
  // The names of the units of a circle (user, 18 November 2026: "Wie empfohlen"): up to flatMax units flat outside with
  // leaders, the right half left-aligned, the left half right-aligned, moved apart vertically; beyond that radially on the
  // prolongation of the radius, turned by 180° on the left half, names of low importance only while the mouse is over them.
  // units: { angle, r? }, places relative to the centre (cx, cy). o: R (radius of the circle), fs (font size), flatMax,
  // importanceOf(u), off (distance of a radial name from the rim of its unit, default 4), column (distance of the flat names
  // beyond the circle, default 2 · fs). Returns { mode, labels: [{ u, x, y, anchor, rotate, leader, hidden }] }; y is the
  // middle of the line (the text is drawn with dy = .35em).
  function circleLabels(units, o) {
    const R = o.R, fs = o.fs, cx = o.cx || 0, cy = o.cy || 0, rOf = (u) => u.r || 0;
    const flatMax = o.flatMax == null ? FLAT_MAX : o.flatMax, imp = o.importanceOf || (() => 3);
    if (units.length <= flatMax) {
      const labels = [], col = R + (o.column == null ? 2 * fs : o.column), d = 1.25 * fs;
      [true, false].forEach((right) => {
        const half = units.filter((u) => (Math.cos(u.angle) >= 0) === right).sort((a, b) => Math.sin(a.angle) - Math.sin(b.angle));
        const ys = spread(half.map((u) => R * Math.sin(u.angle)), d);
        half.forEach((u, i) => {
          const y = ys[i], s = right ? 1 : -1, x = s * Math.sqrt(Math.max(0, col * col - y * y)) || s * fs;
          const nx = R * Math.cos(u.angle), ny = R * Math.sin(u.angle), lx = x - s * 3, L = Math.hypot(lx - nx, y - ny) || 1, r = rOf(u) + 1;
          labels.push({ u, x: cx + x, y: cy + y, anchor: right ? "start" : "end", rotate: 0, hidden: false,
            leader: [cx + nx + ((lx - nx) / L) * r, cy + ny + ((y - ny) / L) * r, cx + lx, cy + y] });
        });
      });
      return { mode: "flat", labels };
    }
    const minGap = (1.1 * fs) / R, shown = [], labels = [];
    const dist = (a, b) => { let d = Math.abs(a - b) % (2 * Math.PI); return d > Math.PI ? 2 * Math.PI - d : d; };
    units.map((u, i) => ({ u, i, w: imp(u) })).sort((a, b) => b.w - a.w || a.i - b.i).forEach(({ u, w }) => {
      const free = shown.every((a) => dist(a, u.angle) >= minGap - 1e-12);
      const hidden = !(w >= 5 || free);
      if (!hidden) shown.push(u.angle);
      const left = Math.cos(u.angle) < 0, deg = (u.angle * 180) / Math.PI, q = P(R + rOf(u) + (o.off == null ? 4 : o.off), u.angle);
      labels.push({ u, x: cx + q.x, y: cy + q.y, anchor: left ? "end" : "start", rotate: left ? deg + 180 : deg, leader: null, hidden });
    });
    return { mode: "radial", labels: units.map((u) => labels.find((l) => l.u === u)) };
  }
  // ------------------------------------------------------------ loops of points (todo B109: regions glide to their arcs)
  // the segment of the ring between the angles a0 and a1 as a closed loop of points
  function arcRing(a0, a1, rIn, rOut) {
    const n = Math.max(6, Math.ceil(((a1 - a0) * rOut) / 3)), Q = [];
    for (let i = 0; i <= n; i++) Q.push(P(rOut, a0 + ((a1 - a0) * i) / n));
    for (let i = n; i >= 0; i--) Q.push(P(rIn, a0 + ((a1 - a0) * i) / n));
    return Q;
  }
  // a closed polygon resampled by arc length to n points
  function resampleLoop(Q, n) {
    const L = [0];
    Q.forEach((p, i) => { const q = Q[(i + 1) % Q.length]; L.push(L[i] + Math.hypot(q.x - p.x, q.y - p.y)); });
    const out = [];
    for (let k = 0, j = 0; k < n; k++) {
      const t = (k * L[Q.length]) / n;
      while (j < Q.length - 1 && L[j + 1] < t) j++;
      const a = Q[j], b = Q[(j + 1) % Q.length], f = (t - L[j]) / (L[j + 1] - L[j] || 1);
      out.push({ x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f });
    }
    return out;
  }
  const signedArea = (Q) => Q.reduce((s, p, i) => { const q = Q[(i + 1) % Q.length]; return s + p.x * q.y - q.x * p.y; }, 0) / 2;
  // the centroid of the area of a loop
  function loopCentre(Q) {
    let a = 0, x = 0, y = 0;
    Q.forEach((p, i) => { const q = Q[(i + 1) % Q.length], c = p.x * q.y - q.x * p.y; a += c; x += (p.x + q.x) * c; y += (p.y + q.y) * c; });
    return a ? { x: x / (3 * a), y: y / (3 * a) } : Q[0];
  }
  // the best start of the loop d for the loop s (both about their centres cs, cd): the shift k with the least squared distance
  function bestShift(s, d, cs, cd) {
    const n = s.length;
    let best = 0, bestD = Infinity;
    for (let k = 0; k < n; k++) {
      let sum = 0;
      for (let i = 0; i < n && sum < bestD; i++) { const a = s[i], b = d[(i + k) % n]; sum += (a.x - cs.x - b.x + cd.x) ** 2 + (a.y - cs.y - b.y + cd.y) ** 2; }
      if (sum < bestD) { bestD = sum; best = k; }
    }
    return best;
  }
  // The largest of the loops of a region and the loop target, both resampled to n points with the same orientation, the start
  // of target chosen so that the two shapes, each about its centroid, are closest; the further loops (extra) shrink towards
  // the centre of the region. null without a loop.
  function pairLoops(loops, target, n) {
    if (!loops || !loops.length) return null;
    const sorted = loops.slice().sort((p, q) => Math.abs(signedArea(q)) - Math.abs(signedArea(p)));
    const src = resampleLoop(sorted[0], n);
    let dst = resampleLoop(target, n);
    if (Math.sign(signedArea(src)) !== Math.sign(signedArea(dst))) dst = dst.reverse();
    const cs = loopCentre(src), cd = loopCentre(dst), best = bestShift(src, dst, cs, cd);
    return { src, dst: src.map((_, i) => dst[(i + best) % n]), cen: cs, cenDst: cd, extra: sorted.slice(1) };
  }
  // the loop dst matched to the loop src as it stands (same number of points and orientation, best start; the centres are the
  // means of the points): a band contracting into its cell of the matrix (area-graph-switch.js)
  function matchLoop(src, dst) {
    const n = src.length;
    let d = resampleLoop(dst, n);
    if (Math.sign(signedArea(src)) !== Math.sign(signedArea(d))) d = d.reverse();
    const c = (Q) => ({ x: Q.reduce((s, p) => s + p.x, 0) / n, y: Q.reduce((s, p) => s + p.y, 0) / n });
    const best = bestShift(src, d, c(src), c(d));
    return src.map((_, i) => d[(i + best) % n]);
  }
  // ------------------------------------------------------------ the bipartite diagram
  // nodes: [{ id, group }], edges: [{ a, b }] (a used by b). Left the ends a, right the ends b; a node that is both stands on
  // both sides. Groups in groupOrder (unknown groups last, by name), inside a group by the mean place of the partners on the
  // other side (four passes, alternately left and right). y: the slot of the node, 0.6 slots between two groups.
  function bipartiteColumns(nodes, edges, groupOrder) {
    const byId = new Map(nodes.map((n) => [n.id, n])), order = new Map((groupOrder || []).map((g, i) => [String(g), i]));
    const left = [...new Set(edges.map((e) => e.a))].filter((id) => byId.has(id)), right = [...new Set(edges.map((e) => e.b))].filter((id) => byId.has(id));
    const gOf = (id) => String(byId.get(id).group);
    const gRank = (id) => (order.has(gOf(id)) ? order.get(gOf(id)) : order.size);
    const place = (list) => { const m = new Map(); let y = 0, prev = null; list.forEach((id) => { if (prev != null && gOf(id) !== prev) y += 0.6; m.set(id, y); y += 1; prev = gOf(id); }); return m; };
    const sortBy = (list, key) => list.slice().sort((p, q) => gRank(p) - gRank(q) || (gRank(p) === order.size ? gOf(p).localeCompare(gOf(q)) : 0) || key(p) - key(q) || (p < q ? -1 : p > q ? 1 : 0));
    let L = sortBy(left, () => 0), Rt = sortBy(right, () => 0);
    const mean = (id, side, other) => { const ys = edges.filter((e) => (side === "L" ? e.a : e.b) === id).map((e) => other.get(side === "L" ? e.b : e.a)).filter((y) => y != null); return ys.length ? ys.reduce((s, y) => s + y, 0) / ys.length : 0; };
    for (let pass = 0; pass < 4; pass++) {
      if (pass % 2 === 0) { const pr = place(Rt); L = sortBy(L, (id) => mean(id, "L", pr)); }
      else { const pl = place(L); Rt = sortBy(Rt, (id) => mean(id, "R", pl)); }
    }
    const pl = place(L), pr = place(Rt);
    return { left: L.map((id) => ({ id, y: pl.get(id) })), right: Rt.map((id) => ({ id, y: pr.get(id) })) };
  }
  // an edge on the circle: a quadratic curve whose control point lies at the share k (0.25) of the way from the centre c to
  // the middle of the chord
  function circleEdge(a, b, c, k = 0.25) {
    const qx = c.x + ((a.x + b.x) / 2 - c.x) * k, qy = c.y + ((a.y + b.y) / 2 - c.y) * k;
    return `M${a.x.toFixed(1)},${a.y.toFixed(1)}Q${qx.toFixed(1)},${qy.toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)}`;
  }
  // an edge between the two columns: a cubic curve with horizontal tangents
  function columnEdge(a, b) {
    const mx = (a.x + b.x) / 2;
    return `M${a.x.toFixed(1)},${a.y.toFixed(1)}C${mx.toFixed(1)},${a.y.toFixed(1)} ${mx.toFixed(1)},${b.y.toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)}`;
  }
  const RULES = { FLAT_MAX, DURATION, ease, slots, optimise, growRadius, groupLines, circleLabels, arcRing, resampleLoop, loopCentre, pairLoops, matchLoop, bipartiteColumns, circleEdge, columnEdge };
  if (typeof window !== "undefined") window.AREA_CIRCLE_RULES = RULES;
  if (typeof module !== "undefined" && module.exports) module.exports = RULES;
})();
