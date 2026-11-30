// The column of the steps right of the proof graph in the proof window (todo B559.29; user, 24 November 2026: "Idea auf
// Infokarte in jetziger Form zu lang für den schmalen Raum. Zum Vergleich mit dem Baum ungeeignet, sollte in der Beweiskarte in
// rechter Spalte stehen zum Scrollen und synchronisieren mit dem Baum (anstelle der Annotationen?). Zoomt nicht mit mit dem
// Graphen"; it replaces the annotations of todo B509.12.9, B559.20). Pure: the entries of a model and their HTML; the element,
// its events and the highlights are the code of area-proof-window.js and area-tree-view.js.
//   entries(model, o) -> { list: [entry], byNode: Map(node id -> entry key) }
//     o.inPicture(id) whether the node stands in the picture (L.P.has); o.theorem(key) -> { name, text } of a theorem of the
//     data or null. One entry per item of model.steps (PROOF_TREE_RECON.steps, the one source of the numbers) in the order of the
//     numbers: { key "n:<n>", n, core, anchors (the nodes in the picture with this number, as PROOF_TREE.markStep marks them),
//     head (the short name of the step, proofShortName: how it goes, todo B698; without one the caption short of B3, else the
//     short or long name of its result: GLOSSAR.md "Kurzname"), proves (the short name of the result of the step with the
//     designation of the source in brackets, NAMING.md N2: "Short name (Lemma 6.5)", provesName; todo B699.9), statement (of
//     a theorem of the data the text the info card shows, o.theorem; of an intermediate result its full statement from the
//     data), uses (the names of the inputs of the step: the nodes with an edge to its square in the model), idea, coreWhy,
//     away (no node in the picture: folded) } (stepEntry). Then, without a number, every proof node in the picture that has
//     none (proofs of other theorems unfolded by the reader and their intermediate results): { key "p:<id>", n: null, anchors
//     [id], head (the short name of the proof node, else the theorem or the intermediate result it proves), proves, statement,
//     uses, idea, extra: true }; a click on a theorem in the window unfolds such a proof and its entry joins the list. byNode
//     maps every anchor and the result it proves to its entry.
//   html(list, o) the markup of the column: o.esc, o.rich (names and statements), o.idea (IDEA_TEX.html), o.number
//     (PROOF_TREE.numberHtml), o.lit the number of the step held (class an), o.open the keys of the folds (todo B559.31): the
//     key of an entry unfolds it (the others class zu: only the line with the arrow, the number and the short name). Inside an
//     entry three folds as on the info card (todo B699.6; user, 25 November 2026, S267): "Proves <name>" with the statement
//     (key "proves:<entry>", shut at first), "Used by the step" with the inputs of the step (key "used:<entry>", shut at
//     first), "Proof idea" (open at first; the key "idea-shut:<entry>" in o.open shuts it); at a core step (only in a proof
//     of more than one step, PROOF_TREE_RECON.steps; todo B692.7) its number filled (numberHtml) and, with coreWhy, the fold
//     "Why this is the core step" (key "why:<entry>"; user, 24 November 2026, S242). Every fold is div.bs-falte with a
//     button.bs-falte-kopf (data-fold its key) and div.bs-falte-text. o.below the keys of the entries in the sub-tree
//     highlighted (class teil), o.belowKey the entry whose sub-tree it is (its button ↧ pressed). Above the entries a line
//     with one button "Expand all" or, when every entry is unfolded, "Collapse all" (data-alle open or shut). The difficulty
//     of a step is not shown (todo B699.6; it rests as B711, the data stay).
//     o.groups [{ key, title, sub, text, current, open, keys }] (text the text of the section below its range, current the
//     section of the window, highlighted; todo B699.16) the entries grouped by the sections of the written proof (todo B699.2, B699.4):
//     with o.fold (the level "sections" of the window) a details.bs-gruppe per section, open when open, its summary
//     (summary.bs-teil-kopf with data-part: the title and in grey the range "Steps 4–9") with the fold triangle of the browser
//     as in the info card (plan B699.4, section 3.5); without o.fold (the whole graph, F5 a) a heading h4.bs-gruppe-kopf
//     without a triangle, every entry shown; o.elsewhere the keys of entries in a closed section (not pale, no line
//     "Folded"). The arrow of an entry and of every fold is the same triangle of the browser (span.bs-dreieck, a list item
//     with the marker disclosure-closed or disclosure-open; F6 b).
//   belowEntries(E, nodes) the keys of the entries with an anchor in the set nodes (PROOF_TREE.below), in the order of the list
// Classic script (window.PROOF_STEPS), also module.exports.
(function () {
  "use strict";
  const W = typeof window !== "undefined" ? window : globalThis;
  const plain = (x) => String(x == null ? "" : x).replace(/<[^>]+>/g, "").trim();
  // nothing visible starts with a lower-case letter (graphs/CLAUDE.md, Grundsatzentscheidungen)
  const capFirst = (x) => String(x == null ? "" : x).replace(/^((?:<[^>]+>|\s)*)([a-z])/, (m, pre, c) => pre + c.toUpperCase());
  // the name of a result in the column by NAMING.md N2: "Short name (Lemma 6.5)" (PROOF_VARIANTS.stepName, the designation
  // without nested brackets); the designation is not repeated when it is the name itself (todo B699.9)
  function provesName(name, des) {
    const V = W.PROOF_VARIANTS, d = V && des ? V.designationShown(des) : "";
    return !d || plain(d) === plain(name) ? name : V.stepName(name, "", des);
  }
  // One entry of a numbered step. Its inputs are nodes of the proof graph.
  function stepEntry(s, anchors, t, uses) {
    const head = s.proofShortName || s.short || s.shortName || s.label || "";
    const resultName = s.label || (t && t.name) || "";
    return { key: "n:" + s.n, n: s.n, core: !!s.core, anchors, head, proves: provesName(s.shortName || resultName, s.designation),
      fullResult: s.shortName && resultName !== s.shortName ? provesName(resultName, s.designation) : "",
      statement: (t && t.text) || s.statement || "", formula: t && t.formula, uses: uses || [], idea: s.idea || "",
      coreWhy: s.core ? s.coreWhy || "" : "", away: !anchors.length };
  }
  function entries(model, o) {
    o = o || {};
    const inPicture = o.inPicture || (() => true), theorem = o.theorem || (() => null);
    const nodes = (model && model.nodes) || [], edges = (model && model.edges) || [], byId = new Map(nodes.map((n) => [n.id, n])), list = [], byNode = new Map();
    // the result a proof node proves: the end of its edge to it
    const resultOf = (id) => { const e = edges.find(([a, b]) => a === id && byId.has(b) && byId.get(b).id === (byId.get(id) || {}).of); return e ? e[1] : null; };
    const note = (id, key) => { if (!byNode.has(id)) byNode.set(id, key); const r = resultOf(id); if (r && !byNode.has(r)) byNode.set(r, key); };
    // Preserve the identity and shape of each input, including inputs with the same name.
    const inputsOf = (ids) => {
      const at = new Set(ids), inputs = new Map();
      for (const [a, b] of edges) {
        const node = at.has(b) && byId.get(a);
        if (node && (node.name || node.label)) inputs.set(node.id, node);
      }
      return [...inputs.values()];
    };
    ((model && model.steps) || []).forEach((s) => {
      const key = "n:" + s.n, all = nodes.filter((n) => n.step === s.n).map((n) => n.id), own = all.filter(inPicture);
      const proof = all.find((id) => byId.get(id).type === "proof");
      const result = (proof && byId.get(proof).of) || s.result || all.find((id) => byId.get(id).type === "theorem");
      const proofNode = proof && byId.get(proof);
      list.push(Object.assign(stepEntry(s, own, result ? theorem(result) : null, inputsOf(all)), { proof, result, fullHead: proofNode && proofNode.name }));
      if (own.length) { own.forEach((id) => note(id, key)); if (s.result && !byNode.has(s.result)) byNode.set(s.result, key); }
    });
    // the proof nodes in the picture without a number, in the order of the model
    nodes.forEach((n) => {
      if (n.type !== "proof" || n.step || !inPicture(n.id)) return;
      const key = "p:" + n.id, r = byId.get(n.of) || {};
      let head, proves, statement, formula, idea;
      if (n.dot) { head = n.stepName || r.name || r.label || ""; proves = provesName(r.name || r.label || "", r.designation); statement = r.statement || ""; idea = (r.record && r.record.idea) || ""; }
      else { const t = theorem(n.of) || {}; head = n.stepName || t.name || r.name || ""; proves = t.name || r.name || ""; statement = t.text || ""; formula = t.formula; idea = n.idea || ""; }
      list.push({ key, n: null, core: false, anchors: [n.id], proof: n.id, result: n.of, head, fullHead: n.name, proves,
        fullResult: n.dot ? r.label : "", statement, formula, uses: inputsOf([n.id]), idea, coreWhy: "", away: false, extra: true });
      note(n.id, key);
    });
    return { list, byNode };
  }
  function belowEntries(E, nodes) {
    const has = (id) => (nodes && nodes.has ? nodes.has(id) : false);
    return ((E && E.list) || []).filter((e) => e.anchors.some(has)).map((e) => e.key);
  }
  function html(list, o) {
    o = o || {};
    const esc = o.esc || ((x) => String(x)), rich = o.rich || esc, idea = o.idea || rich, number = o.number || ((n) => String(n));
    const statementHtml = o.statement || ((e) => e.statement ? rich(capFirst(e.statement)) : "");
    const open = o.open || new Set(), below = o.below || new Set(), elsewhere = o.elsewhere || new Set();
    const div = (cls, inner) => `<div class="${cls}">${inner}</div>`;
    // a fold inside an entry (todo B699.6): shut at first, or open at first (then its key in o.open shuts it)
    const fold = (key, cls, title, body, openFirst) => {
      const on = openFirst ? !open.has(key) : open.has(key);
      return `<div class="bs-falte${cls ? " " + cls : ""}${on ? "" : " zu"}${key === o.selectedResult ? " bs-aktiv" : ""}"><button type="button" class="bs-falte-kopf" data-fold="${esc(key)}" aria-expanded="${on}"><span class="bs-dreieck"></span><span class="bs-falte-name">${title}</span></button>` + div("bs-falte-text", body) + "</div>";
    };
    // the explanation of a core step, folded (todo B692.7; user, 24 November 2026, S242: "► Why this is the core step"); without
    // an explanation only the words "Core step"
    const why = (e) => (plain(e.coreWhy) ? fold("why:" + e.key, "bs-warum", "Why this is the core step", rich(capFirst(e.coreWhy))) : div("bs-kern", "Core step"));
    const one = (e) => {
      const away = e.away && !elsewhere.has(e.key), on = open.has(e.key), cls = "bs-eintrag" + (on ? "" : " zu") + (e.core ? " kern" : "") + (away ? " fern" : "") + (e.key === o.selectedProof ? " bs-aktiv" : "") + (e.n != null && e.n === o.lit ? " an" : "") + (below.has(e.key) ? " teil" : "");
      const arrow = `<button type="button" class="bs-pfeil" aria-expanded="${on}"><span class="bs-dreieck"></span></button>`;
      const sub = e.away ? "" : `<button type="button" class="bs-unter${o.belowKey === e.key ? " an" : ""}" aria-pressed="${o.belowKey === e.key}">↧</button>`;
      const uses = (e.uses || []).filter((n) => plain(n.label || n.name));
      const useHtml = (n) => `<li class="bs-eingabe"><button type="button" data-step-node="${esc(n.id)}">${o.symbol ? o.symbol(n) : ""}<span>${rich(capFirst(n.label || n.name))}</span></button></li>`;
      const fullName = (short, full) => plain(full) && plain(full) !== plain(short) ? div("bs-vollname", rich(capFirst(full))) : "";
      const statement = statementHtml(e);
      return `<div class="${cls}" data-entry="${esc(e.key)}"${e.n != null ? ` data-step="${e.n}"` : ""}>` +
        div("bs-kopf", arrow + (e.n != null ? number(e.n, e.core) + " " : "") + `<b>${rich(capFirst(e.head))}</b>` + sub) + `<div class="bs-rumpf">` +
        fullName(e.head, e.fullHead) +
        (plain(e.proves) ? fold("proves:" + e.key, "bs-beweist", "Proves “" + rich(capFirst(e.proves)) + "”",
          fullName(e.proves, e.fullResult) + (statement ? div("math-content", statement) : `<span class="bs-leise">No statement in the data</span>`)) : "") +
        (uses.length ? fold("used:" + e.key, "bs-verwendet", "Used by the step", "<ul>" + uses.map(useHtml).join("") + "</ul>") : "") +
        (plain(e.idea) ? fold("idea-shut:" + e.key, "bs-idee", "Proof idea", div("math-content", idea(e.idea)), true) : "") +
        (e.core ? why(e) : "") +
        (away ? div("bs-leise", "Folded: not in the picture") : "") + "</div></div>";
    };
    const main = list.filter((e) => !e.extra), extra = list.filter((e) => e.extra), all = list.length > 0 && list.every((e) => open.has(e.key));
    const bar = list.length ? `<div class="bs-leiste"><button type="button" class="bs-alle" data-alle="${all ? "shut" : "open"}">${all ? "Collapse all" : "Expand all"}</button></div>` : "";
    // grouped by sections (todo B699.2, B699.4): with o.fold a fold per section, open as in the graph; else a heading; below the
    // title in grey the range of its numbers, then its entries; entries in no group after them
    if (o.groups) {
      const inGroup = new Set(o.groups.flatMap((g) => g.keys)), byKey = new Map(main.map((e) => [e.key, e]));
      // the text of a section (todo B699.16, decision 7: sectionTexts) below the range, in the white box of the mathematical content
      const head = (g) => rich(capFirst(g.title)) + (g.sub ? `<span class="bs-leise bs-teil-sub">${esc(g.sub)}</span>` : "") + (g.text ? `<div class="bs-teil-text math-content">${rich(g.text)}</div>` : "");
      const groups = o.groups.map((g) => {
        const es = g.keys.map((k) => byKey.get(k)).filter(Boolean);
        if (!es.length) return "";
        return o.fold ? `<details class="bs-gruppe${g.current ? " bs-aktuell" : ""}"${g.open ? " open" : ""}><summary class="bs-teil-kopf" data-part="${esc(g.key)}">${head(g)}</summary>${es.map(one).join("")}</details>` : `<h4 class="bs-gruppe-kopf">${head(g)}</h4>` + div("bs-gruppeninhalt", es.map(one).join(""));
      }).join("");
      return bar + groups + main.filter((e) => !inGroup.has(e.key)).map(one).join("") +
        (extra.length ? `<h4 class="bs-zwischen">Further proofs in the picture</h4>` + div("bs-leise bs-erklaert", "Without a number: the text read does not number them, or they were unfolded by a click") + extra.map(one).join("") : "");
    }
    return bar + main.map(one).join("") +
      (extra.length ? `<h4 class="bs-zwischen">Further proofs in the picture</h4>` + div("bs-leise bs-erklaert", "Without a number: the text read does not number them, or they were unfolded by a click") + extra.map(one).join("") : "");
  }
  const API = { entries, html, belowEntries };
  W.PROOF_STEPS = API;
  if (typeof module !== "undefined") module.exports = API;
})();
