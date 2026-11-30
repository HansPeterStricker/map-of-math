// The layout of the proof graph as a tree with fixed rows (todo B699.2, step 3; plan reports/B699 2026-11-24 Beweisgraph als
// Baum/plan-B699.2.md, target picture skizzen/2026-11-24 proof-graph-tree-3.html). It replaces method 6 of proof-graph-layout.js
// in the window and the grid of trees of areas.html; PROOF_TREE.draw draws its layout (R3). The sections of a proof and their
// boxes are the code of proof-graph-sections.js (todo B699.4).
//   - Graph: the nodes of the model without the nodes of cases (a case is contracted: [p, case] and [case, step] give [p, step]).
//   - Rows (theorem at the bottom, decision of the user, 24 November 2026: "Bäume mit Theorem unten"): a node with premises one
//     row below its lowest premise (the longest path from the leaves); a leaf
//     right above its highest user; the root in the last row. With o.top (the copies of the premises of an open section, todo
//     B699.4) those nodes in row 0 and every other node one row lower; with o.bottom (its exits) those in a last row of their
//     own, the hidden root with them.
//   - Order within a row: by the number of the step (n.step, 1..n of PROOF_TREE_RECON.steps, section by section), so
//     that the numbers of a row run from left to right (bericht-B699.2-daten.md, last sentence). A node with sortKey takes it; a
//     node without a number takes the key of its square (a theorem with its proof node), else a key just below the smallest key
//     of its users.
//   - Long edges run through one dummy point per row between their ends (their key between the keys of the ends), so that they
//     keep a free column. The places in a row: 24 sweeps that pull every node to the mean of its neighbours in the rows above
//     and below (edges through dummy points weigh twice), each followed by the closest placement that keeps the order and the
//     gaps (isotonic regression, pool adjacent violators). Deterministic; the size of the window does not enter.
//   - Shapes: a square just large enough for the largest number shown (squareOf); a circle of a
//     result with a square or a number 1.2 larger, the root 3 larger; an exit (type "exit") a point; every other node small
//     (4.2). The name (labelOf: the short name, whole, in lines of 18 characters; N6) right of the shape; squares
//     carry no name.
//   - Edges: every edge a curve with vertical tangents from the bottom of the premise to the top of its user, through its dummy
//     points (path(a, b)); there are no transitive arcs.
//   layout(model, o?) -> L = { byId, edges, P, W, H, R, radius(id), label(id), labelAt(id), line, transitive (empty), path(a, b),
//     points(a, b), square { half, font }, row: Map, tree: true }; o.hidden: a node laid out but not placed (the hidden root of
//     an open section); o.maxNum the largest number of the whole graph (the size of the squares); o.top, o.bottom (above)
//   fits(L, colW?): whether L fits VIEW (1240 × 700, the maximized window at 1280 × 800) less the width colW of the column of
//     the steps at scale 1, names 11 px (todo B699.2, coordinator, 25 November 2026: "Measure with the real column width")
//   sectionTitle(t) the title of a section on the page ("§5 First estimate", "App. A …")
//   squareOf(max) -> { half, font, side } the radius of a square, the size of its digits for numbers up to max and the side drawn
// Classic script (window.PROOF_GRAPH_TREE), also module.exports; reads NODE_DRAW.wrap and PROOF_TREE_RECON.displayName at call
// time when they are there.
(function () {
  "use strict";
  const W = typeof window !== "undefined" ? window : globalThis;
  const VIEW = { W: 1240, H: 700 };
  const C = { DY: 44, GAP: 10, DGAP: 4, LGAP: 4, CH: 6.6, WRAP: 18, LINE_H: 13, M: 14, SMALL: 4.2, SWEEPS: 24, BOX_W: 250, BOX_H: 44 };
  const plain = (s) => String(s == null ? "" : s).replace(/<[^>]+>/g, "");
  const capFirst = (s) => String(s == null ? "" : s).replace(/^((?:<[^>]+>|\s)*)([a-z])/, (m, a, c) => a + c.toUpperCase());

  // ---- sizes and names ------------------------------------------------------------------------------------------------
  function squareOf(max) {
    const d = String(Math.max(1, max | 0)).length, font = d > 2 ? 6.8 : 7.6;
    const half = +Math.max(5.2, (d * 0.56 * font) / 2 + 1.8).toFixed(2);
    // side: the side of the square drawn (NODE_SHAPES draws a square of radius r with the half side 0.85 r)
    return { half, font, side: +(1.7 * half).toFixed(2) };
  }
  const wrap = (s, n) => (W.NODE_DRAW && W.NODE_DRAW.wrap ? W.NODE_DRAW.wrap(s, n) : (() => { const out = []; String(s).split(/\s+/).forEach((w) => { const k = out.length - 1; if (k >= 0 && plain(out[k] + " " + w).length <= n) out[k] += " " + w; else out.push(w); }); return out; })());
  // the name beside a node: the short name of the data (the name of the model), with a capital first letter, whole and wrapped
  // over as many lines as it needs (graphs/NAMING.md N6: never cut; todo B699.9)
  function labelOf(n) {
    if (!n || n.type === "proof") return "";
    const RC = W.PROOF_TREE_RECON;
    return String(RC && RC.displayName ? RC.displayName(String(n.name || ""), "") : capFirst(n.name || "")).replace(/\s+/g, " ").trim();
  }

  // ---- the graph ------------------------------------------------------------------------------------------------------
  // the nodes without cases, the edges with cases contracted, unique and without loops
  function graphOf(model) {
    const all = new Map(model.nodes.map((n) => [n.id, n])), isCase = (id) => !!all.get(id) && all.get(id).type === "case";
    const nodes = model.nodes.filter((n) => n.type !== "case"), byId = new Map(nodes.map((n) => [n.id, n]));
    const caseStep = new Map();
    model.edges.forEach(([a, b]) => { if (isCase(a)) caseStep.set(a, b); });
    const seen = new Set(), edges = [];
    model.edges.forEach(([a, b]) => {
      if (isCase(a)) return;
      const bb = caseStep.has(b) ? caseStep.get(b) : b, k = a + "|" + bb;
      if (a === bb || seen.has(k) || !byId.has(a) || !byId.has(bb)) return;
      seen.add(k);
      edges.push([a, bb]);
    });
    const prems = new Map(nodes.map((n) => [n.id, []])), users = new Map(nodes.map((n) => [n.id, []]));
    edges.forEach(([a, b]) => { prems.get(b).push(a); users.get(a).push(b); });
    return { nodes, byId, edges, prems, users, root: model.root };
  }
  // memoised longest path along next(id); an edge back into a node on the way counts nothing
  function longest(ids, next) {
    const out = new Map(), busy = new Set();
    const f = (id) => {
      if (out.has(id)) return out.get(id);
      if (busy.has(id)) return 0;
      busy.add(id);
      let v = 0;
      next(id).forEach((x) => { v = Math.max(v, 1 + f(x)); });
      busy.delete(id);
      out.set(id, v);
      return v;
    };
    ids.forEach(f);
    return out;
  }
  function rowsOf(G) {
    const ids = G.nodes.map((n) => n.id), row = longest(ids, (id) => G.prems.get(id));
    ids.forEach((id) => { const us = G.users.get(id); if (!G.prems.get(id).length && us.length) row.set(id, Math.max(0, Math.min(...us.map((u) => row.get(u))) - 1)); });
    if (G.byId.has(G.root)) row.set(G.root, Math.max(...row.values()));
    return row;
  }
  // the key of every node within its row (see the head)
  function keysOf(G) {
    const ids = G.nodes.map((n) => n.id), order = new Map(ids.map((id, i) => [id, i])), key = new Map();
    G.nodes.forEach((n) => { if (Number.isFinite(n.sortKey)) key.set(n.id, n.sortKey); else if (Number.isInteger(n.step)) key.set(n.id, n.step); });
    const squareOf = new Map();
    G.nodes.forEach((n) => { if (n.type === "proof" && n.of && G.byId.has(n.of)) squareOf.set(n.of, n.id); });
    const depth = longest(ids, (id) => (id === G.root ? [] : G.users.get(id)));
    ids.slice().sort((a, b) => depth.get(a) - depth.get(b) || order.get(a) - order.get(b)).forEach((id, i) => {
      if (key.has(id)) return;
      const sq = squareOf.get(id);
      if (sq && key.has(sq)) { key.set(id, key.get(sq) + 0.001); return; }
      const us = G.users.get(id).map((u) => key.get(u)).filter((v) => v !== undefined && isFinite(v));
      key.set(id, us.length ? Math.min(...us) - 0.01 - i * 1e-6 : 1e9 + i);
    });
    return { key, order };
  }

  // ---- the layout -----------------------------------------------------------------------------------------------------
  function layout(model, o) {
    o = o || {};
    const G = graphOf(model), row = rowsOf(G), { key, order } = keysOf(G);
    // the copies of the premises of an open section in row 0, its exits in a last row of their own (todo B699.4)
    if (o.top && o.top.length) { const tp = new Set(o.top); G.nodes.forEach((n) => row.set(n.id, tp.has(n.id) ? 0 : row.get(n.id) + 1)); }
    if (o.bottom && o.bottom.length) {
      const bt = new Set(o.bottom), mx = Math.max(0, ...G.nodes.filter((n) => !bt.has(n.id) && n.id !== G.root).map((n) => row.get(n.id)));
      bt.forEach((id) => { if (row.has(id)) row.set(id, mx + 1); });
      if (G.byId.has(G.root)) row.set(G.root, mx + 1);
    }
    const maxNum = Math.max(1, ...G.nodes.map((n) => (Number.isInteger(n.step) ? n.step : 0)), o.maxNum || 0);
    const S = squareOf(maxNum), hasSquare = new Set(G.nodes.filter((n) => n.type === "proof" && n.of).map((n) => n.of));
    const radius = (id) => {
      const n = G.byId.get(id);
      if (!n) return 2;
      if (n.type === "exit") return 0;
      if (n.type === "proof") return S.half;
      if (id === G.root) return S.half + 3;
      if (n.type === "theorem" && (hasSquare.has(id) || Number.isInteger(n.step))) return S.half + 1.2;
      return C.SMALL;
    };
    const labels = new Map(G.nodes.map((n) => [n.id, id0(n)]));
    function id0(n) { return n.id === o.hidden ? "" : labelOf(n); }
    const extent = (id) => {
      const r = radius(id), s = labels.get(id);
      if (!s) return [-r, r];
      return [-r, r + C.LGAP + Math.max(...wrap(s, C.WRAP).map((l) => [...plain(l)].length)) * C.CH];
    };
    // the rows with their dummy points
    const rows = [], node = new Map();
    const put = (v) => { (rows[v.row] = rows[v.row] || []).push(v); node.set(v.id, v); return v; };
    G.nodes.forEach((n) => put({ id: n.id, row: row.get(n.id), key: key.get(n.id), ord: order.get(n.id), ext: extent(n.id), up: [], down: [], x: 0 }));
    const chains = new Map();
    G.edges.forEach(([a, b], ei) => {
      const A = node.get(a), B = node.get(b);
      let prev = A;
      const chain = [];
      if (B.row > A.row + 1) for (let r = A.row + 1; r < B.row; r++) {
        const t = (r - A.row) / (B.row - A.row), d = put({ id: "~" + ei + ":" + r, row: r, key: A.key * (1 - t) + B.key * t, ord: 1e6 + ei, ext: [-2, 2], up: [], down: [], x: 0, dummy: true });
        prev.down.push([d, 2]); d.up.push([prev, 2]); prev = d; chain.push(d);
      }
      const w = chain.length ? 2 : 1;
      prev.down.push([B, w]); B.up.push([prev, w]);
      chains.set(a + "|" + b, chain);
    });
    const R = rows.filter(Boolean);
    R.forEach((vs) => vs.sort((a, b) => a.key - b.key || a.ord - b.ord));
    const gapOf = (a, b) => a.ext[1] + (a.dummy || b.dummy ? C.DGAP : C.GAP) - b.ext[0];
    // the closest placement of a row to the wished places d that keeps the order and the gaps (pool adjacent violators)
    const project = (vs, d) => {
      const c = [0];
      for (let i = 1; i < vs.length; i++) c.push(c[i - 1] + gapOf(vs[i - 1], vs[i]));
      const blocks = [];
      vs.forEach((v, i) => {
        blocks.push({ s: d[i] - c[i], n: 1, from: i });
        while (blocks.length > 1 && blocks[blocks.length - 2].s / blocks[blocks.length - 2].n > blocks[blocks.length - 1].s / blocks[blocks.length - 1].n) {
          const b = blocks.pop(), a = blocks[blocks.length - 1];
          a.s += b.s; a.n += b.n;
        }
      });
      blocks.forEach((b, j) => { const y = b.s / b.n, to = j + 1 < blocks.length ? blocks[j + 1].from : vs.length; for (let i = b.from; i < to; i++) vs[i].x = y + c[i]; });
    };
    R.forEach((vs) => project(vs, vs.map(() => 0)));
    const mean = (xs) => { let s = 0, w = 0; xs.forEach(([v, k]) => { s += v.x * k; w += k; }); return w ? s / w : null; };
    for (let s = 0; s < C.SWEEPS; s++) {
      const seq = s % 2 ? R.slice().reverse() : R;
      seq.forEach((vs) => {
        const d = vs.map((v) => { const nb = s === C.SWEEPS - 1 ? v.up.concat(v.down) : s % 2 ? v.down : v.up, m = mean(nb.length ? nb : v.up.concat(v.down)); return m === null ? v.x : m; });
        project(vs, d);
      });
    }
    // the box of the picture
    const P = new Map(), rowY = (r) => r * C.DY;
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    G.nodes.forEach((n) => {
      if (n.id === o.hidden) return;
      const v = node.get(n.id), r = radius(n.id), y = rowY(v.row), lh = labels.get(n.id) ? (wrap(labels.get(n.id), C.WRAP).length * C.LINE_H) / 2 : 0;
      x0 = Math.min(x0, v.x + v.ext[0]); x1 = Math.max(x1, v.x + v.ext[1]);
      y0 = Math.min(y0, y - Math.max(r, lh, 7)); y1 = Math.max(y1, y + Math.max(r, lh, 7));
    });
    if (!isFinite(x0)) { x0 = 0; x1 = 0; y0 = 0; y1 = 0; }
    const dx = C.M - x0, dy = C.M - y0;
    G.nodes.forEach((n) => { if (n.id !== o.hidden) { const v = node.get(n.id); P.set(n.id, { x: +(v.x + dx).toFixed(1), y: +(rowY(v.row) + dy).toFixed(1) }); } });
    const at = (v) => ({ x: v.x + dx, y: rowY(v.row) + dy });
    // the curve of an edge: vertical tangents at every point, from the bottom of the premise to the top of its user
    const paths = new Map();
    const f = (v) => v.toFixed(1);
    G.edges.forEach(([a, b]) => {
      if (a === o.hidden || b === o.hidden) return;
      const pts = [at(node.get(a))].concat(chains.get(a + "|" + b).map(at), [at(node.get(b))]);
      pts[0] = { x: pts[0].x, y: pts[0].y + radius(a) + 1.5 };
      pts[pts.length - 1] = { x: pts[pts.length - 1].x, y: pts[pts.length - 1].y - radius(b) - 1.5 };
      let d = `M${f(pts[0].x)},${f(pts[0].y)}`;
      for (let i = 1; i < pts.length; i++) { const p = pts[i - 1], q = pts[i], m = (p.y + q.y) / 2; d += `C${f(p.x)},${f(m)} ${f(q.x)},${f(m)} ${f(q.x)},${f(q.y)}`; }
      paths.set(a + "|" + b, { d, pts });
    });
    const edges = G.edges.filter(([a, b]) => a !== o.hidden && b !== o.hidden);
    const byId = new Map([...G.byId].filter(([id]) => id !== o.hidden));
    return {
      byId, edges, P, W: x1 - x0 + 2 * C.M, H: y1 - y0 + 2 * C.M, R: radius(G.root), radius, square: S, row, tree: true, line: C.WRAP, transitive: new Set(),
      label: (id) => labels.get(id) || "", labelAt: (id) => ({ x: radius(id) + C.LGAP, anchor: "start" }),
      path: (a, b) => (paths.has(a + "|" + b) ? paths.get(a + "|" + b).d : null), points: (a, b) => (paths.has(a + "|" + b) ? paths.get(a + "|" + b).pts : null),
      forkY: (u) => P.get(u).y + radius(u) + 14,
    };
  }
  const fits = (L, colW) => !!L && L.W <= VIEW.W - (colW || 0) && L.H <= VIEW.H;

  // ---- the title of a section --------------------------------------------------------------------------------
  // the title of a section on the page (todo B699.4, decision 1; glossary "Abschnitt (eines geschriebenen Beweises)"): "§" before
  // the number of the text ("5 First estimate" as "§5 First estimate", "18.2 Dirichlet characters" as "§18.2 Dirichlet
  // characters", "2." as "§2"), "Appendix A" as "App. A", a title without a number and "Theorem" as they are; whole,
  // a long title wraps in its box (graphs/NAMING.md N6; todo B699.9). The one function for the boxes and the groups of the
  // column of the steps
  function sectionTitle(t) {
    return String(t).replace(/^Appendix ([A-Z])\.?/, "App. $1").replace(/^(\d+(?:\.\d+)*)\.?(?=\s|$)/, "§$1");
  }

  const API = { VIEW, CONST: C, layout, fits, squareOf, labelOf, sectionTitle, graphOf };
  W.PROOF_GRAPH_TREE = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})();
