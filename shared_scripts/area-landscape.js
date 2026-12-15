// The landscape of the page areas.html (todo B993; todo B1018; raster picture with todo B1060, decisions of the user of
// 8 December 2026: variant C of the sketch skizzen/2026-12-08 1315 b1060-raster.html, the lake district instead of the heath,
// the mountains as vector signs; GLOSSAR.md "Landschaft (eines Teilgebiets)"): with the switch "Landscape" (state.landscape)
// the regions of the subareas show a raster picture of their landscapes, painted by the worker of landscape-raster.js (fields
// as parcels, uplands as wooded heights, high mountains with hillshade, the lake district with lakes, hill country with
// contours), and the mountains of the important statements stand above it (area-mountains.js, created here).
// The picture: one of WORLD × WORLD px for the whole map, made once per layout of the map from the regions of the subareas
// drawn there (g.karten-klassen > g.tg-flaechen path.zoom-klasse, area-subareas.js) with the landscapes of LANDSCAPE_RULES.
// shadesFor; for the area in focus one of FOCUS × FOCUS px from the regions of its inside, made when it is first needed and
// kept in memory per area and layout. The worker runs from a Blob of its source, so that the page works under file://. The
// picture is one <image> under the regions (the map: before g.karten-klassen; the focus: first in g.zoom-sektoren); once it is
// there the class lt-karte or lt-fokus on the <svg> makes the regions clear (area-graph.css), so they keep mouse, dimming and
// outlines; until then they show the plain tones. (Patterns as the paint of every region made each frame of the zoom repaint
// the picture once per region: 1 s per frame with many nodes, user, 8 December 2026: "Er hängt".) Round the area in focus
// the picture of the map is clipped to the outlines of the other areas.
// Drawing without effects on view, selection or state (R2); sync() is the one drawer and reads state, view and the regions drawn.
//   State: the picture of the map and those of the areas in focus (status, box, URL), their images, the request of the next frame.
//   create(deps) -> { sync(), schedule(), info() }
//     deps: svg, api (isMap), state, Z, MN, areaPlaces (area-geometry.js), contents (area-interior.js), landHost, visible,
//           zoomGrowth, roadmapOn, multiOn, lookup, findNode
//     schedule(): sync() in the next frame, once for any number of calls (the view, the nodes of map and focus changed)
//     info(): { on, world (status of the picture of the map), focus (status of the picture of the area in focus), genMs (the last making of a picture in the worker), ms, maxMs, p50, p90, frames, mountains,
//              tones (the regions of the map last given to a worker or to WebGL: [{ folder, i, whole, rgb }], todo B1069) }
// The washes and glazes and the hatching Ink are drawn with WebGL when the browser has a graphics card (todo B1068,
// area-surface-gl.js, syncGl below); the pictures of the workers are the replacement (software rendering, no WebGL 2, a lost
// context) and draw wet in wet and the other hatchings. With WebGL the organic outlines of the <svg> stay the borders of the
// areas of washes and glazes at every zoom (todo B1078; class gl-an, area-graph.css).
// The watercolour washes (todo B1063, state.paint "wash", "bloom" or "glaze", tab Experimental): the same pictures, painted by
// the worker of watercolour-raster.js from the fills of the regions (their tones). The mountains stand over every surface,
// also flat, while state.mountains is on (todo B1067). With a wash the borders of the areas are thin and shown only up to a
// middle zoom (class aq-nah of the <svg> beyond it; user, 8 December 2026: "2 ja, zumindest wenn show borders ON").
// The freehand hatching (todo B1064, state.paint "ink", "pens", "cross", "tint", "pencil", "long" or "crayon", tab Experimental):
// drawn by the worker of hatch-raster.js, which stays alive and keeps the regions of each layer. Each layer (the map, the area
// in focus) has a picture of the whole like a wash and, once the view is zoomed beyond it by more than ZOOM_PIC, a picture of
// the view (with MARGIN on each side), made again ZOOM_REST ms after the view stops changing, when it no longer covers the
// view or its scale differs by more than ZOOM_STEP; until then the last one is scaled. One picture per layer at a time: a view
// that changes while it is made is drawn again after it. The hatching draws the borders itself
// (with "Show borders"), so the outlines of the <svg> are clear (class schraffur-an, area-graph.css).
// "Subarea regions" (todo B1069; user, 9 December 2026: "Mal kleinteiliger mal großteiliger. Analog zur monochromen
// Darstellung"): with the switch on, the picture of the map is made from the regions of the subareas; with it off, from one
// region per area (its outline), in the flat tone of the area (a wash, a hatching; the tone the map without a surface shows
// there, AREA_SURFACE_REGIONS.flatToneOf, so that neighbouring areas of a group differ) or in the landscape that covers the
// largest part of the area. The area in focus shows its subareas only when they are shown there (Z.subs, todo B1169; user,
// 12 December 2026, S508: "Doppelklick zeigt Subareas NICHT an, wenn Show subareas OFF"); else one region in the tone of the area.
// The areas side by side (area-multi-areas.js; a pair or triple of "Strongly related areas" in Explore, todo B1308; user,
// 15 December 2026: "können die strongly related triples auch watercolor hintergrund haben?", "auch Paare"): every area shown
// side by side gets a picture of its own from the regions of its inside, made by the same drawer as the picture of the area in
// focus (make: the worker of the surface, the regions read by AREA_SURFACE_REGIONS.collect), lying first in the layer of its
// regions (g.multi-grund > g.zoom-sektoren, moved with the area); once all are there the class lt-multi on the <svg> makes the
// regions clear (area-graph.css). The map behind them stays faded with its plain tones; WebGL is off meanwhile, because its
// canvas lies under the whole <svg> and so under the faded map.
// Loaded after landscape-raster.js, watercolour-raster.js, hatch-raster.js and area-mountains.js and before area-zoom.js.
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg", WORLD = 2048, FOCUS = 1536, PAD = 24, RETRY_MS = 400;
  // the size of the features in the picture (landscape-raster.js, scale), the strength of the relief (variant C: half), the
  // share of water in the lake district (about a quarter)
  const SCALE = { map: 0.35, focus: 0.5 }, RELIEF = 0.45, LAKE_SHARE = 0.85;
  // the palette: the tones of the legend (variant C of the sketch of 13:15), the ground of the lake district neutral
  const PALETTE = {
    farm: ["#e7e3b4", "#e1dca8", "#ebe6be", "#dcd9a6", "#e4dfae", "#eee9c4", "#d9d6a0"],
    plain: "#e8e6cc", plainGreen: "#e0e2c4",
    hills: "#e2ecc2", hillsHigh: "#d4e0b1",
    forest: "#b8c98f", forestDark: "#9fb27b",
    rockLow: "#d8cebd", rockMid: "#e2d8c8", rockHigh: "#f2eee6",
    lake: "#bccfd5", lakeDeep: "#aac1c9",
  };
  const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
  const f2 = (v) => (Math.round(v * 100) / 100).toString();
  // the worker of landscape-raster.js, started from a Blob of its source (new Worker("file.js") is refused under file://)
  const workerUrls = {};
  function workerOf(name) {
    if (!workerUrls[name]) workerUrls[name] = URL.createObjectURL(new Blob(["(" + window[name].toString() + ")();"], { type: "text/javascript" }));
    return new Worker(workerUrls[name]);
  }
  // the size of the features of a wash in px of the picture: the map 1, the area in focus larger (its subareas are larger there)
  const UNIT = { map: 1, focus: 1.6 };
  // the hatchings (hatch-raster.js) and the limits of the picture of the view
  const HATCHES = ["ink", "pens", "cross", "tint", "pencil", "long", "crayon"], ZOOM_PIC = 1.3, ZOOM_STEP = 1.12, ZOOM_REST = 200, MARGIN = 0.25, MAX_PX = 4096;
  let hatcher = null, hatchReq = 0;
  const hatchDone = new Map();
  function hatchWorker() {
    if (hatcher) return hatcher;
    hatcher = workerOf("hatchRasterWorker");
    hatcher.onmessage = (ev) => {
      const m = ev.data, cb = hatchDone.get(m.req);
      hatchDone.delete(m.req);
      if (m.type === "error") console.warn("hatching: " + m.message);
      if (cb) cb(m.type === "done" ? m.bitmap : null, m.ms || 0); else drop(m.bitmap);
    };
    return hatcher;
  }
  function hatchDraw(msg, done) { const req = ++hatchReq; hatchDone.set(req, done); hatchWorker().postMessage(Object.assign({ cmd: "draw", req }, msg)); return req; }
  // an ImageBitmap or a Blob (the hatchings, encoded in their worker; todo B1100) given up unused
  const drop = (b) => { if (b && b.close) b.close(); };
  // a bitmap as the URL of a PNG blob (for the <image> of the <svg>); a Blob directly
  function urlOf(bitmap, done) {
    if (typeof Blob !== "undefined" && bitmap instanceof Blob) { decoded(URL.createObjectURL(bitmap), done); return; }
    const c = document.createElement("canvas"); c.width = bitmap.width; c.height = bitmap.height;
    c.getContext("2d").drawImage(bitmap, 0, 0);
    bitmap.close();
    c.toBlob((blob) => blob ? decoded(URL.createObjectURL(blob), done) : done(""));
  }
  // the address of a picture handed on only once the browser has loaded and decoded it: the tones of the flat map go (class
  // lt-karte, lt-fokus) in the same frame as the picture appears, not a moment before it (todo B1164; user, 11 December 2026:
  // "Vor dem Zeichnen der Hatchings wechselt die flache Karte noch mal die Farben. Das sollte nicht so sein")
  function decoded(url, done) {
    const im = new Image();
    im.src = url;
    (im.decode ? im.decode() : Promise.resolve()).then(() => done(url), () => done(url));
  }
  function paint(regions, size, scale, done, style) {
    const w = workerOf(style ? "watercolourRasterWorker" : "landscapeRasterWorker"), t0 = performance.now();
    w.onmessage = (ev) => {
      const m = ev.data;
      if (m.type === "error") { w.terminate(); console.warn("landscape: " + m.message); done(null, 0); }
      else if (m.type === "done") { w.terminate(); done(m.bitmap, performance.now() - t0); }
    };
    if (style) w.postMessage({ cmd: "generate", size, style, unit: scale === SCALE.map ? UNIT.map : UNIT.focus, seed: 1063, regions });
    else w.postMessage({ cmd: "generate", size, seed: 7, scale, sea: false, palette: PALETTE, relief: RELIEF, lakeShare: LAKE_SHARE, regions });
  }

  window.AREA_LANDSCAPE = { create(deps) {
    const { svg, api, state, Z, MN, areaPlaces, contents, landHost, visible, roadmapOn, multiOn } = (window.AREA_DEPS || ((d) => d))(deps, "area-landscape.js");
    const LR = window.LANDSCAPE_RULES, SR = window.AREA_SURFACE_REGIONS;
    const { ringsOf, clipOf, areaOf } = SR;
    const MT = window.AREA_MOUNTAINS.create(deps);
    const warned = new Set(), focusPics = new Map();
    let layer = null, defs = null, pending = 0, world = null, worldImg = null, focusImg = null, clip = null, clipFor = null, genMs = 0, retry = 0;
    const on = () => !!(state.landscape || state.paint) && api.isMap() && !roadmapOn();
    const style = () => state.paint || "";
    const hatching = () => HATCHES.includes(state.paint);
    // what a picture depends on besides the regions: the style; for a hatching also the borders, which it draws itself
    // a hatching draws the borders itself along the cells only with "Show borders" and "Smooth borders" off; with "Smooth
    // borders" the smoothed lines of the <svg> are the borders (class glatte-grenzen, area-graph.css), so every border shows
    // once and never as staircase and smoothed line together (todo B1141, B1135)
    const ownBorders = () => !!state.lines && !state.organic;
    const look = () => style() + (hatching() ? (ownBorders() ? "|b" : "|-") : "");
    let nextSet = 0, mapTones = [];
    // the regions of the map given to a drawer, for info() (test W17)
    const noteTones = (regions) => { mapTones = regions.map((r) => ({ folder: r.folder, i: r.i, whole: !!r.whole, rgb: r.rgb })); };
    const views = { map: null, focus: null };
    // the zoom beyond which the borders of a wash are hidden (factor against the whole map, from zoomGrowth: g = 1 + 0.15 ln z)
    const NEAR_ZOOM = 6;

    function ensureDefs() {
      if (defs && defs.parentNode === svg) return;
      // a new svg: the clip of the focus went with the old defs
      dropAll();
      defs = el("defs", { class: "landschaft-defs" });
      svg.insertBefore(defs, svg.firstChild);
    }
    // the layer of the picture of the map directly under the regions of the subareas (MN.gc of area-map-nodes.js)
    function mapLayer() {
      if (!MN.gc || !MN.gc.parentNode) return null;
      if (!layer) layer = el("g", { class: "landschaft-karte" });
      if (layer.parentNode !== MN.gc.parentNode || layer.nextSibling !== MN.gc) MN.gc.parentNode.insertBefore(layer, MN.gc);
      return layer;
    }
    function image(img, P) {
      const b = P.box;
      if (!img) img = el("image", { class: "lt-bild", preserveAspectRatio: "none" });
      if (img.getAttribute("href") !== P.url) {
        [["x", b.x], ["y", b.y], ["width", b.w], ["height", b.h]].forEach(([k, v]) => img.setAttribute(k, f2(v)));
        img.setAttribute("href", P.url);
      }
      return img;
    }
    function dropPic(P) { P.gone = true; if (P.url) URL.revokeObjectURL(P.url); if (P.set && hatcher) hatcher.postMessage({ cmd: "drop", key: P.set }); }
    function dropView(name) { const V = views[name]; if (!V) return; clearTimeout(V.timer); V.gone = true; if (V.url) URL.revokeObjectURL(V.url); if (V.img) V.img.remove(); views[name] = null; const B = name === "map" ? worldImg : focusImg; if (B) B.style.visibility = ""; }
    function dropAll() {
      dropMulti();
      if (world) dropPic(world);
      focusPics.forEach(dropPic);
      focusPics.clear();
      if (worldImg) worldImg.remove();
      if (focusImg) focusImg.remove();
      if (clip) clip.remove();
      world = worldImg = focusImg = clip = clipFor = null;
      dropView("map"); dropView("focus");
      svg.classList.remove("lt-karte", "lt-fokus", "aq-nah");
    }
    function clear() { dropAll(); glOff(); if (layer) layer.remove(); }

    // the landscapes of the subareas of an area in the order of its classes (the regions of area-class-regions.js)
    function landsOf(folder) {
      const AP = areaPlaces(folder);
      if (!AP) return null;
      const names = AP.P0.classes.map((c) => c.name);
      return LR.shadesFor(folder, names, names.map(() => ({ fill: "" })), true, window.SUBAREA_LANDSCAPES, (msg) => { if (!warned.has(folder)) { warned.add(folder); console.warn(msg); } }).map((s) => s.land);
    }
    // an area as one region (todo B1069, "Subarea regions" off): the outline of the area, the landscape of its largest part
    function wholeOf(folder, paths) {
      const rings = paths.length ? clipOf(paths[0]) : null;
      if (!rings || !rings.length) return null;
      const lands = landsOf(folder) || [], by = new Map();
      paths.forEach((p, ci) => { const t = lands[ci] || "hills"; by.set(t, (by.get(t) || 0) + areaOf(ringsOf(p.getAttribute("d") || ""))); });
      let type = "hills", best = -1;
      by.forEach((a, t) => { if (a > best) { best = a; type = t; } });
      return { type, rings, clip: null };
    }
    // the regions of a group of subareas as input of the worker, in px of a picture of size N over their bounding box
    function input(groups, N, wash, map) {
      const got = wash ? SR.collect(groups, { light: true }) : [];
      if (wash && map) noteTones(got);
      const raw = got.map((r) => ({ rgb: r.rgb, rings: r.rings, clip: r.clip }));
      if (!wash) groups.forEach(({ folder, paths, whole }) => {
        if (whole) { const W = wholeOf(folder, paths); if (W) raw.push(W); return; }
        const lands = landsOf(folder) || [];
        paths.forEach((p, ci) => { const rings = ringsOf(p.getAttribute("d") || ""), clip = clipOf(p); if (rings.length) raw.push({ type: lands[ci] || "hills", rings, clip }); });
      });
      if (!raw.length) return null;
      // the ID buffer of the worker holds 254 ids: beyond that, one id per landscape (the type is all the worker needs), each
      // region kept with its own rings and clip (todo B1233: merged into one region per landscape, the rings of neighbouring
      // subareas overlapped beyond the outlines of their areas, cancelled each other out even-odd and lost their clip, so the
      // map with "Subareas" (348 regions) showed holes in the tones of the areas and the picture spilled over the coast)
      const idOf = new Map();
      if (!wash && raw.length > 254) raw.forEach((r) => { if (!idOf.has(r.type)) idOf.set(r.type, idOf.size + 1); r.id = idOf.get(r.type); });
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      raw.forEach((r) => r.rings.forEach((ring) => ring.forEach(([x, y]) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); })));
      // a square picture: the box widened to a square round its middle, PAD px free at the edge
      const side = Math.max(x1 - x0, y1 - y0) * N / (N - 2 * PAD), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      const box = { x: cx - side / 2, y: cy - side / 2, w: side, h: side }, k = N / side;
      const px = (ring) => ring.map(([x, y]) => [(x - box.x) * k, (y - box.y) * k]);
      const regions = raw.map((r, i) => ({ id: r.id || i + 1, type: r.type, rgb: r.rgb, rings: r.rings.map(px), clip: r.clip ? r.clip.map(px) : null }));
      return { regions, box, k };
    }
    // a picture: painted by the worker, masked to the regions (the gaps between the subareas stay free), kept as a PNG blob
    // a picture of a hatching: the regions in units of the layer sent once to the worker (kept there as the set P.set), the
    // whole drawn at about 2 px of the picture per px of the screen
    function makeHatch(P, groups, N, frame) {
      const regions = SR.collect(groups, { light: false }), outlines = new Map();
      if (P === world) noteTones(regions);
      regions.forEach((r) => { const o = r.whole ? r.rings : r.clip; if (o && !outlines.has(r.folder)) outlines.set(r.folder, o); });
      if (!regions.length) { P.status = "failed"; return; }
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      regions.forEach((r) => r.rings.forEach((ring) => ring.forEach(([x, y]) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); })));
      const side = Math.max(x1 - x0, y1 - y0) * N / (N - 2 * PAD), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, k = N / side;
      P.box = { x: cx - side / 2, y: cy - side / 2, w: side, h: side };
      // the scale of the screen now (the view of the whole when the picture is made), at most k (1 px of the picture per px)
      const m = frame && frame.getScreenCTM && frame.getScreenCTM();
      P.css = Math.min(k, m ? Math.hypot(m.a, m.b) : k / 2);
      P.set = "s" + (++nextSet);
      hatchWorker().postMessage({ cmd: "set", key: P.set, regions, outlines: [...outlines.values()] });
      hatchDraw({ key: P.set, box: P.box, W: N, H: N, k, css: P.css, style: style(), borders: ownBorders() }, (bitmap, ms) => {
        if (P.gone) { drop(bitmap); return; }
        if (!bitmap) { P.status = "failed"; return; }
        genMs = ms;
        urlOf(bitmap, (url) => { if (P.gone) { if (url) URL.revokeObjectURL(url); return; } P.url = url; P.status = url ? "ready" : "failed"; schedule(); });
      });
    }
    // ---- the picture of the view of a layer (a hatching zoomed beyond its picture of the whole): frame, the <g> it lies in;
    // P, the picture of the whole (its set of regions, its scale); after, the <image> it lies above
    function syncView(name, frame, P, after) {
      let V = views[name];
      if (V && V.set !== P.set) { dropView(name); V = null; }
      const m = frame && frame.getScreenCTM && frame.getScreenCTM();
      if (!m) return;
      const css = Math.hypot(m.a, m.b);
      if (css <= P.css * ZOOM_PIC) { if (V && V.img) V.img.style.display = "none"; if (V) clearTimeout(V.timer); if (after) after.style.visibility = ""; return; }
      if (!V) V = views[name] = { set: P.set, img: null, url: "", box: null, css: 0, timer: 0, req: 0, busy: false, again: false, gone: false };
      // the picture on the screen: the box of the <svg> without the transform of a gesture (todo B1061)
      const R0 = api.rest(), inv = m.inverse();
      const pts = [[R0.left, R0.top], [R0.right, R0.top], [R0.left, R0.bottom], [R0.right, R0.bottom]].map(([x, y]) => new DOMPoint(x, y).matrixTransform(inv));
      const vb = { x0: Math.min(...pts.map((p) => p.x)), y0: Math.min(...pts.map((p) => p.y)), x1: Math.max(...pts.map((p) => p.x)), y1: Math.max(...pts.map((p) => p.y)) };
      if (V.img) {
        if (V.img.parentNode !== frame || V.img.previousSibling !== after) { if (after && after.parentNode === frame) after.after(V.img); else frame.insertBefore(V.img, frame.firstChild); }
        V.img.style.display = "";
      }
      const b = V.box, covers = b && b.x <= vb.x0 && b.y <= vb.y0 && b.x + b.w >= vb.x1 && b.y + b.h >= vb.y1;
      // the picture of the whole only where the picture of the view does not reach (its strokes would show between the others)
      if (after) after.style.visibility = covers && V.img ? "hidden" : "";
      if (covers && Math.abs(Math.log(css / V.css)) < Math.log(ZOOM_STEP)) return;
      clearTimeout(V.timer);
      V.timer = setTimeout(() => {
        if (V.gone) return;
        if (V.busy) { V.again = true; return; }
        V.busy = true;
        const w = vb.x1 - vb.x0, h = vb.y1 - vb.y0, box = { x: vb.x0 - w * MARGIN, y: vb.y0 - h * MARGIN, w: w * (1 + 2 * MARGIN), h: h * (1 + 2 * MARGIN) };
        const k = Math.min(css * (window.devicePixelRatio || 1), MAX_PX / Math.max(box.w, box.h));
        const req = V.req = hatchDraw({ key: P.set, box, W: Math.ceil(box.w * k), H: Math.ceil(box.h * k), k, css, style: style(), borders: ownBorders() }, (bitmap, ms) => {
          const free = () => { V.busy = false; if (V.again) { V.again = false; schedule(); } };
          if (V.gone || req !== V.req) { drop(bitmap); free(); return; }
          if (!bitmap) { free(); return; }
          genMs = ms;
          urlOf(bitmap, (url) => {
            free();
            if (V.gone || req !== V.req) { if (url) URL.revokeObjectURL(url); return; }
            if (V.url) URL.revokeObjectURL(V.url);
            V.url = url; V.box = box; V.css = css;
            V.img = image(V.img, V);
            [["x", box.x], ["y", box.y], ["width", box.w], ["height", box.h]].forEach(([k2, v]) => V.img.setAttribute(k2, f2(v)));
            schedule();
          });
        });
      }, ZOOM_REST);
    }
    function make(P, groups, N, scale, frame) {
      if (hatching()) { makeHatch(P, groups, N, frame); return; }
      const I = input(groups, N, P.style, P === world);
      if (!I) { P.status = "failed"; return; }
      P.box = I.box;
      paint(I.regions, N, scale, (bitmap, ms) => {
        if (P.gone) { if (bitmap) bitmap.close(); return; }
        if (!bitmap) { P.status = "failed"; return; }
        genMs = ms;
        const c = document.createElement("canvas"); c.width = N; c.height = N;
        const g = c.getContext("2d");
        g.fillStyle = "#000";
        const path = (rings) => { const p = new Path2D(); rings.forEach((ring) => { ring.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y))); p.closePath(); }); return p; };
        I.regions.forEach((r) => { g.save(); if (r.clip) g.clip(path(r.clip)); g.fill(path(r.rings), "evenodd"); g.restore(); });
        g.globalCompositeOperation = "source-in";
        g.drawImage(bitmap, 0, 0);
        bitmap.close();
        c.toBlob((blob) => {
          if (P.gone || !blob) return;
          decoded(URL.createObjectURL(blob), (url) => {
            if (P.gone) { URL.revokeObjectURL(url); return; }
            P.url = url;
            P.status = "ready";
            schedule();
          });
        });
      }, P.style);
    }
    // ---- the picture of the map: once all regions of the subareas are drawn (area-subareas.js draws them in idle time)
    // the layout of the map: the areas with the first corner of their outline (a new layout, a new picture)
    const layoutKey = () => MN.areas.map((A0) => { const AP = areaPlaces(A0.folder); const p = AP && AP.g.poly && AP.g.poly[0]; return A0.folder + (p ? ":" + Math.round(p.x) + "," + Math.round(p.y) : ""); }).join("|") + (state.organic === false ? "|hex" : "") + (state.subregions ? "|sub" : "|whole");
    const mapGroups = () => [...MN.gc.querySelectorAll(":scope > g.tg-flaechen")].map((g) => ({ folder: g.dataset.folder, paths: [...g.querySelectorAll("path.zoom-klasse")], whole: !state.subregions }));
    function syncWorld() {
      const key = layoutKey() + "|" + look();
      if (world && world.key !== key) { dropAll(); }
      const groups = mapGroups();
      const want = MN.areas.filter((A0) => areaPlaces(A0.folder)).length;
      if (!world) {
        if (groups.length < want) { later(); return; }
        world = { key, style: style(), status: "pending", box: null, url: "", gone: false };
        make(world, groups, WORLD, SCALE.map, mapLayer());
        return;
      }
    }
    // ---- the picture of the area in focus: from the regions of its inside
    function syncFocus(folder, C) {
      const fm = C.map.fm, host = landHost && landHost();
      let P = focusPics.get(folder);
      const whole = Z.subs === false;
      if (P && (P.fm !== fm || P.look !== look() || P.whole !== whole)) { dropPic(P); focusPics.delete(folder); P = null; if (views.focus) dropView("focus"); }
      if (!P) {
        const paths = [...svg.querySelectorAll("g.zoom-sektoren path.zoom-klasse")];
        if (!paths.length || !host) { later(); return; }
        P = { fm, style: style(), look: look(), whole, status: "pending", box: null, url: "", gone: false };
        focusPics.set(folder, P);
        make(P, [{ folder, paths, whole }], FOCUS, SCALE.focus, C.gSec);
        return;
      }
      const gs = C.gSec;
      if (P.status !== "ready" || !gs) { svg.classList.remove("lt-fokus"); return; }
      focusImg = image(focusImg, P);
      if (focusImg.parentNode !== gs || gs.firstChild !== focusImg) gs.insertBefore(focusImg, gs.firstChild);
      svg.classList.add("lt-fokus");
      if (P.set) syncView("focus", gs, P, focusImg);
    }
    // ---- the picture of the map under the regions; round the focus clipped to the outlines of the other areas
    function syncMap() {
      const ML = mapLayer();
      if (!(world && world.status === "ready" && ML)) { svg.classList.remove("lt-karte"); if (worldImg) worldImg.style.display = "none"; if (views.map && views.map.img) views.map.img.style.display = "none"; return; }
      if (Z.folder && clipFor !== Z.folder) {
        if (clip) clip.remove();
        clip = el("clipPath", { id: "lt-um-fokus" }, defs);
        MN.areas.forEach((A0) => {
          if (A0.folder === Z.folder) return;
          const AP = areaPlaces(A0.folder);
          if (!AP) return;
          const poly = AP.g.hexPoly || AP.g.poly;
          el("path", { d: "M" + poly.map((p) => f2(p.x) + "," + f2(p.y)).join("L") + "Z" }, clip);
        });
        clipFor = Z.folder;
      }
      worldImg = image(worldImg, world);
      if (Z.folder) worldImg.setAttribute("clip-path", "url(#lt-um-fokus)"); else worldImg.removeAttribute("clip-path");
      if (worldImg.parentNode !== ML) ML.insertBefore(worldImg, ML.firstChild);
      worldImg.style.display = "";
      svg.classList.add("lt-karte");
      if (world.set) {
        syncView("map", ML, world, worldImg);
        // round the area in focus the picture of the view is clipped like the picture of the map
        const V = views.map;
        if (V && V.img) { if (Z.folder) V.img.setAttribute("clip-path", "url(#lt-um-fokus)"); else V.img.removeAttribute("clip-path"); }
      }
    }
    // ---- the pictures of the areas side by side (todo B1308): one per area, from the regions of its inside, as in focus
    const multiPics = new Map();
    function dropMultiPic(folder) { const P = multiPics.get(folder); if (!P) return; dropPic(P); if (P.img) P.img.remove(); multiPics.delete(folder); }
    function dropMulti() { [...multiPics.keys()].forEach(dropMultiPic); svg.classList.remove("lt-multi"); }
    function syncMulti() {
      // the map without its picture (faded behind the areas side by side, area-graph.css), no WebGL, no picture of a focus
      glOff();
      svg.classList.remove("lt-karte", "lt-fokus", "aq-nah");
      if (worldImg) worldImg.style.display = "none";
      if (views.map && views.map.img) views.map.img.style.display = "none";
      if (views.focus) dropView("focus");
      const grounds = [...svg.querySelectorAll("g.multi-ebene > g.multi-grund")], shown = new Set(grounds.map((g) => g.dataset.folder));
      [...multiPics.keys()].forEach((f) => { if (!shown.has(f)) dropMultiPic(f); });
      let all = grounds.length > 0;
      grounds.forEach((g) => {
        const folder = g.dataset.folder, gs = g.querySelector(":scope > g.zoom-sektoren");
        const paths = gs ? [...gs.querySelectorAll("path.zoom-klasse")] : [];
        if (!paths.length) { all = false; later(); return; }
        // the regions of the subareas as the inside draws them (their tones; a flat tone of the whole area would be read from
        // the map under the place the area had there, not where it stands side by side)
        const key = look() + "|" + sigOf(paths);
        let P = multiPics.get(folder);
        if (P && P.key !== key) { dropMultiPic(folder); P = null; }
        if (!P) {
          P = { key, style: style(), status: "pending", box: null, url: "", gone: false, img: null };
          multiPics.set(folder, P);
          make(P, [{ folder, paths, whole: false }], FOCUS, SCALE.focus, gs);
        }
        if (P.status !== "ready") { all = false; return; }
        P.img = image(P.img, P);
        if (P.img.parentNode !== gs || gs.firstChild !== P.img) gs.insertBefore(P.img, gs.firstChild);
      });
      svg.classList.toggle("lt-multi", all);
    }
    function later() { if (!retry) retry = setTimeout(() => { retry = 0; schedule(); }, RETRY_MS); }

    // the time of the last drawing and the longest one (ms); the times of the last 400 drawings for info()
    let lastMs = 0, maxMs = 0;
    const times = [];
    const pct = (p) => { const t = times.slice().sort((a, b) => a - b); return t.length ? t[Math.min(t.length - 1, Math.floor(p * t.length))] : 0; };
    function sync() {
      const t0 = performance.now();
      try { syncNow(); } finally { lastMs = performance.now() - t0; maxMs = Math.max(maxMs, lastMs); times.push(lastMs); if (times.length > 400) times.shift(); }
    }
    function syncNow() {
      pending = 0;
      const isOn = on();
      // the mountains over any surface, also flat (todo B1067), not in the road map view and with areas side by side
      MT.sync(!!state.mountains && api.isMap() && !roadmapOn() && !multiOn());
      if (!isOn) { clear(); return; }
      if (!MN.areas || !MN.areas.length || !MN.gc) return;
      ensureDefs();
      if (multiOn()) { syncMulti(); return; }
      if (multiPics.size) dropMulti();
      // WebGL or the pictures of the workers (todo B1068): with WebGL no pictures; without it the canvas hidden
      const mode = glMode();
      if (mode === "gl" && (world || worldImg || focusPics.size)) dropAll();
      if (mode !== "gl") glOff();
      const z = deps.zoomGrowth ? deps.zoomGrowth().g : 1;
      svg.classList.toggle("aq-nah", !!state.paint && !hatching() && z > 1 + 0.15 * Math.log(NEAR_ZOOM));
      if (mode === "gl") { syncGl(); return; }
      syncWorld();
      const C = Z.folder ? contents() : null;
      if (Z.folder && C && C.map) syncFocus(Z.folder, C); else { svg.classList.remove("lt-fokus"); if (views.focus) dropView("focus"); }
      syncMap();
    }
    // ---- the surfaces drawn with WebGL (todo B1068): washes, glazes and Ink in every frame of the view, on a canvas under the
    // <svg> (area-surface-gl.js); the layers map, focus and land read from the <svg> when they change, the matrices in every
    // frame; while the view moves (frame(true)) at half resolution once a frame takes longer than 25 ms (SURFACE_GL_RULES.frameRule)
    const GLR = window.SURFACE_GL_RULES, SGL = window.AREA_SURFACE_GL;
    const glRule = GLR.frameRule({ slowMs: 25, backMs: 5, size: 30 }), glKeys = { map: "", focus: "", land: "" };
    let glDraw = null, glMoving = false;
    const glMode = () => GLR.choose(state.paint || "", SGL.probe().status, glDraw ? glDraw.info().lost : false);
    function glOff() {
      if (glDraw) glDraw.hide();
      if (svg.classList.contains("gl-an")) svg.classList.remove("gl-an", "lt-karte", "lt-fokus");
    }
    // the path data and the fills of the regions, enough to see a new gap, new borders or new tones (todo B1183, S516: the
    // landscape gives the regions tones of its own; back on a watercolour the regions get their colours again with the same
    // paths, and a key without the fills kept the layer of WebGL with the tones of the landscape)
    const sigOf = (paths) => {
      let h = 0;
      for (const p of paths) { const c = p.getAttribute("fill") || ""; for (let i = 0; i < c.length; i++) h = (h * 31 + c.charCodeAt(i)) | 0; }
      return paths.reduce((s, p) => s + (p.getAttribute("d") || "").length, 0) + ":" + paths.length + ":" + (h >>> 0).toString(36);
    };
    // The regions of the map computed beforehand (todo B1174; user, 12 December 2026: "Wasserfarben für Erststart
    // vorabberechnen, damit sie sofort da sind!"): area-watercolour-start.js (tests/make-watercolour-start.js) holds the regions
    // of the map without "Subareas" (the default) as SR.collect gives them, in the coordinates of the map (independent of the screen; WebGL paints them at the
    // resolution of the screen), for the stored layout. At the start the subareas draw their regions in idle time over several
    // seconds; until all are there the map layer of WebGL takes these, if the layout, the borders and the gap are those of the
    // data, then the regions of the <svg> as before.
    const baseKey = () => layoutKey().replace(/\|(sub|whole)$/, "");
    function startRegions() {
      const D = window.AREA_WATERCOLOUR_START;
      if (!D || state.gap || state.subregions || baseKey() !== D.key) return null;
      if (!D.regions) D.regions = D.whole.map((r) => ({ rgb: r.rgb, folder: r.folder, i: r.i, clip: null, whole: true, rings: r.rings.map((f) => { const ring = []; for (let k = 0; k + 1 < f.length; k += 2) ring.push([f[k], f[k + 1]]); return ring; }) }));
      return { key: "start|" + D.key, regions: D.regions };
    }
    // the data for tests/make-watercolour-start.js: the regions of the map in both modes, once all are drawn (else null)
    function startData() {
      const groups = mapGroups(), want = MN.areas.filter((A0) => areaPlaces(A0.folder)).length;
      if (groups.length < want) return null;
      const of = (whole) => SR.collect(groups.map((g) => Object.assign({}, g, { whole })), { light: true });
      return { key: baseKey(), whole: of(true), sub: of(false) };
    }
    function syncGl() {
      if (!glDraw) glDraw = SGL.create({ host: svg.parentNode, before: svg, onLost: schedule, onRestore: schedule, onResize: schedule });
      // the regions always hexagonal (todo B1135): organic false for the layers of WebGL
      const ink = state.paint === "ink", light = ink ? "|ink" : "|light";
      if (!glMoving || !glKeys.map) {
        const groups = mapGroups(), want = MN.areas.filter((A0) => areaPlaces(A0.folder)).length;
        const S = groups.length < want && !ink ? startRegions() : null;
        if (groups.length < want && !S) { later(); glOff(); return; }
        if (S) { later(); if (S.key !== glKeys.map) { glDraw.setLayer("map", { key: S.key, regions: S.regions, sub: !!state.subregions, organic: false }); glKeys.map = S.key; } }
        else {
        const key = layoutKey() + light + "|" + sigOf(groups.flatMap((g) => g.paths));
        if (key !== glKeys.map) { const regions = SR.collect(groups, { light: !ink }); noteTones(regions); glDraw.setLayer("map", { key, regions, sub: !!state.subregions, organic: false }); glKeys.map = key; }
        }
      }
      const C = Z.folder ? contents() : null;
      let focusOn = false;
      if (Z.folder && C && C.map && C.gSec) {
        const paths = [...svg.querySelectorAll("g.zoom-sektoren path.zoom-klasse")];
        if (paths.length) {
          const whole = Z.subs === false, key = Z.folder + light + "|hex" + (whole ? "|whole" : "|sub") + "|" + sigOf(paths);
          if (key !== glKeys.focus) { glDraw.setLayer("focus", { key, regions: SR.collect([{ folder: Z.folder, paths, whole }], { light: !ink }), sub: !whole, organic: false }); glKeys.focus = key; }
          focusOn = true;
        } else later();
      }
      if (!focusOn && glKeys.focus) { glDraw.setLayer("focus", null); glKeys.focus = ""; }
      const ground = focusOn ? SR.groundOf(svg) : null;
      glDraw.setLayer("ground", ground);
      if (!glMoving || !glKeys.land) { const LD = SR.landOf(svg, { tones: !ink }); glDraw.setLayer("land", LD.items.length ? LD : null); glKeys.land = LD.key || "-"; }
      // the matrices of the layers in px of the canvas (it covers the box of the <svg>; during a gesture getScreenCTM includes
      // the CSS transform of the <svg>, its box without it is api.rest(), todo B1061)
      const r = api.rest(), dpr = window.devicePixelRatio || 1;
      const mOf = (g) => { const M = g && g.getScreenCTM && g.getScreenCTM(); return M ? [M.a * dpr, (M.e - r.left) * dpr, (M.f - r.top) * dpr] : null; };
      const layers = [{ name: "map", m: mOf(MN.gc) }];
      if (focusOn) layers.push({ name: "focus", m: mOf(C.gSec) });
      const scale = glMoving ? glRule.movingScale() : 1;
      // the time of a frame drawn while the view moves, until the graphics card has finished it (plan E5; not the distance of
      // two drawn frames, which follows the steps of the wheel)
      const onTime = glMoving ? (ms, sc) => glRule.add(ms, sc) : null;
      const drawn = glDraw.draw({ style: state.paint, layers, land: mOf(svg.querySelector("g.sektoren")), ground: ground ? mOf(ground.frame) : null, borders: ink && ownBorders() ? (state.subregions ? 2 : 1) : 0, scale, dpr, skipFolder: focusOn ? Z.folder : "", onTime });
      if (!drawn) { glOff(); return; }
      svg.classList.add("gl-an", "lt-karte");
      svg.classList.toggle("lt-fokus", focusOn);
    }
    // a frame of the view (area-graph-view.js applyView, the hook onViewBox): provisional while the view moves; the view at
    // rest (onView) ends the movement; only WebGL draws in every frame; the view at rest draws the pictures of the workers too
    // (todo B1233: an area in focus without entities shown drew no nodes, so nothing asked for the landscape and it never came)
    function frame(provisional) {
      glMoving = !!provisional;
      if (on() && (glMode() === "gl" || !provisional)) schedule();
    }
    function glInfo() {
      const base = glDraw ? glDraw.info() : { status: SGL.probe().status, renderer: SGL.probe().renderer, lost: false, scale: 1, frames: 0 };
      return Object.assign({ mode: on() ? glMode() : "none", moving: glMoving, p50: glRule.median(base.scale || 1) }, base);
    }
    function schedule() {
      if (pending) return;
      pending = requestAnimationFrame(sync);
    }
    function info() {
      const F = Z.folder ? focusPics.get(Z.folder) : null;
      const view = (V) => (V ? (V.url ? (V.img && V.img.style.display !== "none" ? "shown" : "hidden") : "pending") : "none");
      return { gl: glInfo(), on: on(), world: world ? world.status : "none", focus: F ? F.status : "none", views: { map: view(views.map), focus: view(views.focus) }, genMs, mountains: MT.info(), tones: mapTones, ms: lastMs, maxMs, p50: pct(0.5), p90: pct(0.9), frames: times.length };
    }
    return { sync, schedule, info, frame, startData, glRegionAt: (x, y) => (glDraw ? glDraw.regionAt(x, y) : null) };
  } };
})();
