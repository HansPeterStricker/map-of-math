// The room of the nodes and their names (todo B1146; plan reports/B1146 2026-12-10 Platzvergabe reine Funktion/plan.md):
// which nodes show and where their names stand. Moved out of node-draw.js (placeNodes and the geometry of the room) and
// extended by the table of thresholds, the placement as a pure function of its input.
//   State: none.
//   Depends on: window.NODE_DRAW (node-draw.js: namePlaces, nameBox, nameMetrics, shapePoly, polysMeet) and
//               window.NODE_SHAPES (node-shapes.js), loaded before.
//   Interface (window.NODE_ROOM; in Node the same object through module.exports):
//     placeNodes(cands, o)       which nodes show and where their names stand in one picture (pixels of the screen), see there
//     growthAt(z)                the growth of sizes with the zoom z: { z, g (nodes), f (names), a, p } (zoomGrowth)
//     LEVELS, levelOf(z)         the levels of the table: z_i = 2^(i/2), i = 0 … 12 (z = 1 … 64), the level of a zoom
//     table(input)               the table of thresholds of one input, computed level by level (step), read by lookup
(function () {
  "use strict";
  const W = typeof window !== "undefined" ? window : globalThis;
  const ND = W.NODE_DRAW || (typeof require === "function" ? require("./node-draw.js") : null);
  const NSH = () => W.NODE_SHAPES || (typeof require === "function" ? require("./node-shapes.js") : null);
  const { namePlaces, nameBox, nameMetrics, shapePoly, polysMeet } = ND;
  const formOf = (kind) => NSH().form(kind);
  const ngon = (n, R, rot) => Array.from({ length: n }, (_, i) => { const a = rot + (2 * Math.PI * i) / n; return [R * Math.cos(a), R * Math.sin(a)]; });
  // the geometry of the room: objects { b (box), t (type: "box", "circle" with x, y, R, "diamond" with x, y, a, "poly" with
  // poly), shape?, c?, name? } in cells of CELL px (numeric keys); touching up to TOL px is allowed
  const TOL = 0.5, CELL = 40;
  const each = (b, fn) => { for (let cx = Math.floor(b.left / CELL), x1 = Math.floor(b.right / CELL); cx <= x1; cx++) for (let cy = Math.floor(b.top / CELL), y1 = Math.floor(b.bottom / CELL); cy <= y1; cy++) if (fn(cx * 100003 + cy)) return true; return false; };
  const addTo = (G, ob) => each(ob.b, (k) => { let L = G.get(k); if (!L) G.set(k, (L = [])); L.push(ob); return false; });
  const polyOf = (q) => (q.t === "box" ? [[q.b.left, q.b.top], [q.b.right, q.b.top], [q.b.right, q.b.bottom], [q.b.left, q.b.bottom]] : q.t === "poly" ? q.poly
    : q.t === "diamond" ? [[q.x + q.a, q.y], [q.x, q.y + q.a], [q.x - q.a, q.y], [q.x, q.y - q.a]] : ngon(12, q.R / Math.cos(Math.PI / 12), 0).map(([x, y]) => [q.x + x, q.y + y]));
  // the distance of a point from a box, along the axes
  const gapX = (x, b) => Math.max(0, b.left - x, x - b.right), gapY = (y, b) => Math.max(0, b.top - y, y - b.bottom);
  // whether two objects overlap by more than TOL (touching allowed): exact for boxes, circles and diamonds among each
  // other, else the separating axes of their polygons
  function meets(p, q) {
    if (!(p.b.left < q.b.right - TOL && q.b.left < p.b.right - TOL && p.b.top < q.b.bottom - TOL && q.b.top < p.b.bottom - TOL)) return false;
    if (p.t === "box" && q.t === "box") return true;
    if (p.t !== "box" && q.t === "box") return meets(q, p);
    if (p.t === "box" && q.t === "circle") return Math.hypot(gapX(q.x, p.b), gapY(q.y, p.b)) < q.R - TOL;
    if (p.t === "box" && q.t === "diamond") return gapX(q.x, p.b) + gapY(q.y, p.b) < q.a - TOL * Math.SQRT2;
    if (p.t === "circle" && q.t === "circle") return Math.hypot(p.x - q.x, p.y - q.y) < p.R + q.R - TOL;
    if (p.t === "diamond" && q.t === "diamond") return Math.abs(p.x - q.x) + Math.abs(p.y - q.y) < p.a + q.a - TOL * Math.SQRT2;
    return polysMeet(polyOf(p), polyOf(q), TOL);
  }
  // the shape of a candidate (shapePoly; a circle and a diamond without a polygon)
  function shapeOf(c) {
    const fm = formOf(c.kind);
    if (c.ring) return { t: "circle", x: c.x, y: c.y, R: c.ring, b: { left: c.x - c.ring, right: c.x + c.ring, top: c.y - c.ring, bottom: c.y + c.ring }, c, shape: true };
    if (fm === "circle") return { t: "circle", x: c.x, y: c.y, R: c.r, b: { left: c.x - c.r, right: c.x + c.r, top: c.y - c.r, bottom: c.y + c.r }, c, shape: true };
    if (fm === "diamond") { const a = 1.2 * c.r; return { t: "diamond", x: c.x, y: c.y, a, b: { left: c.x - a, right: c.x + a, top: c.y - a, bottom: c.y + a }, c, shape: true }; }
    const poly = shapePoly(c.kind, c.r, c.ext).map(([x, y]) => [c.x + x, c.y + y]);
    let l = Infinity, r = -Infinity, t = Infinity, bt = -Infinity;
    poly.forEach(([x, y]) => { if (x < l) l = x; if (x > r) r = x; if (y < t) t = y; if (y > bt) bt = y; });
    return { t: "poly", poly, b: { left: l, right: r, top: t, bottom: bt }, c, shape: true };
  }
  // a grid of objects (a Map of cells, new when not given): add(ob), and hits(ob, which), whether ob meets an object of the
  // grid that passes the test which
  function room(grid) {
    grid = grid || new Map();
    const add = (ob) => addTo(grid, ob);
    const hits = (ob, which) => { const seen = new Set(); return each(ob.b, (k) => { for (const q of grid.get(k) || []) { if (seen.has(q)) continue; seen.add(q); if (which(q) && meets(ob, q)) return true; } return false; }); };
    return { grid, add, hits };
  }
  // Which nodes show and where their names stand: one decision for map, focus and areas side by side (todo B260; user,
  // 12 November 2026: "Es geht nicht nur um Integer, sondern allgemein! Das Label HAT Platz wo ist das Problem"; before
  // todos B235, B241, B257: user, 7 November 2026: "Beim Zoomen werden jederzeit so viele Knoten angezeigt wie gut Platz haben,
  // bei gewählter Knoten- und Schriftgröße"). In the order of the decision (keep first; with a kind switched on (links) the
  // candidates joined by an edge of the kind chosen to another candidate, and the partners of a candidate shown at once after
  // it; then the higher priority first (pri, else the importance: the sign of a proof graph ranks first by the colour of its
  // graph, then by importance, todo B1252), then by the colour (sgn), then by ord) a candidate shows if (1) its shape overlaps no shape and no name of a
  // candidate shown (touching allowed) and (2) its whole name, else its short form, stands free at one of its places (namePlaces): inside the
  // frame, over none of the boxes taken (names of areas, subareas and marks, frame.blocks; never the panels over the picture, todo B1148) and
  // over no name and no shape of a candidate shown. The name then stands at that place. Which free place: in the order of
  // namePlaces the free place that displaces least (the first of them). Rivals are the candidates not decided yet of
  // importance 4 or 5 and at least as important, whose shape no object shown covers yet; a place displaces 100 for a rival
  // whose shape it covers (only while the whole name of the rival still has a free place beside it), and for every rival the
  // share of its places it covers. That a name keeps its place when zooming is the table of thresholds (table below; todo
  // B1146, which replaces the memory of the sides of todo B299). keep (the selected node) and always
  // (methods, which take no part in the room) show in any case, a name only where it is free; o.all ("Show all nodes") shows
  // every candidate, o.ends ("Show all edges", shownEnds of area-model.js) every candidate whose key it holds (a function of the candidates is called with them). Without names (o.names false or no measures) only (1) counts. A candidate with linkable false (hidden
  // afterwards by the menus of the kinds or the chips) takes room as any other, but takes no precedence and gives none.
  //   first (the nodes of the area marked, todo B1218): after keep and before all others in the order of the decision
  //   cands: [{ x, y, r, kind, ext?, imp, ord, keep?, first?, always?, obstacle?, key?, id?, linkable?, places, m?, m1? }] in pixels
  //          of the screen (centre, radius; places of namePlaces; m, m1 the measures of
  //          the whole and the short name, nameMetrics); obstacle (with always): the shape stands in the way of every name and
  //          shape from the start, not only once the candidate is decided (the hexagons of the subareas, todo B552)
  //   o: { font (size of the names in pixels), gnf (stretch of the slider "Font size"), frame { left, right, top, bottom,
  //        blocks }, taken [boxes], all, ends (null, a Set of keys or a function cands → Set), names, links (null or Map key → set of the keys of its partners,
  //        roomLinks) }
  //   returns Map cand → { place, at, short } for every candidate shown, place null without a name, at its index in places,
  //   in the order of the decision
  //   cand.ring (the road map view, todo B667): the radius in pixels of the white circle round the shape (NODE_DRAW.ring); the
  //   candidate then takes the room of that circle
  function placeNodes(cands, o) {
    const grid = new Map(), out = new Map(), f = o.font, g = o.gnf || 1, fr = o.frame;
    // a candidate whose name has a font of its own (nameCls, nameSvg; the subareas in a serif, todo B1137) measured in that font
    const own = cands.filter((c) => c.nameCls && c.nameSvg && (c.m || c.m1));
    if (own.length) {
      const byCls = new Map();
      own.forEach((c) => { if (!byCls.has(c.nameCls)) byCls.set(c.nameCls, []); byCls.get(c.nameCls).push(c); });
      byCls.forEach((L, cls) => {
        const met = nameMetrics(L[0].nameSvg, L.flatMap((c) => [c.label, c.labelShort]), f, cls);
        L.forEach((c, i) => { if (c.m) c.m = met[2 * i]; if (c.m1) c.m1 = met[2 * i + 1]; });
      });
    }
    // the objects in cells of 40 px (numeric keys); an object { b (box), t (type: "box", "circle" with x, y, R, "diamond"
    // with x, y, a, "poly" with poly), shape?, c?, name? }; grid holds the objects shown, ahead the candidates (their shapes
    // and their names at the place of the decision before), read only for those not decided yet
    const { add, hits } = room(grid);
    (o.taken || []).concat(fr.blocks || []).forEach((b) => add({ t: "box", b: { left: b.left, right: b.right, top: b.top, bottom: b.bottom } }));
    const shapes = new Map(cands.map((c) => [c, shapeOf(c)])), ends = typeof o.ends === "function" ? o.ends(cands) : o.ends || null;
    // the shapes of the obstacles first (todo B552): no name of an earlier candidate is laid over them
    cands.forEach((c) => { if (c.always && c.obstacle) add(shapes.get(c)); });
    const inside = (b) => b.left >= fr.left && b.right <= fr.right && b.top >= fr.top && b.bottom <= fr.bottom;
    const links = o.links, byKey = new Map();
    if (links) cands.forEach((c) => { if (c.key != null && c.linkable !== false) byKey.set(c.key, c); });
    const partners = (c) => { const L = links && links.get(c.key), P = []; if (L) L.forEach((k) => { const q = byKey.get(k); if (q && q !== c) P.push(q); }); return P; };
    const lk = new Map(cands.map((c) => [c, links && c.linkable !== false && partners(c).length ? 1 : 0]));
    const rank = (p, q) => (q.keep ? 1 : 0) - (p.keep ? 1 : 0) || (q.first ? 1 : 0) - (p.first ? 1 : 0) || lk.get(q) - lk.get(p) || (q.pri != null ? q.pri : q.imp) - (p.pri != null ? p.pri : p.imp) || (q.sgn || 0) - (p.sgn || 0) || p.ord - q.ord;
    const order = cands.slice().sort(rank), done = new Set();
    // The rivals of the names: every candidate with its shape and the boxes of its name at all its places (reach: their
    // hull), in one grid per importance 1 to 5, so that a name of c reads only the levels of its rivals; a grid is built
    // when it is first read
    const level = (c) => Math.max(1, Math.min(5, Math.round(c.imp) || 1));
    const byLevel = [[], [], [], [], [], []], ahead = [], boxes = new Map();
    if (o.names) cands.forEach((c) => { if (!c.keep && !c.always) byLevel[level(c)].push(c); });
    function aheadOf(l) {
      if (ahead[l]) return ahead[l];
      const G = (ahead[l] = new Map());
      byLevel[l].forEach((c) => {
        addTo(G, shapes.get(c));
        if (!c.m) return;
        const B = c.places.map((pl) => nameBox(c.m, f, g, c.x, c.y, pl)), h = { left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity };
        B.forEach((x) => { if (x.left < h.left) h.left = x.left; if (x.right > h.right) h.right = x.right; if (x.top < h.top) h.top = x.top; if (x.bottom > h.bottom) h.bottom = x.bottom; });
        boxes.set(c, B);
        addTo(G, { t: "reach", b: h, B, c });
      });
      return G;
    }
    const overlap = (a, b) => a.left < b.right - TOL && b.left < a.right - TOL && a.top < b.bottom - TOL && b.top < a.bottom - TOL;
    // What the box b of a name of c displaces among its rivals (not decided yet, importance 4 or 5 and at least that of c,
    // the shape not covered by an object shown): hard 100 for a rival whose shape it covers, only while the rival could
    // still show beside b (its whole name has a place inside the frame, over nothing shown and not over b); soft for every
    // rival the share of its places it covers
    function displaces(b, c) {
      const ob = { t: "box", b }, seen = new Set(), lv = [4, 5].filter((l) => l >= Math.round(c.imp));
      let hard = 0, soft = 0;
      const open = (q) => !hits(shapes.get(q), (x) => !!x.c);
      const could = (q) => (boxes.get(q) || []).some((x) => inside(x) && !overlap(b, x) && !hits({ t: "box", b: x }, (y) => y.c !== q));
      lv.forEach((l) => { const G = aheadOf(l); each(b, (k) => {
        for (const q of G.get(k) || []) {
          if (seen.has(q) || q.c === c || done.has(q.c)) continue;
          seen.add(q);
          if (q.t === "reach") { if (overlap(b, q.b) && open(q.c)) soft += q.B.filter((x) => overlap(b, x)).length / q.B.length; }
          else if (meets(ob, q) && open(q.c) && could(q.c)) hard += 100;
        }
        return false;
      }); });
      return { hard, n: hard + soft };
    }
    function decide(c) {
      if (done.has(c)) return false;
      done.add(c);
      const shape = shapes.get(c);
      const free = c.keep || c.always || o.all || (!!ends && ends.has(c.key));
      // the shape over no shape and no name of a candidate shown (names and shapes never overlap, in either order)
      if (!free && hits(shape, (q) => !!q.c)) return false;
      let place = null, at = null, short = false, box = null;
      const named = o.names && c.m;
      if (named) {
        const tries = c.places.map((_, k) => k);
        for (const [m, sh] of [[c.m, false], [c.m1, true]]) {
          if (!m || place) continue;
          let best = null;
          for (const k of tries) {
            const b = nameBox(m, f, g, c.x, c.y, c.places[k]);
            if (!inside(b) || hits({ t: "box", b }, (q) => q.c !== c)) continue;
            const d = displaces(b, c);
            if (!best || d.n < best.n) best = { k, b, n: d.n };
            if (d.n === 0) break;
          }
          if (best) { at = best.k; place = c.places[at]; short = sh; box = best.b; }
        }
      }
      if (named && !place && !free) return false;
      if (!(c.always && c.obstacle)) add(shape);
      if (box) add({ t: "box", b: box, c });
      out.set(c, { place, at, short });
      return true;
    }
    order.forEach((c) => {
      const next = [c];
      while (next.length) {
        const q = next.shift();
        if (decide(q) && links && q.linkable !== false) next.push(...partners(q).filter((p) => !done.has(p)).sort(rank));
      }
    });
    return out;
  }
  // ---- the table of thresholds (todo B1146) ----------------------------------------------------------------------------
  // The growth of sizes with the zoom z of the map (zoomGrowth of area-nodes.js, the one formula; todo B572): nodes g, names
  // f, points of the areas a and p; all 1 for z ≤ 1. Distances grow with z, g and f slower.
  function growthAt(z) {
    const L = z > 1 ? Math.log(z) : 0;
    return { z, g: Math.min(6, 1 + 0.15 * L + 0.055 * L * L * L), f: Math.min(2, 1 + 0.25 * L), a: Math.min(3, 1 + 0.8 * L), p: Math.min(2, 1 + 0.4 * L) };
  }
  // the levels z_i = 2^(i/2), i = 0 … 12 (user, 10 December 2026: 13 levels, factor √2)
  const LEVELS = 13, ZS = Array.from({ length: LEVELS }, (_, i) => Math.pow(2, i / 2));
  function levelOf(z) { let i = 0; while (i + 1 < LEVELS && ZS[i + 1] <= z * (1 + 1e-9)) i++; return i; }
  // no frame and no panels: the panels cover what lies under them, names at the border of the picture may be cut (user,
  // 10 December 2026, decisions of B1146); also the frame of the methods, hexagons and nodes placed beside the table (FREE)
  const FREE = { left: -1e12, right: 1e12, top: -1e12, bottom: 1e12, blocks: [] };
  // The table of thresholds of one input (user, 10 December 2026: "Alles wie empfohlen"; prototype B1147). For every level
  // z_i every candidate stands at its place scaled by z_i, with the size and font of that level; the decision of a level is
  // placeNodes without frame. The nodes shown on the level before come first and show in any case (keep, always, obstacle:
  // their shapes stand in the way of every name from the start), so a node once shown stays shown at every higher level.
  // Their names stay at their place ("fest", decision 2): a whole name stays whole, a short name becomes whole as soon as the
  // whole name has room at its place (decision 3); a name whose place is taken on a higher level is dropped (a node beside
  // the node moves into its name, as distances grow faster than the places; finding P3 of the prototype). Methods and
  // hexagons (always) show on every level; their names are decided on each level anew.
  //   input: { units, font1, gnf, links, all, ends, ringOf }
  //     units: [{ id, key, kind, ext, imp, ord, linkable, X, Y, r1, grow, keep, first, always, obstacle, m, m1, nameCls, nameSvg, label,
  //            labelShort }]: X, Y the place in pixels at z = 1 (any origin), r1 the radius at z = 1 (grow: times g(z), else
  //            fixed), keep first and in any case (the node selected), m, m1 the measures of the whole and the short name
  //            (nameMetrics), null without a name
  //     font1 the size of the names at z = 1, gnf the slider "Font size", links (roomLinks), all ("Show all nodes"), ends (a Set
  //     of keys shown in any case, "Show all edges"), ringOf(imp, r) the white circle of the road map view or null
  //   returns { level (levels done), done, step(budgetMs) → done, lookup(z) → { level, get(id) → { at, short } | null } }:
  //   step computes levels until the budget is spent (at least one); lookup answers from the levels done
  function table(input) {
    const U = input.units, gnf = input.gnf || 1;
    const zmin = new Map(), at = new Map(), short = new Map();
    let sides = new Map(), wasShort = new Map();
    const T = { level: 0, done: false, ms: 0, units: U, font1: input.font1, gnf, zmin, at, short, step, lookup };
    function doLevel(i) {
      const z = ZS[i], G = growthAt(z), font = input.font1 * G.f;
      const cands = U.map((u) => {
        const r = u.grow ? u.r1 * G.g : u.r1, ring = input.ringOf && u.grow ? input.ringOf(u.imp, r) : 0;
        const c = { u, id: u.id, key: u.key, kind: u.kind, ext: u.ext || 0, imp: u.imp, pri: u.pri, sgn: u.sgn, ord: u.ord, linkable: u.linkable, keep: !!u.keep, first: !!u.first, always: !!u.always, obstacle: !!u.obstacle,
          x: u.X * z, y: u.Y * z, r, ring, m: u.m || null, m1: u.m1 || null, nameCls: u.nameCls, nameSvg: u.nameSvg, label: u.label, labelShort: u.labelShort,
          places: namePlaces(ring || r, G.f, { ext: u.ext || 0 }) };
        if (u.always || !sides.has(u.id)) return c;
        const k0 = sides.get(u.id), sh = wasShort.get(u.id);
        Object.assign(c, { keep: true, always: true, obstacle: true, k0, sh });
        if (k0 < 0) Object.assign(c, { m: null, m1: null });
        else Object.assign(c, { places: [c.places[k0]], whole: c.m, m: sh ? c.m1 : c.m, m1: null });
        return c;
      });
      const got = placeNodes(cands, { font, gnf, frame: FREE, taken: [], all: input.all, ends: input.ends || null, names: true, links: input.links || null });
      // a short name kept becomes whole where the whole name has room at its place (in the order of the decision)
      const ups = [];
      got.forEach((v, c) => { if (c.k0 != null && c.sh && v.place && c.whole) ups.push(c); });
      if (ups.length) {
        const R = room();
        got.forEach((v, c) => {
          R.add(shapeOf(c));
          if (v.place && c.m) R.add({ t: "box", b: nameBox(c.m, font, gnf, c.x, c.y, v.place), c, name: true });
        });
        ups.forEach((c) => {
          const b = nameBox(c.whole, font, gnf, c.x, c.y, c.places[0]);
          if (R.hits({ t: "box", b }, (q) => q.c !== c)) return;
          R.add({ t: "box", b, c, name: true });
          c.sh = false; c.upgraded = true;
        });
      }
      const next = new Map(), nextShort = new Map();
      got.forEach((v, c) => {
        const a = c.k0 != null ? (v.place ? c.k0 : null) : v.at, s = c.k0 != null ? !!v.place && !!c.sh : !!v.short;
        if (!zmin.has(c.id)) { zmin.set(c.id, i); at.set(c.id, new Array(LEVELS).fill(null)); short.set(c.id, new Array(LEVELS).fill(false)); }
        at.get(c.id)[i] = a; short.get(c.id)[i] = s;
        // a node shown only because of "Show all nodes" or "Show all edges", without room for its name yet, is not held
        // without a name: on the next level it tries again for a place of its name (S517; user, 12 December 2026: "Show all
        // nodes in großer Vergrößerung blendet alle Label aus")
        const onlyShown = a == null && c.k0 == null && (input.all || (input.ends && input.ends.has && input.ends.has(c.key)));
        if ((!c.always || c.k0 != null) && !onlyShown) { next.set(c.id, a == null ? -1 : a); nextShort.set(c.id, s); }
      });
      sides = next; wasShort = nextShort;
    }
    function step(budgetMs) {
      const now = () => (typeof performance !== "undefined" ? performance.now() : Date.now()), t0 = now();
      while (T.level < LEVELS) {
        doLevel(T.level);
        T.level++;
        if (now() - t0 >= (budgetMs || 0)) break;
      }
      T.ms += now() - t0;
      T.done = T.level === LEVELS;
      return T.done;
    }
    // the candidates shown at the zoom z (the level of z, or the last level done) with the index of the place of their name
    // (null without a name) and whether it is the short name
    function lookup(z) {
      const i = Math.min(levelOf(z), T.level - 1);
      return { level: i, get: (id) => { const k = zmin.get(id); if (i < 0 || k == null || k > i) return null; return { at: at.get(id)[i], short: short.get(id)[i] }; } };
    }
    return T;
  }
  const api = { placeNodes, FREE, growthAt, LEVELS, ZS, levelOf, table, meets, shapeOf, room };
  W.NODE_ROOM = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
