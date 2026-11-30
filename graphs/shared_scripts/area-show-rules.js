// Rules of the buttons of the toolbar of graphs/areas.html as pure transitions (todo B175, plan reports/B175 2026-11-11
// Kantenarten und Knotengruppen/plan.md, task 2; spec spec.md there, sections 3 to 5). No DOM: the file also loads in Node
// (tests/test-show-rules.js). Every click of the rows "Edges" and of the groups of nodes calls exactly one raw setter; what
// a click changes besides its own button (Areas off beside entities, Subareas and the groups, the groups a kind of edges
// needs, "Show all nodes" beside "Show all edges", the kind "analogy") are rows of the table graphs/ACTIONS.md, applied in
// writeHash by area-actions-run.js (todo B558, plan reports/B558 2026-11-20 Tabelle der Aktionen/plan.md, T5). The toolbar
// (applyTransition in area-toolbar-*.js) derives buttons, picture, bands and address from the state afterwards (R1, R8).
//   State (fields of state of area-graph.js): show (Set of the groups and "edges"), areasOff (boolean), kinds (Set with exactly
//   one kind of edges), layout ("e2", "circle", "matrix"), ext (boolean, the check box "external edges", todo B143),
//   hideOrphans (boolean, the check box "Hide orphans", todo B612).
//   Setters: setShow (one button), setEdgeKind (one segment), setExt, setOrphans; the orphans of "Show all edges"
//   orphansActive, orphansOf (todo B612, B612.3); the rules of the buttons Circle and Bipartite
//   arrangeTarget, arrangeOn (todo B163); normKinds and normShow for older addresses; areasOffByDefault for the address. Each returns a Result { changed: keys changed ("areas" for the button Areas, "uses" for the kind of edges,
//   "ext", "orphans"), on: [], off: [] }.
// Loaded before area-legend.js and area-toolbar-*.js (list extra of tests/make-overview.js).
(function () {
  "use strict";
  // ---- the buttons of the groups of nodes (todo B184, B494, B566): a kind of nodes is shown while a group of entities or
  // Subareas is on (kindShown); while a kind of nodes is shown the button Areas (the check box "Show points of the areas")
  // cannot switch the points of the areas on (plan B558, T5: a rule that is no action); Subareas and a group of entities
  // stand together only for Theories with the kind of edges "analogy" (beside; the rows entities-subareas and subareas of
  // graphs/ACTIONS.md switch the other off).
  // no group "proofs": the map shows no proofs since todo B589 (user, 21 November 2026); normShow reads an older "proofs"
  const ENTITY_GROUPS = ["concepts", "statements", "conjectures", "methods", "theories"];
  // every key of state.show in the order of the address: the groups of entities, "Show all edges", Subareas (todo B295, E6)
  const SHOW_KEYS = ENTITY_GROUPS.concat(["edges", "subareas"]);
  const entityGroupsOn = (state) => ENTITY_GROUPS.some((k) => state.show.has(k));
  // a kind of nodes shown: a group of entities or Subareas (todo B494, rule 5); takes a state or the Set show
  const kindShown = (x) => { const show = x instanceof Set ? x : x.show; return show.has("subareas") || ENTITY_GROUPS.some((k) => show.has(k)); };
  // the group of entities g may be on beside Subareas: Theories with the kind of edges "analogy" (todo B566; the waves of the
  // dictionaries join subareas and theories); besideKind takes the kind, beside the state
  const besideKind = (kind, g) => g === "theories" && kind === "analogy";
  const analogyOverview = (show, kind) => show.has("edges") && kind === "analogy";
  const ANALOGY_GROUPS = [["subareas", "theories"], ["statements", "concepts"]];
  const beside = (state, g) => {
    const kind = state.kinds ? [...state.kinds][0] : null;
    return (g === "methods" && analogyOverview(state.show, kind)) || besideKind(kind, g);
  };
  // Areas is off by default beside entities and Subareas and in focus (todo B226), for the address only: it names Areas where
  // it differs (area-graph-address.js); entering an area switches it off by the row focus of graphs/ACTIONS.md (todo B558)
  const areasOffByDefault = (show, focus) => kindShown(show) || !!focus;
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
  // one button of the row "Nodes" or "Show all edges" (key "edges"); "areas" the button Areas: it cannot switch the points of
  // the areas on while a kind of nodes is shown
  function setShow(state, key, on) {
    const b = snap(state);
    if (key === "areas") { if (!on || !kindShown(state)) state.areasOff = !on; }
    else if (on) state.show.add(key); else state.show.delete(key);
    if (on && analogyOverview(state.show, kindOf(state))) state.show = normKinds(state.show, kindOf(state), key);
    return diff(state, b);
  }

  // ---- the groups of nodes a kind of edges needs (spec, section 4): each entry a list of alternatives, one of which must be
  // on; for alternatives the first is switched on. Conjectures suffice for Concept → Statement (decision 3 of the spec: there
  // are edges concept → conjecture) and for Conjecture → Statement (conditional premises, todo B610.4).
  const EDGE_NEEDS = {
    def: [["concepts"]],
    stmt: [["concepts"], ["statements", "conjectures"]],
    proof: [["statements"]],
    method: [["methods"], ["statements"]],
    // the kind at theories (todo B314): the theories and one group of the nodes they join
    theory: [["theories"], ["statements", "concepts", "conjectures", "methods"]],
    // the analogies (todo B377.7, B566): the theories; Subareas is no group of entities
    analogy: [],
    // the conditional premises (todo B610.4): the conjectures assumed; the statement with the conditional proof is mostly a
    // conjecture as well
    conditional: [["conjectures"]],
  };
  const kindOf = (state) => [...state.kinds][0];
  // the groups missing for a kind: per alternative not met its first element; none while no entities are shown (then the kind
  // draws bands, nothing is missing)
  function missingFor(state, kind) {
    if (!entityGroupsOn(state) || !EDGE_NEEDS[kind]) return [];
    return EDGE_NEEDS[kind].filter((alt) => !alt.some((g) => state.show.has(g))).map((alt) => alt[0]);
  }
  // the segment chosen is hatched while "Show all edges" is on and a group it needs is missing (decision 4 of the spec)
  const edgesHatched = (state) => state.show.has("edges") && missingFor(state, kindOf(state)).length > 0;

  // the Result of a setter from a snapshot of show, areasOff, the kind and ext
  function snap(state) { return { show: new Set(state.show), areasOff: state.areasOff, kind: kindOf(state), ext: !!state.ext, orphans: !!state.hideOrphans }; }
  function diff(state, b) {
    const changed = [...new Set([...b.show, ...state.show])].filter((k) => b.show.has(k) !== state.show.has(k));
    if (b.areasOff !== state.areasOff) changed.push("areas");
    if (b.kind !== kindOf(state)) changed.push("uses");
    if (b.ext !== !!state.ext) changed.push("ext");
    if (b.orphans !== !!state.hideOrphans) changed.push("orphans");
    return { changed, on: [], off: [] };
  }
  // a segment of the kinds of edges: unknown or chosen already, nothing happens
  function setEdgeKind(state, kind) {
    // a kind without an entry in EDGE_NEEDS left the button without effect and without a word (todo B295, R7)
    if (!EDGE_NEEDS[kind] && typeof console !== "undefined") console.warn("setEdgeKind: no entry in EDGE_NEEDS for the kind \"" + kind + "\"");
    if (!EDGE_NEEDS[kind] || kind === kindOf(state)) return { changed: [], on: [], off: [] };
    const b = snap(state);
    state.kinds = new Set([kind]);
    if (analogyOverview(state.show, kind)) state.show = normKinds(state.show, kind);
    return diff(state, b);
  }
  // ---- the buttons Circle and Bipartite (todo B163; plan reports/B163 2026-11-18 Circle und Bipartite/plan.md, task 3)
  // What an arrangement orders: null in the proof tree or in the matrix (also without "Show all edges", user, 18 November
  // 2026: "Die Knöpfe sollen auch funktionieren, wenn show all edges ausgeschaltet ist"); else the entities shown
  // (map or focus), else the subareas while Subareas is on, else the areas. ctx: { focus, theorem, matrix } (booleans).
  function arrangeTarget(state, ctx = {}) {
    if (ctx.theorem || ctx.matrix || state.layout === "matrix") return null;
    if (entityGroupsOn(state)) return "entities";
    if (state.show.has("subareas")) return "subareas";
    return "areas";
  }
  // whether the button of mode is on: the field state.arrange (null, "circle", "bipartite"); the button Circle also while the
  // older layout "circle" of the areas stands (an address with layout=circle), from which it leads back to the map
  function arrangeOn(state, target, mode) {
    if (mode === "circle" && state.layout === "circle") return true;
    return state.arrange === mode;
  }
  // the check box "external edges" (todo B143): only its own state
  function setExt(state, on) {
    const b = snap(state);
    state.ext = !!on;
    return diff(state, b, [], []);
  }

  // ---- the check box "Hide orphans" of the row "Edges" (todo B612; user, 22 November 2026: "checkbox "hide orphans" in der
  // Zeile mit den Kanten: Nach show all edges blendet er alle Knoten ohne Kanten aus"). Its own state only; the row orphans of
  // graphs/ACTIONS.md switches it on with "Show all edges" ("Wenn Show all edges: immer hide orphans ON").
  function setOrphans(state, on) {
    const b = snap(state);
    state.hideOrphans = !!on;
    return diff(state, b);
  }
  // it acts only while "Show all edges" is on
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

  // An older address with "proofs" (the button "Proofs", removed with todo B589) shows the statements instead. Returns a new
  // set.
  function normShow(show) {
    const out = new Set(show);
    if (out.has("proofs")) { out.delete("proofs"); out.add("statements"); }
    return out;
  }

  const RULES = { normShow, normKinds, beside, analogyOverview, ENTITY_GROUPS, SHOW_KEYS, entityGroupsOn, kindShown, areasOffByDefault, areasFaint, setShow, EDGE_NEEDS, missingFor, edgesHatched, setEdgeKind, setExt, setOrphans, orphansActive, orphansOf, arrangeTarget, arrangeOn };
  if (typeof window !== "undefined") window.AREA_SHOW_RULES = RULES;
  if (typeof module !== "undefined") module.exports = RULES;
})();
