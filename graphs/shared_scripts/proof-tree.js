// The drawing of the proof graph (after the sketch skizzen/proof-view-fermat-tree2.html, user, 9 November 2026; since todo
// B559.10 with the layout (a) of shared_scripts/proof-graph-layout.js). Drawing and the mouse over a node exist only here; the
// floating window and the grid of trees of graphs/areas.html (area-tree-view.js, area-tree-grid.js) and the sketches use them
// alike (rule of the user: same picture, same code). The layout before todo B559.10 (levels from the top,
// inputs in rows below their step) lives on for the older sketches in skizzen/proof-tree-classic.js.
//
// The model: { nodes: [{ id, name, status, type, persons, year }], edges: [[a, b], …] } with b using a. status: "target" (the
// theorem at the top) or "own" (every other node; todo B559.7, T3a); type: "theorem" (circle), "proof" (a proof node, square:
// the proof chosen of the theorem above it, todo B249), "method" (triangle), "construction" (diamond), "theory" (cloud), "case"
// (a branch of a fork), "area" (not drawn; named in words).
// ownPart: true marks the nodes of the own part (glossary "Eigenanteil", todo B266; set by PROOF_TREE_RECON.build), with the
// class "eigen" at their nodes; no area is drawn behind them and there is no grey box (user, 23 November 2026).
// The model of the page comes from PROOF_TREE_RECON.build (proof-tree-recon.js, todo B559.7), the places from
// PROOF_GRAPH_LAYOUT.layout or place.
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const a in attrs) e.setAttribute(a, attrs[a]); if (parent) parent.appendChild(e); return e; };
  const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const toHex = (a) => "#" + a.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
  const mix = (c, d, t) => { const A = hex(c), B = hex(d); return toHex(A.map((v, i) => v * t + B[i] * (1 - t))); };
  const rim = (c) => mix(c, "#000000", 0.65);
  // The curved line between two nodes (todo B166, user, 10 November 2026: "Auch in den Karten Kanten geschwungen wie im
  // Beweisgraphen"): a quadratic Bézier curve whose control point stands off the middle of the chord, perpendicular to it,
  // by k times its length (0.18), always to the same side of the direction a → b, so that the edges a → b and b → a run
  // apart. One function for the mouse over in the proof tree and for every edge between nodes in areas.html.
  // curveControl(a, b, k): the control point. curve(a, b, o): the path d with the ends moved by o.ra and o.rb towards the
  // control point (to the rims of the nodes; an arrow head with orient="auto" then follows the tangent at the end),
  // o.digits places, o.k the offset; also the ends { x1, y1, x2, y2 } (for the crossings of names with edges, as a chord).
  function curveControl(a, b, k = 0.18) {
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, dx = b.x - a.x, dy = b.y - a.y, Ln = Math.hypot(dx, dy) || 1, o = k * Ln;
    return { x: mx - (dy / Ln) * o, y: my + (dx / Ln) * o };
  }
  function curve(a, b, o = {}) {
    const c = curveControl(a, b, o.k == null ? 0.18 : o.k), n = o.digits == null ? 2 : o.digits, f = (v) => v.toFixed(n);
    const toward = (p, r) => { const dx = c.x - p.x, dy = c.y - p.y, d = Math.hypot(dx, dy) || 1; return { x: p.x + (dx / d) * (r || 0), y: p.y + (dy / d) * (r || 0) }; };
    const A = toward(a, o.ra), B = toward(b, o.rb);
    return { d: `M${f(A.x)},${f(A.y)}Q${f(c.x)},${f(c.y)} ${f(B.x)},${f(B.y)}`, x1: A.x, y1: A.y, x2: B.x, y2: B.y, c };
  }
  // lines of a name of at most n characters (node-draw.js: a <sub>…</sub> or <sup>…</sup> is never split; todo B204)
  const lines = (name, n) => window.NODE_DRAW.wrap(name, n);
  // the kind of a node of the model for the shapes of node-draw.js: the kind drawn (drawKind, todo B371.7: a theorem with a
  // claimed proof), else the kind of its data, else by its type (sketches)
  const KIND_OF_TYPE = { theorem: "theorem", method: "method", construction: "konstruktion", theory: "theory" };
  const kindOf = (n) => n.drawKind || n.kind || KIND_OF_TYPE[n.type] || "theorem";

  // ---- case distinctions (todo B216) -------------------------------------------------------------------------------
  // withCases(model, splits): a proof that splits into cases (field cases of a proof; glossary "Fallunterscheidung"). splits:
  // [{ step, cases: [{ label, premises: [id] }] }] with the ids of the model. Returns a new model (the input stays) with a node
  // { id: step + "#case" + j, type: "case", status: "own", name: label } per case, right after the step; the edge [p, step] of
  // a premise of case j becomes [p, step#casej] (one edge per case when p is in several), and [step#casej, step] joins the
  // case to its step. An edge between premises of two cases stays an ordinary edge: the using premise then stands a level
  // higher than the used one (the 3–5 switch above the irreducible case; user, 12 November 2026: "Auf gestrichelte blaue
  // Linie und uses kann man verzichten, wenn man den Wiles' 3-5 switch Knoten etwas höher zeichnet"). A case without premise in
  // the model stays as a node.
  function withCases(model, splits) {
    const ids = new Set(model.nodes.map((x) => x.id));
    let nodes = model.nodes.slice(), edges = model.edges.map((e) => e.slice());
    (splits || []).forEach(({ step, cases }) => {
      if (!ids.has(step) || !cases || !cases.length) return;
      const caseIds = cases.map((_, j) => step + "#case" + j);
      const inCases = new Map();
      cases.forEach((c, j) => (c.premises || []).forEach((p) => {
        if (!ids.has(p) || !edges.some(([a, b, t]) => a === p && b === step && !t)) return;
        if (!inCases.has(p)) inCases.set(p, []);
        if (!inCases.get(p).includes(j)) inCases.get(p).push(j);
      }));
      const at = nodes.findIndex((x) => x.id === step) + 1;
      nodes = nodes.slice(0, at).concat(cases.map((c, j) => ({ id: caseIds[j], type: "case", status: "own", name: c.label })), nodes.slice(at));
      const out = [];
      edges.forEach((e) => {
        const [a, b, t] = e;
        if (!t && b === step && inCases.has(a)) { inCases.get(a).forEach((j) => out.push([a, caseIds[j]])); return; }
        out.push(e);
      });
      caseIds.forEach((c) => out.push([c, step]));
      edges = out;
    });
    return Object.assign({}, model, { nodes, edges });
  }
  // ---- transitive edges (todo B262, B559.10) ---------------------------------------------------------------------------
  // moreEdge(L, a, b, o): the transitive edge from a to b, as curve() gives it (path d and ends), from the node of a. The arc is
  // flat: its control point stands off the chord by at most 36 px (k 0.12), so that a long edge runs almost straight instead of
  // in a wide bow across the graph. o.ra, o.rb: the radii at the ends.
  function moreEdge(L, a, b, o) {
    o = o || {};
    const A = L.P.get(a), B = L.P.get(b), Ln = Math.hypot(B.x - A.x, B.y - A.y) || 1;
    return curve(A, B, { ra: o.ra, rb: o.rb, k: Math.min(0.12, 36 / Ln), digits: 1 });
  }

  // ---- drawing --------------------------------------------------------------------------------------------------
  // Draws the proof graph of layout L (PROOF_GRAPH_LAYOUT.layout or place: P, R, label, side, transitive, forkY) into parent
  // (an svg or a g, units of the layout). o: colourOf(id), dimRoot (the element that gets the class "gedimmt"; default parent),
  // title(id) (text of a <title>; none without), onHover(id | null) after the light of a node changed (the page marks its
  // areas), onEnter(id, ev), onMove(ev), onLeave(id), onClick(id, ev), onDouble(id, ev), dataKey (data-key at nodes, data-a and
  // data-b at edges), dataSub(id), nameLayer (the names in a layer of their own above all nodes, nameHost of node-draw.js; todo
  // B636), hideTransitive, onEdgeEnter(a, b, ev), onEdgeMove(ev), onEdgeLeave()
  // (with them every edge gets an invisible wide line path.kante-treffer below the nodes that takes the mouse; the tooltip of
  // an edge, todo B509.12.9). With the
  // layout of PROOF_GRAPH_TREE (L.path, L.radius, L.square) every edge is its curve and every number stands in its shape.
  // The number of a step (n.step, PROOF_TREE_RECON.steps; todo B699.2, sketch skizzen/2026-11-24 proof-graph-tree-3.html):
  // inside the node that carries it (its proof node, or the result of a step without a proof node in the picture); the square
  // of a step white with a rim and number in the colour of the text, a core step (stepInfo.core) dark red (todo B699.4;
  // NODE_DRAW.stepPaint, numberSvg, NODE_DRAW.numberIn, the size L.square of PROOF_GRAPH_TREE).
  // The nodes come from the one drawer of all nodes (node-draw.js, todo B204): the shapes of the map; all nodes of the middle
  // size (radius of importance 3 times TREE_K; the layout keeps R = 9 as the room of a node), the colour of their area as on the
  // map (colourOf of the palette), proof nodes one grey (todo B266), all of one size, also those of intermediate results (todo
  // B559.18, B559.19). The name drawn is the whole L.label, left or right of the node as L.labelAt says (todo B559.19, S221);
  // proof nodes have no name.
  // Edges (todo B559.10, E5; user, 23 November 2026: "geschwungene Linien nur für transitive Kanten!"): every edge a straight
  // line ending GAP before the rims (a method or construction to its proof node with the class pt-neben); a transitive edge
  // (L.transitive) a flat arc path.pt-mehr, drawn like every other edge (user, 23 November 2026: "transitive Kanten nicht blass,
  // sondern normal"), left out with o.hideTransitive.
  // A case distinction (todo B216, see withCases) is drawn as a fork: from the step a short vertical stroke down to a horizontal
  // bar at L.forkY (the trunk), from the bar one vertical stroke down to the label of each case (a branch; todo B414, B559.7),
  // as lines of the class kante like the other edges; every line alike (the bold lines of documented edges are removed, todo
  // B692.4: "Aber was heißt schon documented. Es geht doch um den Knoten");
  // the labels italic in the colour of the text (todo B266); the premises of a case hang below its label. The nodes of the
  // cases are no entities: no shape, no events, not in nodeEls. Colours and widths are written into the elements, so that the
  // sketches and the page look alike without their own CSS.
  // Returns { light(set), nodeEls, edgeEls }; light marks the nodes of set and dims the rest (only the grid of trees uses it, for
  // the same node in the other trees).
  // EDGE_STYLE as .tz-overlay.pt .kante in area-graph.css (the forks carry it inline, so that the sketches look alike), TEXT
  // as .tz-overlay.pt .knoten text
  // the number of a step (todo B509.12.9, B559.17, B699.4): numberSvg in the graph; numberHtml(n, core, max) the same white
  // square in HTML (NODE_DRAW.stepHtml, the one drawer, check-one-drawer.js), as large as the squares of a graph whose largest
  // number is max (PROOF_GRAPH_TREE.squareOf; B1: the column of the steps, the info card, the tooltips and the legend)
  const CORE = "#c8372d";
  const numberSvg = (g, n, font, o) => window.NODE_DRAW.numberIn(g, n, font, o);
  const squareOf = (max) => (window.PROOF_GRAPH_TREE ? window.PROOF_GRAPH_TREE.squareOf(max) : { half: 6, font: 7.6 });
  const numberHtml = (n, core, max) => { const S = squareOf(Math.max(Number(n) || 1, max || 0)); return window.NODE_DRAW.stepHtml(Number(n) || "", { r: S.half, font: S.font, core: !!core }); };
  const PAPER = "#fbfaf6", EDGE_STYLE = "stroke:#9c6a62;stroke-width:1.3;opacity:.65", TEXT = "#2b2620";
  function draw(parent, L, o) {
    o = o || {};
    const { byId, edges, P, R } = L, label = L.label || ((id) => byId.get(id).name), trans = L.transitive || new Set();
    const colourOf = o.colourOf || (() => "#9a9285"), dimRoot = o.dimRoot || parent;
    // no area behind the own part (user, 23 November 2026: "alles was im Text steht ist grau hinterlegt. Das hatten wir früh
    // schon verworfen. Sofort wieder raus!")
    const gE = el("g", {}, parent), gF = el("g", { class: "faelle" }, parent), gN = el("g", {}, parent);
    // o.nameLayer: the names of the nodes in the layer of names of gN, above all nodes (todo B636; areas.html; the sketches
    // keep the names in the groups of their nodes, as their own styles expect)
    if (o.nameLayer) window.NODE_DRAW.nameHost(gN);
    const isCase = (id) => !!byId.get(id) && byId.get(id).type === "case";
    // every node of the graph of the middle size (todo B266, user, 13 November 2026: "Keine verschiedenen Größen und Abtönungen
    // der Knoten: Grundfarbe des Gebietes entscheidet"); proof nodes one grey; the lines end at the shape (todo B248)
    const NODE_R = window.NODE_DRAW.radius(3, true, window.NODE_DRAW.TREE_K), PROOF_GREY = window.NODE_DRAW.proofShade(3);
    // every line ends GAP units before the rim of a shape, along its own direction (user, 23 November 2026, S213: "Trotz aller Tests
    // enden Linien nicht sauber auf Knoten"; styleguide: 1 or 2 px), so the gap is the same at every angle
    const GAP = 1.5;
    // the radius of each shape (PROOF_GRAPH_LAYOUT.radiusOf, the same as in the layout; proof nodes PROOF_R, todo B559.19)
    const GLR = window.PROOF_GRAPH_LAYOUT, rOf = (id) => (L.radius ? L.radius(id) : GLR && GLR.radiusOf ? GLR.radiusOf(byId.get(id)) : NODE_R);
    const seg = (A, B, ra, rb) => { const dx = B.x - A.x, dy = B.y - A.y, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l; return `M${(A.x + ux * ra).toFixed(1)},${(A.y + uy * ra).toFixed(1)}L${(B.x - ux * rb).toFixed(1)},${(B.y - uy * rb).toFixed(1)}`; };
    const plainText = (x) => String(x).replace(/<[^>]+>/g, "");

    // The edge data keys are used for highlighting and tooltips.
    const tag = (p, a, b) => {
      if (o.dataKey) { p.setAttribute("data-a", a); p.setAttribute("data-b", b); }
      return p;
    };
    const edgeEls = [];
    edges.forEach(([a, b]) => {
      // a case joins its step through the fork
      if (!P.has(a) || !P.has(b) || isCase(a)) return;
      const A = P.get(a), B = P.get(b), toCase = isCase(b), side = /^(method|construction)$/.test(byId.get(a).type);
      let p;
      if (trans.has(a + "|" + b)) {
        if (o.hideTransitive) return;
        p = el("path", { class: "kante pt-mehr", d: moreEdge(L, a, b, { ra: rOf(a) + GAP, rb: toCase ? 8 : rOf(b) + GAP }).d }, gE);
      } else p = el("path", { class: "kante" + (side ? " pt-neben" : ""), d: L.path && L.path(a, b) ? L.path(a, b) : toCase ? seg(A, { x: B.x, y: B.y + 9 }, rOf(a) + GAP, 0) : seg(A, B, rOf(a) + GAP, rOf(b) + GAP) }, gE);
      edgeEls.push({ a, b, p: tag(p, a, b) });
    });
    // the invisible wide lines that take the mouse for the tooltip of an edge (todo B509.12.9)
    if (o.onEdgeEnter) {
      const gH = el("g", { class: "kanten-treffer" }, parent);
      parent.insertBefore(gH, gN);
      edgeEls.forEach(({ a, b, p }) => {
        const h = el("path", { class: "kante-treffer", d: p.getAttribute("d"), fill: "none", stroke: "transparent", "stroke-width": 9, "pointer-events": "stroke" }, gH);
        h.addEventListener("mouseenter", (ev) => o.onEdgeEnter(a, b, ev));
        if (o.onEdgeMove) h.addEventListener("mousemove", (ev) => o.onEdgeMove(ev));
        h.addEventListener("mouseleave", () => { if (o.onEdgeLeave) o.onEdgeLeave(); });
      });
    }
    // the forks in the line of their edges (todo B414, B559.7 task 8): per step with cases the trunk (the vertical stroke and
    // the bar) and one branch per case; then the labels
    const line = (d, g, cls) => el("path", { d, fill: "none", class: "kante " + cls, style: EDGE_STYLE }, g);
    const forks = new Map();
    edges.forEach(([a, b]) => { if (isCase(a) && P.has(a) && P.has(b)) { if (!forks.has(b)) forks.set(b, []); forks.get(b).push(a); } });
    const forkY = L.forkY || ((u) => P.get(u).y + R + 14);
    forks.forEach((cs, u) => {
      const U = P.get(u), yBar = forkY(u), xs = [U.x, ...cs.map((c) => P.get(c).x)];
      const g = el("g", { class: "gabel" }, gF);
      line(`M${U.x},${U.y + NODE_R + GAP}L${U.x},${yBar}M${Math.min(...xs)},${yBar}L${Math.max(...xs)},${yBar}`, g, "gabel-stamm");
      cs.forEach((c) => {
        const C = P.get(c);
        const p = line(`M${C.x},${yBar}L${C.x},${C.y - 10}`, g, "gabel-ast");
        p.setAttribute("data-case", c);
      });
      cs.forEach((c) => {
        const C = P.get(c), n = byId.get(c), lg = el("g", { class: "fall", transform: `translate(${C.x},${C.y})` }, g);
        if (o.dataKey) lg.setAttribute("data-key", c);
        window.NODE_DRAW.nameText(lg, label(c), { x: 0, y: 4, anchor: "middle", attrs: { style: `font-size:12px;font-style:italic;font-weight:400;fill:${TEXT};paint-order:stroke;stroke:${PAPER};stroke-width:3px;stroke-linejoin:round` } });
        // "No premises" only when no premise uses the case at all (the irreducible case of Fermat has its premise lower down,
        // below the 3–5 switch)
        if (!edges.some(([, b]) => b === c)) el("text", { x: 0, y: 18, "text-anchor": "middle", style: "font-size:10.5px;font-style:normal;fill:#8a8378" }, lg).textContent = "No premises";
        el("title", {}, lg).textContent = `Case: ${plainText(n.name)}. The proof splits into cases; together they cover every possibility, each branch proves its case. Lines below: the premises used in this case.`;
      });
    });
    const nodeEls = new Map();
    P.forEach((p, id) => {
      if (isCase(id) || !byId.has(id)) return;
      const n = byId.get(id), proof = n.type === "proof";
      // a proof node (F2 of todo B249): one grey for all (todo B266), a white rim as every square of a proof (paint of
      // node-draw.js; todo B268*: rim() reads only #rrggbb, the grey is hsl())
      const c = proof ? PROOF_GREY : colourOf(id);
      const g = el("g", { class: "knoten" + (proof ? " beweis" : "") + (n.ownPart ? " eigen" : ""), transform: `translate(${p.x},${p.y})`, "data-sub": o.dataSub ? o.dataSub(id) : "" }, gN);
      if (o.dataKey) g.dataset.key = id;
      const ND = window.NODE_DRAW, name = label(id);
      const core = !!(n.step && n.stepInfo && n.stepInfo.core);
      // the tree (L.square, todo B699.4): the square of a numbered step white with a dark rim and number (NODE_DRAW.stepPaint; a
      // proof node without a number stays grey, glossary "Beweisknoten"); the number
      // of a circle inside it, dark on a light circle
      const SP = proof && n.step && L.square ? ND.stepPaint(core) : null;
      ND.drawNode(g, { cls: "form-wrap", kind: kindOf(n), r: rOf(id), fill: SP ? SP.fill : c, rim: SP ? SP.rim : proof ? "#fff" : rim(c), width: SP ? SP.width : 1.2 });
      if (n.step && L.square) numberSvg(g, n.step, L.square.font, SP ? { core, colour: SP.ink } : { core, dark: !proof && (n.intermediate || n.external || n.kind === "conjecture") });
      // every node its whole name on the side L.labelAt gives (left or right, close to the shape); a proof node its short name,
      // how the step goes, in italics of 10.5 px and weight 400 (as the line "+n results") so that it does not read like a result (todo B698; user, 24 November 2026:
      // "Darauf achten, dass proof step NICHT wie ein Satz klingt"), or none; name, authors and year of a proof stand in the head
      // of the window and in its tooltip (todo B559.19)
      if (name) {
        const wd = L.line || 24, ls = lines(name, wd), at = L.labelAt ? L.labelAt(id) : { x: R + 9, anchor: "start" };
        // L.labelTop (todo B699.8): the first line of the name beside the shape, the others below it, so that all shapes of a
        // row stand at one height; else the name is centred on the shape
        ND.nodeName(g, name, { x: at.x, y: L.labelTop ? 4 : 4 - ((ls.length - 1) / 2) * 13, width: wd, lineHeight: 13, anchor: at.anchor,
          attrs: proof ? { "font-weight": 400, "font-style": "italic", "font-size": "10.5px" } : { "font-weight": n.status === "target" ? 700 : 600 } });
      }
      if (o.title) el("title", {}, g).textContent = o.title(id);
      ND.wire(g, {
        // the mouse over a node only shows its tooltip and marks its areas in the legend; nodes and edges are not highlighted
        // (user, 23 November 2026: "Mouseover-Verhalten für Knoten ist obsolet: Kanten müssen nicht hervorgehoben werden")
        enter: (ev) => { if (o.onHover) o.onHover(id); if (o.onEnter) o.onEnter(id, ev); },
        move: o.onMove ? (ev) => o.onMove(ev) : null,
        leave: () => { if (o.onHover) o.onHover(null); if (o.onLeave) o.onLeave(id); },
        click: o.onClick ? (ev) => o.onClick(id, ev) : null,
        dbl: o.onDouble ? (ev) => o.onDouble(id, ev) : null,
        // the right click (todo B559.31: the sub-tree of the node); without o.onRight the menu of the browser
        right: o.onRight ? (ev) => o.onRight(id, ev) : null,
      });
      nodeEls.set(id, g);
    });
    function light(set) {
      dimRoot.classList.toggle("gedimmt", !!set);
      nodeEls.forEach((g, k) => g.classList.toggle("an", !!set && set.has(k)));
    }
    return { light, nodeEls, edgeEls };
  }

  // ---- the small world map --------------------------------------------------------------------------------------

  // ---- the lines of a proof node, the evidence of a proof --------------------------------------------------------------
  // the line below the name of a proof node (F3, decision of the coordinator of 12 November 2026; todo B360.7): the persons of
  // the proof (n.persons, PERSON_ROLES.proofByline: short names, "Folklore"), the year in parentheses, "· +n" with n further proofs
  function proofCredit(n) {
    const who = String(n.persons || "");
    const head = [who, n.year ? "(" + (+n.year < 0 ? -n.year + " BC" : n.year) + ")" : ""].filter(Boolean).join(" ");
    return n.others > 0 ? (head ? head + " · " : "") + "+" + n.others : head;
  }
  // the line on the steps of a tree (F8; todo B290, V1 to V3): a step is a proof node; counted by the status of its proof
  // (evidence.status: documented, partly documented, reconstructed; suspended when stale, then also reconstructed). Without
  // evidence (sketches without proof-evidence.js) every step is reconstructed. The works are those of the documenting
  // references, in the compact form of the one citation format (workNames).
  function stepsNote(model) {
    const ps = model.nodes.filter((n) => n.type === "proof");
    const st = (p) => (p.evidence ? p.evidence.status : "reconstructed");
    const n = ps.length, d = ps.filter((p) => st(p) === "documented").length, q = ps.filter((p) => st(p) === "partly documented").length;
    const r = n - d - q, s = ps.filter((p) => p.evidence && p.evidence.stale).length;
    const works = [...new Set(ps.flatMap((p) => (p.evidence ? p.evidence.works : [])))];
    const where = workNames(works);
    // "derived from general knowledge" at every place (todo B421; user, 16 November 2026: "from general knowledge gefiel mir noch besser. An allen einschlägigen Stellen ersetzen")
    let text = !n ? "" : !d && !q ? (n === 1 ? "The one step derived from general knowledge, unverified" : `All ${n} steps derived from general knowledge, unverified`)
      // shown as "verified" (user, 16 November 2026: "documented -> verified"; the keys of the status stay)
      : d === n ? `All ${n} step${n > 1 ? "s" : ""} verified in ${where}`
      : `${n} step${n > 1 ? "s" : ""}: ` + [d ? `${d} verified` : "", q ? `${q} partly verified` : "", r ? `${r} derived from general knowledge` : ""].filter(Boolean).join(", ") + ` · sources read: ${where}`;
    if (n && s) text += ` · ${s} suspended (changed since the check)`;
    return { steps: n, documented: d, partly: q, reconstructed: r, suspended: s, works, text,
      title: "A step is a proof shown as a square. Verified: a source that an AI model read, or a machine-checked library, names every premise as proved there or cited, the whole section was read, and a second agent checked the entry against the source. Partly verified: a source verifies some of it. Derived from general knowledge: an AI model put the proof together from what it knows." };
  }
  // the works of references.js in the compact form of the one citation format, "Title (surname, year)", joined by "; " (todo
  // B639, F10: "Verified in" compact); without AREA_INFOCARD_REFS (older sketches) the keys of the works
  const workNames = (works) => { const RF = window.AREA_INFOCARD_REFS, R = window.GRAPH_REFERENCES || {}; return works.map((w) => (RF && RF.compact && R[w] ? RF.compact(RF.citeWork(R, w)) : w)).join("; "); };
  // the two lines on the evidence of one proof (todo B290, V7 and V8) for the tooltip of a proof node and the info card: ev the
  // field evidence of a proof node or the result of evidenceOf; null without ev
  function evidenceLines(ev) {
    if (!ev) return null;
    const by = workNames(ev.works), open = ev.reconstructed.length + ev.questionable.length;
    const status = ev.stale ? "Suspended: statements or sources changed since the check"
      : ev.status === "documented" ? `Verified in ${by}`
      : ev.status === "partly documented" ? `Partly verified in ${by}` + (open ? `: ${open} premise${open > 1 ? "s" : ""} not verified` : "")
      : "Derived from general knowledge, unverified";
    // the sentence of PROOF_EVIDENCE, the same as in the export (todo B464.12, K1)
    const done = window.PROOF_EVIDENCE.completenessText(ev, workNames(ev.completeBy));
    return { status, complete: done.charAt(0).toUpperCase() + done.slice(1) };
  }
  // the line on a questionable premise (V9): name its name, reasons from PROOF_EVIDENCE.questionReasons
  const REASON = { "place-unclear": () => "place unclear", "premises-changed": () => "premises changed", implicit: (r) => "used without being named" + (r.why ? ": " + r.why : "") };
  const questionLine = (name, reasons) => `Questionable: ${name} (${[...new Set(reasons.map((r) => (REASON[r.code] || (() => r.code))(r)))].join("; ")})`;
  // the evidence of proof i of the theorem key ("<folder>:<id>") for the page (todo B290): the one place that gathers the
  // inputs of PROOF_EVIDENCE.assess (the statement, the premises with their global ids "<prefix>:<id>" and statements, the
  // editions of references.js) and returns its result; null without PROOF_EVIDENCE, theorem or proof. Kept per key#i (the data
  // do not change while the page runs).
  const evidenceMemo = new Map();
  function evidenceOf(key, i) {
    const E = window.PROOF_EVIDENCE, TZ = window.THEOREM_ZOOM;
    if (!E || !TZ) return null;
    const memo = key + "#" + i;
    if (evidenceMemo.has(memo)) return evidenceMemo.get(memo);
    const D0 = TZ.data(), t = D0.get(key), proof = t && (t.proofs || [])[i];
    let out = null;
    if (proof) {
      const premiseOf = (ref) => { const pk = D0.resolve(ref, D0.folderOf(key)), x = D0.get(pk); return x ? { id: D0.refOf(pk, null), text: x.text, formula: x.formula } : null; };
      out = E.assess({ text: t.text, formula: t.formula }, proof, premiseOf, E.editionsOf(window.GRAPH_REFERENCES || {}));
    }
    evidenceMemo.set(memo, out);
    return out;
  }

  window.PROOF_TREE = { workNames, withCases, draw, numberSvg, numberHtml, squareOf, CORE, evidenceOf, evidenceLines, questionLine, proofCredit, stepsNote, moreEdge, mix, rim, lines, curve, curveControl };
})();
