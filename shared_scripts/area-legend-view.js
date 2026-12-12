// The open and highlighted entries of the legend of areas.html as a function of the state alone (todo B246, 12 November 2026;
// spec reports/B246 B160 2026-11-12 Legende fertig/spec.md, rules L1–L5a; user: "endlich garantieren, dass die Legende immer
// nur genauso weit aufgeklappt ist, wie es für das ausgewählt Gebiet oder den ausgewählten Knoten nötig ist - bei mehrfach
// auswahl entsprechend"). Pure, without the DOM; area-legend.js applies it at one place (syncLegend).
//
// legendView(input) -> { open, bold, marked } (each a Set of strings)
//   input.rows    [{ group, folder, unit }]   the areas the legend contains, in its order (in the proof tree only those of
//                                             the trees, L5a)
//   input.nodes   [{ folder, ci }]           the selected node, or all nodes of the tree or grid; ci the index of its
//                                             subarea (−1 "Other" in the tree) or null (no subarea)
//   input.picked  null | { kind: "group", key } | { kind: "area", folder } | { kind: "subarea", folder, ci }
//   input.focus   [folder]                   the area in focus (always a target, besides the rest)
//   input.side    [folder]                   the areas side by side (always targets, besides the rest)
//   input.focusSub null | index              the subarea in focus of the area in focus (todo B535)
//   input.tree    boolean                    the proof tree or the grid is shown: nothing in italics (decision of the
//                                             coordinator to question 1 of the plan)
//   input.subregions boolean                 the switch "Subareas" of the legend is on (todo B535): the legend contains the
//                                             subareas of every area (hasSubs below)
// Keys: open "<group key>" and "a:<folder>"; bold and marked "g:<group>", "a:<unit>", "s:<folder>|<ci>".
//   targets   the nodes, else the picked object; always the area in focus and the areas side by side
//   open      exactly the way to the targets (L3): a node its group and, with a subarea, its area; a subarea group and area; an
//             area its group; a group itself; the area in focus its group and itself (its subareas shown); an area side by side its
//             group (its subareas closed; todo B227: "genau bis zu den beiden ausgewählten aufgeklappt"). Without a target nothing:
//             the legend is the short list of the groups (todo B772.1.3, after variant A "Atlas")
//   bold      the picked object, the area in focus and the areas side by side (fett und grau hinterlegt, L4)
//   marked    the subarea, else the area, of each selected node (kursiv mit "•", L4); none in the tree
(function () {
  "use strict";
  // whether the legend contains the subareas of the area of folder (todo B535, decision 4 of the plan; user, 18 November 2026:
  // "Wenn ON zeigt Legende auch Teilgebiet, wenn OFF nicht"): in the proof tree and the grid always, with the switch "Subareas"
  // (input.subregions) for every area, else only for the area in focus and the areas side by side. Without them an area has no
  // triangle, a selected node or subarea of it marks the area itself.
  function hasSubs(input, folder) {
    return !!input.tree || !!input.subregions || (input.focus || []).includes(folder) || (input.side || []).includes(folder);
  }
  function legendView(input) {
    const rows = input.rows || [], nodes = input.nodes || [], picked = input.picked || null, focus = input.focus || [], side = input.side || [];
    const groupOf = new Map(rows.map((r) => [r.folder, r.group])), unitOf = new Map(rows.map((r) => [r.folder, r.unit]));
    const open = new Set(), bold = new Set(), marked = new Set();
    const openGroup = (f) => { if (groupOf.has(f)) open.add(groupOf.get(f)); };
    const subs = (f) => hasSubs(input, f);
    nodes.forEach((n) => {
      openGroup(n.folder);
      const sub = n.ci != null && subs(n.folder);
      if (sub) open.add("a:" + n.folder);
      if (!input.tree) marked.add(sub ? "s:" + n.folder + "|" + n.ci : "a:" + unitOf.get(n.folder));
    });
    if (!nodes.length && picked) {
      if (picked.kind === "group") {
        open.add(picked.key); bold.add("g:" + picked.key);
      } else if (picked.kind === "area") {
        openGroup(picked.folder); bold.add("a:" + unitOf.get(picked.folder));
      } else if (picked.kind === "subarea") {
        openGroup(picked.folder);
        if (subs(picked.folder)) { open.add("a:" + picked.folder); bold.add("s:" + picked.folder + "|" + picked.ci); } else bold.add("a:" + unitOf.get(picked.folder));
      }
    }
    focus.forEach((f) => { openGroup(f); open.add("a:" + f); bold.add("a:" + unitOf.get(f)); });
    // the subarea in focus (todo B535): bold, its area is open as the area in focus
    if (focus.length && input.focusSub != null) bold.add("s:" + focus[0] + "|" + input.focusSub);
    side.forEach((f) => { openGroup(f); bold.add("a:" + unitOf.get(f)); });
    return { open, bold, marked };
  }
  const api = { legendView, hasSubs };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.AREA_LEGEND_VIEW = api;
})();
