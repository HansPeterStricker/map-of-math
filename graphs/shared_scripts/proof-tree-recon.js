// The model of every proof graph (todo B559.7; plan reports/B559 2026-11-23 Beweisgraph zusammenfuehren/plan.md, tasks 3, 7
// and 9b; before since todo B540.7 the simple graph and the graph of the text, before that the tree by rule a/b): one model
// for the reconstructions A, A′, B and B′ of a proof, in the format { root, proof, home, rec, nodes, edges, initial } that
// PROOF_GRAPH_TREE lays out and PROOF_TREE.draw and NODE_DRAW draw (R3).
//   build(root, i, rec, view, o)   the model; the rules stand at the function
//   initialOpen(root, i, rec, o)   the keys of the initial state (as far as the text read goes)
//   steps(root, i, rec, o)         the numbered steps of a graph after B or BP, the one source of the numbers (todo B509.12.9,
//                                  B699.2: 1..n row by row from the leaves, with parts part by part; numberSteps below); build puts step and stepInfo at the node that carries a number, part at every node (partition), and
//                                  returns steps and edgeInfo ("a|b" -> { name, appliedTo, usedIn } of the entry behind an edge);
//                                  a node that is not a node of the map is drawn with its short name (shortName, todo B662.4),
//                                  its long name stays in label; a proof node of A or B carries stepName (proofShortName of
//                                  its reconstruction or intermediate result, todo B698), drawn beside the square, and caption
//                                  (short of B3) for its tooltip
//   stepProof(key)                 the proof shown when a theorem unfolds (0, the first entry of proofs; F5 a)
//   displayName(name, statement)   the name drawn: the name of the data with a capital first letter; isNumberName(name)
//   decorate(g, L)                 the grey line "+n results" below every folded intermediate result (and "+n merged" below
//                                  every step with steps merged by "Simplify", todo B673) of a tree drawn by
//                                  PROOF_TREE.draw into g (layout L), and the small tick of a node formalized in Lean (BP);
//                                  the single tree and the grid call it alike
// BP (generated mechanically from a Lean blueprint, todo B653.4) is built like B (fromText). Every node of a graph BP whose
// object carries leanState gets lean { state, decls } for its tooltip, including the result of the proof and its premises.
// Keys: theorems "<folder>:<id>" as in theorem-zoom.js; their proof nodes "<key>#proof:<i>"; intermediate results of the step
// of the theorem k "<k>#int:<j>"; entries outside the map "<k>#x:<n>" (external: true, statement; drawn grey, no click, no line
// of the legend; decision E4 of todo B540.7); the proof node of an unfolded intermediate result "<k>#int:<j>#proof:0" (dot: true,
// a square like every proof node, todo B559.18, B559.19); methods and constructions "<folder>:method:<id>", "<folder>:construction:<id>".
// A proof node carries rec and stepRec (its reconstruction), review (PROOF_VARIANTS.reviewText at B), unlinked (the names of
// methods and constructions without a node, for its tooltip) and evidence { status, stale, works, … }: evidence.status of a
// step at B is "documented" when PROOF_VARIANTS.documented holds for the whole reconstruction, at B′ as PROOF_TREE.evidenceOf
// says. A theorem every entry of which in the graph is silent carries tacit: true (todo B692.4; decorate draws its ring).
// Not enumerable, for the export only (todo B654.3): record (the reconstruction A or B at the proof node of a step, or at the
// theorem when the step has no premises to show; the intermediate result at its node) and uses (at a proof node, premise key -> entry of usedResults).
// o: { method(ref, folder), construction(ref, folder), recsOf(key, i), aCap } (null: none shown; aCap see initialSteps).
// Classic script (window.PROOF_TREE_RECON), no DOM except in decorate; reads THEOREM_ZOOM.data(), PROOF_VARIANTS, AREA_DATA,
// PERSON_ROLES, PROOF_TREE. Loaded after proof-tree.js.
(function () {
  "use strict";
  const list = (x) => (Array.isArray(x) ? x : []);
  const W = typeof window !== "undefined" ? window : globalThis;
  // a statement without a node (an entry outside the map) is drawn with the derived kind unlinked, an intermediate result of
  // the text with the derived kind intermediate of node-shapes.js: both circles filled light grey (todo B559.7, task 9b)
  const UNLINKED = () => (W.NODE_SHAPES && W.NODE_SHAPES.drawKind ? W.NODE_SHAPES.drawKind("theorem", { unlinked: true }) : "theorem");
  const AUXILIARY = () => (W.NODE_SHAPES && W.NODE_SHAPES.drawKind ? W.NODE_SHAPES.drawKind("konstruktion", { auxiliary: true }) : "konstruktion");
  const INTERMEDIATE = () => (W.NODE_SHAPES && W.NODE_SHAPES.drawKind ? W.NODE_SHAPES.drawKind("theorem", { intermediate: true }) : "theorem");
  const proofKey = (k, i) => k + "#proof:" + i;
  // data for the export (todo B654.3, PROOF_EXPORT.describe), not enumerable so that the model stays as it was for every other
  // reader: record (the reconstruction at the proof node of a step after A or B, the intermediate result at its node) and uses
  // (at a proof node: Map premise key -> the entry of usedResults that gave the edge)
  const hide = (o, name, value) => Object.defineProperty(o, name, { value, enumerable: false, writable: true, configurable: true });
  // the names of methods and constructions without a node, for the tooltip of the proof node (E4)
  const unlinkedNames = (refs) => list(refs).filter((r) => r && typeof r === "object" && !r.node && r.name).map((r) => r.name);

  // ---- one model for every proof graph (todo B559.7, task 3 of the plan reports/B559 2026-11-23 Beweisgraph
  // zusammenfuehren/plan.md, with the addendum of the coordinator) -------------------------------------------------------
  // build(root, i, rec, view, o) -> { root, proof, home, rec, nodes, edges, initial }: the proof graph of reconstruction rec
  // ("A", "B", "BP", "Bp", "Ap"; another or a missing one: the best, PROOF_VARIANTS.bestGraph) of proof i of the theorem root.
  // view { open, closed }: keys unfolded and folded beyond the initial state. o { method(ref, folder), construction(ref,
  // folder), recsOf(key, i) } (recsOf: the items of PROOF_VARIANTS.cardItems of proof i of a theorem; without it a further
  // step is read as A′).
  //   - A step is a theorem unfolded with one of its proofs and a reconstruction (its proof node "<key>#proof:<pi>" carries
  //     stepRec, as does the theorem), or an intermediate result unfolded. The root with proof i and rec is the first step.
  //   - A step reads its premises from its reconstruction: A′ and B′ the premises and cases of the proof (forks by withCases;
  //     the marks of the edges at B′ from PROOF_TREE.evidenceOf, at A′ all reconstructed), A and B the entries of usedResults
  //     and the cases of the reconstruction (B559.4; marks at B by the entry of each edge, todo B559.21), and the entries of
  //     assumes with a node of the data, below the proof node (todo B699.2: PROOF_USES.of lists them, DATENMODELL.md 2.3; one
  //     list for card and graph)
  //   - Rule (0): an intermediate result j of the step of the theorem k ("<k>#int:<j>") hangs below every step whose
  //     usedResults names it (an entry with inText or without node whose name is its label), never in addition below the proof
  //     node; one that no entry names hangs below the proof node (of a cycle of intermediate results only named by each other,
  //     the first). Any other entry without a node of the data is an entry outside the map ("<k>#x:<n>", external).
  //   - Rule (0a), a result stands once (todo B699.3*): an intermediate result that several lines of one text record (the same
  //     source.work, label and statement) is one node, the one of the first step unfolded; the other steps use that node.
  //   - A key in (open ∪ initial) \ closed unfolds: an intermediate result with its usedResults, a theorem with the proof of
  //     the initial state (initialOpen) or else with stepProof(key) (0, F5 a) and its best reconstruction. A theorem whose
  //     proof shows no premise does not unfold (no empty proof node; canUnfold false).
  //   - An edge that would close a cycle is left out; every node stands once, several users give several edges (arcs).
  //   - status "target" (the root) or "own" (every other node, T3a); unfolded at a theorem or intermediate result unfolded,
  //     canUnfold at one with premises to show; ownPart at the root, its proof node, the keys of initialOpen present and the
  //     proof nodes, cases, methods and constructions of their steps, only at B and B′ (F4 a).
  // initialOpen(root, i, rec, o) -> keys: the initial state, as far as the text read goes (user, 23 November 2026: "maximal
  // aufgeklappt nur in Bezug auf den written proof"): at B every intermediate result and every theorem of an entry with
  // inText: true that has a proof with a reconstruction B of the same source.work (that proof is shown, as B; repeated below
  // it); at B′ every theorem with a proof that has a reference read of the same work (that proof is shown, as B′); at A′
  // nothing. At A (todo B678.2; user, 24 November 2026: "für die Darstellung des Graphen entscheiden wir das rekursiv für alle
  // Prämissen bekannter Knoten, deren Prämissen und deren Prämissen nach Weg A in den Graph gezeichnet werden bis zu einer
  // maximalen Tiefe von 4 oder 5. Und Prämissen, die nicht in der Datenbank sind, bleiben graue Kreise und werden nicht weiter
  // aufgeklappt"; coordinator: depth 4, at most about 60 nodes): every premise that is a theorem of the data unfolds with its
  // standard proof (stepProof) and its reconstruction A, else its premises (A′), breadth first, level by level, as far as
  // A_DEPTH levels below the root (the nodes of level A_DEPTH stay folded, canUnfold as usual); when the next level would make
  // the graph larger than A_CAP nodes, the unfolding stops before that level. Entries without a node stay grey circles.
  const stepProof = () => 0;
  // the proof graph of A (todo B678.2): levels of premises shown below the root, and the largest number of nodes of the initial state
  const A_DEPTH = 4, A_CAP = 60;
  // names that are only a number (task 7, F3 b; 101 of 174 names of the intermediate results and entries in B): "Theorem 9.2",
  // "Lemma 6.5", "(2.8)", "1.20", "observation (2.8)"; drawn as it stands, the statement only in the tooltip
  const NUMBER_NAME = /^(?:(?:lemma|theorem|corollary|proposition|remark|example|observation|claim|equation)\s+)?\(?\d+(?:\.\d+)*[a-z]?\)?$/i;
  const isNumberName = (name) => NUMBER_NAME.test(String(name || "").trim());
  // the first letter capital, also after leading tags; names in code style (decl names with _ or .) stay (user, 23 November
  // 2026: "NICHTS fängt mit Kleinbuchstaben an, insbesondere nicht Kurzfassungen von Statements (kann mechanisch gelöst werden)")
  const capFirst = (x) => { const t = String(x == null ? "" : x); return /^[A-Za-z0-9']*[_.][A-Za-z]/.test(t) ? t : t.replace(/^((?:<[^>]+>|\s)*)([a-z])/, (m, pre, c) => pre + c.toUpperCase()); };
  // the name as it stands, with a capital first letter; a name that is only a number stays the number, the statement is only in
  // the tooltip (user, 23 November 2026: "Keine Doppelpunkte in den Labeln, nur Lemma 3.24 etc."; replaces F3 b)
  function displayName(name, statement) {
    void statement;
    return capFirst(name);
  }
  // the designation of the source of an object of a reconstruction ("Lemma 6.5"; PROOF_VARIANTS.designationOf, todo B708.5f) and
  // the name drawn by NAMING.md N2: the short name, else the long name, else the designation as the column shows it ("Eq. 7.8")
  const designationOf = (x) => (W.PROOF_VARIANTS ? W.PROOF_VARIANTS.designationOf(x) : null) || "";
  const nameOrDesignation = (name, x) => String(name || "").trim() || (W.PROOF_VARIANTS ? W.PROOF_VARIANTS.designationShown(designationOf(x)) : "");
  const RECS = ["A", "B", "BP", "Bp", "Ap"];
  // the reconstructions from a text read: B and BP (the blueprint, todo B653.4)
  const fromText = (r) => r === "B" || r === "BP";
  // the Lean state of an object of a reconstruction BP, or null
  const leanOf = (o) => (o && typeof o.leanState === "string" ? { state: o.leanState, decls: list(o.leanDecls).slice() } : null);
  // the step of an initial state: { pi, rec, work } of a theorem reached from a step with the reconstruction srec and work
  function initialStep(D0, k, srec, work, entry, itemsOf) {
    const t = D0.get(k), ps = (t && t.proofs) || [];
    if (!work) return null;
    if (fromText(srec)) {
      if (!entry || entry.inText !== true) return null;
      for (let pi = 0; pi < ps.length; pi++) { const it = itemsOf(k, pi).find((x) => fromText(x.key)); if (it && it.variant && it.variant.source && it.variant.source.work === work) return { pi, rec: it.key }; }
      return null;
    }
    if (srec === "Bp") {
      const pi = ps.findIndex((p) => list(p.refs).some((r) => r && r.access === "read" && r.work === work));
      return pi >= 0 ? { pi, rec: "Bp", work } : null;
    }
    return null;
  }
  function grow(root, i, rec, decide, o) {
    o = o || {};
    const D0 = W.THEOREM_ZOOM.data(), t0 = D0.get(root), PV = W.PROOF_VARIANTS, AD = W.AREA_DATA;
    if (!t0) return null;
    const home = D0.folderOf(root), nodes = new Map(), edges = [], splits = [], steps = [];
    // rule (0a), a result stands once (todo B699.3*): the same intermediate result in the reconstructions of several lines of one
    // text (the same source.work, label and statement) is one node, the one of the first step unfolded (breadth first from the
    // root, so the root's own first); same: identity -> { key, step, j }, owner: node key -> the step whose intermediate result it is
    const same = new Map(), owner = new Map();
    const intId = (step, m) => (fromText(step.rec) && step.work ? JSON.stringify([step.work, m.label || "", m.statement || ""]) : null);
    const itemsOf = (k, pi) => { if (o.recsOf) return list(o.recsOf(k, pi)); const p = ((D0.get(k) || {}).proofs || [])[pi]; return p && PV ? PV.cardItems(p, null) : []; };
    const reaches = (a, b) => { const seen = new Set([a]), todo = [a]; while (todo.length) { const x = todo.pop(); if (x === b) return true; edges.forEach(([p, q]) => { if (p === x && !seen.has(q)) { seen.add(q); todo.push(q); } }); } return false; };
    // the edge a -> b (b uses a); left out when it exists or would close a cycle
    const edge = (a, b) => { if (a === b || edges.some(([p, q]) => p === a && q === b) || reaches(b, a)) return false; edges.push([a, b]); return true; };
    const theorem = (k) => {
      if (!nodes.has(k)) { const t = D0.get(k); nodes.set(k, { id: k, key: k, name: t.name, status: k === root ? "target" : "own", type: "theorem", kind: t.kind, drawKind: AD && AD.drawKindOf ? AD.drawKindOf(t, t.kind) : t.kind, folder: D0.folderOf(k), year: t.year, importance: t.importance, foundation: !!t.foundation }); }
      return k;
    };
    // the reconstruction rec of proof pi of k: the item and its variant
    const itemOf = (k, pi, r) => itemsOf(k, pi).find((x) => x.key === r) || null;
    // the default step of a theorem (F5 a): stepProof and its best reconstruction
    const defaultStep = (k) => { const pi = stepProof(k); return { pi, rec: (PV && PV.bestGraph(itemsOf(k, pi))) || "Ap" }; };
    // the premises a step of k with s { pi, rec } would show (canUnfold, and no empty proof node)
    const shows = (k, s) => {
      const p = ((D0.get(k) || {}).proofs || [])[s.pi];
      if (!p) return 0;
      if (s.rec === "A" || fromText(s.rec)) { const it = itemOf(k, s.pi, s.rec), v = (it && it.variant) || {}; return list(v.usedResults).length + list(v.intermediate).length; }
      return list(p.premises).filter((r) => { const q = D0.resolve(r, D0.folderOf(k)); return q !== k && D0.get(q); }).length;
    };
    const queue = [];
    // e: the entry of usedResults that unfolded the theorem (its stored number, steps below)
    function unfoldTheorem(k, s, e) {
      const t = D0.get(k), p = ((t && t.proofs) || [])[s.pi], fk = D0.folderOf(k), pk = proofKey(k, s.pi), n = nodes.get(k);
      if (!p || n.unfolded) return;
      const it = itemOf(k, s.pi, s.rec) || {}, v = it.variant || {}, fromVariant = s.rec === "A" || fromText(s.rec);
      if (s.rec === "BP" && leanOf(v)) n.lean = leanOf(v);
      // a step without premises to show: no proof node; its reconstruction at the theorem, for the export
      if (!shows(k, s)) { if (fromVariant && it.variant) hide(n, "record", v); return; }
      nodes.set(pk, { id: pk, key: pk, type: "proof", kind: "proof", status: "own", of: k, proofIndex: s.pi, folder: fk,
        name: p.name || (s.pi ? "Proof " + (s.pi + 1) : "Standard proof"), persons: W.PERSON_ROLES ? W.PERSON_ROLES.proofByline(t, s.pi) : "", year: p.year || t.year || "", others: (t.proofs || []).length - 1,
        importance: Math.max(1, (t.importance || 3) - 1), complexity: p.complexity, rec: s.rec, stepRec: s.rec, idea: (fromVariant ? v.idea : p.idea) || "",
        unlinked: fromVariant ? unlinkedNames(v.methods).concat(o.construction ? [] : unlinkedNames(v.constructions)) : [],
        // the short name drawn beside the square and its caption of B3 for the tooltip (todo B698)
        stepName: fromVariant ? capFirst(v.proofShortName || "") : "", caption: fromVariant ? capFirst(v.short || "") : "" });
      if (!edge(pk, k)) { nodes.delete(pk); return; }
      if (fromVariant) hide(nodes.get(pk), "record", v);
      n.unfolded = true; n.stepRec = s.rec;
      const work = fromText(s.rec) ? v.source && v.source.work : s.rec === "Bp" ? s.work || it.work : null;
      const step = { key: k, pi: s.pi, proof: pk, rec: s.rec, work, variant: v, entries: new Map(), dots: [], entry: e || null, aux: new Map() };
      steps.push(step);
      if (fromText(s.rec)) nodes.get(pk).review = PV.reviewText(v);
      besideInputs(step, pk, fk, fromVariant ? v.constructions : p.constructions, fromVariant ? v.methods : p.methods, (j) => k + "#h" + pk.slice(pk.lastIndexOf(":")) + ":" + j);
      if (!fromVariant) {
        list(p.premises).forEach((r) => { const q = D0.resolve(r, fk); if (q !== k && D0.get(q)) premise(step, theorem(q), pk, null); });
        if (Array.isArray(p.cases)) splits.push({ step: pk, cases: p.cases.map((c) => ({ label: c.label, premises: list(c.premises).map((r) => D0.resolve(r, fk)).filter((q) => nodes.has(q)) })) });
        return;
      }
      const ints = list(v.intermediate);
      step.intKeys = [];
      ints.forEach((m, j) => { const id = intId(step, m); if (id && !same.has(id)) same.set(id, { key: k + "#int:" + j, step, j }); });
      step.named = (e) => (e && (e.inText === true || e.node === undefined) && e.name ? ints.findIndex((m) => m.label === e.name) : -1);
      step.ext = 0;
      step.extOf = new Map();
      list(v.usedResults).forEach((e) => { const q = entryNode(step, e); if (q) premise(step, q, pk, e); });
      list(v.assumes).forEach((e) => { if (e && typeof e.node === "string") { const q = entryNode(step, e); if (q && D0.get(q)) premise(step, q, pk, e); } });
      // rule (0): the intermediate results no entry names below the proof node; of a cycle only named within, the first
      const namers = ints.map((_, j) => [list(v.usedResults)].concat(ints.map((m) => list(m.usedResults))).map((es, u) => (es.some((e) => step.named(e) === j) ? u - 1 : null)).filter((u) => u !== null && u !== j));
      const reached = new Set(), mark = (j) => { if (reached.has(j)) return; reached.add(j); ints.forEach((_, q) => { if (namers[q].includes(j)) mark(q); }); };
      ints.forEach((_, j) => { if (namers[j].includes(-1)) mark(j); });
      ints.forEach((_, j) => { if (!namers[j].length) { mark(j); premise(step, intNode(step, j), pk, null); } });
      ints.forEach((_, j) => { if (!reached.has(j)) { mark(j); premise(step, intNode(step, j), pk, null); } });
      if (Array.isArray(v.cases)) {
        const byName = new Map();
        step.entries.forEach((q, e) => { if (e.name) byName.set(e.name, q); if (e.node) byName.set(e.node, q); });
        ints.forEach((m, j) => byName.set(m.label, step.intKeys[j] || k + "#int:" + j));
        splits.push({ step: pk, cases: v.cases.map((c) => ({ label: c.label, premises: list(c.results).map((r) => byName.get(r)).filter((q) => q && nodes.has(q)) })) });
      }
    }
    // the methods and constructions of a step or of one of its intermediate results: inputs of its proof node pk like the results
    // it uses (todo B740). A method or construction with a node of the data stands beside the proof node; an auxiliary object
    // without a concept of the map is a light grey diamond in the same column (todo B559.16; the name shortened in the picture by
    // the layout, the whole name in the tooltip), one node per name within a step (auxKey(j) the key of a new one); the others
    // only in the tooltip of the proof node (E4)
    function besideInputs(step, pk, fk, cons, meths, auxKey) {
      const beside = (refs, type, find) => {
        if (!find) return;
        list(refs).forEach((r) => {
          const ref = typeof r === "string" ? r : r && r.node, m = ref ? find(ref, fk) : null;
          if (!m) return;
          const mk = m.folder + ":" + type + ":" + m.id;
          if (!nodes.has(mk)) nodes.set(mk, { id: mk, key: mk, name: m.name, status: "own", type, kind: type === "method" ? "method" : m.kind || "konstruktion", folder: m.folder, importance: m.importance, ref });
          edge(mk, pk);
        });
      };
      beside(cons, "construction", o.construction);
      if (o.construction) list(cons).forEach((r, j) => {
        if (!r || typeof r !== "object" || r.node || !r.name) return;
        const hk = step.aux.get(r.name) || auxKey(j);
        step.aux.set(r.name, hk);
        if (!nodes.has(hk)) nodes.set(hk, { id: hk, key: hk, name: capFirst(r.shortName || r.name), label: capFirst(r.name), statement: "", status: "own", type: "construction", kind: "konstruktion", drawKind: AUXILIARY(), folder: fk, auxiliary: true });
        edge(hk, pk);
      });
      beside(meths, "method", o.method);
    }
    // the number of the methods and constructions of an intermediate result m that besideInputs would show
    const besideCount = (m, fk) => list(m.constructions).filter((r) => o.construction && (r && typeof r === "object" && !r.node && r.name || (typeof r === "string" ? r : r && r.node) && o.construction(typeof r === "string" ? r : r.node, fk))).length
      + list(m.methods).filter((r) => o.method && (typeof r === "string" ? r : r && r.node) && o.method(typeof r === "string" ? r : r.node, fk)).length;
    // the node of an entry of usedResults at a step: an intermediate result, a theorem of the data, or an entry outside the map
    function entryNode(step, e) {
      if (!e || typeof e !== "object") return null;
      const j = step.named(e);
      const q = j >= 0 ? intNode(step, j) : typeof e.node === "string" ? D0.resolve(e.node, D0.folderOf(step.key)) : null;
      if (j < 0 && q === step.key) return null;
      let out = q;
      // an entry outside the map stands once per step: the same name and statement give the same node (V5, todo B559.19; user,
      // 23 November 2026: "ja"; principle "a result stands once")
      const same = j < 0 && !(q && D0.get(q)) ? (e.name || e.node || "Unnamed result") + "|" + (e.statement || "") : null;
      if (same && step.extOf.has(same)) out = step.extOf.get(same);
      else if (same) {
        out = step.key + "#x:" + step.ext++;
        step.extOf.set(same, out);
        // the short name drawn, the long name in label (todo B662.4; DATENMODELL.md 2.3 "Kurznamen")
        nodes.set(out, { id: out, key: out, name: displayName(nameOrDesignation(e.shortName || e.name || e.node, e) || "Unnamed result", e.statement), label: capFirst(e.name || e.node || "Unnamed result"), designation: designationOf(e), statement: capFirst(e.statement || ""), status: "own", type: "theorem", kind: "theorem", drawKind: UNLINKED(), folder: D0.folderOf(step.key), external: true,
          // the words of the text and the place, or why it is used without being named, for the tooltip (todo B559.11)
          quote: e.quote || "", loc: e.loc || "", why: e.silent || !e.quote ? e.why || "" : "", lean: leanOf(e) });
      } else if (j < 0) { theorem(q); if (leanOf(e) && !nodes.get(q).lean) nodes.get(q).lean = leanOf(e); }
      step.entries.set(e, out);
      return out;
    }
    function intNode(step, j) {
      if (step.intKeys[j]) return step.intKeys[j];
      const id = intId(step, list(step.variant.intermediate)[j] || {}), at = (id && same.get(id)) || { key: step.key + "#int:" + j, step, j };
      const k = (step.intKeys[j] = at.key);
      if (!nodes.has(k)) {
        step = at.step; j = at.j;
        owner.set(k, step);
        const m = list(step.variant.intermediate)[j] || {}, c = list(m.usedResults).length, fk = D0.folderOf(step.key);
        nodes.set(k, { id: k, key: k, name: displayName(nameOrDesignation(m.shortName || m.label, m), m.statement), label: capFirst(m.label || ""), designation: designationOf(m), statement: capFirst(m.statement || ""), statementShort: capFirst(m.statementShort || ""), status: "own", type: "theorem", kind: "theorem", drawKind: INTERMEDIATE(), folder: fk,
          loc: m.loc || "", section: m.section || "", intermediate: true, index: j, of: step.key, count: c, canUnfold: c + besideCount(m, fk) > 0, unfolded: false, lean: leanOf(m) });
        hide(nodes.get(k), "record", m);
      }
      return k;
    }
    // a premise q at the step (its proof node or an intermediate result at): the edge, and whether q unfolds
    function premise(step, q, at, e) {
      if (!edge(q, at)) return;
      if (e) { const pn = nodes.get(at); if (!pn.uses) hide(pn, "uses", new Map()); pn.uses.set(q, e); }
      const n = nodes.get(q);
      if (n.intermediate) { if (!n.queued && decide(q, { int: true, step })) { n.queued = true; if (n.canUnfold) queue.push(() => unfoldInt(owner.get(q) || step, n)); } return; }
      if (n.type !== "theorem" || n.external || n.queued) return;
      const s = decide(q, { step, entry: e, initial: () => initialStep(D0, q, step.rec, step.work, e, itemsOf), fallback: () => defaultStep(q) });
      if (s) { n.queued = true; queue.push(() => unfoldTheorem(q, s, e)); }
    }
    // an intermediate result unfolds with a proof node of its own, a square like every proof node (todo B559.18, B559.19; user, 23 November 2026: "ja"
    // to: an intermediate result gets a proof node like every theorem, at first small): the results, methods and constructions
    // it uses hang below that proof node "<int>#proof:0" (todo B740); without any of them shown there is no proof node (as at a
    // theorem; the rule at the end of grow)
    function unfoldInt(step, n) {
      n.unfolded = true;
      const dk = n.id + "#proof:0", m = list(step.variant.intermediate)[n.index] || {};
      nodes.set(dk, { id: dk, key: dk, type: "proof", kind: "proof", dot: true, status: "own", of: n.id, proofIndex: 0, folder: n.folder, name: "", persons: "", year: "", others: 0, rec: step.rec, stepRec: step.rec,
        // the short name of its own proof beside the square (todo B698), never the short name of the result above it
        stepName: capFirst(m.proofShortName || ""), caption: capFirst(m.short || "") });
      if (!edge(dk, n.id)) { nodes.delete(dk); return; }
      step.dots.push(dk);
      list(m.usedResults).forEach((e) => { if (step.named(e) === n.index) return; const q = entryNode(step, e); if (q) premise(step, q, dk, e); });
      besideInputs(step, dk, n.folder, m.constructions, m.methods, (j) => n.id + "#h:" + j);
    }
    theorem(root);
    const items0 = itemsOf(root, i), r0 = RECS.includes(rec) && items0.some((x) => x.key === rec) ? rec : (PV && PV.bestGraph(items0)) || "Ap";
    unfoldTheorem(root, { pi: i, rec: r0, work: (items0.find((x) => x.key === r0) || {}).work });
    while (queue.length) queue.shift()();
    // a proof step without an input is no proof node (principle of graphs/CLAUDE.md; user, 25 November 2026: "Ein Knoten ohne
    // Ingoing ist immer eine unbewiesene Prämisse", "Falls doch, muss der bewiesene Satz ohne Beweisschrittknoten bleiben, als
    // unbewiesenes used result"; todo B740): its result stays an applied result without proof, folded, and gets no number
    nodes.forEach((pn, id) => {
      if (pn.type !== "proof" || edges.some(([, b]) => b === id)) return;
      nodes.delete(id);
      for (let x = edges.length - 1; x >= 0; x--) if (edges[x][0] === id) edges.splice(x, 1);
      steps.forEach((st) => { st.dots = st.dots.filter((d) => d !== id); });
      const r = nodes.get(pn.of);
      if (r) { r.unfolded = false; r.noInput = true; r.canUnfold = false; }
    });
    for (let x = splits.length - 1; x >= 0; x--) if (!nodes.has(splits[x].step)) splits.splice(x, 1);
    // whether a theorem not unfolded could be: canUnfold
    nodes.forEach((n) => { if (n.type === "theorem" && !n.intermediate && !n.external && !n.unfolded && n.id !== root) n.canUnfold = !n.noInput && shows(n.id, defaultStep(n.id)) > 0; else if (n.type === "theorem" && !n.intermediate && !n.external && n.unfolded) n.canUnfold = true; delete n.queued; delete n.noInput; });
    return { D0, home, nodes, edges, splits, steps, rec: r0, itemsOf };
  }
  // the keys of the initial state (see above) and their steps
  // At A also depth (key -> level below the root, 1 = an immediate premise) and levels (the levels unfolded below the root).
  function initialSteps(root, i, rec, o) {
    // L: at A, the theorems up to level L unfold (0: only the root)
    const once = (L) => {
      const out = new Map(), depth = new Map([[root, 0]]);
      let aRoot = null;
      const g = grow(root, i, rec, (k, c) => {
        if (c.int) { if (fromText(c.step.rec)) { out.set(k, true); return true; } return false; }
        // the first call comes from the step of the root
        if (aRoot === null) aRoot = c.step.key === root && c.step.rec === "A";
        if (!aRoot) { const s = c.initial(); if (s) out.set(k, s); return s; }
        const d = (depth.has(c.step.key) ? depth.get(c.step.key) : A_DEPTH) + 1;
        if (!depth.has(k) || depth.get(k) > d) depth.set(k, d);
        if (d > L) return false;
        const s = aStep(k, o);
        out.set(k, s);
        return s;
      }, o);
      return { out, g, aRoot: !!aRoot, depth, levels: aRoot ? L : 0 };
    };
    // o.aCap: another largest number of nodes (tests and measurements; Infinity: depth only)
    const cap = o && typeof o.aCap === "number" ? o.aCap : A_CAP;
    let r = once(0);
    if (!r.g || !r.aRoot) return r;
    for (let L = 1; L < A_DEPTH; L++) { const n = once(L); if (n.g.nodes.size > cap) break; r = n; }
    return r;
  }
  // the step of a premise unfolded at A: its standard proof with its reconstruction A, else with its premises (A′)
  function aStep(k, o) {
    const pi = stepProof(k), p = ((W.THEOREM_ZOOM.data().get(k) || {}).proofs || [])[pi], PV = W.PROOF_VARIANTS;
    const items = o && o.recsOf ? list(o.recsOf(k, pi)) : p && PV ? PV.cardItems(p, null) : [];
    return { pi, rec: items.some((x) => x.key === "A") ? "A" : "Ap" };
  }
  // ---- the numbers of the steps (todo B509.12.9, B699.2; DATENMODELL.md 2.3 "Nummerierte Beweisschritte", display rules 1 to 4)
  // numberSteps(root, g): the one source of the numbers of a graph after B or BP, for the graph, the column of the steps and the
  // info card alike (R3). Empty unless the reconstruction of the root is read from a text (B, BP). The numbers are computed, not
  // read (todo B699.2; coordinator, 24 November 2026: "the numbers 1..n over all squares shown, levels from the leaves, row by
  // row"): every proof node of the initial state g (initialSteps) gets one number 1..n; a result with a stored number but
  // without a proof node in g gets none (a step without an input is no proof node, grow; todo B740); without parts the order is
  // the row (the longest path from a leaf, the leaves in row 0), within a row the stored number (fields step of B.6 and of the
  // blueprint), a node without one just before its first user, then the order of the model; with parts (partition) part by
  // part, see below.
  // A premise always has a smaller number than its users. A proof node unfolded only by a click is not in g and gets no number.
  // The stored numbers only give the order and the texts of a step:
  //   - the proof node of the root: v.step; an intermediate result j of the root: intermediate[j].step
  //   - a theorem unfolded in the initial state through an entry with step s: its proof node s; its intermediate results their
  //     own step when the step of its reconstruction is s too
  //   - an entry with step whose theorem does not unfold: the number at the result (keys empty)
  // A step without stored texts takes them from the node and its record (label, statement, idea, short names).
  // Item: { n, keys (the proof node with this number, or none), result (the key of the result), label (long name), designation
  //   (of the source, "Lemma 6.5"; todo B699.9), shortName (of
  //   the result), proofShortName (of the step, todo B698: the head of the step in the column, the card and the tooltip), short
  //   (caption of B3), statement, idea, formulation, execution, unsure, core (the stored number in coreSteps of the root), coreWhy
  //   (at the core steps), loc, stored (the stored number or null), row (within its part when there are parts), part (or null) }
  // The list carries partOf (Map id -> part, null without parts).
  function storedSteps(g) {
    const out = new Map(), st0 = g.steps[0], v0 = st0.variant || {};
    if (!Number.isInteger(v0.step)) return out;
    const D0 = g.D0, core = new Set(list(v0.coreSteps)), run = (v0.explained || {}).run;
    const add = (n, key, result, x) => {
      if (!Number.isInteger(n)) return;
      // Source numbers can repeat across the proofs combined in one graph.
      const identity = key || result;
      if (out.has(identity)) return;
      out.set(identity, itemOf(n, key ? [key] : [], result, x, core.has(n), core.has(n) ? v0.coreWhy || "" : ""));
    };
    const stepped = new Set();
    g.steps.forEach((st, si) => {
      const v = st.variant || {}, t = D0.get(st.key) || {};
      const s = si === 0 ? v.step : st.entry && Number.isInteger(st.entry.step) ? st.entry.step : null;
      if (!Number.isInteger(s) || !fromText(st.rec)) return;
      stepped.add(st.key);
      add(s, g.nodes.has(st.proof) ? st.proof : null, st.key, Object.assign({}, v, { label: t.name, statement: t.text, shortName: "" }));
      if (si !== 0 && v.step !== s) return;
      list(v.intermediate).forEach((m, j) => {
        if (!Number.isInteger(m.step)) return;
        const rk = (st.intKeys && st.intKeys[j]) || st.key + "#int:" + j, dk = rk + "#proof:0";
        add(m.step, g.nodes.has(dk) ? dk : null, rk, m);
      });
    });
    // entries with a number whose theorem does not unfold in the initial state
    g.steps.forEach((st) => st.entries.forEach((q, e) => {
      if (!Number.isInteger(e.step) || !q || stepped.has(q) || !D0.get(q)) return;
      // the texts from its reconstruction of the same run, when there is one
      const t = D0.get(q);
      let v = null;
      if (run) list(t.proofs).some((_, pi) => { const it = list(g.itemsOf(q, pi)).find((x) => fromText(x.key) && x.variant && x.variant.explained && x.variant.explained.run === run); if (it) v = it.variant; return !!v; });
      add(e.step, null, q, Object.assign({}, v || {}, { label: t.name, statement: t.text, shortName: "" }));
    }));
    return out;
  }
  function itemOf(n, keys, result, x, core, coreWhy) {
    return { n, keys, result, label: capFirst(x.label || ""), shortName: x.shortName ? capFirst(x.shortName) : "", designation: designationOf(x),
      proofShortName: x.proofShortName ? capFirst(x.proofShortName) : "", short: capFirst(x.short || ""),
      statement: capFirst(x.statement || ""), idea: x.idea || "", formulation: Number.isInteger(x.formulation) ? x.formulation : null,
      execution: Number.isInteger(x.execution) ? x.execution : null, unsure: list(x.unsure).slice(), core: !!core, coreWhy: coreWhy || "", loc: x.proofLoc || "" };
  }
  // partition(root, rec, nodes, edges): the parts of a proof (todo B699.2; bericht-B699.2b.md, section 2), the one rule, used by
  // numberSteps; build puts the part at every node of the model (n.part), PROOF_GRAPH_SECTIONS.parts reads it there. Null without any
  // intermediate result with a field section. Rule: an intermediate result of another row of the run (B) belongs to the part of
  // that row, named by its theorem; one of the row of the root, and every intermediate result of BP, to its section; a theorem
  // unfolded with its own step to its own part; squares to the part of their result; the root and its square to "Theorem"; every
  // other node to the part of its first user, a node of "Theorem" used by another part to the part of its first such user; a
  // part below four nodes joins the part of its first user outside. numberSteps then gives a leaf without a number that several
  // parts use to the first of them in the order of the boxes (todo B699.4, F2 a; no line between sections runs upwards).
  // Returns Map id -> name of the part.
  // memoised longest path along next(id) over ids; an edge back into a node on the way counts nothing
  function longestOver(ids, next) {
    const out = new Map(), busy = new Set();
    const f = (id) => { if (out.has(id)) return out.get(id); if (busy.has(id)) return 0; busy.add(id); const xs = next(id); let v = 0; xs.forEach((x) => { v = Math.max(v, 1 + f(x)); }); busy.delete(id); out.set(id, v); return v; };
    ids.forEach(f);
    return out;
  }
  function partition(root, rec, nodes, edges) {
    if (!nodes.some((n) => n.intermediate && n.section)) return null;
    const byId = new Map(nodes.map((n) => [n.id, n])), users = new Map(nodes.map((n) => [n.id, []]));
    edges.forEach(([a, b]) => { if (users.has(a) && byId.has(b)) users.get(a).push(b); });
    const part = new Map(), bp = rec === "BP";
    const nameOf = (k) => { const n = byId.get(k); return n ? String(n.name || n.label || k).replace(/^((?:<[^>]+>|\s)*)([a-z])/, (m, a, c) => a + c.toUpperCase()).replace(/<[^>]+>/g, "") : k; };
    nodes.forEach((n) => {
      if (n.type !== "theorem" || n.id === root) return;
      if (n.intermediate) { if (!bp && n.of && n.of !== root) part.set(n.id, nameOf(n.of)); else if (n.section) part.set(n.id, n.section); return; }
      if (n.unfolded && nodes.some((x) => x.type === "proof" && x.of === n.id && x.stepRec)) part.set(n.id, nameOf(n.id));
    });
    part.set(root, "Theorem");
    nodes.forEach((n) => { if (n.type === "proof" && n.of) { if (n.of === root) part.set(n.id, "Theorem"); else if (part.has(n.of)) part.set(n.id, part.get(n.of)); } });
    for (let pass = 0; pass < 80; pass++) {
      let changed = false;
      nodes.forEach((n) => { if (part.has(n.id)) return; const u = users.get(n.id).find((x) => part.has(x)); if (u) { part.set(n.id, part.get(u)); changed = true; } });
      if (!changed) break;
    }
    nodes.forEach((n) => { if (!part.has(n.id)) part.set(n.id, "Theorem"); });
    // a node of "Theorem" (other than the root and its square) that a node of another part uses: the part of its first such
    // user, since "Theorem" comes last (todo B699.2: the numbers of a part form one range)
    const rootSquare = (n) => n.id === root || (n.type === "proof" && n.of === root);
    for (let pass = 0; pass < 80; pass++) {
      let changed = false;
      nodes.forEach((n) => { if (rootSquare(n) || part.get(n.id) !== "Theorem") return; const u = users.get(n.id).find((x) => part.get(x) !== "Theorem"); if (u) { part.set(n.id, part.get(u)); changed = true; } });
      if (!changed) break;
    }
    for (let pass = 0; pass < 20; pass++) {
      // methods and constructions do not count: with them a theorem proved on the way would rise above the limit and form a
      // section of its own (todo B699.8; Fermat, "Exactness of the Koszul complex")
      const size = new Map(), typeOf = new Map(nodes.map((n) => [n.id, n.type]));
      part.forEach((p, id) => size.set(p, (size.get(p) || 0) + (/^(method|construction)$/.test(typeOf.get(id)) ? 0 : 1)));
      const small = [...size].find(([p, k]) => p !== "Theorem" && k < 4);
      if (!small) break;
      const p = small[0], ids = [...part].filter(([, q]) => q === p).map(([id]) => id);
      let to = "Theorem";
      ids.some((id) => users.get(id).some((u) => { if (part.get(u) !== p) { to = part.get(u); return true; } return false; }));
      ids.forEach((id) => part.set(id, to));
    }
    return part;
  }
  function numberSteps(root, g) {
    // a core step only in a proof of more than one step (todo B692.3, B692.7; user, 24 November 2026, S242: "bei nur einem
    // Schritt ist das sinnlos!"): with one step neither the mark nor coreWhy
    const problems = [], done = (all) => {
      if (all.length < 2) all.forEach((x) => { x.core = false; x.coreWhy = ""; });
      return Object.assign(all, { problems });
    };
    if (!g || !g.steps.length || !fromText(g.steps[0].rec)) return done([]);
    const D0 = g.D0, nodes = g.nodes, stored = storedSteps(g), ids = [...nodes.keys()], order = new Map(ids.map((id, i) => [id, i]));
    const prems = new Map(ids.map((id) => [id, []])), users = new Map(ids.map((id) => [id, []]));
    g.edges.forEach(([a, b]) => { if (prems.has(b) && users.has(a)) { prems.get(b).push(a); users.get(a).push(b); } });
    // the stored item of a node: at its proof node; an item without a proof node in g gets no number (a step without an input
    // is no proof node, grow; todo B740)
    const atNode = new Map();
    stored.forEach((it) => it.keys.filter((k) => nodes.has(k)).forEach((k) => { if (!atNode.has(k)) atNode.set(k, it); }));
    const counted = ids.filter((id) => nodes.get(id).type === "proof");
    // memoised longest path along next(id) (grow leaves out every edge that would close a cycle)
    const longest = (next) => {
      const out = new Map(), busy = new Set();
      const f = (id) => { if (out.has(id)) return out.get(id); if (busy.has(id)) return 0; busy.add(id); const xs = next(id), v = xs.length ? 1 + Math.max(...xs.map(f)) : 0; busy.delete(id); out.set(id, v); return v; };
      ids.forEach(f);
      return out;
    };
    const row = longest((id) => prems.get(id)), depth = longest((id) => (id === root ? [] : users.get(id)));
    // the key within a row: the stored number, else just below the smallest key of its users (the users first: by depth)
    const key = new Map();
    ids.slice().sort((a, b) => depth.get(a) - depth.get(b) || order.get(a) - order.get(b)).forEach((id, i) => {
      const it = atNode.get(id);
      if (it) { key.set(id, it.n); return; }
      const us = users.get(id).map((u) => key.get(u)).filter((v) => v !== undefined && v !== Infinity);
      key.set(id, us.length ? Math.min(...us) - 0.01 - i * 1e-6 : Infinity);
    });
    // with parts (todo B699.2; coordinator, 25 November 2026: "number part by part"): the parts in the order of their
    // dependencies, a part before every part that uses it, ties by the order of the text (the smallest stored number of a part,
    // then the order of the model), "Theorem" last; a part uses another when one of its numbered nodes has a numbered premise
    // there, through nodes without a number (a result without a number, a method: it stands in the part of its first user and
    // orders nothing). Where two parts use each other (PFR B: the plan in section 3 states (3.13) and (3.14), sections 5 and 6
    // prove them), a numbered node with a numbered premise in a later part moves to that part, with its result, until no premise
    // stands in a later part; so the numbers of every part form one range. Within a part row by row from its own leaves (the
    // longest path inside the part). The numbers are then given one by one, the next being the first ready node (all its numbered
    // premises numbered) in that order, so that a premise always has a smaller number than its users.
    const partOf = partition(root, g.rec, [...nodes.values()], g.edges);
    let rowOf = row;
    if (partOf) {
      const isCounted = new Set(counted), nearest = new Map();
      const numberedPrems = (id) => {
        if (nearest.has(id)) return nearest.get(id);
        nearest.set(id, []);
        const out = new Set();
        prems.get(id).forEach((x) => { if (isCounted.has(x)) out.add(x); else numberedPrems(x).forEach((y) => out.add(y)); });
        nearest.set(id, [...out]);
        return nearest.get(id);
      };
      const names = [...new Set(ids.map((id) => partOf.get(id)))], pprem = new Map(names.map((k) => [k, new Set()]));
      counted.forEach((b) => numberedPrems(b).forEach((a) => { const pa = partOf.get(a), pb = partOf.get(b); if (pa !== pb && pa !== "Theorem") pprem.get(pb).add(pa); }));
      const first = new Map(), text = new Map();
      ids.forEach((id) => { const k = partOf.get(id), it = atNode.get(id); if (!first.has(k)) first.set(k, order.get(id)); if (it && !(text.get(k) <= it.n)) text.set(k, it.n); });
      const t = (k) => (text.has(k) ? text.get(k) : Infinity);
      // the place of a section in the text by its number ("6 Entropy version of PFR", "18.2 Dirichlet characters", "Appendix B
      // …" after the numbered ones), for the parts without a stored number (BP numbers few steps)
      const secOf = (k) => { const d = /^(\d+(?:\.\d+)*)[.\s]/.exec(k + " "), a = /^Appendix ([A-Z])\b/.exec(k); return d ? d[1].split(".").map(Number) : a ? [1e4 + a[1].charCodeAt(0)] : [Infinity]; };
      const bySec = (a, b) => { const x = secOf(a), y = secOf(b); for (let i = 0; i < Math.max(x.length, y.length); i++) { const u = x[i] === undefined ? -1 : x[i], v = y[i] === undefined ? -1 : y[i]; if (u !== v) return u < v ? -1 : 1; } return 0; };
      // the order: the next part is the first by the text whose premise parts all stand before it
      const rest = names.filter((k) => k !== "Theorem").sort((a, b) => t(a) - t(b) || bySec(a, b) || first.get(a) - first.get(b)), ord = [], placed = new Set();
      while (rest.length) {
        const open = (k) => [...pprem.get(k)].filter((x) => !placed.has(x) && x !== "Theorem").length;
        let j = rest.findIndex((k) => open(k) === 0);
        // in a cycle: the part with the fewest premise parts not yet placed, the first by the text among them
        if (j < 0) { const least = Math.min(...rest.map(open)); j = rest.findIndex((k) => open(k) === least); }
        const k = rest.splice(j, 1)[0];
        placed.add(k); ord.push(k);
      }
      if (names.includes("Theorem")) ord.push("Theorem");
      const rank = new Map(ord.map((k, i) => [k, i]));
      // a numbered node with a numbered premise in a later part moves to the latest such part, its result with it
      for (let pass = 0; pass < 200; pass++) {
        let changed = false;
        counted.forEach((b) => {
          let to = null, rt = rank.get(partOf.get(b));
          numberedPrems(b).forEach((a) => { const ra = rank.get(partOf.get(a)); if (ra > rt) { rt = ra; to = partOf.get(a); } });
          if (!to) return;
          partOf.set(b, to);
          const n = nodes.get(b);
          if (n.type === "proof" && n.of && n.of !== root && nodes.has(n.of)) partOf.set(n.of, to);
          changed = true;
        });
        if (!changed) break;
      }
      // a part left without a numbered node: its nodes to the part of their first user outside it (else "Theorem")
      for (let pass = 0; pass < 40; pass++) {
        const withNumber = new Set(counted.map((id) => partOf.get(id))), empty = ord.find((k) => k !== "Theorem" && !withNumber.has(k) && ids.some((id) => partOf.get(id) === k));
        if (!empty) break;
        const ms = ids.filter((id) => partOf.get(id) === empty);
        let to = "Theorem";
        ms.some((id) => users.get(id).some((u) => { if (partOf.get(u) !== empty) { to = partOf.get(u); return true; } return false; }));
        ms.forEach((id) => partOf.set(id, to));
      }
      rowOf = longest((id) => prems.get(id).filter((x) => partOf.get(x) === partOf.get(id)));
      const within = (a, b) => rowOf.get(a) - rowOf.get(b) || key.get(a) - key.get(b) || order.get(a) - order.get(b);
      const todo = counted.slice().sort((a, b) => rank.get(partOf.get(a)) - rank.get(partOf.get(b)) || within(a, b)), done = new Set(), seq = [];
      while (todo.length) {
        let j = todo.findIndex((id) => numberedPrems(id).every((x) => done.has(x) || x === id));
        if (j < 0) j = 0;
        const id = todo.splice(j, 1)[0];
        done.add(id); seq.push(id);
      }
      counted.splice(0, counted.length, ...seq);
      // a leaf without a number that several parts use belongs to the first of them in the order of the boxes (todo B699.4,
      // decision F2 a of the coordinator, 25 November 2026: "Keine Linie läuft nach oben"); after the numbers, so that they do not
      // change
      const isNumbered = new Set(counted), resultOfNumbered = new Set(counted.map((id) => nodes.get(id)).filter((n) => n.type === "proof" && n.of).map((n) => n.of));
      ids.forEach((id) => {
        if (id === root || isNumbered.has(id) || resultOfNumbered.has(id) || prems.get(id).length || nodes.get(id).type === "proof") return;
        const us = users.get(id).map((u) => partOf.get(u)).filter((k) => rank.has(k));
        if (us.length) partOf.set(id, us.reduce((a, b) => (rank.get(b) < rank.get(a) ? b : a)));
      });
    } else counted.sort((a, b) => row.get(a) - row.get(b) || key.get(a) - key.get(b) || order.get(a) - order.get(b));
    const all = counted.map((id, i) => {
      const n = nodes.get(id), it = atNode.get(id), keys = n.type === "proof" ? [id] : [], part = partOf ? partOf.get(id) : null;
      if (it) return Object.assign({}, it, { n: i + 1, keys, unsure: it.unsure.slice(), stored: it.n, row: rowOf.get(id), part });
      // a step without stored texts: from its node, its result and their records
      const result = n.of || id, r = nodes.get(result) || {}, t = r.intermediate || r.external ? null : D0.get(result);
      const rec = Object.assign({}, r.intermediate ? r.record : n.record);
      const x = Object.assign(rec, { label: t ? t.name : r.label || r.name || "", statement: t ? t.text : r.statement || "", shortName: t ? "" : rec.shortName || "",
        proofShortName: n.stepName || rec.proofShortName || "", short: n.caption || rec.short || "", idea: rec.idea || n.idea || "" });
      return Object.assign(itemOf(i + 1, keys, result, x, false, ""), { stored: null, row: rowOf.get(id), part });
    });
    return Object.assign(done(all), { partOf });
  }
  // steps(root, i, rec, o): the list of the numbered steps of the initial state (numberSteps)
  function steps(root, i, rec, o) {
    const I = initialSteps(root, i, rec, o);
    return numberSteps(root, I.g);
  }
  function initialOpen(root, i, rec, o) {
    const r = initialSteps(root, i, rec, o);
    return r.g ? [...r.out.keys()] : [];
  }
  function build(root, i, rec, view, o) {
    view = view || {};
    const I = initialSteps(root, i, rec, o);
    if (!I.g) return null;
    const open = new Set(list(view.open)), closed = new Set(list(view.closed)), initial = [...I.out.keys()];
    // the step of a theorem of the initial state stays the one of the initial state
    const g = grow(root, i, rec, (k, c) => {
      if (closed.has(k)) return false;
      if (c.int) return I.out.has(k) || open.has(k);
      if (I.out.has(k)) return I.out.get(k);
      return open.has(k) ? c.fallback() : false;
    }, o);
    const { D0, nodes, edges, steps } = g, PV = W.PROOF_VARIANTS, PT = W.PROOF_TREE;
    // at A: the proof node of every premise unfolded names where its premises come from (todo B678.2), for its tooltip
    if (I.aRoot) steps.forEach((st, si) => {
      const pn = nodes.get(st.proof);
      if (!si || !pn) return;
      const way = PV && PV.WAYS ? PV.WAYS.find((x) => x.key === st.rec) : null;
      pn.origin = (I.out.has(st.key) ? "Unfolded automatically" : "Unfolded") + (st.rec === "A" ? " from the reconstruction A of this proof, " + (way ? way.heading : "from general knowledge") : " from the premises of this proof in the data (A′)");
    });
    // the evidence of every proof node (E5; its status in the tooltip): B′ by evidenceOf, B by the whole reconstruction (the marks
    // of single edges, drawn bold until todo B692.4, are removed)
    steps.forEach((st) => {
      const pn = nodes.get(st.proof);
      // a step without an input has no proof node (grow)
      if (!pn) return;
      const into = edges.filter(([a, b]) => b === st.proof && nodes.get(a).type === "theorem").map(([a]) => a);
      const ev = st.rec === "Bp" && PT && PT.evidenceOf ? PT.evidenceOf(st.key, st.pi) : null;
      if (ev) {
        const rk = (r) => D0.resolve(r, D0.folderOf(st.key));
        pn.evidence = { status: ev.status, stale: ev.stale, works: ev.works.slice(), complete: ev.complete, completeBy: ev.completeBy.slice(), completeFormal: ev.completeFormal, questionable: ev.questionable.map(rk), reconstructed: ev.reconstructed.map(rk) };
        return;
      }
      // the status of the step: documented when the whole reconstruction B is (PROOF_VARIANTS.documented)
      const m = fromText(st.rec) && PV.documented(st.variant) ? "documented" : "reconstructed";
      const evOf = (din) => ({ status: m, stale: false, works: [], complete: false, completeBy: [], completeFormal: false, questionable: [], reconstructed: m === "documented" ? [] : din });
      pn.evidence = evOf(into);
      // the proof nodes of its intermediate results: the same status (todo B559.18, F2 a)
      st.dots.forEach((dk) => { nodes.get(dk).evidence = evOf(edges.filter(([a, b]) => b === dk && nodes.get(a).type === "theorem").map(([a]) => a)); });
    });
    // the own part (F4 a): only at B and B′
    const own = new Set();
    if (fromText(g.rec) || g.rec === "Bp") {
      const rootProof = steps.length ? steps[0].proof : null;
      [root, rootProof].concat(initial).forEach((k) => { if (k && nodes.has(k)) own.add(k); });
      steps.forEach((st) => { if (own.has(st.key)) own.add(st.proof); });
      // a method or construction belongs to it when every proof node that uses it does
      nodes.forEach((n) => { if (n.type === "method" || n.type === "construction") { const us = edges.filter(([a]) => a === n.id).map(([, b]) => b); if (us.length && us.every((u) => own.has(u))) own.add(n.id); } });
    }
    const p0 = steps.length && nodes.has(steps[0].proof) ? steps[0].proof : null;
    let m = { nodes: [nodes.get(root)].concat(p0 ? [nodes.get(p0)] : [], [...nodes.values()].filter((n) => n.id !== root && n.id !== p0)), edges };
    m = PT.withCases(m, g.splits);
    m.nodes.forEach((n) => {
      if (n.type === "case") { const step = (m.edges.find(([a]) => a === n.id) || [])[1]; if (own.has(step)) n.ownPart = true; return; }
      if (own.has(n.id)) n.ownPart = true;
    });
    // the numbers of the steps (numberSteps): step and stepInfo at the proof node of the step
    const S = numberSteps(root, I.g), byKey = new Map(m.nodes.map((n) => [n.id, n]));
    // the part of every node (partition, from the initial state); a node unfolded by a click takes the part of its first user
    // in PROOF_GRAPH_SECTIONS.parts
    if (S.partOf) m.nodes.forEach((n) => { if (S.partOf.has(n.id)) n.part = S.partOf.get(n.id); });
    S.forEach((s) => {
      let at = s.keys.filter((k) => byKey.has(k));
      // a numbered step whose proof node a click folded and unfolded again: the number at that proof node; a step folded by a
      // click carries no number in the picture (no square without an input, todo B740)
      if (!at.length && byKey.has(s.result)) {
        const pn = m.nodes.find((n) => n.type === "proof" && n.of === s.result && !Number.isInteger(n.step));
        if (pn) at = [pn.id];
      }
      at.forEach((k) => { const n = byKey.get(k); n.step = s.n; n.stepInfo = s; });
    });
    // the entry of usedResults behind every edge into a proof node: "a|b" -> { name, appliedTo, usedIn } (tooltips of the edges)
    const edgeInfo = new Map();
    nodes.forEach((pn, at) => { if (pn.uses) pn.uses.forEach((e, q) => edgeInfo.set(q + "|" + at, { name: e.name || "", appliedTo: e.appliedTo || "", usedIn: e.usedIn || "" })); });
    // the nodes the text read only assumes tacitly (todo B692.4): tacit when every entry behind an edge from it into a proof node
    // has silent: true (methods and constructions have no field silent, DATENMODELL.md 2.3, so only statements are marked); an
    // intermediate result is stated by the text itself and never marked
    const usesOf = new Map();
    nodes.forEach((pn) => { if (pn.uses) pn.uses.forEach((e, q) => { if (!usesOf.has(q)) usesOf.set(q, []); usesOf.get(q).push(e); }); });
    m.nodes.forEach((n) => { const es = n.intermediate ? null : usesOf.get(n.id); if (es && es.length && es.every((e) => e && e.silent === true)) n.tacit = true; });
    return { root, proof: i, home: g.home, rec: g.rec, nodes: m.nodes, edges: m.edges, initial, steps: S, edgeInfo, levels: I.levels || 0 };
  }

  // the grey line "+n results" below every folded intermediate result with results (E3), right below the lines of its name as
  // L.label gives it (todo B559.10, E6; the layout counts the line to the box of the name)
  function decorate(g, L) {
    if (typeof document === "undefined") return;
    L.byId.forEach((n, id) => {
      // a step with steps merged by "Simplify" (todo B673): "+n merged" in the same place (it is unfolded, so no "+n results")
      const merged = n.type === "theorem" && n.members && n.members.length ? n.members.length : 0;
      if (!merged && (!n.intermediate || n.unfolded || !n.count)) return;
      if (!L.P.has(id)) return;
      const p = L.P.get(id), t = document.createElementNS("http://www.w3.org/2000/svg", "text");
      const ls = W.NODE_DRAW.wrap(L.label ? L.label(id) : n.name, L.line || 24).length;
      // on the side of its name (L.labelAt, todo B559.19)
      const at = L.labelAt ? L.labelAt(id) : { x: L.R + 9, anchor: "start" };
      t.setAttribute("x", p.x + at.x);
      t.setAttribute("text-anchor", at.anchor);
      t.setAttribute("y", (p.y + 4 - ((ls - 1) / 2) * 13 + ls * 13).toFixed(1));
      t.setAttribute("class", "pt-mehr-ergebnisse");
      t.textContent = merged ? "+" + merged + " merged" : "+" + n.count + " result" + (n.count > 1 ? "s" : "");
      g.appendChild(t);
    });
    // the ring of a node the text only assumes tacitly (todo B692.4), 3 px outside its shape
    L.byId.forEach((n, id) => {
      if (!n.tacit || !L.P.has(id)) return;
      const p = L.P.get(id), r = L.radius ? L.radius(id) : L.R || 8;
      W.NODE_DRAW.tacitRing(g, p.x, p.y, r + 3);
    });
  }

  const PROOF_TREE_RECON = { decorate, build, initialOpen, steps, stepProof, A_DEPTH, A_CAP, RECS, displayName, isNumberName };
  if (typeof window !== "undefined") window.PROOF_TREE_RECON = PROOF_TREE_RECON;
  if (typeof module !== "undefined") module.exports = PROOF_TREE_RECON;
})();
