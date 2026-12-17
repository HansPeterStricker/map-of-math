// Toolbar of graphs/areas.html, part "search" (todo B150, 9 November 2026: taken out of area-graph.js and area-zoom.js; todo
// B341, finding M2 of the review B295: area-toolbar.js split at its six factories into one file each, the text of the
// factories unchanged). The search field in the title row (index, list, choice).
// Interface: window.AREA_TOOLBAR.search(deps); deps is a plain object without getters (todo B164), read once at the start
// through AREA_DEPS, which names a member without a value. The factory runs at the place where its code stood before, so
// that the order of the listeners and of the first drawings is unchanged.
//   called from area-zoom.js
//   deps: allAreas, state, api, Z, INTER; util (esc, richHtml, num), model (keyOf, TZ), geometry (mapLayout, splitMsc,
//         subareaName, classFills, areaBox), nodes (classTitle), inner (contents, keyOfInside, buildInterior);
//         callback openTarget (zoomTo of area-select.js: a hit acts as a double click); revealNode of the root (a theorem,
//         concept or method found; the same way as a highlight of the panel "Explore", todo B156), showProof of area-select.js
//         (a proof found: its theorem selected, its card with the proof unfolded; todos B259, B584)
//   returns: setupSearch
// Loaded after area-toolbar-common.js (window.AREA_TOOLBAR and the names shared by the parts) and before area-zoom.js and
// area-graph.js, which call the factory (list extra of tests/make-overview.js).
(function () {
  "use strict";
  // ---- search: search field in the title row
  function search(deps) {
    const { allAreas, state, api, Z, INTER, util, model, geometry, nodes, view, inner } = (window.AREA_DEPS || ((d) => d))(deps, "area-toolbar-search.js");
    const { esc, richHtml, num } = util;
    const { keyOf, TZ } = model;
    const { mapLayout, splitMsc, subareaName, classFills, areaBox } = geometry;
    const { classTitle } = nodes;
    const { contents, keyOfInside, buildInterior } = inner;
    // callbacks into modules created later (area-focus.js, area-pin.js, area-tree-view.js, area-infocard.js)
    const { openTarget } = (window.AREA_DEPS || ((d) => d))(deps, "area-toolbar-search.js");
    // the transition of the root that shows a node (a function declaration, passed directly)
    const { revealNode, showProof } = (window.AREA_DEPS || ((d) => d))(deps, "area-toolbar-search.js");
    // ------------------------------------------------------------ search (7 November 2026)
    // User: "Wir brauchen dringend die Suche wieder … nach Gebieten, Teilgebieten, Entitäten … Autocomplete-Einträge nach Typ
    // gruppiert, Klick auf einen Treffer funktioniert wie Klick auf die Entität selbst". A field in the title row; the hits
    // grouped as Statements and conjectures (todo B1216), Concepts, Methods, Theories, Proofs, then Groups, Areas, Subareas (at most 5 each, "… n more"; user,
    // 13 December 2026: "Subareas erst nach den anderen Entitäten! Mentioned in descriptions weg", "Groups und Areas nach
    // Proofs!", todo B1207; the search in the
    // descriptions waits in the backlog, todo B1208). A choice works like a double click (group, area, subarea), like a
    // click on the node in focus (theorem, concept, method: the node shown, the chips unchanged, the card opens) or like a click
    // in the info card on a proof under "Used in proofs" (proof: its card with the proof unfolded; todos B259, B584). "/" jumps
    // into the field.
    const norm = (t) => String(t || "").replace(/<\/?[A-Za-z][^>]*>/g, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’`´]/g, "").replace(/[-‐‑–—_/,.;:()]/g, " ").replace(/\s+/g, " ").trim();
    let SIDX = null;
    function searchIndex() {
      if (SIDX) return SIDX;
      const rows = [];
      const AL0 = window.AREA_LAYOUT;
      ((AL0 && AL0.GROUPS) || []).filter((F) => !F.gray).forEach((F) => rows.push({ type: "group", name: F.name, n: norm(F.name), key: F.key, F }));
      allAreas.filter((u) => u.folder).forEach((u) => {
        rows.push({ type: "area", name: u.label, n: norm(u.label + " " + (u.folder.msc || "")), u, folder: u.folder.folder, inName: u.F ? u.F.name : "" });
        const P0 = mapLayout(u.folder.folder);
        if (P0) P0.classes.forEach((c, ci) => {
          const multi = c.name.includes(String.fromCharCode(10)), sp = splitMsc(multi ? "" : c.name), title = multi ? subareaName("Smaller classes") : sp.title.split(":")[0].trim();
          const codes = multi ? c.name.split(String.fromCharCode(10)).map((x) => splitMsc(x).code).join(" ") : sp.code;
          rows.push({ type: "subarea", name: title, n: norm(title + " " + codes), folder: u.folder.folder, ci, inName: u.label });
        });
      });
      const DATA = window.AREA_DATA.get();
      DATA.areas().forEach((a) => {
        [["theorem", "theorems"], ["concept", "concepts"]].forEach(([type, list]) => {
          const D = DATA.data(a, list);
          ((D && D[list]) || []).forEach((e) => {
            const key = keyOf(type === "theorem", a.prefix, e.id);
            // the name and the further names (field aliases; todo B469)
            rows.push({ type, name: e.name, n: norm([e.name].concat(e.aliases || []).join(" ")), key, folder: a.folder, imp: e.importance || 1, kind: e.kind });
            // the proofs of a theorem by name and author (todo B259; the persons with name, short name and aliases, todo B360.7): key p|<prefix>:<theorem id>/<slug>, the theorem behind;
            // ordered by the importance of the theorem (order), without stars of their own
            if (type === "theorem") (e.proofs || []).forEach((P, i) => {
              const name = P.name || "Standard proof", slug = String(P.id || "").split("/").pop();
              rows.push({ type: "proof", name, n: norm(name + " " + (window.PERSON_ROLES ? window.PERSON_ROLES.searchNames(window.PERSON_ROLES.proofPeople(e, i)) : "")), key: "p|" + a.prefix + ":" + e.id + "/" + slug, theorem: key, i, folder: a.folder, inName: e.name, kind: "proof", order: e.importance || 1 });
            });
          });
        });
        // the methods of the folder (todo B259): name
        const M = DATA.data(a, "methods");
        ((M && M.methods) || []).forEach((e) => {
          rows.push({ type: "method", name: e.name, n: norm(e.name), key: "m|" + a.prefix + ":" + e.id, folder: a.folder, imp: e.importance || 1, kind: "method" });
        });
        // the theories and programs of the folder (todo B305): name and further names
        const Y = DATA.data(a, "theories");
        ((Y && Y.theories) || []).forEach((e) => {
          rows.push({ type: "theory", name: e.name, n: norm([e.name].concat(e.aliases || []).join(" ")), key: DATA.placedKey("theory", a.prefix, e.id), folder: a.folder, imp: e.importance || 1, kind: e.kind });
        });
      });
      SIDX = rows;
      return rows;
    }
    const TYPES = [["theorem", "Statements and conjectures"], ["concept", "Concepts"], ["method", "Methods"], ["theory", "Theories"], ["proof", "Proofs"], ["group", "Groups"], ["area", "Areas"], ["subarea", "Subareas"]];
    let SR = { hits: [], open: new Set(), active: -1 }, searchBox = null, searchList = null;
    function runSearch(q) {
      const words = norm(q).split(" ").filter(Boolean);
      if (!words.length) return [];
      const at = (n, w) => { const i = n.indexOf(w); return i < 0 ? -1 : i === 0 || n[i - 1] === " " ? 0 : 1; };
      const hits = [];
      searchIndex().forEach((r) => {
        const ranks = words.map((w) => at(r.n, w));
        if (ranks.every((x) => x >= 0)) hits.push({ r, type: r.type, rank: Math.max(...ranks) });
      });
      hits.sort((a, b) => a.rank - b.rank || (b.r.imp || b.r.order || 0) - (a.r.imp || a.r.order || 0) || (a.r.name < b.r.name ? -1 : 1));
      return hits;
    }
    function highlight(name, q) {
      if (/<su[bp]>/.test(name)) return richHtml(name);
      const words = norm(q).split(" ").filter(Boolean);
      let out = esc(name);
      words.forEach((w) => {
        const re = new RegExp("(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").split("").join("[^a-z0-9]?") + ")", "i");
        out = out.replace(re, "<mark>$1</mark>");
      });
      return out;
    }
    function searchIcon(h) {
      const r = h.r;
      if (r.type === "group") return `<i class="sw-farbe" style="background:${r.F.color}"></i>`;
      if (r.type === "area") return window.AREA_LAYOUT.pointSvg(r.folder, r.u.F ? r.u.F.color : "#999", "sw-sym");
      if (r.type === "subarea") { const cl = classFills(r.folder)[r.ci]; return window.NODE_DRAW.symbolHtml("subarea", cl ? cl.fill : "#ccc", { cls: "sw-sym" }); }
      // a node or a proof with its symbol in the base colour of its area, as in the info card (NODE_DRAW.symbolHtml; todo B1216;
      // user, 13 December 2026: "korrekte Symbole in richtigen Farben anzeigen")
      if (r.type === "proof") return window.NODE_DRAW.symbolHtml("proof", null, { cls: "sw-sym" });
      // the kind drawn (a claimed proof, a theorem not yet proved then …: kindOfKey of area-model.js, as in the info card)
      const u = allAreas.find((x) => x.folder && x.folder.folder === r.folder), kind = (model.kindOfKey && r.key && model.kindOfKey(r.key)) || r.kind || r.type;
      return window.NODE_DRAW.symbolHtml(kind === "objekt" ? r.kind || r.type : kind, u && u.F ? u.F.color : window.NODE_SHAPES.grey(), { cls: "sw-sym" });
    }
    function renderSearch() {
      const q = searchBox.value;
      if (!norm(q)) { searchList.hidden = true; return; }
      const hits = SR.hits;
      if (!hits.length) { searchList.innerHTML = `<div class="sw-leer">No matches</div>`; searchList.hidden = false; return; }
      const flat = [];
      let html = "";
      TYPES.forEach(([t, title]) => {
        const all = hits.filter((h) => h.type === t);
        if (!all.length) return;
        const shown = SR.open.has(t) ? all : all.slice(0, 5);
        html += `<div class="sw-kopf">${title}</div>`;
        shown.forEach((h) => {
          const i = flat.length; flat.push(h);
          const r = h.r, imp = r.imp ? `<span class="sw-sterne">${"★".repeat(r.imp)}</span>` : "";
          const inn = r.type === "subarea" || r.type === "area" || r.type === "proof" ? r.inName : r.key ? classTitle(r.key) : "";
          html += `<div class="sw-zeile${i === SR.active ? " aktiv" : ""}" data-i="${i}">${searchIcon(h)}<span class="sw-name">${highlight(r.name, q)}</span>${imp}${inn ? `<span class="sw-in">in ${esc(inn)}</span>` : ""}</div>`;
        });
        if (all.length > shown.length) html += `<div class="sw-mehr" data-mehr="${t}">… ${num(all.length - shown.length)} more</div>`;
      });
      SR.flat = flat;
      searchList.innerHTML = html;
      searchList.hidden = false;
      const a = searchList.querySelector(".sw-zeile.aktiv");
      if (a) a.scrollIntoView({ block: "nearest" });
    }
    // the choice of a hit
    function chooseHit(h) {
      const r = h.r;
      searchList.hidden = true; searchBox.blur();
      // every hit acts as a double click on its object (click rule, point 11; todos B189, B193): selected, enlarged (its goal
      // fills the free picture), bold in the legend
      if (r.type === "group") { openTarget({ kind: "group", key: r.key }); return; }
      if (r.type === "area") { openTarget({ kind: "area", key: r.u.key }); return; }
      if (r.type === "subarea") { openTarget({ kind: "subarea", key: r.folder + "|" + r.ci }); return; }
      // a proof: its theorem selected and its card with this proof unfolded (showProof of area-select.js; todos B259, B584)
      if (r.type === "proof") { showProof(r.theorem, r.i); return; }
      // a theorem, concept or method: revealNode of the root
      if (r.key) revealNode(r.key);
    }
    function setupSearch() {
      if (searchBox && document.body.contains(searchBox)) return;
      const h1 = document.querySelector("header.leiste h1");
      if (!h1) return;
      const w = document.createElement("span");
      w.className = "suche suchfeld";
      w.innerHTML = `<span class="sw-lupe" aria-hidden="true">⌕</span><input type="search" id="suche-feld" placeholder="Search …" autocomplete="off" aria-label="Search areas, statements, concepts, methods, theories, proofs"${window.AREA_TIP ? window.AREA_TIP.rich('<div class="edge-tip"><b>Search</b><div>Areas, statements, concepts, methods, theories, proofs</div></div>') : ""}><div class="sw-liste" hidden></div>`;
      h1.appendChild(w);
      searchBox = w.querySelector("input"); searchList = w.querySelector(".sw-liste");
      let timer = 0;
      searchBox.addEventListener("input", () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          SR = { hits: runSearch(searchBox.value), open: new Set(), active: 0 };
          renderSearch();
        }, 60);
      });
      searchBox.addEventListener("focus", () => { if (norm(searchBox.value)) renderSearch(); });
      searchBox.addEventListener("keydown", (ev) => {
        ev.stopPropagation();
        const n = (SR.flat || []).length;
        if (ev.key === "ArrowDown") { ev.preventDefault(); SR.active = Math.min(n - 1, SR.active + 1); renderSearch(); }
        else if (ev.key === "ArrowUp") { ev.preventDefault(); SR.active = Math.max(0, SR.active - 1); renderSearch(); }
        else if (ev.key === "Enter") { ev.preventDefault(); const h = (SR.flat || [])[SR.active]; if (h) chooseHit(h); }
      });
      searchList.addEventListener("mousedown", (ev) => ev.preventDefault());
      searchList.addEventListener("mouseover", (ev) => { const z = ev.target.closest(".sw-zeile"); if (z && +z.dataset.i !== SR.active) { SR.active = +z.dataset.i; searchList.querySelectorAll(".sw-zeile").forEach((x) => x.classList.toggle("aktiv", x === z)); } });
      searchList.addEventListener("click", (ev) => {
        const m = ev.target.closest("[data-mehr]");
        if (m) { SR.open.add(m.dataset.mehr); renderSearch(); return; }
        const z = ev.target.closest(".sw-zeile");
        if (z) { const h = SR.flat[+z.dataset.i]; if (h) chooseHit(h); }
      });
      searchBox.addEventListener("blur", () => { setTimeout(() => { if (document.activeElement !== searchBox) searchList.hidden = true; }, 150); });
    }
    document.addEventListener("keydown", (ev) => {
      if (ev.key !== "/" || !searchBox) return;
      const t = ev.target;
      if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return;
      ev.preventDefault();
      searchBox.focus(); searchBox.select();
    });
    return { setupSearch };
  }
  window.AREA_TOOLBAR.search = search;
})();
