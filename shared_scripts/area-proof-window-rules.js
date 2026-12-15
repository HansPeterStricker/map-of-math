// The state of the floating window of the proof graph on the page areas.html and its transitions (todo B584; plan
// reports/B584 2026-11-20 Beweisgraph im schwebenden Fenster/plan.md, section 3.1 and step 1; user, 20 November 2026:
// "Beweisgraph in einem schwebenden Fenster über der Weltkarte, das man schließen kann"). Pure, without the DOM (R1):
// every transition returns a new state and changes nothing it is given.
//   State pw: null (no window) or { view, root, proof, rec, open, closed, back, card, compare, steps,
//     step, node, max, maxAuto, min, sections, chosen }
//     sections the part (section of the written proof, the field part of the model, PROOF_TREE_RECON.partition) open in the
//             window instead of the P-Graph, a list of at most two titles (todo B853; user, 1 December 2026: "S-Graph öffnet
//             sich nur durch Doppelklick auf Part-Kasten"): [part] its S-Graph, or for a part split into sections of the second
//             level (field sub of the model; todo B896, user, 4 December 2026: "Alles wie empfohlen") the P-Graph of these
//             sections; [part, section] the S-Graph of that section of the second level. Set by openPart, shortened by one
//             title by closePart and back, emptied by setRoot, backRoot, setRec, withRec to another reconstruction and open of
//             another proof; CORE_PART stands for the part of the core step until the window knows the model (an older address
//             graph=steps without part=; resolveCore); address sections=<part>|<section> (each with encodeURIComponent, since
//             titles hold commas; an older address with one title stays valid)
//     chosen  the path of the part or of the section of the second level (its titles joined by PATH) unfolded in the right
//             column and marked in its P-Graph, or null (todo B853, plan E3; todo B907, B896): a single click on a box or on the
//             entry of a part chooses it, a second click on the same or a click on empty space of the P-Graph ends it
//             (choosePart); openPart chooses its path, closePart the path it leaves; emptied like sections; address
//             chosen=<part>|<section>
//     max     the window covers the whole picture below the toolbar (todo B559.23; user, 23 November 2026: "Maximize Knopf für
//             Beweisgraph-Ansicht (legt sich über den ganzen Bereich unter der Toolbar)"; address max=1, max=auto)
//     maxAuto max was set by switching the column of the steps on in a narrow window (setSteps, todo B559.29), not by hand:
//             switching it off restores the size before
//             (graphs/CLAUDE.md, Grundsatzentscheidungen: undoing an action restores the settings it changed, unless changed by
//             hand meanwhile; a click on the button "Maximize" (setMax) is such a change and ends maxAuto)
//     min     the window is minimized to its mini head (todo B680.1; user, 25 November 2026: "Beweiskarte muss sich minimieren,
//             Mini-Kopf muss an der aktuellen Stelle stehen bleiben, sichtbar die ersten beiden Zeilen (Theorem, Proof,
//             Statusbox), die typischen Windows-Fenstersymbole minimiert, custom size, maximized"); it lies over max: a
//             minimized window keeps max and comes back maximized or at its custom size, as in Windows. Address mini=1; mini=auto of an older
//             address (minimized by the removed button "On the map", todo B977) is read as mini=1 (min= is the threshold of the
//             edges, panel Relations)
//     steps   the column of the steps right of the graph (todo B559.29; user, 24 November 2026: "sollte in der Beweiskarte in
//             rechter Spalte stehen zum Scrollen und synchronisieren mit dem Baum (anstelle der Annotationen?)"): null the
//             default (shown when the body of the window is wide, area-tree-view.js), true shown and false hidden by hand
//             (address steps=1, steps=0); kept by setRoot, backRoot, setRec, toggle and open of the same window
//     step    the number of the step highlighted (todo B509.12.9, B559.17 rule 4: a click on the number on the card or on an
//             entry of the column of the steps, todo B559.29; address
//             step=<n>) or null; emptied by setRoot, backRoot, setRec and open of another proof
//     compare the comparison window beside the tree is open (todo B647.4, E7; address compare=1): setRec keeps it (the same
//             proof), setRoot and backRoot end it, close ends both windows
//     view    always "tree" (one proof graph)
//     root    the theorem at the root of the graph, "<folder>:<id>"
//     proof   the index of its proof; rec its reconstruction ("A", "B", "BP", "Bp", "Ap") or null (the default,
//             PROOF_VARIANTS.bestGraph)
//     open, closed  the keys of the model (PROOF_TREE_RECON.build) unfolded and folded beyond the initial state, sorted (todo
//             B559.7, T2: the initial state is not stored but computed from the reconstruction)
//     back    the roots before ({ root, proof, rec, open, closed }), for the button "‹" (question F4 A of the plan)
//     card    the key of the card ("t|<prefix>:<id>") from which the window was opened: the window closes when the card shows
//             anything else (question F3 B)
//     node    the key of the card held by a click on it or on its entry in the right column (todo B699.9, finding 3; todo
//             B907): the card, its incoming and outgoing lines and its neighbours highlighted (PROOF_CARDS_DRAW.around, a card
//             without a proof only its frame); a second click or a click on empty space ends it; address hold=<short key>
//             (node= is the selection of the map); emptied like step; setNode ends step and setStep ends node
//   Transitions: open, close, openPart, closePart, choosePart, back, resolveCore, setCompare, setSteps, setMax, setMin,
//     setStep, setNode, setRoot, backRoot, setRec, toggle, cardChanged, withRec (todo B559.7, task 5). The highlight of a
//     sub-tree (below=, todo B559.31) is gone (todo B907; user, 4 December 2026: "Go mit Empfehlungen"); below= and following=
//     of an older address are dropped.
//   Address (question F8 A): hashParts(pw, refOf) and fromAddress(q, deps); same(a, b) compares two states.
// window.AREA_PROOF_WINDOW_RULES; module.exports for the tests (tests/test-proof-window.js).
(function () {
  "use strict";
  const RECS = ["A", "B", "BP", "Bp", "Ap"];
  const recOf = (r) => (RECS.includes(r) ? r : null);
  const keys = (xs) => [...new Set((xs || []).filter((k) => typeof k === "string" && k))].sort();
  const tree = (o) => ({ view: "tree", root: o.root, proof: Number.isInteger(o.proof) && o.proof > 0 ? o.proof : 0, rec: recOf(o.rec), open: keys(o.open), closed: keys(o.closed), back: (o.back || []).slice(), card: o.card || null, compare: !!o.compare, steps: stepsOf(o.steps), step: Number.isInteger(o.step) && o.step >= 1 ? o.step : null, node: typeof o.node === "string" && o.node ? o.node : null, max: !!o.max, maxAuto: !!o.max && !!o.maxAuto, min: !!o.min, sections: sectionsOf(o.sections), chosen: titleOf(o.chosen), extended: !!o.extended });
  const CORE_PART = "*";
  // the path of a section (todo B896; PROOF_GRAPH_SECTIONS.pathOf): a part "<title>", a section of the second level
  // "<part>" PATH "<section>"; sections holds its titles, at most two, in this order
  const PATH = "\u0001";
  const sectionsOf = (xs) => (xs || []).filter((k) => typeof k === "string" && k).slice(0, 2);
  const titleOf = (t) => (typeof t === "string" && t && t !== CORE_PART ? t : null);
  const isTree = (pw) => !!pw && pw.view === "tree";
  const stepsOf = (v) => (v === true || v === false ? v : null);
  // the window of a proof graph: a link "Proof graph" of the card; a second link replaces the content of the window open (plan
  // 3.1, "Ein Fenster")
  function open(pw, o) {
    if (!o || !o.root) return pw || null;
    const sameProof = !!pw && pw.view === "tree" && pw.root === o.root && pw.proof === (o.proof || 0);
    return tree({ root: o.root, proof: o.proof, rec: o.rec, open: o.open, closed: o.closed, compare: o.compare, card: o.card,
      sections: o.sections != null ? o.sections : sameProof ? pw.sections : [], chosen: o.chosen !== undefined ? o.chosen : sameProof ? pw.chosen : null,
      steps: o.steps != null ? o.steps : pw ? stepsOf(pw.steps) : null, step: o.step != null ? o.step : sameProof ? pw.step : null, node: o.node != null ? o.node : sameProof ? pw.node : null,
      max: o.max != null ? o.max : !!(pw && pw.max), maxAuto: o.max != null ? !!o.maxAuto : !!(pw && pw.maxAuto),
      // a link of another proof shows its graph: the mini head opens again (todo B680.1)
      min: o.min != null ? o.min : sameProof && pw.min,
      // the switch "Extended cards" (todo B1316): kept by the same window, compact for another proof (todo B900)
      extended: o.extended != null ? o.extended : sameProof && !!pw.extended });
  }
  const close = () => null;
  // a double click on the box of a part (todo B853; user, 1 December 2026: "S-Graph öffnet sich nur durch Doppelklick auf
  // Part-Kasten"): its S-Graph in the same window instead of the P-Graph, the part chosen; the highlights of the picture end
  // A path with a section of the second level (todo B896) opens that section within its part
  function openPart(pw, title) {
    if (!isTree(pw) || !titleOf(title)) return pw;
    if (pw.sections.join(PATH) === title && pw.chosen === title) return pw;
    return tree(Object.assign({}, pw, { sections: title.split(PATH), chosen: title, node: null, step: null }));
  }
  // "‹" (plan E1; no Escape, user, 1 December 2026): one level back (todo B896), from the S-Graph of a section of the second
  // level to the P-Graph of its part, from there or from the S-Graph of a part to the P-Graph; the section left stays chosen
  function closePart(pw) {
    if (!isTree(pw) || !pw.sections.length) return pw;
    return tree(Object.assign({}, pw, { sections: pw.sections.slice(0, -1), chosen: pw.sections.includes(CORE_PART) ? pw.chosen : pw.sections.join(PATH), node: null, step: null }));
  }
  // a single click on a box of the P-Graph or on the entry of a part in the right column (plan E3): that part unfolded and
  // marked; the same part again folds it (a section of the second level: its part stays chosen, todo B896); the S-Graph stays
  function choosePart(pw, title) {
    if (!isTree(pw) || !titleOf(title)) return pw;
    return tree(Object.assign({}, pw, { chosen: pw.chosen !== title ? title : title.includes(PATH) ? title.split(PATH)[0] : null }));
  }
  // CORE_PART replaced by the section k of the core step, or dropped (k null), by the window once it knows the model
  function resolveCore(pw, k) {
    if (!isTree(pw) || !pw.sections.includes(CORE_PART)) return pw;
    const rest = pw.sections.filter((x) => x !== CORE_PART);
    const sections = k ? [k] : rest.slice(-1);
    return tree(Object.assign({}, pw, { sections, chosen: sections.length ? sections[0] : pw.chosen }));
  }
  // the button "Steps" (todo B559.29): the column of the steps shown or hidden by hand (on: what the column shall be; the
  // caller knows whether the default shows it). Switching it on in a narrow window (narrow: the body is too small for the
  // column by default) maximizes the window (maxAuto); switching it off restores the size only when that maximizing is still in
  // force (todo B559.23; graphs/CLAUDE.md, Grundsatzentscheidungen: undoing an action restores the settings it changed)
  // the switch "Extended cards" of the bar (todo B1316; user, 15 December 2026: "Back soll sich merken, ob Proof graph
  // extended"): part of the state and of the address (extended=1), so "↶ Back" restores it
  function setExtended(pw, on) {
    if (!isTree(pw) || !!pw.extended === !!on) return pw;
    return tree(Object.assign({}, pw, { extended: !!on }));
  }
  function setSteps(pw, on, narrow) {
    if (!isTree(pw) || pw.steps === !!on) return pw;
    const m = on ? (pw.max || !narrow ? { max: pw.max, maxAuto: pw.maxAuto } : { max: true, maxAuto: true }) : pw.maxAuto ? { max: false, maxAuto: false } : { max: pw.max, maxAuto: false };
    return tree(Object.assign({}, pw, { steps: !!on }, m));
  }
  // the button "Maximize" of the window (todo B559.23): maximized or at its size before; a change by hand, so maxAuto ends.
  // A minimized window is restored by it as well (todo B680.1: the symbols of a window as in Windows).
  function setMax(pw, on) {
    if (!isTree(pw) || (!!on === !!pw.max && !pw.min)) return pw;
    return tree(Object.assign({}, pw, { max: !!on, maxAuto: false, min: false }));
  }
  // the window minimized to its mini head or restored by hand (todo B680.1; the symbols ▁ and ❐ of the head); max stays, so a
  // restored window is again maximized or at its custom size
  function setMin(pw, on) {
    if (!isTree(pw) || !!on === !!pw.min) return pw;
    return tree(Object.assign({}, pw, { min: !!on }));
  }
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
  // the link "Comparison" of the status box opens the comparison window, its × closes it (todo B647.4, E7)
  function setCompare(pw, on) { return isTree(pw) && !!on !== !!pw.compare ? tree(Object.assign({}, pw, { compare: !!on })) : pw; }
  // a click on another theorem in the window: it becomes the root (standard proof, the default reconstruction), the root before
  // goes into back (F4 A)
  function setRoot(pw, root) {
    if (!isTree(pw) || !root || root === pw.root) return pw;
    return tree(Object.assign({}, pw, { root, proof: 0, rec: null, open: [], closed: [], compare: false, step: null, node: null, sections: [], chosen: null, back: pw.back.concat([{ root: pw.root, proof: pw.proof, rec: pw.rec, open: pw.open.slice(), closed: pw.closed.slice() }]) }));
  }
  // the button "‹": the root before
  function backRoot(pw) {
    if (!isTree(pw) || !pw.back.length) return pw;
    const b = pw.back[pw.back.length - 1];
    return tree(Object.assign({}, pw, b, { back: pw.back.slice(0, -1), compare: false, step: null, node: null, sections: [], chosen: null }));
  }
  // the button "‹" (plan E1): an open S-Graph closes first, then the root before
  const back = (pw) => (isTree(pw) && pw.sections.length ? closePart(pw) : backRoot(pw));
  const canBack = (pw) => isTree(pw) && (pw.back.length > 0 || pw.sections.length > 0);
  function setRec(pw, rec) {
    if (!isTree(pw) || recOf(rec) === pw.rec) return pw;
    return tree(Object.assign({}, pw, { rec, open: [], closed: [], step: null, node: null, sections: [], chosen: null }));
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
  // the card shows another target (F3 B): the window closes unless the card still shows the theorem it was opened from, as its
  // active tab or as another of its tabs (tabs; todo B1315: "Show info card" of a name in the window adds a tab, user,
  // 15 December 2026: "Show info card darf beweisgraph nicht schließen!")
  function cardChanged(pw, target, tabs) {
    if (!pw) return pw;
    const has = (t) => !!t && t.kind === "node" && t.key === pw.card;
    return has(target) || (tabs || []).some(has) ? pw : null;
  }
  // the reconstruction of the tree among those its proof has (recs: their keys): an unknown or missing one gives the default
  // best; without reconstructions null
  function withRec(pw, recs, best) {
    if (!isTree(pw)) return pw;
    const want = (recs || []).includes(pw.rec) ? pw.rec : (recs || []).includes(best) ? best : null;
    return want === pw.rec ? pw : tree(Object.assign({}, pw, { rec: want, open: [], closed: [], step: null, node: null, sections: [], chosen: null }));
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
  // any key of the model in the address (hold=): the part before the first "#" as a theorem in short form, the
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
  // of open and closed in short form) only when not empty
  const sectionsPart = (pw) => { const s = pw.sections.filter((k) => k !== CORE_PART), c = pw.chosen ? pw.chosen.split(PATH) : []; return (s.length ? ["sections=" + s.map(encodeURIComponent).join("|")] : []).concat(c.length ? ["chosen=" + c.map(encodeURIComponent).join("|")] : []); };
  function hashParts(pw, refOf) {
    if (!isTree(pw)) return [];
    const ref = refOf(pw.root), part = (name, ks) => (ks.length ? [name + "=" + ks.map((k) => encodeURIComponent(shortKey(k, pw.root, refOf))).join(",")] : []);
    return ["theorem=" + encodeURIComponent(ref)].concat(pw.proof > 0 ? ["proofs=" + encodeURIComponent(ref + ":" + (pw.proof + 1))] : [], pw.rec ? ["rec=" + pw.rec] : [], part("unfold", pw.open), part("fold", pw.closed), sectionsPart(pw),
      pw.compare ? ["compare=1"] : [], pw.steps !== null && pw.steps !== undefined ? ["steps=" + (pw.steps ? "1" : "0")] : [], pw.step ? ["step=" + pw.step] : [], pw.node ? ["hold=" + encodeURIComponent(anyShort(pw.node, pw.root, refOf))] : [], pw.max ? ["max=" + (pw.maxAuto ? "auto" : "1")] : [], pw.min ? ["mini=1"] : [], pw.extended ? ["extended=1"] : []);
  }
  // the tree of an address, { root, proof, rec, open, closed } or null. deps.resolve(ref, home) -> "<folder>:<id>" of a theorem or null
  // (a ref without prefix is resolved in the area of focus= of an older address, home; without it null); deps.proofCount(key)
  // the number of its proofs. proofs= lists "<ref>:<n>"; the entry of the root counts, n from 2 to the number of proofs.
  // rec= missing or unknown: null (the default); unfold= and fold=: keys in short form, an older whole number j as "int:<j>",
  // keys that do not resolve dropped; steps=1 and steps=0 the column of the steps by hand, without it the default (ann= of
  // an older address is dropped, todo B559.29); step= a whole number from 1, anything else dropped; hold= a key of the model in short form (a
  // key that is not in the picture draws nothing); below= and following= of an older address are dropped (todo B907); max=1 maximized by hand,
  // max=auto by the button "Steps" (todo B559.23); mini=1 minimized by hand, mini=auto of an older address as mini=1 (todo B977); simp=1 of an older address (the button "Simplify", removed by todo B699.4) is dropped;
  // sections= the part whose S-Graph is open, chosen= the part chosen, without chosen= the part of sections= (todo B853, plan
  // E12); of an older address graph= (whole, sections, parts) is dropped, part=<title> read as sections=<title>, graph=steps
  // without part= as the part of the core step (CORE_PART); trans=hide and known= of an older address are dropped.
  // An older address without theorem= that showed several proofs or reconstructions side by side opens the first of them alone
  // (todo B807; oldMulti)
  function fromAddress(q, deps) {
    const ref = q.get("theorem"), home = q.get("focus") || q.get("zoom") || null;
    if (!ref) return oldMulti(q, deps, home);
    const root = deps.resolve(ref, home);
    if (!root) return null;
    let proof = 0;
    String(q.get("proofs") || "").split(",").filter(Boolean).forEach((part) => {
      const i = part.lastIndexOf(":"), n = +part.slice(i + 1);
      if (i > 0 && deps.resolve(part.slice(0, i), home) === root && Number.isInteger(n) && n >= 2 && n <= deps.proofCount(root)) proof = n - 1;
    });
    const named = q.get("sections") ? String(q.get("sections")).split("|").filter(Boolean).slice(0, 2) : [];
    const old = q.get("part") ? [q.get("part")] : q.get("graph") === "steps" ? [CORE_PART] : [];
    const sections = named.length ? named : old;
    const chosenOf = (v) => titleOf(String(v || "").split("|").filter(Boolean).join(PATH));
    const read = (name) => keys(String(q.get(name) || "").split(",").filter(Boolean).map((s) => longKey(s, root, deps.resolve, home)));
    return { root, proof, rec: recOf(q.get("rec")), open: read("unfold"), closed: read("fold"), sections, chosen: chosenOf(q.get("chosen")) || titleOf(sections.join(PATH)),
      extended: q.get("extended") === "1", compare: q.get("compare") === "1", steps: q.get("steps") === "1" ? true : q.get("steps") === "0" ? false : null, step: /^[1-9][0-9]*$/.test(q.get("step") || "") ? +q.get("step") : null, node: q.get("hold") ? anyLong(q.get("hold"), root, deps.resolve, home) : null, max: q.get("max") === "1" || q.get("max") === "auto", maxAuto: q.get("max") === "auto", min: q.get("mini") === "1" || q.get("mini") === "auto" };
  }
  // multi=proofs~<prefix>:<id>~<k1>,<k2>: the first proof named (its id ends in "/<k>"); multi=recons~<prefix>:<proof
  // id>~<r1>,<r2>: that proof with the first reconstruction named. deps.proofIds(root): the ids of the proofs of the theorem
  // (without it, or for any other value, null)
  function oldMulti(q, deps, home) {
    const parts = String(q.get("multi") || "").split("~");
    if (parts.length !== 3 || (parts[0] !== "proofs" && parts[0] !== "recons") || !deps.proofIds) return null;
    const names = parts[2].split(",").filter(Boolean);
    let root, proof = 0, rec = null;
    if (parts[0] === "proofs") {
      root = deps.resolve(parts[1], home);
      const ids = root ? deps.proofIds(root) : [], j = names.map((k) => ids.findIndex((id) => id.slice(id.indexOf("/") + 1) === k)).find((i) => i >= 0);
      proof = j || 0;
    } else {
      const m = /^([a-z]+):([^/]+)\/(.+)$/.exec(parts[1]);
      root = m ? deps.resolve(m[1] + ":" + m[2], home) : null;
      const j = root ? deps.proofIds(root).indexOf(m[2] + "/" + m[3]) : -1;
      proof = j > 0 ? j : 0;
      rec = names.map(recOf).find(Boolean) || null;
    }
    if (!root) return null;
    return { root, proof, rec, open: [], closed: [], sections: [], chosen: null, compare: false, steps: null, step: null, node: null, max: false, maxAuto: false, min: false };
  }
  const api = { RECS, CORE_PART, setExtended, open, close, openPart, closePart, choosePart, back, resolveCore, setCompare, setSteps, setMax, setMin, setStep, setNode, setRoot, backRoot, canBack, setRec, toggle, cardChanged, withRec, same, hashParts, fromAddress };
  if (typeof window !== "undefined") window.AREA_PROOF_WINDOW_RULES = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
