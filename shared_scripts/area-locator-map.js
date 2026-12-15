// The locator map of the page areas.html (todo B1318; report reports/B1318 2026-12-15 Locator map/brainstorming.md, sketch
// skizzen/2026-12-15 2030 locator-map-c.html; decisions of the user of 15 December 2026): a small card at the lower left,
// above the count of the nodes shown, with the head "Locator map" and a triangle that folds it (smaller and quieter than the
// head "Legend"; open on the first visit, folded it stays folded, localStorage). It shows the whole world map, small:
//   (a) with at most one area chosen (none, or one in focus): a thin frame round the part of the map the view shows;
//   (b) with areas side by side (more than one): those areas outlined, the others veiled, no frame (the view does not show
//       the world map there, so a frame would be wrong);
//   hidden while no area is chosen and the whole map is in view (it would only repeat the map), and in the layouts circle and
//   matrix; only on the map, never in the proof window.
// It has no function besides folding: no click, no hover, no tooltip on the map; the events stay in the card. It takes no room
// from nodes or names, it only covers them (todo B1148: panels never displace).
// The same shapes as the world map (R3): the land, the pale fills of the groups, the tones of the areas, the borders of the
// areas and groups and the coast are copies of the paths the map draws in g.sektoren (with their own fills and opacities),
// and the outline of an area is the outline the area in focus has (area-geometry.js areaOutlineD). The
// surfaces painted with WebGL or the workers (washes, glazes, hatchings; area-landscape.js) are not repeated here: their
// drawer is one canvas per page (area-surface-gl.js), so the card shows the tones the map gives to them.
// Drawing without effects on view, selection or state (R2); sync() is the one drawer.
//   AREA_LOCATOR_MAP.current: the last one created (for tests)
//   AREA_LOCATOR_MAP.create({ svg, host, multiFolders, focusFolder, outlineOf, layoutIsMap }) -> { sync(), info() }
//     svg the <svg> of the map, host the element the card is put in (the frame of the map), multiFolders() the areas side by
//     side or null, focusFolder() the area in focus or null, outlineOf(folder) the path data of the outline of an area, layoutIsMap() false in the layouts circle and matrix
//     sync(): after every view (area-zoom.js onView, onViewBox) and drawing of the map
//     info(): { shown, folded, mode ("frame" | "areas" | null), frame: { x, y, w, h } in px of the small map | null, areas }
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg", KEY = "areas-locator-folded", W = 200, PAD = 0.02;
  const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); Object.entries(attrs || {}).forEach(([k, v]) => e.setAttribute(k, v)); if (parent) parent.appendChild(e); return e; };
  const stored = () => { try { return window.localStorage.getItem(KEY) === "1"; } catch (e) { return false; } };
  const store = (on) => { try { window.localStorage.setItem(KEY, on ? "1" : "0"); } catch (e) { /* no storage under some file:// settings */ } };

  function create(deps) {
    const { svg, host } = deps;
    let card = null, small = null, base = null, over = null, sig = "", box = null, folded = stored(), last = { shown: false, mode: null, frame: null, areas: [] };

    function build() {
      card = document.createElement("div");
      card.className = "lokator-karte schwebe-karte";
      card.hidden = true;
      card.innerHTML = `<div class="lk-kopf" role="button" tabindex="0" aria-expanded="true"><span class="lk-pfeil">▼</span>Locator map</div>`;
      small = el("svg", { class: "lk-bild", width: W, "aria-hidden": "true" });
      base = el("g", { class: "lk-grund" }, small);
      over = el("g", { class: "lk-oben" }, small);
      card.appendChild(small);
      const head = card.querySelector(".lk-kopf");
      const fold = () => { folded = !folded; store(folded); sync(); };
      head.addEventListener("click", fold);
      head.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); fold(); } });
      // nothing on the card reaches the map below it
      ["pointerdown", "mousedown", "click", "dblclick", "contextmenu", "wheel", "mouseover", "mousemove"].forEach((t) => card.addEventListener(t, (ev) => ev.stopPropagation()));
      host.appendChild(card);
    }

    // the copies of the shapes of the world map, made again when the map has drawn new ones
    const SHAPES = "g.sektoren > path.land, g.sektoren > path.gruppe-flaeche.karte-gruppe, g.sektoren > g.gebiet-toene > path, g.sektoren > path.zell-grenze, g.sektoren > path.karte-gruppe-linie, g.sektoren > path.kueste";
    function copyShapes() {
      const src = [...svg.querySelectorAll(SHAPES)];
      const s = src.length + ":" + src.reduce((n, p) => n + (p.getAttribute("d") || "").length, 0) + ":" + src.map((p) => p.getAttribute("fill") || "").join(",");
      if (s === sig && box) return true;
      const lands = src.filter((p) => p.classList.contains("land"));
      if (!lands.length) return false;
      sig = s;
      base.textContent = "";
      src.forEach((p) => {
        const c = el("path", { d: p.getAttribute("d") || "", "fill-rule": p.getAttribute("fill-rule") || "evenodd" }, base);
        const cls = p.getAttribute("class") || (p.parentNode.classList.contains("gebiet-toene") ? "ton" : "");
        c.setAttribute("class", "lk-" + (cls.split(" ")[0] || "ton"));
        ["fill", "fill-opacity"].forEach((a) => { const v = p.getAttribute(a); if (v != null) c.setAttribute(a, v); });
      });
      // the box of the land, a little wider, is the view box of the small map
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      lands.forEach((p) => { const b = p.getBBox(); if (!b.width) return; x0 = Math.min(x0, b.x); y0 = Math.min(y0, b.y); x1 = Math.max(x1, b.x + b.width); y1 = Math.max(y1, b.y + b.height); });
      if (!isFinite(x0)) { sig = ""; return false; }
      const px = (x1 - x0) * PAD, py = (y1 - y0) * PAD;
      box = { x: x0 - px, y: y0 - py, w: x1 - x0 + 2 * px, h: y1 - y0 + 2 * py, land: { x0, y0, x1, y1 } };
      small.setAttribute("viewBox", `${box.x} ${box.y} ${box.w} ${box.h}`);
      small.setAttribute("height", Math.round(W * box.h / box.w));
      return true;
    }

    // the part of the map in view, in the units of the map
    function inView() {
      const M = svg.getScreenCTM(), r = svg.getBoundingClientRect();
      if (!M || !r.width) return null;
      const inv = M.inverse(), pt = (x, y) => { const p = svg.createSVGPoint(); p.x = x; p.y = y; return p.matrixTransform(inv); };
      const a = pt(r.left, r.top), b = pt(r.right, r.bottom);
      return { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.abs(b.x - a.x), h: Math.abs(b.y - a.y) };
    }
    const wholeInView = (V) => { const L = box.land, tx = (L.x1 - L.x0) * 0.02, ty = (L.y1 - L.y0) * 0.02; return V.x <= L.x0 + tx && V.y <= L.y0 + ty && V.x + V.w >= L.x1 - tx && V.y + V.h >= L.y1 - ty; };
    // the outlines of the areas side by side, the same as the area in focus draws (area-geometry.js areaOutlineD), kept until the
    // map or the choice changes
    let outlines = { key: "", ds: [] };
    function outlinesOf(folders) {
      const key = sig + "|" + folders.join(",");
      if (key !== outlines.key) outlines = { key, ds: folders.map((f) => deps.outlineOf(f)).filter(Boolean) };
      return outlines.ds;
    }

    // the place of the card: at the left, above the count of the nodes (its height changes with its rows)
    function placeCard() {
      const count = host.querySelector(".knoten-zahl");
      const h = count && !count.hidden && count.offsetHeight ? count.offsetHeight + 8 : 0;
      card.style.setProperty("--lk-unten", h + "px");
    }

    function sync() {
      if (!card) build();
      const multi = deps.multiFolders ? deps.multiFolders() : null, folders = (multi || []).map((f) => (typeof f === "string" ? f : f && f.folder)).filter(Boolean);
      const focus = deps.focusFolder ? deps.focusFolder() : null;
      const ok = (!deps.layoutIsMap || deps.layoutIsMap()) && copyShapes();
      const V = ok ? inView() : null;
      const mode = !ok || !V ? null : folders.length > 1 ? "areas" : !focus && !folders.length && wholeInView(V) ? null : "frame";
      card.hidden = !mode;
      last = { shown: !!mode, mode, frame: null, areas: folders.length > 1 ? folders : [] };
      if (!mode) return;
      placeCard();
      card.classList.toggle("zu", folded);
      card.querySelector(".lk-pfeil").textContent = folded ? "▶" : "▼";
      card.querySelector(".lk-kopf").setAttribute("aria-expanded", folded ? "false" : "true");
      small.style.display = folded ? "none" : "";
      over.textContent = "";
      if (folded) return;
      const s = W / box.w;
      if (mode === "frame") {
        // the veil outside the part in view and the frame round it; a part larger than the map is cut at its edge
        const x = Math.max(V.x, box.x), y = Math.max(V.y, box.y), x2 = Math.min(V.x + V.w, box.x + box.w), y2 = Math.min(V.y + V.h, box.y + box.h);
        if (x2 <= x || y2 <= y) return;
        el("path", { class: "lk-schleier", "fill-rule": "evenodd", d: `M${box.x},${box.y}h${box.w}v${box.h}h${-box.w}Z M${x},${y}h${x2 - x}v${y2 - y}h${x - x2}Z` }, over);
        el("rect", { class: "lk-rahmen", x, y, width: x2 - x, height: y2 - y }, over);
        last.frame = { x: (x - box.x) * s, y: (y - box.y) * s, w: (x2 - x) * s, h: (y2 - y) * s };
      } else {
        // the areas side by side: the others veiled, these outlined
        const ds = outlinesOf(folders);
        el("path", { class: "lk-schleier", "fill-rule": "evenodd", d: `M${box.x},${box.y}h${box.w}v${box.h}h${-box.w}Z ` + ds.join(" ") }, over);
        ds.forEach((d) => el("path", { class: "lk-umriss", d }, over));
      }
    }
    const api = { sync, info: () => Object.assign({ folded }, last) };
    window.AREA_LOCATOR_MAP.current = api;
    return api;
  }
  window.AREA_LOCATOR_MAP = { create };
})();
