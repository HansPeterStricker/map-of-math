// The three tabs of the legend of graphs/areas.html: Areas, Entities, Relations (todo B374; user, 15 November 2026: "Da wo
// jetzt Expand/Collapse stehen die beiden Reiter. … Das andere Panel/Reiter heißt [Entities]. … Ein dritter Reiter
// [Relations] (passt zu Entity-Relation-Model)"; 16 November 2026: "Form A …; Tab Relations, Pfeil nicht noch mal bunt
// wiederholen, einfach weglassen"; plan reports/B374 2026-11-15 Legende mit Reitern/plan.md). The legend stays one element
// with one code (area-legend.js, R3); this file gives it the tab of the state, its transition, and the rows of the tabs
// Entities and Relations, derived from the tables of the page and drawn only with its drawers.
//   State: none (the tab is state.legendTab of area-graph.js, changed only by setLegendTab).
//   Pure (also in Node through module.exports):
//     TABS, TAB_TITLE              the keys of the tabs in their order and their titles; the default is "areas"
//     normTab(value)               { tab, unknown }: the tab of a value of the address (&legend=); unknown for a value outside
//                                  TABS (an empty or missing value is "areas", not unknown)
//     setLegendTab(state, tab)     the one transition: sets state.legendTab when tab is a tab and differs; returns whether it
//                                  changed
//     entityRows(kinds, groups, groupName, used)   the rows of the tab Entities: per group of groups (ENTITY_GROUPS of
//                                  area-show-rules.js) one row per shape, the triple (form, outlined, mark) of its kinds in
//                                  kinds (NODE_SHAPES.KINDS); a derived kind (field of, todo B371.7) only when it is in used
//                                  (the derived kinds that occur in the data; all without used). Rows { group, kinds, form,
//                                  outlined, mark, label, tip }: label the name of the group for its first row, else the
//                                  plural of the first kind of the row
//     relationRows(kinds, arrowKinds)   the rows of the tab Relations: every kind of edges with ends (KINDS of
//                                  area-graph-build.js) in its order, { key, pair, colour, arrow, tip }
//   Drawing (browser): entitiesPane(o) with o = { roadmap (adds the rings of the road map view), byImp, used }, relationsPane(o) with o = { state, arrowKinds }
//     (arrowKinds: ARROW_KINDS of area-model.js, the one rule of the arrow heads)
//     return an element div.lg-tafel. Shapes, sizes and lightness only through NODE_DRAW.drawNode, the signs of
//     the kinds of edges only through edgeSymbol of area-toolbar-common.js (the chips of the toolbar). The rows take no click;
//     their tooltip is their title.
(function () {
  "use strict";
  const W = typeof window !== "undefined" ? window : global;
  const TABS = ["areas", "entities", "relations"];
  const TAB_TITLE = { areas: "Areas", entities: "Entities", relations: "Relations" };
  const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);

  function normTab(value) {
    if (value == null || value === "") return { tab: "areas", unknown: false };
    return TABS.includes(value) ? { tab: value, unknown: false } : { tab: "areas", unknown: true };
  }
  function setLegendTab(state, tab) {
    if (!TABS.includes(tab) || state.legendTab === tab) return false;
    state.legendTab = tab;
    return true;
  }
  function entityRows(kinds, groups, groupName, used) {
    const rows = [];
    groups.forEach((g) => {
      const bySig = new Map();
      Object.keys(kinds).forEach((k) => {
        const K = kinds[k];
        if (K.group !== g || (K.of && used && !used.has(k) && !K.legend)) return;
        const sig = K.form + "|" + !!K.outlined + "|" + (K.mark || "");
        if (!bySig.has(sig)) bySig.set(sig, []);
        bySig.get(sig).push(k);
      });
      // rows by state, from finished to open (todo B413; user, 16 November 2026: "Reihenfolge Programs Partly realized programs
      // vertauschen"): filled, filled with the white circle inside (begun, not finished), white inside (open), struck through
      const rank = (list) => { const K = kinds[list[0]]; return K.mark === "stroke" ? 3 : K.outlined ? 2 : K.mark ? 1 : 0; };
      [...bySig.values()].sort((a, b) => rank(a) - rank(b)).forEach((list, i) => {
        const K = kinds[list[0]], named = list.filter((k) => kinds[k].many);
        const open = !!K.outlined && !K.mark;
        const tip = (named.map((k) => cap(kinds[k].many) + ": " + kinds[k].help).join("\n") || groupName[g]) + (open ? "\nWhite inside: open." : "");
        rows.push({ group: g, kinds: list, form: K.form, outlined: !!K.outlined, mark: K.mark || null, label: i === 0 ? groupName[g] : cap(K.many), tip });
      });
    });
    return rows;
  }
  function relationRows(kinds, arrowKinds) {
    return kinds.filter((k) => k.ends).map((k) => {
      const arrow = arrowKinds.includes(k.key);
      // the tooltip is the text of the kind alone, without the sentences about arrow heads (quickfix, 23 November 2026)
      const tip = k.tip;
      return { key: k.key, pair: k.pair, colour: k.color, arrow, tip };
    });
  }

  // ---- drawing (browser)
  let U0 = null;
  const U = () => U0 || (U0 = W.AREA_UTIL.create());
  const h = (tag, cls, parent, html, title) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (title) e.title = title;
    if (html != null) e.innerHTML = html;
    if (parent) parent.appendChild(e);
    return e;
  };
  const svgBox = (parent, w, ht, vb) => { const s = U().el("svg", { width: w, height: ht, viewBox: vb, "aria-hidden": "true" }); parent.appendChild(s); return s; };
  const row = (parent, tip) => h("div", "lg-zeile", parent, null, tip);
  const text = (parent, t) => h("div", "lg-text", parent, U().esc(t));
  const section = (parent, t) => h("div", "lg-abschnitt", parent, U().esc(t));
  // the shapes (decision 5 of the plan), the size by importance, the lightness by difficulty (the stack of
  // proofs of decision 6 went with todo B589)
  function entitiesPane(o) {
    const ND = W.NODE_DRAW, T = h("div", "lg-tafel");
    const rows = entityRows(W.NODE_SHAPES.KINDS, W.AREA_SHOW_RULES.ENTITY_GROUPS, W.AREA_TOOLBAR.common.GROUP_NAME, o.used);
    section(T, "Shapes");
    // a separating line before the first row of every group but the first (user, 23 November 2026: "Quickfix: Trennlinien in
    // Legende für Symbole")
    rows.forEach((r, i) => {
      const z = row(T, r.tip);
      if (i > 0 && r.group !== rows[i - 1].group) z.classList.add("lg-gruppenanfang");
      z.dataset.kinds = r.kinds.join(",");
      ND.drawNode(svgBox(z, 22, 18, "-11 -9 22 18"), { kind: r.kinds[0], r: ND.radius(3, true, 1) * 1.5, base: null, t: 0.25 });
      h("span", "", z, U().esc(r.label));
    });
    section(T, "Marks");
    {
      const zs = row(T, o.byImp ? "The radius of a node grows with its importance ★1 … ★5, the same at every zoom." : "");
      const ss = svgBox(zs, 74, 18, "0 -9 74 18");
      if (o.byImp) [1, 2, 3, 4, 5].forEach((i) => ND.drawNode(ss, { kind: "theorem", r: ND.radius(i, true, 1), base: null, t: 0.25, transform: `translate(${6 + (i - 1) * 15},0)` }));
      else ND.drawNode(ss, { kind: "theorem", r: ND.radius(3, false, 1), base: null, t: 0.25, transform: "translate(6,0)" });
      h("span", "", zs, o.byImp ? "Size: importance" : "Size: the same for all");
      // the road map view (todo B667): the important places in a white circle, smaller for importance 4, larger for 5
      if (o.roadmap) {
        const zr = row(T, "In the road map view the nodes of importance 4 and 5 stand in a white circle with a black rim, as the towns of a road map: a smaller one for ★4, a larger one for ★5.");
        const sr = svgBox(zr, 74, 24, "0 -12 74 24");
        [4, 5].forEach((i, j) => { const r = ND.radius(o.byImp ? i : 3, o.byImp, 1); ND.drawNode(sr, { kind: "theorem", r, ring: r + ND.RING_PAD[i], base: null, t: 0.25, transform: `translate(${11 + j * 26},0)` }); });
        h("span", "", zr, "Ring: importance 4 and 5");
      }
      const zl = row(T, "Light nodes are easy, dark ones hard: difficulty ●1 … ●5, from left to right.");
      const sl = svgBox(zl, 74, 18, "0 -9 74 18");
      [1, 2, 3, 4, 5].forEach((d, j) => ND.drawNode(sl, { kind: "theorem", r: 5, base: null, t: (d - 1) / 4, transform: `translate(${6 + j * 15},0)` }));
      h("span", "", zl, "Lightness: difficulty");
    }
    text(T, "Colour: the area (tab Areas).");
    return T;
  }
  // one row per kind of edges with the sign of its chip in its colour and its two ends in words; the bands in a sentence
  // (decision 4)
  function relationsPane(o) {
    const C = W.AREA_TOOLBAR.common, T = h("div", "lg-tafel");
    section(T, "Edges");
    relationRows(W.AREA_GRAPH_BUILD.KINDS, o.arrowKinds || []).forEach((r) => {
      const z = row(T, r.tip);
      z.dataset.edgeKind = r.key;
      h("span", "lg-kantenzeichen", z, C.edgeSymbol(C.edgeEnds(r.key, o.state))).style.color = r.colour;
      h("span", "", z, U().esc(r.pair));
    });
    section(T, "Bands");
    text(T, "Bands between areas and subareas: wider at the area that is used; their width by the number of edges.");
    return T;
  }

  const api = { TABS, TAB_TITLE, normTab, setLegendTab, entityRows, relationRows, entitiesPane, relationsPane };
  W.AREA_LEGEND_KEYS = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
