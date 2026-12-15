// The names of the groups ("By subject": Foundations, Numbers, Structures, Space, Change, Chance, Computation, Applications) on
// the world map (todo B1262, answer 3 b; user, 15 December 2026): large, pale, in small capitals in a dark shade of the colour
// of the group, behind the nodes. They stand only while the names of the areas do not (AREA_SHOW_RULES.namesAll "none", todo
// B1246) and nothing is in focus; as soon as the names of the areas appear when zooming in, they give way to them. They take
// no room from nodes, names or areas. Only their letters take the mouse: the tooltip of the group, its name with the grey line
// "Group" (data-rich-tip, shown by area-tip.js after a pause like the tooltip of an area; todo B1270; user, 15 December 2026:
// "Tooltip für die Gruppennamen (mit Unterzeile "Group")"); a click, double click or right click on them goes on to the
// region or node below, as if the name were not there.
// Place (todo B1265; user, 15 December 2026: "Es scheint ja freie Flächen zu geben, in denen die Gruppennamen etwas schwächer
// verdeckt wären. Kannst Du sie verlässlich finden und nutzen?", after a first try with turned and bent lines: "leider nicht
// schön … namen etwas kleiner, nicht gekrümmt und gedreht, aber optimale Stelle finden"): each name stands level and straight;
// of all places with its middle inside the regions of the group the one is chosen whose letters are covered least by the nodes
// and names shown (the boxes on the screen, counted in a grid of buckets) and lie inside the group (a letter outside it costs
// as much as a strongly covered one; a group of small regions such as Applications may reach beyond them). The places are found anew after every placement of the names of the map (declutter
// of area-graph-view.js), once per frame. While the timeline is shown, the nodes and names do not count (the names stand still
// as the years run; todo B1328).
//   AREA_GROUP_NAMES.create({ svg }) → { update(show) }: show true places the names in the layer of the regions
//   (g.zoom-regionen), false hides them; the size of the letters is 28 px on the screen.
(function () {
  const NS = "http://www.w3.org/2000/svg", PX = 28;
  const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  // the dark shade of the colour of a group, as the names of the groups were drawn before (area-graph-draw.js, darkOf)
  function darkOf(c) {
    const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(c || "");
    if (!m) return "#4b3f33";
    const [r, g, b] = m.slice(1).map((h) => parseInt(h, 16) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    let h = 0, sat = 0;
    if (d) { sat = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; }
    return `hsl(${Math.round(h)},${Math.round(Math.min(55, 100 * sat))}%,24%)`;
  }
  const STEP = 14, ANGLES = [0], BENDS = [0], BUCKET = 48;
  function create({ svg }) {
    let layer = null, planned = 0, lastShow = false;
    // the group of every point of a grid over the picture (STEP pixels), from the regions of the areas (isPointInFill)
    function groupGrid(host, S) {
      const AL = window.AREA_LAYOUT, cols = Math.ceil(S.width / STEP) + 1, rows = Math.ceil(S.height / STEP) + 1, cell = new Array(cols * rows).fill(null);
      const groups = new Map();
      host.querySelectorAll(":scope > .zoom-region").forEach((g) => {
        const F = AL.groupOf(g.dataset.folder), f = g.querySelector(".zoom-flaeche");
        if (!F || F.gray || !f) return;
        const m = f.getScreenCTM(), b = f.getBoundingClientRect();
        if (!m || !b.width) return;
        const inv = m.inverse(), p = svg.createSVGPoint();
        if (!groups.has(F)) groups.set(F, []);
        const c0 = Math.max(0, Math.floor((b.left - S.left) / STEP)), c1 = Math.min(cols - 1, Math.ceil((b.right - S.left) / STEP));
        const r0 = Math.max(0, Math.floor((b.top - S.top) / STEP)), r1 = Math.min(rows - 1, Math.ceil((b.bottom - S.top) / STEP));
        for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) {
          const i = r * cols + c;
          if (cell[i]) continue;
          p.x = S.left + c * STEP; p.y = S.top + r * STEP;
          const q = p.matrixTransform(inv);
          if (f.isPointInFill(q)) { cell[i] = F; groups.get(F).push(i); }
        }
      });
      const at = (x, y) => { const c = Math.round((x - S.left) / STEP), r = Math.round((y - S.top) / STEP); return c < 0 || r < 0 || c >= cols || r >= rows ? null : cell[r * cols + c]; };
      return { groups, at, xy: (i) => [S.left + (i % cols) * STEP, S.top + Math.floor(i / cols) * STEP] };
    }
    // the obstacles: boxes of the nodes and names shown, in buckets of BUCKET pixels
    function obstacles() {
      const boxes = [];
      svg.querySelectorAll("text.mk-name, g.karten-knoten .form").forEach((e) => {
        if (e.closest("g.gruppen-schrift")) return;
        const cs = e.style.visibility === "hidden" ? null : e.getBoundingClientRect();
        if (cs && cs.width && getComputedStyle(e).visibility !== "hidden") boxes.push(cs);
      });
      const grid = new Map(), key = (c, r) => c + "," + r;
      boxes.forEach((b) => { for (let c = Math.floor(b.left / BUCKET); c <= Math.floor(b.right / BUCKET); c++) for (let r = Math.floor(b.top / BUCKET); r <= Math.floor(b.bottom / BUCKET); r++) { const k = key(c, r); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(b); } });
      // the share of a square of half side h around (x, y) covered by the boxes, at most 1
      return (x, y, h) => {
        const L = grid.get(key(Math.floor(x / BUCKET), Math.floor(y / BUCKET)));
        if (!L) return 0;
        let a = 0;
        L.forEach((b) => { const w = Math.min(x + h, b.right) - Math.max(x - h, b.left), v = Math.min(y + h, b.bottom) - Math.max(y - h, b.top); if (w > 0 && v > 0) a += w * v; });
        return Math.min(1, a / (4 * h * h));
      };
    }
    // the points of a line of length W through (cx, cy), turned by deg, bent by the sagitta bend·W (positive: the middle up,
    // a bow over the letters); n points at the middles of the letters, and the control point of the quadratic curve
    function line(cx, cy, W, deg, bend, n) {
      const a = (deg * Math.PI) / 180, ux = Math.cos(a), uy = Math.sin(a), nx = uy, ny = -ux, s = bend * W, pts = [];
      for (let i = 0; i < n; i++) { const t = (i + 0.5) / n * 2 - 1, off = s * (1 - t * t); pts.push([cx + ux * t * W / 2 + nx * off, cy + uy * t * W / 2 + ny * off]); }
      return { pts, p0: [cx - ux * W / 2, cy - uy * W / 2], p1: [cx + ux * W / 2, cy + uy * W / 2], pc: [cx + nx * 2 * s, cy + ny * 2 * s] };
    }
    function place() {
      planned = 0;
      const host = svg.querySelector(":scope > g.zoom-regionen");
      if (!host || !layer || !lastShow) return;
      // while the timeline is shown the names do not jump (todo B1328; user, 15 December 2026: "dann sollen sie wenigstens nicht
      // springen!"): their places depend only on the regions and the view, not on the nodes that come and go with the years
      // the timeline is open when the address has "until" (the state, R1); the class zeitleiste-an of area-timeline.js comes only
      // after the first drawing, so that the first places would be found with the nodes and the names would jump once
      const still = /[#&]until=/.test(location.hash) || svg.classList.contains("zeitleiste-an");
      const m = layer.getScreenCTM();
      if (!m || !m.a) return;
      // with the timeline open the names keep the places they have on the map, also those found just before it opened (the map
      // only grows smaller to make room for the timeline); only the size of the letters follows the view
      if (still && layer.querySelector("text")) { layer.style.fontSize = (PX / m.a).toFixed(3) + "px"; return; }
      const S = svg.getBoundingClientRect(), G = groupGrid(host, S), cover = still ? () => 0 : obstacles();
      const inv = m.inverse(), toLayer = ([x, y]) => { const p = svg.createSVGPoint(); p.x = x; p.y = y; const q = p.matrixTransform(inv); return q.x.toFixed(1) + "," + q.y.toFixed(1); };
      layer.textContent = "";
      layer.style.fontSize = (PX / m.a).toFixed(3) + "px";
      const probe = document.createElementNS(NS, "text");
      layer.appendChild(probe);
      const h = PX * 0.36;
      let k = 0;
      G.groups.forEach((idx, F) => {
        if (!idx.length) return;
        probe.textContent = F.name;
        const W = probe.getComputedTextLength() * m.a * 1.04, n = Math.max(3, F.name.length);
        let best = null;
        // candidate middles: every point of the grid of the group
        for (let j = 0; j < idx.length; j++) {
          const [cx, cy] = G.xy(idx[j]);
          for (const deg of ANGLES) for (const bend of BENDS) {
            const L = line(cx, cy, W, deg, bend, n);
            let score = 0;
            for (const [x, y] of L.pts) {
              if (x < S.left + h || x > S.right - h || y < S.top + h || y > S.bottom - h) { score += 100; break; }
              // a letter outside the group: allowed for a group of small regions (Applications), but costly
              if (G.at(x, y) !== F) { score += 3; if (score > 40) break; continue; }
              score += cover(x, y, h);
            }
            score += Math.abs(deg) / 400 + Math.abs(bend) / 4;
            if (!best || score < best.score) best = { score, L };
          }
        }
        if (!best || best.score >= 40) return;
        const id = "gruppen-bahn-" + k++, L = best.L;
        const path = document.createElementNS(NS, "path");
        path.setAttribute("id", id); path.setAttribute("fill", "none"); path.setAttribute("d", `M${toLayer(L.p0)}Q${toLayer(L.pc)} ${toLayer(L.p1)}`);
        layer.appendChild(path);
        const t = document.createElementNS(NS, "text"), tp = document.createElementNS(NS, "textPath");
        t.setAttribute("dominant-baseline", "central"); t.style.fill = darkOf(F.color);
        t.dataset.richTip = "<b>" + esc(F.name) + "</b>" + (window.AREA_TIP ? window.AREA_TIP.typeLine("Group") : '<div class="tip-grau">Group</div>');
        tp.setAttribute("href", "#" + id); tp.setAttribute("startOffset", "50%"); tp.setAttribute("text-anchor", "middle"); tp.textContent = F.name;
        t.appendChild(tp); layer.appendChild(t);
      });
      probe.remove();
    }
    // the clicks on a name go to what lies below it (the name hides for the moment of the lookup)
    function forward(g) {
      ["click", "dblclick", "contextmenu", "mousedown", "pointerdown"].forEach((type) => g.addEventListener(type, (ev) => {
        if (!ev.isTrusted) return;
        const was = g.classList.contains("aus");
        g.classList.add("aus");
        const below = document.elementFromPoint(ev.clientX, ev.clientY);
        if (!was) g.classList.remove("aus");
        if (!below || g.contains(below)) return;
        ev.stopPropagation(); if (type === "contextmenu") ev.preventDefault();
        const E = type === "pointerdown" ? new PointerEvent(type, ev) : new MouseEvent(type, ev);
        below.dispatchEvent(E);
      }));
    }
    function update(show) {
      const host = svg.querySelector(":scope > g.zoom-regionen");
      if (!host) return;
      if (!layer || layer.parentNode !== host) { layer = document.createElementNS(NS, "g"); layer.setAttribute("class", "gruppen-schrift"); host.appendChild(layer); forward(layer); }
      lastShow = !!show;
      layer.style.opacity = show ? "" : "0";
      layer.classList.toggle("aus", !show);
      if (show && !planned) planned = requestAnimationFrame(place);
    }
    return { update };
  }
  window.AREA_GROUP_NAMES = { create };
})();
