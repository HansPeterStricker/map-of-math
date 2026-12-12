// The premises of a proof (todo B678; graphs/DATENMODELL.md 2.3; user, 24 November 2026: "Prämissen: alle im Beweisgraphen
// verwendeten."; todo B678.2, user, 24 November 2026: "Der Agent sucht nur unmittelbare Prämissen."). The one place of the rule; the info card ("Proof uses", "Used in proofs of")
// and the bands between areas and subareas read the full list (of), the edges statement → statement of the map (click,
// context menu, a kind switched on) the immediate premises of the standard proof (immediate; todo B678.3), "On the map" the list of the card (AREA_DATA.proofOnMap, todo B680.1), all only through this file. Derived at run time from data/proof-variants.js; nothing is written into the data.
//
// window.PROOF_USES = { create(W), get(W), mapKeyOf(node, prefixOf), enters(model, key, prefixOf) }; in Node also module.exports. get(W) keeps one index per window (the page and
// area-graph-build.js share it; W the page window when left out). create(W) reads GRAPH_AREAS, the theorem data and the
// reconstructions of the window W (PROOF_VARIANTS loaded before; without it every proof reads its field premises) and returns
//   of(key, i)      { keys, rec } of proof i of the statement key ("<prefix>:<id>"), or null:
//                   rec       the reconstruction whose proof graph is shown by default (PROOF_VARIANTS.bestGraph: B, BP, B′, A, A′)
//                   keys      the premises, each "<prefix>:<id>" of a theorem or conjecture of the data once, in the order met:
//                             B, BP  every node of the proof graph as far as the text read goes: the entries of all its steps
//                                    (PROOF_STEP_DATA.allUses) and of assumes, and, for an entry
//                                    with inText: true whose statement has a proof with a reconstruction B or BP of the same
//                                    source.work (the rows of the run, the theorems proved along the way), the premises of that
//                                    reconstruction in the same way (PROOF_TREE_RECON.initialOpen opens the same steps). Left
//                                    out: entries with usedIn "statement", entries without a node of the data (results without
//                                    a node) and an entry that names an intermediate result of the text (PROOF_STEP_DATA.usedLabel)
//                             A      the nodes of the uses of its step and assumes, the immediate premises as the reconstruction lists them
//                                    (the proof graph of A unfolds them further, PROOF_TREE_RECON; todo B678.2)
//                             B′, A′ the field premises of the proof (resolved to "<prefix>:<id>")
//   immediate(key, i) { keys, rec } of proof i as of, but only the immediate premises (todo B678.3; user, 24 November 2026:
//                   "stat-stat zeigt nur unmittelbare premises des Standardbeweises"): B, BP the nodes the proof node of the
//                   statement itself applies (the uses of the step of the theorem and assumes); an intermediate result of the
//                   text is passed through to the nodes it applies, when that proof node or a result passed through names it
//                   (PROOF_STEP_DATA.usedLabel) or no other entry names it (it hangs below
//                   the proof node, rule (0) of proof-tree-recon.js); an entry without a node and the theorems proved along
//                   the way are not opened further;
//                   A, B′, A′ the same keys as of (A lists only immediate premises)
//   standard(key)   the keys of the standard proof (of(key, 0).keys), [] without proof
//   immediateStandard(key) the immediate keys of the standard proof (immediate(key, 0).keys), [] without proof
//   mapKeyOf(node, prefixOf) the key of the map of a node of the model, or null (described at the function)
//   enters(model, key, prefixOf) where a premise enters a proof graph (todo B699.2; user, 25 November 2026, on the list "Known
//                   results" of the proof window: "Aber warum kann es Abweichungen geben. Das sollte nicht sein!"; the one list is
//                   "► Used by the proof" on the card, of): key the key of the map ("t|" + a key of of, or "m|…"), model the model
//                   drawn (PROOF_TREE_RECON.build, also simplified); { id, steps } with id the node of the model (null when the
//                   graph does not draw it) and steps the numbers of the steps whose proof applies it, in ascending order:
//                   along its edges through nodes without a number (cases) to the first numbered users; an edge whose entry is
//                   used in the statement only (edgeInfo usedIn "statement") is left out, as in of
//   users(key)      [{ key, proof }] the statements one of whose proofs uses key, each proof once, in the order of the data
//   reach(key)      the set of keys reached from key over the standard proofs, without key itself
//   kindOf(key)     "theorem", "conjecture" or undefined (no statement of the data)
//   statement(key)  the data object of the statement, or null
//   proofsWith()    the number of proofs of each reconstruction rec (tests)
(function () {
  "use strict";
  const list = (x) => (Array.isArray(x) ? x : []);
  const isObj = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  const hasPrefix = (r) => /^[a-z]+:/.test(String(r));
  const fromText = (r) => r === "B" || r === "BP";
  const idOfProof = (p) => String((p && p.id) || "").replace(/^[a-z]+:/, "");

  function create(W) {
    const PV = W.PROOF_VARIANTS;
    // the steps of a reconstruction only through PROOF_STEP_DATA (todo B886, P3)
    const PSD = W.PROOF_STEP_DATA || (typeof require === "function" ? require("./proof-step-data.js") : null);
    // "<prefix>:<id>" -> { t, a }: the statements in their home folder (the first folder of a prefix in the register)
    const BY = new Map(), AREA = new Map();
    list(W.GRAPH_AREAS).forEach((a) => {
      if (!a || AREA.has(a.prefix)) return;
      AREA.set(a.prefix, a);
      const TD = a.theorems ? W[a.theorems] : null;
      list(TD && TD.theorems).forEach((t) => { const k = a.prefix + ":" + t.id; if (!BY.has(k)) BY.set(k, { t, a }); });
    });
    const statement = (k) => (BY.get(k) || {}).t || null;
    const kindOf = (k) => { const t = statement(k); return t ? (t.kind === "conjecture" ? "conjecture" : "theorem") : undefined; };
    const entryOf = (k, p) => {
      const a = (BY.get(k) || {}).a, key = a && a.proofVariants;
      const V = key && (W[key] || (W.AREA_PROOF_INDEX || {})[key]);
      return V && V.variants ? V.variants[idOfProof(p)] : undefined;
    };
    const itemsOf = (k, i) => { const t = statement(k), p = t && list(t.proofs)[i]; return p && PV ? PV.cardItems(p, entryOf(k, p)) : []; };
    const resolve = (r, k) => (hasPrefix(r) ? String(r) : k.slice(0, k.indexOf(":") + 1) + r);

    // the premises of the reconstruction v of the statement k after B, into out (a Set), the steps seen in seen
    function fromGraph(v, k, work, root, out, seen) {
      const entries = PSD.allUses(v).concat(list(v.assumes));
      for (const e of entries) {
        if (!isObj(e) || typeof e.node !== "string" || e.usedIn === "statement") continue;
        if (PSD.usedLabel(v, e) !== null) continue;
        const q = resolve(e.node, k);
        if (q === k || q === root || !kindOf(q)) continue;
        out.add(q);
        if (e.inText !== true || !work || seen.has(q)) continue;
        // the theorem proved along the way in the same text: its first proof with a reconstruction B or BP of the same work
        const t = statement(q);
        for (let pi = 0; pi < list(t.proofs).length; pi++) {
          const it = itemsOf(q, pi).find((x) => fromText(x.key));
          if (it && it.variant && it.variant.source && it.variant.source.work === work) { seen.add(q); fromGraph(it.variant, q, work, root, out, seen); break; }
        }
      }
    }
    const MEMO = new Map();
    // { keys, rec } of proof i of k
    function base(k, i) {
      const memo = k + "#" + i;
      if (MEMO.has(memo)) return MEMO.get(memo);
      const t = statement(k), p = t && list(t.proofs)[i];
      let out = null;
      if (p) {
        const items = itemsOf(k, i), rec = (PV && PV.bestGraph(items)) || "Ap", it = items.find((x) => x.key === rec), v = it && it.variant;
        const keys = new Set();
        if (fromText(rec) && v) fromGraph(v, k, v.source && v.source.work, k, keys, new Set([k]));
        else if (rec === "A" && v) PSD.uses(v, "theorem").concat(list(v.assumes)).forEach((e) => { if (isObj(e) && typeof e.node === "string" && e.usedIn !== "statement") { const q = resolve(e.node, k); if (q !== k && kindOf(q)) keys.add(q); } });
        else list(p.premises).forEach((r) => { const q = resolve(r, k); if (q !== k && kindOf(q)) keys.add(q); });
        out = { keys: [...keys], rec };
      }
      MEMO.set(memo, out);
      return out;
    }
    const standard = (k) => { const b = base(k, 0); return b ? b.keys : []; };
    // the immediate premises of proof i of k (todo B678.3): at B and BP the step of k itself, through its intermediate results
    const IMM = new Map();
    function immediate(k, i) {
      const memo = k + "#" + i;
      if (!IMM.has(memo)) {
        const b = base(k, i);
        let out = null;
        if (b && !fromText(b.rec)) out = b;
        else if (b) {
          const it = itemsOf(k, i).find((x) => x.key === b.rec), v = it && it.variant, keys = new Set();
          const ints = list(v && v.intermediate), idx = new Map(ints.map((m, j) => [m && m.label, j]));
          const named = (e) => { const L = PSD.usedLabel(v, e); return L !== null && idx.has(L) ? idx.get(L) : -1; };
          const lists = [PSD.uses(v, "theorem")].concat(ints.map((m) => PSD.uses(v, m && m.label)));
          const seenInt = new Set();
          const open = (j) => { if (!seenInt.has(j)) { seenInt.add(j); take(lists[j + 1]); } };
          const take = (entries) => entries.forEach((e) => {
            if (!isObj(e) || e.usedIn === "statement") return;
            const j = named(e);
            if (j >= 0) { open(j); return; }
            if (typeof e.node !== "string") return;
            const q = resolve(e.node, k);
            if (q !== k && kindOf(q)) keys.add(q);
          });
          if (v) {
            take(lists[0].concat(list(v.assumes)));
            // the intermediate results no other entry names, then those of a cycle named only within (rule (0))
            ints.forEach((_, j) => { if (!lists.some((es, u) => u - 1 !== j && es.some((e) => named(e) === j))) open(j); });
            ints.forEach((_, j) => open(j));
          }
          out = { keys: [...keys], rec: b.rec };
        }
        IMM.set(memo, out);
      }
      const o = IMM.get(memo);
      return o ? { keys: o.keys.slice(), rec: o.rec } : null;
    }
    const immediateStandard = (k) => { const b = immediate(k, 0); return b ? b.keys : []; };
    const REACH = new Map();
    function reach(k) {
      if (REACH.has(k)) return REACH.get(k);
      const seen = new Set([k]), todo = [k];
      while (todo.length) standard(todo.pop()).forEach((q) => { if (!seen.has(q)) { seen.add(q); todo.push(q); } });
      seen.delete(k);
      REACH.set(k, seen);
      return seen;
    }
    function of(k, i) {
      const b = base(k, i);
      return b ? { keys: b.keys.slice(), rec: b.rec } : null;
    }
    let USERS = null;
    function users(k) {
      if (!USERS) {
        USERS = new Map();
        BY.forEach(({ t }, u) => list(t.proofs).forEach((_, i) => (base(u, i) || { keys: [] }).keys.forEach((q) => { if (!USERS.has(q)) USERS.set(q, []); USERS.get(q).push({ key: u, proof: i }); })));
      }
      return (USERS.get(k) || []).slice();
    }
    function proofsWith() {
      const out = {};
      BY.forEach(({ t }, k) => list(t.proofs).forEach((_, i) => { const o = of(k, i); out[o.rec] = (out[o.rec] || 0) + 1; }));
      return out;
    }
    // forget every computed list (todo B975, temporary: PROOF_VERSIONS swaps a reconstruction B in the data)
    const forget = () => { MEMO.clear(); IMM.clear(); REACH.clear(); };
    return { of, immediate, standard, immediateStandard, users, reach, kindOf, statement, proofsWith, forget };
  }
  // mapKeyOf(node, prefixOf): the key of the map of a node of a model of PROOF_TREE_RECON.build ("t|…" a theorem or conjecture
  // of the data, "m|…" a method, "c|…" a concept used as a construction), null for an entry without a node, an intermediate
  // result, an auxiliary object or a case; prefixOf(folder) the prefix of a folder (or null)
  function mapKeyOf(n, prefixOf) {
    if (!n || typeof n.id !== "string" || n.external || n.intermediate || n.auxiliary) return null;
    const m = /^([^:]+):(?:(method|construction):)?(.+)$/.exec(n.id);
    if (!m) return null;
    const pre = prefixOf(m[1]);
    if (!pre) return null;
    if (n.type === "theorem" && !m[2]) return "t|" + pre + ":" + m[3];
    if (n.type === "method" && m[2] === "method") return "m|" + pre + ":" + m[3];
    if (n.type === "construction" && m[2] === "construction") return "c|" + pre + ":" + m[3];
    return null;
  }
  function enters(model, key, prefixOf) {
    const ns = list(model && model.nodes), n = ns.find((x) => mapKeyOf(x, prefixOf) === key);
    if (!n) return { id: null, steps: [] };
    const byId = new Map(ns.map((x) => [x.id, x])), next = new Map(), info = model.edgeInfo;
    list(model.edges).forEach(([a, b]) => { if (!(info && info.get && (info.get(a + "|" + b) || {}).usedIn === "statement")) { if (!next.has(a)) next.set(a, []); next.get(a).push(b); } });
    const steps = new Set(), seen = new Set([n.id]), todo = (next.get(n.id) || []).slice();
    while (todo.length) {
      const u = todo.shift();
      if (seen.has(u)) continue;
      seen.add(u);
      const m = byId.get(u);
      if (m && Number.isInteger(m.step)) { steps.add(m.step); continue; }
      (next.get(u) || []).forEach((x) => todo.push(x));
    }
    return { id: n.id, steps: [...steps].sort((a, b) => a - b) };
  }
  const ONE = typeof WeakMap !== "undefined" ? new WeakMap() : null;
  function get(W) {
    W = W || (typeof window !== "undefined" ? window : globalThis);
    if (!ONE) return create(W);
    if (!ONE.has(W)) ONE.set(W, create(W));
    return ONE.get(W);
  }
  const PROOF_USES = { create, get, mapKeyOf, enters };
  if (typeof window !== "undefined") window.PROOF_USES = PROOF_USES;
  if (typeof module !== "undefined") module.exports = PROOF_USES;
})();
