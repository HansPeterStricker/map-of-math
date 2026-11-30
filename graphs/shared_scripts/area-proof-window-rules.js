// The state of the floating window of the proof graph on the page areas.html and its transitions (todo B584; plan
// reports/B584 2026-11-20 Beweisgraph im schwebenden Fenster/plan.md, section 3.1 and step 1; user, 20 November 2026:
// "Beweisgraph in einem schwebenden Fenster über der Weltkarte, das man schließen kann"). Pure, without the DOM (R1):
// every transition returns a new state and changes nothing it is given.
//   State pw: null (no window) or { view, root, proof, rec, open, closed, back, card, grid, compare, steps,
//     step, below, node, max, maxAuto, min, minAuto, level, sections }
//     level   the level of the picture (todo B699.4, plan section 3.1; B699.2; B699.16): "whole" (the whole graph as cards),
//             "sections" (one box per section of the written proof, the open section in its own window), or null, the default by size
//             (area-tree-view.js: the whole graph when it fits at 11 px, else the sections; without sections always the whole
//             graph); set by setLevel, toggleSection and openSection, emptied by setRoot, backRoot, setRec and open of another
//             proof; address graph=whole, graph=sections
//     sections the title of the section shown in its own window (the field part of the model, PROOF_TREE_RECON.partition), a
//             list of at most one title (todo B699.16, decision 6 of the handover: one window of a section at a time); graph
//             and column read only this field (user, 25 November 2026: "ihre Aufklappung genau der im Graphen entsprechen");
//             kept by setLevel, so that the way back from "Whole graph" shows the same picture; emptied like level; CORE_PART
//             stands for the section of the core step until the window knows the model (an older address graph=steps without
//             part=; resolveCore); address sections=<title>|<title> (each title with encodeURIComponent, joined by "|", since
//             titles hold commas)
//     max     the window covers the whole picture below the toolbar (todo B559.23; user, 23 November 2026: "Maximize Knopf für
//             Beweisgraph-Ansicht (legt sich über den ganzen Bereich unter der Toolbar)"; address max=1, max=auto)
//     maxAuto max was set by switching the column of the steps on in a narrow window (setSteps, todo B559.29), not by hand:
//             switching it off restores the size before
//             (graphs/CLAUDE.md, Grundsatzentscheidungen: undoing an action restores the settings it changed, unless changed by
//             hand meanwhile; a click on the button "Maximize" (setMax) is such a change and ends maxAuto)
//     min     the window is minimized to its mini head (todo B680.1; user, 25 November 2026: "Beweiskarte muss sich minimieren,
//             Mini-Kopf muss an der aktuellen Stelle stehen bleiben, sichtbar die ersten beiden Zeilen (Theorem, Proof,
//             Statusbox), die typischen Windows-Fenstersymbole minimiert, custom size, maximized"); it lies over max: a
//             minimized window keeps max and comes back maximized or at its custom size, as in Windows. Address mini=1, mini=auto (min= is the threshold of the edges, panel Display)
//     minAuto min was set by "On the map" (setMin with auto, todo B680.1: "On the map" minimizes the window so that the map
//             shows the proof graph), not by hand: the end of "On the map" restores the window (endAutoMin); a click on one of
//             the symbols of the window (setMin, setMax by hand) ends minAuto
//     steps   the column of the steps right of the graph (todo B559.29; user, 24 November 2026: "sollte in der Beweiskarte in
//             rechter Spalte stehen zum Scrollen und synchronisieren mit dem Baum (anstelle der Annotationen?)"): null the
//             default (shown when the body of the window is wide, area-tree-view.js), true shown and false hidden by hand
//             (address steps=1, steps=0); kept by setRoot, backRoot, setRec, toggle, open of the same window and showTree
//     step    the number of the step highlighted (todo B509.12.9, B559.17 rule 4: a click on the number on the card or on an
//             entry of the column of the steps, todo B559.29; address
//             step=<n>) or null; emptied by setRoot, backRoot, setRec, open of another proof, showTree and openGrid
//     below   the key of the model whose sub-tree is highlighted (todo B559.31; user, 24 November 2026: "Per Rechtsklick oder so
//             soll der gesamte Teilunterbaum eines Beweisschrittes hervorgehoben werden!!"): the node and everything it
//             depends on in the picture (PROOF_TREE.below), the rest dimmed; a right click on a node or an entry of the column,
//             the button ↧ of an entry; address below=<short key>; emptied like step, and by Escape or a click on empty space
//     compare the comparison window beside the tree is open (todo B647.4, E7; address compare=1): setRec keeps it (the same
//             proof), setRoot, backRoot, showTree and openGrid end it, close ends both windows
//     view    "tree" (one proof graph) or "grid" (the grid of trees: the reconstructions or the proofs side by side,
//             its entries in the state of AREA_MULTI)
//     root    the theorem at the root of the graph, "<folder>:<id>" (null in the grid)
//     proof   the index of its proof; rec its reconstruction ("A", "B", "BP", "Bp", "Ap") or null (the default,
//             PROOF_VARIANTS.bestGraph)
//     open, closed  the keys of the model (PROOF_TREE_RECON.build) unfolded and folded beyond the initial state, sorted (todo
//             B559.7, T2: the initial state is not stored but computed from the reconstruction)
//     back    the roots before ({ root, proof, rec, open, closed }), for the button "‹" (question F4 A of the plan)
//     card    the key of the card ("t|<prefix>:<id>") from which the window was opened: the window closes when the card shows
//             anything else (question F3 B)
//     grid    the grid of trees stands behind the tree: "‹" leads back to it (question F6 A)
//     node    the key of the model of the node held by a click (todo B699.9, finding 3): the node, its incoming and outgoing
//             lines (also those of its copies) and its neighbours highlighted, as a step held (PROOF_TREE.markNode); address
//             hold=<short key> (node= is the selection of the map); emptied like below; setNode ends step and setStep ends node
//   Transitions: open, close, setLevel, toggleSection, openSection, resolveCore, setCompare, setSteps, setMax, setMin, endAutoMin, setStep, setNode, setBelow, setRoot, backRoot, setRec, toggle, openGrid,
//     showGrid, showTree, gridGone, cardChanged, withRec (todo B559.7, task 5; the buttons of the levels and their transitions
//     are removed, todo B559.24, user, 23 November 2026: "Die Expand/collapse knöpfe alle raus").
//   Address (question F8 A): hashParts(pw, refOf) and fromAddress(q, deps); same(a, b) compares two states.
// window.AREA_PROOF_WINDOW_RULES; module.exports for the tests (tests/test-proof-window.js).
(function () {
  "use strict";
  const RECS = ["A", "B", "BP", "Bp", "Ap"];
  const recOf = (r) => (RECS.includes(r) ? r : null);
  const keys = (xs) => [...new Set((xs || []).filter((k) => typeof k === "string" && k))].sort();
  const tree = (o) => ({ view: "tree", root: o.root, proof: Number.isInteger(o.proof) && o.proof > 0 ? o.proof : 0, rec: recOf(o.rec), open: keys(o.open), closed: keys(o.closed), back: (o.back || []).slice(), card: o.card || null, grid: !!o.grid, compare: !!o.compare, steps: stepsOf(o.steps), step: Number.isInteger(o.step) && o.step >= 1 ? o.step : null, below: typeof o.below === "string" && o.below ? o.below : null, ...(o.below && o.following ? { following: true } : {}), node: typeof o.node === "string" && o.node ? o.node : null, max: !!o.max, maxAuto: !!o.max && !!o.maxAuto, min: !!o.min, minAuto: !!o.min && !!o.minAuto, level: LEVELS.includes(o.level) ? o.level : null, sections: keys(o.sections).slice(-1) });
  const LEVELS = ["whole", "sections"], CORE_PART = "*";
  const isTree = (pw) => !!pw && pw.view === "tree";
  const stepsOf = (v) => (v === true || v === false ? v : null);
  // the window of a proof graph: a link "Proof graph" of the card; a second link replaces the content of the window open (plan
  // 3.1, "Ein Fenster"); the grid behind a tree of the same card stays
  function open(pw, o) {
    if (!o || !o.root) return pw || null;
    const sameProof = !!pw && pw.view === "tree" && pw.root === o.root && pw.proof === (o.proof || 0);
    return tree({ root: o.root, proof: o.proof, rec: o.rec, open: o.open, closed: o.closed, compare: o.compare, card: o.card, grid: !!(pw && pw.grid && pw.card === (o.card || null)),
      level: o.level != null ? o.level : sameProof ? pw.level : null, sections: o.sections != null ? o.sections : sameProof ? pw.sections : [],
      steps: o.steps != null ? o.steps : pw ? stepsOf(pw.steps) : null, step: o.step != null ? o.step : sameProof ? pw.step : null, below: o.below != null ? o.below : sameProof ? pw.below : null, following: o.following != null ? o.following : sameProof && pw.following, node: o.node != null ? o.node : sameProof ? pw.node : null,
      max: o.max != null ? o.max : !!(pw && pw.max), maxAuto: o.max != null ? !!o.maxAuto : !!(pw && pw.maxAuto),
      // a link of another proof shows its graph: the mini head opens again (todo B680.1)
      min: o.min != null ? o.min : sameProof && pw.min, minAuto: o.min != null ? !!o.minAuto : sameProof && pw.minAuto });
  }
  const close = () => null;
  // the level of the picture (the button "Whole graph", todo B699.4): "whole" or "sections"; the open sections stay (the way back
  // shows the same picture); the sub-tree highlighted ends (it belongs to the picture)
  function setLevel(pw, level) {
    if (!isTree(pw) || !LEVELS.includes(level)) return pw;
    return pw.level === level ? pw : tree(Object.assign({}, pw, { level, below: null, node: null }));
  }
  // a click on the box of a section or on the head of its group in the column (todo B699.16, decision 6 of the handover): the
  // section opens in its own window, or that window closes when it shows this section; the level becomes "sections". One
  // window of a section at a time (decision of the coordinator, 30 November 2026): opening another section shows it there.
  function toggleSection(pw, title) {
    if (!isTree(pw) || typeof title !== "string" || !title) return pw;
    const sections = pw.sections.includes(title) ? [] : [title];
    return tree(Object.assign({}, pw, { level: "sections", sections, below: null, node: null }));
  }
  // a head of another section in the column of the window of a section: that section opens in the window (level "sections")
  function openSection(pw, title) {
    if (!isTree(pw) || typeof title !== "string" || !title) return pw;
    if (pw.level === "sections" && pw.sections.length === 1 && pw.sections[0] === title) return pw;
    return tree(Object.assign({}, pw, { level: "sections", sections: [title], below: null, node: null }));
  }
  // CORE_PART replaced by the section k of the core step, or dropped (k null), by the window once it knows the model
  function resolveCore(pw, k) {
    if (!isTree(pw) || !pw.sections.includes(CORE_PART)) return pw;
    const rest = pw.sections.filter((x) => x !== CORE_PART);
    return tree(Object.assign({}, pw, { sections: k ? [k] : rest.slice(-1) }));
  }
  // the button "Steps" (todo B559.29): the column of the steps shown or hidden by hand (on: what the column shall be; the
  // caller knows whether the default shows it). Switching it on in a narrow window (narrow: the body is too small for the
  // column by default) maximizes the window (maxAuto); switching it off restores the size only when that maximizing is still in
  // force (todo B559.23; graphs/CLAUDE.md, Grundsatzentscheidungen: undoing an action restores the settings it changed)
  function setSteps(pw, on, narrow) {
    if (!isTree(pw) || pw.steps === !!on) return pw;
    const m = on ? (pw.max || !narrow ? { max: pw.max, maxAuto: pw.maxAuto } : { max: true, maxAuto: true }) : pw.maxAuto ? { max: false, maxAuto: false } : { max: pw.max, maxAuto: false };
    return tree(Object.assign({}, pw, { steps: !!on }, m));
  }
  // the button "Maximize" of the window (todo B559.23): maximized or at its size before; a change by hand, so maxAuto ends.
  // Also in the grid.
  // A minimized window is restored by it as well (todo B680.1: the symbols of a window as in Windows).
  function setMax(pw, on) {
    if (!pw || (!!on === !!pw.max && !pw.min)) return pw;
    const m = { max: !!on, maxAuto: false, min: false, minAuto: false };
    return pw.view === "tree" ? tree(Object.assign({}, pw, m)) : Object.assign({}, pw, m);
  }
  // the window minimized to its mini head or restored (todo B680.1): auto true when "On the map" minimizes it (minAuto), else a
  // change by hand (the symbols ▁ and ❐ of the head); max stays, so a restored window is again maximized or at its custom size
  function setMin(pw, on, auto) {
    if (!pw || !!on === !!pw.min) return pw;
    const m = { min: !!on, minAuto: !!on && !!auto };
    return pw.view === "tree" ? tree(Object.assign({}, pw, m)) : Object.assign({}, pw, m);
  }
  // the end of "On the map" (todo B680.1; graphs/CLAUDE.md, Grundsatzentscheidungen: undoing an action restores the settings it
  // changed, unless changed by hand meanwhile): a window minimized by it is restored, one minimized or restored by hand stays
  const endAutoMin = (pw) => (pw && pw.min && pw.minAuto ? setMin(pw, false) : pw);
  // a click on the number of a step on the card (todo B509.12.9, B559.17 rule 4): that step highlighted; the same number again
  // ends the highlight
  function setStep(pw, n) {
    if (!isTree(pw)) return pw;
    const next = Number.isInteger(n) && n >= 1 && n !== pw.step ? n : null;
    return next === pw.step ? pw : tree(Object.assign({}, pw, { step: next }, next ? { node: null } : {}));
  }
  // a click on a node of the graph (todo B699.9, finding 3; user, 25 November 2026: "Zunächst besser: In- und Outgoing Kanten
  // zeigen"): the node held with its incoming and outgoing lines and its neighbours (key: the node of the model, a copy stands
  // for its original); the same key again, or null, ends it; holding a node ends the step held and the reverse (one highlight)
  function setNode(pw, key) {
    if (!isTree(pw)) return pw;
    const next = typeof key === "string" && key && key !== pw.node ? key : null;
    return next === pw.node ? pw : tree(Object.assign({}, pw, { node: next }, next ? { step: null } : {}));
  }
  // the sub-tree of a node highlighted (todo B559.31): key the node (PROOF_TREE.stepTop of the node or entry clicked); the
  // same key again, or null, ends it
  function setBelow(pw, key, following = false) {
    if (!isTree(pw)) return pw;
    const next = typeof key === "string" && key && (key !== pw.below || following !== !!pw.following) ? key : null;
    return next === pw.below && following === !!pw.following ? pw : tree(Object.assign({}, pw, { below: next, following }));
  }
  // the link "Comparison" of the status box opens the comparison window, its × closes it (todo B647.4, E7); nothing in the grid
  function setCompare(pw, on) { return isTree(pw) && !!on !== !!pw.compare ? tree(Object.assign({}, pw, { compare: !!on })) : pw; }
  // a click on another theorem in the window: it becomes the root (standard proof, the default reconstruction), the root before
  // goes into back (F4 A)
  function setRoot(pw, root) {
    if (!isTree(pw) || !root || root === pw.root) return pw;
    return tree(Object.assign({}, pw, { root, proof: 0, rec: null, open: [], closed: [], compare: false, step: null, below: null, node: null, level: null, sections: [], back: pw.back.concat([{ root: pw.root, proof: pw.proof, rec: pw.rec, open: pw.open.slice(), closed: pw.closed.slice() }]) }));
  }
  // the button "‹": the root before; without one, from a tree of the grid, the grid
  function backRoot(pw) {
    if (!isTree(pw)) return pw;
    if (pw.back.length) { const b = pw.back[pw.back.length - 1]; return tree(Object.assign({}, pw, b, { back: pw.back.slice(0, -1), compare: false, step: null, below: null, node: null, level: null, sections: [] })); }
    return pw.grid ? showGrid(pw) : pw;
  }
  const canBack = (pw) => isTree(pw) && (pw.back.length > 0 || pw.grid);
  function setRec(pw, rec) {
    if (!isTree(pw) || recOf(rec) === pw.rec) return pw;
    return tree(Object.assign({}, pw, { rec, open: [], closed: [], step: null, below: null, node: null, level: null, sections: [] }));
  }
  // the keys unfolded or folded (todo B559.7): unfolding takes a key out of closed, else puts it into open; folding takes it out
  // of open, else puts it into closed (a key of the initial state)
  const unfoldKeys = (pw, ks) => { const c = new Set(pw.closed), o = new Set(pw.open); ks.forEach((k) => { if (c.has(k)) c.delete(k); else o.add(k); }); return tree(Object.assign({}, pw, { open: [...o], closed: [...c] })); };
  const foldKeys = (pw, ks) => { const c = new Set(pw.closed), o = new Set(pw.open); ks.forEach((k) => { if (o.has(k)) o.delete(k); else c.add(k); }); return tree(Object.assign({}, pw, { open: [...o], closed: [...c] })); };
  const changed = (pw, next) => (same(pw, next) ? pw : next);
  // a click on a node: on unfolds it, else it folds
  function toggle(pw, key, on) {
    if (!isTree(pw) || typeof key !== "string" || !key) return pw;
    return changed(pw, on ? unfoldKeys(pw, [key]) : foldKeys(pw, [key]));
  }
  // the grid of trees opened from the card card (MULTI with the list "recons" or "proofs")
  // the grid keeps a maximizing by hand; one by the column of the steps ends (todo B559.23, B559.29)
  const openGrid = (pw, o) => ({ view: "grid", root: null, proof: 0, rec: null, open: [], closed: [], back: [], card: (o && o.card) || (pw && pw.card) || null, grid: true, compare: false, steps: null, step: null, below: null, node: null, max: !!(pw && pw.max && !pw.maxAuto), maxAuto: false, min: false, minAuto: false });
  const showGrid = (pw) => (pw && pw.grid ? openGrid(pw, { card: pw.card }) : pw);
  // a head of a cell of the grid: its tree alone in the same window, "‹" leads back to the grid
  function showTree(pw, cell) {
    if (!pw || !pw.grid || !cell || !cell.root) return pw;
    return tree({ root: cell.root, proof: cell.proof, rec: cell.rec, card: pw.card, grid: true, steps: stepsOf(pw.steps), max: !!pw.max, maxAuto: !!pw.maxAuto, min: !!pw.min, minAuto: !!pw.minAuto });
  }
  // the grid ended (MULTI closed or fewer than two entries): the grid closes the window, a tree of it stays without the way back
  function gridGone(pw) {
    if (!pw || !pw.grid) return pw;
    return pw.view === "grid" ? null : tree(Object.assign({}, pw, { grid: false }));
  }
  // the card shows another target (F3 B): the window closes unless the card still shows the theorem it was opened from
  function cardChanged(pw, target) {
    if (!pw) return pw;
    return target && target.kind === "node" && target.key === pw.card ? pw : null;
  }
  // the reconstruction of the tree among those its proof has (recs: their keys): an unknown or missing one gives the default
  // best; without reconstructions null
  function withRec(pw, recs, best) {
    if (!isTree(pw)) return pw;
    const want = (recs || []).includes(pw.rec) ? pw.rec : (recs || []).includes(best) ? best : null;
    return want === pw.rec ? pw : tree(Object.assign({}, pw, { rec: want, open: [], closed: [], step: null, below: null, node: null }));
  }
  const same = (a, b) => JSON.stringify(a || null) === JSON.stringify(b || null);
  // the short form of a key of the model in the address (T3): a theorem "<prefix>:<id>", an intermediate result of the root
  // "int:<j>", of another theorem "<prefix>:<id>#int:<j>"
  const INT = /#int:(\d+)$/;
  function shortKey(k, root, refOf) {
    const m = INT.exec(k);
    if (!m) return refOf(k);
    const t = k.slice(0, m.index);
    return t === root ? "int:" + m[1] : refOf(t) + "#int:" + m[1];
  }
  function longKey(s, root, resolve, home) {
    if (/^\d+$/.test(s)) return root + "#int:" + s;
    let m = /^int:(\d+)$/.exec(s);
    if (m) return root + "#int:" + m[1];
    m = /^(.+)#int:(\d+)$/.exec(s);
    const t = resolve(m ? m[1] : s, home);
    return t ? (m ? t + "#int:" + m[2] : t) : null;
  }
  // any key of the model in the address (below=, todo B559.31): the part before the first "#" as a theorem in short form, the
  // rest ("#int:<j>", "#x:<j>", "#proof:<i>", chained) kept; a key of the root without its theorem ("int:0#proof:0")
  function anyShort(k, root, refOf) {
    const i = k.indexOf("#"), base = i < 0 ? k : k.slice(0, i), rest = i < 0 ? "" : k.slice(i);
    return base === root && rest ? rest.slice(1) : refOf(base) + rest;
  }
  function anyLong(s, root, resolve, home) {
    if (/^(int|x|proof):\d+/.test(s)) return root + "#" + s;
    const i = s.indexOf("#"), t = resolve(i < 0 ? s : s.slice(0, i), home);
    return t ? t + (i < 0 ? "" : s.slice(i)) : null;
  }
  // the parts of the address: theorem= always with its prefix (refOf(key) "<prefix>:<id>"), proofs= only for another than the
  // standard proof ("<prefix>:<id>:<n>", n from 1), rec= always when the graph has a reconstruction, unfold= and fold= (the keys
  // of open and closed in short form) only when not empty; the grid has no parts of its own (multi= of AREA_MULTI)
  const sectionsPart = (ks) => { const s = ks.filter((k) => k !== CORE_PART); return s.length ? ["sections=" + s.map(encodeURIComponent).join("|")] : []; };
  function hashParts(pw, refOf) {
    if (!isTree(pw)) return [];
    const ref = refOf(pw.root), part = (name, ks) => (ks.length ? [name + "=" + ks.map((k) => encodeURIComponent(shortKey(k, pw.root, refOf))).join(",")] : []);
    return ["theorem=" + encodeURIComponent(ref)].concat(pw.proof > 0 ? ["proofs=" + encodeURIComponent(ref + ":" + (pw.proof + 1))] : [], pw.rec ? ["rec=" + pw.rec] : [], part("unfold", pw.open), part("fold", pw.closed), pw.level ? ["graph=" + pw.level] : [], sectionsPart(pw.sections),
      pw.compare ? ["compare=1"] : [], pw.steps !== null && pw.steps !== undefined ? ["steps=" + (pw.steps ? "1" : "0")] : [], pw.step ? ["step=" + pw.step] : [], pw.below ? ["below=" + encodeURIComponent(anyShort(pw.below, pw.root, refOf)), ...(pw.following ? ["following=1"] : [])] : [], pw.node ? ["hold=" + encodeURIComponent(anyShort(pw.node, pw.root, refOf))] : [], pw.max ? ["max=" + (pw.maxAuto ? "auto" : "1")] : [], pw.min ? ["mini=" + (pw.minAuto ? "auto" : "1")] : []);
  }
  // the tree of an address, { root, proof, rec, open, closed } or null. deps.resolve(ref, home) -> "<folder>:<id>" of a theorem or null
  // (a ref without prefix is resolved in the area of focus= of an older address, home; without it null); deps.proofCount(key)
  // the number of its proofs. proofs= lists "<ref>:<n>"; the entry of the root counts, n from 2 to the number of proofs.
  // rec= missing or unknown: null (the default); unfold= and fold=: keys in short form, an older whole number j as "int:<j>",
  // keys that do not resolve dropped; steps=1 and steps=0 the column of the steps by hand, without it the default (ann= of
  // an older address is dropped, todo B559.29); step= a whole number from 1, anything else dropped; below= a key of the model in short form (todo
  // B559.31; a key that is not in the picture draws nothing); max=1 maximized by hand,
  // max=auto by the button "Steps" (todo B559.23); mini=1 minimized by hand, mini=auto by "On the map" (todo B680.1); simp=1 of an older address (the button "Simplify", removed by todo B699.4) is dropped; graph= whole or sections and
  // sections= the open sections (todo B699.4); of an older address graph=parts is read as sections, part=<title> as
  // sections=<title>, graph=steps as sections with its part, without part= the section of the core step (CORE_PART); trans=hide and known= of an older address are dropped
  function fromAddress(q, deps) {
    const ref = q.get("theorem");
    if (!ref) return null;
    const home = q.get("focus") || q.get("zoom") || null, root = deps.resolve(ref, home);
    if (!root) return null;
    let proof = 0;
    String(q.get("proofs") || "").split(",").filter(Boolean).forEach((part) => {
      const i = part.lastIndexOf(":"), n = +part.slice(i + 1);
      if (i > 0 && deps.resolve(part.slice(0, i), home) === root && Number.isInteger(n) && n >= 2 && n <= deps.proofCount(root)) proof = n - 1;
    });
    const g = q.get("graph"), oldSteps = g === "steps", level = g === "parts" || oldSteps ? "sections" : LEVELS.includes(g) ? g : null;
    const named = q.get("sections") != null ? String(q.get("sections")).split("|") : [];
    const old = q.get("part") ? [q.get("part")] : oldSteps ? [CORE_PART] : [];
    const read = (name) => keys(String(q.get(name) || "").split(",").filter(Boolean).map((s) => longKey(s, root, deps.resolve, home)));
    return { root, proof, rec: recOf(q.get("rec")), open: read("unfold"), closed: read("fold"), level, sections: keys(named.concat(old)),
      compare: q.get("compare") === "1", steps: q.get("steps") === "1" ? true : q.get("steps") === "0" ? false : null, step: /^[1-9][0-9]*$/.test(q.get("step") || "") ? +q.get("step") : null, below: q.get("below") ? anyLong(q.get("below"), root, deps.resolve, home) : null, ...(q.get("below") && q.get("following") === "1" ? { following: true } : {}), node: q.get("hold") ? anyLong(q.get("hold"), root, deps.resolve, home) : null, max: q.get("max") === "1" || q.get("max") === "auto", maxAuto: q.get("max") === "auto", min: q.get("mini") === "1" || q.get("mini") === "auto", minAuto: q.get("mini") === "auto" };
  }
  const api = { RECS, LEVELS, CORE_PART, open, close, setLevel, toggleSection, openSection, resolveCore, setCompare, setSteps, setMax, setMin, endAutoMin, setStep, setNode, setBelow, setRoot, backRoot, canBack, setRec, toggle, openGrid, showGrid, showTree, gridGone, cardChanged, withRec, same, hashParts, fromAddress };
  if (typeof window !== "undefined") window.AREA_PROOF_WINDOW_RULES = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
