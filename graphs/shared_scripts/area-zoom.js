// Zoom into an area in the graph of the areas (graphs/areas.html, layout "Map"; todo B101 step 1, user, 5 November
// 2026; specification in reports/2026-11-05 B101 Gemeinsame Geographie/spec.md).
//   - Pointing at the region of an area (its cells, outside its point) lights its outline; a click zooms into it
//     (DURATION): the map is only moved and enlarged, the area keeps its shape (its smoothed outline) and the other
//     areas stay in their places; the bands are hidden. Since 6 November 2026 (user) this is the only version; the
//     version in which the outline turned into an ellipse 1.7 : 1 (areas.html until then, beside areas-shape.html) is
//     archived in the tag stand/2026-11-06-ellipse and is brought back only when needed.
//   - In the area the own nodes of the area appear with their edges inside the area, laid out exactly as in the
//     reference graphs (<folder>/concepts.html, theorems.html), read out by tests/make-area-interiors.js into
//     shared_scripts/area-interiors.js; turned as a whole so that the edges to other areas are short, then stretched
//     horizontally by 1.7. Check boxes of the kinds of nodes (concepts, theorems) in the toolbar.
//   - An edge between an own node and a node of another area ends at the point of that area if the point is in the
//     picture, else at a mark at the border of the picture in its direction (an arc in the colour of its group with its
//     name and the number of edges; one mark per area, marks do not overlap). A click on a mark zooms into that area.
//   - A click on an own node marks it with its direct neighbours in the area.
//   - Back out: Escape, "‹ All areas", a click on an empty place outside the regions, the back button of the browser.
//     Address #…&zoom=<folder>[&inner=theorems].
// Loaded before shared_scripts/area-graph.js, which calls window.AREA_ZOOM(api) and uses the hooks returned. The
// reference graphs themselves are not changed.
(function () {
  "use strict";
  window.AREA_ZOOM = function (api) {
    const { svg, state, G, allAreas } = api;
    const NS = "http://www.w3.org/2000/svg";
    const el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
    const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

    // names may contain <sub> and <sup> (convention of the project): in SVG text as tspans with baseline-shift, in the
    // tooltips (HTML) kept, everything else escaped; plain() for lengths and cuts
    const plain = (s) => String(s).replace(/<[^>]+>/g, "");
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
    const INTER = window.AREA_INTERIORS || {};
    // The area keeps its shape (user, 5 November 2026, the only version since 6 November 2026): the map is only enlarged
    // and moved; the outline of the area stays its smoothed shape, the neighbours stay in their places; the contents are
    // mapped radially into the shape; the rings of the neighbours follow the shape.
    const TAU = 2 * Math.PI;
    const angDist = (x, y) => { const d = Math.abs(x - y) % TAU; return d > Math.PI ? TAU - d : d; };
    // duration of the change map ⇄ area (zoom in and out), in ms (user, 5 November 2026: clearly slower than the first
    // 0.6 s); a way from one area into another (out, then in) takes CHAIN for each half
    const FILL = 0.7, DURATION = 1600, CHAIN = 1200;
    const hsl = (h, sat, l) => `hsl(${h},${sat}%,${l.toFixed(1)}%)`;
    const hexHsl = (c) => {
      if (!/^#[0-9a-f]{6}$/i.test(c)) { const m = /hsl\((\d+),\s*(\d+)%/.exec(c); return m ? { h: +m[1], s: +m[2] } : { h: 30, s: 30 }; }
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
      let h = 0, sat = 0;
      if (d) { sat = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; }
      return { h: Math.round(h), s: Math.round(100 * sat) };
    };
    // state of the zoom: the area zoomed into (folder), the kind of nodes inside, the marked node, a running animation;
    // layout of the inside ("map": B, laid out like the map, nodes by importance; "even": B with equal cells per node, the
    // nodes at the centroids of their cells; "levels": A, sectors and rings; user, 5 November 2026), the edges and kinds of nodes
    // drawn ("all", "none" or kinds separated by commas) and whether check boxes are shown instead of radio buttons
    // (since 5 November 2026 the kinds of nodes are check boxes grouped by concepts and theorems; `inner` follows from the
    // kinds chosen: only kinds of concepts, only kinds of theorems, or both) and the factor of the size of the nodes
    const Z = { folder: null, inner: "theorems" /* chips "Theorems" on by default (step S1, 7 November 2026) */, marked: null, anim: null, first: true, geo: null, e: 0, layout: "even", edges: "proof" /* chip "theorems in proofs" on by default; edges show only with "Show edges" (step S1) */, kinds: "all", nodeSize: 1, byImp: true, imp: "5" /* only importance 5 by default (user, 7 November 2026) */ };
    const unitOf = (folder) => allAreas.find((u) => u.folder.folder === folder);
    const nameOf = (folder) => { const u = unitOf(folder); return u ? u.label : folder; };

    // ------------------------------------------------------------ regions of the areas (cells of layout E2)
    const SQ3 = Math.sqrt(3), RC = 1 / SQ3;
    const DIRS = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]];
    const DANG = DIRS.map(([q, r]) => Math.atan2((SQ3 / 2) * r, q + r / 2));
    let regionCache = null;
    function regions() {
      const EL = api.layoutE();
      if (!EL) return null;
      if (regionCache && regionCache.EL === EL) return regionCache.list;
      const { res, scale } = EL, f = (x) => (x * scale).toFixed(1);
      const corner = (c, a) => f(res.cells[c].x + RC * Math.cos(a)) + "," + f(res.cells[c].y + RC * Math.sin(a));
      const list = allAreas.map(() => ({ fill: "", outline: "", cells: [], segs: [] }));
      const cxy = (c, a) => [(res.cells[c].x + RC * Math.cos(a)) * scale, (res.cells[c].y + RC * Math.sin(a)) * scale];
      res.cells.forEach((c, i) => {
        const R = list[res.lab[i]];
        R.cells.push(c);
        R.group = res.group[i];
        const pts = [];
        for (let k = 0; k < 6; k++) pts.push(corner(i, Math.PI / 6 + (k * Math.PI) / 3));
        R.fill += "M" + pts.join("L") + "Z";
        res.nb[i].forEach((d, k) => {
          if (d >= 0 && res.lab[d] === res.lab[i]) return;
          R.outline += "M" + corner(i, DANG[k] - Math.PI / 6) + "L" + corner(i, DANG[k] + Math.PI / 6);
          R.segs.push(cxy(i, DANG[k] - Math.PI / 6).concat(cxy(i, DANG[k] + Math.PI / 6)));
        });
      });
      list.forEach((R) => {
        const xs = R.cells.map((c) => c.x * scale), ys = R.cells.map((c) => c.y * scale), m = RC * scale;
        R.box = { x0: Math.min(...xs) - m, x1: Math.max(...xs) + m, y0: Math.min(...ys) - m, y1: Math.max(...ys) + m };
        // radius of the disk of the contents: a circle with the area of the cells (hexagon area √3/2)
        R.disk = Math.sqrt((R.cells.length * SQ3) / 2 / Math.PI) * scale;
      });
      regionCache = { EL, list };
      return list;
    }
    // the view that shows the region of an area at about 70 % of the smaller side of the picture
    function targetView(folder) {
      const i = allAreas.indexOf(unitOf(folder)), R = regions()[i], u = allAreas[i];
      // as large as possible (S5): the box of the region fills the picture right of the legend of the groups, with a margin
      if (!ISLANDS) {
        const cw = svg.clientWidth || 1600, ch = svg.clientHeight || 900, L = document.querySelector(".legende-gruppen");
        const lw = L && !L.hidden ? L.offsetWidth + 24 : 0, mx = 30, my = 30, bw = R.box.x1 - R.box.x0, bh = R.box.y1 - R.box.y0;
        const sc = Math.max(bw / Math.max(50, cw - lw - 2 * mx), bh / Math.max(50, ch - 2 * my));
        const bx = (R.box.x0 + R.box.x1) / 2, by = (R.box.y0 + R.box.y1) / 2, w = cw * sc, h = ch * sc;
        // the centre of the box at the centre of the free part of the picture
        return { x: bx - ((lw + cw) / 2) * sc, y: by - h / 2, w, h };
      }
      const a = (svg.clientWidth || 1600) / (svg.clientHeight || 900);
      const S = Math.max(R.box.x1 - R.box.x0, R.box.y1 - R.box.y0, 2 * R.disk) / FILL;
      const w = a >= 1 ? S * a : S, h = a >= 1 ? S : S / a;
      return { x: u.x - w / 2, y: u.y - h / 2, w, h };
    }

    // ------------------------------------------------------------ the geometry of the zoomed area
    function geoFor(folder) {
      const u = unitOf(folder), tv = targetView(folder), c = { x: u.x, y: u.y };
      // fixed phases of the soft waves of the borders of layout A (sectors), from the name of the folder
      let h = 2166136261;
      for (const ch of folder) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
      const ph = [0, 1, 2].map((i) => (((h >>> (i * 9)) & 511) / 512) * TAU);
      const g = { folder, u, c, tv, tv0: tv, ph };
      keepShape(g);
      return g;
    }
    // The shape of the area: its largest smoothed outline loop; in each of NK directions from the
    // centre the first crossing of the ray with the outline (rin; the contents are mapped up to 94 % of it) and the
    // farthest crossing (rout); the rings follow curves parallel to the convex hull of the shape (offsetR). A direction with
    // several crossings makes the area not star-shaped seen from its centre.
    const NK = 360;
    function keepShape(g) {
      smoothUnits(api.layoutE());
      const loops = softCache.pts[allAreas.indexOf(g.u)] || [];
      const areaOf = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p.x * q.y - q.x * p.y; }, 0)) / 2;
      const P = loops.slice().sort((a, b) => areaOf(b) - areaOf(a))[0] || [];
      // the same outline along the edges of the cells (drawn with "hexagonal"; user, 5 November 2026)
      const hexPoly = (softCache.raw[allAreas.indexOf(g.u)] || []).slice().sort((a, b) => areaOf(b) - areaOf(a))[0] || P;
      g.hexPoly = hexPoly;
      g.hexD = "M" + hexPoly.map((p) => p.x.toFixed(1) + "," + p.y.toFixed(1)).join("L") + "Z";
      const rin = new Float64Array(NK), rout = new Float64Array(NK);
      let multi = 0;
      for (let k = 0; k < NK; k++) {
        const t = (k * TAU) / NK, dx = Math.cos(t), dy = Math.sin(t), hits = [];
        P.forEach((p, i) => {
          const q = P[(i + 1) % P.length], ex = q.x - p.x, ey = q.y - p.y, den = dx * ey - dy * ex;
          if (Math.abs(den) < 1e-12) return;
          const qx = p.x - g.c.x, qy = p.y - g.c.y, tt = (qx * ey - qy * ex) / den, v = (qx * dy - qy * dx) / den;
          if (tt > 1e-9 && v >= 0 && v < 1) hits.push(tt);
        });
        hits.sort((a, b) => a - b);
        rin[k] = hits.length ? hits[0] : 1;
        rout[k] = hits.length ? hits[hits.length - 1] : 1;
        if (hits.length > 1) multi++;
      }
      const inside = (x, y) => { let r = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a.y > y) !== (b.y > y) && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) r = !r; } return r; };
      const xs = P.map((p) => p.x), ys = P.map((p) => p.y);
      // the rings follow the convex hull of the shape, moved outward by a distance D in every direction (Minkowski sum
      // with a disk: a curve parallel to the hull, smooth); its distance from the centre in each of NK directions
      const hullOf = (Q) => {
        const S = Q.slice().sort((a, b) => a.x - b.x || a.y - b.y), cr = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x), lo = [], hi = [];
        S.forEach((q) => { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); });
        S.slice().reverse().forEach((q) => { while (hi.length >= 2 && cr(hi[hi.length - 2], hi[hi.length - 1], q) <= 0) hi.pop(); hi.push(q); });
        return lo.slice(0, -1).concat(hi.slice(0, -1));
      };
      const hull = hullOf(P), cache = new Map();
      const offsetR = (D) => {
        const key = D.toFixed(2);
        if (cache.has(key)) return cache.get(key);
        const Q = hullOf(D > 0 ? hull.flatMap((p) => [...Array(16)].map((_, i) => ({ x: p.x + D * Math.cos((i * TAU) / 16), y: p.y + D * Math.sin((i * TAU) / 16) }))) : hull);
        const r = new Float64Array(NK);
        for (let k = 0; k < NK; k++) {
          const t = (k * TAU) / NK, dx = Math.cos(t), dy = Math.sin(t);
          let best = 0;
          Q.forEach((p, i) => {
            const q = Q[(i + 1) % Q.length], ex = q.x - p.x, ey = q.y - p.y, den = dx * ey - dy * ex;
            if (Math.abs(den) < 1e-12) return;
            const qx = p.x - g.c.x, qy = p.y - g.c.y, tt = (qx * ey - qy * ex) / den, v = (qx * dy - qy * dx) / den;
            if (tt > best && v >= 0 && v <= 1) best = tt;
          });
          r[k] = best;
        }
        if (cache.size > 60) cache.clear();
        cache.set(key, r);
        return r;
      };
      Object.assign(g, { offsetR, poly: P, rin, rout, ringR: offsetR(0), nonStar: multi, centreInside: inside(g.c.x, g.c.y), inside, moved: 0,
        outlineD: "M" + P.map((p) => p.x.toFixed(1) + "," + p.y.toFixed(1)).join("L") + "Z",
        A: (Math.max(...xs) - Math.min(...xs)) / 2, B: (Math.max(...ys) - Math.min(...ys)) / 2 });
    }
    const atK = (arr, t) => { const f = ((((t % TAU) + TAU) % TAU) / TAU) * NK, k = Math.floor(f) % NK, w = f - Math.floor(f); return arr[k] * (1 - w) + arr[(k + 1) % NK] * w; };
    const KEEP_MARGIN = 0.94;
    // free: no correction into the shape (only for the cells added around the grid, which are cut at the outline anyway)
    const diskPt = (g, rho, b, free) => {
      const r = rho * KEEP_MARGIN * atK(g.rin, b);
      if (free) return { x: g.c.x + r * Math.cos(b), y: g.c.y + r * Math.sin(b) };
      // radially into the shape: radius fraction rho of the first crossing in the direction b (with a margin inside); a
      // point that would still lie outside the region (centre outside the region) goes inward along its ray to the
      // nearest point inside
      let x = g.c.x + r * Math.cos(b), y = g.c.y + r * Math.sin(b);
      if (!g.inside(x, y)) {
        for (let f = 0.95; f > 0.04; f -= 0.05) { const xx = g.c.x + f * r * Math.cos(b), yy = g.c.y + f * r * Math.sin(b); if (g.inside(xx, yy)) { x = xx; y = yy; break; } }
        g.moved++;
      }
      return { x, y };
    };
    // the outline of the zoomed area over the map (its smoothed shape, with "hexagonal" its outline along the edges of the
    // cells of the map); the map itself is not changed
    let gMorph = null;
    function drawMorph() {
      const g = Z.geo, e = g ? Z.e : 0;
      if (gMorph) { gMorph.remove(); gMorph = null; }
      if (!g || e <= 0) return;
      gMorph = el("g", { class: "zoom-morph" });
      // above the pale points of the other areas (they stay on the map while zoomed, todo B107), below the inside
      svg.insertBefore(gMorph, gZoom && gZoom.parentNode === svg ? gZoom : null);
      gMorph.addEventListener("click", (ev) => { ev.stopPropagation(); if (!api.dragged()) clearInner(); });
      // the map stays as it is; the outline of the area is filled lightly as the background. The background and the outline
      // fade in with the change (todo B107: no white picture first), so that the region keeps its colour at the start.
      const op = { "fill-opacity": (0.95 * e).toFixed(3), "stroke-opacity": Math.min(1, 1.5 * e).toFixed(3) };
      el("path", Object.assign({ d: state.organic === false && g.hexD ? g.hexD : g.outlineD, class: "zoom-umriss-gebiet", stroke: g.u.F.color }, op), gMorph);
    }
    // the largest radius fraction of the cell corners and of the nodes relative to the frame (the contraction to the
    // centre of buildMap, independent of the gap and of the borders)
    function rhoMaxOf(res, P0, cF, Fc) {
      let m = 0;
      const rho = (x, y) => Math.hypot(x, y) / (ZL.rayDist(Fc, Math.atan2(y, x)) || 1);
      res.cells.forEach((c) => { for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + (k * Math.PI) / 3; m = Math.max(m, rho(c.x + Math.cos(a) / Math.sqrt(3) - cF.x, c.y + Math.sin(a) / Math.sqrt(3) - cF.y)); } });
      P0.positions.forEach(([px, py]) => { m = Math.max(m, rho(px - cF.x, py - cF.y)); });
      return m;
    }

    // ------------------------------------------------------------ layers drawn after every drawing of the page
    let gHit = null, gZoom = null;
    function drawRegions() {
      gHit = null;
      if (!api.isMap()) return;
      const list = regions();
      if (!list) return;
      const before = svg.querySelector("g.kanten");
      gHit = el("g", { class: "zoom-regionen" });
      svg.insertBefore(gHit, before);
      // the regions end where the drawn regions of the groups end (organic borders and the gap between the groups), so
      // that a click into the white gap counts as a click on an empty place
      const EL = api.layoutE(), shapes = state.organic || state.gap > 0 ? window.AREA_CELLS.organicShapes(EL.res, EL.scale, state.gap / 2, state.organic) : null;
      const defs = el("defs", {}, gHit);
      if (shapes) shapes.d.forEach((d, g) => el("path", { d, "clip-rule": "evenodd" }, el("clipPath", { id: "zoom-clip-" + g }, defs)));
      // the smoothed outline of every area exactly as the borders of the areas are drawn (organicShapes in
      // area-cells.js: midpoints of the hexagon edges, one round of Chaikin), so that the lit outline and the area that
      // takes the click are the visible ones (user's report, 5 November 2026: a jagged outline was lit)
      const soft = shapes && shapes.units ? smoothUnits(EL) : null;
      drawTones(list, soft, shapes);
      requestAnimationFrame(afterMark);
      list.forEach((R, i) => {
        const u = allAreas[i], folder = u.folder.folder;
        if (!INTER[folder]) return;
        // the fill is cut to the drawn region of the group (a click into the gap is a click on an empty place); the outline is
        // not cut, so that the lit outline is a closed line (user, 7 November 2026)
        const g = el("g", { class: "zoom-region", "data-folder": folder }, gHit);
        el("path", Object.assign({ d: soft ? soft[i] : R.fill, class: "zoom-flaeche", "fill-rule": "evenodd" }, shapes ? { "clip-path": `url(#zoom-clip-${R.group})` } : {}), g);
        el("path", { d: soft ? soft[i] : R.outline, class: "zoom-umriss", stroke: u.F.color }, g);
        // Mouse and clicks (steps S2 and S3, user, 7 November 2026): hovering lights only the outline and shows the
        // tooltip "group → area", MSC classes, numbers; a click selects the area (its outline stays lit, &sel=); a double
        // click opens it. A click no longer opens an area.
        g.addEventListener("mouseenter", (ev) => { if (Z.folder === folder) return; g.classList.add("zeige"); api.tip.innerHTML = api.areaTip(u); api.tip.hidden = false; api.moveTip(ev); });
        g.addEventListener("mousemove", api.moveTip);
        g.addEventListener("mouseleave", () => { g.classList.remove("zeige"); api.tip.hidden = true; });
        g.addEventListener("click", (ev) => {
          ev.stopPropagation();
          if (api.dragged() || Z.folder === folder) return;
          api.select(u.key);
          revealSoon(areaBox(folder));
        });
        g.addEventListener("dblclick", (ev) => {
          ev.stopPropagation();
          if (api.dragged() || Z.folder === folder || Z.anim) return;
          openArea(u);
        });
      });
    }
    // open an area (double click on its region or point): the selection of the map is cleared first
    function openArea(u) {
      cancelReveal();
      if (!u || !u.folder || !INTER[u.folder.folder]) return;
      api.tip.hidden = true;
      if (state.sel || state.pair) api.clear();
      zoomTo(u.folder.folder, true);
    }
    // the region of an area lit while its point is under the mouse (S2), and the region of the selected area (S3)
    function showRegion(u, on) {
      if (!gHit || !u || !u.folder || u.folder.folder === Z.folder) return;
      const g = gHit.querySelector(`.zoom-region[data-folder="${u.folder.folder}"]`);
      if (g) g.classList.toggle("zeige", !!on);
    }
    function afterMark() {
      { const cp = svg.querySelector(".eigen-kopie"); if (cp && svg.lastElementChild !== cp) { const gE = svg.querySelector("g.kanten.oben"); svg.appendChild(cp); if (gE) svg.insertBefore(gE, cp); } } // the copy of the own point above the inside
      if (!gHit) return;
      const u = state.sel && G.units.areas.get(state.sel), f = u && u.folder ? u.folder.folder : null;
      gHit.querySelectorAll(".zoom-region").forEach((g) => g.classList.toggle("gewaehlt", g.dataset.folder === f));
    }
    // The areas toned against each other on the map (user, 7 November 2026: "Töne die Gebiete gegeneinander ab schon in der
    // großen Karte"): over the pale fill of its group each area gets a layer of the colour of its group at one of TONES
    // opacities; neighbouring areas of the same group get levels as far apart as possible (greedy, the areas with most
    // neighbours first). Under the borders of the areas, cut to the drawn regions of the groups as the regions that take
    // the clicks.
    const TONES = [0, 0.1, 0.2, 0.3];
    let toneCache = null;
    function toneLevels(EL) {
      if (toneCache && toneCache.EL === EL) return toneCache.lv;
      const res = EL.res, n = allAreas.length, nb = [...Array(n)].map(() => new Set());
      res.cells.forEach((c, i) => res.nb[i].forEach((d) => { if (d < 0) return; const a = res.lab[i], b = res.lab[d]; if (a !== b && res.group[i] === res.group[d]) { nb[a].add(b); nb[b].add(a); } }));
      const lv = new Array(n).fill(-1);
      [...Array(n).keys()].sort((a, b) => nb[b].size - nb[a].size || a - b).forEach((a) => {
        let best = 0, bestD = -1;
        TONES.forEach((_, t) => {
          const used = [...nb[a]].filter((b) => lv[b] >= 0).map((b) => lv[b]);
          const d = used.length ? Math.min(...used.map((x) => Math.abs(x - t))) : 9 - t;
          if (d > bestD) { bestD = d; best = t; }
        });
        lv[a] = best;
      });
      toneCache = { EL, lv };
      return lv;
    }
    function drawTones(list, soft, shapes) {
      const sek = svg.querySelector("g.sektoren");
      if (!sek) return;
      const old = sek.querySelector("g.gebiet-toene");
      if (old) old.remove();
      const lv = toneLevels(api.layoutE()), gT = el("g", { class: "gebiet-toene" });
      sek.insertBefore(gT, sek.querySelector(".zell-grenze"));
      list.forEach((R, i) => {
        const u = allAreas[i];
        if (!u || !u.F || !TONES[lv[i]]) return;
        el("path", Object.assign({ d: soft ? soft[i] : R.fill, fill: u.F.color, "fill-opacity": TONES[lv[i]], "fill-rule": "evenodd" }, shapes ? { "clip-path": `url(#zoom-clip-${R.group})` } : {}), gT);
      });
    }
    let softCache = null;
    function smoothUnits(EL) {
      if (softCache && softCache.EL === EL) return softCache.list;
      const { res, scale } = EL, C0 = window.AREA_CELLS;
      const mids = (P) => P.map((p, i) => { const q = P[(i + 1) % P.length]; return { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }; });
      const chaikin = (P) => { const Q = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; Q.push({ x: 0.75 * p.x + 0.25 * q.x, y: 0.75 * p.y + 0.25 * q.y }, { x: 0.25 * p.x + 0.75 * q.x, y: 0.25 * p.y + 0.75 * q.y }); }); return Q; };
      // groupLoops with the areas as labels gives the outline loops of every area (labelLoops of area-cells.js)
      const loops = C0.groupLoops({ cells: res.cells, nb: res.nb, group: res.lab, groupKeys: { length: allAreas.length } });
      const raw = loops.map((ls) => ls.map((l) => l.map((p) => ({ x: p.x * scale, y: p.y * scale }))));
      const pts = raw.map((ls) => ls.map((l) => chaikin(mids(l))));
      const list = pts.map((ls) => ls.map((P) => "M" + P.map((p) => p.x.toFixed(1) + "," + p.y.toFixed(1)).join("L") + "Z").join(""));
      softCache = { EL, list, pts, raw };
      return list;
    }
    function markOwnPoint() {
      allAreas.forEach((u) => { if (u.g) u.g.classList.toggle("zoom-eigen", !!Z.geo && u === Z.geo.u); });
      ownPointCopy();
    }
    // In focus the point of the area itself lies under the inside of the area and is faded out; a copy above the inside
    // takes its clicks (user, 7 November 2026: a click on the point of an area shows its bands into it, a right click out of
    // it, also for the area in focus)
    function ownPointCopy() {
      svg.querySelectorAll(".eigen-kopie").forEach((x) => x.remove());
      const u = Z.folder && Z.geo && Z.geo.u;
      if (!u || !u.g) return;
      const c = u.g.cloneNode(true);
      c.classList.remove("zoom-eigen", "hell", "gewaehlt");
      c.classList.add("eigen-kopie");
      c.querySelectorAll("text:not(.symbol)").forEach((t) => t.remove());
      svg.appendChild(c);
      c.addEventListener("mouseenter", (ev) => { api.tip.innerHTML = api.areaTip(u); api.tip.hidden = false; api.moveTip(ev); });
      c.addEventListener("mousemove", api.moveTip);
      c.addEventListener("mouseleave", () => { api.tip.hidden = true; });
      c.addEventListener("click", (ev) => { ev.stopPropagation(); if (api.dragged()) return; api.pointSelect(u, "in", ev); });
      c.addEventListener("contextmenu", (ev) => { ev.preventDefault(); ev.stopPropagation(); if (api.dragged()) return; api.pointSelect(u, "out", ev); });
      c.addEventListener("dblclick", (ev) => ev.stopPropagation());
    }

    // ------------------------------------------------------------ zoom in and out
    const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    function animate(target, frame, done, dur = DURATION) {
      if (Z.anim) cancelAnimationFrame(Z.anim);
      const from = api.getView(), t0 = performance.now();
      const fc = { x: from.x + from.w / 2, y: from.y + from.h / 2 }, tc = { x: target.x + target.w / 2, y: target.y + target.h / 2 };
      svg.classList.add("unterwegs", "zoom-unterwegs");
      const step = (now) => {
        const x = Math.min(1, (now - t0) / dur), e = ease(x);
        // geometric change of the size, the centre in proportion to the size, so that the move looks even
        const w = from.w * Math.pow(target.w / from.w, e), h = from.h * Math.pow(target.h / from.h, e);
        const s = Math.abs(target.w - from.w) > 1e-6 ? (w - from.w) / (target.w - from.w) : e;
        const cx = fc.x + (tc.x - fc.x) * s, cy = fc.y + (tc.y - fc.y) * s;
        api.setView({ x: cx - w / 2, y: cy - h / 2, w, h });
        frame(e);
        if (x < 1) { Z.anim = requestAnimationFrame(step); return; }
        Z.anim = null;
        svg.classList.remove("unterwegs", "zoom-unterwegs");
        done();
        if (Z.rebuild) { Z.rebuild = false; if (Z.folder && Z.geo && !gZoom && api.isMap()) { buildInterior(); syncProofUI(); } }
        api.setView(api.getView());
      };
      Z.anim = requestAnimationFrame(step);
    }
    // user: a new entry in the history of the browser, so that its back button returns to the previous state
    function remember() { try { history.pushState(null, "", location.href); } catch (e) { /* file:// in some browsers */ } }
    // (a legend marked "zl-keep" belongs to the area left by a pan, todo B104, and is removed by the pan itself)
    function removeInterior() { if (gZoom) gZoom.remove(); gZoom = null; C = null; T = null; syncNbHidden(); document.querySelectorAll(".zoom-legende:not(.zl-keep)").forEach((L) => L.remove()); }
    // small legend of layout B at the lower left of the picture: the shade of the logical depth and the shapes of the
    // kinds of nodes in this view
    function legendB(V, base) {
      const host = svg.parentNode;
      if (!host) return;
      const L = document.createElement("div");
      L.className = "zoom-legende";
      const n = V.maxDepth, show = (d) => d === 1 || d === n || (n > 2 && d === Math.round((1 + n) / 2));
      const step = Math.min(14, 150 / Math.max(1, n - 1));
      let dots = "";
      for (let d = 1; d <= n; d++) {
        const x = 7 + (d - 1) * step;
        dots += `<circle cx="${x.toFixed(1)}" cy="7" r="5" fill="${depthFill(base, d, n)}" stroke="${depthStroke(base, d, n)}"/>` + (show(d) ? `<text x="${x.toFixed(1)}" y="23" text-anchor="middle">${d}</text>` : "");
      }
      const w = 14 + (n - 1) * step;
      // shapes of the kinds (from the nodes of the view: the shape the reference page gives each kind)
      const shapeOf = new Map();
      V.nodes.forEach((v) => { if (!shapeOf.has(v.kind)) shapeOf.set(v.kind, v.shape); });
      // (the shapes of the kinds stood here until 6 November 2026; now they are in the chips of the nodes in the toolbar)
      const shapes = [...shapeOf.entries()].map(([k, sh]) => {
        const sv = document.createElementNS(NS, "svg");
        sv.setAttribute("viewBox", "-7 -7 14 14"); sv.setAttribute("width", "12"); sv.setAttribute("height", "12");
        shape(sv, k, 4.5, "#fff").setAttribute("stroke", "#5a5248");
        return `<span>${sv.outerHTML}${esc(KIND_NAMES[k] || k)}</span>`;
      }).join("");
      // the depth explained (user, 6 November 2026): heading, one sentence, the two ends named, the exact definition in the
      // tooltip; as computed in area-interior-layouts.js (buildView): 1 + the largest depth of the own nodes a node is
      // built on (concepts: the concepts in its definition; theorems: the premises of the standard proof and, with the
      // concepts shown, the concepts of its statement); nodes of other areas do not count
      const tipD = "Logical depth inside this area: a node that is built on no other node of the area has depth 1; any other node has depth 1 + the largest depth of the nodes of the area it is built on. A concept is built on the concepts in its definition; a theorem on the premises of its standard proof and, when concepts are shown, on the concepts of its statement. Nodes of other areas do not count.";
      L.innerHTML = `<div class="zl-titel" title="${esc(tipD)}">Logical depth <span class="zl-i">ⓘ</span></div><div class="zl-satz">Steps from the basic nodes of this area.</div>` +
        `<svg width="${w.toFixed(0)}" height="27">${dots}</svg><div class="zl-enden" style="width:${w.toFixed(0)}px"><span>Few steps</span><span>Many steps</span></div>`;
      host.appendChild(L);
    }
    // An area in focus (user, 7 November 2026: "Wenn Zoomstufe > x: Doppelklick auf Gebiet zeigt einfach Teilgebiete an, ohne
    // weiteres Zoomen, wenn Zoomstufe < x: Doppelklick führt außerdem zu Zoom bis ca. x // Doppelklick in Nachbargebiet:
    // Teilgebiete dort / im alten Gebiet dafür weg // kein weiterer Zoom, aber ein Schwenk."). There is one continuous map; an
    // area in focus shows its classes (sub-areas) and nodes in the places of the stored layout. focusView gives the view
    // after the double click: smaller than the size aimed at (about 60 % of the width or height of the free picture right of
    // the legend) zoomed to that size; larger, the same scale, moved only if the area is not wholly in the picture; null if
    // nothing moves.
    const FOCUS_SHARE = 0.6, FOCUS_MIN_PX = 150;
    function freeRect() {
      const cw = svg.clientWidth || 1280, ch = svg.clientHeight || 620, L = document.querySelector(".legende-gruppen");
      // the legend, the card and the panel "Display" can be moved (7 November 2026): each takes room from the free picture
      // only while it lies at its border (its edge less than 40 px from the edge of the picture), by its actual place
      const B = svg.getBoundingClientRect(), shown = (x) => x && !x.hidden && getComputedStyle(x).display !== "none";
      const lr = shown(L) && L.getBoundingClientRect(), lw = lr && lr.width && lr.left - B.left < 40 ? lr.right - B.left + 12 : 0, m = 16;
      // left of an open panel "Display" or card of an entity
      const P = document.getElementById("c-panel"), K = document.querySelector(".infokarte");
      const atRight = (x) => { const r = x.getBoundingClientRect(); return r.width && B.right - r.right < 40 ? B.right - r.left + 8 : 0; };
      const rw = (shown(K) ? atRight(K) : 0) + (P && P.classList.contains("offen") && shown(P) ? atRight(P) : 0);
      return { cw, ch, x0: lw + m, x1: cw - m - rw, y0: m, y1: ch - m };
    }
    function areaBox(folder) { const R = regions()[allAreas.indexOf(unitOf(folder))]; return R && R.box; }
    function viewAround(cx, cy, sc) {
      const F = freeRect(), fx = (F.x0 + F.x1) / 2, fy = (F.y0 + F.y1) / 2;
      return { x: cx - fx * sc, y: cy - fy * sc, w: F.cw * sc, h: F.ch * sc };
    }
    function focusView(folder, fit, share = 0.9) {
      const B = areaBox(folder);
      if (!B) return null;
      const F = freeRect(), bw = B.x1 - B.x0, bh = B.y1 - B.y0, W = F.x1 - F.x0, H = F.y1 - F.y0, bx = (B.x0 + B.x1) / 2, by = (B.y0 + B.y1) / 2;
      const sTarget = Math.max(bw / (FOCUS_SHARE * W), bh / (FOCUS_SHARE * H)), s = api.scale();
      // ⤢ in focus: the whole area at 90 % of the free picture
      if (fit) return viewAround(bx, by, Math.max(bw / (share * W), bh / (share * H)));
      if (s > sTarget * 1.0001) return viewAround(bx, by, sTarget);
      // large enough: only a pan if the area is not wholly in the free part of the picture
      const V = visible(), x0 = V.x + F.x0 * s, x1 = V.x + F.x1 * s, y0 = V.y + F.y0 * s, y1 = V.y + F.y1 * s;
      if (B.x0 >= x0 && B.x1 <= x1 && B.y0 >= y0 && B.y1 <= y1) return null;
      let dx = 0, dy = 0;
      if (bw > x1 - x0) dx = bx - (x0 + x1) / 2; else if (B.x0 < x0) dx = B.x0 - x0; else if (B.x1 > x1) dx = B.x1 - x1;
      if (bh > y1 - y0) dy = by - (y0 + y1) / 2; else if (B.y0 < y0) dy = B.y0 - y0; else if (B.y1 > y1) dy = B.y1 - y1;
      const v = api.getView();
      return { x: v.x + dx, y: v.y + dy, w: v.w, h: v.h };
    }
    // A click on an area in the legend (user, 7 November 2026: "Wenn ich in der Legende ein anderes Teilgebiet wähle,
    // schwenkt die Ansicht dorthin!"): the view pans so that the area stands in the middle of the free picture; the scale
    // stays, unless the area would not fit, then it is reduced until it fits (90 % of the free picture). No change of focus.
    // User, 7 November 2026: "Einfachklick (Legende und Karte): Gebiet sichtbar → markieren, Gebiet nicht sichtbar → soweit
    // schwenken, dass es gut sichtbar ist, und markieren // niemals Zoomstufe ändern // Doppelklick: maximal vergrößern und in
    // den Mittelpunkt schwenken, Teilgebiete anzeigen." For groups, areas and classes alike: reveal(box) moves the view the
    // least so that the box lies wholly in the free picture (its centre into the middle where it is larger than the
    // picture), never changing the scale; fillWith(box) shows it at about 92 % of the free picture in the middle.
    // The pan of a single click waits briefly, so that a double click is not disturbed by a view that moves between its two
    // clicks (the second click would hit another area); a double click cancels it
    let revealT = 0;
    const cancelReveal = () => { clearTimeout(revealT); revealT = 0; };
    const revealSoon = (B) => { cancelReveal(); revealT = setTimeout(() => { revealT = 0; reveal(B); }, 280); };
    function reveal(B) {
      if (!B || Z.anim) return;
      const F = freeRect(), V = visible(), s = V.s, x0 = V.x + F.x0 * s, x1 = V.x + F.x1 * s, y0 = V.y + F.y0 * s, y1 = V.y + F.y1 * s;
      // too large for the free picture at this scale: the view is reduced until it fits, with a small margin (user,
      // 7 November 2026: "Wenn Zielgruppe, Gebiet oder Teilgebiet zu groß ist: Ansicht verkleinern, bis es ganz passt."); a
      // click never enlarges
      if (B.x1 - B.x0 > x1 - x0 || B.y1 - B.y0 > y1 - y0) {
        const sc = Math.max(s, (B.x1 - B.x0) / (0.94 * (F.x1 - F.x0)), (B.y1 - B.y0) / (0.94 * (F.y1 - F.y0)));
        animate(viewAround((B.x0 + B.x1) / 2, (B.y0 + B.y1) / 2, sc), () => {}, () => {}, 500);
        return;
      }
      let dx = 0, dy = 0;
      if (B.x1 - B.x0 > x1 - x0) dx = (B.x0 + B.x1) / 2 - (x0 + x1) / 2; else if (B.x0 < x0) dx = B.x0 - x0; else if (B.x1 > x1) dx = B.x1 - x1;
      if (B.y1 - B.y0 > y1 - y0) dy = (B.y0 + B.y1) / 2 - (y0 + y1) / 2; else if (B.y0 < y0) dy = B.y0 - y0; else if (B.y1 > y1) dy = B.y1 - y1;
      if (Math.abs(dx) < 1e-6 && Math.abs(dy) < 1e-6) return;
      const v = api.getView();
      animate({ x: v.x + dx, y: v.y + dy, w: v.w, h: v.h }, () => {}, () => {}, 500);
    }
    // a double click on a sub-area (region or legend; user, 7 November 2026: "erst Fokus setzen, aber bei Doppelklick auf
    // Teilgebiet nicht weiter vergrößern: Es soll immer das ganze Gebiet sichtbar sein"): as a double click on its area (focus,
    // the area as large as possible in the middle) and the sub-area marked; already in focus and wholly visible: only marked
    function classDouble(folder, ci) {
      cancelReveal();
      if (Z.folder === folder && C) {
        setSelClass(ci);
        const B = areaBox(folder), F = freeRect(), V = visible(), s = V.s;
        const inside = B && B.x0 >= V.x + F.x0 * s && B.x1 <= V.x + F.x1 * s && B.y0 >= V.y + F.y0 * s && B.y1 <= V.y + F.y1 * s;
        if (!inside) fillWith(B);
        return;
      }
      Z.pendingClass = ci;
      openArea(unitOf(folder));
    }
    function fillWith(B) {
      cancelReveal();
      if (!B) return;
      const F = freeRect(), sc = Math.max((B.x1 - B.x0) / (0.92 * (F.x1 - F.x0)), (B.y1 - B.y0) / (0.92 * (F.y1 - F.y0)));
      animate(viewAround((B.x0 + B.x1) / 2, (B.y0 + B.y1) / 2, sc), () => {}, () => {}, 600);
    }
    const groupBox = (key) => {
      const boxes = allAreas.filter((u) => u.F && u.F.key === key && u.folder).map((u) => areaBox(u.folder.folder)).filter(Boolean);
      return boxes.length ? { x0: Math.min(...boxes.map((b) => b.x0)), x1: Math.max(...boxes.map((b) => b.x1)), y0: Math.min(...boxes.map((b) => b.y0)), y1: Math.max(...boxes.map((b) => b.y1)) } : null;
    };
    const bboxOf = (el0) => { const b = el0.getBBox(); return { x0: b.x, x1: b.x + b.width, y0: b.y, y1: b.y + b.height }; };
    // the box of a class: its path reaches beyond the outline (cells added for drawing, cut by the clip), so it is cut to the
    // box of the area
    const classBox = (path) => { const b = bboxOf(path), A = Z.folder && areaBox(Z.folder); return A ? { x0: Math.max(b.x0, A.x0), x1: Math.min(b.x1, A.x1), y0: Math.max(b.y0, A.y0), y1: Math.min(b.y1, A.y1) } : b; };
    function panToArea(folder) {
      const B = areaBox(folder);
      if (!B || Z.anim || !api.isMap()) return;
      revealSoon(B);
    }
    // the view on a whole group (double click on the group in the legend): its areas at 90 % of the free picture
    function fitGroup(key) {
      if (Z.anim || !api.isMap()) return;
      fillWith(groupBox(key));
    }
    function zoomTo(folder, user, instant) {
      Z.selClass = null; Z.selIsland = null;
      if (!api.isMap() || !INTER[folder] || !unitOf(folder) || Z.folder === folder) return;
      if (TH) finishTheorem(true);
      if (Z.anim) { cancelAnimationFrame(Z.anim); Z.anim = null; svg.classList.remove("unterwegs", "zoom-unterwegs"); }
      if (user) remember();
      api.tip.hidden = true;
      // another area in focus: its classes go, without any change of the view
      if (Z.geo) dropFocus();
      api.clear();
      Z.folder = folder; Z.marked = null;
      Z.geo = geoFor(folder); Z.e = 1; Z.shifted = false; Z.focusT = performance.now();
      svg.classList.add("gezoomt", "zoom-blass", "zoom-baender-aus");
      markOwnPoint();
      api.drawControls(); api.update();
      // as large as possible in the free picture (user, 7 November 2026: "Doppelklick soll Gebiet max. möglich vergrößern")
      const target = focusView(folder, true, 0.92);
      Z.geo.tv = Z.geo.tv0 = target || api.getView();
      // the classes and nodes appear in about 0.3 s, without any change of their shape
      const show = () => {
        drawMorph(); buildInterior(); ownPointCopy();
        [gMorph, gZoom].forEach((g) => { if (!g) return; g.style.opacity = "0"; g.style.transition = "opacity .3s"; requestAnimationFrame(() => requestAnimationFrame(() => { g.style.opacity = ""; })); });
        api.update();
      };
      if (instant || !target) { if (target) api.setView(target); show(); return; }
      animate(target, () => {}, show, 700);
    }
    // the area in focus dropped: classes, nodes and edges of the area go, the view stays
    function dropFocus() {
      removeInterior(); Z.geo = null; Z.e = 0; drawMorph(); Z.folder = null; Z.marked = null; markOwnPoint();
    }
    // ------------------------------------------------------------ the change map ⇄ area (todo B107, user, 5 November 2026)
    // "Not white first, then large, then at once the full map of the area, but all in one smooth animation." While the
    // view changes, the inside is drawn from the start: its class
    // regions, edges and nodes are scaled about the centre of the area from about the size of the region (k0) to their
    // own size and cut at the outline of the moment (a clip path); they fade in over the pale background of the outline,
    // which itself fades in, so that the region changes from its colour on the map into the shades of the inside. The
    // edges to other areas fade in at the end. The points of the other areas stay pale on the map; for every neighbour
    // with a circle on the ring a copy of its point glides from its place on the map to that circle and turns into it.
    // Zooming out runs everything backwards. Names inside appear only after the change (CSS, class zoom-wechsel).
    let T = null;
    // FLY_BACK: zooming out waits for the copies gliding back before the view changes, so it keeps the shorter time
    const FLY_START = 0.9, FLY_AFTER = 700, FLY_BACK = 450;
    // the copies alone, after the change of the view (zoom in: arriving at their circles) or before it (zoom out: back to
    // their points); fly(now) gives their progress, the end when it reaches 1 (in) or 0 (out). Runs as Z.anim, so that the
    // wheel and the clicks wait for it.
    function glide(fly, done) {
      if (!T) { done(); return; }
      const step = (now) => {
        const f = fly(now);
        transFrame(Z.e, f);
        if (f > 0 && f < 1) { Z.anim = requestAnimationFrame(step); return; }
        Z.anim = null;
        done();
      };
      Z.anim = requestAnimationFrame(step);
    }
    function startTrans() {
      if (!C || !gZoom) { T = null; Z.trans = false; return; }
      // the inside keeps its size (it already has the shape of the region)
      const k0 = 1;
      svg.classList.add("zoom-wechsel");
      const defs = el("defs", {}, gZoom), clip = el("path", {}, el("clipPath", { id: "zoom-wechsel-clip" }, defs));
      const parts = [C.gSec, C.gIn, C.gN].filter(Boolean);
      if (C.gIn) C.gIn.removeAttribute("mask");
      parts.forEach((p) => p.setAttribute("clip-path", "url(#zoom-wechsel-clip)"));
      // the copies of the points of the neighbours (one per circle on the ring), drawn at the size of the circle and scaled
      const gFly = el("g", { class: "zoom-flug" }, gZoom), AL0 = window.AREA_LAYOUT, s = api.scale(), RK = RINGS.KR * s;
      const fly = (C.marks || []).map((m) => {
        const kreis = el("g", { class: "zkreis" }, gFly);
        el("circle", { r: RK.toFixed(3), fill: m.ou.F.color, class: "zkreis-form" }, kreis);
        if (AL0) el("g", { class: "symbol-mark" }, kreis).innerHTML = AL0.symbolMarkup(AL0.SYMBOL[m.ou.folder.folder], RK, m.ou.F.color);
        const f = m.ou.g && m.ou.g.querySelector(".form"), b = f && f.getBoundingClientRect();
        return { m, kreis, r0: b && b.width ? b.width / 2 : RINGS.KR };
      });
      // the symbols of the neighbouring regions (todo B118) start at the size of their points as well
      (C.nbs || []).forEach((n) => { const f = n.u.g && n.u.g.querySelector(".form"), b = f && f.getBoundingClientRect(); n.r0 = b && b.width ? b.width / 2 : RINGS.KR; });
      T = { k0, clip, defs, parts, gFly, fly, RK };
    }
    // e: the change of the view and of the outline (0 map, 1 area); f: the copies (0 at their points, 1 at their circles)
    function transFrame(e, f) {
      if (!T || !C) return;
      if (f == null) f = T.f == null ? e : T.f;
      T.f = f;
      const g = Z.geo, k = T.k0 + (1 - T.k0) * e, cx = g.c.x, cy = g.c.y;
      const tr = Math.abs(k - 1) < 1e-6 ? "" : `translate(${cx.toFixed(2)},${cy.toFixed(2)}) scale(${k.toFixed(5)}) translate(${(-cx).toFixed(2)},${(-cy).toFixed(2)})`;
      // the clip in the coordinates of the scaled parts: the outline of the moment, scaled back by 1 / k
      let d;
      d = state.organic === false && g.hexD ? g.hexD : g.outlineD;
      T.clip.setAttribute("d", d);
      const op = Math.min(1, 1.15 * e);
      T.parts.forEach((p) => { if (tr) p.setAttribute("transform", tr); else p.removeAttribute("transform"); p.style.opacity = op.toFixed(3); });
      const clamp = (x) => Math.max(0, Math.min(1, x));
      // the edges to other areas and the circles on the ring come with the copies
      if (C.gOut) C.gOut.style.opacity = (Math.min(clamp((e - 0.7) / 0.3), clamp((f - 0.5) / 0.5))).toFixed(3);
      if (C.gMarks) C.gMarks.style.opacity = clamp((f - 0.85) / 0.15).toFixed(3);
      // the copies: from the point on the map (radius as drawn there: the points keep about their size on the screen) to
      // the circle on the ring
      // (radius on the screen measured at the start: the points keep about their size on the screen while zoomed)
      const s = api.scale();
      T.fly.forEach(({ m, kreis, r0 }) => {
        const u = m.ou, r = (r0 * (1 - f) + RINGS.KR * f) * s, x = u.x + (m.x - u.x) * f, y = u.y + (m.y - u.y) * f;
        kreis.setAttribute("transform", `translate(${x.toFixed(2)},${y.toFixed(2)}) scale(${(r / T.RK).toFixed(4)})`);
      });
      nbFrame(e, f);
    }
    function endTrans() {
      svg.classList.remove("zoom-wechsel");
      Z.trans = false;
      if (!T) return;
      T.parts.forEach((p) => { p.removeAttribute("transform"); p.removeAttribute("clip-path"); p.style.opacity = ""; });
      if (C && C.gOut) C.gOut.style.opacity = "";
      if (C && C.gMarks) C.gMarks.style.opacity = "";
      nbEnd();
      T.gFly.remove(); T.defs.remove();
      T = null;
    }
    // The view after zooming out (user, 5 November 2026): the area just left stays as near the middle of the picture as
    // possible, the map is moved instead of jumping back to the whole view; at most a quarter of the width and of the
    // height of the map may stand outside the picture. A click on an empty place or on the title brings the whole map
    // back (recentre).
    function outView(g) {
      const f = api.fit(), cw = svg.clientWidth || 1, ch = svg.clientHeight || 1, s = Math.max(f.w / cw, f.h / ch), W = cw * s, H = ch * s;
      const EL = api.layoutE(), xs = EL.res.cells.map((c) => c.x * EL.scale), ys = EL.res.cells.map((c) => c.y * EL.scale);
      const mx0 = Math.min(...xs), mx1 = Math.max(...xs), my0 = Math.min(...ys), my1 = Math.max(...ys), MW = mx1 - mx0, MH = my1 - my0;
      const mcx = (mx0 + mx1) / 2, mcy = (my0 + my1) / 2, fcx = f.x + f.w / 2, fcy = f.y + f.h / 2;
      const lx = Math.max(0, (W - MW) / 2 + MW / 4), ly = Math.max(0, (H - MH) / 2 + MH / 4);
      const clamp = (v, l) => Math.max(-l, Math.min(l, v));
      // centre of the picture: the area, moved back towards the middle of the map as far as the limit asks
      const cx = mcx + clamp(g.c.x - mcx, lx), cy = mcy + clamp(g.c.y - mcy, ly);
      return { x: f.x + (cx - fcx), y: f.y + (cy - fcy), w: f.w, h: f.h };
    }
    function recentre() {
      if (Z.folder || Z.anim || !Z.shifted) return;
      Z.shifted = false;
      updateTitle();
      animate(api.fit(), () => {}, () => { svg.classList.remove("unterwegs", "zoom-unterwegs"); });
    }
    function zoomOut(user, instant, then) {
      Z.selClass = null; Z.selIsland = null;
      // the zoom into a theorem entered from the map (TH.origin without a focus): the view of the map again
      const origin = TH && TH.origin && !TH.origin.folder ? TH.origin : null;
      if (TH) finishTheorem(true);
      if (!Z.geo) { if (then) then(); return; }
      if (Z.anim) { cancelAnimationFrame(Z.anim); Z.anim = null; svg.classList.remove("unterwegs", "zoom-unterwegs"); }
      if (user) remember();
      dropFocus();
      svg.classList.remove("gezoomt", "zoom-blass", "zoom-baender-aus");
      if (origin && origin.view) api.setView(origin.view);
      updateTitle(); api.drawControls(); api.update();
      if (then) then();
    }
    function setInner(inner, user) {
      if (inner === Z.inner) return;
      if (user) remember();
      Z.inner = inner; Z.marked = null;
      if (Z.folder && !Z.anim) buildInterior();
      api.drawControls(); api.update();
    }

    // ------------------------------------------------------------ contents of the area
    // The contents of an area for "concepts", "theorems" or "both": the nodes of one view per folder
    // (concepts.html?theorems=all, see tests/make-area-interiors.js), so that the sectors and the places stay the same
    // when switching (user, 5 November 2026); theorems have ids "t.<id>"
    const viewCache = new Map();
    const isT = (id) => id.startsWith("t.");
    function interior(folder, inner) {
      const key = folder + "|" + inner;
      if (!viewCache.has(key)) {
        const I = INTER[folder];
        viewCache.set(key, I && { R: I.R, sectors: I.sectors, nodes: I.nodes.filter((n) => inner === "both" || (inner === "theorems") === isT(n[0])) });
      }
      return viewCache.get(key);
    }
    const edgeCache = new Map();
    // edges of the nodes inside: between two of them (inside) and to the areas of other nodes (outside: unit -> list)
    // Only the kinds of edges shown on the map (todo B107, user, 5 November 2026): an edge to another area counts only if
    // its kind is chosen under "Edges used in" of the map; neighbours without such an edge get no circle on the ring.
    // The minimum number "at least n edges" of the map does not count inside an area (user, 6 November 2026), so every
    // area with at least one edge of the kinds chosen gets a circle.
    const bandKey = () => [...state.kinds].sort().join(",") + "|" + state.alt;
    function mapSingles() {
      const set = new Set();
      G.edges.areas.forEach((e) => {
        const n = e.singles.length - (state.alt ? 0 : e.alt);
        if (state.kinds.has(e.kind) && n > 0) e.singles.forEach((s) => set.add(s));
      });
      return set;
    }
    function edgesOf(folder, inner) {
      const key = folder + "|" + inner + "|" + bandKey();
      if (edgeCache.has(key)) return edgeCache.get(key);
      const onMap = mapSingles();
      const I = interior(folder, inner), f = G.folders.find((x) => x.folder === folder);
      // a node by kind and prefixed id (a concept and a theorem may have the same id)
      const keyN = (id) => { const t = isT(id), raw = t ? id.slice(2) : id; return (t ? "t|" : "c|") + (raw.includes(":") ? raw : f.prefix + ":" + raw); };
      const idx = new Map(I.nodes.map((n, i) => [keyN(n[0]), i]));
      const kinds = inner === "concepts" ? ["def"] : inner === "theorems" ? ["proof"] : ["def", "proof", "stmt"], keyOf = (it) => it.type + "|" + it.f.prefix + ":" + it.id;
      const inside = [], outside = new Map(), seen = new Set();
      // kind of an edge as the radio buttons name it: def, proof, statement
      const kindOf = (s) => (s.kind === "stmt" ? "statement" : s.kind);
      G.singles.forEach((s) => {
        if (!kinds.includes(s.kind) || (s.alt && !state.alt)) return;
        const a = idx.get(keyOf(s.from)), b = idx.get(keyOf(s.to));
        if (a != null && b != null) { if (a !== b && !seen.has(a + ">" + b)) { seen.add(a + ">" + b); inside.push([a, b, kindOf(s)]); } return; }
        const i = a != null ? a : b;
        if (i == null) return;
        const other = a != null ? s.to : s.from, ou = other.au;
        if (!ou || ou.gray || !ou.folder || ou.folder.folder === folder || !onMap.has(s)) return;
        if (!outside.has(ou)) outside.set(ou, []);
        outside.get(ou).push({ node: i, other, out: a != null, kind: kindOf(s) });
      });
      const res = { inside, outside };
      edgeCache.set(key, res);
      return res;
    }
    // ------------------------------------------------------------ inside laid out like the map (layout B)
    // Since 5 November 2026 (user: layout B of the sketch skizzen/zoom-layouts.html taken over) the inside of an area is
    // laid out by the method of the map one level deeper: the MSC classes are regions with organic borders and white
    // gaps, the own nodes lie in them, placed by their edges; the logical depth is shown by the shade of the nodes. Since
    // the second step of 5 November 2026 (user) the regions are sized by the importance of their nodes (1 + √degree) and
    // the nodes lie freely in their regions (freeNodes in area-interior-layouts.js), not on a regular grid. The
    // layouts are computed in advance (tests/make-area-interiors-map.js → shared_scripts/area-interiors-map-shape.js), one per folder,
    // for "both"; concepts and theorems show only their nodes of it. Frame: the shape of the area on the map. Layout A (sectors and rings): inner layout
    // "levels".
    const MAPDATA = window.AREA_INTERIORS_MAP || {}, ZL = window.ZOOM_LAYOUTS;
    const FRAME_KEY = "shape";
    const areaOf = (folder) => (window.GRAPH_AREAS || []).find((a) => a.folder === folder);
    // the view of a folder (nodes with kind and depth, classes, edges; area-interior-layouts.js), in the order of
    // interior(folder, inner).nodes
    const viewsCache = new Map();
    function viewOf(folder, inner) {
      const key = folder + "|" + inner;
      if (!viewsCache.has(key)) {
        const a = areaOf(folder);
        viewsCache.set(key, ZL && a && INTER[folder] ? ZL.buildView(INTER[folder], window[a.concepts] || {}, window[a.theorems] || {}, inner) : null);
      }
      return viewsCache.get(key);
    }
    // the stored layout B of a folder for the frame of this page and the chosen layout (null if missing or made for other
    // nodes): "map" the layout by importance (shape), "even" the one with equal cells (shapeEven)
    function mapLayout(folder, layout) {
      const key = FRAME_KEY + ((layout || Z.layout) === "even" ? "Even" : "");
      const P0 = MAPDATA[folder] && MAPDATA[folder][key], I = INTER[folder];
      if (!P0 || !I || !ZL || P0.ids.length !== I.nodes.length || P0.ids.some((id, i) => id !== I.nodes[i][0])) return null;
      return P0;
    }
    const usesMap = (folder) => Z.layout !== "levels" && !!mapLayout(folder);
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
    // The class regions of a stored layout (organicShapes of area-cells.js, as on the map) in cell units times KQ, centred
    // on the frame; the largest radius fraction of their points relative to the frame (rhoMax, so that they can be pulled
    // a little inward and stay inside the outline); per class its cells, nearest to the centroid of the class first (places
    // for its name). Cached per folder and gap.
    const KQ = 20, regionsB = new Map();
    function classRegions(folder, P0, gapCells, organic) {
      const key = folder + "|" + Z.layout + "|" + gapCells.toFixed(2) + "|" + (organic ? "o" : "h");
      if (regionsB.has(key)) return regionsB.get(key);
      const res = ZL.unpack(P0);
      const F = res.frame, cF = pCentroid(F), Fc = F.map((p) => ({ x: p.x - cF.x, y: p.y - cF.y }));
      // organic borders (smoothed) or the raw edges of the hexagons, as on the map (switch "organic | hexagonal"). The grid
      // holds only the cells whose centres lie in the frame, so its border is a staircase of cell edges inside the outline
      // (user's report, 5 November 2026: white saw-tooth strip at "hexagonal"). The regions are therefore drawn on the grid
      // widened by a few rings of cells (each added cell takes the class most frequent among its neighbours) and cut at the
      // outline (clip path in buildMap); the stored cells and the places of the nodes stay as they are.
      const ext = extendCells(res, 16);
      const sh = window.AREA_CELLS.organicShapes(ext, KQ, gapCells * KQ, organic);
      // the corners of all cells and the nodes (independent of the gap and of the borders, so that switching them does not
      // move the nodes): the regions lie within them
      const rhoMax = rhoMaxOf(res, P0, cF, Fc);
      const anchors = P0.classes.map((c, ci) => {
        const cells = res.cells.filter((cell, i) => res.group[i] === ci);
        const mx = cells.reduce((s, q) => s + q.x, 0) / (cells.length || 1), my = cells.reduce((s, q) => s + q.y, 0) / (cells.length || 1);
        return cells.map((q) => ({ x: q.x, y: q.y, d: Math.hypot(q.x - mx, q.y - my) })).sort((a, b) => a.d - b.d).slice(0, 80);
      });
      const byClass = P0.classes.map((c, ci) => res.cells.filter((cell, i) => res.group[i] === ci).map((q) => ({ x: q.x, y: q.y })));
      // the edges of the stored cells (switch "show grid"), each once, in cell units
      const SQ = Math.sqrt(3), seen = new Set(), grid = [];
      res.cells.forEach((c) => {
        const pts = [...Array(6)].map((_, k) => { const a = Math.PI / 6 + (k * Math.PI) / 3; return [c.x + Math.cos(a) / SQ, c.y + Math.sin(a) / SQ]; });
        pts.forEach((p, k) => { const q = pts[(k + 1) % 6], key = Math.round((p[0] + q[0]) * 500) + "," + Math.round((p[1] + q[1]) * 500); if (!seen.has(key)) { seen.add(key); grid.push([p, q]); } });
      });
      const out = { res, d: sh.d, rhoMax, cF, Fc, anchors, byClass, grid, cellsAll: ext.cells.length };
      if (regionsB.size > 12) regionsB.clear();
      regionsB.set(key, out);
      return out;
    }
    // the grid of a stored layout widened by `rings` rings of cells (axial coordinates, the order of directions of
    // area-interior-layouts.js); an added cell takes the class most frequent among its neighbours (ties: lower index)
    const HEX_DIRS = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]];
    function extendCells(res, rings) {
      const cells = res.cells.map((c) => ({ q: c.q, r: c.r, x: c.x, y: c.y })), group = res.group.slice();
      const index = new Map(cells.map((c, i) => [c.q + "," + c.r, i]));
      for (let k = 0; k < rings; k++) {
        const add = new Map();
        cells.forEach((c, i) => HEX_DIRS.forEach(([dq, dr]) => {
          const q = c.q + dq, r = c.r + dr, key = q + "," + r;
          if (index.has(key)) return;
          let a = add.get(key);
          if (!a) add.set(key, (a = { q, r, votes: new Map() }));
          a.votes.set(group[i], (a.votes.get(group[i]) || 0) + 1);
        }));
        [...add.values()].sort((a, b) => a.r - b.r || a.q - b.q).forEach((a) => {
          const g = [...a.votes].sort((x, y) => y[1] - x[1] || x[0] - y[0])[0][0];
          index.set(a.q + "," + a.r, cells.length);
          cells.push({ q: a.q, r: a.r, x: a.q + a.r / 2, y: (Math.sqrt(3) / 2) * a.r });
          group.push(g);
        });
      }
      const nb = cells.map((c) => HEX_DIRS.map(([dq, dr]) => { const i = index.get(c.q + dq + "," + (c.r + dr)); return i === undefined ? -1 : i; }));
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
    // the drawn outline of the zoomed area as points: the smoothed outline of the area or, with "hexagonal", its outline
    // along the edges of the cells
    const outlinePts = (g) => (state.organic === false && g.hexPoly ? g.hexPoly : g.poly);
    const ptsD = (P, dig = 2) => "M" + P.map((p) => p.x.toFixed(dig) + "," + p.y.toFixed(dig)).join("L") + "Z";
    // The map from the frame of a stored layout (cell units) to the picture: to(x, y) and back inv(x, y). The stored frame is the outline of the
    // area moved to its centroid and scaled, so a similarity carries it onto today's outline; if today's outline differs
    // (another grouping of the map, or the map computed again), the layout is mapped radially into it (diskPt). A
    // contraction m about the centre of the frame keeps the regions inside the outline.
    function frameMap(g, P0, m) {
      const F = P0.frame.map(([x, y]) => ({ x, y })), cF = pCentroid(F);
      const pre = (x, y) => ({ x: cF.x + (x - cF.x) * m, y: cF.y + (y - cF.y) * m });
      // a contraction about the centroid would carry points of a shape that is not star-shaped across its outline; the
      // similarity therefore keeps m = 1 (the regions end at the outline as the cells do)
      m = 1;
      const P = g.poly, cP = pCentroid(P), s = Math.sqrt(Math.abs(pArea(P) / pArea(F))), unit = Math.sqrt(Math.abs(pArea(P)));
      const dev = Math.max(...F.map((p) => pEdgeDist(P, cP.x + (p.x - cF.x) * s, cP.y + (p.y - cF.y) * s))) / unit;
      if (dev <= 0.02) return {
        mode: "similar", k: s * m, dev,
        to: (x, y) => { const q = pre(x, y); return { x: cP.x + (q.x - cF.x) * s, y: cP.y + (q.y - cF.y) * s }; },
        inv: (x, y) => ({ x: cF.x + (x - cP.x) / s / m, y: cF.y + (y - cP.y) / s / m }),
      };
      const Fc = F.map((p) => ({ x: p.x - cF.x, y: p.y - cF.y }));
      return {
        mode: "radial", k: s * m, dev, inv: null,
        to: (x, y) => { const q = pre(x, y), dx = q.x - cF.x, dy = q.y - cF.y, phi = Math.atan2(dy, dx); return diskPt(g, Math.hypot(dx, dy) / (ZL.rayDist(Fc, phi) || 1) / KEEP_MARGIN, phi); },
        toFree: (x, y) => { const q = pre(x, y), dx = q.x - cF.x, dy = q.y - cF.y, phi = Math.atan2(dy, dx); return diskPt(g, Math.hypot(dx, dy) / (ZL.rayDist(Fc, phi) || 1) / KEEP_MARGIN, phi, true); },
      };
    }
    // shades of the classes as in layout A (lightness 40 … 80 dealt out alternately); the nodes by depth, light (depth 1)
    // to dark (largest depth), in the colour of the group of the area (as the sketch)
    // The name of an MSC class split into its code(s) and its title ("14A Foundations" -> code "14A", title "Foundations";
    // also lists and ranges such as "03C07, 03C13 …" or "05C05–05C60 …"); tip "Foundations (MSC 14A)" (user, 6 November
    // 2026: names without MSC codes, the code only in the tooltip). A name without a code stays as it is.
    // the classes inside an area are called subareas on the page (user, 7 November 2026: "Class -> Subarea"); the internal name
    // "Smaller classes" of the stored layouts is shown as "Smaller subareas"
    const subareaName = (n) => (n === "Smaller classes" ? "Smaller subareas" : n);
    function splitMsc(name) {
      const m = /^((?:\d{2}(?:[A-Z](?:\d{2})?)?)(?:\s*[,–-]\s*\d{2}(?:[A-Z](?:\d{2})?)?)*)\s+(\S[\s\S]*)$/.exec(name || "");
      if (!m || name.indexOf(String.fromCharCode(10)) >= 0) return { code: "", title: name, tip: name };
      return { code: m[1], title: m[2], tip: m[2] + " (MSC " + m[1] + ")" };
    }
    function classShades(base, k) {
      const half = Math.ceil(k / 2), levels = [...Array(k)].map((_, i) => (k === 1 ? 62 : 40 + (i * 40) / (k - 1)));
      return [...Array(k)].map((_, i) => { const L = levels[i % 2 ? half + (i - 1) / 2 : i / 2]; return { fill: hsl(base.h, Math.min(70, base.s), L), L }; });
    }
    const depthT = (d, maxD) => (maxD > 1 ? (d - 1) / (maxD - 1) : 0);
    const depthFill = (base, d, maxD) => hsl(base.h, Math.min(80, base.s + 5), 84 - 62 * depthT(d, maxD));
    const depthStroke = (base, d, maxD) => hsl(base.h, Math.min(80, base.s), Math.max(12, 45 - 33 * depthT(d, maxD)));
    // the choice of edges and kinds of nodes (radio buttons, user, 5 November 2026): only the drawing, not the layout
    const inSel = (sel, x) => sel === "all" || (sel !== "none" && sel.split(",").includes(x));
    // wording as on the map (user, 5 November 2026): "used in definitions", "used in statements", "used in proofs"
    const EDGE_KINDS = { concepts: [["def", "definitions"]], theorems: [["proof", "proofs"]], both: [["def", "definitions"], ["statement", "statements"], ["proof", "proofs"]] };
    const KIND_NAMES = { objekt: "classes of objects", eigenschaft: "properties", morphismus: "maps", konstruktion: "constructions", invariante: "invariants", einzelobjekt: "individual objects", relation: "relations", problem: "problems", theorem: "theorems", lemma: "lemmas", corollary: "corollaries", conjecture: "conjectures", axiom: "axioms" };
    // the kinds of nodes of the current view with their numbers, most frequent first
    function nodeKinds() {
      const V = Z.folder && viewOf(Z.folder, Z.inner);
      if (!V) return [];
      const count = new Map();
      V.nodes.forEach((n) => count.set(n.kind, (count.get(n.kind) || 0) + 1));
      return [...count.keys()].sort((x, y) => count.get(y) - count.get(x) || (x < y ? -1 : 1)).map((k) => [k, KIND_NAMES[k] || k, count.get(k)]);
    }
    // a choice that names kinds not present falls back to "all"
    const validSel = (sel, kinds) => sel === "all" || sel === "none" || sel.split(",").every((k) => kinds.some(([x]) => x === k));
    function checkChoice() {
      if (!validSel(Z.edges, EDGE_KINDS[Z.inner])) Z.edges = "none";
      if (!validSel(Z.kinds, nodeKinds())) Z.kinds = "all";
    }
    // The buttons "Show theorems", "Show concepts", "Show edges" (step S1, user, 7 November 2026; state.show of
    // area-graph.js, address &show=): the chips choose what is shown, the buttons whether it is shown. A button counts only
    // while a chip of its group is chosen (else it is greyed). The test switch "Show all nodes" shows the nodes chosen on
    // the map without the buttons.
    const groupChosen = (grp) => Z.kinds !== "none" && (Z.inner === grp || Z.inner === "both");
    const showGrp = (grp) => groupChosen(grp) && (state.show.has(grp) || (!Z.folder && !!Z.allNodes));
    const entitiesShown = () => showGrp("concepts") || showGrp("theorems");
    const edgeChosen = () => (Z.folder ? Z.edges !== "none" : state.kinds.size > 0);
    const edgesOn = () => state.show.has("edges") && edgeChosen();
    // edges inside (a, b given): only with "Show edges", between nodes shown; edges to other areas (b undefined): only with
    // "Show edges" while no entities are shown (user: "Wenn Entitäten sichtbar sind, Show Edges nur zwischen diesen. Nur
    // wenn keine Entitäten sichtbar sind, Edges zwischen Gebieten.")
    const edgeShown = (kind, a, b, out) => Z.allEdges ? inSel(Z.edges, kind) : Z.marked != null ? (inSel(Z.edges, kind) || Z.markAll) && markedEdge(kind, a, b, out) && !(kind === "proof" && proofOverride()) : inSel(Z.edges, kind) && edgesOn() &&
      (b === undefined ? false : !(C && C.hidden && (C.hidden[a] || (b != null && C.hidden[b])))) && inSelClass(a, b);
    // bands from the open area to its neighbours (S6, user, 7 November 2026: "Nur wenn keine Entitäten sichtbar sind, Edges
    // zwischen Gebieten"): with "Show edges", while no entities are shown, one band per neighbour and kind
    const bandsInArea = () => !ISLANDS && edgesOn() && !entitiesShown() && Z.marked == null && !Z.allEdges;
    // a selected sub-area (S3) keeps only the edges of its nodes
    // a node selected inside the area (S4): only its edges into it (click) or out of it (right click), of the kinds chosen,
    // whatever "Show edges" says; all others hidden. Test switch "Show all edges": every edge of the kinds chosen.
    const markedEdge = (kind, a, b, out) => {
      const m = Z.marked;
      if (b === undefined) return a === m && (Z.markDir === "out" ? !!out : !out);
      return Z.markDir === "out" ? a === m : b === m;
    };
    const inSelClass = (a, b) => Z.selClass == null || !C || !C.cls || C.cls[a] === Z.selClass || (b != null && C.cls[b] === Z.selClass);

    let C = null; // the contents drawn: centre, radius, scale, rotation, node positions, edges
    // shapes of the kinds of the data: shared_scripts/node-shapes.js (concepts polygons, theorems stars; user,
    // 6 November 2026); the shape names stored in the layouts (circle, triangle …) are no longer used
    function shape(g, kind, r, fill) {
      const e = el("path", { class: "form", fill, d: window.NODE_SHAPES.path(kind, r) }, g);
      if (window.NODE_SHAPES.outlined(kind) && fill && fill !== "#fff" && fill !== "none") {
        e.setAttribute("fill", "#fff"); e.style.stroke = fill; e.style.strokeWidth = window.NODE_SHAPES.rimWidth(r) + "px";
      }
      return e;
    }
    function buildInterior() {
      removeInterior();
      if (!Z.folder || !Z.geo || !api.isMap()) return;
      const I = interior(Z.folder, Z.inner);
      if (!I) return;
      const g0 = Z.geo;
      // at the view of the area: start again from its first view (the rings widen it afterwards as far as they need)
      const E = edgesOf(Z.folder, Z.inner);
      checkChoice();
      syncDepthLegend();
      if (usesMap(Z.folder)) buildMap(I, E); else buildLevels(I, E);
      const P = C.P;
      // the kinds of nodes not chosen are hidden with their edges (only the drawing; the layout stays)
      const V = viewOf(Z.folder, Z.inner);
      P.forEach((p, i) => { p.kind = V && V.nodes[i] ? V.nodes[i].kind : null; });
      C.hidden = hiddenNodes();
      C.gOut = el("g", { class: "zoom-aussen" }, gZoom);
      const gIn = el("g", { class: "zoom-innen" }, gZoom);
      C.gIn = gIn; C.gSec = gZoom.querySelector(".zoom-sektoren");
      C.lines = E.inside.map(([a, b, kind]) => {
        const A = P[a], B = P[b], dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy) || 1;
        const line = el("line", { x1: (A.x + (dx / d) * A.r).toFixed(2), y1: (A.y + (dy / d) * A.r).toFixed(2), x2: (B.x - (dx / d) * B.r).toFixed(2), y2: (B.y - (dy / d) * B.r).toFixed(2), class: "zoom-kante " + kind, style: "stroke:" + edgeColour(kind) }, gIn);
        if (!edgeShown(kind, a, b)) line.style.display = "none";
        return { a, b, kind, line };
      });
      // todo B117: the names of the classes in a layer of their own above the edges and below the nodes; the edges are
      // pale in the boxes of the names (a mask, set in labelInside)
      if (C.classNames && C.classNames.length) {
        C.gClassNames = el("g", { class: "zoom-klassennamen" }, gZoom);
        C.classNames.forEach((cn) => C.gClassNames.appendChild(cn.el));
        // the region of the mask covers the whole map (user, 7 November 2026: "Ich sehe keine Pfeile." – the white rectangle
        // was the visible part at the last placement of the names, so edges outside it, after a pan or zoom without a new
        // placement, were hidden)
        const mask = el("mask", { id: "zoom-namen-maske", maskUnits: "userSpaceOnUse", x: -1e5, y: -1e5, width: 2e5, height: 2e5 }, el("defs", {}, gZoom));
        C.nameMask = { mask, all: el("rect", { fill: "#fff" }, mask), g: el("g", {}, mask) };
      }
      const gN = el("g", { class: "zoom-knoten" }, gZoom);
      C.gN = gN;
      C.nodeEls = P.map((p, i) => {
        const g = el("g", { class: "zknoten", "data-id": p.n[0], "data-kind": p.kind || "", transform: `translate(${p.x.toFixed(2)},${p.y.toFixed(2)})` }, gN);
        const f = shape(g, p.kind, p.r, p.fill);
        if (p.stroke) f.style.stroke = p.stroke;
        if (C.hidden[i]) g.style.display = "none";
        const t = el("text", { class: "zname", "text-anchor": "middle" }, g);
        richText(t, p.n[6]);
        g.addEventListener("mouseenter", (ev) => {
          if (!C.imp) C.imp = importanceLevels();
          const ci = C.cls ? C.cls[i] : null, sec = ci != null && C.secs ? C.secs[ci] : null;
          api.tip.innerHTML = entityTip(p.n[6], Z.folder, sec ? sec.name : "", p.kind, C.imp[i]); api.tip.hidden = false; api.moveTip(ev);
        });
        g.addEventListener("mousemove", api.moveTip);
        g.addEventListener("mouseleave", () => { api.tip.hidden = true; });
        // a click selects the node with its edges into it (premises, concepts of the statement or definition), a right click
        // with its edges out of it (S4, user, 7 November 2026); a double click on a theorem opens the zoom into it
        const pick = (ev, dir) => {
          ev.stopPropagation();
          if (api.dragged() || (dir === "in" && ev.detail > 1)) return;
          api.tip.hidden = true;
          if (Z.marked === i && Z.markDir === dir) { noteDeselect(keyOfInside(i)); Z.marked = null; } else { Z.marked = i; Z.markDir = dir; }
          // no edge of the kinds chosen: all edges of the node, with a note (as on the map)
          const mine = Z.marked == null ? [] : C.lines.filter((l) => markedEdge(l.kind, l.a, l.b));
          Z.markAll = Z.marked != null && mine.length > 0 && !mine.some((l) => inSel(Z.edges, l.kind));
          if (Z.markAll) { api.tip.innerHTML = "<small>None of the kinds of edges chosen; all edges of this node are shown. Switch on their chip above to keep them.</small>"; api.tip.hidden = false; api.moveTip(ev); }
          if (Z.marked != null) openCard(keyOfInside(Z.marked), Z.markDir); else closeCard(true);
          applyChoice(); api.update();
        };
        g.addEventListener("click", (ev) => pick(ev, "in"));
        g.addEventListener("contextmenu", (ev) => { ev.preventDefault(); pick(ev, "out"); });
        // a double click on a theorem opens the zoom into it (7 November 2026)
        g.addEventListener("dblclick", (ev) => { ev.stopPropagation(); if (api.dragged() || !isT(p.n[0])) return; api.tip.hidden = true; const k = keyOfInside(i), pr = proofForDouble(k); if (Z.marked !== i) { Z.marked = i; Z.markDir = "in"; openCard(k, "in"); CARD.proof = pr; applyChoice(); } enterTheorem(k, pr); });
        return g;
      });
      C.gMarks = el("g", { class: "zoom-marken" }, gZoom);
      gZoom.addEventListener("click", (ev) => { ev.stopPropagation(); if (api.dragged() || ev.target.closest(".zmarke")) return; clearInner(); });
      if (Z.marked != null && C.hidden[Z.marked]) Z.marked = null;
      placeOutside();
      fitRings();
      placeNeighbours();
      markInside();
      // a sub-area chosen by a double click in the legend before the focus (classDouble): marked now
      if (Z.pendingClass != null) { const ci = Z.pendingClass; Z.pendingClass = null; setSelClass(ci); }
      // a node reached from the card in another area (goCard): marked now
      if (Z.pendingMark) { const k = Z.pendingMark; Z.pendingMark = null; const i = C.P.findIndex((_, j) => keyOfInside(j) === k); if (i >= 0) { Z.marked = i; Z.markDir = "in"; applyChoice(); } }
      // the numbers of the importance chips need the nodes drawn (todo B123)
      if (!theoremOpen()) syncNodeBoxes();
    }
    // degree of each node: its edges inside the area and to other areas (both directions), for the order of the names
    function degrees(P, E) {
      const deg = P.map(() => 0);
      E.inside.forEach(([a, b]) => { deg[a]++; deg[b]++; });
      E.outside.forEach((list) => list.forEach((e) => { deg[e.node]++; }));
      return deg;
    }
    // Layout B (map-like): the class regions with organic borders and white gaps in shades of the colour of the group,
    // their names, the nodes at the stored places, shaded by their logical depth in this view
    function buildMap(I, E) {
      const g0 = Z.geo, u = g0.u, P0 = mapLayout(Z.folder), V = viewOf(Z.folder, Z.inner);
      // gap between the classes: about 2 px on each side at the view of the area
      // gap between the classes from the slider "gap" of the map (0 … 40, default 20): gap / 10 px on each side at the view
      // of the area, so 2 px by default (user, 5 November 2026: the slider acts on the map and inside the area)
      const k0 = frameMap(g0, P0, 1).k, gapCells = Math.min(0.45, ((state.gap / 10) * api.scale()) / k0);
      const R = classRegions(Z.folder, P0, gapCells, state.organic !== false);
      const fm = frameMap(g0, P0, Math.min(1, 0.985 / (R.rhoMax || 1)));
      const base = hexHsl(u.F.color), shades = classShades(base, P0.classes.length);
      const sy = g0.B / I.R;
      const P = I.nodes.map((n, i) => {
        const vn = V.nodes[i], q = P0.positions[vn.bi];
        let p = fm.to(q[0], q[1]);
        // shape not star-shaped from its centre: a node beyond the outline goes to the nearest cell of its class inside it
        let movedIn = false;
        if (!g0.inside(p.x, p.y)) {
          let bd = Infinity;
          movedIn = true;
          const p0 = p;
          R.byClass[vn.cls].forEach((c) => { const m = fm.to(c.x, c.y), d = Math.hypot(m.x - p0.x, m.y - p0.y); if (d < bd && g0.inside(m.x, m.y)) { bd = d; p = m; } });
        }
        return { x: p.x, y: p.y, movedIn, r: Math.max(0.6, n[3] * sy), n, depth: vn.depth, fill: depthFill(base, vn.depth, V.maxDepth), stroke: depthStroke(base, vn.depth, V.maxDepth), fx: q[0], fy: q[1] };
      });
      // a class named by the list of its classes (the sector "Smaller classes" of the reference page) is called so here
      const secs = P0.classes.map((c, ci) => {
        const multi = c.name.includes("\n"), name = multi ? "Smaller classes" : c.name;
        const members = multi ? c.name.split("\n") : c.members.filter((x) => !/^Smaller classes|^Other classes/.test(x));
        return Object.assign({ name, members, a0: 0, a1: 0, fill: shades[ci].fill, count: V.nodes.filter((n) => n.cls === ci).length }, splitMsc(name));
      });
      C = { cx: g0.c.x, cy: g0.c.y, A: g0.A, B: g0.B, theta: 0, P, E, I, u, secs, deg: degrees(P, E), map: { fm, P0, maxDepth: V.maxDepth, base }, cls: V.nodes.map((n) => n.cls) };
      gZoom = el("g", { class: "zoom-ebene zoom-karte" }, svg);
      // borders and outlines of the classes in the colour of the group (user, 7 November 2026: "Ränder nicht schwarz, sondern
      // in der Grundfarbe der Gruppe")
      gZoom.style.setProperty("--gc", u.F.color);
      const gs = el("g", { class: "zoom-sektoren" }, gZoom);
      Object.assign(C.map, { gs, k0, s0: api.scale(), shades });
      drawClassRegions();
      C.cellCount = P0.qr.length;
      // names of the classes, placed with the names of the nodes (labelInside): first, at the place of the class that
      // covers the fewest points; long names on two lines
      // todo B117 (user, 6 November 2026): full opacity and a darker ink (lightness 16 %), a narrow halo in the colour of
      // the region as it appears (its shade at the opacity of the regions over the light ground)
      const ink = hsl(base.h, Math.min(60, base.s), 16);
      C.classNames = secs.map((sec, ci) => {
        const t = el("text", { class: "zklasse-name", fill: ink, stroke: `color-mix(in srgb, ${sec.fill} 50%, #fffdf8)`, "text-anchor": "middle" }, gs);
        // the short name: the code and the title up to a colon; longer than 38 characters cut at a word (the full name is
        // the tooltip of the region)
        // without the MSC code (user, 6 November 2026: the code only in the tooltip)
        let short = subareaName(sec.title.split(":")[0].trim());
        if (short.length > 38) short = short.slice(0, 37).replace(/[\s,;]+\S*$/, "") + " …";
        const words = short.split(" ");
        let lines = [short];
        if (short.length > 16 && words.length > 1) {
          let bestCut = 1, bestD = Infinity;
          for (let w = 1; w < words.length; w++) { const a = words.slice(0, w).join(" ").length, b = words.slice(w).join(" ").length, dd = Math.abs(a - b); if (dd < bestD) { bestD = dd; bestCut = w; } }
          lines = [words.slice(0, bestCut).join(" "), words.slice(bestCut).join(" ")];
        }
        lines.forEach((line, j) => { el("tspan", { dy: j ? "1.1em" : "0" }, t).textContent = line; });
        const cells = R.byClass[ci], cm = cells.reduce((a, q) => ({ x: a.x + q.x / cells.length, y: a.y + q.y / cells.length }), { x: 0, y: 0 });
        return { el: t, ci, lines: lines.length, anchors: R.anchors[ci].map((q) => fm.to(q.x, q.y)), centre: cells.length ? fm.to(cm.x, cm.y) : null };
      });
      legendB(V, base);
    }
    // The class regions of layout B with the gap and the borders of the toolbar and the grid of the inside, in a layer of
    // their own at the bottom of the sectors (todo B106: "gap", "organic | hexagonal" and "show grid" renew only this
    // layer; the nodes keep their places, since the map of the frame does not depend on the gap or the borders)
    function drawClassRegions() {
      const M = C && C.map, g0 = Z.geo;
      if (!M || !g0 || !M.gs) return;
      const NUM = /(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, fm = M.fm, secs = C.secs;
      const gapCells = Math.min(0.45, ((state.gap / 10) * M.s0) / M.k0);
      const R = classRegions(Z.folder, M.P0, gapCells, state.organic !== false);
      if (M.gRegions) M.gRegions.remove();
      const w = el("g", { class: "zoom-klassen-ebene" });
      M.gs.insertBefore(w, M.gs.firstChild);
      M.gRegions = w;
      // the regions reach the outline (the grid widened in classRegions, cut here at the outline, which is moved inward by
      // the gap between the classes); only the drawing, the nodes keep their places
      const toR = fm.toFree || fm.to, clipId = "zoom-klassen-clip";
      const clipD = ptsD(insetPoly(outlinePts(g0), gapCells * fm.k));
      M.clipD = clipD;
      el("path", { d: clipD }, el("clipPath", { id: clipId }, el("defs", {}, w)));
      const gR = el("g", { class: "zoom-klassen", "clip-path": `url(#${clipId})` }, w);
      M.regionPaths = [];
      R.d.forEach((d, ci) => {
        const path = M.regionPaths[ci] = el("path", { d: d.replace(NUM, (m, x, y) => { const q = toR(+x / KQ, +y / KQ); return q.x.toFixed(2) + "," + q.y.toFixed(2); }), fill: M.shades[ci].fill, "fill-rule": "evenodd", class: "zoom-sektor zoom-klasse" }, gR);
        // a sub-area (class) like an area on the map (S2, S3): hovering lights its outline, the tooltip names it with its
        // MSC class and numbers; a click selects it, a double click zooms until it fills the picture
        path.addEventListener("mouseenter", (ev) => { if (Z.anim) return; Z.hoverClass = ci; classOutlines(); api.tip.innerHTML = classTip(ci); api.tip.hidden = false; api.moveTip(ev); });
        path.addEventListener("mousemove", api.moveTip);
        path.addEventListener("mouseleave", () => { Z.hoverClass = null; classOutlines(); api.tip.hidden = true; });
        // a click selects the class and pans it into the middle of the free picture (0.5 s, the scale stays; user, 7 November
        // 2026: "Schwenk soll Teilgebiet in den Mittelpunkt bringen")
        path.addEventListener("click", (ev) => { ev.stopPropagation(); if (api.dragged() || Z.anim) return; setSelClass(ci); revealSoon(classBox(path)); });
        // (the pan of the click before is replaced by the zoom; animate cancels a running animation)
        path.addEventListener("dblclick", (ev) => { ev.stopPropagation(); if (api.dragged()) return; classDouble(Z.folder, ci); });
      });
      classOutlines();
      // switch "show grid": the cells of the inside as thin lines (an own, finer grid, not a division of the cells of the map)
      if (state.grid) el("path", { class: "zell-gitter", d: R.grid.map(([p, q]) => { const a = toR(p[0], p[1]), b = toR(q[0], q[1]); return "M" + a.x.toFixed(2) + "," + a.y.toFixed(2) + "L" + b.x.toFixed(2) + "," + b.y.toFixed(2); }).join("") }, gR);
    }
    // tooltip of a sub-area: its name, the MSC class (or the classes of "Smaller classes"), small the numbers of its concepts
    // and theorems (of the view of both, whatever the chips show)
    function classTip(ci) {
      const sec = C.secs[ci], V = viewOf(Z.folder, "both"), I = interior(Z.folder, "both");
      let c = 0, t = 0;
      if (V && I) V.nodes.forEach((n, i) => { if (n.cls === ci) { if (isT(I.nodes[i][0])) t++; else c++; } });
      const small = sec.name === "Smaller classes";
      const msc = small ? esc(sec.members.join("; ")) : sec.code ? "MSC " + esc(sec.code) : "";
      return `<b>${esc(small ? subareaName(sec.name) : sec.title)}</b>${msc ? "<br>" + msc : ""}<br><small>${num(c)} concept${c === 1 ? "" : "s"}, ${num(t)} theorem${t === 1 ? "" : "s"}</small>` + proofAreaTipLine(Z.folder);
    }
    // the selected sub-area (S3): outline lit; with "Show edges" only the edges of its nodes
    function setSelClass(ci) {
      Z.selClass = ci;
      classOutlines();
      applyChoice();
      api.update();
    }
    // The lit outline of a class (hovered or selected) as a closed line (user, 7 November 2026: "Grenze des Teilgebietes …
    // vollständig ziehen"): inside along the fine border of its cells, cut where the regions are cut; where the class meets
    // the border of the area along that border (the outline of the area, cut to the class). The strokes are cut in half by
    // the clips, hence twice as wide.
    function classOutlines() {
      const M = C && C.map;
      if (!M || !M.gRegions || !M.regionPaths) return;
      if (M.gHi) M.gHi.remove();
      M.gHi = el("g", { class: "klassen-umrisse" }, M.gRegions);
      [[Z.selClass, "gewaehlt"], [Z.hoverClass, "zeige"]].forEach(([ci, cls]) => {
        if (ci == null || !M.regionPaths[ci]) return;
        const d = M.regionPaths[ci].getAttribute("d"), id = "klasse-clip-" + cls;
        el("path", { d, "clip-rule": "evenodd" }, el("clipPath", { id }, el("defs", {}, M.gHi)));
        el("path", { d, class: "klasse-umriss " + cls, "clip-path": "url(#zoom-klassen-clip)" }, M.gHi);
        if (M.clipD) el("path", { d: M.clipD, class: "klasse-umriss " + cls, "clip-path": `url(#${id})` }, M.gHi);
      });
    }
    // zoom until the sub-area fills the picture (animated; no map of its own)
    function zoomToClass(path) {
      const b = path.getBBox(), v = api.getView(), asp = v.w / v.h, tv = Z.geo.tv;
      let w = Math.max(b.width, b.height * asp) * 1.12;
      w = Math.min(tv.w, Math.max(tv.w / MAXZOOM, w));
      const h = w / asp, cx = b.x + b.width / 2, cy = b.y + b.height / 2;
      animate({ x: cx - w / 2, y: cy - h / 2, w, h }, () => {}, () => {}, 700);
    }
    // Layout A (levels): the layout of the reference page in sectors and rings, turned so that the edges to other areas are
    // short
    function buildLevels(I, E) {
      // the layout of the reference page (a disk of radius I.R) mapped radially into the shape of the area: turned first,
      // then each node at its radius fraction of the outline in its direction (diskPt)
      const g0 = Z.geo, u = g0.u, cx = g0.c.x, cy = g0.c.y, sy = g0.B / I.R;
      const place = (x, y, t) => { const ct = Math.cos(t), st = Math.sin(t), xr = x * ct - y * st, yr = x * st + y * ct; return diskPt(g0, Math.hypot(xr, yr) / I.R, Math.atan2(yr, xr)); };
      // the turn makes the edges to other areas short: weighted sum of the angles between each own node (seen from the
      // centre, after stretching) and the direction of the other area, the weight growing with the distance of the node
      // from the centre (5° steps)
      let theta = 0, best = Infinity;
      for (let step = 0; step < 72; step++) {
        const t = (step * TAU) / 72;
        let cost = 0;
        E.outside.forEach((list, ou) => {
          const q = { x: ou.x, y: ou.y }, phi = Math.atan2(q.y - cy, q.x - cx);
          list.forEach((e) => { const n = I.nodes[e.node], rho = Math.hypot(n[1], n[2]) / I.R, p = place(n[1], n[2], t); cost += rho * angDist(Math.atan2(p.y - cy, p.x - cx), phi); });
        });
        if (cost < best - 1e-9) { best = cost; theta = t; }
      }
      // Sectors (MSC classes) in shades of the colour of the group of the area, as on the map (user, 5 November 2026):
      // lightness levels from dark to light dealt out alternately (0, k/2, 1, k/2 + 1, …), so that neighbouring sectors
      // differ clearly. The angles of each sector are read from its path in the reference page.
      const secs = I.sectors.map(([d, , name]) => {
        const nums = d.match(/-?\d+(?:\.\d+)?/g).map(Number);
        // M p0 L p1 A rx ry rot large sweep p2 L p3 A …: p0, p3 inner, p1, p2 outer
        const p0 = [nums[0], nums[1]], p1 = [nums[2], nums[3]], p3 = [nums[11], nums[12]];
        return { name, a0: Math.atan2(p0[1], p0[0]), a1: Math.atan2(p3[1], p3[0]), rin: Math.hypot(...p0) / I.R, rout: Math.hypot(...p1) / I.R };
      });
      const base = hexHsl(u.F.color), k = secs.length, half = Math.ceil(k / 2);
      const levels = secs.map((_, i) => (k === 1 ? 62 : 40 + (i * 40) / (k - 1)));
      secs.forEach((sec, i) => {
        const L = levels[i % 2 ? half + (i - 1) / 2 : i / 2];
        sec.fill = hsl(base.h, Math.min(70, base.s), L);
        sec.node = hsl(base.h, Math.min(85, base.s + 10), Math.max(22, L - 16));
      });
      // the sector of a node by its angle in the reference page (between two sectors: the nearer one)
      const sectorOf = (x, y) => {
        if (Math.hypot(x, y) < 1e-6 || !secs.length) return null;
        const a = Math.atan2(y, x);
        let bestS = null, bestD = Infinity;
        secs.forEach((sec) => {
          const w = ((sec.a1 - sec.a0) % TAU + TAU) % TAU, rel = ((a - sec.a0) % TAU + TAU) % TAU;
          const d = rel <= w ? 0 : Math.min(rel - w, TAU - rel);
          if (d < bestD) { bestD = d; bestS = sec; }
        });
        return bestS;
      };
      g0.moved = 0;
      const P = I.nodes.map((n) => { const q = place(n[1], n[2], theta), sec = sectorOf(n[1], n[2]); return { x: q.x, y: q.y, r: Math.max(0.6, n[3] * sy), n, fill: sec ? sec.node : u.F.color }; });
      C = { cx, cy, A: g0.A, B: g0.B, theta, P, E, I, u, secs };
      gZoom = el("g", { class: "zoom-ebene" }, svg);
      // organic borders between the sectors: each border bends a little to one side and back (a soft wave that vanishes
      // at both ends), its phase fixed by its angle; the outer edge follows the outline
      const gs = el("g", { class: "zoom-sektoren" }, gZoom);
      const border = (a, inward) => {
        const pts = [], ph = g0.ph[0] + 7.3 * a;
        for (let j = 0; j <= 12; j++) {
          const v = j / 12, sec = 0.026 * Math.sin(Math.PI * v) * (0.6 + 0.4 * Math.sin(2 * Math.PI * 1.3 * v + ph));
          pts.push([v, a + sec]);
        }
        return inward ? pts.reverse() : pts;
      };
      secs.forEach((sec) => {
        const b0 = sec.a0 + theta, w = ((sec.a1 - sec.a0) % TAU + TAU) % TAU, b1 = b0 + w, r0 = sec.rin, pts = [];
        const at = (rho, b) => diskPt(g0, rho, b);
        border(b0, false).forEach(([v, b]) => pts.push(at(r0 + (1 - r0) * v, b)));
        const steps = Math.max(2, Math.ceil(w / 0.03));
        for (let j = 1; j < steps; j++) pts.push(at(1, b0 + (w * j) / steps));
        border(b1, true).forEach(([v, b]) => pts.push(at(r0 + (1 - r0) * v, b)));
        for (let j = steps - 1; j > 0; j--) pts.push(at(r0, b0 + (w * j) / steps));
        const path = el("path", { d: "M" + pts.map((q) => q.x.toFixed(2) + "," + q.y.toFixed(2)).join("L") + "Z", fill: sec.fill, class: "zoom-sektor" }, gs);
        el("title", {}, path).textContent = splitMsc(sec.name).tip;
      });
      C.deg = degrees(P, E);
    }
    // markers for the arrow heads inside the area, one per kind of edge, in the colour of the kind
    function ensureArrows() {
      if (!gZoom || gZoom.querySelector("defs.zk-pfeile")) return;
      const defs = el("defs", { class: "zk-pfeile" }, gZoom), s = api.scale();
      [["def", "def"], ["statement", "stmt"], ["proof", "proof"]].forEach(([k, kk]) => {
        const m = el("marker", { id: "zk-pfeil-" + k, viewBox: "0 0 10 10", refX: 9, refY: 5, markerUnits: "userSpaceOnUse", markerWidth: (9 * s).toFixed(3), markerHeight: (9 * s).toFixed(3), orient: "auto" }, defs);
        el("path", { d: "M0,0L10,5L0,10Z", fill: edgeColour(kk) }, m);
      });
    }
    function markInside() {
      if (!C || !gZoom) return;
      const m = Z.marked, near = new Set(m == null ? [] : [m]);
      // neighbours by the edges drawn (the choice of edges and kinds of nodes hides some)
      if (m != null) C.lines.forEach((l) => { if (l.line.style.display === "none") return; if (l.a === m) near.add(l.b); if (l.b === m) near.add(l.a); });
      gZoom.classList.toggle("fokus", m != null);
      C.nodeEls.forEach((g, i) => { g.classList.toggle("zhell", near.has(i)); g.classList.toggle("zwahl", i === m); });
      C.lines.forEach((l) => {
        const on = m != null && (l.a === m || l.b === m);
        l.line.classList.toggle("zhell", on);
        // arrow heads (from the used to the using node) only for the edges of a marked node
        if (on) { ensureArrows(); l.line.setAttribute("marker-end", `url(#zk-pfeil-${l.kind})`); } else l.line.removeAttribute("marker-end");
      });
      (C.outLines || []).forEach((l) => l.el.classList.toggle("zhell", m != null && l.node === m));
      labelInside();
      syncProofUI();
    }

    // ------------------------------------------------------------ names inside
    // Names by zoom level, as on the maps and on the map of the areas (user, 5 November 2026): constant size on the screen;
    // the nodes with most edges (in both directions, also to other areas) are named first, a marked node and its
    // neighbours before all; a name is placed below, above, right or left of its point where it overlaps no name, no
    // point and no name of a mark; otherwise it is hidden. Again at every change of the view; the points always stay.
    // the nodes not drawn: their kind is not chosen, or their level of importance (todo B123: filter by importance, only the
    // drawing; "all" or levels separated by commas)
    function hiddenNodes() {
      if (!C) return [];
      if (!C.imp) C.imp = importanceLevels();
      const I = interior(Z.folder, Z.inner), sc = showGrp("concepts"), st = showGrp("theorems");
      const part = new Set();
      if (Z.marked != null && C.lines) C.lines.forEach((l) => { if ((inSel(Z.edges, l.kind) || Z.markAll) && markedEdge(l.kind, l.a, l.b)) part.add(Z.markDir === "out" ? l.b : l.a); });
      if (Z.marked != null) part.add(Z.marked);
      const po = proofOverride();
      if (po) C.P.forEach((_, j) => { if (po.has(keyOfInside(j))) part.add(j); });
      return C.P.map((p, i) => !part.has(i) && (!inSel(Z.kinds, p.kind) || !inSel(Z.imp, String(C.imp[i])) || !(I && I.nodes[i] && isT(I.nodes[i][0]) ? st : sc)));
    }
    // Importance of the nodes inside (todo B120 and B121, user, 6 November 2026): theorems and concepts by their field
    // importance (1 … 5, read from the data at run time, so that the stored layouts need not be computed again). Only a
    // node without the field gets a level from its degree, mapped by rank onto the same scale with the distribution of the
    // theorems (21, 50, 23, 4.6, 0.9 %); equal degrees get the same level (their mean rank)
    const IMP_FACTOR = [0.7, 1, 1.4, 2, 2.8], IMP_CUM = [0.21, 0.71, 0.94, 0.986, 1];
    // a concept of the inside by its id (own, or with the prefix of its home folder)
    const conceptMaps = new Map();
    function conceptOf(id) {
      const m = /^([a-z]+):(.+)$/.exec(id), areas = window.GRAPH_AREAS || [];
      const a = m ? areas.find((x) => x.prefix === m[1]) : areas.find((x) => x.folder === Z.folder);
      if (!a) return null;
      if (!conceptMaps.has(a.folder)) { const d = window[a.concepts]; conceptMaps.set(a.folder, new Map(((d && d.concepts) || []).map((c) => [c.id, c]))); }
      return conceptMaps.get(a.folder).get(m && areas.some((x) => x.prefix === m[1]) ? m[2] : id) || null;
    }
    function importanceLevels() {
      const out = C.P.map(() => 0), concepts = [], D0 = TZ && TZ.data();
      C.P.forEach((p, i) => {
        const id = p.n[0];
        if (isT(id) && D0) { const t = D0.get(D0.resolve(id.slice(2), Z.folder)); if (t && t.importance >= 1 && t.importance <= 5) { out[i] = t.importance; return; } }
        if (!isT(id)) { const c = conceptOf(id); if (c && c.importance >= 1 && c.importance <= 5) { out[i] = c.importance; return; } }
        concepts.push(i);
      });
      const n = concepts.length;
      concepts.forEach((i) => {
        const d = C.deg[i] || 0, below = concepts.filter((j) => (C.deg[j] || 0) < d).length, same = concepts.filter((j) => (C.deg[j] || 0) === d).length;
        const q = (below + same / 2) / (n || 1);
        out[i] = 1 + Math.max(0, IMP_CUM.findIndex((c) => q <= c));
      });
      return out;
    }
    function labelInside() {
      if (!C || !gZoom) return;
      const s = api.scale(), fs = 11 * s, taken = [], V = visible();
      const lit = (i) => C.nodeEls[i].classList.contains("zhell"), hid = (i) => !!(C.hidden && C.hidden[i]);
      // todo B120: the importance (1 … 5) of every node; names of more important nodes first, within a level by degree
      if (!C.imp) C.imp = importanceLevels();
      const order = C.P.map((p, i) => i).filter((i) => !hid(i)).sort((a, b) => lit(b) - lit(a) || C.imp[b] - C.imp[a] || C.deg[b] - C.deg[a] || C.P[b].r - C.P[a].r || a - b);
      // the points grow less than the view: radius × f^-0.75 at the zoom factor f (1 … 6), so that they stay points
      // times the factor of the slider "node size" (user, 5 November 2026; only the drawing)
      // constant size on the screen at every zoom (user, 7 November 2026): kz turns pixels into graph units
      const kz = s * Z.nodeSize;
      // switch "size by importance" (user, 5 November 2026): see below. Only the drawing.
      if (C.kz !== kz || C.byImp !== Z.byImp) {
        C.kz = kz; C.byImp = Z.byImp;
        // off: all nodes with one radius, the median of the stored radii (user, 5 November 2026); on (todo B120, user,
        // 6 November 2026): the radius by the importance 1 … 5, r = r_med · 0.7, 1, 1.4, 2, 2.8 (clearly visible steps);
        // p.m is the factor on the stored radius p.r
        // p.m: the radius on the screen (NODE_SHAPES.radius by importance, or the middle level) over the stored radius p.r
        C.P.forEach((p, i) => { p.m = window.NODE_SHAPES.radius(Z.byImp ? C.imp[i] : 3) / (p.r || 1); });
        C.nodeEls.forEach((g, i) => { const sh = g.querySelector(".form"), k = kz * C.P[i].m; if (sh) sh.setAttribute("transform", k === 1 ? "" : `scale(${k.toFixed(4)})`); });
        C.lines.forEach((l) => {
          const A = C.P[l.a], B = C.P[l.b], dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy) || 1;
          l.line.setAttribute("x1", (A.x + (dx / d) * A.r * kz * A.m).toFixed(2)); l.line.setAttribute("y1", (A.y + (dy / d) * A.r * kz * A.m).toFixed(2));
          l.line.setAttribute("x2", (B.x - (dx / d) * B.r * kz * B.m).toFixed(2)); l.line.setAttribute("y2", (B.y - (dy / d) * B.r * kz * B.m).toFixed(2));
        });
      }
      const rr = (p) => p.r * kz * (p.m || 1);
      const pts = C.P.map((p, i) => ({ i, x0: p.x - rr(p), x1: p.x + rr(p), y0: p.y - rr(p), y1: p.y + rr(p) })).filter((q) => !hid(q.i));
      // the names and circles of the marks are obstacles as well (their screen boxes in graph units)
      const inv = svg.getScreenCTM().inverse(), toG = (x, y) => { const q = svg.createSVGPoint(); q.x = x; q.y = y; return q.matrixTransform(inv); };
      const boxOf = (e) => { const b = e.getBoundingClientRect(), a = toG(b.left, b.top), c = toG(b.right, b.bottom); return { x0: a.x, y0: a.y, x1: c.x, y1: c.y }; };
      const fixed = [...gZoom.querySelectorAll(".zmarke-name, .zkreis")].map(boxOf);
      const meets = (r, t) => r.x0 < t.x1 && t.x0 < r.x1 && r.y0 < t.y1 && t.y0 < r.y1;
      const free = (r, i) => !taken.some((t) => meets(r, t)) && !fixed.some((t) => meets(r, t)) && !pts.some((t) => t.i !== i && meets(r, t));
      // Names of the classes (layout B), before the names of the nodes: constant size on the screen (13.5 px). Todo B117
      // (user, 6 November 2026): every place of the class (its cells nearest to its centroid) inside the visible part whose
      // box meets no other name is scored, and the best taken: points covered (3 each), edges crossed (1 each), samples of a
      // margin around the box outside the own region (2 each), distance from the centroid (1 per 40 px); a box that does not
      // lie wholly in its own region costs 50 per sample outside (taken only if there is no other place). Hidden if there
      // is no place at all. Then the edges are pale in the boxes of the names shown (mask).
      // switch "Labels": without the names of the areas (here the classes) and of the nodes, they need no room
      const noAreaNames = svg.classList.contains("ohne-klassennamen"), noNodeNames = svg.classList.contains("ohne-knotennamen");
      const segs = C.lines.filter((l) => l.line.style.display !== "none").map((l) => [+l.line.getAttribute("x1"), +l.line.getAttribute("y1"), +l.line.getAttribute("x2"), +l.line.getAttribute("y2")]);
      // does the segment meet the box (Liang–Barsky)
      const crosses = ([x1, y1, x2, y2], r) => {
        let t0 = 0, t1 = 1;
        const dx = x2 - x1, dy = y2 - y1;
        for (const [pp, qq] of [[-dx, x1 - r.x0], [dx, r.x1 - x1], [-dy, y1 - r.y0], [dy, r.y1 - y1]]) {
          if (pp === 0) { if (qq < 0) return false; continue; }
          const u = qq / pp;
          if (pp < 0) { if (u > t1) return false; if (u > t0) t0 = u; } else { if (u < t0) return false; if (u < t1) t1 = u; }
        }
        return true;
      };
      const regionPaths = (C.map && C.map.regionPaths) || [], pt = svg.createSVGPoint();
      const inRegion = (ci, x, y) => { const path = regionPaths[ci]; if (!path || !path.isPointInFill) return true; pt.x = x; pt.y = y; return path.isPointInFill(pt); };
      const shownNames = [];
      (C.classNames || []).forEach((cn) => {
        const t = cn.el, cfs = 13.5 * s;
        if (noAreaNames) { t.style.visibility = "hidden"; return; }
        t.style.fontSize = cfs.toFixed(4) + "px";
        t.style.strokeWidth = (3 * s).toFixed(4) + "px";
        let pick = null;
        for (const q of cn.anchors) {
          if (q.x < V.x || q.x > V.x + V.w || q.y < V.y || q.y > V.y + V.h) continue;
          const y = q.y - ((cn.lines - 1) * 0.55 - 0.35) * cfs;
          t.setAttribute("x", q.x.toFixed(3)); t.setAttribute("y", y.toFixed(3));
          [...t.children].forEach((ts) => ts.setAttribute("x", q.x.toFixed(3)));
          const bb = t.getBBox(), r = { x0: bb.x - s, x1: bb.x + bb.width + s, y0: bb.y, y1: bb.y + bb.height };
          if (r.x0 < V.x || r.x1 > V.x + V.w || r.y0 < V.y || r.y1 > V.y + V.h || taken.some((o) => meets(r, o)) || fixed.some((o) => meets(r, o))) continue;
          let score = 3 * pts.filter((o) => meets(r, o)).length + segs.filter((g) => crosses(g, r)).length;
          // the box itself in its region (corners, middles of the sides, centre), and a margin of 6 px around it
          const xs = [r.x0, (r.x0 + r.x1) / 2, r.x1], ys = [r.y0, (r.y0 + r.y1) / 2, r.y1], m = 6 * s;
          xs.forEach((x) => ys.forEach((yy) => { if (!inRegion(cn.ci, x, yy)) score += 50; }));
          [r.x0 - m, (r.x0 + r.x1) / 2, r.x1 + m].forEach((x) => [r.y0 - m, (r.y0 + r.y1) / 2, r.y1 + m].forEach((yy) => { if (!inRegion(cn.ci, x, yy)) score += 2; }));
          if (cn.centre) score += Math.hypot(q.x - cn.centre.x, q.y - cn.centre.y) / (40 * s);
          if (!pick || score < pick.score) pick = { q, y, r, score };
        }
        t.style.visibility = pick ? "" : "hidden";
        if (!pick) return;
        t.setAttribute("x", pick.q.x.toFixed(3)); t.setAttribute("y", pick.y.toFixed(3));
        [...t.children].forEach((ts) => ts.setAttribute("x", pick.q.x.toFixed(3)));
        taken.push(pick.r);
        shownNames.push(pick.r);
      });
      // the edges inside pale in the boxes of the names shown (black in the mask: 25 % of the edge stays)
      if (C.nameMask && C.gIn && !Z.trans) {
        const M2 = C.nameMask;
        Object.entries({ x: -1e5, y: -1e5, width: 2e5, height: 2e5 }).forEach(([k, v]) => M2.all.setAttribute(k, String(v)));
        M2.g.innerHTML = "";
        shownNames.forEach((r) => el("rect", { x: (r.x0 - 2 * s).toFixed(2), y: (r.y0 - s).toFixed(2), width: (r.x1 - r.x0 + 4 * s).toFixed(2), height: (r.y1 - r.y0 + 2 * s).toFixed(2), rx: (3 * s).toFixed(2), fill: "#404040" }, M2.g));
        C.gIn.setAttribute("mask", "url(#zoom-namen-maske)");
      }
      order.forEach((i) => {
        const p = C.P[i], t = C.nodeEls[i].querySelector("text"), name = p.n[6];
        const shown = name.length > 26 ? name.slice(0, 25).replace(/[\s,;:]+\S*$/, "") + " …" : name;
        if (t.textContent !== shown) t.textContent = shown;
        t.style.fontSize = fs.toFixed(4) + "px";
        t.style.strokeWidth = (3 * s).toFixed(4) + "px";
        // outside the visible part: hidden (no room needed)
        if (noNodeNames || p.x < V.x || p.x > V.x + V.w || p.y < V.y || p.y > V.y + V.h) { t.style.visibility = "hidden"; return; }
        // the measured width of the name (graph units; the group of the node is only moved, not scaled)
        const w = (t.getComputedTextLength() || shown.length * fs * 0.55) + s, g = 2 * s;
        const places = [
          { anchor: "middle", x: 0, y: rr(p) + fs * 1.0, r: { x0: p.x - w / 2, x1: p.x + w / 2, y0: p.y + rr(p) + g * 0.5, y1: p.y + rr(p) + fs * 1.25 } },
          { anchor: "middle", x: 0, y: -rr(p) - fs * 0.3, r: { x0: p.x - w / 2, x1: p.x + w / 2, y0: p.y - rr(p) - fs * 1.2, y1: p.y - rr(p) - g * 0.5 } },
          { anchor: "start", x: rr(p) + g, y: fs * 0.35, r: { x0: p.x + rr(p) + g, x1: p.x + rr(p) + g + w, y0: p.y - fs * 0.6, y1: p.y + fs * 0.55 } },
          { anchor: "end", x: -rr(p) - g, y: fs * 0.35, r: { x0: p.x - rr(p) - g - w, x1: p.x - rr(p) - g, y0: p.y - fs * 0.6, y1: p.y + fs * 0.55 } },
        ];
        // each place is tried with the real box of the text there (getBBox in the coordinates of the node)
        const pad = s;
        const boxAt = (q) => {
          t.setAttribute("x", q.x.toFixed(3)); t.setAttribute("y", q.y.toFixed(3)); t.setAttribute("text-anchor", q.anchor);
          const bb = t.getBBox();
          return { x0: p.x + bb.x - pad, x1: p.x + bb.x + bb.width + pad, y0: p.y + bb.y, y1: p.y + bb.y + bb.height };
        };
        let pick = null;
        for (const q of places) { const r = boxAt(q); if (free(r, i)) { pick = { ...q, r }; break; } }
        if (!pick && C.nodeEls[i].classList.contains("zwahl")) pick = { ...places[0], r: boxAt(places[0]) };
        t.style.visibility = pick ? "" : "hidden";
        if (!pick) return;
        t.setAttribute("x", pick.x.toFixed(3)); t.setAttribute("y", pick.y.toFixed(3)); t.setAttribute("text-anchor", pick.anchor);
        taken.push(pick.r);
      });
    }

    // ------------------------------------------------------------ edges to other areas: to their point or to a mark
    // the part of the picture that is visible (the view box widened to the shape of the picture)
    function visible() {
      const v = api.getView(), s = api.scale(), w = (svg.clientWidth || 1) * s, h = (svg.clientHeight || 1) * s;
      return { x: v.x + v.w / 2 - w / 2, y: v.y + v.h / 2 - h / 2, w, h, s };
    }
    // sizes of the marks on the rings in screen pixels: radius of a circle, size of the names, gap between the outline and
    // the first ring, distance of the rings
    // Islands (user, 6 November 2026: "Elliptische Gebietskarte von Meer umgeben, die anderen Gebiete erscheinen als
    // Inseln. Als kleine aus Mini-Hexagonen zusammengesetzte Gebiete mit dem Symbol in der Mitte. Smooth glättet die
    // Küstenlinie der Inseln."): every other area (not only those with edges) is a small copy of its region on the map,
    // made of its hexagonal cells, in the sea around the area; the map underneath is hidden, the sea shows. IR is the
    // radius of an island on the screen. &islands=0 gives the former circles on the rings and the pale map underneath.
    // Islands and rings only for comparison (&islands=1); since 7 November 2026 (step S5) the surroundings of an open area
    // are the map itself, strongly toned, with the borders and points of the areas
    const ISLANDS = /[#&]islands=1/.test(location.hash);
    if (ISLANDS) svg.classList.add("inseln");
    const RINGS = ISLANDS ? { KR: 9, IR: 24, FS: 11, GAPPX: 30, RINGPX: 2 * 24 + 11 + 16 } : { KR: 10, IR: 10, FS: 11, GAPPX: 14, RINGPX: 2 * 10 + 11 + 18 };
    // The rings with their circles and names lie wholly in the picture (user, 5 November 2026): with more rings the
    // area appears smaller, i.e. the view of the area is widened until the outermost ring with its names and a margin
    // fits into the visible part below the toolbar. Only at the view of the area itself (zoom factor 1); a few rounds,
    // since the number of rings depends on the room on the screen.
    function fitRings() {
      if (!C || !Z.geo || ISLANDS || !RING_MARKS) return;
      for (let round = 0; round < 4; round++) {
        const rings = 1 + Math.max(0, ...C.marks.map((m) => m.ring));
        if (!C.marks.length) return;
        const { KR, FS, GAPPX, RINGPX } = RINGS, margin = 14;
        const E = GAPPX + (rings - 1) * RINGPX + 2 * RINGS.IR + 3 + FS * 1.3 + margin;
        const W = svg.clientWidth || 1, H = svg.clientHeight || 1;
        // the ring curve follows the shape; in every direction its point plus the room of the names must fit into the half
        // width and half height of the picture (centred on the centre of the area)
        let need = 0;
        for (let k = 0; k < NK; k += 4) {
          const t = (k * TAU) / NK, R = Z.geo.ringR[k], cs = Math.abs(Math.cos(t)), sn = Math.abs(Math.sin(t));
          need = Math.max(need, (cs * R) / Math.max(10, W / 2 - cs * E), (sn * R) / Math.max(10, H / 2 - sn * E));
        }
        const s0 = api.scale();
        if (need <= s0 * 1.002) return;
        const v = api.getView(), k = need / s0, cx = v.x + v.w / 2, cy = v.y + v.h / 2;
        const nv = { x: cx - (v.w * k) / 2, y: cy - (v.h * k) / 2, w: v.w * k, h: v.h * k };
        Z.geo.tv = nv;
        api.setView(nv);
        placeOutside();
      }
    }
    // an island: the cells of the area on the map, scaled so that its farthest corner lies at radius r around 0,0; with
    // "smooth" the coast is the smoothed outline (as the borders of the map) and the cells are drawn inside it
    // a neighbouring area around the open area (island or circle on the ring; S2, S3): tooltip as on the map with the number
    // of edges, a click selects it (outline lit), a double click opens it
    function wireMark(g, m) {
      if (Z.selIsland === m.ou.folder.folder) g.classList.add("gewaehlt");
      g.addEventListener("click", (ev) => { ev.stopPropagation(); if (api.dragged()) return; Z.selIsland = m.ou.folder.folder; C.gMarks.querySelectorAll(".zmarke").forEach((x) => x.classList.toggle("gewaehlt", x === g)); });
      g.addEventListener("dblclick", (ev) => { ev.stopPropagation(); if (api.dragged() || Z.anim) return; api.tip.hidden = true; Z.selIsland = null; zoomTo(m.ou.folder.folder, true); });
      g.addEventListener("mouseenter", (ev) => {
        C.gOut.classList.add("fokus"); C.outLines.forEach((l) => l.el.classList.toggle("zhell", l.ou === m.ou));
        const n = m.list ? m.list.length : m.n;
        api.tip.innerHTML = api.areaTip(m.ou) + (n ? `<br><small>${num(n)} edge${n === 1 ? "" : "s"} with this area</small>` : ""); api.tip.hidden = false; api.moveTip(ev);
      });
      g.addEventListener("mousemove", api.moveTip);
      g.addEventListener("mouseleave", () => { api.tip.hidden = true; C.gOut.classList.remove("fokus"); C.outLines.forEach((l) => l.el.classList.remove("zhell")); markInside(); });
    }
    // the selections inside an open area cleared: a marked node, the selected sub-area, the selected neighbour; true if
    // there was one
    function clearInner() {
      const had = Z.marked != null || Z.selClass != null || Z.selIsland != null;
      Z.selIsland = null;
      if (C && C.gMarks) C.gMarks.querySelectorAll(".zmarke.gewaehlt").forEach((x) => x.classList.remove("gewaehlt"));
      if (Z.selClass != null) setSelClass(null);
      if (Z.marked != null) { Z.marked = null; closeCard(true); applyChoice(); api.update(); }
      if (selNode) { clearNode(); return true; }
      return had;
    }
    function drawIsland(g, ou, r, mi) {
      const i = allAreas.indexOf(ou), R = regions() && regions()[i], soft = api.layoutE() && smoothUnits(api.layoutE()) && softCache;
      if (!R || !R.cells.length || !soft) return;
      const sc = api.layoutE().scale, cx = (R.cells.reduce((t, c) => t + c.x, 0) / R.cells.length) * sc, cy = (R.cells.reduce((t, c) => t + c.y, 0) / R.cells.length) * sc;
      let far = 0;
      (soft.raw[i] || []).forEach((l) => l.forEach((p) => { far = Math.max(far, Math.hypot(p.x - cx, p.y - cy)); }));
      if (!far) return;
      const k = r / far, gi = el("g", { class: "insel", transform: `scale(${k.toFixed(5)}) translate(${(-cx).toFixed(2)},${(-cy).toFixed(2)})` }, g);
      const land = `color-mix(in srgb, ${ou.F.color} 24%, #fbfaf6)`, coast = ou.F.color;
      if (state.organic) {
        const id = "insel-clip-" + Z.folder + "-" + mi, cp = el("clipPath", { id }, gi);
        el("path", { d: soft.list[i] }, cp);
        el("path", { d: soft.list[i], fill: land, class: "insel-land" }, gi);
        el("path", { d: R.fill, fill: "none", class: "insel-zellen", "clip-path": `url(#${id})` }, gi);
        el("path", { d: soft.list[i], fill: "none", stroke: coast, class: "insel-kueste" }, gi);
      } else {
        el("path", { d: R.fill, fill: land, class: "insel-land insel-zellen" }, gi);
        el("path", { d: (soft.raw[i] || []).map((l) => "M" + l.map((p) => p.x.toFixed(1) + "," + p.y.toFixed(1)).join("L") + "Z").join(""), fill: "none", stroke: coast, class: "insel-kueste" }, gi);
      }
    }
    // Places of the islands in the sea around the area (the area keeps its size): candidates on curves parallel to the
    // convex hull of the area at growing distance from it, every 3°, inside the visible picture and not on the legend; the areas with most edges
    // first, then by their size on the map; each takes the free candidate nearest to its direction (angle from the centre
    // of the area to the area on the map), with a small cost for distance from the area. Name horizontal below.
    let infCache = null;
    function influencers() {
      if (infCache && infCache.folder === Z.folder) return infCache.set;
      const set = new Set();
      G.singles.forEach((e) => {
        if (e.alt) return;
        const a = e.from && e.from.au, b = e.to && e.to.au;
        if (!a || !b || a === b || a.gray || !a.folder || !b.folder || b.folder.folder !== Z.folder) return;
        set.add(a);
      });
      infCache = { folder: Z.folder, set };
      return set;
    }
    function placeIslands(marks, V, s) {
      const { KR, IR, FS } = RINGS, pad = 6 * s, top = V.y + 8 * s, g = Z.geo;
      const leg = document.querySelector(".zoom-legende"), lb = leg && leg.getBoundingClientRect(), sb = svg.getBoundingClientRect();
      const legBox = lb && lb.width ? { x0: V.x + (lb.left - sb.left) * s - pad, x1: V.x + (lb.right - sb.left) * s + pad, y0: V.y + (lb.top - sb.top) * s - pad, y1: V.y + (lb.bottom - sb.top) * s + pad } : null;
      const shorten = (t, n) => (t.length <= n ? t : t.slice(0, n - 1).replace(/[s,;:]+S*$/, "") + "…");
      marks.forEach((m) => { m.label = shorten(m.full, 20) + (m.n ? " (" + m.n + ")" : ""); });
      const boxOf = (m, x, y) => { const hw = Math.max(IR * s, (m.label.length * FS * 0.53 * s) / 2); return { x0: x - hw - pad, x1: x + hw + pad, y0: y - IR * s - pad, y1: y + IR * s + FS * 1.3 * s + pad }; };
      const hit = (a, b) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
      const inView = (b) => b.x0 >= V.x && b.x1 <= V.x + V.w && b.y0 >= top && b.y1 <= V.y + V.h;
      // no part of an island or its name on the area (corners and middles of the edges of its box; inside the convex hull
      // of the area moved outward by 2 px)
      const hull0 = g.offsetR(2 * s), inE = (x, y) => Math.hypot(x - C.cx, y - C.cy) < atK(hull0, Math.atan2(y - C.cy, x - C.cx));
      const onArea = (b) => [[b.x0, b.y0], [b.x1, b.y0], [b.x0, b.y1], [b.x1, b.y1], [(b.x0 + b.x1) / 2, b.y0], [(b.x0 + b.x1) / 2, b.y1], [b.x0, (b.y0 + b.y1) / 2], [b.x1, (b.y0 + b.y1) / 2]].some(([x, y]) => inE(x, y));
      const cands = [];
      for (let k = 0; k < 40; k++) {
        const off = (IR + 8) * s + k * 16 * s;
        const ro = g.offsetR(off);
        for (let j = 0; j < 120; j++) { const t = (j * TAU) / 120, r = atK(ro, t); cands.push({ x: C.cx + r * Math.cos(t), y: C.cy + r * Math.sin(t), t, k }); }
      }
      const taken = legBox ? [legBox] : [];
      const order = marks.slice().sort((p, q) => q.n - p.n || p.phi - q.phi);
      order.forEach((m) => {
        let best = null, bc = Infinity;
        cands.forEach((c) => {
          const cost = angDist(c.t, m.phi) + 0.035 * c.k;
          if (cost >= bc) return;
          const b = boxOf(m, c.x, c.y);
          if (!inView(b) || onArea(b) || taken.some((o) => hit(o, b))) return;
          best = c; bc = cost;
        });
        if (!best) { best = cands[0]; }
        m.x = best.x; m.y = best.y; m.a = best.t;
        taken.push(boxOf(m, m.x, m.y));
      });
      marks.forEach((m, mi) => {
        const g = el("g", { class: "zmarke", "data-folder": m.ou.folder.folder }, C.gMarks), AL0 = window.AREA_LAYOUT;
        const kreis = el("g", { class: "zkreis", transform: `translate(${m.x.toFixed(2)},${m.y.toFixed(2)})` }, g);
        drawIsland(kreis, m.ou, IR * s, mi);
        el("circle", { r: (KR * s).toFixed(3), fill: m.ou.F.color, class: "zkreis-form" }, kreis);
        if (AL0) el("g", { class: "symbol-mark" }, kreis).innerHTML = AL0.symbolMarkup(AL0.SYMBOL[m.ou.folder.folder], KR * s, m.ou.F.color);
        ["zmarke-halo", "zmarke-name"].forEach((cls) => {
          const t = el("text", { class: cls, x: m.x.toFixed(2), y: (m.y + (IR + 2) * s + FS * s).toFixed(2), "text-anchor": "middle" }, g);
          t.style.fontSize = (FS * s).toFixed(4) + "px";
          if (cls === "zmarke-halo") t.style.strokeWidth = (3 * s).toFixed(4) + "px";
          t.textContent = m.label;
        });
        wireMark(g, m);
        m.g = g; m.ring = 0; m.h = 0;
        C.marks.push(m);
      });
    }
    // Without islands and rings (S5, S6): the edges to other areas end at the points of these areas on the toned map (the
    // map stays under the open area); a target outside the picture lets its edge run out at the border. "Bring targets
    // into view" (Z.bring, &bring=1) sets such a target at the border of the picture where its edge crosses it (a small
    // circle with the symbol of the area), moved a little where two would overlap; the edges then end there.
    const RING_MARKS = false;
    function placeOutsideMap() {
      const V = visible(), s = V.s, AL0 = window.AREA_LAYOUT;
      C.gOut.innerHTML = ""; C.gMarks.innerHTML = "";
      C.outLines = []; C.marks = [];
      const KR = 10, pad = 22 * s, box = { x0: V.x + pad, y0: V.y + pad + 0, x1: V.x + V.w - pad, y1: V.y + V.h - pad };
      const inBox = (q) => q.x >= box.x0 && q.x <= box.x1 && q.y >= box.y0 && q.y <= box.y1;
      // the point where the segment from a to b leaves the box (a inside)
      const cross = (a, b) => {
        let t = 1;
        const dx = b.x - a.x, dy = b.y - a.y;
        if (dx > 0) t = Math.min(t, (box.x1 - a.x) / dx); else if (dx < 0) t = Math.min(t, (box.x0 - a.x) / dx);
        if (dy > 0) t = Math.min(t, (box.y1 - a.y) / dy); else if (dy < 0) t = Math.min(t, (box.y0 - a.y) / dy);
        return { x: a.x + dx * t, y: a.y + dy * t };
      };
      const marks = [], bandOn = bandsInArea(), minN = state.min.areas || 1;
      // the bands of a neighbour: per kind chosen, the number of single edges (both directions), at least the threshold of
      // the panel "Display"
      const bandsOf = (list) => { const c = new Map(); list.forEach((e) => { if (inSel(Z.edges, e.kind)) c.set(e.kind, (c.get(e.kind) || 0) + 1); }); return [...c.entries()].filter(([, n]) => n >= minN); };
      C.E.outside.forEach((list, ou) => {
        const target = { x: ou.x, y: ou.y }, m = { ou, list, n: list.length, x: target.x, y: target.y, onMap: true, bands: bandOn ? bandsOf(list) : [] };
        const anyShown = m.bands.length > 0 || list.some((e) => edgeShown(e.kind, e.node, undefined, !!e.out));
        if (Z.bring && anyShown && !inBox(target)) {
          const q = cross({ x: C.cx, y: C.cy }, target);
          Object.assign(m, { x: q.x, y: q.y, onMap: false });
        }
        marks.push(m);
      });
      // marks at the border that overlap are moved apart along the border (a few rounds)
      const atBorder = marks.filter((m) => !m.onMap), gap = (2 * KR + 6) * s;
      for (let round = 0; round < 8; round++) {
        let moved = false;
        for (let i = 0; i < atBorder.length; i++) for (let j = i + 1; j < atBorder.length; j++) {
          const a = atBorder[i], b = atBorder[j], d = Math.hypot(b.x - a.x, b.y - a.y);
          if (d >= gap) continue;
          const onV = (q) => Math.abs(q.x - box.x0) < 1e-6 || Math.abs(q.x - box.x1) < 1e-6, push = (gap - d) / 2 + 0.5 * s;
          [[a, -1], [b, 1]].forEach(([q, sg]) => { if (onV(q)) q.y = Math.max(box.y0, Math.min(box.y1, q.y + sg * push * Math.sign((b.y - a.y) || 1))); else q.x = Math.max(box.x0, Math.min(box.x1, q.x + sg * push * Math.sign((b.x - a.x) || 1))); });
          moved = true;
        }
        if (!moved) break;
      }
      // the bands: from the centre of the open area to the point of the neighbour (or its mark at the border), width by the
      // root of the number of single edges, in the colour of the kind, without arrow heads; side by side when several kinds
      marks.forEach((m) => {
        if (!m.bands.length) return;
        const dx = m.x - C.cx, dy = m.y - C.cy, d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d;
        const stop = m.onMap ? (m.ou.r || 8) * 0.6 : (KR + 1.5) * s;
        m.bands.forEach(([kind, n], i) => {
          const off = (i - (m.bands.length - 1) / 2) * 5 * s;
          const l = el("line", { x1: (C.cx + nx * off).toFixed(2), y1: (C.cy + ny * off).toFixed(2), x2: (m.x - (dx / d) * stop + nx * off).toFixed(2), y2: (m.y - (dy / d) * stop + ny * off).toFixed(2), class: "zoom-band " + kind, stroke: KIND_COLOUR(kind === "statement" ? "stmt" : kind) }, C.gOut);
          l.style.strokeWidth = (1.5 + 1.3 * Math.sqrt(n)).toFixed(2) + "px";
          el("title", {}, l).textContent = `${m.ou.label}: ${(window.FMT_NUM || String)(n)} single edge${n === 1 ? "" : "s"}`;
        });
      });
      marks.forEach((m) => {
        const stop = m.onMap ? (m.ou.r || 8) * 0.6 : (KR + 1.5) * s;
        m.list.forEach((e) => {
          const p = C.P[e.node], dx = m.x - p.x, dy = m.y - p.y, d = Math.hypot(dx, dy) || 1;
          const l = el("line", { x1: (p.x + (dx / d) * p.r).toFixed(2), y1: (p.y + (dy / d) * p.r).toFixed(2), x2: (m.x - (dx / d) * stop).toFixed(2), y2: (m.y - (dy / d) * stop).toFixed(2), class: "zoom-aussen-kante " + e.kind, style: "stroke:" + edgeColour(e.kind) }, C.gOut);
          if (!edgeShown(e.kind, e.node, undefined, !!e.out)) l.style.display = "none";
          C.outLines.push({ el: l, ou: m.ou, node: e.node, kind: e.kind, out: !!e.out });
        });
        if (m.onMap) return;
        const g = el("g", { class: "zmarke zrand", "data-folder": m.ou.folder.folder, transform: `translate(${m.x.toFixed(2)},${m.y.toFixed(2)})` }, C.gMarks);
        el("circle", { r: (KR * s).toFixed(3), fill: m.ou.F.color, class: "zkreis-form" }, g);
        if (AL0) el("g", { class: "symbol-mark" }, g).innerHTML = AL0.symbolMarkup(AL0.SYMBOL[m.ou.folder.folder], KR * s, m.ou.F.color);
        wireMark(g, m);
        m.g = g;
        C.marks.push(m);
      });
    }
    function placeOutside() {
      if (!C) return;
      if (!ISLANDS && !RING_MARKS) { placeOutsideMap(); return; }
      const V = visible(), s = V.s;
      C.gOut.innerHTML = ""; C.gMarks.innerHTML = "";
      C.outLines = []; C.marks = [];
      // every neighbour with edges to the area is a mark on the ring, also one whose region is in the picture (user,
      // 5 November 2026); the neighbouring regions are drawn pale, without points and names, and only show the lay of the
      // land
      const toMark = [];
      // only the areas that influence this one (todo B127, user, 6 November 2026: "Nur Inseln zeigen, die das Gebiet
      // beeinflussen – nicht umgekehrt"): X is an island when this area uses something of X (an edge X → this area of
      // any kind, also when no kind is chosen under "Show uses of"; alternative proofs and definitions do not count)
      if (ISLANDS) { const inf = influencers(); allAreas.forEach((ou) => { if (inf.has(ou)) toMark.push({ ou, list: (C.E.outside.get(ou) || []).filter((e) => !e.out) }); }); }
      else C.E.outside.forEach((list, ou) => toMark.push({ ou, list }));
      // Marks (user, 5 November 2026): small circles with the symbol of the area, all of the same size, in the colour of
      // its group, on a curve around the area (parallel to its convex hull), in the direction of the
      // area seen from the centre; with many marks on further rings. Name and number of edges run along the ring on the
      // outer side of the circle, readable from left to right (on the lower half the path runs the other way and lies
      // further out, so that the letters hang down to the circle).
      const { KR, FS, GAPPX, RINGPX } = RINGS, BAR = 2 * KR * s, GAP0 = GAPPX * s, RING = RINGPX * s;
      // the smooth curve around the shape, moved outward by the gap and the rings
      const onRing = (t, ring, extra = 0) => { const r = atK(Z.geo.offsetR(GAP0 + ring * RING + extra), t); return { x: C.cx + r * Math.cos(t), y: C.cy + r * Math.sin(t), d: r }; };
      const marks = toMark.map(({ ou, list }) => {
        const q = { x: ou.x, y: ou.y }, phi = Math.atan2(q.y - C.cy, q.x - C.cx);
        return { ou, list, phi, a: phi, ring: 0, full: ou.label, n: list.length, arc: 2 * RINGS.IR + 4 };
      }).sort((p, q) => p.phi - q.phi);
      if (ISLANDS) placeIslands(marks, V, s);
      else {
      // half the room of a mark along its ring, as an angle: the arc or the name, whichever is longer, and a gap
      // (the length along the ring per angle is measured on the ring itself, which matters where the curve of the variant
      // "keep" runs steeply)
      const speed = (a, ring) => { const p = onRing(a - 0.01, ring), q = onRing(a + 0.01, ring); return Math.max(onRing(a, ring).d, Math.hypot(q.x - p.x, q.y - p.y) / 0.02); };
      const halfOf = (m) => ((Math.max(m.arc, m.label.length * FS * 0.54) / 2 + 7) * s) / speed(m.a, m.ring);
      const signed = (x, y) => ((((y - x) % TAU) + 3 * Math.PI) % TAU) - Math.PI;
      const clash = (p, q) => p.ring === q.ring && Math.abs(signed(p.a, q.a)) < halfOf(p) + halfOf(q);
      // the rings first: all marks on the inner ring if they fit there (with some room to spare), else alternately on two
      // (or three) rings in the order of their directions, so that neighbours do not compete for room; then
      // marks of one ring that still overlap are pushed apart along it (their order stays)
      const spread = (extra = 0) => {
        marks.forEach((m) => { m.a = m.phi; m.ring = 0; });
        // as few rings as fit (at most four; more than two only for very many marks, such as set theory with about 40, on a
        // small screen)
        const total = marks.reduce((sum, m) => sum + 2 * halfOf(m), 0), rings = Math.min(4, Math.max(1, Math.ceil(total / (0.85 * TAU))) + extra);
        marks.forEach((m, i) => { m.ring = i % rings; });
        // On each ring: the circle is cut at the largest gap between the wanted directions; then, from there on, every
        // mark is a block of its room, and blocks that overlap are merged into one, placed so that the mean distance of
        // its marks from their directions is zero (exact, no iteration; three rounds because the room depends on the
        // place). Fits only if all rooms together are less than the full circle.
        let ok = true;
        [0, 1, 2, 3, 4].forEach((ring) => {
          const list = marks.filter((m) => m.ring === ring).sort((p, q) => p.phi - q.phi);
          if (list.length < 2) return;
          let cut = 0, gapMax = -1;
          list.forEach((m, i) => { const q = list[(i + 1) % list.length], g = (((q.phi - m.phi) % TAU) + TAU) % TAU; if (g > gapMax) { gapMax = g; cut = (i + 1) % list.length; } });
          const seq = list.slice(cut).concat(list.slice(0, cut));
          const want = []; let prev = null;
          seq.forEach((m) => { let w = m.phi; if (prev != null) while (w < prev) w += TAU; want.push(w); prev = w; });
          for (let round = 0; round < 8; round++) {
            const width = seq.map((m) => 2.1 * halfOf(m)), blocks = [];
            seq.forEach((m, i) => {
              let blk = { items: [i], width: width[i] };
              const place = (bk) => { let off = 0, sum = 0; bk.items.forEach((j) => { sum += want[j] - (off + width[j] / 2); off += width[j]; }); bk.start = sum / bk.items.length; };
              place(blk);
              while (blocks.length && blocks[blocks.length - 1].start + blocks[blocks.length - 1].width > blk.start) {
                const pb = blocks.pop();
                blk = { items: pb.items.concat(blk.items), width: pb.width + blk.width };
                place(blk);
              }
              blocks.push(blk);
            });
            blocks.forEach((bk) => { let off = bk.start; bk.items.forEach((j) => { seq[j].a = off + width[j] / 2; off += width[j]; }); });
          }
          const sumW = seq.reduce((t, m) => t + 2 * halfOf(m), 0), first = seq[0], last = seq[seq.length - 1];
          if (sumW > TAU || last.a + halfOf(last) > first.a - halfOf(first) + TAU + 1e-9) ok = false;
          // the rooms at the final places (they depend on the place along the ring) must not overlap
          for (let i = 0; i + 1 < seq.length; i++) if (seq[i + 1].a - seq[i].a < halfOf(seq[i]) + halfOf(seq[i + 1]) - 1e-9) ok = false;
        });
        return ok;
      };
      const deviation = () => Math.max(0, ...marks.map((m) => angDist(m.a, m.phi)));
      const shorten = (t, n) => (t.length <= n ? t : t.slice(0, n - 1).replace(/[\s,;:]+\S*$/, "") + "…");
      let bestTry = null;
      // first shorter names, then (if still not fitting within 30°) one more ring
      search: for (const extra of [0, 1]) for (const n of [99, 24, 18, 13, 10, 8]) {
        marks.forEach((m) => { m.label = shorten(m.full, n) + (m.n || !ISLANDS ? " (" + m.n + ")" : ""); });
        const ok = spread(extra), dev = deviation();
        if (!bestTry || (ok && !bestTry.ok) || (ok === bestTry.ok && dev < bestTry.dev - 1e-6)) bestTry = { ok, dev, state: marks.map((m) => [m.a, m.ring, m.label]) };
        if (ok && dev <= (29 * Math.PI) / 180) break search;
      }
      marks.forEach((m, i) => { [m.a, m.ring, m.label] = bestTry.state[i]; });
      const arcPath = (a0, a1, ring, extra) => { const pts = []; for (let j = 0; j <= 16; j++) { const Q = onRing(a0 + ((a1 - a0) * j) / 16, ring, extra); pts.push(Q.x.toFixed(2) + "," + Q.y.toFixed(2)); } return "M" + pts.join("L"); };
      marks.forEach((m, mi) => {
        const P = onRing(m.a, m.ring), g = el("g", { class: "zmarke", "data-folder": m.ou.folder.folder }, C.gMarks);
        m.x = P.x; m.y = P.y; m.h = halfOf(m);
        const kreis = el("g", { class: "zkreis", transform: `translate(${P.x.toFixed(2)},${P.y.toFixed(2)})` }, g), AL0 = window.AREA_LAYOUT;
        if (ISLANDS) drawIsland(kreis, m.ou, RINGS.IR * s, mi);
        el("circle", { r: (KR * s).toFixed(3), fill: m.ou.F.color, class: "zkreis-form" }, kreis);
        if (AL0) el("g", { class: "symbol-mark" }, kreis).innerHTML = AL0.symbolMarkup(AL0.SYMBOL[m.ou.folder.folder], KR * s, m.ou.F.color);
        // the path of the name: on the upper half clockwise (left to right), on the lower half anticlockwise and further
        // out by the height of the letters
        const low = Math.sin(m.a) > 0, extra = RINGS.IR * s + 3 * s + (low ? FS * 0.8 * s : 0), dl = m.h * 1.3;
        const id = "zm-" + Z.folder + "-" + mi;
        el("path", { id, d: low ? arcPath(m.a + dl, m.a - dl, m.ring, extra) : arcPath(m.a - dl, m.a + dl, m.ring, extra), fill: "none", stroke: "none" }, g);
        // The light halo is a text of its own underneath: with a text path the browser paints stroke and fill glyph by
        // glyph, so a halo in the same text (paint-order: stroke) covers the neighbouring letters (user's report,
        // 5 November 2026: names not readable). No textLength: the name keeps its natural width; its path is longer.
        ["zmarke-halo", "zmarke-name"].forEach((cls) => {
          const t = el("text", { class: cls }, g);
          t.style.fontSize = (FS * s).toFixed(4) + "px";
          if (cls === "zmarke-halo") t.style.strokeWidth = (3 * s).toFixed(4) + "px";
          el("textPath", { href: "#" + id, startOffset: "50%", "text-anchor": "middle" }, t).textContent = m.label;
        });
        wireMark(g, m);
        m.g = g;
        C.marks.push(m);
      });
      }
      // the lines: from the own node to the border of the point, or to the mark
      const line = (p, x, y, ou, stop, node, kind, out) => {
        const dx = x - p.x, dy = y - p.y, d = Math.hypot(dx, dy) || 1;
        const l = el("line", { x1: (p.x + (dx / d) * p.r).toFixed(2), y1: (p.y + (dy / d) * p.r).toFixed(2), x2: (x - (dx / d) * stop).toFixed(2), y2: (y - (dy / d) * stop).toFixed(2), class: "zoom-aussen-kante " + kind, style: "stroke:" + edgeColour(kind) }, C.gOut);
        // the choice of edges and kinds of nodes applies to the edges to other areas as well; the marks stay
        if (!edgeShown(kind, node, undefined, out)) l.style.display = "none";
        C.outLines.push({ el: l, ou, node, kind, out });
      };
      marks.forEach((m) => m.list.forEach((e) => line(C.P[e.node], m.x, m.y, m.ou, (KR + 1.5) * s, e.node, e.kind, !!e.out)));
      C.toPoint = [];
    }

    // ------------------------------------------------------------ symbols of the neighbouring regions (todo B118)
    // User, 6 November 2026: "For the maps of the areas put the symbol of every neighbouring area into the visible part;
    // there is always room enough." Every other area whose region lies (partly) in the visible picture, outside the
    // outline of the zoomed area, shows its symbol (pale, in the colour of its group) inside the visible part of its region:
    // not on the circles of the rings, their names, the edges to other areas or the legend, as far as possible from the
    // border of that part (largest free circle on a grid of samples, distance transform). If its own point already stands
    // well visible there, it stays there. Placed again after every move or zoom inside the area; while zooming in and out
    // the symbols glide from their points on the map to their places and back (transFrame), the points themselves are
    // hidden meanwhile. Tooltip with the name; a click zooms into that area.
    const NB_STEP = 10; // distance of the samples in screen pixels
    let nbCells = null;
    // the cells of all regions in buckets of the cell grid (cell units), for the region of a point
    function nbIndex() {
      const EL = api.layoutE();
      if (nbCells && nbCells.EL === EL) return nbCells;
      const buckets = new Map();
      regions().forEach((R, i) => R.cells.forEach((c) => {
        const k = Math.floor(c.x) + "," + Math.floor(c.y);
        if (!buckets.has(k)) buckets.set(k, []);
        buckets.get(k).push({ x: c.x, y: c.y, i });
      }));
      nbCells = { EL, buckets, scale: EL.scale };
      return nbCells;
    }
    // index of the area whose cell contains the point (graph units), -1 outside all cells
    function regionAt(x, y) {
      const { buckets, scale } = nbIndex(), cx = x / scale, cy = y / scale, bx = Math.floor(cx), by = Math.floor(cy);
      let best = -1, bd = 0.56;
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) (buckets.get(bx + i + "," + (by + j)) || []).forEach((c) => {
        const d = Math.hypot(c.x - cx, c.y - cy);
        if (d < bd) { bd = d; best = c.i; }
      });
      return best;
    }
    function placeNeighbours() {
      if (!C || !gZoom || !Z.geo || !api.isMap()) return;
      if (ISLANDS || !RING_MARKS) { if (C.gNb) C.gNb.remove(); C.gNb = null; C.nbs = []; return; }
      if (C.gNb) C.gNb.remove();
      const gNb = el("g", { class: "zoom-nachbarn" });
      gZoom.insertBefore(gNb, C.gMarks || null);
      C.gNb = gNb; C.nbs = [];
      const V = visible(), s = V.s, step = NB_STEP * s, g = Z.geo;
      const nx = Math.max(2, Math.floor(V.w / step)), ny = Math.max(2, Math.floor(V.h / step));
      const x0 = V.x + (V.w - (nx - 1) * step) / 2, y0 = V.y + (V.h - (ny - 1) * step) / 2;
      const insideOutline = (x, y) => g.inside(x, y);
      // obstacles: the circles of the rings, their names, the edges to other areas, the legend (all in graph units)
      const inv = svg.getScreenCTM().inverse(), toG = (x, y) => { const q = svg.createSVGPoint(); q.x = x; q.y = y; return q.matrixTransform(inv); };
      const boxes = [...gZoom.querySelectorAll(".zmarke-name")].map((e) => { const b = e.getBoundingClientRect(), a = toG(b.left, b.top), c = toG(b.right, b.bottom); return { x0: a.x - 3 * s, y0: a.y - 3 * s, x1: c.x + 3 * s, y1: c.y + 3 * s }; });
      document.querySelectorAll(".zoom-legende").forEach((L) => { if (L.style.display === "none") return; const b = L.getBoundingClientRect(), a = toG(b.left, b.top), c = toG(b.right, b.bottom); boxes.push({ x0: a.x, y0: a.y, x1: c.x, y1: c.y }); });
      const circles = (C.marks || []).map((m) => [m.x, m.y, (RINGS.KR + 3) * s]);
      const lines = (C.outLines || []).filter((l) => l.el.style.display !== "none").map((l) => ["x1", "y1", "x2", "y2"].map((a) => +l.el.getAttribute(a)));
      const segDist = (px, py, [ax, ay, bx, by]) => { const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(px - ax - t * dx, py - ay - t * dy); };
      // label of each sample: the area of its cell if the sample is free, else -1
      const own = allAreas.indexOf(g.u), lab = new Int32Array(nx * ny).fill(-1), present = new Set();
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const x = x0 + i * step, y = y0 + j * step, r = regionAt(x, y);
        if (r < 0 || r === own || !allAreas[r].folder) continue;
        if (insideOutline(x, y)) continue;
        if (circles.some(([cx, cy, rr]) => Math.hypot(x - cx, y - cy) < rr)) continue;
        if (boxes.some((b) => x > b.x0 && x < b.x1 && y > b.y0 && y < b.y1)) continue;
        if (lines.some((l) => segDist(x, y, l) < 2.5 * s)) continue;
        lab[j * nx + i] = r; present.add(r);
      }
      // per area: distance (screen pixels) of each of its free samples to the nearest sample that is not (two passes of a
      // chamfer distance transform); the border of the picture counts as an obstacle
      const D = new Float32Array(nx * ny), S2 = Math.SQRT2;
      const best = new Map();
      present.forEach((r) => {
        for (let k = 0; k < nx * ny; k++) D[k] = lab[k] === r ? 1e9 : 0;
        for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
          const k = j * nx + i;
          if (!D[k]) continue;
          let d = Math.min(D[k], i + 1, j + 1);
          if (i > 0) d = Math.min(d, D[k - 1] + 1);
          if (j > 0) { d = Math.min(d, D[k - nx] + 1); if (i > 0) d = Math.min(d, D[k - nx - 1] + S2); if (i < nx - 1) d = Math.min(d, D[k - nx + 1] + S2); }
          D[k] = d;
        }
        let top = null;
        for (let j = ny - 1; j >= 0; j--) for (let i = nx - 1; i >= 0; i--) {
          const k = j * nx + i;
          if (!D[k]) continue;
          let d = Math.min(D[k], nx - i, ny - j);
          if (i < nx - 1) d = Math.min(d, D[k + 1] + 1);
          if (j < ny - 1) { d = Math.min(d, D[k + nx] + 1); if (i < nx - 1) d = Math.min(d, D[k + nx + 1] + S2); if (i > 0) d = Math.min(d, D[k + nx - 1] + S2); }
          D[k] = d;
          if (!top || d > top.d) top = { d, i, j };
        }
        // the own point if it stands in a free sample with room enough around it
        const u = allAreas[r], pi = Math.round((u.x - x0) / step), pj = Math.round((u.y - y0) / step);
        const room = (RINGS.KR + 6) / NB_STEP;
        if (pi >= 0 && pj >= 0 && pi < nx && pj < ny && lab[pj * nx + pi] === r && D[pj * nx + pi] >= room) best.set(r, { x: u.x, y: u.y, d: D[pj * nx + pi] * NB_STEP, own: true });
        // only where the whole circle fits (a narrow strip of a region at the border of the picture gets no symbol)
        else if (top && top.d * NB_STEP >= RINGS.KR + 2) best.set(r, { x: x0 + top.i * step, y: y0 + top.j * step, d: top.d * NB_STEP, own: false });
      });
      const AL0 = window.AREA_LAYOUT, RK = RINGS.KR * s;
      best.forEach((p, r) => {
        const u = allAreas[r];
        const g1 = el("g", { class: "znachbar", "data-folder": u.folder ? u.folder.folder : u.key, transform: `translate(${p.x.toFixed(2)},${p.y.toFixed(2)})` }, gNb);
        el("circle", { r: RK.toFixed(3), fill: u.F ? u.F.color : "#999", class: "zkreis-form" }, g1);
        if (AL0 && u.folder) el("g", { class: "symbol-mark" }, g1).innerHTML = AL0.symbolMarkup(AL0.SYMBOL[u.folder.folder], RK, u.F.color);
        g1.addEventListener("mouseenter", (ev) => { api.tip.innerHTML = api.areaTip(u); api.tip.hidden = false; api.moveTip(ev); });
        g1.addEventListener("mousemove", api.moveTip);
        g1.addEventListener("mouseleave", () => { api.tip.hidden = true; });
        g1.addEventListener("click", (ev) => { ev.stopPropagation(); });
        g1.addEventListener("dblclick", (ev) => { ev.stopPropagation(); if (api.dragged() || !u.folder || Z.anim) return; api.tip.hidden = true; zoomTo(u.folder.folder, true); });
        C.nbs.push({ u, x: p.x, y: p.y, own: p.own, room: p.d, el: g1, RK, r0: RINGS.KR });
      });
      syncNbHidden();
    }
    // the points of the areas shown as a symbol are hidden on the map while their symbol is there
    function syncNbHidden() {
      const on = new Set(C && C.nbs ? C.nbs.map((n) => n.u) : []);
      allAreas.forEach((u) => { if (u.g) u.g.classList.toggle("nachbar-verdeckt", on.has(u)); });
    }
    // while zooming in and out (f: 0 at the points on the map, 1 at the places of the symbols)
    function nbFrame(e, f) {
      if (!C || !C.nbs) return;
      const s = api.scale();
      C.nbs.forEach((n) => {
        const r = (n.r0 * (1 - f) + RINGS.KR * f) * s, x = n.u.x + (n.x - n.u.x) * f, y = n.u.y + (n.y - n.u.y) * f;
        n.el.setAttribute("transform", `translate(${x.toFixed(2)},${y.toFixed(2)}) scale(${(r / n.RK).toFixed(4)})`);
        n.el.style.opacity = (1 - 0.65 * e).toFixed(3);
      });
    }
    function nbEnd() {
      if (!C || !C.nbs) return;
      C.nbs.forEach((n) => { n.el.setAttribute("transform", `translate(${n.x.toFixed(2)},${n.y.toFixed(2)})`); n.el.style.opacity = ""; });
    }

    // ------------------------------------------------------------ places of the nodes of an area on the map
    // (The landmarks of todo B122, the most important theorems drawn on the map, were removed on 7 November 2026: the
    // nodes on the map come with the most important first anyway.)
    // The places of all nodes of an area on the map, computed as inside the area (buildMap): the stored layout shapeEven,
    // the frame of the area (keepShape, frameMap), a node beyond the outline on the nearest cell of its class inside it.
    // Cached per layout of the map.
    let placesCache = null;
    function areaPlaces(folder) {
      const EL = api.layoutE();
      if (!EL || !ZL) return null;
      if (!placesCache || placesCache.EL !== EL) placesCache = { EL, m: new Map() };
      if (placesCache.m.has(folder)) return placesCache.m.get(folder);
      let out = null;
      const u = unitOf(folder), P0 = mapLayout(folder, "even"), I = interior(folder, "both"), V = viewOf(folder, "both");
      if (u && P0 && I && V) {
        smoothUnits(EL);
        const g = { folder, u, c: { x: u.x, y: u.y } };
        keepShape(g);
        if (g.poly && g.poly.length >= 3) {
          g.tv = targetView(folder);
          const fm = frameMap(g, P0, 1), res = ZL.unpack(P0), sy = g.B / I.R;
          const P = I.nodes.map((n, i) => {
            const vn = V.nodes[i], q = P0.positions[vn.bi];
            let p = fm.to(q[0], q[1]);
            if (!g.inside(p.x, p.y)) {
              let bd = Infinity;
              const p0 = p;
              res.cells.forEach((cell, ci) => { if (res.group[ci] !== vn.cls) return; const m = fm.to(cell.x, cell.y), d = Math.hypot(m.x - p0.x, m.y - p0.y); if (d < bd && g.inside(m.x, m.y)) { bd = d; p = m; } });
            }
            return { x: p.x, y: p.y, r: Math.max(0.6, n[3] * sy), n, vn };
          });
          out = { u, g, P0, fm, V, P, base: hexHsl(u.F.color) };
        }
      }
      placesCache.m.set(folder, out);
      return out;
    }

    // ------------------------------------------------------------ all nodes and the classes on the map (todo B125)
    // Zooming into the map shows more and more nodes (user, 6 November 2026: "probiere es einfach aus"). Since the evening
    // of 6 November 2026 (user, screenshots 23 and 24: "24.png ist das Ziel und genau so soll das Gebiet auch in der vollen
    // Karte aussehen") an area on the map is drawn with the same code as its own map: the stored layout shapeEven
    // (window.AREA_INTERIORS_MAP, mapLayout), the same frame (keepShape, frameMap), class regions (classRegions with the
    // gap and borders of the toolbar, cut at the outline moved inward by the gap), shades (classShades), nodes coloured by
    // their logical depth (depthFill, depthStroke), shapes and radii (radius by importance as with "scale by importance",
    // growing with the zoom as inside the area: f^-0.75 from the view of the area on). So the map at the zoom of the area
    // looks like the area itself. Before the area is large enough for its classes, only its more important nodes show, at
    // a size on the screen by importance (5 from the whole view, 4 from 1.5 times, 3 from 2.5, 2 from 4, 1 from 6 times;
    // the theorems of importance 4 and 5 are the landmarks there); the regions of the classes fade in when the area is
    // MN_CLS0 px wide or high on the screen (fully from MN_CLS1 px), then all
    // nodes of the area show and its landmarks give way to them. The points of the areas step back from 2.5 times.
    const MN = { g: null, gc: null, items: [], areas: [], pending: false, alpha: {} };
    const MN_CLS0 = 300, MN_CLS1 = 450, MN_PT_MAX = 1.5;
    // the importance of a node of a folder (as importanceLevels inside the area; without the field: level 2)
    function nodeImportance(folder, id, D0) {
      const a = areaOf(folder);
      if (isT(id)) { const t = D0 && D0.get(D0.resolve(id.slice(2), folder)); return t && t.importance >= 1 && t.importance <= 5 ? t.importance : 2; }
      const c = conceptOf(id.includes(":") ? id : (a ? a.prefix : "") + ":" + id);
      return c && c.importance >= 1 && c.importance <= 5 ? c.importance : 2;
    }
    // Tooltip of a concept or theorem (user, 7 November 2026): name with "(in <class>)" in italics (the title of the MSC class
    // without its code); "Concept type: …" or "Theorem type: …"; the stars of the importance right after the name (user,
    // 7 November 2026: "Importance Sterne direkt hinter den Namen")
    function entityTip(name, folder, className, kind, imp) {
      const u = unitOf(folder), cls = className && className !== "Smaller classes" ? splitMsc(className.split(String.fromCharCode(10))[0]).title.split(":")[0].trim() : subareaName(className || "");
      // user, 7 November 2026: "statt vollständigem Pfad zum Teilgebiet nur ‚in <Teilgebiet>' … // Concept type: Construction"
      return entityTipCls(name, cls, kind, imp);
    }
    // the same with the subarea already as its short title
    function entityTipCls(name, cls, kind, imp) {
      const type = window.NODE_SHAPES && window.NODE_SHAPES.isTheoremKind(kind) ? "Theorem type" : "Concept type";
      return `<b>${richHtml(name)}</b>${imp ? " " + starsHtml(imp, "tip-sterne") : ""}<br>${type}: ${esc(cap(KIND_SHORT[kind] || kind || ""))}${cls ? ` <i>(in ${esc(cls)})</i>` : ""}`;
    }
    // the stars of the importance (card and tooltips): ★★★☆☆ with the tooltip "Importance n"
    function starsHtml(imp, cls) {
      const n = Math.max(1, Math.min(5, imp || 1));
      return `<span class="${cls}" title="Importance ${n}">${"★".repeat(n) + "☆".repeat(5 - n)}</span>`;
    }
    // the data of a node for the tooltip and the click
    function nodeData(folder, id, D0) {
      const a = areaOf(folder);
      if (isT(id)) return D0 && D0.get(D0.resolve(id.slice(2), folder));
      return conceptOf(id.includes(":") ? id : (a ? a.prefix : "") + ":" + id);
    }
    // ------------------------------------------------------------ edges between the entities (S4, S6)
    // All edges between concepts and theorems from the data of all folders: [used, user, kind] with keys "t|<prefix>:<id>"
    // and "c|<prefix>:<id>"; "def" a concept in the definition (uses, isA) of a concept, "stmt" a concept in the statement of
    // a theorem, "proof" a premise of the standard proof.
    let ENT = null;
    function entityIndex() {
      if (ENT) return ENT;
      const edges = [], into = new Map(), outOf = new Map();
      const key = (t, pre, id) => (/^[a-z]+:/.test(id) ? t + "|" + id : t + "|" + pre + ":" + id);
      (window.GRAPH_AREAS || []).forEach((a) => {
        const CD = window[a.concepts], TD = window[a.theorems];
        ((CD && CD.concepts) || []).forEach((c) => { const to = key("c", a.prefix, c.id); [...new Set([].concat(c.uses || [], c.isA || []))].forEach((u) => edges.push([key("c", a.prefix, u), to, "def"])); });
        ((TD && TD.theorems) || []).forEach((t) => {
          const to = key("t", a.prefix, t.id), pr = t.proofs && t.proofs[0];
          ((pr && pr.premises) || []).forEach((u) => edges.push([key("t", a.prefix, u), to, "proof"]));
          (t.concepts || []).forEach((u) => edges.push([key("c", a.prefix, u), to, "stmt"]));
        });
      });
      edges.forEach((e) => { if (!into.has(e[1])) into.set(e[1], []); into.get(e[1]).push(e); if (!outOf.has(e[0])) outOf.set(e[0], []); outOf.get(e[0]).push(e); });
      ENT = { edges, into, outOf };
      return ENT;
    }
    // the node selected on the map (S4): key and direction; its partners show even without room, all bands are hidden
    let selNode = null;
    // When the kinds chosen give no edge of the node (a concept while only "Theorems in proofs" is chosen), all its edges are
    // shown and the tooltip says so (decision of 7 November 2026: better a connection than nothing)
    const selPartners = () => {
      if (!selNode) return [];
      const E = entityIndex();
      let list = (selNode.dir === "out" ? E.outOf : E.into).get(selNode.key) || [];
      // another proof chosen in the card: its premises (and the concepts of the statement)
      if (selNode.dir !== "out" && CARD && CARD.key === selNode.key && CARD.proof) {
        const L = lookup(selNode.key), P = L && L.t && L.e.proofs && L.e.proofs[CARD.proof];
        if (P) list = list.filter((e) => e[2] !== "proof").concat((P.premises || []).map((id) => [keyOf(true, L.pre, id), selNode.key, "proof"]));
      }
      const chosen = list.filter((e) => state.kinds.has(e[2]));
      selNode.fallback = !chosen.length && list.length > 0;
      return chosen.length ? chosen : list;
    };
    const KIND_LABEL = { def: "Concepts in definitions", stmt: "Concepts in statements", proof: "Theorems in proofs" };
    function selectNode(key, dir, ev) {
      if (selNode && selNode.key === key && selNode.dir === dir) noteDeselect(key);
      selNode = selNode && selNode.key === key && selNode.dir === dir ? null : { key, dir };
      if (selNode) openCard(key, dir); else closeCard(true);
      updateMapNodes();
      api.refresh({ bands: true });
      // a note at the node: nothing to show, or kinds not chosen were used
      if (selNode) {
        const list = selPartners(), kinds = [...new Set(list.map((e) => e[2]))].map((k) => KIND_LABEL[k]).join(", ");
        const note = !list.length ? `No ${dir === "out" ? "uses of this node" : "connections into this node"} in the data.` : selNode.fallback ? `None of the kinds of edges chosen; shown: ${kinds}. Switch on that chip above to keep it.` : "";
        if (note) { api.tip.innerHTML = `<small>${note}</small>`; api.tip.hidden = false; if (ev) api.moveTip(ev); }
      }
    }
    function clearNode() { if (!selNode) return; selNode = null; closeCard(true); updateMapNodes(); api.refresh({ bands: true }); }
    // ------------------------------------------------------------ proof nodes and the areas of a proof (7 November 2026)
    // Specification reports/2026-11-07 Beweisknoten/spec.md (user: "Wollen wir nicht Beweis-Knoten anzeigen, auf die man
    // klicken kann? Neben dem Satz?" and "Ja, mit A und C umsetzen").
    //   Form A: beside the selected theorem (map: selNode; area in focus: Z.marked) one proof node ⊣ per entry of proofs, also
    //   for a single proof, on a small arc right of it (NODE_SHAPES.proofArc, the same as in the zoom into a theorem),
    //   constant size on the screen; the proof chosen (CARD.proof, at first the standard proof) dark on a white disc. A
    //   click chooses that proof (the edges of its premises, the card, the areas of the proof), a double click opens the
    //   zoom into the theorem with it. Conjectures and axioms have no proofs and no proof nodes.
    //   Areas of a proof: every area touched by the proof tree of the chosen proof (its premises and, recursively, the
    //   premises of their standard proofs, as in the zoom into a theorem; theorems with foundation: true are not followed
    //   further) keeps its colour with a firm outline and a small sign with the number of theorems of the tree in it at its
    //   point (without the theorem itself); the other areas are veiled. A sentence at the bottom of the
    //   picture says what is shown. On after a click (selection with its edges into it) and after a click on a proof node,
    //   off after a right click (todo B137, 7 November 2026: no switch in the card any more; the address parameter
    //   proofareas of before is ignored).
    const PA = { on: true, sig: "", g: null, marks: null, bands: null, list: [], note: null, gHit: null };
    // the selected theorem: key, data, the element of its shape and its place; the proof chosen; null without one
    function selTheorem() {
      if (theoremOpen() || !api.isMap()) return null;
      let key = null, sh = null, x = 0, y = 0;
      if (Z.folder) {
        if (!C || !C.P || Z.marked == null || !C.nodeEls || !C.nodeEls[Z.marked] || (C.hidden && C.hidden[Z.marked])) return null;
        key = keyOfInside(Z.marked); sh = C.nodeEls[Z.marked].querySelector(".form"); x = C.P[Z.marked].x; y = C.P[Z.marked].y;
      } else {
        if (!selNode || !MN.byKey) return null;
        const it = MN.byKey.get(selNode.key);
        if (!it || !it.vis) return null;
        key = it.key; sh = it.sh; x = it.x; y = it.y;
      }
      if (!key || !key.startsWith("t|") || !sh) return null;
      const L = lookup(key);
      if (!L || !L.e.proofs || !L.e.proofs.length) return null;
      return { key, L, sh, x, y, proof: CARD && CARD.key === key ? Math.max(0, Math.min(CARD.proof || 0, L.e.proofs.length - 1)) : 0 };
    }
    // the proof tree of proof i of a theorem (card key "t|<prefix>:<id>"): THEOREM_ZOOM.proofTree (todo B137, shared with
    // the card "Areas of this proof" and the sketch skizzen/proof-areas-card.html): the theorems below it (keys
    // "<folder>:<id>" of theorem-zoom.js, without the theorem itself), their number per folder, the edges between areas
    // and the depth (fewest steps below the theorem)
    function proofTree(key, i) {
      const D0 = TZ.data(), m = /^t\|([a-z]+):(.+)$/.exec(key || ""), root = m && D0.byPrefix[m[1]] ? D0.byPrefix[m[1]] + ":" + m[2] : null;
      return TZ.proofTree(root, i);
    }
    // "Builds on n theorems from k areas" (card and sentence)
    const buildsOn = (T) => { const n = T.keys.size, k = T.byFolder.size; return `Builds on ${num(n)} theorem${n === 1 ? "" : "s"} from ${num(k)} area${k === 1 ? "" : "s"}`; };
    function syncProofUI() {
      const S = selTheorem();
      drawProofNodes(S);
      drawProofAreas(S);
      aimPremiseLines(S);
    }
    // the place of the proof node ⊣ of the proof chosen (svg units) and the scale; the same arc as drawProofNodes
    function proofSymbolAt(S) {
      const b = S.sh.getBoundingClientRect(), r = Math.max(4, Math.max(b.width, b.height) / 2), s = api.scale();
      const arc = window.NODE_SHAPES.proofArc(S.L.e.proofs.length, r), q = arc[S.proof] || arc[0];
      return { x: S.x + q.x * s, y: S.y + q.y * s, s };
    }
    // Rule of the user (7 November 2026, screenshot 37: "Die Pfeile sollen übrigens auf dem Beweis-Symbol enden"): the edges of
    // the immediate premises of the proof chosen end at its proof node ⊣, not at the theorem. On the map drawEntityEdges
    // does it; in focus the lines inside, the lines of another proof (drawProofLines) and the lines to other areas are moved
    // here and put back when the selection changes.
    const PREM_LINES = [];
    function aimPremiseLines(S) {
      PREM_LINES.splice(0).forEach((o) => { if (o.l.isConnected) { o.l.setAttribute("x" + o.k, o.x); o.l.setAttribute("y" + o.k, o.y); } });
      if (!S || !Z.folder || !C || Z.marked == null || Z.markDir === "out") return;
      const Q = proofSymbolAt(S), stop = (window.NODE_SHAPES.PROOF_R + 3) * Q.s;
      const aim = (l, k) => {
        const o = k === 1 ? 2 : 1, ox = +l.getAttribute("x" + o), oy = +l.getAttribute("y" + o);
        PREM_LINES.push({ l, k, x: l.getAttribute("x" + k), y: l.getAttribute("y" + k) });
        const dx = Q.x - ox, dy = Q.y - oy, d = Math.hypot(dx, dy) || 1;
        l.setAttribute("x" + k, (Q.x - (dx / d) * stop).toFixed(2)); l.setAttribute("y" + k, (Q.y - (dy / d) * stop).toFixed(2));
      };
      if (C.gProof) C.gProof.querySelectorAll("line").forEach((l) => aim(l, 2));
      else (C.lines || []).forEach((x) => { if (x.kind === "proof" && x.b === Z.marked) aim(x.line, 2); });
      if (!C.gProof) (C.outLines || []).forEach((x) => { if (x.kind === "proof" && x.node === Z.marked && !x.out) aim(x.el, 1); });
    }
    // a proof chosen by its proof node, the card or the switch of the card: the edges of its premises into the theorem
    // (direction "in"), the card on this proof, the areas of the proof on
    function chooseProof(key, i) {
      if (!CARD || CARD.key !== key) return;
      CARD.proof = i; CARD.dir = "in"; PA.on = true;
      if (Z.folder) { if (Z.marked != null) Z.markDir = "in"; }
      else if (selNode && selNode.key === key) selNode.dir = "in";
      renderCard();
      if (!Z.folder) { updateMapNodes(); api.refresh({ bands: true }); } else applyChoice();
      api.update();
    }
    function drawProofNodes(S) {
      let g = svg.querySelector(":scope > g.beweis-knoten");
      if (!S) { if (g) g.remove(); return; }
      if (!g) g = el("g", { class: "beweis-knoten" }, svg);
      else if (svg.lastElementChild !== g) svg.appendChild(g);
      const b = S.sh.getBoundingClientRect(), r = Math.max(4, Math.max(b.width, b.height) / 2), s = api.scale(), ps = S.L.e.proofs;
      const sig = S.key + "|" + ps.length + "|" + r.toFixed(1);
      g.setAttribute("transform", `translate(${S.x.toFixed(2)},${S.y.toFixed(2)}) scale(${s.toFixed(5)})`);
      if (g.dataset.sig !== sig) {
        g.dataset.sig = sig;
        while (g.firstChild) g.removeChild(g.firstChild);
        const NSH = window.NODE_SHAPES, arc = NSH.proofArc(ps.length, r), key = S.key, e = S.L.e;
        el("line", { class: "bk-stamm" }, g);
        arc.forEach((q, i) => {
          const pg = el("g", { class: "bk", transform: `translate(${q.x.toFixed(2)},${q.y.toFixed(2)})`, "data-proof": i }, g);
          el("circle", { r: 7.5, class: "bk-grund" }, pg);
          el("path", { d: NSH.path("proof", NSH.PROOF_R), transform: `rotate(${(180 + q.angle).toFixed(1)})`, class: "bk-zeichen" }, pg);
          pg.addEventListener("mouseenter", (ev) => { api.tip.innerHTML = TZ.proofTip(e, i) + `<br><small>Click: show this proof · double click: its proof tree</small>`; api.tip.hidden = false; api.moveTip(ev); });
          pg.addEventListener("mousemove", api.moveTip);
          pg.addEventListener("mouseleave", () => { api.tip.hidden = true; });
          pg.addEventListener("click", (ev) => { ev.stopPropagation(); if (ev.detail > 1 || api.dragged()) return; api.tip.hidden = true; chooseProof(key, i); });
          pg.addEventListener("dblclick", (ev) => { ev.stopPropagation(); if (api.dragged()) return; api.tip.hidden = true; enterTheorem(key, i); });
          pg.addEventListener("contextmenu", (ev) => { ev.preventDefault(); ev.stopPropagation(); });
        });
        g.arc = arc; g.r = r;
      }
      // the proof chosen and the stem from it to the theorem
      g.querySelectorAll(".bk").forEach((pg) => pg.classList.toggle("an", +pg.dataset.proof === S.proof));
      const q = g.arc[S.proof] || g.arc[0], d = Math.hypot(q.x, q.y) || 1, tip = d - window.NODE_SHAPES.PROOF_R * 1.1, st = g.querySelector(".bk-stamm");
      st.setAttribute("x1", ((q.x / d) * tip).toFixed(2)); st.setAttribute("y1", ((q.y / d) * tip).toFixed(2));
      st.setAttribute("x2", ((q.x / d) * (g.r + 1.5)).toFixed(2)); st.setAttribute("y2", ((q.y / d) * (g.r + 1.5)).toFixed(2));
    }
    function drawProofAreas(S) {
      const on = !!S && PA.on && !!TZ;
      const T = on ? proofTree(S.key, S.proof) : null;
      const sig = on ? S.key + "#" + S.proof : "";
      if (sig !== PA.sig || PA.gHit !== gHit || (PA.g && !PA.g.isConnected)) {
        PA.sig = sig; PA.gHit = gHit;
        if (PA.g) PA.g.remove();
        if (PA.marks) PA.marks.remove();
        if (PA.bands) PA.bands.remove();
        PA.g = PA.marks = PA.bands = null; PA.list = [];
        svg.classList.toggle("beweis-gebiete-an", on);
        const list = on && regions();
        if (on && list) {
          const touched = new Set(T.byFolder.keys());
          if (T.folder) touched.add(T.folder);
          PA.g = el("g", { class: "beweis-gebiete" });
          svg.insertBefore(PA.g, svg.querySelector(":scope > g.kanten") || (gHit && gHit.nextSibling) || null);
          const zr = (f) => f && gHit && gHit.querySelector(`.zoom-region[data-folder="${f}"]`);
          // first the veils of the areas not touched, then the outlines of those touched (above the veils of their neighbours)
          list.forEach((R, i) => {
            const u = allAreas[i], f = u && u.folder && u.folder.folder;
            if (!R || touched.has(f)) return;
            const fl = zr(f) && zr(f).querySelector(".zoom-flaeche"), p = el("path", { d: fl ? fl.getAttribute("d") : R.fill, class: "bg-schleier", "fill-rule": "evenodd" }, PA.g);
            if (fl && fl.getAttribute("clip-path")) p.setAttribute("clip-path", fl.getAttribute("clip-path"));
          });
          list.forEach((R, i) => {
            const u = allAreas[i], f = u && u.folder && u.folder.folder;
            if (!R || !touched.has(f)) return;
            const ou = zr(f) && zr(f).querySelector(".zoom-umriss");
            el("path", { d: ou ? ou.getAttribute("d") : R.outline, class: "bg-umriss", style: `stroke:color-mix(in srgb, ${u.F ? u.F.color : "#7a6f64"} 72%, #000)` }, PA.g);
            // the number of theorems of the tree in the area, without the theorem itself, so that the numbers add up to the
            // number in the sentence (user, 7 November 2026: "Widerspruch: 19 != 9 + 11"); it stands in the tooltip of the area
            // (areaTipExtra), in the list of the card and at the mark at the border; the signs at the points of the areas were
            // removed (user, 7 November 2026: "Auch die Darstellung mittels verkleinertem Gebietsknoten und den Zahlen an den
            // Gebietsknoten bringt nicht viel.")
            const n = T.byFolder.get(f) || 0;
            if (n) PA.list.push({ u, f, n });
          });
          // the bands of the proof tree (the same code as the bands of a selected point, area-graph.js), below the marks
          PA.bands = el("g", { class: "beweis-baender" });
          svg.insertBefore(PA.bands, svg.querySelector(":scope > g.beweis-knoten"));
          PA.marks = el("g", { class: "beweis-marken" }, svg);
          PA.list.forEach((x) => {
            const txt = num(x.n), own = x.f === T.folder;
            // the mark at the border of the picture for an area outside the free picture (spec, section 4): a circle with
            // the symbol of the area and the number of theorems; a click pans to the area by the rule of the click
            x.m = el("g", { class: "bs-rand", "data-folder": x.f }, PA.marks);
            el("circle", { r: 10, fill: x.u.F ? x.u.F.color : "#9a9285", class: "bs-rand-form" }, x.m);
            if (window.AREA_LAYOUT && x.u.F) el("g", { class: "symbol-mark" }, x.m).innerHTML = window.AREA_LAYOUT.symbolMarkup(window.AREA_LAYOUT.SYMBOL[x.f], 10, x.u.F.color);
            const bw = 7 * txt.length + 8, b = el("g", { class: "bs", transform: `translate(${(10 + bw / 2 - 4).toFixed(1)},-9)` }, x.m);
            el("rect", { x: -bw / 2, y: -7, width: bw, height: 14, rx: 7 }, b);
            el("text", { x: 0, y: 3.5 }, b).textContent = txt;
            x.m.addEventListener("mouseenter", (ev) => { api.tip.innerHTML = `<b>${esc(x.u.label)}</b><br>${num(x.n)} theorem${x.n === 1 ? "" : "s"} of this proof tree${own ? " besides the theorem itself" : ""}<br><small>Click: pan to this area</small>`; api.tip.hidden = false; api.moveTip(ev); });
            x.m.addEventListener("mousemove", api.moveTip);
            x.m.addEventListener("mouseleave", () => { api.tip.hidden = true; });
            x.m.addEventListener("click", (ev) => { ev.stopPropagation(); if (api.dragged()) return; api.tip.hidden = true; revealProofArea(x.f); });
            ["dblclick", "contextmenu"].forEach((t) => x.m.addEventListener(t, (ev) => { ev.preventDefault(); ev.stopPropagation(); }));
          });
        }
      }
      // the marks keep their size on the screen
      if (PA.marks) {
        if (svg.lastElementChild !== PA.marks) svg.insertBefore(PA.marks, svg.querySelector(":scope > g.beweis-knoten"));
        if (PA.bands.nextSibling !== PA.marks) svg.insertBefore(PA.bands, PA.marks);
        const s = api.scale();
        // the marks at the border (spec, section 4; as "Bring targets into view", but independent of that switch): every
        // area touched whose point lies outside the free picture (right of the legend, left of the card or the panel) gets a
        // mark where the line from the middle of the free picture to its point leaves it; marks that overlap move apart
        // along the border
        const V = visible(), F = freeRect(), pad = 22, box = { x0: F.x0 + pad, x1: F.x1 - pad, y0: F.y0 + pad, y1: F.y1 - pad - 30 };
        const cx = (box.x0 + box.x1) / 2, cy = (box.y0 + box.y1) / 2, rim = [];
        PA.list.forEach((x) => {
          const px = (x.u.x - V.x) / s, py = (x.u.y - V.y) / s;
          x.out = !(px >= box.x0 && px <= box.x1 && py >= box.y0 && py <= box.y1) && box.x1 > box.x0 && box.y1 > box.y0;
          x.m.style.display = x.out ? "" : "none";
          if (!x.out) return;
          let t = 1;
          const dx = px - cx, dy = py - cy;
          if (dx > 0) t = Math.min(t, (box.x1 - cx) / dx); else if (dx < 0) t = Math.min(t, (box.x0 - cx) / dx);
          if (dy > 0) t = Math.min(t, (box.y1 - cy) / dy); else if (dy < 0) t = Math.min(t, (box.y0 - cy) / dy);
          x.bx = cx + dx * t; x.by = cy + dy * t;
          rim.push(x);
        });
        const gap = 30;
        for (let round = 0; round < 10; round++) {
          let moved = false;
          for (let i = 0; i < rim.length; i++) for (let j = i + 1; j < rim.length; j++) {
            const a = rim[i], b = rim[j], d = Math.hypot(b.bx - a.bx, b.by - a.by);
            if (d >= gap) continue;
            const onV = (q) => Math.abs(q.bx - box.x0) < 1e-6 || Math.abs(q.bx - box.x1) < 1e-6, push = (gap - d) / 2 + 0.5;
            [[a, -1], [b, 1]].forEach(([q, sg]) => { if (onV(q)) q.by = Math.max(box.y0, Math.min(box.y1, q.by + sg * push * Math.sign((b.by - a.by) || 1))); else q.bx = Math.max(box.x0, Math.min(box.x1, q.bx + sg * push * Math.sign((b.bx - a.bx) || 1))); });
            moved = true;
          }
          if (!moved) break;
        }
        rim.forEach((x) => x.m.setAttribute("transform", `translate(${(V.x + x.bx * s).toFixed(2)},${(V.y + x.by * s).toFixed(2)}) scale(${s.toFixed(5)})`));
        // The bands of the proof tree (user, 7 November 2026, "wir versuchen es"): one band per pair of areas for the premise
        // edges of the tree that pass from one area into another (proofTree, T.edges), drawn by the code of the bands of a
        // selected point (area-graph.js: band, arrowHead; width by the square root of the number, arrow head at the using
        // area, colour of "Theorems in proofs"). The threshold "Only bands with ≥ n uses" does not hold here: every step
        // of the tree counts. A band to an area whose point lies outside the free picture ends at its mark.
        // Bands into the area of the theorem end with their arrow head on a thin circle of 28 px round the proof node ⊣
        // of the proof chosen, where the line from their origin meets it (user, 7 November 2026, screenshot 37: "dort
        // sollten auch die Beweise von anderen Gebieten herkommend enden bzw. auf einem Kreis um das Beweissymbol herum,
        // weil sie vermutlich keine unmittelbaren Prämissen sind"); bands between two other areas run from point to point.
        if (api.proofBands) {
          const ends = new Map(PA.list.filter((x) => x.out).map((x) => [x.f, { x: V.x + x.bx * s, y: V.y + x.by * s, r: 10 * s, angle: x.u.angle }]));
          const Q = proofSymbolAt(S), RQ = 28 * s;
          // only while the theorem is in the picture do the bands into its area end on the circle round ⊣; otherwise they end
          // at the border of the free picture in the direction of the theorem (todo B137, 7 November 2026)
          const qx = (Q.x - V.x) / s, qy = (Q.y - V.y) / s, inPic = qx >= F.x0 && qx <= F.x1 && qy >= F.y0 && qy <= F.y1;
          let home = { x: Q.x, y: Q.y, r: RQ - 1, angle: 0 };
          if (!inPic && box.x1 > box.x0 && box.y1 > box.y0) {
            let t = 1;
            const dx = qx - cx, dy = qy - cy;
            if (dx > 0) t = Math.min(t, (box.x1 - cx) / dx); else if (dx < 0) t = Math.min(t, (box.x0 - cx) / dx);
            if (dy > 0) t = Math.min(t, (box.y1 - cy) / dy); else if (dy < 0) t = Math.min(t, (box.y0 - cy) / dy);
            home = { x: V.x + (cx + dx * t) * s, y: V.y + (cy + dy * t) * s, r: 2 * s, angle: 0 };
          }
          const list = [];
          let toHome = false;
          T.edges.forEach((n, k) => {
            const [fa, fb] = k.split(">"), ua = unitOf(fa), ub = unitOf(fb);
            if (!ua || !ub) return;
            if (fb === T.folder) toHome = true;
            list.push({ from: ends.get(fa) || ua, to: fb === T.folder ? home : ends.get(fb) || ub, n, tip: `<b>${esc(ua.label)} → ${esc(ub.label)}</b><br>${num(n)} premise${n === 1 ? "" : "s"} of this proof tree from ${esc(ua.label)} used in ${esc(ub.label)}` });
          });
          api.proofBands(PA.bands, list);
          if (toHome && inPic) PA.bands.insertBefore(el("circle", { cx: Q.x.toFixed(2), cy: Q.y.toFixed(2), r: RQ.toFixed(3), class: "beweis-kreis" }), PA.bands.firstChild);
        }
      }
      // the sentence at the bottom of the picture
      if (!PA.note) { PA.note = document.createElement("div"); PA.note.className = "band-satz beweis-satz"; PA.note.hidden = true; svg.parentNode.appendChild(PA.note); }
      if (!on) { PA.note.hidden = true; return; }
      const ps = S.L.e.proofs, P = ps[S.proof], n = ps.length, N = T.keys.size, K = T.byFolder.size;
      const which = (n > 1 ? `Proof ${S.proof + 1} of ${n}` : "The proof") + ` of <b>${richHtml(S.L.e.name)}</b>` + (P.name ? ` (${richHtml(P.name)})` : n > 1 ? " (standard proof)" : "");
      const what = N ? `builds on ${num(N)} theorem${N === 1 ? "" : "s"} from ${num(K)} area${K === 1 ? "" : "s"}.` : P.fromDefinitions ? "uses only definitions and axioms of its area." : P.foundation || S.L.e.foundation ? "rests on a theory outside these graphs." : "has no premises in these graphs.";
      PA.note.innerHTML = `${which} ${what}` + (T.edges.size ? ` <span class="leise">Bands show the premises passing from area to area.</span>` : "");
      PA.note.hidden = false;
      // in the middle of the free picture (left of the card)
      // and left of the card "Areas of this proof" while it is open at the bottom (todo B137)
      const Fr = freeRect();
      let nx1 = Fr.x1;
      if (!gk.hidden) { const B = svg.getBoundingClientRect(), r = gk.getBoundingClientRect(); if (r.width && r.bottom > B.bottom - 80) nx1 = Math.min(nx1, r.left - B.left - 12); }
      PA.note.style.left = ((Fr.x0 + nx1) / 2).toFixed(0) + "px"; PA.note.style.maxWidth = Math.max(240, nx1 - Fr.x0 - 32).toFixed(0) + "px";
    }
    // the line of the tooltip of an area (and of a sub-area in focus) while the areas of a proof are shown: its number of
    // theorems of the proof tree, from proofTree like all other numbers of this display
    function proofAreaTipLine(folder) {
      const S = PA.sig && PA.on ? selTheorem() : null;
      if (!S || !folder) return "";
      const T = proofTree(S.key, S.proof), n = T.byFolder.get(folder) || 0, own = folder === T.folder;
      if (!n && !own) return "";
      return `<br><small>${num(n)} theorem${n === 1 ? "" : "s"} of this proof tree${own ? " besides the theorem itself" : ""}</small>`;
    }
    // the areas touched by proof i of a theorem with their numbers of theorems (without the theorem itself),
    // the most first (list of the card, spec section 4)
    function proofAreaList(key, i) {
      const T = proofTree(key, i), m = new Map(T.byFolder);
      return [...m.entries()].map(([f, n]) => ({ f, n, u: unitOf(f), own: f === T.folder })).filter((x) => x.u).sort((a, b) => b.n - a.n || a.u.label.localeCompare(b.u.label));
    }
    // the list of the card under "Builds on n theorems from k areas" (user, 7 November 2026: "Click to pan bringt nichts an
    // dieser Stelle"): a small table of bars, symbol, name, a bar in the colour of the group with a length proportional to
    // the number, the number; the most first; no link
    function proofAreaTable(key, i) {
      const L = proofAreaList(key, i);
      if (!L.length) return "";
      const max = Math.max(...L.map((x) => x.n));
      return `<table class="ik-balken">${L.map((x) => `<tr title="${esc(x.u.label)}: ${num(x.n)} theorem${x.n === 1 ? "" : "s"} of this proof tree${x.own ? " besides the theorem itself" : ""}"><td class="ikb-symbol">${symbolIcon(x.u, 7)}</td><td class="ikb-name">${esc(x.u.label)}</td><td class="ikb-balken"><span class="ikb-bar" style="width:${Math.max(2, (100 * x.n) / max).toFixed(1)}%;background:${x.u.F ? x.u.F.color : "#9a9285"}"></span></td><td class="ikb-zahl">${num(x.n)}</td></tr>`).join("")}</table>`;
    }
    const symbolIcon = (u, r) => `<svg class="ik-symbol" width="${2 * r}" height="${2 * r}" viewBox="${-r} ${-r} ${2 * r} ${2 * r}"><circle r="${r}" fill="${u.F ? u.F.color : "#9a9285"}"/>${window.AREA_LAYOUT && u.F ? window.AREA_LAYOUT.symbolMarkup(window.AREA_LAYOUT.SYMBOL[u.folder.folder], r, u.F.color) : ""}</svg>`;
    // a click on a mark at the border or on an area of the list: the rule of the click (made visible; the scale only reduced
    // when the area does not fit)
    function revealProofArea(folder) { cancelReveal(); reveal(areaBox(folder)); }
    // the zoom into a theorem (Form C) from the map or the area in focus: a double click on a theorem or on a proof node,
    // or the link "Show proof tree" of the card. A theorem outside the area in focus first gets the focus on its area (the
    // zoom into a theorem starts from the places of the theorems inside the area); Escape and the back button return to
    // the view one came from (TH.origin). One entry of the history for the whole way.
    // A double click on a selected theorem: its first click took the selection away (a click on the selected node clears
    // it); the double click selects it again with the proof it had, and opens the zoom into the theorem with that proof
    let lastDeselect = null;
    const noteDeselect = (key) => { lastDeselect = { key, proof: CARD && CARD.key === key ? CARD.proof || 0 : 0, t: performance.now() }; };
    const proofForDouble = (key) => (CARD && CARD.key === key ? CARD.proof || 0 : lastDeselect && lastDeselect.key === key && performance.now() - lastDeselect.t < 800 ? lastDeselect.proof : 0);
    let enterSeq = 0;
    function enterTheorem(key, i) {
      if (!TZ || !api.isMap()) return;
      const D0 = TZ.data(), m = /^t\|([a-z]+):(.+)$/.exec(key || ""), folder = m && D0.byPrefix[m[1]], tk = folder ? folder + ":" + m[2] : null;
      if (!tk || !INTER[folder] || !D0.get(tk)) return;
      const origin = { folder: Z.folder, view: Object.assign({}, api.getView()), marked: Z.marked, markDir: Z.markDir };
      const proofs = i > 0 ? new Map([[tk, i]]) : new Map();
      remember();
      api.tip.hidden = true;
      cancelReveal();
      if (Z.folder !== folder) zoomTo(folder, false);
      const want = ++enterSeq;
      const wait = (n) => {
        if (want !== enterSeq) return;
        if ((Z.anim || Z.trans || !C || Z.folder !== folder) && n < 600) { requestAnimationFrame(() => wait(n + 1)); return; }
        if (Z.folder !== folder || !C) return;
        openTheorem(tk, false, { proofs });
        if (TH) TH.origin = origin;
        api.update();
      };
      wait(0);
    }
    // after the zoom into a theorem is closed (Escape, back button): the view one came from, with its focus and selection
    function restoreOrigin(o) {
      if (!o) return;
      if (o.folder !== Z.folder) {
        if (o.folder) zoomTo(o.folder, false, true); else zoomOut(false);
        if (o.view) api.setView(o.view);
      }
      if (o.folder && o.folder === Z.folder && o.marked != null && C && C.P[o.marked]) { Z.marked = o.marked; Z.markDir = o.markDir; applyChoice(); }
      if (!Z.folder) updateMapNodes();
      syncProofUI();
      api.update();
    }
    // every edge in the colour of its chip (user, 7 November 2026: "Pfeil ist grün, nicht blau"): one source for lines and
    // arrow heads; the kinds inside an area are called def, statement, proof
    const edgeColour = (k) => KIND_COLOUR(k === "statement" ? "stmt" : k);
    const KIND_COLOUR = (k) => { const x = (G.KINDS || []).find((q) => q.key === k); return x ? x.color : "#555"; };
    // the edges drawn on the map: of the selected node; with "Show all edges" all of the kinds chosen; with "Show edges" and
    // entities shown the edges between the entities shown (S6). Lines from the user to the used node with an arrow head;
    // an edge to a node outside the picture runs out at its border.
    function drawEntityEdges() {
      if (!MN.g) return;
      if (MN.gE) MN.gE.remove();
      MN.gE = null;
      const zoomed = svg.classList.contains("gezoomt");
      if (zoomed) return;
      const byKey = MN.byKey || new Map();
      let list = [];
      if (selNode) list = selPartners();
      else if (Z.allEdges) list = entityIndex().edges.filter((e) => state.kinds.has(e[2]));
      else if (edgesOn() && entitiesShown()) list = entityIndex().edges.filter((e) => state.kinds.has(e[2]) && byKey.has(e[0]) && byKey.has(e[1]) && byKey.get(e[0]).vis && byKey.get(e[1]).vis);
      if (!list.length || !MN.g.parentNode) return;
      const s = api.scale();
      MN.gE = el("g", { class: "karten-kanten" + (selNode ? " auswahl" : "") });
      // the edges of a selected node over everything else, the others below the nodes
      if (selNode) MN.g.parentNode.appendChild(MN.gE); else MN.g.parentNode.insertBefore(MN.gE, MN.g);
      const defs = el("defs", {}, MN.gE);
      ["def", "stmt", "proof"].forEach((k) => {
        const m = el("marker", { id: "kk-pfeil-" + k, viewBox: "0 0 10 10", refX: 9, refY: 5, markerUnits: "userSpaceOnUse", markerWidth: (9 * s).toFixed(3), markerHeight: (9 * s).toFixed(3), orient: "auto" }, defs);
        el("path", { d: "M0,0L10,5L0,10Z", fill: KIND_COLOUR(k) }, m);
      });
      let n = 0;
      // the premises of the proof chosen end at its proof node ⊣ (user, 7 November 2026, screenshot 37)
      const ST = selNode && selNode.dir !== "out" ? selTheorem() : null, Q = ST ? proofSymbolAt(ST) : null;
      list.forEach(([from, to, kind]) => {
        const A = byKey.get(from);
        let B = byKey.get(to);
        if (!A || !B || A === B) return;
        if (Q && kind === "proof" && to === ST.key) B = { x: Q.x, y: Q.y, rs: window.NODE_SHAPES.PROOF_R + 0.5 };
        // from the used node to the user (the arrow points at the user: "used in"); shortened by the radii on the screen
        const dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy) || 1, ra = ((A.rs || 4) + 1.5) * s, rb = ((B.rs || 4) + 2.5) * s;
        el("line", { x1: (A.x + (dx / d) * ra).toFixed(2), y1: (A.y + (dy / d) * ra).toFixed(2), x2: (B.x - (dx / d) * rb).toFixed(2), y2: (B.y - (dy / d) * rb).toFixed(2), class: "kk " + kind, stroke: KIND_COLOUR(kind), "data-from": from }, MN.gE);
        // arrow heads only for the edges of a selected node (user, 7 November 2026: "Mit Show Edges keine Pfeilspitzen
        // zeigen, diese nur, wenn es um einen einzelnen Knoten geht")
        if (selNode) MN.gE.lastChild.setAttribute("marker-end", `url(#kk-pfeil-${kind})`);
        n++;
      });
      MN.gE.dataset.n = n;
    }
    // ------------------------------------------------------------ search (7 November 2026)
    // User: "Wir brauchen dringend die Suche wieder … nach Gebieten, Teilgebieten, Entitäten … Autocomplete-Einträge nach Typ
    // gruppiert, Klick auf einen Treffer funktioniert wie Klick auf die Entität selbst". A field in the title row; the hits
    // grouped as Groups, Areas, Subareas, Theorems, Concepts (at most 5 each, "… n more"), then "Mentioned in descriptions"
    // (text or formula). A choice works like a double click (group, area, subarea) or like a click on the node in focus
    // (theorem, concept: the node shown whatever the chips say, the card opens). "/" jumps into the field.
    const norm = (t) => String(t || "").replace(/<[^>]+>/g, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’`´]/g, "").replace(/[-‐‑–—_/,.;:()]/g, " ").replace(/\s+/g, " ").trim();
    let SIDX = null;
    function searchIndex() {
      if (SIDX) return SIDX;
      const rows = [];
      const AL0 = window.AREA_LAYOUT;
      ((AL0 && AL0.GROUPS) || []).filter((F) => !F.gray).forEach((F) => rows.push({ type: "group", name: F.name, n: norm(F.name), key: F.key, F }));
      allAreas.filter((u) => u.folder).forEach((u) => {
        rows.push({ type: "area", name: u.label, n: norm(u.label + " " + (u.folder.msc || "")), u, folder: u.folder.folder, inName: u.F ? u.F.name : "" });
        const P0 = mapLayout(u.folder.folder);
        if (P0) P0.classes.forEach((c, ci) => {
          const multi = c.name.includes(String.fromCharCode(10)), sp = splitMsc(multi ? "" : c.name), title = multi ? subareaName("Smaller classes") : sp.title.split(":")[0].trim();
          const codes = multi ? c.name.split(String.fromCharCode(10)).map((x) => splitMsc(x).code).join(" ") : sp.code;
          rows.push({ type: "subarea", name: title, n: norm(title + " " + codes), folder: u.folder.folder, ci, inName: u.label });
        });
      });
      (window.GRAPH_AREAS || []).forEach((a) => {
        [["theorem", a.theorems, "theorems"], ["concept", a.concepts, "concepts"]].forEach(([type, v, list]) => {
          const D = window[v];
          ((D && D[list]) || []).forEach((e) => {
            const key = keyOf(type === "theorem", a.prefix, e.id);
            rows.push({ type, name: e.name, n: norm(e.name), d: norm((e.text || "") + " " + (e.formula || "")), key, folder: a.folder, imp: e.importance || 1, kind: e.kind });
          });
        });
      });
      SIDX = rows;
      return rows;
    }
    const TYPES = [["group", "Groups"], ["area", "Areas"], ["subarea", "Subareas"], ["theorem", "Theorems"], ["concept", "Concepts"], ["text", "Mentioned in descriptions"]];
    let SR = { hits: [], open: new Set(), active: -1 }, searchBox = null, searchList = null;
    function runSearch(q) {
      const words = norm(q).split(" ").filter(Boolean);
      if (!words.length) return [];
      const at = (n, w) => { const i = n.indexOf(w); return i < 0 ? -1 : i === 0 || n[i - 1] === " " ? 0 : 1; };
      const hits = [];
      searchIndex().forEach((r) => {
        const ranks = words.map((w) => at(r.n, w));
        if (ranks.every((x) => x >= 0)) hits.push({ r, type: r.type, rank: Math.max(...ranks) });
        else if (r.d && words.every((w) => r.d.includes(w) || r.n.includes(w))) hits.push({ r, type: "text", rank: 2 });
      });
      hits.sort((a, b) => a.rank - b.rank || (b.r.imp || 0) - (a.r.imp || 0) || (a.r.name < b.r.name ? -1 : 1));
      return hits;
    }
    function highlight(name, q) {
      if (/<su[bp]>/.test(name)) return richHtml(name);
      const words = norm(q).split(" ").filter(Boolean);
      let out = esc(name);
      words.forEach((w) => {
        const re = new RegExp("(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").split("").join("[^a-z0-9]?") + ")", "i");
        out = out.replace(re, "<mark>$1</mark>");
      });
      return out;
    }
    function searchIcon(h) {
      const r = h.r;
      if (r.type === "group") return `<i class="sw-farbe" style="background:${r.F.color}"></i>`;
      if (r.type === "area") { const AL0 = window.AREA_LAYOUT, c = r.u.F ? r.u.F.color : "#999"; return `<svg class="sw-sym" viewBox="-11 -11 22 22"><circle r="10" fill="${c}"/>${AL0 ? AL0.symbolMarkup(AL0.SYMBOL[r.folder], 10, c) : ""}</svg>`; }
      if (r.type === "subarea") { const cl = classFills(r.folder)[r.ci]; return `<i class="sw-farbe" style="background:${cl ? cl.fill : "#ccc"}"></i>`; }
      return `<svg class="sw-sym" viewBox="-9 -9 18 18"><path d="${window.NODE_SHAPES.path(r.kind, 6)}" fill="#6f665b"/></svg>`;
    }
    function renderSearch() {
      const q = searchBox.value;
      if (!norm(q)) { searchList.hidden = true; return; }
      const hits = SR.hits;
      if (!hits.length) { searchList.innerHTML = `<div class="sw-leer">No matches</div>`; searchList.hidden = false; return; }
      const flat = [];
      let html = "";
      TYPES.forEach(([t, title]) => {
        const all = hits.filter((h) => h.type === t);
        if (!all.length) return;
        const shown = SR.open.has(t) ? all : all.slice(0, 5);
        html += `<div class="sw-kopf">${title}</div>`;
        shown.forEach((h) => {
          const i = flat.length; flat.push(h);
          const r = h.r, imp = r.imp ? `<span class="sw-sterne">${"★".repeat(r.imp)}</span>` : "";
          const inn = r.type === "subarea" || r.type === "area" ? r.inName : r.key ? classTitle(r.key) : "";
          html += `<div class="sw-zeile${i === SR.active ? " aktiv" : ""}" data-i="${i}">${searchIcon(h)}<span class="sw-name">${highlight(r.name, q)}</span>${imp}${inn ? `<span class="sw-in">in ${esc(inn)}</span>` : ""}</div>`;
        });
        if (all.length > shown.length) html += `<div class="sw-mehr" data-mehr="${t}">… ${num(all.length - shown.length)} more</div>`;
      });
      SR.flat = flat;
      searchList.innerHTML = html;
      searchList.hidden = false;
      const a = searchList.querySelector(".sw-zeile.aktiv");
      if (a) a.scrollIntoView({ block: "nearest" });
    }
    // the choice of a hit
    function chooseHit(h) {
      const r = h.r;
      searchList.hidden = true; searchBox.blur();
      if (r.type === "group") { remember(); state.selGroup = r.key; fitGroup(r.key); api.update(); return; }
      if (r.type === "area") { if (Z.folder === r.folder) { remember(); fillWith(areaBox(r.folder)); } else openArea(r.u); return; }
      if (r.type === "subarea") { remember(); classDouble(r.folder, r.ci); return; }
      // a theorem or concept: focus on its area (with the kind of nodes it needs), the node marked with its card
      const t = r.type === "theorem" || (r.type === "text" && r.key && r.key.startsWith("t|"));
      const need = t ? "theorems" : "concepts";
      if (Z.inner !== need && Z.inner !== "both") { Z.inner = "both"; if (Z.kinds !== "all") Z.kinds = "all"; }
      cardLink = false;
      if (Z.folder === r.folder && C) {
        remember();
        if (!C.P.some((_, j) => keyOfInside(j) === r.key)) buildInterior();
        const i = C.P.findIndex((_, j) => keyOfInside(j) === r.key);
        if (i >= 0) { Z.marked = i; Z.markDir = "in"; openCard(r.key, "in"); applyChoice(); api.drawControls(); api.update(); requestAnimationFrame(() => keepVisible(r.key)); }
      } else if (INTER[r.folder]) { Z.pendingMark = r.key; zoomTo(r.folder, true); openCard(r.key, "in"); api.drawControls(); }
    }
    function setupSearch() {
      if (searchBox && document.body.contains(searchBox)) return;
      const h1 = document.querySelector("header.leiste h1");
      if (!h1) return;
      const w = document.createElement("span");
      w.className = "suche";
      w.innerHTML = `<span class="sw-lupe" aria-hidden="true">⌕</span><input type="search" id="suche-feld" placeholder="Search areas, theorems, concepts" autocomplete="off" title="Search (key /)"><div class="sw-liste" hidden></div>`;
      const k = h1.querySelector(".kopf-wahl");
      if (k && k.nextSibling) h1.insertBefore(w, k.nextSibling); else h1.appendChild(w);
      searchBox = w.querySelector("input"); searchList = w.querySelector(".sw-liste");
      let timer = 0;
      searchBox.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(() => { SR = { hits: runSearch(searchBox.value), open: new Set(), active: 0 }; renderSearch(); }, 60); });
      searchBox.addEventListener("focus", () => { if (norm(searchBox.value)) renderSearch(); });
      searchBox.addEventListener("keydown", (ev) => {
        ev.stopPropagation();
        const n = (SR.flat || []).length;
        if (ev.key === "ArrowDown") { ev.preventDefault(); SR.active = Math.min(n - 1, SR.active + 1); renderSearch(); }
        else if (ev.key === "ArrowUp") { ev.preventDefault(); SR.active = Math.max(0, SR.active - 1); renderSearch(); }
        else if (ev.key === "Enter") { ev.preventDefault(); const h = (SR.flat || [])[SR.active]; if (h) chooseHit(h); }
        else if (ev.key === "Escape") { searchBox.value = ""; searchList.hidden = true; searchBox.blur(); }
      });
      searchList.addEventListener("mousedown", (ev) => ev.preventDefault());
      searchList.addEventListener("mouseover", (ev) => { const z = ev.target.closest(".sw-zeile"); if (z && +z.dataset.i !== SR.active) { SR.active = +z.dataset.i; searchList.querySelectorAll(".sw-zeile").forEach((x) => x.classList.toggle("aktiv", x === z)); } });
      searchList.addEventListener("click", (ev) => {
        const m = ev.target.closest("[data-mehr]");
        if (m) { SR.open.add(m.dataset.mehr); renderSearch(); return; }
        const z = ev.target.closest(".sw-zeile");
        if (z) { const h = SR.flat[+z.dataset.i]; if (h) chooseHit(h); }
      });
      searchBox.addEventListener("blur", () => { setTimeout(() => { if (document.activeElement !== searchBox) searchList.hidden = true; }, 150); });
    }
    document.addEventListener("keydown", (ev) => {
      if (ev.key !== "/" || !searchBox) return;
      const t = ev.target;
      if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return;
      ev.preventDefault();
      searchBox.focus(); searchBox.select();
    });
    // ------------------------------------------------------------ the card of a selected entity (7 November 2026)
    // User: "Klick auf eine Entität zeigt in rechter Randspalte die wichtigsten Informationen dazu: Definition oder Theorem,
    // orientiere dich an der Lösung, die wir schon für die Landkarten gefunden haben" (showInfo in
    // maps/shared_scripts/map-page.js). One column at the right with sections; the card and the panel "Display" take turns;
    // a right click shows the section of the uses open and on top. Every name is a link that selects that node (also in
    // other areas); "‹ Back" returns to the previous card.
    // the shades of the subareas of an area (as on the map in focus)
    function classFills(folder) {
      const P0 = mapLayout(folder), u = unitOf(folder);
      if (!P0 || !u || !u.F) return [];
      return classShades(hexHsl(u.F.color), P0.classes.length);
    }
    const card = document.createElement("aside");
    card.className = "infokarte schwebe-karte";
    card.hidden = true;
    svg.parentNode.appendChild(card);
    let CARD = null, cardLink = false;
    const lookup = (key) => {
      const m = /^([ct])\|([a-z]+):(.+)$/.exec(key || "");
      if (!m) return null;
      const a = (window.GRAPH_AREAS || []).find((x) => x.prefix === m[2]);
      const D = a && window[m[1] === "c" ? a.concepts : a.theorems];
      const e = ((D && (m[1] === "c" ? D.concepts : D.theorems)) || []).find((x) => x.id === m[3]);
      return e ? { e, a, t: m[1] === "t", pre: m[2] } : null;
    };
    const keyOf = (t, pre, id) => (t ? "t|" : "c|") + (/^[a-z]+:/.test(id) ? id : pre + ":" + id);
    const keyOfInside = (i) => { const id = C.P[i].n[0], t = isT(id), raw = t ? id.slice(2) : id, a = areaOf(Z.folder); return keyOf(t, a ? a.prefix : "", raw); };
    let METHODS = null;
    const methodName = (id) => {
      if (!METHODS) { METHODS = new Map(); Object.keys(window).filter((k) => /_METHODS$/.test(k)).forEach((k) => ((window[k] && window[k].methods) || []).forEach((m) => METHODS.set(m.id, m))); }
      const raw = id.includes(":") ? id.split(":").pop() : id, m = METHODS.get(raw);
      return m ? m.name : raw;
    };
    // Formulas without horizontal scrolling (user, 7 November 2026: "Formeln besser umbrechen, damit kein Scrollen nötig
    // ist"): split at the separators between parts as on the graph pages (",\quad", "\qquad", ",\;", ",\ \ ", "\text{ and }"),
    // one part per line; each part in inline style, so that KaTeX may break it after relations and operators; a part still too
    // wide is set smaller, down to 75 % (fitFormulas)
    const formulaParts = (f) => {
      if (/\\begin\{/.test(f)) return [f];
      const parts = [];
      let depth = 0, start = 0;
      for (let i = 0; i < f.length; i++) {
        const ch = f[i];
        if (ch === "\\" && (f[i + 1] === "{" || f[i + 1] === "}")) { i++; continue; }
        if (ch === "{") depth++; else if (ch === "}") depth--;
        if (depth) continue;
        const m = /^(,\s*\\q?quad(?![a-zA-Z])|\\q?quad(?![a-zA-Z])|,\s*\\;|,\s*\\ \s*\\ |\\text\{\s*(and|or)\s*\})\s*/.exec(f.slice(i));
        if (m) { parts.push(f.slice(start, i)); i += m[0].length - 1; start = i + 1; }
      }
      parts.push(f.slice(start));
      return parts.map((x) => x.trim()).filter(Boolean);
    };
    const tex = (f) => {
      if (!f) return "";
      const one = (x) => { try { return window.katex ? window.katex.renderToString("\\displaystyle " + x, { throwOnError: false }) : `<code>${esc(x)}</code>`; } catch (e) { return `<code>${esc(x)}</code>`; } };
      return `<div class="ik-formel">${formulaParts(f).map((x) => `<div class="ik-teil">${one(x)}</div>`).join("")}</div>`;
    };
    function fitFormulas() {
      card.querySelectorAll(".ik-teil").forEach((t) => {
        let fs = 100;
        t.style.fontSize = "";
        while (t.scrollWidth > t.clientWidth + 1 && fs > 75) { fs -= 5; t.style.fontSize = fs + "%"; }
      });
    }
    const cardName = (key) => { const L = lookup(key); return L ? L.e.name : key.replace(/^[ct]\|/, ""); };
    const link = (key) => `<a href="#" data-key="${esc(key)}">${richHtml(cardName(key))}</a>${(() => { const m = /^[ct]\|([a-z]+):/.exec(key), here = CARD && /^[ct]\|([a-z]+):/.exec(CARD.key); return m && here && m[1] !== here[1] ? ` <span class="ik-gebiet">(${esc((unitOf(((window.GRAPH_AREAS || []).find((x) => x.prefix === m[1]) || {}).folder) || { label: m[1] }).label)})</span>` : ""; })()}`;
    const links = (keys) => keys.length ? keys.map(link).join(", ") : "<span class=\"ik-leise\">none</span>";
    // a premise in the section "Proof": its name without a link; the mouse over it lights the node and its edge (todo B137)
    const premiseName = (key) => `<span class="ik-praemisse" data-hl="${esc(key)}">${richHtml(cardName(key))}</span>${(() => { const m = /^[ct]\|([a-z]+):/.exec(key), here = CARD && /^[ct]\|([a-z]+):/.exec(CARD.key); return m && here && m[1] !== here[1] ? ` <span class="ik-gebiet">(${esc((unitOf(((window.GRAPH_AREAS || []).find((x) => x.prefix === m[1]) || {}).folder) || { label: m[1] }).label)})</span>` : ""; })()}`;
    // the name in the heading of the card with its stars: the last word and the stars do not break apart (todo B137); a
    // name whose last space lies inside <sub> or <sup> keeps the stars alone unbroken, as before
    const nameWithStars = (name, stars) => {
      const m = /^([\s\S]*\S)\s+(\S+)$/.exec(String(name)), open = (x) => (x.match(/<su[bp]>/g) || []).length - (x.match(/<\/su[bp]>/g) || []).length;
      if (!m || open(m[1]) !== 0) return `${richHtml(name)} ${stars}`;
      return `${richHtml(m[1])} <span class="ik-nowrap">${richHtml(m[2])} ${stars}</span>`;
    };
    const classTitle = (key) => {
      const it = MN.byKey && MN.byKey.get(key);
      let n = it && it.cn;
      if (!n && C && C.P && Z.folder) { const i = C.P.findIndex((_, k) => keyOfInside(k) === key); if (i >= 0 && C.cls && C.secs[C.cls[i]]) n = C.secs[C.cls[i]].name; }
      return n && n !== "Smaller classes" ? splitMsc(n.split(String.fromCharCode(10))[0]).title.split(":")[0].trim() : subareaName(n || "");
    };
    const section = (title, body, open, cls) => `<details class="ik-abschnitt${cls ? " " + cls : ""}"${open ? " open" : ""}><summary>${title}</summary><div class="ik-inhalt">${body}</div></details>`;
    function renderCard() {
      hlPremise(null, false);
      if (!CARD) { card.hidden = true; card.innerHTML = ""; renderAreaCard(); return; }
      const L = lookup(CARD.key);
      if (!L) { card.hidden = true; renderAreaCard(); return; }
      const e = L.e, imp = Math.max(1, Math.min(5, e.importance || 1)), cls = classTitle(CARD.key);
      const type = L.t ? "Theorem type" : "Concept type", kindName = cap(KIND_SHORT[e.kind] || e.kind || "");
      const E = entityIndex(), out = E.outOf.get(CARD.key) || [];
      let html = `<div class="ik-kopf">${CARD.back.length ? `<button class="ik-zurueck" title="Back to the previous card">‹ Back</button>` : ""}<button class="ik-zu zu-knopf" title="Close (Escape)">×</button></div>` +
        `<h3>${nameWithStars(e.name, starsHtml(imp, "ik-sterne"))}</h3><div class="ik-meta">${type}: ${esc(kindName)}${cls ? ` · <i>in ${esc(cls)}</i>` : ""}</div>`;
      if (e.who || e.year) html += `<div class="ik-meta">${e.kind === "conjecture" ? "Conjectured" : L.t ? "Proved" : "Introduced"} by ${esc(e.who || "?")}${e.year ? " (" + esc(String(e.year)) + ")" : ""}</div>`;
      const uses = [];
      if (L.t) {
        const used = out.filter((x) => x[2] === "proof").map((x) => x[1]);
        uses.push(section(`Used in the proofs of (${num(used.length)})`, links(used), CARD.dir === "out", "ik-folgen"));
        let body = (e.text ? `<p>${e.text}</p>` : "") + tex(e.formula) + `<p class="ik-zeile"><b>Concepts:</b> ${links((e.concepts || []).map((id) => keyOf(false, L.pre, id)))}</p>`;
        const main = [section("Statement", body, true)];
        const proofs = e.proofs || [], i = Math.min(CARD.proof || 0, Math.max(0, proofs.length - 1)), P = proofs[i];
        if (P) {
          const head = proofs.length > 1 ? `Proof <span class="ik-beweiswahl"><button data-proof-step="-1" title="Previous proof">‹</button> ${i + 1} of ${proofs.length}: ${esc(P.name || "Standard proof")} <button data-proof-step="1" title="Next proof">›</button></span>` : `Proof${P.name ? ": " + esc(P.name) : ""}`;
          let pb = (P.who || P.year) ? `<p class="ik-meta">${esc(P.who || "")}${P.year ? " (" + esc(String(P.year)) + ")" : ""}</p>` : "";
          const prem = (P.premises || []).map((id) => keyOf(true, L.pre, id));
          // the premises as names without links (todo B137: "man sollte hier das Klicken nicht nahelegen, und wenn, dann
          // sollte man nicht wegspringen, sondern das Gesehene vertiefen"); the mouse over a name lights the node and its
          // edge on the map (hlPremise)
          pb += prem.length ? `<p class="ik-zeile"><b>Premises (${num(prem.length)}):</b> ${prem.map(premiseName).join(", ")}</p>`
            : `<p class="ik-zeile ik-leise">${P.fromDefinitions ? "No premises: the proof uses only definitions and axioms of the area." : P.foundation || e.foundation ? "No premises in these graphs: the proof rests on a theory outside them (see the idea)." : "No premises."}</p>`;
          if (P.methods && P.methods.length) pb += `<p class="ik-zeile"><b>Methods:</b> ${P.methods.map((m) => esc(methodName(m))).join(", ")}</p>`;
          // the areas of the proof tree as text with the table of bars, no click; then the proof tree and the card "Areas of
          // this proof" as two buttons of the same look on lines of their own (todo B137, 7 November 2026; the switch
          // "Builds on …" and the button "Show all areas of this proof" were removed: the areas of a proof show on the map
          // while a theorem or a proof is selected, the card replaces the zoom out to all areas)
          if (TZ) {
            const T = proofTree(CARD.key, i);
            if (T.keys.size) pb += `<p class="ik-zeile ik-baut-auf">${buildsOn(T)}:</p>` + proofAreaTable(CARD.key, i);
            pb += `<p class="ik-zeile"><button class="ik-alle-gebiete" data-proof-tree title="The proof tree of this proof (also by a double click on the theorem or on a proof node)">Show proof tree</button></p>`;
            if (T.keys.size) pb += `<p class="ik-zeile"><button class="ik-alle-gebiete${AC.open ? " an" : ""}" data-proof-areamap title="${AC.open ? "Close" : "Open"} the small map of the areas of this proof">Areas of this proof</button></p>`;
          }
          if (P.idea) pb += `<details class="ik-idee"><summary>Idea of the proof</summary><p>${P.idea}</p></details>`;
          main.push(`<details class="ik-abschnitt" open><summary>${head}</summary><div class="ik-inhalt">${pb}</div></details>`);
        } else if (e.kind === "conjecture") main.push(section("Proof", `<p class="ik-leise">Open: a conjecture.</p>`, true));
        html += CARD.dir === "out" ? uses.join("") + main.join("") : main.join("") + uses.join("");
      } else {
        const inDef = out.filter((x) => x[2] === "def").map((x) => x[1]), inStmt = out.filter((x) => x[2] === "stmt").map((x) => x[1]);
        uses.push(section(`Used in the definitions of (${num(inDef.length)})`, links(inDef), CARD.dir === "out", "ik-folgen"));
        uses.push(section(`Used in the statements of (${num(inStmt.length)})`, links(inStmt), CARD.dir === "out", "ik-folgen"));
        let body = (e.text ? `<p>${e.text}</p>` : "") + tex(e.formula) + `<p class="ik-zeile"><b>Uses:</b> ${links((e.uses || []).map((id) => keyOf(false, L.pre, id)))}</p>`;
        const isA = [].concat(e.isA || []);
        if (isA.length) body += `<p class="ik-zeile"><b>Is a:</b> ${links(isA.map((id) => keyOf(false, L.pre, id)))}</p>`;
        const main = [section("Definition", body, true)];
        html += CARD.dir === "out" ? uses.join("") + main.join("") : main.join("") + uses.join("");
      }
      card.innerHTML = html;
      // hidden while the zoom into a theorem is open (it needs the whole picture)
      card.hidden = theoremOpen();
      card.scrollTop = 0;
      // measured after the layout and again when the fonts of KaTeX are loaded
      fitFormulas();
      requestAnimationFrame(fitFormulas);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitFormulas);
      renderAreaCard();
    }
    // the card for a node; the panel "Display" closes (they take turns); the view moves so that the node stays visible left
    // of the card
    function openCard(key, dir) {
      const back = CARD ? CARD.back : [];
      if (cardLink && CARD && CARD.key !== key) back.push({ key: CARD.key, dir: CARD.dir, proof: CARD.proof });
      CARD = { key, dir, proof: Z.pendingProof || 0, back: cardLink || (CARD && CARD.key === key) ? back : [] };
      Z.pendingProof = 0;
      // the areas of a proof: on after a click, off after a right click (spec 7 November 2026)
      PA.on = dir !== "out";
      const panel = document.getElementById("c-panel");
      if (panel && panel.classList.contains("offen")) { const x = document.getElementById("c-panel-close"); if (x) x.click(); }
      renderCard();
      requestAnimationFrame(() => keepVisible(key));
    }
    function closeCard(clearAll) { if (!CARD) return; CARD = null; renderCard(); if (clearAll) api.update(); }
    function keepVisible(key) {
      let pt = null;
      const it = MN.byKey && MN.byKey.get(key);
      if (Z.folder && C && C.P) { const i = C.P.findIndex((_, k) => keyOfInside(k) === key); if (i >= 0) pt = C.P[i]; }
      if (!pt && it && !Z.folder) pt = it;
      if (!pt || Z.anim) return;
      const V = visible(), s = V.s, F = freeRect(), right = F.cw - (card.hidden ? 16 : card.offsetWidth + 12 + 24), sx = (pt.x - V.x) / s, sy = (pt.y - V.y) / s;
      if (sx >= F.x0 && sx <= right && sy >= F.y0 && sy <= F.y1) return;
      const v = api.getView(), cx = (F.x0 + right) / 2, cy = (F.y0 + F.y1) / 2;
      animate({ x: v.x + (sx - cx) * s, y: v.y + (sy - cy) * s, w: v.w, h: v.h }, () => {}, () => {}, 500);
    }
    // a link in the card: select that node (also in another area; inside a focus another area gets the focus)
    function goCard(key) {
      const L = lookup(key);
      if (!L) return;
      cardLink = true;
      try {
        if (Z.folder) {
          const i = C && C.P ? C.P.findIndex((_, k) => keyOfInside(k) === key) : -1;
          if (i >= 0) { Z.marked = i; Z.markDir = "in"; openCard(key, "in"); applyChoice(); api.update(); }
          else if (L.a && INTER[L.a.folder]) { Z.pendingMark = key; zoomTo(L.a.folder, true); openCard(key, "in"); }
        } else selectNode(key, "in");
      } finally { cardLink = false; }
    }
    card.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const a = ev.target.closest("a[data-key]");
      if (a) { ev.preventDefault(); goCard(a.dataset.key); return; }
      if (ev.target.closest(".ik-zu")) { if (Z.folder && Z.marked != null) { Z.marked = null; closeCard(true); applyChoice(); api.update(); } else clearNode(); closeCard(true); return; }
      if (ev.target.closest(".ik-zurueck") && CARD && CARD.back.length) {
        const prev = CARD.back.pop(), back = CARD.back;
        cardLink = false; goCard(prev.key); if (CARD) { CARD.back = back; CARD.proof = prev.proof || 0; CARD.dir = prev.dir; renderCard(); }
        return;
      }
      const st = ev.target.closest("[data-proof-step]");
      if (st && CARD) {
        // the change in the card acts as a click on the proof node (spec 7 November 2026)
        const L = lookup(CARD.key), n = (L && L.e.proofs || []).length;
        if (n > 1) chooseProof(CARD.key, ((CARD.proof || 0) + +st.dataset.proofStep + n) % n);
        return;
      }
      if (ev.target.closest("[data-proof-areamap]") && CARD) { setAreaCard(!AC.open); return; }
      if (ev.target.closest("[data-proof-tree]") && CARD) { ev.preventDefault(); enterTheorem(CARD.key, CARD.proof || 0); return; }
    });
    ["pointerdown", "wheel", "dblclick"].forEach((t) => card.addEventListener(t, (ev) => ev.stopPropagation()));
    // ------------------------------------------------------------ the card "Areas of this proof" (todo B137, 7 November 2026)
    // User: "Show all areas contributing to this proof könnte eine eigene Karte werden, die etwas kompakter dasselbe zeigt
    // wie der Proof Tree"; chosen: variant C of the sketch skizzen/proof-areas-card.html (the map made small) with the
    // deepening in place of variant A. A floating card (schwebe-karte, moved at its head, × and Escape close it first),
    // at the bottom left of the zoom buttons beside the card of the entity. Title (theorem, proof, "Builds on n theorems
    // from k areas"), the regions of the running map (regions(): hexagonal cells and outlines of layout E2), the areas
    // touched in the colour of their group, the area of the theorem darker and outlined, the others pale; bands from point
    // to point with an arrow head at the using area. A click on an area lists its theorems of the tree below the picture
    // and makes its bands stand out; a second click takes it back; the picture does not move. The mouse over an area lights
    // the same area on the map, over a theorem of the list that theorem. It follows the change of the proof and of the
    // selection.
    const AC = { open: false, folder: null, sig: "" };
    const gk = document.createElement("aside");
    gk.className = "beweis-gebiete-karte schwebe-karte";
    gk.hidden = true;
    svg.parentNode.appendChild(gk);
    const GK_W = 338, GK_H = 250;
    // the keys of theorem-zoom.js ("<folder>:<id>") as keys of the card ("t|<prefix>:<id>")
    const cardKeyOfTree = (k) => { const i = k.indexOf(":"), a = areaOf(k.slice(0, i)); return "t|" + (a ? a.prefix : k.slice(0, i)) + ":" + k.slice(i + 1); };
    function setAreaCard(on) {
      AC.open = !!on; AC.folder = null; AC.sig = "";
      api.tip.hidden = true;
      renderCard();
      if (AC.open) requestAnimationFrame(keepClearOfAreaCard);
    }
    // the selected theorem stays visible: when the card covers it, the view pans so that it stands left of the card
    function keepClearOfAreaCard() {
      if (gk.hidden || !CARD || Z.anim) return;
      const S = selTheorem();
      if (!S) return;
      const V = visible(), s = V.s, B = svg.getBoundingClientRect(), r = gk.getBoundingClientRect();
      const sx = (S.x - V.x) / s + B.left, sy = (S.y - V.y) / s + B.top;
      if (sx < r.left - 30 || sx > r.right + 30 || sy < r.top - 30 || sy > r.bottom + 30) return;
      const F = freeRect(), right = r.left - B.left - 24, cx = (F.x0 + right) / 2, v = api.getView();
      animate({ x: v.x + (sx - B.left - cx) * s, y: v.y, w: v.w, h: v.h }, () => {}, () => {}, 500);
    }
    function renderAreaCard() {
      const L = CARD && AC.open && TZ ? lookup(CARD.key) : null, ps = (L && L.t && L.e.proofs) || [];
      if (!CARD) AC.open = false;
      const off = () => { gk.hidden = true; gk.innerHTML = ""; AC.sig = ""; };
      if (!L || !ps.length) { off(); return; }
      const i = Math.min(CARD.proof || 0, ps.length - 1), T = proofTree(CARD.key, i), list = regions();
      if (!T.keys.size || !list) { off(); return; }
      gk.hidden = false;
      const base = CARD.key + "#" + i + "#" + allAreas.length;
      if (!AC.sig.startsWith(base + "#")) AC.folder = null;
      const sig = base + "#" + (AC.folder || "");
      if (sig === AC.sig) return;
      AC.sig = sig;
      const P = ps[i], D0 = TZ.data();
      const proofLine = ps.length > 1 ? `Proof ${i + 1} of ${ps.length}: ${richHtml(P.name || "Standard proof")}` : richHtml(P.name || "Standard proof");
      gk.innerHTML = `<div class="gk-kopf"><span class="gk-titel">Areas of this proof</span><button class="gk-zu zu-knopf" title="Close (Escape)">×</button></div>` +
        `<div class="gk-satz">${richHtml(L.e.name)}</div><div class="gk-zeile">${proofLine}<br>${buildsOn(T)}</div>`;
      const hold = document.createElement("div");
      hold.className = "gk-bild";
      gk.appendChild(hold);
      const NSv = "http://www.w3.org/2000/svg", mk = (tag, attrs, parent) => { const e = document.createElementNS(NSv, tag); for (const a in attrs) e.setAttribute(a, attrs[a]); if (parent) parent.appendChild(e); return e; };
      const pic = mk("svg", { width: GK_W, height: GK_H, class: "gk-karte" }, hold);
      const colour = (f) => { const u = unitOf(f); return u && u.F ? u.F.color : "#9a9285"; };
      const nOf = (f) => T.byFolder.get(f) || 0, touched = (f) => f === T.folder || T.byFolder.has(f);
      const areaTipHtml = (f) => { const u = unitOf(f), m = nOf(f), own = f === T.folder; return `<b>${esc(u ? u.label : f)}</b><br>${num(m)} theorem${m === 1 ? "" : "s"} of this proof tree${own ? " besides the theorem itself" : ""}` + (m ? `<br><small>Click: ${AC.folder === f ? "fold its theorems again" : "list its theorems below"}</small>` : ""); };
      const tipOn = (node, html, enter, leave) => {
        node.addEventListener("mouseenter", (ev) => { api.tip.innerHTML = typeof html === "function" ? html() : html; api.tip.hidden = false; api.moveTip(ev); if (enter) enter(); });
        node.addEventListener("mousemove", api.moveTip);
        node.addEventListener("mouseleave", () => { api.tip.hidden = true; if (leave) leave(); });
      };
      // the same area lit on the map while the mouse is over it in the card
      const lightRegion = (f, on) => { const g = gHit && gHit.querySelector(`.zoom-region[data-folder="${f}"]`); if (g) g.classList.toggle("zeige", on); };
      const gM = mk("g", {}, pic);
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      allAreas.forEach((u, ai) => {
        const R = list[ai], f = u && u.folder && u.folder.folder;
        if (!R || !f || !R.fill) return;
        const on = touched(f), own = f === T.folder;
        const a = mk("path", { class: "gk-flaeche", d: R.fill, fill: colour(f), "fill-opacity": on ? (own ? 0.66 : 0.42) : 0.1 }, gM);
        mk("path", { class: "gk-umriss", d: R.outline, stroke: colour(f) }, gM);
        tipOn(a, on ? () => areaTipHtml(f) : `<b>${esc(u.label)}</b><br>not touched by this proof tree`, () => lightRegion(f, true), () => lightRegion(f, false));
        if (on && nOf(f)) a.addEventListener("click", (ev) => { ev.stopPropagation(); openAreaInCard(f); });
        if (on && R.box) { x0 = Math.min(x0, R.box.x0); y0 = Math.min(y0, R.box.y0); x1 = Math.max(x1, R.box.x1); y1 = Math.max(y1, R.box.y1); }
      });
      // the view: the box of the touched areas with a margin, in the proportions of the picture
      const pad = 0.06 * Math.max(x1 - x0, y1 - y0);
      x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
      let vw = x1 - x0, vh = y1 - y0;
      if (vw / vh < GK_W / GK_H) { const nw = (vh * GK_W) / GK_H; x0 -= (nw - vw) / 2; vw = nw; } else { const nh = (vw * GK_H) / GK_W; y0 -= (nh - vh) / 2; vh = nh; }
      pic.setAttribute("viewBox", `${x0.toFixed(1)} ${y0.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`);
      const kk = vw / GK_W; // units per pixel
      const ownR = list[allAreas.indexOf(unitOf(T.folder))];
      if (ownR) mk("path", { class: "gk-eigen-umriss", d: ownR.outline }, gM);
      // bands from point to point, wide at the used area, narrow with an arrow head at the using one, slightly bent to one
      // side so that bands in both directions do not cover each other (as in the sketch)
      const gB = mk("g", {}, pic), gN = mk("g", {}, pic), R0 = 9 * kk;
      const bandW = (m) => Math.min(13, 1.6 + 1.6 * Math.sqrt(m)) * kk;
      const bez = (p0, c0, c1, p1, t) => { const v = 1 - t; return { x: v * v * v * p0.x + 3 * v * v * t * c0.x + 3 * v * t * t * c1.x + t * t * t * p1.x, y: v * v * v * p0.y + 3 * v * v * t * c0.y + 3 * v * t * t * c1.y + t * t * t * p1.y }; };
      const bands = [...T.edges].map(([key, m]) => { const [from, to] = key.split(">"); return { from, to, n: m }; }).sort((p, q) => q.n - p.n);
      bands.slice().reverse().forEach((b) => {
        const s = unitOf(b.from), t = unitOf(b.to);
        if (!s || !t) return;
        const dx = t.x - s.x, dy = t.y - s.y, d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d;
        const p0 = { x: s.x + ux * R0, y: s.y + uy * R0 }, p1 = { x: t.x - ux * (R0 + 1.5 * kk), y: t.y - uy * (R0 + 1.5 * kk) };
        const bend = 0.18 * d, cx = -uy * bend, cy = ux * bend;
        const c0 = { x: p0.x + dx / 3 + cx, y: p0.y + dy / 3 + cy }, c1 = { x: p1.x - dx / 3 + cx, y: p1.y - dy / 3 + cy };
        const w0 = bandW(b.n), w1 = w0 * 0.35, aw = Math.max(7 * kk, 0.6 * w0), N = 40, pts = [];
        for (let j = 0; j <= N; j++) pts.push(bez(p0, c0, c1, p1, j / N));
        let end = N;
        while (end > 2 && Math.hypot(pts[end].x - p1.x, pts[end].y - p1.y) < 1.15 * aw) end--;
        const left = [], right = [];
        for (let j = 0; j <= end; j++) {
          const a = pts[Math.max(0, j - 1)], c = pts[Math.min(N, j + 1)], ex = c.x - a.x, ey = c.y - a.y, e = Math.hypot(ex, ey) || 1;
          const w = (w0 + (w1 - w0) * (j / end)) / 2, nx = -ey / e, ny = ex / e;
          left.push({ x: pts[j].x + nx * w, y: pts[j].y + ny * w }); right.push({ x: pts[j].x - nx * w, y: pts[j].y - ny * w });
        }
        const F = (q) => q.x.toFixed(2) + "," + q.y.toFixed(2);
        const cls = AC.folder ? (b.from === AC.folder || b.to === AC.folder ? " betont" : " blass") : "";
        const bp = mk("path", { class: "gk-band" + cls, d: "M" + left.map(F).join("L") + "L" + right.reverse().map(F).join("L") + "Z" }, gB);
        const q = pts[end], hx = p1.x - q.x, hy = p1.y - q.y, hd = Math.hypot(hx, hy) || 1, tx = hx / hd, ty = hy / hd;
        mk("path", { class: "gk-spitze" + cls, d: `M${F(p1)}L${F({ x: q.x - (ty * aw) / 2, y: q.y + (tx * aw) / 2 })}L${F({ x: q.x + (ty * aw) / 2, y: q.y - (tx * aw) / 2 })}Z` }, gB);
        tipOn(bp, `<b>${esc(s.label)} → ${esc(t.label)}</b><br>${num(b.n)} premise${b.n === 1 ? "" : "s"} of this proof tree from ${esc(s.label)} used in ${esc(t.label)}`);
      });
      // the points of the touched areas with their symbol and the number of theorems of the tree
      allAreas.forEach((u) => {
        const f = u && u.folder && u.folder.folder;
        if (!f || !touched(f)) return;
        const g = mk("g", { class: "gk-gebiet" + (AC.folder === f ? " offen" : "") + (nOf(f) ? " klappbar" : ""), "data-folder": f, transform: `translate(${u.x.toFixed(2)},${u.y.toFixed(2)})` }, gN);
        if (AC.folder === f) mk("circle", { r: (R0 + 4.5 * kk).toFixed(3), fill: "none", stroke: colour(f), "stroke-width": (2.5 * kk).toFixed(3) }, g);
        mk("circle", { class: "gk-punkt", r: R0.toFixed(3), fill: colour(f), stroke: "#fff", "stroke-width": kk.toFixed(3) }, g);
        if (window.AREA_LAYOUT) mk("g", {}, g).innerHTML = window.AREA_LAYOUT.symbolMarkup(window.AREA_LAYOUT.SYMBOL[f], R0, colour(f));
        if (f === T.folder) mk("circle", { r: (R0 + 2.5 * kk).toFixed(3), fill: "none", stroke: "#2b2620", "stroke-width": (2 * kk).toFixed(3) }, g);
        if (nOf(f)) {
          const z = mk("text", { class: "gk-zahl", x: (R0 * 0.8).toFixed(2), y: (-R0 * 0.8).toFixed(2) }, g);
          z.style.fontSize = (10.5 * kk).toFixed(3) + "px"; z.style.strokeWidth = (3 * kk).toFixed(3) + "px";
          z.textContent = num(nOf(f));
        }
        tipOn(g, () => areaTipHtml(f), () => lightRegion(f, true), () => lightRegion(f, false));
        if (nOf(f)) g.addEventListener("click", (ev) => { ev.stopPropagation(); openAreaInCard(f); });
      });
      // deepening in place: the theorems of the tree in the area opened, below the picture; stars in the shade of their
      // subarea, ordered by the steps below the theorem, then importance, then name; the mouse over a row lights the theorem
      if (AC.folder && nOf(AC.folder)) {
        const f = AC.folder, u = unitOf(f), fills = classFills(f), plainName = (x) => String(D0.get(x).name).replace(/<[^>]+>/g, "");
        const keys = [...T.keys].filter((x) => D0.folderOf(x) === f).sort((p, q) => T.depth.get(p) - T.depth.get(q) || (D0.get(q).importance || 0) - (D0.get(p).importance || 0) || plainName(p).localeCompare(plainName(q)));
        const shade = (x) => { const it = MN.byKey && MN.byKey.get(cardKeyOfTree(x)); return it && fills[it.ci] ? fills[it.ci].fill : colour(f); };
        const star = (x) => { const t = D0.get(x), c = shade(x), conj = t.kind === "conjecture"; return `<svg width="12" height="12" viewBox="-6 -6 12 12"><path d="${window.NODE_SHAPES.path(t.kind, 5)}" fill="${conj ? "#fff" : c}" stroke="${conj ? c : "none"}"/></svg>`; };
        const m = nOf(f), box = document.createElement("div");
        box.className = "gk-liste";
        box.style.setProperty("--gc", colour(f));
        box.innerHTML = `<div class="gk-liste-kopf"><b>${esc(u ? u.label : f)}</b>: ${num(m)} theorem${m === 1 ? "" : "s"} of this proof tree${f === T.folder ? " besides the theorem itself" : ""} <span class="gk-leise">· steps below the theorem</span></div>` +
          `<div class="gk-zeilen${keys.length > 9 ? " zwei" : ""}">` + keys.map((x) => `<div class="gk-zeile" data-key="${esc(x)}">${star(x)}<span class="gk-name">${richHtml(D0.get(x).name)}</span><span class="gk-schritt">${T.depth.get(x)}</span></div>`).join("") + "</div>";
        gk.appendChild(box);
        box.querySelectorAll(".gk-zeile").forEach((row) => {
          const x = row.dataset.key, t = D0.get(x), d = T.depth.get(x);
          tipOn(row, () => entityTipCls(t.name, classTitle(cardKeyOfTree(x)), t.kind, t.importance) + `<br><small>${d} step${d === 1 ? "" : "s"} below the theorem</small>`, () => hlPremise(cardKeyOfTree(x), true), () => hlPremise(null, false));
        });
      }
    }
    function openAreaInCard(f) {
      AC.folder = AC.folder === f ? null : f;
      api.tip.hidden = true;
      renderAreaCard();
    }
    gk.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (ev.target.closest(".gk-zu")) setAreaCard(false);
    });
    ["pointerdown", "wheel", "dblclick", "contextmenu"].forEach((t) => gk.addEventListener(t, (ev) => ev.stopPropagation()));
    // Escape closes the card first (after an open panel "Display", whose handler was registered before), as the panel does
    window.addEventListener("keydown", (ev) => {
      const t = ev.target, typing = t && (t.tagName === "TEXTAREA" || (t.tagName === "INPUT" && /^(text|search)$/.test(t.type)));
      if (ev.key !== "Escape" || typing || !AC.open || gk.hidden || theoremOpen()) return;
      setAreaCard(false);
      ev.stopImmediatePropagation();
    }, true);
    // The mouse over a premise in the card of the entity (or over a theorem in the list of the card "Areas of this proof"):
    // the node and its edge into the theorem stand out on the map (todo B137: deepen in place instead of jumping). On the
    // map the node of the map and its line (data-from); in focus the node inside and its line, or for a premise of another
    // area the lines to that area and its region.
    const HL = [];
    function hlPremise(key, on) {
      HL.splice(0).forEach(([x, c]) => x.classList.remove(c));
      if (!on || !key) return;
      const add = (x, c = "ik-hl") => { if (x) { x.classList.add(c); HL.push([x, c]); } };
      const sel = (g) => (g ? [...g.querySelectorAll("line[data-from]")].filter((l) => l.dataset.from === key) : []);
      if (Z.folder && C && C.P) {
        const i = C.P.findIndex((_, j) => keyOfInside(j) === key);
        if (i >= 0) {
          add(C.nodeEls[i]);
          (C.lines || []).forEach((l) => { if (l.kind === "proof" && l.a === i && l.b === Z.marked) add(l.line); });
        } else {
          const L = lookup(key), f = L && L.a && L.a.folder;
          (C.outLines || []).forEach((x) => { if (x.kind === "proof" && x.node === Z.marked && !x.out && x.ou && x.ou.folder && x.ou.folder.folder === f) add(x.el); });
          if (f && f !== Z.folder) add(gHit && gHit.querySelector(`.zoom-region[data-folder="${f}"]`), "zeige");
        }
        sel(C.gProof).forEach((l) => add(l));
      } else {
        const it = MN.byKey && MN.byKey.get(key);
        if (it) add(it.g);
        sel(MN.gE).forEach((l) => add(l));
        if (!it || !it.vis) { const L = lookup(key); if (L && L.a) add(gHit && gHit.querySelector(`.zoom-region[data-folder="${L.a.folder}"]`), "zeige"); }
      }
    }
    card.addEventListener("mouseover", (ev) => { const p = ev.target.closest("[data-hl]"); if (p) hlPremise(p.dataset.hl, true); });
    card.addEventListener("mouseout", (ev) => { const p = ev.target.closest("[data-hl]"); if (p && !(ev.relatedTarget && p.contains(ev.relatedTarget))) hlPremise(null, false); });
    // the choice of the chips of the nodes (inner, kinds) for a node of the map, as hiddenNodes inside an area
    // test switch "Show all nodes" (user, 7 November 2026): every node of the map shows, whatever the zoom, still
    // filtered by the chips of the nodes; the points and names of the areas and the landmarks are hidden (class
    // alle-knoten); address &allnodes=1
    const setAllNodes = (on) => { Z.allNodes = !!on; svg.classList.toggle("alle-knoten", Z.allNodes); };
    const kindShown = (it) => (Z.inner === "both" || Z.inner === it.grp) && inSel(Z.kinds, it.kind);
    function drawMapNodes() {
      if (MN.g) MN.g.remove();
      if (MN.gc) MN.gc.remove();
      MN.g = MN.gc = null; MN.items = []; MN.areas = []; MN.alpha = {};
      if (!api.isMap() || !Object.keys(MAPDATA).length || !ZL) return;
      const EL = api.layoutE(), D0 = TZ && TZ.data();
      if (!EL || !D0) return;
      smoothUnits(EL);
      MN.gc = el("g", { class: "karten-klassen" });
      const sek = svg.querySelector("g.sektoren");
      svg.insertBefore(MN.gc, sek ? sek.nextSibling : svg.firstChild);
      MN.g = el("g", { class: "karten-knoten" });
      svg.insertBefore(MN.g, svg.querySelector("g.knoten-alle"));
      MN.defs = el("defs", {}, MN.gc);
      allAreas.forEach((u, ai) => {
        const folder = u.folder && u.folder.folder, AP = folder && INTER[folder] && areaPlaces(folder);
        if (!AP) return;
        const { g, P0, fm, V, P, base } = AP;
        const A = { u, folder, g, P0, fm, base, w: Math.max(Math.max(...g.poly.map((q) => q.x)) - Math.min(...g.poly.map((q) => q.x)), Math.max(...g.poly.map((q) => q.y)) - Math.min(...g.poly.map((q) => q.y))), built: false, a: 0, layer: null, names: [] };
        A.items = [];
        MN.areas.push(A);
        const rs = P.map((p) => p.r).sort((x, y) => x - y), rMed = rs[Math.floor(rs.length / 2)] || 1;
        P.forEach((p) => {
          const id = p.n[0], imp = nodeImportance(folder, id, D0), d = nodeData(folder, id, D0);
          if (!d) return;
          // the kind of the data first, so that a new kind needs no new layouts (7 November 2026)
          const kind = d.kind || p.vn.kind, rg = rMed * (Z.byImp ? IMP_FACTOR[imp - 1] : 1);
          const gi = el("g", { class: "mk-knoten stufe-" + imp }, MN.g);
          const sh = el("g", {}, gi);
          const f = shape(sh, kind, rg, depthFill(base, p.vn.depth, V.maxDepth));
          f.style.stroke = depthStroke(base, p.vn.depth, V.maxDepth);
          gi.addEventListener("mouseenter", (ev) => { const ci = p.vn.cls, cn = ci != null && P0.classes[ci] ? P0.classes[ci].name : ""; api.tip.innerHTML = entityTip(d.name, folder, cn, kind, imp); api.tip.hidden = false; api.moveTip(ev); });
          gi.addEventListener("mousemove", api.moveTip);
          gi.addEventListener("mouseleave", () => { api.tip.hidden = true; });
          // a click selects the node with its edges into it, a right click with its edges out of it (S4); a double click on a
          // theorem opens the zoom into it (7 November 2026); the area is no longer opened by a click on a node
          const nkey = (isT(id) ? "t|" : "c|") + (/^[a-z]+:/.test(isT(id) ? id.slice(2) : id) ? (isT(id) ? id.slice(2) : id) : (areaOf(folder) || {}).prefix + ":" + (isT(id) ? id.slice(2) : id));
          gi.addEventListener("contextmenu", (ev) => { ev.preventDefault(); ev.stopPropagation(); if (api.dragged()) return; api.tip.hidden = true; selectNode(nkey, "out", ev); });
          gi.dataset.key = nkey;
          gi.addEventListener("click", (ev) => { ev.stopPropagation(); if (api.dragged() || ev.detail > 1) return; api.tip.hidden = true; selectNode(nkey, "in", ev); });
          // a double click on a theorem opens the zoom into it (7 November 2026), with the proof chosen in the card
          gi.addEventListener("dblclick", (ev) => { ev.stopPropagation(); if (api.dragged() || !isT(id)) return; api.tip.hidden = true; const pr = proofForDouble(nkey); if (!selNode || selNode.key !== nkey) { selectNode(nkey, "in"); if (CARD) CARD.proof = pr; } enterTheorem(nkey, pr); });
          MN.items.push({ ci: p.vn.cls, cn: p.vn.cls != null && P0.classes[p.vn.cls] ? P0.classes[p.vn.cls].name : "", g: gi, sh, A, x: p.x, y: p.y, rg, imp, kind, grp: isT(id) ? "theorems" : "concepts", name: d.name, text: null, rs: 0, key: gi.dataset.key });
        });
      });
      // the nodes of each area, the most important first (within a level in the order of the layout)
      MN.items.forEach((it, i) => { it.ord = i; it.A.items.push(it); });
      MN.byKey = new Map(MN.items.map((it) => [it.key, it]));
      MN.areas.forEach((A) => A.items.sort((x, y) => y.imp - x.imp));
      updateMapNodes();
      if (!Z.folder) syncNodeBoxes();
    }
    function updateMapNodes() {
      if (!MN.g) return;
      const zoomed = svg.classList.contains("gezoomt");
      MN.g.style.display = MN.gc.style.display = zoomed ? "none" : "";
      if (zoomed) syncProofUI();
      const s = api.scale(), f = api.fit().w / api.getView().w, V = visible(), m = 20 * s, view = api.getView();
      // the points of the areas grow with the map only up to MN_PT_MAX times; beyond that their shape, symbol and the
      // distance of their name keep the size on the screen (user's picture, 6 November 2026: at 7 times a point covered the
      // nodes of its area); inside a zoomed area as before
      // the points of the areas keep their size on the screen at every zoom, also in focus, at most about 40 px across (user,
      // 7 November 2026: "Gebietsknoten sollen niemals so groß erscheinen"); symbol and distance of the name alike
      const sNow = api.scale();
      allAreas.forEach((u) => {
        if (!u.g) return;
        const kp = Math.min(1 / Math.max(f, 1e-6), (20 * sNow) / Math.max(1e-6, u.r || 10));
        u.g.querySelectorAll(":scope > .form, :scope > .symbol-mark").forEach((e) => { if (kp === 1) e.removeAttribute("transform"); else e.setAttribute("transform", `scale(${kp.toFixed(4)})`); });
        u.g.querySelectorAll(":scope > text").forEach((t) => {
          const x = +t.getAttribute("x") || 0, y = +t.getAttribute("y") || 0;
          if (kp === 1) t.removeAttribute("transform"); else t.setAttribute("transform", `translate(${(x * (kp - 1)).toFixed(2)},${(y * (kp - 1)).toFixed(2)})`);
        });
      });
      if (zoomed) return;
      svg.classList.toggle("karte-tief", f >= 2.5);
      // the classes of each area: fade in by its size on the screen; built when first needed
      MN.areas.forEach((A) => {
        const w = A.w / s, a = Math.max(0, Math.min(1, (w - MN_CLS0) / (MN_CLS1 - MN_CLS0)));
        A.a = a; MN.alpha[A.folder] = a;
        // the classes (sub-areas) are not shown on the map; they appear only when jumping into the area by a click (user,
        // 7 November 2026)
        // the point of the area steps back as its own map appears (inside the area it is hidden as well)
        // all points of the areas alike (user, 7 November 2026: no fading by the size of the area on the screen)
        if (A.u.g) A.u.g.style.opacity = "";
      });
      // Which nodes show (user, 7 November 2026: "Beim Zoomen werden jederzeit so viele Knoten angezeigt wie gut Platz haben,
      // bei gewählter Knoten- und Schriftgröße"): among all nodes in the picture, the most important
      // first (within a level in the order of the layout), a node shows if its shape keeps a distance of about one line of
      // names (1.2 × the font size) from every node already shown. So the density follows the room on the screen, the
      // slider "Entities" and the slider "Font size", in all areas alike. "Show all nodes" shows every node chosen.
      const fsPx = 11 * (state.fontSize || 1), pad = 1.2 * fsPx, CELL = 40, grid = new Map(), cand = [];
      let rMax = 0;
      MN.items.forEach((it) => {
        it.vis = false;
        if (!(it.x > V.x - m && it.x < V.x + V.w + m && it.y > V.y - m && it.y < V.y + V.h + m)) return;
        // constant size on the screen at every zoom, as inside the area (user, 7 November 2026)
        it.rs = window.NODE_SHAPES.radius(Z.byImp ? it.imp : 3) * Z.nodeSize;
        it.sx = (it.x - V.x) / s; it.sy = (it.y - V.y) / s;
        cand.push(it);
      });
      cand.sort((p, q) => q.imp - p.imp || p.ord - q.ord);
      cand.forEach((it) => {
        if (!Z.allNodes) {
          const reach = it.rs + rMax + pad, c0 = Math.floor((it.sx - reach) / CELL), c1 = Math.floor((it.sx + reach) / CELL), r0 = Math.floor((it.sy - reach) / CELL), r1 = Math.floor((it.sy + reach) / CELL);
          for (let cx = c0; cx <= c1; cx++) for (let cy = r0; cy <= r1; cy++) {
            const list = grid.get(cx + "," + cy);
            if (list && list.some((q) => Math.hypot(q.sx - it.sx, q.sy - it.sy) < it.rs + q.rs + pad)) return;
          }
        }
        // the places are found for all kinds and levels together (user, 7 November 2026: "Erst berechnen, welche Knoten
        // angezeigt werden könnten, wenn alle Typen angezeigt werden. Wenn man dann einen Typ abwählt, bleiben die anderen
        // stehen."); the chips only hide nodes, they never let others move up
        it.vis = kindShown(it) && showGrp(it.grp) && inSel(Z.imp, String(it.imp));
        rMax = Math.max(rMax, it.rs);
        const key = Math.floor(it.sx / CELL) + "," + Math.floor(it.sy / CELL);
        if (!grid.has(key)) grid.set(key, []);
        grid.get(key).push(it);
      });
      // Entities first (user, 7 November 2026, screenshot 26: "Sobald Entitäten sichtbar sind, haben sie Vorrang vor
      // Gebietsknoten, die ausgegraut werden und in den Hintergrund rücken. Label dürfen sie überdecken."): while at least one
      // node shows, the points of the areas (shape, symbol, name) are greyed (class entitaeten-sichtbar) and the layer of
      // the nodes lies above them; they stay clickable where no node covers them
      const anyVis = MN.items.some((it) => it.vis), gPts = svg.querySelector("g.knoten-alle");
      svg.classList.toggle("entitaeten-sichtbar", anyVis);
      if (gPts && gPts.parentNode === MN.g.parentNode) {
        if (anyVis && gPts.nextSibling !== MN.g) svg.insertBefore(MN.g, gPts.nextSibling);
        else if (!anyVis && MN.g.nextSibling !== gPts) svg.insertBefore(MN.g, gPts);
      }
      // the selected node and its partners show in any case (S4); "Show all edges" draws edges also of nodes not shown
      if (selNode && MN.byKey) {
        const force = [selNode.key].concat(selPartners().map((e) => (selNode.dir === "out" ? e[1] : e[0])));
        const fs = new Set(force);
        force.forEach((k) => { const it = MN.byKey.get(k); if (!it) return; it.vis = true; it.rs = window.NODE_SHAPES.radius(Z.byImp ? it.imp : 3) * Z.nodeSize * (k === selNode.key ? 1.6 : 1); });
        MN.items.forEach((it) => { it.partner = fs.has(it.key); it.g.classList.toggle("gewaehlt", it.key === selNode.key); it.g.classList.toggle("partner", it.partner); });
      } else MN.items.forEach((it) => { it.partner = false; it.g.classList.remove("gewaehlt", "partner"); });
      // the other entities and their names step back while a node is selected (user, 7 November 2026)
      svg.classList.toggle("knoten-auswahl", !!selNode);
      MN.items.forEach((it) => {
        it.g.style.display = it.vis ? "" : "none";
        if (!it.vis) return;
        it.g.setAttribute("transform", `translate(${it.x.toFixed(2)},${it.y.toFixed(2)}) scale(${s.toFixed(5)})`);
        it.sh.setAttribute("transform", `scale(${(it.rs / it.rg).toFixed(5)})`);
      });
      drawEntityEdges();
      syncProofUI();
      if (!MN.pending) { MN.pending = true; requestAnimationFrame(() => requestAnimationFrame(() => { MN.pending = false; placeMapNodeNames(); })); }
    }
    // names: at most 400 nodes, the more important first; a name takes the first free place among right, left, below,
    // above, the four diagonals and right or left moved by 0.6 lines up or down (user, 7 November 2026: "Sobald Platz ist:
    // Label anzeigen"), not over other names, the shapes of the nodes, the names of the groups or the landmarks; the points
    // and names of the areas are obstacles only while no node shows (then there are no names of nodes anyway)
    function placeMapNodeNames() {
      if (!MN.g || svg.classList.contains("gezoomt")) return;
      // nodes pushed aside by the names of more important nodes at the last placement show again
      MN.items.forEach((it) => { if (it.text) it.text.style.visibility = "hidden"; if (it.pushed) { it.pushed = false; if (it.vis) it.g.style.display = ""; } });
      const f = api.fit().w / api.getView().w;
      // the selected node and its partners are named first (user, 7 November 2026)
      const cand = MN.items.filter((it) => it.vis).sort((a, b) => (b.partner ? 1 : 0) - (a.partner ? 1 : 0) || b.imp - a.imp || a.ord - b.ord).slice(0, 400);
      if (!cand.length) return;
      const meets = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
      const R = svg.getBoundingClientRect();
      const areaSel = svg.classList.contains("entitaeten-sichtbar") ? "" : "g.knoten-alle .knoten text, g.knoten-alle .knoten .form, ";
      const taken = [...svg.querySelectorAll(areaSel + "text.gruppe-name, text.mk-klassenname")].filter((t) => t.style.visibility !== "hidden" && getComputedStyle(t).display !== "none").map((t) => t.getBoundingClientRect()).filter((b) => b.width);
      // the shapes of the nodes are obstacles as well; each entry knows its node, so that a more important name may push a
      // less important node aside (see below)
      const shapes = cand.map((it) => ({ b: it.sh.getBoundingClientRect(), it }));
      taken.push(...shapes);
      // the proof nodes of the selected theorem are obstacles as well
      svg.querySelectorAll(":scope > g.beweis-knoten .bk").forEach((e) => taken.push(e.getBoundingClientRect()));
      const PLACES = (r) => { const d = r * 0.75 + 2, lh = 0.6 * 12; return [[r + 3, 3.5, "start"], [-r - 3, 3.5, "end"], [0, r + 10, "middle"], [0, -r - 3, "middle"],
        [d, d + 8, "start"], [-d, d + 8, "end"], [d, -d, "start"], [-d, -d, "end"],
        [r + 3, 3.5 - lh, "start"], [r + 3, 3.5 + lh, "start"], [-r - 3, 3.5 - lh, "end"], [-r - 3, 3.5 + lh, "end"]]; };
      const inside = (b) => b.left >= R.left && b.right <= R.right && b.top >= R.top && b.bottom <= R.bottom;
      cand.forEach((it) => {
        if (it.pushed) return;
        if (!it.text) { it.text = richText(el("text", { class: "mk-name" }, it.g), cutName(it.name, 30)); }
        const t = it.text, places = PLACES(it.rs);
        const at = ([x, y, anchor]) => { t.setAttribute("x", x); t.setAttribute("y", y); t.setAttribute("text-anchor", anchor); t.style.visibility = ""; return t.getBoundingClientRect(); };
        let ok = false;
        for (const pl of places) {
          const b = at(pl);
          if (!inside(b) || taken.some((o) => o.it !== it && meets(b, o.b || o))) continue;
          taken.push(b); ok = true; break;
        }
        // Names of important nodes first (user, 7 November 2026, screenshot 26: "Fermats Last Theorem hätte auch jetzt schon
        // Platz und wird nicht angezeigt"): the places of the nodes keep only the distance of one line from other shapes,
        // so in dense regions every place of a name touches some small node. A node of importance 4 or 5 whose name finds
        // no free place takes the first place that only covers less important nodes without names; those nodes are hidden
        // until the next placement.
        if (!ok && it.imp >= 4) for (const pl of places) {
          const b = at(pl);
          if (!inside(b)) continue;
          const hits = taken.filter((o) => o.it !== it && meets(b, o.b || o));
          if (!hits.every((o) => o.it && o.it.imp < it.imp && !(o.it.text && o.it.text.style.visibility !== "hidden"))) continue;
          hits.forEach((o) => { o.it.pushed = true; o.it.g.style.display = "none"; taken.splice(taken.indexOf(o), 1); });
          taken.push(b); ok = true; break;
        }
        t.style.visibility = ok ? "" : "hidden";
      });
    }

    // ------------------------------------------------------------ size of the points of the other areas while zoomed
    // the points would grow with the zoom; they keep about the size they have on the whole map
    const pointScale = () => { const zf = parseFloat(svg.style.getPropertyValue("--zf")) || 1; return Math.min(1, zf); };
    let viewPending = false;
    let dropping = false;
    function onView() {
      if (Z.folder && !Z.anim && !dropping && performance.now() - (Z.focusT || 0) > 1500) {
        const B = areaBox(Z.folder), s = api.scale();
        if (B && Math.max(B.x1 - B.x0, B.y1 - B.y0) / s < FOCUS_MIN_PX) { dropping = true; requestAnimationFrame(() => { dropping = false; if (Z.folder) zoomOut(true); }); }
      }
      svg.style.setProperty("--zp", pointScale().toFixed(4));
      // also in focus: the points of the areas keep their size on the screen
      if (MN.g) updateMapNodes();
      if (!C || Z.anim || Z.trans || viewPending) return;
      viewPending = true;
      requestAnimationFrame(() => { viewPending = false; if (C && !Z.anim && !Z.trans) { placeOutside(); if (Z.geo && Math.abs(api.getView().w - Z.geo.tv.w) < 1e-6 * Z.geo.tv.w) fitRings(); placeNeighbours(); labelInside(); markInside(); } });
    }

    // ------------------------------------------------------------ toolbar and panel while zoomed
    // The path in the heading (user, 5 November 2026): "Landscape of Mathematics › <group> › <area>" in the font of the title;
    // "Landscape of Mathematics" stays the title and leads back to the map as a link while zoomed (or brings the moved map back
    // into view); the group without its MSC classes, in its colour; the ⓘ stays behind the title
    let titleLink = null, titlePath = null;
    function setupTitle() {
      const h1 = document.querySelector("header.leiste h1");
      if (!h1) return;
      const tn = [...h1.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
      if (!tn) return;
      titleLink = document.createElement("a");
      titleLink.className = "zoom-titel-link";
      titleLink.textContent = tn.textContent.trim();
      titleLink.title = "back to the whole map (Escape)";
      h1.replaceChild(titleLink, tn);
      h1.insertBefore(document.createTextNode(" "), titleLink.nextSibling);
      titlePath = document.createElement("span");
      titlePath.className = "zoom-titel-pfad";
      h1.appendChild(titlePath);
      titleLink.addEventListener("click", (ev) => { ev.preventDefault(); if (Z.folder) zoomOut(true); else recentre(); });
      titlePath.addEventListener("click", (ev) => { if (!ev.target.closest(".zoom-gebiet-link")) return; ev.preventDefault(); closeTheorem(true); });
    }
    function updateTitle() {
      if (!titleLink) return;
      titleLink.classList.toggle("aktiv", !!Z.folder || !!Z.shifted);
      if (!Z.folder) { titlePath.innerHTML = ""; return; }
      const zu = unitOf(Z.folder), group = zu.F.name.replace(/\s*\([^)]*\)\s*$/, "");
      // in the zoom into a theorem (todo B115): › <theorem>, the area a link back into the area
      const th = theoremOpen() && TH.ctl.info();
      const area = th ? `<a class="zoom-gebiet zoom-gebiet-link" href="#" title="Back into the area (Escape)">${esc(zu.label)}</a>` : `<span class="zoom-gebiet">${esc(zu.label)}</span>`;
      titlePath.innerHTML = ` › <span class="zoom-gruppe" style="color:${zu.F.color}">${esc(group)}</span> › ${area}` + (th ? ` › <span class="zoom-satz">${esc(th.name)}</span>` : "");
    }
    setupTitle();
    // Toolbar while zoomed (user, 5 November 2026): row 2 the layout of the inside and the kinds of nodes, row 3 (after the
    // display of borders, gap, grid and labels) the edges and the size of the nodes. The page (area-graph.js) hides the
    // controls that have no effect while zoomed (data-only="map") and shows those for the zoom (data-only="zoom").
    // Kinds of nodes: the kinds of the concepts and of the theorems of the area, with numbers, each kind as a check box
    // under a check box of its group (concepts, theorems); a group box switches all its kinds, partly chosen it is
    // indeterminate. At least one kind stays chosen. Only the drawing changes, not the layout.
    const GROUPS = [["concepts", "concepts"], ["theorems", "theorems"]];
    // short names of the kinds in the toolbar (the legend keeps the plural names)
    const KIND_SHORT = { objekt: "class of objects", eigenschaft: "property", morphismus: "map", konstruktion: "construction", invariante: "invariant", einzelobjekt: "individual object", relation: "relation", problem: "problem", theorem: "theorem", lemma: "lemma", corollary: "corollary", conjecture: "conjecture", axiom: "axiom" };
    // one sentence per kind of node (user, 7 November 2026: the kinds "sollten im Tooltip erklärt werden"); in the tooltips
    // of the chips of the kinds, kept here so that the tooltips of the nodes can use them later
    const KIND_HELP = {
      objekt: "A class of things defined by a condition: the definition says when something belongs to it (group, category, topological space).",
      konstruktion: "A way of making a new thing from given ones (polynomial ring R[x] from R, localisation, Spec A, fibre product).",
      einzelobjekt: "One particular thing, not a class of things (the Monster group, the Petersen graph, π).",
      eigenschaft: "A condition a thing may or may not satisfy (prime, compact, abelian).",
      invariante: "A quantity or object assigned to a thing that does not change under isomorphism (degree, genus, Euler characteristic).",
      relation: "A relationship between two or more things (divides, congruent, isomorphic, homotopic).",
      morphismus: "A map between things, usually preserving structure (homomorphism, continuous map, functor).",
      problem: "A posed task: to find, decide or optimise something (halting problem, boundary value problem, travelling salesman).",
      theorem: "A proven statement of standing in its own right.",
      lemma: "A proven auxiliary statement, used mainly to prove other theorems.",
      corollary: "A statement that follows quickly from a theorem.",
      axiom: "A statement assumed without proof as a starting point.",
      conjecture: "A statement believed true but not yet proven.",
    };
    // order of the chips of the kinds: things, then statements about them, then tasks; theorems by standing
    const KIND_ORDER = ["objekt", "einzelobjekt", "konstruktion", "eigenschaft", "invariante", "relation", "morphismus", "problem", "axiom", "theorem", "lemma", "corollary", "conjecture"];
    // labels of the controls in sentence case (user, 7 November 2026): only the first word capitalised
    const cap = (t) => (t ? String(t).charAt(0).toUpperCase() + String(t).slice(1) : t);
    // numbers only in the tooltips of the chips, in brackets (user, 7 November 2026: "Anzahlen aus den Knöpfen raus, nur im
    // Tooltip anzeigen"), with a thin space between thousands: "Theorem (2 803)"
    const num = (n) => (window.FMT_NUM || String)(n);
    // the kinds of nodes per group (from the view "both"), most frequent first: [kind, name, number]; inside an area of the
    // area, on the whole map of all areas (user, 7 November 2026: the switches of the nodes also on the whole map)
    function kindsByGroup() {
      const out = { concepts: [], theorems: [] }, count = { concepts: new Map(), theorems: new Map() };
      (Z.folder ? [Z.folder] : Object.keys(INTER)).forEach((folder) => {
        const V = viewOf(folder, "both"), I = interior(folder, "both");
        if (!V || !I) return;
        V.nodes.forEach((n, i) => { const grp = isT(I.nodes[i][0]) ? "theorems" : "concepts", m = count[grp]; m.set(n.kind, (m.get(n.kind) || 0) + 1); });
      });
      // a fixed order of the kinds (7 November 2026), kinds not in it at the end, the most frequent first
      const rank = (k) => { const i = KIND_ORDER.indexOf(k); return i < 0 ? KIND_ORDER.length : i; };
      GROUPS.forEach(([grp]) => { const m = count[grp]; out[grp] = [...m.keys()].sort((x, y) => rank(x) - rank(y) || m.get(y) - m.get(x) || (x < y ? -1 : 1)).map((k) => [k, KIND_SHORT[k] || k, m.get(k)]); });
      return out;
    }
    // the kinds chosen now (inner and kinds of the state) as a set per group
    function chosenKinds(KG) {
      const on = new Set();
      GROUPS.forEach(([grp]) => { if (Z.inner === grp || Z.inner === "both") KG[grp].forEach(([k]) => { if (inSel(Z.kinds, k)) on.add(grp + "|" + k); }); });
      return on;
    }
    // inner and kinds from a set of chosen kinds: only concepts, only theorems, or both; kinds "all" when every kind of the
    // groups chosen is on
    function fromChosen(on, KG) {
      const has = (grp) => KG[grp].some(([k]) => on.has(grp + "|" + k));
      const inner = has("concepts") && has("theorems") ? "both" : has("theorems") ? "theorems" : "concepts";
      const pool = inner === "both" ? KG.concepts.map(([k]) => "concepts|" + k).concat(KG.theorems.map(([k]) => "theorems|" + k)) : KG[inner].map(([k]) => inner + "|" + k);
      const chosen = [...new Set(pool.filter((x) => on.has(x)).map((x) => x.split("|")[1]))];
      const kinds = !chosen.length ? "none" : pool.every((x) => on.has(x)) ? "all" : chosen.join(",");
      return { inner, kinds };
    }
    // Toolbar "B+C" inside an area (todo B123, user, 6 November 2026): the chips of the kinds of edges of the page
    // (area-graph.js, data-chip) act on the edges inside the area and to other areas; a chip whose nodes are not shown is
    // hidden (definitions need concepts, statements need concepts and theorems, proofs need theorems). Below, the nodes as
    // chips per kind with shape and number, grouped as Concepts | Theorems (variant (b) of the sketch, without the filters
    // of depth and importance); the name of a group switches the whole group. In the panel "Display": Node size and
    // "scale by importance".
    const EDGE_FROM_MAP = { def: "def", stmt: "statement", proof: "proof", all: "all", none: "none" };
    // the shape of each kind of node (as drawn inside the area), from the view of both
    function kindShapes() {
      const V = Z.folder && viewOf(Z.folder, "both"), m = new Map();
      if (V) V.nodes.forEach((n) => { if (!m.has(n.kind)) m.set(n.kind, n.shape); });
      return m;
    }
    // icon of a kind in the chips; since 6 November 2026 without the second outline of theorems (stars and polygons
    // already tell them apart)
    function shapeIcon(kind) {
      const sv = document.createElementNS(NS, "svg");
      sv.setAttribute("viewBox", "-9 -9 18 18"); sv.setAttribute("width", "16"); sv.setAttribute("height", "16"); sv.setAttribute("class", "form-svg");
      shape(sv, kind, 5.4, "currentColor").setAttribute("stroke", "#3d4a4a");
      return sv.outerHTML;
    }
    function afterControls() {
      updateTitle();
      setupSearch();
      syncZoomButtons();
      if (!Z.folder && !api.isMap()) return;
      if (Z.folder && theoremOpen()) { theoremControls(); return; }
      if (Z.folder) { checkChoice(); syncEdgeChips(); }
      const slotN = api.controls.querySelector("#c-nodes-slot");
      const KG = kindsByGroup(), NAME = { concepts: "All concepts", theorems: "All theorems" };
      if (slotN) {
        // both groups always (one row each), so that the toolbar keeps its height from one area to another
        slotN.innerHTML = GROUPS.map(([grp]) =>
          `<div class="leiste-zeile knoten-zeile"><button class="show-knopf" data-show="${grp}" title="Show or hide the ${grp} chosen by the chips">Show ${grp}</button><button class="gruppen-knopf" data-zgroup="${grp}" title="${NAME[grp]} (${num(KG[grp].reduce((a, x) => a + x[2], 0))})&#10;All kinds of ${grp} ${Z.folder ? "of the area" : "on the map"} on or off">${NAME[grp]}</button>` +
          KG[grp].map(([k, t, n]) => `<button class="kchip" data-zkind="${esc(k)}" data-zkind-group="${grp}" title="${esc(cap(t))} (${num(n)})${KIND_HELP[k] ? "&#10;" + esc(KIND_HELP[k]) : ""}">${shapeIcon(k)}${esc(cap(t))}</button>`).join("") +
          // filter by importance (user, 6 November 2026), at the right of the row of the theorems
          (grp === "theorems" ? `<span class="rechts"></span><span class="leise" title="Importance of the nodes, 1 (technical) to 5 (landmark). Only the drawing changes.">Importance</span>` +
            [5, 4, 3, 2, 1].map((l) => `<button class="kchip impchip" data-zimp="${l}" title="Importance ${l}&#10;Nodes of importance ${l} among the kinds shown">★${l}</button>`).join("") : "") + `</div>`).join("");
        syncNodeBoxes();
      }
      syncShow();
    }
    // the buttons "Show …" (step S1): pressed when on, greyed (disabled) while no chip of their group is chosen
    function syncShow() {
      api.controls.querySelectorAll("button[data-show]").forEach((b) => {
        const k = b.dataset.show, ok = k === "edges" ? edgeChosen() : groupChosen(k);
        b.disabled = !ok;
        b.classList.toggle("an", state.show.has(k));
      });
    }
    // a button "Show …" pressed (area-graph.js has changed state.show and draws the bands afterwards)
    function onShow() {
      if (Z.folder && C && !Z.anim) applyChoice();
      if (!Z.folder) updateMapNodes();
      syncShow();
    }
    // the chips of the edges inside the area: on as chosen, hidden when their nodes are not shown
    function syncEdgeChips() {
      const avail = new Set(EDGE_KINDS[Z.inner].map(([v]) => v));
      api.controls.querySelectorAll("button[data-chip]").forEach((x) => {
        const v = EDGE_FROM_MAP[x.dataset.chip];
        x.style.display = avail.has(v) ? "" : "none";
        x.classList.toggle("an", inSel(Z.edges, v));
      });
      const ab = api.controls.querySelector("button[data-alledges]");
      if (ab) { const k = [...avail].filter((v) => inSel(Z.edges, v)).length; ab.classList.toggle("an", k === avail.size); ab.classList.toggle("teils", k > 0 && k < avail.size); ab.classList.toggle("aus", k === 0); }
      syncShow();
    }
    // a new choice of edges or kinds of nodes: the inside drawn again (same layout)
    // (todo B106) the same set of nodes (concepts, theorems or both unchanged): only the visibility of nodes and edges
    // changes; another set of nodes builds the layer of the inside again (and the toolbar, whose edges depend on it)
    function setChoice(edges, kinds, inner) {
      const innerChanged = inner != null && inner !== Z.inner;
      if (edges != null) Z.edges = edges;
      if (kinds != null) Z.kinds = kinds;
      if (innerChanged) { Z.inner = inner; Z.marked = null; }
      if (Z.folder && !Z.anim) { if (innerChanged || !C) buildInterior(); else applyChoice(); }
      if (!Z.folder) updateMapNodes();
      if (innerChanged) api.drawControls(); else { syncNodeBoxes(); syncEdgeChips(); }
      // whether entities are shown decides whether the bands show (step S1)
      if (!Z.folder) api.refresh({ bands: true }); else api.update();
    }
    // the choice of edges and kinds of nodes applied to the drawn inside: display of the nodes, of the edges inside and of
    // the edges to other areas; the names are placed again
    // the legend "Logical depth" only while nodes are shown (user, 7 November 2026)
    const syncDepthLegend = () => svg.parentNode.classList.toggle("ohne-tiefenlegende", !entitiesShown());
    // Another proof chosen in the card for the node marked inside the area (7 November 2026): its premises replace the
    // edges of the standard proof; lines from each premise (inside: the node; elsewhere: the point of its area) to the node
    function proofOverride() {
      if (!Z.folder || !C || !C.P || Z.marked == null || Z.markDir === "out" || !CARD || !CARD.proof) return null;
      const key = keyOfInside(Z.marked);
      if (CARD.key !== key) return null;
      const L = lookup(key), P = L && L.t && L.e.proofs && L.e.proofs[CARD.proof];
      return P ? new Set((P.premises || []).map((id) => keyOf(true, L.pre, id))) : null;
    }
    function drawProofLines() {
      if (C && C.gProof) { C.gProof.remove(); C.gProof = null; }
      const po = proofOverride();
      if (!po || !gZoom) return;
      ensureArrows();
      C.gProof = el("g", { class: "zoom-beweis-kanten" }, gZoom);
      const B = C.P[Z.marked];
      po.forEach((k) => {
        let A = null;
        const i = C.P.findIndex((_, j) => keyOfInside(j) === k);
        if (i >= 0) A = C.P[i];
        else { const L = lookup(k), u = L && unitOf(L.a.folder); if (u) A = { x: u.x, y: u.y, r: (u.r || 8) * 0.6 }; }
        if (!A) return;
        const dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy) || 1;
        el("line", { x1: (A.x + (dx / d) * A.r).toFixed(2), y1: (A.y + (dy / d) * A.r).toFixed(2), x2: (B.x - (dx / d) * B.r).toFixed(2), y2: (B.y - (dy / d) * B.r).toFixed(2), class: "zoom-kante proof zhell", style: "stroke:" + edgeColour("proof"), "marker-end": "url(#zk-pfeil-proof)", "data-from": k }, C.gProof);
      });
      aimPremiseLines(selTheorem());
    }
    function applyChoice() {
      syncDepthLegend();
      if (!C || !gZoom) return;
      checkChoice();
      C.hidden = hiddenNodes();
      C.nodeEls.forEach((g, i) => { g.style.display = C.hidden[i] ? "none" : ""; });
      C.lines.forEach((l) => { l.line.style.display = edgeShown(l.kind, l.a, l.b) ? "" : "none"; });
      if (!ISLANDS) placeOutside();
      (C.outLines || []).forEach((l) => { l.el.style.display = edgeShown(l.kind, l.node, undefined, l.out) ? "" : "none"; });
      if (Z.marked != null && C.hidden[Z.marked]) Z.marked = null;
      markInside();
      drawProofLines();
    }
    // the check boxes of the kinds of nodes after a change (the group boxes: all, none or some of their kinds)
    function syncNodeBoxes() {
      const KG = kindsByGroup(), on = chosenKinds(KG);
      api.controls.querySelectorAll("[data-zkind]").forEach((x) => { x.classList.toggle("an", on.has(x.dataset.zkindGroup + "|" + x.dataset.zkind)); });
      api.controls.querySelectorAll("[data-zgroup]").forEach((b) => {
        const list = KG[b.dataset.zgroup], k = list.filter(([x]) => on.has(b.dataset.zgroup + "|" + x)).length;
        b.classList.toggle("an", k === list.length); b.classList.toggle("teils", k > 0 && k < list.length); b.classList.toggle("aus", k === 0);
      });
      // importance: on or off, and the number of nodes of each level among the kinds shown
      const cnt = [0, 0, 0, 0, 0, 0];
      const onMap = !Z.folder && MN.items.length;
      if (Z.folder && C) { if (!C.imp) C.imp = importanceLevels(); C.P.forEach((p, i) => { if (inSel(Z.kinds, p.kind)) cnt[C.imp[i]]++; }); }
      else if (onMap) MN.items.forEach((it) => { if (kindShown(it)) cnt[it.imp]++; });
      api.controls.querySelectorAll("[data-zimp]").forEach((b) => {
        const l = b.dataset.zimp;
        b.classList.toggle("an", inSel(Z.imp, l));
        // the number of nodes of this level among the kinds chosen, in the tooltip (it changes with the choice)
        b.title = `Importance ${l}` + ((Z.folder && C) || onMap ? ` (${num(cnt[+l])})` : "") + `\nNodes of importance ${l} among the kinds shown`;
      });
      syncShow();
    }
    function setLayoutInner(layout, user) {
      if (layout === Z.layout || !["map", "even", "levels"].includes(layout)) return;
      if (user) remember();
      Z.layout = layout; Z.marked = null;
      // another layout of the inside: only the layer of the inside is built again
      if (Z.folder && !Z.anim) buildInterior();
      api.update();
    }
    api.controls.addEventListener("change", (ev) => {
      const t = ev.target, d = t.dataset;
      if (t.id === "tz-step") { if (theoremOpen()) TH.ctl.setStep(t.checked); return; }
      if (t.id === "c-allnodes") { setAllNodes(t.checked); updateMapNodes(); api.refresh({ bands: true }); return; }
      if (t.id === "c-bring") { Z.bring = t.checked; if (C) { placeOutside(); markInside(); } api.update(); return; }
      if (t.id === "c-alledges") { Z.allEdges = t.checked; if (C) applyChoice(); updateMapNodes(); api.update(); return; }
      if (t.id === "tz-proof") { if (theoremOpen()) { const I = TH.ctl.info(); if (I) TH.ctl.setProof(I.root, +t.value); } return; }
      if (t.id === "c-nodesize") { Z.nodeSize = +t.value; if (C) { C.kz = null; labelInside(); } if (!Z.folder) updateMapNodes(); api.update(); }
      if (t.id === "c-byimp") { Z.byImp = t.checked; if (C) { C.kz = null; labelInside(); } if (!Z.folder) drawMapNodes(); api.update(); }
    });
    // clicks on the chips inside an area: kinds of edges (data-chip) and kinds of nodes (data-zkind, data-zgroup)
    api.controls.addEventListener("click", (ev) => {
      if (Z.folder ? theoremOpen() : !api.isMap()) return;
      // "All edges" inside an area: all kinds of edges available on (or all off, when all are on)
      if (ev.target.closest("button[data-alledges]")) {
        if (!Z.folder) return;
        const avail = EDGE_KINDS[Z.inner].map(([v]) => v);
        setChoice(avail.every((v) => inSel(Z.edges, v)) ? "none" : "all", null, null);
        return;
      }
      const ch = ev.target.closest("button[data-chip]");
      if (ch) {
        // on the map the chips of the edges belong to the bands (area-graph.js)
        if (!Z.folder) return;
        const avail = EDGE_KINDS[Z.inner].map(([v]) => v), on = new Set(avail.filter((v) => inSel(Z.edges, v))), v = EDGE_FROM_MAP[ch.dataset.chip];
        if (on.has(v)) on.delete(v); else on.add(v);
        setChoice(on.size === avail.length ? "all" : on.size ? avail.filter((x) => on.has(x)).join(",") : "none", null, null);
        return;
      }
      const ib = ev.target.closest("[data-zimp]");
      if (ib) {
        const on = new Set(["1", "2", "3", "4", "5"].filter((l) => inSel(Z.imp, l))), l = ib.dataset.zimp;
        // a threshold (user, 7 November 2026: "Abwählen einer Importance wählt auch alle niedrigeren ab"): taking off a
        // level takes off all lower ones as well; choosing a level chooses all higher ones as well
        if (on.has(l)) ["1", "2", "3", "4", "5"].forEach((x) => { if (x <= l) on.delete(x); });
        else ["1", "2", "3", "4", "5"].forEach((x) => { if (x >= l) on.add(x); });
        // at least one level stays chosen
        if (!on.size) return;
        Z.imp = on.size === 5 ? "all" : [...on].sort().join(",");
        if (Z.folder && !Z.anim) applyChoice();
        if (!Z.folder) updateMapNodes();
        syncNodeBoxes();
        api.update();
        return;
      }
      const nb = ev.target.closest("[data-zkind], [data-zgroup]");
      if (!nb) return;
      const KG = kindsByGroup(), on = chosenKinds(KG), d = nb.dataset;
      if (d.zkind != null) { const key = d.zkindGroup + "|" + d.zkind; if (on.has(key)) on.delete(key); else on.add(key); }
      else {
        // a group name switches all its kinds (all on: all off; otherwise: all on)
        const keys = KG[d.zgroup].map(([k]) => d.zgroup + "|" + k), all = keys.every((k) => on.has(k));
        keys.forEach((k) => (all ? on.delete(k) : on.add(k)));
      }
      // concepts and theorems are chosen independently of each other, also both off (user, 7 November 2026: "Concepte und
      // Theoreme unabhängig voneinander auswählen, keine Radiobuttons"); until then taking off the last kinds chose the
      // other group
      const r = fromChosen(on, KG);
      setChoice(null, r.kinds, r.inner);
    });
    api.controls.addEventListener("input", (ev) => {
      // the font size changes the room of the nodes on the map (after area-graph.js has taken the new value)
      if (ev.target.id === "c-fontsize") { if (!Z.folder) requestAnimationFrame(updateMapNodes); return; }
      if (ev.target.id !== "c-nodesize") return;
      Z.nodeSize = +ev.target.value;
      const w = document.getElementById("c-nodesize-wert");
      if (w) w.textContent = Z.nodeSize.toFixed(1);
      if (C) { C.kz = null; labelInside(); }
      if (!Z.folder) updateMapNodes();
    });
    function panelHtml() {
      if (!Z.folder) return null;
      const u = unitOf(Z.folder), I = interior(Z.folder, Z.inner), E = edgesOf(Z.folder, Z.inner);
      const what = Z.inner === "both" ? "concepts and theorems" : Z.inner, kinds = Z.inner === "concepts" ? "definitions" : Z.inner === "theorems" ? "proofs" : "definitions, statements and proofs";
      const rows = [...E.outside.entries()].sort((a, b) => b[1].length - a[1].length)
        .map(([ou, list]) => `<li><a href="#" data-zoom-to="${esc(ou.folder.folder)}"><i class="farbe" style="background:${ou.F.color}"></i>${esc(ou.label)}</a> <span class="meta">${list.length}</span></li>`).join("");
      let marked = "";
      if (C && Z.marked != null) {
        const p = C.P[Z.marked], near = C.E.inside.filter(([a, b]) => a === Z.marked || b === Z.marked).map(([a, b]) => C.P[a === Z.marked ? b : a].n[6]);
        marked = `<h3>${esc(p.n[6])}</h3><p class="meta">${near.length ? "Connected inside the area: " + near.map(esc).join(", ") : "No edges inside the area."}</p>`;
      }
      return `<div class="kopf"><h2>${esc(u.name)}</h2><p class="meta">${I.nodes.length} ${what}, ${usesMap(Z.folder) ? "laid out like the map: the MSC classes as regions, every node with the same number of cells, at their centroid, shaded by logical depth (light: small, dark: large)" : "laid out as in the concept graph of the area with the theorems shown"}; lines are ${kinds} inside the area and edges to other areas.</p></div>` +
        marked + (rows ? `<h3>Edges to other areas (${kinds})</h3><ul class="zoom-liste">${rows}</ul>` : "");
    }
    api.panel.addEventListener("click", (ev) => {
      const a = ev.target.closest("[data-zoom-to]");
      if (!a) return;
      ev.preventDefault();
      zoomTo(a.dataset.zoomTo, true);
    });

    // ------------------------------------------------------------ zooming within an area (user, 5 November 2026)
    // Mouse wheel and dragging (dragging is the page's own) move and enlarge the view continuously, from the view of the
    // area (factor 1) up to 6 times; the names are placed again at every step (labelInside)
    const MAXZOOM = 6;
    function zoomView(f, cx, cy, minF = 1) {
      const tv = Z.geo.tv, v = api.getView(), w = Math.min(tv.w / minF, Math.max(tv.w / MAXZOOM, v.w * f)), k = w / v.w;
      api.setView({ x: cx - (cx - v.x) * k, y: cy - (cy - v.y) * k, w, h: v.h * k });
    }
    // Back to the map by the wheel (user, 5 November 2026): below the view of the area the picture gets visibly smaller,
    // down to 0.85 times; a wheel movement that would go below that leaves the area with the same animated change as
    // "Landscape of Mathematics" (address and back button as there). One small turn of the wheel (one step, 0.87) does not leave;
    // released between 0.85 and 1, the picture returns softly to 1 after a moment.
    const OUT_LIMIT = 0.85;
    let springTimer = null, springAnim = null;
    function springBack() {
      if (!Z.folder || Z.anim || !Z.geo) return;
      const from = api.getView(), to = Z.geo.tv;
      if (from.w <= to.w * 1.0001) return;
      const t0 = performance.now();
      const step = (now) => {
        const x = Math.min(1, (now - t0) / 280), e = 1 - Math.pow(1 - x, 3);
        const w = from.w + (to.w - from.w) * e, h = from.h + (to.h - from.h) * e;
        const cx = from.x + from.w / 2 + (to.x + to.w / 2 - from.x - from.w / 2) * e, cy = from.y + from.h / 2 + (to.y + to.h / 2 - from.y - from.h / 2) * e;
        api.setView({ x: cx - w / 2, y: cy - h / 2, w, h });
        springAnim = x < 1 && Z.folder ? requestAnimationFrame(step) : null;
      };
      springAnim = requestAnimationFrame(step);
    }
    // factor of one wheel event, weighted by its size: one notch of a mouse wheel (deltaY 100) is 1.15, the many small
    // events of a touchpad count by their size (for zooming in and out alike)
    const stepFactor = (ev) => {
      const d = ev.deltaY * (ev.deltaMode === 1 ? 33 : ev.deltaMode === 2 ? 400 : 1);
      return Math.exp((Math.max(-300, Math.min(300, d)) * Math.log(1.15)) / 100);
    };
    // Into an area by the wheel on the map (user, 5 November 2026): up to 2.5 times the whole view the wheel only enlarges
    // the map; from 2.0 times the outline of the area under the mouse is lit as an announcement, and beyond 2.5 times the
    // same change as a click on its region starts. Only over the region of an area: over gaps, bands, points or outside
    // the map the map is enlarged further without leaving. Not in "Circle".
    const IN_ANNOUNCE = 2.0, IN_LIMIT = 2.5, WHEEL_INTO_AREA = false;
    let announced = null;
    const announce = (g) => { if (announced && announced !== g) announced.classList.remove("ankuendigung"); announced = g; if (g) g.classList.add("ankuendigung"); };
    svg.addEventListener("wheel", (ev) => {
      if (Z.folder || Z.anim || !api.isMap()) return;
      ev.preventDefault();
      ev.stopImmediatePropagation();
      const v = api.getView(), f = stepFactor(ev), rect = svg.getBoundingClientRect(), s = api.scale(), fit = api.fit();
      const after = fit.w / (v.w * f), hit = document.elementFromPoint(ev.clientX, ev.clientY), region = hit && hit.closest(".zoom-region");
      // switched off (user, 6 November 2026: "in die Gebietskarte gelangt man nur noch per Klick in die Fläche"): the wheel
      // only enlarges the map, it neither announces nor enters an area
      if (WHEEL_INTO_AREA) {
        if (f < 1 && region && after > IN_LIMIT) { announce(null); zoomTo(region.dataset.folder, true); return; }
        announce(f < 1 && region && after >= IN_ANNOUNCE ? region : after >= IN_ANNOUNCE && region === announced ? region : null);
      }
      // the map itself, around the mouse (as the page's own wheel)
      const cx = v.x + v.w / 2 + (ev.clientX - rect.left - rect.width / 2) * s, cy = v.y + v.h / 2 + (ev.clientY - rect.top - rect.height / 2) * s;
      api.setView({ x: cx - (cx - v.x) * f, y: cy - (cy - v.y) * f, w: v.w * f, h: v.h * f });
    }, { capture: true, passive: false });
    svg.addEventListener("wheel", (ev) => {
      // in focus the wheel acts as on the map (area-graph.js); the focus drops when the area gets small (onView)
      if (Z.folder) return;
      if (!Z.folder || Z.anim || !C) return;
      ev.preventDefault();
      ev.stopImmediatePropagation();
      clearTimeout(springTimer);
      if (springAnim) { cancelAnimationFrame(springAnim); springAnim = null; }
      const v = api.getView(), rect = svg.getBoundingClientRect(), s = api.scale(), f = stepFactor(ev);
      // the factor the view would have after this step: below the limit the area is left
      if (Z.geo.tv.w / (v.w * f) < OUT_LIMIT - 1e-9) { zoomOut(true); return; }
      const cx = v.x + v.w / 2 + (ev.clientX - rect.left - rect.width / 2) * s, cy = v.y + v.h / 2 + (ev.clientY - rect.top - rect.height / 2) * s;
      zoomView(f, cx, cy, OUT_LIMIT);
      if (api.getView().w > Z.geo.tv.w * 1.0001) springTimer = setTimeout(springBack, 450);
    }, { capture: true, passive: false });

    // ------------------------------------------------------------ zoom into a theorem (todo B115, user, 6 November 2026)
    // Since 7 November 2026 reached again (spec reports/2026-11-07 Beweisknoten/spec.md): a double click on a theorem (map and
    // area in focus) or on a proof node, the link "Show proof tree" of the card (enterTheorem; a theorem outside the area in
    // focus first gets the focus on its area). Until then (todo B115):
    // A click on a theorem inside the zoomed area opens the view of shared_scripts/theorem-zoom.js (the accepted sketch
    // skizzen/theorem-zoom.html): the whole picture of the area (class regions, nodes, names, rings, edges to other areas)
    // moves and grows as one, the theorem fixed in it, and fades to 15 %; the tree of the proof is drawn in an svg of its
    // own over it (class tz-overlay, in pixels of the picture). The picture of the area takes no clicks meanwhile.
    // Escape, the area in the path of the heading and the back button return into the area (backwards animated).
    // Address &theorem=<id>[&proofs=<id>:<n>,…][&step=<level>].
    const TZ = window.THEOREM_ZOOM;
    let TH = null, overlay = null;
    const theoremOpen = () => !!(TH && !TH.closing);
    // the key "<folder>:<id>" of a node of the inside if it is a theorem of the theorem data, else null
    function theoremKeyOf(id) {
      if (!TZ || !Z.folder || !isT(id)) return null;
      const key = Z.folder + ":" + id.slice(2);
      return TZ.data().get(key) ? key : null;
    }
    // places of the theorems of the area on the screen (pixels of the picture, relative to its upper left corner) and
    // the fill of each own theorem: the shade of the class region it lies in (classShades, as the regions are drawn).
    // All theorems of the stored layout, also those not shown with the nodes chosen; the nodes drawn keep their places.
    function theoremMap() {
      const pos = new Map(), colour = new Map();
      if (!C) return { pos, colour };
      const ctm = svg.getScreenCTM(), r = svg.getBoundingClientRect();
      const toS = (x, y) => { const q = svg.createSVGPoint(); q.x = x; q.y = y; const m = q.matrixTransform(ctm); return [m.x - r.left, m.y - r.top]; };
      if (C.map) {
        const I = INTER[Z.folder], Vb = viewOf(Z.folder, "both"), P0 = C.map.P0;
        if (I && Vb) I.nodes.forEach((n, j) => {
          const key = theoremKeyOf(n[0]), vn = Vb.nodes[j];
          if (!key || !vn) return;
          const q = P0.positions[vn.bi], p = C.map.fm.to(q[0], q[1]);
          pos.set(key, toS(p.x, p.y));
          if (C.secs[vn.cls]) colour.set(key, C.secs[vn.cls].fill);
        });
      }
      C.P.forEach((p) => {
        const key = theoremKeyOf(p.n[0]);
        if (!key) return;
        pos.set(key, toS(p.x, p.y));
        if (!colour.has(key)) colour.set(key, p.fill);
      });
      return { pos, colour };
    }
    function ensureOverlay() {
      if (overlay && overlay.isConnected) return overlay;
      overlay = document.createElementNS(NS, "svg");
      overlay.setAttribute("class", "tz-overlay");
      svg.parentNode.appendChild(overlay);
      return overlay;
    }
    // the points of the theorems in the view are hidden on the map (they are not shown twice); again after every drawing
    function applyHidden() {
      if (!C || !C.nodeEls) return;
      const set = TH && TH.hidden;
      C.nodeEls.forEach((g, i) => { const k = set && theoremKeyOf(C.P[i].n[0]); g.style.visibility = k && set.has(k) ? "hidden" : ""; });
      if (TH) document.querySelectorAll(".zoom-legende").forEach((L) => { L.style.opacity = (1 - TH.u).toFixed(3); });
    }
    // the picture of the area moved and grown as a whole: its point T0 (pixels) at Tc, enlarged s times, faded with u
    function moveMap(Tc, s, T0, u) {
      if (TH) TH.u = Tc ? u : 0;
      const L = document.querySelectorAll(".zoom-legende");
      if (!Tc) { svg.style.transform = ""; svg.style.transformOrigin = ""; svg.style.opacity = ""; L.forEach((l) => { l.style.opacity = ""; }); return; }
      svg.style.transformOrigin = "0 0";
      svg.style.transform = `translate(${(Tc[0] - s * T0[0]).toFixed(2)}px,${(Tc[1] - s * T0[1]).toFixed(2)}px) scale(${s.toFixed(4)})`;
      svg.style.opacity = (1 - 0.85 * u).toFixed(3);
      L.forEach((l) => { l.style.opacity = (1 - u).toFixed(3); });
    }
    // the toolbar keeps its height while its rows show other controls (the picture below must not change its size)
    function lockBar(on) {
      const c = api.controls;
      if (on) { c.style.height = c.offsetHeight + "px"; c.style.overflow = "hidden"; } else { c.style.height = ""; c.style.overflow = ""; }
    }
    function openTheorem(key, user, st = {}) {
      if (!TZ || !C || !Z.folder || Z.anim || Z.trans) return;
      // a theorem of the view: zoom into it within the view
      if (theoremOpen()) { if (key !== TH.ctl.root) TH.ctl.zoomInto(key); return; }
      if (TH) finishTheorem(true, true);
      if (user) remember();
      if (Z.marked != null) { Z.marked = null; markInside(); }
      const ov = ensureOverlay(), W = svg.clientWidth, H = svg.clientHeight;
      // over the picture of the area (an svg has no offsetLeft: from the boxes, inside the border of the parent)
      const host = svg.parentNode, hr = host.getBoundingClientRect(), sr = svg.getBoundingClientRect();
      Object.assign(ov.style, { left: sr.left - hr.left - host.clientLeft + "px", top: sr.top - hr.top - host.clientTop + "px", width: W + "px", height: H + "px" });
      ov.setAttribute("viewBox", `0 0 ${W} ${H}`);
      ov.innerHTML = "";
      const M = theoremMap(), home = Z.folder;
      lockBar(true);
      TH = { M, W, H, hidden: null, u: 0, closing: false };
      TH.ctl = TZ.create({
        svg: ov, home, active: st.proofs, step: st.step, nodeScale: () => Z.nodeSize,
        size: () => ({ W, H }),
        mapPos: () => M.pos,
        ownColour: (k) => M.colour.get(k) || unitOf(home).F.color,
        groupColour: (f) => { const u = unitOf(f); return u ? u.F.color : "#9a9285"; },
        moveMap,
        hideOnMap: (set) => { if (TH) { TH.hidden = set; applyHidden(); } },
        showTip: (html, ev) => { api.tip.innerHTML = html; api.tip.hidden = false; api.moveTip(ev); },
        moveTip: api.moveTip, hideTip: () => { api.tip.hidden = true; },
        // the tooltip of a theorem as on the map and in the area (user, 7 November 2026: "vereinheitlichen")
        nodeTip: (k, t) => { const i = k.indexOf(":"), a = areaOf(k.slice(0, i)); return entityTipCls(t.name, classTitle("t|" + (a ? a.prefix : k.slice(0, i)) + ":" + k.slice(i + 1)), t.kind, t.importance); },
        onChange: () => { if (TH && !TH.closing) { api.drawControls(); api.update(); } },
      });
      svg.classList.add("tz-aktiv");
      ov.classList.add("an"); ov.classList.remove("zu");
      TH.ctl.zoomInto(key);
      // the card and the proof nodes of the map give way (the view needs the whole picture)
      card.hidden = true;
      syncProofUI();
    }
    // back into the area, backwards animated
    function closeTheorem(user) {
      if (!theoremOpen()) return;
      if (user) remember();
      const th = TH;
      th.closing = true;
      if (overlay) overlay.classList.add("zu");
      api.tip.hidden = true;
      th.ctl.toMap(() => { if (TH === th) { finishTheorem(false); restoreOrigin(th.origin); } });
      lockBar(false);
      api.drawControls(); api.update();
    }
    // at once (the area is left or drawn anew); quiet: without drawing the toolbar (the page draws it anyway)
    function finishTheorem(instant, quiet) {
      const th = TH;
      if (!th) return;
      TH = null;
      if (instant) th.ctl.reset();
      moveMap(null);
      if (overlay) { overlay.innerHTML = ""; overlay.classList.remove("an", "zu"); }
      svg.classList.remove("tz-aktiv");
      lockBar(false);
      applyHidden();
      if (CARD) renderCard();
      syncProofUI();
      if (!quiet) { api.drawControls(); api.update(); }
    }
    // the parts of the address: the theorem (its id, with prefix if of another area), the proofs other than the standard
    // proof, the level in step by step
    function theoremParts() {
      if (!theoremOpen() || !TH.ctl.root) return [];
      const ctl = TH.ctl, pr = ctl.proofsParam();
      return ["theorem=" + encodeURIComponent(TZ.data().refOf(ctl.root, Z.folder))].concat(pr ? ["proofs=" + encodeURIComponent(pr)] : [], ctl.stepOn ? ["step=" + ctl.stepLevel] : []);
    }
    // the address asks for a theorem (or none): opened when the area is ready, changed, or closed (backwards animated)
    let tzPending = null;
    function theoremFromAddress(q) {
      if (!TZ) return;
      const ref = q.get("theorem"), D0 = TZ.data();
      const key = ref && Z.folder && (q.get("focus") || q.get("zoom")) === Z.folder ? D0.resolve(ref, Z.folder) : null;
      if (!key || !D0.get(key)) { tzPending = null; if (theoremOpen()) closeTheorem(false); return; }
      const proofs = TZ.parseProofs(q.get("proofs"), Z.folder), step = q.has("step") ? Math.max(1, Math.round(+q.get("step")) || 1) : 0;
      if (theoremOpen()) {
        const ctl = TH.ctl, same = (a, b) => a.size === b.size && [...a].every(([k, i]) => b.get(k) === i);
        const cur = new Map([...ctl.active].filter(([, i]) => i > 0)), changed = !same(cur, proofs);
        if (!!step !== ctl.stepOn) ctl.setStep(!!step);
        if (step && step !== ctl.stepLevel) { ctl.setStepLevel(step); api.drawControls(); api.update(); }
        if (changed) ctl.setActive(proofs);
        if (key !== ctl.root) ctl.zoomInto(key);
        else if (changed) ctl.setProof(key, proofs.get(key) || 0);
        return;
      }
      const want = key + "|" + q.get("proofs") + "|" + step;
      if (tzPending === want) return;
      tzPending = want;
      // after the zoom into the area (the inside is built at its end)
      const wait = (n) => {
        if (tzPending !== want) return;
        if ((Z.anim || Z.trans || !C) && n < 600) { requestAnimationFrame(() => wait(n + 1)); return; }
        tzPending = null;
        openTheorem(key, false, { proofs, step });
      };
      wait(0);
    }
    // the controls of the toolbar in the zoom into a theorem: row 1 the proofs of the chosen theorem and its numbers (or
    // the reason why no premises appear), row 2 step by step with ‹ › and the level shown. Everything else is hidden
    // (area-graph.js, data-only="theorem").
    function theoremControls() {
      const I = TH.ctl.info();
      if (!I) return;
      const row = document.createElement("div");
      row.className = "leiste-zeile tz-zeile";
      row.dataset.only = "theorem"; row.dataset.collapse = "1";
      const n = I.proofs.length, cur = I.proofs.findIndex((p) => p.on);
      const proof = n > 1 ? `<span class="beweiswahl" title="This theorem has several proofs. The graph shows the premises of the chosen proof."><span class="leise">Proof</span><button class="knopf schritt" data-tz-proof-step="-1" title="Previous proof">‹</button><select id="tz-proof">${I.proofs.map((p, i) => `<option value="${i}"${p.on ? " selected" : ""}>${i + 1} of ${n}: ${esc(p.name)}</option>`).join("")}</select><button class="knopf schritt" data-tz-proof-step="1" title="Next proof">›</button></span>` : "";
      row.innerHTML = proof + `<span class="leise tz-stat">${esc(cap(I.stat))}</span>` +
        `<span class="stufenwahl" title="Shows the levels of the proof one after the other, each at its final place. Also with the arrow keys."><label class="kasten"><input type="checkbox" id="tz-step"${I.stepOn ? " checked" : ""}> Build up level by level</label>` +
        `<button class="knopf schritt" data-tz-step="-1"${!I.stepOn || I.stepLevel <= 1 ? " disabled" : ""}>‹</button><span class="stufe">${I.stepOn ? `Level ${I.stepLevel} of ${I.depth}` : `All ${I.depth} level${I.depth === 1 ? "" : "s"}`}</span><button class="knopf schritt" data-tz-step="1"${!I.stepOn || I.stepLevel >= I.depth ? " disabled" : ""}>›</button></span>`;
      api.controls.insertBefore(row, api.controls.firstChild);
      if (cur < 0) return;
    }
    api.controls.addEventListener("click", (ev) => {
      if (!theoremOpen()) return;
      const b = ev.target.closest("button[data-tz-proof-step]");
      if (b) { const I = TH.ctl.info(); if (I && I.proofs.length > 1) { const n = I.proofs.length, cur = I.proofs.findIndex((p) => p.on); TH.ctl.setProof(I.root, (cur + +b.dataset.tzProofStep + n) % n); } return; }
      const st = ev.target.closest("button[data-tz-step]");
      if (st) TH.ctl.step(+st.dataset.tzStep);
    });

    // ------------------------------------------------------------ leaving the zoom; address; history
    document.addEventListener("keydown", (ev) => {
      if (ev.target && ev.target.id === "search") return;
      // in the zoom into a theorem: Escape back into the area, the arrow keys step through the levels (todo B115)
      if (TH && !TH.closing) {
        if (ev.key === "Escape") closeTheorem(true);
        else if (ev.key === "ArrowRight") TH.ctl.step(1);
        else if (ev.key === "ArrowLeft") TH.ctl.step(-1);
        return;
      }
      // Escape: first a selection is cleared (area-graph.js clears the selection of the map and marks the event), only
      // without one an open area is left (S3)
      if (ev.key === "Escape" && !Z.folder && selNode) { clearNode(); return; }
      if (ev.key === "Escape" && Z.folder && !ev.areaCleared && !clearInner()) zoomOut(true);
      // keys + and − as the zoom buttons
      if ((ev.key === "+" || ev.key === "-" || ev.key === "−") && !(ev.target && /^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName))) zoomStep(ev.key === "+" ? 1 / 1.5 : 1.5);
    });
    svg.addEventListener("mouseleave", () => { api.tip.hidden = true; });
    svg.addEventListener("dblclick", (ev) => {
      if (api.dragged() || Z.anim || !Z.folder) return;
      if (ev.target.closest(".zoom-region, .zoom-ebene, .zoom-morph, .knoten, .band, .zmarke")) return;
      zoomOut(true);
    });
    svg.addEventListener("click", (ev) => {
      if (api.dragged() || Z.anim) return;
      if (ev.target.closest(".zoom-region, .zoom-ebene, .knoten, .band")) return;
      // a click into the sea or a gap only clears the selection (S3); it no longer leaves an open area
      if (!Z.folder) clearNode();
      if (Z.folder) clearInner();
      else if (Z.shifted) recentre();
    });
    // Zoom buttons +, −, ⤢ at the bottom right of the picture (S3, user, 7 November 2026): + and − enlarge or reduce about
    // the centre of the picture by 1.5, animated; ⤢ shows the whole map or the whole area. Inside an area − leaves it only
    // when the whole area is already in view (as the wheel). The keys + and − act alike.
    const zoomButtons = document.createElement("div");
    zoomButtons.className = "zoom-knoepfe";
    zoomButtons.innerHTML = `<button data-zstep="in" title="Zoom in">+</button><button data-zstep="out" title="Zoom out">−</button><button data-zstep="all" title="Show all">⤢</button>`;
    svg.parentNode.appendChild(zoomButtons);
    zoomButtons.addEventListener("click", (ev) => {
      const b = ev.target.closest("button[data-zstep]");
      if (!b) return;
      ev.stopPropagation();
      const k = b.dataset.zstep;
      if (k === "all") zoomAll(); else zoomStep(k === "in" ? 1 / 1.5 : 1.5);
    });
    zoomButtons.addEventListener("dblclick", (ev) => ev.stopPropagation());
    const syncZoomButtons = () => { zoomButtons.style.display = (Z.folder || api.isMap()) && !theoremOpen() ? "" : "none"; };
    function zoomStep(f) {
      if (Z.anim || theoremOpen() || (!Z.folder && !api.isMap())) return;
      const v = api.getView(), cx = v.x + v.w / 2, cy = v.y + v.h / 2;
      let w = v.w * f;
      // in focus − no longer leaves the area; the focus drops by itself when the area gets small (onView)
      const k = w / v.w;
      if (Math.abs(k - 1) < 1e-6) return;
      animate({ x: cx - w / 2, y: cy - (v.h * k) / 2, w, h: v.h * k }, () => {}, () => {}, 350);
    }
    function zoomAll() {
      if (Z.anim || theoremOpen()) return;
      if (Z.folder && Z.geo) { const t = focusView(Z.folder, true); if (t) animate(t, () => {}, () => {}, 450); return; }
      if (!api.isMap()) return;
      Z.shifted = false; updateTitle();
      animate(api.fit(), () => {}, () => {}, 450);
    }
    function fromAddress(q) {
      const want = q.get("focus") || q.get("zoom"), inner = ["concepts", "both"].includes(q.get("inner")) ? q.get("inner") : "theorems";
      const instant = Z.first;
      Z.first = false;
      // the layout of the inside is always "even" (user, 5 November 2026: "we stay with even distribution, the switches
      // can go"); the parameter interior of older addresses is ignored
      const layout = "even", edges = q.get("edges") || "proof", kinds = q.get("kind") || "all";
      // size of the nodes inside (0.4 … 2.5); "more=1" of older addresses is ignored (no check boxes behind "more ▸" any more)
      const nodeSize = q.has("nodesize") ? Math.max(0.4, Math.min(10, Math.round(10 * (+q.get("nodesize") || 1)) / 10)) : 1;
      const byImp = q.get("importance") !== "0";
      // filter by importance (todo B123): &imp=3,4,5 only when not all levels are shown
      const impQ = (q.get("imp") || "").split(",").filter((x) => /^[1-5]$/.test(x)), imp = q.get("imp") === "all" ? "all" : impQ.length && impQ.length < 5 ? [...new Set(impQ)].sort().join(",") : impQ.length ? "all" : "5";
      const changed = inner !== Z.inner || layout !== Z.layout || edges !== Z.edges || kinds !== Z.kinds || nodeSize !== Z.nodeSize || byImp !== Z.byImp || imp !== Z.imp;
      if (inner !== Z.inner || layout !== Z.layout) Z.marked = null;
      Object.assign(Z, { inner, layout, edges, kinds, nodeSize, byImp, imp });
      if (changed && Z.folder && want === Z.folder && !Z.anim) { buildInterior(); api.drawControls(); api.update(); }
      if (changed && !want && MN.g) updateMapNodes();
      // the buttons "Show …" of the address (state.show, read by area-graph.js before): nodes and edges again (step S1)
      if (!changed && Z.folder && want === Z.folder && C && !Z.anim) applyChoice();
      if (!changed && !want && MN.g) updateMapNodes();
      if (want && INTER[want] && api.isMap()) { if (want !== Z.folder) zoomTo(want, false, instant); }
      else if (Z.folder) zoomOut(false, instant);
      theoremFromAddress(q);
      Z.allEdges = q.get("alledges") === "1";
      Z.bring = q.get("bring") === "1";
      [["c-bring", Z.bring], ["c-alledges", Z.allEdges]].forEach(([id, on]) => { const x = document.getElementById(id); if (x) x.checked = on; });
      const nk = q.get("node");
      selNode = nk ? { key: nk, dir: q.get("ndir") === "out" ? "out" : "in" } : null;
      Z.pendingProof = Math.max(0, (+q.get("proof") || 1) - 1);
      // a node of the area in focus in the address (&focus=…&node=…): in focus a selection is Z.marked, not selNode; without
      // this the proof nodes, the areas of the proof and the sentence were missing while the card showed (7 November 2026)
      if (selNode && want && want === Z.folder && INTER[want]) {
        const Lk = lookup(selNode.key), dir = selNode.dir;
        if (Lk && Lk.a && Lk.a.folder === want) {
          const i = C && C.P ? C.P.findIndex((_, j) => keyOfInside(j) === selNode.key) : -1;
          const key = selNode.key;
          selNode = null;
          if (i >= 0) { Z.marked = i; Z.markDir = dir; openCard(key, dir); applyChoice(); }
          else { Z.pendingMark = key; openCard(key, dir); }
        }
      }
      if (selNode) openCard(selNode.key, selNode.dir); else if ((!Z.folder || Z.marked == null) && !Z.pendingMark) closeCard(true);
      if (MN.g) updateMapNodes();
      if ((q.get("allnodes") === "1") !== !!Z.allNodes) { setAllNodes(q.get("allnodes") === "1"); if (MN.g) updateMapNodes(); }
      // the former address parameter landmarks=0 (todo B122, removed 7 November 2026) is ignored
    }
    // the back button: hashchange (handled by the page, which calls fromHash) and popstate (also without hashchange)
    window.addEventListener("popstate", () => {
      const q = new Map(location.hash.slice(1).split("&").filter(Boolean).map((p) => { const i = p.indexOf("="); return [p.slice(0, i), decodeURIComponent(p.slice(i + 1))]; }));
      fromAddress(q);
    });

    // for tests
    window.AREA_ZOOM_STATE = {
      get folder() { return Z.folder; }, get inner() { return Z.inner; }, get animating() { return !!Z.anim; },
      mapFactor: () => api.fit().w / api.getView().w,
      // the outline drawn, the outline of the area, and whether the area is star-shaped seen from its centre
      shapeInfo: () => (Z.geo ? { drawn: gMorph ? gMorph.querySelector("path").getAttribute("d") : null, outline: Z.geo.outlineD, soft: smoothUnits(api.layoutE())[allAreas.indexOf(Z.geo.u)], nonStar: Z.geo.nonStar, centreInside: Z.geo.centreInside, moved: Z.geo.moved } : null),
      // the shape of every area: directions with several crossings, centre inside
      allShapes: () => (allAreas.filter((u) => INTER[u.folder.folder]).map((u) => { const g = { folder: u.folder.folder, u, c: { x: u.x, y: u.y } }; keepShape(g); return { folder: g.folder, nonStar: g.nonStar, centreInside: g.centreInside, aspect: g.A / g.B }; })),
      announced: () => (announced ? announced.dataset.folder : null),
      // layout B: the stored outline of every folder compared with today's outline on the map: the
      // largest distance after a similarity, relative to the size of the area
      shapeFits: () => (allAreas.filter((u) => INTER[u.folder.folder] && mapLayout(u.folder.folder)).map((u) => { const g = { folder: u.folder.folder, u, c: { x: u.x, y: u.y } }; keepShape(g); const fm = frameMap(g, mapLayout(g.folder), 1); return { folder: g.folder, mode: fm.mode, dev: fm.dev }; })),
      // the symbols of the neighbouring regions (todo B118): place, room (screen px), whether it is the own point, the area
      // of the cell under it and whether that lies outside the outline of the zoomed area
      neighbours: () => (C && C.nbs ? C.nbs.map((n) => { const r = regionAt(n.x, n.y); return { folder: n.u.folder.folder, x: n.x, y: n.y, own: n.own, room: n.room, inRegion: r >= 0 && allAreas[r] === n.u }; }) : []),
      // the zoom into a theorem (todo B115): the controller (view, info, step, setProof) and the screen places on the map
      theorem: () => (TH ? { ctl: TH.ctl, closing: !!TH.closing, info: TH.ctl.info(), mapPos: TH.M.pos } : null),
      openTheorem: (id) => openTheorem(Z.folder + ":" + id, true), closeTheorem: () => closeTheorem(true),
      // proof nodes and the areas of a proof (7 November 2026): the selected theorem, its proof nodes, the proof chosen, the
      // areas highlighted with their numbers; enterTheorem(key, i) as a double click on a proof node
      proofNodes: () => { const S = selTheorem(), g = svg.querySelector(":scope > g.beweis-knoten"); return S ? { key: S.key, proof: S.proof, n: g ? g.querySelectorAll(".bk").length : 0, areasOn: PA.on, areas: PA.list.map((x) => ({ folder: x.f, n: x.n })), note: PA.note && !PA.note.hidden ? PA.note.textContent : null } : null; },
      chooseProof: (i) => { if (CARD) chooseProof(CARD.key, i); }, enterTheorem: (key, i) => enterTheorem(key, i || 0),
      // the card "Areas of this proof" (todo B137): open or close it, open an area in it, its state; the light of a premise
      areaCard: () => (gk.hidden ? { open: AC.open, shown: false } : { open: AC.open, shown: true, folder: AC.folder, title: gk.querySelector(".gk-zeile") ? gk.querySelector(".gk-zeile").textContent : "", areas: [...gk.querySelectorAll(".gk-gebiet")].map((g) => ({ folder: g.dataset.folder, n: +((g.querySelector(".gk-zahl") || {}).textContent || 0) })), rows: gk.querySelectorAll(".gk-zeile[data-key]").length, rect: gk.getBoundingClientRect().toJSON() }),
      setAreaCard: (on) => setAreaCard(on), openAreaInCard: (f) => openAreaInCard(f), hlPremise: (key, on) => hlPremise(key, on !== false), lit: () => HL.map(([x, c]) => c + ":" + x.tagName),
      // the level of importance of every node inside and whether it is drawn (todo B123, filter by importance)
      importance: () => (C ? C.P.map((p, i) => ({ id: p.n[0], imp: (C.imp || [])[i], shown: !(C.hidden || [])[i] })) : []),
      layout: () => Z.layout, choice: () => ({ edges: Z.edges, kinds: Z.kinds, inner: Z.inner, nodeSize: Z.nodeSize }),
      setLayout: (l) => setLayoutInner(l, true), setChoice: (e, k, i) => setChoice(e, k, i),
      zoomTo: (f) => zoomTo(f, true), zoomOut: () => zoomOut(true), setInner: (i) => setInner(i, true),
      // the view of the area enlarged by a factor (1 … 6) around a point (default: the centre of the area)
      setZoom: (f, x, y) => { if (!Z.geo) return; const tv = Z.geo.tv; api.setView(tv); zoomView(1 / f, x == null ? Z.geo.c.x : x, y == null ? Z.geo.c.y : y); },
      zoomFactor: () => (Z.geo ? Z.geo.tv.w / api.getView().w : 1),
      // nodes with their drawn position and the position mapped back into the unstretched disk without the waves
      // (inverse of diskPt), for the comparison with the reference page
      // the map after zooming out: moved or not, distance of the area from the middle of the picture (now and in the
      // whole view), and the parts of the width and height of the map that stand outside the picture
      mapInfo: (folder) => {
        const f = api.fit(), v = api.getView(), cw = svg.clientWidth || 1, ch = svg.clientHeight || 1;
        const vis = (q) => { const s = Math.max(q.w / cw, q.h / ch), W = cw * s, H = ch * s; return { x0: q.x + q.w / 2 - W / 2, x1: q.x + q.w / 2 + W / 2, y0: q.y + q.h / 2 - H / 2, y1: q.y + q.h / 2 + H / 2 }; };
        const EL = api.layoutE(), xs = EL.res.cells.map((c) => c.x * EL.scale), ys = EL.res.cells.map((c) => c.y * EL.scale);
        const m = { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }, u = unitOf(folder);
        const V = vis(v), F = vis(f), dist = (R) => Math.hypot(u.x - (R.x0 + R.x1) / 2, u.y - (R.y0 + R.y1) / 2);
        return { shifted: !!Z.shifted, dist: dist(V), fitDist: dist(F), outX: (Math.max(0, V.x0 - m.x0) + Math.max(0, m.x1 - V.x1)) / (m.x1 - m.x0), outY: (Math.max(0, V.y0 - m.y0) + Math.max(0, m.y1 - V.y1)) / (m.y1 - m.y0), isFit: Math.abs(v.x - f.x) + Math.abs(v.y - f.y) < 1e-3 * f.w };
      },
      // layout B: layout "map", the map of the frame (mode similar or radial; dev: deviation of the stored outline
      // from today's, relative to the size of the area), and per node its stored place (fx, fy, cell units of the frame)
      // and its drawn place mapped back into the frame (bx, by; null in the mode radial)
      contents: () => (C ? { layout: C.map ? Z.layout : "levels", stored: C.map ? FRAME_KEY + (Z.layout === "even" ? "Even" : "") : null, frameMode: C.map ? C.map.fm.mode : null, frameDev: C.map ? C.map.fm.dev : null, maxDepth: C.map ? C.map.maxDepth : null,
        hidden: (C.hidden || []).filter(Boolean).length, edgesShown: C.lines.filter((l) => l.line.style.display !== "none").map((l) => l.kind),
        classNames: (C.classNames || []).map((cn) => ({ text: cn.el.textContent, shown: cn.el.style.visibility !== "hidden" })),
        cx: C.cx, cy: C.cy, A: C.A, B: C.B, R: C.I.R, theta: C.theta, sectors: C.secs.map((x) => [x.name, +x.a0.toFixed(4), +x.a1.toFixed(4)]), nodes: C.P.map((p) => {
        if (C.map) { const b = C.map.fm.inv ? C.map.fm.inv(p.x, p.y) : null; return { id: p.n[0], x: p.x, y: p.y, r: p.r, kind: p.kind, depth: p.depth, fx: p.fx, fy: p.fy, bx: b && b.x, by: b && b.y, movedIn: !!p.movedIn }; }
        const b = Math.atan2(p.y - C.cy, p.x - C.cx), rho = Math.hypot(p.x - C.cx, p.y - C.cy) / (KEEP_MARGIN * atK(Z.geo.rin, b));
        return { id: p.n[0], x: p.x, y: p.y, r: p.r, rx: p.n[1], ry: p.n[2], dx: rho * Math.cos(b), dy: rho * Math.sin(b) };
      }),
        outline: gMorph ? gMorph.querySelector("path").getAttribute("d").slice(1, -1).split("L").map((q) => q.split(",").map(Number)) : [] } : null),
      marks: () => (C ? C.marks.map((m) => ({ folder: m.ou.folder.folder, phi: m.phi, a: m.a, h: m.h, ring: m.ring, x: m.x, y: m.y, n: m.list.length, label: m.label })) : []),
      toPoint: () => (C ? C.toPoint.slice() : []),
      // the lit outline of an area and the drawn borders of the areas (for the test: the outline is part of them)
      outlineOf: (folder) => { const g = svg.querySelector(`.zoom-region[data-folder="${folder}"] .zoom-umriss`); return g ? g.getAttribute("d") : null; },
      drawnBorders: () => { const p = svg.querySelector("path.zell-grenze"); return p ? p.getAttribute("d") : null; },
      regionPoints: (folder) => {
        // the cells of the region, the farthest from the point of the area first (for clicks in tests)
        const i = allAreas.indexOf(unitOf(folder)), R = regions()[i], u = allAreas[i], sc = api.layoutE().scale;
        return R.cells.map((c) => ({ x: c.x * sc, y: c.y * sc })).sort((a, b) => Math.hypot(b.x - u.x, b.y - u.y) - Math.hypot(a.x - u.x, a.y - u.y));
      },
    };

    return {
      afterDraw() {
        gZoom = null; C = null; gMorph = null; T = null; Z.trans = false; svg.classList.remove("zoom-wechsel");
        // the zoom into a theorem stays over the area drawn again, unless the area is left or the picture changed its size
        if (TH && (!api.isMap() || !Z.geo || svg.clientWidth !== TH.W || svg.clientHeight !== TH.H)) finishTheorem(true, true);
        drawRegions();
        if (Z.geo && !api.isMap()) {
          if (Z.anim) { cancelAnimationFrame(Z.anim); Z.anim = null; svg.classList.remove("unterwegs", "zoom-unterwegs"); }
          Z.folder = null; Z.geo = null; Z.e = 0; Z.marked = null; svg.classList.remove("gezoomt", "zoom-blass", "zoom-baender-aus"); api.drawControls();
        }
        markOwnPoint();
        drawMapNodes();
        if (!Z.geo) return;
        drawMorph();
        // a drawing of the page during an animation (fonts loaded, address) dropped the inside of the area in focus; it is
        // built again when the animation ends (7 November 2026: &focus=…&node=… showed an empty area)
        if (Z.folder && !Z.anim) buildInterior();
        else if (Z.folder) Z.rebuild = true;
        if (TH) applyHidden();
      },
      // after a refresh of single layers of the page (todo B106): the regions taking the clicks again if the sectors changed,
      // the outline of the zoomed area, inside the area the class regions again if the gap, the borders or the grid changed
      afterRefresh(parts) {
        if (parts.sectors) { if (gHit) gHit.remove(); drawRegions(); }
        if (Z.geo) drawMorph();
        markOwnPoint();
        if (Z.folder && C && C.map && !Z.anim && (parts.sectors || parts.grid)) drawClassRegions();
        if (parts.sectors || parts.points) drawMapNodes();
      },
      nodeSize: () => Z.nodeSize, byImp: () => Z.byImp,
      allNodes: () => !!Z.allNodes,
      allEdges: () => !!Z.allEdges,
      bring: () => !!Z.bring,
      onView,
      afterControls,
      entitiesShown, syncShow, onShow, showRegion, afterMark, openArea,
      nodeSelected: () => !!selNode || (Z.folder != null && Z.marked != null),
      zoomed: () => !!Z.folder,
      // while an area is in focus, drawing the page again keeps the view (one continuous map)
      keepView: () => !!Z.folder,
      focusFolder: () => Z.folder,
      // the tooltip of an area while the areas of a proof are shown: its number of theorems of the proof tree (7 November 2026)
      areaTipExtra: (u) => proofAreaTipLine(u && u.folder && u.folder.folder),
      // in focus with "Bring targets into view": the end of a band at a point outside the picture moves to the border of
      // the picture, on the line from the centre of the picture to the point
      bandEnd: (u) => {
        if (!Z.folder || !Z.bring || !u) return null;
        const V = visible(), pad = 22 * V.s, x0 = V.x + pad, x1 = V.x + V.w - pad, y0 = V.y + pad, y1 = V.y + V.h - pad;
        if (u.x >= x0 && u.x <= x1 && u.y >= y0 && u.y <= y1) return null;
        const cx = V.x + V.w / 2, cy = V.y + V.h / 2, dx = u.x - cx, dy = u.y - cy;
        let t = 1;
        if (dx > 0) t = Math.min(t, (x1 - cx) / dx); else if (dx < 0) t = Math.min(t, (x0 - cx) / dx);
        if (dy > 0) t = Math.min(t, (y1 - cy) / dy); else if (dy < 0) t = Math.min(t, (y0 - cy) / dy);
        return { x: cx + dx * t, y: cy + dy * t, r: 0, angle: u.angle };
      },
      // the legend of the sub-areas (7 November 2026)
      classesOf: (folder) => {
        const P0 = mapLayout(folder), u = unitOf(folder);
        if (!P0 || !u || !u.F) return [];
        const sh = classShades(hexHsl(u.F.color), P0.classes.length);
        return P0.classes.map((c, ci) => { const n = c.name.includes(String.fromCharCode(10)) ? "Smaller classes" : c.name; return { title: n === "Smaller classes" ? subareaName(n) : splitMsc(n).title.split(":")[0].trim(), fill: sh[ci].fill }; });
      },
      selectedClass: () => (Z.folder && Z.selClass != null ? { folder: Z.folder, ci: Z.selClass } : null),
      // the area and subarea of a selected entity (for the legend)
      selectedEntity: () => {
        if (Z.folder && Z.marked != null && C) return { folder: Z.folder, ci: C.cls ? C.cls[Z.marked] : null };
        if (selNode && MN.byKey) { const it = MN.byKey.get(selNode.key); if (it) return { folder: it.A.folder, ci: it.ci != null ? it.ci : null }; }
        return null;
      },
      showClass: (folder, ci, on) => { if (Z.folder === folder && C) { Z.hoverClass = on ? ci : null; classOutlines(); } else showRegion(unitOf(folder), on); },
      clickClass: (folder, ci) => {
        if (Z.folder === folder && C && C.map && C.map.regionPaths[ci]) { setSelClass(ci); revealSoon(classBox(C.map.regionPaths[ci])); }
        else { const u = unitOf(folder); if (u) { api.select(u.key, "legend"); revealSoon(areaBox(folder)); } }
      },
      dblClass: (folder, ci) => classDouble(folder, ci),
      hideCard: () => { card.hidden = true; gk.hidden = true; },
      panToArea, fitGroup, revealGroup: (key) => revealSoon(groupBox(key)), revealArea: (folder) => revealSoon(areaBox(folder)),
      // the toolbar of the zoom into a theorem (todo B115)
      theorem: () => theoremOpen(),
      // address: the area and the kind of nodes; the layout of the inside only if it is A (levels); the choice of edges and
      // kinds of nodes only when zoomed and different from "all" (edges=…&kind=…), the size of the nodes when not 1
      hashParts: () => [].concat(Z.inner !== "theorems" ? ["inner=" + Z.inner] : [], Z.kinds !== "all" ? ["kind=" + encodeURIComponent(Z.kinds)] : [], Z.imp !== "5" ? ["imp=" + Z.imp] : [],
        Z.folder ? ["focus=" + Z.folder].concat(
        Z.edges !== "proof" ? ["edges=" + Z.edges] : [], Z.nodeSize !== 1 ? ["nodesize=" + Z.nodeSize] : [], Z.byImp ? [] : ["importance=0"], theoremParts()) : [], Z.allNodes ? ["allnodes=1"] : [], Z.allEdges ? ["alledges=1"] : [], Z.bring ? ["bring=1"] : [], CARD && CARD.proof ? ["proof=" + (CARD.proof + 1)] : [], selNode ? ["node=" + encodeURIComponent(selNode.key)].concat(selNode.dir === "out" ? ["ndir=out"] : []) : []),
      fromHash: fromAddress,
      panel: panelHtml,
    };
  };
})();
