// The actions of graphs/ACTIONS.md on the page graphs/areas.html (todo B558.5, plan reports/B558 2026-11-20 Tabelle der
// Aktionen/plan.md, tasks 3 and 4, decisions T4 to T7). This module reads and writes the settings of the page by the names
// of area-settings.js and calls the pure transition of area-actions.js in one place: writeHash of area-graph-address.js calls
// settle before it puts the address together (T4), so that no way of changing a setting can miss it (R8). The controls
// themselves only set their own field (T5, raw setters); everything an action changes besides follows from the table.
//   State: state.auto, the one memory of the actions (R1); it is not in the address but in every entry of the history (T6).
//   api (window.AREA_ACTIONS_RUN.create(deps)):
//     snapshot()    every setting and fact as a plain value (strings, the origin as a plain object)
//     put(name, v)  writes one setting into its field, without consequences
//     settle()      "busy" while values are put, "none" when nothing changed, "applied" when values were put: then the
//                   picture follows once (deps.applyTransition, deps.zEffects) and the address is written (deps.writeHash)
//     mark(event)   an event for the next settle (event:reveal-theorem, event:reveal-concept)
//     memo(), adopt(auto)   the memory; adopt takes the memory of an entry of the history, or without one (a link, a
//                   bookmark) makes every row whose Start holds running, with the settings of the start page as the values
//                   before, so that closing what the link opened shows the start page (AREA_ACTIONS.adopt, todo B1209)
//   deps: state, Z, applyTransition(r), writeHash(), update(); the facts: roadmap(), multi() ("none", "areas"),
//         related() (a group of Related areas side by side, todo B641), central() (the list chosen names central
//         nodes, todo B610.8); the drawing after a change of fields of Z: setAllNodes(on), applyChoice(),
//         updateMapNodes(), syncNodeBoxes(), showInterior(), setChoice(kinds, inner), setSubareas(on), syncExplore(),
//         syncTimeline(); the origin (T7): getOrigin(), putOrigin(o) (optional)
// Loaded after area-actions.js and before area-toolbar-*.js (list extra of tests/make-overview.js); created by area-zoom.js.
(function () {
  "use strict";
  const GROUPS = window.AREA_SETTINGS.ENTITY_GROUPS.concat(["subareas", "edges"]);
  const DISPLAY = ["subregions", "classNames", "names"];
  function create(deps) {
    const { state, Z } = deps;
    const S = window.AREA_SETTINGS, A = window.AREA_ACTIONS, FD = window.AREA_FILTERS.DEFAULTS;
    const onOff = (b) => (b ? "on" : "off");
    let busy = false, event = null, depth = 0;
    function snapshot() {
      const s = {};
      GROUPS.forEach((g) => { s["show:" + g] = onOff(state.show.has(g)); });
      s.orphans = onOff(state.hideOrphans);
      s.allNodes = onOff(Z.allNodes);
      s.allEdges = onOff(Z.allEdges);
      s.areas = onOff(!state.areasOff);
      s.edgeKind = [...state.kinds][0];
      s.imp = String(Z.imp);
      s.diff = String(Z.diff);
      Object.keys(FD).forEach((k) => { const v = Z.facets[k]; s["facet:" + k] = v == null || v === FD[k] ? "none" : String(v); });
      s.subregions = onOff(state.subregions);
      s.classNames = onOff(state.classNames);
      s.names = onOff(state.names);
      s.subs = onOff(Z.subs !== false);
      s.inner = Z.inner;
      s.kinds = String(Z.kinds);
      s.origin = deps.getOrigin ? deps.getOrigin() : "none";
      return S.derive(Object.assign(s, facts()));
    }
    function facts() {
      const sel = state.selection, kind = sel ? sel.kind : "none";
      return {
        focus: onOff(Z.folder), focusSub: onOff(Z.folder && Z.sub != null),
        selection: ["node", "area", "subarea", "group", "analogy"].includes(kind) ? kind : "none",
        multi: deps.multi ? deps.multi() : "none",
        roadmap: onOff(deps.roadmap && deps.roadmap()),
        related: onOff(deps.related && deps.related()),
        central: onOff(deps.central && deps.central()),
        layout: state.layout === "circle" ? "circle" : state.layout === "matrix" ? "matrix" : "map",
      };
    }
    // the picture after a change of fields of Z, as after their own controls (the effects of setFacet, setChoice, the chips of
    // importance and difficulty, "Show all nodes" and the subareas in focus)
    function zEffects(names) {
      const inner = names.includes("inner") || names.includes("kinds");
      if (inner) deps.setChoice(Z.kinds, Z.inner);
      if (names.includes("subs")) deps.setSubareas(Z.subs !== false);
      if (names.includes("allNodes")) { const b = document.querySelector("button[data-allnodes]"); if (b) b.classList.toggle("an", !!Z.allNodes); }
      const filtered = names.some((n) => n === "imp" || n === "diff" || n === "allNodes" || n === "allEdges" || n.startsWith("facet:"));
      if (filtered) {
        if (Z.folder && !Z.anim) { if (names.includes("facet:until")) deps.showInterior(); else deps.applyChoice(); }
        if (!Z.folder) deps.updateMapNodes();
        deps.syncNodeBoxes();
        if (names.includes("facet:person") || names.includes("facet:lists")) deps.syncExplore();
        if (names.includes("facet:until")) deps.syncTimeline();
      }
      deps.update();
    }
    // one setting into its field; returns the key of the redrawing: a key of applyTransition (a group, "areas", "uses",
    // "subregions", "classNames") or a name of zEffects
    function put(name, v) {
      const on = v === "on";
      if (name.startsWith("show:")) { const g = name.slice(5); if (on) state.show.add(g); else state.show.delete(g); return { show: g }; }
      if (name === "areas") { state.areasOff = !on; return { show: "areas" }; }
      if (name === "orphans") { state.hideOrphans = on; return { show: "orphans" }; }
      // the setting is the first kind (todo B1392: several kinds at once); a kind switched on already stays where it is
      if (name === "edgeKind") { if ([...state.kinds][0] !== v) { state.kinds = new Set([v]); state.kindAdded = {}; } return { show: "uses" }; }
      if (name === "subregions") { state.subregions = on; return { show: "subregions" }; }
      if (name === "classNames") { state.classNames = on; return { show: "classNames" }; }
      if (name === "names") { state.names = on; return { show: "names" }; }
      if (name === "origin") { if (deps.putOrigin) deps.putOrigin(v); return { z: "origin" }; }
      if (name === "allNodes") { deps.setAllNodes(on); return { z: "allNodes" }; }
      if (name === "allEdges") { Z.allEdges = on; return { z: "allEdges" }; }
      if (name === "imp") { Z.imp = v; return { z: "imp" }; }
      if (name === "diff") { Z.diff = v; return { z: "diff" }; }
      if (name === "subs") { Z.subs = on; return { z: "subs" }; }
      if (name === "inner") { Z.inner = v; return { z: "inner" }; }
      if (name === "kinds") { Z.kinds = v; return { z: "kinds" }; }
      if (name.startsWith("facet:")) { const k = name.slice(6); Z.facets[k] = v === "none" ? FD[k] : window.AREA_FILTERS.norm(k, v); return { z: name }; }
      console.warn("area-actions-run.js: no field for the setting " + name);
      return {};
    }
    function settle() {
      if (busy) return "busy";
      // before the first address is read there is no memory yet (adopt in readHash of area-graph-address.js)
      if (!state.auto) return "none";
      // the address written after values were put settles once more; a table whose rows keep changing each other stops here
      if (depth > 2) { console.warn("area-actions-run.js: settle called again and again, stopped"); return "none"; }
      const rows = (window.AREA_ACTIONS_DATA && window.AREA_ACTIONS_DATA.rows) || [];
      let memo = state.auto || A.emptyMemo();
      const done = [];
      busy = true;
      try {
        // the facts of the page follow the values put only after they are written: a second round
        for (let round = 0; round < 3; round++) {
          const r = A.settle(memo, rows, snapshot(), { event });
          event = null;
          r.warnings.forEach((w) => console.warn(w));
          memo = r.memo;
          if (!r.puts.length) break;
          r.puts.forEach(([name, v]) => done.push([name, v, put(name, v)]));
          memo.last = snapshot();
        }
        state.auto = memo;
        if (!done.length) return "none";
        redraw(done);
      } finally { busy = false; }
      depth++;
      try { deps.writeHash(); } finally { depth--; }
      return "applied";
    }
    // the picture once after all values put: the buttons, groups and settings of the picture by applyTransition (with the
    // groups switched on and off for the yellow ring, todo B175, plan F3 A), the fields of Z by zEffects
    function redraw(done) {
      const last = new Map(done.map(([name, v, k]) => [name, [v, k]]));
      const changed = [], on = [], off = [], z = [];
      last.forEach(([v, k], name) => {
        if (k.show && !changed.includes(k.show)) changed.push(k.show);
        if (k.show && name.startsWith("show:")) (v === "on" ? on : off).push(k.show);
        if (k.z && !z.includes(k.z)) z.push(k.z);
      });
      if (z.length) zEffects(z);
      if (changed.length) deps.applyTransition({ changed, on, off });
    }
    // the settings of the start page (START_SHOW and the defaults of area-graph-address.js, area-zoom.js and area-filters.js):
    // the values before of the rows a link begins (todo B1209); the facts and the settings not named stay as they are
    function home() {
      const s = {};
      GROUPS.forEach((g) => { s["show:" + g] = onOff(g === "statements"); });
      s.orphans = "off";
      s.allNodes = "off";
      s.allEdges = "on";
      s.imp = String(window.AREA_FILTERS.LEVEL_DEFAULTS.imp);
      s.diff = String(window.AREA_FILTERS.LEVEL_DEFAULTS.diff);
      Object.keys(FD).forEach((k) => { s["facet:" + k] = "none"; });
      s.origin = "none";
      return s;
    }
    // unstated: the settings the address does not state (AREA_ACTIONS.adopt, todo B725)
    function adopt(auto, unstated) {
      const rows = (window.AREA_ACTIONS_DATA && window.AREA_ACTIONS_DATA.rows) || [];
      // an event marked while the address was read (an analogy of the address selected) stays for the settle that follows
      state.auto = auto && Array.isArray(auto.active) ? JSON.parse(JSON.stringify(auto)) : A.adopt(rows, snapshot(), { unstated: unstated || [], home: home() });
    }
    return { snapshot, put, settle, mark: (e) => { event = e; }, memo: () => state.auto, adopt, busy: () => busy, DISPLAY };
  }
  window.AREA_ACTIONS_RUN = { create, DISPLAY };
})();
