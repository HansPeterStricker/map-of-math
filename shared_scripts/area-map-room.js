// The table of thresholds of the map, the focus and the areas side by side (todo B1146; user, 10 December 2026: "Wie
// empfohlen"): which nodes show at a zoom and where their names stand, a function of the input alone (NODE_ROOM.table), not
// of the view, of the way to it or of the decision before. One table per input (the candidates chosen by the buttons, lists
// and filters with their places on the map, importance, order, kind, names and their measures, the node selected; the size
// of the nodes and of the font, "Show all nodes", "Show all edges", the kind of the links, the road map view); the last
// eight are kept. A new table computes its first level at once and the others in parts when the page is idle (decision 4);
// until a level is done the nodes of the levels done show, and each level done that changes the picture draws it again.
//   deps: svg, zoom() (the zoom of the growth, zoomGrowth().z), redraw() (draws the nodes again)
//   api: decide(D) → Map unit → { place, at, short }: the nodes of D.units answered from the table of D.all, then the units
//        of D.extra (hexagons of subareas: always shown; the methods and theories are candidates of the table since todo
//        B1393) placed by NODE_ROOM.placeNodes in the room they leave.
//        D: { all, units, extra, opts }
//          all: [{ id, key, mx, my, r, kind, ext, imp, ord, linkable, keep, first, label, labelShort }] every candidate of the
//               table; mx, my the place on the map (units of the <svg>), r the radius at the zoom of opts.GR
//          units: the candidates shown if the table shows them (id as in all; x, y, r, places, m, m1 in pixels)
//          opts: { GR, s (units of the map per pixel), gnf, named, all, ends (a Set or null), links, linkKey, ringOf, ringKey,
//                  frame, taken (boxes for the extra units), namesExtra, linkedOf }
//          linkedOf (todo B1391): null, or a function of all candidates (all and extra) that gives null or the Set of the keys
//                  that "Hide orphans" keeps (linkedKeys of area-model.js); the other candidates take no room in the decision,
//                  except the node selected (keep), the hexagons of the subareas and units hidden by the menus (linkable false)
//        tableFor(all, opts) → the table alone; last: the table asked for last (tests/check-b1146-map.js)
// Loaded after node-room.js and before area-interior.js, area-map-nodes.js and area-multi-areas.js, which create it.
(function () {
  "use strict";
  window.AREA_MAP_ROOM = { create(deps) {
    const { svg, zoom, redraw } = deps, NR = window.NODE_ROOM, ND = window.NODE_DRAW;
    // the names are measured at the size of the font at z = 1 (11 px); NODE_DRAW.nameMetrics gives measures per pixel of it
    const FONT1 = 11;
    const tables = new Map();
    let job = 0, jobTable = null;
    const whenIdle = (fn) => (window.requestIdleCallback ? window.requestIdleCallback(fn, { timeout: 400 }) : setTimeout(fn, 30));
    const dropIdle = (id) => { if (window.cancelIdleCallback) window.cancelIdleCallback(id); else clearTimeout(id); };
    const r2 = (v) => Math.round(v * 100) / 100, w2 = (m) => (m ? r2(m.x1 - m.x0) + "/" + r2(m.y1 - m.y0) : "");
    function tableFor(all, o) {
      // s0: units of the map per pixel at z = 1; the places come from the map, not from the pixels of the screen (those depend
      // on the view and, while it changes, on the moment they are read; finding P2 of the prototype); rounded to 0.01 px, so
      // that the table depends only on what its signature holds
      const s0 = +(o.GR.z * o.s).toPrecision(8), g = o.GR.g;
      const met = o.named ? ND.nameMetrics(svg, all.flatMap((u) => [u.label, u.labelShort]), FONT1) : [];
      const U = all.map((u, i) => ({ id: u.id, key: u.key, kind: u.kind, ext: u.ext || 0, imp: u.imp, pri: u.pri, sgn: u.sgn, ord: u.ord, linkable: u.linkable, keep: !!u.keep, always: !!u.keep, first: !!u.first,
        X: r2(u.mx / s0), Y: r2(u.my / s0), r1: r2(u.r / g), grow: true, m: o.named ? met[2 * i] : null, m1: o.named && u.labelShort !== u.label ? met[2 * i + 1] : null,
        label: u.label, labelShort: u.labelShort }));
      // the input of the table (the measures of the names belong to it: measured before the web font has loaded they differ)
      const sig = [o.gnf || 1, !!o.all, !!o.named, o.linkKey || "", o.ringKey || "", o.ends ? [...o.ends].sort().join(",") : ""].join(";") + "#" +
        U.map((u) => [u.id, u.X, u.Y, u.imp, u.pri != null ? u.pri : "", u.sgn || 0, u.ord, u.kind, u.linkable === false ? 0 : 1, u.keep ? 1 : 0, u.first ? 1 : 0, u.r1, u.label, u.labelShort, w2(u.m), w2(u.m1)].join(",")).join("|");
      let T = tables.get(sig);
      if (T) { tables.delete(sig); tables.set(sig, T); } else {
        T = NR.table({ units: U, font1: FONT1, gnf: o.gnf || 1, links: o.links || null, all: !!o.all, ends: o.ends || null, ringOf: o.ringOf || null });
        tables.set(sig, T);
        if (tables.size > 8) tables.delete(tables.keys().next().value);
      }
      if (!T.level) T.step(0);
      window.AREA_MAP_ROOM.last = T;
      if (!T.done && jobTable !== T) { if (job) dropIdle(job); jobTable = T; job = whenIdle(go); }
      return T;
    }
    // the next levels of the table asked for last, in parts of about 30 ms when the page is idle; the picture is drawn again
    // when the level of the zoom shown improves
    function go() {
      job = 0;
      const T = jobTable;
      if (!T || T.done) { jobTable = null; return; }
      const before = T.lookup(zoom()).level;
      T.step(30);
      if (!T.done) job = whenIdle(go); else jobTable = null;
      if (T.lookup(zoom()).level !== before && !svg.classList.contains("geste")) redraw();
    }
    function decide(D) {
      const o = D.opts, font = 11 * o.GR.f, gnf = o.gnf || 1;
      // the orphans hidden afterwards by "Hide orphans" take no room (todo B1391, S595)
      const linked = o.linkedOf ? o.linkedOf(D.all.concat(D.extra || [])) : null;
      const kept = (u) => !linked || u.key == null || u.keep || u.hx || u.obstacle || u.linkable === false || linked.has(u.key);
      if (linked) D = Object.assign({}, D, { all: D.all.filter(kept), units: D.units.filter(kept), extra: (D.extra || []).filter(kept) });
      const L = tableFor(D.all, o).lookup(o.GR.z), got = new Map();
      D.units.forEach((u) => {
        const v = L.get(u.id);
        if (v) got.set(u, { place: v.at != null && u.m ? u.places[v.at] : null, at: v.at, short: !!v.short && !!u.m1 });
      });
      const extra = D.extra || [];
      if (extra.length) {
        const taken = (o.taken || []).slice();
        got.forEach((v, u) => {
          const a = Math.max(1.2 * u.r, u.ring || 0);
          taken.push({ left: u.x - a, right: u.x + a, top: u.y - a, bottom: u.y + a });
          if (v.place) taken.push(ND.nameBox(v.short ? u.m1 : u.m, font, gnf, u.x, u.y, v.place));
        });
        NR.placeNodes(extra, { font, gnf, frame: o.frame, taken, all: o.all, ends: null, names: o.namesExtra == null ? o.named : o.namesExtra, links: o.links || null })
          .forEach((v, u) => got.set(u, v));
      }
      return got;
    }
    return { decide, tableFor };
  } };
})();
