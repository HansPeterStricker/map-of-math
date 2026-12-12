// Shared smoothed borders of the map (todo B435; user, 16 November 2026: "Können die Hex-Grenzen nicht so geglättet werden,
// dass keine Überlappungen und weißen Inseln entstehen"). Before, every region (group, area, the land) was smoothed on its own,
// so two neighbours rounded their common border differently: a white gap where they bent apart, an overlap where they
// crossed, a white island where three regions meet. Here the borders of the cells are cut into chains, each chain separating
// exactly two labels (an area or the sea), from one junction (a corner where three different labels meet) to the next. Each
// chain is smoothed once with its ends held, and every outline is put together from these chains, so neighbours share the
// very same line.
//   Labels: res.lab (the areas; on the inside of an area the classes, res.group, when there is no lab), the sea -1. A chain on
//   the border between two groups or between a group and the sea is smoothed like the outlines of the groups before (Taubin,
//   then two rounds of Chaikin); a chain between two areas of the same group like the borders of the areas before (the
//   midpoints of the hexagon edges, one round of Chaikin), so that the line stays close to the cells.
//   smooth(res, scale, near) -> { groupLoops, areaLoops, groupChains, areaChains, coastChains }: loops per label as arrays of points
//   (the label on the left), chains as arrays of points (each once). Cached per res and scale.
//   near: every chain smoothed like the borders of the areas (close to the cells; the lines over the hexagonal regions,
//   todo B1135; user, 10 December 2026, S503: "Glättung soll viel näher an der hex-Linie bleiben"); near "raw": the chains
//   along the edges of the cells, not smoothed (the lines of "Smooth borders" off, each border once; todo B1141).
// Used by organicShapes of area-cells.js (only with "Smooth" and without a gap) and smoothUnits of area-geometry.js.
(function (root) {
  "use strict";
  const SQ3 = Math.sqrt(3);
  const DIRS = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]];
  const ANG = DIRS.map(([q, r]) => Math.atan2((SQ3 / 2) * r, q + r / 2));
  const cache = new WeakMap();
  const key = (p) => Math.round(p.x * 1e4) + "," + Math.round(p.y * 1e4);
  // open chains keep both ends; closed chains (an island inside one other region) are smoothed around
  function chaikin(P, closed) {
    const Q = closed ? [] : [P[0]], n = P.length;
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const p = P[i], q = P[(i + 1) % n];
      Q.push({ x: 0.75 * p.x + 0.25 * q.x, y: 0.75 * p.y + 0.25 * q.y }, { x: 0.25 * p.x + 0.75 * q.x, y: 0.25 * p.y + 0.75 * q.y });
    }
    if (!closed) Q.push(P[n - 1]);
    return Q;
  }
  function taubin(P, rounds, closed) {
    let Q = P;
    const n = P.length;
    for (let k = 0; k < rounds; k++) for (const f of [0.5, -0.53]) Q = Q.map((p, i) => {
      if (!closed && (i === 0 || i === n - 1)) return p;
      const a = Q[(i - 1 + n) % n], b = Q[(i + 1) % n];
      return { x: p.x + f * ((a.x + b.x) / 2 - p.x), y: p.y + f * ((a.y + b.y) / 2 - p.y) };
    });
    return Q;
  }
  function mids(P, closed) {
    const n = P.length, M = [];
    for (let i = 0; i < (closed ? n : n - 1); i++) { const p = P[i], q = P[(i + 1) % n]; M.push({ x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }); }
    return closed ? M : [P[0]].concat(M, [P[n - 1]]);
  }
  const soft = (P, closed) => { let Q = taubin(P, 24, closed); for (let k = 0; k < 2; k++) Q = chaikin(Q, closed); return Q; };
  const near = (P, closed) => chaikin(mids(P, closed), closed);
  // A slight waver as of a line drawn by hand (todo B1135; user, 10 December 2026, S503: "bei starker Vergrößerung wie
  // handgezeichnet aussehen, wie in S465"): the line P resampled every half unit (unit: the length of an edge of its cells),
  // each point moved along the normal by a smooth noise of its arc length (two octaves, about two and one unit long),
  // amplitude amp units, fading out within 1.5 units of both ends, so that the chains still meet at their ends. The noise is
  // seeded by the first point: the same chain, computed once, wavers the same way for both neighbours.
  function wobble(P, closed, unit, amp) {
    const n = P.length;
    if (n < 2 || !(unit > 0)) return P;
    const Q = [], step = unit / 2;
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const p = P[i], q = P[(i + 1) % n], k = Math.max(1, Math.ceil(Math.hypot(q.x - p.x, q.y - p.y) / step));
      for (let j = 0; j < k; j++) Q.push({ x: p.x + ((q.x - p.x) * j) / k, y: p.y + ((q.y - p.y) * j) / k });
    }
    if (!closed) Q.push(P[n - 1]);
    const m = Q.length, s = [0];
    for (let i = 1; i < m; i++) s.push(s[i - 1] + Math.hypot(Q[i].x - Q[i - 1].x, Q[i].y - Q[i - 1].y));
    const total = s[m - 1] + (closed ? Math.hypot(Q[0].x - Q[m - 1].x, Q[0].y - Q[m - 1].y) : 0);
    const seed = (Math.round(P[0].x * 7) * 73856093) ^ (Math.round(P[0].y * 7) * 19349663);
    const rnd = (i) => { const v = Math.sin(i * 12.9898 + seed * 0.000123) * 43758.5453; return 2 * (v - Math.floor(v)) - 1; };
    const noise = (t) => { const i = Math.floor(t), f = t - i, w = f * f * (3 - 2 * f); return rnd(i) * (1 - w) + rnd(i + 1) * w; };
    return Q.map((p, i) => {
      const a = Q[closed ? (i - 1 + m) % m : Math.max(0, i - 1)], b = Q[closed ? (i + 1) % m : Math.min(m - 1, i + 1)];
      const tx = b.x - a.x, ty = b.y - a.y, l = Math.hypot(tx, ty) || 1;
      const taper = Math.max(0, Math.min(1, s[i] / (1.5 * unit), (total - s[i]) / (1.5 * unit)));
      const off = amp * unit * taper * (noise(s[i] / (2 * unit)) + 0.5 * noise(s[i] / unit + 17.3));
      return { x: p.x - (ty / l) * off, y: p.y + (tx / l) * off };
    });
  }
  const meanStep = (P) => { let t = 0; for (let i = 1; i < P.length; i++) t += Math.hypot(P[i].x - P[i - 1].x, P[i].y - P[i - 1].y); return P.length > 1 ? t / (P.length - 1) : 0; };

  function smooth(res, scale, closeToCells) {
    let byScale = cache.get(res);
    if (!byScale) { byScale = new Map(); cache.set(res, byScale); }
    const ck = scale + (closeToCells === "raw" ? "|raw" : closeToCells ? "|near" : "");
    if (byScale.has(ck)) return byScale.get(ck);
    const lab = res.lab || res.group, grp = res.group, rc = 1 / SQ3;
    const labOf = (i) => (i < 0 ? -1 : lab[i]);
    const groupOfLab = new Map();
    res.cells.forEach((c, i) => groupOfLab.set(lab[i], grp[i]));
    const groupOf = (l) => (l < 0 ? -1 : groupOfLab.get(l));
    // the corners of the cells: the labels around each one (missing cells are the sea)
    const around = new Map(), count = new Map();
    const corner = (c, k, s) => ({ x: c.x + rc * Math.cos(ANG[k] + s * Math.PI / 6), y: c.y + rc * Math.sin(ANG[k] + s * Math.PI / 6) });
    res.cells.forEach((c, i) => {
      for (let k = 0; k < 6; k++) {
        const kk = key(corner(c, k, -1));
        if (!around.has(kk)) { around.set(kk, new Set()); count.set(kk, 0); }
        around.get(kk).add(lab[i]);
        count.set(kk, count.get(kk) + 1);
      }
    });
    const junction = (kk) => { const s = around.get(kk), n = s ? s.size + (count.get(kk) < 3 ? 1 : 0) : 0; return n >= 3; };
    // directed border edges with the label on the left, from corner a to corner b, and the label on the right
    const next = new Map();
    res.cells.forEach((c, i) => {
      res.nb[i].forEach((d, k) => {
        if (d >= 0 && lab[d] === lab[i]) return;
        const a = corner(c, k, -1), b = corner(c, k, 1);
        next.set(key(a) + ">" + lab[i], { a, b, left: lab[i], right: labOf(d), used: false });
      });
    });
    // walk the loops of every label and cut them at the junctions into chains
    const chains = new Map(); // canonical key -> { pts (scaled, smoothed, in the canonical direction), left, right }
    const loopsOf = new Map(); // label -> [[ { chain, rev } ]]
    const take = (raw, left, right, closed) => {
      const ks = raw.map(key), fwd = ks.join("|"), rv = ks.slice().reverse().join("|");
      const canon = closed ? null : fwd <= rv ? fwd : rv, rev = !closed && fwd > rv;
      if (canon && chains.has(canon)) return { chain: chains.get(canon), rev };
      const pts0 = (rev ? raw.slice().reverse() : raw).map((p) => ({ x: p.x * scale, y: p.y * scale }));
      const sameGroup = left >= 0 && right >= 0 && groupOf(left) === groupOf(right);
      const ch = { pts: closeToCells === "raw" ? pts0 : closeToCells ? wobble(near(pts0, closed), closed, meanStep(pts0), WOBBLE) : sameGroup ? near(pts0, closed) : soft(pts0, closed), left: rev ? right : left, right: rev ? left : right, closed };
      if (canon) chains.set(canon, ch); else chains.set("closed:" + left + ":" + fwd, ch);
      return { chain: ch, rev };
    };
    for (const [k0, e0] of [...next].sort((p, q) => (p[0] < q[0] ? -1 : 1))) {
      if (e0.used) continue;
      const loop = [];
      let e = e0;
      while (e && !e.used) { e.used = true; loop.push(e); e = next.get(key(e.b) + ">" + e0.left); }
      if (loop.length < 3) continue;
      const left = e0.left;
      // a chain ends where the label on the right changes (there three labels meet) or at a junction
      const at = loop.map((x, j) => (junction(key(x.a)) || loop[(j - 1 + loop.length) % loop.length].right !== x.right ? j : -1)).filter((j) => j >= 0);
      const parts = [];
      if (!at.length) parts.push(take(loop.map((x) => x.a), left, loop[0].right, true));
      else at.forEach((j, t) => {
        const j2 = at[(t + 1) % at.length], raw = [];
        for (let m = j; ; m = (m + 1) % loop.length) { raw.push(loop[m].a); if ((m + 1) % loop.length === j2) { raw.push(loop[m].b); break; } }
        parts.push(take(raw, left, loop[j].right, false));
      });
      if (!loopsOf.has(left)) loopsOf.set(left, []);
      loopsOf.get(left).push(parts);
    }
    const ptsOf = (part) => (part.rev ? part.chain.pts.slice().reverse() : part.chain.pts);
    const join = (parts) => { const P = []; parts.forEach((pt) => { const q = ptsOf(pt); P.push(...(pt.chain.closed ? q : q.slice(0, -1))); }); return P; };
    const nLab = Math.max(-1, ...lab) + 1, nGrp = Math.max(-1, ...grp) + 1;
    const areaLoops = Array.from({ length: nLab }, (_, l) => (loopsOf.get(l) || []).map(join));
    // the loops of a group: its border chains (the other side another group or the sea), linked end to start
    const groupLoops = Array.from({ length: nGrp }, () => []);
    const outgoing = new Map();
    for (const [l, ls] of loopsOf) ls.forEach((parts) => parts.forEach((pt) => {
      const other = pt.rev ? pt.chain.left : pt.chain.right, g = groupOf(l);
      if (groupOf(other) === g) return;
      if (pt.chain.closed) { groupLoops[g].push(ptsOf(pt).slice()); return; }
      const P = ptsOf(pt);
      outgoing.set(g + "@" + key(P[0]), P);
    }));
    const seen = new Set();
    for (const [k0, P0] of outgoing) {
      if (seen.has(k0)) continue;
      const g = +k0.split("@")[0], L = [];
      let k = k0, P = P0;
      while (P && !seen.has(k)) { seen.add(k); L.push(...P.slice(0, -1)); k = g + "@" + key(P[P.length - 1]); P = outgoing.get(k); }
      if (L.length > 2) groupLoops[g].push(L);
    }
    const all = [...chains.values()];
    const out = {
      groupLoops, areaLoops,
      groupChains: all.filter((c) => groupOf(c.left) !== groupOf(c.right)),
      areaChains: all.filter((c) => c.left >= 0 && c.right >= 0),
      coastChains: all.filter((c) => c.left < 0 || c.right < 0),
    };
    byScale.set(ck, out);
    return out;
  }
  const pathOfLoops = (ls) => ls.map((P) => "M" + P.map((p) => p.x.toFixed(1) + "," + p.y.toFixed(1)).join("L") + "Z").join("");
  const pathOfChains = (cs) => cs.map((c) => "M" + c.pts.map((p) => p.x.toFixed(1) + "," + p.y.toFixed(1)).join("L") + (c.closed ? "Z" : "")).join("");
  const WOBBLE = 0.07;
  const api = { smooth, pathOfLoops, pathOfChains, wobble, meanStep, WOBBLE };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.AREA_CELL_BORDERS = api;
})(typeof window !== "undefined" ? window : this);
