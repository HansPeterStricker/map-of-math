// Pure rules of the selection on the page areas.html (click rule, todos B189, B192, B193, 11 November 2026; spec
// reports/B189 B192 B193 2026-11-11 Klickregel/spec.md, plan there, task 1). No DOM: the comparison of two targets, the effect
// of a click (a second click on the same target with the same direction ends the selection after UNDO_AFTER ms, todo B479), the address of the
// selection, the goal of an enlargement (double click, path, search) and the steps of the path. The transitions that use these rules stand in
// area-select.js.
//   Target = { kind: "node" | "subarea" | "area" | "group" | "analogy" | "landscape", key, dir?: "in" | "out", pair? }; keys: node "t|<prefix>:<id>",
//   "c|…", "m|…"; area the key of G.units.areas (the prefix, "top"); subarea "<folder>|<ci>"; group the key of its group
//   ("numbers"); landscape "". An area has bands: true when it was chosen by its point (the node of the area): only then its
//   bands show; chosen by its region, its row of the legend or the small map only its outline is marked (todo B426; user,
//   16 November 2026: "Klick Gebiet als Grenze markieren. Nur Klick auf Gebietsknoten soll Pfeile zeichnen"). An analogy (todo
//   B486, plan reports/B486 2026-11-17 Woerterbuecher/plan.md, P2, P3): key a dictionary "<prefix>:<id>" or a single analogy pair
//   "<a>~<b>" between two theories (any other pair leads to its dictionary or its first node, analogyTarget; todo B566); pair
//   the key of a row of the dictionary shown on the map. via (todo B487, plan reports/B487 2026-11-17 Kontextmenue/
//   plan.md, P1): the kind of edges (AREA_GRAPH_BUILD.KINDS) or of relations (RELATION_KINDS) chosen in the context menu; without
//   it the kind chosen in the toolbar shows. A click selects without via. rec (todo B680, in place of "Show recursive" of todo
//   B678.3, B611): "Proof graph on the map" at a statement (context menu: the standard proof; card: each proof), direction
//   "in", without via: the known nodes of the proof graph of proof proof (0 when left out), joined as in the graph
//   (proofGraphTarget).
// Loaded before area-legend.js (areas.html); in Node through require (tests/test-selection.js).
(function () {
  "use strict";
  const FILL_SHARE = 0.85, HOVER_DELAY = 300, DOUBLE_WAIT = 280, UNDO_AFTER = 1000;
  // NODE_ZOOM: the zoom of every enlargement of a node (double click, hit of the search, link of a card; todo B510; user,
  // 17 November 2026: "Doppelklick soll auf immer dieselbe Knotengröße und Zoomstufe wechseln"): the whole map (api.frame) is
  // enlarged NODE_ZOOM times against its fit into the picture, so that a node has the same size on the screen after every such
  // enlargement (its radius depends only on this factor, zoomGrowth of area-nodes.js); the node stands in the middle of the free
  // picture. 6: a little closer than the median 5.0 of the enlargements of a subarea before (24 subareas of 8 areas, 2.6 to
  // 17.7), so that a node of middle importance and its neighbours inside its area are seen
  const NODE_ZOOM = 6;
  const dirOf = (t) => (t && t.dir === "out" ? "out" : "in");
  // the same object with the same direction (a missing direction is "in"); an area by its point and by its region differ
  const recOf = (t) => (t && t.rec ? +t.proof || 0 : -1);
  const same = (a, b) => !!a && !!b && a.kind === b.kind && a.key === b.key && dirOf(a) === dirOf(b) && !!a.bands === !!b.bands && (a.pair || null) === (b.pair || null) && (a.via || null) === (b.via || null) && recOf(a) === recOf(b);
  // "Proof graph on the map" of proof j of the statement key (todo B680): the one form of this target (context menu and card)
  const proofGraphTarget = (key, j) => Object.assign({ kind: "node", key, dir: "in", rec: true }, +j > 0 ? { proof: +j } : {});
  // the kind a target shows: its via, else the kind chosen in the toolbar (todo B487, P1)
  const viaOf = (t, chosen) => (t && t.via) || chosen;
  // a click (dir "in") or right click (dir "out") on t, age the milliseconds since sel was selected: on another object or with
  // the other direction t is selected; on the same object with the same direction the selection ends (null, as the × of the
  // card) when it was made at least UNDO_AFTER ms before, else nothing changes (sel is returned as it is: a double click or a
  // second click by mistake). One rule for every object (node, area, subarea, group, rows of the legend, small world map; todo
  // B479, user, 17 November 2026: "Zweiter Klick auf einen Knoten macht ersten Klick rückgängig", "mit ausreichender
  // Schutzzeit ca. 1 sec"; it replaces the rule of todo B226)
  // The direction of a left click (todo B681.4, decision B681.2; user, 24 November 2026: "Ja" to the proposal of the
  // coordinator): "in" (what the object builds on), only when it has no edge of the kind chosen in that direction "out" (where it
  // is used); one rule for nodes and for the bands of areas and subareas. count(dir): the number of edges of the kind chosen in
  // that direction. A target with a direction keeps it (an entry of the context menu, the address, the history).
  const defaultDir = (count) => (count("in") > 0 || !(count("out") > 0) ? "in" : "out");
  const afterClick = (sel, t, age) => (!same(sel, t) ? Object.assign({}, t, { dir: dirOf(t) }) : age >= UNDO_AFTER ? null : sel);
  // the address of the selection: at most one of node=, sub=, sel=, group=, analogy=; the direction only when "out"; an
  // analogy has no direction, a row of its dictionary is pair= (todo B486, P3); the kind of the context menu via= (todo B487, P11);
  // "Proof graph on the map" of a node recursive=1, with rproof=<j> for a proof other than the standard proof (todos B678.3,
  // B680; not rec=, which names the reconstruction of the proof window)
  const PARAM = { node: ["node", "ndir"], subarea: ["sub", "dir"], area: ["sel", "dir"], group: ["group", "dir"] };
  function toHash(sel) {
    if (sel && sel.kind === "analogy") return ["analogy=" + encodeURIComponent(sel.key)].concat(sel.pair ? ["pair=" + encodeURIComponent(sel.pair)] : []);
    if (!sel || !PARAM[sel.kind]) return [];
    const [k, d] = PARAM[sel.kind];
    return [k + "=" + encodeURIComponent(sel.key)].concat(dirOf(sel) === "out" ? [d + "=out"] : [], sel.kind === "area" && sel.bands ? ["bands=1"] : [], sel.via ? ["via=" + encodeURIComponent(sel.via)] : [], sel.kind === "node" && sel.rec ? ["recursive=1"].concat(+sel.proof > 0 ? ["rproof=" + +sel.proof] : []) : []);
  }
  // read in the order node, sub, sel, group, analogy; the first known one holds; older addresses with sel=…&dir=in load as
  // sel=…; pair= of an analogy only when known.pair(key, pair) holds; via= only when known.via(value) holds, an unknown value
  // is dropped with a warning (todo B487, P11)
  function fromHash(q, known) {
    const order = [["node", "node", "ndir"], ["subarea", "sub", "dir"], ["area", "sel", "dir"], ["group", "group", "dir"]];
    const v = q.get("via"), via = v && (!known.via || known.via(v)) ? { via: v } : {};
    if (v && !via.via) console.warn("area-selection.js: unknown kind via=" + v + " in the address, left out");
    for (const [kind, k, d] of order) {
      const key = q.get(k);
      if (key && known[kind] && known[kind](key)) {
        if (kind === "node" && q.get("recursive") === "1") {
          const proof = proofGraphTarget(key, /^\d+$/.test(q.get("rproof") || "") ? +q.get("rproof") : 0);
          return via.via === "proof-statements" ? Object.assign(proof, via) : proof;
        }
        return Object.assign({ kind, key, dir: q.get(d) === "out" ? "out" : "in" }, kind === "area" && q.get("bands") === "1" ? { bands: true } : {}, via);
      }
    }
    const key = q.get("analogy"), pair = q.get("pair");
    if (key && known.analogy && known.analogy(key)) return Object.assign({ kind: "analogy", key, dir: "in" }, pair && known.pair && known.pair(key, pair) ? { pair } : {});
    return null;
  }
  // the goal of an enlargement: a node goes to its subarea (without one to its area), a subarea and an area to themselves
  // with the focus on their area, a group and the landscape without a focus
  function goal(t, info) {
    if (!t) return null;
    if (t.kind === "node") {
      const a = info.areaOfNode(t.key);
      if (!a) return null;
      return a.ci != null && a.ci >= 0 ? { kind: "subarea", key: a.folder + "|" + a.ci, focus: a.folder } : { kind: "area", key: a.area, focus: a.folder };
    }
    // a subarea takes the focus on itself (focusSub, its index; todo B535), except the sum "Smaller subareas" (info.isCollective)
    if (t.kind === "subarea") return Object.assign({ kind: "subarea", key: t.key, focus: info.folderOfSub(t.key) }, info.isCollective && info.isCollective(t.key) ? {} : { focusSub: +String(t.key).split("|")[1] });
    if (t.kind === "area") return { kind: "area", key: t.key, focus: info.folderOfArea(t.key) };
    if (t.kind === "group") return { kind: "group", key: t.key, focus: null };
    // an analogy: the box of its ends (area-analogy.js, box), without a focus (todo B486)
    if (t.kind === "analogy") return { kind: "analogy", key: t.key, pair: t.pair, focus: null };
    return { kind: "landscape", key: "", focus: null };
  }
  // whether the subareas of the area in focus show (their regions and names; todo B510; user, 17 November 2026: "Wenn sie
  // schon sichtbar sind, sollen sie bleiben. Wenn nicht, dann erst mal nicht, erst bei Doppelklick auf das Gebiet") after the
  // enlargement to goal g of target t: a node of another area than the one in focus enters it without them, a node of the
  // area in focus keeps what shows (now), every other target with an area (area, subarea) shows them
  // with the switch "Subareas" on (subregions; todo B535) they show already and stay
  function subareasAfter(t, g, focus, now, subregions) {
    if (!g || !g.focus || subregions) return true;
    if (t && t.kind === "node") return g.focus === focus ? now : false;
    // a subarea of the area in focus keeps what shows: its focus shows the subareas by the row focus-sub of graphs/ACTIONS.md,
    // which gives the value before back when it ends (todo B558, B3)
    if (t && t.kind === "subarea" && g.focus === focus) return now;
    return true;
  }
  // entering the area of the node selected (double click on the area or on its link) keeps the node selected: true if t is an
  // area and sel a node of that area (todo B234; user, 12 November 2026: "soll die Markierung des Knotens erhalten bleiben, die
  // Pfeile weiter sichtbar und die anderen Knoten des GEbiets nicht angezeit")
  function keepsNode(sel, t, info) {
    if (!sel || sel.kind !== "node" || !t || t.kind !== "area") return false;
    const a = info.areaOfNode(sel.key);
    return !!a && a.area === t.key;
  }
  // the steps of the path: landscape, group, area in focus, subarea in focus; the selection is not in the path (todo B570;
  // user, 20 November 2026: "Im Pfad sollte immer nur das eine oder die zwei Gebiete im Fokus (mit Subareas in der Minikarte)
  // erscheinen"). focus: the folder in focus or null; focusSub: the index of the subarea in focus (todo B535)
  function pathOf(focus, info, focusSub) {
    const out = [{ kind: "landscape", key: "" }];
    if (!focus) return out;
    const area = info.areaOfFolder(focus);
    if (area) { out.push({ kind: "group", key: info.groupOfArea(area) }, { kind: "area", key: area }); }
    if (area && focusSub != null) out.push({ kind: "subarea", key: focus + "|" + focusSub });
    return out.filter((s) => s.kind === "landscape" || (s.key != null && s.key !== ""));
  }
  // whether a node of the subarea ci shows while the subarea sub is in focus (null: none; todo B535): the one rule of the
  // nodes of the inside and of the methods, theories and proofs placed
  const inFocusSub = (sub, ci) => sub == null || ci === sub;
  // the target an analogy selected leads to (todo B566, decision E1 of the plan reports/B566 2026-11-20 Analogien nur
  // Teilgebiete und Theorien/plan.md): a dictionary stays; a single pair that is a row of a dictionary becomes that dictionary
  // with the row; a pair the page shows as an edge (between two theories) stays; any other pair becomes its first node, whose
  // card names the partner under "Analogies". look: { dictionary(key) → boolean, pair(pkey) → { a, b, dictionary } | null,
  // shown(a, b) → boolean } (AREA_DATA.analogyIndex, analogyPair, analogyShown); every other target is returned as it is
  function analogyTarget(t, look) {
    if (!t || t.kind !== "analogy" || look.dictionary(t.key)) return t;
    const P = look.pair(t.key);
    if (!P) return t;
    if (P.dictionary) return { kind: "analogy", key: P.dictionary, pair: t.key };
    if (look.shown(P.a, P.b)) return t;
    return { kind: "node", key: P.a };
  }
  const SEL = { analogyTarget, FILL_SHARE, NODE_ZOOM, HOVER_DELAY, DOUBLE_WAIT, UNDO_AFTER, same, proofGraphTarget, inFocusSub, subareasAfter, viaOf, defaultDir, afterClick, toHash, fromHash, goal, keepsNode, pathOf };
  if (typeof window !== "undefined") window.AREA_SELECTION = SEL;
  if (typeof module !== "undefined") module.exports = SEL;
})();
