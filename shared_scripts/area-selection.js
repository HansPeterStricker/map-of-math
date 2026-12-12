// Pure rules of the selection on the page areas.html (click rule, todos B189, B192, B193, 11 November 2026; spec
// reports/B189 B192 B193 2026-11-11 Klickregel/spec.md, plan there, task 1). No DOM: the comparison of two targets, the effect
// of a click (a second click on the same target with the same direction ends the selection, todo B1142), the address of the
// selection and the goal of the zoom button of the area. The transitions that use these rules stand in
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
//   B678.3, B611): "Proof graph on the map" at a statement (context menu and card: each proof; todo B977), direction
//   "in", without via: the known nodes of the proof graph of proof proof (0 when left out), joined as in the graph
//   (proofGraphTarget).
// Loaded before area-legend.js (areas.html); in Node through require (tests/test-selection.js).
(function () {
  "use strict";
  const FILL_SHARE = 0.85, HOVER_DELAY = 300, DOUBLE_WAIT = 280;
  // NODE_ZOOM: the default largest zoom of the button "Fit highlight" (todo B983, fitView of area-select.js): the whole map
  // (api.frame) enlarged at most NODE_ZOOM times against its fit into the picture. 6: a little closer than the median 5.0 of
  // the enlargements of a subarea (24 subareas of 8 areas, 2.6 to 17.7). A node enlarged (double click, hit of the search)
  // goes to the box of its area instead (nodeView of area-select.js, todo B933)
  const NODE_ZOOM = 6;
  const dirOf = (t) => (t && t.dir === "out" ? "out" : "in");
  // the same object with the same direction (a missing direction is "in"); an area by its point and by its region differ
  const recOf = (t) => (t && t.rec ? +t.proof || 0 : -1);
  const same = (a, b) => !!a && !!b && a.kind === b.kind && a.key === b.key && dirOf(a) === dirOf(b) && !!a.bands === !!b.bands && (a.pair || null) === (b.pair || null) && (a.via || null) === (b.via || null) && recOf(a) === recOf(b);
  // "Proof graph on the map" of proof j of the statement key (todo B680): the one form of this target (context menu and card)
  const proofGraphTarget = (key, j) => Object.assign({ kind: "node", key, dir: "in", rec: true }, +j > 0 ? { proof: +j } : {});
  // whether "On the map" of proof j has a node to show (D the api of AREA_DATA, proofOnMap): the part "On the map" of the card
  // and the entry "Proof graph on the map" of the context menu are grey otherwise (todo B977)
  const proofOnMapShows = (D, key, j) => { const P = D && D.proofOnMap(key, j); return !!P && P.nodes.length > 0; };
  // the kind a target shows: its via, else the kind chosen in the toolbar (todo B487, P1)
  const viaOf = (t, chosen) => (t && t.via) || chosen;
  // a click on t: on another object or with the other direction t is selected; on the same object with the same direction
  // the selection ends (null, as the × of the card). One rule for every object (node, area, subarea, group, rows of the
  // legend; todo B1142, user, 10 December 2026: "zweiter Einfachklick hebt Markierung auf - für alles"). The double click is
  // told apart by the caller (DOUBLE_WAIT of area-select.js)
  // The direction of a left click (todo B681.4, decision B681.2; user, 24 November 2026: "Ja" to the proposal of the
  // coordinator): "in" (what the object builds on), only when it has no edge of the kind chosen in that direction "out" (where it
  // is used); one rule for nodes and for the bands of areas and subareas. count(dir): the number of edges of the kind chosen in
  // that direction. A target with a direction keeps it (an entry of the context menu, the address, the history).
  const defaultDir = (count) => (count("in") > 0 || !(count("out") > 0) ? "in" : "out");
  const afterClick = (sel, t) => (!same(sel, t) ? Object.assign({}, t, { dir: dirOf(t) }) : null);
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
  // is dropped with a warning (todo B487, P11); via=proof-statements of an older address ("Show statements used in this proof",
  // removed by todo B977) is dropped without a warning, with recursive=1 it is the proof graph on the map
  function fromHash(q, known) {
    const order = [["node", "node", "ndir"], ["subarea", "sub", "dir"], ["area", "sel", "dir"], ["group", "group", "dir"]];
    const v = q.get("via") === "proof-statements" ? null : q.get("via"), via = v && (!known.via || known.via(v)) ? { via: v } : {};
    if (v && !via.via) console.warn("area-selection.js: unknown kind via=" + v + " in the address, left out");
    for (const [kind, k, d] of order) {
      const key = q.get(k);
      if (key && known[kind] && known[kind](key)) {
        if (kind === "node" && q.get("recursive") === "1") {
          return proofGraphTarget(key, /^\d+$/.test(q.get("rproof") || "") ? +q.get("rproof") : 0);
        }
        return Object.assign({ kind, key, dir: q.get(d) === "out" ? "out" : "in" }, kind === "area" && q.get("bands") === "1" ? { bands: true } : {}, via);
      }
    }
    const key = q.get("analogy"), pair = q.get("pair");
    if (key && known.analogy && known.analogy(key)) return Object.assign({ kind: "analogy", key, dir: "in" }, pair && known.pair && known.pair(key, pair) ? { pair } : {});
    return null;
  }
  // the goal of the zoom button of the area (zoomGoals of area-zoom.js): a node goes to its subarea (without one to its area),
  // a subarea and an area to themselves in their area, a group and the landscape without an area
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
  // ------------------------------------------------------------ the click on a group, an area or a subarea (todo B1122)
  // User, 10 December 2026 (decisions 1 a to 5 a): a click selects the object and tones down everything outside it, as the
  // other areas in focus (the drawer area-select-dim.js); it moves the view only when the object is not seen well enough, and
  // never changes the zoom. The card opens only with the double click (todo B1142, for every object).
  const DIM_KINDS = new Set(["group", "area", "subarea"]);
  // whether the place a = { area, folder, ci } of a node or a point (ci null: the area itself) lies inside the object t
  function contains(t, a, info) {
    if (!t || !a) return false;
    if (t.kind === "group") return info.groupOfArea(a.area) === t.key;
    if (t.kind === "area") return a.area === t.key;
    if (t.kind === "subarea") return a.ci == null || a.ci < 0 ? a.folder === info.folderOfSub(t.key) : a.folder + "|" + a.ci === t.key;
    return false;
  }
  // whether a click on t ends the focus on the area of folder focus (decision 3 b): t lies outside the area in focus and does
  // not contain it (another area, a subarea of another area, a group without the area in focus); the zoom stays
  function endsFocus(t, focus, info) {
    if (!focus || !t) return false;
    if (t.kind === "area") return info.folderOfArea(t.key) !== focus;
    if (t.kind === "subarea") return info.folderOfSub(t.key) !== focus;
    if (t.kind === "group") return info.groupOfArea(info.areaOfFolder(focus)) !== t.key;
    return false;
  }
  // The move that brings the box B of an object into the free picture F at the same zoom (decision 5 a), boxes { x0, y0, x1, y1 }
  // in pixels: none (null) when at least half of B lies in F or B covers at least half of F; else the centre of B goes to the
  // centre of F, on each axis only so far that the edge of the map M comes at most rim px into F (as the rule of a node, todo
  // B929). Returns { dx, dy }, the shift of the picture in pixels, or null.
  const REVEAL_RIM = 40;
  function boxShift(B, F, M, rim = REVEAL_RIM) {
    const size = (r) => Math.max(0, r.x1 - r.x0) * Math.max(0, r.y1 - r.y0);
    const I = { x0: Math.max(B.x0, F.x0), y0: Math.max(B.y0, F.y0), x1: Math.min(B.x1, F.x1), y1: Math.min(B.y1, F.y1) };
    const a = size(I), aB = size(B), aF = size(F);
    if (!(aB > 0) || !(aF > 0) || a >= 0.5 * aB || a >= 0.5 * aF) return null;
    let dx = (F.x0 + F.x1) / 2 - (B.x0 + B.x1) / 2, dy = (F.y0 + F.y1) / 2 - (B.y0 + B.y1) / 2;
    const limit = (d, m0, m1, f0, f1) => (d > 0 ? Math.min(d, Math.max(0, f0 + rim - m0)) : Math.max(d, Math.min(0, f1 - rim - m1)));
    if (M) { dx = limit(dx, M.x0, M.x1, F.x0, F.x1); dy = limit(dy, M.y0, M.y1, F.y0, F.y1); }
    return Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5 ? null : { dx, dy };
  }
  const SEL = { DIM_KINDS, contains, endsFocus, boxShift, REVEAL_RIM, analogyTarget, FILL_SHARE, NODE_ZOOM, HOVER_DELAY, DOUBLE_WAIT, same, proofGraphTarget, proofOnMapShows, inFocusSub, viaOf, defaultDir, afterClick, toHash, fromHash, goal };
  if (typeof window !== "undefined") window.AREA_SELECTION = SEL;
  if (typeof module !== "undefined") module.exports = SEL;
})();
