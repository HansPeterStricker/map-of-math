// Helpers of the proof graph shared by the page graphs/areas.html, the export and the tests (window.PROOF_TREE). The window
// of the proof graph draws cards (proof-cards-draw.js); this file draws nothing itself.
//   curve(a, b, o), curveControl(a, b, k)   the curved line between two nodes of the map (area-util.js)
//   withCases(model, splits)                the nodes of the cases of a proof (PROOF_TREE_RECON.build)
//   numberHtml(n, core, max), squareOf(max), CORE   the number of a step as a small square in HTML (column, card, legend)
//   evidenceOf, evidenceLines, questionLine, workNames, proofCredit, stepsNote   the evidence of a proof and its lines
//   mix, rim                                colours (node-draw.js)
// The model: { nodes: [{ id, name, status, type, persons, year }], edges: [[a, b], …] } with b using a (PROOF_TREE_RECON.build,
// proof-tree-recon.js, todo B559.7). The older sketches in skizzen/ load the drawing of the former tree from the state
// stand/2026-12-02-vor-P0.
(function () {
  "use strict";
  const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const toHex = (a) => "#" + a.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
  const mix = (c, d, t) => { const A = hex(c), B = hex(d); return toHex(A.map((v, i) => v * t + B[i] * (1 - t))); };
  const rim = (c) => mix(c, "#000000", 0.65);
  // The curved line between two nodes (todo B166, user, 10 November 2026: "Auch in den Karten Kanten geschwungen wie im
  // Beweisgraphen"): a quadratic Bézier curve whose control point stands off the middle of the chord, perpendicular to it,
  // by k times its length (0.18), always to the same side of the direction a → b, so that the edges a → b and b → a run
  // apart. One function for every edge between nodes in areas.html.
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
  // the number of a step (todo B509.12.9, B559.17, B699.4): numberHtml(n, core, max) the white square in HTML
  // (NODE_DRAW.stepHtml, the one drawer, check-one-drawer.js), as large as the squares of a graph whose largest number is max (PROOF_GRAPH_TREE.squareOf; B1: the column of the steps, the info card, the tooltips and the legend)
  const CORE = "#c8372d";
  const squareOf = (max) => (window.PROOF_GRAPH_TREE ? window.PROOF_GRAPH_TREE.squareOf(max) : { half: 6, font: 7.6 });
  const numberHtml = (n, core, max) => { const S = squareOf(Math.max(Number(n) || 1, max || 0)); return window.NODE_DRAW.stepHtml(Number(n) || "", { r: S.half, font: S.font, core: !!core }); };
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

  window.PROOF_TREE = { workNames, withCases, numberHtml, squareOf, CORE, evidenceOf, evidenceLines, questionLine, proofCredit, stepsNote, mix, rim, curve, curveControl };
})();
