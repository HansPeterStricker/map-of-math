// The toning down around a group, an area or a subarea selected on the page areas.html (todo B1122; user, 10 December 2026,
// decision 1 a, variant A of reports/B1122 2026-12-10 Klickregel/vorschlag.md): everything outside the object recedes as the
// other areas in focus. The one drawer of this picture (R3), called only by syncSelection and redraw of area-select.js (R2:
// it draws, it changes no state and no view):
//   - a veil of the colour of the paper (opacity .55 as the veil of a highlight, todo B1106) over the whole picture below the
//     nodes, the bands and the lit outlines, with the object cut out (g.dim-veil: a rect with a mask; the cut-out are copies of
//     the drawn outlines of the object: the region of the group, the outline of the area, the region of the subarea, each
//     with the transform from its place to the veil). It also tones the pictures of the surface under the <svg>.
//   - the class dim-out at the nodes, the points of the areas, the mountains and the names of the groups outside the object:
//     pale (--blass), without names, nodes with their tooltip only, a click going to the region below (node-draw.js, wire; todo B1187); the class dim-outside at the <svg>.
// Nothing while the areas stand side by side (multiOpen) and nothing in a layout without the regions of the map.
//   deps: svg, Z (the focus), G (the units), info (of area-select.js: areaOfNode, folderOfArea, folderOfSub, groupOfArea,
//         areaOfFolder), multiOpen().
//   api: draw(t) with the target shown (or null).
// Loaded after area-selection.js and before area-select.js.
(function () {
  "use strict";
  window.AREA_SELECT_DIM = { create(deps) {
    const { svg, Z, G, info, multiOpen } = (window.AREA_DEPS || ((d) => d))(deps, "area-select-dim.js");
    const SEL = window.AREA_SELECTION, NS = "http://www.w3.org/2000/svg";
    const mk = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); if (parent) parent.appendChild(e); return e; };
    // cur: the veil drawn { sig, g, rect, mask, pairs: [[source, copy]] }
    let cur = null;
    const sigOf = (t) => (t ? t.kind + "|" + t.key : "");
    const esc = (s) => (window.CSS && CSS.escape ? CSS.escape(s) : String(s).replace(/"/g, '\\"'));
    // ------------------------------------------------------------ the outlines of the object (the cut-out)
    // the drawn shapes of t: [{ el, clip }] (clip: the group whose clip-path cuts the shape, the regions of the subareas)
    function shapesOf(t) {
      if (t.kind === "group") return [...svg.querySelectorAll(`.gruppe-flaeche.karte-gruppe[data-group="${esc(t.key)}"]`)].map((el) => ({ el }));
      const area = (folder) => [...svg.querySelectorAll(`:scope > g.zoom-regionen .zoom-region[data-folder="${esc(folder)}"] .zoom-umriss`)].map((el) => ({ el }));
      if (t.kind === "area") return area(info.folderOfArea(t.key));
      const [folder, ci] = String(t.key).split("|");
      // in focus the regions of the inside, on the map the regions of the switch "Subarea regions"; without them the area
      const host = [...svg.querySelectorAll("g.zoom-klassen")].find((h) => {
        const tg = h.closest("g.tg-flaechen");
        return folder === Z.folder ? !tg : !!tg && tg.dataset.folder === folder;
      });
      const p = host && host.querySelectorAll(":scope > path.zoom-klasse")[+ci];
      return p ? [{ el: p, clip: host }] : area(folder);
    }
    // the matrix from the user space of a to the user space of b, as a transform attribute
    function between(a, b) {
      const A = a.getScreenCTM(), B = b.getScreenCTM();
      if (!A || !B) return null;
      const m = B.inverse().multiply(A);
      return `matrix(${[m.a, m.b, m.c, m.d, m.e, m.f].map((x) => +x.toFixed(6)).join(" ")})`;
    }
    // ------------------------------------------------------------ the place of the veil
    // below every node, band and lit outline; above the surfaces. A subarea of the area in focus: in its inside, above the
    // regions of the subareas and below the names and nodes of the inside
    function place(g, t) {
      const inside = t.kind === "subarea" && Z.folder && info.folderOfSub(t.key) === Z.folder;
      const host = inside ? svg.querySelector("g.zoom-ebene") : null;
      const ref = host && host.querySelector(":scope > g.zoom-aussen, :scope > g.zoom-innen, :scope > g.zoom-klassennamen, :scope > g.zoom-knoten");
      if (ref) { if (g.nextSibling !== ref || g.parentNode !== host) host.insertBefore(g, ref); return; }
      const first = [...svg.children].find((c) => c !== g && c.matches("g.gruppen-umrisse, g.zoom-regionen, g.kanten, g.karten-knoten, g.knoten-alle, g.zoom-morph, g.zoom-ebene"));
      if (g.parentNode !== svg || g.nextSibling !== (first || null)) svg.insertBefore(g, first || null);
    }
    // the rect of the veil: the picture on the screen and as much again around it, in the user space of the veil
    function cover(g, rect, mask) {
      const r = svg.getBoundingClientRect(), M = g.getScreenCTM();
      if (!M || !(r.width > 0)) return;
      const I = M.inverse(), pt = svg.createSVGPoint(), xs = [], ys = [];
      [[r.left - r.width, r.top - r.height], [r.right + r.width, r.top - r.height], [r.left - r.width, r.bottom + r.height], [r.right + r.width, r.bottom + r.height]].forEach(([x, y]) => {
        pt.x = x; pt.y = y; const q = pt.matrixTransform(I); xs.push(q.x); ys.push(q.y);
      });
      const box = { x: Math.min(...xs), y: Math.min(...ys), width: Math.max(...xs) - Math.min(...xs), height: Math.max(...ys) - Math.min(...ys) };
      [rect, mask, mask.firstChild].forEach((e) => Object.entries(box).forEach(([k, v]) => e.setAttribute(k, v.toFixed(2))));
    }
    // the copy of a shape in the mask, black (cut out), with its clip
    function copyOf(s, mask) {
      const c = s.el.cloneNode(false);
      ["class", "style", "stroke", "fill-opacity", "stroke-opacity", "opacity", "clip-path", "id"].forEach((k) => c.removeAttribute(k));
      c.setAttribute("fill", "#000"); c.setAttribute("stroke", "none");
      const w = mk("g", s.clip && s.clip.getAttribute("clip-path") ? { "clip-path": s.clip.getAttribute("clip-path") } : {}, mask);
      w.appendChild(c);
      return w;
    }
    function clearVeil() { if (cur) { cur.g.remove(); cur = null; } }
    function drawVeil(t) {
      const shapes = shapesOf(t);
      if (!shapes.length) { clearVeil(); return false; }
      const sig = sigOf(t);
      const same = cur && cur.sig === sig && cur.pairs.length === shapes.length && cur.pairs.every(([s], i) => s.el === shapes[i].el && s.el.getAttribute("d") === cur.ds[i]);
      if (!same) {
        clearVeil();
        const g = mk("g", { class: "dim-veil" });
        const mask = mk("mask", { id: "dim-veil-mask", maskUnits: "userSpaceOnUse", maskContentUnits: "userSpaceOnUse" }, g);
        mk("rect", { fill: "#fff" }, mask);
        const rect = mk("rect", { class: "dim-flaeche", mask: "url(#dim-veil-mask)" }, g);
        cur = { sig, g, rect, mask, pairs: shapes.map((s) => [s, copyOf(s, mask)]), ds: shapes.map((s) => s.el.getAttribute("d")) };
      }
      place(cur.g, t);
      cover(cur.g, cur.rect, cur.mask);
      cur.pairs.forEach(([s, w]) => { const m = between(s.clip || s.el, cur.g); if (m) w.setAttribute("transform", m); else w.removeAttribute("transform"); });
      return true;
    }
    // ------------------------------------------------------------ the nodes, points, mountains and names outside
    function groupName(t) {
      const gk = t.kind === "group" ? t.key : info.groupOfArea(t.kind === "area" ? t.key : info.areaOfFolder(info.folderOfSub(t.key)));
      for (const u of G.units.areas.values()) if (u && u.F && u.F.key === gk) return u.F.name;
      return null;
    }
    // the place of an element of the picture: a node (data-key t|, c|, m|), the point of an area (its key), the hexagon of a
    // subarea (data-sub on the map, data-class inside the area in focus)
    const subPlace = (sk) => { const [folder, ci] = String(sk).split("|"); return { area: info.areaOfFolder(folder), folder, ci: +ci }; };
    function placeOf(e) {
      if (e.hasAttribute("data-sub")) return subPlace(e.getAttribute("data-sub"));
      if (e.hasAttribute("data-class")) return Z.folder ? subPlace(Z.folder + "|" + e.getAttribute("data-class")) : null;
      const k = e.getAttribute("data-key");
      if (!k) return null;
      if (/^[ctm]\|/.test(k)) return info.areaOfNode(k);
      const f = info.folderOfArea(k);
      return f ? { area: k, folder: f, ci: null } : null;
    }
    const PLACES = "g.mk-knoten[data-key], g.zknoten[data-key], g.em-methode[data-key], g.berg[data-key], g.knoten-alle g.knoten[data-key], g.tg-knoten[data-sub], g.zoom-ebene g.tg-knoten[data-class]";
    function mark(t) {
      const name = t ? groupName(t) : null;
      svg.querySelectorAll(PLACES).forEach((e) => {
        if (e.closest("g.schwebe-praemissen")) return;
        e.classList.toggle("dim-out", !!t && !SEL.contains(t, placeOf(e), info));
      });
      svg.querySelectorAll("text.gruppe-name").forEach((e) => e.classList.toggle("dim-out", !!t && e.textContent !== name));
      // the names of the subareas of the area in focus, one per subarea in the order of their index
      const sub = t && t.kind === "subarea" && info.folderOfSub(t.key) === Z.folder ? +String(t.key).split("|")[1] : null;
      svg.querySelectorAll("g.zoom-ebene g.zoom-klassennamen > *").forEach((e, ci) => e.classList.toggle("dim-out", sub != null && ci !== sub));
    }
    // Nodes the page adds later without drawing the selection again (the nodes of the map drawn again when a level of the
    // table of thresholds is done, area-map-room.js) get their class when they come: an observer of the picture, only while the toning holds, marks once per frame
    let shownT = null, pending = 0;
    const obs = typeof MutationObserver !== "undefined" ? new MutationObserver((ms) => {
      if (!shownT || pending || !ms.some((m) => [...m.addedNodes].some((n) => n.nodeType === 1 && !(cur && cur.g.contains(n))))) return;
      pending = requestAnimationFrame(() => { pending = 0; if (shownT) mark(shownT); });
    }) : null;
    function draw(t) {
      const on = !!t && SEL.DIM_KINDS.has(t.kind) && !(multiOpen && multiOpen()) && drawVeil(t);
      if (!on) clearVeil();
      svg.classList.toggle("dim-outside", !!on);
      if (on || svg.querySelector(".dim-out")) mark(on ? t : null);
      if (obs && !!on !== !!shownT) { if (on) obs.observe(svg, { childList: true, subtree: true }); else obs.disconnect(); }
      shownT = on ? t : null;
    }
    return { draw };
  } };
})();
