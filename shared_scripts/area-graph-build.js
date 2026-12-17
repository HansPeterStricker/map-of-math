// Counting of the graph of the areas (graphs/areas.html, G3): the nodes (areas, classes) and the edges between them from
// the concept, theorem and method data of all folders (list in shared_scripts/areas.js), for the kinds def, stmt, proof,
// method, theory, analogy, conditional and msc (description in the head of area-graph.js). Moved unchanged out of area-graph.js (todo B164, plan
// reports/2026-11-10 B164 Umbau area-zoom/plan.md, task 21; spec spec.md there, section 4).
//   State: none.
//   No create: the file sets window.AREA_GRAPH_BUILD = build as before, because it also runs in Node (tests/area-clusters.js)
//   and on the sketches skizzen/area-layouts.html and skizzen/area-matrix.html.
//   build(W): W is the window with GRAPH_AREAS and the data of the folders; returns { folders, items, units, edges, singles,
//   home, missing, KINDS, mIndex }.
// Loaded after the data and shared_scripts/areas.js, before area-graph.js, which calls window.AREA_GRAPH_BUILD(window).
(function () {
  "use strict";
  // The one table of the kinds of edges (todo B295, K4): besides key, short and colour every kind names
  //   name       its one name, "<source> in <use>": the segment of the panel "Relations", the line "Edges" of the kind switched
  //              on, the legend "Meaning of the kinds", the sum row and the cells of the matrix and the context menu (todo
  //              B1121, decisions 1 a, 3 b, 4 a)
  //   tip        its one tooltip, one sentence with meaning and direction, drawn by edgeTip of area-toolbar-common.js in the
  //              panel and in the line "Edges"; also the legend "Meaning of the kinds" and the context menu (todo B1121,
  //              decisions 2 a, 4 a)
  //   text       the meaning of a band between two areas X and Y (the tooltip of a band, area-graph-bands.js)
  //   inside     its name inside an area and in the address of older links ("statement" for stmt); a kind without it (msc)
  //              is no kind of edges between nodes
  //   ends       the kinds of nodes at its two ends, from → to (the sign of its chip, NODE_SHAPES); both ends a concept or
  //              a statement: an edge between the nodes of the inside of an area
  //   pair       the two ends in words (aria-label of its segment; labels of the context menu at areas and subareas)
  //   verb       "<from> → <verb> <to>" in the list of the single edges (area-graph-select.js)
  //   out, in    its meaning seen from one node, in the line "Edges" (area-node-count.js; todo B1048; user, 8 December 2026,
  //              S442/S443: the wording of the groups of a selection, "Rests on …", "Used by"): out where the node is the
  //              used end (the arrow leaves it), in where it is the using end; in reads "Rests on (…)" except at theories
  //              (todo B1121, decision 5 a)
  //   weight     whether its single edges weigh in the order of the areas on the circle and in the rows of the matrix
  //              (the methods, todo B152, do not, so that the map stays as it was)
  //   whenUsed   true: the kind has a chip only when the data have at least one single edge of it (area-graph.js, USED_KINDS)
  // The modules of the page read these fields; the groups of nodes a kind shows and needs when switched on stand in the
  // one table EDGE_GROUPS of area-show-rules.js, with the rules of the buttons (todo B936). tests/test-edge-kind-tables.js checks that every kind has all of them.
  const KINDS = [
    { key: "def", name: "Concepts in definitions", short: "definitions", text: "a concept of X is used in a definition in Y", color: "#d08a2c",
      inside: "def", ends: ["objekt", "objekt"], pair: "Concept → Concept", verb: "in the definition of", out: "Used in definitions", in: "Rests on (concepts in its definition)", weight: true,
      tip: "Joins a concept to every concept whose definition uses it." },
    { key: "stmt", name: "Concepts in statements", short: "statements", text: "a concept of X occurs in a statement of Y", color: "#3f7fbf",
      inside: "statement", ends: ["objekt", "theorem"], pair: "Concept → Statement", verb: "in the statement of", out: "Used in statements", in: "Rests on (concepts in its statement)", weight: true,
      tip: "Joins a concept to every statement and conjecture that uses it." },
    { key: "proof", name: "Statements in proofs", short: "proofs", text: "a statement of X is a premise of a proof of a statement of Y", color: "#c8485a",
      inside: "proof", ends: ["theorem", "theorem"], pair: "Statement → Statement", verb: "in a proof of", out: "Used in proofs", in: "Rests on (premises)", weight: true,
      tip: "Joins a statement to every statement whose proof uses it as a premise." },
    // the colour of the chip Method → Statement (area-toolbar-*.js METHOD_COLOUR is the same value)
    { key: "method", name: "Methods in proofs", short: "methods", text: "a method of X is used in a proof of a statement of Y", color: "#2e8b57",
      inside: "method", ends: ["method", "theorem"], pair: "Method → Statement", verb: "in a proof of", out: "Used in proofs", in: "Rests on (methods)", weight: false,
      tip: "Joins a method to every statement whose proof uses it." },
    // the kind at theories and programs (todo B314, stage 2; user, 14 November 2026: "X IST WIRKLICH ein X und steht für
    // Concept, Staement, methode. Die kanten bündeln alle betiehungen"; "Wir lassen es trotzdem beim Knopf x -> T, aber nur einer. Aber
    // kein Pfeilspitzen wo es nicht nötig ist"): one chip X → Theory, the end "x" drawn as the letter X; its lines carry no
    // arrow head (ARROW_KINDS of area-model.js); the single edges are those of AREA_DATA.theoryIndex
    // named "Theories" since todo B1392 (decision 1 a; before "Members of theories"): its lines carry the colours of the groups of
    // the line "Edges" of a selected theory (THEORY_RELATIVES.edgeGroup), and the relations between two theories are drawn with it
    { key: "theory", name: "Theories", short: "theories", text: "a concept, statement or method of X belongs to a theory of Y or uses it", color: "#6f58b8",
      inside: "theory", ends: ["x", "theory"], pair: "Any entity → Theory", verb: "belongs to or uses", out: "Belongs to theories", in: "Members", weight: false,
      tip: "Joins a theory or program to its central statements, its members, the concepts it is formulated with and everything that uses it, and to the theories it builds on, belongs to or is related to. Each group in its own colour, as for a selected theory." },
    // the analogies (todo B178, B377.7, B566; graphs/DATENMODELL.md 2.8): the rows of the dictionaries and the pairs of two
    // theories, without a direction (undirected: no arrow heads, bands of one width, a wavy line, edgeCurve of area-util.js); counted once per pair
    // and without weight for the order of the areas; the colour is the one of RELATION_KINDS.analogy (relation-kinds.js)
    { key: "analogy", name: "Analogies", short: "analogies", text: "a subarea, theory, statement or concept of X is analogous to one of Y", color: "#d65db1",
      inside: "analogy", ends: ["theorem", "theorem"], pair: "Subarea – Subarea, Theory – Theory, etc.", verb: "analogous to", out: "Analogies", in: "Analogies", weight: false, undirected: true,
      tip: "Joins two subareas, theories, statements or concepts that correspond to each other without logical dependence." },
    // the conditional premises (todo B610.4, decision F13 a of B610; graphs/DATENMODELL.md 2.3): the premises that make a proof
    // conditional (FORMAL_AI.conditionalOf: conjectures, and statements with only claimed proofs) count only here, not under
    // "proof"; the other premises of a conditional proof stay under "proof". No weight, so that the map stays as it was; a chip
    // only once a conditional proof exists (whenUsed)
    { key: "conditional", name: "Conjectures in conditional proofs", short: "conditional proofs", text: "a conjecture of X is assumed in a conditional proof of a statement of Y", color: "#a89f00",
      inside: "conditional", ends: ["conjecture", "theorem"], pair: "Conjecture → Statement", verb: "assumed in a conditional proof of", out: "Assumed in proofs", in: "Rests on (conjectures)", weight: false, whenUsed: true,
      tip: "Joins a conjecture, or a statement with only claimed proofs, to every statement with a conditional proof that assumes it." },
    { key: "msc", name: "Shared classification", text: "a node of Y also carries an MSC class whose home is X", color: "#5f9a3a", weight: true,
      tip: "Joins an area to every area with a node that also carries an MSC class of the first area." },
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
    // an id with the prefix of its home folder: the one rule of area-data.js (todo B341, finding R10 of the review B295); a
    // page that loads this file without area-data.js (sketches, tests) gets the same rule here
    const hasPrefix = (W.AREA_DATA && W.AREA_DATA.hasPrefix) || ((id) => /^[a-z]+:/.test(String(id)));
    const missing = [];
    // the folders of the register whose data the page has loaded; colours of the classes from the register (todo B381)
    const folders = W.GRAPH_AREAS.filter((a) => W[a.concepts] && W[a.theorems]).map((a, i) => {
      return { i, folder: a.folder, name: a.name, msc: a.msc, mscText: a.mscText, codes: a.msc.split(/,\s*/), prefix: a.prefix, note: a.note, colors: a.colors || {}, C: W[a.concepts], T: W[a.theorems], M: a.methods ? W[a.methods] : null, Y: a.theories ? W[a.theories] : null, R: a.relations ? W[a.relations] : null, color: ORIGIN_COLORS[a.prefix] || "#8a7f6e" };
    });
    const items = [], cIndex = new Map(), tIndex = new Map();
    folders.forEach((f) => {
      (f.C ? f.C.concepts : []).forEach((d) => { if (hasPrefix(d.id)) return; const it = { type: "c", id: d.id, d, f }; items.push(it); cIndex.set(f.prefix + ":" + d.id, it); });
      (f.T ? f.T.theorems : []).forEach((d) => { if (hasPrefix(d.id)) return; const it = { type: "t", id: d.id, d, f }; items.push(it); tIndex.set(f.prefix + ":" + d.id, it); });
    });
    const clsOf = (d) => (d.msc && d.msc[0]) || (/^\d\d[A-Z]/.test(d.subarea) ? d.subarea.slice(0, 3) : "00A");
    // home folder of a class
    const counts = new Map();
    items.forEach((it) => {
      if (it.d.subarea === "basic") return;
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
    const grayUnit = (level, m) => unit(level, "msc." + m, () => ({ gray: true, main: m, code: m, areaKey: "msc." + m, label: mainName(m).split(";")[0], name: mainName(m), color: "#9a9286" }));
    const otherUnit = (level) => unit(level, "msc.other", () => ({ gray: true, other: true, main: "other", code: "oth", areaKey: "msc.other", label: "Other MSC classes", name: "Other MSC classes without a folder and without nodes", color: "#9a9286", codes: new Set() }));
    const areaUnit = (f) => unit("areas", f.prefix, () => ({ folder: f, code: f.prefix, areaKey: f.prefix, label: f.name, name: f.name, note: f.note, color: f.color }));
    const className = (f, cls) => {
      for (const g of [f].concat(folders)) for (const A of [g.C && g.C.subareas, g.T && g.T.subareas]) if (A && A[cls]) return A[cls].replace(/^\S+\s+/, "");
      return CLASS_NAMES[cls] || mainName(cls.slice(0, 2));
    };
    const classUnit = (f, cls) => unit("classes", f.prefix + "." + cls, () => ({ folder: f, cls, code: cls, areaKey: f.prefix, label: className(f, cls), name: className(f, cls) + " (" + f.name + ")", color: f.color }));
    items.forEach((it) => {
      const cls = clsOf(it.d);
      const f = it.d.subarea === "basic" ? home(cls) : it.f;
      it.cls = cls;
      it.moved = it.d.subarea === "basic" && !!f;
      it.au = f ? areaUnit(f) : grayUnit("areas", cls.slice(0, 2));
      it.cu = f ? classUnit(f, cls) : grayUnit("classes", cls.slice(0, 2));
      it.au.items.push(it);
      it.cu.items.push(it);
    });
    // colour of a class: the colour its folder gives to the most frequent subarea key of its nodes
    units.classes.forEach((u) => {
      if (u.gray) return;
      const n = new Map();
      u.items.forEach((it) => { if (it.d.subarea !== "basic") n.set(it.d.subarea, (n.get(it.d.subarea) || 0) + 1); });
      const k = [...n.entries()].sort((a, b) => b[1] - a[1])[0];
      u.color = (k && u.folder.colors[k[0]]) || u.folder.colors[u.cls] || u.folder.color;
    });
    // the proof methods (kind "method"): not items (they do not count for the size of an area or class), home is the folder
    // of their file; their class unit only if the class has nodes there (else they count at the level of areas only)
    const mIndex = new Map();
    folders.forEach((f) => ((f.M && f.M.methods) || []).forEach((d) => {
      if (hasPrefix(d.id)) return;
      mIndex.set(f.prefix + ":" + d.id, { type: "m", id: d.id, d, f, au: areaUnit(f), cu: units.classes.get(f.prefix + "." + clsOf(d)) || null });
    }));
    // the theories and programs (kind "theory"): as the methods no items
    const yIndex = new Map();
    folders.forEach((f) => ((f.Y && f.Y.theories) || []).forEach((d) => {
      if (hasPrefix(d.id)) return;
      yIndex.set(f.prefix + ":" + d.id, { type: "y", id: d.id, d, f, au: areaUnit(f), cu: units.classes.get(f.prefix + "." + clsOf(d)) || null });
    }));
    // single edges
    const singles = [];
    const resolve = (index, ref, it) => {
      const key = hasPrefix(ref) ? ref : it.f.prefix + ":" + ref, x = index.get(key);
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
        // the premises of each proof: every node of the data its proof graph uses (PROOF_USES of proof-uses.js, the one rule; todo
        // B678), all proofs; without proof-uses.js (a sketch) the field premises. The premises that make a proof conditional
        // (FORMAL_AI.conditionalOf, the one rule; todo B610.4) count as "conditional", the others as "proof"; without FORMAL_AI
        // (a sketch without formal-ai.js) every premise counts as "proof"
        const PU = W.PROOF_USES || window.PROOF_USES, U = PU ? PU.get(W) : null;
        const P = (d.proofs || []).map((b, i) => { const o = U && b ? U.of(it.f.prefix + ":" + d.id, i) : null; return o ? Object.assign({}, b, { premises: o.keys }) : b; });
        const FA = W.FORMAL_AI || window.FORMAL_AI;
        const C = P.map((b) => (FA && b ? FA.conditionalOf(d, b, (r) => { const x = tIndex.get(hasPrefix(r) ? r : it.f.prefix + ":" + r); return x && x.d; }) : []));
        const plain = (i) => ((P[i] || {}).premises || []).filter((r) => !C[i].includes(r));
        collect(tIndex, it, plain(0), P.slice(1).flatMap((b, j) => plain(j + 1)), "proof");
        if (C.some((c) => c.length)) collect(tIndex, it, C.flat(), [], "conditional");
        if (mIndex.size) collect(mIndex, it, (d.proofs || []).flatMap((p) => p.methods || []), [], "method");
      }
      [...new Set((d.msc || []).slice(1))].filter((c) => c !== it.cls).forEach((c) => singles.push({ kind: "msc", code: c, to: it }));
    });
    // the edges at theories (the rules of AREA_DATA.theoryIndex, counted here from the same fields): one single edge per
    // pair, from x to the theory; a reference without data is left out without a report (check-theories.js reports it)
    if (yIndex.size) {
      const seen = new Set(), at = (index, ref, f) => index.get(hasPrefix(ref) ? ref : f.prefix + ":" + ref), id = (it) => it.type + it.f.prefix + ":" + it.id;
      const add = (from, to) => { if (!from || !to || from === to) return; const a = id(from), b = id(to), k = a < b ? a + "|" + b : b + "|" + a; if (seen.has(k)) return; seen.add(k); singles.push({ kind: "theory", from, to, alt: false }); };
      yIndex.forEach((y) => {
        const d = y.d, M = d.members || {};
        (M.concepts || []).concat(d.concepts || [], d.isA || []).forEach((r) => add(at(cIndex, r, y.f), y));
        (M.theorems || []).concat(d.central || []).forEach((r) => add(at(tIndex, r, y.f), y));
        (M.methods || []).forEach((r) => add(at(mIndex, r, y.f), y));
        // the part before the whole, the used theory before the one building on it (AREA_DATA.theoryIndex, todo B377.7)
        [].concat(d.partOf || []).forEach((r) => add(y, at(yIndex, r, y.f)));
        (d.uses || []).forEach((r) => add(at(yIndex, r, y.f), y));
      });
      items.forEach((it) => (it.d.theories || []).concat(it.type === "t" ? (it.d.proofs || []).flatMap((p) => p.theories || []) : []).forEach((r) => add(it, at(yIndex, r, it.f))));
      mIndex.forEach((m) => (m.d.theories || []).forEach((r) => add(m, at(yIndex, r, m.f))));
    }
    // the analogies (kind "analogy", todo B377.7): every pair of data/relations.js once, from relations and from the pairs of the
    // analogies between subareas; the ends in a fixed order (folder in GRAPH_AREAS, then id); an end without data goes to missing.
    // Only the rows of a dictionary and the pairs of two theories count (todo B566; as AREA_DATA.analogyShown)
    const anyIndex = (ref) => (hasPrefix(ref) ? tIndex.get(ref) || cIndex.get(ref) || yIndex.get(ref) : null);
    folders.forEach((f) => {
      if (!f.R) return;
      // with the pairs of a dictionary between two theories (todo B486, P1)
      const dicts = (f.R.subareaAnalogies || []).concat((f.R.relations || []).filter((r) => r.kind === "analogy" && Array.isArray(r.pairs)));
      const pairs = (f.R.relations || []).filter((r) => r.kind === "analogy").map((r) => ({ a: r.a, b: r.b, text: r.text, analogy: null }))
        .concat(dicts.flatMap((A) => (A.pairs || []).map((p) => ({ a: p.a, b: p.b, text: p.text, analogy: f.prefix + ":" + A.id }))));
      pairs.forEach((p) => {
        const x = anyIndex(p.a), y = anyIndex(p.b);
        if (!x || !y) { missing.push("analogy " + p.a + " – " + p.b); return; }
        if (x === y || !(p.analogy || (yIndex.get(p.a) === x && yIndex.get(p.b) === y))) return;
        const [from, to] = x.f.i < y.f.i || (x.f.i === y.f.i && x.id < y.id) ? [x, y] : [y, x];
        singles.push({ kind: "analogy", from, to, alt: false, pair: p });
      });
    });
    const undirected = new Set(KINDS.filter((k) => k.undirected).map((k) => k.key));
    // edges per level; an undirected kind has one edge per pair of units, its ends in the order of their keys
    const edges = { areas: new Map(), classes: new Map() };
    const source = (level, s) => {
      if (s.kind !== "msc") return level === "areas" ? s.from.au : s.from.cu;
      const h = home(s.code);
      // a class without folder and without nodes: one grey node "other MSC classes" for all of them
      if (!h) return units[level].has("msc." + s.code.slice(0, 2)) ? grayUnit(level, s.code.slice(0, 2)) : otherUnit(level);
      return level === "areas" ? areaUnit(h) : classUnit(h, s.code);
    };
    singles.forEach((s) => ["areas", "classes"].forEach((level) => {
      let a = source(level, s), b = level === "areas" ? s.to.au : s.to.cu;
      if (!a || !b || a === b) return;
      if (undirected.has(s.kind) && b.key < a.key) [a, b] = [b, a];
      const k = s.kind + "|" + a.key + "|" + b.key;
      let e = edges[level].get(k);
      if (!e) edges[level].set(k, (e = { kind: s.kind, from: a, to: b, singles: [], alt: 0 }));
      e.singles.push(s);
      if (s.alt) e.alt++;
      if (a.other) a.codes.add(s.code);
    }));
    return { folders, items, units, edges, singles, home, missing, KINDS, mIndex };
  }
  // What did not load, as messages (todo B295, R7): a folder of the register whose data did not load (a wrong path, a syntax
  // error in a data file) is left out of the graph by build without a word. G: the result of build(W).
  function loadProblems(W, G) {
    const loaded = new Set(G.folders.map((f) => f.folder)), out = [];
    const absent = (W.GRAPH_AREAS || []).map((a) => a.folder).filter((f) => !loaded.has(f));
    if (absent.length) out.push("graph of areas: no data loaded for " + absent.join(", "));
    return out;
  }
  // The upper bound on the edges drawn with a kind switched on (todo B630, B985; user, 23 November 2026: "Show all edges/nodes dürfen
  // gleichzeitig ON sein, es muss nur dafür gesorgt sein, dass für zu viele Knoten nicht zu viele Kanten gezeichnet werden
  // (die man ohnehin nicht sehen würde)"). Measured at 1280 × 800 with "Show all nodes" and all importances (7907 nodes): one
  // redraw took about 2.3 s without edges, 4.0 s with 2434 edges and 4.8 to 8.4 s with 12 564 edges (Concept → Statement), the
  // load 15 to 17 s without and 23 to 29 s with them. 2000 edges add about 1.5 s. The bound depends on nothing else (not on
  // zoom or window), so the picture stays the same.
  const EDGE_CAP = 2000;
  // capEdges(edges, endsOf, rank, cap = EDGE_CAP): the edges drawn of those that qualify. Not more than cap: the list itself.
  // More: the cap edges whose ends are most important, in the order of the list; ranked by the smaller importance of the two
  // ends, then their sum, then the sum of their ease (6 − difficulty: the easier first), then the key "from>to"
  // (deterministic). endsOf(edge) gives the keys [from, to], rank(key) { imp, ease } or null (an end without data counts as
  // importance 0 and ease 0).
  // The one rule of map and focus (R3), asked by the functions that build the input of the drawers of edges.
  function capEdges(edges, endsOf, rank, cap) {
    const max = cap == null ? EDGE_CAP : cap;
    if (!edges || edges.length <= max) return edges;
    const memo = new Map(), R = (k) => { if (!memo.has(k)) { const r = rank(k); memo.set(k, { imp: (r && r.imp) || 0, ease: (r && r.ease) || 0 }); } return memo.get(k); };
    const scored = edges.map((e, i) => {
      const [a, b] = endsOf(e), A = R(a), Bq = R(b);
      return { i, lo: Math.min(A.imp, Bq.imp), sum: A.imp + Bq.imp, ease: A.ease + Bq.ease, key: a + ">" + b };
    });
    scored.sort((p, q) => q.lo - p.lo || q.sum - p.sum || q.ease - p.ease || (p.key < q.key ? -1 : p.key > q.key ? 1 : p.i - q.i));
    const keep = scored.slice(0, max).map((s) => s.i).sort((p, q) => p - q);
    return keep.map((i) => edges[i]);
  }
  build.loadProblems = loadProblems;
  build.KINDS = KINDS;
  build.EDGE_CAP = EDGE_CAP;
  build.capEdges = capEdges;
  window.AREA_GRAPH_BUILD = build;
})();
