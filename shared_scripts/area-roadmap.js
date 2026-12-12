// The road map view of the page areas.html (todo B490.7; since todo B667 without roads, user, 23 November 2026: "Die
// Straßenkarte soll also keine Straßen enthalten und ansonsten genauso reagieren wie die andere Ansicht"; words of the
// glossary, section "Kartenansicht in areas.html"): the ground under the nodes (a picture per area with the landscape of every
// subarea, no borders of the areas, B490.10) and the veil of the focus; the nodes, names, edges, mouse over, selection and
// zoom are those of the diagram. The ground is computed in advance by tests/make-roadmap.js (shared_scripts/
// roadmap-data-themes.js, roadmap-ground/themes/*.webp); every threshold stands in roadmap-rules.js. The level of the ground
// is a pure function of the view at rest (decision E6): sync() reads it from the scale.
//   State: the layers (root), the level of the last sync, the loading of the data.
//   deps: svg, api (scale, layoutE, syncClasses, applyDisplay), state, Z, geometry (area-geometry.js), view (area-view.js:
//         visible), rules (ROADMAP_RULES), where() (roadmapActive of area-toolbar-rules.js), onData() (the data arrived: the
//         root draws again).
//   api: active(), level() -> 0..4 | null (null: not active), sync() (the one drawer of the layers: reads state and view,
//        loads the data when needed, sets the pictures; no effect on view or selection, R2), data(), ringOf(imp, r) (the
//        radius of the white circle round a place of radius r px, 0 without one), dress(g, o) (the circle of an important
//        place through NODE_DRAW.ring, R3), undress(g), styleSwitch, stats() (for tests).
// Loaded after node-draw.js and before area-zoom.js, which creates it (window.AREA_ROADMAP.create).
(function () {
  "use strict";
  window.AREA_ROADMAP = { create(deps) {
    const { svg, api, state, Z, geometry, view, rules, where, onData } = (window.AREA_DEPS || ((d) => d))(deps, "area-roadmap.js");
    const R = rules, TR = window.AREA_TOOLBAR_RULES, ND = window.NODE_DRAW, NS = "http://www.w3.org/2000/svg";
    // the grouping the data are made for (decision E12), their file (loaded when the view is first switched on, decision E5)
    // and the folder of the ground pictures
    const FIELDS = TR.ROADMAP_GROUPING, DATA_FILE = "shared_scripts/roadmap-data-" + FIELDS + ".js";
    const GROUND_DIR = "roadmap-ground/" + FIELDS + "/";
    // the share of the picture round it whose ground pictures are loaded
    const MARGIN = 0.25;
    const PAPER = "#f1ebdc";
    const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
    const f1 = (v) => (Math.round(v * 10) / 10).toString();
    let root = null, L = null, level = null, loading = false;
    const warned = new Set();
    const warnOnce = (k, msg) => { if (warned.has(k)) return; warned.add(k); console.warn(msg); };
    const data = () => (window.ROADMAP_DATA || {})[FIELDS] || null;
    const active = () => TR.roadmapActive(state, where());
    // one unit of the map in coordinates of the page (the scale of the layout of the map, as the generator read it, E1)
    const unit = () => { const EL = api.layoutE && api.layoutE(); return EL ? EL.scale : 0; };
    const pxPerUnit = () => unit() / api.scale();

    // the data file; the root draws again when it stands
    function load() {
      if (data() || loading) return;
      loading = true;
      const s = document.createElement("script");
      s.src = DATA_FILE;
      s.onload = () => { loading = false; if (!data()) warnOnce("data", "road map: " + DATA_FILE + " holds no data (node graphs/tests/make-roadmap.js)"); else if (onData) onData(); };
      s.onerror = () => { loading = false; warnOnce("data", "road map: " + DATA_FILE + " is missing (node graphs/tests/make-roadmap.js)"); };
      document.head.appendChild(s);
    }

    // ------------------------------------------------------------ the layers
    // the areas of the map: prefix, folder, outline (coordinates of the page), box of the ground picture
    function areasOf() {
      const AD = window.AREA_DATA.get(), D = data(), out = [];
      AD.areas().forEach((a) => {
        const A = AD.areaOfFolder(a.folder), AP = A && geometry.areaPlaces(a.folder);
        if (!A || !AP) return;
        const pts = geometry.outlinePts(AP.g) || [];
        out.push({ prefix: A.prefix, folder: a.folder, d: pts.length ? "M" + pts.map((q) => f1(q.x) + " " + f1(q.y)).join("L") + "Z" : "", box: D && D.ground ? D.ground[A.prefix] : null });
      });
      return out;
    }
    // below everything: the regions above it keep their shapes, clicks and borders but lose their fills (area-roadmap.css), so
    // "Show borders" draws the borders of the diagram on the ground (todo B667)
    function placeRoot() {
      if (root.parentNode !== svg || root !== svg.firstChild) svg.insertBefore(root, svg.firstChild);
    }
    function build() {
      if (root) root.remove();
      root = el("g", { class: "rm-root" });
      L = { withData: !!data(), ground: el("g", { class: "rm-ground" }, root), veil: el("path", { class: "rm-veil", "fill-rule": "evenodd" }, root), areas: areasOf(), imgs: new Map() };
      L.areas.forEach((A) => {
        el("path", { class: "rm-paper", d: A.d, fill: PAPER }, L.ground);
        if (!A.box) return;
        const im = el("image", { class: "rm-img", x: A.box.x, y: A.box.y, width: A.box.w, height: A.box.h, preserveAspectRatio: "none", "data-prefix": A.prefix }, L.ground);
        // the pictures are not there (git does not carry them; a worktree needs a link to graphs/roadmap-ground of the
        // working copy, SPEC-areas.md 6.16): the areas stay in the colour of paper
        im.addEventListener("error", () => warnOnce("ground", "road map: ground pictures missing in graphs/" + GROUND_DIR + " (node graphs/tests/make-roadmap.js, or a link to the folder of the working copy); the areas are drawn in the colour of paper"));
        L.imgs.set(A.prefix, im);
      });
    }
    function clear() {
      if (root) root.remove();
      root = null; L = null; level = null;
    }
    // the visible part of the picture widened by the margin, in coordinates of the page
    function frame() {
      const V = view.visible(), mx = MARGIN * V.w, my = MARGIN * V.h;
      return { x0: V.x - mx, x1: V.x + V.w + mx, y0: V.y - my, y1: V.y + V.h + my };
    }
    const meets = (F, x0, y0, x1, y1) => x1 >= F.x0 && x0 <= F.x1 && y1 >= F.y0 && y0 <= F.y1;

    function sync() {
      api.syncClasses();
      if (!active()) { if (root || level != null) clear(); return; }
      if (state.style === "roadmap" && !data()) load();
      // built again when the svg was drawn anew or the data arrived (the boxes of the pictures come with them)
      if (!root || !root.isConnected || (!L.withData && data())) build();
      placeRoot();
      level = R.levelOf(pxPerUnit());
      const F = frame(), res = R.groundRes(level);
      // the ground: a picture only for the areas in the picture and its margin, at the resolution of the level (sync runs
      // only when the view rests)
      L.areas.forEach((A) => {
        const im = L.imgs.get(A.prefix);
        if (!im) return;
        const on = meets(F, A.box.x, A.box.y, A.box.x + A.box.w, A.box.y + A.box.h), href = GROUND_DIR + A.prefix + "-" + res + ".webp";
        if (!on) { if (im.hasAttribute("href")) im.removeAttribute("href"); return; }
        if (im.getAttribute("href") !== href) im.setAttribute("href", href);
      });
      // the focus: the areas outside under a veil in the colour of the sea (section 5 of the plan of B490)
      const A = Z.folder ? L.areas.find((x) => x.folder === Z.folder) : null;
      if (A && A.d) {
        const B = 1e5;
        L.veil.setAttribute("d", `M${-B} ${-B}H${B}V${B}H${-B}Z` + A.d);
        L.veil.style.fill = getComputedStyle(svg.parentNode).backgroundColor || "#cfe2ee";
      } else L.veil.removeAttribute("d");
    }

    // ------------------------------------------------------------ the places
    // the radius in px of the white circle round a node of importance imp drawn with the radius r px (0: none)
    const ringOf = (imp, r) => (active() && ND.RING_PAD[imp] ? r + ND.RING_PAD[imp] : 0);
    // A node drawn as a place: the node as in the diagram, an important one (ringOf) in a white circle with a black rim through
    // the one drawer of the nodes (NODE_DRAW.ring, R3), the first child of its group g (under the shape). o: { imp, r, scale }:
    // r the radius of the shape in px, scale px → coordinates of g (inside an area in focus the group is in coordinates of
    // the page; on the map in px of the screen, scale 1).
    function dress(g, o) {
      const s = o.scale || 1, Rr = ringOf(o.imp || 1, o.r || 0), sig = Rr ? Rr.toFixed(2) + "|" + s.toFixed(5) : "";
      const M = g.__rm;
      if (M && M.sig === sig) return;
      if (M) M.el.remove();
      g.__rm = sig ? { sig, el: ND.ring(g, Rr * s, 1.2 * s) } : null;
    }
    function undress(g) {
      if (!g.__rm) return;
      g.__rm.el.remove();
      g.__rm = null;
    }
    // the switch of the style beside the zoom buttons (area-focus.js): on, possible here (the view would be drawn), toggle
    const styleSwitch = { on: () => state.style === "roadmap", possible: () => TR.roadmapActive(Object.assign({}, state, { style: "roadmap" }), where()), toggle: () => api.applyDisplay(TR.setStyle(state, state.style === "roadmap" ? "graph" : "roadmap")) };
    return { active, level: () => (active() ? level : null), sync, data, ringOf, dress, undress, styleSwitch,
      stats: () => ({ level: active() ? level : null, px: pxPerUnit(), loaded: !!data(), pictures: L ? [...L.imgs.values()].filter((im) => im.hasAttribute("href")).length : 0 }) };
  } };
})();
