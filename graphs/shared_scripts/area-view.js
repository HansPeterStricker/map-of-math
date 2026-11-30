// The view of the page areas.html in the zoom (todo B164, plan reports/2026-11-10 B164 Umbau area-zoom/plan.md, task 12;
// spec spec.md there, section 3): the free picture beside legend, card and panel, the animation of the view, the view that
// shows an area and the factor of a wheel event. Moved out of area-zoom.js. Zooming in focus never ends the focus (todo B229).
//   State: the running animation (Z.anim, Z.trans).
//   deps: objects of the root (api, svg, SZ, Z), ease of area-util.js, areaBox of area-geometry.js, and the
//         callbacks layer into area-interior.js and showInterior into area-zoom.js (created later).
//   api: the names returned at the end of create (animate, freeRect, visible, focusView, zoomView, stepFactor).
//        Revealing an object by a small pan on a click and
//        the view on a group are gone with the click rule (todos B189, B193: a click never moves the view; enlarging is
//        viewOfBox of area-select.js).
// Loaded after area-nodes.js and before area-zoom.js.
(function () {
  "use strict";
  window.AREA_VIEW = { create(deps) {
    const { SZ, Z, api, areaBox, ease, svg, zoomGrowth, showInterior, layer } = (window.AREA_DEPS || ((d) => d))(deps, "area-view.js");
    // duration of the change map ⇄ area (zoom in and out), in ms (user, 5 November 2026: clearly slower than the first
    // 0.6 s); a way from one area into another (out, then in) takes CHAIN for each half
    const DURATION = 1600, CHAIN = 1200;
    // A running animation of the view stopped without its last step (todo B341, the rest of finding R3 of the review B295: the
    // one copy of what focusOn, zoomOut, stopAnimation of area-focus.js and afterDraw of area-zoom.js each did themselves).
    // Returns whether one was running.
    function cancelAnimation() {
      if (!Z.anim) return false;
      cancelAnimationFrame(Z.anim); Z.anim = null; svg.classList.remove("unterwegs");
      // the view of the frame stopped is applied after the rest of a gesture, unless a new animation begins before (todo B484:
      // no view is applied while an animation runs, area-graph-view.js)
      api.setView(api.getView(), { provisional: true });
      return true;
    }
    // Newly drawn highlights use the same reference as the already drawn nodes while CSS compensates for zoom (B715, S151).
    function drawRef() {
      const ref = api.zoomReference();
      if (ref) return ref;
      const G = zoomGrowth ? zoomGrowth() : { g: 1, f: 1 };
      return { s: api.scale(), g: G.g, f: G.f };
    }
    function animate(target, frame, done, dur = DURATION) {
      // An animation started over a running one: the step due at the end of the running one (done) is dropped with it. If that
      // was the inside of the area in focus (focusOn of area-focus.js), the area would stay empty; the inside is then built at
      // the end of this animation (Z.rebuild, checked below: only an area in focus without its layer is built). No caller does
      // this today: zoomTo and returnTo of area-select.js take the due step with stopAnimation first, the areas side by side
      // leave the focus first.
      if (Z.anim) { cancelAnimationFrame(Z.anim); Z.rebuild = true; }
      const from = api.getView(), t0 = performance.now();
      const fc = { x: from.x + from.w / 2, y: from.y + from.h / 2 }, tc = { x: target.x + target.w / 2, y: target.y + target.h / 2 };
      svg.classList.add("unterwegs");
      const step = (now) => {
        // the time of a frame may lie before t0 (the frame began while a long task still ran, the animation was started in it):
        // without the bound 0 ease(x) of a negative x gives a view of 10^269 (todo B484, search on a slowed CPU)
        const x = Math.max(0, Math.min(1, (now - t0) / dur)), e = ease(x);
        // geometric change of the size, the centre in proportion to the size, so that the move looks even
        const w = from.w * Math.pow(target.w / from.w, e), h = from.h * Math.pow(target.h / from.h, e);
        const s = Math.abs(target.w - from.w) > 1e-6 ? (w - from.w) / (target.w - from.w) : e;
        const cx = fc.x + (tc.x - fc.x) * s, cy = fc.y + (tc.y - fc.y) * s;
        api.setView({ x: cx - w / 2, y: cy - h / 2, w, h }, { provisional: true });
        frame(e);
        if (x < 1) { Z.anim = requestAnimationFrame(step); return; }
        Z.anim = null;
        svg.classList.remove("unterwegs");
        done();
        if (Z.rebuild) { Z.rebuild = false; if (Z.folder && Z.geo && !layer() && api.isMap()) { showInterior(); } }
        api.setView(api.getView());
      };
      Z.anim = requestAnimationFrame(step);
    }
    // An area in focus (user, 7 November 2026: "Wenn Zoomstufe > x: Doppelklick auf Gebiet zeigt einfach Teilgebiete an, ohne
    // weiteres Zoomen, wenn Zoomstufe < x: Doppelklick führt außerdem zu Zoom bis ca. x // Doppelklick in Nachbargebiet:
    // Teilgebiete dort / im alten Gebiet dafür weg // kein weiterer Zoom, aber ein Schwenk."). There is one continuous map; an
    // area in focus shows its classes (sub-areas) and nodes in the places of the stored layout. focusView gives the view
    // after the double click: smaller than the size aimed at (about 60 % of the width or height of the free picture right of
    // the legend) zoomed to that size; larger, the same scale, moved only if the area is not wholly in the picture; null if
    // nothing moves.
    const FOCUS_SHARE = 0.6;
    // the one rule of the free picture beside legend, card and panels: the views of an area, a goal and the whole map use it
    // (todo B396, R3)
    function freeRect() {
      const cw = SZ.width() || 1280, ch = SZ.height() || 620, L = document.querySelector(".legende-gruppen");
      // the legend, the card and the panel "Display" can be moved (7 November 2026): each takes room from the free picture
      // only while it lies at its border (its edge less than 40 px from the edge of the picture), by its actual place
      const B = svg.getBoundingClientRect(), shown = (x) => x && !x.hidden && getComputedStyle(x).display !== "none";
      // at the left the legend; the panel "Explore" stands at the right since todo B411 (user, 16 November 2026: "Explore wird
      // künftig rechts stehen"), together with the card, "Display" and "Filters"
      const E = document.querySelector(".explore-panel"), seen = (x) => shown(x) && getComputedStyle(x).visibility !== "hidden";
      const LE = seen(L) ? L : null;
      const atLeft = (x) => { const r = x.getBoundingClientRect(); return r.width && r.left - B.left < 40 ? r.right - B.left : 0; };
      const left = LE ? atLeft(LE) : 0, m = 16;
      // left of an open panel "Display" or "Filters" or card of an entity (one place for the three, todo B401; they take turns)
      const P = document.getElementById("c-panel"), K = document.querySelector(".infokarte"), FP = document.querySelector(".filter-panel");
      const atRight = (x) => { const r = x.getBoundingClientRect(); return r.width && B.right - r.right < 40 ? B.right - r.left : 0; };
      const right = Math.max(shown(K) ? atRight(K) : 0, P && P.classList.contains("offen") && shown(P) ? atRight(P) : 0, shown(FP) ? atRight(FP) : 0, seen(E) ? atRight(E) : 0);
      // left, right: the pixels covered at the left and right border (also read by the view of the whole map, home of
      // area-graph-view.js, todo B396); x0 … y1: the free picture with a gap of 12 px at the left, 8 px at the right, and m
      const lw = left ? left + 12 : 0, rw = right ? right + 8 : 0;
      return { cw, ch, x0: lw + m, x1: cw - m - rw, y0: m, y1: ch - m, left, right };
    }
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
    // the part of the picture that is visible (the view box widened to the shape of the picture)
    function visible() {
      const v = api.getView(), s = api.scale(), w = (SZ.width() || 1) * s, h = (SZ.height() || 1) * s;
      return { x: v.x + v.w / 2 - w / 2, y: v.y + v.h / 2 - h / 2, w, h, s };
    }
    // a view of the area in focus enlarged by f about (cx, cy), between the view of the area (factor minF) and 6 times; used by
    // setZoom of the page's test interface (the wheel in focus is the page's own, area-graph-view.js)
    const MAXZOOM = 6;
    function zoomView(f, cx, cy, minF = 1) {
      const tv = Z.geo.tv, v = api.getView(), w = Math.min(tv.w / minF, Math.max(tv.w / MAXZOOM, v.w * f)), k = w / v.w;
      api.setView({ x: cx - (cx - v.x) * k, y: cy - (cy - v.y) * k, w, h: v.h * k });
    }
    // factor of one wheel event, weighted by its size: one notch of a mouse wheel (deltaY 100) is 1.15, the many small
    // events of a touchpad count by their size (for zooming in and out alike)
    const stepFactor = (ev) => {
      const d = ev.deltaY * (ev.deltaMode === 1 ? 33 : ev.deltaMode === 2 ? 400 : 1);
      return Math.exp((Math.max(-300, Math.min(300, d)) * Math.log(1.15)) / 100);
    };
    return { animate, cancelAnimation, drawRef, freeRect, focusView, visible, zoomView, stepFactor };
  } };
})();
