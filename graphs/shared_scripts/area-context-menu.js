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
//   deps: select (the api of area-select.js: click, select, preview, zoomTo, selected, hovered), model (area-model.js:
//         kindsAt, lookupAny, areaBandsAllowed, KIND_COLOUR), api (bandCounts of
//         area-graph-bands.js, tip), mapNodes (subBandPairs of area-map-nodes.js), state, svg, esc.
//   api: open(target, ev | { clientX, clientY }, own?), close(), isOpen(); own: the entries of an object outside the map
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
    // the proofs of a statement shown (P4)
    function proofActions(key) {
      const L = MD.lookupAny(key);
      if (!L || !L.t) return [];
      const D = window.AREA_DATA.get(), PV = window.PROOF_VARIANTS;
      return (L.e.proofs || []).flatMap((p, j) => {
        const items = [], target = { kind: "node", key };
        const rec = PV && PV.bestGraph(D.reconstructionsOf(key, j));
        if (MD.partnersOf(key, "in", "proof-statements", { proof: j }).length) {
          const show = Object.assign(window.AREA_SELECTION.proofGraphTarget(key, j), { via: "proof-statements" });
          items.push({ label: "Show statements used in this proof", target: show, checked: R.same(S.selected(), show), indent: true });
        }
        if (rec) items.push({ label: "Open proof graph", indent: true, run: () => { S.select(target); deps.openGraph(key, j, rec); } });
        return items.length ? [{ name: p.name || "Proof " + (j + 1), items }] : [];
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
      colour: (k) => MD.KIND_COLOUR(k), proofActions, dictionaries, openCard: (key) => S.select({ kind: "node", key }),
      defaultKind: () => chosenKind(),
      // the number of nodes "Proof graph on the map" draws (todo B680; B678.3)
      recursive: (key) => MD.partnersOf(key, "in", "proof").length,
      selected: S.selected(),
    });
    // ------------------------------------------------------------ drawing
    function render(E, title, compact) {
      items = [];
      let html = "";
      box.classList.toggle("km-knoten", compact);
      heading.textContent = title;
      E.forEach((sec) => {
        if (sec.section) html += `<div class="km-abschnitt">${esc(sec.section)}</div>`;
        sec.items.forEach((it) => {
          if (it.heading) { html += `<div class="km-beweis">${esc(it.heading)}</div>`; return; }
          const i = items.push(it) - 1, dis = !it.command && !it.target && !it.run ? " km-aus" : "";
          const patch = it.colour ? `<span class="km-farbe" style="background:${esc(it.colour)}"></span>` : `<span class="km-farbe km-leer"></span>`;
          const count = !compact && it.n != null ? ` (${it.n})` : "";
          const inner = `<span class="km-haken">${it.checked ? "✓" : ""}</span>${compact ? "" : patch}<span class="km-text">${esc(it.label)}${count}</span>`;
          const attrs = `class="km-eintrag${dis}${it.indent ? " km-eingerueckt" : ""}" role="menuitem" data-i="${i}"` + (it.kind ? ` data-kind="${esc(it.kind)}" data-dir="${it.dir}"` : "") + (it.rec ? ` data-rec="1"` : "") + (it.isDefault ? ` data-default="out"` : "") + (it.command ? ` data-command="${it.command}"` : "");
          html += it.href ? `<a ${attrs} href="${esc(it.href)}" target="_blank" rel="noopener">${inner}</a>` : `<div ${attrs}>${inner}</div>`;
        });
      });
      heading.hidden = !title;
      box.replaceChildren(heading);
      box.insertAdjacentHTML("beforeend", html + `<div class="km-hinweis"></div>`);
    }
    function place(x, y) {
      box.style.left = "0px"; box.style.top = "0px";
      const w = box.offsetWidth, h = box.offsetHeight;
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
      // only the entries of kinds have a preview; commands none
      if (it && it.kind && it.target) { previewing = true; S.preview(it.target, { over: true }); }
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
      const title = name || (target.kind === "node" && MD.lookupAny(target.key)?.e.name) || "";
      const entries = own || R.entries(target, ctxOf());
      if (!entries.length) { close(); return; }
      render(entries, String(title).replace(/<[^>]+>/g, ""), compact);
      // the object of the menu, for the tests (tests/ui-helpers.js, rightOut)
      box.dataset.target = JSON.stringify(target);
      box.hidden = false;
      place(ev && ev.clientX != null ? ev.clientX : mouse.x, ev && ev.clientY != null ? ev.clientY : mouse.y);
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
