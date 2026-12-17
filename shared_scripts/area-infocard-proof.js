// The block of one written proof on the card of a statement (todo B540.7; todo B607.5; todo B623, 23 November 2026, user: "Weil
// es pro Beweis nur eine Rekonstruktion gibt, kann die Rubrik ganz weg fallen"). Below the line with name, difficulty,
// persons and year (which area-infocard.js writes), in this order:
//   0. "Assumes: ‹symbol›‹link›, …" at a conditional proof (todo B610.7, D5 a): the conjectures and the theorems with only claimed
//      proofs that make the proof conditional (AREA_DATA.conditionalOfProof), each with the symbol of its node and its link;
//      only when there is one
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
//         mouse over an entry highlights nothing in the proof window (todo B907, decision 4)
//      d. "► Methods", only with methods, in the same form
//      Constructions are not shown (backlog B624; the data stay).
//   4. "► Formalization", only with a formalization that follows the proof one to one (FORMAL_AI.oneToOne; O7), drawn by
//      formalFold, the drawer of the folds of "Formalized proofs" (area-infocard-formal.js, todo B625): labelled lines and the
//      button "Open in <site>"
//   5. the row of two pills at the right, "Proof graph" and "On the map" (S511; user, 12 December 2026: "Diagram -> Proof graph //
//      Zwei Pills, rechts ausrichten, „Proof graph:“ weg"; before: the switch "Proof graph: Diagram | On the map", todo B977; user, 6 December 2026:
//      "Das sind zwei verschiedene Arten, den Beweis anzuzeigen … Beide sollten immer alternativ nebeneinander angeboten
//      werden"; "B977 wie empfohlen"), at every proof: "Diagram" (graph sign) opens the window of the reconstruction shown,
//      "On the map" (world map, AREA_ICONS.MAP) selects the proof graph on the map (AREA_SELECTION.proofGraphTarget). The part
//      shown is filled (.an, aria-pressed), a click on it ends that view; the two exclude each other (area-tree-view.js).
//      A proof without a reconstruction stands on the card without this row (todo B1344); a trivial graph
//      (PROOF_GRAPH_SIZE.isTrivial, todo B940, decision 2 a: at most four cards, or one own step with no premise unfolded) has
//      no part "Diagram", unless the window shows it (an older address with rec=, decision 5 a); without a node to
//      show "On the map" likewise (AREA_SELECTION.proofOnMapShows). Each part is a link a.ik-umschalter-teil with the
//      address of its view (todo B996, area-new-tab.js: v.1 and v.2 of a proof in two tabs; a grey part has no href). Handler
//      .ik-umschalter-teil in area-infocard.js. No
//      status box below it: origin and state of the check stand in the tooltip of the coloured bar left of the name of the
//      proof (todo B941; user, 4 December 2026, S396). A proof without any reconstruction stands on the card with name, byline,
//      "AI proof" and its reference (the source of a claim, else its own original papers), without graph row (todo B1344).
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
//     onMap(j)                        whether the proof graph of proof j is selected on the map (todo B977)
//     formalFold(x, key, caption)     AREA_INFOCARD_FORMAL foldHtml
//   proofBody(tkey, e, q, j, items, o)  tkey "t|<prefix>:<id>", e the statement, q its proof j, items of
//                                   AREA_DATA.reconstructionsOf; o { pre (prefix of the statement), originals (Cite of the original papers, RF.citeOriginal; todo B639), reference ({ cite, original }
//                                   of AREA_INFOCARD_SOURCES.proofReference or null), formalization (entry of
//                                   AREA_INFOCARD_FORMAL or null), uses (AREA_DATA.proofUses of the proof or null), assumes (keys of
//                                   AREA_DATA.conditionalOfProof, todo B610.7) }
//   window.AREA_INFOCARD_PROOF.diagram(tkey, j, items)  { rec, trivial }: rec the reconstruction "Diagram" opens
//                                   (PROOF_GRAPH_SIZE.shownRec: B, else BP, else A; then the best graph of PROOF_VARIANTS.bestGraph,
//                                   which can put B′ in place of B), null without A, B and BP; trivial whether that graph is
//                                   trivial (PROOF_GRAPH_SIZE, todo B940): the one rule of the card, of "Proof graph as diagram"
//                                   of the context menu (todos B977, B940)
//   window.AREA_INFOCARD_PROOF.nameSign(tkey, j, items, st)  the graph sign after the name of a proof whose graph is not
//                                   trivial (todo B940, decision 3 a), "" else; st the status of PROOF_GRAPH_STATUS (colour and tooltip, todo B987)
//   window.AREA_INFOCARD_PROOF.statementSign(tkey)  the same sign after the name of a statement in its tooltip when one of its
//                                   proofs has a graph that is not trivial (todo B1133), in the colour of the best of these
//                                   graphs in the order green (H), yellow (B), blue (BP), red (A), grey (former database); "" else
//   window.AREA_INFOCARD_PROOF.bestGraph(tkey)  { j, colour } of that best graph, or null (todo B1221: the node of the
//                                   statement in the group Proofs and the proof its click opens)
//   window.AREA_INFOCARD_PROOF.byline(e, j, key?)  the persons and the year of proof j of e, "persons, year" or "" (PERSON_ROLES.proofByline,
//                                   DATING.proofYear; todo B360.7): the line of the proof on the card and in the head of the
//                                   window of the proof graph (todo B633)
// Loaded before area-infocard.js.
(function () {
  "use strict";
  const list = (x) => (Array.isArray(x) ? x : []);
  // the grey of entries without a node, as in the proof graph (area-tree-model.js)
  const UNLINKED = () => window.NODE_SHAPES.grey(); // the one setting --c-node-grey (todo B1264)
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
  // the small graph sign of the part "Diagram" (AREA_ICONS, the one drawing of the graph, todo B1140)
  const GRAPH_SIGN = window.AREA_ICONS.GRAPH_SIGN;
  // the diagram of proof j of tkey (see the head): the reconstruction it opens and whether its graph is trivial (todo B940)
  function diagram(tkey, j, items) {
    const PS = window.PROOF_GRAPH_SIZE, rec = PS ? PS.shownRec(items) : null;
    const size = rec ? PS.ofCard(tkey, j) : null;
    return { rec, trivial: !!(size && size.rec === rec && size.trivial) };
  }
  const escAttr = (x) => String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  // the graph sign after the name of a proof with a graph that is not trivial (todo B940, decision 3 a), in the colour of the
  // origin of its graph (class ps-c-<colour> of PROOF_GRAPH_STATUS, also in data-origin), origin and check in its tooltip, one
  // line, "Proof graph derived …" without the check (bareTip; todo B1027, B1037, user, 7 December 2026: "Nur erste Zeile behalten!"); it replaces the coloured bar left of the name (todo B987, decision 2 d; user, 7 December 2026: "umsetzen wie
  // empfohlen")
  // the one drawer of the sign (R3): colour c of PROOF_GRAPH_STATUS, tip its tooltip (none in a tooltip)
  function signHtml(c, tip) {
    c = c ? String(c).replace(/[^a-z0-9-]/gi, "") : "";
    return `<span class="ik-name-graph${c ? " ps-c-" + c : ""}"${c ? ` data-origin="${c}"` : ""}${tip ? ` title="${escAttr(tip)}"` : ""}>${GRAPH_SIGN}</span>`;
  }
  // the status of the graph the window opens with for proof j (PROOF_VARIANTS.bestGraph), as on the card
  function graphStatus(AD, tkey, j, items) {
    return AD.proofStatus(tkey, j, (window.PROOF_VARIANTS && window.PROOF_VARIANTS.bestGraph(items)) || "", "");
  }
  function nameSign(tkey, j, items, st) {
    const d = diagram(tkey, j, items);
    if (!d.rec || d.trivial) return "";
    const tip = st && window.PROOF_GRAPH_STATUS ? window.PROOF_GRAPH_STATUS.bareTip(st, "Proof graph") : "Proof graph";
    return signHtml(st && st.colour, tip);
  }
  // the order of the colours for statementSign (todo B1133: red only when every graph is after A): green, blue, yellow, red,
  // grey (todo B1252; user, 14 December 2026: "Die Reihenfolge ist definitiv grün, blau, gelb, rot")
  const SIGN_ORDER = ["green", "blue", "yellow", "red", "grey"];
  // the best proof graph of a statement (todo B1221; user, 14 December 2026: "bester Beweisgraph wie vorgeschlagen"): of the
  // proofs whose graph is not trivial the one whose graph comes first in SIGN_ORDER (a blueprint BP, else after a text B, else
  // general knowledge A), of equals the first in the list proofs (the standard proof first); { j, colour } or null. Kept per
  // statement (the data do not change). The one rule of the sign of a statement and of its node in the group Proofs.
  const BEST = new Map();
  // the rank of the graph of proof j in SIGN_ORDER (green, blue, yellow, red, grey), a proof without a graph worth one last:
  // the order of the proofs on the card (todo B1238; user, 14 December 2026: ""Gelbe" Beweise unter Proofs vor den "roten" -
  // der "beste" immer zuerst")
  function graphRank(tkey, j) {
    const AD = window.AREA_DATA && window.AREA_DATA.get();
    if (!AD) return SIGN_ORDER.length + 1;
    const items = AD.reconstructionsOf(tkey, j), d = diagram(tkey, j, items);
    if (!d.rec || d.trivial) return SIGN_ORDER.length + 1;
    const st = graphStatus(AD, tkey, j, items), i = SIGN_ORDER.indexOf(st && st.colour);
    return i < 0 ? SIGN_ORDER.length : i;
  }
  function bestGraph(tkey) {
    if (BEST.has(tkey)) return BEST.get(tkey);
    const AD = window.AREA_DATA && window.AREA_DATA.get(), L = AD && tkey ? AD.lookup(tkey) : null;
    let best = null, n = 0;
    if (L && L.t) (L.e.proofs || []).forEach((_q, j) => {
      const items = AD.reconstructionsOf(tkey, j), d = diagram(tkey, j, items);
      if (!d.rec || d.trivial) return;
      n++;
      const st = graphStatus(AD, tkey, j, items), i = SIGN_ORDER.indexOf(st && st.colour);
      const r = i < 0 ? SIGN_ORDER.length : i;
      if (!best || r < best.r) best = { j, r, colour: SIGN_ORDER[r] || "" };
    });
    // n: the number of proofs with a graph (todo B1303: "Proof graphs" in the line of AREA_EXTRAS when several)
    const out = best ? { j: best.j, colour: best.colour, n } : null;
    if (AD) BEST.set(tkey, out);
    return out;
  }
  function statementSign(tkey) {
    const b = bestGraph(tkey);
    return b ? signHtml(b.colour, "") : "";
  }
  window.AREA_INFOCARD_PROOF = { create(deps) {
    const { fold, nodeLink, symbol, kindSymbol, esc, richHtml, RF, isOpen, shown, formalFold } = deps;
    const onMap = deps.onMap || (() => false);
    const stepsOf = deps.steps || (() => []);
    const grey = (html) => `<div class="ik-leise">${html}</div>`;
    const plain = (x) => String(x).replace(/<\/?[A-Za-z][^>]*>/g, "");
    // an idea: the one drawer of idea text (IDEA_TEX.html, todo B638), its formulas with KaTeX; cap: capital first letter
    const ideaHtml = (x, cap) => (window.IDEA_TEX ? window.IDEA_TEX.html(x, { cap }) : richHtml(x));
    // the row "Proof graph:" with the switch "Diagram | On the map" (todo B977; see the head): rec the reconstruction the part
    // "Diagram" opens (null: grey), map whether "On the map" has a node to show
    const MAP_SIGN = () => ((window.AREA_ICONS && window.AREA_ICONS.MAP) || "").replace('width="20" height="20"', 'class="ik-graph-zeichen" width="14" height="14"');
    const part = (view, tkey, j, rec, on, off, sign, label) => `<a${off ? "" : ' href="#"'} role="button" class="ik-umschalter-teil${on ? " an" : ""}" data-view="${view}" data-graph-of="${esc(tkey)}" data-proof="${j}"${rec ? ` data-rec="${esc(rec)}"` : ""} aria-pressed="${on}"${off ? ` aria-disabled="true" title="${esc(off)}"` : ""}>${sign}${label}</a>`;
    // a trivial graph has no part "Diagram" (todo B940, decision 2 a), unless the window shows it (an older address with rec=,
    // decision 5 a), so that the part shown can end it; without a reconstruction the row is missing, "On the map" included
    // (todo B1344: a proof without graph has no graph buttons)
    // "On the map" only when its graph on the map is not trivial (map, AREA_SELECTION.proofOnMapShows; todo B1253, decisions
    // 1 b, 2 a), or while it is shown, so that the part can end it; without either part no row
    const graphSwitch = (tkey, j, d, map) => {
      if (!d.rec && shown(j) == null && !onMap(j)) return "";
      const g = !d.rec || (d.trivial && shown(j) == null) ? "" : part("diagram", tkey, j, d.rec, shown(j) != null, "", GRAPH_SIGN, "Proof graph");
      const m = map || onMap(j) ? part("map", tkey, j, null, onMap(j), "", MAP_SIGN(), "On the map") : "";
      return g || m ? `<div class="ik-graph-zeile"><span class="ik-umschalter" role="group" aria-label="Proof graph">` + g + m + `</span></div>` : "";
    };
    // an entry without a node: its name in grey, its statement in the tooltip; a statement with the light grey circle before it
    const unlinked = (name, statement, sym) => (sym ? kindSymbol("unlinked", UNLINKED()) : "") + `<span class="ik-leise"${statement ? ` title="${esc(plain(statement))}"` : ""}>${richHtml(RF.capLine(name || "unnamed"))}</span>`;
    const listOf = (xs, attrs) => `<div class="ik-liste"${attrs || ""}>${window.AREA_TIP.more(xs.map((x) => `<div class="ik-eintrag">${x}</div>`))}</div>`;
    // the premises of the proof (AREA_DATA.proofUsedBy, keys): each with its symbol, linked with nodeLink
    const premisesOf = (uses) => list(uses && uses.keys).map((k) => symbol(k) + nodeLink(k));
    // the methods of the proof with their symbol, at the end of "► Proof uses" (S240; user, 24 November 2026: "Method mit symbol und
    // auch unter Proof uses, Methods kann weg"): those with a node from the one list of AREA_DATA.proofUsedBy (todo B680.1, the
    // same list as "On the map"), then those without a node of the reconstruction shown
    const methodsOf = (v, uses) => list(uses && uses.methods).map((k) => symbol(k) + nodeLink(k)).concat(list(window.PROOF_STEP_DATA.methods(v, "theorem")).filter((x) => !(x && x.node)).map((x) => kindSymbol("method", UNLINKED()) + unlinked(x && x.name)));
    // the reconstruction shown, without its button: idea, premises and methods; the steps stand only in the column of the proof
    // window (todo B699.6; user, 25 November 2026, S267: "Proof steps aus der Infokarte raus")
    function reconstruction(j, it, o, tkey) {
      const v = it.variant || {};
      const premises = premisesOf(o.uses).concat(list(o.uses && o.uses.concepts).map((k) => symbol(k) + nodeLink(k))), methods = methodsOf(v, o.uses), steps = it.key === "B" && window.PROOF_TREE && window.PROOF_STEPS ? stepsOf(j) || [] : [];
      // the idea of the step of the theorem (PROOF_STEP_DATA, todo B886)
      const idea = window.PROOF_STEP_DATA.idea(v, "theorem") || (steps.length === 1 ? steps[0].idea : "");
      // the idea of the whole proof is a summary of its own and stays apart from the steps (user, 24 November 2026, S248)
      return (idea ? fold(`proof${j}-idea`, "", "Proof idea", window.AREA_TIP.mathBox(ideaHtml(idea, true))) : "") +
        fold(`proof${j}-premises`, "ik-praemissen", "Used by the proof", premises.length || methods.length ? listOf(premises.concat(methods)) : grey("None"));
    }
    function proofBody(tkey, e, q, j, items, o) {
      o = o || {};
      items = list(items);
      let html = "";
      // a conditional proof: the assumed conjectures first (todo B610.7, D5 a)
      const assumed = list(o.assumes);
      if (assumed.length) html += `<div class="ik-zeile"><b>Assumes:</b> ${assumed.map((k) => symbol(k) + nodeLink(k)).join(", ")}</div>`;
      // an AI proof: system, company, share and the state of the check as a grey line (todo B529*; wording FORMAL_AI.aiLine)
      const ai = window.FORMAL_AI && window.FORMAL_AI.aiLine ? window.FORMAL_AI.aiLine(q) : null;
      if (ai) html += grey("AI proof: " + esc(ai));
      const B = items.find((x) => x.key === "B") || items.find((x) => x.key === "BP"), A = items.find((x) => x.key === "A"), it = B || A;
      // "Reference": the text a reconstruction B or BP has read and the source of a claimed proof (FORMAL_AI.claimSourceOf),
      // one entry without bullet; the original papers stand only under "Original paper(s)" at the top of the card, and the card
      // has no section "References" at its end (todo B1194; user, 13 December 2026: "da immer nur eine Referenz pro Beweis
      // verwendet wird, kann es dort ‚Reference' heißen und Bulletpoints sind nicht nötig", then "Ja, wie vorgeschlagen umsetzen")
      const claim = o.claim ? [Object.assign({}, o.claim, { labels: ["source of the claimed proof"] })] : [];
      const refs = RF.dedupe(RF.proofRefs(list(o.ownOriginals), B ? o.reference : null).concat(claim));
      if (refs.length) html += fold(`proof${j}-references`, "ik-quelle", refs.length > 1 ? "References" : "Reference", refs.length > 1 ? RF.listHtml(refs) : RF.listHtml(refs).replace('class="ik-liste ik-refs"', 'class="ik-liste ik-refs ik-einzel"'));
      if (it) html += reconstruction(j, it, o, tkey);
      if (o.formalization) html += formalFold(o.formalization, `proof${j}-formal`, "Formalization");
      // "Diagram" opens the best graph: B, else B′ in place of B (todo B559.4, F2 b), else A; the switch at every proof (todo B977)
      if (o.graphControls !== false) {
        const SEL = window.AREA_SELECTION;
        html += graphSwitch(tkey, j, diagram(tkey, j, items), !!SEL && !!window.AREA_DATA && SEL.proofOnMapShows(window.AREA_DATA.get(), tkey, j));
      }
      return html;
    }
    return { proofBody };
  }, byline, diagram, nameSign, statementSign, bestGraph, graphRank, graphStatus };
})();
