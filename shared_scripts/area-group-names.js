// The names of the groups ("By subject": Foundations, Numbers, Structures, Space, Change, Chance, Computation, Applications) on
// the world map (todo B1262, answer 3 b; user, 15 December 2026): large, pale, in small capitals in a dark shade of the colour
// of the group, behind the nodes, each in the middle of the regions of its areas. They stand only while the names of the areas
// do not (AREA_SHOW_RULES.namesAll "none", todo B1246) and nothing is in focus; as soon as the names of the areas appear when
// zooming in, they give way to them. They take no room from nodes, names or areas and take no mouse (background, like the
// names of the areas; todo B1141).
//   AREA_GROUP_NAMES.create({ svg }) → { update(show) }: show true writes or moves the names in the layer of the regions
//   (g.zoom-regionen, the coordinates of the map), false hides them; the size of the letters stays 34 px on the screen.
(function () {
  const NS = "http://www.w3.org/2000/svg", PX = 34;
  // the dark shade of the colour of a group, as the names of the groups were drawn before (area-graph-draw.js, darkOf)
  function darkOf(c) {
    const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(c || "");
    if (!m) return "#4b3f33";
    const [r, g, b] = m.slice(1).map((h) => parseInt(h, 16) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    let h = 0, sat = 0;
    if (d) { sat = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; }
    return `hsl(${Math.round(h)},${Math.round(Math.min(55, 100 * sat))}%,24%)`;
  }
  function create({ svg }) {
    let layer = null, built = null;
    // the middle of each group: the mean of the middles of the regions of its areas, weighted by the size of their boxes, moved
    // to the middle of the area of the group nearest to it, so that a group of areas apart (Applications) keeps its name on one
    // of its own regions
    function centres(host) {
      const AL = window.AREA_LAYOUT, acc = new Map();
      host.querySelectorAll(":scope > .zoom-region").forEach((g) => {
        const F = AL.groupOf(g.dataset.folder), f = g.querySelector(".zoom-flaeche");
        if (!F || F.gray || !f) return;
        const b = f.getBBox(), w = b.width * b.height;
        if (!w) return;
        const a = acc.get(F) || { F, x: 0, y: 0, w: 0, mids: [] }, mx = b.x + b.width / 2, my = b.y + b.height / 2;
        a.x += mx * w; a.y += my * w; a.w += w; a.mids.push({ x: mx, y: my });
        acc.set(F, a);
      });
      return [...acc.values()].map((a) => {
        const cx = a.x / a.w, cy = a.y / a.w, near = a.mids.reduce((p, q) => (Math.hypot(q.x - cx, q.y - cy) < Math.hypot(p.x - cx, p.y - cy) ? q : p));
        return { F: a.F, x: (cx + near.x) / 2, y: (cy + near.y) / 2 };
      });
    }
    function update(show) {
      const host = svg.querySelector(":scope > g.zoom-regionen");
      if (!host) return;
      if (!layer || layer.parentNode !== host) { layer = document.createElementNS(NS, "g"); layer.setAttribute("class", "gruppen-schrift"); host.appendChild(layer); built = null; }
      layer.style.opacity = show ? "" : "0";
      if (!show) return;
      if (!built) {
        layer.textContent = "";
        built = centres(host).map((c) => {
          const t = document.createElementNS(NS, "text");
          t.setAttribute("x", c.x.toFixed(1)); t.setAttribute("y", c.y.toFixed(1)); t.setAttribute("text-anchor", "middle"); t.setAttribute("dominant-baseline", "central");
          t.style.fill = darkOf(c.F.color);
          t.textContent = c.F.name;
          layer.appendChild(t);
          return t;
        });
      }
      // the size of the letters in the units of the map, so that they stand PX pixels high on the screen
      const m = host.getScreenCTM(), k = m && m.a ? 1 / m.a : 1;
      layer.style.fontSize = (PX * k).toFixed(3) + "px";
    }
    return { update };
  }
  window.AREA_GROUP_NAMES = { create };
})();
