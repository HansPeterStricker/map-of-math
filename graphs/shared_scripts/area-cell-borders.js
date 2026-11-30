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
//   smooth(res, scale) -> { groupLoops, areaLoops, groupChains, areaChains, coastChains }: loops per label as arrays of points
//   (the label on the left), chains as arrays of points (each once). Cached per res and scale.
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

  function smooth(res, scale) {
    let byScale = cache.get(res);
    if (!byScale) { byScale = new Map(); cache.set(res, byScale); }
    if (byScale.has(scale)) return byScale.get(scale);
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
      const ch = { pts: sameGroup ? near(pts0, closed) : soft(pts0, closed), left: rev ? right : left, right: rev ? left : right, closed };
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
    byScale.set(scale, out);
    return out;
  }
  const pathOfLoops = (ls) => ls.map((P) => "M" + P.map((p) => p.x.toFixed(1) + "," + p.y.toFixed(1)).join("L") + "Z").join("");
  const pathOfChains = (cs) => cs.map((c) => "M" + c.pts.map((p) => p.x.toFixed(1) + "," + p.y.toFixed(1)).join("L") + (c.closed ? "Z" : "")).join("");
  const api = { smooth, pathOfLoops, pathOfChains };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.AREA_CELL_BORDERS = api;
})(typeof window !== "undefined" ? window : this);
