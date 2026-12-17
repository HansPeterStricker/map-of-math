// Rules of the buttons of the toolbar of graphs/areas.html as pure transitions (todo B175, plan reports/B175 2026-11-11
// Kantenarten und Knotengruppen/plan.md, task 2; spec spec.md there, sections 3 to 5). No DOM: the file also loads in Node
// (tests/test-show-rules.js). Every click of the rows "Edges" and of the groups of nodes calls exactly one raw setter; what
// a click changes besides its own button (Areas off beside entities, Subareas and the groups, the groups a kind of edges
// needs, "Show all nodes" beside a kind of edges switched on, the kind "analogy") are rows of the table graphs/ACTIONS.md, applied in
// writeHash by area-actions-run.js (todo B558, plan reports/B558 2026-11-20 Tabelle der Aktionen/plan.md, T5). The toolbar
// (applyTransition in area-toolbar-*.js) derives buttons, picture, bands and address from the state afterwards (R1, R8).
//   State (fields of state of area-graph.js): show (Set of the groups and "edges"), areasOff (boolean), kinds (Set with exactly
//   one kind of edges), layout ("e2", "circle", "matrix"), ext (boolean, the check box "external edges", todo B143),
//   hideOrphans (boolean, the check box "Hide orphans", todo B612).
//   Setters: setShow (one button), toggleEdgeKind (one segment, todo B985), setEdgeKind (an action), setExt, setOrphans; the orphans of a kind switched on
//   orphansActive, orphansOf (todo B612, B612.3); the rules of the buttons Circle and Bipartite
//   normKinds for older addresses; areasOffByDefault for the address. Each returns a Result { changed: keys changed ("areas" for the button Areas, "uses" for the kind of edges,
//   "ext", "orphans"), on: [], off: [] }.
// Loaded before area-legend.js and area-toolbar-*.js (list extra of tests/make-overview.js).
(function () {
  "use strict";
  // ---- the buttons of the groups of nodes (todo B184, B494, B566): a kind of nodes is shown while a group of entities or
  // Subareas is on (kindShown); while a kind of nodes is shown the button Areas (the check box "Show points of the areas")
  // cannot switch the points of the areas on (plan B558, T5: a rule that is no action); Subareas and a group of entities
  // stand together only for Theories with the kind of edges "analogy" (beside; the rows entities-subareas and subareas of
  // graphs/ACTIONS.md switch the other off).
  // the group "proofs" (todo B1221; user, 14 December 2026: "In Entities auch ein Symbol für Beweisgraphen anzeigen. Pro
  // Statement wird der "beste" oder vorhandene (Standard-)Beweis angezeigt, genau an der Stelle des Statements. Wenn Proofs
  // ON -> Statements OFF und umgekehrt"): a statement with a proof graph drawn as the sign of a graph at its place (kind
  // proof-graph of node-shapes.js); Proofs and Statements exclude each other by the rows proofs and statements of
  // graphs/ACTIONS.md
  const ENTITY_GROUPS = ["concepts", "statements", "conjectures", "proofs", "methods", "theories"];
  // every key of state.show in the order of the address: the groups of entities, "edges" (a kind of edges switched on, todo B985), Subareas (todo B295, E6)
  const SHOW_KEYS = ENTITY_GROUPS.concat(["edges", "subareas"]);
  const entityGroupsOn = (state) => ENTITY_GROUPS.some((k) => state.show.has(k));
  // a kind of nodes shown: a group of entities or Subareas (todo B494, rule 5); takes a state or the Set show
  const kindShown = (x) => { const show = x instanceof Set ? x : x.show; return show.has("subareas") || ENTITY_GROUPS.some((k) => show.has(k)); };
  // the group of entities g may be on beside Subareas: Theories with the kind of edges "analogy" (todo B566; the waves of the
  // dictionaries join subareas and theories); besideKind takes the kind, beside the state
  const besideKind = (kind, g) => g === "theories" && kind === "analogy";
  const analogyOverview = (show, kind) => show.has("edges") && kind === "analogy";
  // the overview of the dictionaries between subareas proper: the analogies alone, and none of the groups between whose nodes
  // there are analogies shown (todo B1396, S599: with Theories shown their names were hidden). Only then the names of the
  // nodes and the methods give way (class analogy-overview, area-map-nodes.js)
  const ANALOGY_ENDS = ["statements", "concepts", "theories"];
  const analogySubareas = (state) => analogyOverview(state.show, soleKind(state)) && !ANALOGY_ENDS.some((g) => state.show.has(g));
  const ANALOGY_GROUPS = [["subareas", "theories"], ["statements", "concepts"]];
  // the kind when exactly one is switched on, else null (todo B1392): the overview of the analogies and Theories beside
  // Subareas hold only for the analogies alone
  const soleKind = (state) => (state.kinds && state.kinds.size === 1 ? [...state.kinds][0] : null);
  const beside = (state, g) => {
    const kind = soleKind(state);
    return (g === "methods" && analogyOverview(state.show, kind)) || besideKind(kind, g);
  };
  // Areas is off by default beside entities and Subareas and in focus (todo B226), for the address only: it names Areas where
  // it differs (area-graph-address.js); entering an area switches it off by the row focus of graphs/ACTIONS.md (todo B558)
  const areasOffByDefault = (show, focus) => kindShown(show) || !!focus;
  // the hexagons of the subareas are shown with the kind "Subareas" of Entities, or with "Show nodes" and "Show subareas" of the
  // pane "Areas" both on while no kind is shown (todo B1082, S468; user, 9 December 2026: "show nodes und show subareas ON:
  // Knoten der Subareas anzeigen!")
  // The kind "Areas or subareas" of Entities (key "subareas"; todo B1185; user, 12 December 2026: "Je nachdem, ob Show subareas
  // ON or off werden die Knoten für Gebiete oder Teilgebiete angezeigt und die Kanten zwischen ihnen"): with "Show subareas" on
  // the hexagons of the subareas and the bands between them, off the hexagons of the areas and the bands between the areas.
  const subareasChosen = (state) => state.show.has("subareas") && !!state.subregions;
  const areasChosen = (state) => state.show.has("subareas") && !state.subregions;
  // the nodes of the areas: the switch "Show nodes" of the pane Areas, or the kind "Areas or subareas" with "Show subareas" off
  const areaPointsShown = (state) => !state.areasOff || areasChosen(state);
  const subareaNodesShown = (state) => subareasChosen(state) || (!state.areasOff && !!state.subregions && !kindShown(state));
  // with "Show subareas" on and "Show nodes" off the map names the subareas, not the areas: the hexagons stay hidden, their names
  // are placed by the same decision of the map (todo B1112, S486: "Wenn show subareas ON müssen natürlich die Namen der Subareas
  // und nicht der Areas gezeigt werden")
  const subareaNamesOnly = (state) => !subareaNodesShown(state) && !!state.subregions && !!state.areasOff;
  // the names of the subareas placed inside their regions: with the names alone, and beside a marked node while the hexagons
  // are nodes, because the highlight hides them with all other nodes (todo B1370, S588; user, 17 December 2026: "Nach umschalten
  // auf Show subareas werden keine Namen mehr angezeigt"); beside the mark they stand only with at most 8 areas in the picture
  // (namesNear, todo B1369)
  const subareaNamesInside = (state) => subareaNamesOnly(state) || (subareaNodesShown(state) && !!state.selection && state.selection.kind === "node");
  // The names of the areas inside their regions and the names of the subareas alone stand all or none (todo B1246; user,
  // 14 December 2026, S547: "Wenn mehr als 70% (oder so) aller namen angezeigt werden können - dann alle anzeigen. Wenn weniger:
  // keiner"): placed of total in the picture have room; on from NAMES_ALL_ON, off below NAMES_ALL_OFF (so that the names do not
  // flicker while zooming); wasOn: the decision before. A name without room then stands pale in its region (class name-blass).
  const NAMES_ALL_ON = 0.7, NAMES_ALL_OFF = 0.6;
  const namesAll = (placed, total, wasOn) => total > 0 && placed / total >= (wasOn ? NAMES_ALL_OFF : NAMES_ALL_ON);
  // beside a highlighted node (hover-solo: a marked node, its preview, an analogy) the names of the areas stand only when few
  // areas are in the picture, that is when the map is zoomed in: on from at most NAMES_NEAR_ON areas with a visible part, off
  // only above NAMES_NEAR_OFF (no flicker while zooming); on the whole world map the highlight stands alone (todo B1369;
  // user, 17 December 2026: "nur bei starker Vergrößerung anzuzeigen, nicht aber in der vollen Weltkarte. Regel: Wenn nur n
  // Namen angezeigt werden, also n Gebiete sichtbar sind, dann anzeigen, sonst nicht"; n = 8 on the coordinator's proposal)
  const NAMES_NEAR_ON = 8, NAMES_NEAR_OFF = 10;
  const namesNear = (seen, wasOn) => seen > 0 && seen <= (wasOn ? NAMES_NEAR_OFF : NAMES_NEAR_ON);
  // the points of the areas, while on, stand faint only in focus (todo B226); beside a kind of nodes they are off (todo B494)
  const areasFaint = (state, focus) => !!focus;
  // an address with Subareas and a group of entities that may not stand beside them (older bookmarks): the entities win, as
  // when they are switched on (todo B494, rule 3; todo B566: besideKind). Returns a new set.
  function normKinds(show, kind, preferred) {
    const out = new Set(show);
    if (analogyOverview(out, kind)) {
      const [areas, entities] = ANALOGY_GROUPS;
      if (areas.includes(preferred)) entities.forEach((k) => out.delete(k));
      else if (entities.some((k) => out.has(k))) areas.forEach((k) => out.delete(k));
    } else if (preferred == null && out.has("subareas") && ENTITY_GROUPS.some((k) => out.has(k) && !besideKind(kind, k))) out.delete("subareas");
    return out;
  }
  // one button of the row "Nodes", or key "edges" (a kind switched on or off by an action; the segments call toggleEdgeKind); "areas" the button Areas: it cannot switch the points of
  // the areas on while a kind of nodes is shown
  function setShow(state, key, on) {
    const b = snap(state);
    if (key === "areas") { if (!on || !kindShown(state)) state.areasOff = !on; }
    else if (on) state.show.add(key); else state.show.delete(key);
    if (on && analogyOverview(state.show, soleKind(state))) state.show = normKinds(state.show, kindOf(state), key);
    return diff(state, b);
  }

  // ---- The one table of the groups of nodes per kind of edges (todo B936; user, 4 December 2026, S391: "Bei der
  // Gelegenheit noch mal für jeden Kantentyp festlegen, welche Knotentypen er ein- und ausblendet, wenn show all edges gewählt
  // wird"; graphs/SPEC-areas.md, "Kind of edges switched on: groups of nodes per kind"). Each kind shows exactly the kinds of
  // nodes at the two ends of its edges (counted in the data by tests/test-edge-groups.js):
  //   shows  the groups switching the kind on switches on while a group of entities is on (for "analogy" always); every other
  //          group of entities goes off. The rows edges-<kind> of graphs/ACTIONS.md apply it and put the groups back when
  //          the kind goes off (tests/test-edge-groups.js checks that the rows say the same as this table)
  //   needs  the groups without which the kind draws nothing between entities, each entry a list of alternatives, one of which
  //          must be on (spec, section 4): the segment is hatched while one is missing (edgesHatched)
  // "Hide orphans" then hides every node shown without an edge of the kind drawn (orphansOf).
  // The analogies (todo B935; user, 4 December 2026, S390: "Ich bin für Subareas"): by default only the waves between
  // subareas; Theories (beside Subareas, besideKind) adds the analogies between theories, Statements or Concepts (instead of
  // Subareas, normKinds) shows the analogies between single statements and concepts. The row edges-analogy switches the
  // subareas (with "Show subareas") on only while no nodes with analogies are shown (no Statements, Concepts, Theories, points
  // of the areas or the kind Areas; todo B1224); beside those the kind keeps them.
  const EDGE_GROUPS = {
    def: { shows: ["concepts"], needs: [["concepts"]] },
    stmt: { shows: ["concepts", "statements", "conjectures"], needs: [["concepts"], ["statements", "conjectures"]] },
    proof: { shows: ["statements", "conjectures"], needs: [["statements", "conjectures"]] },
    // the method edges are drawn to the statements shown (drawPlacedEdges of area-map-nodes.js)
    method: { shows: ["methods", "statements", "conjectures"], needs: [["methods"], ["statements"]] },
    // the kind at theories (todo B314): the theories and all kinds of their members
    theory: { shows: ["theories", "concepts", "statements", "conjectures", "methods"], needs: [["theories"], ["statements", "concepts", "conjectures", "methods"]] },
    // the analogies (todo B377.7, B566, B1396): without nodes between which there are analogies the theories; nothing is
    // missing (the analogies of the nodes shown are drawn)
    analogy: { shows: ["theories"], needs: [] },
    // the conditional premises (todo B610.4, B936): conjectures (or statements with only claimed proofs) assumed in a
    // conditional proof of a statement or conjecture
    conditional: { shows: ["statements", "conjectures"], needs: [["conjectures"]] },
  };
  // the groups needed per kind (read by missingFor and the tests)
  const EDGE_NEEDS = Object.fromEntries(Object.entries(EDGE_GROUPS).map(([k, v]) => [k, v.needs]));
  // what switching the kind on switches: { on: its groups, off: the other groups of entities }; null for an unknown kind
  const edgeShows = (kind) => { const G = EDGE_GROUPS[kind]; return G ? { on: G.shows.slice(), off: ENTITY_GROUPS.filter((g) => !G.shows.includes(g)) } : null; };
  const kindOf = (state) => [...state.kinds][0];
  // the groups missing for a kind: per alternative not met its first element; none while no entities are shown (then the kind
  // draws bands, nothing is missing)
  function missingFor(state, kind) {
    if (!entityGroupsOn(state) || !EDGE_NEEDS[kind]) return [];
    return EDGE_NEEDS[kind].filter((alt) => !alt.some((g) => state.show.has(g))).map((alt) => alt[0]);
  }
  // the segment chosen is hatched while the kind is switched on and a group it needs is missing (decision 4 of the spec)
  const edgesHatched = (state) => state.show.has("edges") && missingFor(state, kindOf(state)).length > 0;

  // the Result of a setter from a snapshot of show, areasOff, the kind and ext
  // all kinds switched on, in the order chosen (todo B1392, decision 3 a)
  const kindsKey = (state) => [...state.kinds].join(",");
  function snap(state) { return { show: new Set(state.show), areasOff: state.areasOff, kind: kindsKey(state), ext: !!state.ext, orphans: !!state.hideOrphans }; }
  function diff(state, b) {
    const changed = [...new Set([...b.show, ...state.show])].filter((k) => b.show.has(k) !== state.show.has(k));
    if (b.areasOff !== state.areasOff) changed.push("areas");
    if (b.kind !== kindsKey(state)) changed.push("uses");
    if (b.ext !== !!state.ext) changed.push("ext");
    if (b.orphans !== !!state.hideOrphans) changed.push("orphans");
    return { changed, on: [], off: [] };
  }
  // a segment of the kinds of edges: unknown or chosen already, nothing happens
  function setEdgeKind(state, kind) {
    // a kind without an entry in EDGE_NEEDS left the button without effect and without a word (todo B295, R7)
    if (!EDGE_NEEDS[kind] && typeof console !== "undefined") console.warn("setEdgeKind: no entry in EDGE_NEEDS for the kind \"" + kind + "\"");
    if (!EDGE_NEEDS[kind] || (kind === kindOf(state) && state.kinds.size === 1)) return { changed: [], on: [], off: [] };
    const b = snap(state);
    state.kinds = new Set([kind]);
    state.kindAdded = {};
    if (analogyOverview(state.show, kind)) state.show = normKinds(state.show, kind);
    return diff(state, b);
  }
  // A segment of the panel "Relations" clicked (todo B985; user, 7 December 2026, variant C: "Show all edges weg, stattdessen
  // zeigt Auswahl einer Kantenart sofort alle Kanten"; answers 1 a, 3 a): the kind not switched on is chosen and switched on
  // (all edges of the kind at once, "edges" in state.show), the kind switched on is switched off; then no edges are drawn. The
  // kind chosen last stays in state.kinds. The rows edges-<kind> and orphans of graphs/ACTIONS.md follow "edges".
  // Several kinds at once (todo B1392, decision 3 a; user, 17 December 2026: "Es könnte jetzt doch besser sein, auch mehrere
  // Kantentypen gleichzeitig zu wählen", "B1392 go wie empfohlen"): while edges are drawn, a segment not switched on is added
  // to the kinds, one switched on is taken out; the last one taken out switches the edges off and stays in state.kinds. The
  // first kind chosen holds for the bands, the circle, the matrix and the rows edges-<kind> of graphs/ACTIONS.md (kindOf); a
  // kind added beside it switches on the groups of nodes it shows (EDGE_GROUPS, never off), and taking it out again switches
  // off those of them that no other kind shows (state.kindAdded; the rule "undoing restores", graphs/CLAUDE.md)
  function toggleEdgeKind(state, kind) {
    if (!EDGE_NEEDS[kind] && typeof console !== "undefined") console.warn("toggleEdgeKind: no entry in EDGE_NEEDS for the kind \"" + kind + "\"");
    if (!EDGE_NEEDS[kind]) return { changed: [], on: [], off: [] };
    const b = snap(state), on = state.show.has("edges");
    if (!state.kindAdded) state.kindAdded = {};
    if (on && state.kinds.has(kind) && state.kinds.size > 1) {
      state.kinds.delete(kind);
      const rest = [...state.kinds].flatMap((k) => (EDGE_GROUPS[k] ? EDGE_GROUPS[k].shows : []));
      (state.kindAdded[kind] || []).forEach((g) => { if (!rest.includes(g)) state.show.delete(g); });
      delete state.kindAdded[kind];
    } else if (on && state.kinds.has(kind)) state.show.delete("edges");
    else if (on) {
      state.kinds.add(kind);
      // the groups of the kind added, only beside entities and not for the analogies (their groups are the subareas)
      const add = kind === "analogy" || !entityGroupsOn(state) ? [] : EDGE_GROUPS[kind].shows.filter((g) => !state.show.has(g));
      add.forEach((g) => state.show.add(g));
      state.kindAdded[kind] = add;
    } else { state.kinds = new Set([kind]); state.show.add("edges"); state.kindAdded = {}; }
    if (state.kinds.size === 1 && analogyOverview(state.show, kindOf(state))) state.show = normKinds(state.show, kindOf(state));
    return diff(state, b);
  }
  // whether the kind is switched on (the segment shows as chosen; todo B985)
  const kindOn = (state, kind) => state.show.has("edges") && state.kinds.has(kind);
  // the check box "external edges" (todo B143): only its own state
  function setExt(state, on) {
    const b = snap(state);
    state.ext = !!on;
    return diff(state, b, [], []);
  }

  // ---- the check box "Hide orphans" of the row "Edges" (todo B612; user, 22 November 2026: "checkbox "hide orphans" in der
  // Zeile mit den Kanten: Nach show all edges blendet er alle Knoten ohne Kanten aus"). Its own state only; the row orphans of
  // graphs/ACTIONS.md switches it on with a kind of edges (user, 22 November 2026: "Wenn Show all edges: immer hide orphans ON"; since todo B985 the kind switched on).
  function setOrphans(state, on) {
    const b = snap(state);
    state.hideOrphans = !!on;
    return diff(state, b);
  }
  // it acts only while a kind of edges is switched on
  const orphansActive = (state) => !!state.hideOrphans && state.show.has("edges");
  // The orphans (todo B612.3; user, 22 November 2026: "Hide orphans funktioniert nicht stabil"): among the nodes drawn after all
  // other rules (buttons, filters, room, zoom), those that are an end of no edge drawn. nodes: the ids of the nodes drawn (the
  // page passes their elements); edges: the edges drawn, each as the list of the ids of its ends (an edge counts at each end,
  // also when its other end is no node, such as the point of an area, or when it has one end only, the stub of an external
  // edge; an edge from a node to itself does not count); keep: ids never orphans (the node selected). Returns the Set of the
  // orphans. An orphan is an end of no edge drawn, so leaving it out takes no edge from another node: one pass is exact and
  // does not depend on the order.
  function orphansOf(nodes, edges, keep) {
    const joined = new Set(keep || []);
    (edges || []).forEach((E) => {
      const ends = (E || []).filter((x) => x != null);
      if (ends.length > 1 && new Set(ends).size === 1) return;
      ends.forEach((x) => joined.add(x));
    });
    return new Set((nodes || []).filter((n) => !joined.has(n)));
  }

  const RULES = { normKinds, beside, analogyOverview, analogySubareas, soleKind, kindsKey, ENTITY_GROUPS, SHOW_KEYS, entityGroupsOn, kindShown, areasOffByDefault, subareasChosen, areasChosen, areaPointsShown, subareaNodesShown, subareaNamesOnly, subareaNamesInside, namesAll, namesNear, NAMES_NEAR_ON, NAMES_NEAR_OFF, NAMES_ALL_ON, NAMES_ALL_OFF, areasFaint, setShow, EDGE_GROUPS, EDGE_NEEDS, edgeShows, missingFor, edgesHatched, setEdgeKind, toggleEdgeKind, kindOn, setExt, setOrphans, orphansActive, orphansOf };
  if (typeof window !== "undefined") window.AREA_SHOW_RULES = RULES;
  if (typeof module !== "undefined") module.exports = RULES;
})();
