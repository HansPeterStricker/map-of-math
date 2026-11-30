// Zoom into a theorem (todo B115, 6 November 2026; taken over from the sketch skizzen/theorem-zoom.html, which the user
// accepted). Used by graphs/areas.html (shared_scripts/area-zoom.js: a click on a theorem inside a zoomed area) and by
// the sketch itself; both give the same options, so data, levels, layout, drawing and animation exist only here.
//   - A click on a theorem: the whole map moves and grows (moveMap of the page), the theorem fixed in it, until the
//     theorem stands at its place at the right of the view (since 7 November 2026; before at the left); at the same time all other theorems of its proof tree glide on
//     straight lines from their points on the map to their places (never away from their targets), deeper levels a
//     little slower; their points on the map are hidden (hideOnMap).
//   - One proof per theorem (at first the standard proof), a tree from left to right (the theorem at the right; until 7 November 2026 from right to left); levels by the fewest steps (the
//     direct premises in level 1). Form C of the proof nodes (user, 7 November 2026: "Ja, mit A und C umsetzen"): between
//     every theorem and its premises stands a proof node ⊣ of the proof shown; the premises lead to the proof node, the
//     proof node to the theorem (a hyperedge: all premises together). The other proofs of a theorem stand as pale proof
//     nodes beside it on the same small arc (NODE_SHAPES.proofArc); a click on one shows that proof (until then the field
//     "1/3 ›"): theorems no longer needed vanish at once, new ones fly in from their points on the zoomed map, the others
//     glide to their new places, the map moves with the chosen theorem. A theorem without premises (only definitions, a
//     theory outside the graphs) shows its proof node alone; its tooltip gives the reason.
//   - Theorems of other areas: filled with a tint (45 %) of the colour of their group, outline in it (white only for
//     conjectures, 6 November 2026); their premises only after a click.
//     Edges between theorems already in the view always (also between two of other areas).
//   - Step by step: the levels appear one after the other at their final places, nothing moves.
//   - A click on another theorem of the view zooms into it; toMap runs everything backwards.
// Options of create(o):
//   svg          the element (svg or g) the view is drawn into, in pixels of the picture (0 … W, 0 … H)
//   size()       { W, H } of the picture
//   home         folder of the area
//   mapPos()     Map key -> [x, y]: the places of the theorems on the map of the area, in pixels of the picture
//   ownColour(key), groupColour(folder)   ownColour is no longer used (since 7 November 2026 every theorem has the full
//                                         colour of the group of its area, groupColour)
//   moveMap(Tc, s, T0, u)   show the map moved and grown: its point T0 at Tc, enlarged by s; u (0 … 1) for its fading
//   hideOnMap(set|null)     hide the points of these keys on the map (null: show all)
//   showTip(html, ev), moveTip(ev), hideTip()
//   onChange()   after every change of the view (toolbar, address)
//   frame()      optional: the free part of the picture { x0, y0, x1, y1 } the tree is fitted into (default the whole)
//   levelRule    "short" (fewest steps, default) or "long" (longest path; only the sketch offers it)
//   active       optional Map key -> index of the proof shown
// Keys of theorems are "<folder>:<id>".
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";

  // ---- data -------------------------------------------------------------------------------------------------------
  let D = null;
  function data() {
    if (D) return D;
    const byFolder = {}, byPrefix = {}, prefixOf = {};
    for (const a of window.GRAPH_AREAS || []) {
      const d = window[a.theorems];
      if (!d || !d.theorems) continue;
      byFolder[a.folder] = { area: a, th: new Map(d.theorems.map((t) => [t.id, t])) };
      byPrefix[a.prefix] = a.folder;
      prefixOf[a.folder] = a.prefix;
    }
    const folderOf = (key) => key.slice(0, key.indexOf(":"));
    const idOf = (key) => key.slice(key.indexOf(":") + 1);
    const get = (key) => (byFolder[folderOf(key)] || { th: new Map() }).th.get(idOf(key));
    const resolve = (ref, folder) => {
      const m = /^([a-z]+):(.+)$/.exec(ref);
      return m && byPrefix[m[1]] ? byPrefix[m[1]] + ":" + m[2] : folder + ":" + ref;
    };
    // a key written as in the data, seen from the area home: own theorems by their id, others with the prefix
    const refOf = (key, home) => (folderOf(key) === home ? idOf(key) : (prefixOf[folderOf(key)] || folderOf(key)) + ":" + idOf(key));
    D = { byFolder, byPrefix, folderOf, idOf, get, resolve, refOf };
    return D;
  }

  // ---- shapes -----------------------------------------------------------------------------------------------------
  // shapes of the kinds: shared_scripts/node-shapes.js (theorems are stars; user, 6 November 2026)
  function shapePath(kind, r) {
    return window.NODE_SHAPES.path(kind, r);
  }
  // In the proof tree circles instead of stars (user, 8 November 2026: "Im Beweisgraph statt Sterne Kreise, evtl. mit
  // kleinen Ausbuchtungen"): a circle of radius r with one small bump per point of the star of the kind (theorem and
  // conjecture 5; the kinds lemma, corollary and axiom are gone, todo B333), the first bump at the top
  const BUMPS = { theorem: 5, conjecture: 5 };
  function bumpPath(kind, r) {
    const n = BUMPS[kind] || 5, N = 120, pts = [];
    for (let i = 0; i < N; i++) {
      const a = (2 * Math.PI * i) / N - Math.PI / 2, c = Math.cos(n * (a + Math.PI / 2)), q = r * (1 + 0.13 * Math.pow(Math.max(0, c), 6));
      pts.push((q * Math.cos(a)).toFixed(2) + "," + (q * Math.sin(a)).toFixed(2));
    }
    return "M" + pts.join("L") + "Z";
  }
  const ease = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
  const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
  // names may contain <sub> and <sup>: kept in the tooltips (HTML), tspans with baseline-shift in SVG text
  const plain = (s) => String(s).replace(/<[^>]+>/g, "");
  const richHtml = (s) => esc(s).replace(/&lt;(\/?)(sub|sup)&gt;/g, "<$1$2>");
  function richText(t, s) {
    while (t.firstChild) t.removeChild(t.firstChild);
    String(s).split(/(<su[bp]>[\s\S]*?<\/su[bp]>)/).forEach((part) => {
      const m = /^<(su[bp])>([\s\S]*)<\/su[bp]>$/.exec(part);
      if (m) { const ts = document.createElementNS(NS, "tspan"); ts.setAttribute("baseline-shift", m[1] === "sub" ? "sub" : "super"); ts.setAttribute("font-size", "75%"); ts.textContent = plain(m[2]); t.appendChild(ts); }
      else if (part) t.appendChild(document.createTextNode(plain(part)));
    });
  }

  // ---- the tree of a theorem ----------------------------------------------------------------------------------------
  // ctx: { home, act(key) -> index of the proof shown, expanded: Set of theorems of other areas whose premises are unfolded }
  function build(root, ctx) {
    const { get, resolve, folderOf } = data();
    const act = ctx.act || (() => 0), expanded = ctx.expanded || new Set();
    const nodes = new Map(), edges = [], seen = new Set([root]);
    const add = (key) => {
      if (nodes.has(key)) return true;
      const t = get(key);
      if (!t) return false;
      nodes.set(key, { key, t, foreign: folderOf(key) !== ctx.home });
      return true;
    };
    add(root);
    const queue = [root];
    while (queue.length) {
      const k = queue.shift(), n = nodes.get(k);
      if (n.foreign && !expanded.has(k)) continue;
      // only the chosen proof of every theorem (user, 6 November 2026: several proofs at once are confusing)
      const p = (n.t.proofs || [])[act(k)];
      if (p) p.premises.forEach((r) => {
        const pk = resolve(r, folderOf(k));
        if (!add(pk)) return;
        edges.push({ from: pk, to: k, proof: act(k) });
        if (!seen.has(pk)) { seen.add(pk); queue.push(pk); }
      });
    }
    // edges between theorems of other areas that are already in the view (no new nodes)
    for (const n of nodes.values()) {
      if (!n.foreign || expanded.has(n.key)) continue;
      const p = (n.t.proofs || [])[act(n.key)];
      if (p) p.premises.forEach((r) => {
        const pk = resolve(r, folderOf(n.key));
        if (nodes.has(pk)) edges.push({ from: pk, to: n.key, proof: act(n.key) });
      });
    }
    return { root, nodes, edges };
  }
  function highlight(v, act) {
    const on = new Set([v.root]), queue = [v.root];
    while (queue.length) {
      const k = queue.shift();
      for (const e of v.edges) if (e.to === k && e.proof === act(k) && !on.has(e.from)) { on.add(e.from); queue.push(e.from); }
    }
    v.on = on;
    v.edgeOn = (e) => on.has(e.to) && e.proof === act(e.to);
  }
  function levels(v, rule) {
    const lev = new Map([[v.root, 0]]);
    if (rule !== "long") {
      // fewest steps over the highlighted proofs, then over all
      const bfs = (ok) => {
        const queue = [...lev.keys()];
        while (queue.length) {
          const k = queue.shift();
          for (const e of v.edges) if (e.to === k && ok(e) && !lev.has(e.from)) { lev.set(e.from, lev.get(k) + 1); queue.push(e.from); }
        }
      };
      // the direct premises of the theorem in level 1
      for (const e of v.edges) if (e.to === v.root && !lev.has(e.from)) lev.set(e.from, 1);
      bfs(v.edgeOn); bfs(() => true);
      for (const k of v.nodes.keys()) if (!lev.has(k)) lev.set(k, 1);
      v.level = lev; v.depth = Math.max(...lev.values());
      return;
    }
    // longest path from the root over the highlighted proofs
    const usersOn = new Map();
    for (const e of v.edges) if (v.edgeOn(e)) (usersOn.get(e.from) || usersOn.set(e.from, []).get(e.from)).push(e.to);
    const visiting = new Set();
    const L = (k) => {
      if (lev.has(k)) return lev.get(k);
      if (visiting.has(k)) return -1;
      visiting.add(k);
      let m = -1;
      for (const u of usersOn.get(k) || []) m = Math.max(m, L(u));
      visiting.delete(k);
      const r = m < 0 ? -1 : m + 1;
      if (r >= 0) lev.set(k, r);
      return r;
    };
    for (const k of v.on) L(k);
    for (let pass = 0; pass < v.nodes.size; pass++) {
      let changed = false;
      for (const k of v.nodes.keys()) {
        if (lev.has(k)) continue;
        let m = -1;
        for (const e of v.edges) if (e.from === k && lev.has(e.to)) m = Math.max(m, lev.get(e.to));
        if (m >= 0) { lev.set(k, m + 1); changed = true; }
      }
      if (!changed) break;
    }
    for (const k of v.nodes.keys()) if (!lev.has(k)) lev.set(k, 1);
    v.level = lev;
    v.depth = Math.max(...lev.values());
  }
  // Proofs lead from left to right to the theorem (user, 7 November 2026; from 6 November 2026 right to left, before top
  // to bottom): the theorem at the right, one column per level to the left of it, ordered by the places on the map (from top to
  // bottom), then by the mean place of the users at the left and of the premises at the right (six rounds); fitted into
  // the picture W × H, at most 1.4 times
  function layout(v, W, H, mapPos, frame) {
    const rows = [];
    for (const [k, l] of v.level) (rows[l] = rows[l] || []).push(k);
    for (let l = 0; l <= v.depth; l++) rows[l] = rows[l] || [];
    const pos = new Map();
    const users = (k) => v.edges.filter((e) => e.from === k).map((e) => e.to);
    const prems = (k) => v.edges.filter((e) => e.to === k).map((e) => e.from);
    const start = (k) => (mapPos.get(k) || mapPos.get(v.root) || [W / 2, H / 2]);
    v.mode = "fan";
    // SX: distance of the columns (levels), SY: distance of the theorems within a column; x below is the place within the
    // column (drawn vertically)
    const SX = 205, SY = 84;
    const x = new Map([[v.root, 0]]);
    const place = (row) => row.forEach((k, i) => x.set(k, (i - (row.length - 1) / 2) * SY));
    for (let l = 1; l <= v.depth; l++) { rows[l].sort((a, b) => start(a)[1] - start(b)[1]); place(rows[l]); }
    const bary = (k, nb) => {
      const xs = nb.filter((n) => x.has(n)).map((n) => x.get(n));
      return xs.length ? xs.reduce((s, a) => s + a, 0) / xs.length : x.get(k);
    };
    for (let it = 0; it < 6; it++) {
      for (let l = 1; l <= v.depth; l++) { rows[l].sort((a, b) => bary(a, users(a).filter((u) => v.level.get(u) < l)) - bary(b, users(b).filter((u) => v.level.get(u) < l))); place(rows[l]); }
      for (let l = v.depth - 1; l >= 1; l--) { rows[l].sort((a, b) => bary(a, prems(a)) - bary(b, prems(b))); place(rows[l]); }
    }
    // since 7 November 2026 (evening; user: "Und der Beweis geht von links nach rechts, sollte er immer schon!") the
    // premises stand at the left, the theorem at the right: level l in column -l
    for (const [k, l] of v.level) pos.set(k, [-l * SX, x.get(k)]);
    const ps = [...pos.values()];
    // room at the right for the name of the theorem below it (bold, up to 30 characters), at the left for the names of
    // the last column
    const x0 = Math.min(...ps.map((p) => p[0])) - 115, x1 = Math.max(...ps.map((p) => p[0])) + 140;
    const y0 = Math.min(...ps.map((p) => p[1])) - 34, y1 = Math.max(...ps.map((p) => p[1])) + 34;
    // F: optional free part of the picture { x0, y0, x1, y1 } (areas.html: right of the legend, left of the card)
    const F = frame && frame.x1 - frame.x0 > 200 && frame.y1 - frame.y0 > 150 ? frame : { x0: 0, y0: 0, x1: W, y1: H };
    const s = Math.min((F.x1 - F.x0) / (x1 - x0), (F.y1 - F.y0) / (y1 - y0), 1.4);
    for (const [k, p] of pos) pos.set(k, [(F.x0 + F.x1) / 2 + (p[0] - (x0 + x1) / 2) * s, (F.y0 + F.y1) / 2 + (p[1] - (y0 + y1) / 2) * s]);
    v.pos = pos;
  }
  // number of theorems below a theorem with the standard proofs (lists of the sketch)
  const countBelow = (key, home) => build(key, { home }).nodes.size - 1;
  // The proof tree of proof i of a theorem (key "<folder>:<id>"), shared by areas.html (areas of a proof, the card "Areas
  // of this proof") and the sketch skizzen/proof-areas-card.html (todo B137, 7 November 2026): the premises of proof i
  // and, below them, the premises of the standard proofs; theorems with foundation: true at the theorem are not followed
  // further; the theorem itself never counts. keys: the theorems of the tree; byFolder: their number per folder; edges:
  // every premise edge of the tree between two different areas, "<folder of the premise>><folder of the user>" → number
  // (every user is followed once, so every edge counts once); depth: fewest steps below the theorem (breadth first).
  const treeCache = new Map();
  function proofTree(root, i) {
    const ck = root + "#" + i;
    if (treeCache.has(ck)) return treeCache.get(ck);
    const D0 = data(), t0 = root && D0.get(root);
    const res = { root: t0 ? root : null, folder: t0 ? D0.folderOf(root) : null, keys: new Set(), byFolder: new Map(), edges: new Map(), depth: new Map([[root, 0]]) };
    if (t0) {
      const queue = [];
      const add = (ref, from, seen) => {
        const k = D0.resolve(ref, D0.folderOf(from));
        if (k === root || !D0.get(k) || seen.has(k)) return;
        seen.add(k);
        const a = D0.folderOf(k), b = D0.folderOf(from);
        if (a && b && a !== b) res.edges.set(a + ">" + b, (res.edges.get(a + ">" + b) || 0) + 1);
        if (res.keys.has(k)) return;
        res.keys.add(k); queue.push(k);
        res.depth.set(k, res.depth.get(from) + 1);
      };
      const s0 = new Set();
      (((t0.proofs || [])[i] || {}).premises || []).forEach((r) => add(r, root, s0));
      while (queue.length) {
        const k = queue.shift(), t = D0.get(k);
        if (t.foundation) continue;
        const s = new Set();
        ((((t.proofs || [])[0]) || {}).premises || []).forEach((r) => add(r, k, s));
      }
      res.keys.forEach((k) => { const f = D0.folderOf(k); res.byFolder.set(f, (res.byFolder.get(f) || 0) + 1); });
    }
    treeCache.set(ck, res);
    return res;
  }
  // Tooltip of a proof node (map, area in focus, zoom into a theorem): the name of the proof ("Standard proof" for the
  // standard proof without a name), its place in the list, author and year if known, the number of premises or the
  // reason why it has none
  function proofTip(t, i) {
    const ps = (t && t.proofs) || [], p = ps[i];
    if (!p) return "";
    const name = p.name || (i === 0 ? "Standard proof" : "Proof " + (i + 1));
    let s = `<b>${richHtml(name)}</b>${ps.length > 1 ? ` <small>(proof ${i + 1} of ${ps.length})</small>` : ""}`;
    // the persons of the proof (todo B360.7, PERSON_ROLES.proofByline)
    const by = window.PERSON_ROLES ? window.PERSON_ROLES.proofByline(t, i) : "";
    if (by || p.year) s += `<br>${esc(by)}${p.year ? (by ? " " : "") + "(" + esc(String(p.year)) + ")" : ""}`;
    const n = (p.premises || []).length;
    s += "<br>" + (n ? `${n} premise${n === 1 ? "" : "s"}` : p.fromDefinitions ? "No premises: uses only definitions and axioms of the area" : p.foundation || t.foundation ? "No premises in these graphs: rests on a theory outside them" : "No premises");
    return s;
  }

  // ---- the view: drawing and animation -------------------------------------------------------------------------
  const MAP_MS = 900; // duration of the movement of the map
  function create(o) {
    const { byFolder, get, resolve, folderOf, refOf } = data();
    const home = o.home;
    let mode = "map", T = null, view = null, levelRule = o.levelRule === "long" ? "long" : "short";
    const active = new Map(o.active || []); // key -> index of the proof shown
    const expanded = new Set(); // keys of theorems of other areas whose premises are unfolded
    const act = (k) => active.get(k) || 0;
    let W = 0, H = 0;
    const el = (tag, attrs, parent) => {
      const e = document.createElementNS(NS, tag);
      for (const k in attrs) e.setAttribute(k, attrs[k]);
      if (parent) parent.appendChild(e);
      return e;
    };
    const mapPos = () => o.mapPos() || new Map();
    // every theorem in the full colour of its area's group, as the points of the areas on the map, without a shade by
    // class or depth (user, 7 November 2026: "Die Farben im Beweisgraph sollten voll sein (nicht nach Level abgetönt), um
    // deutlich zu sehen, welche Prämissen aus anderen Gebieten stammen"); theorems of other areas carry in addition the
    // symbol of their area before their name, so that a premise from another area of the same group stands out
    const colourOf = (key) => o.groupColour(folderOf(key));
    // layers: arrow heads, edges, nodes, names
    const defs = el("defs", {}, o.svg);
    for (const [id, col] of [["tz-arr-on", "#4a453d"], ["tz-arr-off", "#c9c2b5"]]) {
      const m = el("marker", { id, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto" }, defs);
      el("path", { d: "M0,1 L10,5 L0,9 z", fill: col }, m);
    }
    const zoomG = el("g", { class: "tz-view" }, o.svg);
    const edgeG = el("g", {}, zoomG), nodeG = el("g", {}, zoomG), labelG = el("g", {}, zoomG);
    const clear = () => { edgeG.innerHTML = nodeG.innerHTML = labelG.innerHTML = ""; };

    function hover(target, text) {
      target.addEventListener("mouseenter", (ev) => o.showTip(text(), ev));
      target.addEventListener("mousemove", (ev) => o.moveTip(ev));
      target.addEventListener("mouseleave", () => o.hideTip());
    }
    function tipNode(k) {
      const t = get(k), a = byFolder[folderOf(k)].area, ps = t.proofs || [];
      // the page may give the tooltip of the map (o.nodeTip); hints in the small line as on the map
      let s = o.nodeTip ? o.nodeTip(k, t) : `<b>${richHtml(t.name)}</b><br>${t.kind}${folderOf(k) !== home ? ", " + esc(a.name) : ""}`;
      const hint = folderOf(k) !== home && !expanded.has(k) ? "Click: unfold its premises" : mode === "zoom" && view && k !== view.root ? "Click: zoom into it" : "";
      if (hint) s += `<br><small>${hint}</small>`;
      return s;
    }

    let anim = null, labelsDone = false, running = false;
    // radius of a node by the importance of its theorem (todo B120, user, 6 November 2026: 0.7, 1, 1.4, 2, 2.8 times the
    // usual radius 6.2; the chosen theorem at least 9)
    // since 7 November 2026 the radii of the map and the area (NODE_SHAPES.radius, constant on the screen) times the slider
    // "Entities"; the chosen theorem at least the radius of level 5
    // since 7 November 2026 (user: "in dem sofort die Knoten allesamt deutlich größer werden müssen, sodass man ihre Farbe
    // sieht") twice those radii, at least 6 px; the chosen theorem at least 16 px
    // since 7 November 2026 (evening; user: "Im Beweisgraph alle Knoten gleich groß (so gross wie die größten zur Zeit, wir
    // haben genug Platz) und gross genug, dass das Gebietssymbol im Stern Platz hat") one radius for all, 20 px times the
    // slider; the symbol of the area of each theorem stands inside its star (radiusByImportance is the former rule)
    const radius = (v, k) => 17 * (o.nodeScale ? o.nodeScale() : 1);
    // eslint-disable-next-line no-unused-vars
    const radiusByImportance = (v, k) => { const t = v.nodes.get(k).t, NS = window.NODE_SHAPES, f = o.nodeScale ? o.nodeScale() : 1, r = Math.max(6, 2 * NS.radius(t.importance || 2)) * f; return k === v.root ? Math.max(16 * f, r) : r; };
    function render(v, from) {
      clear();
      v.el = new Map();
      v.pn = new Map();
      for (const [k, n] of v.nodes) {
        const g = el("g", { class: "tz-node tz-fade" }, nodeG);
        g.dataset.key = k;
        const big = k === v.root, rr = radius(v, k);
        // own theorems and theorems of other areas alike: full colour of the group of their area, white rim (7 November 2026)
        const path = el("path", { d: bumpPath(n.t.kind, rr), stroke: "#fff", "stroke-width": 1.2 }, g);
        // the symbol of its area inside the star (not for conjectures, whose inside is white)
        const ALs = window.AREA_LAYOUT, fs = folderOf(k);
        if (ALs && ALs.SYMBOL && ALs.SYMBOL[fs] && n.t.kind !== "conjecture") { const sg = el("g", { class: "tz-symbol-innen", "pointer-events": "none" }, g); sg.innerHTML = ALs.symbolMarkup(ALs.SYMBOL[fs], 0.75 * rr, o.groupColour(fs)); }
        g.addEventListener("click", (ev) => { ev.stopPropagation(); clickNode(k); });
        hover(g, () => tipNode(k));
        v.el.set(k, { g, path });
        // the proof nodes of the theorem (form C): only where its premises are shown (own theorems, theorems of other
        // areas after their unfolding)
        const np = (n.t.proofs || []).length;
        if (np && (!n.foreign || expanded.has(k))) {
          // the arc mirrored: the proof nodes stand left of the theorem, towards its premises (proofs run left to right)
          const arc = window.NODE_SHAPES.proofArc(np, rr).map((q) => Object.assign({}, q, { x: -q.x, angle: 180 - q.angle })), list = [];
          const stem = el("line", { class: "tz-stamm tz-fade", "stroke-width": 1.2 }, edgeG);
          arc.forEach((q, i) => {
            const pg = el("g", { class: "tz-beweis tz-fade", style: "cursor:pointer" }, nodeG);
            pg.dataset.key = k;
            el("circle", { r: 6, class: "tz-beweis-grund" }, pg);
            el("path", { d: window.NODE_SHAPES.path("proof", window.NODE_SHAPES.PROOF_R), transform: `rotate(${(180 + q.angle).toFixed(1)})`, class: "tz-beweis-zeichen", fill: "none", "stroke-linecap": "round" }, pg);
            pg.addEventListener("click", (ev) => { ev.stopPropagation(); if (act(k) !== i) { active.set(k, i); relayout(T); } });
            hover(pg, () => proofTip(n.t, i) + (act(k) === i ? "<br><small>Shown</small>" : "<br><small>Click: show this proof</small>"));
            list.push({ i, g: pg, q });
          });
          v.pn.set(k, { list, stem });
        }
      }
      v.edgeEl = v.edges.map(() => el("line", { "stroke-width": 1.2, class: "tz-fade" }, edgeG));
      v.fromMap = !from;
      const mp = mapPos();
      v.from = new Map([...v.nodes.keys()].map((k) => [k, (from && from.get(k)) || mp.get(k) || (from && from.get(v.root)) || mp.get(v.root) || [W / 2, H / 2]]));
      restyle(v);
      applyStep(v);
    }
    // step by step (user, 6 November 2026): the layout is that of the complete proof graph; a step shows the next level at
    // its final place, nothing that is already shown moves
    let stepOn = !!o.step, stepLevel = Math.max(1, +o.step || 1), keepStep = !!o.step;
    function applyStep(v) {
      if (!v || !v.el) return;
      const max = stepOn ? stepLevel : Infinity, vis = (k) => v.level.get(k) <= max;
      for (const [k, { g }] of v.el) g.classList.toggle("tz-off", !vis(k));
      for (const [k, P] of v.pn || []) { P.list.forEach((x) => x.g.classList.toggle("tz-off", !vis(k))); P.stem.classList.toggle("tz-off", !vis(k)); }
      v.edges.forEach((e, i) => v.edgeEl[i].classList.toggle("tz-off", !(vis(e.from) && vis(e.to))));
      for (const t of labelG.querySelectorAll("text[data-key], g.tz-symbol")) t.classList.toggle("tz-off", !vis(t.dataset.key));
    }
    function step(d) {
      if (!stepOn || !view) return;
      stepLevel = Math.max(1, Math.min(view.depth, stepLevel + d));
      applyStep(view);
      o.onChange();
    }
    function restyle(v) {
      highlight(v, act);
      for (const [k, { path }] of v.el) {
        const on = v.on.has(k), n = v.nodes.get(k);
        path.setAttribute("fill", !on ? "#d8d2c6" : colourOf(k));
        path.setAttribute("stroke", "#fff"); path.setAttribute("stroke-width", 1.2);
        // a conjecture is an outlined star (white inside, rim in its colour; "white = open")
        if (on && window.NODE_SHAPES.outlined(n.t.kind)) {
          path.setAttribute("fill", "#fff"); path.setAttribute("stroke", colourOf(k));
          path.setAttribute("stroke-width", Math.max(1.6, window.NODE_SHAPES.rimWidth(radius(v, k))));
        }
        path.setAttribute("opacity", on ? 1 : 0.75);
      }
      for (const [k, P] of v.pn || []) {
        const on = v.on.has(k);
        // the proof shown: dark and thicker on a white disc; the others pale (inline, so that the sketch needs no style)
        P.list.forEach((x) => {
          const shown = x.i === act(k), c = x.g.firstChild, p = x.g.lastChild;
          x.g.classList.toggle("an", shown);
          c.setAttribute("fill", shown ? "#fff" : "transparent");
          c.setAttribute("stroke", "none");
          p.setAttribute("stroke", shown ? (on ? "#2b2925" : "#b9b2a5") : on ? "#8a8073" : "#d2ccc0");
          p.setAttribute("stroke-width", shown ? 2 : 1.3);
        });
        P.stem.setAttribute("stroke", on ? "#4a453d" : "#cfc8bb");
        // no arrow heads: the proof runs from left to right (user, 9 November 2026: "Im Beweisgraphen werden wir keine
        // Pfeilspitzen mehr brauchen, links nach rechts gibt die Richtung vor")
        P.stem.removeAttribute("marker-end");
      }
      v.edges.forEach((e, i) => {
        const on = v.edgeOn(e), l = v.edgeEl[i];
        l.setAttribute("stroke", on ? "#4a453d" : "#cfc8bb");
        l.removeAttribute("marker-end");
        l.dataset.on = on ? 1 : 0;
      });
      if (labelsDone) drawLabels(v);
    }
    // the proof nodes beside their theorems and the stem from the proof shown to its theorem; cur: places of the theorems,
    // opac: the opacity of each theorem (its proof nodes and stem alike); fade: one opacity for all (back to the map)
    function placeProofNodes(v, cur, opac, fade) {
      for (const [k, P] of v.pn || []) {
        const t = cur.get(k);
        if (!t) continue;
        P.list.forEach((x) => { x.g.setAttribute("transform", `translate(${(t[0] + x.q.x).toFixed(2)},${(t[1] + x.q.y).toFixed(2)})`); });
        const q = (P.list[act(k)] || P.list[0]).q, r = radius(v, k) + 2, d = Math.hypot(q.x, q.y) || 1, tip = d - window.NODE_SHAPES.PROOF_R * 1.1;
        P.stem.setAttribute("x1", (t[0] + (q.x / d) * tip).toFixed(2)); P.stem.setAttribute("y1", (t[1] + (q.y / d) * tip).toFixed(2));
        P.stem.setAttribute("x2", (t[0] + (q.x / d) * r).toFixed(2)); P.stem.setAttribute("y2", (t[1] + (q.y / d) * r).toFixed(2));
        const u = fade != null ? fade : opac && opac.get(k) != null ? opac.get(k) : 1;
        P.stem.setAttribute("opacity", (+u).toFixed(3));
        P.list.forEach((x) => x.g.setAttribute("opacity", (+u).toFixed(3)));
      }
    }
    function frame(v, time, out) {
      // out: going back to the map, time runs from 0 to 1 as on the way in, reversed
      const mapU = v.fromMap || out ? ease(time / 900) : 1;
      // the whole map moves and grows so that the chosen theorem arrives at its place in the view; after a change of a
      // proof the zoomed map moves with the chosen theorem from its old to its new place
      const mp = mapPos(), T0 = mp.get(v.root) || [W / 2, H / 2], Tn = v.pos.get(v.root), rf = v.rootFrom || Tn, ru = ease(time / 900);
      const Tt = v.fromMap || out ? Tn : [rf[0] + (Tn[0] - rf[0]) * ru, rf[1] + (Tn[1] - rf[1]) * ru];
      const s = 1 + 1.4 * mapU, Tc = [T0[0] + (Tt[0] - T0[0]) * mapU, T0[1] + (Tt[1] - T0[1]) * mapU];
      o.moveMap(Tc, s, T0, mapU);
      // where a point m of the map stands at time t of the zoom
      const mapAt = (m, t) => {
        const mu = ease(t / 900), ss = 1 + 1.4 * mu;
        const c = [T0[0] + (Tt[0] - T0[0]) * mu, T0[1] + (Tt[1] - T0[1]) * mu];
        return [c[0] + (m[0] - T0[0]) * ss, c[1] + (m[1] - T0[1]) * ss];
      };
      const cur = new Map(), prog = new Map(), opac = new Map();
      for (const k of v.nodes.keys()) {
        const l = v.level.get(k);
        // from the map all start at once with the map; deeper levels glide a little slower (user, 6 November 2026);
        // after a change of a proof level by level
        const delay = k === v.root || v.fromMap ? 0 : 280 + 170 * (l - 1);
        const u = out ? ease(time / 900) : ease((time - delay) / (v.fromMap ? 850 + 90 * (l - 1) : 850));
        // from the map (user, 6 November 2026): the map moves as a whole, the chosen theorem fixed in it, until the theorem
        // stands at its place in the view; at the same time the other theorems glide on straight lines to their places
        // (never away from their targets)
        const b = v.pos.get(k), a = v.from.get(k);
        const p = k === v.root && !out ? (v.fromMap ? mapAt(a, time) : Tt) : [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
        cur.set(k, p); prog.set(k, u);
        const { g } = v.el.get(k);
        g.setAttribute("transform", `translate(${p[0]},${p[1]})`);
        opac.set(k, k === v.root || (v.fromMap && !out) ? 1 : Math.min(1, 0.15 + u * 1.2));
        g.setAttribute("opacity", opac.get(k));
      }
      placeProofNodes(v, cur, opac);
      v.edges.forEach((e, i) => {
        // to the proof node of the proof shown (form C), else to the theorem
        const a = cur.get(e.from), P = v.pn.get(e.to), x = P && P.list[act(e.to)], t = cur.get(e.to);
        const b = x ? [t[0] + x.q.x, t[1] + x.q.y] : t;
        const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, sh = x ? window.NODE_SHAPES.PROOF_R + 2 : radius(v, e.to) + 2;
        const l = v.edgeEl[i];
        l.setAttribute("x1", a[0]); l.setAttribute("y1", a[1]);
        l.setAttribute("x2", b[0] - ((b[0] - a[0]) / d) * sh); l.setAttribute("y2", b[1] - ((b[1] - a[1]) / d) * sh);
        l.setAttribute("opacity", ease((Math.min(prog.get(e.from), prog.get(e.to)) - 0.55) / 0.45) * (l.dataset.on === "1" ? 1 : 0.8));
      });
    }
    function run(v, out, done) {
      cancelAnimationFrame(anim);
      running = true;
      labelsDone = false; labelG.innerHTML = "";
      const total = out ? 900 : v.fromMap ? Math.max(MAP_MS, 850 + 90 * Math.max(0, v.depth - 1)) : 280 + 170 * Math.max(0, v.depth - 1) + 900;
      const t0 = performance.now();
      const tick = (now) => {
        const t = Math.max(0, Math.min(total, now - t0));
        frame(v, out ? Math.max(0, 900 - t) : t, false);
        if (out) {
          // back: the nodes glide to their places on the map while the map returns
          const u = ease(t / 900), mp = mapPos(), cur = new Map();
          for (const k of v.nodes.keys()) {
            const a = v.pos.get(k), b = mp.get(k) || mp.get(v.root) || [W / 2, H / 2];
            const p = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
            const { g } = v.el.get(k);
            g.setAttribute("transform", `translate(${p[0]},${p[1]})`);
            g.setAttribute("opacity", 1 - u);
            cur.set(k, p);
          }
          placeProofNodes(v, cur, null, 1 - u);
          edgeG.setAttribute("opacity", 1 - u);
        }
        if (t < total) { anim = requestAnimationFrame(tick); return; }
        anim = null; running = false;
        if (!out) { labelsDone = true; drawLabels(v); }
        if (done) done();
      };
      edgeG.setAttribute("opacity", 1);
      anim = requestAnimationFrame(tick);
    }
    function drawLabels(v) {
      labelG.innerHTML = "";
      const boxes = [];
      for (const [k, p] of v.pos) { const r = radius(v, k) + 1; boxes.push([p[0] - r, p[1] - r, p[0] + r, p[1] + r]); }
      // the proof nodes are obstacles for the names as well
      for (const [k, P] of v.pn || []) { const p = v.pos.get(k); if (p) P.list.forEach((x) => boxes.push([p[0] + x.q.x - 6, p[1] + x.q.y - 6, p[0] + x.q.x + 6, p[1] + x.q.y + 6])); }
      const hit = (b) => boxes.some((c) => b[0] < c[2] && b[2] > c[0] && b[1] < c[3] && b[3] > c[1]);
      const keys = [...v.nodes.keys()].sort((a, b) => (a === v.root ? -1 : b === v.root ? 1 : 0) || (v.on.has(b) - v.on.has(a)) || (v.level.get(a) - v.level.get(b)));
      for (const k of keys) {
        const n = v.nodes.get(k), p = v.pos.get(k);
        const name = plain(n.t.name).length > 30 ? plain(n.t.name).slice(0, 29) + "…" : n.t.name;
        // theorems of other areas: the symbol of their area before the name (a small circle of 12 px)
        // (until 7 November 2026; since then the symbol stands inside the star)
        const sym = 0;
        const w = plain(name).length * 6.1 + 4 + sym, h = 13, big = k === v.root;
        const r = radius(v, k);
        const below = [p[0] - w / 2, p[1] + r + 3], above = [p[0] - w / 2, p[1] - r - 3 - h], right = [p[0] + r + 4, p[1] - h / 2], left = [p[0] - r - 4 - w, p[1] - h / 2];
        for (const [x, y] of [below, above, right, left]) {
          const b = [x, y, x + w, y + h];
          if (!big && hit(b)) continue;
          boxes.push(b);
          const t = el("text", { x: x + sym + (w - sym) / 2, y: y + 10, "text-anchor": "middle", class: "tz-label tz-fade", fill: v.on.has(k) ? "#2b2925" : "#9a9285", "font-weight": big ? 700 : 400, "font-size": big ? 13 : 11 }, labelG);
          if (sym) {
            const f = folderOf(k), c = o.groupColour(f), AL = window.AREA_LAYOUT;
            const sg = el("g", { class: "tz-symbol tz-fade", transform: `translate(${(x + 6).toFixed(1)},${(y + h / 2).toFixed(1)})` }, labelG);
            sg.dataset.key = k;
            el("circle", { r: 6, fill: c, stroke: "#fff", "stroke-width": 0.8 }, sg);
            if (AL && AL.SYMBOL && AL.SYMBOL[f]) el("g", {}, sg).innerHTML = AL.symbolMarkup(AL.SYMBOL[f], 6, c);
            sg.addEventListener("click", (ev) => { ev.stopPropagation(); clickNode(k); });
            hover(sg, () => tipNode(k));
          }
          richText(t, name);
          t.dataset.key = k;
          // the name acts as its node (user, 6 November 2026): same click, same tooltip
          t.addEventListener("click", (ev) => { ev.stopPropagation(); clickNode(k); });
          hover(t, () => tipNode(k));
          break;
        }
      }
      applyStep(v);
    }
    function clickNode(k) {
      if (folderOf(k) !== home && !expanded.has(k)) { expanded.add(k); relayout(T); return; }
      if (k !== T) zoomInto(k);
    }
    function currentPos(k) {
      const g = view && view.el && view.el.get(k);
      if (!g) return null;
      const m = /translate\(([-\d.e]+),([-\d.e]+)\)/.exec(g.g.getAttribute("transform") || "");
      return m ? [+m[1], +m[2]] : view.pos.get(k);
    }
    function relayout(root, fromMap) {
      ({ W, H } = o.size());
      const old = view && !fromMap ? new Map([...view.nodes.keys()].map((k) => [k, currentPos(k)])) : null;
      const v = build(root, { home, act, expanded });
      highlight(v, act); levels(v, levelRule);
      const mp = mapPos();
      layout(v, W, H, mp, o.frame && o.frame());
      // new theorems fly in from where their point stands on the zoomed map (theorems of other areas from the theorem
      // that uses them); theorems no longer needed have already vanished, since render() rebuilds the view
      if (old) {
        v.rootFrom = old.get(root) || v.pos.get(root);
        const T0 = mp.get(root) || [W / 2, H / 2], Tt = v.pos.get(root);
        for (const k of v.nodes.keys()) if (!old.has(k)) {
          const m = mp.get(k), user = v.edges.find((e) => e.from === k && old.has(e.to));
          old.set(k, m ? [Tt[0] + (m[0] - T0[0]) * 2.4, Tt[1] + (m[1] - T0[1]) * 2.4] : user ? old.get(user.to) : v.rootFrom);
        }
      }
      view = v;
      o.hideOnMap(new Set(v.nodes.keys()));
      render(v, old);
      run(v, false);
      o.onChange();
    }
    function zoomInto(k) {
      const fromMap = mode === "map";
      if (fromMap) expanded.clear();
      // a new theorem starts at level 1 (the first one keeps the level of the address)
      if (k !== T) { if (keepStep) keepStep = false; else stepLevel = 1; }
      mode = "zoom"; T = k;
      if (fromMap) view = null;
      relayout(k, fromMap);
    }
    function toMap(done) {
      if (mode !== "zoom" || !view) { if (done) done(); return; }
      const v = view;
      mode = "map"; T = null; view = null;
      run(v, true, () => { o.hideOnMap(null); clear(); o.moveMap(null, 1, null, 0); if (done) done(); });
      o.onChange();
    }
    // at once, without animation (the page is drawn again, the area is left)
    function reset() {
      cancelAnimationFrame(anim); anim = null; running = false;
      mode = "map"; T = null; view = null;
      clear();
      o.hideOnMap(null);
      o.moveMap(null, 1, null, 0);
    }
    // what the toolbar shows: the proofs of the chosen theorem, the reason when no premises appear, the numbers, the step
    function info() {
      if (mode !== "zoom" || !view) return null;
      const t = get(view.root), ps = t.proofs || [], p0 = ps[act(view.root)];
      const why = !ps.length ? `${t.kind}: no proof` : view.nodes.size > 1 ? "" : p0.fromDefinitions ? "proof uses only definitions" : (p0.foundation || t.foundation) ? "proof rests on a theory outside the graphs" : "no premises";
      return {
        root: view.root, name: t.name, kind: t.kind,
        proofs: ps.map((p, i) => ({ name: p.name, on: act(view.root) === i })),
        why, stat: why || `${view.nodes.size} theorems, ${view.depth} levels`,
        nodes: view.nodes.size, depth: view.depth, stepOn, stepLevel: Math.min(stepLevel, view.depth),
      };
    }
    return {
      zoomInto, toMap, reset, info, step,
      setProof: (k, i) => { if (!view) return; active.set(k, i); relayout(T); },
      setStep: (on) => { stepOn = !!on; stepLevel = 1; applyStep(view); o.onChange(); },
      setStepLevel: (l) => { stepLevel = Math.max(1, l); if (view) { stepLevel = Math.min(stepLevel, view.depth); applyStep(view); } },
      setLevelRule: (r) => { levelRule = r === "long" ? "long" : "short"; },
      setActive: (m) => { active.clear(); for (const [k, i] of m) active.set(k, i); },
      // the proofs shown that are not the standard proof, as "<ref>:<n>" (n counted from 1), for the address
      proofsParam: () => [...active].filter(([, i]) => i > 0).map(([k, i]) => refOf(k, home) + ":" + (i + 1)).join(","),
      get mode() { return mode; }, get root() { return T; }, get view() { return view; }, get animating() { return running; },
      get stepOn() { return stepOn; }, get stepLevel() { return stepLevel; }, active, expanded,
    };
  }
  // the address form "<ref>:<n>,…" as a Map key -> index
  function parseProofs(text, home) {
    const { resolve, get } = data(), m = new Map();
    String(text || "").split(",").filter(Boolean).forEach((part) => {
      const i = part.lastIndexOf(":"), n = +part.slice(i + 1) - 1, key = resolve(part.slice(0, i), home), t = get(key);
      if (i > 0 && t && n > 0 && n < (t.proofs || []).length) m.set(key, n);
    });
    return m;
  }

  window.THEOREM_ZOOM = { data, shapePath, build, levels, layout, highlight, countBelow, proofTree, create, parseProofs, proofTip, MAP_MS };
})();
