// Pure rules of the context menu of the page areas.html (todo B487, plan reports/B487 2026-11-17 Kontextmenue/plan.md, P3 to
// P8; graphs/SPEC-areas.md 6.8, "Kontextmenü"). No DOM: the entries of the menu of a node,
// the point of an area or the hexagon of a subarea, in words from the point of view of the object, with the number of edges;
// the menu itself (drawing, mouse, keyboard, touch) is area-context-menu.js.
//   window.AREA_MENU_RULES = { LABELS, typeOf, label, entries }
//     LABELS                  "<type>|<kind>|<dir>" → text; type concept, statement, method, theory ("*" any of them)
//     typeOf(L)               the type of a node from lookupAny of AREA_DATA: "method", "theory", "statement" or "concept"
//     label(type, kind, dir, tables?)  the text of an entry; tables { kinds, relationKinds } (default: the tables of the page,
//                             AREA_GRAPH_BUILD.KINDS and RELATION_KINDS)
//     entries(target, ctx)    [{ section: "Edges" | "Relations", items }] without empty sections; an item
//                             { label, n?, kind?, dir?, colour?, tip, target?, command?, href?, checked?, isDefault?, shortcut? }
//   ctx: typeOf(key) the type of a node; counts(target) [{ kind, dir, n }] with n > 0 (kindsAt of area-model.js, bandCounts of
//        area-graph-bands.js, subBandPairs of area-map-nodes.js); kinds the kinds of edges in the order of the toolbar
//        (USED_KINDS: { key, pair, tip, color, undirected }); relationKinds RELATION_KINDS; relationKeys RELATION_KIND_KEYS;
//        colour(kind); proofs(key) [{ j, name }] (the proofs shown of a statement); dictionaries(target) [{ key, name }];
//        wikipedia(key) an address or null; defaultKind(target) the kind its selection shows without via (the kind chosen,
//        also for an area or subarea); selected the selection now (or null); recursive(key) the number of nodes the entry
//        "Follow the premises recursively" draws at a statement (todo B680; 0 or missing: no entry); openCard(key) and
//        showCard(t) the first entry "Show info card" of every menu of the map of an area, subarea or group (not of a node, whose
//        click opens its card; todo B1154) with the hint
//        "Double-click" at its right, as the shortcut of a menu of Windows (todo B1144; it acts as the double click, todo B1142);
//        newTab(key) the command "Open in new tab" of a node (todo B996). The menu of a name in the info card has
//        its own two entries (area-infocard.js, todo B1158). An item with
//        external: true opens a new tab of the browser and carries the external sign.
// "Follow the premises recursively" stands right below "Premises of its standard proof": the target
// { kind: "node", key, dir: "in", via: "proof-recursive" } of the statement, without rec. It is not the target of the switch
// "Proof graph on the map" under each proof (AREA_SELECTION.proofGraphTarget: rec: true, proof j, without via; todo B977); the two show the
// proof graph on the map by different rules.
// An entry of the default kind selects without via (as a click does), any other kind with via (P1). The entry of the default
// kind with the direction "out" (an undirected kind: its only entry) is isDefault: the right click before todo B487.
// Loaded before area-context-menu.js; in Node through require
// (tests/test-menu-rules.js).
(function () {
  "use strict";
  const LABELS = {
    "concept|def|in": "Show concepts used in this definition",
    "concept|def|out": "Show concepts defined using this concept",
    "concept|stmt|out": "Show statements that use this concept",
    "statement|stmt|in": "Show concepts used in this statement",
    "statement|proof|in": "Show immediate premises in the default proof",
    "statement|proof|out": "Show statements whose standard proofs use this result",
    "statement|proof|rec": "Follow the premises recursively",
    "statement|method|in": "Show methods used in its proofs",
    "method|method|out": "Show statements whose proofs use this method",
    "*|theory|in": "Show connected theories and members",
    "theory|analogy|in": "Show analogous theories",
  };
  const MAX_PROOFS = 5;
  const EDGE_LABELS = {
    stmt: ["statement|stmt|in", "concept|stmt|out"],
    proof: ["statement|proof|in", "statement|proof|out"],
    method: ["statement|method|in", "method|method|out"]
  };
  const root = typeof window !== "undefined" ? window : globalThis;
  const typeOf = (L) => (!L ? "concept" : L.m ? "method" : L.type === "theory" || L.placed ? "theory" : L.t ? "statement" : "concept");
  const pageTables = () => ({ kinds: ((root.AREA_GRAPH_BUILD && root.AREA_GRAPH_BUILD.KINDS) || []).filter((k) => k.key !== "msc"), relationKinds: root.RELATION_KINDS || {} });
  const edgeRow = (tables, kind) => (tables.kinds || []).find((k) => k.key === kind) || null;
  // A relation kind not already counted by the edge kinds.
  const relationOnly = (tables, kind) => !!(tables.relationKinds || {})[kind] && !edgeRow(tables, kind);
  const undirectedKind = (tables, kind) => { const K = edgeRow(tables, kind), R = (tables.relationKinds || {})[kind]; return K ? !!K.undirected || kind === "theory" : !!R && !R.directed; };
  function label(type, kind, dir, tables) {
    tables = tables || pageTables();
    if (relationOnly(tables, kind)) { const R = tables.relationKinds[kind]; return dir === "in" && R.directed ? R.in : R.out; }
    const K = edgeRow(tables, kind), pair = K ? K.pair : kind;
    if (type === "area" || type === "subarea") {
      const w = type === "area" ? "areas" : "subareas";
      const bandPair = kind === "analogy" ? "Subarea – Subarea, Theory – Theory" : pair;
      return `${bandPair}: ` + (undirectedKind(tables, kind) ? `${w} joined to it` : dir === "in" ? `${w} it builds on` : `${w} that use it`);
    }
    return LABELS[type + "|" + kind + "|" + dir] || LABELS["*|" + kind + "|" + dir] || `${pair} (${dir})`;
  }
  // the same target: object, direction, way of selecting an area, kind (as AREA_SELECTION.same)
  const dirOf = (t) => (t && t.dir === "out" ? "out" : "in");
  const recOf = (t) => (t && t.rec ? +t.proof || 0 : -1);
  const same = (a, b) => !!a && !!b && a.kind === b.kind && a.key === b.key && dirOf(a) === dirOf(b) && !!a.bands === !!b.bands && (a.via || null) === (b.via || null) && recOf(a) === recOf(b);
  function entries(target, ctx) {
    const tables = { kinds: ctx.kinds || [], relationKinds: ctx.relationKinds || {} };
    const type = target.kind === "node" ? ctx.typeOf(target.key) : target.kind;
    const counts = ctx.counts(target) || [], def = ctx.defaultKind(target);
    const base = { kind: target.kind, key: target.key };
    if (target.kind === "area") base.bands = true;
    const item = (kind, dir, n) => {
      const K = edgeRow(tables, kind), R = tables.relationKinds[kind];
      const t = Object.assign({}, base, { dir }, kind === def ? {} : { via: kind });
      // name and tip of the kind from the one table KINDS (todo B1121, decision 4 a)
      const tip = K ? `${K.name}\n${K.tip}` : R ? `${R.name}\n${R.help}` : kind;
      return { label: label(type, kind, dir, tables), n, kind, dir, colour: ctx.colour(kind), tip, target: t, checked: same(ctx.selected, t), isDefault: kind === def && dir === (undirectedKind(tables, kind) ? "in" : "out") };
    };
    const count = (kind, dir) => { const c = counts.find((x) => x.kind === kind && x.dir === dir); return c ? c.n : 0; };
    const edges = [], relations = [];
    tables.kinds.forEach((K) => {
      const items = target.kind === "node" && K.key === "analogy" ? relations : edges;
      ["in", "out"].forEach((dir) => { const n = count(K.key, dir); if (n > 0) items.push(item(K.key, dir, n)); });
    });
    // "Follow the premises recursively" (todo B680): below the immediate premises, also when the statement has none of its own
    // but its graph has; the target with via "proof-recursive" and without rec (not AREA_SELECTION.proofGraphTarget)
    const nr = target.kind === "node" && type === "statement" && ctx.recursive ? ctx.recursive(target.key) || 0 : 0;
    if (nr > 0) {
      const it = item("proof", "in", nr), t = { kind: "node", key: target.key, dir: "in", rec: true };
      const at = edges.findIndex((x) => x.kind === "proof" && x.dir === "in");
      t.via = "proof-recursive";
      delete t.rec;
      edges.splice(at < 0 ? edges.length : at + 1, 0, Object.assign(it, { label: LABELS["statement|proof|rec"], tip: "", target: t, checked: same(ctx.selected, t), isDefault: false, rec: true }));
    }
    if (target.kind === "node") (ctx.relationKeys || Object.keys(tables.relationKinds)).filter((k) => relationOnly(tables, k)).forEach((k) => ["out", "in"].forEach((dir) => { const n = count(k, dir); if (n > 0) relations.push(item(k, dir, n)); }));
    // the commands (Info card, Proof tree, Focus, Wikipedia) are out for now (user, 17 November 2026: "Commands erst einmal raus (-> Backlog)");
    // a dictionary of the object opens the card of the analogy (todo B486) and stands among the relations
    ((ctx.dictionaries && ctx.dictionaries(target)) || []).forEach((d) => relations.push({ label: `Dictionary: ${d.name}`, command: "analogy", target: { kind: "analogy", key: d.key } }));
    const sections = type === "statement" ? [
      ["What this statement uses", edges.filter((x) => x.dir === "in" && ["stmt", "proof", "method"].includes(x.kind))
        .sort((a, b) => ["stmt", "proof", "method"].indexOf(a.kind) - ["stmt", "proof", "method"].indexOf(b.kind))],
      ["Where this statement is used", edges.filter((x) => x.kind === "proof" && x.dir === "out")],
      ["Edges", edges.filter((x) => !(x.dir === "in" && ["stmt", "proof", "method"].includes(x.kind)) && !(x.kind === "proof" && x.dir === "out"))]
    ] : [["Edges", edges]];
    sections.push(["Relations", relations]);
    if (type === "statement" && ctx.proofActions) {
      sections.push(["Proofs", ctx.proofActions(target.key).flatMap((p) => [{ heading: p.name }, ...p.items])]);
    }
    // "Show info card" first in the menu of an area, subarea or group, with the hint "Double-click" (todo B1144); not in the menu
    // of a node, whose click opens its card (todo B1154; user, 11 December 2026: "SHOW INFO CARD für Knoten wieder rausnehmen");
    // "Open in new tab" of a node last (todo B996): the selection of the node in a new tab of the browser
    if (ctx.showCard && target.kind !== "node") sections.unshift(["", [{ label: "Show info card", shortcut: "Double-click", run: () => ctx.showCard(base) }]]);
    if (target.kind === "node" && ctx.newTab) sections.push(["", [{ label: "Open in new tab", run: () => ctx.newTab(target.key) }]]);
    return sections.filter(([, items]) => items.length).map(([section, items]) => ({ section, items }));
  }
  const API = { LABELS, MAX_PROOFS, typeOf, label, entries, same, edgeLabels: (kind) => (EDGE_LABELS[kind] || []).map((key) => LABELS[key]) };
  if (typeof window !== "undefined") window.AREA_MENU_RULES = API;
  if (typeof module !== "undefined") module.exports = API;
})();
