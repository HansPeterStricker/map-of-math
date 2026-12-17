// The model of every proof graph (todo B559.7; plan reports/B559 2026-11-23 Beweisgraph zusammenfuehren/plan.md, tasks 3, 7
// and 9b; before since todo B540.7 the simple graph and the graph of the text, before that the tree by rule a/b): one model
// for the reconstructions A, A′, B and B′ of a proof, in the format { root, proof, home, rec, nodes, edges, initial } that
// the window of the proof graph turns into cards (PROOF_CARDS.merge, proof-cards.js) and draws (proof-cards-draw.js).
//   build(root, i, rec, view, o)   the model; the rules stand at the function
//   initialOpen(root, i, rec, o)   the keys of the initial state (as far as the text read goes)
//   steps(root, i, rec, o)         the numbered steps of a graph after B or BP, the one source of the numbers (todo B509.12.9,
//                                  B699.2: 1..n row by row from the leaves, with parts part by part; numberSteps below); build puts step and stepInfo at the node that carries a number, part at every node (partition), and
//                                  returns steps and edgeInfo ("a|b" -> { name, appliedTo, usedIn } of the entry behind an edge);
//                                  a node that is not a node of the map carries its short name as name (shortName, todo
//                                  B662.4), its long name stays in label; a proof node of A or B carries stepName
//                                  (the name of its step, PROOF_STEP_DATA.name; todo B698, B886) and, not enumerable,
//                                  stepRef { v, result } (the reconstruction and the result of its step, as an intermediate
//                                  result does), through which every reader reaches the texts of the step
//   stepProof(key)                 the proof shown when a theorem unfolds (0, the first entry of proofs; F5 a)
//   displayName(name, statement)   the name drawn: the name of the data with a capital first letter; isNumberName(name)
// BP (generated mechanically from a Lean blueprint, todo B653.4) is built like B (fromText). Every node of a graph BP whose
// object carries leanState gets lean { state, decls }, including the result of the proof and its premises.
// Keys: theorems "<folder>:<id>" as in theorem-zoom.js; their proof nodes "<key>#proof:<i>"; intermediate results of the step
// of the theorem k "<k>#int:<j>"; entries outside the map "<k>#x:<n>" (external: true, statement; decision E4 of todo
// B540.7); the proof node of an unfolded intermediate result "<k>#int:<j>#proof:0" (dot: true,
// a square like every proof node, todo B559.18, B559.19). Methods and auxiliary objects are no nodes (todo B886, decision 15).
// A proof node carries rec and stepRec (its reconstruction), review (PROOF_VARIANTS.reviewText at B) and evidence { status,
// stale, works, … }: evidence.status of a
// step at B is "documented" when PROOF_VARIANTS.documented holds for the whole reconstruction, at B′ as PROOF_TREE.evidenceOf
// says. A theorem every entry of which in the graph is silent carries tacit: true (todo B692.4).
// A theorem of the data carries designation, the designation of the text read: that of its own step, else that of the first
// entry of usedResults naming it ("Theorem 1.2", "(A.4)"; the sub-line of its card, PROOF_CARDS.subLine; todo B916).
// Not enumerable, for the export only (todo B654.3): record (the reconstruction A or B at the proof node of a step, or at the
// theorem when the step has no premises to show; the intermediate result at its node) and uses (at a proof node, premise key -> entry of usedResults).
// o: { recsOf(key, i), aCap } (aCap see initialSteps).
// Classic script (window.PROOF_TREE_RECON), no DOM; reads THEOREM_ZOOM.data(), PROOF_VARIANTS, AREA_DATA,
// PERSON_ROLES, PROOF_TREE. Loaded after proof-tree.js.
(function () {
  "use strict";
  const list = (x) => (Array.isArray(x) ? x : []);
  const W = typeof window !== "undefined" ? window : globalThis;
  // a statement without a node (an entry outside the map) is drawn with the derived kind unlinked, an intermediate result of
  // the text with the derived kind intermediate of node-shapes.js: both circles filled light grey (todo B559.7, task 9b)
  const UNLINKED = () => (W.NODE_SHAPES && W.NODE_SHAPES.drawKind ? W.NODE_SHAPES.drawKind("theorem", { unlinked: true }) : "theorem");
  const INTERMEDIATE = () => (W.NODE_SHAPES && W.NODE_SHAPES.drawKind ? W.NODE_SHAPES.drawKind("theorem", { intermediate: true }) : "theorem");
  const proofKey = (k, i) => k + "#proof:" + i;
  // the proof steps of a reconstruction: only through PROOF_STEP_DATA (todo B886, P3; DATENMODELL.md 2.3 "Beweisschritte")
  const PSD = () => W.PROOF_STEP_DATA;
  // the rule of the parts, both levels (todo B896): PROOF_TREE_PARTS (proof-tree-parts.js)
  const TP = () => W.PROOF_TREE_PARTS;
  // data for the export (todo B654.3, PROOF_EXPORT.describe), not enumerable so that the model stays as it was for every other
  // reader: record (the reconstruction at the proof node of a step after A or B, the intermediate result at its node) and uses
  // (at a proof node: Map premise key -> the entry of usedResults that gave the edge)
  const hide = (o, name, value) => Object.defineProperty(o, name, { value, enumerable: false, writable: true, configurable: true });

  // ---- one model for every proof graph (todo B559.7, task 3 of the plan reports/B559 2026-11-23 Beweisgraph
  // zusammenfuehren/plan.md, with the addendum of the coordinator) -------------------------------------------------------
  // build(root, i, rec, view, o) -> { root, proof, home, rec, nodes, edges, initial }: the proof graph of reconstruction rec
  // ("A", "B", "BP", "Bp", "Ap"; another or a missing one: the best, PROOF_VARIANTS.bestGraph) of proof i of the theorem root.
  // view { open, closed }: keys unfolded and folded beyond the initial state. o { recsOf(key, i) } (recsOf: the items of
  // PROOF_VARIANTS.cardItems of proof i of a theorem; without it a further step is read as A′).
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
  //     proof nodes and cases of their steps, only at B and B′ (F4 a).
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
  // "Lemma 6.5", "(2.8)", "1.20", "observation (2.8)"; shown as it stands, the statement in the column of the steps
  const NUMBER_NAME = /^(?:(?:lemma|theorem|corollary|proposition|remark|example|observation|claim|equation)\s+)?\(?\d+(?:\.\d+)*[a-z]?\)?$/i;
  const isNumberName = (name) => NUMBER_NAME.test(String(name || "").trim());
  // the first letter capital, also after leading tags; names in code style (decl names with _ or .) stay (user, 23 November
  // 2026: "NICHTS fängt mit Kleinbuchstaben an, insbesondere nicht Kurzfassungen von Statements (kann mechanisch gelöst werden)")
  const capFirst = (x) => { const t = String(x == null ? "" : x); return /^[A-Za-z0-9']*[_.][A-Za-z]/.test(t) ? t : t.replace(/^((?:<[^>]+>|\s)*)([a-z])/, (m, pre, c) => pre + c.toUpperCase()); };
  // the name as it stands, with a capital first letter; a name that is only a number stays the number, the statement stands in
  // the column of the steps (user, 23 November 2026: "Keine Doppelpunkte in den Labeln, nur Lemma 3.24 etc."; replaces F3 b)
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
      if (s.rec === "A" || fromText(s.rec)) { const it = itemOf(k, s.pi, s.rec), v = (it && it.variant) || {}; return PSD().uses(v, "theorem").length + list(v.intermediate).length; }
      return list(p.premises).filter((r) => { const q = D0.resolve(r, D0.folderOf(k)); return q !== k && D0.get(q); }).length;
    };
    const queue = [];
    // e: the entry of usedResults that unfolded the theorem (its stored number, steps below)
    function unfoldTheorem(k, s, e) {
      const t = D0.get(k), p = ((t && t.proofs) || [])[s.pi], fk = D0.folderOf(k), pk = proofKey(k, s.pi), n = nodes.get(k);
      if (!p || n.unfolded) return;
      const it = itemOf(k, s.pi, s.rec) || {}, v = it.variant || {}, fromVariant = s.rec === "A" || fromText(s.rec);
      if (s.rec === "BP" && leanOf(v)) n.lean = leanOf(v);
      // a step without premises to show: no proof node; its reconstruction at the theorem, for the export. A step of a text read
      // (B, BP) keeps its proof node also without an input (todo B886, question 23 (a): a result the text proves has a square)
      const ownStep = fromText(s.rec) && PSD().hasStep(v, "theorem");
      if (!shows(k, s) && !ownStep) { if (fromVariant && it.variant) hide(n, "record", v); return; }
      nodes.set(pk, { id: pk, key: pk, type: "proof", kind: "proof", status: "own", of: k, proofIndex: s.pi, folder: fk,
        name: p.name || (s.pi ? "Proof " + (s.pi + 1) : "Standard proof"), persons: W.PERSON_ROLES ? W.PERSON_ROLES.proofByline(t, s.pi) : "", year: p.year || t.year || "", others: (t.proofs || []).length - 1,
        importance: Math.max(1, (t.importance || 3) - 1), complexity: p.complexity, rec: s.rec, stepRec: s.rec, idea: (fromVariant ? PSD().idea(v, "theorem") : p.idea) || "",
        // the name of the step (the head of its entry in the column; todo B698, B886)
        stepName: fromVariant ? capFirst(PSD().name(v, "theorem")) : "" });
      if (!edge(pk, k)) { nodes.delete(pk); return; }
      hide(nodes.get(pk), "ownStep", ownStep);
      if (fromVariant) { hide(nodes.get(pk), "record", v); hide(nodes.get(pk), "stepRef", { v, result: "theorem" }); }
      n.unfolded = true; n.stepRec = s.rec;
      // a statement of the data with a step of the text read: the designation of the text ("Theorem 1.2"), before that of an
      // entry using it; the sub-line of its card shows it (todo B916; user, 3 December 2026: "B916* b")
      if (ownStep) { const d = designationOf(v) || (e ? designationOf(e) : ""); if (d) n.designation = d; }
      const work = fromText(s.rec) ? v.source && v.source.work : s.rec === "Bp" ? s.work || it.work : null;
      const step = { key: k, pi: s.pi, proof: pk, rec: s.rec, work, variant: v, entries: new Map(), dots: [], entry: e || null };
      steps.push(step);
      if (fromText(s.rec)) nodes.get(pk).review = PV.reviewText(v);
      if (!fromVariant) {
        list(p.premises).forEach((r) => { const q = D0.resolve(r, fk); if (q !== k && D0.get(q)) premise(step, theorem(q), pk, null); });
        if (Array.isArray(p.cases)) splits.push({ step: pk, cases: p.cases.map((c) => ({ label: c.label, premises: list(c.premises).map((r) => D0.resolve(r, fk)).filter((q) => nodes.has(q)) })) });
        return;
      }
      const ints = list(v.intermediate);
      step.intKeys = [];
      ints.forEach((m, j) => { const id = intId(step, m); if (id && !same.has(id)) same.set(id, { key: k + "#int:" + j, step, j }); });
      step.named = (e) => { const L = PSD().usedLabel(v, e); return L === null ? -1 : ints.findIndex((m) => m.label === L); };
      step.ext = 0;
      step.extOf = new Map();
      PSD().uses(v, "theorem").forEach((e) => { const q = entryNode(step, e); if (q) premise(step, q, pk, e); });
      list(v.assumes).forEach((e) => { if (e && typeof e.node === "string") { const q = entryNode(step, e); if (q && D0.get(q)) premise(step, q, pk, e); } });
      // rule (0): the intermediate results no entry names below the proof node; of a cycle only named within, the first
      const namers = ints.map((_, j) => [PSD().uses(v, "theorem")].concat(ints.map((m) => PSD().uses(v, m.label))).map((es, u) => (es.some((e) => step.named(e) === j) ? u - 1 : null)).filter((u) => u !== null && u !== j));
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
    // methods and auxiliary objects are no nodes of the model (todo B886, decision 15): the right column reads them from the step
    // (PROOF_STEP_DATA.methods, constructions)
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
          // the words of the text and the place, or why it is used without being named (todo B559.11)
          quote: e.quote || "", loc: e.loc || "", why: e.silent || !e.quote ? e.why || "" : "", lean: leanOf(e) });
      } else if (j < 0) {
        theorem(q);
        if (leanOf(e) && !nodes.get(q).lean) nodes.get(q).lean = leanOf(e);
        // the designation of the text at the entry ("(A.4)"), when the statement has none yet (todo B916)
        if (!nodes.get(q).designation && designationOf(e)) nodes.get(q).designation = designationOf(e);
      }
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
        const m = list(step.variant.intermediate)[j] || {}, c = PSD().uses(step.variant, m.label).length, fk = D0.folderOf(step.key);
        nodes.set(k, { id: k, key: k, name: displayName(nameOrDesignation(m.shortName || m.label, m), m.statement), label: capFirst(m.label || ""), designation: designationOf(m), statement: capFirst(m.statement || ""), statementShort: capFirst(m.statementShort || ""), status: "own", type: "theorem", kind: "theorem", drawKind: INTERMEDIATE(), folder: fk,
          loc: m.loc || "", section: m.section || "", intermediate: true, index: j, of: step.key, count: c, canUnfold: c > 0 || (fromText(step.rec) && PSD().hasStep(step.variant, m.label)), unfolded: false, lean: leanOf(m) });
        hide(nodes.get(k), "record", m);
        hide(nodes.get(k), "stepRef", { v: step.variant, result: m.label });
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
    // to: an intermediate result gets a proof node like every theorem, at first small): the results it uses hang below that
    // proof node "<int>#proof:0" (todo B740); at A, A′ and B′ without any of them there is no proof node (as at a theorem; the
    // rule at the end of grow), at B and BP a step of the text keeps it (todo B886, question 23 (a))
    function unfoldInt(step, n) {
      n.unfolded = true;
      const dk = n.id + "#proof:0", m = list(step.variant.intermediate)[n.index] || {};
      nodes.set(dk, { id: dk, key: dk, type: "proof", kind: "proof", dot: true, status: "own", of: n.id, proofIndex: 0, folder: n.folder, name: "", persons: "", year: "", others: 0, rec: step.rec, stepRec: step.rec,
        // the name of its own step (todo B698, B886), never the short name of the result above it
        stepName: capFirst(PSD().name(step.variant, m.label)) });
      if (!edge(dk, n.id)) { nodes.delete(dk); return; }
      hide(nodes.get(dk), "stepRef", { v: step.variant, result: m.label });
      hide(nodes.get(dk), "ownStep", fromText(step.rec) && PSD().hasStep(step.variant, m.label));
      step.dots.push(dk);
      PSD().uses(step.variant, m.label).forEach((e) => { if (step.named(e) === n.index) return; const q = entryNode(step, e); if (q) premise(step, q, dk, e); });
    }
    theorem(root);
    const items0 = itemsOf(root, i), r0 = RECS.includes(rec) && items0.some((x) => x.key === rec) ? rec : (PV && PV.bestGraph(items0)) || "Ap";
    unfoldTheorem(root, { pi: i, rec: r0, work: (items0.find((x) => x.key === r0) || {}).work });
    while (queue.length) queue.shift()();
    // a proof step without an input is no proof node (principle of graphs/CLAUDE.md; user, 25 November 2026: "Ein Knoten ohne
    // Ingoing ist immer eine unbewiesene Prämisse", "Falls doch, muss der bewiesene Satz ohne Beweisschrittknoten bleiben, als
    // unbewiesenes used result"; todo B740): its result stays an applied result without proof, folded, and gets no number. Not
    // at a step of a text read (B, BP) that proves its result (ownStep; todo B886, question 23 (a))
    nodes.forEach((pn, id) => {
      if (pn.type !== "proof" || pn.ownStep || edges.some(([, b]) => b === id)) return;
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
  //   the result), name (of the step, PROOF_STEP_DATA.name; todo B698, B886), statement, idea, formulation, execution, unsure, core
  //   (the stored number in coreSteps of the root), coreWhy (PROOF_STEP_DATA.coreWhyAt, at the core steps), loc (proofLoc of the
  //   step), stepRef ({ v, result } of the step, or null), stored (the stored number or null), row (within its part, or its
  //   section of the second level, when there are parts), part (or null), sub (its section of the second level, todo B896, or null) }
  // The list carries partOf (Map id -> part, null without parts) and subOf (Map id -> section of the second level, null without).
  function storedSteps(g) {
    const out = new Map(), st0 = g.steps[0], v0 = st0.variant || {};
    if (!Number.isInteger(v0.step)) return out;
    const D0 = g.D0, core = new Set(list(v0.coreSteps)), run = (v0.explained || {}).run;
    const add = (n, key, result, x) => {
      if (!Number.isInteger(n)) return;
      // Source numbers can repeat across the proofs combined in one graph.
      const identity = key || result;
      if (out.has(identity)) return;
      out.set(identity, itemOf(n, key ? [key] : [], result, x, core.has(n), core.has(n) ? PSD().coreWhyAt(v0, n) : ""));
    };
    const stepped = new Set();
    g.steps.forEach((st, si) => {
      const v = st.variant || {}, t = D0.get(st.key) || {};
      const s = si === 0 ? v.step : st.entry && Number.isInteger(st.entry.step) ? st.entry.step : null;
      if (!Number.isInteger(s) || !fromText(st.rec)) return;
      stepped.add(st.key);
      add(s, g.nodes.has(st.proof) ? st.proof : null, st.key, { label: t.name, statement: t.text, shortName: "", designation: v.designation, stepRef: { v, result: "theorem" } });
      if (si !== 0 && v.step !== s) return;
      list(v.intermediate).forEach((m, j) => {
        if (!Number.isInteger(m.step)) return;
        const rk = (st.intKeys && st.intKeys[j]) || st.key + "#int:" + j, dk = rk + "#proof:0";
        add(m.step, g.nodes.has(dk) ? dk : null, rk, Object.assign({}, m, { stepRef: { v, result: m.label } }));
      });
    });
    // entries with a number whose theorem does not unfold in the initial state
    g.steps.forEach((st) => st.entries.forEach((q, e) => {
      if (!Number.isInteger(e.step) || !q || stepped.has(q) || !D0.get(q)) return;
      // the texts from its reconstruction of the same run, when there is one
      const t = D0.get(q);
      let v = null;
      if (run) list(t.proofs).some((_, pi) => { const it = list(g.itemsOf(q, pi)).find((x) => fromText(x.key) && x.variant && x.variant.explained && x.variant.explained.run === run); if (it) v = it.variant; return !!v; });
      add(e.step, null, q, { label: t.name, statement: t.text, shortName: "", designation: v ? v.designation : undefined, stepRef: v ? { v, result: "theorem" } : null });
    }));
    return out;
  }
  // x: the texts of the result (label, statement, shortName, designation) and stepRef { v, result } of its step (PROOF_STEP_DATA)
  function itemOf(n, keys, result, x, core, coreWhy) {
    const r = x.stepRef || null, P = PSD(), at = (f) => (r ? P[f](r.v, r.result) : null);
    return { n, keys, result, label: capFirst(x.label || ""), shortName: x.shortName ? capFirst(x.shortName) : "", designation: designationOf(x),
      name: capFirst(at("name") || ""), statement: capFirst(x.statement || ""), idea: at("idea") || "", formulation: at("formulation"),
      execution: at("execution"), unsure: r ? P.unsure(r.v, r.result) : [], core: !!core, coreWhy: coreWhy || "", loc: at("proofLoc") || "", stepRef: r };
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
    const nameOf = (k) => { const n = byId.get(k); return n ? String(n.name || n.label || k).replace(/^((?:<[^>]+>|\s)*)([a-z])/, (m, a, c) => a + c.toUpperCase()).replace(/<\/?[A-Za-z][^>]*>/g, "") : k; };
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
      const size = new Map();
      part.forEach((p) => size.set(p, (size.get(p) || 0) + 1));
      const small = [...size].find(([p, k]) => p !== "Theorem" && k < 4);
      if (!small) break;
      const p = small[0], ids = [...part].filter(([, q]) => q === p).map(([id]) => id);
      let to = "Theorem";
      ids.some((id) => users.get(id).some((u) => { if (part.get(u) !== p) { to = part.get(u); return true; } return false; }));
      ids.forEach((id) => part.set(id, to));
    }
    // the theorems that name their part (todo B927): they and their squares stay there in numberSteps
    part.named = new Set(nodes.filter((n) => n.type === "theorem" && n.id !== root && part.get(n.id) === nameOf(n.id)).map((n) => n.id));
    return part;
  }
  function numberSteps(root, g, split) {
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
    // there, through nodes without a number (a result without a number: it stands in the part of its first user and
    // orders nothing). Where two parts use each other (PFR B: the plan in section 3 states (3.13) and (3.14), sections 5 and 6
    // prove them), a numbered node with a numbered premise in a later part moves to that part, with its result, until no premise
    // stands in a later part; so the numbers of every part form one range. Within a part row by row from its own leaves (the
    // longest path inside the part). The numbers are then given one by one, the next being the first ready node (all its numbered
    // premises numbered) in that order, so that a premise always has a smaller number than its users.
    const partOf = partition(root, g.rec, [...nodes.values()], g.edges);
    let rowOf = row, subOf = null;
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
      // a lemma (an intermediate result of a theorem other than the root, B) used in another part does not order the parts: it
      // moves to its user below (todo B927), so that the parts of two theorems that share lemmas form no cycle
      const lemma = (a) => { const n = nodes.get(a), r = n && n.type === "proof" && n.of ? nodes.get(n.of) : null; return g.rec !== "BP" && !!r && !!r.intermediate && !!r.of && r.of !== root; };
      counted.forEach((b) => numberedPrems(b).forEach((a) => { const pa = partOf.get(a), pb = partOf.get(b); if (pa !== pb && pa !== "Theorem" && !lemma(a)) pprem.get(pb).add(pa); }));
      const first = new Map(), text = new Map();
      ids.forEach((id) => { const k = partOf.get(id), it = atNode.get(id); if (!first.has(k)) first.set(k, order.get(id)); if (it && !(text.get(k) <= it.n)) text.set(k, it.n); });
      const t = (k) => (text.has(k) ? text.get(k) : Infinity);
      // ties by the place of a section in the text by its number (PROOF_TREE_PARTS.bySec), for the parts without a stored
      // number (BP numbers few steps)
      // the order (PROOF_TREE_PARTS.order): the next part is the first by the text whose premise parts all stand before it
      const ord = TP().order(names.filter((k) => k !== "Theorem"), pprem, (a, b) => t(a) - t(b) || TP().bySec(a, b) || first.get(a) - first.get(b));
      if (names.includes("Theorem")) ord.push("Theorem");
      const rank = new Map(ord.map((k, i) => [k, i]));
      // a numbered node with a numbered premise in a later part: the premise moves back to the part of its user when it is an
      // intermediate result of a theorem's part (B: the part named after the theorem of its field of, partition), so that a
      // theorem stays in the part named after it (todo B927; user, 4 December 2026, S388: a part named after a theorem must
      // contain it; at Fermat the step of "Galois representations attached to modular forms" moved into "Modularity lifting
      // theorem", because a lemma of that part was used by it); else the node moves to the latest such part, its result with it
      const moveTo = (b, to) => {
        partOf.set(b, to);
        const n = nodes.get(b);
        if (n.type === "proof" && n.of && n.of !== root && nodes.has(n.of)) partOf.set(n.of, to);
      };
      const named = partOf.named || new Set();
      const movesBack = (a, rb) => { const n = nodes.get(a), r = n && n.type === "proof" && n.of ? nodes.get(n.of) : null;
        if (g.rec === "BP" || !r || r.id === root || named.has(r.id)) return false;
        return lemma(a) || numberedPrems(a).every((x) => rank.get(partOf.get(x)) <= rb); };
      TP().settle(counted, partOf, numberedPrems, rank, movesBack, moveTo);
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
      // the second level (todo B896; user, 4 December 2026: "Alles wie empfohlen"): a part of a graph B with more than
      // PROOF_TREE_PARTS.MAX_STEPS steps is split by the field section of the results of its steps (subParts, the rule of the
      // first level); within its range its steps are numbered section by section, row by row within a section. Every node of
      // the part gets its section: a step and its result the one of the step, any other node the one of its first user in
      // the part, else the last. BP is not split (decision 5). split false (tests): without the second level
      if (split && g.rec === "B") {
        const sectionOf = (id) => { const r = nodes.get(nodes.get(id).of); return (r && r.intermediate && r.section) || ""; }, subRank = new Map();
        ord.forEach((k) => {
          const inK = counted.filter((id) => partOf.get(id) === k), S2 = inK.length > TP().MAX_STEPS ? TP().subParts(inK, { sectionOf, prems: numberedPrems, end: k }) : null;
          if (!S2) return;
          const at = new Map(S2.subOf);
          inK.forEach((id) => { const r = nodes.get(id).of; if (r && partOf.get(r) === k) at.set(r, S2.subOf.get(id)); });
          const rest = ids.filter((id) => partOf.get(id) === k && !at.has(id));
          for (let pass = 0; pass < 80; pass++) {
            let changed = false;
            rest.forEach((id) => { if (at.has(id)) return; const u = users.get(id).find((x) => at.has(x)); if (u) { at.set(id, at.get(u)); changed = true; } });
            if (!changed) break;
          }
          rest.forEach((id) => { if (!at.has(id)) at.set(id, S2.order[S2.order.length - 1]); });
          if (!subOf) subOf = new Map();
          at.forEach((q, id) => subOf.set(id, q));
          subRank.set(k, new Map(S2.order.map((q, i) => [q, i])));
        });
        if (subOf) {
          rowOf = longest((id) => prems.get(id).filter((x) => partOf.get(x) === partOf.get(id) && subOf.get(x) === subOf.get(id)));
          subRank.forEach((R, k) => {
            const at = counted.map((id, i) => (partOf.get(id) === k ? i : -1)).filter((i) => i >= 0), seg = new Set(at.map((i) => counted[i]));
            const todo = [...seg].sort((a, b) => R.get(subOf.get(a)) - R.get(subOf.get(b)) || within(a, b)), done = new Set(), out = [];
            while (todo.length) {
              let j = todo.findIndex((id) => numberedPrems(id).every((x) => done.has(x) || x === id || !seg.has(x)));
              if (j < 0) j = 0;
              const id = todo.splice(j, 1)[0];
              done.add(id); out.push(id);
            }
            at.forEach((i, j) => { counted[i] = out[j]; });
          });
        }
      }
    } else counted.sort((a, b) => row.get(a) - row.get(b) || key.get(a) - key.get(b) || order.get(a) - order.get(b));
    const all = counted.map((id, i) => {
      const n = nodes.get(id), it = atNode.get(id), keys = n.type === "proof" ? [id] : [], part = partOf ? partOf.get(id) : null, sub = (subOf && subOf.get(id)) || null;
      if (it) return Object.assign({}, it, { n: i + 1, keys, unsure: it.unsure.slice(), stored: it.n, row: rowOf.get(id), part, sub });
      // a step without stored texts: from its node, its result and their records
      const result = n.of || id, r = nodes.get(result) || {}, t = r.intermediate || r.external ? null : D0.get(result);
      const rec = (r.intermediate ? r.record : n.record) || {}, ref = n.stepRef || r.stepRef || null;
      const x = { label: t ? t.name : r.label || r.name || "", statement: t ? t.text : r.statement || "", shortName: t ? "" : rec.shortName || "", designation: rec.designation, stepRef: ref };
      const item = itemOf(i + 1, keys, result, x, false, "");
      if (!item.name && n.stepName) item.name = n.stepName;
      if (!item.idea && n.idea) item.idea = n.idea;
      return Object.assign(item, { stored: null, row: rowOf.get(id), part, sub });
    });
    return Object.assign(done(all), { partOf, subOf });
  }
  // steps(root, i, rec, o): the list of the numbered steps of the initial state (numberSteps)
  function steps(root, i, rec, o) {
    const I = initialSteps(root, i, rec, o);
    return numberSteps(root, I.g, !(o && o.split === false));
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
    // at A: the proof node of every premise unfolded names where its premises come from (todo B678.2)
    if (I.aRoot) steps.forEach((st, si) => {
      const pn = nodes.get(st.proof);
      if (!si || !pn) return;
      const way = PV && PV.WAYS ? PV.WAYS.find((x) => x.key === st.rec) : null;
      pn.origin = (I.out.has(st.key) ? "Unfolded automatically" : "Unfolded") + (st.rec === "A" ? " from the reconstruction A of this proof, " + (way ? way.heading : "from general knowledge") : " from the premises of this proof in the data (A′)");
    });
    // the evidence of every proof node (E5): B′ by evidenceOf, B by the whole reconstruction (the marks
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
    }
    const p0 = steps.length && nodes.has(steps[0].proof) ? steps[0].proof : null;
    let m = { nodes: [nodes.get(root)].concat(p0 ? [nodes.get(p0)] : [], [...nodes.values()].filter((n) => n.id !== root && n.id !== p0)), edges };
    m = PT.withCases(m, g.splits);
    m.nodes.forEach((n) => {
      if (n.type === "case") { const step = (m.edges.find(([a]) => a === n.id) || [])[1]; if (own.has(step)) n.ownPart = true; return; }
      if (own.has(n.id)) n.ownPart = true;
    });
    // the numbers of the steps (numberSteps): step and stepInfo at the proof node of the step
    const S = numberSteps(root, I.g, !(o && o.split === false)), byKey = new Map(m.nodes.map((n) => [n.id, n]));
    // the part of every node (partition, from the initial state); a node unfolded by a click takes the part of its first user
    // in PROOF_GRAPH_SECTIONS.parts
    if (S.partOf) m.nodes.forEach((n) => { if (S.partOf.has(n.id)) n.part = S.partOf.get(n.id); });
    // the section of the second level of every node of a split part (todo B896), as part
    if (S.subOf) m.nodes.forEach((n) => { if (S.subOf.has(n.id)) n.sub = S.subOf.get(n.id); });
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
    // the entry of usedResults behind every edge into a proof node: "a|b" -> { name, appliedTo, usedIn } (PROOF_USES)
    const edgeInfo = new Map();
    nodes.forEach((pn, at) => { if (pn.uses) pn.uses.forEach((e, q) => edgeInfo.set(q + "|" + at, { name: e.name || e.result || "", appliedTo: e.appliedTo || "", usedIn: e.usedIn || "" })); });
    // the nodes the text read only assumes tacitly (todo B692.4): tacit when every entry behind an edge from it into a proof node
    // has silent: true (methods and constructions have no field silent, DATENMODELL.md 2.3, so only statements are marked); an
    // intermediate result is stated by the text itself and never marked
    const usesOf = new Map();
    nodes.forEach((pn) => { if (pn.uses) pn.uses.forEach((e, q) => { if (!usesOf.has(q)) usesOf.set(q, []); usesOf.get(q).push(e); }); });
    m.nodes.forEach((n) => { const es = n.intermediate ? null : usesOf.get(n.id); if (es && es.length && es.every((e) => e && e.silent === true)) n.tacit = true; });
    return { root, proof: i, home: g.home, rec: g.rec, nodes: m.nodes, edges: m.edges, initial, steps: S, edgeInfo, levels: I.levels || 0 };
  }

  const PROOF_TREE_RECON = { build, initialOpen, steps, stepProof, A_DEPTH, A_CAP, RECS, displayName, isNumberName };
  if (typeof window !== "undefined") window.PROOF_TREE_RECON = PROOF_TREE_RECON;
  if (typeof module !== "undefined") module.exports = PROOF_TREE_RECON;
})();
