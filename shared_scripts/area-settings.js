// The settings of graphs/areas.html that an action may set, and the facts it may read (todo B558.4, plan reports/B558
// 2026-11-20 Tabelle der Aktionen/plan.md, section "Datenmodell"). One table: the generator tests/make-actions.js checks
// every name and value of graphs/ACTIONS.md against it, area-actions.js compares values with same, area-actions-run.js reads
// and writes the settings of the page by these names. No DOM: the file also loads in Node (tests/test-make-actions.js).
//   SETTINGS   [{ name, values, control }]: values "bool" (on, off), a list of words, "levels" ("all" or levels 1 to 5 as
//              "4,5"), "facet" (a value of AREA_FILTERS.norm, "none" for its default), "kinds" ("all", "none" or kinds of
//              concepts separated by commas) or "origin" (only "none" can be set: no focus, no selection, no info card)
//   FACTS      [{ name, values, control }]: names that can be read in Start and End, not set
//   WHERE      the words of the column Where: map-layout (layout Map, not Circle or Matrix), not-focus, not-roadmap
//   resolve(name)          { kind: "setting" | "fact", base, arg, spec } or null; "show:theories" gives base "show",
//                          arg "theories"; "facet:proofdiff" base "facet", arg "proofdiff"
//   parseValue(name, text) { ok: true, value } or { ok: false, error }: the value in its normal form
//   same(name, a, b)       whether two values of a setting are equal; "origin": both without focus, selection and card,
//                          or the same object
//   derive(snap)           the facts that follow from settings alone (entities, entitiesBlockSubareas), recomputed after
//                          every pass of area-actions.js (a new object; the other fields copied)
//   whereHolds(word, snap) whether a word of the column Where holds in a snapshot
// Loaded after area-filters.js (read at the time of a call) and before area-actions.js (list extra of tests/make-overview.js).
(function () {
  "use strict";
  const G = typeof window !== "undefined" ? window : globalThis;
  const filters = () => {
    if (!G.AREA_FILTERS && typeof require === "function") G.AREA_FILTERS = require("./area-filters.js");
    return G.AREA_FILTERS;
  };
  const ENTITY_GROUPS = ["concepts", "statements", "conjectures", "proofs", "methods", "theories"];
  const EDGE_KINDS = ["def", "stmt", "proof", "method", "theory", "analogy", "conditional"];
  const SETTINGS = [
    ...ENTITY_GROUPS.concat(["subareas"]).map((g) => ({ name: "show:" + g, values: "bool", control: "button " + g[0].toUpperCase() + g.slice(1) + " of the row Nodes (state.show)" })),
    { name: "show:edges", values: "bool", control: "a segment of the panel Relations switched on (state.show, todo B985)" },
    { name: "orphans", values: "bool", control: "switch Hide orphans of the pane Relations (state.hideOrphans; todo B612, B928)" },
    { name: "allNodes", values: "bool", control: "button Show all nodes (Z.allNodes)" },
    { name: "allEdges", values: "bool", control: "switch Show all edges of the pane Relations (Z.allEdges; todo B1056)" },
    { name: "areas", values: "bool", control: "check box Show points of the areas (not state.areasOff)" },
    { name: "edgeKind", values: EDGE_KINDS, control: "segment of the row Edges (state.kinds)" },
    { name: "imp", values: "levels", control: "chips ★ of the toolbar (Z.imp)" },
    { name: "diff", values: "levels", control: "chips ● of the toolbar (Z.diff; todo B697)" },
    { name: "facet:<key>", values: "facet", control: "a facet of the panel Filters (Z.facets)" },
    { name: "subregions", values: "bool", control: "switch Show subareas of the legend (state.subregions)" },
    { name: "classNames", values: "bool", control: "the names of the subareas, switched with Show labels of the pane Nodes (state.classNames)" },
    { name: "names", values: "bool", control: "switch Show names of the pane Areas (state.names; todo B840)" },
    { name: "subs", values: "bool", control: "the subareas of the area in focus (Z.subs)" },
    { name: "inner", values: ["both", "concepts", "theorems"], control: "the kinds of nodes in focus (Z.inner)" },
    { name: "kinds", values: "kinds", control: "the kinds of concepts (Z.kinds)" },
    { name: "origin", values: "origin", control: "the view: focus, subarea in focus, info card and selection" },
  ];
  const FACTS = [
    { name: "entities", values: "bool", control: "a group of entities is on" },
    { name: "entitiesBlockSubareas", values: "bool", control: "a group of entities is on that may not stand beside Subareas" },
    { name: "analogyOverview", values: "bool", control: "the edge kind Analogy switched on" },
    { name: "focus", values: "bool", control: "an area is in focus" },
    { name: "focusSub", values: "bool", control: "a subarea of the area in focus is in focus" },
    { name: "selection", values: ["none", "node", "area", "subarea", "group", "analogy"], control: "the kind of the selected object" },
    { name: "multi", values: ["none", "areas", "proofs"], control: "areas side by side or the grid of the proof trees" },
    { name: "roadmap", values: "bool", control: "the road map view is drawn" },
    { name: "related", values: "bool", control: "a group of Related areas of Explore stands side by side (todo B641)" },
    { name: "central", values: "bool", control: "the list chosen in Explore names central nodes (field central of collections.js, todo B610.8)" },
    { name: "layout", values: ["map", "circle", "matrix"], control: "the layout of the areas" },
  ];
  const WHERE = ["map-layout", "not-focus", "not-roadmap"];
  const byName = new Map(SETTINGS.filter((s) => !s.name.includes("<")).map((s) => [s.name, s]));
  const factByName = new Map(FACTS.map((f) => [f.name, f]));
  function resolve(name) {
    const n = String(name || ""), i = n.indexOf(":"), base = i < 0 ? n : n.slice(0, i), arg = i < 0 ? null : n.slice(i + 1);
    if (factByName.has(n)) return { kind: "fact", base, arg, spec: factByName.get(n) };
    if (byName.has(n)) return { kind: "setting", base, arg, spec: byName.get(n) };
    if (base === "facet" && arg) {
      const F = (filters().FACETS || []).find((x) => x.key === arg);
      if (F && "def" in F) return { kind: "setting", base, arg, spec: SETTINGS.find((s) => s.name === "facet:<key>") };
    }
    return null;
  }
  const LEVELS = ["1", "2", "3", "4", "5"];
  const ok = (value) => ({ ok: true, value });
  const bad = (text, name) => ({ ok: false, error: "unknown value " + text + " for " + name });
  function parseValue(name, text) {
    const r = resolve(name), t = String(text == null ? "" : text).trim();
    if (!r) return { ok: false, error: "unknown setting " + name };
    const v = r.spec.values;
    if (v === "bool") return t === "on" || t === "off" ? ok(t) : bad(t, name);
    if (Array.isArray(v)) return v.includes(t) ? ok(t) : bad(t, name);
    if (v === "levels") {
      if (t === "all") return ok("all");
      const ls = t.split(",");
      if (!ls.length || ls.some((l) => !LEVELS.includes(l))) return bad(t, name);
      const on = LEVELS.filter((l) => ls.includes(l));
      return ok(on.length === 5 ? "all" : on.join(","));
    }
    if (v === "kinds") return /^(all|none|[a-z-]+(,[a-z-]+)*)$/.test(t) ? ok(t) : bad(t, name);
    if (v === "origin") return t === "none" ? ok("none") : bad(t, name);
    if (v === "facet") {
      if (t === "none") return ok("none");
      const n = filters().norm(r.arg, t), F = filters().FACETS.find((x) => x.key === r.arg);
      if (n === undefined || n === F.def || String(n) !== t) return bad(t, name);
      return ok(t);
    }
    return bad(t, name);
  }
  // an origin without focus, selection and info card (T7 of the plan: the cut-out of the view does not count)
  const originNone = (o) => o == null || o === "none" || (typeof o === "object" && !o.folder && !o.selection && !o.card);
  function same(name, a, b) {
    if (name === "origin") {
      if (originNone(a) || originNone(b)) return originNone(a) === originNone(b);
      return JSON.stringify(a) === JSON.stringify(b);
    }
    return String(a) === String(b);
  }
  // Theories beside Subareas only with the kind of edges "analogy" (todo B566; beside of area-show-rules.js)
  function derive(snap) {
    const out = Object.assign({}, snap), on = (g) => snap["show:" + g] === "on";
    out.entities = ENTITY_GROUPS.some(on) ? "on" : "off";
    const overview = snap.edgeKind === "analogy" && on("edges");
    out.analogyOverview = overview ? "on" : "off";
    out.entitiesBlockSubareas = ENTITY_GROUPS.some((g) => on(g) && !(g === "theories" && snap.edgeKind === "analogy") && !(overview && ["methods", "conjectures"].includes(g))) ? "on" : "off";
    return out;
  }
  function whereHolds(word, snap) {
    if (word === "map-layout") return snap.layout === "map";
    if (word === "not-focus") return snap.focus !== "on";
    if (word === "not-roadmap") return snap.roadmap !== "on";
    return false;
  }
  const api = { ENTITY_GROUPS, EDGE_KINDS, SETTINGS, FACTS, WHERE, resolve, parseValue, same, originNone, derive, whereHolds };
  if (typeof window !== "undefined") window.AREA_SETTINGS = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
