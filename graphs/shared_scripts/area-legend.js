// Legends of graphs/areas.html (todo B150, 9 November 2026): taken out of area-graph.js and area-zoom.js.
// - groups: the one legend of the page at the top left of the picture, for the map, the area in focus and the areas side by
//   side (todo B246, rule L6: one legend, the same code), and the small world map (todo B160) fixed at the lower left of the
//   picture (todos B300, B306). The window of the proof graph leaves both as they are (todo B584; user, 20 November 2026:
//   "Keine gedoppelte Legende, wir fassen diese durch Öffnen eines Beweises erst mal nicht an").
//   Three tabs (todo B374, area-legend-keys.js): Areas (groups ▸ areas ▸ subareas with the buttons Expand, Collapse and
//   Select several), Entities (the shapes and marks of the nodes) and Relations (the kinds of edges). The tab is state.legendTab, changed only by the transition setLegendTab; a click on a tab writes the address.
//   All three tabs lie in one cell of a grid: each adds to the width, only the chosen one to the height, so that a change of
//   the tab never changes the width of the legend and the view of the map.
//
// Interface: window.AREA_LEGEND.<factory>(deps). deps is a plain object without getters (todo B164: stage 19 for depth,
// stage 29 for groups, 11 November 2026). Each factory takes its members at the start with const { … } = deps.
//   groups(deps), called from area-graph.js:
//     deps: AL, areaTip, box, esc, G, groupOutlines, GROUPS, hooks, moveTip, sizes, state, svg, tip, writeHash; the click rule
//     (area-select.js) through the hooks selectClick, zoomTarget, hoverTarget, leaveTarget; the switch "Select several" and
//     the check boxes of the areas through multiSwitchHtml, multiBoxHtml, multiSwitch, multiCheck (todo B102); the targets
//     through selectedEntity, focusFolder, multiFolders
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
  // Which entries are open and highlighted is a function of the state alone (legendView of area-legend-view.js, rules L1–L5a
  // of the spec reports/B246 B160 2026-11-12 Legende fertig/spec.md); syncLegend is the one place that applies it. Entries
  // opened or closed by hand (triangles, "Expand", "Collapse") stay so until the targets change (L5). Only the folding
  // of the whole legend is kept in the browser.
  const legend = document.createElement("div");
  legend.className = "legende-gruppen schwebe-karte";
  box.appendChild(legend);
  const LG_FOLD_KEY = "areas-legend-folded";
  // the short legend (todo B817; user, 30 November 2026: "Die Legende ist unnötig gross. So klein wie möglich am Anfang. Farben
  // und Symbole untereinander"): while no entry is open (no target, nothing opened by hand) and the tab Areas is chosen, the
  // legend shows only the groups (colour and name) and below them the signs of the kinds of nodes shown, one under the other,
  // without the tabs and the tools; "More" in its head shows the whole legend, "Less" the short one again (kept in the browser)
  const LG_FULL_KEY = "areas-legend-full";
  let lgFull = (() => { try { return localStorage.getItem(LG_FULL_KEY) === "1"; } catch (e) { return false; } })();
  const SIGN_ROWS = [["statements", "theorem", "Statement"], ["conjectures", "conjecture", "Conjecture"], ["concepts", "objekt", "Concept"], ["methods", "method", "Method"], ["theories", "theory", "Theory"]];
  function signsHtml() {
    const NSH = window.NODE_SHAPES, rows = SIGN_ROWS.filter(([k]) => state.show.has(k));
    if (!NSH || !rows.length) return "";
    const sign = (kind) => `<svg class="lg-zeichen-svg" viewBox="-8 -8 16 16" width="14" height="14"><path d="${NSH.path(kind, 5.2)}" fill="${kind === "conjecture" ? "#fff" : "currentColor"}" stroke="currentColor" stroke-width="${kind === "conjecture" ? 1.3 : 0}"/></svg>`;
    return `<div class="lg-zeichen">${rows.map(([, kind, name]) => `<div class="lg-zeichen-zeile">${sign(kind)}<span>${name}</span></div>`).join("")}<div class="lg-zeichen-zeile lg-zeichen-groesse">Size: importance</div></div>`;
  }
  // short while nothing is open and the tab Areas is chosen, unless "More" was chosen
  const isShort = () => !lgFull && !lgOpen.size && (state.legendTab || "areas") === "areas";
  function applyShort() {
    const short = isShort(), more = legend.querySelector('button[data-lg="full"]');
    legend.classList.toggle("kurz", short);
    if (more) { more.textContent = lgFull ? "Less" : "More"; more.hidden = !!lgOpen.size || (state.legendTab || "areas") !== "areas"; }
  }
  let lgFolded = (() => { try { return localStorage.getItem(LG_FOLD_KEY) === "1"; } catch (e) { return false; } })();
  // lgOpen: the open entries drawn ("<group>", "a:<folder>"); hand: { sig, open } the entries chosen by hand for the targets
  // with the signature sig; cur: { view, sig } the last view applied
  let lgOpen = new Set(), hand = null, cur = null, drawnRows = "";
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
  // where the page stands for hasSubs: the switch "Subareas", the area in focus, the areas side by side
  function whereNow() {
    const ff = hooks.focusFolder && hooks.focusFolder(), mf = hooks.multiFolders && hooks.multiFolders();
    return { subregions: !!state.subregions, focus: ff ? [ff] : [], side: mf && mf.length ? mf.slice() : [] };
  }
  function rowsOf() {
    const groups = GROUPS.areas.filter((g) => g.F && !g.F.gray);
    // the subareas only of the areas that have them in the legend (hasSubs of area-legend-view.js, todo B535)
    const where = whereNow(), withSubs = (f) => window.AREA_LEGEND_VIEW.hasSubs(where, f);
    return groups.map((g) => ({ key: g.F.key, name: g.F.name, color: g.F.color, count: null, areas: g.filter((u) => u.folder).map((u) => ({
      folder: u.folder.folder, unit: u.key, label: u.label, sym: AL.pointSvg(u.folder.folder, u.F.color), tone: tone(u), count: null,
      subs: withSubs(u.folder.folder) ? classes(u.folder.folder).map((c, ci) => ({ ci, title: c.title, fill: c.fill })) : [],
    })) }));
  }
  // ------------------------------------------------------------ drawing
  // the switch "Subareas" right of "Select several" (todo B535; user, 18 November 2026: "Mini-Schieberegler wie in Display
  // rechts neben select several"): the regions of the subareas of all areas as shades on the whole map; the state is
  // state.subregions, changed only by the transition setSubregions of area-toolbar-rules.js (hooks.setSubregions)
  // greyed in the road map view, where the landscapes show the ground of the subareas; the state stays
  const subSwitchHtml = () => { const rm = !!(hooks.roadmapOn && hooks.roadmapOn()); return `<label class="toggle${rm ? " gesperrt" : ""}"><input type="checkbox" data-lg-switch="subregions"${state.subregions ? " checked" : ""}${rm ? " disabled" : ""}><span class="regler"></span>Subarea regions</label>`; };
  function build(R) {
    sizes.invalidate();
    if (!AL) { legend.hidden = true; return; }
    const num = (n) => (n == null ? "" : ` <span class="pt-zahl">${n}</span>`);
    legend.classList.toggle("zu", lgFolded);
    const LK = window.AREA_LEGEND_KEYS;
    // the head: the fold and the three tabs as a grey segment bar (form A of the sketch, user, 16 November 2026: "Form A");
    // under it the grid of the three tabs; the tab Areas with the buttons Expand, Collapse and (only on the map) Select several
    // side by side (user, 15 November 2026: "Expand/Collapse/Select several erscheinen nebeneinander auf dem Panel [Areas]")
    legend.innerHTML = `<div class="lg-kopf schwebe-kopf"><button data-lg="fold" class="lg-falten">${tri(!lgFolded)}<span>Legend</span></button><button data-lg="full" class="lg-mehr">More</button>` +
      `<div class="reiter-leiste" role="tablist">${LK.TABS.map((t) => `<button data-lg-tab="${t}" role="tab">${LK.TAB_TITLE[t]}</button>`).join("")}</div></div>` +
      `<div class="lg-reiter-gitter"><div class="lg-reiter" data-tab="areas"><div class="lg-werkzeuge"><button data-lg="expand">Expand</button><button data-lg="collapse">Collapse</button>${hooks.multiSwitchHtml ? hooks.multiSwitchHtml() + subSwitchHtml() : ""}</div>` +
      `<div class="lg-liste">` + R.map((g) => `<div class="lg-gruppe" data-group="${g.key}"><button class="lg-auf">${tri(lgOpen.has(g.key))}</button><i style="background:${g.color}"></i><span>${esc(g.name)}${num(g.count)}</span></div>` +
      `<div class="lg-gebiete"${lgOpen.has(g.key) ? "" : " hidden"}>${g.areas.map((a) => {
        const open = lgOpen.has("a:" + a.folder);
        return `<div class="lg-gebiet" data-unit="${a.unit}" data-folder="${a.folder}">${hooks.multiBoxHtml ? hooks.multiBoxHtml(a.unit) : ""}${a.subs.length ? `<button class="lg-auf lg-auf-gebiet" data-area="${a.folder}">${tri(open)}</button>` : `<span class="lg-leer"></span>`}${a.sym}${a.tone}<span>${esc(a.label)}${num(a.count)}</span></div>` +
          (a.subs.length ? `<div class="lg-klassen"${open ? "" : " hidden"}>${a.subs.map((c) => `<div class="lg-klasse" data-folder="${a.folder}" data-ci="${c.ci}">${c.fill ? `<i style="background:${c.fill}"></i>` : ""}<span>${esc(c.title)}</span></div>`).join("")}</div>` : "");
      }).join("")}</div>`).join("") + `</div>${signsHtml()}</div><div class="lg-reiter" data-tab="entities"></div><div class="lg-reiter" data-tab="relations"></div></div>`;
    const pane = (t) => legend.querySelector(`.lg-reiter[data-tab="${t}"]`), AD = window.AREA_DATA;
    const rm = !!(hooks.roadmapOn && hooks.roadmapOn());
    pane("entities").appendChild(LK.entitiesPane({ roadmap: rm, byImp: hooks.byImp ? hooks.byImp() : true, used: AD && AD.drawKindsUsed ? AD.drawKindsUsed() : undefined }));
    pane("relations").appendChild(LK.relationsPane({ state, arrowKinds: hooks.arrowKinds ? hooks.arrowKinds() : [] }));
    applyTab();
  }
  // the tab chosen: the attribute of the legend, the button of the bar, the pane shown (the others keep their width)
  function applyTab() {
    const t = state.legendTab || "areas";
    legend.dataset.tab = t;
    legend.querySelectorAll("button[data-lg-tab]").forEach((b) => { const on = b.dataset.lgTab === t; b.classList.toggle("an", on); b.setAttribute("aria-pressed", String(on)); b.setAttribute("aria-selected", String(on)); });
    legend.querySelectorAll(".lg-reiter").forEach((p) => p.classList.toggle("aktiv", p.dataset.tab === t));
    applyShort();
  }
  // the classes of the highlighted entries (bold and underlaid; in italics with a dot), the selected group on the map, the
  // small world map, and the first highlighted entry scrolled into the list
  function paint(view) {
    sizes.invalidate();
    const key = (x) => (x.classList.contains("lg-klasse") ? "s:" + x.dataset.folder + "|" + x.dataset.ci : x.classList.contains("lg-gebiet") ? "a:" + x.dataset.unit : "g:" + x.dataset.group);
    legend.querySelectorAll(".lg-gruppe, .lg-gebiet, .lg-klasse").forEach((x) => { const k = key(x); x.classList.toggle("gewaehlt", view.bold.has(k)); x.classList.toggle("verwandt", view.marked.has(k)); });
    const S = state.selection, sg = S && S.kind === "group" ? S.key : null;
    svg.querySelectorAll(".gruppe-flaeche").forEach((p) => p.classList.toggle("gewaehlt", !!sg && p.dataset.group === sg));
    groupOutlines();
    const list = legend.querySelector(".lg-liste"), first = legend.querySelector(".lg-liste .gewaehlt, .lg-liste .verwandt");
    if (list && first && (state.legendTab || "areas") === "areas") {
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
  const sortedKey = (s) => [...s].sort().join(",");
  function syncLegend() {
    if (!AL) { build([]); return; }
    const input = legendInput(), view = window.AREA_LEGEND_VIEW.legendView(input);
    const sig = [sortedKey(view.open), sortedKey(view.bold), sortedKey(view.marked)].join("/");
    if (hand && hand.sig !== sig) hand = null;
    // the tabs Entities and Relations follow the switch "Scale by importance" and the ends of the chips of the edges (proofs
    // instead of statements)
    const keysSig = (hooks.byImp && !hooks.byImp() ? "-" : "i") + (state.subregions ? "S" : "") + [...state.show].sort().join(",");
    const open = hand ? hand.open : view.open, rowsKey = JSON.stringify(input.rows) + keysSig + input.R.flatMap((g) => g.areas.filter((a) => a.subs.length).map((a) => a.folder)).join() + (hooks.roadmapOn && hooks.roadmapOn() ? "R" : "");
    cur = { view, sig };
    if (sortedKey(open) !== sortedKey(lgOpen) || rowsKey !== drawnRows || !legend.childElementCount) { lgOpen = new Set(open); drawnRows = rowsKey; build(input.R); }
    else applyTab();
    paint(view);
  }
  // the legend drawn again with the same open entries (a change of the toolbar or the multiple selection)
  function drawLegend() { build(rowsOf()); if (cur) paint(cur.view); }
  // a change by hand (L5): the open entries chosen stay until the targets change
  function byHand(open) {
    if (!cur) syncLegend();
    hand = { sig: cur.sig, open };
    syncLegend();
  }
  // ------------------------------------------------------------ the mouse
  const unitOfRow = (x) => x && G.units.areas.get(x.dataset.unit);
  const lightGroup = (key, on) => { svg.querySelectorAll(`.gruppe-flaeche[data-group="${key}"]`).forEach((p) => p.classList.toggle("zeige", on)); groupOutlines(); };
  // the object of a row: a subarea, an area or a group (Target of area-selection.js), or null (head, triangles)
  function targetOf(ev) {
    if (ev.target.closest(".lg-auf, button[data-lg], button[data-lg-tab], .mehrfach-kasten, .lg-tafel, .lg-werkzeuge")) return null;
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
      if (hooks.showClass) hooks.showClass(kl.dataset.folder, +kl.dataset.ci, true);
      if (hooks.classTipOf) { tip.innerHTML = hooks.classTipOf(kl.dataset.folder, +kl.dataset.ci); tip.hidden = false; moveTip(ev); }
      return;
    }
    const a = ev.target.closest(".lg-gebiet"), gr = ev.target.closest(".lg-gruppe");
    if (a) { if (a.contains(ev.relatedTarget)) return; const u = unitOfRow(a); if (!u) return; if (hooks.showRegion) hooks.showRegion(u, true); tip.innerHTML = areaTip(u); tip.hidden = false; moveTip(ev); }
    else if (gr) { if (gr.contains(ev.relatedTarget)) return; lightGroup(gr.dataset.group, true); tip.innerHTML = groupTip(gr.dataset.group); tip.hidden = !tip.innerHTML; moveTip(ev); }
  });
  legend.addEventListener("mousemove", (ev) => { if (!tip.hidden) moveTip(ev); });
  legend.addEventListener("mouseout", (ev) => {
    const kl = ev.target.closest(".lg-klasse");
    if (kl && !kl.contains(ev.relatedTarget)) { if (hooks.showClass) hooks.showClass(kl.dataset.folder, +kl.dataset.ci, false); tip.hidden = true; }
    const a = ev.target.closest(".lg-gebiet"), gr = ev.target.closest(".lg-gruppe");
    if (a && !a.contains(ev.relatedTarget)) { const u = unitOfRow(a); if (u && hooks.showRegion) hooks.showRegion(u, false); tip.hidden = true; }
    if (gr && !gr.contains(ev.relatedTarget)) { lightGroup(gr.dataset.group, false); tip.hidden = true; }
  });
  // the switch "Subarea regions" (todo B535)
  legend.addEventListener("change", (ev) => {
    const sw = ev.target.closest("input[data-lg-switch]");
    if (sw && sw.dataset.lgSwitch === "subregions" && hooks.setSubregions) hooks.setSubregions(sw.checked);
  });
  legend.addEventListener("click", (ev) => {
    ev.stopPropagation();
    // the switch "Select several" and the check boxes of the areas (todo B102; area-multi.js through the hooks): the legend is
    // drawn again from the new state
    const box = ev.target.closest(".mehrfach-kasten");
    if (box) { if (hooks.multiCheck) hooks.multiCheck(box.dataset.multiKey, box.checked); return; }
    // a tab (todo B374): the one transition, the address, the pane shown
    const tabBtn = ev.target.closest("button[data-lg-tab]");
    if (tabBtn) {
      if (window.AREA_LEGEND_KEYS.setLegendTab(state, tabBtn.dataset.lgTab)) { writeHash(); applyTab(); sizes.invalidate(); }
      return;
    }
    // the rows of the tabs Entities and Relations take no click (they explain; the chips of the toolbar choose)
    if (ev.target.closest(".lg-tafel")) return;
    const all = ev.target.closest("button[data-lg]");
    if (all && all.dataset.lg === "multi") { if (hooks.multiSwitch) hooks.multiSwitch(); return; }
    // the whole legend folds to its head (user, 7 November 2026: "Legende ein- und ausklappbar"); kept in the browser. Only the
    // class of the legend and its fold change: the legend is not built again and the map is not drawn again (todo B480; the
    // names keep the room of the open legend, legendRoom of node-draw.js, todo B476)
    if (all && all.dataset.lg === "full") {
      lgFull = !lgFull;
      try { localStorage.setItem(LG_FULL_KEY, lgFull ? "1" : "0"); } catch (e) { /* storage blocked */ }
      applyShort();
      sizes.invalidate();
      return;
    }
    if (all && all.dataset.lg === "fold") {
      lgFolded = !lgFolded;
      try { localStorage.setItem(LG_FOLD_KEY, lgFolded ? "1" : "0"); } catch (e) { /* storage blocked */ }
      legend.classList.toggle("zu", lgFolded);
      all.innerHTML = `${tri(!lgFolded)}<span>Legend</span>`;
      sizes.invalidate();
      return;
    }
    // expand or collapse all, the triangle of an area or of a group: by hand (L5)
    // "Expand" opens only the areas whose subareas the legend contains (todo B535)
    if (all) { const where = whereNow(); byHand(all.dataset.lg === "expand" ? new Set(legendInput().rows.flatMap((r) => [r.group].concat(window.AREA_LEGEND_VIEW.hasSubs(where, r.folder) ? ["a:" + r.folder] : []))) : new Set()); return; }
    const t = ev.target.closest(".lg-auf-gebiet, .lg-gruppe .lg-auf");
    if (t) {
      const k = t.classList.contains("lg-auf-gebiet") ? "a:" + t.dataset.area : t.closest(".lg-gruppe").dataset.group, s = new Set(lgOpen);
      if (s.has(k)) s.delete(k); else s.add(k);
      byHand(s);
      return;
    }
    // a row: a click on its object (click rule; the view does not move)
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
    if (t && hooks.zoomTarget) { tip.hidden = true; hooks.zoomTarget(t); }
  });
  ["pointerdown", "wheel"].forEach((t) => legend.addEventListener(t, (ev) => ev.stopPropagation()));
  return { legend, syncLegend, drawLegend };
}


  // The row of the legend that belongs to what is under the mouse on the map or on the small map (todo B535; user, 18 November
  // 2026, on whether the mark in the legend should follow the mouse over the maps: "Eigentlich auch der Maus über der Karte,
  // aus Einheitlichkeitsgründen"): the row of the subarea when the legend shows it, else the row of its area, else (the group
  // folded) the row of its group, marked as under the mouse (class "maus", drawn as :hover). At most one row; the legend
  // neither opens nor scrolls. hoverRow(folder, ci, on); ci null for an area.
  function hoverRow(folder, ci, on) {
    document.querySelectorAll(".legende-gruppen .maus").forEach((x) => x.classList.remove("maus"));
    if (!on || !folder) return;
    const shown = (x) => !!x && x.getClientRects().length > 0;
    document.querySelectorAll(".legende-gruppen").forEach((L) => {
      const rows = [...L.querySelectorAll(".lg-klasse, .lg-gebiet")].filter((x) => x.dataset.folder === folder);
      const sub = ci == null ? null : rows.find((x) => x.classList.contains("lg-klasse") && x.dataset.ci === String(ci));
      const area = rows.find((x) => x.classList.contains("lg-gebiet"));
      const box = area && area.closest(".lg-gebiete"), group = box && box.previousElementSibling;
      const row = shown(sub) ? sub : shown(area) ? area : group && group.classList.contains("lg-gruppe") && shown(group) ? group : null;
      if (row) row.classList.add("maus");
    });
  }
  window.AREA_LEGEND = { groups, hoverRow };
})();
