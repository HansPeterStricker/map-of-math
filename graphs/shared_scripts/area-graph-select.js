// Selection of the graph of the areas (graphs/areas.html; todo B164, plan reports/2026-11-10 B164 Umbau area-zoom/plan.md,
// task 26; spec spec.md there, section 4): the marking of the selection (mark, update; since the click rule, todos B189,
// B192, B193, the selection of an area, subarea, group or node is the one state.selection of area-select.js, read here through
// the hooks), the pair of the matrix and of a band (selectPair, clear), the highlight of a point after a pause of the mouse
// in Circle and Matrix (hoverTimer), the tooltips of the
// areas, the panel of the areas (#panel: unit, pair, table of the areas) and the older search at the field #search. Moved
// unchanged out of area-graph.js; create registers the listeners of the panel, of the box and of the search, at
// the place where the first of them stood before.
//   State: hoverTimer, active (the chosen hit of the search).
//   deps: see the line const { … } = deps below (objects of fixed identity of area-graph.js, the api of the modules created
//         before, callbacks into area-graph.js and modules created later).
//   api: see the return at the end (clearHoverTimer and hoverSoon instead of the variable hoverTimer).
// Loaded before area-graph.js, which creates it (window.AREA_GRAPH_SELECT.create).
(function () {
  "use strict";
  window.AREA_GRAPH_SELECT = { create(deps) {
    const { AL, G, GROUPS, LG, box, byCode, bandsStale, drawBands, placeBands, fmtN, grayList, hooks, layers, scheduleDeclutter, state, strength, svg, tip, visibleEdges, markMatrix, moveTip, setLevel, writeHash } = (window.AREA_DEPS || ((d) => d))(deps, "area-graph-select.js");
  let hoverTimer = null;
  // the timer of the mouse over a point: changed by the drawing of the points only through these transitions (todo B164,
  // stage 20, R1)
  function clearHoverTimer() { clearTimeout(hoverTimer); }
  function hoverSoon(u) { clearTimeout(hoverTimer); hoverTimer = setTimeout(() => hover(u), 500); }
  // ------------------------------------------------------------ counts
  // the strongest partners of a node (all kinds switched on, both directions)
  function partners(u) {
    const m = new Map();
    visibleEdges().forEach((e) => {
      const o = e.from === u ? e.to : e.to === u ? e.from : null;
      if (!o) return;
      const x = m.get(o) || { u: o, out: 0, in: 0 };
      if (e.from === u) x.out += strength(e); else x.in += strength(e);
      m.set(o, x);
    });
    return [...m.values()].sort((a, b) => b.out + b.in - a.out - a.in || byCode(a.u, b.u));
  }
  const itemCount = (u) => {
    const c = u.items.filter((it) => it.type === "c").length, t = u.items.length - c;
    return `${fmtN(c)} concept${c === 1 ? "" : "s"}, ${fmtN(t)} theorem${t === 1 ? "" : "s"}`;
  };
  // tooltip of a node: only its name (user, 5 November 2026)
  function unitTip(u) { return u.tipName || u.name; }
  // The name and MSC classification of an area appear on one line (B762.2.4).
  function areaTip(u) {
    const msc = window.GRAPH_AREA_MSC_LINE(u.gray ? (u.other ? null : { msc: u.main }) : u.folder);
    return `<b>${esc(u.label)}</b>${noteOf(u)}${msc ? ` <span>${esc(msc)}</span>` : ""}` + window.AREA_TIP.typeLine("Area");
  }
  // remark `note` of the register after the name of an area ("without graph theory"), small and grey
  const noteOf = (u) => (u.note ? ` <span class="note">(${esc(u.note)})</span>` : "");
  // ------------------------------------------------------------ selection
  // the area selected (state.selection) and the area shown (the preview, else the selection; area-select.js), as units
  const unitOfTarget = (t) => (t && t.kind === "area" ? G.units[state.level].get(t.key) || null : null);
  const shownTarget = () => (hooks.shownTarget ? hooks.shownTarget() : state.selection);
  function hover(u) {
    if (state.selection || state.pair) return;
    svg.classList.toggle("fokus", !!u);
    svg.querySelectorAll(".hell").forEach((x) => x.classList.remove("hell"));
    if (u) u.g.classList.add("hell");
  }
  const pairMatch = (e) => {
    const p = state.pair;
    if (!p) return false;
    const exact = G.units[state.level].has(p.from) && G.units[state.level].has(p.to);
    return exact ? e.from.key === p.from && e.to.key === p.to : e.from.areaKey === p.from && e.to.areaKey === p.to;
  };
  function mark() {
    svg.querySelectorAll(".hell, .gewaehlt").forEach((x) => x.classList.remove("hell", "gewaehlt"));
    const S = shownTarget(), u = unitOfTarget(S), us = unitOfTarget(state.selection);
    const on = !!(u || state.pair);
    // On the map nothing is darkened (step S3, user, 7 November 2026): the region of the selected area keeps its lit outline
    // (area-zoom.js, afterMark), and only its bands remain; in Circle and Matrix as before
    const map = state.layout === "e2";
    svg.classList.toggle("fokus", on && !map);
    // the area shown (selected or previewed; click rule, todo B189): only its bands in its direction, strong; all other bands
    // hidden (not pale), also with "Show edges" (S4); the legend shows its bands as the map does
    const out = S && S.dir === "out";
    const litOf = (e) => (u ? (map ? (out ? e.from === u : e.to === u) : e.from === u || e.to === u) : pairMatch(e));
    G.edges[state.level].forEach((e) => {
      if (!e.path) return;
      const bs = map && on;
      e.path.classList.toggle("aus", bs && !litOf(e));
      e.path.classList.toggle("kraeftig", bs && litOf(e));
    });
    if (hooks.afterMark) hooks.afterMark();
    svg.classList.toggle("punkt-baender", map && !!u);
    // in focus all bands lie above the regions of the subareas and below the nodes, else at their place (todo B194)
    placeBands();
    LG.syncLegend();
    G.edges[state.level].forEach((e) => { if (e.arrow) { e.arrow.classList.toggle("aus", !!e.path && e.path.classList.contains("aus")); layers.gEdges.appendChild(e.arrow); } });
    markMatrix();
    if (!on) return;
    G.edges[state.level].forEach((e) => {
      if (!e.path) return;
      const lit = u ? e.from === u || e.to === u : pairMatch(e);
      if (!lit) return;
      e.path.classList.add("hell");
      e.from.g.classList.add("hell");
      e.to.g.classList.add("hell");
      layers.gEdges.appendChild(e.path);
    });
    if (u) u.g.classList.add("hell");
    if (us) us.g.classList.add("gewaehlt");
    if (!u) GROUPS[state.level].flat().forEach((x) => { if (x.key === state.pair.from || x.key === state.pair.to || x.areaKey === state.pair.from || x.areaKey === state.pair.to) x.g.classList.add("hell"); });
  }
  // the pair of the matrix or of a band (pair=): not a selected object of the click rule; it ends the selection and the
  // selection ends it (select of area-select.js)
  function selectPair(from, to) {
    if (hooks.unselect) hooks.unselect();
    state.pair = { from, to };
    update();
  }
  // the pair and the selection cleared
  function clear() { clearTimeout(hoverTimer); state.pair = null; if (!(hooks.unselect && hooks.unselect())) update(); }
  function update() { if (bandsStale()) drawBands(); mark(); scheduleDeclutter(); const us = unitOfTarget(state.selection); panel.innerHTML = (hooks.panel && hooks.panel()) || (us ? unitPanel(us) : state.pair ? pairPanel() : overview()); writeHash(); }
  const panel = document.getElementById("panel");
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const chip = (u) => `<span class="chip" data-unit="${u.key}"><i style="background:${u.gray || !u.items.length ? `color-mix(in srgb, ${u.color} 22%, #fbfaf6)` : u.color};border-color:${u.color}"></i>${esc(u.label)}</span>`;
  const link = (it) => it.type === "m" ? `${it.d.name} <span class="meta">(${it.f.prefix}, method)</span>` : `<a href="${it.f.folder}/${it.type === "c" ? "concepts" : "theorems"}.html#mark=${encodeURIComponent(it.id)}">${it.d.name}</a> <span class="meta">(${it.f.prefix})</span>`;
  const VERB = Object.fromEntries(G.KINDS.filter((k) => k.verb).map((k) => [k.key, k.verb]));
  const singleText = (s) => s.kind === "msc"
    ? `${link(s.to)} is also classified under ${s.code}`
    : `${link(s.from)} → ${VERB[s.kind]} ${link(s.to)}${s.alt ? (s.kind === "proof" ? " <span class=\"meta\">(alternative proof only)</span>" : " <span class=\"meta\">(alternative definition only)</span>") : ""}`;
  const countText = (e) => {
    const n = strength(e);
    if (!e.alt) return String(n);
    return `${fmtN(n)} <span class="meta">(${fmtN(e.singles.length - e.alt)} ${e.kind === "proof" ? "standard proofs" : "standard definitions"}, ${fmtN(e.alt)} alternative only, not counted)</span>`;
  };
  const singlesList = (e) => `<ul class="einzel">${e.singles.filter((s) => !s.alt).map((s) => `<li>${singleText(s)}</li>`).join("")}</ul>`;
  const kindHead = (k) => `<h3 class="art"><i style="background:${k.color}"></i>${k.name}</h3>`;
  function unitPanel(u) {
    let html = `<h2>${esc(u.name)}${noteOf(u)}</h2><div class="meta">${u.other ? "MSC " + [...u.codes].sort().join(", ") + "; classes named only in the MSC lists of other nodes. " : u.gray ? "MSC " + u.main + "; no folder of these graphs yet. " : u.level === "classes" ? "MSC " + u.cls + " in " + esc(u.folder.name) + ". " : "MSC " + esc(u.folder.msc) + ". "}${itemCount(u)}.</div>`;
    if (u.gray || u.items.some((it) => it.moved)) {
      const list = u.items.filter((it) => u.gray || it.moved);
      html += `<details class="liste"><summary>${u.gray ? "Nodes of this class, provisionally in other folders" : "Nodes counted here from other folders (area “basic”)"} (${list.length})</summary><ul class="einzel">${list.map((it) => `<li>${link(it)} <span class="meta">MSC ${(it.d.msc || []).join(", ")}</span></li>`).join("")}</ul></details>`;
    }
    G.KINDS.filter((k) => state.kinds.has(k.key)).forEach((k) => {
      const es = visibleEdges().filter((e) => e.kind === k.key && (e.from === u || e.to === u));
      if (!es.length) return;
      html += kindHead(k);
      [["Uses (from → here)", (e) => e.to === u, (e) => e.from], ["Used by (here → to)", (e) => e.from === u, (e) => e.to]].forEach(([title, f, other]) => {
        const rows = es.filter(f).sort((a, b) => strength(b) - strength(a) || byCode(other(a), other(b)));
        if (!rows.length) return;
        const sum = rows.reduce((s, e) => s + strength(e), 0);
        html += `<div class="richtung">${title}: ${fmtN(sum)}</div>` + rows.map((e) => `<details class="zeile${strength(e) < state.min[state.level] ? " schwach" : ""}"><summary>${chip(other(e))} ${countText(e)}</summary>${singlesList(e)}</details>`).join("");
      });
    });
    return html;
  }
  function pairPanel() {
    const p = state.pair, U = G.units[state.level];
    const label = (k) => (U.get(k) || G.units.areas.get(k) || { label: k }).label;
    let html = `<h2>${esc(label(p.from))} → ${esc(label(p.to))}</h2><p class="meta">What ${esc(label(p.to))} uses from ${esc(label(p.from))}. <a href="#" data-swap="1">Other direction</a></p>`;
    let any = false;
    G.KINDS.filter((k) => state.kinds.has(k.key)).forEach((k) => {
      const es = visibleEdges().filter((e) => e.kind === k.key && pairMatch(e));
      if (!es.length) return;
      any = true;
      const sum = es.reduce((s, e) => s + strength(e), 0);
      html += kindHead(k) + `<div class="richtung">${fmtN(sum)}</div>`;
      html += es.length === 1 ? `<details class="zeile" open><summary>${countText(es[0])}</summary>${singlesList(es[0])}</details>`
        : es.sort((a, b) => strength(b) - strength(a)).map((e) => `<details class="zeile"><summary>${chip(e.from)} → ${chip(e.to)} ${countText(e)}</summary>${singlesList(e)}</details>`).join("");
    });
    return html + (any ? "" : `<p>No edges of the kinds shown.</p>`);
  }
  // table of the areas: row X, column Y, number of single edges from X to Y of the kinds shown
  function overview() {
    const A = GROUPS.areas.flat(), m = new Map();
    let max = 1;
    [...G.edges.areas.values()].filter((e) => state.kinds.has(e.kind)).forEach((e) => {
      const k = e.from.key + ">" + e.to.key, v = (m.get(k) || 0) + strength(e);
      m.set(k, v);
      max = Math.max(max, v);
    });
    const used = A.filter((u) => A.some((v) => m.get(u.key + ">" + v.key) || m.get(v.key + ">" + u.key)));
    const head = (u) => `<th title="${esc(u.name)}${u.note ? "&#10;" + esc(u.note) : ""}" data-unit="${u.key}"><span>${esc(u.code)}</span></th>`;
    const rows = used.map((x) => `<tr>${head(x)}${used.map((y) => {
      const v = m.get(x.key + ">" + y.key) || 0;
      return x === y ? `<td class="leer"></td>` : `<td${v ? ` data-from="${x.key}" data-to="${y.key}" title="${esc(x.label)} → ${esc(y.label)}: ${fmtN(v)}" style="background:rgba(120,90,50,${(0.08 + 0.75 * Math.log(1 + v) / Math.log(1 + max)).toFixed(2)})${Math.log(1 + v) / Math.log(1 + max) > 0.55 ? ";color:#fff" : ""}"` : ""}>${v || ""}</td>`;
    }).join("")}</tr>`).join("");
    const totals = G.KINDS.filter((k) => state.kinds.has(k.key)).map((k) => {
      const n = [...G.edges.areas.values()].filter((e) => e.kind === k.key).reduce((s, e) => s + strength(e), 0);
      return `<span class="summe"><i style="background:${k.color}"></i>${k.name}: ${fmtN(n)}</span>`;
    }).join("");
    return `<h2>The world of mathematics</h2>
      <p class="meta">${G.folders.length} areas${AL ? "" : `, ${grayList("areas").length} MSC classes without a folder (grey)`}. Single edges between different areas of the kinds shown:</p><p>${totals}</p>
      <h3>From row to column</h3>
      <p class="meta">Row X, column Y: how often Y uses X. A click on a number marks these edges; a click on a name selects the area.</p>
      <div class="matrix-box"><table class="matrix"><thead><tr><th></th>${used.map(head).join("")}</tr></thead><tbody>${rows}</tbody></table></div>
      <p class="meta">${used.map((u) => (u.gray ? esc(u.label) : `<b>${esc(u.code)}</b> ${esc(u.label)}${noteOf(u)}`)).join(" · ")}</p>
      <p class="meta">The contents were compiled with the help of a language model and have not been checked by a specialist.</p>`;
  }
  panel.addEventListener("click", (ev) => {
    const sw = ev.target.closest("[data-swap]");
    if (sw) { ev.preventDefault(); selectPair(state.pair.to, state.pair.from); return; }
    const cell = ev.target.closest("[data-from]");
    if (cell) { selectPair(cell.dataset.from, cell.dataset.to); return; }
    const c = ev.target.closest("[data-unit]");
    if (!c || ev.target.closest("a")) return;
    ev.preventDefault();
    const key = c.dataset.unit;
    const pick = (k) => { if (hooks.selectTarget) hooks.selectTarget({ kind: "area", key: k }); };
    if (G.units[state.level].has(key)) pick(key);
    else if (state.level === "classes" && G.units.areas.has(key)) { setLevel("areas"); pick(key); }
  });
  box.addEventListener("click", (ev) => { if (ev.target === box) clear(); });
  // a click into the sea (todo B191, click rule): ends the selection
  // (node, area, subarea, group) or clears the pair and says whether there was one. Called by the click into the sea in
  // area-zoom.js and by the click on the svg (area-graph-view.js), so that a press or click takes only this step.
  function clearSelection() {
    if (hooks.unselect && hooks.unselect()) return true;
    if (!state.pair) return false;
    state.pair = null;
    update();
    return true;
  }
  // ------------------------------------------------------------ search
  const searchBox = document.getElementById("search"), resultList = document.getElementById("search-results");
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  let active = 0;
  function showHits() {
    const words = norm(searchBox.value).split(/\s+/).filter(Boolean);
    if (!words.length) { resultList.innerHTML = ""; return; }
    const hits = GROUPS[state.level].flat().filter((u) => { const s = norm(u.name + " " + u.code); return words.every((w) => s.includes(w)); }).slice(0, 10);
    active = 0;
    resultList.innerHTML = hits.length ? hits.map((u, i) => `<li role="option" data-key="${u.key}" class="${i ? "" : "aktiv"}"><i style="background:${u.gray ? "color-mix(in srgb, #9a9286 22%, #fbfaf6)" : u.color}"></i>${esc(u.label)}</li>`).join("") : `<li class="meta">nothing found</li>`;
  }
  function choose(key) { searchBox.value = ""; showHits(); if (hooks.selectTarget) hooks.selectTarget({ kind: "area", key }); }
  searchBox.addEventListener("input", showHits);
  searchBox.addEventListener("keydown", (ev) => {
    const items = [...resultList.querySelectorAll("li[data-key]")];
    if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
      ev.preventDefault();
      if (!items.length) return;
      active = (active + (ev.key === "ArrowDown" ? 1 : items.length - 1)) % items.length;
      items.forEach((li, i) => li.classList.toggle("aktiv", i === active));
    } else if (ev.key === "Enter") { ev.preventDefault(); if (items[active]) choose(items[active].dataset.key); }
  });
  resultList.addEventListener("mousedown", (ev) => { const li = ev.target.closest("li[data-key]"); if (li) { ev.preventDefault(); choose(li.dataset.key); } });
  searchBox.addEventListener("blur", () => setTimeout(() => { resultList.innerHTML = ""; }, 100));
    return { clearHoverTimer, hoverSoon, unitTip, areaTip, hover, mark, selectPair, clear, clearSelection, update, panel, esc };
  } };
})();
