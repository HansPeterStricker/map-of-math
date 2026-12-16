// Shapes of the nodes in all graphs (user, 6 November 2026: variant "Polygons and stars" of skizzen/node-shapes.html).
// Concepts are plain polygons, theorems are stars; the number of points gives the kind of a theorem. Size is reserved
// for importance, colour for the MSC class.
//   concepts  objekt square, eigenschaft triangle, konstruktion pentagon, invariante diamond, morphismus hexagon,
//             einzelobjekt octagon (the sketch had a five-pointed star, which is the shape of a theorem); since 7 November
//             2026 relation a lying rectangle 2 : 1 (two things joined), problem a triangle pointing down (the property
//             turned over: a task instead of a condition)
//   theorems  a circle for every theorem (also an axiom of a theory; todo B333), a conjecture an empty circle (white inside,
//             rim in the colour of the node: outlined(kind) is true); user, 9 November 2026: "Statements sollten Kreise
//             werden und Vermutungen leere Kreise". Until then stars (theorem 5 points, lemma 4, corollary 6, axiom 8); the
//             kind of a statement is now told by the tooltip and the filter "Statement type".
//   methods   a triangle pointing up (kind "method"; user, 10 November 2026; before the wrench M1 of B145, until
//             9 November 2026 a circle)
//   proofs    a filled square, the sign ∎ at the end of a proof (user, 9 November 2026; before the same day the
//             borromean rings of B145, until then the turnstile ⊢). Shaded by the complexity of the proof like the
//             theorems; turning it (the former ⊣ was drawn at 180 + angle) does no harm.
//   concepts  since 9 November 2026 every concept a diamond (user: "Concepte = Raute"); the list above is the former state
// window.NODE_SHAPES.path(kind, r) returns the SVG path (centre 0,0) for the kind of the data; r is the radius of a
// circle of about the same visual weight. Unknown kinds are drawn as a small cross.
// icon(kind, r, colour, rotate) returns the complete SVG markup of the shape (fill or stroke as the kind needs).
(function () {
  "use strict";
  const f = (x) => x.toFixed(2);
  const poly = (n, r, rot) => Array.from({ length: n }, (_, i) => {
    const a = rot + (2 * Math.PI * i) / n;
    return (i ? "L" : "M") + f(r * Math.cos(a)) + "," + f(r * Math.sin(a));
  }).join("") + "Z";
  const UP = -Math.PI / 2;
  // The one table of the kinds of nodes (todo B295, E2 and E4): every kind with
  //   form       its shape: path(kind, r) draws it; form(kind) gives it to node-draw.js, which takes from it the outline for
  //              the hit area and for the room of the names (shapePoly). A kind without an entry has the form "cross".
  //   entity     "concept" or "theorem" for the kinds of the data of concepts and theorems (isTheoremKind); "theory" for the
  //              kinds of data/theories.js
  //   group      the button of the toolbar that shows it (the key of state.show)
  //   one, many  its name in tooltips and cards and in the menus of the kinds (KIND_SHORT, KIND_NAMES of area-model.js)
  //   help       one sentence in the tooltips of the menus (KIND_HELP)
  //   outlined   white inside, the rim in the colour of the node: a statement not proved (user, 9 November 2026:
  //              "Statements sollten Kreise werden und Vermutungen leere Kreise"), a program
  //   fill       a fill of its own, whatever the colour of the area (the light grey of intermediate results and of results
  //              without a node, todo B559.7); fillOf(kind) gives it, node-draw.js uses it in shape() and paint()
  // Derived rows (todo B371, step B371.7; plan reports/B371 2026-11-16 Begonnen nicht abgeschlossen/plan.md, section
  // "Darstellung"; user, 15 November 2026: "weißer Kreis innen = begonnen, aber nicht abgeschlossen"): a row with
  //   of         the kinds of the data it stands for; the data keep their kind, only drawing, tooltip and legend read the row
  //              (drawKind). The menus of the kinds (DATA_KINDS of area-model.js) leave these rows out.
  //   when       the facts of the node it needs ({ claimed: true }, { conditional: true }, { state: "…" }, { tentative: true },
  //              { openThen: true }); the facts come from AREA_DATA.factsOf (claimed and conditional from FORMAL_AI.summary,
  //              state of a program, tentative of a concept),
  //              openThen and usedThen from AREA_DATA.drawKindOf with the year of the timeline (todos B470, B524)
  //   mark       a sign drawn on the shape by NODE_DRAW.shape: "inner" a white circle in the middle (begun, not finished),
  //              "stroke" a diagonal line in the colour of the rim (given up), "dot" a filled dot in the colour of the area
  //              (conditional proof, todo B525)
  //   legend     true: the derived row has a row in the legend even when no node shown has it (todo B525)
  // A derived row takes entity and group of the first kind of its of (filled in below the table).
  // The order of the kinds of concepts and theorems is the order of the menus (KIND_ORDER): things, then statements about
  // them, then tasks; theorems by standing.
  // Forms: diamond every concept (user, 9 November 2026: "Concepte = Raute"; the kind is told by tooltip and filter); circle
  // every statement and the point of an area; triangle a method, pointing up (user, 10 November 2026: "Ersetze Methodensymbol
  // durch Dreieck"; before the wrench M1 of skizzen/symbols-b145.js); square a proof, filled, the sign at the end of a proof ∎
  // (user, 9 November 2026: "Beweise = Quadrate (wie am Ende eines Beweises)"; before the borromean rings of B145); hexagon a
  // subarea, small, with a point to the right; pentagon, point up, a theory, filled, and a program, white inside with a
  // solid rim, as a conjecture (user, 14 November 2026: "pentagon!", "Übrigens als Fünfecke!", "Programme nicht gestrichelt").
  const NODE_KINDS = {
    objekt: { form: "diamond", entity: "concept", group: "concepts", one: "class of objects", many: "classes of objects", help: "A class of things defined by a condition: the definition says when something belongs to it (group, category, topological space)." },
    einzelobjekt: { form: "diamond", entity: "concept", group: "concepts", one: "individual object", many: "individual objects", help: "One particular thing, not a class of things (the Monster group, the Petersen graph, π)." },
    konstruktion: { form: "diamond", entity: "concept", group: "concepts", one: "construction", many: "constructions", help: "A way of making a new thing from given ones (polynomial ring R[x] from R, localisation, Spec A, fibre product)." },
    eigenschaft: { form: "diamond", entity: "concept", group: "concepts", one: "property", many: "properties", help: "A condition a thing may or may not satisfy (prime, compact, abelian)." },
    invariante: { form: "diamond", entity: "concept", group: "concepts", one: "invariant", many: "invariants", help: "A quantity or object assigned to a thing that does not change under isomorphism (degree, genus, Euler characteristic)." },
    relation: { form: "diamond", entity: "concept", group: "concepts", one: "relation", many: "relations", help: "A relationship between two or more things (divides, congruent, isomorphic, homotopic)." },
    morphismus: { form: "diamond", entity: "concept", group: "concepts", one: "map", many: "maps", help: "A map between things, usually preserving structure (homomorphism, continuous map, functor)." },
    problem: { form: "diamond", entity: "concept", group: "concepts", one: "problem", many: "problems", help: "A posed task: to find, decide or optimise something (halting problem, boundary value problem, travelling salesman)." },
    theorem: { form: "circle", entity: "theorem", group: "statements", one: "statement", many: "statements", help: "A proven statement, or an axiom of a theory (assumed there without proof)." },
    conjecture: { form: "circle", entity: "theorem", group: "conjectures", one: "conjecture", many: "conjectures", help: "A statement believed true but not yet proven.", outlined: true },
    method: { form: "triangle", group: "methods" },
    proof: { form: "square", group: "proofs" },
    subarea: { form: "hexagon", group: "subareas" },
    // the node of an area a large hexagon (todo B1185; user, 12 December 2026: "Die Symbole für Areas sollen jetzt große
    // Hexagons sein, nicht mehr Kreise")
    area: { form: "hexagon" },
    // the sign of a dictionary in the middle of the wave of its analogy (todo B486, plan P6): an open book, white pages with
    // the rim in the colour of the analogies; no kind of the data, no row of the legend
    dictionary: { form: "book" },
    theory: { form: "pentagon", entity: "theory", group: "theories", one: "theory", many: "theories", help: "A body of concepts and statements with central results of its own." },
    program: { form: "pentagon", entity: "theory", group: "theories", one: "program", many: "programs", help: "A plan of research with a stated goal, carried by conjectures.", outlined: true },
    // the derived rows (todo B371.7): the first row whose of holds the kind and whose when fits the facts is drawn
    // a theorem not yet proved in the year of the timeline (todo B470; user, 17 November 2026: "Ja, wenn Satz früher nur
    // Vermutung war wechselt Symbol"): an empty circle as a conjecture; the fact openThen comes from AREA_DATA.drawKindOf with
    // the year of the timeline; no row of the legend
    "open-then": { form: "circle", of: ["theorem"], when: { openThen: true }, outlined: true, one: "statement not yet proved at that time", many: "statements not yet proved at that time", help: "A statement whose first proof lies after the year of the timeline: at that time it was a conjecture." },
    claimed: { form: "circle", of: ["theorem"], when: { claimed: true }, mark: "inner", one: "statement with a claimed proof", many: "statements with a claimed proof", help: "A statement all of whose proofs are claimed but not yet accepted: an AI proof not yet confirmed, or a proof by people that experts have not yet accepted or that is disputed. The white circle inside: begun, not finished." },
    // a conjecture with a conditional proof (todo B525; user, 18 November 2026: "Form ok"; 20 November 2026: "Schon mal in
    // die LEgende aufnehmen Quickfix"): an empty circle with a filled dot in the middle (open outside, proved inside); the
    // fact conditional is FORMAL_AI.summary(t).conditional (todo B610.4): a conditional proof that is not claimed (todo B610.14);
    // legend: true shows the row also without such a node
    conditional: { form: "circle", of: ["conjecture", "theorem"], when: { conditional: true }, outlined: true, mark: "dot", legend: true, one: "conjecture with a conditional proof", many: "conjectures with a conditional proof", help: "A statement proved under a conjecture, or under a statement whose proofs are only claimed (as the Riemann hypothesis): open as long as that condition is open. The dot inside: a complete conditional proof." },
    // a theory whose central statements are only claimed (todo B1342; user, 16 December 2026: answer b): a filled pentagon with
    // the white circle of a statement with a claimed proof; the fact claimed from AREA_DATA.factsOf (FORMAL_AI.theoryState)
    "theory-claimed": { form: "pentagon", of: ["theory"], when: { claimed: true }, mark: "inner", one: "theory with claimed central results", many: "theories with claimed central results", help: "A theory whose central statements have only claimed proofs: an AI proof not yet confirmed, or a proof by people that experts have not yet accepted. The white circle inside: begun, not finished." },
    "program-partly": { form: "pentagon", of: ["program"], when: { state: "partly-realized" }, mark: "inner", one: "partly realized program", many: "partly realized programs", help: "A program whose goal is realized in part. The white circle inside: begun, not finished." },
    "program-realized": { form: "pentagon", of: ["program"], when: { state: "realized" }, one: "realized program", many: "realized programs", help: "A program whose goal is realized; filled like a theory." },
    "program-abandoned": { form: "pentagon", of: ["program"], when: { state: "abandoned" }, outlined: true, mark: "stroke", one: "abandoned program", many: "abandoned programs", help: "A program given up: white inside with a diagonal stroke." },
    // a concept used before its first explicit definition in the year of the timeline (todo B524; user, 18 November 2026:
    // "B524 wie vorgeschlagen"): a diamond white inside, as an empty circle marks a theorem not yet proved; the fact usedThen
    // comes from AREA_DATA.drawKindOf with the year of the timeline (AREA_TIMELINE_RULES.usedAt); no row of the legend
    "used-then": { form: "diamond", of: null, when: { usedThen: true }, outlined: true, legend: true, one: "concept used before its definition", many: "concepts used before their definition", help: "A concept that nodes of that time already use, while its first explicit definition lies after the year of the timeline." },
    // an intermediate result proved in the text read and a named result that is not a node of the map, in a proof graph
    // and under "► Premises" of a card (todo B559.7, task 9b; user, 23 November 2026: "Eigenanteil nicht einfach leerer Kreis,
    // sonst Verwechslung mit Conjecture. Also mindestens deutliches Hellgrau"): a circle filled with the light grey of fill;
    // both examples have the same grey rim in the proof graph (S286). The
    // facts come from the model of the proof graph (proof-tree-recon.js) and the card (area-infocard-proof.js); no row of the
    // legend
    intermediate: { form: "circle", of: ["theorem"], when: { intermediate: true }, fill: "grey", one: "intermediate result of the text", many: "intermediate results of the text", help: "A result proved in the text that was read, on the way to the statement; not a node of the map." },
    unlinked: { form: "circle", of: ["theorem"], when: { unlinked: true }, fill: "grey", one: "statement without a node", many: "statements without a node", help: "A named result used in a proof that is not a node of the map." },
    // an auxiliary object of a proof (glossary "Hilfsobjekt") that is no concept of the map, in a proof graph (todo B559.16;
    // user, 23 November 2026: "Hilfsobjekte (wieder) zeigen: auf jeden Fall", "Rauten in der Spalte: Ja"): a diamond with the
    // light grey of fill; no row of the legend
    auxiliary: { form: "diamond", of: null, when: { auxiliary: true }, fill: "grey", one: "auxiliary object of the proof", many: "auxiliary objects of the proof", help: "An object chosen or defined in the proof that is not a concept of the map." },
    // a statement with a proof graph while the group Proofs is on (todo B1221; user, 14 December 2026: "Symbol: nicht Quadrat,
    // sondern Graph-Symbol"): the sign of a graph (the roof of AREA_ICONS: three nodes, one above and two below, with two
    // edges) at the place of the statement; group proofs (set below the table); drawn instead of the statement by
    // AREA_MODEL proofKindOf, not by the facts of drawKind
    "proof-graph": { form: "graph", of: ["theorem"], when: { proofGraph: true }, one: "proof graph", many: "proof graphs", help: "The best proof graph of a statement (after a written text, else a Lean blueprint, else general knowledge), at the place of the statement." },
    tentative: { form: "diamond", of: null, when: { tentative: true }, mark: "inner", one: "concept whose definition is not settled", many: "concepts whose definition is not settled", help: "A concept whose definition is not yet settled; its text names the competing approaches. The white circle inside: begun, not finished." },
  };
  // the derived rows take entity and group of their first kind
  // the derived rows tentative and used-then stand for every kind of concept
  NODE_KINDS.tentative.of = NODE_KINDS["used-then"].of = NODE_KINDS.auxiliary.of = Object.keys(NODE_KINDS).filter((k) => NODE_KINDS[k].entity === "concept" && !NODE_KINDS[k].of);
  Object.keys(NODE_KINDS).forEach((k) => { const K = NODE_KINDS[k]; if (K.of) { const B = NODE_KINDS[K.of[0]]; K.entity = B.entity; K.group = B.group; } });
  NODE_KINDS["proof-graph"].group = "proofs";
  // The kind drawn for a node (todo B371.7): the first derived row whose of holds the kind of the data and whose when fits the
  // facts { claimed?, state?, tentative? } of the node; else the kind of the data itself
  const DERIVED = Object.keys(NODE_KINDS).filter((k) => NODE_KINDS[k].of);
  const drawKind = (kind, facts) => {
    const F = facts || {};
    return DERIVED.find((k) => { const K = NODE_KINDS[k]; return K.of.includes(kind) && Object.keys(K.when).every((w) => F[w] === K.when[w]); }) || kind;
  };
  // the sign on the shape of a kind: "inner", "stroke", "dot" or null
  const mark = (kind) => (NODE_KINDS[kind] && NODE_KINDS[kind].mark) || null;
  const PATHS = {
    diamond: (r) => diamond(r),
    circle: (r) => circle(r),
    triangle: (r) => poly(3, r * 1.2, UP),
    square: (r) => { const a = r * 0.85; return `M${f(-a)},${f(-a)}H${f(a)}V${f(a)}H${f(-a)}Z`; },
    hexagon: (r) => poly(6, r, Math.PI / 6),
    pentagon: (r) => poly(5, r * 1.1, UP),
    // the sign of a graph (todo B1221): three filled nodes of the radius 0.36 r, the top one at (0, −0.85 r), the two below at
    // (±0.9 r, 0.75 r), joined by two bars of the width 0.22 r that end where their corners meet the rims (one filled path; the parts do not overlap)
    graph: (r) => {
      const q = 0.36 * r, w = 0.11 * r, N = [[0, -0.85 * r], [-0.9 * r, 0.75 * r], [0.9 * r, 0.75 * r]];
      const dot = ([x, y]) => `M${f(x + q)},${f(y)}A${f(q)},${f(q)} 0 1,1 ${f(x - q)},${f(y)}A${f(q)},${f(q)} 0 1,1 ${f(x + q)},${f(y)}Z`;
      const bar = ([x1, y1], [x2, y2]) => {
        const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy * w, ny = ux * w;
        const e = Math.sqrt(q * q - w * w), a = [x1 + ux * e, y1 + uy * e], b = [x2 - ux * e, y2 - uy * e];
        return `M${f(a[0] + nx)},${f(a[1] + ny)}L${f(b[0] + nx)},${f(b[1] + ny)}L${f(b[0] - nx)},${f(b[1] - ny)}L${f(a[0] - nx)},${f(a[1] - ny)}Z`;
      };
      return N.map(dot).join("") + bar(N[0], N[1]) + bar(N[0], N[2]);
    },
    // an open book: two pages as quadrilaterals with a common middle edge, 2.3 r wide and 1.58 r high (16 × 11 px at r 7)
    book: (r) => { const w = r * 1.15, h = r * 0.79, top = -0.7 * h, low = 0.75 * h; return `M0,${f(top)}L${f(-w)},${f(-h)}L${f(-w)},${f(low)}L0,${f(h)}ZM0,${f(top)}L${f(w)},${f(-h)}L${f(w)},${f(low)}L0,${f(h)}Z`; },
  };
  const form = (kind) => (NODE_KINDS[kind] ? NODE_KINDS[kind].form : "cross");
  const diamond = (r) => poly(4, r * 1.2, 0);
  const circle = (r) => `M${f(r)},0A${f(r)},${f(r)} 0 1,1 ${f(-r)},0A${f(r)},${f(r)} 0 1,1 ${f(r)},0Z`;
  // Greek cross for unknown kinds (an error in the data should not look like a method)
  const cross = (r) => { const a = r * 0.35, b = r; return `M${f(-a)},${f(-b)}H${f(a)}V${f(-a)}H${f(b)}V${f(a)}H${f(a)}V${f(b)}H${f(-a)}V${f(a)}H${f(-b)}V${f(-a)}H${f(-a)}Z`; };
  const path = (kind, r) => (PATHS[form(kind)] || cross)(r);
  const stroked = (kind) => false; // since 9 November 2026 every shape is filled (the proof was the stroked ⊢, then rings)
  const strokeWidth = (r) => Math.max(1, r * 0.17);
  const icon = (kind, r, colour, rotate) => {
    const tr = rotate ? ` transform="rotate(${rotate})"` : "";
    return stroked(kind)
      ? `<path d="${path(kind, r)}" fill="none" stroke="${colour}" stroke-width="${f(strokeWidth(r))}" stroke-linecap="round"${tr}/>`
      : `<path d="${path(kind, r)}" fill="${colour}"${tr}/>`;
  };
  const outlined = (kind) => !!(NODE_KINDS[kind] && NODE_KINDS[kind].outlined);
  // "grey": the one grey of nodes without a node of the data (--c-node-grey; todo B1264, before the light grey #dcd6cb)
  const fillOf = (kind) => { const F = NODE_KINDS[kind] && NODE_KINDS[kind].fill; return F === "grey" ? grey() : F || null; };
  // stroke width of the rim of an outlined shape
  const rimWidth = (r) => Math.max(1.2, r * 0.25);
  // the radius of a node on the screen by its importance 1 … 5, the same at every zoom, on the map, inside an area and in
  // the zoom into a theorem (user, 7 November 2026: "Absolute Größe der Knoten soll über alle Zoomstufen hinweg konstant
  // bleiben"); without importance (scale by importance off) the middle level
  const RADIUS = { 1: 2.5, 2: 3, 3: 4, 4: 5, 5: 7 };
  const radius = (imp) => RADIUS[imp] || RADIUS[3];
  // Proof nodes beside a theorem (forms A and C, user, 7 November 2026: "Beweis-Knoten anzeigen, auf die man klicken kann?
  // Neben dem Satz?"): one per proof, on a small arc right of the theorem (proofs lead from right to left to the theorem), in
  // the order of the list proofs. r is the radius of the theorem on the screen; the result gives per proof the offset x, y
  // from the centre of the theorem (pixels) and the angle (degrees) at which the sign ⊣ stands, its stem towards the
  // theorem: draw path("proof", PROOF_R) rotated by 180 + angle. Neighbours keep about gap pixels along the arc; the arc
  // spans at most about 150°, beyond that its radius grows.
  const PROOF_R = 7; // 4.5 for the former turnstile; the former rings needed more room
  const proofArc = (n, r, gap = 17) => {
    let R = r + PROOF_R + 8;
    if (n > 1) R = Math.max(R, (gap * (n - 1)) / 2.6);
    const da = n > 1 ? gap / R : 0;
    return Array.from({ length: n }, (_, i) => { const a = (i - (n - 1) / 2) * da; return { x: R * Math.cos(a), y: R * Math.sin(a), angle: (a * 180) / Math.PI, R }; });
  };
  // Difficulty (todo B697; user, 24 November 2026: "Wenn wir Difficulty hier wählen, dann auch besser anstatt
  // Understandability"): the complexity of skill 50 as it is, 1 easy, 5 hard. Of a statement (theorem, conjecture) the
  // difficulty of the statement (user, 10 November 2026: Fermat's Last Theorem is easy to state, now difficulty 1); of a
  // concept, method or proof its own value. Returns { d, statement, proof, expected }: proof the easiest proof, expected the
  // expected proof of a conjecture.
  // The easiest proof is FORMAL_AI.summary(e).easiestProofComplexity (formal-ai.js, todo B501: one computation for the facet,
  // the list "Easy to state, hard to prove" and this tooltip); it is read only when asked for (a getter, so that drawing the
  // map does not compute it), and is null on a page without formal-ai.js.
  function difficulty(e) {
    if (!e) return null;
    const st = e.statementComplexity || null, expected = e.expectedProofComplexity || null;
    const easiest = () => { const c = Array.isArray(e.proofs) && window.FORMAL_AI ? window.FORMAL_AI.summary(e).easiestProofComplexity : null; return c == null ? null : c; };
    if (st) return { d: st, statement: st, get proof() { return easiest(); }, expected };
    return e.complexity ? { d: e.complexity, statement: null, proof: null, expected: null } : null;
  }
  // the names of the five levels of difficulty, the one place for them (todo B1028): the filters add examples, the tooltip of
  // the difficulty of a proof names its level (user, 7 December 2026: "Tooltip für Diff am Beweis soll das Level anzeigen")
  const DIFF_LEVELS = { 1: "Very easy (school mathematics)", 2: "Easy (first university courses)", 3: "Moderate (bachelor level)", 4: "Hard (master level)", 5: "Very hard (research level)" };
  // the sign: five circles, filled as far as the difficulty goes (●●○○○ difficulty 2; todo B697), yellow like the stars of
  // the importance (user, 9 November 2026: "Doch wieder Kreis für Understandability, auch in gelb"; for a while bars ▮); title
  // replaces the tooltip (the proofs of the info card, todo B239) and is followed by the name of the level (todo B1028). The one
  // drawer of the sign (R3).
  function difficultyHtml(e, cls, title) {
    const D = difficulty(e);
    if (!D) return "";
    const tip = (title || "Difficulty") + ": " + DIFF_LEVELS[D.d];
    return `<span class="${cls || "schwierig"}" title="${tip}">${"●".repeat(D.d) + "○".repeat(5 - D.d)}</span>`;
  }
  // the grey of nodes without a node of the data, from the one CSS setting --c-node-grey (area-graph.css; todo B1264), read once
  let GREY = null;
  const grey = () => GREY || (GREY = (typeof document !== "undefined" && document.documentElement && getComputedStyle(document.documentElement).getPropertyValue("--c-node-grey").trim()) || "#c9c2b6");
  window.NODE_SHAPES = { grey, difficulty, difficultyHtml, DIFF_LEVELS, path, outlined, fillOf, rimWidth, radius, RADIUS, stroked, strokeWidth, icon, proofArc, PROOF_R, isTheoremKind: (k) => !!(NODE_KINDS[k] && NODE_KINDS[k].entity === "theorem"), kinds: Object.keys(NODE_KINDS), form, drawKind, mark, KINDS: NODE_KINDS };
})();
