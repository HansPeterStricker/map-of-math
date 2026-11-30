// The block of one written proof on the card of a statement (todo B540.7; todo B607.5; todo B623, 23 November 2026, user: "Weil
// es pro Beweis nur eine Rekonstruktion gibt, kann die Rubrik ganz weg fallen"). Below the line with name, difficulty,
// persons and year (which area-infocard.js writes), in this order:
//   1. grey: "AI proof: …" of an AI proof (FORMAL_AI.aiLine, todo B529*), a row of its own indented like the folds (todo B692,
//      addendum d; the grey line "No premises in these graphs …" is removed, addendum a; user, 24 November 2026, S243)
//   2. "► References" (todo B692.9): the original papers (field originalPaper) and the text read by the reconstruction B or
//      BP shown, each once, with the small labels "original paper" and "source of the proof graph" (RF.proofRefs); only with
//      an entry
//   3. the one reconstruction shown, directly in the block: B if there is one, else BP (generated mechanically from a Lean
//      blueprint, the blueprint proof is a proof of its own; todo B653.4), else A (A′ and C never, user's decision F5; O2):
//      b. "► Proof idea": the idea of the whole proof as a paragraph, a summary of its own (IDEA_TEX.html: formulas $…$ with
//         KaTeX, todo B638); with one step and no idea of the whole proof the idea of that step (steps(j)). The numbered steps
//         stand only in the column of the proof window (todo B699.6; user, 25 November 2026, S267: "Proof steps aus der
//         Infokarte raus").
//      c. "► Used by the proof" (todo B692.2): the premises of the proof, every statement of the data its proof graph uses (AREA_DATA.proofUsedBy, the
//         one list of PROOF_USES; todo B678, replaces "► Premises" with the applied results of the last step), each with the
//         symbol of its node and its link, one entry per line, indented one step; results without a node are not listed (user,
//         24 November 2026: "ohne alle nicht-bekannten Sätze in der DB, sonst ufert es aus"). No tick (backlog B634). The
//         mouse over an entry highlights, while the proof window shows this proof, the steps where it enters
//         (PROOF_USES.enters; todo B699.2, the list "Known results" of the window is removed: one list, card and window agree);
//         the list carries data-uses-of and data-proof
//      d. "► Methods", only with methods, in the same form
//      Constructions are not shown (backlog B624; the data stay). A proof without A and B shows the grey line "Not yet
//      reconstructed." instead (O1).
//   4. "► Formalization", only with a formalization that follows the proof one to one (FORMAL_AI.oneToOne; O7), drawn by
//      formalFold, the drawer of the folds of "Formalized proofs" (area-infocard-formal.js, todo B625): labelled lines and the
//      button "Open in <site>"
//   5. the button "Show proof graph" of the reconstruction shown (a bordered pill with a small graph sign), at every
//      proof with A or B (todo B678.2); while the window
//      shows its graph "Hide proof graph" (data-hide; handler a.ik-graph-link in area-infocard.js); below it the short status
//      box of that reconstruction: the origin and, very small, the state of the check (todo B692.1; PROOF_GRAPH_STATUS.
//      shortBoxHtml). A proof without any reconstruction has in its place the grey box "Proof idea and graph not yet derived by
//      AI" of the same drawer (todo B692, addendum b; PROOF_GRAPH_STATUS.noneBoxHtml).
// Layout (user, 19 November 2026, S180; todo B623): every level indented by the same step (area-graph.css); the titles of the
// folds in the size of the body text of the card. Every line starts with a capital letter (RF.capLine, todo B633).
// Pure: it returns HTML and reads no state except through isOpen and shown.
//   window.AREA_INFOCARD_PROOF.create({ fold, nodeLink, symbol, kindSymbol, esc, richHtml, RF, isOpen, shown, hasPrefix, formalFold, steps }) -> { proofBody }
//     steps(j)                        the numbered steps of proof j after B
//     fold(key, cls, summary, body)   a folded part of the card (area-infocard.js)
//     nodeLink(key)                   the link of a node of the map, without its symbol
//     symbol(key)                     the symbol of a node of the map (NODE_DRAW.symbolHtml in the colour of its area)
//     kindSymbol(kind, colour)        the symbol of a kind (NODE_DRAW.symbolHtml)
//     RF                              the drawer of citations (area-infocard-refs.js, listHtml, proofRefs)
//     shown(j)                        the key of the reconstruction whose graph is open for proof j of the card, else null
//     formalFold(x, key, caption)     AREA_INFOCARD_FORMAL foldHtml
//   proofBody(tkey, e, q, j, items, o)  tkey "t|<prefix>:<id>", e the statement, q its proof j, items of
//                                   AREA_DATA.reconstructionsOf; o { pre (prefix of the statement), originals (Cite of the original papers, RF.citeOriginal; todo B639), reference ({ cite, original }
//                                   of AREA_INFOCARD_SOURCES.proofReference or null), formalization (entry of
//                                   AREA_INFOCARD_FORMAL or null), status (AREA_DATA.proofStatus of the graph shown or null),
//                                   uses (AREA_DATA.proofUses of the proof or null) }
//   window.AREA_INFOCARD_PROOF.byline(e, j, key?)  the persons and the year of proof j of e, "persons, year" or "" (PERSON_ROLES.proofByline,
//                                   DATING.proofYear; todo B360.7): the line of the proof on the card and in the head of the
//                                   window of the proof graph (todo B633)
// Loaded before area-infocard.js.
(function () {
  "use strict";
  const list = (x) => (Array.isArray(x) ? x : []);
  // the grey of entries without a node, as in the proof graph (area-tree-model.js)
  const UNLINKED = "#9a9285";
  function byline(e, j, key) {
    const data = key && window.AREA_DATA && window.AREA_DATA.get();
    const source = data && data.coProvedIn(key, j);
    const containing = source && data.lookup(source.theorem);
    if (containing) {
      e = containing.e;
      j = source.proof;
    }
    const by = window.PERSON_ROLES ? window.PERSON_ROLES.proofByline(e, j) : "", DT = window.DATING, q = list(e && e.proofs)[j] || {};
    const yv = DT ? DT.proofYear(e, j) : q.year, yq = yv === undefined || yv === null || yv === "" ? "" : DT ? DT.format(yv) : String(yv);
    // the year only together with persons (user, 23 November 2026: "Jahreszahl nur, wenn auch Author")
    return by ? [by, yq].filter(Boolean).join(", ") : "";
  }
  // the small graph sign of the button: three nodes and two edges
  const GRAPH_SIGN = `<svg class="ik-graph-zeichen" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M3 9.5 6 2.5 9 9.5" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="6" cy="2.5" r="1.8" fill="currentColor"/><circle cx="3" cy="9.5" r="1.8" fill="currentColor"/><circle cx="9" cy="9.5" r="1.8" fill="currentColor"/></svg>`;
  window.AREA_INFOCARD_PROOF = { create(deps) {
    const { fold, nodeLink, symbol, kindSymbol, esc, richHtml, RF, isOpen, shown, formalFold } = deps;
    const stepsOf = deps.steps || (() => []);
    const grey = (html) => `<div class="ik-leise">${html}</div>`;
    const plain = (x) => String(x).replace(/<[^>]+>/g, "");
    // an idea: the one drawer of idea text (IDEA_TEX.html, todo B638), its formulas with KaTeX; cap: capital first letter
    const ideaHtml = (x, cap) => (window.IDEA_TEX ? window.IDEA_TEX.html(x, { cap }) : richHtml(x));
    // the button of the proof graph of a reconstruction: it opens the window of the proof graph (todo B584); while the window
    // shows that graph it is highlighted and closes it (todo B623)
    const graphButton = (tkey, j, rec, status) => {
      const on = shown(j) === rec;
      const mark = status && window.PROOF_GRAPH_STATUS ? window.PROOF_GRAPH_STATUS.shortBoxHtml(status, { esc }) : "";
      return `<div class="ik-graph-zeile"><a href="#" class="ik-graph-link${on ? " an" : ""}" data-proof-of="${esc(tkey)}" data-proof="${j}" data-rec="${esc(rec)}"${on ? ' data-hide="1"' : ""}>${GRAPH_SIGN}${on ? "Hide proof graph" : "Show proof graph"}</a></div>${mark}`;
    };
    // an entry without a node: its name in grey, its statement in the tooltip; a statement with the light grey circle before it
    const unlinked = (name, statement, sym) => (sym ? kindSymbol("unlinked", UNLINKED) : "") + `<span class="ik-leise"${statement ? ` title="${esc(plain(statement))}"` : ""}>${richHtml(RF.capLine(name || "unnamed"))}</span>`;
    const listOf = (xs, attrs) => `<div class="ik-liste"${attrs || ""}>${xs.map((x) => `<div class="ik-eintrag">${x}</div>`).join("")}</div>`;
    // the premises of the proof (AREA_DATA.proofUsedBy, keys): each with its symbol, linked with nodeLink
    const premisesOf = (uses) => list(uses && uses.keys).map((k) => symbol(k) + nodeLink(k));
    // the methods of the proof with their symbol, at the end of "► Proof uses" (S240; user, 24 November 2026: "Method mit symbol und
    // auch unter Proof uses, Methods kann weg"): those with a node from the one list of AREA_DATA.proofUsedBy (todo B680.1, the
    // same list as "On the map"), then those without a node of the reconstruction shown
    const methodsOf = (v, uses) => list(uses && uses.methods).map((k) => symbol(k) + nodeLink(k)).concat(list(v.methods).filter((x) => !(x && x.node)).map((x) => kindSymbol("method", UNLINKED) + unlinked(x && x.name)));
    // the reconstruction shown, without its button: idea, premises and methods; the steps stand only in the column of the proof
    // window (todo B699.6; user, 25 November 2026, S267: "Proof steps aus der Infokarte raus")
    function reconstruction(j, it, o, tkey) {
      const v = it.variant || {};
      const premises = premisesOf(o.uses).concat(list(o.uses && o.uses.concepts).map((k) => symbol(k) + nodeLink(k))), methods = methodsOf(v, o.uses), steps = it.key === "B" && window.PROOF_TREE && window.PROOF_STEPS ? stepsOf(j) || [] : [];
      const idea = v.idea || (steps.length === 1 ? steps[0].idea : "");
      // the idea of the whole proof is a summary of its own and stays apart from the steps (user, 24 November 2026, S248)
      return (idea ? fold(`proof${j}-idea`, "", "Proof idea", window.AREA_TIP.mathBox(ideaHtml(idea, true))) : "") +
        fold(`proof${j}-premises`, "ik-praemissen", "Used by the proof", premises.length || methods.length ? listOf(premises.concat(methods), ` data-uses-of="${esc(tkey)}" data-proof="${j}"`) : grey("None"));
    }
    function proofBody(tkey, e, q, j, items, o) {
      o = o || {};
      items = list(items);
      let html = "";
      // an AI proof: system, company, share and the state of the check as a grey line (todo B529*; wording FORMAL_AI.aiLine)
      const ai = window.FORMAL_AI && window.FORMAL_AI.aiLine ? window.FORMAL_AI.aiLine(q) : null;
      if (ai) html += grey("AI proof: " + esc(ai));
      const B = items.find((x) => x.key === "B") || items.find((x) => x.key === "BP"), A = items.find((x) => x.key === "A"), it = B || A;
      // one list of the original papers and the text read (todo B692.9), the text read only at B and BP
      const refs = RF.proofRefs(list(o.originals), B ? o.reference : null);
      if (refs.length) html += fold(`proof${j}-references`, "ik-quelle", "References", RF.listHtml(refs));
      if (it) html += reconstruction(j, it, o, tkey);
      if (o.formalization) html += formalFold(o.formalization, `proof${j}-formal`, "Formalization");
      // the button opens the best graph: B, else B′ in place of B (todo B559.4, F2 b), else A
      // every proof with A or B has the button (todo B678.2)
      if (it) {
        if (o.graphControls !== false) html += graphButton(tkey, j, (window.PROOF_VARIANTS && window.PROOF_VARIANTS.bestGraph(items)) || it.key, o.status);
      }
      else if (window.PROOF_GRAPH_STATUS) html += window.PROOF_GRAPH_STATUS.noneBoxHtml({ esc });
      return html;
    }
    return { proofBody };
  }, byline };
})();
