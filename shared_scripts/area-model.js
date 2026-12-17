// Data model of the nodes and edges of the page areas.html (todo B164, plan reports/2026-11-10 B164 Umbau area-zoom/plan.md,
// task 10; spec spec.md there, section 3): the filters (difficulty, lists, kinds, buttons of the groups), the edges of
// the contents of an area, the importance, data and shade of a node, the index of all entities and of the methods, the
// partners of a node, the proofs of a statement, the edges between subareas, the names and help texts of the kinds.
// Moved unchanged out of area-zoom.js.
//   State: caches only (CIDX, edgeCache, conceptMaps, ENT, USERS, METH, SUBE).
//   deps: api objects of the root (state, G, Z), from area-util.js hsl, inSel, from area-geometry.js areaOf, interior, isT,
//         viewOf.
//   api: the names returned at the end of create (diffPass, collectionIndex, listGroups, showNode, entitiesShown,
//        edgesOf, nodeData, nodeImportance, depthFill, depthStroke, entityIndex, lookup, keyOf, methodIndex, lookupAny, partnersOf, kindsAt,
//        passingProofs, statementShown, drawKindAt, subEdges, edgeColour, KIND_COLOUR, KIND_SHORT, KIND_HELP, KIND_ORDER, TZ and others the root reads).
//   Z.edges stays in the root (a getter on Z defined there).
// Loaded after area-geometry.js and before area-zoom.js, which creates it after the geometry.
(function () {
  "use strict";
  window.AREA_MODEL = { create(deps) {
    const { G, Z, areaOf, hsl, inSel, interior, isT, state, viewOf } = (window.AREA_DEPS || ((d) => d))(deps, "area-model.js");
    // a node passes the filter by difficulty (the chips ● of the toolbar, todo B697) when its level is chosen; a node without
    // a value always passes
    const diffPass = (d) => !d || inSel(Z.diff, String(d));
    // the collections (todo B156): COLLECTIONS of collections.js (by hand) and COLLECTION_DATA of collections-data.js
    // (tests/make-collections.js), whose field related adds the groups of related areas (todo B518.10). Built at the first
    // call and kept:
    //   items    id → collection, in the order of collections.js, then related
    //   members  id → set of keys: of a list COLLECTION_DATA.members[id] (or its own list of keys)
    //   of       key → ids of the collections that contain it; a theorem also gets the collections of its proofs
    //   folders  id → set of the folders of its members (for the previews)
    let CIDX = null;
    function collectionIndex() {
      if (CIDX) return CIDX;
      const C = window.COLLECTIONS || { items: [] }, D = window.COLLECTION_DATA || { members: {} };
      const folderOfPrefix = new Map(window.AREA_DATA.get().areas().map((a) => [a.prefix, a.folder]));
      // proofTheorems: per collection the theorems (t|…) of which it has proofs as members (task K7, passingProofs)
      // letters: per collection the first letters of its keys, a proof p|… counting as t (todo B373)
      const items = new Map(), members = new Map(), of = new Map(), folders = new Map(), proofTheorems = new Map(), letters = new Map();
      const add = (k, id) => { if (!of.has(k)) of.set(k, []); if (!of.get(k).includes(id)) of.get(k).push(id); };
      (C.items || []).concat(D.related || []).forEach((it) => {
        items.set(it.id, it);
        let m = [];
        if (it.kind === "list") m = it.members === "data" ? (D.members && D.members[it.id]) || [] : it.members || [];
        const set = new Set(m), fs = new Set(), pt = new Set();
        members.set(it.id, set);
        letters.set(it.id, new Set([...set].map((k) => (k[0] === "p" ? "t" : k[0]))));
        proofTheorems.set(it.id, pt);
        set.forEach((k) => {
          add(k, it.id);
          // a proof p|pre:theorem/slug counts for its theorem t|pre:theorem
          if (k[0] === "p") { add("t|" + k.slice(2).split("/")[0], it.id); pt.add("t|" + k.slice(2).split("/")[0]); }
          const f = folderOfPrefix.get(k.slice(2).split(":")[0]);
          if (f) fs.add(f);
        });
        folders.set(it.id, fs);
      });
      CIDX = { items, members, of, folders, proofTheorems, letters };
      return CIDX;
    }
    // the groups of state.show a list has members of (todo B397), in the order of the buttons: c concepts, a theorem t|…
    // statements or conjectures by its kind, a proof p|… statements, m methods, y theories (the placed types of AREA_DATA.TYPES)
    function listGroups(id) {
      const out = new Set();
      (collectionIndex().members.get(id) || new Set()).forEach((k) => {
        if (k[0] === "c") out.add("concepts");
        else if (k[0] === "p") out.add("statements");
        else if (k[0] === "t") { const L = lookup(k); out.add(showKey("theorems", L && L.e.kind)); }
        else { const T = Object.values(window.AREA_DATA.TYPES).find((x) => x.placed && x.letter === k[0]); if (T) out.add(T.group); }
      });
      return window.AREA_SHOW_RULES.ENTITY_GROUPS.filter((g) => out.has(g));
    }
    // ------------------------------------------------------------ contents of the area
    const edgeCache = new Map();
    // edges of the nodes inside: between two of them (inside) and to the areas of other nodes (outside: unit -> list)
    // Only the kinds of edges shown on the map (todo B107, user, 5 November 2026): an edge to another area counts only if
    // its kind is chosen under "Edges used in" of the map; neighbours without such an edge get no circle on the ring.
    // The minimum number "at least n edges" of the map does not count inside an area (user, 6 November 2026), so every
    // area with at least one edge of the kinds chosen gets a circle.
    // Since todo B152 (one kind of edges at a time, also inside) every kind counts here; Z.edges chooses when drawing.
    // The kinds of edges between the nodes of the inside of an area (KINDS of area-graph-build.js, todo B295, K4): both ends a
    // concept or a statement; in the view of the concepts only those between concepts, in the view of the theorems only those
    // between statements
    const GROUP_OF_END = { objekt: "concepts", theorem: "theorems", conjecture: "theorems" /* the kind conditional, todo B610.4 */ };
    // the kinds of edges with an end that is no node of the inside of an area (a method, a theory): "method", "theory"
    const PLACED_KINDS = (G.KINDS || []).filter((k) => k.inside && !k.ends.every((e) => GROUP_OF_END[e])).map((k) => k.key);
    // an undirected kind (the analogies, todo B377.7) joins two concepts as well as two statements: a kind of every view
    const insideKinds = (inner) => (G.KINDS || []).filter((k) => k.inside && k.ends.every((e) => GROUP_OF_END[e] && (inner === "both" || k.undirected || GROUP_OF_END[e] === inner)));
    function mapSingles() {
      const set = new Set();
      G.edges.areas.forEach((e) => {
        const n = e.singles.length - e.alt;
        if (e.kind !== "msc" && n > 0) e.singles.forEach((s) => set.add(s));
      });
      return set;
    }
    // the edges between entities drawn on the map: entityIndex, the premise edges the immediate premises of the standard proofs
    // (AREA_DATA.proofUses with immediate, todo B678.3; a kind switched on as the click; the facet "Edges from statement to
    // statement" of todo B540.8 is removed)
    const drawnEdges = () => entityIndex().edges;
    function edgesOf(folder, inner) {
      const key = folder + "|" + inner;
      if (edgeCache.has(key)) return edgeCache.get(key);
      const onMap = mapSingles();
      const I = interior(folder, inner), f = G.folders.find((x) => x.folder === folder);
      // a node by kind and prefixed id (a concept and a theorem may have the same id)
      const keyN = (id) => { const t = isT(id), raw = t ? id.slice(2) : id; return (t ? "t|" : "c|") + (window.AREA_DATA.hasPrefix(raw) ? raw : f.prefix + ":" + raw); };
      const idx = new Map(I.nodes.map((n, i) => [keyN(n[0]), i]));
      const kinds = insideKinds(inner).map((k) => k.key), keyOf = (it) => it.type + "|" + it.f.prefix + ":" + it.id;
      const inside = [], outside = new Map(), seen = new Set();
      // kind of an edge as the radio buttons name it: def, proof, statement
      const kindOf = (s) => (s.kind === "stmt" ? "statement" : s.kind);
      G.singles.forEach((s) => {
        if (!kinds.includes(s.kind) || s.alt) return;
        const a = idx.get(keyOf(s.from)), b = idx.get(keyOf(s.to));
        if (a != null && b != null) {
          const k = a + ">" + b + (s.kind === "analogy" ? "|analogy" : "");
          if (a !== b && !seen.has(k)) { seen.add(k); inside.push([a, b, kindOf(s)]); }
          return;
        }
        const i = a != null ? a : b;
        if (i == null) return;
        const other = a != null ? s.to : s.from, ou = other.au;
        if (!ou || ou.gray || !ou.folder || ou.folder.folder === folder || !onMap.has(s)) return;
        if (!outside.has(ou)) outside.set(ou, []);
        outside.get(ou).push({ node: i, other, out: a != null, kind: kindOf(s) });
      });
      if (kinds.includes("analogy")) window.AREA_DATA.get().analogyEdges(true).forEach(([left, right]) => {
        const a = idx.get(left), b = idx.get(right);
        if (a == null || b == null || seen.has(a + ">" + b + "|analogy") || seen.has(b + ">" + a + "|analogy")) return;
        inside.push([a, b, "analogy"]);
      });
      // the methods (todo B152) and the theories (todo B314) are no nodes of the inside: the single edges of their kinds
      // (PLACED_KINDS) between this area and another, both directions, count only for the bands to the neighbours
      // (placeOutsideMap): placed, kind → neighbour → number
      const placed = new Map(PLACED_KINDS.map((k) => [k, new Map()])), me = G.units.areas.get(f.prefix);
      G.edges.areas.forEach((e) => {
        const m = placed.get(e.kind);
        if (!m || (e.from !== me && e.to !== me)) return;
        const ou = e.from === me ? e.to : e.from;
        if (!ou || ou.gray || !ou.folder || ou === me) return;
        m.set(ou, (m.get(ou) || 0) + e.singles.length);
      });
      const res = { inside, outside, placed };
      edgeCache.set(key, res);
      return res;
    }
    // the colours of the logical depth (the legend of the depth, area-legend.js): the colour rule of node-draw.js (todo B204)
    const depthFill = (base, d, maxD) => window.NODE_DRAW.paint({ kind: "objekt", base, t: null, depth: d, maxDepth: maxD }).fill;
    const depthStroke = (base, d, maxD) => window.NODE_DRAW.paint({ kind: "objekt", base, t: null, depth: d, maxDepth: maxD }).rim;
    // shade by complexity (user, 9 November 2026: "Es bleibt dabei: Verständlichere Knoten sind hell, komplexere dunkel";
    // the legend of the logical depth is gone): t = (difficulty − 1) / 4 from NODE_SHAPES.difficulty (a theorem its
    // easiest proof, a conjecture its expected proof, a concept its definition); without a value the logical depth as before
    const cxT = (folder, id) => { const D = window.NODE_SHAPES.difficulty(nodeData(folder, id, TZ && TZ.data())); return D ? (D.d - 1) / 4 : null; };
    // wording as on the map (user, 5 November 2026): "used in definitions", "used in statements", "used in proofs"
    const EDGE_KINDS = Object.fromEntries(["concepts", "theorems", "both"].map((v) => [v, insideKinds(v).map((k) => [k.inside, k.short])]));
    // the names of the kinds of concepts and theorems in the menus (plural), from the one table of the kinds of nodes
    // (NODE_SHAPES.KINDS, todo B295, E4); the derived rows (field of, todo B371.7) are no kinds of the data and no values of
    // the menus
    const NK = window.NODE_SHAPES.KINDS, DATA_KINDS = Object.keys(NK).filter((k) => !NK[k].of && (NK[k].entity === "concept" || NK[k].entity === "theorem"));
    const KIND_NAMES = Object.fromEntries(DATA_KINDS.map((k) => [k, NK[k].many]));
    // the kinds of nodes of the current view with their numbers, most frequent first
    function nodeKinds() {
      const V = Z.folder && viewOf(Z.folder, Z.inner);
      if (!V) return [];
      const count = new Map();
      V.nodes.forEach((n) => count.set(n.kind, (count.get(n.kind) || 0) + 1));
      return [...count.keys()].sort((x, y) => count.get(y) - count.get(x) || (x < y ? -1 : 1)).map((k) => [k, KIND_NAMES[k] || k, count.get(k)]);
    }
    // Part of every transition that changes the area in focus, the groups of the inside or the kinds chosen (focusOn and
    // setInner of area-focus.js, setChoice and fromAddress of area-zoom.js), not of a drawing function (todo B341, finding R5 of
    // the review B295; R2). Without an area in focus there are no kinds to compare with; the choice stays. The rule is
    // AREA_TOOLBAR_RULES.normKinds (todo B333): a kind not present gives "all", statements always pass.
    function checkChoice() {
      if (!Z.folder) return;
      Z.kinds = window.AREA_TOOLBAR_RULES.normKinds(Z.kinds, nodeKinds(), window.NODE_SHAPES.isTheoremKind);
    }
    // The buttons "Show theorems", "Show concepts", "Show edges" (step S1, user, 7 November 2026; state.show of
    // area-graph.js, address &show=): the chips choose what is shown, the buttons whether it is shown. A button counts only
    // while a chip of its group is chosen (else it is greyed). The test switch "Show all nodes" shows the nodes chosen on
    // the map without the buttons.
    const groupChosen = (grp) => Z.kinds !== "none" && (Z.inner === grp || Z.inner === "both");
    // since 9 November 2026 (todo B148) one button per group: concepts, statements (theorems without conjectures) and
    // conjectures; a node is shown when the button of its group is on (state.show) and its data are chosen
    const showKey = (grp, kind) => (grp === "concepts" ? "concepts" : kind === "claimed" || kind === "open-then" ? "conjectures" : NK[kind] && NK[kind].entity === "theorem" ? NK[kind].group : "statements");
    // "Show all nodes" shows only the kinds whose buttons are on (user, 16 November 2026: "Show all nodes soll nur die Knoten vom
    // ausgewählten Typ anzeigen")
    const showNode = (grp, kind) => groupChosen(grp) && state.show.has(showKey(grp, kind));
    const showGrp = (grp) => (grp === "concepts" ? showNode("concepts") : showNode("theorems", "theorem") || showNode("theorems", "conjecture") || showNode("theorems", "proof-graph"));
    const entitiesShown = () => showGrp("concepts") || showGrp("theorems");
    // any group of entities shown, the methods and theories too (the placed types of AREA_DATA.TYPES): then the edges belong
    // to the entities and there are no bands of areas and subareas (todo B184, rule 4)
    const PLACED_GROUPS = Object.values(window.AREA_DATA.TYPES).filter((T) => T.placed).map((T) => T.group);
    const placedShown = () => PLACED_GROUPS.some((g) => state.show.has(g));
    const entityGroupsShown = () => entitiesShown() || placedShown();
    // the bands of the areas and subareas: only while no entities are shown and the points of the areas or the subareas are
    // on (todo B184, rules 4 and 5); one predicate for the map (area-graph-bands.js), the subareas (area-map-nodes.js) and the
    // area in focus (area-interior.js); in focus the subareas are always shown, so their bands do not need the button Areas,
    // which entering an area switches off (todo B226)
    const areaBandsAllowed = () => !entityGroupsShown() && (window.AREA_SHOW_RULES.areaPointsShown(state) || state.show.has("subareas") || !!Z.folder);
    // exactly one kind of edges is always chosen (todo B175): whether it is switched on (todo B985) alone decides
    const edgesOn = () => state.show.has("edges");
    // Importance of the nodes inside (todo B120 and B121, user, 6 November 2026): theorems and concepts by their field
    // importance (1 … 5, read from the data at run time, so that the stored layouts need not be computed again). Only a
    // node without the field gets a level from its degree, mapped by rank onto the same scale with the distribution of the
    // theorems (21, 50, 23, 4.6, 0.9 %); equal degrees get the same level (their mean rank)
    const IMP_FACTOR = [0.7, 1, 1.4, 2, 2.8], IMP_CUM = [0.21, 0.71, 0.94, 0.986, 1];
    // a concept by its id with the prefix of its home folder, or by its own id in the area folder (todo B341, finding R11 of
    // the review B295: until then an id without a prefix was looked up in the area in focus, Z.folder, whatever area the caller
    // meant)
    function conceptOf(id, folder) {
      const m = /^([a-z]+):(.+)$/.exec(id), D = window.AREA_DATA.get();
      const a = m ? D.areaOfPrefix(m[1]) : D.areaOfFolder(folder);
      if (!a) return null;
      return D.conceptById(a, m ? m[2] : id) || null;
    }
    // the importance of a node of a folder (as importanceLevels inside the area; without the field: level 2)
    function nodeImportance(folder, id, D0) {
      const a = areaOf(folder);
      if (isT(id)) { const t = D0 && D0.get(D0.resolve(id.slice(2), folder)); return t && t.importance >= 1 && t.importance <= 5 ? t.importance : 2; }
      const c = conceptOf(window.AREA_DATA.hasPrefix(id) ? id : (a ? a.prefix : "") + ":" + id);
      return c && c.importance >= 1 && c.importance <= 5 ? c.importance : 2;
    }
    // the data of a node for the tooltip and the click
    function nodeData(folder, id, D0) {
      const a = areaOf(folder);
      if (isT(id)) return D0 && D0.get(D0.resolve(id.slice(2), folder));
      return conceptOf(window.AREA_DATA.hasPrefix(id) ? id : (a ? a.prefix : "") + ":" + id);
    }
    // the partners of each node for the placement of the nodes (todo B241): with kinds of edges switched on between entities
    // chosen, key → set of the keys joined to it by an edge of one of these kinds (both directions, entityIndex); else null.
    // NODE_ROOM.placeNodes gives room first to the nodes with a partner among its candidates (map, focus, side by side alike).
    // Several kinds at once (todo B1392, decision 3 a): the union of the kinds; roomKey names them for the memo of the room.
    const LINKS = new Map();
    const isRoomKind = (k) => insideKinds("both").some((x) => x.key === k);
    function linksOfKind(k) {
      if (LINKS.has(k)) return LINKS.get(k);
      let m = null;
      const add = (a, b) => { if (!m.has(a)) m.set(a, new Set()); m.get(a).add(b); };
      if (isRoomKind(k)) {
        m = new Map();
        // the analogies too (todo B377.7: kind "analogy", AREA_DATA.analogyEdges)
        const edges = k === "analogy" ? DATA.analogyEdges(true) : entityIndex().edges;
        edges.forEach((e) => { if (e[2] === k && e[0] !== e[1]) { add(e[0], e[1]); add(e[1], e[0]); } });
      } else if (k === "method" || k === "theory") {
        m = new Map();
        if (k === "method") methodIndex().usedIn.forEach((users, mk) => users.forEach((t) => { add(mk, t); add(t, mk); }));
        else DATA.theoryIndex().edges.forEach((e) => { add(e[0], e[1]); add(e[1], e[0]); });
      }
      LINKS.set(k, m);
      return m;
    }
    const UNIONS = new Map();
    function unionOf(kinds) {
      const ms = kinds.map(linksOfKind).filter(Boolean);
      if (!ms.length) return null;
      if (ms.length === 1) return ms[0];
      const id = kinds.join(",");
      if (UNIONS.has(id)) return UNIONS.get(id);
      const m = new Map();
      ms.forEach((x) => x.forEach((set, a) => { if (!m.has(a)) m.set(a, new Set()); set.forEach((b) => m.get(a).add(b)); }));
      UNIONS.set(id, m);
      return m;
    }
    const roomKinds = () => [...state.kinds].filter(isRoomKind);
    function roomLinks() {
      if (!edgesOn()) return null;
      return unionOf(roomKinds());
    }
    const roomKey = () => "kind:" + roomKinds().join(",");
    // importance and ease (6 − difficulty) of a node by its key, for the upper bound of a kind switched on (todo B630)
    const rankOfKey = (k) => { const L = DATA.lookupAny(k), e = L && (L.e || L.m), D = e && window.NODE_SHAPES.difficulty(e); return e ? { imp: e.importance || 0, ease: D ? 6 - D.d : 0 } : null; };
    // "Show all edges" (todo B1056; user, 8 December 2026: "es sollen auch alle z.Zt. nicht sichtbaren Knoten eingeblendet
    // werden, zwischen denen Kanten bestehen"): with a kind switched on and the switch on (Z.allEdges), every candidate of
    // placeNodes (node-draw.js) that is an end of an edge drawn of the kind shows, also without room. units: the candidates
    // of one decision (map, focus, areas side by side), after buttons, filters and lists; the edges of the kind between two of
    // them, at most EDGE_CAP with the most important ends (capEdges of area-graph-build.js, as drawn). Returns the Set of the
    // keys of their ends, or null.
    // the partners by every kind switched on, those of methods and theories included
    const kindLinks = () => unionOf([...state.kinds]);
    // a method or theory shown on the map: an extra unit, placed after the candidates and always drawn while its group is on
    const placedOn = (b) => { const t = DATA.typeOfKey(b), T = t && window.AREA_DATA.TYPES[t]; return !!T && !!T.placed && state.show.has(T.group); };
    function shownEnds(units) {
      if (!Z.allEdges || !edgesOn()) return null;
      const L = kindLinks();
      if (!L) return null;
      const keys = new Set(units.filter((u) => u.key != null && !u.hx && u.linkable !== false).map((u) => u.key)), pairs = [];
      // an edge to a method or theory shown counts too: the units are the concepts and statements of one decision, the methods
      // and theories come later as extras (todo B1392, S597: with the kind of theories only 18 of the 37 partners of the
      // Langlands program in Arithmetic geometry and Lie theory were drawn)
      keys.forEach((a) => (L.get(a) || []).forEach((b) => { if ((a < b && keys.has(b)) || (!keys.has(b) && placedOn(b))) pairs.push([a, b]); }));
      const out = new Set();
      window.AREA_GRAPH_BUILD.capEdges(pairs, (p) => p, rankOfKey).forEach(([a, b]) => { out.add(a); out.add(b); });
      return out;
    }
    // "Hide orphans" before the room (todo B1391, S595; user, 17 December 2026: "B1391 go, wie empfohlen"): a node the box
    // would hide afterwards takes no room, so no name gives way to a node that is not seen. While the box acts (orphansActive),
    // linkedKeys(units) gives the Set of the keys of the candidates with a partner of the kind switched on (kindLinks) among the
    // candidates or among the methods and theories shown (their group switched on), and the node selected; null while it does
    // not act. AREA_MAP_ROOM.decide calls it with all candidates of one decision (map, focus, areas side by side together).
    function linkedKeys(units) {
      if (!window.AREA_SHOW_RULES.orphansActive(state)) return null;
      const L = kindLinks();
      if (!L) return null;
      const keys = new Set(units.filter((u) => u.key != null && u.linkable !== false).map((u) => u.key)), out = new Set();
      keys.forEach((a) => { for (const b of L.get(a) || []) if (b !== a && (keys.has(b) || placedOn(b))) { out.add(a); break; } });
      const t = state.selection;
      if (t && t.kind === "node") out.add(t.key);
      return out;
    }
    // every edge in the colour of its chip (user, 7 November 2026: "Pfeil ist grün, nicht blau"): one source for lines and
    // arrow heads; the kinds inside an area are called def, statement, proof
    const edgeColour = (k) => KIND_COLOUR(k === "statement" ? "stmt" : k);
    // a kind of relation (RELATION_KINDS of relation-kinds.js, todo B377.7) has the colour of that table
    const KIND_COLOUR = (k) => { const x = (G.KINDS || []).find((q) => q.key === k), R = window.RELATION_KINDS && window.RELATION_KINDS[k]; return x ? x.color : R ? R.colour : "#555"; };
    // the data behind one interface (area-data.js, todo B295): the entity of a key and the edges between entities
    const DATA = window.AREA_DATA.get();
    const { entityIndex, lookup, keyOf, usersOf, methodIndex, isMethodKey, isPlacedKey, proofsUsing, lookupAny, subEdges } = DATA;
    // The central nodes of the list chosen in Explore (field central of collections.js, todo B610.8; user, 25 November 2026:
    // "Explore für Pi und RH: für den zentralen Knoten die Kanten zu den anderen automatisch zeigen, also von Pi zu den Sätzen
    // über Pi und von RH zu den bedingt bewiesenen Sätzen"): centralOf() the set of their keys, or null without such a list.
    // centralEdges() the edges [used, user, kind] between a central node and another member of the list, each once: the edges
    // of entityIndex of every kind with these two ends, and kind "proof" from a central statement to every member with a proof
    // whose premises name it (usersOf over all proofs, PROOF_USES.of, the one list of premises: a conditional proof is never
    // the standard proof of a theorem). One rule for the edges drawn (area-map-nodes.js) and for the tests
    const CENTRAL = new Map();
    function centralOf() {
      const id = Z.facets && Z.facets.lists, it = id ? collectionIndex().items.get(id) : null;
      return it && Array.isArray(it.central) && it.central.length ? new Set(it.central) : null;
    }
    function centralEdges() {
      const id = Z.facets && Z.facets.lists, C = centralOf();
      if (!C) return null;
      if (CENTRAL.has(id)) return CENTRAL.get(id);
      const M = collectionIndex().members.get(id) || new Set(), seen = new Set(), out = [];
      const put = (a, b, kind) => { const k = a + ">" + b + ">" + kind; if (a !== b && M.has(a) && M.has(b) && (C.has(a) || C.has(b)) && !seen.has(k)) { seen.add(k); out.push([a, b, kind]); } };
      entityIndex().edges.forEach((e) => put(e[0], e[1], e[2]));
      C.forEach((c) => { if (c[0] === "t") usersOf(c).forEach((u) => put(c, u, "proof")); });
      CENTRAL.set(id, out);
      return out;
    }
    // The kind drawn for the key of a node (todo B295, E1; one rule for the neighbourhood, the card and the tooltips): "method"
    // for a method, else the kind of its data; a node without data or without a kind counts as a theorem ("t|…") or a class of
    // objects. L: the result of lookupAny(key), if the caller has it. The kind of the data becomes the derived kind of its facts
    // (a theorem with a claimed proof, a program by its state; AREA_DATA.drawKindOf, todo B371.7).
    // drawKindAt: the same at the year of the timeline (Z.facets.until): a theorem that was a conjecture then is drawn as an
    // empty circle (row "open-then" of NODE_KINDS; todo B470); with Z.facets.proved "lean" a Lean-checked proof counts as
    // proved (todo B610.11)
    // with the group Proofs on (todo B1221) a statement of the group Statements that has a proof graph (AREA_INFOCARD_PROOF.bestGraph)
    // is drawn as the sign of that graph (kind proof-graph of NODE_KINDS) and is shown by the button Proofs (showKey)
    const drawKindAt = (e, kind) => {
      const dk = window.AREA_DATA.drawKindOf(e, kind, Z.facets && Z.facets.until, !!Z.facets && Z.facets.proved === "lean");
      return state.show.has("proofs") && proofGraphOf(e, dk) ? "proof-graph" : dk;
    };
    const proofGraphOf = (e, dk) => {
      const K = NK[dk], IP = window.AREA_INFOCARD_PROOF, AD = window.AREA_DATA.get();
      if (!(K && K.entity === "theorem" && showKey("theorems", dk) === "statements" && IP && AD.keyOfEntity)) return null;
      const key = AD.keyOfEntity(e);
      return key ? IP.bestGraph(key) : null;
    };
    const kindOfKey = (key, L = lookupAny(key)) => (L && L.m ? "method" : L && L.e.kind ? drawKindAt(L.e, L.e.kind) : /^t\|/.test(key || "") ? "theorem" : "objekt");
    // the kinds of edges with an arrow head between two nodes (the neighbourhood, area-pin.js): only where the direction is
    // not told by the kinds of the two nodes, that is between two concepts and between two statements (user, 14 November 2026:
    // "kein Pfeilspitzen wo es nicht nötig ist"); an undirected kind (the analogies, todo B377.7) never has one
    const ARROW_KINDS = (G.KINDS || []).filter((k) => k.inside && k.ends[0] === k.ends[1] && !k.undirected).map((k) => k.key);
    // a method has no "in": its neighbourhood is always the statements using it
    const dirFor = (key, dir) => (isMethodKey(key) ? "out" : dir);
    // the arrows between methods and statements: chip chosen and the methods shown (button Methods)
    const methodEdgesOn = () => state.kinds.has("method") && state.show.has("methods");
    // the partners of a node with the kind of each edge (colour of its chip): [key, kind, towards]. towards "in": the arrow
    // head points at the node key, "out": at the partner, undefined: as dir (the kinds of ARROW_KINDS) or no arrow head (todo
    // B377.7, plan task 7). It is set for a directed relation between two nodes of the same type (two statements: the
    // generalization points at the special case, a partial result, refutation or theorem needed to formulate at the
    // conjecture) and for partOf and uses between two theories (theoryArrow: at the whole, at the theory building on the other).
    // The relations and analogies (RELATION_KINDS with page: true and without menuOnly) come in both directions; the first entry
    // of a partner holds, between two relations the kind first in RELATION_KINDS.
    // allPartners: the partners of every kind, before the choice of the kind (partnersOf). o.via: a kind chosen in
    // the context menu (todo B487, P1): a relation with menuOnly too, a directed relation only on the side of dir ("out": the
    // node is from). The methods and theories are partners also while their buttons are off: the kind chosen draws its lines
    // as the context menu counts them (todo B681.4, finding K2 of reports/B681 2026-11-24 Kanten auf der Karte/
    // bestandsaufnahme.md; the partners without a place show as copies)
    function allPartners(key, dir, L, o = {}) {
      let list;
      if (L.m) list = (methodIndex().usedIn.get(key) || []).map((k) => [k, "method"]);
      // a theory (todo B314, stage 2): its edges have no direction, added below
      else if (L.placed) list = [];
      else if (L.t) {
        // the immediate premises of the standard proof and the statements whose standard proof uses it immediately
        // (AREA_DATA.proofUses with immediate, todo B678.3; at a node only the standard proof, decision B681.2)
        list = dir === "out" ? usersOf(key, true).map((k) => [k, "proof"]) : ((DATA.proofUses(key, 0, true) || {}).keys || []).map((k) => [k, "proof"]);
        if (dir !== "out") list = list.concat((methodIndex().ofStatement.get(key) || []).map((k) => [k, "method"]));
        // the concepts of its statement (kind concept → statement), so that this kind shows at a statement as well
        if (dir !== "out") list = list.concat((L.e.concepts || []).map((id) => [keyOf(false, L.pre, id), "stmt"]));
      }
      else if (dir === "out") list = (entityIndex().outOf.get(key) || []).map((e) => [e[1], e[2]]);
      else list = [].concat(L.e.uses || [], L.e.isA || []).map((id) => [keyOf(false, L.pre, id), "def"]);
      // the edges at theories, without a direction
      const D = window.AREA_DATA.get(), RK = window.RELATION_KINDS || {};
      list = list.concat(D.theoryIndex().partners(key).map((k) => { const t = D.theoryArrow(key, k); return t ? [k, "theory", t] : [k, "theory"]; }));
      // an analogy only when the page shows it as an edge (AREA_DATA.analogyShown: between two theories; todo B566)
      const relOn = (x) => { const K = RK[x.kind]; return !!K && K.page && (!K.menuOnly || o.via === x.kind) && !(o.via === x.kind && x.side && (x.side === "from") !== (dir === "out")) && (x.kind !== "analogy" || D.analogyShown(key, x.partner)); };
      // a theory or program (todo B1352; decisions 1 a, 2 a, 3 b of todo B1350): every stored relation with another theory, of
      // every kind and without the context menu, as a line of the kind "theory" like uses and partOf (all lines alike, the kind
      // in the tooltip, THEORY_RELATIVES.between); then the second stage (THEORY_RELATIVES.second): the theories reached along
      // uses and their central statements, each joined to its theory (fourth field) with a lighter line (sixth field)
      const TR = window.THEORY_RELATIVES, theory = L.placed && L.type === "theory" && TR && (!o.via || o.via === "theory");
      const rels = D.relationIndex().of(key);
      if (theory) {
        const tt = rels.filter((x) => /^y\|/.test(x.partner)).map((x) => [x.partner, "theory", x.side ? (x.side === "from" ? "out" : "in") : undefined]);
        list = list.concat(tt, TR.second(D, key, list.map((p) => p[0]).concat(tt.map((p) => p[0]))).map(([k, to]) => [k, "theory", /^y\|/.test(k) ? "in" : undefined, [to], "theory", true]));
      }
      return list.concat(rels.filter((x) => relOn(x) && !(theory && /^y\|/.test(x.partner))).map((x) => (x.side && x.partner[0] === key[0] ? [x.partner, x.kind, x.side === "from" ? "out" : "in"] : [x.partner, x.kind])));
    }
    // "Proof graph on the map" of the context menu and "On the map" of the switch "Proof graph:" of the card (todo B680, B680.1,
    // B977; user, 25 November 2026: "Es sollen alle Knoten ‚Used by the proof‘ angezeigt werden 2. durch natürliche Kanten
    // verbunden"):
    // the nodes of "► Used by the proof" of proof j with the edges the map draws between them and the theorem
    // (AREA_DATA.proofOnMap, the one rule), as [key, kind, undefined, users] with kind "proof" or "method"
    // rec of a selection or of partnersOf: true (the standard proof) or { proof: j }; -1 without
    const recProof = (rec) => (!rec ? -1 : typeof rec === "object" ? +rec.proof || 0 : 0);
    // the proof graph after A unfolds the premises in other areas (todo B1227): until their reconstructions are loaded the graph
    // is not complete; they are loaded and the event "area-proofs-loaded" lets the neighbourhood draw again (area-pin.js)
    function recursivePartners(key, j) {
      const pending = new Set(), P = DATA.proofOnMap(key, j, { pending }), PL = window.AREA_PROOF_LOAD;
      if (pending.size && PL) Promise.all([...pending].map((a) => PL.ensure(a))).then(() => window.dispatchEvent(new CustomEvent("area-proofs-loaded", { detail: { folder: [...pending][0].folder } })), () => {});
      return P ? P.partners.map(([k, kind, users]) => [k, kind, undefined, users]) : [];
    }
    // Without a kind of edges switched on in the panel "Relations" (todo B985) and without via or rec, a statement or concept
    // shows its edges by meaning (todo B1007; SELECTION_EDGES.choose of selection-edges.js, the one rule shared with
    // tests/count-selection-edges.js): "Rests on", "Used by" and its relations, each list with an upper bound; the list carries
    // the groups of the line "Edges" in its field groups (area-pin.js, area-node-count.js). A method or theory then shows all
    // its partners (allPartners). With a kind switched on, only the kind of edges chosen (user, 16 November 2026: "Ich wollte
    // NICHT: das onmouseover und onclick alle Kanten angezeigt werden … Es sollen nur die ausgewählten Kanten angezeigt werden"),
    // without a fallback kind when the node has none of it (the fallback of todo B483 is removed; user, 18 November 2026:
    // "Alternativ-Kantentyp und Hinweis im Tooltip -> Wieder weg", todo B523); with via (a kind of edges or of relations chosen
    // in the context menu, todo B487, P1) exactly that kind
    // while the timeline filters (todo B470) only the partners known by its year; the other facets do not act here
    // rec: "Proof graph on the map" (recursivePartners, todo B680, B680.1; true the standard proof, { proof: j } proof j;
    // direction "in" at a statement; its partners keep their kinds proof and method, whatever kind is chosen)
    // kept per key; the key steps need the reconstructions of the area of a statement, which the page loads only when needed
    // (area-proof-load.js): until they are there the result is not kept, they are loaded, and the event "area-proofs-loaded"
    // lets the neighbourhood draw again (area-pin.js)
    const CHOSEN = new Map();
    function chosenOf(key) {
      if (CHOSEN.has(key)) return CHOSEN.get(key);
      const L = lookupAny(key), a = L && L.t ? L.a : null, IX = window.AREA_PROOF_INDEX, PL = window.AREA_PROOF_LOAD;
      const rec = a ? (DATA.proofUses(key, 0, true) || {}).rec : null;
      const waiting = a && PL && IX && Object.prototype.hasOwnProperty.call(IX, a.proofVariants) && !window[a.proofVariants] && (rec === "B" || rec === "BP");
      const C = window.SELECTION_EDGES.choose(key, { AD: DATA, RK: window.RELATION_KINDS || {}, recon: window.PROOF_TREE_RECON });
      if (!waiting) { CHOSEN.set(key, C); return C; }
      PL.ensure(a).then(() => { CHOSEN.delete(key); window.dispatchEvent(new CustomEvent("area-proofs-loaded", { detail: { folder: a.folder } })); }, () => {});
      return C;
    }
    function partnersOf(key, dir, via, rec) {
      const L = lookupAny(key), K = L && { kind: via || [...state.kinds][0] };
      if (!K) return [];
      let list, chosen = null;
      // an older address with via=proof-recursive ("Follow the premises recursively", removed with todo B1227): the proof graph
      // of the standard proof on the map, which since then unfolds the premises after A in the same way
      if (L.t && via === "proof-recursive") list = recursivePartners(key, 0);
      else if (rec && dir !== "out" && L.t) list = recursivePartners(key, recProof(rec));
      else if (!via && !edgesOn()) {
        chosen = chosenOf(key); list = chosen ? chosen.partners : allPartners(key, dir, L);
        // a theory or program: the line "Edges" by meaning (THEORY_RELATIVES.lineGroups; todo B1378, S589)
        if (!chosen && L.placed && L.type === "theory" && window.THEORY_RELATIVES) { list = list.map((p) => p.slice()); chosen = window.THEORY_RELATIVES.lineGroups(DATA, key, list); }
      }
      else list = allPartners(key, dir, L, via ? { via } : {}).filter(([, kind]) => kind === K.kind);
      const seen = new Set(), until = Z.facets && Z.facets.until, TLR = window.AREA_TIMELINE_RULES;
      const from = Z.facets && Z.facets.from;
      const known = (k) => (!TLR.filters(until) && !TLR.fromFilters(from, until)) || TLR.inInterval(facetNode(k) || {}, from, until);
      const out = list.filter(([k]) => k !== key && !seen.has(k) && seen.add(k) && known(k));
      if (chosen) out.groups = chosen;
      return out;
    }
    // The entries of the context menu of a node (todo B487, P3): every kind of edges inside an area and every kind of relation
    // shown on the page, per direction with its number of partners (as partnersOf with via would draw them); the undirected kinds
    // (theory, analogy, equivalence) only with dir "in", a method only "out" (dirFor). [{ kind, dir, n }] with n > 0.
    function kindsAt(key) {
      const L = lookupAny(key);
      if (!L) return [];
      const RK = window.RELATION_KINDS || {}, undirected = new Set((G.KINDS || []).filter((k) => k.undirected || k.key === "theory").map((k) => k.key));
      Object.keys(RK).forEach((k) => { if (!RK[k].directed) undirected.add(k); });
      const kinds = (G.KINDS || []).filter((k) => k.inside).map((k) => k.key).concat(Object.keys(RK).filter((k) => RK[k].page && !(G.KINDS || []).some((q) => q.key === k)));
      const out = [];
      kinds.forEach((kind) => [...new Set(["in", "out"].map((d) => (undirected.has(kind) ? "in" : dirFor(key, d))))].forEach((dir) => {
        const n = partnersOf(key, dir, kind).length;
        if (n > 0) out.push({ kind, dir, n });
      }));
      return out;
    }
    // whether the node of a key passes the facets of the panel "Filters" (todo B334; the rule is AREA_FILTERS.passes): the
    // number of proofs of a statement, the year, the kind of a method or theory, and by how many others it is used (a concept
    // in definitions and statements, a statement as a premise, a method in proofs)
    // the one place where a node gets the fields its facets read; a new facet adds its field here (todo B373). null without
    // data. used is counted only while the facet "Used by" filters, easiestProof (FORMAL_AI.summary, todo B501) only while
    // "Proof difficulty" filters.
    function facetNode(key) {
      const L = lookupAny(key);
      if (!L) return null;
      const e = L.e, type = L.type || (L.t ? "theorem" : "concept"), f = Z.facets;
      const used = !(f && f.used) ? 0 : type === "theorem" ? usersOf(key).length : type === "method" ? (methodIndex().usedIn.get(key) || []).length : type === "concept" ? (entityIndex().outOf.get(key) || []).length : 0;
      const easiestProof = !(f && f.proofdiff && f.proofdiff !== "all") || type !== "theorem" ? null : window.FORMAL_AI.summary(e).easiestProofComplexity;
      // persons: the ids of every role at the entity and at its proofs (PERSON_ROLES; todo B360.8), only while "Person" filters
      const persons = f && f.person ? personsOf(e, type) : null;
      // the first use of a concept, only while the timeline filters (todo B524; AREA_TIMELINE_RULES.knownAt)
      const firstUse = type === "concept" && f && f.until != null ? DATA.firstUse().byKey.get(key) : undefined;
      // the years of the proofs of a statement, only while the start of the interval of the timeline filters (todo B679;
      // AREA_TIMELINE_RULES.eventIn)
      const proofYears = type === "theorem" && f && window.AREA_TIMELINE_RULES.fromFilters(f.from, f.until) ? (e.proofs || []).map((_, j) => window.DATING.proofYear(e, j)) : undefined;
      // the facts of the switches "Original paper" and "Proof graph" (todo B617), each only while its switch is on; the rules of
      // originalProofs and writtenProofGraphs of tests/collection-rules.js
      const thm = type === "theorem" && !!f;
      const X = window.AREA_EXTRAS;
      const origProof = thm && f.orig === "1" ? X.hasOriginalPaper(e) : false;
      const proofGraph = thm && f.pgraph === "1" ? DATA.hasReconstruction(key, "B") : false;
      // "Original paper readable here" (todo B1165): the flag originalReadable of the index (tests/make-overview.js: a paper of the
      // section "Original paper" of the card that the reading panel can show, the rule of the card); a free version read by a
      // reconstruction does not count
      const origRead = thm && f.oread === "1" ? !!e.originalReadable : false;
      // the libraries of the dropdowns "Stated in" and "Proven in" (todo B1162; the rule in AREA_EXTRAS.formalOf, todo B1159)
      const FO = f && (f.fstate || f.formal) && (type === "theorem" || type === "concept") ? X.formalOf(key, e, type) : null;
      const statedIn = FO && f.fstate ? FO.statedIn : null;
      const provenIn = FO && thm && f.formal ? FO.provenIn : null;
      // the lists of the node, only while "Listed in" or "Prize-winning" filters (todo B558, B591.6, B1081): a theorem is also in
      // the lists of its proofs (collectionIndex().of); a list with filterOnly lets every node pass (listAll)
      const LI = f && (f.lists || f.prize) ? collectionIndex() : null, item = LI ? LI.items.get(f.lists) : null;
      const lists = LI ? new Set(LI.of.get(key) || []) : null, listAll = !!(item && item.filterOnly && f.lists);
      // the state of the proofs (todo B610.11, facet "Proof status"), only while it filters; the facts in the mode of the
      // switch "Lean-checked proofs count as proved" (AREA_DATA.factsOf)
      const proofStatus = thm && f.pstatus && f.pstatus !== "all" ? statusOfProofs(e, f.proved === "lean") : undefined;
      // the facts of the facets of todo B1081, each only while it filters: aiProof by FORMAL_AI.summary(t).aiProof (the rule of
      // the list "Theorems with AI-generated proofs"), sites the reference works with a page of the node of its own (the tables
      // wikipedia and pages of collections-data.js; facet "Encyclopedia", todo B759.2.1), videos the sources of
      // the links of the node in expositions.js
      const aiProof = thm && f.ai === "1" ? !!window.FORMAL_AI.summary(e).aiProof : false;
      const sites = f && f.site ? X.sitesOf(key) : null;
      const videos = f && f.video ? X.videosOf(key) : null;
      return { key, aiProof, sites, videos, type, kind: e.kind, proofs: (e.proofs || []).length, proofStatus, year: e.year, stated: e.stated, size: e.size, formalSystem: !!e.formal, used, easiestProof, persons, firstUse, proofYears, origProof, origRead, proofGraph, statedIn, provenIn, lists, listAll };
    }
    function statusOfProofs(e, lean) {
      const F = window.AREA_DATA.factsOf(e, "theorem", lean);
      return F.conditional ? "conditional" : F.claimed ? "claimed" : e.kind === "theorem" ? "proved" : "open";
    }
    function personsOf(e, type) {
      const PR = window.PERSON_ROLES, out = new Set(PR.rolesOf(e, type).map((r) => r.id));
      if (type === "theorem") (e.proofs || []).forEach((_, j) => PR.proofPeople(e, j).forEach((id) => out.add(id)));
      return out;
    }
    // Whether a statement shows (todo B360.8, the one decision of map, focus and areas side by side, R3; todo B589: no stacks of
    // proofs on the map any more): null as usual, else true or false (the facet "Person"); the rule is
    // window.AREA_MODEL.statementShown, e the data of the key.
    const statementShown = (key, e) => window.AREA_MODEL.statementShown(e, { person: Z.facets && Z.facets.person, shown: showNode("theorems", e ? drawKindAt(e, e.kind) : "theorem"), passing: () => passingProofs(e, key) });
    // the groups of AREA_FILTERS.groupOf shown on the page, for the facets offered in the panel "Filters" (todo B501): concepts
    // and statements by showNode, methods and theories by their buttons
    function filterGroups() {
      return [["concept", showNode("concepts")], ["statement", showNode("theorems", "theorem") || showNode("theorems", "proof-graph")], ["conjecture", showNode("theorems", "conjecture")],
        ["method", state.show.has("methods")], ["theory", state.show.has("theories")]].filter(([, on]) => on).map(([g]) => g);
    }
    function facetPass(key, includeTimeline = true) {
      const AF = window.AREA_FILTERS, f = Z.facets;
      if (!f || !AF.active(f).length) return true;
      const n = facetNode(key);
      // a key without data of its own (a proof, a node of another folder): only the list chosen filters it, by its memberships
      if (!n) {
        const I = f.lists ? collectionIndex() : null;
        if (!I) return true;
        const of = I.of.get(key) || [], it = I.items.get(f.lists);
        return !!(it && it.filterOnly) || of.includes(f.lists);
      }
      return AF.passes(f, n, includeTimeline);
    }
    const kindShown = (it) => (Z.inner === "both" || Z.inner === it.grp) && inSel(Z.kinds, it.kind);
    // the places j of the proofs of e that pass the filters "Statement difficulty" (the chips ●), the timeline (the year of the proof, todo
    // B470) and, with the key of the theorem (t|pre:id), the chosen list (the facet "Listed in", todo B558): a proof passes a chosen list that has proofs of
    // this theorem as members only if it is one of them (p|pre:<proof id>); a list without proofs of the theorem leaves its
    // proofs alone. Read by the facet "Person" (statementShown): a statement shows for the proofs of the person that pass
    function passingProofs(e, key) {
      const chosen = Z.facets && Z.facets.lists, I = chosen && key && key[0] === "t" ? collectionIndex() : null;
      const L = I ? [chosen].filter((l) => I.proofTheorems.has(l) && I.proofTheorems.get(l).has(key)).map((l) => I.members.get(l)) : [];
      const pre = key ? key.slice(2).split(":")[0] : "";
      const until = Z.facets && Z.facets.until, from = Z.facets && Z.facets.from, TLR = window.AREA_TIMELINE_RULES;
      return ((e && e.proofs) || []).map((q, j) => [q, j]).filter(([q, j]) => { const D = window.NODE_SHAPES.difficulty(q); return diffPass(D && D.d) && L.every((M) => M.has("p|" + pre + ":" + q.id)) && TLR.proofKnownAt(e, j, until, from); }).map(([, j]) => j);
    }
    function proofsOfItem(it) { if (it.proofE === undefined) { const L = lookup(it.key); it.proofE = L ? L.e : null; } return it.proofE; }
    const GROUPS = [["concepts", "concepts"], ["theorems", "theorems"]];
    // short names of the kinds in the toolbar (the legend keeps the plural names)
    const KIND_SHORT = Object.fromEntries(DATA_KINDS.map((k) => [k, NK[k].one]));
    // one sentence per kind of node (user, 7 November 2026: the kinds "sollten im Tooltip erklärt werden"); in the tooltips
    // of the chips of the kinds
    const KIND_HELP = Object.fromEntries(DATA_KINDS.map((k) => [k, NK[k].help]));
    // order of the chips of the kinds: the order of the table
    const KIND_ORDER = DATA_KINDS;
    const TZ = window.THEOREM_ZOOM;
    return { centralOf, centralEdges, diffPass, collectionIndex, listGroups, facetPass, filterGroups, edgesOf, drawnEdges, depthFill, depthStroke, cxT, EDGE_KINDS, KIND_NAMES, checkChoice, groupChosen, showNode, entitiesShown, entityGroupsShown, areaBandsAllowed, edgesOn, IMP_FACTOR, IMP_CUM, conceptOf, nodeImportance, nodeData, entityIndex, roomLinks, roomKey, shownEnds, linkedKeys, rankOfKey, edgeColour, KIND_COLOUR, lookup, keyOf, methodIndex, isMethodKey, isPlacedKey, placedShown, proofsUsing, lookupAny, kindOfKey, drawKindAt, ARROW_KINDS, dirFor, methodEdgesOn, partnersOf, kindsAt, kindShown, passingProofs, proofsOfItem, statementShown, subEdges, GROUPS, KIND_SHORT, KIND_HELP, KIND_ORDER, TZ };
  } };
  // The rule of statementShown (todo B360.8; plan reports/B360 2026-11-16 Personen/plan.md, task 9, decision F3; todo B589: no
  // stack of proofs on the map, the circle stands for the proofs of the person), pure, also for the copies of the
  // neighbourhood (area-pin.js). e the data of a statement; o = { person (the id of the facet "Person" or ""), shown (the button
  // "Statements" on), passing() (the places j of the proofs that pass the filters: difficulty, the lists, the
  // timeline) }. A conjecture, and every statement without the facet, is drawn as usual (null). With the facet the circle
  // shows (true) when the button "Statements" is on and the person stated the statement (personView.statement) or took part
  // in one of its proofs that pass (so with the timeline before the proof a statement only proved by the person is hidden).
  window.AREA_MODEL.statementShown = (e, o) => {
    if (!e || e.kind === "conjecture" || !o.person) return null;
    if (!o.shown) return false;
    const V = window.PERSON_ROLES.personView(e, o.person);
    if (V.statement) return true;
    if (!V.proofs.length) return false;
    const pass = o.passing();
    return V.proofs.some((j) => pass.includes(j));
  };
})();
