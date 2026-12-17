// The right column of the proof window (glossary "rechte Spalte"; todo B559.29, B853, B886 P5; user, 24 November 2026: "Idea
// auf Infokarte in jetziger Form zu lang für den schmalen Raum. Zum Vergleich mit dem Baum ungeeignet, sollte in der Beweiskarte
// in rechter Spalte stehen zum Scrollen und synchronisieren mit dem Baum (anstelle der Annotationen?). Zoomt nicht mit mit dem
// Graphen"). Pure: the entries of a model and their HTML; the element, its events and the highlights are the code of
// area-proof-window.js and area-tree-view.js. An entry is built like a card, with the zones of PROOF_CARDS (R3; target picture
// graphs/skizzen/2026-12-03 1000 proof-window-zielbild-v2.html, decisions 10 and 26).
//   entries(model, o) -> { list: [entry], byNode: Map(node id -> entry key) }
//     o.inPicture(id) whether the node stands in the picture (L.P.has). One entry per item of model.steps
//     (PROOF_TREE_RECON.steps, the one source of the numbers) in the order of the numbers: { key "n:<n>", n, core, anchors (the
//     nodes in the picture with this number), proof (its proof node), result (the id of its result), ref (the step of the text:
//     { v, result }, or null), head (the name of the step, PROOF_STEP_DATA.name; without one the short name of its result),
//     idea (the long idea), coreWhy, uses ([{ node, appliedTo }]: the statements with a line into its proof node, appliedTo
//     from the entry of the step), methods, constructions, definitions (the lists of the step, PROOF_STEP_DATA), loc (the place
//     of the proof, proofLoc), away (no node in the picture: folded) }.
//     Then, without a number, every proof node in the picture that has none (proofs of other theorems unfolded by the reader and
//     their intermediate results): the same fields with key "p:<id>", n null, extra: true. byNode maps every anchor and the
//     result it proves to its entry.
//   html(list, o) the markup of the column: o.esc, o.rich (names), o.idea (IDEA_TEX.html), o.number (PROOF_TREE.numberHtml),
//     o.symbol(node) the sign of a node (AREA_PROOF_CARDS_VIEW.signOf), o.entity(node, html) the name of a used result marked as
//     an entity (AREA_PROOF_CARDS_VIEW.entHtml, todo B1266), o.result(entry) the zone of its result { name, sign, sub,
//     statement } (AREA_PROOF_CARDS_VIEW.resultOf with the long statement), o.method(entry) and o.construction(entry) -> { name,
//     sign } of an entry of the lists of a step, o.marks(entry) the signs of its open points (todo B957), o.lit the number of the step held (class an), o.open the keys of the entries
//     unfolded (the others class zu: only the zone of the step with number field and name, the sketch). An entry is
//     div.bs-eintrag.pk-karte with the zone of the step (PROOF_CARDS.stepZoneHtml; its head div.pk-schritt-kopf) and, unfolded, the long idea in the white box, the lists "Used results" (tooltip "Applied to …",
//     data-tip), "Methods" and "Auxiliary objects" (tooltip their role in the step), "Definitions" (the formula or name, the
//     section in grey), at a core step (only in a proof of more than one step; todo B692.7) the block "Why this is the core
//     step", the place in the text after "In the text: " (todo B911; "Used in steps …" and the button ↧ of the sub-tree are gone,
//     S383, S384); then the zone of the result (PROOF_CARDS.resultZoneHtml) with the long statement. o.selectedProof the key of
//     the entry of the card held (class bs-aktiv; todo B907). o.groups [{ key, head, long, core, chosen, open, keys }] the parts of the written proof (todo
//     B853, B886): per part a frame div.bs-teil (data-part its key; class gewaehlt when chosen, bs-aktuell when its S-Graph is
//     open, pk-kern with a core step) with the head of its box (head, the markup of PROOF_CARDS.sectionHeadHtml in
//     div.bs-teil-karte); the chosen part shows below it its long text (long) in the white box and its entries, not indented.
//     A part split into sections of the second level (todo B896) carries subs, groups of the same form (key the path of the
//     section, PROOF_GRAPH_SECTIONS.pathOf); chosen it shows instead of its entries the frames of its sections
//     (div.bs-teil-stufe), a chosen section its long text and its entries. Entries in no part follow the parts.
// Classic script (window.PROOF_STEPS), also module.exports; reads PROOF_CARDS and PROOF_STEP_DATA at call time.
(function () {
  "use strict";
  const W = typeof window !== "undefined" ? window : globalThis;
  const PC = () => W.PROOF_CARDS || (typeof require === "function" ? require("./proof-cards.js") : null);
  const PSD = () => W.PROOF_STEP_DATA || (typeof require === "function" ? require("./proof-step-data.js") : null);
  const list = (x) => (Array.isArray(x) ? x : []);
  const plain = (x) => String(x == null ? "" : x).replace(/<\/?[A-Za-z][^>]*>/g, "").trim();
  // nothing visible starts with a lower-case letter (STYLEGUIDE.md A3)
  const capFirst = (x) => String(x == null ? "" : x).replace(/^((?:<[^>]+>|\s)*)([a-z])/, (m, pre, c) => pre + c.toUpperCase());
  function entries(model, o) {
    o = o || {};
    const inPicture = o.inPicture || (() => true);
    const nodes = (model && model.nodes) || [], edges = (model && model.edges) || [], byId = new Map(nodes.map((n) => [n.id, n])), list0 = [], byNode = new Map();
    // the result a proof node proves: the end of its edge to it
    const resultOf = (id) => { const e = edges.find(([a, b]) => a === id && byId.has(b) && byId.get(b).id === (byId.get(id) || {}).of); return e ? e[1] : null; };
    const note = (id, key) => { if (!byNode.has(id)) byNode.set(id, key); const r = resultOf(id); if (r && !byNode.has(r)) byNode.set(r, key); };
    // the statements with a line into the proof node, each with appliedTo from the entry of the step (the hidden map uses of
    // PROOF_TREE_RECON); the identity of each input is kept, also of inputs with the same name
    const usesOf = (pid) => {
      const pn = pid && byId.get(pid), out = new Map();
      for (const [a, b] of edges) {
        const node = b === pid && byId.get(a);
        if (node && node.type === "theorem" && (node.name || node.label)) out.set(node.id, { node, appliedTo: (pn.uses && pn.uses.get(a) && pn.uses.get(a).appliedTo) || "" });
      }
      return [...out.values()];
    };
    const fill = (e) => {
      const pn = e.proof && byId.get(e.proof), ref = (pn && pn.stepRef) || null, D = PSD(), r = e.result && byId.get(e.result);
      const at = (f) => (ref && D ? D[f](ref.v, ref.result) : f === "idea" ? (pn && pn.idea) || "" : []);
      return Object.assign(e, { ref, head: (pn && pn.stepName) || (ref && D ? D.name(ref.v, ref.result) : "") || (r ? r.name || r.label : "") || "",
        idea: at("idea") || "", uses: usesOf(e.proof), methods: list(at("methods")), constructions: list(at("constructions")), definitions: list(at("definitions")),
        loc: ref && D ? D.proofLoc(ref.v, ref.result) : "" });
    };
    ((model && model.steps) || []).forEach((s) => {
      const key = "n:" + s.n, all = nodes.filter((n) => n.step === s.n).map((n) => n.id), own = all.filter(inPicture);
      const proof = all.find((id) => byId.get(id).type === "proof");
      const result = (proof && byId.get(proof).of) || s.result || all.find((id) => byId.get(id).type === "theorem");
      list0.push(fill({ key, n: s.n, core: !!s.core, anchors: own, proof, result, coreWhy: s.core ? s.coreWhy || "" : "", away: !own.length }));
      if (own.length) { own.forEach((id) => note(id, key)); if (s.result && !byNode.has(s.result)) byNode.set(s.result, key); }
    });
    // the proof nodes in the picture without a number, in the order of the model
    nodes.forEach((n) => {
      if (n.type !== "proof" || n.step || !inPicture(n.id)) return;
      const key = "p:" + n.id;
      list0.push(fill({ key, n: null, core: false, anchors: [n.id], proof: n.id, result: n.of, coreWhy: "", away: false, extra: true }));
      note(n.id, key);
    });
    return { list: list0, byNode };
  }
  function html(list1, o) {
    o = o || {};
    const C = PC(), esc = o.esc || ((x) => String(x)), rich = o.rich || esc, idea = o.idea || rich, number = o.number || ((n) => String(n));
    const open = o.open || new Set();
    const div = (cls, inner) => `<div class="${cls}">${inner}</div>`;
    // the place in the text with its prefix, "P. 141" written "p. 141" (todo B911, S383: "Die Stellenangabe steht etwas verloren
    // da. Evt. ein Prefix")
    const inText = (loc) => "In the text: " + plain(loc).replace(/^(Pp?)\.(?=\s*\d)/, (m, p) => p.toLowerCase() + ".");
    const block = (cls, title, body) => `<div class="bs-block ${cls}"><div class="pk-liste-kopf">${title}</div>${body}</div>`;
    const tipOf = (prefix, x) => (plain(x) ? esc(capFirst((prefix ? prefix + " " : "") + plain(x))) : "");
    // the explanation of a core step (todo B692.7; user, 24 November 2026, S242); without an explanation only "Core step"
    const why = (e) => (plain(e.coreWhy) ? block("bs-warum", "Why this is the core step", div("math-content", rich(capFirst(e.coreWhy)))) : div("bs-kern", "Core step"));
    const named = (x, f) => { const r = f ? f(x) : null; return r || { name: rich(capFirst(typeof x === "string" ? x : x && (x.name || x.node) || "")), sign: "" }; };
    const listsOf = (e) => [
      { title: "Used results", items: e.uses.map((u) => ({ sign: o.symbol ? o.symbol(u.node) : "", name: (o.entity ? o.entity(u.node, rich(capFirst(u.node.name || u.node.label))) : rich(capFirst(u.node.name || u.node.label))) + (W.NODE_DRAW ? W.NODE_DRAW.tacitHtml(!!u.node.tacit) : ""), tip: tipOf("Applied to", u.appliedTo) })) },
      { title: "Methods", items: e.methods.map((m) => Object.assign(named(m, o.method), { tip: tipOf("", m && m.role) })) },
      { title: "Auxiliary objects", items: e.constructions.map((m) => Object.assign(named(m, o.construction), { tip: tipOf("", m && m.role) })) },
      { title: "Definitions", items: e.definitions.map((d) => ({ name: (d.formula ? rich(d.formula) : rich(capFirst(d.name || ""))) + (d.section ? ` <span class="pk-unter">${esc(d.section)}</span>` : "") })) },
    ];
    const one = (e) => {
      const on = open.has(e.key), cls = "bs-eintrag pk-karte" + (on ? "" : " zu") + (e.core ? " kern pk-kern" : "") + (e.key === o.selectedProof ? " bs-aktiv" : "") + (e.n != null && e.n === o.lit ? " an" : "");
      const step = { number: e.n != null ? number(e.n, e.core) : "", name: rich(capFirst(e.head)), marks: o.marks ? o.marks(e) : "" };
      if (on) {
        step.idea = plain(e.idea) ? idea(e.idea) : "";
        step.lists = listsOf(e);
        // o.place(loc, text): the place as a link that opens the text read there (todo B1075)
        step.extra = (e.core ? why(e) : "") + (plain(e.loc) ? div("bs-ort pk-unter", o.place ? o.place(e.loc, inText(e.loc)) : esc(inText(e.loc))) : "");
      }
      const result = on && o.result ? o.result(e) : null;
      return `<div class="${cls}" data-entry="${esc(e.key)}"${e.n != null ? ` data-step="${e.n}"` : ""}>` + C.stepZoneHtml(step) + (result ? C.resultZoneHtml(result) : "") + "</div>";
    };
    const main = list1.filter((e) => !e.extra), extra = list1.filter((e) => e.extra);
    const further = extra.length ? `<h4 class="bs-zwischen">Further proofs in the picture</h4>` + div("bs-leise bs-erklaert", "Without a number: the text read does not number them, or they were unfolded by a click") + extra.map(one).join("") : "";
    if (!o.groups) return main.map(one).join("") + further;
    // one frame per part with the head of its box (todo B853, A9); the chosen part with its long text and its steps
    const inGroup = new Set(o.groups.flatMap((g) => g.keys)), byKey = new Map(main.map((e) => [e.key, e]));
    // a part split into sections of the second level (g.subs, todo B896): unfolded the frames of its sections, the same markup
    const part = (g) => `<div class="bs-teil${g.chosen ? " gewaehlt" : " zu"}${g.open ? " bs-aktuell" : ""}${g.core ? " pk-kern" : ""}" data-part="${esc(g.key)}">` +
      `<div class="bs-teil-karte">${g.head}</div>` +
      (g.chosen ? div("pk-kasten-inhalt", (plain(g.long) ? div("pk-weiss math-content", idea(g.long)) : "") +
        (g.subs ? div("bs-teil-stufe", g.subs.map(part).join("")) : div("bs-teil-schritte", g.keys.map((k) => byKey.get(k)).filter(Boolean).map(one).join("")))) : "") + "</div>";
    return o.groups.map(part).join("") + main.filter((e) => !inGroup.has(e.key)).map(one).join("") + further;
  }
  const API = { entries, html };
  W.PROOF_STEPS = API;
  if (typeof module !== "undefined") module.exports = API;
})();
