// The edges of a selected node on graphs/areas.html by meaning (todo B1007; user, 7 December 2026: "ich finde die angezeigten
// Kanten für Fermat (und allgemein) zu willkürlich und "bedeutungsarm""; decisions 1 a to 8 a in todos/tasks.js; plan
// reports/B1007 2026-12-07 Kanten bei Auswahl/plan.md). The one rule of which neighbours a click on a statement or a concept
// shows while no kind of edges is switched on in the panel "Relations" (todo B985). The page (partnersOf of area-model.js) and
// the counting script tests/count-selection-edges.js call the same function choose (R3). No DOM; loads in Node.
//   choose(key, env) -> { groups, partners, moreRelations } or null for a key that is no statement or concept
//     env  { AD: AREA_DATA.get(), RK: RELATION_KINDS, recon: PROOF_TREE_RECON } (recon may be missing: then no key steps)
//     groups    [{ id, label, tip, kind, ends, way, keys, more }] in the order of the line "Edges": "Rests on", "Used by", then the
//               relations (chosen first: they win over the other groups, decision 2 a); kind the kind of edges or of the relation
//               (colour), ends the ends of its sample for edgeSymbol of area-toolbar-common.js (the selected node left, "back"
//               when the arrow points at it), way "in" or "out" (the arrow
//               points at the node or at the partner), more the partners left out by the upper bound (shown as "+n")
//     partners  [[key, kind, towards, undefined, groupId]] in the form of partnersOf (area-model.js)
//     moreRelations  relations left out whose kind has no entry of its own in the line
//   coreKeys(key, env) -> the keys of the results of the key steps of the standard proof that are nodes of the data
//   CAPS { restsOn: 3, usedBy: 3, relations: 4 }
// Rule (decisions of 7 December 2026):
//   statement  relations (every kind of RELATION_KINDS with page; at most 4, in the order of the kinds, then by rank);
//              "Rests on (key steps)": the results of the key steps of the standard proof (B or BP) that are nodes;
//              "Rests on (most important premises)": the other immediate premises of the standard proof up to 3 in all;
//              "Used by": at most 3 statements whose standard proof uses it immediately
//   concept    relations as above; "Rests on (concepts in its definition)": all concepts of its definition (uses, isA); "Used by": at most 3
//              statements whose field concepts names it
//   rank       importance, then the number of statements using it (standard proof, immediately), then the name (decision 5 a)
// Methods and theories are not handled here (partnersOf keeps their own kinds).
(function () {
  "use strict";
  const CAPS = { restsOn: 3, usedBy: 3, relations: 4 };
  // the concepts of a definition carry the name of the kind def in the direction "in" (field in of KINDS, area-graph-build.js;
  // todo B1121, decision 5 a), read when a group is made
  const kindIn = (key) => { const W = typeof window !== "undefined" ? window : globalThis, B = W.AREA_GRAPH_BUILD, K = B && (B.KINDS || []).find((k) => k.key === key); return K ? K.in : key; };
  const kindOut = (key) => { const W = typeof window !== "undefined" ? window : globalThis, B = W.AREA_GRAPH_BUILD, K = B && (B.KINDS || []).find((k) => k.key === key); return K ? K.out || "Used in definitions" : "Used in definitions"; };
  const LABELS = { core: "Rests on (key steps)", premises: "Rests on (most important premises)", get definition() { return kindIn("def"); }, usedBy: "Used by", theories: "Theories", get statementConcepts() { return kindIn("stmt"); }, get definedWith() { return kindOut("def"); } };
  // the tooltips of the entries of the line "Edges" (decision 3 c: the groups are told apart by colour, the line and the tooltip)
  const TIPS = {
    core: "The results of the key steps of its standard proof",
    premises: "The most important premises of its standard proof",
    definition: "The concepts its definition uses",
    theories: "The theories and programs it belongs to or that name it",
    definedWith: "The most important concepts whose definition uses it",
    statementConcepts: "The concepts its statement names",
    usedBy: "The most important statements whose standard proof uses it",
    usedByConcept: "The most important statements that use the concept",
  };
  // the ends of a sample by the kind of a key: a concept "objekt", a statement "theorem", a theory "theory" (NODE_SHAPES)
  const endOf = (k) => (/^c\|/.test(k) ? "objekt" : /^y\|/.test(k) ? "theory" : "theorem");

  function rankWith(AD) {
    const imp = (k) => { const L = AD.lookupAny(k); return L && L.e ? +L.e.importance || 0 : 0; };
    const name = (k) => { const L = AD.lookupAny(k); return String((L && L.e && L.e.name) || k); };
    const users = (k) => (/^t\|/.test(k) ? AD.usersOf(k, true).length : 0);
    return (keys) => [...new Set(keys)].sort((a, b) => imp(b) - imp(a) || users(b) - users(a) || name(a).localeCompare(name(b)));
  }

  // the key steps of the standard proof: the numbered steps of the model the proof window builds (PROOF_TREE_RECON.steps with
  // the reconstructions of AREA_DATA, as area-tree-model.js), items with core; their results "<folder>:<id>" that are nodes,
  // other than the statement itself (an intermediate result "#int" of the text read is no node)
  function coreKeys(key, env) {
    const AD = env.AD, RC = env.recon, L = AD.lookupAny(key);
    if (!RC || !L || !L.t || !(L.e.proofs || []).length) return [];
    const u = AD.proofUses(key, 0, true);
    if (!u || (u.rec !== "B" && u.rec !== "BP")) return [];
    const cardKey = (r) => { const i = r.indexOf(":"), a = i > 0 ? AD.areaOfFolder(r.slice(0, i)) : null; return a ? "t|" + a.prefix + ":" + r.slice(i + 1) : null; };
    let items;
    try { items = RC.steps(L.a.folder + ":" + L.e.id, 0, undefined, { recsOf: (r, i) => AD.reconstructionsOf(cardKey(r), i) }); } catch (e) { return []; }
    const out = [];
    (items || []).forEach((s) => {
      if (!s || !s.core) return;
      const r = String(s.result || "");
      if (r.includes("#")) return;
      const k = cardKey(r);
      if (k && k !== key && AD.lookupAny(k) && !out.includes(k)) out.push(k);
    });
    return out;
  }

  // the relations of a node: one entry per partner (the first kind of RELATION_KINDS wins), ranked within each kind
  function relationsOf(key, env, rank) {
    const RK = env.RK || {}, order = Object.keys(RK), by = new Map();
    env.AD.relationIndex().of(key).forEach((x) => {
      const K = RK[x.kind];
      if (!K || !K.page || x.partner === key) return;
      const old = by.get(x.partner);
      if (!old || order.indexOf(x.kind) < order.indexOf(old.kind)) by.set(x.partner, x);
    });
    const xs = [...by.values()];
    const ranked = rank(xs.map((x) => x.partner));
    return xs.sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind) || ranked.indexOf(a.partner) - ranked.indexOf(b.partner));
  }

  function choose(key, env) {
    const AD = env.AD, RK = env.RK || {}, L = AD.lookupAny(key);
    if (!L || !L.e || L.m || L.placed || !/^[ct]\|/.test(key)) return null;
    const rank = rankWith(AD), groups = [], partners = [], claimed = new Set([key]);
    const add = (g, keys, kind, towards) => {
      g.keys = keys;
      keys.forEach((k) => { claimed.add(k); partners.push([k, kind, towards, undefined, g.id]); });
      groups.push(g);
    };
    // relations: at most CAPS.relations, one group per kind and side
    const rels = relationsOf(key, env, rank), shown = rels.slice(0, CAPS.relations), cut = rels.slice(CAPS.relations);
    const relGroups = new Map();
    const groupOfRel = (x) => {
      const K = RK[x.kind], side = K.directed ? (x.side === "to" ? "in" : "out") : "both", id = x.kind + ":" + side;
      if (!relGroups.has(id)) {
        // the selected node is always the left end of the sample (user, 7 December 2026, S428), the arrow head where the map draws it
        const [a, b] = [endOf(key), endOf(x.partner)];
        relGroups.set(id, { id, label: side === "in" ? K.in : K.out, tip: K.help, kind: x.kind, ends: K.directed ? [a, b].concat(side === "in" ? ["back"] : []) : x.kind === "analogy" ? ["x", "x", true] : [a, b, "line"], way: side === "in" ? "in" : side === "out" ? "out" : undefined, keys: [], more: 0, partnerTowards: [] });
      }
      return relGroups.get(id);
    };
    shown.forEach((x) => {
      const g = groupOfRel(x), K = RK[x.kind];
      // an arrow head only between two nodes of the same type (allPartners of area-model.js, todo B377.7)
      const towards = K.directed && x.partner[0] === key[0] ? (x.side === "to" ? "in" : "out") : undefined;
      g.keys.push(x.partner); g.partnerTowards.push(towards);
    });
    let moreRelations = 0;
    cut.forEach((x) => { const id = x.kind + ":" + (RK[x.kind].directed ? (x.side === "to" ? "in" : "out") : "both"); if (relGroups.has(id)) relGroups.get(id).more++; else moreRelations++; });
    relGroups.forEach((g) => {
      const keys = g.keys, tw = g.partnerTowards;
      delete g.partnerTowards;
      g.keys = [];
      groups.push(g);
      keys.forEach((k, i) => { claimed.add(k); g.keys.push(k); partners.push([k, g.kind, tw[i], undefined, g.id]); });
    });
    const free = (keys) => keys.filter((k) => !claimed.has(k));
    if (L.t) {
      const core = free(coreKeys(key, env)).slice(0, CAPS.restsOn);
      const premises = rank(free(((AD.proofUses(key, 0, true) || {}).keys || []).filter((k) => !core.includes(k))));
      const fill = premises.slice(0, Math.max(0, CAPS.restsOn - core.length));
      const restMore = premises.length - fill.length;
      if (core.length) add({ id: "core", label: LABELS.core, tip: TIPS.core, kind: "proof", ends: ["theorem", "theorem", "back"], way: "in", more: fill.length ? 0 : restMore }, core, "proof", "in");
      if (fill.length) add({ id: "premises", label: LABELS.premises, tip: TIPS.premises, kind: "proof", ends: ["theorem", "theorem", "back"], way: "in", more: restMore }, fill, "proof", "in");
      // the concepts its statement names (field concepts; todo B1382; user, 17 December 2026: "ja" to showing them), all of them
      const IDs = AD.entityIndex(), sc = rank(free([...new Set((IDs.into.get(key) || []).filter((e) => e[2] === "stmt").map((e) => e[0]))]));
      if (sc.length) add({ id: "statementConcepts", label: LABELS.statementConcepts, tip: TIPS.statementConcepts, kind: "stmt", ends: ["theorem", "objekt"], way: "in", more: 0 }, sc, "stmt", undefined);
      const users = rank(free(AD.usersOf(key, true)));
      const top = users.slice(0, CAPS.usedBy);
      if (top.length) add({ id: "usedBy", label: LABELS.usedBy, tip: TIPS.usedBy, kind: "proof", ends: ["theorem", "theorem"], way: "out", more: users.length - top.length }, top, "proof", "out");
    } else {
      const ID = AD.entityIndex();
      const def = free([...new Set((ID.into.get(key) || []).filter((e) => e[2] === "def").map((e) => e[0]))]);
      if (def.length) add({ id: "definition", label: LABELS.definition, tip: TIPS.definition, kind: "def", ends: ["objekt", "objekt", "back"], way: "in", more: 0 }, def, "def", "in");
      // the other direction: the concepts whose definition uses it (todo B1381: edges in all directions), at most CAPS.usedBy
      const defBy = rank(free([...new Set((ID.outOf.get(key) || []).filter((e) => e[2] === "def").map((e) => e[1]))]));
      const topDef = defBy.slice(0, CAPS.usedBy);
      if (topDef.length) add({ id: "definedWith", label: LABELS.definedWith, tip: TIPS.definedWith, kind: "def", ends: ["objekt", "objekt"], way: "out", more: defBy.length - topDef.length }, topDef, "def", "out");
      const st = rank(free([...new Set((ID.outOf.get(key) || []).filter((e) => e[2] === "stmt").map((e) => e[1]))]));
      const top = st.slice(0, CAPS.usedBy);
      // the kind "stmt" has no arrow heads (ARROW_KINDS): towards stays undefined
      if (top.length) add({ id: "usedBy", label: LABELS.usedBy, tip: TIPS.usedByConcept, kind: "stmt", ends: ["objekt", "theorem"], way: "out", more: st.length - top.length }, top, "stmt", undefined);
    }
    // the theories and programs it belongs to or that name it (todo B1381; user, 17 December 2026: "Shtuka markiert zeigt keine
    // Kante zu Langlands program. Warum nicht. Kanten sollen in alle Richtungen gezeigt werden für markierte Knoten"): all of
    // them, ranked; the kind "theory" draws no arrow head
    const TI = AD.theoryIndex && AD.theoryIndex();
    const th = TI ? rank(free([...new Set((TI.partners(key) || []).map((p) => (Array.isArray(p) ? p[0] : p)).filter((k) => /^y\|/.test(k)))])) : [];
    if (th.length) add({ id: "theories", label: LABELS.theories, tip: TIPS.theories, kind: "theory", ends: [endOf(key), "theory", "line"], more: 0 }, th, "theory", undefined);
    // the order of the line "Edges" (decision 4 b): "Rests on", "Used by", then the theories and the relations
    const first = ["core", "premises", "statementConcepts", "definition", "definedWith", "usedBy", "theories"], pos = (g) => (first.includes(g.id) ? first.indexOf(g.id) : first.length);
    const out = groups.filter((g) => g.keys.length).sort((x, y) => pos(x) - pos(y));
    return { groups: out, partners, moreRelations };
  }

  const API = { CAPS, LABELS, TIPS, choose, coreKeys };
  if (typeof window !== "undefined") window.SELECTION_EDGES = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})();
