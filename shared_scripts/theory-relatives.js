// The theories and programs related to a theory or program (todo B1352; decisions of todo B1350, user, 16 December 2026): the
// one rule of "related" for the selection on the map (area-model.js, area-pin.js) and for the section "Related theories" of the
// info card (area-infocard.js). No DOM and no state of the page; the data only through AREA_DATA (placedIndex, placedKey,
// keyOf, lookupAny, relationIndex, usersOf, proofUses) and the kinds of relations from RELATION_KINDS.
//   window.THEORY_RELATIVES.of(D, key)  for the key "y|…" of a theory or program and D = AREA_DATA.get():
//     groups      [{ id, title, keys }] the stored relations with another theory or program, by kind and side, in this order:
//                 Builds on (uses), Used by, Part of (partOf), Has parts, then every kind of RELATION_KINDS with a theory at
//                 the other end (Special cases, Is special case of, Realizes, Realized by, Analogies …); only groups with keys
//                 (decision 1 a: everything stored; decision 4 a: one section, grouped by kind)
//     second      [[key, joinedTo]] the second stage of the selection on the map (decision 2 a: the central statements of the
//                 theories used, lighter lines): along `uses` from the theory, breadth first, every theory reached from the
//                 second step on ([theory, the theory using it]) and the central statements of every theory reached
//                 ([statement, its theory]); without the key itself and without what stage 1 shows already; at most SECOND_CAP
//                 entries. Anlass S585: Arithmetic tensor geometry builds on Euclidean tensor geometry, which builds on
//                 Strassen's theory of asymptotic spectra with its central Strassen spectral theorem.
//     derived     [{ id, title, items: [{ key, n, what }] }] the relations that follow from the data without being stored,
//                 only on the info card (decision 1 a): "Shared members" (theories with a member in common, n members) and
//                 "Linked by proofs" (theories whose statements are premises of proofs of statements of this theory, or the
//                 other way round, n premises); without the theories of groups; at most DERIVED_CAP each, the largest n first
//   THEORY_RELATIVES.between(D, a, b)  the sentences of every stored relation between the theories a and b (both "y|…"),
//                 and "S is a central statement of T" between a theory and one of its central statements (the second stage);
//                 names as given by D (plain text), for the tooltip of a line (decision 3 b: all lines alike, the kind in the
//                 tooltip); [] when there is none
//   THEORY_RELATIVES.lineGroups(D, key, partners)  the entries of the line "Edges" of a selected theory by meaning (todo B1378,
//                 S589; as SELECTION_EDGES.choose for statements and concepts): writes the id of its group into the fifth field
//                 of every partner [key, kind, towards, to, group, faint] (partnersOf of area-model.js) and returns { groups:
//                 [{ id, label, tip, kind: "theory", colour, ends, keys, more: 0 }] } in this order: Central statements, Members,
//                 Concepts it uses, Using it, the groups of groups() (Builds on, Used by, Part of …), Central
//                 statements of used theories (the second stage, sixth field true; legend: false, its lines without an entry in
//                 the line "Edges": todo B1386; user, 17 December 2026, S594: "kann komplett weg, kann nicht vom Nutzer
//                 aufgelöst werden", "nur den Eintrag in der Legende entfernen nicht die Knoten!!"); only groups with partners. Each group
//                 has a colour of its own (GROUP_COLOURS; a relation the colour of its kind in RELATION_KINDS; user, 17 December
//                 2026, S590: "die kanten müssen sich wenigstens in der Farbe unterscheiden"; replaces decision 3 b of B1350,
//                 "all lines alike")
//   THEORY_RELATIVES.edgeGroup(D, a, b)  the group of one line of the kind "theory" on the map, with a theory at one end at
//                 least (todo B1392, decision 1 a; user, 17 December 2026: "B1392 go wie empfohlen"): "central", "members",
//                 "definition", "using" from the theory to a concept, statement or method; "uses" (Builds on), "part-of" or the
//                 kind of a relation between two theories. The same group as the line "Edges" of a selected theory gives it.
//   THEORY_RELATIVES.relationPairs(D)  [[a, b, kind]] every stored relation between two theories or programs except the
//                 analogies (their own kind of edges): drawn with the kind "theory" in the colour of their relation (decision 2 a);
//                 they do not count for the bands (DATENMODELL.md 2.8, T9)
//   THEORY_RELATIVES.kindGroups(D)  the entries of the line "Edges" while the kind "theory" is switched on without a selection
//                 ([{ id, label, tip, colour, ends }]): the groups of edgeGroup that the data have, in the order of lineGroups,
//                 named, coloured and drawn as there (decision 1 a: "dass ihre Benennung (und ggf. die Symbolik) mit der
//                 Kantenlegende übereinstimmt")
// Loads in the browser as a classic script and in Node (module.exports).
(function () {
  "use strict";
  const SECOND_CAP = 24, DERIVED_CAP = 8;
  const BASIC = [
    { id: "uses", title: "Builds on", sentence: "{a} builds on {b}.", tip: "The theories it presupposes as a whole" },
    { id: "used-by", title: "Used by", sentence: "{b} builds on {a}.", tip: "The theories that presuppose it as a whole" },
    { id: "part-of", title: "Part of", sentence: "{a} is part of {b}.", tip: "The larger theories or programs it belongs to" },
    { id: "parts", title: "Has parts", sentence: "{b} is part of {a}.", tip: "The theories that belong to it as parts" },
  ];
  const CACHE = typeof WeakMap !== "undefined" ? new WeakMap() : null;
  // the edges between theories of the data and the members of every theory, built once per D
  function index(D) {
    if (CACHE && CACHE.has(D)) return CACHE.get(D);
    const out = { uses: new Map(), usedBy: new Map(), partOf: new Map(), parts: new Map(), central: new Map(), members: new Map(), memberOf: new Map(), defs: new Map() };
    const push = (m, k, v) => { if (!m.has(k)) m.set(k, []); if (!m.get(k).includes(v)) m.get(k).push(v); };
    D.placedIndex().forEach((L, key) => {
      if (L.type !== "theory") return;
      const e = L.e, pre = L.pre, yk = (id) => D.placedKey("theory", pre, id), tk = (id) => D.keyOf(true, pre, id);
      (e.uses || []).map(yk).filter((k) => D.lookupAny(k)).forEach((k) => { push(out.uses, key, k); push(out.usedBy, k, key); });
      [].concat(e.partOf || []).map(yk).filter((k) => D.lookupAny(k)).forEach((k) => { push(out.partOf, key, k); push(out.parts, k, key); });
      out.central.set(key, (e.central || []).map(tk).filter((k) => D.lookupAny(k)));
      out.defs.set(key, new Set((e.concepts || []).concat(e.isA || []).map((id) => D.keyOf(false, pre, id))));
      const M = e.members || {};
      const mem = (M.theorems || []).concat(e.central || []).map(tk).concat((M.concepts || []).map((id) => D.keyOf(false, pre, id)), (M.methods || []).map((id) => D.placedKey("method", pre, id)));
      const set = new Set(mem.filter((k) => D.lookupAny(k)));
      out.members.set(key, set);
      set.forEach((k) => push(out.memberOf, k, key));
    });
    if (CACHE) CACHE.set(D, out);
    return out;
  }
  const isTheory = (k) => /^y\|/.test(k);
  function relationsOf(D, key) {
    return D.relationIndex().of(key).filter((x) => isTheory(x.partner));
  }
  function groups(D, key) {
    const I = index(D), RK = (typeof window !== "undefined" ? window : globalThis).RELATION_KINDS || {}, out = [];
    const lists = { uses: I.uses.get(key), "used-by": I.usedBy.get(key), "part-of": I.partOf.get(key), parts: I.parts.get(key) };
    BASIC.forEach((b) => { const keys = lists[b.id] || []; if (keys.length) out.push({ id: b.id, title: b.title, keys: keys.slice() }); });
    const rel = relationsOf(D, key);
    Object.keys(RK).filter((k) => RK[k].page).forEach((k) => {
      const K = RK[k];
      [["from", K.out], ["to", K.in], [null, K.out]].forEach(([side, title]) => {
        if (!title || (side === null) === !!K.directed) return;
        const keys = [...new Set(rel.filter((x) => x.kind === k && x.side === side).map((x) => x.partner))];
        if (keys.length) out.push({ id: k + "-" + (side || "u"), kind: k, title: keys.length === 1 ? ({ "Special cases": "Special case", Analogies: "Analogy" })[title] || title : title, keys });
      });
    });
    return out;
  }
  function second(D, key, shown) {
    const I = index(D), seen = new Set([key].concat(shown || [])), out = [];
    groups(D, key).forEach((g) => g.keys.forEach((k) => seen.add(k)));
    const add = (k, to) => { if (out.length >= SECOND_CAP || seen.has(k)) return false; seen.add(k); out.push([k, to]); return true; };
    // breadth first along uses; depth 1 are the theories of stage 1
    let level = (I.uses.get(key) || []).slice(), done = new Set([key].concat(level));
    while (level.length && out.length < SECOND_CAP) {
      const next = [];
      level.forEach((t) => {
        (I.central.get(t) || []).forEach((s) => add(s, t));
        (I.uses.get(t) || []).forEach((u) => { if (done.has(u)) return; done.add(u); add(u, t); next.push(u); });
      });
      level = next;
    }
    return out;
  }
  function derived(D, key) {
    const I = index(D), mine = I.members.get(key) || new Set(), out = [], stored = new Set(groups(D, key).flatMap((g) => g.keys));
    const top = (m, what) => [...m.entries()].filter(([k]) => k !== key && !stored.has(k)).sort((x, y) => y[1] - x[1] || (x[0] < y[0] ? -1 : 1)).slice(0, DERIVED_CAP).map(([k, n]) => ({ key: k, n, what: what(n) }));
    const shared = new Map();
    mine.forEach((m) => (I.memberOf.get(m) || []).forEach((t) => shared.set(t, (shared.get(t) || 0) + 1)));
    const a = top(shared, (n) => `${n} shared ${n === 1 ? "member" : "members"}`);
    if (a.length) out.push({ id: "shared", title: "Shared members", items: a });
    // premises across: a statement of this theory proved with a statement of another one, or the other way round
    const across = new Map(), pairs = new Set();
    const count = (t, p, s) => { const id = t + "|" + p + "|" + s; if (pairs.has(id)) return; pairs.add(id); across.set(t, (across.get(t) || 0) + 1); };
    mine.forEach((s) => {
      if (!/^t\|/.test(s)) return;
      const L = D.lookupAny(s), n = L && L.e && L.e.proofs ? L.e.proofs.length : 0;
      for (let i = 0; i < n; i++) ((D.proofUses(s, i) || {}).keys || []).forEach((p) => (I.memberOf.get(p) || []).forEach((t) => { if (t !== key && !mine.has(p)) count(t, p, s); }));
      (D.usersOf(s) || []).forEach((u) => (I.memberOf.get(u) || []).forEach((t) => { if (t !== key && !mine.has(u)) count(t, s, u); }));
    });
    const b = top(across, (n) => `${n} ${n === 1 ? "premise" : "premises"}`);
    if (b.length) out.push({ id: "proofs", title: "Linked by proofs", items: b });
    return out;
  }
  function between(D, a, b) {
    const I = index(D), nm = (k) => { const L = D.lookupAny(k); return String((L && L.e && L.e.name) || k); }, out = [];
    const put = (s, x, y) => out.push(s.replace(/\{a\}/g, nm(x)).replace(/\{b\}/g, nm(y)));
    if (isTheory(a) !== isTheory(b)) {
      const [t, s] = isTheory(a) ? [a, b] : [b, a];
      if ((I.central.get(t) || []).includes(s)) put("{a} is a central statement of {b}.", s, t);
      return out;
    }
    if ((I.uses.get(a) || []).includes(b)) put(BASIC[0].sentence, a, b);
    if ((I.uses.get(b) || []).includes(a)) put(BASIC[0].sentence, b, a);
    if ((I.partOf.get(a) || []).includes(b)) put(BASIC[2].sentence, a, b);
    if ((I.partOf.get(b) || []).includes(a)) put(BASIC[2].sentence, b, a);
    const RS = (typeof window !== "undefined" ? window : globalThis).RELATION_SENTENCE;
    relationsOf(D, a).filter((x) => x.partner === b).forEach((x) => {
      const [f, t] = x.side === "to" ? [b, a] : [a, b];
      if (RS) out.push(RS(x.kind, nm(f), nm(t)));
    });
    return out;
  }
  // the colours of the groups of the line "Edges" (todo B1378, S590): the members in the colour of the kind theory, others apart
  // from it and from the kinds of relations; the second stage in the colour of the central statements, lighter (hv-zweite)
  // members in the theory colour of the kind "theory" (user, 17 December 2026: "Members linie doch auch wieder blau")
  const GROUP_COLOURS = { central: "#d81b60", members: "#6f58b8", definition: "#2e7d32", using: "#9e9e9e", uses: "#1e88e5", "used-by": "#00acc1", "part-of": "#8d6e63", parts: "#8d6e63", second: "#d81b60" };
  function lineGroups(D, key, partners) {
    const I = index(D), central = new Set(I.central.get(key) || []), members = I.members.get(key) || new Set(), defs = I.defs.get(key) || new Set();
    const tg = groups(D, key), of = new Map();
    tg.forEach((g) => g.keys.forEach((k) => { if (!of.has(k)) of.set(k, g); }));
    const end = (k) => (/^c\|/.test(k) ? "objekt" : /^y\|/.test(k) ? "theory" : /^m\|/.test(k) ? "method" : "theorem");
    const BACK = { uses: true, "part-of": false, parts: true, "generalization-to": true, "realizes-to": true };
    const fixed = [
      { id: "central", label: "Central statements", tip: "The statements the theory is built around, or the guiding conjectures of the program", ends: ["theory", "theorem", "line"] },
      { id: "members", label: "Members", tip: "The concepts, statements and methods that belong to it", ends: ["theory", "x", "line"] },
      { id: "definition", label: "Concepts it uses", tip: "The concepts the theory is formulated with", ends: ["theory", "objekt", "line"] },
      { id: "using", label: "Using it", tip: "Concepts, statements, methods and proofs that name the theory or presuppose it as a whole", ends: ["theory", "x", "line"] },
    ];
    const byId = new Map(fixed.map((g) => [g.id, Object.assign({ kind: "theory", keys: [], more: 0 }, g)]));
    const RK = (typeof window !== "undefined" ? window : globalThis).RELATION_KINDS || {};
    // every entry has a tooltip (todo B1378: "Builds on" and "Has parts" had none): the basic ones from BASIC, a relation its help
    const tipOf = (g) => ((BASIC.find((b) => b.id === g.id) || {}).tip || (RK[g.kind] || {}).help || "");
    tg.forEach((g) => byId.set(g.id, { id: g.id, label: g.title, tip: tipOf(g), kind: "theory", colour: GROUP_COLOURS[g.id] || (RK[g.kind] || {}).colour, keys: [], more: 0, ends: g.id.startsWith("analogy") ? ["theory", "theory", true] : ["theory", "theory"].concat(BACK[g.id] ? ["back"] : g.id in BACK || /-(from|to)$/.test(g.id) ? [] : ["line"]) }));
    byId.set("second", { id: "second", label: "Central statements of used theories", tip: "Lighter lines: the theories it uses indirectly and the central statements of every theory it uses", kind: "theory", keys: [], more: 0, ends: ["theory", "theorem", "line"], legend: false });
    partners.forEach((p) => {
      const k = p[0];
      const id = p[5] ? "second" : of.has(k) ? of.get(k).id : central.has(k) ? "central" : members.has(k) ? "members" : defs.has(k) ? "definition" : "using";
      p[4] = id;
      byId.get(id).keys.push(k);
    });
    byId.forEach((g) => { if (!g.colour) g.colour = GROUP_COLOURS[g.id] || GROUP_COLOURS.central; });
    return { groups: [...byId.values()].filter((g) => g.keys.length) };
  }
  function edgeGroup(D, a, b) {
    const I = index(D), has = (m, x, y) => (m.get(x) || []).includes(y);
    if (isTheory(a) && isTheory(b)) {
      if (has(I.uses, a, b) || has(I.uses, b, a)) return "uses";
      if (has(I.partOf, a, b) || has(I.partOf, b, a)) return "part-of";
      const r = relationsOf(D, a).find((x) => x.partner === b && x.kind !== "analogy");
      return r ? r.kind : "uses";
    }
    const [t, x] = isTheory(a) ? [a, b] : [b, a];
    if ((I.central.get(t) || []).includes(x)) return "central";
    if ((I.members.get(t) || new Set()).has(x)) return "members";
    if ((I.defs.get(t) || new Set()).has(x)) return "definition";
    return "using";
  }
  const PAIRS = typeof WeakMap !== "undefined" ? new WeakMap() : null;
  function relationPairs(D) {
    if (PAIRS && PAIRS.has(D)) return PAIRS.get(D);
    const seen = new Set(), out = [];
    D.relationIndex().list.forEach((x) => {
      if (x.kind === "analogy" || !isTheory(x.from) || !isTheory(x.to)) return;
      const id = x.kind + "|" + x.from + "|" + x.to;
      if (!seen.has(id)) { seen.add(id); out.push([x.from, x.to, x.kind]); }
    });
    if (PAIRS) PAIRS.set(D, out);
    return out;
  }
  // the entries of the kind seen from no theory in particular: the names of lineGroups for the side of the theory ("Builds on",
  // "Part of", the first name of a relation)
  function kindGroups(D) {
    const RK = (typeof window !== "undefined" ? window : globalThis).RELATION_KINDS || {}, I = index(D);
    const out = [
      { id: "central", label: "Central statements", tip: "From a theory to the statements it is built around, or from a program to its guiding conjectures", ends: ["theory", "theorem", "line"], has: [...I.central.values()].some((l) => l.length) },
      { id: "members", label: "Members", tip: "From a theory to the concepts, statements and methods that belong to it", ends: ["theory", "x", "line"], has: true },
      { id: "definition", label: "Concepts it uses", tip: "From a theory to the concepts it is formulated with", ends: ["theory", "objekt", "line"], has: [...I.defs.values()].some((l) => l.size) },
      { id: "using", label: "Using it", tip: "From a theory to the concepts, statements, methods and proofs that name it or presuppose it as a whole", ends: ["theory", "x", "line"], has: true },
      { id: "uses", label: "Builds on", tip: BASIC[0].tip.replace("The theories it", "Between two theories: the one that the other"), ends: ["theory", "theory", "back"], has: I.uses.size > 0 },
      { id: "part-of", label: "Part of", tip: BASIC[2].tip.replace("The larger theories or programs it belongs to", "Between two theories: a part and the larger theory or program it belongs to"), ends: ["theory", "theory"], has: I.partOf.size > 0 },
    ].filter((g) => g.has).map((g) => ({ id: g.id, label: g.label, tip: g.tip, ends: g.ends, colour: GROUP_COLOURS[g.id] }));
    const kinds = [...new Set(relationPairs(D).map((p) => p[2]))];
    Object.keys(RK).filter((k) => kinds.includes(k)).forEach((k) => out.push({ id: k, label: RK[k].out, tip: RK[k].help || "", ends: ["theory", "theory"].concat(RK[k].directed ? [] : ["line"]), colour: RK[k].colour }));
    return out;
  }
  // the colour of a group of edgeGroup: its own (GROUP_COLOURS) or the one of its relation
  const groupColour = (id) => GROUP_COLOURS[id] || (((typeof window !== "undefined" ? window : globalThis).RELATION_KINDS || {})[id] || {}).colour || GROUP_COLOURS.members;
  const API = { GROUP_COLOURS, lineGroups, edgeGroup, relationPairs, kindGroups, groupColour, of: (D, key, shown) => ({ groups: groups(D, key), second: second(D, key, shown), derived: derived(D, key) }), groups, second, derived, between, SECOND_CAP, DERIVED_CAP };
  if (typeof window !== "undefined") window.THEORY_RELATIVES = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})();
