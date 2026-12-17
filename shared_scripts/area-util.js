// Pure helpers of the page areas.html (todo B164, plan reports/2026-11-10 B164 Umbau area-zoom/plan.md, task 8; spec
// spec.md there, section 3): SVG elements, text with <sub>/<sup>, colours, polygons, hexagon cells, curves of the edges,
// stars and numbers. Moved unchanged out of area-zoom.js.
//   State: none.
//   deps: none (create() without argument).
//   api: NS, el, esc, plain, richHtml, richText, cutName, TAU, angDist, hsl, hexHsl, ease, pArea, pCentroid, pEdgeDist,
//        extendCells, insetPoly, bboxOf, inSel, starsHtml, cap, num, edgeCurve, outCurve, degrees.
// Loaded before area-zoom.js, which creates it first (window.AREA_UTIL.create()).
(function () {
  "use strict";
  // The inputs of a module read at its creation (const { a, b } = deps): a name without a value (a misspelt name, a module
  // created too late) used to show only when it was called, as "… is not a function" in some click. AREA_DEPS(deps, where)
  // gives deps back so that every name read from it right away is checked; the names without a value are reported once, as
  // an error in the console, when the script that created the module has run (todo B295, S1). optional: names that may have
  // no value. Every module reads deps through it: (window.AREA_DEPS || ((d) => d))(deps, "<file>").
  window.AREA_DEPS = (deps, where, optional) => {
    if (typeof Proxy === "undefined" || !deps) return deps;
    const missing = [], skip = new Set(optional || []);
    Promise.resolve().then(() => { if (missing.length) console.error(where + ": deps without a value: " + missing.join(", ")); });
    return new Proxy(deps, { get: (o, k) => { if (typeof k === "string" && o[k] === undefined && !skip.has(k) && !missing.includes(k)) missing.push(k); return o[k]; } });
  };
  // Callbacks into modules created later (todo B341, finding R6 of the review B295). The modules of a page are created in a
  // fixed order, and a module created earlier reaches a later one through a callback that reads it only when called. Until
  // then such a callback read a variable of the root ((...a) => SELECT.click(...a)): called too early it failed with
  // "Cannot read properties of null", without the name of the module. AREA_LATE(where) gives
  //   fn(module, name)   a function that calls <name> of the module; before the module is created it throws an Error that
  //                      names the module, the function and the place
  //   opt(module, name)  the same, but before the module is created it does nothing
  //   of(module)         the api of the module, with the same Error before it is created
  //   set(module, api)   the module is created; returns api
  //   check()            at the end of the root: every module named in fn was created and has every function named; what is
  //                      missing is reported once as an error in the console, and returned
  window.AREA_LATE = (where) => {
    const made = {}, wanted = [];
    const of = (module, name) => {
      if (!made[module]) throw new Error(`${where}: ${module}${name ? "." + name : ""} used before the module "${module}" was created`);
      return made[module];
    };
    return {
      fn(module, name) { wanted.push([module, name]); return (...a) => of(module, name)[name](...a); },
      // the same, but nothing happens before the module is created (a hook that may run while the page is built; todo B163)
      opt(module, name) { wanted.push([module, name]); return (...a) => (made[module] ? made[module][name](...a) : undefined); },
      of: (module) => of(module),
      set(module, api) { made[module] = api; return api; },
      check() {
        const missing = [...new Set(wanted.filter(([m, n]) => !made[m] || typeof made[m][n] !== "function").map(([m, n]) => (made[m] ? `${m}.${n} is no function` : `module "${m}" was not created`)))];
        if (missing.length) console.error(where + ": callbacks into later modules: " + missing.join(", "));
        return missing;
      },
    };
  };
  window.AREA_UTIL = { create() {
    const NS = "http://www.w3.org/2000/svg";
    const el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
    const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    // names may contain <sub> and <sup> (convention of the project): in SVG text as tspans with baseline-shift, in the
    // tooltips (HTML) kept, everything else escaped; plain() for lengths and cuts
    const plain = (s) => String(s).replace(/<\/?[A-Za-z][^>]*>/g, "");
    const richHtml = (s) => esc(s).replace(/&lt;(\/?)(sub|sup)&gt;/g, "<$1$2>");
    function richText(t, s) {
      while (t.firstChild) t.removeChild(t.firstChild);
      String(s).split(/(<su[bp]>[\s\S]*?<\/su[bp]>)/).forEach((part) => {
        const m = /^<(su[bp])>([\s\S]*)<\/su[bp]>$/.exec(part);
        if (m) { const ts = document.createElementNS(NS, "tspan"); ts.setAttribute("baseline-shift", m[1] === "sub" ? "sub" : "super"); ts.setAttribute("font-size", "75%"); ts.textContent = plain(m[2]); t.appendChild(ts); }
        else if (part) t.appendChild(document.createTextNode(plain(part)));
      });
      return t;
    }
    // a name cut to n characters at a word; with tags only when it is short enough to keep them
    const cutName = (s, n) => (plain(s).length <= n ? s : plain(s).slice(0, n - 1).replace(/[\s,;:]+\S*$/, "") + " …");
    const TAU = 2 * Math.PI;
    const angDist = (x, y) => { const d = Math.abs(x - y) % TAU; return d > Math.PI ? TAU - d : d; };
    const hsl = (h, sat, l) => `hsl(${h},${sat}%,${l.toFixed(1)}%)`;
    const hexHsl = (c) => {
      if (!/^#[0-9a-f]{6}$/i.test(c)) { const m = /hsl\((\d+),\s*(\d+)%/.exec(c); return m ? { h: +m[1], s: +m[2] } : { h: 30, s: 30 }; }
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
      let h = 0, sat = 0;
      if (d) { sat = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; }
      return { h: Math.round(h), s: Math.round(100 * sat) };
    };
    const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const bboxOf = (el0) => { const b = el0.getBBox(); return { x0: b.x, x1: b.x + b.width, y0: b.y, y1: b.y + b.height }; };
    const pArea = (P) => P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p.x * q.y - q.x * p.y; }, 0) / 2;
    const pCentroid = (P) => {
      let a = 0, x = 0, y = 0;
      P.forEach((p, i) => { const q = P[(i + 1) % P.length], c = p.x * q.y - q.x * p.y; a += c; x += (p.x + q.x) * c; y += (p.y + q.y) * c; });
      return { x: x / (3 * a), y: y / (3 * a) };
    };
    const pEdgeDist = (P, x, y) => {
      let best = Infinity;
      P.forEach((a, i) => { const b = P[(i + 1) % P.length], dx = b.x - a.x, dy = b.y - a.y, t = Math.max(0, Math.min(1, ((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy || 1))); best = Math.min(best, Math.hypot(x - a.x - t * dx, y - a.y - t * dy)); });
      return best;
    };
    // the grid of a stored layout widened by `rings` rings of cells (axial coordinates, the order of directions of
    // area-interior-layouts.js); an added cell takes the class most frequent among its neighbours (ties: lower index)
    const HEX_DIRS = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]];
    // (todo B1100: numeric keys and small vote lists instead of strings and Maps; the same result, about ten times faster,
    // because the hatched surfaces build the regions of all 43 areas at once)
    function extendCells(res, rings) {
      const cells = res.cells.map((c) => ({ q: c.q, r: c.r, x: c.x, y: c.y })), group = res.group.slice();
      const K = 1 << 14, O = 1 << 13, key = (q, r) => (q + O) * K + (r + O);
      const index = new Map();
      cells.forEach((c, i) => index.set(key(c.q, c.r), i));
      for (let k = 0; k < rings; k++) {
        const add = new Map(), n = cells.length;
        for (let i = 0; i < n; i++) {
          const c = cells[i], g = group[i];
          for (let d = 0; d < 6; d++) {
            const q = c.q + HEX_DIRS[d][0], r = c.r + HEX_DIRS[d][1], kk = key(q, r);
            if (index.has(kk)) continue;
            let a = add.get(kk);
            if (!a) add.set(kk, (a = { q, r, g: [], n: [] }));
            const j = a.g.indexOf(g);
            if (j < 0) { a.g.push(g); a.n.push(1); } else a.n[j]++;
          }
        }
        [...add.values()].sort((a, b) => a.r - b.r || a.q - b.q).forEach((a) => {
          let best = 0;
          for (let j = 1; j < a.g.length; j++) if (a.n[j] > a.n[best] || (a.n[j] === a.n[best] && a.g[j] < a.g[best])) best = j;
          index.set(key(a.q, a.r), cells.length);
          cells.push({ q: a.q, r: a.r, x: a.q + a.r / 2, y: (Math.sqrt(3) / 2) * a.r });
          group.push(a.g[best]);
        });
      }
      const nb = cells.map((c) => HEX_DIRS.map(([dq, dr]) => { const i = index.get(key(c.q + dq, c.r + dr)); return i === undefined ? -1 : i; }));
      return { cells, nb, group, lab: group, groupKeys: res.groupKeys, convex: null };
    }
    // a closed polygon moved inward by d along the bisectors of its corners (mitred, as organicShapes in area-cells.js)
    function insetPoly(P, d) {
      if (!(d > 0)) return P;
      const s = pArea(P) > 0 ? 1 : -1, norm = (x, y) => { const l = Math.hypot(x, y) || 1; return { x: x / l, y: y / l }; };
      return P.map((p, i) => {
        const a = P[(i - 1 + P.length) % P.length], b = P[(i + 1) % P.length];
        const n1 = norm(-s * (p.y - a.y), s * (p.x - a.x)), n2 = norm(-s * (b.y - p.y), s * (b.x - p.x)), m = norm(n1.x + n2.x, n1.y + n2.y), c = Math.max(0.5, m.x * n1.x + m.y * n1.y);
        return { x: p.x + (m.x * d) / c, y: p.y + (m.y * d) / c };
      });
    }
    // the choice of edges and kinds of nodes (radio buttons, user, 5 November 2026): only the drawing, not the layout
    const inSel = (sel, x) => sel === "all" || (sel !== "none" && sel.split(",").includes(x));
    // degree of each node: its edges inside the area and to other areas (both directions), for the order of the names
    function degrees(P, E) {
      const deg = P.map(() => 0);
      E.inside.forEach(([a, b]) => { deg[a]++; deg[b]++; });
      E.outside.forEach((list) => list.forEach((e) => { deg[e.node]++; }));
      return deg;
    }
    // the stars of the importance (card and tooltips): ★★★☆☆ without a tooltip (styleguide A5, todo B1052)
    function starsHtml(imp, cls) {
      const n = Math.max(1, Math.min(5, imp || 1));
      return `<span class="${cls}">${"★".repeat(n) + "☆".repeat(5 - n)}</span>`;
    }
    // Every edge between nodes is a curve (todo B166, user, 10 November 2026: "Auch in den Karten Kanten geschwungen wie im
    // Beweisgraphen"), the same curve as the lines of the mouse over in the proof tree (PROOF_TREE.curve in proof-tree.js):
    // from the used node a to the using node b, its ends at the rims ra, rb (graph units). Bands keep their form.
    // kind: the kind of the edge (a key of KINDS or its name inside). Every kind has this curve; an undirected kind (the
    // analogies) is made wavy by edgePath, the one drawer of the lines, which knows the scale of the screen (todo B377.7).
    // An undirected kind has no used and using end: its curve runs from the end with the smaller x (then y) to the other, so
    // that the side of its bend and the phase of its wave never depend on the end the caller names first (todo B474; user,
    // 17 November 2026: "Z.Zt. springen Kanten gelegentlich von Links- auf Rechtskrümmung").
    const undirectedKind = (kind) => { const K = edgeKindOf(kind), R = window.RELATION_KINDS && window.RELATION_KINDS[kind]; return K ? !!K.undirected : !!R && R.directed === false; };
    function edgeCurve(a, b, ra, rb, kind) {
      if (undirectedKind(kind) && (b.x < a.x || (b.x === a.x && b.y < a.y))) return window.PROOF_TREE.curve(b, a, { ra: rb, rb: ra });
      return window.PROOF_TREE.curve(a, b, { ra, rb });
    }
    // an edge between a node p inside the area in focus and a point or mark q of another area, from the used to the using
    // end (out: p is used); the end at q stops short by stop
    function outCurve(p, q, stop, out, kind) { return out ? edgeCurve(p, q, p.r, stop, kind) : edgeCurve(q, p, stop, p.r, kind); }
    // The one drawer of an edge between two nodes (todo B295, K1): the edges of the map, of the methods, inside the area in
    // focus and to other areas (also their stubs), between areas side by side and of the neighbourhood of a node are this path.
    // d: the line (edgeCurve, or its stub); o.kind: the kind of the edge, a key of KINDS (area-graph-build.js) or its name
    // inside; its colour comes from KINDS (grey for an unknown kind), as the attribute stroke (o.colour "stroke") or as a style
    // (o.colour "style", which wins over the stylesheet); o.cls: the classes; o.attrs: further attributes; o.clsLast: the class
    // after them (the order of the attributes of the neighbourhood); o.drawn: d is the line of an edge drawn already (made
    // wavy then), taken as it is (todo B474: the neighbourhood makes a line shown only stronger). The path keeps its kind in
    // the property edgeKind (area-edge-ends.js, drawnAt). Whether the edge shows is decided by area-edge-ends.js: the caller
    // links the path to its ends.
    // A kind of relation (RELATION_KINDS of relation-kinds.js, todo B377.7: the lines of the neighbourhood) has the colour of that
    // table. An undirected kind (the analogies) is a wavy line: wave(p) below.
    const edgeKindOf = (kind) => ((window.AREA_GRAPH_BUILD && window.AREA_GRAPH_BUILD.KINDS) || []).find((k) => k.key === kind || k.inside === kind);
    const edgeColourOf = (kind) => { const K = edgeKindOf(kind), R = window.RELATION_KINDS && window.RELATION_KINDS[kind]; return K ? K.color : R ? R.colour : "#555"; };
    function edgePath(parent, d, o) {
      const a = { d, fill: "none" }, c = edgeColourOf(o.kind);
      if (!o.clsLast) a.class = o.cls;
      if (o.colour === "style") a.style = "stroke:" + c; else a.stroke = c;
      Object.assign(a, o.attrs || {});
      if (o.clsLast) a.class = o.cls;
      const p = el("path", a, parent), K = edgeKindOf(o.kind);
      p.edgeKind = o.kind;
      if (K && K.undirected) {
        if (o.drawn) { p.classList.add(K.key); if (/^M[^L]*L/.test(d)) p.dataset.wave = "1"; } else wave(p, K.key);
      }
      return p;
    }
    // The wavy line of an undirected kind (todo B178, change "gewellte Linie"; user, 14 November 2026: "Symbol für Analogie:
    // gewellte Linie?" – "1 ja"): the line p is resampled about every 2 px of the screen and moved to and fro across itself,
    // amplitude 3 px, wave length 10 px of the screen at the time it is drawn (user, 16 November 2026: "zwischen Knoten sieht man
    // auch keine gewellten Linien"; before 2 and 8 px), calm over the first and last 4 px; it gets the class
    // of its kind and data-wave="1". Without a scale on the screen (a layer not in the document) the line stays as it is.
    // The curve of edgeCurve (one quadratic Bézier segment) is computed here, by a table of its length (todo B473: the browser's
    // getPointAtLength took about 3 s for the 59 analogies of the list "Nodes in analogies"); any other line (a stub) by the
    // browser. The scale is read once per layer and task (getScreenCTM of the parent; every path added would force a layout).
    const QUAD = /^M(-?[\d.e+-]+),(-?[\d.e+-]+)Q(-?[\d.e+-]+),(-?[\d.e+-]+) (-?[\d.e+-]+),(-?[\d.e+-]+)$/;
    let scaleMemo = null;
    function screenScale(p) {
      const par = p.parentNode;
      if (!scaleMemo) { scaleMemo = new Map(); Promise.resolve().then(() => { scaleMemo = null; }); }
      if (par && scaleMemo.has(par)) return scaleMemo.get(par);
      const M = p.getScreenCTM(), px = M ? Math.hypot(M.a, M.b) : 0;
      if (par && px && !p.getAttribute("transform")) scaleMemo.set(par, px);
      return px;
    }
    // the points of a quadratic Bézier segment by its length: at(l) → { x, y, tx, ty } (tangent of length 1)
    function quadAlong(m, n) {
      const [x0, y0, cx, cy, x2, y2] = m.slice(1).map(Number);
      const pt = (t) => { const s = 1 - t; return { x: s * s * x0 + 2 * s * t * cx + t * t * x2, y: s * s * y0 + 2 * s * t * cy + t * t * y2 }; };
      const T = [0], P = [pt(0)];
      for (let i = 1; i <= n; i++) { const q = pt(i / n); T.push(T[i - 1] + Math.hypot(q.x - P[i - 1].x, q.y - P[i - 1].y)); P.push(q); }
      const len = T[n];
      function at(l) {
        let lo = 0, hi = n;
        while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (T[mid] <= l) lo = mid; else hi = mid; }
        const t = (lo + (T[hi] > T[lo] ? (l - T[lo]) / (T[hi] - T[lo]) : 0)) / n, s = 1 - t, q = pt(t);
        const tx = 2 * s * (cx - x0) + 2 * t * (x2 - cx), ty = 2 * s * (cy - y0) + 2 * t * (y2 - cy), tl = Math.hypot(tx, ty) || 1;
        return { x: q.x, y: q.y, tx: tx / tl, ty: ty / tl };
      }
      return { len, at };
    }
    function wave(p, cls) {
      p.classList.add(cls);
      let px = 0, len = 0, at = null;
      const m = QUAD.exec(p.getAttribute("d") || "");
      try {
        px = screenScale(p);
        if (m) { const Q = quadAlong(m, 256); len = Q.len; at = Q.at; }
        else {
          len = p.getTotalLength();
          const h = 0.5 / (px || 1);
          at = (l) => { const q = p.getPointAtLength(l), q0 = p.getPointAtLength(Math.max(0, l - h)), q1 = p.getPointAtLength(Math.min(len, l + h)), tx = q1.x - q0.x, ty = q1.y - q0.y, tl = Math.hypot(tx, ty) || 1; return { x: q.x, y: q.y, tx: tx / tl, ty: ty / tl }; };
        }
      } catch (e) { return; }
      if (!px || !(len > 0)) return;
      const u = 1 / px, N = Math.max(8, Math.ceil((len * px) / 2)), out = [];
      for (let i = 0; i <= N; i++) {
        const l = (len * i) / N, q = at(l);
        const off = 3 * u * Math.min(1, l / (4 * u), (len - l) / (4 * u)) * Math.sin((2 * Math.PI * l) / (10 * u));
        out.push((q.x - q.ty * off).toFixed(4) + "," + (q.y + q.tx * off).toFixed(4));
      }
      p.setAttribute("d", "M" + out.join("L"));
      p.dataset.wave = "1";
    }
    // The line of a pinned node (the neighbourhood of a click, area-pin.js; todo B164, R10), also the line of a central node of a
    // list chosen in Explore (area-map-nodes.js, todo B610.8; user, 25 November 2026: "Pi und RH: Linien sollten so dick sein, als
    // wäre der Knoten geklickt worden"): class hv-linie (and o.cls), 2 px on the screen at the scale s, the colour of the kind;
    // o.drawn and o.attrs as at edgePath
    const pinLine = (parent, d, kind, s, o = {}) => edgePath(parent, d, { kind, drawn: !!o.drawn, cls: "hv-linie" + (o.cls ? " " + o.cls : ""), colour: "stroke", attrs: Object.assign({ "stroke-width": (2 * s).toFixed(3) }, o.attrs || {}), clsLast: true });
    // Arrow heads of edges (todo B314, B505; one drawer since todo B610.8 for the neighbourhood of area-pin.js and the edges of a
    // central node of area-map-nodes.js): arrowMarkers puts into defs one marker per kind (id prefix + kind, a triangle 10 px on
    // the screen at the scale s, filled with colour(kind)); arrowFits says whether a line between two ends at distance len with
    // the radii ra, rb is at least four arrow heads long (user, 17 November 2026: "Pfeilspitzen nur anzeigen, wenn die Kante
    // mindestens viermal so lang ist wie die Pfeilspitze. ÜBERALL"); arrowHead puts the head of the line into layer: the same
    // path without a stroke, with the marker at its end, so that it ends where the line ends
    function arrowMarkers(defs, prefix, kinds, s, colour, tipAtEnd = false) {
      kinds.forEach((k) => {
        const mk = el("marker", { id: prefix + k, viewBox: "0 0 10 10", refX: tipAtEnd ? 10 : 9, refY: 5, markerUnits: "userSpaceOnUse", markerWidth: (10 * s).toFixed(3), markerHeight: (10 * s).toFixed(3), orient: "auto" }, defs);
        el("path", { d: "M0,0L10,5L0,10Z", fill: colour(k) }, mk);
      });
    }
    const arrowFits = (len, ra, rb, s) => len - (ra + rb + 5) * s >= 4 * 10 * s;
    const arrowHead = (layer, line, prefix, kind, cls) => el("path", { d: line.getAttribute("d"), class: cls || "hv-pfeilspitze", fill: "none", stroke: "none", "marker-end": `url(#${prefix}${kind})` }, layer);
    // labels of the controls in sentence case (user, 7 November 2026): only the first word capitalised
    const cap = (t) => (t ? String(t).charAt(0).toUpperCase() + String(t).slice(1) : t);
    // numbers only in the tooltips of the chips, in brackets (user, 7 November 2026: "Anzahlen aus den Knöpfen raus, nur im
    // Tooltip anzeigen"), with a thin space between thousands: "Theorem (2 803)"
    const num = (n) => (window.FMT_NUM || String)(n);
    return { NS, el, esc, plain, richHtml, richText, cutName, TAU, angDist, hsl, hexHsl, ease, bboxOf, pArea, pCentroid, pEdgeDist, extendCells, insetPoly, inSel, degrees, starsHtml, edgeCurve, outCurve, edgePath, pinLine, arrowMarkers, arrowFits, arrowHead, cap, num };
  } };
})();
