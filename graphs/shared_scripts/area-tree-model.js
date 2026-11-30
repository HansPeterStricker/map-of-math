// The model and the palette of proof trees on the page areas.html (todo B165, plan
// reports/B102 B165 B180 2026-11-11 Mehrfachauswahl/plan.md, task A2; moved out of createTreeView of area-tree-view.js). The
// single tree (area-tree-view.js) and the grid of trees (area-tree-grid.js) use the same code (R3).
//   - modelOf(root, i, rec, view): the model of the proof graph of reconstruction rec ("A", "B", "BP", "Bp", "Ap") of proof i of the
//     theorem root ("<folder>:<id>"), view { open, closed } the keys unfolded and folded beyond the initial state: the one model
//     PROOF_TREE_RECON.build (todo B559.7, task 4); without rec, or with one the proof does not have, the best graph
//     (PROOF_VARIANTS.bestGraph); constructions and methods of the proofs shown beside their proof nodes;
//   - palette(models, home): the areas of the trees in their order (the area home first, then by number of nodes over all
//     models together), their colours (the base colour of the group as on the map, one colour per area, todo B266) and their
//     subareas (named in the legend without a colour of their own); methods and constructions take the colour of their home
//     area;
//   - ciOf(k), keyOfSub(k): the subarea of a node of a tree ("<folder>|<ci>"; a proof node "<key>#proof:<i>" that of its theorem,
//     todos B249, B261*); cardKeyOf(k): the key of the card ("t|<prefix>:<id>"); tipOf(k, model): the tooltip of a node (of a proof
//     node its name, authors and year, theorem, idea and further proofs; of a theorem that can unfold the line on the click
//     and the double click, todo B559.7; of a numbered step its number, short name and statement, todo B559.29; of a copy of a premise from a closed section
//     the tooltip of its original and the section it comes from, todo B699.4).
//   State: none.
//   deps: TZ (theorem data), MN (nodes of the map, byKey), IK (methodName), areaOf, methodClass, unitOf, lookup, esc,
//         richHtml.
//   api: modelOf, recsOf, stepsOf, palette, ciOf, keyOfSub, cardKeyOf, tipOf, edgeTipOf (the tooltip of an edge, todo
//        B509.12.9), isMethod.
// Loaded after proof-tree.js and before area-tree-view.js.
(function () {
  "use strict";
  window.AREA_TREE_MODEL = { create(deps) {
    const { TZ, MN, IK, areaOf, methodClass, unitOf, lookup, esc, richHtml } = (window.AREA_DEPS || ((d) => d))(deps, "area-tree-model.js");
    const PT = window.PROOF_TREE;
    // the keys of theorem-zoom.js ("<folder>:<id>") as keys of the card ("t|<prefix>:<id>")
    const cardKeyOf = (k) => { const i = k.indexOf(":"), a = areaOf(k.slice(0, i)); return "t|" + (a ? a.prefix : k.slice(0, i)) + ":" + k.slice(i + 1); };
    const isMethod = (k) => /:(method|construction):/.test(k);
    // the theorem of a proof node "<key>#proof:<i>" (todos B249, B261*)
    const PROOF_KEY = /#proof:\d+$/;
    const theoremOf = (k) => k.replace(PROOF_KEY, "");
    // the subarea of a node of the tree; methods and constructions as well (user, 10 November 2026, screenshot 56: "Auch die
    // Methoden müssen im Gebietsbaum dargestellt werden: jeder Knoten aus dem Graph")
    function ciOf(k) {
      if (PROOF_KEY.test(k)) return ciOf(theoremOf(k));
      const mm = /^([a-z-]+):(method|construction):(.+)$/.exec(k);
      if (mm) {
        const a = areaOf(mm[1]);
        if (!a) return -1;
        if (mm[2] === "construction") { const it = MN.byKey && MN.byKey.get("c|" + a.prefix + ":" + mm[3]); return it && it.ci != null ? it.ci : -1; }
        const MD = a.methods && window[a.methods], m = MD && (MD.methods || []).find((x) => x.id === mm[3]);
        return methodClass(mm[1], m);
      }
      const it = MN.byKey && MN.byKey.get(cardKeyOf(k)); return it && it.ci != null ? it.ci : -1;
    }
    const keyOfSub = (k) => TZ.data().folderOf(k) + "|" + ciOf(k);
    // the reconstructions of proof i of the theorem root (AREA_DATA.reconstructionsOf)
    const recsOf = (root, i) => window.AREA_DATA.get().reconstructionsOf(cardKeyOf(root), i);
    // the methods and constructions of a proof graph with a node of the data (inputs of PROOF_TREE_RECON.build and .steps)
    function refsOf(onProof) {
      const D0 = TZ.data();
      const methodRef = (ref, folder) => { const mm = /^([a-z]+):(.+)$/.exec(ref), f = mm && D0.byPrefix[mm[1]] ? D0.byPrefix[mm[1]] : folder, id = mm ? mm[2] : ref; const a = areaOf(f), MD = a && a.methods && window[a.methods], m = MD && (MD.methods || []).find((x) => x.id === id); return { folder: f, id, name: IK.methodName(ref), importance: m && m.importance }; };
      // the constructions of the proofs (concepts in the field constructions) as squares, before the methods
      const constructionRef = (ref, folder) => { const r = lookup("c|" + (window.AREA_DATA.hasPrefix(ref) ? ref : (areaOf(folder) || { prefix: folder }).prefix + ":" + ref)); return r ? { folder: r.a.folder, id: r.e.id, name: r.e.name, importance: r.e.importance, kind: r.e.kind } : null; };
      return { method: methodRef, construction: constructionRef, recsOf: onProof ? (root, i) => {
        onProof(cardKeyOf(root), i);
        return recsOf(root, i);
      } : recsOf };
    }
    const modelOf = (root, i, rec, view, onProof) => window.PROOF_TREE_RECON.build(root, i, rec, view || {}, refsOf(onProof));
    // the numbered steps of proof i of root after rec (PROOF_TREE_RECON.steps with the same inputs as modelOf, since methods and
    // constructions are inputs of steps, todo B740; todo B509.12.9)
    const stepsOf = (root, i, rec) => window.PROOF_TREE_RECON.steps(root, i, rec, refsOf());
    function palette(models, home) {
      const D0 = TZ.data(), byId = new Map();
      // the nodes of the cases of a case distinction (todo B216) and the proof nodes (todo B249) count no area: no entry in the
      // legend of the areas
      // entries outside the map and intermediate results of a text (todo B540.7, E3, E4) count no area either
      const grey = new Set();
      models.forEach((m) => m.nodes.forEach((n) => {
        if (n.external || n.auxiliary || n.intermediate) grey.add(n.id);
        if (n.type !== "case" && n.type !== "proof" && !n.external && !n.auxiliary && !n.intermediate && !byId.has(n.id)) byId.set(n.id, n);
      }));
      const nodes = [...byId.values()], count = new Map();
      // the areas of the legend count the nodes; a method takes the colour of its home area
      nodes.forEach((n) => count.set(n.folder, (count.get(n.folder) || 0) + 1));
      const folders = [...count.keys()].sort((a, b) => (b === home) - (a === home) || count.get(b) - count.get(a) || a.localeCompare(b));
      const base = (f) => { const u = unitOf(f); return u && u.F ? u.F.color : "#9a9285"; };
      // one colour per area, the base colour of its group as on the map; no shades by area or subarea (todo B266, user,
      // 13 November 2026: "Keine verschiedenen Größen und Abtönungen der Knoten: Grundfarbe des Gebietes entscheidet")
      const areaColour = new Map(folders.map((f) => [f, base(f)])), subs = new Map();
      folders.forEach((f) => subs.set(f, [...new Set(nodes.filter((n) => n.folder === f).map((n) => ciOf(n.id)))].sort((a, b) => a - b)));
      const colourOf = (k) => (grey.has(k) ? "#9a9285" : areaColour.get(D0.folderOf(k)) || base(D0.folderOf(k)));
      return { folders, areaColour, subs, colourOf, nodes, subKey: keyOfSub };
    }
    // one line of the tooltip; the span keeps its text in one flow, since .tip-zeile is a flex box (name and stars) and would
    // make every <sup> and <sub> a block of its own (todo B467*, finding 5)
    const line = (html) => `<div class="tip-zeile"><span>${html}</span></div>`;
    // the tooltip of an edge a -> b (todo B509.12.9, plan task 4): from an applied result its name, "Applied to …" (field appliedTo,
    // glossary "Anwendung auf") and the step that uses it; from a proof node to its theorem the step that proves it; from a method
    // or construction the step that uses it. Without a number the line on the step is left out.
    function edgeTipOf(a, b, model) {
      const A = model.nodes.find((x) => x.id === a), B = model.nodes.find((x) => x.id === b);
      if (!A || !B) return "";
      const nm = (x) => richHtml(x.name || x.label || ""), num = (x) => (x && x.step ? PT.numberHtml(x.step, x.stepInfo && x.stepInfo.core) : "");
      // the proof node behind a case
      const user = B.type === "case" ? model.nodes.find((x) => x.id === (model.edges.find(([p]) => p === b) || [])[1]) || B : B;
      if (A.type === "proof") return line(`<b>${A.step ? num(A) + " proves " : "Proof of "}${nm(B)}</b>`);
      const info = model.edgeInfo ? model.edgeInfo.get((A.copyOf || a) + "|" + b) : null;
      // The tooltip distinguishes an entry used in the statement (usedIn "statement", todo B559.20).
      const inStatement = info && info.usedIn === "statement", of = model.nodes.find((x) => x.id === (model.edges.find(([p]) => p === user.id) || [])[1]);
      const role = A.type === "method" ? "Method" : A.type === "construction" ? "Auxiliary construction" : "Premise";
      const use = user.step ? "step " + num(user) : (of ? "the proof of " + nm(of) : "this proof");
      return line(`<b>${nm(A)}</b>`) + (info && info.appliedTo ? window.AREA_TIP.mathText("Applied to " + info.appliedTo, richHtml) : "") +
        line(inStatement ? "Used in the statement" + (of ? " of " + nm(of) : "") : role + " used in " + use);
    }
    function tipOf(k, model, full = model) {
      const drawn = model.nodes.find((x) => x.id === k);
      if (!drawn) return "";
      const n = drawn.copyOf ? model.nodes.find((x) => x.id === drawn.copyOf) || drawn : drawn;
      const statement = n.type === "theorem", proof = n.type === "proof", step = n.stepInfo;
      const D = TZ.data(), entry = statement && !n.intermediate && !n.external ? D.get(n.id) : null;
      const tips = window.AREA_TIP;
      const uses = full.edges.filter(([a]) => a === n.id).map(([a, b]) => full.edgeInfo && full.edgeInfo.get(a + "|" + b));
      const application = uses.find((info) => info && info.appliedTo);
      const appliedTo = application && application.appliedTo;
      const used = uses.some((info) => !info || info.usedIn !== "statement");
      const provedHere = (n.ownPart || n.intermediate) && full.edges.some(([a, b]) =>
        b === n.id && full.nodes.some((x) => x.id === a && x.type === "proof"));
      const usedAsPremise = statement && n.id !== full.root && used && !provedHere;
      const [folder,, ...id] = n.id.split(":");
      const area = (n.folder || id.length) && areaOf(n.folder || folder);
      const prefix = n.type === "method" ? "m" : n.type === "construction" && !n.auxiliary ? "c" : "";
      const ref = typeof n.ref === "string" && /^[a-z]+:/.test(n.ref) ? n.ref : area && area.prefix + ":" + id.join(":");
      const found = prefix && ref && (deps.lookupAny || lookup)(prefix + "|" + ref);
      const record = entry || (found && found.e);
      const shortName = proof && (n.proofShortName || n.stepName);
      const name = (record && record.name) || n.label || n.name || shortName || n.caption;
      const render = (text) => window.IDEA_TEX ? window.IDEA_TEX.html(text, { cap: !!proof }) : richHtml(text);
      const idea = proof && tips.additional(shortName || name, n.caption, step && step.idea, n.idea);
      const body = statement ? tips.statementOf(record, n.statement, render)
        : proof ? (idea ? render(idea) : "") : tips.contentOf(record, n.statement, render, { preferShort: true });
      const type = proof ? (n.step ? "Proof step" : "Proof") : n.type === "construction" ? (n.auxiliary ? "Auxiliary object" : "Concept")
        : { theorem: "Statement", case: "Case", method: "Method", theory: "Theory" }[n.type];
      return tips.entity(richHtml(name || type), body, {
        type,
        sign: step && n.step ? PT.numberHtml(step.n, step.core) : "",
        description: appliedTo ? "Applied to " + render(appliedTo) : "",
        note: n.tacit || usedAsPremise ? "Assumed without proof" : ""
      });
    }
    return { modelOf, recsOf, stepsOf, palette, ciOf, keyOfSub, cardKeyOf, tipOf, edgeTipOf, isMethod };
  } };
})();
