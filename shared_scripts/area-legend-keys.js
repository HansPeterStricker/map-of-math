// The rows of the shapes in the legend of graphs/areas.html (todo B374, B1006, B1011; one list without tabs since todo B1123,
// user, 10 December 2026: "Wir brauchen More also nur für die Shapes. Wir machen es auch mit Ausklappen: neben den drei Shapes
// mit Subtypen (Concepts, Statements, Conjectures Theories) gibt es Aufklapppfeile, neben Methods und Subareas nicht. Die
// Rubrik Marks entfällt komplett und wir brauchen nicht mehr Less und More"). The legend stays one element with one code
// (area-legend.js, R3); this file derives the rows of the shapes from the tables of the page and draws them only with its
// drawers.
//   State: none (the open groups of shapes are kept by area-legend.js).
//   Pure (also in Node through module.exports):
//     entityRows(kinds, groups, groupName, used)   per group of groups (ENTITY_GROUPS of area-show-rules.js) one row per
//                                  shape, the triple (form, outlined, mark) of its kinds in kinds (NODE_SHAPES.KINDS); a derived
//                                  kind (field of, todo B371.7) only when it is in used (the derived kinds that occur in the
//                                  data; all without used). Rows { group, kinds, form, outlined, mark, label, tip }: label the
//                                  name of the group for its first row, else the plural of the first kind of the row
//     shapeGroups(entityGroups)   the groups of the rows of shapes: the subareas first (todo B1011), then the groups of entities
//   Drawing (browser):
//     shapesHtml(open, used)       the section of the shapes: per group its first row, with an arrow when the group has more
//                                  rows; the further rows (the subtypes) below it while the group is in open (a Set of group
//                                  keys). Rows take no click except the arrow; their tooltip is their title
//     proofGraphHtml(open)         the row of the proofs among the shapes (todo B1221; a block below them until then, B1197): the grey sign of a proof graph, "Proofs", with an arrow
//                                  that opens one row per colour of the sign (its origin, PROOF_GRAPH_STATUS; todo B1195)
//     kindSignHtml(kind, cls, width, height)   the markup of the grey sign of a kind (todo B1011, R3): NODE_DRAW.symbolHtml in
//                                  SIGN_GREY, the grey of the signs of the legend of the proof window (proof-graph-legend.js);
//                                  the one sign of a kind in the legend and in the buttons of the panel Entities of the toolbar
(function () {
  "use strict";
  const W = typeof window !== "undefined" ? window : global;
  const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
  // the hexagon of the subareas stands first among the shapes, as the button Subareas first in the panel Entities (todo B1011;
  // user, 7 December 2026, S422: "Subareas auch in Legende")
  const shapeGroups = (entityGroups) => ["subareas"].concat(entityGroups.filter((g) => g !== "subareas"));
  function entityRows(kinds, groups, groupName, used) {
    const rows = [];
    groups.forEach((g) => {
      // the proofs have a block of their own among the rows (proofGraphHtml, todo B1221), no rows of kinds
      if (g === "proofs") return;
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


  // ---- drawing (browser)
  let U0 = null;
  const U = () => U0 || (U0 = W.AREA_UTIL.create());
  // the grey sign of a kind (todo B1011; user, 7 December 2026, S422: "alle Symbole hier grau (wie in Legende), Subareas
  // gefüllt"): the shape of the kind in one grey with its darker rim; the hexagon of a subarea filled like every shape that is
  // not open
  const SIGN_GREY = "#9a9285";
  const kindSignHtml = (kind, cls, width, height) => W.NODE_DRAW.symbolHtml(kind, SIGN_GREY, { cls, width, height: height || width });

  // the section of the shapes (todo B1123): the first row of a group with the arrow, its subtypes below it while open
  const TRI = (open) => `<svg width="14" height="14" viewBox="0 0 14 14"><path d="${open ? "M1.5 4H12.5L7 11.5Z" : "M4 1.5V12.5L11.5 7Z"}" fill="currentColor"/></svg>`;
  function shapesHtml(open, used) {
    const rows = entityRows(W.NODE_SHAPES.KINDS, shapeGroups(W.AREA_SHOW_RULES.ENTITY_GROUPS), W.AREA_TOOLBAR.common.GROUP_NAME, used);
    // the hexagon of the subareas a little larger (S495)
    const esc = U().esc, line = (r, lead) => `<div class="lg-zeichen-zeile" data-kinds="${r.kinds.join(",")}" title="${esc(r.tip)}">${lead}${kindSignHtml(r.kinds[0], "lg-zeichen-svg", r.group === "subareas" ? 15 : 14)}<span>${esc(r.label)}</span></div>`;
    // the groups with subtypes first, then methods, then subareas (S495; user, 10 December 2026: "Methods nach Theories,
    // Subareas nach Methods"); a row without an arrow keeps the place of the arrow, so that all signs stand in one column
    // (S497); the signs of the subtypes under the sign of their group (S499)
    // the proofs as the sign of a graph after the conjectures, before theories and methods (todo B1221; user, 14 December 2026:
    // "In der Legende Graph-Symbol wieder unter den Entitäten einreihen, vor Methods und Theories"): the block of the proof
    // graphs with its colours (proofGraphHtml) in place of rows of the kinds
    const last = ["methods", "subareas"], seen = [...new Set(rows.map((r) => r.group).concat(["proofs"]))].filter((g) => g !== "proofs");
    const lead = seen.filter((g) => !last.includes(g)), at = lead.indexOf("conjectures") + 1 || lead.length;
    const groups = lead.slice(0, at).concat(["proofs"], lead.slice(at), last.filter((g) => seen.includes(g)));
    return '<div class="lg-zeichen">' + groups.map((g) => {
      if (g === "proofs") return proofGraphHtml(open);
      const R = rows.filter((r) => r.group === g), more = R.length > 1, on = more && open.has(g);
      const lead = more ? `<button class="lg-auf lg-auf-form" data-shape="${g}">${TRI(on)}</button>` : '<span class="lg-ohne-pfeil"></span>';
      return line(R[0], lead) + (more ? `<div class="lg-formen"${on ? "" : " hidden"}>${R.slice(1).map((r) => line(r, '<span class="lg-ohne-pfeil"></span>')).join("")}</div>` : "");
    }).join("") + "</div>";
  }
  // the sign of a proof graph (AREA_ICONS.GRAPH_SIGN, the sign after the name of a proof on the card and in the tooltips) in grey,
  // opened by its arrow to its colours with their origin (todo B1195; user, 13 December 2026: "aufklappbar nur ein grauer Graph
  // mit der Beschriftung "proof graph" und aufgeklappt die Farben mit voller Erklärung"); the colours are those of
  // PROOF_GRAPH_STATUS (classes ps-c-*); no row for green (a graph checked by a human), since no graph has that state yet (todo
  // B1195; user, 13 December 2026: "Grünes Graph-Symbol weg - wir haben keine")
  const PROOF_GRAPH_ROWS = [
    ["red", "Derived by AI from general knowledge"],
    ["yellow", "Derived by AI from a written proof"],
    ["blue", "Derived by AI from a Lean blueprint"],
  ];
  function proofGraphHtml(open) {
    const G = W.AREA_ICONS && W.AREA_ICONS.GRAPH_SIGN;
    if (!G) return "";
    const on = open.has("proof-graph"), esc = U().esc;
    const sign = (c) => `<span class="lg-graph-zeichen${c ? " ps-c-" + c : ""}">${G}</span>`;
    const row = (c, label, lead, tip) => `<div class="lg-zeichen-zeile lg-beweisgraph"${tip ? ` title="${esc(tip)}"` : ""}>${lead}${sign(c)}<span>${esc(label)}</span></div>`;
    return row("", "Proofs", `<button class="lg-auf lg-auf-form" data-shape="proof-graph">${TRI(on)}</button>`, "Proof graphs: with Proofs on, the best proof graph of a statement at its place; after the name of a proof, the sign that it has a proof graph; its colour says where the graph comes from") +
      `<div class="lg-formen"${on ? "" : " hidden"}>${PROOF_GRAPH_ROWS.map(([c, l]) => row(c, l, '<span class="lg-ohne-pfeil"></span>')).join("")}</div>`;
  }

  const api = { shapeGroups, entityRows, shapesHtml, proofGraphHtml, PROOF_GRAPH_ROWS, SIGN_GREY, kindSignHtml };
  W.AREA_LEGEND_KEYS = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
