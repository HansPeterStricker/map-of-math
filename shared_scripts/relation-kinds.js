// The kinds of relations (todo B377; plan reports/B377 2026-11-16 Relationen umsetzen/plan.md, task 1, decisions T1 to T9).
// A relation joins exactly two statements (at analogies also two concepts or two theories; at generalizations also two theories,
// at realizes a theory and a program; todo B1352) without being a proof; meaning of
// each kind in GLOSSAR.md ("Beziehung" and the rows below it), rules in graphs/DATENMODELL.md 2.8. This is the only table of the
// kinds: the check (tests/check-relations.js) and the page read it from here.
//   All kinds show on the page (page: true); all but the analogy in the neighbourhood only when chosen in the context menu of a
//   node (menuOnly: true; todo B487, plan reports/B487 2026-11-17 Kontextmenue/plan.md, P2; backlog B462). The info card shows
//   every kind with page (todo B505; user, 17 November 2026: "Ausserdem sollte in der Info-Karte stehen: ► Is special case of
//   bzw ► Special cases").
//   window.RELATION_KINDS      { <key>: { key, name, directed, ends, page, menuOnly, colour, out, in, sentence, stored, moreEnds?, help } }
//                              in the order below (the first kind wins when two kinds join the same pair on the page)
//   window.RELATION_KIND_KEYS  the keys in the same order
//   window.RELATION_SENTENCE(key, from, to)  the sentence of the kind with the two ends put in (HTML or text as given), or ""
//                              for an unknown kind; at an undirected kind from = a and to = b
// Fields:
//   key          value of `kind` in data/relations.js
//   name         name of the kind on the page
//   directed     true: the entry has `from` and `to` (the arrow head at `to`); false: `a` and `b`, without order
//   ends         [fromKinds, toKinds], the allowed kinds of the two ends: "theorem", "conjecture" (a statement by its `kind`),
//                "concept", "theory" (a theory or a program of theories.js), "proper-theory" (a theory of theories.js with kind
//                "theory", no program), "program" (a program of theories.js; both todo B1352), "claimed" (a theorem whose proofs are all only
//                claimed, FORMAL_AI.summary(t).claimed; it may stand where a conjecture may: the target of a partial result or
//                of needed to formulate, todo B610.12*, coordinator, 25 November 2026, option a of reports/B610 2026-11-23
//                Bedingte Saetze/bericht-B610.10.md, section 4); at undirected kinds both lists are the same
//   moreEnds     [[fromKinds, toKinds], …] further allowed pairs of ends: the generalization between two conjectures (todo
//                B610.4, decision F6 a of B610, user, 23 November 2026; glossary "Verallgemeinerung": between two statements)
//                and between two theories or programs (todo B1352, decision 5 a of B1350, user, 16 December 2026)
//   page         whether the page shows the kind (the analogy also as the kind of edges "analogy" of AREA_GRAPH_BUILD.KINDS,
//                with the same colour)
//   menuOnly     true: the kind shows in the neighbourhood only when a selection names it through its field via (the context
//                menu, todo B487); rule of the neighbourhood: page && !menuOnly; the info card shows every kind with page (B505)
//   colour       colour of its lines and headings on the page; differs from the kinds of edges (AREA_GRAPH_BUILD.KINDS)
//   out, in      headings of the info card and entries of the context menu at the node `from` and at the node `to`;
//                undirected kinds only `out` (`in` null); "Is special case of" in the words of the user (todo B505)
//   sentence     the tooltip of a line of the kind (todo B505; user, 17 November 2026: "Die Linie müsste mouse-sensitive sein
//                und in einem Satz erklären: X ist special case von Y"): English, {from} and {to} the names of the ends
//   stored       true: entries in data/relations.js; false (well-defined): read from the field `wellDefinedBy` of a concept
//   help         one sentence for tooltips
// Rule of the direction (T2): `from` is the proved statement that says something about `to`. Generalization: from the general
// theorem B to the special case A (B implies A, the same direction as isA, from the general to the special; between two theories
// from the general theory to the special one). Realizes: from the theory to the program it realizes wholly or in part. Partial result,
// refutation and needed to formulate: from the theorem to the conjecture (at partial result and needed to formulate also to a
// theorem with only claimed proofs). Well-definedness: from the theorem to the concept.
// Analogy: ends of the same group (two concepts, two statements, or two theories or programs; graphs/DATENMODELL.md 2.8).
// Loads in the browser as a classic script and in Node (module.exports, and a global `window` if there is one).
(function () {
  const STATEMENT = ["theorem", "conjecture"];
  const KINDS = [
    { key: "generalization", name: "Generalization", directed: true, ends: [["theorem"], ["theorem"]], moreEnds: [[["conjecture"], ["conjecture"]], [["theory"], ["theory"]]],
      page: true, menuOnly: true, colour: "#0f8b8d", out: "Special cases", in: "Is special case of", sentence: "{to} is a special case of {from}.", stored: true,
      help: "The general statement or theory contains the special one; the special one follows by substituting or restricting." },
    { key: "partial-result", name: "Partial result", directed: true, ends: [["theorem"], ["conjecture", "claimed"]],
      page: true, menuOnly: true, colour: "#f2c200", out: "Proves part of", in: "Partly proved by", sentence: "{from} proves part of {to}.", stored: true,
      help: "A proved special case or weaker form of a conjecture." },
    { key: "refutation", name: "Refutation", directed: true, ends: [["theorem"], ["conjecture"]],
      page: true, menuOnly: true, colour: "#8b0000", out: "Refutes", in: "Refuted by", sentence: "{from} refutes {to}.", stored: true,
      help: "The theorem gives a counterexample to the conjecture or proves its negation; the conjecture stays a conjecture." },
    { key: "formulation", name: "Needed to formulate", directed: true, ends: [["theorem"], ["conjecture", "claimed"]],
      page: true, menuOnly: true, colour: "#7f7f7f", out: "Needed to formulate", in: "Formulated using", sentence: "{from} is needed to formulate {to}.", stored: true,
      help: "The conjecture can only be stated once the theorem is known." },
    { key: "equivalence", name: "Equivalence", directed: false, ends: [STATEMENT, STATEMENT],
      page: true, menuOnly: true, colour: "#1a237e", out: "Equivalent to", in: null, sentence: "{from} is equivalent to {to}.", stored: true,
      help: "The two statements are proved to be equivalent, possibly within a stated theory." },
    { key: "analogy", name: "Analogy", directed: false, ends: [["concept", "theorem", "conjecture", "theory"], ["concept", "theorem", "conjecture", "theory"]],
      page: true, menuOnly: false, colour: "#d65db1", out: "Analogies", in: null, sentence: "{from} is analogous to {to}.", stored: true,
      help: "A transfer between two areas without logical dependence." },
    // a theory realizes a program wholly or in part (todo B1352, decision 5 a of B1350; user, 16 December 2026): it proves
    // central conjectures of the program or reaches its goal in a range of cases
    { key: "realizes", name: "Realizes", directed: true, ends: [["proper-theory"], ["program"]],
      page: true, menuOnly: true, colour: "#ff6f00", out: "Realizes", in: "Realized by", sentence: "{from} realizes {to} wholly or in part.", stored: true,
      help: "The theory realizes the program wholly or in part: it proves central conjectures of the program or reaches its goal in a range of cases." },
    { key: "well-defined", name: "Well-definedness", directed: true, ends: [["theorem"], ["concept"]],
      page: true, menuOnly: true, colour: "#6d4c41", out: "Makes well-defined", in: "Well-defined by", sentence: "{from} makes {to} well-defined.", stored: false,
      help: "The definition of the concept makes sense only once the theorem holds (existence, uniqueness, independence of choices)." },
  ];
  const table = {};
  for (const k of KINDS) table[k.key] = k;
  const root = typeof window !== "undefined" ? window : typeof globalThis !== "undefined" ? globalThis : {};
  root.RELATION_KINDS = table;
  root.RELATION_KIND_KEYS = KINDS.map((k) => k.key);
  root.RELATION_SENTENCE = (key, from, to) => { const K = table[key]; return K && K.sentence ? K.sentence.replace(/\{(from|to)\}/g, (m, w) => (w === "from" ? from : to)) : ""; };
  if (typeof module !== "undefined" && module.exports) module.exports = table;
})();
