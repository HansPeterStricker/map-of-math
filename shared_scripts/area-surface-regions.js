// Reading the surfaces of the page areas.html from its <svg> (todo B1068, plan reports/B1068 2026-12-09 Flaechen scharf beim
// Zoomen/plan-einbau.md, E3): the regions of the subareas as drawn by area-class-regions.js, with their tones and the outline
// of their area, and the land under them. Moved out of area-landscape.js (ringsOf, fillOf, rgbOf, clipOf, areaOf, toneOf and
// the loops of input and makeHatch), so that the pictures of the workers and the surfaces drawn with WebGL read the same input
// (R3). Reads the DOM, changes nothing.
//   window.AREA_SURFACE_REGIONS = { ringsOf(d), fillOf(path), rgbOf(path), clipOf(path), areaOf(rings), flatToneOf(ref, rings),
//     collect(groups, { light }), landOf(svg, { tones }) }
//   collect: groups [{ folder, paths, whole }] -> [{ rings, clip, rgb, folder, i, whole }]; light: the tones as rgbOf (a
//     wash), else fillOf (a hatching); whole: one region per area, its outline in the flat tone of the area as the map
//     without a surface shows it (flatToneOf; for a wash and a hatching alike), so that neighbouring areas of a group differ
//     as there (todo B1069)
//   landOf: the filled shapes of g.sektoren under the regions in the order of drawing (the land of the groups, their pale
//     tone, the tones of the areas; tones false: the land only, as under a hatching) -> { key, items: [{ rings, rgb, alpha }] };
//     the opacity from the attribute fill-opacity (area-graph.css may set the fill clear while WebGL draws it) and the
//     opacity of the shape and its groups; the rings kept per path data
//   groundOf: the light ground of the area in focus -> { key, items, frame } | null
// Loaded by areas.html before area-landscape.js.
(function () {
  "use strict";
  const NUM = /(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g;
  // the rings of a path drawn by area-class-regions.js (every subpath a ring; its points the pairs x,y of the path data)
  function ringsOf(d) {
    const rings = [];
    for (const sub of d.split(/[Mm]/)) {
      const ring = [];
      for (const m of sub.matchAll(NUM)) ring.push([+m[1], +m[2]]);
      if (ring.length >= 3) rings.push(ring);
    }
    return rings;
  }
  // the fill of a region as [r, g, b], as it appears: its attribute (set by area-class-regions.js, e.g. hsl(); CSS may make
  // it clear once a picture lies under it), parsed by a canvas, at the fill-opacity of the regions on the map without a
  // picture (.5, area-graph.css; the landscape sets 1) over the light ground of the page, so that a wash keeps their lightness
  let probe = null;
  function parse(c) {
    if (!probe) probe = document.createElement("canvas").getContext("2d");
    probe.fillStyle = "#c8c8c8";
    probe.fillStyle = c || "#c8c8c8";
    const h = String(probe.fillStyle), m = h.match(/^#([0-9a-f]{6})$/i);
    return m ? [parseInt(m[1].slice(0, 2), 16), parseInt(m[1].slice(2, 4), 16), parseInt(m[1].slice(4), 16)] : [200, 200, 200];
  }
  const fillOf = (p) => parse(p.getAttribute("fill"));
  function rgbOf(p) {
    const c = fillOf(p), op = 0.55, ground = [250, 247, 240];
    return c.map((v, i) => Math.round(ground[i] + (v - ground[i]) * op));
  }
  // the clip of a region: the outline of its area (area-class-regions.js clips the regions of an area, which may reach beyond it)
  function clipOf(p) {
    const g = p.closest("[clip-path]"), m = g && (g.getAttribute("clip-path") || "").match(/url\(#([^)]+)\)/);
    const c = m && document.getElementById(m[1]), cp = c && c.querySelector("path");
    return cp ? ringsOf(cp.getAttribute("d") || "") : null;
  }
  // the area of a region (the sum over its rings, shoelace formula)
  const areaOf = (rings) => rings.reduce((s, r) => s + Math.abs(r.reduce((a, [x, y], i) => { const [u, v] = r[(i + 1) % r.length]; return a + x * v - u * y; }, 0)) / 2, 0);
  // a point deep inside rings (evenodd): of a grid of 11 × 11 points over their box the inside point farthest from every edge
  function deepPoint(rings) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    rings.forEach((r) => r.forEach(([x, y]) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }));
    const inside = (px, py) => { let c = false; rings.forEach((r) => { for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [xi, yi] = r[i], [xj, yj] = r[j]; if ((yi > py) !== (yj > py) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) c = !c; } }); return c; };
    const edge = (px, py) => { let d = Infinity; rings.forEach((r) => r.forEach(([ax, ay], i) => { const [bx, by] = r[(i + 1) % r.length], dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / L)) : 0; d = Math.min(d, Math.hypot(px - ax - t * dx, py - ay - t * dy)); })); return d; };
    let best = null, bestD = -1;
    for (let a = 1; a < 12; a++) for (let b = 1; b < 12; b++) {
      const px = x0 + (x1 - x0) * a / 12, py = y0 + (y1 - y0) * b / 12;
      if (!inside(px, py)) continue;
      const d = edge(px, py);
      if (d > bestD) { bestD = d; best = [px, py]; }
    }
    return best;
  }
  // the flat tone of an area as [r, g, b] (todo B1069, "Subarea regions" off): what the plain tones of the map show inside it,
  // read from the same shapes as landOf (the land, the pale fill of its group, the tone of the area in g.gebiet-toene,
  // area-graph-draw.js and drawTones of area-focus.js): those under a point deep inside its outline, laid over the light
  // ground of the page at the opacity of their attribute fill-opacity (so that the opacity CSS gives them while a surface lies
  // above does not count). ref: an element in the coordinates of rings
  const GROUND = [250, 247, 240];
  function flatToneOf(ref, rings) {
    const svg = ref && ref.ownerSVGElement, at = deepPoint(rings), M = ref && ref.getScreenCTM && ref.getScreenCTM();
    if (!svg || !at || !M) return null;
    const s = new DOMPoint(at[0], at[1]).matrixTransform(M), c = GROUND.slice();
    svg.querySelectorAll("g.sektoren > path.land, g.sektoren > path.gruppe-flaeche.karte-gruppe, g.sektoren g.gebiet-toene path").forEach((p) => {
      const N = p.getScreenCTM();
      if (!N) return;
      const q = s.matrixTransform(N.inverse()), pt = svg.createSVGPoint();
      pt.x = q.x; pt.y = q.y;
      if (!p.isPointInFill(pt)) return;
      const fo = p.getAttribute("fill-opacity"), a = fo == null ? 1 : +fo, f = parse(p.getAttribute("fill"));
      for (let k = 0; k < 3; k++) c[k] += (f[k] - c[k]) * a;
    });
    return c.map(Math.round);
  }
  function collect(groups, opts) {
    const light = !!(opts && opts.light), regions = [];
    groups.forEach(({ folder, paths, whole }) => {
      if (whole) {
        const rings = paths.length ? clipOf(paths[0]) : null;
        const rgb = rings && rings.length ? flatToneOf(paths[0], rings) : null;
        if (rgb) regions.push({ rgb, folder, i: 1, rings, clip: null, whole: true });
        return;
      }
      paths.forEach((p, ci) => {
        const rings = ringsOf(p.getAttribute("d") || ""), clip = clipOf(p);
        if (!rings.length) return;
        regions.push({ rgb: light ? rgbOf(p) : fillOf(p), folder, i: ci + 1, rings, clip });
      });
    });
    return regions;
  }
  const landRings = new Map();
  function opacityOf(e, svg) {
    let o = 1;
    for (let n = e; n && n !== svg; n = n.parentNode) o *= +getComputedStyle(n).opacity;
    return o;
  }
  function landOf(svg, opts) {
    const tones = !(opts && opts.tones === false), items = [], keys = [];
    const sel = tones ? "g.sektoren > path.land, g.sektoren > path.gruppe-flaeche.karte-gruppe, g.sektoren g.gebiet-toene path" : "g.sektoren > path.land";
    svg.querySelectorAll(sel).forEach((p) => {
      const d = p.getAttribute("d") || "", fo = p.getAttribute("fill-opacity");
      let rings = landRings.get(d);
      if (!rings) { rings = ringsOf(d); landRings.set(d, rings); if (landRings.size > 400) landRings.delete(landRings.keys().next().value); }
      if (!rings.length) return;
      const alpha = (fo == null ? 1 : +fo) * opacityOf(p, svg);
      items.push({ rings, rgb: parse(p.getAttribute("fill")), alpha });
      keys.push(d.length + ":" + d.slice(0, 24));
    });
    return { key: keys.join("|"), items };
  }
  // the light ground of the area in focus (area-focus.js, path.zoom-umriss-gebiet in g.zoom-morph; its fill from CSS, its
  // opacity fading in with the change) -> { key, items: [{ rings, rgb, alpha }], frame (the group it lies in) } or null
  function groundOf(svg) {
    const p = svg.querySelector("g.zoom-morph > path.zoom-umriss-gebiet");
    if (!p) return null;
    const d = p.getAttribute("d") || "", fo = p.getAttribute("fill-opacity");
    let rings = landRings.get(d);
    if (!rings) { rings = ringsOf(d); landRings.set(d, rings); }
    if (!rings.length) return null;
    return { key: d.length + ":" + d.slice(0, 24), items: [{ rings, rgb: parse(getComputedStyle(p).fill), alpha: (fo == null ? 1 : +fo) * opacityOf(p, svg) }], frame: p.parentNode };
  }

  window.AREA_SURFACE_REGIONS = { ringsOf, fillOf, rgbOf, clipOf, areaOf, flatToneOf, collect, landOf, groundOf };
})();
