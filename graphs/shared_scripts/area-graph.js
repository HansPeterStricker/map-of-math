// Landscape of Mathematics (G3, graphs/areas.html; user, 3 November 2026). Computed in the browser from the concept and
// theorem data of all folders of graphs/ (list in shared_scripts/areas.js); there is no data file of its own.
//
// Nodes. Level "areas": one node per folder, plus a grey node per two-digit MSC class for nodes without a home folder
// (area "basic" whose first MSC class has no folder, e.g. "15 Linear and multilinear algebra"). Level "classes": one
// node per folder and three-digit MSC class (the first entry of `msc`), grouped by folder in sectors, and the same grey
// nodes in a sector of their own. A node belongs to the folder of its file; a node with area "basic" whose class does
// have a home folder (13A, 52B, 14M …) counts for that folder. The home folder of a class is the folder with nodes of
// that class whose MSC list in areas.js names it most precisely (then: most nodes); a class without nodes belongs to
// the folder whose MSC list names it (13P -> 13), else to no folder (grey).
//
// Edges, from X to Y (Y uses X); between two nodes at most one edge per kind and direction, its strength the number of
// single edges:
//   def    a concept of X is in `uses` or `isA` of a concept of Y (also in alternative definitions)
//   stmt   a concept of X is in `concepts` of a theorem of Y
//   proof  a theorem of X is a premise of a proof of a theorem of Y (`premises` of the entries of `proofs`; the first
//          entry is the standard proof, the further proofs are counted apart)
//   msc    a node of Y has, not in the first place, an MSC class whose home is X (stands in for "correspondence" and
//          "analogy", which have no fields in the data yet)
// References with a prefix (top:manifold) point to the node in the folder of the prefix (prefixes in the register,
// shared_scripts/areas.js; colours of the classes from scripts/bipartite-page.js of each folder, collected in
// window.AREA_CFG by areas.html).
//
// Layout: the nodes on a circle; the order makes the sum of strength × angular distance small (pairs exchanged as long
// as the sum falls; deterministic). At the level of classes the folders keep the order of the level of areas and only
// the classes within a sector are exchanged. Edges are bands curved towards the centre, wide at X and narrow at Y.
// Address: #level=areas|classes, &layout=force, &min=<n>, &sel=<node key> or &pair=<from key>><to key>.
// Since 4 November 2026 (todo B92) the level of areas uses shared_scripts/area-layout.js: seven groups with colours,
// layout A (circle sorted by group) and C₃ (force-directed), switched with an animated change.
(function () {
  "use strict";
  const KINDS = [
    { key: "def", name: "Definitional", short: "definitions", text: "a concept of X is used in a definition in Y", color: "#d08a2c" },
    { key: "stmt", name: "In statements", short: "statements", text: "a concept of X occurs in the statement of a theorem of Y", color: "#3f7fbf" },
    { key: "proof", name: "Proofs", short: "proofs", text: "a theorem of X is a premise of a proof of a theorem of Y", color: "#b03a48" },
    { key: "msc", name: "Shared classification", text: "a node of Y also carries an MSC class whose home is X", color: "#5f9a3a" },
  ];
  // colour of each area from the register (shared_scripts/areas.js, field `color`)
  const ORIGIN_COLORS = Object.assign({}, ...(window.GRAPH_AREAS || []).map((a) => ({ [a.prefix]: a.color })));
  // MSC 2020, two-digit classes
  const MAIN = {
    "00": "General and overarching topics", "01": "History and biography", "03": "Mathematical logic and foundations", "05": "Combinatorics",
    "06": "Order, lattices, ordered algebraic structures", "08": "General algebraic systems", "11": "Number theory", "12": "Field theory and polynomials",
    "13": "Commutative algebra", "14": "Algebraic geometry", "15": "Linear and multilinear algebra; matrix theory", "16": "Associative rings and algebras",
    "17": "Nonassociative rings and algebras", "18": "Category theory; homological algebra", "19": "K-theory", "20": "Group theory and generalizations",
    "22": "Topological groups, Lie groups", "26": "Real functions", "28": "Measure and integration", "30": "Functions of a complex variable",
    "31": "Potential theory", "32": "Several complex variables and analytic spaces", "33": "Special functions", "34": "Ordinary differential equations",
    "35": "Partial differential equations", "37": "Dynamical systems and ergodic theory", "39": "Difference and functional equations",
    "40": "Sequences, series, summability", "41": "Approximations and expansions", "42": "Harmonic analysis on Euclidean spaces",
    "43": "Abstract harmonic analysis", "44": "Integral transforms, operational calculus", "45": "Integral equations", "46": "Functional analysis",
    "47": "Operator theory", "49": "Calculus of variations and optimal control; optimization", "51": "Geometry", "52": "Convex and discrete geometry",
    "53": "Differential geometry", "54": "General topology", "55": "Algebraic topology", "57": "Manifolds and cell complexes",
    "58": "Global analysis, analysis on manifolds", "60": "Probability theory and stochastic processes", "62": "Statistics", "65": "Numerical analysis",
    "68": "Computer science", "70": "Mechanics of particles and systems", "74": "Mechanics of deformable solids", "76": "Fluid mechanics",
    "78": "Optics, electromagnetic theory", "80": "Classical thermodynamics, heat transfer", "81": "Quantum theory",
    "82": "Statistical mechanics, structure of matter", "83": "Relativity and gravitational theory", "85": "Astronomy and astrophysics",
    "86": "Geophysics", "90": "Operations research, mathematical programming", "91": "Game theory, economics, social and behavioral sciences",
    "92": "Biology and other natural sciences", "93": "Systems theory; control", "94": "Information and communication theory, circuits", "97": "Mathematics education",
  };
  // MSC 2020, three-digit classes whose names are not in the data (the data name a class by a five-digit key or by a
  // group of classes)
  const CLASS_NAMES = {
    "03B": "General logic", "03C": "Model theory", "03E": "Set theory", "03F": "Proof theory and constructive mathematics",
    "11A": "Elementary number theory", "11B": "Sequences and sets", "11H": "Geometry of numbers", "11J": "Diophantine approximation, transcendental number theory",
    "11L": "Exponential sums and character sums", "11R": "Algebraic number theory: global fields", "12D": "Real and complex fields",
    "12F": "Field extensions", "13P": "Computational aspects and applications of commutative rings", "15A": "Basic linear algebra", "15B": "Special matrices",
    "16B": "General and miscellaneous", "16D": "Modules, bimodules and ideals", "16K": "Division rings and semisimple Artin rings", "16S": "Rings and algebras arising under various constructions",
    "26A": "Functions of one variable", "26B": "Functions of several variables", "26D": "Inequalities", "28A": "Classical measure theory",
    "28C": "Set functions and measures on spaces with additional structure", "30A": "General properties of functions of one complex variable",
    "30B": "Series expansions", "30C": "Geometric function theory", "30D": "Entire and meromorphic functions", "30E": "Miscellaneous topics of analysis in the complex plane",
    "30F": "Riemann surfaces", "31A": "Two-dimensional potential theory", "32C": "Analytic spaces", "32Q": "Complex manifolds", "33B": "Elementary classical functions",
    "34A": "General theory for ordinary differential equations", "40A": "Convergence and divergence of infinite limiting processes", "40G": "Special methods of summability",
    "41A": "Approximations and expansions", "42A": "Harmonic analysis in one variable", "42B": "Harmonic analysis in several variables", "43A": "Abstract harmonic analysis",
    "46A": "Topological linear spaces", "46B": "Normed linear spaces and Banach spaces", "46C": "Inner product and Hilbert spaces", "46E": "Linear function spaces and their duals",
    "46F": "Distributions, generalized functions", "46H": "Topological algebras, Banach algebras", "46L": "Selfadjoint operator algebras",
    "47A": "General theory of linear operators", "47B": "Special classes of linear operators", "47H": "Nonlinear operators",
    "60A": "Foundations of probability theory", "60E": "Distribution theory", "60J": "Markov processes", "81T": "Quantum field theory",
  };

  // ------------------------------------------------------------ data
  function build(W) {
    const missing = [];
    // the folders of the register whose data the page has loaded; colours of the classes from the bipartite page (concept
    // and theorem classes), else from the register
    const folders = W.GRAPH_AREAS.filter((a) => W[a.concepts] && W[a.theorems]).map((a, i) => {
      const cfg = (W.AREA_CFG || []).find((c) => c.folder === a.folder) || {};
      return { i, folder: a.folder, name: a.name, msc: a.msc, codes: a.msc.split(/,\s*/), prefix: a.prefix, note: a.note, colors: cfg.colors || a.colors || {}, C: W[a.concepts], T: W[a.theorems], color: ORIGIN_COLORS[a.prefix] || "#8a7f6e" };
    });
    const items = [], cIndex = new Map(), tIndex = new Map();
    folders.forEach((f) => {
      (f.C ? f.C.concepts : []).forEach((d) => { if (d.id.includes(":")) return; const it = { type: "c", id: d.id, d, f }; items.push(it); cIndex.set(f.prefix + ":" + d.id, it); });
      (f.T ? f.T.theorems : []).forEach((d) => { if (d.id.includes(":")) return; const it = { type: "t", id: d.id, d, f }; items.push(it); tIndex.set(f.prefix + ":" + d.id, it); });
    });
    const clsOf = (d) => (d.msc && d.msc[0]) || (/^\d\d[A-Z]/.test(d.area) ? d.area.slice(0, 3) : "00A");
    // home folder of a class
    const counts = new Map();
    items.forEach((it) => {
      if (it.d.area === "basic") return;
      const c = clsOf(it.d), m = counts.get(c) || new Map();
      m.set(it.f, (m.get(it.f) || 0) + 1);
      counts.set(c, m);
    });
    const listed = (f, cls) => Math.max(0, ...f.codes.filter((code) => cls.startsWith(code)).map((code) => code.length));
    const homes = new Map();
    function home(cls) {
      if (homes.has(cls)) return homes.get(cls);
      const m = counts.get(cls);
      const cands = (m ? [...m.keys()] : folders).map((f) => ({ f, s: listed(f, cls), n: m ? m.get(f) : 0 })).filter((x) => m || x.s > 0)
        .sort((a, b) => b.s - a.s || b.n - a.n || a.f.i - b.f.i);
      const h = cands.length ? cands[0].f : null;
      homes.set(cls, h);
      return h;
    }
    // nodes of the graph ("units")
    const units = { areas: new Map(), classes: new Map() };
    const unit = (level, key, make) => {
      let u = units[level].get(key);
      if (!u) { u = Object.assign(make(), { key, level, items: [] }); units[level].set(key, u); }
      return u;
    };
    const mainName = (m) => MAIN[m] || "MSC " + m;
    // names without MSC codes; the codes only in the tooltip, "Name (MSC …)" (user, 6 November 2026): tipName
    const grayUnit = (level, m) => unit(level, "msc." + m, () => ({ gray: true, main: m, code: m, areaKey: "msc." + m, label: mainName(m).split(";")[0], name: mainName(m), tipName: mainName(m) + " (MSC " + m + ")", color: "#9a9286" }));
    const otherUnit = (level) => unit(level, "msc.other", () => ({ gray: true, other: true, main: "other", code: "oth", areaKey: "msc.other", label: "Other MSC classes", name: "Other MSC classes without a folder and without nodes", tipName: "Other MSC classes without a folder and without nodes", color: "#9a9286", codes: new Set() }));
    const areaUnit = (f) => unit("areas", f.prefix, () => ({ folder: f, code: f.prefix, areaKey: f.prefix, label: f.name, name: f.name, tipName: f.name + " (MSC " + f.msc + ")", note: f.note, color: f.color }));
    const className = (f, cls) => {
      for (const g of [f].concat(folders)) for (const A of [g.C && g.C.areas, g.T && g.T.areas]) if (A && A[cls]) return A[cls].replace(/^\S+\s+/, "");
      return CLASS_NAMES[cls] || mainName(cls.slice(0, 2));
    };
    const classUnit = (f, cls) => unit("classes", f.prefix + "." + cls, () => ({ folder: f, cls, code: cls, areaKey: f.prefix, label: className(f, cls), name: className(f, cls) + " (" + f.name + ")", tipName: className(f, cls) + " (MSC " + cls + "; " + f.name + ")", color: f.color }));
    items.forEach((it) => {
      const cls = clsOf(it.d);
      const f = it.d.area === "basic" ? home(cls) : it.f;
      it.cls = cls;
      it.moved = it.d.area === "basic" && !!f;
      it.au = f ? areaUnit(f) : grayUnit("areas", cls.slice(0, 2));
      it.cu = f ? classUnit(f, cls) : grayUnit("classes", cls.slice(0, 2));
      it.au.items.push(it);
      it.cu.items.push(it);
    });
    // colour of a class: the colour its folder gives to the most frequent area key of its nodes
    units.classes.forEach((u) => {
      if (u.gray) return;
      const n = new Map();
      u.items.forEach((it) => { if (it.d.area !== "basic") n.set(it.d.area, (n.get(it.d.area) || 0) + 1); });
      const k = [...n.entries()].sort((a, b) => b[1] - a[1])[0];
      u.color = (k && u.folder.colors[k[0]]) || u.folder.colors[u.cls] || u.folder.color;
    });
    // single edges
    const singles = [];
    const resolve = (index, ref, it) => {
      const key = ref.includes(":") ? ref : it.f.prefix + ":" + ref, x = index.get(key);
      if (!x) missing.push(it.f.prefix + ":" + it.id + " -> " + ref);
      return x;
    };
    const collect = (index, it, std, alt, kind) => {
      const seen = new Map();
      std.forEach((r) => { const x = resolve(index, r, it); if (x && x !== it) seen.set(x, false); });
      alt.forEach((r) => { const x = resolve(index, r, it); if (x && x !== it && !seen.has(x)) seen.set(x, true); });
      seen.forEach((a, x) => singles.push({ kind, from: x, to: it, alt: a }));
    };
    items.forEach((it) => {
      const d = it.d;
      if (it.type === "c") {
        collect(cIndex, it, (d.uses || []).concat(d.isA || []), (d.alternativeDefinitions || []).flatMap((a) => (a.uses || []).concat(a.isA || [])), "def");
      } else {
        collect(cIndex, it, d.concepts || [], [], "stmt");
        collect(tIndex, it, ((d.proofs || [])[0] || {}).premises || [], (d.proofs || []).slice(1).flatMap((p) => p.premises || []), "proof");
      }
      [...new Set((d.msc || []).slice(1))].filter((c) => c !== it.cls).forEach((c) => singles.push({ kind: "msc", code: c, to: it }));
    });
    // edges per level
    const edges = { areas: new Map(), classes: new Map() };
    const source = (level, s) => {
      if (s.kind !== "msc") return level === "areas" ? s.from.au : s.from.cu;
      const h = home(s.code);
      // a class without folder and without nodes: one grey node "other MSC classes" for all of them
      if (!h) return units[level].has("msc." + s.code.slice(0, 2)) ? grayUnit(level, s.code.slice(0, 2)) : otherUnit(level);
      return level === "areas" ? areaUnit(h) : classUnit(h, s.code);
    };
    singles.forEach((s) => ["areas", "classes"].forEach((level) => {
      const a = source(level, s), b = level === "areas" ? s.to.au : s.to.cu;
      if (a === b) return;
      const k = s.kind + "|" + a.key + "|" + b.key;
      let e = edges[level].get(k);
      if (!e) edges[level].set(k, (e = { kind: s.kind, from: a, to: b, singles: [], alt: 0 }));
      e.singles.push(s);
      if (s.alt) e.alt++;
      if (a.other) a.codes.add(s.code);
    }));
    return { folders, items, units, edges, singles, home, missing, KINDS };
  }
  window.AREA_GRAPH_BUILD = build;
  if (typeof document === "undefined" || !document.getElementById("areas")) return;

  // ------------------------------------------------------------ page
  const G = build(window);
  if (G.missing.length) console.warn("graph of areas: unknown references\n" + G.missing.join("\n"));
  const NS = "http://www.w3.org/2000/svg";
  const el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const SUP = { 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹", "+": "⁺", "-": "⁻", "−": "⁻", n: "ⁿ", i: "ⁱ", d: "ᵈ", k: "ᵏ", m: "ᵐ", p: "ᵖ", e: "ᵉ", r: "ʳ", x: "ˣ", "*": "*" };
  const SUB = { 0: "₀", 1: "₁", 2: "₂", 3: "₃", 4: "₄", 5: "₅", 6: "₆", 7: "₇", 8: "₈", 9: "₉", "+": "₊", "-": "₋", "−": "₋", n: "ₙ", k: "ₖ", p: "ₚ", i: "ᵢ", m: "ₘ", e: "ₑ", x: "ₓ" };
  const conv = (t, map, mark) => ([...t].every((ch) => map[ch]) ? [...t].map((ch) => map[ch]).join("") : mark + t);
  const plain = (n) => n.replace(/<sup>(.*?)<\/sup>/g, (m, t) => conv(t, SUP, "^")).replace(/<sub>(.*?)<\/sub>/g, (m, t) => conv(t, SUB, "_")).replace(/<[^>]+>/g, "");
  const USED_KINDS = G.KINDS.filter((k) => k.key !== "msc");
  // every number of the page with a thousands comma, "2,803" (user, 7 November 2026); one place for all scripts of the page
  window.FMT_NUM = (n) => Number(n).toLocaleString("en-US");
  const fmtN = window.FMT_NUM;
  const KIND = new Map(G.KINDS.map((k, i) => [k.key, Object.assign(k, { i })]));

  const state = { level: "areas", min: { areas: 3, classes: 2 }, kinds: new Set(["proof"]) /* chip "theorems in proofs" on by default (step S1, user, 7 November 2026); a chip alone shows nothing on the map; address &uses= when different */, show: new Set() /* buttons "Show theorems", "Show concepts", "Show edges" (S1), all off by default; address &show= */, alt: false, sel: null, pair: null, layout: "e2", mix: 1, numbers: true, marks: "symbols", bysize: true, scale: 1, fontSize: 1, frame: "ellipse", organic: false, gap: 0, grid: false, bg: "blue" }; // hexagonal borders and no gap by default (user, 7 November 2026)
  const strength = (e) => e.singles.length - (state.alt ? 0 : e.alt);
  // On the map (layout "Map") bands show only with "Show edges" and only while no entities are shown (step S1, user,
  // 7 November 2026: "Wenn Entitäten sichtbar sind, Show Edges nur zwischen diesen. Nur wenn keine Entitäten sichtbar sind,
  // Edges zwischen Gebieten."); in Circle and Matrix the chips act at once, as before
  const bandsOn = () => state.layout !== "e2" || (state.show.has("edges") && state.kinds.size > 0 && !(hooks.entitiesShown && hooks.entitiesShown()));
  // Point of an area selected (step S4, user, 7 November 2026: "Klick auf Gebietsknoten soll Edges zeigen, egal ob Show
  // edges an oder aus ist"): its bands into it (click) or out of it (right click) show in any case
  const pointBand = (e) => {
    if (state.layout !== "e2" || state.selBy !== "point" || !state.sel) return false;
    const u = G.units[state.level].get(state.sel);
    return state.dir === "out" ? e.from === u : e.to === u;
  };
  // the threshold "only bands with ≥ n uses" of the panel "Display" holds for the bands of a selection as well (user,
  // 7 November 2026)
  // while a node of an entity is selected, all bands are hidden (S4)
  const shown = (e) => state.kinds.has(e.kind) && strength(e) > 0 && strength(e) >= state.min[state.level] && (bandsOn() || pointBand(e)) && !(state.layout === "e2" && hooks.nodeSelected && hooks.nodeSelected());

  // ------------------------------------------------------------ order on the circle
  const GAP = { areas: 1, classes: 1.6 }; // empty slots between the sectors and before the grey nodes
  function slots(level, groups) {
    // groups: arrays of units; angle of each unit from its slot, a gap between the groups
    // at the level of areas a grey node takes less than half the room of an area
    const room = (u) => (u.gray && level === "areas" ? 0.38 : 1);
    const total = groups.reduce((s, g) => s + g.reduce((t, u) => t + room(u), 0), 0) + GAP[level] * groups.length;
    let pos = GAP[level] / 2;
    groups.forEach((g) => {
      g.from = pos;
      g.forEach((u) => { u.angle = -Math.PI / 2 + (2 * Math.PI * (pos + room(u) / 2)) / total; pos += room(u); });
      g.to = pos;
      pos += GAP[level];
    });
    groups.total = total;
  }
  function optimise(level, groups) {
    const w = new Map();
    G.edges[level].forEach((e) => { const k = e.from.key < e.to.key ? e.from.key + "\n" + e.to.key : e.to.key + "\n" + e.from.key; w.set(k, (w.get(k) || 0) + e.singles.length); });
    const pairs = [...w.entries()].map(([k, n]) => { const [a, b] = k.split("\n"); return [G.units[level].get(a), G.units[level].get(b), n]; });
    const cost = () => {
      slots(level, groups);
      let s = 0;
      for (const [a, b, n] of pairs) { let d = Math.abs(a.angle - b.angle); if (d > Math.PI) d = 2 * Math.PI - d; s += n * d; }
      return s;
    };
    let best = cost();
    for (let improved = true, rounds = 0; improved && rounds < 50; rounds++) {
      improved = false;
      groups.forEach((g) => {
        if (g.fixed) return;
        for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) {
          [g[i], g[j]] = [g[j], g[i]];
          const c = cost();
          if (c < best - 1e-9) { best = c; improved = true; } else [g[i], g[j]] = [g[j], g[i]];
        }
      });
    }
    slots(level, groups);
    return best;
  }
  const byCode = (a, b) => (a.code < b.code ? -1 : a.code > b.code ? 1 : 0);
  const grayList = (level) => [...G.units[level].values()].filter((u) => u.gray).sort(byCode);
  // level of areas (todo B92, user, 4 November 2026): with shared_scripts/area-layout.js the areas stand in seven
  // groups, each a shade of the colour of its group, on the circle sorted by group (layout A); a switch moves them to
  // the force-directed layout C₃ and back. Without that file the old order (one group, arc length only) stays.
  const AL = window.AREA_LAYOUT;
  // todo B110 (user, 5 November 2026): on this page only the names, without the MSC classes in brackets that the register
  // of the groups (area-layout.js) carries; the full name stays in fullName
  if (AL && AL.GROUPS) AL.GROUPS.forEach((F) => { if (F.fullName == null && F.name) { F.fullName = F.name; F.name = F.name.replace(/\s*\([^)]*\)\s*$/, ""); } });
  const pairsAreas = (() => {
    const w = new Map();
    G.edges.areas.forEach((e) => { const [a, b] = e.from.key < e.to.key ? [e.from, e.to] : [e.to, e.from], k = a.key + "\n" + b.key; const x = w.get(k) || { a, b, w: 0 }; x.w += e.singles.length; w.set(k, x); });
    return [...w.values()];
  })();
  let areaGroups;
  // The layouts are computed exactly as in the sketch (skizzen/area-layouts.js; user, 4 November 2026: "do it just like
  // the sketch"): without the grey points (they are not drawn at all; their edges stay in the data), the start of C
  // from the angles of A as the sketch computes them.
  const allAreas = [...G.units.areas.values()].filter((u) => !u.gray);
  const pairsColoured = pairsAreas.filter((p) => !p.a.gray && !p.b.gray);
  if (AL) {
    G.units.areas.forEach((u) => { u.F = u.gray ? AL.GRAY : AL.groupOf(u.folder.folder); const c = !u.gray && AL.shade(u.folder.folder); if (c) u.color = c; });
    areaGroups = AL.circleSorted(allAreas, pairsColoured);
    areaGroups.forEach((g) => { g.F = g[0].F; });
    slots("areas", areaGroups);
  } else {
    areaGroups = [G.folders.map((f) => G.units.areas.get(f.prefix)).filter(Boolean), grayList("areas")].filter((g) => g.length);
    optimise("areas", areaGroups);
  }
  const folderOrder = areaGroups.flat().filter((u) => !u.gray).map((u) => u.folder);
  // level of classes: one sector per folder in the order of the level of areas, the grey nodes last
  const classGroups = folderOrder.map((f) => {
    const g = [...G.units.classes.values()].filter((u) => u.folder === f).sort(byCode);
    g.folder = f;
    return g;
  }).filter((g) => g.length);
  const grayClasses = grayList("classes");
  if (grayClasses.length) { grayClasses.gray = true; classGroups.push(grayClasses); }
  optimise("classes", classGroups);
  const GROUPS = { areas: areaGroups, classes: classGroups };
  // Layout "Matrix" (todo B103, user, 6 November 2026): order, cells, colours and drawing in shared_scripts/area-matrix.js
  // (shared with the sketch skizzen/area-matrix.html); the matrix stands centred at 0,0 in the coordinates of the map
  const MX = AL && window.AREA_MATRIX ? window.AREA_MATRIX.create(G, AL) : null;

  // ------------------------------------------------------------ drawing
  const svg = document.getElementById("areas");
  const box = svg.parentNode;
  svg.classList.add("area-graph");
  const GEO = {
    areas: { R: 300, r: (n) => 5 + 2.2 * Math.sqrt(n), w: (n) => 1 + 1.25 * Math.sqrt(n), side: 330, pad: 70 },
    classes: { R: 470, r: (n) => 2.5 + 1.15 * Math.sqrt(n), w: (n) => 0.7 + 0.9 * Math.sqrt(n), side: 250, pad: 245 },
  };
  // size of a point (level of areas: switches "point size" and "size by number", as in the sketch; user, 4 November
  // 2026): by the number of concepts and theorems, or the same for all (larger with symbols, which need room)
  const R0 = { areas: GEO.areas.R, classes: GEO.classes.R };
  let sizeMix = null, sizeAnim = 0;
  const radius = (u, level) => {
    const g = GEO[level];
    if (level !== "areas") return g.r(Math.max(1, u.items.length));
    const byNum = g.r(Math.max(1, u.items.length)), same = state.marks === "symbols" ? 20 : 13;
    // sizeMix: running animation of the switch "size by number" (0 = same size, 1 = by number)
    const t = sizeMix != null ? sizeMix : state.bysize ? 1 : 0;
    return state.scale * (same + (byNum - same) * t);
  };
  // more than thirty areas (3 November 2026): the circle of each level grows until neighbouring points no longer
  // overlap (with 13 areas the fixed radii were large enough and stay as they were); again after a change of size
  function growCircles() {
    for (const [level, g] of Object.entries(GEO)) {
      g.R = R0[level];
      const units = GROUPS[level].flat().slice().sort((a, b) => a.angle - b.angle), gap = level === "areas" ? 6 : 1.5;
      units.forEach((u, i) => {
        const v = units[(i + 1) % units.length];
        if (v === u) return;
        let d = Math.abs(v.angle - u.angle);
        if (d > Math.PI) d = 2 * Math.PI - d;
        const need = (radius(u, level) + radius(v, level) + gap) / (2 * Math.sin(d / 2) || 1e-9);
        if (need > g.R) g.R = Math.ceil(need);
      });
    }
  }
  growCircles();
  // the scale of the map: from the circle at the default size of the points (todo B106: the places on the map do not
  // depend on the size of the points, so that the map stands still when it changes)
  const R_MAP = GEO.areas.R;
  // Layout E2 (user, 5 November 2026: the default of this page; C₃ is no longer offered here): cells without gaps,
  // every group with κ ≥ 0.8, computed exactly as E2 of the sketch skizzen/area-layouts.html (shared_scripts/area-cells.js:
  // the same start from the angles of A with a gap of 1.2 between the groups, the same parameters), so that the
  // measures agree. Frame "circle" (default) or "ellipse" (1.7 : 1, as E4 of the sketch). Scaled so that the disk has
  // 1.2 times the radius of the circle A. Computed once per frame (again after a change of the size of the points, which
  // changes only the scale).
  let posE = {};
  const startAngles = (() => {
    const gap = 1.2, total = areaGroups.reduce((s, g) => s + g.length, 0) + gap * areaGroups.length, m = new Map();
    let pos = gap / 2;
    areaGroups.forEach((g) => { g.forEach((u) => { m.set(u, -Math.PI / 2 + (2 * Math.PI * (pos + 0.5)) / total); pos += 1; }); pos += gap; });
    return m;
  })();
  const layoutE = () => {
    const key = state.frame;
    if (!posE[key] && window.AREA_CELLS && AL) {
      const C = window.AREA_CELLS, keep = allAreas.map((u) => u.angle);
      allAreas.forEach((u) => { u.angle = startAngles.get(u); });
      const S = C.forceStart(allAreas, pairsColoured, 150, 700, 0.25, 10);
      allAreas.forEach((u, i) => { u.angle = keep[i]; });
      const idx = new Map(allAreas.map((u, i) => [u, i]));
      const pairs = pairsColoured.map((p) => ({ a: idx.get(p.a), b: idx.get(p.b), w: p.w }));
      const res = C.layout(allAreas.map((u, i) => ({ x: S[i].x, y: S[i].y, group: u.F.key, key: u.key })), pairs,
        Object.assign({ N: 800, lambda: 0.3, lambdaUnit: 0.06, spread: 0.75, compact: 0, sweeps: 800, kappaMin: 0.8 }, key === "ellipse" ? { aspect: 1.7 } : {}));
      const scale = (R_MAP * 1.2) / res.R;
      const pos = new Map(allAreas.map((u, i) => [u, { x: res.positions[i].x * scale, y: res.positions[i].y * scale }]));
      posE[key] = { res, scale, pos, segs: C.groupBorderSegments(res).map((s) => s.map((x) => x * scale)) };
    }
    return posE[key];
  };
  // largest drawn radius of a point in E2 (only the drawing): neighbouring points and the borders of the groups stay
  // free, but never below 40 % of the intended radius (as in the sketch)
  const segDist = (p, [x1, y1, x2, y2]) => { const dx = x2 - x1, dy = y2 - y1, t = Math.max(0, Math.min(1, ((p.x - x1) * dx + (p.y - y1) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(p.x - x1 - t * dx, p.y - y1 - t * dy); };
  function capsE(EL, shapes) {
    const caps = new Map();
    EL.pos.forEach((p, u) => {
      let d = Infinity;
      EL.pos.forEach((q, w) => { if (w !== u) d = Math.min(d, Math.hypot(p.x - q.x, p.y - q.y) / 2); });
      EL.segs.forEach((s) => { d = Math.min(d, segDist(p, s)); });
      if (shapes) d = Math.min(d, shapes.dist(p));
      const full = radius(u, "areas");
      caps.set(u, Math.max(0.4 * full, Math.min(full, d - 2)));
    });
    return caps;
  }
  // functions of the zoom into an area (shared_scripts/area-zoom.js), set at the end
  const hooks = {};
  const tip = document.createElement("div");
  tip.className = "knoten-tip mehrzeilig";
  tip.hidden = true;
  document.body.appendChild(tip);
  // the tooltip stays inside the window: left of or above the mouse where it would run out (7 November 2026)
  const moveTip = (ev) => {
    const w = tip.offsetWidth || 0, h = tip.offsetHeight || 0;
    const x = ev.clientX + 14 + w > innerWidth - 4 ? Math.max(4, ev.clientX - 14 - w) : ev.clientX + 14;
    const y = ev.clientY + 14 + h > innerHeight - 4 ? Math.max(4, ev.clientY - 14 - h) : ev.clientY + 14;
    tip.style.left = x + "px"; tip.style.top = y + "px";
  };
  let hoverTimer = null;
  const layers = {};
  const P = (r, a) => ({ x: r * Math.cos(a), y: r * Math.sin(a) });
  const fmt = (p) => p.x.toFixed(1) + "," + p.y.toFixed(1);

  // a band from a to b: quadratic curve bent towards the centre, wide at a, narrow at b; the two directions between two
  // nodes and the four kinds bend a little apart
  // In focus the bands of a selected point keep the width they have on the screen at the view of the whole map (user,
  // 7 November 2026: "Warum sehe ich keine Pfeile, wenn ich auf den Gebiet-Knoten klicke?"); else they would be huge
  function bandZoom() {
    if (!(hooks.focusFolder && hooks.focusFolder()) || !view) return 1;
    const f = fit(), s0 = Math.max(f.w / (svg.clientWidth || 1), f.h / (svg.clientHeight || 1)), s1 = Math.max(view.w / (svg.clientWidth || 1), view.h / (svg.clientHeight || 1));
    return Math.min(1, s1 / (s0 || 1));
  }
  function band(e, geo) { return "M" + bandPts(e, geo).map(fmt).join("L") + "Z"; }
  // the outline of a band as a closed list of points (left side, then the right side backwards)
  function bandPts(e, geo, end) {
    const a = (hooks.bandEnd && hooks.bandEnd(e.from)) || e.from, b = (hooks.bandEnd && hooks.bandEnd(e.to)) || e.to, k = KIND.get(e.kind).i;
    let p0 = P(geo.R - a.r - 1, a.angle), p2 = P(geo.R - b.r - 1, b.angle);
    const dx = p2.x - p0.x, dy = p2.y - p0.y, len = Math.hypot(dx, dy) || 1;
    const beta = 0.62 - 0.08 * k;
    const off = (state.level === "areas" ? 9 : 5) * (1 + k * 0.6);
    let c = { x: ((p0.x + p2.x) / 2) * beta - (dy / len) * off, y: ((p0.y + p2.y) / 2) * beta + (dx / len) * off };
    // between the circle (A) and the force-directed layout (C): ends at the border of the points, slightly bent
    if (state.level === "areas" && state.mix) {
      const m = state.mix, ddx = b.x - a.x, ddy = b.y - a.y, L = Math.hypot(ddx, ddy) || 1, ux = ddx / L, uy = ddy / L, bend = L * 0.08 + off * 0.4;
      const q0 = { x: a.x + ux * (a.r + 1), y: a.y + uy * (a.r + 1) }, q2 = { x: b.x - ux * (b.r + 1), y: b.y - uy * (b.r + 1) };
      const qc = { x: (q0.x + q2.x) / 2 - uy * bend, y: (q0.y + q2.y) / 2 + ux * bend };
      const lerp = (u, v) => ({ x: u.x + (v.x - u.x) * m, y: u.y + (v.y - u.y) * m });
      p0 = lerp(p0, q0); p2 = lerp(p2, q2); c = lerp(c, qc);
    }
    const w0 = geo.w(strength(e)) * bandZoom(), N = 28, left = [], right = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N, u = 1 - t;
      const x = u * u * p0.x + 2 * u * t * c.x + t * t * p2.x, y = u * u * p0.y + 2 * u * t * c.y + t * t * p2.y;
      let tx = 2 * u * (c.x - p0.x) + 2 * t * (p2.x - c.x), ty = 2 * u * (c.y - p0.y) + 2 * t * (p2.y - c.y);
      const tl = Math.hypot(tx, ty) || 1;
      tx /= tl; ty /= tl;
      const h = Math.max(0.35, w0 * (1 - 0.8 * t)) / 2;
      left.push({ x: x - ty * h, y: y + tx * h });
      right.push({ x: x + ty * h, y: y - tx * h });
      if (end && i === N) Object.assign(end, { x, y, tx, ty, w: w0 });
    }
    return left.concat(right.reverse());
  }

  // The drawing in parts (todo B106, user, 5 November 2026: a check box or slider changes only the elements it concerns,
  // without drawing the whole picture again; the map stands still). placeUnits: radius and place of every point;
  // fillSectors: the regions of the groups, the borders and the grid (layer "sektoren"); drawBands: the bands (layer
  // "kanten"); fillNode: shape, symbol and name inside the group of a point (the group itself stays, with its listeners
  // and classes); drawGroupNames: the names of the groups in a layer of their own at the end of the sectors. draw()
  // builds everything (start, change of layout, address); refresh() renews only the parts named.
  let circleStale = false;
  function placeUnits() {
    const level = state.level, geo = GEO[level], R = geo.R, units = GROUPS[level].flat();
    const EL = level === "areas" && AL && state.mix ? layoutE() : null, C = EL && EL.pos;
    const shapes = EL && (state.organic || state.gap > 0) ? window.AREA_CELLS.organicShapes(EL.res, EL.scale, state.gap / 2, state.organic) : null;
    const caps = EL ? capsE(EL, shapes) : null;
    units.forEach((u) => {
      u.r = radius(u, level);
      if (caps && caps.has(u)) u.r += (caps.get(u) - u.r) * state.mix;
      const p = P(R, u.angle), q = C && C.get(u);
      u.x = q ? p.x + (q.x - p.x) * state.mix : p.x; u.y = q ? p.y + (q.y - p.y) * state.mix : p.y;
    });
    return { EL, shapes };
  }
  // the grid of the cells of the map (switch "show grid"), a single path in the layer of the sectors
  const gridPath = (EL, ps) => el("path", { class: "zell-gitter", d: (ps || window.AREA_CELLS.paths(EL.res, EL.scale)).grid, opacity: state.mix.toFixed(3) });
  function fillSectors(EL, shapes) {
    const level = state.level, R = GEO[level].R, gSectors = layers.gSectors;
    gSectors.innerHTML = "";
    // groups (level of areas): pale arcs on the circle (A), fading into pale areas around the points (C)
    if (level === "areas" && AL) {
      const step = (2 * Math.PI) / GROUPS.areas.total, fadeA = 1 - state.mix;
      // todo B109: between the two layouts every region morphs into its arc (see morphData)
      const M = EL && state.mix > 0 && state.mix < 1 ? morphData(EL, shapes, R) : null;
      if (M) drawMorph(M, gSectors);
      // the names of the groups on the circle (user, 7 November 2026: "Gruppenname im Kreis doch außerhalb des Kreises. Und
      // etwas klein."): in a layer above the bands, on arcs outside the ring of the points and their names, centred over
      // the arc of the group, turned on the lower half so that they read from left to right; in two lines when one does not
      // fit the arc; about 16 px on the screen (times "Font size"), semibold in a dark shade of the colour of the group,
      // no small capitals. No wide stroke behind a text path (the browser draws it letter by letter).
      if (layers.gCircleNames) layers.gCircleNames.remove();
      layers.gCircleNames = null;
      if (GROUP_NAMES_IN_PICTURE && fadeA >= 0.02 && layers.gNodes && layers.gNodes.parentNode === svg) {
        layers.gCircleNames = el("g", { class: "kreis-namen" });
        svg.insertBefore(layers.gCircleNames, layers.gNodes);
      }
      const CN = circleNames(), FSC = CN.FSC, LH = CN.LH;
      GROUPS.areas.forEach((g) => {
        if (!g.F || g.F.gray || fadeA < 0.02) return;
        const a0 = -Math.PI / 2 + (g.from - 0.4) * step, a1 = -Math.PI / 2 + (g.to + 0.4) * step, rIn = R - 26, rOut = R + 24, large = a1 - a0 > Math.PI ? 1 : 0;
        if (!M) {
          const path = el("path", { class: "gruppe-flaeche", d: `M${fmt(P(rIn, a0))}L${fmt(P(rOut, a0))}A${rOut},${rOut} 0 ${large} 1 ${fmt(P(rOut, a1))}L${fmt(P(rIn, a1))}A${rIn},${rIn} 0 ${large} 0 ${fmt(P(rIn, a0))}Z`, fill: g.F.pale, "fill-opacity": (0.16 * fadeA).toFixed(3) }, gSectors);
          groupTip(path, g.F);
        }
        // the name glides from the middle of its region on the map to its place (todo B109): the whole name is moved
        if (!layers.gCircleNames) return;
        const m = (a0 + a1) / 2, low = Math.sin(m) > 0, info = CN.groups.get(g), lines = info.lines, rBase = info.r;
        const width = CN.width;
        // radii of the base lines outside the ring: upper half, the first line outermost (the letters point outwards);
        // lower half, the first line innermost (the letters point inwards, the inner line is higher on the screen)
        const radii = lines.map((_, i) => (low ? rBase + 0.8 * FSC + i * LH : rBase + 0.2 * FSC + (lines.length - 1 - i) * LH));
        const c = P(radii[0], m), q = (M && M.groupCentre.get(g.F.key)) || c, k = state.mix;
        const wrap = el("g", { transform: `translate(${((q.x - c.x) * k).toFixed(1)},${((q.y - c.y) * k).toFixed(1)})` }, layers.gCircleNames);
        lines.forEach((line, i) => {
          const r = radii[i], half = Math.min(Math.PI * 0.9, Math.max((a1 - a0) / 2, (0.65 * width(line)) / r)), id = "kreis-bahn-" + g.F.key + "-" + i;
          const from = P(r, low ? m + half : m - half), to = P(r, low ? m - half : m + half);
          el("path", { id, d: `M${fmt(from)}A${r.toFixed(1)},${r.toFixed(1)} 0 0 ${low ? 0 : 1} ${fmt(to)}`, fill: "none", stroke: "none" }, wrap);
          const t = el("text", { class: "gruppe-name kreis", opacity: fadeA.toFixed(3) }, wrap);
          t.style.fill = darkOf(g.F.color);
          t.style.fontSize = `calc(${FSC.toFixed(2)}px * var(--zf, 1))`;
          el("textPath", { href: "#" + id, startOffset: "50%", "text-anchor": "middle" }, t).textContent = line;
        });
      });
      // E2: the regions of the groups from the cells, with organic borders and gaps as in the sketch (only the drawing)
      if (EL && !M && state.mix > 0.02) {
        const ps = window.AREA_CELLS.paths(EL.res, EL.scale), r = EL.res;
        let hexOutline = null;
        AL.GROUPS.forEach((F) => {
          const g = r.groupKeys.indexOf(F.key);
          if (g < 0) return;
          // opaque land under the pale fill of the group, so that the marine blue sea does not shine through (user,
          // 6 November 2026)
          el("path", { class: "land", d: shapes ? shapes.d[g] : ps.fill.get(g), "fill-rule": "evenodd", fill: "#fbfaf6", "fill-opacity": Math.min(1, state.mix).toFixed(3) }, gSectors);
          // the region of the group as one outline (also with hexagonal borders and no gap), so that a lit group shows only its
          // outer border, not the border of every cell (user, 7 November 2026)
          if (!shapes && !hexOutline) hexOutline = window.AREA_CELLS.organicShapes(EL.res, EL.scale, 0, false);
          const gp = el("path", { class: "gruppe-flaeche karte-gruppe", d: shapes ? shapes.d[g] : hexOutline ? hexOutline.d[g] : ps.fill.get(g), "fill-rule": "evenodd", fill: F.pale, "fill-opacity": (0.16 * state.mix).toFixed(3) }, gSectors);
          // the border of the group always as a thin line in its colour (user, 7 November 2026)
          gp.style.setProperty("--gc", F.color);
          groupTip(gp, F);
        });
        // borders between the areas: organic with "organic borders", cut to the drawn regions of the groups
        let clip = null;
        if (shapes) { const id = "e2-clip"; const cp = el("clipPath", { id }, el("defs", {}, gSectors)); el("path", { d: shapes.d.join(""), "clip-rule": "evenodd" }, cp); clip = `url(#${id})`; }
        el("path", Object.assign({ class: "zell-grenze", d: shapes && shapes.units ? shapes.units : ps.unitBorder, opacity: state.mix.toFixed(3) }, clip ? { "clip-path": clip } : {}), gSectors);
        el("path", { class: "gruppe-rand", d: shapes ? shapes.d.join("") : ps.groupBorder, opacity: state.mix.toFixed(3) }, gSectors);
        // switch "show grid" (user, 5 November 2026): every edge of the cells of the map as a thin line
        if (state.grid) gSectors.appendChild(gridPath(EL, ps));
      }
    }
    // sectors (level of classes): pale wedges in the colour of the folder, the name on an arc outside the names
    if (level === "classes") {
      const step = (2 * Math.PI) / GROUPS.classes.total;
      GROUPS.classes.forEach((g, gi) => {
        const a0 = -Math.PI / 2 + (g.from - 0.35) * step, a1 = -Math.PI / 2 + (g.to + 0.35) * step;
        const rIn = R - 40, rOut = R + 195, large = a1 - a0 > Math.PI ? 1 : 0;
        el("path", { d: `M${fmt(P(rIn, a0))}L${fmt(P(rOut, a0))}A${rOut},${rOut} 0 ${large} 1 ${fmt(P(rOut, a1))}L${fmt(P(rIn, a1))}A${rIn},${rIn} 0 ${large} 0 ${fmt(P(rIn, a0))}Z`, class: "sektor" + (g.gray ? " grau" : ""), fill: g.gray ? "#b9ad9a" : g.folder.color }, gSectors);
        const m = (a0 + a1) / 2, low = Math.sin(m) > 0, rT = rOut + (low ? 26 : 10), half = Math.PI / 2;
        const id = "sektor-" + gi;
        el("path", { id, d: `M${fmt(P(rT, low ? m + half : m - half))}A${rT},${rT} 0 0 ${low ? 0 : 1} ${fmt(P(rT, low ? m - half : m + half))}`, fill: "none", stroke: "none" }, gSectors);
        const t = el("text", { class: "sektor-name" }, gSectors);
        const full = g.gray ? "No folder yet" : g.folder.name, room = Math.max(3, Math.floor(((a1 - a0) * rT) / 9.5));
        el("textPath", { href: "#" + id, startOffset: "50%", "text-anchor": "middle" }, t).textContent = full.length <= room ? full : full.slice(0, room - 1).replace(/[\s,;]+\S*$/, "") + " …";
        el("title", {}, t).textContent = full;
      });
    }
    // the names of the groups (E2) come last, after the names of the points (they avoid them)
    layers.gNames = el("g", { class: "gruppen-namen" }, gSectors);
  }
  // Todo B109 (user, 5 November 2026: "the areas should transform seamlessly into the arc segments"): every region of
  // the map becomes its segment of the circle. The circle A shows one arc per group (radii R - 26 to R + 24, 0.4 slots
  // beyond its first and last area); it is divided into one segment per area at the borders of the slots. The outline of
  // every region (group: the drawn loop with gap and organic borders; area: its smoothed outline) is resampled by arc
  // length to n points, its segment likewise, both with the same orientation, and the starting point is chosen so that
  // the two shapes, each about its centroid, are closest; every frame draws the linear blend (mix 1 = map). Further
  // loops of a region (rare) shrink towards its centroid. Computed once per map, radius, gap and kind of borders.
  let morphCache = null;
  function morphData(EL, shapes, R) {
    const key = [state.frame, R, state.gap, state.organic].join("|");
    if (morphCache && morphCache.EL === EL && morphCache.key === key) return morphCache;
    const C = window.AREA_CELLS, res = EL.res, sc = EL.scale, step = (2 * Math.PI) / GROUPS.areas.total, rIn = R - 26, rOut = R + 24;
    const scaled = (l) => l.map((p) => ({ x: p.x * sc, y: p.y * sc }));
    const mids = (Q) => Q.map((p, i) => { const q = Q[(i + 1) % Q.length]; return { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }; });
    const chaikin = (Q) => { const out = []; Q.forEach((p, i) => { const q = Q[(i + 1) % Q.length]; out.push({ x: 0.75 * p.x + 0.25 * q.x, y: 0.75 * p.y + 0.25 * q.y }, { x: 0.25 * p.x + 0.75 * q.x, y: 0.25 * p.y + 0.75 * q.y }); }); return out; };
    const gLoops = shapes && shapes.pts ? shapes.pts : C.groupLoops(res).map((ls) => ls.map(scaled));
    const uLoops = C.groupLoops({ cells: res.cells, nb: res.nb, group: res.lab, groupKeys: { length: allAreas.length } }).map((ls) => ls.map((l) => (state.organic ? chaikin(mids(scaled(l))) : scaled(l))));
    const resample = (Q, n) => {
      const L = [0];
      Q.forEach((p, i) => { const q = Q[(i + 1) % Q.length]; L.push(L[i] + Math.hypot(q.x - p.x, q.y - p.y)); });
      const out = [];
      for (let k = 0, j = 0; k < n; k++) {
        const t = (k * L[Q.length]) / n;
        while (j < Q.length - 1 && L[j + 1] < t) j++;
        const a = Q[j], b = Q[(j + 1) % Q.length], f = (t - L[j]) / (L[j + 1] - L[j] || 1);
        out.push({ x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f });
      }
      return out;
    };
    const centre = (Q) => {
      let a = 0, x = 0, y = 0;
      Q.forEach((p, i) => { const q = Q[(i + 1) % Q.length], c = p.x * q.y - q.x * p.y; a += c; x += (p.x + q.x) * c; y += (p.y + q.y) * c; });
      return a ? { x: x / (3 * a), y: y / (3 * a) } : Q[0];
    };
    // the segment of the ring between the angles a0 and a1 as a closed loop of points
    const ring = (a0, a1) => {
      const n = Math.max(6, Math.ceil(((a1 - a0) * rOut) / 3)), Q = [];
      for (let i = 0; i <= n; i++) Q.push(P(rOut, a0 + ((a1 - a0) * i) / n));
      for (let i = n; i >= 0; i--) Q.push(P(rIn, a0 + ((a1 - a0) * i) / n));
      return Q;
    };
    const pair = (loops, target, n) => {
      if (!loops || !loops.length) return null;
      const sorted = loops.slice().sort((p, q) => Math.abs(C.polyArea(q)) - Math.abs(C.polyArea(p)));
      const src = resample(sorted[0], n);
      let dst = resample(target, n);
      if (Math.sign(C.polyArea(src)) !== Math.sign(C.polyArea(dst))) dst = dst.reverse();
      const cs = centre(src), cd = centre(dst);
      let best = 0, bestD = Infinity;
      for (let k = 0; k < n; k++) {
        let d = 0;
        for (let i = 0; i < n && d < bestD; i++) { const a = src[i], b = dst[(i + k) % n]; d += (a.x - cs.x - b.x + cd.x) ** 2 + (a.y - cs.y - b.y + cd.y) ** 2; }
        if (d < bestD) { bestD = d; best = k; }
      }
      return { src, dst: src.map((_, i) => dst[(i + best) % n]), cen: cs, cenDst: cd, extra: sorted.slice(1) };
    };
    const groups = [], units = [], groupCentre = new Map();
    GROUPS.areas.forEach((g) => {
      if (!g.F || g.F.gray) return;
      const gi = res.groupKeys.indexOf(g.F.key);
      if (gi < 0) return;
      const o = pair(gLoops[gi], ring(-Math.PI / 2 + (g.from - 0.4) * step, -Math.PI / 2 + (g.to + 0.4) * step), 360);
      if (!o) return;
      o.F = g.F;
      groups.push(o);
      groupCentre.set(g.F.key, o.cen);
      // the segments of the areas: from the borders of their slots; the first and the last reach the ends of the arc
      let pos = g.from;
      g.forEach((u, k) => {
        const end = 2 * ((u.angle + Math.PI / 2) / step) - pos, s0 = k === 0 ? g.from - 0.4 : pos, s1 = k === g.length - 1 ? g.to + 0.4 : end;
        pos = end;
        const i = allAreas.indexOf(u), ou = i >= 0 ? pair(uLoops[i], ring(-Math.PI / 2 + s0 * step, -Math.PI / 2 + s1 * step), 140) : null;
        if (ou) units.push(ou);
      });
    });
    morphCache = { EL, key, groups, units, groupCentre };
    return morphCache;
  }
  function drawMorph(M, gSectors) {
    const m = state.mix;
    const loopsAt = (o) => {
      const c = { x: o.cenDst.x + (o.cen.x - o.cenDst.x) * m, y: o.cenDst.y + (o.cen.y - o.cenDst.y) * m };
      const main = o.src.map((a, i) => { const b = o.dst[i]; return { x: b.x + (a.x - b.x) * m, y: b.y + (a.y - b.y) * m }; });
      return [main].concat(o.extra.map((E) => E.map((p) => ({ x: c.x + (p.x - o.cen.x) * m, y: c.y + (p.y - o.cen.y) * m }))));
    };
    const dOf = (ls) => ls.map((Q) => "M" + Q.map(fmt).join("L") + "Z").join("");
    const gd = M.groups.map((o) => dOf(loopsAt(o)));
    M.groups.forEach((o, i) => {
      el("path", { class: "land", d: gd[i], "fill-rule": "evenodd", fill: "#fbfaf6" }, gSectors);
      groupTip(el("path", { class: "gruppe-flaeche", d: gd[i], "fill-rule": "evenodd", fill: o.F.pale, "fill-opacity": "0.160" }, gSectors), o.F);
    });
    // the borders between the areas, cut to the regions of the groups as on the map; they fade out towards the circle
    const cp = el("clipPath", { id: "morph-clip" }, el("defs", {}, gSectors));
    el("path", { d: gd.join(""), "clip-rule": "evenodd" }, cp);
    el("path", { class: "zell-grenze", d: M.units.map((o) => dOf(loopsAt(o))).join(""), opacity: Math.sqrt(m).toFixed(3), "clip-path": "url(#morph-clip)" }, gSectors);
    el("path", { class: "gruppe-rand", d: gd.join(""), opacity: m.toFixed(3) }, gSectors);
  }
  // switch "show grid" on the map: only the path of the grid is added or removed
  function setGrid() {
    const old = layers.gSectors && layers.gSectors.querySelector(":scope > path.zell-gitter");
    if (old) old.remove();
    const EL = state.level === "areas" && AL && state.mix > 0.02 ? layoutE() : null;
    if (state.grid && EL && layers.gNames) layers.gSectors.insertBefore(gridPath(EL), layers.gNames);
  }
  // The arrow head of a band of a selection (user, 7 November 2026: "Pfeilspitzen … für Bänder"): at the narrow end, at the
  // using area, in the colour of the kind; its width follows the width of the band, at least about 8 px on the screen.
  // Bands shown with "Show edges" and no selection have none.
  function arrowHead(e, geo) {
    const q = {};
    bandPts(e, geo, q);
    let px = 1;
    try { px = Math.max(view.w / svg.clientWidth, view.h / svg.clientHeight) || 1; } catch (err) { px = 1; }
    const W = Math.max(8 * px, 0.75 * q.w), L = 1.15 * W, bx = q.x - q.tx * L, by = q.y - q.ty * L;
    return `M${fmt(q)}L${fmt({ x: bx - q.ty * W / 2, y: by + q.tx * W / 2 })}L${fmt({ x: bx + q.ty * W / 2, y: by - q.tx * W / 2 })}Z`;
  }
  // The bands of the proof tree of a selected theorem (area-zoom.js, drawProofAreas; 7 November 2026): the same band and
  // arrow head as the bands of a selected point, kind "Theorems in proofs", into the group g. list: { from, to, n, tip }
  // with from and to an area (unit) or the mark of an area at the border of the picture ({ x, y, r, angle }); n the number
  // of premise edges. The widest first, the arrow heads above all bands.
  function proofBands(g, list) {
    while (g.firstChild) g.removeChild(g.firstChild);
    if (state.level !== "areas") return;
    const geo = GEO.areas, K = KIND.get("proof"), es = list.map((b) => ({ from: b.from, to: b.to, kind: "proof", singles: { length: b.n }, alt: 0, tip: b.tip })).sort((x, y) => y.singles.length - x.singles.length);
    es.forEach((e) => {
      const p = el("path", { class: "band k-proof kraeftig", d: band(e, geo), fill: K.color }, g);
      p.style.setProperty("--bc", K.color);
      if (e.tip) {
        p.addEventListener("mouseenter", (ev) => { tip.innerHTML = e.tip; tip.hidden = false; moveTip(ev); });
        p.addEventListener("mousemove", moveTip);
        p.addEventListener("mouseleave", () => { tip.hidden = true; });
      }
    });
    es.forEach((e) => el("path", { class: "band-spitze", d: arrowHead(e, geo), fill: K.color }, g));
  }
  // bands, the widest first so that thin ones stay visible on top
  function drawBands() {
    const level = state.level, geo = GEO[level], gEdges = layers.gEdges, drawn = new Set(GROUPS[level].flat());
    gEdges.innerHTML = "";
    G.edges[level].forEach((e) => { e.path = null; });
    [...G.edges[level].values()].filter((e) => shown(e) && drawn.has(e.from) && drawn.has(e.to)).sort((x, y) => strength(y) - strength(x)).forEach((e) => {
      e.path = el("path", { class: "band k-" + e.kind, d: band(e, geo), fill: KIND.get(e.kind).color }, gEdges);
      e.path.style.setProperty("--bc", KIND.get(e.kind).color);
      e.path.addEventListener("mouseenter", (ev) => { tip.textContent = edgeTip(e); tip.hidden = false; moveTip(ev); });
      e.path.addEventListener("mousemove", moveTip);
      e.path.addEventListener("mouseleave", () => { tip.hidden = true; });
      e.path.addEventListener("click", (ev) => { ev.stopPropagation(); if (dragged()) return; selectPair(e.from.key, e.to.key); });
    });
    G.edges[level].forEach((e) => { e.arrow = null; });
    G.edges[level].forEach((e) => {
      if (!e.path || !pointBand(e)) return;
      e.arrow = el("path", { class: "band-spitze", d: arrowHead(e, geo), fill: KIND.get(e.kind).color }, gEdges);
    });
  }
  // A sentence at the bottom of the picture that says what the bands of a selected point show (user, 7 November 2026)
  const bandNote = document.createElement("div");
  bandNote.className = "band-satz";
  bandNote.hidden = true;
  box.appendChild(bandNote);
  const NOTE_IN = { def: "concepts used in its definitions", stmt: "concepts used in its statements", proof: "theorems used in its proofs" };
  const NOTE_OUT = { def: "where its concepts are used in definitions", stmt: "where its concepts are used in statements", proof: "where its theorems are used in proofs" };
  const joinAnd = (a) => (a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]);
  function updateBandNote() {
    const u = state.layout === "e2" && state.selBy === "point" && state.sel ? G.units[state.level].get(state.sel) : null;
    if (!u || (hooks.nodeSelected && hooks.nodeSelected())) { bandNote.hidden = true; return; }
    const out = state.dir === "out", name = esc(u.label);
    if (!state.kinds.size) {
      bandNote.innerHTML = `No kind of edges is chosen – choose a chip above to see the bands ${out ? "out of" : "into"} <b>${name}</b>.`;
      bandNote.hidden = false;
      return;
    }
    const kinds = USED_KINDS.filter((k) => state.kinds.has(k.key)).map((k) => k.key);
    const shownTo = new Set(), hiddenTo = new Set();
    G.edges[state.level].forEach((e) => {
      if (!state.kinds.has(e.kind) || strength(e) <= 0 || (out ? e.from !== u : e.to !== u)) return;
      const other = out ? e.to : e.from;
      if (e.path) shownTo.add(other); else if (strength(e) < state.min[state.level]) hiddenTo.add(other);
    });
    const n = shownTo.size, areas = `${fmtN(n)} area${n === 1 ? "" : "s"}`;
    const what = joinAnd(kinds.map((k) => (out ? NOTE_OUT : NOTE_IN)[k]));
    let text = out ? `${n ? areas : "No area"} build${n === 1 ? "s" : ""} on <b>${name}</b> – bands show ${what}.` : `<b>${name}</b> builds on ${n ? areas : "no other area"} – bands show ${what}.`;
    if ([...hiddenTo].some((x) => !shownTo.has(x))) text += ` <span class="leise">(Bands with fewer than ${fmtN(state.min[state.level])} uses hidden.)</span>`;
    bandNote.innerHTML = text;
    bandNote.hidden = false;
  }
  // the contents of the group of a point: its shape (and symbol) and its name
  function fillNode(u) {
    const level = state.level, g = u.g, folder = u.folder && u.folder.folder;
    while (g.firstChild) g.removeChild(g.firstChild);
    if (level === "areas" && AL && !u.gray && state.marks === "shapes") el("path", { d: AL.shapePath(AL.shapeOf(folder), u.r), class: "form", fill: u.F.color }, g);
    else if (level === "areas" && AL && !u.gray && state.marks === "symbols") {
      el("circle", { r: u.r, class: "form", fill: u.F.color }, g);
      // a text or a drawing (AL.symbolMarkup)
      const gs = el("g", { class: "symbol-mark" }, g);
      gs.innerHTML = AL.symbolMarkup(AL.SYMBOL[folder], u.r, u.F.color);
    } else el("circle", { r: u.r, class: "form", fill: u.color }, g);
    // grey points and points without data: solid border in their colour and a pale inside of it (area-graph.css, --edge)
    if (u.gray || !u.items.length) g.style.setProperty("--edge", level === "areas" && AL && !u.gray && (state.marks === "shapes" || state.marks === "symbols") ? u.F.color : u.color);
    // names point away from the middle: on the circle by the angle, in the force-directed layout by the position
    const la = level === "areas" && state.mix > 0.5 ? Math.atan2(u.y, u.x) : u.angle;
    const deg = (la * 180) / Math.PI, c = Math.cos(la), s = Math.sin(la);
    let t;
    if (level === "areas") {
      // names centred only at the very top and bottom, so that the names of neighbouring points do not run into
      // each other when there are many areas
      const d = u.r + 7, mid = 0.05, anchor = c > mid ? "start" : c < -mid ? "end" : "middle";
      t = el("text", { x: c * d, y: s * d + (Math.abs(c) <= mid ? (s > 0 ? 12 : -4) : 4), "text-anchor": anchor }, g);
      t.textContent = u.label;
    } else {
      const flip = c < 0, d = u.r + 5;
      t = el("text", { x: flip ? -d : d, y: 0, dy: ".35em", "text-anchor": flip ? "end" : "start", transform: `rotate(${flip ? deg + 180 : deg})` }, g);
      t.textContent = u.label.length > 31 ? u.label.slice(0, 30).replace(/[\s,;:]+\S*$/, "") + " …" : u.label;
    }
  }
  // Names of the groups on the circle, outside the ring of the points and their names: the font size in units of the picture
  // is about 16 px on the screen at the view of the circle; for each group the radius beyond the names of its points (their
  // far corner, from their offset, anchor and estimated width) and its lines (two when the name does not fit the arc). The
  // view of the circle (fit) leaves room for them; computed again for the size of the picture.
  // The names of the groups are no longer in the picture, in no layout (user, 7 November 2026: "Gruppennamen kommen jetzt
  // ganz aus der Karte raus und in die Legende", "Gruppennamen auch für Circle und Matrix nur in der Legende"); they stand in
  // the legend at the top left. The code of the names stays for a return.
  const GROUP_NAMES_IN_PICTURE = false;
  function circleNames() {
    const g = GEO.areas, R = g.R, units = GROUPS.areas.flat(), step = (2 * Math.PI) / GROUPS.areas.total;
    // the far corner of the name of a point beyond R (names 15 units at the view, about 0.52 em per letter)
    const ext = (u) => {
      const c = Math.cos(u.angle), sn = Math.sin(u.angle), r = radius(u, "areas"), d = r + 7, mid = 0.05, w = (u.label || "").length * labelFs * 0.52;
      const x = R * c + c * d + (c > mid ? w : c < -mid ? -w : 0), y = R * sn + sn * d + (Math.abs(c) <= mid ? (sn > 0 ? 14 : -16) : 0);
      return Math.max(r, Math.hypot(x, y) - R, Math.hypot(R * c + c * d, R * sn + sn * d + (sn > 0 ? 8 : -8)) - R);
    };
    const cw = svg.clientWidth || 1280, ch = svg.clientHeight || 626, fs = 16;
    let FSC = 27, out = null, labelFs = 11 * 2.3;
    for (let it = 0; it < 4; it++) {
      const LH = 1.15 * FSC, groups = new Map(), width = (t) => t.length * FSC * 0.56;
      let rMax = R, xMax = 0, yMax = 0;
      GROUPS.areas.forEach((gr) => {
        if (!gr.F || gr.F.gray) return;
        const e = Math.max(0, ...gr.map(ext)), r = R + e + 0.35 * FSC, a = ((gr.to - gr.from) + 0.8) * step;
        let lines = [gr.F.name];
        if (width(gr.F.name) > a * (r + FSC)) {
          const w = gr.F.name.split(" ");
          let best = 1, bestD = Infinity;
          for (let i = 1; i < w.length; i++) { const dd = Math.abs(width(w.slice(0, i).join(" ")) - width(w.slice(i).join(" "))); if (dd < bestD) { bestD = dd; best = i; } }
          if (w.length > 1) lines = [w.slice(0, best).join(" "), w.slice(best).join(" ")];
        }
        groups.set(gr, { r, lines });
        const ro = r + FSC + (lines.length - 1) * LH + 0.4 * FSC, m = -Math.PI / 2 + ((gr.from + gr.to) / 2) * step;
        rMax = Math.max(rMax, ro);
        // the extent of the name in x and y (its arc, about as long as the name), so that the view grows only where needed
        const half = Math.min(Math.PI, (0.55 * Math.max(...lines.map(width))) / ro);
        for (let k = -4; k <= 4; k++) { const a = m + (k / 4) * half; xMax = Math.max(xMax, Math.abs(ro * Math.cos(a))); yMax = Math.max(yMax, Math.abs(ro * Math.sin(a))); }
      });
      out = { FSC, LH, groups, width, rMax, xMax, yMax };
      // the scale of the view of the circle with this room, and the font size that gives 16 px on the screen
      const hw = Math.max(R + g.side, xMax + 12), hh = Math.max(R + g.pad, yMax + 12), sc = Math.max((2 * hw) / cw, (2 * hh) / ch);
      FSC = fs * sc; labelFs = 11 * sc * (state.fontSize || 1);
    }
    return out;
  }
  // a point selected with its bands into it or out of it; without a kind of edges chosen a short note says so
  function pointSelect(u, dir, ev) {
    select(u.key, "point", dir);
    if (hooks.revealArea && u.folder) hooks.revealArea(u.folder.folder);
    if (!state.kinds.size) {
      tip.innerHTML = `<b>${esc(u.label)}</b><br><small>No kind of edges is chosen. Choose one of the chips of the edges above to see the bands ${dir === "out" ? "out of" : "into"} this area.</small>`;
      tip.hidden = false;
      if (ev) moveTip(ev);
    }
  }
  // ------------------------------------------------------------ legend of the groups (user, 7 November 2026)
  // At the top left of the picture in every layout (in the matrix at the top right, beside the names of the rows): one row
  // per group with its colour and name, opened by ▸ to its areas (symbol and name). Hovering a group lights its outline,
  // an area its outline with the tooltip of its region; a click on an area selects it as a click on its region, a double
  // click opens it (map). Closed by default; the open groups are kept in the browser.
  const legend = document.createElement("div");
  legend.className = "legende-gruppen schwebe-karte";
  box.appendChild(legend);
  const LG_KEY = "areas-legend-open";
  let lgOpen = (() => { try { return new Set(JSON.parse(localStorage.getItem(LG_KEY) || "[]")); } catch (e) { return new Set(); } })();
  function drawLegend() {
    if (!AL) { legend.hidden = true; return; }
    const groups = GROUPS.areas.filter((g) => g.F && !g.F.gray);
    const sym = (u) => { const f = u.folder.folder, c = u.F.color; return `<svg class="lg-sym" viewBox="-11 -11 22 22"><circle r="10" fill="${c}"/>${AL.symbolMarkup(AL.SYMBOL[f], 10, c)}</svg>`; };
    // three levels (user, 7 November 2026: "Teilgebiete auch noch in die Legende // Hier Knöpfe für alles auf-/zuklappen"):
    // group ▸ area ▸ class (sub-area: the title of its MSC class, a small field in its shade)
    const tri = (open) => `<svg width="14" height="14" viewBox="0 0 14 14"><path d="${open ? "M1.5 4H12.5L7 11.5Z" : "M4 1.5V12.5L11.5 7Z"}" fill="currentColor"/></svg>`;
    const classes = (u) => (hooks.classesOf ? hooks.classesOf(u.folder.folder) : []);
    legend.innerHTML = `<div class="lg-kopf"><button data-lg="expand" title="Open all groups and areas">Expand all</button><button data-lg="collapse" title="Close all groups and areas">Collapse all</button></div>` +
      groups.map((g) => `<div class="lg-gruppe" data-group="${g.F.key}"><button class="lg-auf" title="${lgOpen.has(g.F.key) ? "Hide" : "Show"} the areas of the group">${tri(lgOpen.has(g.F.key))}</button><i style="background:${g.F.color}"></i><span>${esc(g.F.name)}</span></div>` +
      `<div class="lg-gebiete"${lgOpen.has(g.F.key) ? "" : " hidden"}>${g.filter((u) => u.folder).map((u) => {
        const cl = classes(u), k = "a:" + u.folder.folder, open = lgOpen.has(k);
        return `<div class="lg-gebiet" data-unit="${u.key}">${cl.length ? `<button class="lg-auf lg-auf-gebiet" data-area="${u.folder.folder}" title="${open ? "Hide" : "Show"} the subareas">${tri(open)}</button>` : `<span class="lg-leer"></span>`}${sym(u)}<span>${esc(u.label)}</span></div>` +
          (cl.length ? `<div class="lg-klassen"${open ? "" : " hidden"}>${cl.map((c, ci) => `<div class="lg-klasse" data-folder="${u.folder.folder}" data-ci="${ci}"><i style="background:${c.fill}"></i><span>${esc(c.title)}</span></div>`).join("")}</div>` : "");
      }).join("")}</div>`).join("");
  }
  const unitOfRow = (x) => x && G.units.areas.get(x.dataset.unit);
  const lightGroup = (key, on) => { svg.querySelectorAll(`.gruppe-flaeche[data-group="${key}"]`).forEach((p) => p.classList.toggle("zeige", on)); groupOutlines(); };
  // The lit outline of a group (hover, selection) is drawn again over the areas, since the region of the group lies under
  // the regions of its areas, which covered the inner half of its stroke (user, 7 November 2026: "Gruppengrenze muss dicker
  // sein, so dick wie Gebietsgrenze"); the same widths as the lit outline of an area
  function groupOutlines() {
    const old = svg.querySelector("g.gruppen-umrisse");
    if (old) old.remove();
    const lit = [...svg.querySelectorAll(".gruppe-flaeche.karte-gruppe.zeige, .gruppe-flaeche.karte-gruppe.gewaehlt")];
    if (!lit.length || !layers.gEdges || layers.gEdges.parentNode !== svg) return;
    const g = el("g", { class: "gruppen-umrisse" });
    svg.insertBefore(g, layers.gEdges);
    lit.forEach((p) => {
      const c = el("path", { d: p.getAttribute("d"), "fill-rule": "evenodd", class: "gruppe-umriss" + (p.classList.contains("gewaehlt") ? " gewaehlt" : " zeige") }, g);
      c.style.setProperty("--gc", p.style.getPropertyValue("--gc"));
    });
  }
  legend.addEventListener("mouseover", (ev) => {
    const kl = ev.target.closest(".lg-klasse");
    if (kl) { if (hooks.showClass) hooks.showClass(kl.dataset.folder, +kl.dataset.ci, true); return; }
    const a = ev.target.closest(".lg-gebiet"), gr = ev.target.closest(".lg-gruppe");
    if (a) { const u = unitOfRow(a); if (!u) return; if (hooks.showRegion) hooks.showRegion(u, true); tip.innerHTML = areaTip(u); tip.hidden = false; moveTip(ev); }
    else if (gr) lightGroup(gr.dataset.group, true);
  });
  legend.addEventListener("mousemove", (ev) => { if (!tip.hidden) moveTip(ev); });
  legend.addEventListener("mouseout", (ev) => {
    const kl = ev.target.closest(".lg-klasse");
    if (kl && !kl.contains(ev.relatedTarget)) { if (hooks.showClass) hooks.showClass(kl.dataset.folder, +kl.dataset.ci, false); }
    const a = ev.target.closest(".lg-gebiet"), gr = ev.target.closest(".lg-gruppe");
    if (a && !a.contains(ev.relatedTarget)) { const u = unitOfRow(a); if (u && hooks.showRegion) hooks.showRegion(u, false); tip.hidden = true; }
    if (gr && !gr.contains(ev.relatedTarget)) lightGroup(gr.dataset.group, false);
  });
  const saveOpen = () => { try { localStorage.setItem(LG_KEY, JSON.stringify([...lgOpen])); } catch (e) { /* storage blocked */ } };
  // The selection and the legend (user, 7 November 2026: "Klick auf Gebiet in Karte highlighted auch Eintrag in Legende. Wenn
  // nicht sichtbar: aufklappen. Umgekehrt: Klick auf Gruppe oder Gebiet in Legende highlighted es auch dort (= fett)."): the
  // entry of the selected area is bold (its group opens), the entry of a selected group too; a selected group keeps its outer
  // outline lit (a group selection only marks; it shows no bands)
  // The legend derived from the state after every change of selection or focus (user, 7 November 2026: "Klick und Markierung
  // in der Karte kommen nicht immer in der Legende an"): the selected group, area or subarea bold, the area in focus bold, the
  // subarea or area of a selected entity in italics with a dot (weaker than a direct selection); their ancestors open; the
  // first highlighted entry scrolled into the visible part of the legend. Clearing takes the highlights back.
  function syncLegend() {
    if (!legend.childElementCount) return;
    const unitOf = (folder) => [...G.units.areas.values()].find((x) => x.folder && x.folder.folder === folder);
    const u = state.sel && G.units.areas.get(state.sel);
    const ff = hooks.focusFolder && hooks.focusFolder(), fu = ff ? unitOf(ff) : null;
    const sc = hooks.selectedClass ? hooks.selectedClass() : null;
    const se = hooks.selectedEntity ? hooks.selectedEntity() : null, eu = se ? unitOf(se.folder) : null;
    // ancestors to open
    const need = [];
    [u, fu, eu, sc ? unitOf(sc.folder) : null].forEach((x) => { if (x && x.F) need.push(x.F.key); });
    if (fu) need.push("a:" + ff);
    if (sc) need.push("a:" + sc.folder);
    if (se && se.ci != null) need.push("a:" + se.folder);
    if (need.some((k) => !lgOpen.has(k))) { need.forEach((k) => lgOpen.add(k)); saveOpen(); drawLegend(); }
    legend.querySelectorAll(".lg-gebiet").forEach((x) => {
      x.classList.toggle("gewaehlt", !!u && x.dataset.unit === u.key);
      x.classList.toggle("fokus", !!fu && x.dataset.unit === fu.key);
      x.classList.toggle("verwandt", !!eu && (se.ci == null) && x.dataset.unit === eu.key);
    });
    legend.querySelectorAll(".lg-klasse").forEach((x) => {
      x.classList.toggle("gewaehlt", !!sc && x.dataset.folder === sc.folder && +x.dataset.ci === sc.ci);
      x.classList.toggle("verwandt", !!se && se.ci != null && x.dataset.folder === se.folder && +x.dataset.ci === se.ci);
    });
    legend.querySelectorAll(".lg-gruppe").forEach((x) => x.classList.toggle("gewaehlt", x.dataset.group === state.selGroup));
    svg.querySelectorAll(".gruppe-flaeche").forEach((p) => p.classList.toggle("gewaehlt", !!state.selGroup && p.dataset.group === state.selGroup));
    groupOutlines();
    // the first highlighted entry into view (only the legend scrolls)
    const first = legend.querySelector(".lg-klasse.gewaehlt, .lg-gebiet.gewaehlt, .lg-klasse.verwandt, .lg-gebiet.verwandt, .lg-gebiet.fokus, .lg-gruppe.gewaehlt");
    if (first) {
      const lr = legend.getBoundingClientRect(), fr = first.getBoundingClientRect();
      if (fr.top < lr.top + 4) legend.scrollTop -= lr.top + 4 - fr.top + 30;
      else if (fr.bottom > lr.bottom - 4) legend.scrollTop += fr.bottom - (lr.bottom - 4) + 30;
    }
  }
  legend.addEventListener("click", (ev) => {
    ev.stopPropagation();
    // expand or collapse all
    const all = ev.target.closest("button[data-lg]");
    if (all) {
      if (all.dataset.lg === "expand") GROUPS.areas.forEach((g) => { if (!g.F || g.F.gray) return; lgOpen.add(g.F.key); g.forEach((u) => { if (u.folder) lgOpen.add("a:" + u.folder.folder); }); });
      else lgOpen.clear();
      saveOpen(); drawLegend(); syncLegend();
      return;
    }
    // the triangle of an area opens and closes its sub-areas
    const ta = ev.target.closest(".lg-auf-gebiet");
    if (ta) { const k = "a:" + ta.dataset.area; if (lgOpen.has(k)) lgOpen.delete(k); else lgOpen.add(k); saveOpen(); drawLegend(); syncLegend(); return; }
    // a sub-area: as a click on its region (the area not in focus: as a click on the area)
    const kl = ev.target.closest(".lg-klasse");
    if (kl) { if (hooks.clickClass) hooks.clickClass(kl.dataset.folder, +kl.dataset.ci); return; }
    // the triangle opens and closes a group; a click on the row of a group selects the group
    const tri = ev.target.closest(".lg-auf"), gr = ev.target.closest(".lg-gruppe");
    if (tri && gr) {
      const k = gr.dataset.group;
      if (lgOpen.has(k)) lgOpen.delete(k); else lgOpen.add(k);
      saveOpen();
      drawLegend();
      syncLegend();
      return;
    }
    if (gr) {
      const k = gr.dataset.group;
      if (state.sel || state.pair) clear();
      state.selGroup = state.selGroup === k ? null : k;
      syncLegend();
      if (state.selGroup && state.layout === "e2" && hooks.revealGroup) hooks.revealGroup(k);
      return;
    }
    const a = ev.target.closest(".lg-gebiet");
    if (a) { const u = unitOfRow(a); if (u) { select(u.key, "legend"); if (state.layout === "e2" && u.folder && hooks.panToArea) hooks.panToArea(u.folder.folder); } }
  });
  legend.addEventListener("dblclick", (ev) => {
    ev.stopPropagation();
    const kl = ev.target.closest(".lg-klasse");
    if (kl) { if (hooks.dblClass) hooks.dblClass(kl.dataset.folder, +kl.dataset.ci); return; }
    const a = ev.target.closest(".lg-gebiet"), u = unitOfRow(a);
    // a double click on an area works as on its region: focus (zoom to the size aimed at, or a pan), also from another focus;
    // the pan of the click before is replaced by the change of focus
    if (u && hooks.openArea && state.layout === "e2") { tip.hidden = true; hooks.openArea(u); return; }
    // a double click on a group: the view shows the whole group (90 % of the free picture), without focus
    const gr = ev.target.closest(".lg-gruppe");
    // (the two clicks before switched its selection on and off; it stays selected)
    if (gr && !ev.target.closest(".lg-auf") && state.layout === "e2" && hooks.fitGroup) { state.selGroup = gr.dataset.group; syncLegend(); hooks.fitGroup(gr.dataset.group); }
  });
  ["pointerdown", "wheel"].forEach((t) => legend.addEventListener(t, (ev) => ev.stopPropagation()));
  // the background: a class on the box of the picture (bg-white, bg-black; blue without a class)
  function setBg(bg) {
    state.bg = bg;
    box.classList.toggle("bg-white", bg === "white");
    box.classList.toggle("bg-black", bg === "black");
  }
  function drawGroupNames(EL) {
    if (!layers.gNames) return;
    layers.gNames.innerHTML = "";
    if (!GROUP_NAMES_IN_PICTURE) return;
    if (EL && state.mix > 0.02) groupNames(EL, layers.gNames);
  }

  function draw() {
    const level = state.level;
    if (circleStale) { growCircles(); circleStale = false; }
    svg.innerHTML = "";
    svg.classList.toggle("klassen", level === "classes");
    const gSectors = el("g", { class: "sektoren" }, svg), gEdges = el("g", { class: "kanten" }, svg), gNodes = el("g", { class: "knoten-alle" }, svg);
    Object.assign(layers, { gSectors, gEdges, gNodes });
    const units = GROUPS[level].flat();
    const { EL, shapes } = placeUnits();
    fillSectors(EL, shapes);
    drawBands();
    // nodes and names
    units.forEach((u) => {
      const g = el("g", { class: "knoten" + (u.gray ? " grau" : "") + (u.items.length ? "" : " leer"), "data-key": u.key, transform: `translate(${u.x.toFixed(1)},${u.y.toFixed(1)})` }, gNodes);
      u.g = g;
      fillNode(u);
      // On the map (step S2, user, 7 November 2026) the point is treated as its region: the outline of the area is lit and
      // the tooltip names group, area, MSC classes and numbers; nothing is darkened. In Circle and Matrix as before (the
      // delayed highlight after 0.5 s).
      // the map with or without an area in focus (one continuous map since 7 November 2026)
      const onMap = () => state.layout === "e2";
      g.addEventListener("mouseenter", (ev) => {
        if (onMap()) { tip.innerHTML = areaTip(u); if (hooks.showRegion) hooks.showRegion(u, true); }
        else { tip.textContent = unitTip(u); clearTimeout(hoverTimer); hoverTimer = setTimeout(() => hover(u), 500); }
        tip.hidden = false; moveTip(ev);
      });
      g.addEventListener("mousemove", moveTip);
      g.addEventListener("mouseleave", () => { tip.hidden = true; clearTimeout(hoverTimer); hover(null); if (hooks.showRegion) hooks.showRegion(u, false); });
      // a click stops the pending highlight of the hover, which would otherwise light the point again after Escape; on the
      // map a click selects the area (S3), a double click opens it
      g.addEventListener("click", (ev) => { ev.stopPropagation(); clearTimeout(hoverTimer); if (dragged()) return; if (onMap()) pointSelect(u, "in", ev); else select(state.sel === u.key ? null : u.key); });
      // right click on the point on the map: the bands out of it (S4); the menu of the browser is suppressed there
      g.addEventListener("contextmenu", (ev) => { if (!onMap()) return; ev.preventDefault(); ev.stopPropagation(); if (dragged()) return; pointSelect(u, "out", ev); });
      g.addEventListener("dblclick", (ev) => { ev.stopPropagation(); if (dragged() || !onMap() || !hooks.openArea) return; tip.hidden = true; hooks.openArea(u); });
    });
    drawGroupNames(EL);
    drawMatrix();
    view = layoutView ? layoutView.at() : view && hooks.keepView && hooks.keepView() ? view : fit();
    applyView();
    mark();
    if (hooks.afterDraw) hooks.afterDraw();
  }
  // Only the parts named (todo B106): sectors (regions, borders, grid; with "organic | hexagonal" and gap), points
  // (radii, symbols and names of the points, the ends of the bands, the names of the groups; the places stay on the map),
  // bands (the set of bands: kinds and threshold), circle (the circle of layout A grows or shrinks with the size of the
  // points: the points and the arcs are moved, the view keeps its framing). Zoom, pan and selection stay; the zoom
  // (area-zoom.js) renews its own layers in the hook afterRefresh.
  function refresh(parts) {
    if (animating) { if (parts.circle) circleStale = true; return; } // the running change of layout draws every frame anyway
    const level = state.level, geo = GEO[level], f0 = fit();
    if (parts.circle) { growCircles(); circleStale = false; }
    let EL = null;
    if (parts.points || parts.sectors) {
      const r = placeUnits();
      EL = r.EL;
      if (parts.sectors) fillSectors(r.EL, r.shapes);
      if (parts.points) GROUPS[level].flat().forEach((u) => { if (!u.g) return; u.g.setAttribute("transform", `translate(${u.x.toFixed(1)},${u.y.toFixed(1)})`); fillNode(u); });
    }
    if (parts.bands) { drawBands(); paintMatrix(); }
    else if (parts.points) G.edges[level].forEach((e) => { if (e.path) e.path.setAttribute("d", band(e, geo)); if (e.arrow) e.arrow.setAttribute("d", arrowHead(e, geo)); });
    if (parts.points || parts.sectors) drawGroupNames(EL);
    if (parts.circle) {
      // the same framing of the larger or smaller circle: the view scaled about the centre of the picture
      const f1 = fit(), k = f1.w / f0.w;
      if (Math.abs(k - 1) > 1e-9) view = { x: view.x * k, y: view.y * k, w: view.w * k, h: view.h * k };
    }
    applyView();
    if (hooks.afterRefresh) hooks.afterRefresh(parts);
    update();
  }

  // ------------------------------------------------------------ names of the groups on the map (E2)
  // User, 5 November 2026: a group whose region touches the border of the map (the ellipse of the cells) has its name
  // outside the map, on an arc parallel to the border (a text path on a slightly larger concentric ellipse), centred
  // over its stretch of the border; small capitals, slightly spaced, in a dark shade of the colour of the group; always
  // readable from left to right (on the lower half the path runs the other way and lies further out). A group inside
  // has its name in its region along its main axis, slightly bent, pale and behind the points, if it fits (wholly in the
  // region, over no name of an area and at most two points); otherwise a thin line leads from inside the region to the
  // border and the name stands outside there. Names outside do not overlap: blocks along the border, overlapping blocks
  // merged and centred on their wishes.
  const TAU = 2 * Math.PI;
  const darkOf = (c) => {
    const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(c);
    if (!m) return "#4b3f33";
    const [r, g, b] = m.slice(1).map((h) => parseInt(h, 16) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    let h = 0, sat = 0;
    if (d) { sat = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; }
    return `hsl(${Math.round(h)},${Math.round(Math.min(60, 100 * sat))}%,26%)`;
  };
  let groupLabelInfo = [];
  function groupNames(EL, layer) {
    // sizes of the names outside and inside (user, 6 November 2026: larger, until then 17 and 19); the places are computed
    // for these sizes, the slider "Font size" only stretches each name from its centre (CSS variable --gnf)
    const r = EL.res, sc = EL.scale, asp = r.aspect || 1, FS = 30, FI = 32, op = state.mix.toFixed(3);
    // the border of the map: ellipse of the cells (distance x²/aspect + y²·aspect = R², in cell units)
    const ea = r.R * Math.sqrt(asp) * sc, eb = (r.R / Math.sqrt(asp)) * sc;
    const ray = (t, extra) => { const a = ea + extra, b = eb + extra, d = (a * b) / Math.hypot(b * Math.cos(t), a * Math.sin(t)); return { x: d * Math.cos(t), y: d * Math.sin(t), d }; };
    const nodeBoxes = [], nameBoxes = [];
    GROUPS.areas.flat().forEach((u) => {
      if (!u.g) return;
      nodeBoxes.push({ x0: u.x - u.r, x1: u.x + u.r, y0: u.y - u.r, y1: u.y + u.r });
      const t = u.g.querySelector("text:not(.symbol)");
      if (t) { const b = t.getBBox(); nameBoxes.push({ x0: u.x + b.x, x1: u.x + b.x + b.width, y0: u.y + b.y, y1: u.y + b.y + b.height }); }
    });
    const hit = (a, b) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
    const outside = [];
    groupLabelInfo = [];
    AL.GROUPS.forEach((F) => {
      const g = r.groupKeys.indexOf(F.key);
      if (g < 0) return;
      const idx = r.cells.map((c, i) => i).filter((i) => r.group[i] === g);
      const pts = idx.map((i) => ({ x: r.cells[i].x * sc, y: r.cells[i].y * sc }));
      const cx = pts.reduce((t, p) => t + p.x, 0) / pts.length, cy = pts.reduce((t, p) => t + p.y, 0) / pts.length;
      const info = { key: F.key, name: F.name, cx, cy, cells: pts };
      groupLabelInfo.push(info);
      // stretches of the border: the border cells of the group by angle, in clusters; the largest one
      const border = idx.filter((i) => r.nb[i].some((d) => d < 0)).map((i) => Math.atan2(r.cells[i].y, r.cells[i].x)).sort((a, b) => a - b);
      if (border.length) {
        let cut = 0, gmax = -1;
        border.forEach((a, i) => { const nx = border[(i + 1) % border.length], gp = (((nx - a) % TAU) + TAU) % TAU || TAU; if (gp > gmax) { gmax = gp; cut = (i + 1) % border.length; } });
        const seq = border.slice(cut).concat(border.slice(0, cut)), runs = [[seq[0]]];
        for (let i = 1; i < seq.length; i++) { const gp = (((seq[i] - seq[i - 1]) % TAU) + TAU) % TAU; if (gp > 0.3) runs.push([seq[i]]); else runs[runs.length - 1].push(seq[i]); }
        const run = runs.sort((a, b) => b.length - a.length)[0], a0 = run[0];
        const span = (((run[run.length - 1] - a0) % TAU) + TAU) % TAU;
        outside.push({ F, info, want: a0 + span / 2, kind: "outer" });
        return;
      }
      // inside: along the main axis (principal component of the cells), slightly bent
      let sxx = 0, syy = 0, sxy = 0;
      pts.forEach((p) => { sxx += (p.x - cx) ** 2; syy += (p.y - cy) ** 2; sxy += (p.x - cx) * (p.y - cy); });
      let ang = 0.5 * Math.atan2(2 * sxy, sxx - syy);
      if (Math.cos(ang) < 0) ang += Math.PI;
      if (ang > Math.PI) ang -= TAU;
      if (Math.abs(ang) > Math.PI / 3) ang = 0; // nearly upright regions: the name stays horizontal
      const ux = Math.cos(ang), uy = Math.sin(ang), proj = pts.map((p) => (p.x - cx) * ux + (p.y - cy) * uy), across = pts.map((p) => -(p.x - cx) * uy + (p.y - cy) * ux);
      const len = Math.max(...proj) - Math.min(...proj) + sc, wid = Math.max(...across) - Math.min(...across) + sc;
      const tw = F.name.length * FI * 0.62, half = tw / 2 + 6, bend = 0.06 * tw;
      const id = "gruppe-bahn-" + g, p0 = { x: cx - ux * half, y: cy - uy * half }, p1 = { x: cx + ux * half, y: cy + uy * half };
      const box = { x0: Math.min(p0.x, p1.x) - FI * 0.6, x1: Math.max(p0.x, p1.x) + FI * 0.6, y0: Math.min(p0.y, p1.y) - FI * 0.9, y1: Math.max(p0.y, p1.y) + FI * 0.5 };
      const inRegion = [p0, p1, { x: cx, y: cy }].every((q) => pts.some((p) => Math.hypot(p.x - q.x, p.y - q.y) < sc * 0.75));
      const fits = tw <= 0.9 * len && wid >= 1.6 * FI && inRegion && !nameBoxes.some((b) => hit(b, box)) && nodeBoxes.filter((b) => hit(b, box)).length <= 2;
      if (fits) {
        el("path", { id, d: `M${p0.x.toFixed(1)},${p0.y.toFixed(1)}Q${(cx + uy * bend).toFixed(1)},${(cy - ux * bend).toFixed(1)} ${p1.x.toFixed(1)},${p1.y.toFixed(1)}`, fill: "none", stroke: "none" }, layer);
        const t = el("text", { class: "gruppe-name innen", opacity: op }, layer);
        t.style.fill = darkOf(F.color);
        el("textPath", { href: "#" + id, startOffset: "50%", "text-anchor": "middle" }, t).textContent = F.name;
        Object.assign(info, { kind: "inner", x: cx, y: cy });
        return;
      }
      // a thin line to the nearest stretch of the border, the name outside there
      let best = Infinity, tb = 0;
      for (let k = 0; k < 360; k++) { const t = (k * TAU) / 360, q = ray(t, 0), d = Math.hypot(q.x - cx, q.y - cy); if (d < best) { best = d; tb = t; } }
      outside.push({ F, info, want: tb, kind: "leader", from: { x: cx, y: cy } });
    });
    // names outside: room along the label ellipse, blocks merged where they overlap (as the marks of the zoom)
    const OFF = 16, halfOf = (o) => ((o.F.name.length * FS * 0.62) / 2 + 14) / ray(o.want, OFF).d;
    const list = outside.sort((a, b) => a.want - b.want);
    if (list.length) {
      let cut = 0, gmax = -1;
      list.forEach((o, i) => { const nx = list[(i + 1) % list.length], gp = list.length === 1 ? TAU : (((nx.want - o.want) % TAU) + TAU) % TAU; if (gp > gmax) { gmax = gp; cut = (i + 1) % list.length; } });
      const seq = list.slice(cut).concat(list.slice(0, cut)), want = [];
      let prev = null;
      seq.forEach((o) => { let w = o.want; if (prev != null) while (w < prev) w += TAU; want.push(w); prev = w; });
      const width = seq.map((o) => 2 * halfOf(o)), blocks = [];
      const place = (bk) => { let off = 0, sum = 0; bk.items.forEach((j) => { sum += want[j] - (off + width[j] / 2); off += width[j]; }); bk.start = sum / bk.items.length; };
      seq.forEach((o, i) => {
        let blk = { items: [i], width: width[i] };
        place(blk);
        while (blocks.length && blocks[blocks.length - 1].start + blocks[blocks.length - 1].width > blk.start) { const pb = blocks.pop(); blk = { items: pb.items.concat(blk.items), width: pb.width + blk.width }; place(blk); }
        blocks.push(blk);
      });
      blocks.forEach((bk) => { let off = bk.start; bk.items.forEach((j) => { seq[j].a = off + width[j] / 2; off += width[j]; }); });
    }
    list.forEach((o, k) => {
      const low = Math.sin(o.a) > 0, extra = OFF + (low ? FS * 0.75 : 0), dl = halfOf(o) * 1.4, pts = [];
      for (let j = 0; j <= 24; j++) { const t = low ? o.a + dl - (2 * dl * j) / 24 : o.a - dl + (2 * dl * j) / 24, q = ray(t, extra); pts.push(q.x.toFixed(1) + "," + q.y.toFixed(1)); }
      const id = "gruppe-rand-bahn-" + k;
      el("path", { id, d: "M" + pts.join("L"), fill: "none", stroke: "none" }, layer);
      const t = el("text", { class: "gruppe-name aussen", opacity: op }, layer);
        t.style.fill = darkOf(o.F.color);
      el("textPath", { href: "#" + id, startOffset: "50%", "text-anchor": "middle" }, t).textContent = o.F.name;
      const at = ray(o.a, OFF);
      Object.assign(o.info, { kind: o.kind, x: at.x, y: at.y, a: o.a, want: o.want, from: o.from });
      if (o.kind === "leader") { const q = ray(o.a, 4); el("path", { class: "gruppe-linie", d: `M${o.from.x.toFixed(1)},${o.from.y.toFixed(1)}L${q.x.toFixed(1)},${q.y.toFixed(1)}`, stroke: darkOf(o.F.color), opacity: op }, layer); }
    });
  }

  // ------------------------------------------------------------ view box, pan and zoom (as in the circle graphs)
  let view = null;
  // mix: the frame for this share of the map (default: the current one). Todo B109: between the circle and the map the
  // frame is interpolated, so that it does not change at once at the beginning or at the end of the change of layout
  // (the cause of the jump at the end: the map is wider than the circle, and in a window narrower than about 1.7 : 1 the
  // whole picture was scaled at once when mix reached 0)
  const fit = (mix) => {
    if (mix == null && state.layout === "matrix" && MX && !matrixAnim) return matrixBox();
    if (mix == null) mix = state.mix;
    // large points (slider "point size" up to 10; user, 6 November 2026): the circle keeps room for the part of their
    // radius beyond the default size; the frame of the map starts from the circle at the default size (R_MAP), so that
    // it does not depend on the size of the points (B106)
    const g = GEO[state.level], R = g.R, big = state.level === "areas" && state.scale > 1 ? Math.max(0, ...GROUPS.areas.flat().map((u) => radius(u, "areas"))) * (1 - 1 / state.scale) : 0;
    let b = { x: -R - g.side - big, y: -R - g.pad - big, w: 2 * (R + g.side + big), h: 2 * (R + g.pad + big) };
    // room for the names of the groups outside the ring (only the circle; the map keeps its frame)
    if (GROUP_NAMES_IN_PICTURE && state.level === "areas" && AL && mix < 1) {
      const cn = circleNames(), hw = Math.max(-b.x, cn.xMax + 12 + big), hh = Math.max(-b.y, cn.yMax + 12 + big);
      b = { x: -hw, y: -hh, w: 2 * hw, h: 2 * hh };
    }
    // E2 (above all in the ellipse) can be wider than the circle
    const EL = state.level === "areas" && mix > 0 && posE[state.frame];
    if (EL) {
      // margins: without the names of the groups around the map (legend, 7 November 2026) only room for the names of the points
      const side = GROUP_NAMES_IN_PICTURE ? g.side : 240, pad = GROUP_NAMES_IN_PICTURE ? g.pad : 22;
      const ps = [...EL.pos.values()], ex = Math.max(...ps.map((p) => Math.abs(p.x))) + side, ey = Math.max(...ps.map((p) => Math.abs(p.y))) + pad;
      const m = { x: -R_MAP - side, y: -R_MAP - pad, w: 2 * (R_MAP + side), h: 2 * (R_MAP + pad) };
      if (ex > -m.x) { m.x = -ex; m.w = 2 * ex; }
      if (ey > -m.y) { m.y = -ey; m.h = 2 * ey; }
      ["x", "y", "w", "h"].forEach((k) => { b[k] += (m[k] - b[k]) * mix; });
    }
    return roomForLegend(b, false);
  };
  // the picture leaves room for the legend of the groups (at the left, in the matrix at the right; user, 7 November 2026)
  function roomForLegend(b, right) {
    const L = typeof legend !== "undefined" ? legend : null;
    if (!L || L.hidden || !L.offsetWidth || !svg.clientWidth || !svg.clientHeight) return b;
    // the scale with which the box fits exactly into the part of the picture beside the legend
    const lw = L.offsetWidth + 16, s = Math.max(b.w / Math.max(50, svg.clientWidth - lw), b.h / svg.clientHeight), add = lw * s;
    return right ? { x: b.x, y: b.y, w: b.w + add, h: b.h } : { x: b.x - add, y: b.y, w: b.w + add, h: b.h };
  }
  // Names by zoom level, as on the maps (user, 4 November 2026): names keep their size on the screen; a name is shown
  // only where it has room, the names of the groups first, then the larger points; the points are always shown
  let declutterPending = false;
  let declutterRetry = 0;
  function declutter() {
    declutterPending = false;
    if (svg.classList.contains("ohne-namen")) return;
    // during an animation without names: try again afterwards, so that the names never keep places of an earlier view
    if (svg.classList.contains("unterwegs") && !(+svg.style.getPropertyValue("--namen") > 0)) { clearTimeout(declutterRetry); declutterRetry = setTimeout(() => { if (!declutterPending) { declutterPending = true; requestAnimationFrame(declutter); } }, 300); return; }
    const taken = [], free = (r) => taken.every((t) => r.right < t.left || r.left > t.right || r.bottom < t.top || r.top > t.bottom);
    const groups = [...svg.querySelectorAll("text.gruppe-name")].filter((t) => +(t.getAttribute("opacity") || 1) > 0.5);
    const names = GROUPS[state.level].flat().filter((u) => u.g).sort((a, b) => b.items.length - a.items.length).map((u) => [u, u.g.querySelector("text:not(.symbol)")]).filter(([, t]) => t);
    groups.concat(names.map(([, t]) => t)).forEach((t) => { t.style.visibility = ""; });
    // the names of the groups on the circle (text paths) are placed by their arcs and always shown; their bounding boxes
    // only keep the names of the points away
    groups.forEach((t) => { const r = t.getBoundingClientRect(); if (t.classList.contains("kreis")) { if (r.width) taken.push(r); } else if (r.width && free(r)) taken.push(r); else t.style.visibility = "hidden"; });
    if (state.level === "areas") { placeAreaNames(names, taken); return; }
    names.forEach(([u, t]) => {
      if (u.g.classList.contains("hell")) { taken.push(t.getBoundingClientRect()); return; } // marked points keep their names
      const r = t.getBoundingClientRect();
      if (!r.width) return;
      const q = { left: r.left - 2, right: r.right + 2, top: r.top - 1, bottom: r.bottom + 1 };
      if (free(q)) taken.push(q); else t.style.visibility = "hidden";
    });
  }
  // The names of the areas (user, 7 November 2026: names must not cover the points of other areas nor reach beyond the edge
  // of the picture): each name is tested against the points of all areas (their circle and a margin of 3 px), the names
  // already placed and the free picture (inside the picture, not under the legend, the card of an entity, the panel
  // "Display", the zoom buttons or the sentence about the bands). Places tried in order: where fillNode put it (away from
  // the middle), right, left, below, above, the four diagonals; a long name then the same places in two lines. Larger areas
  // first, marked points before all; a name without a place is hidden (its tooltip still names it), except the name of a
  // marked point, which stays where fillNode put it.
  function placeAreaNames(names, taken) {
    const S = svg.getBoundingClientRect(), M = 2;
    const meets = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
    const blocks = [".legende-gruppen", ".infokarte", "#c-panel.offen", ".zoom-knoepfe", ".band-satz"].map((q) => box.parentNode.querySelector(q) || document.querySelector(q))
      .filter((x) => x && !x.hidden && getComputedStyle(x).display !== "none" && getComputedStyle(x).visibility !== "hidden").map((x) => x.getBoundingClientRect()).filter((r) => r.width);
    const pts = names.map(([u]) => { const f = u.g.querySelector(".form"), c = f && f.getBoundingClientRect(); return c && c.width ? { u, x: c.left + c.width / 2, y: c.top + c.height / 2, r: c.width / 2 } : null; }).filter(Boolean);
    const ptOf = new Map(pts.map((p) => [p.u, p]));
    const hitsPoint = (bx, own) => pts.some((c) => { const dx = Math.max(bx.left - c.x, 0, c.x - bx.right), dy = Math.max(bx.top - c.y, 0, c.y - bx.bottom), rr = c === own ? c.r + 1 : c.r + 3; return dx * dx + dy * dy < rr * rr; });
    const okBox = (bx, own) => bx.left >= S.left + M && bx.right <= S.right - M && bx.top >= S.top + M && bx.bottom <= S.bottom - M && !blocks.some((o) => meets(o, bx)) && !taken.some((o) => meets(o, bx)) && !hitsPoint(bx, own);
    const NS = "http://www.w3.org/2000/svg";
    const oneLine = (t, u) => { if (t.childElementCount) t.textContent = u.label; };
    const twoLines = (t, u) => {
      const w = u.label.split(" "), half = u.label.length / 2;
      let i = 1, best = Infinity;
      for (let k = 1; k < w.length; k++) { const d = Math.abs(w.slice(0, k).join(" ").length - half); if (d < best) { best = d; i = k; } }
      t.textContent = "";
      [w.slice(0, i).join(" "), w.slice(i).join(" ")].forEach((line, k) => { const sp = document.createElementNS(NS, "tspan"); sp.setAttribute("x", t.getAttribute("x")); if (k) sp.setAttribute("dy", "1.15em"); sp.textContent = line; t.appendChild(sp); });
    };
    const order = names.slice().sort((a, b) => (b[0].g.classList.contains("hell") ? 1 : 0) - (a[0].g.classList.contains("hell") ? 1 : 0));
    order.forEach(([u, t]) => {
      oneLine(t, u);
      const x0 = t.getAttribute("x"), y0 = t.getAttribute("y"), a0 = t.getAttribute("text-anchor");
      const c = ptOf.get(u);
      const r0 = t.getBoundingClientRect();
      if (!c || !r0.width) return;
      const lines = [false].concat(u.label.length > 16 && u.label.includes(" ") ? [true] : []);
      let done = null;
      for (const two of lines) {
        if (two) { t.setAttribute("text-anchor", "middle"); t.setAttribute("x", 0); t.setAttribute("y", 0); twoLines(t, u); }
        else { t.setAttribute("x", x0); t.setAttribute("y", y0); t.setAttribute("text-anchor", a0); }
        const b = t.getBoundingClientRect(), w = b.width, h = b.height;
        // units of the name per pixel of the screen, measured by a trial shift (the shape of the point is scaled apart from it)
        const lx = +t.getAttribute("x") || 0, ly = +t.getAttribute("y") || 0;
        t.setAttribute("x", lx + 100);
        t.querySelectorAll("tspan").forEach((sp) => sp.setAttribute("x", lx + 100));
        const k = 100 / ((t.getBoundingClientRect().left - b.left) || 100);
        t.setAttribute("x", lx);
        t.querySelectorAll("tspan").forEach((sp) => sp.setAttribute("x", lx));
        const R = c.r + 4, D = c.r * 0.72 + 4;
        const cand = (two ? [] : [[b.left, b.top]]).concat([
          [c.x + R, c.y - h / 2], [c.x - R - w, c.y - h / 2], [c.x - w / 2, c.y + R - 1], [c.x - w / 2, c.y - R - h + 1],
          [c.x + D, c.y + D - h * 0.3], [c.x + D, c.y - D - h * 0.7], [c.x - D - w, c.y + D - h * 0.3], [c.x - D - w, c.y - D - h * 0.7]]);
        for (const [L, T] of cand) {
          const bx = { left: L - 2, right: L + w + 2, top: T - 1, bottom: T + h + 1 };
          if (!okBox(bx, c)) continue;
          done = { L, T, bx, b, k, lx, ly };
          break;
        }
        if (done) break;
      }
      if (!done) {
        oneLine(t, u);
        t.setAttribute("x", x0); t.setAttribute("y", y0); t.setAttribute("text-anchor", a0);
        if (u.g.classList.contains("hell")) { taken.push(t.getBoundingClientRect()); t.style.visibility = ""; } else t.style.visibility = "hidden";
        return;
      }
      const nx = done.lx + (done.L - done.b.left) * done.k, ny = done.ly + (done.T - done.b.top) * done.k;
      t.setAttribute("x", nx.toFixed(2)); t.setAttribute("y", ny.toFixed(2));
      t.querySelectorAll("tspan").forEach((sp) => sp.setAttribute("x", nx.toFixed(2)));
      t.style.visibility = "";
      taken.push(done.bx);
    });
  }
  const applyView = () => {
    svg.setAttribute("viewBox", `${view.x} ${view.y} ${view.w} ${view.h}`);
    const f = fit();
    svg.style.setProperty("--zf", (view.w / f.w).toFixed(4));
    // units of the picture per pixel of the screen: names of a fixed size on the screen (user, 7 November 2026)
    svg.style.setProperty("--px", scale().toFixed(5));
    if (hooks.onView) hooks.onView();
    if (state.selBy === "point" && hooks.focusFolder && hooks.focusFolder()) G.edges[state.level].forEach((e) => { if (e.path) e.path.setAttribute("d", band(e, GEO[state.level])); if (e.arrow) e.arrow.setAttribute("d", arrowHead(e, GEO[state.level])); });
    if (!declutterPending) { declutterPending = true; requestAnimationFrame(declutter); }
  };
  svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
  // the widths of the names change when a web font arrives: place them again
  if (document.fonts) {
    const again = () => { if (!declutterPending) { declutterPending = true; requestAnimationFrame(declutter); } };
    document.fonts.addEventListener("loadingdone", again);
    document.fonts.ready.then(again);
  }
  const scale = () => Math.max(view.w / svg.clientWidth, view.h / svg.clientHeight);
  svg.addEventListener("wheel", (ev) => {
    ev.preventDefault();
    const f = ev.deltaY > 0 ? 1.15 : 1 / 1.15, rect = svg.getBoundingClientRect(), s = scale();
    const cx = view.x + view.w / 2 + (ev.clientX - rect.left - rect.width / 2) * s;
    const cy = view.y + view.h / 2 + (ev.clientY - rect.top - rect.height / 2) * s;
    view = { x: cx - (cx - view.x) * f, y: cy - (cy - view.y) * f, w: view.w * f, h: view.h * f };
    applyView();
  }, { passive: false });
  let drag = null, moved = false;
  const dragged = () => moved;
  svg.addEventListener("pointerdown", (ev) => { if (ev.button === 0) { drag = { x: ev.clientX, y: ev.clientY, v: { ...view } }; moved = false; } });
  window.addEventListener("pointermove", (ev) => {
    if (!drag) return;
    const s = scale(), dx = (ev.clientX - drag.x) * s, dy = (ev.clientY - drag.y) * s;
    if (Math.abs(ev.clientX - drag.x) + Math.abs(ev.clientY - drag.y) > 4) { moved = true; box.classList.add("dragging"); }
    if (!moved) return;
    view = { ...drag.v, x: drag.v.x - dx, y: drag.v.y - dy };
    applyView();
  });
  window.addEventListener("pointerup", () => { drag = null; box.classList.remove("dragging"); setTimeout(() => { moved = false; }, 0); });
  svg.addEventListener("click", () => { if (!moved) clear(); });

  // ------------------------------------------------------------ counts
  const visibleEdges = () => [...G.edges[state.level].values()].filter((e) => state.kinds.has(e.kind) && strength(e) > 0);
  // the strongest partners of a node (all kinds switched on, both directions)
  function partners(u) {
    const m = new Map();
    visibleEdges().forEach((e) => {
      const o = e.from === u ? e.to : e.to === u ? e.from : null;
      if (!o) return;
      const x = m.get(o) || { u: o, out: 0, in: 0 };
      if (e.from === u) x.out += strength(e); else x.in += strength(e);
      m.set(o, x);
    });
    return [...m.values()].sort((a, b) => b.out + b.in - a.out - a.in || byCode(a.u, b.u));
  }
  const itemCount = (u) => {
    const c = u.items.filter((it) => it.type === "c").length, t = u.items.length - c;
    return `${fmtN(c)} concept${c === 1 ? "" : "s"}, ${fmtN(t)} theorem${t === 1 ? "" : "s"}`;
  };
  // tooltip of a node: only its name (user, 5 November 2026)
  function unitTip(u) { return u.tipName || u.name; }
  // tooltip of an area on the map, its region and its point alike (step S2, user, 7 November 2026): "group → area", the MSC
  // classes, small the numbers of concepts and theorems
  function areaTip(u) {
    const grp = u.F && u.F.name ? esc(u.F.name) + " → " : "";
    const msc = u.gray ? "MSC " + esc(u.main) : u.folder ? "MSC " + esc(u.folder.msc) : "";
    return `<b>${grp}${esc(u.label)}</b>${noteOf(u)}<br>${msc}<br><small>${itemCount(u)}</small>` + (hooks.areaTipExtra ? hooks.areaTipExtra(u) : "");
  }
  // remark `note` of the register after the name of an area ("without graph theory"), small and grey
  const noteOf = (u) => (u.note ? ` <span class="note">(${esc(u.note)})</span>` : "");
  const edgeTip = (e) => `${KIND.get(e.kind).name}: ${e.from.label} → ${e.to.label}, ${strength(e)}` + (e.kind === "proof" && e.alt ? ` (${e.singles.length - e.alt} standard, ${e.alt} alternative only)` : "");

  // ------------------------------------------------------------ selection
  function hover(u) {
    if (state.sel || state.pair) return;
    svg.classList.toggle("fokus", !!u);
    svg.querySelectorAll(".hell").forEach((x) => x.classList.remove("hell"));
    if (u) u.g.classList.add("hell");
  }
  const pairMatch = (e) => {
    const p = state.pair;
    if (!p) return false;
    const exact = G.units[state.level].has(p.from) && G.units[state.level].has(p.to);
    return exact ? e.from.key === p.from && e.to.key === p.to : e.from.areaKey === p.from && e.to.areaKey === p.to;
  };
  function mark() {
    svg.querySelectorAll(".hell, .gewaehlt").forEach((x) => x.classList.remove("hell", "gewaehlt"));
    const u = state.sel && G.units[state.level].get(state.sel);
    const on = !!(u || state.pair);
    // On the map nothing is darkened (step S3, user, 7 November 2026): the region of the selected area keeps its lit outline
    // (area-zoom.js, afterMark), and only its bands remain (they show only with "Show edges"); in Circle and Matrix as before
    const map = state.layout === "e2";
    svg.classList.toggle("fokus", on && !map);
    // a selected point: only its bands in the direction chosen, strong; all other bands hidden (not pale), also with "Show
    // edges" (S4)
    const litOf = (e) => (u ? (state.selBy === "point" && map ? (state.dir === "out" ? e.from === u : e.to === u) : e.from === u || e.to === u) : pairMatch(e));
    G.edges[state.level].forEach((e) => {
      if (!e.path) return;
      // a selection from the legend only marks; it changes no bands (user, 7 November 2026: "Bänder werden nur in der Karte
      // aufgerufen")
      const bs = map && on && state.selBy !== "legend";
      e.path.classList.toggle("aus", bs && !litOf(e));
      e.path.classList.toggle("kraeftig", bs && litOf(e));
    });
    if (hooks.afterMark) hooks.afterMark();
    svg.classList.toggle("punkt-baender", map && state.selBy === "point" && !!u);
    // in focus these bands lie above the inside of the area (before the copy of the own point), else at their place
    const above = map && state.selBy === "point" && !!u && hooks.focusFolder && hooks.focusFolder(), gE = layers.gEdges;
    if (gE && gE.parentNode === svg) {
      if (above) { const cp = svg.querySelector(".eigen-kopie"); if (gE.nextElementSibling !== cp || !cp) svg.insertBefore(gE, cp || null); }
      else if (gE.classList.contains("oben")) { const ref = svg.querySelector("g.karten-knoten") || svg.querySelector("g.knoten-alle"); if (ref) svg.insertBefore(gE, ref); }
      gE.classList.toggle("oben", !!above);
    }
    syncLegend();
    G.edges[state.level].forEach((e) => { if (e.arrow) { e.arrow.classList.toggle("aus", !!e.path && e.path.classList.contains("aus")); layers.gEdges.appendChild(e.arrow); } });
    updateBandNote();
    markMatrix();
    if (!on) return;
    G.edges[state.level].forEach((e) => {
      if (!e.path) return;
      const lit = u ? e.from === u || e.to === u : pairMatch(e);
      if (!lit) return;
      e.path.classList.add("hell");
      e.from.g.classList.add("hell");
      e.to.g.classList.add("hell");
      layers.gEdges.appendChild(e.path);
    });
    if (u) u.g.classList.add("hell", "gewaehlt");
    else GROUPS[state.level].flat().forEach((x) => { if (x.key === state.pair.from || x.key === state.pair.to || x.areaKey === state.pair.from || x.areaKey === state.pair.to) x.g.classList.add("hell"); });
  }
  // by: "point" (a click or right click on the point of an area, S4; dir "in" or "out") or "area" (a click on its region)
  function select(key, by, dir) {
    state.sel = key && G.units[state.level].has(key) ? key : null;
    state.pair = null;
    state.selBy = state.sel ? by || "area" : null;
    state.selGroup = null;
    state.dir = state.selBy === "point" && dir === "out" ? "out" : "in";
    if (state.layout === "e2") drawBands();
    update();
  }
  function selectPair(from, to) {
    state.sel = null;
    state.pair = { from, to };
    update();
  }
  function clear() { clearTimeout(hoverTimer); state.selGroup = null; const had = state.selBy === "point"; state.sel = null; state.pair = null; state.selBy = null; state.dir = "in"; if (had && state.layout === "e2") drawBands(); update(); }
  function update() { mark(); if (!declutterPending) { declutterPending = true; requestAnimationFrame(declutter); } panel.innerHTML = (hooks.panel && hooks.panel()) || (state.sel ? unitPanel(G.units[state.level].get(state.sel)) : state.pair ? pairPanel() : overview()); writeHash(); }

  // ------------------------------------------------------------ panel
  const panel = document.getElementById("panel");
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const chip = (u) => `<span class="chip" data-unit="${u.key}"><i style="background:${u.gray || !u.items.length ? `color-mix(in srgb, ${u.color} 22%, #fbfaf6)` : u.color};border-color:${u.color}"></i>${esc(u.label)}</span>`;
  const link = (it) => `<a href="${it.f.folder}/${it.type === "c" ? "concepts" : "theorems"}.html#mark=${encodeURIComponent(it.id)}">${it.d.name}</a> <span class="meta">(${it.f.prefix})</span>`;
  const VERB = { def: "in the definition of", stmt: "in the statement of", proof: "in a proof of" };
  const singleText = (s) => s.kind === "msc"
    ? `${link(s.to)} is also classified under ${s.code}`
    : `${link(s.from)} → ${VERB[s.kind]} ${link(s.to)}${s.alt ? (s.kind === "proof" ? " <span class=\"meta\">(alternative proof only)</span>" : " <span class=\"meta\">(alternative definition only)</span>") : ""}`;
  const countText = (e) => {
    const n = strength(e);
    if (!e.alt) return String(n);
    return `${fmtN(n)} <span class="meta">(${fmtN(e.singles.length - e.alt)} ${e.kind === "proof" ? "standard proofs" : "standard definitions"}, ${fmtN(e.alt)} alternative only${state.alt ? "" : ", not counted"})</span>`;
  };
  const singlesList = (e) => `<ul class="einzel">${e.singles.filter((s) => state.alt || !s.alt).map((s) => `<li>${singleText(s)}</li>`).join("")}</ul>`;
  const kindHead = (k) => `<h3 class="art"><i style="background:${k.color}"></i>${k.name}</h3>`;
  function unitPanel(u) {
    let html = `<h2>${esc(u.name)}${noteOf(u)}</h2><div class="meta">${u.other ? "MSC " + [...u.codes].sort().join(", ") + "; classes named only in the MSC lists of other nodes. " : u.gray ? "MSC " + u.main + "; no folder of these graphs yet. " : u.level === "classes" ? "MSC " + u.cls + " in " + esc(u.folder.name) + ". " : "MSC " + esc(u.folder.msc) + ". "}${itemCount(u)}.</div>`;
    if (!u.gray && u.level === "areas") html += `<p class="meta"><a href="${u.folder.folder}/concepts.html">Concepts</a> · <a href="${u.folder.folder}/theorems.html">Theorems</a> · <a href="${u.folder.folder}/bipartite.html">Concepts in theorems</a></p>`;
    if (u.gray || u.items.some((it) => it.moved)) {
      const list = u.items.filter((it) => u.gray || it.moved);
      html += `<details class="liste"><summary>${u.gray ? "Nodes of this class, provisionally in other folders" : "Nodes counted here from other folders (area “basic”)"} (${list.length})</summary><ul class="einzel">${list.map((it) => `<li>${link(it)} <span class="meta">MSC ${(it.d.msc || []).join(", ")}</span></li>`).join("")}</ul></details>`;
    }
    G.KINDS.filter((k) => state.kinds.has(k.key)).forEach((k) => {
      const es = visibleEdges().filter((e) => e.kind === k.key && (e.from === u || e.to === u));
      if (!es.length) return;
      html += kindHead(k);
      [["Uses (from → here)", (e) => e.to === u, (e) => e.from], ["Used by (here → to)", (e) => e.from === u, (e) => e.to]].forEach(([title, f, other]) => {
        const rows = es.filter(f).sort((a, b) => strength(b) - strength(a) || byCode(other(a), other(b)));
        if (!rows.length) return;
        const sum = rows.reduce((s, e) => s + strength(e), 0);
        html += `<div class="richtung">${title}: ${fmtN(sum)}</div>` + rows.map((e) => `<details class="zeile${strength(e) < state.min[state.level] ? " schwach" : ""}"><summary>${chip(other(e))} ${countText(e)}</summary>${singlesList(e)}</details>`).join("");
      });
    });
    return html;
  }
  function pairPanel() {
    const p = state.pair, U = G.units[state.level];
    const label = (k) => (U.get(k) || G.units.areas.get(k) || { label: k }).label;
    let html = `<h2>${esc(label(p.from))} → ${esc(label(p.to))}</h2><p class="meta">What ${esc(label(p.to))} uses from ${esc(label(p.from))}. <a href="#" data-swap="1">Other direction</a></p>`;
    let any = false;
    G.KINDS.filter((k) => state.kinds.has(k.key)).forEach((k) => {
      const es = visibleEdges().filter((e) => e.kind === k.key && pairMatch(e));
      if (!es.length) return;
      any = true;
      const sum = es.reduce((s, e) => s + strength(e), 0);
      html += kindHead(k) + `<div class="richtung">${fmtN(sum)}</div>`;
      html += es.length === 1 ? `<details class="zeile" open><summary>${countText(es[0])}</summary>${singlesList(es[0])}</details>`
        : es.sort((a, b) => strength(b) - strength(a)).map((e) => `<details class="zeile"><summary>${chip(e.from)} → ${chip(e.to)} ${countText(e)}</summary>${singlesList(e)}</details>`).join("");
    });
    return html + (any ? "" : `<p>No edges of the kinds shown.</p>`);
  }
  // table of the areas: row X, column Y, number of single edges from X to Y of the kinds shown
  function overview() {
    const A = GROUPS.areas.flat(), m = new Map();
    let max = 1;
    [...G.edges.areas.values()].filter((e) => state.kinds.has(e.kind)).forEach((e) => {
      const k = e.from.key + ">" + e.to.key, v = (m.get(k) || 0) + strength(e);
      m.set(k, v);
      max = Math.max(max, v);
    });
    const used = A.filter((u) => A.some((v) => m.get(u.key + ">" + v.key) || m.get(v.key + ">" + u.key)));
    const head = (u) => `<th title="${esc(u.name)}${u.note ? "&#10;" + esc(u.note) : ""}" data-unit="${u.key}"><span>${esc(u.code)}</span></th>`;
    const rows = used.map((x) => `<tr>${head(x)}${used.map((y) => {
      const v = m.get(x.key + ">" + y.key) || 0;
      return x === y ? `<td class="leer"></td>` : `<td${v ? ` data-from="${x.key}" data-to="${y.key}" title="${esc(x.label)} → ${esc(y.label)}: ${fmtN(v)}" style="background:rgba(120,90,50,${(0.08 + 0.75 * Math.log(1 + v) / Math.log(1 + max)).toFixed(2)})${Math.log(1 + v) / Math.log(1 + max) > 0.55 ? ";color:#fff" : ""}"` : ""}>${v || ""}</td>`;
    }).join("")}</tr>`).join("");
    const totals = G.KINDS.filter((k) => state.kinds.has(k.key)).map((k) => {
      const n = [...G.edges.areas.values()].filter((e) => e.kind === k.key).reduce((s, e) => s + strength(e), 0);
      return `<span class="summe"><i style="background:${k.color}"></i>${k.name}: ${fmtN(n)}</span>`;
    }).join("");
    return `<h2>Landscape of Mathematics</h2>
      <p class="meta">${G.folders.length} areas${AL ? "" : `, ${grayList("areas").length} MSC classes without a folder (grey)`}. Single edges between different areas of the kinds shown:</p><p>${totals}</p>
      <h3>From row to column</h3>
      <p class="meta">Row X, column Y: how often Y uses X. A click on a number marks these edges; a click on a name selects the area.</p>
      <div class="matrix-box"><table class="matrix"><thead><tr><th></th>${used.map(head).join("")}</tr></thead><tbody>${rows}</tbody></table></div>
      <p class="meta">${used.map((u) => (u.gray ? esc(u.label) : `<b>${esc(u.code)}</b> ${esc(u.label)}${noteOf(u)}`)).join(" · ")}</p>
      <p class="meta">The contents were compiled with the help of a language model and have not been checked by a specialist.</p>`;
  }
  panel.addEventListener("click", (ev) => {
    const sw = ev.target.closest("[data-swap]");
    if (sw) { ev.preventDefault(); selectPair(state.pair.to, state.pair.from); return; }
    const cell = ev.target.closest("[data-from]");
    if (cell) { selectPair(cell.dataset.from, cell.dataset.to); return; }
    const c = ev.target.closest("[data-unit]");
    if (!c || ev.target.closest("a")) return;
    ev.preventDefault();
    const key = c.dataset.unit;
    if (G.units[state.level].has(key)) select(key);
    else if (state.level === "classes" && G.units.areas.has(key)) { setLevel("areas"); select(key); }
  });
  box.addEventListener("click", (ev) => { if (ev.target === box) clear(); });
  // Escape clears a selection; without one it is left to area-zoom.js (leaving an open area; step S3)
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && ev.target !== searchBox && (state.sel || state.pair || state.selGroup)) { clear(); ev.areaCleared = true; } });

  // ------------------------------------------------------------ sidebar: level, kinds, threshold, legend
  const block = (title, items, o = {}) =>
    `<details class="block"${o.closed ? "" : " open"}><summary class="block-titel">${title}</summary><div class="eintraege">${items.join("")}</div></details>`;
  const controls = document.getElementById("controls");
  // Fixed (user, 5 November 2026): frame ellipse 1.7 : 1, one colour per group, symbols, level of areas, without
  // alternative proofs and definitions.
  const GROUPINGS = [
    ["msc", "MSC (7)", "Main groups of the MSC; number theory together with combinatorics and graph theory"],
    ["msc8", "MSC (8)", "As before, but number theory and discrete mathematics (combinatorics, graph theory, computer science) as separate groups"],
    ["themes", "By subject (8)", "Foundations, numbers, structures, space, change, chance, discrete and computation, applications"],
  ];
  // Toolbar "B+C" (todo B123, user, 6 November 2026; sketch skizzen/toolbar-mockups.html, report
  // reports/2026-11-06 Toolbar-Mockups/bericht.md); it replaces the three rows EDGES, DISPLAY and LABELS of 5 November 2026.
  // On the map one row: title with ⓘ and "Map | Circle | Matrix", "Show uses of" with one coloured chip per kind of edges
  // (each switched on its own, several at once), "Display ⚙" and "⌂ Overview". Everything set seldom stands in the panel
  // "Display" (groups, threshold of the bands, borders, gap, hexagon cells, node size, names), each section with one
  // sentence. Inside an area the path needs the title row; the chips and "Display ⚙" stand in the second row, the nodes
  // (chips per kind, area-zoom.js) below. In the zoom into a theorem only its own rows (area-zoom.js). Controls without
  // effect in a state are not drawn there (in Circle: borders, gap, cells; data-only with data-collapse). The ids of the
  // inputs are those of the former toolbar, so that the handlers below change only what they change (todo B106).
  // Wording of the kinds of edges: what is used where; the direction of every band and edge: from X to Y when Y uses X.
  const CHIP = {
    def: { name: "Concepts in definitions", map: "Band from area X to area Y: a concept of X is used in the definition of a concept of Y.", zoom: "Edge from node a to node b: concept a is used in the definition of concept b.", ex: "The definition of a scheme (Algebraic geometry) uses the commutative ring (Commutative algebra)." },
    stmt: { name: "Concepts in statements", map: "Band from area X to area Y: a concept of X occurs in the statement of a theorem of Y.", zoom: "Edge from node a to node b: concept a occurs in the statement of theorem b.", ex: "Fermat's little theorem (Elementary number theory) speaks of a prime number." },
    proof: { name: "Theorems in proofs", map: "Band from area X to area Y: a theorem of X is a premise of a proof of a theorem of Y.", zoom: "Edge from node a to node b: theorem a is a premise of the standard proof of theorem b.", ex: "Artin's proof of the fundamental theorem of algebra (Analysis) uses the Sylow theorems (Group theory)." },
  };
  let panelOpen = (() => { try { return localStorage.getItem("areas-display-panel") === "1"; } catch (e) { return false; } })();
  function drawControls() {
    const seg = (items) => `<div class="stufen">${items.join("")}</div>`;
    const btn = (attr, val, on, label, title) => `<button ${attr}="${val}" class="${on ? "an" : ""}"${title ? ` title="${esc(title)}"` : ""}>${label}</button>`;
    const sw = (id, on, label, title) => `<label class="toggle"${title ? ` title="${esc(title)}"` : ""}><input type="checkbox" id="${id}"${on ? " checked" : ""}><span class="regler"></span>${label}</label>`;
    const box = (id, on, label, title) => `<label class="kasten"${title ? ` title="${esc(title)}"` : ""}><input type="checkbox" id="${id}"${on ? " checked" : ""}> ${label}</label>`;
    const zoomed = !!(hooks.zoomed && hooks.zoomed()), theorem = !!(hooks.theorem && hooks.theorem());
    const mode = theorem ? "theorem" : zoomed ? "zoom" : state.layout === "matrix" ? "matrix" : state.layout === "circle" ? "circle" : "map";
    // title row: the view (hidden while zoomed, where the path › group › area stands there)
    const h1 = document.querySelector("header.leiste h1"), info = h1 && h1.querySelector(".info");
    // the ⓘ at the right of the toolbar, before "⌂ Overview" (user, 6 November 2026)
    if (info && h1.contains(info)) { const ov = document.querySelector("header.leiste a.uebersicht"); if (ov) { ov.parentNode.insertBefore(info, document.getElementById("local-home-slot") || ov); info.classList.add("info-rechts"); } }
    if (h1 && AL) {
      let k = h1.querySelector(".kopf-wahl");
      if (!k) { k = document.createElement("span"); k.className = "kopf-wahl"; h1.appendChild(k); k.addEventListener("click", onControlClick); }
      k.innerHTML = seg([btn("data-layout", "e2", state.layout === "e2", "Map", "Map: every group of areas is a region."), btn("data-layout", "circle", state.layout === "circle", "Circle", "Circle: the areas on a circle, sorted by group.")].concat(MX ? [btn("data-layout", "matrix", state.layout === "matrix", "Matrix", "Matrix: row X, column Y, how often Y uses X.")] : []));
      k.style.display = zoomed ? "none" : "";
    }
    // button "Show edges" before the chips of the edges (step S1): greyed while no chip is chosen (area-zoom.js syncShow)
    const showEdges = `<button class="show-knopf${state.show.has("edges") ? " an" : ""}" data-show="edges" data-only="map zoom" title="Show or hide the edges of the kinds chosen: between the concepts and theorems shown, or, while none are shown, the bands between the areas.">Show edges</button>`;
    // "All edges" (user, 7 November 2026): all kinds of edges at once on or off, partly chosen half filled
    const kOn = USED_KINDS.filter((k) => state.kinds.has(k.key)).length;
    const allEdges = `<button class="gruppen-knopf${kOn === USED_KINDS.length ? " an" : kOn ? " teils" : " aus"}" data-alledges="1" title="All edges&#10;All kinds of edges on or off">All edges</button>`;
    const chips = showEdges + allEdges +
      USED_KINDS.map((k) => { const C0 = CHIP[k.key], tipT = (zoomed ? C0.zoom : C0.map) + " Example: " + C0.ex; return `<button class="chip${state.kinds.has(k.key) ? " an" : ""}" data-chip="${k.key}" style="--c:${k.color}" title="${esc(tipT)}"><span class="probe"></span>${C0.name}</button>`; }).join("");
    const row1 = `<div class="leiste-zeile z1" data-only="map circle matrix zoom" data-collapse="1">${chips}<span class="rechts"></span><label class="kasten" data-only="map" title="Test: every node on the map at once, whatever the zoom; the chips of the nodes still choose which. The points and names of the areas are hidden."><input type="checkbox" id="c-allnodes"${hooks.allNodes && hooks.allNodes() ? " checked" : ""}> Show all nodes</label><label class="kasten" data-only="zoom" data-collapse="1" title="Edges to areas outside the picture: their target appears at the border of the picture where the edge crosses it."><input type="checkbox" id="c-bring"${hooks.bring && hooks.bring() ? " checked" : ""}> Bring targets into view</label><label class="kasten" data-only="map zoom" title="Test: every edge of the kinds chosen, also of nodes not shown."><input type="checkbox" id="c-alledges"${hooks.allEdges && hooks.allEdges() ? " checked" : ""}> Show all edges</label><button class="knopf" id="c-reset" title="Back to the whole map with all settings at their defaults (the grouping stays)">Reset</button><button class="knopf${panelOpen ? " an" : ""}" id="c-display" title="${zoomed ? "Borders, gap, cells, node size, names" : "Groups, threshold of the bands, borders, gap, cells, node size, names"}">Display ⚙</button></div>` +
      `<div class="zoom-knotenwahl" id="c-nodes-slot" data-only="map zoom" data-collapse="1"></div>`;
    // the panel "Display": sections, the explanation of each behind an ⓘ (user, 7 November 2026: "Erklärtexte hinter (i)
    // verstecken um Platz zu schaffen"); only what acts in this state
    const sec = (h, erkl, inner, only) => `<section${only ? ` data-only="${only}" data-collapse="1"` : ""}><h4>${h} <span class="erkl-i" title="${esc(erkl)}">ⓘ</span></h4>${inner}</section>`;
    const zl = (x, only) => `<div class="zeile"${only ? ` data-only="${only}" data-collapse="1"` : ""}>${x}</div>`;
    const minWord = state.layout === "matrix" ? "cells" : "bands";
    const nodeSize = hooks.nodeSize ? hooks.nodeSize() : 1, byImp = hooks.byImp ? hooks.byImp() : true;
    const panel = `<aside class="display-panel schwebe-karte${panelOpen ? " offen" : ""}" id="c-panel" data-only="map circle matrix zoom" data-collapse="1"><div class="pkopf">Display<button id="c-panel-close" class="zu-knopf" title="Close (Escape)">×</button></div>` +
      (AL ? sec("Groups", "How the areas are grouped into regions and colours. The page reloads.", zl(seg(GROUPINGS.map(([key, label, t]) => btn("data-fields", key, AL.GROUPING === key, label, t)))), "map circle matrix") : "") +
      sec(minWord === "cells" ? "Cells" : "Bands", minWord === "cells" ? "A cell shows its number only if Y uses X at least this many times." : "A band from X to Y is drawn only if Y uses X at least this many times (single uses of the kinds shown).",
        zl(`<label class="feld">Only ${minWord} with ≥ <input type="number" id="c-min" min="1" max="20" value="${state.min[state.level]}"> uses</label>`), "map circle matrix") +
      sec("Regions", "The regions of the groups and areas on the map, and of the subareas inside an area: rounded or along the hexagonal cells, the white gap between them, and the cells themselves as thin lines.",
        zl(seg([btn("data-borders", "organic", state.organic, "Smooth", "Smooth: rounded borders of the regions."), btn("data-borders", "hex", !state.organic, "Hexagonal", "Hexagonal: the borders follow the hexagonal cells the map is built from.")])) +
        zl(`<label class="feld" title="White space between the regions, 0 to 40 px.">Gap between regions <input type="range" id="c-gap" min="0" max="40" step="1" value="${state.gap}"> <b id="c-gap-wert">${state.gap}</b></label>`) +
        // thin borders between groups, areas and subareas on or off (user, 7 November 2026; address &lines=0, since &borders= is
        // taken by smooth/hexagonal); only the drawing (class ohne-grenzen)
        zl(box("c-lines", !svg.classList.contains("ohne-grenzen"), "Show borders", "Thin lines between groups, areas and subareas")) +
        zl(box("c-grid", state.grid, "Show hexagon cells", "Draws the hexagonal cells as thin lines: on the map the cells of the map, inside an area its finer cells.")), "map zoom") +
      // two sliders (user, 7 November 2026: "Zwei Slider für Gebiets- und Entitätsknoten"): the points of the areas and the
      // nodes of the concepts and theorems
      sec("Node size", "Areas: the points of the areas on the map. Entities: the concepts and theorems, on the map and inside an area; with \"Scale by importance\" a node grows with its importance 1 to 5.",
        zl(`<label class="feld" title="The points of the areas bigger or smaller.">Areas <input type="range" id="c-scale" min="0.4" max="10" step="0.1" value="${state.scale}"> <b id="c-scale-wert">${state.scale.toFixed(1)}</b></label>`, "map circle") +
        zl(`<label class="feld" title="The nodes of the concepts and theorems bigger or smaller.">Entities <input type="range" id="c-nodesize" min="0.4" max="10" step="0.1" value="${nodeSize}"> <b id="c-nodesize-wert">${nodeSize.toFixed(1)}</b></label>`, "map zoom") +
        zl(`<label class="toggle" title="Theorems and concepts by their importance 1 to 5; off: all the same size."><input type="checkbox" id="c-byimp"${byImp ? " checked" : ""}><span class="regler"></span>Scale by importance</label>`, "map zoom"), "map circle zoom") +
      // one switch per kind of name (user, 7 November 2026: "Names für alle Entitäten einzeln: Gruppe, Gebiet, Teilgebiet,
      // Entität")
      // background of the picture (user, 7 November 2026: "Auswahl für Farbe des Hintergrunds: Weiss, Schwarz, das aktuelle
      // Blau"), in every layout
      sec("Background", "The colour of the sea around the map, in every layout.", zl(seg([["blue", "Blue"], ["white", "White"], ["black", "Black"]].map(([k, l]) => btn("data-bg", k, state.bg === k, l, l + " background"))))) +
      sec("Names", "Which names are written: of the areas (inside an area: of the neighbouring areas), of the subareas and of the concepts and theorems. Font size stretches all of them.",
        // no switch for the names of the groups: they stand only in the legend (user, 7 November 2026)
        zl(`` +
          box("c-names-areas", !svg.classList.contains("ohne-namen"), "Areas", "Names of the areas; inside an area the names of the neighbouring areas.") +
          `<span data-only="zoom" data-collapse="1">${box("c-names-classes", !svg.classList.contains("ohne-klassennamen"), "Subareas", "Names of the subareas inside the areas.")}</span>` +
          `<span data-only="map zoom" data-collapse="1">${box("c-labels-nodes", !svg.classList.contains("ohne-knotennamen"), "Entities", "Names of the concepts and theorems.")}</span>`, "map circle zoom") +
        zl(`<label class="feld" title="Size of all names. Their places stay; each name is stretched from its centre.">Font size <input type="range" id="c-fontsize" min="0.5" max="2.5" step="0.1" value="${state.fontSize}"> <b id="c-fontsize-wert">${state.fontSize.toFixed(1)}</b></label>`, "map circle zoom") +
        (MX ? zl(box("c-numbers", state.numbers, "Numbers in cells", "The numbers in the cells of the matrix."), "matrix") : "")) + `</aside>`;
    controls.innerHTML = row1 + panel;
    const hd = controls.closest("header");
    // on the map the rows of the nodes stand below as inside an area (user, 7 November 2026), so the toolbar has the same
    // layout there; Circle and Matrix keep one row
    if (hd) { hd.classList.toggle("leiste-zoom", zoomed || theorem || mode === "map"); hd.classList.toggle("leiste-satz", theorem); }
    if (hooks.afterControls) hooks.afterControls();
    // the state the controls are for: map, circle, matrix, zoom or theorem; data-only names one or more of them
    controls.querySelectorAll("[data-only]").forEach((x) => {
      const on = x.dataset.only.split(" ").includes(mode);
      if (x.dataset.collapse) x.style.display = on ? "" : "none"; else x.style.visibility = on ? "" : "hidden";
    });
    if (!legend.childElementCount) drawLegend();
    legend.classList.toggle("rechts", mode === "matrix");
    legend.hidden = mode === "theorem" || !AL;
    // the height of the toolbar at once (the graph below it and the rings of a zoomed area depend on it)
    if (hd) document.documentElement.style.setProperty("--leiste-h", hd.offsetHeight + "px");
    keepPlace();
  }
  // The toolbar has one row on the map and more inside an area (todo B123), so the picture below it changes its size when
  // zooming in and out. The view is adjusted at once so that every point of the picture keeps its place on the screen (no
  // jump); a change of the window itself is left to the page (it draws again).
  let placeBox = null;
  function keepPlace() {
    const r = svg.getBoundingClientRect(), win = innerWidth + "x" + innerHeight;
    const P = placeBox;
    placeBox = { left: r.left, top: r.top, width: r.width, height: r.height, win };
    if (!P || P.win !== win || !view || !r.width || !r.height || !P.width || !P.height) return;
    if (Math.abs(r.top - P.top) < 0.5 && Math.abs(r.height - P.height) < 0.5 && Math.abs(r.width - P.width) < 0.5) return;
    const s = Math.max(view.w / P.width, view.h / P.height);
    const cx = view.x + view.w / 2 + (r.left + r.width / 2 - (P.left + P.width / 2)) * s, cy = view.y + view.h / 2 + (r.top + r.height / 2 - (P.top + P.height / 2)) * s;
    view = { x: cx - (r.width * s) / 2, y: cy - (r.height * s) / 2, w: r.width * s, h: r.height * s };
    applyView();
  }
  // the panel "Display" opens and closes; the choice is kept in the browser
  function setPanel(open) {
    panelOpen = open;
    // the panel and the card of a selected entity take turns (7 November 2026)
    if (open && hooks.hideCard) hooks.hideCard();
    try { localStorage.setItem("areas-display-panel", open ? "1" : "0"); } catch (e) { /* storage blocked */ }
    const p = document.getElementById("c-panel"), b = document.getElementById("c-display");
    if (p) p.classList.toggle("offen", open);
    if (b) b.classList.toggle("an", open);
  }
  // Escape closes an open panel "Display" first and does nothing else (user, 7 November 2026); capture phase, so that
  // the handlers of the selection and of the focus do not see this key press
  window.addEventListener("keydown", (ev) => {
    const t = ev.target, typing = t && (t.tagName === "TEXTAREA" || (t.tagName === "INPUT" && /^(text|search)$/.test(t.type)));
    if (ev.key !== "Escape" || !panelOpen || typing) return;
    setPanel(false);
    ev.stopImmediatePropagation();
  }, true);
  controls.addEventListener("click", onControlClick);
  // the chips of the edges on the map and "All edges" after a change (an, partly, off)
  function syncEdgeChips() {
    controls.querySelectorAll("button[data-chip]").forEach((x) => x.classList.toggle("an", state.kinds.has(x.dataset.chip)));
    const ab = controls.querySelector("button[data-alledges]"), k = USED_KINDS.filter((u) => state.kinds.has(u.key)).length;
    if (ab) { ab.classList.toggle("an", k === USED_KINDS.length); ab.classList.toggle("teils", k > 0 && k < USED_KINDS.length); ab.classList.toggle("aus", k === 0); }
  }
  function onControlClick(ev) {
    if (ev.target.closest("#c-display")) { setPanel(!panelOpen); return; }
    if (ev.target.closest("#c-panel-close")) { setPanel(false); return; }
    // the buttons "Show theorems", "Show concepts", "Show edges" (step S1): on or off; area-zoom.js shows the nodes
    const sb = ev.target.closest("button[data-show]");
    if (sb) {
      if (sb.disabled) return;
      const k = sb.dataset.show;
      if (state.show.has(k)) state.show.delete(k); else state.show.add(k);
      sb.classList.toggle("an", state.show.has(k));
      if (hooks.onShow) hooks.onShow(k);
      refresh({ bands: true });
      writeHash();
      return;
    }
    // Reset (todo B129, user, 6 November 2026: "URL leeren einfach per [Reset]-Knopf für alles"): the address is emptied
    // and the page loaded again, so that view, area, theorem, layout, kinds of edges, sizes, borders, gap and names are at
    // their defaults; the grouping stays (it is a choice of the map, not of a view), and so does the open panel
    if (ev.target.closest("#c-reset")) {
      const keep = AL && AL.GROUPING !== "msc" ? "#fields=" + AL.GROUPING : "";
      history.replaceState(null, "", location.pathname + location.search + keep);
      location.reload();
      return;
    }
    // a chip of a kind of edges: on the map (and in the matrix) the kinds of the bands; inside an area area-zoom.js takes it
    // "All edges" on the map: all kinds on, or all off when all are on
    if (ev.target.closest("button[data-alledges]") && !(hooks.zoomed && hooks.zoomed())) {
      if (state.kinds.size === USED_KINDS.length) state.kinds.clear(); else USED_KINDS.forEach((k) => state.kinds.add(k.key));
      syncEdgeChips();
      if (hooks.syncShow) hooks.syncShow();
      refresh({ bands: true });
      writeHash();
      return;
    }
    const ch = ev.target.closest("button[data-chip]");
    if (ch && !(hooks.zoomed && hooks.zoomed())) {
      const k = ch.dataset.chip;
      if (state.kinds.has(k)) state.kinds.delete(k); else state.kinds.add(k);
      ch.classList.toggle("an", state.kinds.has(k));
      syncEdgeChips();
      if (hooks.syncShow) hooks.syncShow();
      refresh({ bands: true });
      writeHash();
      return;
    }
    const b = ev.target.closest("button[data-level]");
    if (b) { setLevel(b.dataset.level); return; }
    const l = ev.target.closest("button[data-layout]");
    if (l) { setLayout(l.dataset.layout); return; }
    const bgb = ev.target.closest("button[data-bg]");
    if (bgb) { setBg(bgb.dataset.bg); controls.querySelectorAll("button[data-bg]").forEach((x) => x.classList.toggle("an", x.dataset.bg === state.bg)); writeHash(); return; }
    const bo = ev.target.closest("button[data-borders]");
    if (bo) {
      const organic = bo.dataset.borders !== "hex";
      if (organic !== state.organic) {
        state.organic = organic;
        controls.querySelectorAll("button[data-borders]").forEach((x) => x.classList.toggle("an", (x.dataset.borders !== "hex") === organic));
        refresh({ sectors: true, points: true });
      }
      return;
    }
    // grouping and colours: the page reloads (shared_scripts/area-layout.js reads them from the address)
    const f = ev.target.closest("button[data-fields]");
    if (f) { writeHash(); location.hash = location.hash.replace(/&?fields=\w+/, "") + (f.dataset.fields === "msc" ? "" : "&fields=" + f.dataset.fields); location.reload(); return; }

    const m = ev.target.closest("button[data-marks]");
    if (m) { state.marks = m.dataset.marks; resize(); }
  }
  // animated change between A and C (about 1.4 seconds); the picture is drawn again for every frame
  // window.AREA_ANIM_SLOW stretches the changes of layout (only for pictures of their middle in tests)
  const SLOW = () => Math.max(1, +window.AREA_ANIM_SLOW || 1);
  const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  let animating = false, layoutView = null;
  function setLayout(layout, instant) {
    if (!AL || animating || layout === state.layout) return;
    // to and from the matrix at once (user, 7 November 2026: "Keine Animation hin und weg von der Matrix mehr!")
    if (layout === "matrix" || state.layout === "matrix") { if (MX) matrixChange(layout, true); return; }
    state.layout = layout;
    const from = state.mix, to = layout === "e2" ? 1 : 0;
    if (instant) { state.mix = to; redraw(); return; }
    layoutE();
    // the circle is grown before the first frame (not after the last), so that the target of the animation is the end
    if (circleStale) { growCircles(); circleStale = false; }
    animating = true;
    svg.classList.add("unterwegs", "wechsel");
    // todo B109: the view goes from the present one (perhaps zoomed or moved) to the frame of the target; at the end it
    // is exactly that frame, which draw() then sets
    const v0 = { ...view };
    let e = 0;
    layoutView = { at: () => { const f = fit(to); return { x: v0.x + (f.x - v0.x) * e, y: v0.y + (f.y - v0.y) * e, w: v0.w + (f.w - v0.w) * e, h: v0.h + (f.h - v0.h) * e }; } };
    const t0 = performance.now();
    const step = (now) => {
      const x = Math.min(1, (now - t0) / (1400 * SLOW()));
      e = ease(x);
      state.mix = from + (to - from) * e;
      // the names of the points fade in during the last 30 % (they no longer move much), instead of appearing at once
      const n = Math.max(0, (x - 0.7) / 0.3);
      svg.style.setProperty("--namen", (n * n * (3 - 2 * n)).toFixed(3));
      draw();
      if (x < 1) { requestAnimationFrame(step); return; }
      animating = false;
      layoutView = null;
      svg.classList.remove("unterwegs", "wechsel");
      svg.style.removeProperty("--namen");
      redraw();
    };
    requestAnimationFrame(step);
  }
  // ------------------------------------------------------------ layout "Matrix" (todo B103)
  // The matrix layer (shared_scripts/area-matrix.js) is drawn by draw() in the layout "Matrix" and during a change to or
  // from it; in the layout "Matrix" the layers of the map or circle stay in the picture but are hidden (class matrix-an),
  // so that the change back starts from them. Kind of the cells: the kinds of edges of the toolbar (all, one kind, none);
  // threshold: "at least n edges"; switch "numbers". Clicks: a cell marks that pair (state.pair: row, column and cell),
  // a name marks the area (state.sel: its row and column); Escape or a click beside clears, as on the map.
  let matrixAnim = false, mView = null, mLayer = null;
  const matrixOff = () => ({ x: -MX.geo.WIDTH / 2, y: -MX.geo.HEIGHT / 2 });
  const matrixBox = () => { const o = matrixOff(), pad = 24; return roomForLegend({ x: o.x - pad, y: o.y - pad, w: MX.geo.WIDTH + 2 * pad, h: MX.geo.HEIGHT + 2 * pad }, true); };
  // the chips of the toolbar (todo B123) choose any set of kinds: none, one, several (summed) or all
  const matrixKind = () => (state.kinds.size === 0 ? "none" : state.kinds.size === 1 ? [...state.kinds][0] : state.kinds.size === USED_KINDS.length ? "all" : USED_KINDS.map((k) => k.key).filter((k) => state.kinds.has(k)).join(","));
  function drawMatrix() {
    mView = mLayer = null;
    svg.classList.toggle("matrix-an", !!MX && state.layout === "matrix" && !matrixAnim);
    if (!MX || state.level !== "areas" || (state.layout !== "matrix" && !matrixAnim)) return;
    const o = matrixOff();
    mLayer = el("g", { class: "matrix-lage", transform: `translate(${o.x},${o.y})` }, svg);
    mView = MX.render(mLayer);
    paintMatrix();
    mLayer.addEventListener("mousemove", (ev) => {
      if (matrixAnim) return;
      const z = ev.target.closest(".mx-zelle"), n = ev.target.closest("[data-area]"), st = ev.target.closest(".mx-strip, .mx-gruppenname");
      const u = n && MX.byKey.get(n.dataset.area);
      const html = z ? MX.cellTip(MX.order[+z.dataset.r], MX.order[+z.dataset.c], matrixKind())
        : u ? MX.nameTip(u, matrixKind(), mView.sums.get(u))
        : st ? esc(st.dataset.tip) : null;
      if (!html) { tip.hidden = true; return; }
      tip.innerHTML = html; tip.hidden = false; moveTip(ev);
      // the tooltip of the matrix is larger: it turns to the other side of the pointer at the edge of the window
      const r = tip.getBoundingClientRect();
      if (r.right > innerWidth - 4) tip.style.left = ev.clientX - r.width - 10 + "px";
      if (r.bottom > innerHeight - 4) tip.style.top = ev.clientY - r.height - 10 + "px";
    });
    mLayer.addEventListener("mouseleave", () => { tip.hidden = true; });
    mLayer.addEventListener("click", (ev) => {
      const z = ev.target.closest(".mx-zelle"), n = ev.target.closest("[data-area]");
      if (!z && !n) return;
      ev.stopPropagation();
      if (dragged() || matrixAnim) return;
      if (z) {
        const a = MX.order[+z.dataset.r], b = MX.order[+z.dataset.c];
        if (state.pair && state.pair.from === a.key && state.pair.to === b.key) clear(); else selectPair(a.key, b.key);
      } else select(state.sel === n.dataset.area ? null : n.dataset.area);
    });
  }
  function paintMatrix() {
    if (!mView) return;
    mView.paint({ kind: matrixKind(), min: state.min.areas, numbers: state.numbers });
    markMatrix();
  }
  function markMatrix() {
    if (!mView) return;
    const i = (k) => { const u = MX.byKey.get(k); return u ? MX.idx.get(u) : null; };
    if (state.sel != null && i(state.sel) != null) mView.mark({ rows: [i(state.sel)], cols: [i(state.sel)] });
    else if (state.pair && i(state.pair.from) != null && i(state.pair.to) != null) { const r = i(state.pair.from), c = i(state.pair.to); mView.mark({ rows: [r], cols: [c], cell: [r, c] }); }
    else mView.mark({});
  }
  // a closed polygon resampled by arc length to n points
  function resampleLoop(Q, n) {
    const L = [0];
    Q.forEach((p, i) => { const q = Q[(i + 1) % Q.length]; L.push(L[i] + Math.hypot(q.x - p.x, q.y - p.y)); });
    const out = [];
    for (let k = 0, j = 0; k < n; k++) {
      const t = (k * L[Q.length]) / n;
      while (j < Q.length - 1 && L[j + 1] < t) j++;
      const a = Q[j], b = Q[(j + 1) % Q.length], f = (t - L[j]) / (L[j + 1] - L[j] || 1);
      out.push({ x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f });
    }
    return out;
  }
  // the square dst matched to the outline src (same number of points and orientation, best starting point)
  function matchLoop(src, dst) {
    const n = src.length, area = (Q) => Q.reduce((s, p, i) => { const q = Q[(i + 1) % Q.length]; return s + p.x * q.y - q.x * p.y; }, 0);
    let d = resampleLoop(dst, n);
    if (Math.sign(area(src)) !== Math.sign(area(d))) d = d.reverse();
    const c = (Q) => ({ x: Q.reduce((s, p) => s + p.x, 0) / n, y: Q.reduce((s, p) => s + p.y, 0) / n }), cs = c(src), cd = c(d);
    let best = 0, bestD = Infinity;
    for (let k = 0; k < n; k++) {
      let s = 0;
      for (let i = 0; i < n && s < bestD; i++) { const a = src[i], b = d[(i + k) % n]; s += (a.x - cs.x - b.x + cd.x) ** 2 + (a.y - cs.y - b.y + cd.y) ** 2; }
      if (s < bestD) { bestD = s; best = k; }
    }
    return src.map((_, i) => d[(i + best) % n]);
  }
  // Animated change to or from the matrix (todo B103), with the duration and easing of Circle ⇄ Map: every point glides
  // to the head of its row and a copy of it to the head of its column (both shrink to the symbols of the matrix); every
  // band contracts into its cell and becomes its square; the regions and names of the map or circle fade out, the
  // matrix fades in at the end; the view goes from the present one to the frame of the target. Backwards the same.
  function matrixChange(to, instant) {
    const toM = to === "matrix";
    if (instant) { state.layout = to; if (!toM) state.mix = to === "circle" ? 0 : 1; redraw(); return; }
    animating = true; matrixAnim = true;
    tip.hidden = true;
    const v0 = { ...view };
    if (!toM) {
      state.layout = to; state.mix = to === "circle" ? 0 : 1;
      if (state.mix) layoutE();
      if (circleStale) { growCircles(); circleStale = false; }
    }
    draw();
    const vT = toM ? matrixBox() : fit(state.mix);
    view = v0; applyView();
    svg.classList.add("unterwegs", "wechsel");
    [layers.gSectors, layers.gEdges, layers.gNodes, layers.gCircleNames, mLayer].forEach((g) => { if (g) g.style.transition = "none"; });
    const o = matrixOff(), geo = MX.geo, units = allAreas.filter((u) => u.g && MX.idx.has(u));
    units.forEach((u) => {
      const i = MX.idx.get(u), rh = MX.rowHead(i), ch = MX.colHead(i);
      u.mx = { x0: u.x, y0: u.y, s1: geo.R_SYM / (u.r || geo.R_SYM), row: { x: rh.x + o.x, y: rh.y + o.y }, col: { x: ch.x + o.x, y: ch.y + o.y } };
      const copy = u.g.cloneNode(true);
      copy.classList.add("matrix-kopie");
      copy.style.pointerEvents = "none";
      layers.gNodes.insertBefore(copy, layers.gNodes.firstChild);
      u.mx.copy = copy;
    });
    const bands = [...G.edges.areas.values()].filter((e) => e.path && MX.idx.has(e.from) && MX.idx.has(e.to)).map((e) => {
      const src = bandPts(e, GEO.areas), b = MX.cellBox(MX.idx.get(e.from), MX.idx.get(e.to));
      const sq = [{ x: b.x + o.x, y: b.y + o.y }, { x: b.x + b.w + o.x, y: b.y + o.y }, { x: b.x + b.w + o.x, y: b.y + b.h + o.y }, { x: b.x + o.x, y: b.y + b.h + o.y }];
      return { e, src, dst: matchLoop(src, sq) };
    });
    const smooth = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
    const lerp = (a, b, t) => a + (b - a) * t;
    const frame = (p, e) => {
      units.forEach((u) => {
        const m = u.mx, s = lerp(1, m.s1, p);
        u.g.setAttribute("transform", `translate(${lerp(m.x0, m.row.x, p).toFixed(1)},${lerp(m.y0, m.row.y, p).toFixed(1)}) scale(${s.toFixed(3)})`);
        m.copy.setAttribute("transform", `translate(${lerp(m.x0, m.col.x, p).toFixed(1)},${lerp(m.y0, m.col.y, p).toFixed(1)}) scale(${s.toFixed(3)})`);
        m.copy.style.opacity = p > 0.01 ? 1 : 0;
      });
      bands.forEach((b) => b.e.path.setAttribute("d", "M" + b.src.map((a, i) => fmt({ x: lerp(a.x, b.dst[i].x, p), y: lerp(a.y, b.dst[i].y, p) })).join("L") + "Z"));
      layers.gSectors.style.opacity = (1 - smooth(p / 0.6)).toFixed(3);
      if (layers.gCircleNames) layers.gCircleNames.style.opacity = layers.gSectors.style.opacity;
      layers.gEdges.style.opacity = (1 - smooth((p - 0.75) / 0.25)).toFixed(3);
      layers.gNodes.style.opacity = (1 - smooth((p - 0.85) / 0.15)).toFixed(3);
      mLayer.style.opacity = smooth((p - 0.55) / 0.45).toFixed(3);
      svg.style.setProperty("--namen", (1 - smooth(p / 0.3)).toFixed(3));
      view = { x: lerp(v0.x, vT.x, e), y: lerp(v0.y, vT.y, e), w: lerp(v0.w, vT.w, e), h: lerp(v0.h, vT.h, e) };
      applyView();
    };
    frame(toM ? 0 : 1, 0);
    const t0 = performance.now();
    const step = (now) => {
      const x = Math.min(1, (now - t0) / (1400 * SLOW())), e = ease(x);
      frame(toM ? e : 1 - e, e);
      if (x < 1) { requestAnimationFrame(step); return; }
      animating = false; matrixAnim = false;
      if (toM) state.layout = "matrix";
      svg.classList.remove("unterwegs", "wechsel");
      svg.style.removeProperty("--namen");
      units.forEach((u) => { delete u.mx; });
      redraw();
    };
    requestAnimationFrame(step);
  }
  // tooltip on the pale area of a group
  function groupTip(path, F) {
    path.dataset.group = F.key;
    // only the name of the group (user, 5 November 2026)
    path.addEventListener("mouseenter", (ev) => { tip.textContent = F.name; tip.hidden = false; moveTip(ev); });
    path.addEventListener("mousemove", moveTip);
    path.addEventListener("mouseleave", () => { tip.hidden = true; });
  }
  controls.addEventListener("change", (ev) => {
    const t = ev.target;
    // the radio buttons of the edges act on the map; while zoomed area-zoom.js takes them (edges inside the area)
    if (t.id === "c-min") { const v = Math.max(1, Math.min(20, Math.round(+t.value) || 1)); if (v !== state.min[state.level]) { state.min[state.level] = v; refresh({ bands: true }); } }
    else if (t.id === "c-alt") { state.alt = t.checked; redraw(); }
    // labels: "areas" hides the names of the areas and of the groups together (and inside a zoomed area those of the
    // classes and of the neighbours), "nodes" the names of the nodes inside a zoomed area; the names are placed again
    else if (t.id === "c-names-groups") { svg.classList.toggle("ohne-gruppennamen", !t.checked); writeHash(); applyView(); }
    else if (t.id === "c-names-areas") { svg.classList.toggle("ohne-namen", !t.checked); writeHash(); applyView(); }
    else if (t.id === "c-names-classes") { svg.classList.toggle("ohne-klassennamen", !t.checked); writeHash(); applyView(); }
    else if (t.id === "c-labels-nodes") { svg.classList.toggle("ohne-knotennamen", !t.checked); writeHash(); applyView(); }
    else if (t.id === "c-numbers") { state.numbers = t.checked; paintMatrix(); writeHash(); }
    else if (t.id === "c-lines") { svg.classList.toggle("ohne-grenzen", !t.checked); writeHash(); }
    else if (t.id === "c-grid") { state.grid = t.checked; setGrid(); if (hooks.afterRefresh) hooks.afterRefresh({ grid: true }); update(); }
    else if (t.id === "c-gap") { if (+t.value !== state.gap) { state.gap = +t.value; refresh({ sectors: true, points: true }); } }
    else if (t.id === "c-bysize") {
      state.bysize = t.checked;
      // on the map the points grow or shrink in an animation of 0.5 s (user, 5 November 2026); the places stay
      if (!(state.level === "areas" && AL && state.mix === 1)) { resize(); return; }
      cancelAnimationFrame(sizeAnim);
      const from = sizeMix != null ? sizeMix : state.bysize ? 0 : 1, to = state.bysize ? 1 : 0, t0 = performance.now();
      const step = (now) => {
        const a = Math.min(1, (now - t0) / 500), e = a < 0.5 ? 2 * a * a : 1 - 2 * (1 - a) * (1 - a);
        sizeMix = from + (to - from) * e;
        if (a < 1) { refresh({ points: true }); sizeAnim = requestAnimationFrame(step); } else { sizeMix = null; resize(); }
      };
      sizeAnim = requestAnimationFrame(step);
    }
    else if (t.id === "c-scale") { state.scale = +t.value; resize(); }
  });
  // A change of the size of the points (todo B106): on the map the places stay, only the points, their names and the ends
  // of the bands change; on the circle (A) its radius is computed again and the points and arcs are moved. The circle
  // is grown again only when it is shown (circleStale), so that the frame of the map does not change.
  function resize() {
    document.body.classList.remove("marken-shades", "marken-shapes", "marken-symbols");
    document.body.classList.add("marken-" + state.marks);
    if (state.level === "areas" && AL && state.mix === 1) { circleStale = true; refresh({ points: true }); }
    else refresh({ points: true, sectors: true, circle: true });
  }
  let gapFrame = 0, scaleFrame = 0;
  controls.addEventListener("input", (ev) => {
    // every slider acts while it is dragged (user, 7 November 2026), once per frame
    if (ev.target.id === "c-scale") {
      const w = document.getElementById("c-scale-wert"); if (w) w.textContent = (+ev.target.value).toFixed(1);
      if (!scaleFrame) scaleFrame = requestAnimationFrame(() => { scaleFrame = 0; const x = +document.getElementById("c-scale").value; if (x !== state.scale) { state.scale = x; resize(); } });
      return;
    }
    // size of all names (user, 6 November 2026: "Slider vergrößert/verkleinert alle Schriften gleicher Art"): acts while
    // the slider is dragged; only the CSS variable changes, the places stay
    if (ev.target.id === "c-fontsize") {
      state.fontSize = +ev.target.value;
      const w = document.getElementById("c-fontsize-wert"); if (w) w.textContent = state.fontSize.toFixed(1);
      svg.style.setProperty("--gnf", state.fontSize); writeHash(); return;
    }
    // gap acts while the slider is dragged (user, 5 November 2026), once per frame
    if (ev.target.id === "c-gap") {
      const w = document.getElementById("c-gap-wert"); if (w) w.textContent = ev.target.value;
      const v = +ev.target.value;
      if (v !== state.gap && !gapFrame) gapFrame = requestAnimationFrame(() => { gapFrame = 0; const x = +document.getElementById("c-gap").value; if (x !== state.gap) { state.gap = x; refresh({ sectors: true, points: true }); } });
      return;
    }
    if (ev.target.id !== "c-min") return;
    const v = Math.round(+ev.target.value);
    if (!(v >= 1 && v <= 20) || v === state.min[state.level]) return;
    state.min[state.level] = v;
    refresh({ bands: true });
  });
  function redraw() {
    document.body.classList.remove("marken-shades", "marken-shapes", "marken-symbols");
    document.body.classList.add("marken-" + state.marks);
    draw(); drawControls(); update();
  }
  function setLevel(level) {
    if (level !== "areas" && level !== "classes") level = "areas";
    if (level === state.level) return;
    state.level = level;
    state.sel = null;
    if (state.pair && !(G.units.areas.has(state.pair.from) && G.units.areas.has(state.pair.to))) state.pair = null;
    redraw();
  }
  document.getElementById("legend").innerHTML =
    (AL ? block("Groups", AL.GROUPS.map((F) => `<span class="gruppe-legende"><i style="background:${F.color}"></i><b>${esc(F.name)}</b></span>` + F.folders.map((f) => {
      const a = (window.GRAPH_AREAS || []).find((x) => x.folder === f) || { name: f };
      const mark = `<svg class="mini" viewBox="-12 -12 24 24"><circle r="10" fill="${AL.shade(f)}" class="m-shades"/><path d="${AL.shapePath(AL.shapeOf(f), 7)}" fill="${F.color}" class="m-shapes"/><circle r="11" fill="${F.color}" class="m-symbols"/>${typeof AL.SYMBOL[f] === "object" ? `<g class="m-symbols">${AL.symbolMarkup(AL.SYMBOL[f], 11, F.color)}</g>` : `<text class="symbol m-symbols" style="font-size:${(AL.SYMBOL[f] || "").length > 2 ? 9 : (AL.SYMBOL[f] || "").length > 1 ? 11 : 14}px">${AL.SYMBOL[f] || ""}</text>`}</svg>`;
      return `<span class="gebiet-legende">${mark}${esc(a.name)} <span class="msc">${esc(a.msc || "")}</span></span>`;
    }).join("")), { closed: true }) : "") +
    block("Meaning of the kinds", G.KINDS.map((k) => `<span><i style="background:${k.color}"></i><b>${k.name}:</b> ${k.text}</span>`), { closed: true }) +
    block("Points, bands and colours", [
      `<span class="hinweis">Each point is an area of these graphs or, at the level of MSC classes, one of its classes (the first MSC class of a concept or theorem); its size grows with the number of its concepts and theorems.</span>`,
      `<span class="hinweis">A band leads from X to Y when Y uses X. It is wide at X and narrow at Y; its width grows with the number of single edges (square root).</span>`,
      `<span><i style="background:color-mix(in srgb, #9a9286 22%, #fbfaf6);border:2px solid #9a9286"></i>Grey, pale inside: an MSC main class without a folder of these graphs; its concepts and theorems stand provisionally in other folders. They show where folders are missing.</span>`,
      `<span class="hinweis">A click on a point marks it with its neighbours and lists the connections in the panel, each with its single edges. A click on a band or on a number of the table marks that connection. Escape or a click beside the points clears the marking.</span>`,
    ], { closed: true });

  // ------------------------------------------------------------ search
  const searchBox = document.getElementById("search"), resultList = document.getElementById("search-results");
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  let active = 0;
  function showHits() {
    const words = norm(searchBox.value).split(/\s+/).filter(Boolean);
    if (!words.length) { resultList.innerHTML = ""; return; }
    const hits = GROUPS[state.level].flat().filter((u) => { const s = norm(u.name + " " + u.code); return words.every((w) => s.includes(w)); }).slice(0, 10);
    active = 0;
    resultList.innerHTML = hits.length ? hits.map((u, i) => `<li role="option" data-key="${u.key}" class="${i ? "" : "aktiv"}"><i style="background:${u.gray ? "color-mix(in srgb, #9a9286 22%, #fbfaf6)" : u.color}"></i>${esc(u.label)}</li>`).join("") : `<li class="meta">nothing found</li>`;
  }
  function choose(key) { searchBox.value = ""; showHits(); select(key); }
  searchBox.addEventListener("input", showHits);
  searchBox.addEventListener("keydown", (ev) => {
    const items = [...resultList.querySelectorAll("li[data-key]")];
    if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
      ev.preventDefault();
      if (!items.length) return;
      active = (active + (ev.key === "ArrowDown" ? 1 : items.length - 1)) % items.length;
      items.forEach((li, i) => li.classList.toggle("aktiv", i === active));
    } else if (ev.key === "Enter") { ev.preventDefault(); if (items[active]) choose(items[active].dataset.key); }
    else if (ev.key === "Escape") { searchBox.value = ""; showHits(); }
  });
  resultList.addEventListener("mousedown", (ev) => { const li = ev.target.closest("li[data-key]"); if (li) { ev.preventDefault(); choose(li.dataset.key); } });
  searchBox.addEventListener("blur", () => setTimeout(() => { resultList.innerHTML = ""; }, 100));

  // ------------------------------------------------------------ address
  function writeHash() {
    const parts = ["level=" + state.level];
    if (AL && AL.GROUPING !== "msc") parts.push("fields=" + AL.GROUPING);
    if (state.layout === "circle" || state.layout === "matrix") parts.push("layout=" + state.layout);
    if (!state.numbers) parts.push("numbers=0");
    if (svg.classList.contains("ohne-namen")) parts.push("names=0");
    if (svg.classList.contains("ohne-klassennamen")) parts.push("classnames=0");
    if (svg.classList.contains("ohne-knotennamen")) parts.push("nodenames=0");
    if (state.grid) parts.push("grid=1");
    if (svg.classList.contains("ohne-grenzen")) parts.push("lines=0");
    if (state.bg !== "blue") parts.push("bg=" + state.bg);
    if (state.gap !== 0) parts.push("gap=" + state.gap);
    if (state.organic) parts.push("borders=organic");
    if (!state.bysize) parts.push("size=same");
    if (state.scale !== 1) parts.push("scale=" + state.scale);
    if (state.fontSize !== 1) parts.push("fontsize=" + state.fontSize);
    // the chips of the edges only when different from the default "proof" (step S1); none chosen: uses=none
    if (!(state.kinds.size === 1 && state.kinds.has("proof"))) parts.push("uses=" + (state.kinds.size ? [...state.kinds].join(",") : "none"));
    if (state.show.size) parts.push("show=" + ["theorems", "concepts", "edges"].filter((k) => state.show.has(k)).join(","));
    if (state.min[state.level] !== (state.level === "areas" ? 3 : 2)) parts.push("min=" + state.min[state.level]);
    if (hooks.hashParts) parts.push(...hooks.hashParts());
    if (state.sel) parts.push("sel=" + encodeURIComponent(state.sel));
    if (state.sel && state.selBy === "point") parts.push("dir=" + state.dir);
    else if (state.pair) parts.push("pair=" + encodeURIComponent(state.pair.from + ">" + state.pair.to));
    const h = "#" + parts.join("&");
    if (location.hash !== h) history.replaceState(null, "", h);
  }
  function fromHash() {
    const q = new Map(location.hash.slice(1).split("&").filter(Boolean).map((p) => { const i = p.indexOf("="); return [p.slice(0, i), decodeURIComponent(p.slice(i + 1))]; }));
    // the level of MSC classes is no longer offered on this page (user, 5 November 2026); #level=classes is ignored
    const level = "areas";
    state.level = level;
    if (AL) {
      state.layout = q.get("layout") === "circle" ? "circle" : q.get("layout") === "matrix" && MX ? "matrix" : "e2"; state.mix = state.layout === "circle" ? 0 : 1;
      state.numbers = q.get("numbers") !== "0";
      // one switch for each kind of name (7 November 2026): groups, areas, classes, entities
      // groupnames=0 of older addresses is ignored (the names of the groups stand only in the legend)
      svg.classList.remove("ohne-gruppennamen");
      svg.classList.toggle("ohne-namen", q.get("names") === "0");
      svg.classList.toggle("ohne-klassennamen", q.get("classnames") === "0");
      svg.classList.toggle("ohne-knotennamen", q.get("nodenames") === "0");
      state.grid = q.get("grid") === "1";
      svg.classList.toggle("ohne-grenzen", q.get("lines") === "0");
      setBg(["white", "black"].includes(q.get("bg")) ? q.get("bg") : "blue");
      state.gap = q.has("gap") ? Math.max(0, Math.min(40, Math.round(+q.get("gap")) || 0)) : 0;
      state.organic = q.get("borders") === "organic";
      state.fontSize = Math.max(0.5, Math.min(2.5, +q.get("fontsize") || 1));
      state.kinds = q.has("uses") ? new Set(q.get("uses").split(",").filter((k) => USED_KINDS.some((u) => u.key === k))) : new Set(["proof"]);
      state.show = new Set((q.get("show") || "").split(",").filter((k) => ["theorems", "concepts", "edges"].includes(k)));
      svg.style.setProperty("--gnf", state.fontSize);
      const marks = "symbols", bysize = q.get("size") !== "same", scale = Math.max(0.4, Math.min(10, +q.get("scale") || 1));
      if (marks !== state.marks || bysize !== state.bysize || scale !== state.scale) { Object.assign(state, { marks, bysize, scale }); growCircles(); }
    }
    if (q.has("min")) state.min[level] = Math.max(1, Math.min(20, +q.get("min") || 1));
    state.sel = q.has("sel") && G.units[level].has(q.get("sel")) ? q.get("sel") : null;
    state.selBy = state.sel ? (q.get("dir") === "in" || q.get("dir") === "out" ? "point" : "area") : null;
    state.dir = q.get("dir") === "out" ? "out" : "in";
    const p = q.has("pair") ? q.get("pair").split(">") : null;
    state.pair = !state.sel && p && p.length === 2 ? { from: p[0], to: p[1] } : null;
    // the toolbar first: its height decides the size of the picture the map is fitted into (todo B123)
    drawControls();
    draw();
    drawControls();
    update();
    if (hooks.fromHash) hooks.fromHash(q);
    // update() wrote the address before the hooks had read their parameters (imp, kind, inner …); on the first load write it
    // again, otherwise these parameters were dropped from the address
    if (!fromHash.done) { fromHash.done = true; writeHash(); }
  }
  // Zoom into an area (todo B101 step 1, user, 5 November 2026): shared_scripts/area-zoom.js, loaded before this file,
  // defines window.AREA_ZOOM; it gets the parts of this page it needs and returns its hooks (afterDraw, onView,
  // afterControls, hashParts, fromHash, theorem)
  if (window.AREA_ZOOM && AL && window.AREA_CELLS) Object.assign(hooks, window.AREA_ZOOM({
    svg, state, G, allAreas, layoutE, tip, moveTip, select, pointSelect, clear, writeHash, draw, drawControls, update,
    dragged, fit, scale, getView: () => view, setView: (v) => { view = v; applyView(); }, controls, panel, refresh: (parts) => refresh(parts), areaTip, proofBands,
    isMap: () => state.level === "areas" && state.layout === "e2" && state.mix === 1 && !animating,
  }));
  // Cards that can be moved at their head (user, 7 November 2026: "Legende und Karte rechts verschiebbar", "Ziehen
  // funktioniert für alle drei Karten nicht"): the legend (row "Expand all · Collapse all"), the card of an entity (row
  // "‹ Back" and ×) and the panel "Display" (row "Display" and ×), outside their buttons. Each keeps its place until the
  // page is loaded again (also when the card shows another node or the panel is drawn again; "Reset" loads the page again
  // and so gives the defaults), and stays wholly inside the picture. The offset is a CSS variable on the root element
  // (--zieh-<name>-x/-y, property translate of .schwebe-karte), so that cards drawn again keep it. While a card does not
  // lie at its border, the class <name>-frei on the root element takes away its room (zoom buttons; freeRect in
  // area-zoom.js reads the actual places).
  const DRAG_CARDS = [["lg", ".legende-gruppen", ".lg-kopf", "left"], ["ik", ".infokarte", ".ik-kopf", "right"], ["dp", "#c-panel", ".pkopf", "right"], ["gk", ".beweis-gebiete-karte", ".gk-kopf", "none"]];
  const dragOff = { lg: { x: 0, y: 0 }, ik: { x: 0, y: 0 }, dp: { x: 0, y: 0 }, gk: { x: 0, y: 0 } };
  const rootStyle = document.documentElement.style;
  const setDrag = (name) => { rootStyle.setProperty(`--zieh-${name}-x`, dragOff[name].x + "px"); rootStyle.setProperty(`--zieh-${name}-y`, dragOff[name].y + "px"); };
  document.addEventListener("mousedown", (ev) => {
    if (ev.button !== 0 || ev.target.closest("button, a, input, select, label, summary")) return;
    const d = DRAG_CARDS.find(([, cardSel, headSel]) => ev.target.closest(cardSel + " " + headSel));
    if (!d) return;
    const [name, cardSel, , side] = d, el0 = ev.target.closest(cardSel), B = box.getBoundingClientRect(), r0 = el0.getBoundingClientRect();
    const start = { x: ev.clientX, y: ev.clientY, ox: dragOff[name].x, oy: dragOff[name].y };
    ev.preventDefault();
    document.body.classList.add("karte-ziehen");
    const move = (e) => {
      // the card wholly inside the picture: its rectangle at the start, moved by the mouse, clamped to the picture
      let dx = e.clientX - start.x, dy = e.clientY - start.y;
      dx = Math.max(B.left - r0.left, Math.min(B.right - r0.right, dx));
      dy = Math.max(B.top - r0.top, Math.min(B.bottom - r0.bottom, dy));
      dragOff[name] = { x: start.ox + dx, y: start.oy + dy };
      setDrag(name);
    };
    const up = () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseup", up);
      document.body.classList.remove("karte-ziehen");
      const r = el0.getBoundingClientRect(), B1 = box.getBoundingClientRect();
      // the card "Areas of this proof" (todo B137) takes no room from the free picture wherever it lies
      if (side !== "none") document.documentElement.classList.toggle(name + "-frei", side === "left" ? r.left - B1.left >= 40 : B1.right - r.right >= 40);
    };
    document.addEventListener("mousemove", move);
    document.addEventListener("mouseup", up);
  });
  window.AREA_CARDS = { offsets: () => JSON.parse(JSON.stringify(dragOff)) };
  window.addEventListener("hashchange", fromHash);
  fromHash();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => draw());

  // for tests and preview images
  window.AREA_GRAPH = {
    data: G, state, select, selectPair, clear, setLevel, setLayout, matrix: MX,
    animating: () => animating,
    level: () => state.level,
    // strength of the edge of a kind between two nodes of the current level (0 if none)
    count: (kind, from, to) => { const e = G.edges[state.level].get(kind + "|" + from + "|" + to); return e ? e.singles.length : 0; },
    edges: (level) => [...G.edges[level || state.level].values()].map((e) => ({ kind: e.kind, from: e.from.key, to: e.to.key, n: e.singles.length, alt: e.alt })),
    units: (level) => GROUPS[level || state.level].flat().map((u) => ({ key: u.key, label: u.label, n: u.items.length, gray: !!u.gray })),
    // square picture without names and sidebars (preview images)
    preview() {
      svg.classList.add("ohne-namen", "vorschau");
      let R = GEO[state.level].R + (state.level === "classes" ? 30 : 50);
      const EL = state.level === "areas" && state.mix > 0 && posE[state.frame];
      if (EL) R = Math.max(...EL.res.cells.map((c) => Math.hypot(c.x, c.y))) * EL.scale + 30;
      view = { x: -R, y: -R, w: 2 * R, h: 2 * R }; applyView();
    },
    // names of the groups on the map: kind (outer, inner, leader), place, centre and cells of the group
    groupLabels: () => groupLabelInfo.map((g) => ({ key: g.key, name: g.name, kind: g.kind, x: g.x, y: g.y, cx: g.cx, cy: g.cy, from: g.from, cells: g.cells })),
    // E2 for tests: positions (unscaled cell units) and the measures' inputs
    e2: () => { const EL = layoutE(); return EL ? { positions: EL.res.positions, keys: allAreas.map((u) => u.key), stats: { groupsConnected: EL.res.stats.groupsConnected, unitsConnected: EL.res.stats.unitsConnected } } : null; },
  };
})();
