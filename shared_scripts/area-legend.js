// Legends of graphs/areas.html (todo B150, 9 November 2026): taken out of area-graph.js and area-zoom.js.
// - groups: the one legend of the page at the top left of the picture, for the map, the area in focus and the areas side by
//   side (todo B246, rule L6: one legend, the same code), and the small world map (todo B160) fixed at the lower left of the
//   picture (todos B300, B306). The window of the proof graph leaves both as they are (todo B584; user, 20 November 2026:
//   "Keine gedoppelte Legende, wir fassen diese durch Öffnen eines Beweises erst mal nicht an").
//   One list without tabs (todo B1123; user, 10 December 2026: "wir brauchen nicht mehr Less und More"): the groups ▸ areas ▸
//   subareas, opened only by their arrows, and below them the shapes of the nodes, the groups of shapes with subtypes opened by
//   their arrows (area-legend-keys.js). No buttons Expand, Collapse, Select several (several areas: Ctrl-click, rule ctrlArea
//   of area-multi-rules.js) and no marks. No explanation of the landscapes, textures, mountains or buildings (todo B1092; user,
//   9 December 2026: "Vorerst kommen Gebäude, Berge und Texturen nicht in die Legende: zu wenig 'natürliche Semantik'").
//
// Interface: window.AREA_LEGEND.<factory>(deps). deps is a plain object without getters (todo B164: stage 19 for depth,
// stage 29 for groups, 11 November 2026). Each factory takes its members at the start with const { … } = deps.
//   groups(deps), called from area-graph.js:
//     deps: AL, areaTip, box, esc, G, groupOutlines, GROUPS, hooks, moveTip, sizes, state, svg, tip, writeHash; the click rule
//     (area-select.js) through the hooks selectClick, openTarget, hoverTarget, leaveTarget; the targets through
//     selectedEntity, focusFolder, multiFolders
//     returns: legend, syncLegend, drawLegend
(function () {
  "use strict";

// ---- groups: the legend
function groups(deps) {
  const { AL, areaTip, box, esc, G, groupOutlines, GROUPS, hooks, moveTip, sizes, state, svg, tip, writeHash } = (window.AREA_DEPS || ((d) => d))(deps, "area-legend.js");
  // ------------------------------------------------------------ the legend (user, 7 November 2026; todo B246)
  // One row per group with its colour and name, opened by ▸ to its areas (symbol and name) and their subareas. On the map the
  // rows follow the click rule as their objects on the map (todo B189, area-select.js): hovering lights the outline with the
  // tooltip, a click selects, a right click opens the context menu (todo B487), a double click enlarges.
  // Which entries are highlighted is a function of the state alone (legendView of area-legend-view.js, rules L1–L5a of the
  // spec reports/B246 B160 2026-11-12 Legende fertig/spec.md); syncLegend is the one place that applies it. Entries open only
  // by their arrows and stay so (todo B1123: "Ausklappen aber nur bei Klick auf den Pfeil, nicht auf den Gruppennamen"); a
  // highlighted entry inside a closed one marks the nearest row shown. Only the folding of the whole legend is kept in the
  // browser.
  const legend = document.createElement("div");
  legend.className = "legende-gruppen schwebe-karte";
  box.appendChild(legend);
  const LG_FOLD_KEY = "areas-legend-folded";
  // folded unless the reader has opened it in this browser (todo B1191; user, 13 December 2026: "Legende ist offen, soll aber zu sein")
  let lgFolded = (() => { try { return localStorage.getItem(LG_FOLD_KEY) !== "0"; } catch (e) { return true; } })();
  // lgOpen: the open entries ("<group>", "a:<folder>"), shapesOpen: the open groups of shapes; cur: the last view applied
  const lgOpen = new Set(), shapesOpen = new Set();
  let cur = null, drawnRows = "";
  const tri = (open) => `<svg width="14" height="14" viewBox="0 0 14 14"><path d="${open ? "M1.5 4H12.5L7 11.5Z" : "M4 1.5V12.5L11.5 7Z"}" fill="currentColor"/></svg>`;
  const unitOf = (folder) => [...G.units.areas.values()].find((x) => x.folder && x.folder.folder === folder);
  const classes = (f) => (hooks.classesOf ? hooks.classesOf(f) : []);
  // Todo B138 (user, 7 November 2026: "Legende auch nach Gebietsfarbe einfärben"): the tone of the area on the map as a small
  // field before its name
  const tone = (u) => {
    const t = hooks.toneOf ? hooks.toneOf(u.folder.folder) : null;
    if (t == null) return "";
    return `<svg class="lg-ton" viewBox="0 0 12 12"><rect x=".5" y=".5" width="11" height="11" rx="2" fill="#fff"/><rect x=".5" y=".5" width="11" height="11" rx="2" fill="${u.F.pale}" fill-opacity=".16"/><rect x=".5" y=".5" width="11" height="11" rx="2" fill="${u.F.color}" fill-opacity="${t}" stroke="${u.F.color}" stroke-opacity=".7"/></svg>`;
  };
  // ------------------------------------------------------------ the rows
  // rowsOf() -> [{ key, name, color, count, areas: [{ folder, unit, label, sym, tone, count, subs: [{ ci, title, fill }] }] }]:
  // all groups, areas and subareas
  function rowsOf() {
    const groups = GROUPS.areas.filter((g) => g.F && !g.F.gray);
    // every area opens to its subareas by its arrow (todo B1123: "Ausklappen auch bis Subareas-Ebene")
    return groups.map((g) => ({ key: g.F.key, name: g.F.name, color: g.F.color, count: null, areas: g.filter((u) => u.folder).map((u) => ({
      folder: u.folder.folder, unit: u.key, label: u.label, sym: AL.pointSvg(u.folder.folder, u.F.color), tone: tone(u), count: null,
      subs: classes(u.folder.folder).map((c, ci) => ({ ci, title: c.title, fill: c.fill })),
    })) }));
  }
  // ------------------------------------------------------------ drawing
  // the switch "Subarea regions" stands only in the pane "Areas" of the tabs (todo B839; user, 30 November 2026: "subarea regions
  // aus Legende raus")
  function build(R) {
    sizes.invalidate();
    if (!AL) { legend.hidden = true; return; }
    const num = (n) => (n == null ? "" : ` <span class="pt-zahl">${n}</span>`);
    legend.classList.toggle("zu", lgFolded);
    const LK = window.AREA_LEGEND_KEYS;
    // the head with the fold; under it one scrolling body: the groups, then the shapes (todo B1123)
    const AD = window.AREA_DATA, used = AD && AD.drawKindsUsed ? AD.drawKindsUsed() : undefined;
    legend.innerHTML = `<div class="lg-kopf schwebe-kopf"><button data-lg="fold" class="lg-falten">${tri(!lgFolded)}<span>Legend</span></button></div>` +
      `<div class="lg-koerper"><div class="lg-liste">` + R.map((g) => `<div class="lg-gruppe" data-group="${g.key}"><button class="lg-auf">${tri(lgOpen.has(g.key))}</button><i style="background:${g.color}"></i><span>${esc(g.name)}${num(g.count)}</span></div>` +
      `<div class="lg-gebiete"${lgOpen.has(g.key) ? "" : " hidden"}>${g.areas.map((a) => {
        const open = lgOpen.has("a:" + a.folder);
        return `<div class="lg-gebiet" data-unit="${a.unit}" data-folder="${a.folder}">${a.subs.length ? `<button class="lg-auf lg-auf-gebiet" data-area="${a.folder}">${tri(open)}</button>` : `<span class="lg-leer"></span>`}${a.sym}${a.tone}<span>${esc(a.label)}${num(a.count)}</span></div>` +
          (a.subs.length ? `<div class="lg-klassen"${open ? "" : " hidden"}>${a.subs.map((c) => `<div class="lg-klasse" data-folder="${a.folder}" data-ci="${c.ci}">${c.fill ? `<i style="background:${c.fill}"></i>` : ""}<span>${esc(c.title)}</span></div>`).join("")}</div>` : "");
      }).join("")}</div>`).join("") + `</div>${LK.shapesHtml(shapesOpen, used)}</div>`;
  }
  // the classes of the highlighted entries (bold and underlaid; in italics with a dot), the selected group on the map, the
  // small world map, and the first highlighted entry scrolled into the list. An entry inside a closed one gives its class to
  // the nearest row shown (its area, else its group; todo B1123)
  function paint(view) {
    sizes.invalidate();
    const key = (x) => (x.classList.contains("lg-klasse") ? "s:" + x.dataset.folder + "|" + x.dataset.ci : x.classList.contains("lg-gebiet") ? "a:" + x.dataset.unit : "g:" + x.dataset.group);
    const shownRow = (x) => { while (x && !x.getClientRects().length) { const box = x.parentElement.closest(".lg-klassen, .lg-gebiete"); x = box ? box.previousElementSibling : null; } return x; };
    const rows = [...legend.querySelectorAll(".lg-gruppe, .lg-gebiet, .lg-klasse")];
    rows.forEach((x) => x.classList.remove("gewaehlt", "verwandt"));
    rows.forEach((x) => { const k = key(x), b = view.bold.has(k), m = view.marked.has(k); if (!b && !m) return; const y = shownRow(x) || x; if (b) y.classList.add("gewaehlt"); else if (!y.classList.contains("gewaehlt")) y.classList.add("verwandt"); });
    const S = state.selection, sg = S && S.kind === "group" ? S.key : null;
    svg.querySelectorAll(".gruppe-flaeche").forEach((p) => p.classList.toggle("gewaehlt", !!sg && p.dataset.group === sg));
    groupOutlines();
    const list = legend.querySelector(".lg-koerper"), first = legend.querySelector(".lg-liste .gewaehlt, .lg-liste .verwandt");
    if (list && first) {
      const lr = list.getBoundingClientRect(), fr = first.getBoundingClientRect();
      if (fr.top < lr.top + 4) list.scrollTop -= lr.top + 4 - fr.top + 30;
      else if (fr.bottom > lr.bottom - 4) list.scrollTop += fr.bottom - (lr.bottom - 4) + 30;
    }
  }
  // ------------------------------------------------------------ the one application of legendView (L1)
  // its input from the state: the rows the legend contains; the selected node (its area and subarea), else the object selected;
  // the area in focus and the areas side by side
  function legendInput() {
    const R = rowsOf(), rows = R.flatMap((g) => g.areas.map((a) => ({ group: g.key, folder: a.folder, unit: a.unit })));
    const S = state.selection, se = S && S.kind === "node" && hooks.selectedEntity ? hooks.selectedEntity() : null;
    const au = S && S.kind === "area" ? G.units.areas.get(S.key) : null;
    const picked = !S ? null : S.kind === "group" ? { kind: "group", key: S.key } : au && au.folder ? { kind: "area", folder: au.folder.folder }
      : S.kind === "subarea" ? { kind: "subarea", folder: String(S.key).split("|")[0], ci: +String(S.key).split("|")[1] } : null;
    const ff = hooks.focusFolder && hooks.focusFolder(), mf = hooks.multiFolders && hooks.multiFolders();
    return { rows, nodes: se ? [se] : [], picked: se ? null : picked, focus: ff ? [ff] : [], side: mf && mf.length ? mf.slice() : [], tree: false, subregions: !!state.subregions, focusSub: ff && hooks.focusSub ? hooks.focusSub() : null, R };
  }
  function syncLegend() {
    if (!AL) { build([]); return; }
    const input = legendInput(), view = window.AREA_LEGEND_VIEW.legendView(input);
    const rowsKey = JSON.stringify(input.rows) + (state.subregions ? "S" : "") + input.R.flatMap((g) => g.areas.filter((a) => a.subs.length).map((a) => a.folder)).join();
    cur = { view };
    if (rowsKey !== drawnRows || !legend.childElementCount) { drawnRows = rowsKey; build(input.R); }
    paint(view);
  }
  // the legend drawn again with the same open entries (a change of the toolbar or the multiple selection)
  function drawLegend() { build(rowsOf()); if (cur) paint(cur.view); }
  // ------------------------------------------------------------ the mouse
  const unitOfRow = (x) => x && G.units.areas.get(x.dataset.unit);
  // the object of a row: a subarea, an area or a group (Target of area-selection.js), or null (head, triangles)
  function targetOf(ev) {
    if (ev.target.closest(".lg-auf, button[data-lg], .lg-zeichen")) return null;
    const kl = ev.target.closest(".lg-klasse");
    if (kl) return { kind: "subarea", key: kl.dataset.folder + "|" + kl.dataset.ci };
    const a = ev.target.closest(".lg-gebiet"), u = unitOfRow(a);
    if (u) return { kind: "area", key: u.key };
    const gr = ev.target.closest(".lg-gruppe");
    return gr ? { kind: "group", key: gr.dataset.group } : null;
  }
  const groupTip = (key) => { const g = GROUPS.areas.find((x) => x.F && x.F.key === key); return g ? `<b>${esc(g.F.name)}</b>` : ""; };
  legend.addEventListener("mouseover", (ev) => {
    const kl = ev.target.closest(".lg-klasse");
    if (kl) {
      if (kl.contains(ev.relatedTarget)) return;
      if (hooks.classTipOf) { tip.innerHTML = hooks.classTipOf(kl.dataset.folder, +kl.dataset.ci); tip.hidden = false; moveTip(ev); }
      return;
    }
    const a = ev.target.closest(".lg-gebiet"), gr = ev.target.closest(".lg-gruppe");
    if (a) { if (a.contains(ev.relatedTarget)) return; const u = unitOfRow(a); if (!u) return; tip.innerHTML = areaTip(u); tip.hidden = false; moveTip(ev); }
    else if (gr) { if (gr.contains(ev.relatedTarget)) return; tip.innerHTML = groupTip(gr.dataset.group); tip.hidden = !tip.innerHTML; moveTip(ev); }
  });
  legend.addEventListener("mousemove", (ev) => { if (!tip.hidden) moveTip(ev); });
  legend.addEventListener("mouseout", (ev) => {
    const kl = ev.target.closest(".lg-klasse");
    if (kl && !kl.contains(ev.relatedTarget)) tip.hidden = true;
    const a = ev.target.closest(".lg-gebiet"), gr = ev.target.closest(".lg-gruppe");
    if (a && !a.contains(ev.relatedTarget)) tip.hidden = true;
    if (gr && !gr.contains(ev.relatedTarget)) tip.hidden = true;
  });
  legend.addEventListener("click", (ev) => {
    ev.stopPropagation();
    // the rows of the shapes take no click but their arrows (they explain; the chips of the toolbar choose)
    const sh = ev.target.closest(".lg-auf-form");
    if (sh) { const k = sh.dataset.shape; if (shapesOpen.has(k)) shapesOpen.delete(k); else shapesOpen.add(k); drawLegend(); return; }
    if (ev.target.closest(".lg-zeichen")) return;
    const all = ev.target.closest("button[data-lg]");
    if (all && all.dataset.lg === "fold") { setFolded(!lgFolded); return; }
    // the arrow of an area or of a group: the only way to open or close it (todo B1123)
    const t = ev.target.closest(".lg-auf-gebiet, .lg-gruppe .lg-auf");
    if (t) {
      const k = t.classList.contains("lg-auf-gebiet") ? "a:" + t.dataset.area : t.closest(".lg-gruppe").dataset.group;
      if (lgOpen.has(k)) lgOpen.delete(k); else lgOpen.add(k);
      drawLegend();
      return;
    }
    // a row: a click on its object (click rule: no card, the rest toned down, into view only when not seen; todo B1122)
    const tg = targetOf(ev);
    if (tg && ev.detail < 2 && hooks.selectClick) hooks.selectClick(tg);
  });
  legend.addEventListener("contextmenu", (ev) => {
    const t = targetOf(ev);
    if (!t) return;
    ev.preventDefault(); ev.stopPropagation();
    if (hooks.menuOpen) hooks.menuOpen(t, ev);
  });
  legend.addEventListener("dblclick", (ev) => {
    ev.stopPropagation();
    // a double click on a row enlarges its object as on the map (focus, legend bold)
    const t = targetOf(ev);
    if (t && hooks.openTarget) { tip.hidden = true; hooks.openTarget(t); }
  });
  ["pointerdown", "wheel"].forEach((t) => legend.addEventListener(t, (ev) => ev.stopPropagation()));
  // the whole legend folded (on) or open, kept in the browser; also for "On the map" (todo B902), which folds it and restores it
  function setFolded(on) {
    lgFolded = !!on;
    try { localStorage.setItem(LG_FOLD_KEY, lgFolded ? "1" : "0"); } catch (e) { /* storage blocked */ }
    legend.classList.toggle("zu", lgFolded);
    const b = legend.querySelector('button[data-lg="fold"]');
    if (b) b.innerHTML = `${tri(!lgFolded)}<span>Legend</span>`;
    sizes.invalidate();
  }
  return { legend, syncLegend, drawLegend, folded: () => lgFolded, setFolded };
}


  window.AREA_LEGEND = { groups };
})();
