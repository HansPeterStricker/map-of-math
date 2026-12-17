// The count of the nodes shown (todo B372; user, 15 November 2026: "als schwebendes Feld … Besser unten links, da kann das Feld
// einen festen Ort haben. Da sollte stehen ‚n of m concepts and n of m statements are visible' (m bedeutet die Zahl, die bei max.
// Auflösung sichtbar wäre, also nach Filterung oder Anwendung des Explore-Kriteriums …). Das Feld sollte man per x schließen
// können, und es sollte nicht nerven. Evt. erst wieder in den Display-Optionen anzeigen lassen"; 16 November 2026: "count of
// nodes shown funktioniert nicht robust. Box wird trotz checkmark nicht angezeigt. EIN FÜR ALLE MAL LÖSEN!").
//   One rule: the box is shown on the map and in focus, since todo B833 without a switch in "Display" and without "Show all"
//   and × in the box (user, 30 November 2026: "Show counter weg (und Show all und x in der Zählerbox)"); only the box of the
//   steps of a proof tree (same place) hides it. Its numbers come from the provider of area-map-nodes.js (provide(fn): fn() -> { counts: { concepts: [n, m], … },
//   all }), asked after every drawing of the nodes (refresh) and twice a second, so that no path of drawing can leave it stale.
//   refresh() asks at most once per frame (requestAnimationFrame) and not during a gesture (class geste of the <svg> while the
//   wheel turns or the map is dragged, zoom-unterwegs during an animation, class dragging of the box while the map is dragged): the box keeps the numbers of the view
//   before the gesture until settleView of area-graph-view.js draws the nodes again and asks (todo B1061; user, 9 December
//   2026, answer (a)). refreshNow() asks at once (tests).
//   Wording (todo B1385; user, 17 December 2026, S593: "0 of X soll eigentlich nie angezeigt werden: fehlt ganz … Of wird nur
//   gezeigt, wenn zeigbares nicht angezeigt wird. Für alle Ansichten einheitlich lösen!"): a group with nothing shown is left
//   out; "n of m statements" only when n < m, else "m statements"; while a node is selected only the numbers of its marking
//   ("3 concepts, 1 theory", provider field marked). Without anything shown the line is left out.
//   Without a group of entities switched on it says so. The count shows also while a single node is selected, below the
//   line "Edges" (todo B1048; user, 8 December 2026: "von S443 übernimm aber die zweite Zeile (jeweils für beide Fälle!!)");
//   area-select.js asks again after every change of the selection. The layouts Matrix and Circle draw no node; there the box hides (provider:
//   none; todo B467*).
// The line "Edges" (todo B1007; user, 7 December 2026: "Grundsätzlich sollte irgendwo deutlich sichtbar angezeigt werden, was die
// eingeblendeten Kanten bedeuten, auch die Standardkanten, die man über "Relations" ausgewählt hat"; decisions 4 b, 6 a, 7 a,
// 8 a): above the count in the same box, at most two lines, the selection first (selectionEdges, set by area-pin.js), then the
// kind of edges switched on in the panel "Relations" (relationEdges(fn), set by area-graph.js). Each line: per entry a sample
// of the line (edgeSymbol of area-toolbar-common.js, the drawer of the segments of the panel "Relations", R3; the selected node
// at the left, the end signs grey, only line and arrow in the colour of its kind) and its meaning, all in one row, without
// numbers and without the name of the node (user, 7 December 2026, S428: "am besten in eine Zeile. Schließ-x wie alle anderen
// … Zahlen sollten weg. Pfeilrichtungen einheitlich: der markierte Knoten steht zuerst. Symbole grau, nur Pfeile farbig"). While a node is
// selected the count stands below the lines as well (todo B1048; user, 8 December 2026: "von S443 übernimm aber die zweite
// Zeile (jeweils für beide Fälle!!)"). Hovering an entry highlights its lines (row.hover(id)); a click on
// the line does nothing (todo B1384; user, 17 December 2026: "Klick in Kantenlegende soll Edges panel nicht öffnen"). No × (todo B1057; user, 8 December 2026, S451: "Das Schließkreuz ersatzlos
// wegnehmen, es tut das falsche").
//   row { entries: [{ id, label, kind, ends, colour, tip? }], hover(id) }
(function () {
  "use strict";
  const NAMES = [["concepts", "concept", "concepts"], ["statements", "statement", "statements"], ["proofs", "proof", "proofs"], ["conjectures", "conjecture", "conjectures"], ["methods", "method", "methods"], ["theories", "theory", "theories"]];
  let box = null, provider = null, lastHtml = "", selRow = null, relProvider = null, relOwn = null, rows = {};
  const num = (n) => n.toLocaleString("en-US");
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  function ensure() {
    if (box && box.isConnected) return box;
    const host = document.querySelector(".graph");
    if (!host) return null;
    box = document.createElement("div");
    box.className = "knoten-zahl schwebe-karte";
    box.hidden = true;
    host.appendChild(box);
    lastHtml = "";
    ["pointerdown", "wheel", "dblclick"].forEach((t) => box.addEventListener(t, (ev) => ev.stopPropagation()));
    box.addEventListener("click", (ev) => ev.stopPropagation());
    box.addEventListener("mouseover", (ev) => {
      const e = ev.target.closest(".kz-eintrag"), line = e && e.closest(".kz-kanten"), row = line && rows[line.dataset.origin];
      if (row && row.hover) row.hover(e.dataset.group);
    });
    box.addEventListener("mouseout", (ev) => {
      const e = ev.target.closest(".kz-eintrag");
      if (!e || (ev.relatedTarget && e.contains(ev.relatedTarget))) return;
      const line = e.closest(".kz-kanten"), row = line && rows[line.dataset.origin];
      if (row && row.hover) row.hover(null);
    });
    return box;
  }
  // one line "Edges"; origin "selection" or "relations"; both look alike, without a name of the origin (todo B1048; user,
  // 8 December 2026, S442/S443: "S442 ist das Vorbild (ohne \"Relations\" …)")
  function edgeLine(origin, row) {
    const C = window.AREA_TOOLBAR && window.AREA_TOOLBAR.common, tips = window.AREA_TIP;
    const sample = (e) => (C ? `<span class="kz-muster" style="color:${esc(e.colour)}">${C.edgeSymbol(e.ends, row.own ? { own: row.own } : null)}</span>` : "");
    // tipHtml: the tooltip of a kind of edges from edgeTip (area-toolbar-common.js, todo B1121); tip: a plain text
    const tipOf = (e) => (!tips ? "" : e.tipHtml ? tips.rich(e.tipHtml) : e.tip ? tips.rich(esc(e.tip)) : "");
    const entry = (e) => `<span class="kz-eintrag" data-group="${esc(e.id)}"${tipOf(e)}>${sample(e)}<span class="kz-name">${esc(e.label)}</span>` +
      `</span>`;
    return `<div class="kz-kanten" data-origin="${origin}">` +
      row.entries.map(entry).join('<span class="kz-trenner"> · </span>') + `</div>`;
  }
  let planned = 0;
  function moving() {
    const host = box && box.parentNode, svg = host && host.querySelector("svg.area-graph");
    return !!host && (host.classList.contains("dragging") || (!!svg && (svg.classList.contains("zoom-unterwegs") || svg.classList.contains("geste"))));
  }
  function refresh() {
    if (planned) return;
    planned = requestAnimationFrame(() => { planned = 0; if (!moving()) refreshNow(); });
  }
  // the entries of a kind seen from the central nodes (dirs of relationOwn, todo B1235): one per direction with the label of the
  // line of a selected node ("Used by", "Rests on …"; fields out and in of the kind) and an edge into the node drawn back
  function directed(entries, dirs) {
    if (!dirs || !dirs.length) return entries;
    const KINDS = (window.AREA_GRAPH_BUILD && window.AREA_GRAPH_BUILD.KINDS) || [];
    return entries.flatMap((e) => {
      const K = KINDS.find((q) => q.key === e.kind || q.inside === e.kind);
      if (!K || (e.ends && e.ends[2])) return [e];
      return dirs.map((d) => Object.assign({}, e, { id: e.id, label: (d === "in" ? K.in : K.out) || e.label, ends: d === "in" ? [e.ends[1], e.ends[0], "back"] : e.ends }));
    });
  }
  function refreshNow() {
    if (planned) { cancelAnimationFrame(planned); planned = 0; }
    const b = ensure();
    if (!b) return;
    let r = null, rel = null;
    try { r = provider ? provider() : null; } catch (e) { r = null; }
    try { rel = relProvider ? relProvider() : null; } catch (e) { rel = null; }
    if (r && r.none) { b.hidden = true; return; }
    rows = {};
    const lines = [];
    if (selRow && selRow.entries.length) { rows.selection = selRow; lines.push(edgeLine("selection", selRow)); }
    // the line "Relations" with the central node of its edges as its selected node (relationOwn, area-map-nodes.js), and without
    // the entries the selection already names (todo B1046; user, 8 December 2026, S441: two equal lines after a click)
    if (rel && relOwn && !rel.own) rel = Object.assign({}, rel, { own: relOwn, entries: directed(rel.entries, relOwn.dirs) });
    if (rel && selRow && selRow.entries.length) rel = Object.assign({}, rel, { entries: rel.entries.filter((e) => !selRow.entries.some((x) => x.id === e.id)) });
    if (rel && rel.entries.length) { rows.relations = rel; lines.push(edgeLine("relations", rel)); }
    let count = "";
    if (provider) {
      const C = (r && r.counts) || {};
      const M = r && r.marked;
      const parts = M
        ? NAMES.filter(([k]) => M[k] > 0).map(([k, one, many]) => `${num(M[k])} ${M[k] === 1 ? one : many}`)
        : NAMES.filter(([k]) => C[k] && C[k][0] > 0).map(([k, one, many]) => { const [n, m] = C[k]; return (n < m ? `${num(n)} of ` : "") + `${num(m)} ${m === 1 ? one : many}`; });
      const none = !M && !NAMES.some(([k]) => C[k]);
      count = parts.length ? `<span class="kz-text">Shown: ${parts.join(", ")}</span>` : none ? '<span class="kz-text">No concepts, statements, conjectures, methods or theories switched on</span>' : "";
    }
    if (!lines.length && !count) { b.hidden = true; return; }
    const html = lines.join("") + count;
    if (html !== lastHtml) { b.innerHTML = html; lastHtml = html; }
    b.hidden = false;
  }
  setInterval(refresh, 500);
  window.AREA_NODE_COUNT = {
    provide: (fn) => { provider = fn; refresh(); }, refresh, refreshNow,
    selectionEdges: (row) => { selRow = row; refresh(); },
    relationEdges: (fn) => { relProvider = fn; refresh(); },
    relationOwn: (own) => { relOwn = own; refresh(); },
  };
})();
