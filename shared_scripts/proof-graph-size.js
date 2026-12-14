// The size of a proof graph and the one rule of a trivial proof graph (todo B940; user, 7 December 2026, decision 1 a: "trivial
// ist ein Graph mit höchstens vier Karten im Anfangsbild oder ein eigener Schritt ohne aufgeklappte Prämisse"). Read by the
// info card (area-infocard-proof.js), the context menu and the count tests/count-proof-graph-sizes.js (R3).
//   THRESHOLDS                 T1 … T5 { text, test(r) } over the result of measure (the thresholds of the count, report B940)
//   measure(model, key, o)     the size of a model of PROOF_TREE_RECON.build of the theorem key ("<folder>:<id>"):
//     own       own proof steps: the squares that belong to this proof (the proof node of the theorem and those of its
//               intermediate results; not those of premises unfolded recursively after A or of other theorems of the text)
//     text      all squares of the initial graph
//     prem      immediate premises: the distinct nodes with an edge into an own square that are not results of an own square
//     data      of these the statements of the data; graph: of these the ones whose standard proof has A, B or BP
//               (o.recsOf); unfolded: of these the ones the initial graph shows with premises of their own
//     depth     the longest chain of own squares (1 = one step from the premises to the theorem)
//     nodes     all nodes of the initial graph; cards: the cards the proof window draws (one per result)
//   isTrivial(r)               T3 or T5 (decision 1 a)
//   mapMeasure(P)              the same measure on the proof graph on the map (P of AREA_DATA.proofOnMap): prem the
//                              premises it draws (statements and concepts, not the methods), unfolded those of them joined
//                              to another premise rather than to the theorem alone (the recursive premises the map shows)
//   mapTrivial(P)              the graph on the map is trivial: at most 3 premises and none unfolded, the counterpart of T1
//                              and T3 on the map (todo B1253; user, 14 December 2026: "insbesondere nicht, wenn es nur 1-3
//                              unmittelbare Prämissen und keine rekursiven Prämissen gibt … dasselbe Komplexitätsmaß"); then
//                              "On the map" is not offered
//   shownRec(items)            the reconstruction "Diagram" opens: with B, BP or A the best graph (PROOF_VARIANTS.bestGraph,
//                              which can put B′ in place of B), else null (A′ never; todo B977)
//   ofProof(root, i, o)        { rec, trivial, size } of the graph "Diagram" opens for proof i of root, null without one;
//                              o { recsOf(root, i) } as for PROOF_TREE_RECON.build; kept per object of the reconstruction
//   ofCard(tkey, j)            the same for "t|<prefix>:<id>" on the page (AREA_DATA)
// Classic script (window.PROOF_GRAPH_SIZE), no DOM. Loaded after proof-tree-recon.js.
(function () {
  "use strict";
  const W = typeof window !== "undefined" ? window : globalThis;
  const list = (x) => (Array.isArray(x) ? x : []);
  const HAS_GRAPH = new Set(["A", "B", "BP"]);
  const THRESHOLDS = {
    T1: { text: "one own step, at most 3 premises", test: (r) => r.own <= 1 && r.prem <= 3 },
    T2: { text: "one own step, at most 5 premises", test: (r) => r.own <= 1 && r.prem <= 5 },
    T3: { text: "one own step, no premise unfolded (the picture shows only the list of premises)", test: (r) => r.own <= 1 && r.unfolded === 0 },
    T4: { text: "at most 2 own steps, at most 3 premises", test: (r) => r.own <= 2 && r.prem <= 3 },
    T5: { text: "at most 4 cards in the initial picture", test: (r) => r.cards <= 4 },
  };
  const isTrivial = (r) => !!r && (THRESHOLDS.T3.test(r) || THRESHOLDS.T5.test(r));
  function mapMeasure(P) {
    const ps = list(P && P.partners).filter((p) => p[1] !== "method");
    return { prem: ps.length, unfolded: ps.filter((p) => list(p[2]).some((u) => u !== P.root)).length };
  }
  const mapTrivial = (P) => { const r = mapMeasure(P); return r.prem <= 3 && r.unfolded === 0; };
  function shownRec(items) {
    items = list(items);
    if (!items.some((x) => HAS_GRAPH.has(x.key))) return null;
    const it = items.find((x) => x.key === "B") || items.find((x) => x.key === "BP") || items.find((x) => x.key === "A");
    return (W.PROOF_VARIANTS && W.PROOF_VARIANTS.bestGraph(items)) || it.key;
  }
  function measure(m, key, o) {
    const graphOf = new Map();
    const hasGraph = (k) => {
      if (!graphOf.has(k)) graphOf.set(k, !!(o && o.recsOf) && list(o.recsOf(k, 0)).some((x) => HAS_GRAPH.has(x.key)));
      return graphOf.get(k);
    };
    const byId = new Map(m.nodes.map((n) => [n.id, n]));
    const own = m.nodes.filter((n) => n.type === "proof" && n.id.startsWith(key + "#"));
    const ownIds = new Set(own.map((n) => n.id));
    const results = new Set(m.edges.filter(([x]) => ownIds.has(x)).map(([, y]) => y));
    const prem = new Set(m.edges.filter(([x, y]) => ownIds.has(y) && !results.has(x) && !ownIds.has(x)).map(([x]) => x));
    const dataPrem = [...prem].filter((x) => { const n = byId.get(x); return n && n.type === "theorem" && !x.includes("#"); });
    // the longest chain of own squares: square -> its result -> the square that uses it
    const into = new Map();
    m.edges.forEach(([x, y]) => { if (!into.has(y)) into.set(y, []); into.get(y).push(x); });
    const memo = new Map();
    const chain = (sq, seen) => {
      if (memo.has(sq)) return memo.get(sq);
      if (seen.has(sq)) return 0;
      seen.add(sq);
      let d = 0;
      for (const x of into.get(sq) || []) if (results.has(x)) for (const s of into.get(x) || []) if (ownIds.has(s)) d = Math.max(d, chain(s, seen));
      seen.delete(sq);
      memo.set(sq, d + 1);
      return d + 1;
    };
    return {
      own: own.length, text: m.nodes.filter((n) => n.type === "proof").length, prem: prem.size, data: dataPrem.length,
      graph: dataPrem.filter((x) => hasGraph(x)).length, unfolded: dataPrem.filter((x) => into.has(x)).length,
      depth: own.reduce((d, n) => Math.max(d, chain(n.id, new Set())), 0), nodes: m.nodes.length, cards: m.nodes.filter((n) => n.type !== "proof").length,
    };
  }
  // kept per reconstruction object, so that another version of the proof (PROOF_VERSIONS, todo B989) is measured anew
  const kept = new WeakMap(), keptPlain = new Map();
  function ofProof(root, i, o) {
    const items = list(o.recsOf(root, i)), rec = shownRec(items);
    if (!rec) return null;
    const it = items.find((x) => x.key === rec), v = it && it.variant && typeof it.variant === "object" ? it.variant : null;
    const id = root + "|" + i + "|" + rec;
    if (!v && !keptPlain.has(id)) keptPlain.set(id, new Map());
    const store = v ? (kept.get(v) || (kept.set(v, new Map()), kept.get(v))) : keptPlain.get(id);
    if (!store.has(id)) {
      let size = null;
      try { const m = W.PROOF_TREE_RECON.build(root, i, rec, {}, o); size = m && m.nodes ? measure(m, root, o) : null; } catch (e) { size = null; }
      store.set(id, { rec, trivial: isTrivial(size), size });
    }
    return store.get(id);
  }
  // the keys of the page: "t|<prefix>:<id>" <-> "<folder>:<id>"
  function ofCard(tkey, j) {
    const D = W.AREA_DATA && W.AREA_DATA.get(), mm = /^t\|([a-z]+):(.+)$/.exec(tkey || "");
    const a = D && mm && D.areaOfPrefix(mm[1]);
    if (!a || !W.PROOF_TREE_RECON) return null;
    const cardKey = (k) => { const x = k.indexOf(":"), b = D.areaOfFolder(k.slice(0, x)); return "t|" + (b ? b.prefix : k.slice(0, x)) + ":" + k.slice(x + 1); };
    return ofProof(a.folder + ":" + mm[2], j, { recsOf: (k, i) => D.reconstructionsOf(cardKey(k), i) });
  }
  W.PROOF_GRAPH_SIZE = { THRESHOLDS, measure, isTrivial, mapMeasure, mapTrivial, shownRec, ofProof, ofCard };
})();
