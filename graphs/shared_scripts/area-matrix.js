// Matrix of the areas (todo B103, 6 November 2026): the computation and the drawing shared by graphs/areas.html (third
// layout "Matrix", shared_scripts/area-graph.js) and the sketch graphs/skizzen/area-matrix.html.
//
// Row X (the area used), column Y (the area using it), cell = number of single edges from X to Y, from the edges of
// window.AREA_GRAPH_BUILD (area-graph.js) exactly as areas.html counts them: kinds def, stmt, proof and method, standard proofs
// and definitions only (single edges minus the alternative ones); the kind "msc" is not shown, edges within an area are
// not counted by AREA_GRAPH_BUILD (white diagonal, user 6 November 2026).
// Cells (user, 6 November 2026): "In each matrix cell a number + colour, colour for the kind of relation, colour shaded
// by the number, black: sum over all relations." The cell is filled with the colour of the kind shown (all: black),
// shaded by log(1 + n) / log(1 + max of that kind); cells below the threshold are pale; the numbers can be hidden.
// Order: the groups of area-layout.js in their order; within a group the areas with the strongest relations first
// (user, 6 November 2026), rows and columns in the same order, computed for "all" and kept when the kind changes:
// start by the sum of row and column, descending (ties: the order "elementary first" of area-layout.js), then pairs of
// places are exchanged as long as the cost falls, w · max(pos_i, pos_j) over the cells of the group block plus
// w · pos_i over the cells to areas outside (with pos_i + pos_j inside the block too, the start order would already be
// optimal; max() lets strong pairs within a group pull each other forward).
//
//   const M = AREA_MATRIX.create(G, AL)   G from AREA_GRAPH_BUILD, AL = window.AREA_LAYOUT
//   const V = M.render(parentGroup)       draws the matrix with its top left corner at 0,0 (size M.geo.WIDTH × HEIGHT)
//   V.paint({ kind, min, numbers })      kind: all | def | stmt | proof | method | none (areas.html: one kind or none, todo B152)
//   V.mark({ rows: [i], cols: [j], cell: [i, j] | null })
// Elements for the events of the page: cells g.mx-zelle with data-r, data-c (indices in M.order); names and sums with
// data-area (the key of the unit).
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const cut = (t, n) => (t.length > n ? t.slice(0, n - 1).trimEnd() + "…" : t);
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => a.map((x, i) => Math.round(x + (b[i] - x) * t));
  const rgb = (c) => `rgb(${c[0]},${c[1]},${c[2]})`;
  // a dark shade of a colour (names of the groups, as on the map)
  const darkOf = (c) => {
    const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(c);
    if (!m) return "#4b3f33";
    const [r, g, b] = m.slice(1).map((h) => parseInt(h, 16) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    let h = 0, sat = 0;
    if (d) { sat = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; }
    return `hsl(${Math.round(h)},${Math.round(Math.min(60, 100 * sat))}%,28%)`;
  };
  const lum = (c) => { const [r, g, b] = c.map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };

  // the styles of the drawn matrix (one place for both pages)
  if (typeof document !== "undefined" && !document.getElementById("area-matrix-style")) {
    const st = document.createElement("style");
    st.id = "area-matrix-style";
    st.textContent = `
      .mx text { font-family: var(--bild-schrift); }
      .mx .mx-grund { fill: #fff; }
      .mx .mx-block { opacity: 0.07; }
      .mx .mx-diagonale { fill: #ffffff; }
      .mx .mx-zelle text { font-size: 8.4px; text-anchor: middle; dominant-baseline: central; font-variant-numeric: tabular-nums; pointer-events: none; }
      .mx .mx-zelle rect { cursor: pointer; }
      .mx.ohne-zahlen .mx-zelle text { display: none; }
      .mx .mx-trenner line { stroke: #8f8676; stroke-width: 0.8; }
      .mx .mx-rahmen { fill: none; stroke: #8f8676; stroke-width: 1; }
      .mx .mx-strip { cursor: help; }
      .mx .mx-gruppenname { font-size: 12px; font-weight: 600; letter-spacing: .03em; text-anchor: middle; cursor: help; }
      .mx .mx-name { cursor: pointer; }
      .mx .mx-name .mx-treffer { fill: transparent; }
      .mx .mx-name:hover .mx-treffer { fill: #f1ece2; }
      .mx .mx-zeilenname, .mx .mx-spaltenname { font-size: 10.5px; dominant-baseline: central; fill: #2b2620; }
      .mx .mx-name.an text.mx-zeilenname, .mx .mx-name.an text.mx-spaltenname { font-weight: 600; }
      .mx text.symbol { fill: #fff; stroke: none; font-weight: 600; text-anchor: middle; dominant-baseline: central; font-family: "Cambria Math", "Segoe UI Symbol", serif; pointer-events: none; }
      .mx .mx-summe { font-size: 8.6px; text-anchor: middle; dominant-baseline: central; fill: #7a7163; font-variant-numeric: tabular-nums; cursor: pointer; }
      .mx .mx-summe.spalte { text-anchor: end; }
      .mx .mx-summenkopf { font-size: 11px; text-anchor: middle; fill: #7a7163; font-weight: 600; }
      .mx .mx-summenkopf.rechts { text-anchor: end; dominant-baseline: central; }
      .mx.markiert .mx-zelle:not(.an) { opacity: 0.28; }
      .mx .mx-band { fill: none; stroke: #2b2620; stroke-width: 1; pointer-events: none; }
      .mx .mx-zellmarke { fill: none; stroke: #000; stroke-width: 2; pointer-events: none; }`;
    (document.head || document.documentElement).appendChild(st);
  }

  function create(G, AL) {
    const KIND_COLOR = Object.fromEntries(G.KINDS.map((k) => [k.key, k.color]));
    const KINDS = [
      { key: "all", short: "all", name: "All kinds", color: "#111111" },
      ...G.KINDS.filter((k) => k.key !== "msc").map((k) => ({ key: k.key, short: k.short, name: k.name, text: k.text, color: KIND_COLOR[k.key] })),
    ];
    const USED = KINDS.slice(1).map((k) => k.key);
    // several kinds at once (the chips of the toolbar, todo B123): "def,proof" sums the kinds, drawn in the grey of "all"
    const kindOf = (k) => KINDS.find((x) => x.key === k) || { key: k, short: String(k).split(",").map((x) => (KINDS.find((y) => y.key === x) || { short: x }).short).join(" + "), name: k, color: "#111111" };

    // ------------------------------------------------------------ counts
    const areas = [...G.units.areas.values()].filter((u) => !u.gray);
    const byKey = new Map(areas.map((u) => [u.key, u]));
    const count = {}, edge = {};
    [...USED, "all"].forEach((k) => { count[k] = new Map(); edge[k] = new Map(); });
    const combo = (k) => {
      if (count[k] || !String(k).includes(",")) return;
      count[k] = new Map(); edge[k] = new Map();
      k.split(",").forEach((x) => (count[x] || new Map()).forEach((n, key) => count[k].set(key, (count[k].get(key) || 0) + n)));
    };
    const get = (k, a, b) => { combo(k); return count[k] ? count[k].get(a + ">" + b) || 0 : 0; };
    G.edges.areas.forEach((e) => {
      if (!USED.includes(e.kind) || e.from.gray || e.to.gray) return;
      const n = e.singles.length - e.alt, key = e.from.key + ">" + e.to.key;
      if (!n) return;
      count[e.kind].set(key, n);
      edge[e.kind].set(key, e);
      // an undirected kind (the analogies, todo B377.7) fills both cells of the pair: the matrix is symmetric for it
      if ((G.KINDS.find((k) => k.key === e.kind) || {}).undirected) { const back = e.to.key + ">" + e.from.key; count[e.kind].set(back, n); edge[e.kind].set(back, e); }
      // "all" (the order of the rows) without the methods (todo B152), so that the order stays as before
      if ((G.KINDS.find((k) => k.key === e.kind) || {}).weight) count.all.set(key, (count.all.get(key) || 0) + n);
    });

    // ------------------------------------------------------------ order
    const groupOf = new Map();
    const groups = AL.GROUPS.map((F) => ({ F, units: F.folders.map((f) => areas.find((u) => u.folder.folder === f)).filter(Boolean) })).filter((g) => g.units.length);
    const both = (a, b) => get("all", a.key, b.key) + get("all", b.key, a.key);
    const sumOf = (u) => areas.reduce((s, v) => s + both(u, v), 0);
    groups.forEach((g) => {
      const inG = new Set(g.units);
      g.units.forEach((u) => groupOf.set(u, g));
      const outW = new Map(g.units.map((u) => [u, areas.filter((v) => !inG.has(v)).reduce((s, v) => s + both(u, v), 0)]));
      const cost = (ord) => {
        let c = 0;
        for (let i = 0; i < ord.length; i++) {
          c += outW.get(ord[i]) * i;
          for (let j = i + 1; j < ord.length; j++) c += both(ord[i], ord[j]) * j;
        }
        return c;
      };
      let ord = g.units.map((u, i) => ({ u, i, s: sumOf(u) })).sort((a, b) => b.s - a.s || a.i - b.i).map((x) => x.u), cur = cost(ord);
      for (let round = 0; round < 500; round++) {
        let best = null, bestC = cur - 1e-9;
        for (let i = 0; i < ord.length; i++) for (let j = i + 1; j < ord.length; j++) {
          const o = ord.slice();
          [o[i], o[j]] = [o[j], o[i]];
          const c = cost(o);
          if (c < bestC) { bestC = c; best = o; }
        }
        if (!best) break;
        ord = best; cur = bestC;
      }
      g.units = ord;
    });
    const order = groups.flatMap((g) => g.units);
    const idx = new Map(order.map((u, i) => [u, i]));
    const N = order.length;

    // ------------------------------------------------------------ colours
    // white -> colour of the kind (at t = 0.75) -> a darker shade of it (t = 1); black: white -> dark grey -> black
    function shade(kind, t) {
      const K = kindOf(kind), base = kind === "all" || String(kind).includes(",") ? [70, 70, 70] : hex(K.color), dark = kind === "all" || String(kind).includes(",") ? [0, 0, 0] : mix(base, [0, 0, 0], 0.4);
      return t <= 0.75 ? mix([255, 255, 255], base, t / 0.75) : mix(base, dark, (t - 0.75) / 0.25);
    }
    const maxOf = (kind) => (combo(kind), count[kind] ? Math.max(1, ...count[kind].values()) : 1);
    const tOf = (kind, n) => 0.1 + 0.9 * (Math.log(1 + n) / Math.log(1 + maxOf(kind)));
    // fill and colour of the number of a cell, or null for an empty cell
    function cellStyle(kind, n, min) {
      if (!n) return null;
      if (n < min) return { fill: "#f6f4ef", text: "#b3ab9c", pale: true };
      const c = shade(kind, tOf(kind, n));
      return { fill: rgb(c), text: lum(c) < 0.33 ? "#fff" : "#2b2620" };
    }
    const sums = (kind) => new Map(order.map((u) => [u, { row: order.reduce((s, v) => s + get(kind, u.key, v.key), 0), col: order.reduce((s, v) => s + get(kind, v.key, u.key), 0) }]));

    // ------------------------------------------------------------ geometry
    // LEFT and TOP: the room of the names of the groups (left of the names of the rows, above the heads of the columns)
    const C = 16, LEFT = 20, TOP = 20, LABEL_W = 186, STRIP = 6, HEAD_H = 124, SUM_W = 38, SUM_H = 22, R_SYM = 6.8;
    const X0 = LEFT + LABEL_W + STRIP, Y0 = TOP + HEAD_H + STRIP;
    const geo = { C, LEFT, TOP, LABEL_W, STRIP, HEAD_H, SUM_W, SUM_H, R_SYM, X0, Y0, WIDTH: X0 + N * C + SUM_W, HEIGHT: Y0 + N * C + SUM_H };
    // places of the symbols at the head of a row (inside, next to the strip of the group; user, 6 November 2026) and of a
    // column, and the square of a cell (top left corner of the matrix picture at 0,0)
    const rowHead = (i) => ({ x: LEFT + LABEL_W - 9, y: Y0 + i * C + C / 2 });
    const colHead = (i) => ({ x: X0 + i * C + C / 2, y: TOP + HEAD_H - 9 });
    const cellBox = (r, c) => ({ x: X0 + c * C + 0.5, y: Y0 + r * C + 0.5, w: C - 1, h: C - 1 });

    // ------------------------------------------------------------ drawing
    function render(parent) {
      const root = el("g", { class: "mx" }, parent), cells = [];
      const symbol = (u, x, y, p) => {
        const F = groupOf.get(u).F, g = el("g", { class: "mx-mark", transform: `translate(${x},${y})` }, p);
        el("circle", { r: R_SYM, fill: F.color }, g);
        el("g", {}, g).innerHTML = AL.symbolMarkup(AL.SYMBOL[u.folder.folder], R_SYM, F.color);
      };
      const gBack = el("g", {}, root);
      el("rect", { x: X0, y: Y0, width: N * C, height: N * C, class: "mx-grund" }, gBack);
      let start = 0;
      groups.forEach((g) => {
        const n = g.units.length, a = start * C, tip = g.F.name + " (" + n + (n === 1 ? " area)" : " areas)");
        const l = el("rect", { x: LEFT + LABEL_W, y: Y0 + a, width: STRIP - 1, height: n * C, fill: g.F.color, class: "mx-strip" }, root);
        const t = el("rect", { x: X0 + a, y: TOP + HEAD_H, width: n * C, height: STRIP - 1, fill: g.F.color, class: "mx-strip" }, root);
        [l, t].forEach((r) => { r.dataset.tip = tip; });
        el("rect", { x: X0 + a, y: Y0 + a, width: n * C, height: n * C, fill: g.F.color, class: "mx-block" }, gBack);
        // the name of the group above the heads of its columns and, turned, left of the names of its rows; shortened to the
        // width of its block, the full name in the tooltip
        const room = Math.max(2, Math.floor((n * C - 2) / 6.6)), label = cut(g.F.name, room), dark = darkOf(g.F.color);
        const top = el("text", { x: X0 + a + (n * C) / 2, y: TOP - 6, class: "mx-gruppenname" }, root);
        const left = el("text", { x: 0, y: 0, transform: `translate(${LEFT - 6},${Y0 + a + (n * C) / 2}) rotate(-90)`, class: "mx-gruppenname" }, root);
        [top, left].forEach((x) => { x.textContent = label; x.style.fill = dark; x.dataset.tip = g.F.name + " (" + n + (n === 1 ? " area)" : " areas)"); });
        g.from = start;
        start += n;
      });
      const gCells = el("g", { class: "mx-zellen" }, root);
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const b = cellBox(r, c);
        if (r === c) { el("rect", { x: b.x, y: b.y, width: b.w, height: b.h, class: "mx-diagonale" }, gCells); continue; }
        const a = order[r], u = order[c];
        if (!get("all", a.key, u.key)) continue;
        const g = el("g", { class: "mx-zelle" }, gCells);
        g.dataset.r = r; g.dataset.c = c;
        const rect = el("rect", { x: b.x, y: b.y, width: b.w, height: b.h }, g);
        const text = el("text", { x: b.x + b.w / 2, y: b.y + b.h / 2 + 0.5 }, g);
        cells.push({ g, rect, text, r, c, a, b: u });
      }
      const gLines = el("g", { class: "mx-trenner" }, root);
      groups.slice(1).forEach((g) => {
        const p = g.from * C;
        el("line", { x1: X0, x2: X0 + N * C, y1: Y0 + p, y2: Y0 + p }, gLines);
        el("line", { x1: X0 + p, x2: X0 + p, y1: Y0, y2: Y0 + N * C }, gLines);
      });
      el("rect", { x: X0, y: Y0, width: N * C, height: N * C, class: "mx-rahmen" }, root);
      const gNames = el("g", { class: "mx-namen" }, root), names = [];
      order.forEach((u, i) => {
        const gr = el("g", { class: "mx-name zeile" }, gNames);
        el("rect", { x: LEFT, y: Y0 + i * C, width: LABEL_W, height: C, class: "mx-treffer" }, gr);
        const rh = rowHead(i);
        symbol(u, rh.x, rh.y, gr);
        el("text", { x: rh.x - 10, y: rh.y + 0.5, class: "mx-zeilenname", "text-anchor": "end" }, gr).textContent = cut(u.label, 30);
        const gc = el("g", { class: "mx-name spalte" }, gNames);
        el("rect", { x: X0 + i * C, y: TOP, width: C, height: HEAD_H, class: "mx-treffer" }, gc);
        const ch = colHead(i);
        symbol(u, ch.x, ch.y, gc);
        el("text", { x: 0, y: 0, transform: `translate(${ch.x + 0.5},${TOP + HEAD_H - 19}) rotate(-90)`, class: "mx-spaltenname" }, gc).textContent = cut(u.label, 19);
        gr.dataset.area = gc.dataset.area = u.key;
        names.push({ g: gr, i, row: true }, { g: gc, i, row: false });
      });
      const gSums = el("g", { class: "mx-summen" }, root), sumText = [];
      el("text", { x: X0 + N * C + SUM_W / 2, y: TOP + HEAD_H - 6, class: "mx-summenkopf" }, gSums).textContent = "Σ";
      el("text", { x: X0 - 8, y: Y0 + N * C + SUM_H / 2 + 1, class: "mx-summenkopf rechts" }, gSums).textContent = "Σ";
      order.forEach((u, i) => {
        const rs = el("text", { x: X0 + N * C + SUM_W / 2, y: Y0 + i * C + C / 2 + 0.5, class: "mx-summe" }, gSums);
        const cs = el("text", { x: 0, y: 0, transform: `translate(${X0 + i * C + C / 2 + 0.5},${Y0 + N * C + 4}) rotate(-90)`, class: "mx-summe spalte" }, gSums);
        rs.dataset.area = cs.dataset.area = u.key;
        sumText.push([rs, cs]);
      });
      const gMarks = el("g", { class: "mx-marken" }, root);
      const V = {
        root, cells,
        sums: null,
        paint({ kind = "all", min = 1, numbers = true } = {}) {
          root.classList.toggle("ohne-zahlen", !numbers);
          cells.forEach((z) => {
            const n = get(kind, z.a.key, z.b.key), s = cellStyle(kind, n, min);
            z.n = n;
            if (!s) { z.rect.setAttribute("fill", "transparent"); z.text.textContent = ""; return; }
            z.rect.setAttribute("fill", s.fill); z.text.setAttribute("fill", s.text); z.text.textContent = (window.FMT_NUM || String)(n);
          });
          V.sums = sums(kind);
          order.forEach((u, i) => { const s = V.sums.get(u); sumText[i][0].textContent = s.row ? (window.FMT_NUM || String)(s.row) : ""; sumText[i][1].textContent = s.col ? (window.FMT_NUM || String)(s.col) : ""; });
        },
        mark({ rows = [], cols = [], cell = null } = {}) {
          while (gMarks.firstChild) gMarks.removeChild(gMarks.firstChild);
          const R = new Set(rows), K = new Set(cols), on = R.size || K.size;
          root.classList.toggle("markiert", !!on);
          cells.forEach((z) => z.g.classList.toggle("an", R.has(z.r) || K.has(z.c)));
          names.forEach((n) => n.g.classList.toggle("an", n.row ? R.has(n.i) : K.has(n.i)));
          R.forEach((r) => el("rect", { x: X0, y: Y0 + r * C, width: N * C, height: C, class: "mx-band" }, gMarks));
          K.forEach((c) => el("rect", { x: X0 + c * C, y: Y0, width: C, height: N * C, class: "mx-band" }, gMarks));
          if (cell) el("rect", { x: X0 + cell[1] * C - 0.5, y: Y0 + cell[0] * C - 0.5, width: C + 1, height: C + 1, class: "mx-zellmarke" }, gMarks);
        },
      };
      return V;
    }

    // tooltips (HTML): a cell and a name
    const swatch = (k) => `<i class="farbe" style="display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:4px;vertical-align:-1px;background:${kindOf(k).color}"></i>`;
    const cellTip = (a, b, kind) => `<b>${esc(b.label)}</b> uses <b>${esc(a.label)}</b><table class="mx-tip">${KINDS.slice(1).concat(KINDS[0]).map((x) => `<tr${x.key === kind ? ' style="font-weight:600"' : ""}><td>${swatch(x.key)}${x.short}</td><td style="text-align:right;padding-left:8px">${(window.FMT_NUM || String)(get(x.key, a.key, b.key))}</td></tr>`).join("")}</table>`;
    const nameTip = (u, kind, s) => `<b>${esc(u.tipName || u.label)}</b>${u.note ? `<br><span class="meta">${esc(u.note)}</span>` : ""}<br><span class="meta">${esc(groupOf.get(u).F.name)}</span>` + (s ? `<br>${kind === "none" ? "no kind" : kindOf(kind).short}: used ${(window.FMT_NUM || String)(s.row)}×, uses others ${(window.FMT_NUM || String)(s.col)}×` : "");

    return { KINDS, USED, kindOf, areas, byKey, count, edge, get, groups, groupOf, order, idx, N, shade, rgb, lum, maxOf, tOf, cellStyle, sums, geo, rowHead, colHead, cellBox, render, cellTip, nameTip, swatch, esc };
  }
  window.AREA_MATRIX = { create };
})();
