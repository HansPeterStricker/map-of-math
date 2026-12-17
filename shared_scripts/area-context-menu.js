// The context menu of the page areas.html (todo B487, plan reports/B487 2026-11-17 Kontextmenue/plan.md, task 3, P4 to P9;
// graphs/SPEC-areas.md 6.8, "Kontextmenü"): a right click on a node, the point or region of an area, the
// hexagon or region of a subarea, a row of the legend, the small world map or a link of the card opens the menu of that
// object. Its entries are those of AREA_MENU_RULES.entries (area-menu-rules.js): the kinds of edges and relations with their
// direction and number, and the commands.
//   mouse over an entry   the preview of its target (SELECT.preview with over, R10: the same target its click selects)
//   click, Enter          an entry selects its target (SELECT.click), a command runs; the menu closes
//   arrows up and down    move the mark (with the preview, as the mouse over); Tab does not leave the menu
//   closing               a click beside it (that click has no other effect), the wheel, a key other than the arrows and
//                         Enter (Escape too, F2 A of the plan), the window losing the focus; without a choice the preview
//                         ends and the selection before stays
//   opening               the right click (contextmenu) at the object; a long touch (550 ms, moving less than 8 px) sends
//                         a contextmenu to the element under the finger, the click after it is swallowed; the key
//                         ContextMenu and Shift+F10 open the menu of the object under the mouse, else of the selection
// The menu is one element div.kontextmenue with the common class of the cards (schwebe-karte, todo B475) in the document, not
// in the <svg>: opening and closing draw nothing of the map and move no view (R2).
//   State: the element, the entries shown, the mark, whether an entry set the preview.
//   deps: select (the api of area-select.js: click, select, preview, open, selected, hovered), model (area-model.js:
//         kindsAt, lookupAny, areaBandsAllowed, KIND_COLOUR), api (bandCounts of
//         area-graph-bands.js, tip), mapNodes (subBandPairs of area-map-nodes.js), state, svg, esc; openGraph, closeGraph
//         and shownRec of the window of the proof graph (area-tree-view.js; todo B977).
//   api: open(target, ev | { clientX, clientY }, own?, name?), close(), isOpen(); own: the entries of an object outside the map
//         ([{ section, items: [{ label, run }] }], the nodes of the proof graph, todo B699.9).
// Loaded after area-select.js and before area-zoom.js, which creates it after the selection.
(function () {
  "use strict";
  window.AREA_CONTEXT_MENU = { create(deps) {
    const { select: S, model: MD, api, mapNodes, state, svg, esc } = (window.AREA_DEPS || ((d) => d))(deps, "area-context-menu.js");
    const R = window.AREA_MENU_RULES, LONG_MS = 550, LONG_MOVE = 8;
    const box = document.createElement("div");
    box.className = "kontextmenue schwebe-karte";
    box.setAttribute("role", "menu");
    box.hidden = true;
    document.body.appendChild(box);
    const heading = document.createElement("div");
    heading.className = "km-titel";
    const floating = window.AREA_FLOATING.attach({ box, head: heading, host: document.documentElement, fitHeight: true });
    // swallowUntil: the clicks until then have no effect (a click beside the menu); swallowAll: also on the menu (the finger of a
    // long touch is lifted over the menu just opened)
    let items = [], mark = -1, previewing = false, swallowUntil = 0, swallowAll = false, keyOpenAt = 0;
    const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
    document.addEventListener("mousemove", (ev) => { mouse.x = ev.clientX; mouse.y = ev.clientY; }, true);
    const isOpen = () => !box.hidden;
    const chosenKind = () => [...state.kinds][0];
    const KINDS = () => ((window.AREA_GRAPH_BUILD && window.AREA_GRAPH_BUILD.KINDS) || []).filter((k) => k.key !== "msc");
    // the counts of an object (P3, P5): a node its partners per kind and direction, an area its bands, a subarea its pairs of
    // subareas; areas and subareas none while entities are shown
    function counts(t) {
      if (t.kind === "node") return MD.kindsAt(t.key);
      if (!MD.areaBandsAllowed()) return [];
      if (t.kind === "area") return api.bandCounts ? api.bandCounts(t.key) : [];
      if (t.kind !== "subarea") return [];
      const out = [];
      KINDS().forEach((K) => (K.undirected || K.key === "theory" ? ["in"] : ["in", "out"]).forEach((dir) => { const n = mapNodes.subBandPairs(t.key, dir, K.key).size; if (n > 0) out.push({ kind: K.key, dir, n }); }));
      return out;
    }
    // the direction of a left click on t (todo B681.4, rule AREA_SELECTION.defaultDir): the edges of the kind chosen in the
    // toolbar, counted as they are drawn; a node by partnersOf (a method only "out", dirFor), an area by its point (bands) and
    // a subarea by counts; an area chosen by its region, a group and an analogy "in"
    function defaultDir(t) {
      const kind = chosenKind();
      let count;
      if (t.kind === "node") count = (dir) => MD.partnersOf(t.key, MD.dirFor(t.key, dir)).length;
      else if (t.kind === "subarea" || (t.kind === "area" && t.bands)) { const c = counts(t); count = (dir) => (c.find((x) => x.kind === kind && x.dir === dir) || { n: 0 }).n; }
      else return "in";
      return window.AREA_SELECTION.defaultDir(count);
    }
    // the proofs of a statement shown (P4): per proof its proof graph in the two equivalent views, as the switch "Proof graph:"
    // of the card (todo B977; user, 6 December 2026: "Beide sollten immer alternativ nebeneinander angeboten werden"):
    // "Proof graph as diagram" opens the window of the reconstruction shown (grey without one), "Proof graph on the map"
    // selects AREA_SELECTION.proofGraphTarget (AREA_DATA.proofOnMap; grey without a node to show); each with a tick while it is
    // shown, a click then ends it (the window closes, the statement alone is selected). "Proof graph on the map" has the preview
    // of its target while not shown (todo B980; user, 6 December 2026: "soll die Pfeile auch schon in der Vorschau zeigen, wie bei
    // den anderen Einträgen auch"; R10)
    function proofActions(key) {
      const L = MD.lookupAny(key);
      if (!L || !L.t) return [];
      const D = window.AREA_DATA.get(), SEL = window.AREA_SELECTION, plain = { kind: "node", key, dir: "in" };
      return (L.e.proofs || []).map((p, j) => {
        const dg = window.AREA_INFOCARD_PROOF.diagram(key, j, D.reconstructionsOf(key, j)), rec = dg.rec, shown = !!deps.shownRec && deps.shownRec(key, j) != null;
        const map = SEL.proofGraphTarget(key, j), onMap = R.same(S.selected(), map), any = SEL.proofOnMapShows(D, key, j);
        const diagram = rec ? { label: "Proof graph as diagram", indent: true, checked: shown, run: () => { if (shown) deps.closeGraph(); else { S.select(plain); deps.openGraph(key, j, rec); } } }
          : { label: "Proof graph as diagram", indent: true, tip: "No proof graph derived yet" };
        // a trivial graph on the map has no entry "Proof graph on the map" unless it is shown (todo B1253, decision 2 a)
        const onTheMap = any || onMap ? { label: "Proof graph on the map", indent: true, checked: onMap, preview: onMap ? null : map, run: () => S.select(onMap ? plain : map) } : null;
        // a trivial graph has no entry "Proof graph as diagram" unless it is shown (todo B940, decisions 2 a, 5 a)
        return { name: p.name || "Proof " + (j + 1), items: (dg.trivial && !shown ? [] : [diagram]).concat(onTheMap ? [onTheMap] : []) };
      });
    }
    // the dictionaries of a node or theory (todo B486): their entry opens the card of the analogy
    function dictionaries(t) {
      if (t.kind !== "node") return [];
      const AI = window.AREA_DATA.get().analogyIndex(), keys = [...new Set((AI.ofNode.get(t.key) || []).concat(AI.ofTheory.get(t.key) || []))];
      return keys.map((k) => ({ key: k, name: AI.byKey.get(k).name }));
    }
    const ctxOf = () => ({
      typeOf: (key) => R.typeOf(MD.lookupAny(key)), counts, kinds: KINDS(), relationKinds: window.RELATION_KINDS || {}, relationKeys: window.RELATION_KIND_KEYS,
      colour: (k) => MD.KIND_COLOUR(k), proofActions, dictionaries, showCard: (t) => S.open({ kind: t.kind, key: t.key }),
      defaultKind: () => chosenKind(),
      selected: S.selected(),
    });
    // ------------------------------------------------------------ drawing
    function render(E, title, compact, grip) {
      items = [];
      let html = "";
      box.classList.toggle("km-knoten", compact);
      heading.textContent = title;
      // a menu without a title keeps a small grip at the top right to move it (todo B1379; user, 17 December 2026: "da wir in der
      // Landkarte das Menü verschieben können wollen, muss der Titel doch wieder her. Oder Du fügst einen kleinen Anfasser oben
      // rechts ein"); not on a menu of its own (own: the menu of a name in the info card, todo B1158)
      heading.classList.toggle("km-griff", !title && !!grip);
      heading.title = !title && grip ? "Drag to move" : "";
      E.forEach((sec) => {
        if (sec.section) html += `<div class="km-abschnitt">${esc(sec.section)}</div>`;
        sec.items.forEach((it) => {
          if (it.heading) { html += `<div class="km-beweis">${esc(it.heading)}</div>`; return; }
          const i = items.push(it) - 1, dis = !it.command && !it.target && !it.run ? " km-aus" : "";
          const patch = it.colour ? `<span class="km-farbe" style="background:${esc(it.colour)}"></span>` : `<span class="km-farbe km-leer"></span>`;
          const count = !compact && it.n != null ? ` (${it.n})` : "";
          const inner = `<span class="km-haken">${it.checked ? "✓" : ""}</span>${compact ? "" : patch}<span class="km-text">${esc(it.label)}${count}</span>${it.shortcut ? `<span class="km-kuerzel">${esc(it.shortcut)}</span>` : ""}`;
          const attrs = `class="km-eintrag${dis}${it.indent ? " km-eingerueckt" : ""}${it.shortcut || it.plain ? " km-zeigen" : ""}" role="menuitem" data-i="${i}"` + (it.kind ? ` data-kind="${esc(it.kind)}" data-dir="${it.dir}"` : "") + (it.rec ? ` data-rec="1"` : "") + (it.isDefault ? ` data-default="out"` : "") + (it.command ? ` data-command="${it.command}"` : "");
          // an entry that opens a new tab of the browser carries the external sign (STYLEGUIDE.md H3, H5; todo B1132)
          html += it.href ? `<a ${attrs} href="${esc(it.href)}" target="_blank" rel="noopener">${inner}${window.AREA_INFOCARD_REFS ? window.AREA_INFOCARD_REFS.EXTERNAL_SIGN : ""}</a>` : `<div ${attrs}>${inner}${it.external && window.AREA_INFOCARD_REFS ? window.AREA_INFOCARD_REFS.EXTERNAL_SIGN : ""}</div>`;
        });
      });
      heading.hidden = !title;
      box.replaceChildren(heading);
      box.insertAdjacentHTML("beforeend", html + `<div class="km-hinweis"></div>`);
    }
    // the menu of a node stands GAP px beside the box of its node and name, on the side with more room, so that the node, its
    // name and their surroundings stay visible (todo B986); other objects: at the pointer
    const GAP = 24;
    function nodeBox(el) {
      const g = el && el.closest ? el.closest("[data-key]") : null, hit = g && g.querySelector("path.treffer");
      if (!hit) return null;
      const rs = [hit.getBoundingClientRect()], nm = window.NODE_DRAW && window.NODE_DRAW.nameOf ? window.NODE_DRAW.nameOf(g) : null;
      if (nm && nm.getBoundingClientRect) { const r = nm.getBoundingClientRect(); if (r.width > 0) rs.push(r); }
      const l = Math.min(...rs.map((r) => r.left)), t = Math.min(...rs.map((r) => r.top));
      return { left: l, top: t, right: Math.max(...rs.map((r) => r.right)), bottom: Math.max(...rs.map((r) => r.bottom)) };
    }
    function place(x, y, near) {
      box.style.left = "0px"; box.style.top = "0px";
      const w = box.offsetWidth, h = box.offsetHeight;
      if (near) {
        const right = innerWidth - near.right, left = near.left;
        if (right >= w + GAP + 4 || right >= left) x = near.right + GAP; else x = near.left - GAP - w;
        y = near.top;
      }
      floating.place({ x: Math.max(4, Math.min(x, innerWidth - w - 4)), y: Math.max(4, Math.min(y, innerHeight - h - 4)) });
      floating.clamp();
    }
    // ------------------------------------------------------------ the mark and the preview (R10)
    function setMark(i) {
      if (i === mark) return;
      mark = i;
      box.querySelectorAll(".km-eintrag.markiert").forEach((x) => x.classList.remove("markiert"));
      const it = items[i], e = it ? box.querySelector(`[data-i="${i}"]`) : null;
      if (e) { e.classList.add("markiert"); if (e.scrollIntoView) e.scrollIntoView({ block: "nearest" }); }
      // the tooltip of the entry: a grey line of its own at the bottom of the menu
      const hint = box.querySelector(".km-hinweis");
      if (hint) hint.textContent = it ? it.tip || "" : "";
      // only the entries of kinds and those with a preview of their own (it.preview) have a preview; commands none
      const pv = it && (it.preview || (it.kind && it.target));
      if (pv) { previewing = true; S.preview(pv, { over: true }); }
      else endPreview();
    }
    function endPreview() { if (previewing) { previewing = false; S.preview(null, { over: true }); } }
    // ------------------------------------------------------------ opening, choosing, closing
    // own: the entries of an object outside the map ([{ section, items: [{ label, run }] }]; the nodes of the proof graph, todo
    // B699.9): a click runs run
    function open(t, ev, own, name) {
      if (!t) return;
      // an area by its region, its row or the small map gets the menu of its point (bands: true)
      const target = Object.assign({ kind: t.kind, key: t.key }, t.kind === "area" ? { bands: true } : {});
      if (api.tip) api.tip.hidden = true;
      endPreview();
      mark = -1;
      const compact = target.kind === "node" || target.kind === "proof-node";
      // no title for a node: its name stands beside the mouse, and the menu of the node and of its name are the same (todo
      // B1379; user, 17 December 2026: "Ohne Wiederholung des Knotenlabels"); a menu of its own (proof graph) may name one
      const title = name || "";
      // a node joined to the selected node (a copy of the selection): only "Show info card", as a tab of the card, the selection
      // stays (todo B1379; user, 17 December 2026: "Show info card für mit-markierten Knoten öffnet nicht nur die Infokarte,
      // sondern macht ihn zum haupt-markierten. Ganz schlecht. … Kontextmenü für alle Knoten, die mit dem markierten verbunden
      // sind, zeigen NUR "Show info card"")
      const sel = S.selected(), partner = !own && target.kind === "node" && sel && sel.kind === "node" && sel.key !== target.key &&
        !!document.querySelector('g.schwebe-praemissen .hv-knoten[data-key="' + String(target.key).replace(/"/g, '\\"') + '"]');
      const entries = own || (partner ? [{ section: "", items: [{ label: "Show info card", run: () => S.cardOnly(target) }] }] : R.entries(target, ctxOf()));
      if (!entries.length) { close(); return; }
      render(entries, String(title).replace(/<[^>]+>/g, "").trim(), compact, !own);
      // the object of the menu, for the tests (tests/ui-helpers.js, rightOut)
      box.dataset.target = JSON.stringify(target);
      box.hidden = false;
      const near = target.kind === "node" && ev && ev.target ? nodeBox(ev.target) : null;
      place(ev && ev.clientX != null ? ev.clientX : mouse.x, ev && ev.clientY != null ? ev.clientY : mouse.y, near);
    }
    function close() {
      if (!isOpen()) return;
      box.hidden = true;
      mark = -1;
      endPreview();
    }
    // the choice of an entry (P8): a kind selects its target by the click rule; "Info card" selects the object as it is shown
    // without a kind; a link opens by itself (target _blank)
    function choose(i) {
      const it = items[i];
      if (!it || (!it.target && !it.command && !it.run)) return;
      close();
      if (it.run) it.run(); else S.click(it.target);
    }
    box.addEventListener("click", (ev) => {
      const e = ev.target.closest(".km-eintrag");
      if (!e) return;
      ev.preventDefault();
      choose(+e.dataset.i);
    });
    box.addEventListener("mouseover", (ev) => { const e = ev.target.closest(".km-eintrag"); if (e) setMark(+e.dataset.i); });
    box.addEventListener("mouseleave", () => { setMark(-1); });
    box.addEventListener("contextmenu", (ev) => { ev.preventDefault(); ev.stopPropagation(); });
    // a click beside the menu closes it and has no other effect (P9); a right click beside it opens the menu there
    // a new touch or press: the click of a long touch did not come (the browser sent none)
    document.addEventListener("pointerdown", () => { if (swallowAll) { swallowAll = false; swallowUntil = 0; } }, true);
    const beside = (ev) => isOpen() && !box.contains(ev.target);
    document.addEventListener("pointerdown", (ev) => {
      if (!beside(ev)) return;
      close();
      if (ev.button === 2) return;
      swallowUntil = performance.now() + 800; swallowAll = false;
      ev.stopPropagation(); ev.preventDefault();
    }, true);
    ["mousedown", "mouseup", "click", "dblclick"].forEach((type) => document.addEventListener(type, (ev) => {
      if (performance.now() > swallowUntil || (box.contains(ev.target) && !swallowAll)) return;
      ev.stopPropagation(); ev.preventDefault();
      if (type === "click") { swallowUntil = 0; swallowAll = false; }
    }, true));
    document.addEventListener("wheel", (ev) => { if (beside(ev)) close(); }, true);
    window.addEventListener("blur", close);
    window.addEventListener("resize", close);
    // ------------------------------------------------------------ keyboard (P9)
    const enabled = () => items.map((it, i) => (it.target || it.command || it.run ? i : -1)).filter((i) => i >= 0);
    document.addEventListener("keydown", (ev) => {
      if (isOpen()) {
        const on = enabled(), at = on.indexOf(mark);
        if (ev.key === "ArrowDown" || ev.key === "ArrowUp") { ev.preventDefault(); ev.stopPropagation(); if (on.length) setMark(on[(at < 0 ? (ev.key === "ArrowDown" ? 0 : on.length - 1) : (at + (ev.key === "ArrowDown" ? 1 : on.length - 1)) % on.length)]); return; }
        if (ev.key === "Enter") { ev.preventDefault(); ev.stopPropagation(); const a = items[mark] && items[mark].command === "link" ? box.querySelector(`[data-i="${mark}"]`) : null; if (a) a.click(); else choose(mark); return; }
        if (ev.key === "Tab") { ev.preventDefault(); return; }
        if (ev.key === "Shift") return;
        close();
        if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); return; }
      }
      if (ev.key === "ContextMenu" || (ev.key === "F10" && ev.shiftKey)) {
        if (ev.target && /^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName)) return;
        const underPointer = document.elementFromPoint(mouse.x, mouse.y)?.closest("[data-key]");
        const key = underPointer && svg.contains(underPointer) && underPointer.dataset.key;
        const hovered = key && MD.lookupAny(key) ? { kind: "node", key } : S.hovered();
        const t = hovered || S.selected();
        if (!t || !["node", "area", "subarea"].includes(t.kind)) return;
        ev.preventDefault();
        keyOpenAt = performance.now();
        const at = hovered ? { clientX: mouse.x, clientY: mouse.y } : centreOf(t);
        open(t, at);
        // opened by the keyboard: the first entry is marked (with its preview)
        const on = enabled();
        if (on.length) setMark(on[0]);
      }
    }, true);
    // the key ContextMenu also sends a contextmenu to the element with the focus: not the menu of the browser
    document.addEventListener("contextmenu", (ev) => { if (performance.now() - keyOpenAt < 500) ev.preventDefault(); });
    // the middle of the element of a selection (a node by its key, an area by its point, a subarea by its hexagon), else of the
    // picture
    function centreOf(t) {
      const sel = t.kind === "node" ? `[data-key="${CSS.escape(t.key)}"]` : t.kind === "subarea" ? `[data-sub="${CSS.escape(t.key)}"]` : `g.knoten-alle > g.knoten[data-key="${CSS.escape(t.key)}"]`;
      const e = [...svg.querySelectorAll(sel)].find((x) => x.getBoundingClientRect().width > 0), b = (e || svg).getBoundingClientRect();
      return { clientX: b.left + b.width / 2, clientY: b.top + b.height / 2 };
    }
    // ------------------------------------------------------------ the long touch (P9)
    let long = null, sawContext = false;
    document.addEventListener("contextmenu", () => { sawContext = true; if (long) { clearTimeout(long.timer); long = null; } }, true);
    document.addEventListener("pointerdown", (ev) => {
      if (ev.pointerType !== "touch" || box.contains(ev.target)) return;
      sawContext = false;
      const el = ev.target, x = ev.clientX, y = ev.clientY;
      long = { x, y, timer: setTimeout(() => {
        long = null;
        if (sawContext || !el.isConnected) return;
        swallowUntil = performance.now() + 1500; swallowAll = true;
        el.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 2 }));
      }, LONG_MS) };
    }, true);
    document.addEventListener("pointermove", (ev) => { if (long && Math.hypot(ev.clientX - long.x, ev.clientY - long.y) >= LONG_MOVE) { clearTimeout(long.timer); long = null; } }, true);
    ["pointerup", "pointercancel"].forEach((t) => document.addEventListener(t, () => { if (long) { clearTimeout(long.timer); long = null; } }, true));
    return { open, close, isOpen, defaultDir };
  } };
})();
