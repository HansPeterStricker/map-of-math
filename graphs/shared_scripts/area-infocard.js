// Card of the selected object ("Infokarte") of graphs/areas.html (todo B150, 9 November 2026: taken out of area-zoom.js; click
// rule, todos B189, B192, B193, B197, 11 November 2026: a card for every kind, links that act as nodes, the trail).
// The element .infokarte, its contents (renderCard per kind: theorem, concept, method, area, subarea, group, analogy), opening and
// closing, its links and their events; formulas with KaTeX (fitFormulas), centred, and the names of the proof methods
// (methodName). The general helpers lookup, keyOf, keyOfInside, classTitle and classFills stay in their modules.
//
// State: CARD (the card shown: { target, key, dir, proof, trail, open } or null; key is the key of a node, else null; trail the
// targets of the last cards visited from this card, at most TRAIL_MAX, the oldest first; open the folded sections the reader
// opened or closed, key of the section → true | false, changed only by setSectionOpen; todo B255). Other modules read it through card()
// and cardTarget() and change it through openTarget, openCard, closeCard and setCard.
//
// The click rule in the card (matrix of reports/B189 B192 B193 2026-11-11 Klickregel/matrix-infokarte.html; point 14 of the
// decisions; todo B419, 16 November 2026, decision E6 of reports/B418 2026-11-16 Alle Kanten der Auswahl/plan.md): a link to a
// node, an area, a subarea or a group acts as a double click on its object, as a hit of the search does (reveal of the root,
// revealTarget of area-zoom.js): the object is selected, its card opens, the card before goes into the trail, and the view
// goes to it (its goal fills the free picture, the focus on its area), also when it is in view already. Right click: the
// context menu of its object (todo B487); a double click does nothing more; mouse over: the tooltip of the map at once, after a
// pause the preview of its connections, also while something is selected, without moving the view. The name of a proof only
// unfolds and folds it (todo B584; user, 20 November 2026: "Klick auf Proof-Name in Info-Karte klappt nur auf und öffnet noch
// nicht Beweisgraph"); the link "Proof graph" of a reconstruction opens the window of the proof graph (area-tree-view.js); a
// proof under "Used in proofs" of a concept or method selects its theorem, whose card shows the proof unfolded (F7 A). A name
// of the trail returns to that card and moves the view to its object (todo B278). Every change of the target of the card is
// told to the window of the proof graph at one place (put, F3 B).
//
// Interface (todo B164, plan reports/2026-11-10 B164 Umbau area-zoom/plan.md, task 18): window.AREA_INFOCARD.create(deps),
// called from area-zoom.js at the place where its code stood before (the order of the listeners and of the elements stays).
// deps is a plain object without getters:
//   svg, api, Z, INTER, MN, G                      objects of fixed identity of the root
//   util, model, geometry, nodes, view, inner      the api of the modules created before (area-util.js … area-interior.js)
//   reveal, selected, returnTo, hoverEnter, hoverLeave, dismissCard, showProof, menu (area-context-menu.js, todo B487), areaOfNode
//                                                  callbacks into the root (reveal: revealTarget of area-zoom.js) and area-select.js
//   openGraph(tkey, j, rec), closeGraph(), cardChanged(target), shownRec(tkey, j), stepsOf(tkey, j), previewUses(tkey, j, key)
//                                                  the window of the proof graph (area-tree-view.js, todo B584)
//   classesOf, classTipOf                          the subareas of an area and their tooltip (root)
//   select                                         a row of a dictionary chosen (area-select.js, todo B486)
// The card of a statement (todo B607.5, plan reports/B607 2026-11-22 Infokarte eines Satzes/plan.md, after sketch 4): the head,
// "Statement" (with "► Concepts"), "Written proofs" (every proof without formalOnly; a conjecture "Proof" with its state),
// "Formalized proofs", "Used in proofs of", the relations without numbers, "References" and "See also"; no
// number in brackets. The block of a proof is written by area-infocard-proof.js, the entries of "References", "See also" and
// "► Reference" by area-infocard-sources.js, those of "Formalized proofs" and "► Formalization" by area-infocard-formal.js, every
// entry by area-infocard-refs.js. The cards of concepts, methods and theories end in the same way with
// "References" and "See also", made by the same function (sourceSections; todo B607.6).
// returns: openTarget, openCard, closeCard, renderCard, element (the element .infokarte), methodName, card, cardTarget, setCard
(function () {
  "use strict";
  const TRAIL_MAX = 5, TOP = 8;

  // ---- credits: the lines of the persons under the head of the card (todo B205, user, 11 November 2026: "Stated by ...\nProved
  // by ... (year)", "Definition Defined by …, Method Invented by …", a year only when the data have one, "Folklore" only when the
  // data say so). Since todo B360.7 read from the fields people, statedBy and folklore through PERSON_ROLES.creditLines (labels
  // and order there): the full names of the register, "Stated by" with the year stated, the other line with the year of the
  // entity, written by DATING.format. Returns [{ label, text }], text possibly empty. type: "theorem" (also conjectures and
  // axioms), "concept", "method", "theory" (also programs).
  function credits(e, type) {
    const PR = window.PERSON_ROLES;
    return PR ? PR.creditLines(e, type, { format: window.DATING ? window.DATING.format : undefined }) : [];
  }
  // the parts of a list at the top level (not inside brackets), separated by "," or ";"
  function topParts(s) {
    const out = [];
    let depth = 0, start = 0;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (ch === "(") depth++; else if (ch === ")") depth--;
      else if (!depth && (ch === "," || ch === ";")) { out.push(s.slice(start, i).trim()); start = i + 1; }
    }
    out.push(s.slice(start).trim());
    return out.filter(Boolean);
  }
  // independent authors each with a year in brackets: in chronological order, separated by commas; anything else unchanged
  function chronological(s) {
    // the first year in the brackets at the end of a part
    const parts = topParts(s), yearOf = (p) => { const b = /\(([^()]*)\)\s*$/.exec(p), y = b && /\b(\d{4})\b/.exec(b[1]); return y ? +y[1] : null; };
    if (parts.length < 2 || !parts.every((p) => yearOf(p) != null)) return s;
    return parts.map((p, i) => [p, yearOf(p), i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map((x) => x[0]).join(", ");
  }
  const withYear = (text, year) => (year && !/\b\d{4}\b/.test(text) ? `${text} (${year})` : text);
  // the line "By <who> (<year>)" of an analogy, whose who stays free text (graphs/DATENMODELL.md 2.10): independent authors with a year
  // each in chronological order
  function textCredits(who, year) {
    who = String(who || "").trim();
    return who ? [{ label: "By", text: withYear(chronological(who), year) }] : [];
  }

  // ---- create: the card of the selected object
  function create(deps, { additional = false } = {}) {
    const { svg, api, Z, MN, G, util, model, geometry, nodes } = (window.AREA_DEPS || ((d) => d))(deps, "area-infocard.js");
    const { esc, richHtml, cap, starsHtml, num } = util;
    const { lookup, lookupAny, kindOfKey, keyOf, KIND_SHORT, methodIndex, proofsUsing, isMethodKey } = model;
    const { unitOf } = geometry;
    const { classTitle, entityTipCls } = nodes;
    // callbacks into the modules created after the card (area-select.js, area-tree-view.js, area-explore.js) and the root
    const { reveal, selected, returnTo, hoverEnter, hoverLeave, dismissCard, showProof, menu, areaOfNode, classesOf, classTipOf, select } = (window.AREA_DEPS || ((d) => d))(deps, "area-infocard.js");
    let CARD = null, additionalCard = null;
    const card = document.createElement("aside");
    card.className = "infokarte schwebe-karte" + (additional ? " ik-zusatz" : "");
    if (additional) card.setAttribute("aria-label", "Additional info card");
    card.hidden = true;
    svg.parentNode.appendChild(card);
    let METHODS = null;
    const methodName = (id) => {
      if (!METHODS) { METHODS = new Map(); Object.keys(window).filter((k) => /_METHODS$/.test(k)).forEach((k) => ((window[k] && window[k].methods) || []).forEach((m) => METHODS.set(m.id, m))); }
      const raw = window.AREA_DATA.hasPrefix(id) ? id.split(":").pop() : id, m = METHODS.get(raw);
      return m ? m.name : raw;
    };
    // Formulas without horizontal scrolling (user, 7 November 2026): split at the separators between parts, one part per line,
    // each part centred (B151, user, 11 November 2026: "Formeln zentrieren"); a part still too wide is set smaller, down to 75 %
    const formulaParts = (f) => {
      if (/\\begin\{/.test(f)) return [f];
      const parts = [];
      let depth = 0, start = 0;
      for (let i = 0; i < f.length; i++) {
        const ch = f[i];
        if (ch === "\\" && (f[i + 1] === "{" || f[i + 1] === "}")) { i++; continue; }
        if (ch === "{") depth++; else if (ch === "}") depth--;
        if (depth) continue;
        const m = /^(,\s*\\q?quad(?![a-zA-Z])|\\q?quad(?![a-zA-Z])|,\s*\\;|,\s*\\ \s*\\ |\\text\{\s*(and|or)\s*\})\s*/.exec(f.slice(i));
        if (m) { parts.push(f.slice(start, i)); i += m[0].length - 1; start = i + 1; }
      }
      parts.push(f.slice(start));
      return parts.map((x) => x.trim()).filter(Boolean);
    };
    // A theorem with a claimed proof (todo B371.7; the rule only in formal-ai.js, FORMAL_AI.summary): one line above the
    // statement, disputed, an AI proof unconfirmed or not yet accepted, with the source of the first proof that is not withdrawn
    const claimHtml = (e) => {
      const FA = window.FORMAL_AI, S = FA && e.kind !== "conjecture" ? FA.summary(e) : null;
      if (!S || !S.claimed) return "";
      const word = S.disputed ? "disputed" : S.claimBy === "ai" ? "an AI proof, not yet confirmed" : "not yet accepted";
      // the source (FORMAL_AI.claimSource) in the compact form without link; the full form with its link stands under
      // "References" (todo B639, F8)
      const src = FA.claimSource(e), text = src ? " " + esc(RF.compact(RF.citeSource(src, window.GRAPH_REFERENCES))) : "";
      return `<div class="ik-zeile"><b>Proof claimed:</b> ${word}.${text}</div>`;
    };
    const tex = (f) => {
      if (!f) return "";
      const one = (x) => { try { return window.katex ? window.katex.renderToString("\\displaystyle " + x, { throwOnError: false }) : `<code>${esc(x)}</code>`; } catch (e) { return `<code>${esc(x)}</code>`; } };
      const parts = [].concat(f).filter(Boolean).flatMap(formulaParts);
      return parts.length ? `<div class="ik-formel">${parts.map((x) => `<div class="ik-teil">${one(x)}</div>`).join("")}</div>` : "";
    };
    const mathText = (text) => text ? `<p>${window.IDEA_TEX && text.includes("$") ? window.IDEA_TEX.html(text) : text}</p>` : "";
    const entityContent = (e) => window.AREA_TIP.mathBox(mathText(e.text || e.description) + tex(e.formula));
    // KaTeX is loaded after the scripts of the page (defer, areas.html; todo B295, L6): a card drawn before it came (a node in
    // the address) shows its formulas as source text and is drawn again when the page has loaded
    if (!window.katex) window.addEventListener("load", () => { if (window.katex && CARD) renderCard(); }, { once: true });
    function fitFormulas() {
      card.querySelectorAll(".ik-teil").forEach((t) => {
        let fs = 100;
        t.style.fontSize = "";
        while (t.scrollWidth > t.clientWidth + 1 && fs > 75) { fs -= 5; t.style.fontSize = fs + "%"; }
      });
    }
    // ------------------------------------------------------------ names and links of targets
    const areaUnit = (key) => G.units.areas.get(key) || null;
    const subOf = (key) => { const [folder, ci] = String(key).split("|"); return { folder, ci: +ci }; };
    const subTitle = (key) => { const s = subOf(key), c = (classesOf(s.folder) || [])[s.ci]; return c ? c.title : key; };
    const groupOf = (key) => ((window.AREA_LAYOUT && window.AREA_LAYOUT.GROUPS) || []).find((F) => F.key === key) || null;
    function nameOf(t) {
      if (t.kind === "node") { const L = lookupAny(t.key); return L ? L.e.name : t.key.replace(/^[a-z]\|/, ""); }
      if (t.kind === "area") { const u = areaUnit(t.key); return u ? u.label : t.key; }
      if (t.kind === "subarea") return subTitle(t.key);
      if (t.kind === "group") { const F = groupOf(t.key); return F ? F.name : t.key; }
      if (t.kind === "analogy") { const AD = window.AREA_DATA.get(), A = AD.analogyIndex().byKey.get(t.key), P = A ? null : AD.analogyPair(t.key); return A ? A.name : P ? nameOf(node(P.a)) + " ↔ " + nameOf(node(P.b)) : t.key; }
      return "";
    }
    // a link to an area, subarea or group (nodes in lists: nodeEntry)
    const link = (t) => `<a href="#" data-kind="${t.kind}" data-key="${esc(t.key)}">${richHtml(nameOf(t))}</a>`;
    // the link of a node in every list of the card (todo B282: all lists of nodes), without a line for its subarea, which the
    // tooltip names (todo B387; user, 15 November 2026: "Die Angabe des Teilgebiets unter verlinkten Entitäten in der
    // Info-Karte wieder raus, sie steht ja im Tooltip")
    const placedLink = (k) => `<a href="#" data-kind="node" data-key="${esc(k)}">${richHtml(nameOf(node(k)))}</a>`;
    const node = (key) => ({ kind: "node", key });
    // a list of the card: one entry per line, without bullets, as the blocks of the proofs (todo B197)
    const list = (items) => (items.length ? `<div class="ik-liste">${items.map((x) => `<div class="ik-eintrag">${x}</div>`).join("")}</div>` : `<span class="ik-leise">None</span>`);
    // the symbol of a node before its link (the premises of a proof, todo B252; user, 12 November 2026: "Versieh alle Premises
    // mit ihrem Typ-Symbol: Dreieck, Raute oder Kreis"): NODE_DRAW.symbolHtml (todo B255), colours as in the proof tree:
    // the base colour of its area without shades, its rim by PROOF_TREE.rim, the squares of proofs one grey (todo B270, user,
    // 13 November 2026: "Wie im Beweisbaum nur Grundfarbe des Gebietes in den Symbolen, keine Abtönung")
    const symbol = (k) => {
      const Lk = lookupAny(k);
      if (!Lk) return "";
      const kind = kindOfKey(k, Lk), u = Lk.a && unitOf(Lk.a.folder);
      return window.NODE_DRAW.symbolHtml(kind, u && u.F ? u.F.color : "#9a9285");
    };
    // the square of a proof (todo B256), one grey for all proofs (todo B270)
    const proofSymbol = () => window.NODE_DRAW.symbolHtml("proof");
    // the one list of nodes of the card (todo B282; user, 13 November 2026: "B270+271: S110 noch nicht erledigt"): every entry
    // with the symbol of its kind before its link; also the theorems of "Used in n proofs"
    const nodeEntry = (k) => symbol(k) + placedLink(k);
    const nodeList = (keys) => list(keys.map(nodeEntry));
    function targetEntry(t) {
      let icon = "";
      if (t.kind === "area") {
        const u = areaUnit(t.key);
        if (u && u.folder) icon = window.AREA_LAYOUT.pointSvg(u.folder.folder, u.F ? u.F.color : "#9a9285", "ik-sym");
      } else if (t.kind === "subarea") {
        const { folder, ci } = subOf(t.key), colour = geometry.classFills(folder)[ci];
        if (colour) icon = window.NODE_DRAW.symbolHtml("subarea", colour.fill);
      }
      return icon + link(t);
    }
    const targets = (ts) => list(ts.map(targetEntry));
    // the name in the heading with its stars: the last word and the stars do not break apart (todo B137)
    const nameWithStars = (name, stars) => {
      const m = /^([\s\S]*\S)\s+(\S+)$/.exec(String(name)), open = (x) => (x.match(/<su[bp]>/g) || []).length - (x.match(/<\/su[bp]>/g) || []).length;
      if (!m || open(m[1]) !== 0) return `${richHtml(name)} ${stars}`;
      return `${richHtml(m[1])} <span class="ik-nowrap">${richHtml(m[2])} ${stars}</span>`;
    };
    void nameWithStars;
    // The references of an analogy (field refs, works in shared_scripts/references.js) in the full form of the one citation
    // format (todo B639, area-infocard-refs.js): the title as the link to the place, below it author, year and the short place
    // ("Wikipedia" for an article of Wikipedia); the quote in the tooltip of the entry, not in the text.
    const RF = window.AREA_INFOCARD_REFS;
    const refsHtml = (refs) => RF.listHtml((refs || []).map((r) => { const c = RF.citeWork(window.GRAPH_REFERENCES, r.work, r.loc || r.decl, r.quote); return !c.url && r.url ? Object.assign(c, { url: r.url, page: r.url }) : c; }));
    // the entries of "References", "See also" and "► Reference" of a statement and of its formalizations (todo B607.5)
    const SRC = window.AREA_INFOCARD_SOURCES.create({ RF, WPR: window.WRITTEN_PROOF_RULES, works: window.GRAPH_REFERENCES });
    // The input of SRC for the node of the card (key, its entity e and prefix pre): its written proofs, its videos, the citations
    // of its reference works (nodeRefs, siteEntries below); a statement adds the reconstructions of its proofs (variants) and the
    // source of a claimed proof (claim)
    const sourcesInput = (key, e, pre, nodeRefs, more) => {
      const WP = window.WRITTEN_PROOFS || {}, X = window.EXPOSITIONS || {};
      return Object.assign({ key, e, pre, written: (WP.items || {})[key] || [], variants: {}, siteEntries: nodeRefs, expositions: (X.items || {})[key] || [],
        expositionSources: X.sources || [], sources: WP.sources || [], journals: window.JOURNAL_ABBREVIATIONS || {}, claim: null }, more || {});
    };
    // The end of every card of a node (todo B607.6; user, 24 November 2026: "Es gibt immer (Statements, Konzepte, Theorien,
    // Methoden) References und See also"): "References" only with an original paper or a text read by B, "See also" with its
    // groups; each a closed section only when it has entries; the one drawer of the groups is RF.groupsHtml (R3), each group a
    // folded sub-rubric with the fold drawer of the card, folded at first (styleguide I3; user, 24 November 2026: "Gruppen unter
    // See also auch als Unterrubriken, alle Unterrubriken immer erst mal zugeklappt"; todo B695)
    const sourceSections = (input) => {
      const S = SRC.sections(input), refs = RF.listHtml(S.references), seeAlso = RF.groupsHtml(S.seeAlso, fold);
      return (refs ? section("References", refs, false, "ik-siehe", "references") : "") + (seeAlso ? section("See also", seeAlso, false, "ik-siehe", "see-also") : "");
    };
    // the links to the reference works of COLLECTIONS.elsewhere for one place ("theorem" or "concept"), searched by name
    // Each link leads to the page of the node itself when it is known (COLLECTION_DATA.wikipedia and COLLECTION_DATA.pages,
    // written by make-collections.js from the work lists and graphs/web-pages/; todo B444.4), otherwise to the search. Under
    // "References" (theorem, concept) ProofWiki comes in only with a page of its own, PlanetMath only with a page (its search shows
    // only the start page, report of B444.3)
    const pageOf = (id, key) => { const D = window.COLLECTION_DATA || {}; return key ? (id === "wikipedia" ? (D.wikipedia || {})[key] : ((D.pages || {})[id] || {})[key]) : null; };
    // The citations (RF.citeSite, todo B639) of the reference works for one place: "theorem" and "concept" the works of the
    // group "Encyclopedias" of "See also" (todo B607.6; the section "Formalizations" of a proof is gone, todo B540.7, E9); null (methods, theories,
    // programs) only their own Wikipedia article, no search (todo B444.6). The tooltip says where the link leads, the page of
    // the node or a search (todo B514).
    const NO_SEARCH = new Set(["planetmath"]);
    const siteEntries = (name, place, key) => {
      const plain = String(name || "").replace(/<[^>]*>/g, "").trim();
      const all = ((window.COLLECTIONS || {}).elsewhere || []).filter((w) => w.url);
      if (!plain) return [];
      if (!place) { const u = pageOf("wikipedia", key), w = all.find((x) => x.id === "wikipedia"); return u && w ? [RF.citeSite(w, plain, u)] : []; }
      const W = all.filter((w) => (w.for || []).includes(place) || (w.id === "proofwiki" && pageOf(w.id, key)));
      return W.map((w) => { const own = pageOf(w.id, key); return !own && NO_SEARCH.has(w.id) ? null : RF.citeSite(w, plain, own); }).filter(Boolean);
    };
    // a number in the text with singular and plural (todo B205: "Used in proofs of 6 statements", "1 statement")
    const count = (n, one, many) => `${num(n)} ${n === 1 ? one : many}`;
    // the further names of a theorem, concept or theory (field aliases; todo B469): one grey line under the head
    const aliasRow = (e) => { const A = [].concat(e.aliases || []).filter(Boolean); return A.length ? `<div class="ik-meta ik-alias">Also known as: ${A.map((a) => esc(a)).join(" · ")}</div>` : ""; };
    // the lines of the persons (credits above; at an analogy textCredits) as grey lines
    const lineHtml = (L) => L.map((c) => `<div class="ik-meta ik-urheber">${esc(c.label)}${c.text ? " " + esc(c.text) : ""}</div>`).join("");
    const creditRows = (e, type) => lineHtml(credits(e, type));
    // Every folded section has a key (data-sec): the parameter id, else its title without digits, HTML and spaces at the ends
    // (not the class: "ik-folgen" stands on several sections). Drawn open as CARD.open says for its key, else as by default
    // (todo B255).
    const isOpen = (k, dflt) => (CARD && CARD.open && Object.prototype.hasOwnProperty.call(CARD.open, k) ? CARD.open[k] : !!dflt);
    const secKey = (title, id) => id || String(title).replace(/<[^>]*>/g, "").replace(/[\d,]/g, "").trim();
    const section = (title, body, open, cls, id) => { const k = secKey(title, id); return `<details class="ik-abschnitt${cls ? " " + cls : ""}" data-sec="${esc(k)}"${isOpen(k, open) ? " open" : ""}><summary>${title}</summary><div class="ik-inhalt">${body}</div></details>`; };
    // a folded block inside a section (the concepts of a statement; premises, idea and references of a proof) with its key
    const fold = (k, cls, summary, body) => `<details class="ik-idee${cls ? " " + cls : ""}" data-sec="${esc(k)}"${isOpen(k, false) ? " open" : ""}><summary>${summary}</summary>${body}</details>`;
    // the block of a proof (todo B540.7, area-infocard-proof.js); shown(j): the reconstruction whose graph the window of the
    // proof graph shows for proof j of the theorem of the card, else null (todo B584)
    const shownRec = (j) => (CARD && deps.shownRec ? deps.shownRec(CARD.key, j) : null);
    // the formalizations of a statement, each a fold of its own (todo B625, area-infocard-formal.js); the same drawer for
    // "Formalized proofs" and "► Formalization" in the block of a proof
    const FORMAL = window.AREA_INFOCARD_FORMAL.create({ RF, FA: window.FORMAL_AI, fold });
    const PROOF_BLOCK = window.AREA_INFOCARD_PROOF.create({ fold, nodeLink: placedLink, symbol, kindSymbol: window.NODE_DRAW.symbolHtml, esc, richHtml, RF, isOpen, hasPrefix: window.AREA_DATA.hasPrefix, shown: shownRec, formalFold: FORMAL.foldHtml,
      // the numbered steps of the idea and the step highlighted in the proof window (todo B509.12.9)
      steps: (j) => (CARD && deps.stepsOf ? deps.stepsOf(CARD.key, j) : []) });
    // the relations and analogies of a node and the analogies of a subarea (todo B377.7, area-infocard-relations.js)
    const REL = window.AREA_INFOCARD_RELATIONS.create({ section, nodeEntry, esc, fold });
    // the link of the subarea of the page of a class of the data (the rule of the methods, methodClass; plan B178, deviation 4)
    const ciOf = (folder, cls) => geometry.methodClass(folder, { msc: [cls] });
    const subLink = (folder, cls) => { const ci = ciOf(folder, cls); return ci >= 0 ? targetEntry({ kind: "subarea", key: folder + "|" + ci }) : esc(cls); };
    // the card of an analogy (todo B486, area-infocard-analogy.js)
    const subName = (folder, cls) => { const ci = ciOf(folder, cls); return ci >= 0 ? subTitle(folder + "|" + ci) : cls; };
    const ANC = window.AREA_INFOCARD_ANALOGY.create({ section, refsHtml, credits: (x) => lineHtml(textCredits(x.who, x.year)), nodeEntry, symbol, nameOf: (k) => nameOf(node(k)), subLink, subName, esc, richHtml });
    // the line of the ratings under the line of the kind (todo B239, user, 12 November 2026: "die Verständlichkeit eines Satzes
    // steht oben unter der Wichtigkeit"; "das x ist im Wege"): "★★★★☆ importance · ●●○○○ difficulty" (todo B697), flush left; a
    // missing value drops its part, both missing drop the line
    function ratingRow(e) {
      const parts = [];
      if (e.importance) parts.push(`${starsHtml(e.importance, "ik-sterne")} <span class="ik-wort">importance</span>`);
      const diff = window.NODE_SHAPES.difficultyHtml(e, "ik-schwierig");
      if (diff) parts.push(`${diff} <span class="ik-wort">difficulty</span>`);
      return parts.length ? `<div class="ik-wertung">${parts.join(` <span class="ik-wort">·</span> `)}</div>` : "";
    }
    // the head: the trail of the cards before (oldest left) and ×; then the name, below in italics what it is, below that the
    // ratings (todo B239)
    // sub: a grey line of its own directly below the title (the subareas of an area, todo B553)
    function head(title, line, rating, sub) {
      const trail = (CARD.trail || []).map((t, i) => { const n = String(nameOf(t)).replace(/<[^>]*>/g, ""); return `<button data-trail="${i}"${n.length > 18 ? ` title="${esc(n)}"` : ""}>${esc(n.length > 18 ? n.slice(0, 17) + "…" : n)}</button>`; }).join("<span class=\"ik-spur-pfeil\">›</span>");
      // the head holds the trail, the title and the line of the kind; × stands at its upper right corner, so that without a
      // trail the title begins at the top of the card (todo B206, user, 11 November 2026: "weißer Rand oben weg"); the head
      // stays the handle for dragging the card
      return `<div class="ik-kopf">${trail ? `<div class="ik-spur">${trail}</div>` : ""}` +
        `<div class="ik-titelzeile"><h3>${title}</h3></div>` + (sub ? `<div class="ik-meta ik-msc-zeile">${sub}</div>` : "") + (line ? `<div class="ik-art"><i>${line}</i></div>` : "") + (rating || "") +
        `<button class="ik-zu zu-knopf">×</button></div>`;
    }
    // "<kind> in <subarea>": the subarea (else the area) of a node as a link (A5, B5, C5)
    function placeLink(key) {
      const a = areaOfNode(key);
      if (!a) { const cls = classTitle(key); return cls ? esc(cls) : ""; }
      return a.ci != null && a.ci >= 0 ? link({ kind: "subarea", key: a.folder + "|" + a.ci }) : link({ kind: "area", key: a.area });
    }
    // the name of a proof in the head of its fold: a click unfolds or folds it as the triangle does (todo B584)
    // before: the mark of the status left of the name, like the coloured left edge of the status box (user, 24 November 2026,
    // S228: "Der Beweisname oben (mit Dreieck daneben) bekommt nur den Balken daneben, damit der Status jederzeit sichtbar ist";
    // "Balken natürlich links daneben")
    // the mark spans all lines of the name, without sticking out above or below (S232)
    const proofNameHtml = (html, before) => `<span class="ik-beweisname${before ? " mit-marke" : ""}">${before || ""}<span class="ik-beweistext">${html}</span></span>`;
    const proofName = (label, before) => proofNameHtml(richHtml(label), before);
    const proofLabel = (t, i) => { const p = ((t && t.proofs) || [])[i]; return p ? p.name || (i === 0 ? "Standard proof" : "Proof " + (i + 1)) : "Proof " + (i + 1); };
    // the proofs that use a concept (constructions) or a method (methods), grouped by their theorem (todo B256, user,
    // 12 November 2026: "wofür sind die grauen Kästen da, was bedeuten sie. Auf jeden Fall schöner machen"; "Die Beweise selbst
    // sollen natürlich stehen bleiben"): the theorem as a link with its symbol, as in the list of premises; below it, indented,
    // each of its proofs with the square of a proof and its name as a link to the card of its theorem with the proof unfolded
    // (data-proof-of; todo B584, F7 A)
    function proofUses(key) {
      const by = new Map();
      proofsUsing(key).forEach(({ theorem, i }) => { if (!by.has(theorem)) by.set(theorem, []); by.get(theorem).push(i); });
      return list([...by].map(([tk, is]) => {
        const T = lookup(tk), ps = (T && T.e.proofs) || [];
        const proofs = is.map((i) => `<div class="ik-eintrag">${proofSymbol(ps[i])}<a href="#" data-proof-of="${esc(tk)}" data-proof="${i}">${esc(proofLabel(T && T.e, i))}</a></div>`).join("");
        return `${nodeEntry(tk)}<div class="ik-beweise-von">${proofs}</div>`;
      }));
    }
    const proofCount = (key) => proofsUsing(key).length;
    // the most important theorems, conjectures, concepts, methods and theories of an area or subarea (ci null: of the area), at
    // most TOP each, by importance, then name; the subarea of a node as on the map (MN.subKey), methods and theories of the
    // area also without a subarea. With split the conjectures form their own list (the card of an area, todo B308), else they stand among the
    // theorems (the card of a subarea).
    function importantOf(folder, ci, split) {
      const out = { t: [], j: [], c: [], m: [], y: [] }, seen = new Set();
      // a key whose letter has no list here (a type of entity added to AREA_DATA.TYPES without a section of the card) is said
      // once instead of ending the card with a TypeError (todo B341, finding E9 of the review B295)
      const put = (letter, k, e) => { if (out[letter]) out[letter].push([k, e]); else if (!importantOf.unknown) { importantOf.unknown = true; console.error(`area-infocard.js: no list for the keys "${letter}|…" in the card of an area (first: ${k})`); } };
      (MN.subKey ? [...MN.subKey.entries()] : []).forEach(([k, sk]) => {
        const [f, c] = sk.split("|");
        if (f !== folder || (ci != null && +c !== ci) || seen.has(k)) return;
        seen.add(k); const L = lookupAny(k); if (L) put(split && k[0] === "t" && L.e.kind === "conjecture" ? "j" : k[0], k, L.e);
      });
      if (ci == null) window.AREA_DATA.get().placedIndex().forEach((M, k) => { if (M.a.folder === folder && !seen.has(k)) { seen.add(k); put(k[0], k, M.e); } });
      const pick = (arr) => arr.sort((a, b) => (b[1].importance || 0) - (a[1].importance || 0) || String(a[1].name).localeCompare(String(b[1].name))).slice(0, TOP).map(([k]) => k);
      return { theorems: pick(out.t), conjectures: pick(out.j), concepts: pick(out.c), methods: pick(out.m), theories: pick(out.y) };
    }
    // the lists of the card of an area or subarea, without numbers in the headings: "Main theorems", with split "Conjectures"
    // (open when there are some, as "Methods"), "Main concepts", "Methods", "Theories" (theories and programs; only when
    // there are some)
    function listsOf(folder, ci, split) {
      const I = importantOf(folder, ci, split);
      return section("Main theorems", nodeList(I.theorems), true) + (split ? section("Conjectures", nodeList(I.conjectures), I.conjectures.length > 0) : "") +
        section("Main concepts", nodeList(I.concepts), true) + section("Methods", nodeList(I.methods), I.methods.length > 0) +
        (I.theories.length ? section("Theories", nodeList(I.theories), true) : "");
    }
    // ------------------------------------------------------------ the card of each kind
    // The card of a theory or program (todo B305, stage 1): what it is and where, its authors, for a program its goal and
    // its state, the description (a formal system with its formula), the central theorems, the theories it is part of and
    // builds on, and its members by type (fields central, partOf, uses and members of data/theories.js).
    const PROGRAM_STATE = { open: "open", "partly-realized": "partly realized", realized: "realized", abandoned: "abandoned" };
    function renderTheory(L) {
      const e = L.e, D = window.AREA_DATA.get(), pl = placeLink(CARD.key), M = e.members || {};
      const word = e.formal ? "Formal system" : e.kind === "program" ? "Program" : "Theory";
      const tk = (id) => keyOf(true, L.pre, id), ck = (id) => keyOf(false, L.pre, id), yk = (id) => D.placedKey("theory", L.pre, id), mk = (id) => D.placedKey("method", L.pre, id);
      let html = head(richHtml(e.name), `${word}${pl ? " in " + pl : ""}`, ratingRow(e));
      html += aliasRow(e) + creditRows(e, "theory");
      if (e.kind === "program") html += section("Goal", (window.AREA_TIP.mathBox(mathText(e.goal)) || `<span class="ik-leise">none</span>`) + (e.state ? `<div class="ik-zeile"><b>State:</b> ${esc(PROGRAM_STATE[e.state] || e.state)}</div>` : ""), true);
      html += section("Description", entityContent(e) || `<span class="ik-leise">none</span>`, true);
      const central = (e.central || []).map(tk), missing = e.missingCentral || [];
      if (central.length || missing.length) html += section(`Central ${count(central.length + missing.length, "statement", "statements")}`, (central.length ? nodeList(central) : "") + missing.map((n) => `<div class="ik-eintrag ik-leise" title="Not yet a node of the map">${esc(n)}</div>`).join(""), true);
      const part = [].concat(e.partOf || []).map(yk), uses = (e.uses || []).map(yk);
      if (part.length) html += section("Part of", nodeList(part), true);
      if (uses.length) html += section("Builds on", nodeList(uses), true);
      [["theorems", tk, "statement", "statements"], ["concepts", ck, "concept", "concepts"], ["methods", mk, "method", "methods"]].forEach(([f, key, one, many]) => {
        const keys = (M[f] || []).map(key);
        if (keys.length) html += section(`Members: ${count(keys.length, one, many)}`, nodeList(keys), false, "", "members-" + f);
      });
      // "References" and "See also" end the card as at statements and concepts (todos B445, B607.6; the videos
      // under "See also"; user, 16 November 2026: "Unter Video expositions nicht nur Theorems and Concepts, sondern auch Theorien!")
      return html + REL.sections(CARD.key) + sourceSections(sourcesInput(CARD.key, e, L.pre, siteEntries(e.name, null, CARD.key)));
    }
    // The sections of the card of a statement after its head: "Statement", "Used concepts", "Written proofs" (every proof without formalOnly)
    // or at a conjecture "Proof" with its state; "Formalized proofs"; "Used in proofs of"; the relations without numbers;
    // "References"; "See also" (todo B607.7). Every section only with entries, no number in brackets.
    function statementSections(L, e, out, nodeRefs) {
      const key = CARD.key, AD = window.AREA_DATA.get();
      const proofs = e.proofs || [], recs = (j) => AD.reconstructionsOf(key, j);
      // the reconstructions of every proof by its key "<prefix>:<proof id>" (WRITTEN_PROOF_RULES.usedWorks)
      const variants = {};
      proofs.forEach((q, j) => { const V = {}; recs(j).forEach((it) => { if (it.variant) V[it.key] = it.variant; }); variants[L.pre + ":" + q.id] = V; });
      const input = sourcesInput(key, e, L.pre, nodeRefs, { variants,
        claim: window.FORMAL_AI && e.kind !== "conjecture" && window.FORMAL_AI.summary(e).claimed ? window.FORMAL_AI.claimSource(e) : null });
      // The concepts used in the statement have their own section (S289).
      const cs = (e.concepts || []).map((id) => keyOf(false, L.pre, id));
      const body = claimHtml(e) + entityContent(e);
      const main = [section("Statement", body, true, "ik-statement")];
      if (cs.length) main.push(section("Used concepts", nodeList(cs), false, "ik-begriffe", "concepts"));
      if (proofs.length) {
        // every proof with its name, difficulty, persons and year, folded on its own and closed at first (todos B380,
        // B584: a click on the name only unfolds); the one whose graph the window shows highlighted (todo B162)
        const one = (q, j) => {
          // the difficulty of this proof right on its second line (todo B239), same drawer as in the head
          const diff = q.complexity ? window.NODE_SHAPES.difficultyHtml(q, "ik-beweis-schwierig", "Difficulty of this proof") : "";
          // the persons and the year of the proof (todo B360.7), the same line as in the head of the window of the proof graph
          const by = window.AREA_INFOCARD_PROOF.byline(e, j, key);
          // the status of the graph the window opens with (PROOF_VARIANTS.bestGraph); its mark alone after the name shows the
          // origin by its colour, without letters (todo B559.27; user, 24 November 2026: "A B BP sind als kürzel nicht bekannt!
          // Besser die farben rot gelb blau und später grün"), the one drawer PROOF_GRAPH_STATUS.markHtml (R3)
          const st = AD.proofStatus(key, j, (window.PROOF_VARIANTS && window.PROOF_VARIANTS.bestGraph(recs(j))) || "", "");
          const origin = st && window.PROOF_GRAPH_STATUS ? window.PROOF_GRAPH_STATUS.markHtml(st, { esc, bare: true, cls: "ik-herkunft" }) : "";
          // a proof proved along the way in the text of another proof P of a theorem T (todo B682; user, 24 November 2026: "In
          // der Infokarte wird der Beweis angezeigt durch in Doppelpunkt, gefolgt von vollem Beweis"): "In: ‹T›, ‹P›" in place
          // of its own name (which stays in the tooltip), T a link to its card, P to its card with P unfolded
          const co = AD.coProvedIn(key, j), coT = co && lookup(co.theorem);
          const label = coT ? `<span class="ik-in" title="${esc(String(q.name || "Standard proof").replace(/<[^>]+>/g, ""))}: proved in the text of this proof">In: ${placedLink(co.theorem)}, <a href="#" data-proof-of="${esc(co.theorem)}" data-proof="${co.proof}">${richHtml(proofLabel(coT.e, co.proof))}</a></span>` : null;
          return `<li${shownRec(j) != null ? ' class="an"' : ""}><details class="ik-beweis" data-sec="proof${j}"${isOpen(`proof${j}`, false) ? " open" : ""}><summary>${label ? proofNameHtml(label, origin) : proofName(q.name || "Standard proof", origin)}${diff}` +
            (by ? `<span class="ik-beweismeta">${esc(by)}</span>` : "") + `</summary>` +
            // the original papers, the reconstruction shown and the formalization (area-infocard-proof.js)
            PROOF_BLOCK.proofBody(key, e, q, j, recs(j), { pre: L.pre, originals: (q.originalPaper || []).map((x) => RF.citeOriginal(x, window.JOURNAL_ABBREVIATIONS || {})),
              reference: SRC.proofReference(input, j), formalization: FORMAL.oneToOne(e, q),
              status: st, uses: AD.proofUsedBy(key, j), graphControls: !additional }) + `</details></li>`;
        };
        const written = proofs.map((q, j) => (q.formalOnly === true ? "" : one(q, j))).join("");
        if (written) main.push(section("Proofs", /* not "Written proofs": a proof may have no text linked (user, 23 November 2026, S206: "A wie empfohlen") */ `<ul class="ik-beweisliste">${written}</ul>`, true, "", "written-proofs"));
      } else if (e.kind === "conjecture") main.push(section("Proof", REL.stateLine(key), true));
      // the formalizations that prove the statement at least in part; every entry of the data, none merged, each a closed fold
      // of its own (todo B625)
      const F = FORMAL.entries(e, key);
      if (F.length) main.push(section("Formalized proofs", FORMAL.listHtml(F, (i) => `formal${i}`), true, "", "formalized-proofs"));
      // "Used in proofs of" always after the statement and its proofs (user, 17 November 2026, S159): the statements one of
      // whose proofs uses it, the reverse of "Proof uses" over all proofs (AREA_DATA.usersOf, todo B678)
      const used = AD.usersOf(key);
      if (used.length) main.push(section("Used in proofs of", nodeList(used), CARD.dir === "out", "ik-folgen", "used-in-proofs"));
      return main.join("") + REL.sections(key, { counts: false }) + sourceSections(input);
    }
    function renderNode() {
      const L = lookupAny(CARD.key);
      if (!L) return null;
      const e = L.e, E =model.entityIndex(), out = E.outOf.get(CARD.key) || [];
      if (L.m) {
        let html = head(richHtml(e.name), `Method${placeLink(CARD.key) ? " in " + placeLink(CARD.key) : ""}`, ratingRow(e));
        html += creditRows(e, "method");
        html += section("Description", entityContent(e) || `<span class="ik-leise">none</span>`, true);
        const uses = (e.uses || []).map((id) => keyOf(false, L.pre, id));
        if (uses.length) html += section(`Uses ${count(uses.length, "concept", "concepts")}`, nodeList(uses), true);
        // the proofs that use the method, counted as proofs (todo B256); no section "Example" (user, 12 November 2026: "Example
        // ist überflüssig, wiederholt nur ein Statement -> weg"; the field stays for the search); "Justified by" is "Based on"
        // (user, 12 November 2026: "Ok, based on ist gut")
        html += section(`Used in ${count(proofCount(CARD.key), "proof", "proofs")}`, proofUses(CARD.key), true, "ik-folgen");
        const just = [].concat(e.justifiedBy || []).map((id) => keyOf(true, L.pre, id));
        if (just.length) html += section("Based on", nodeList(just), true);
        // "References" and "See also" as at statements and concepts (todos B445, B607.6: "auch Methoden für Expositions")
        return html + sourceSections(sourcesInput(CARD.key, e, L.pre, siteEntries(e.name, null, CARD.key)));
      }
      if (L.type === "theory") return renderTheory(L);
      // the name of the kind drawn (todo B371.7: a theorem with a claimed proof, a concept whose definition is not settled)
      // an axiom is a theorem without proof that a theory assumes (field axioms of the theory; todo B333): "Axiom in …",
      // "Introduced by …" and a line "Axiom of" with the theories; a theorem with a proof that a theory assumes keeps its kind
      // and gets the line "Axiom of" too
      const axioms = L.t ? window.AREA_DATA.get().axiomTheories(CARD.key) : [], isAxiom = axioms.length > 0 && !(e.proofs || []).length;
      const dk = window.AREA_DATA.drawKindOf(e, e.kind), NKd = window.NODE_SHAPES.KINDS[dk];
      // a concept of one of the kinds of the data (class of objects, construction, property …) is only "Concept": the kinds of
      // concepts are not shown for now (todo B713; user, 25 November 2026: "Type(s) für Sätze und Konzepte: erst mal entfernen");
      // a derived kind (a concept whose definition is not settled, one used before its definition) keeps its name
      const kindName = isAxiom ? "Axiom" : NKd && NKd.entity === "concept" ? "Concept" : cap(KIND_SHORT[dk] || (NKd && NKd.one) || e.kind || ""), pl = placeLink(CARD.key);
      let html = head(richHtml(e.name), `${esc(kindName)}${pl ? " in " + pl : ""}`, L.t ? "" : ratingRow(e));
      html += aliasRow(e) + creditRows(e, L.t ? "theorem" : "concept");
      if (axioms.length) html += `<div class="ik-meta ik-axiom">Axiom of ${axioms.map(placedLink).join(" · ")}</div>`;
      // the reference works of the node: under "See also", "Encyclopedias" (todo B607.6)
      const nodeRefs = siteEntries(e.name, L.t ? "theorem" : "concept", CARD.key);
      if (L.t) return html + statementSections(L, e, out, nodeRefs);
      const inDef = out.filter((x) => x[2] === "def").map((x) => x[1]), inStmt = out.filter((x) => x[2] === "stmt").map((x) => x[1]), inProof = proofsUsing(CARD.key);
      const uses = [];
      uses.push(section(`Used in ${count(inDef.length, "definition", "definitions")}`, nodeList(inDef), CARD.dir === "out", "ik-folgen"));
      uses.push(section(`Used in ${count(inStmt.length, "statement", "statements")}`, nodeList(inStmt), CARD.dir === "out", "ik-folgen"));
      if (inProof.length) uses.push(section(`Used in ${count(inProof.length, "proof", "proofs")}`, proofUses(CARD.key), CARD.dir === "out", "ik-folgen"));
      // a concept whose definition is not settled (todo B371.7, field tentative)
      let body = (e.tentative === true ? `<div class="ik-zeile"><b>Definition not settled:</b> the text names the competing approaches; the edges follow the definition it chooses.</div>` : "") + entityContent(e) + `<div class="ik-zeile"><b>Uses:</b> ${nodeList((e.uses || []).map((id) => keyOf(false, L.pre, id)))}</div>`;
      const isA = [].concat(e.isA || []);
      if (isA.length) body += `<div class="ik-zeile"><b>Is a:</b> ${nodeList(isA.map((id) => keyOf(false, L.pre, id)))}</div>`;
      // "Used in …" after the definition (user, 17 November 2026, S159); "References" and "See also" the last
      // sections of the card (todos B380, B607.6)
      html += section("Definition", body, true) + uses.join("");
      return html + REL.sections(CARD.key) + sourceSections(sourcesInput(CARD.key, e, L.pre, nodeRefs));
    }
    // The card of an area (todo B308; user, 14 November 2026: "Die Info-Karte für Gebiete vorerst wieder reduzieren: Kein
    // Profile, kein Full profile, keine fund ques, keine ways of thinking, nur Subareas, Main theorems, Conjectures, Main
    // concept, Methods (ohne Anzahl)"): the head, the note of the area if there is one, then the sections "Subareas" and the
    // lists of listsOf, without numbers; all open, "Conjectures" and "Methods" only when they have entries
    function renderArea() {
      const u = areaUnit(CARD.target.key);
      if (!u || !u.folder) return null;
      const folder = u.folder.folder, msc = window.GRAPH_AREA_MSC_LINE(u.folder), cls = classesOf(folder) || [];
      let html = head(esc(u.label), u.F ? `Area in "${link({ kind: "group", key: u.F.key })}"` : "Area", "", msc ? esc(msc) : "");
      if (u.note) html += `<div class="ik-meta">${esc(u.note)}</div>`;
      html += section("Subareas", targets(cls.map((c, ci) => ({ kind: "subarea", key: folder + "|" + ci }))), true);
      return html + listsOf(folder, null, true);
    }
    function renderSubarea() {
      const s = subOf(CARD.target.key), u = unitOf(s.folder);
      if (!u) return null;
      const tip = classTipOf(s.folder, s.ci), msc = (/\((MSC [^)]*)\)/.exec(tip) || [])[1];
      const html = head(`${esc(subTitle(CARD.target.key))}${msc ? ` <span class="ik-msc">(${esc(msc)})</span>` : ""}`, `Subarea of "${link({ kind: "area", key: u.key })}"`);
      // the analogies between this subarea and another (todo B377.7): a class of the data is a subarea of the page by the rule of
      // the methods (ciOf, subLink above)
      return html + listsOf(s.folder, s.ci) + REL.subareaSections((folder, cls) => folder === s.folder && ciOf(folder, cls) === s.ci, subLink);
    }
    // the card of an analogy (todo B486, P9, P10): a dictionary with its table (the row of the pair chosen marked) or a single pair
    function renderAnalogy() {
      const t = CARD.target, title = ANC.title(t.key);
      return title ? head(title, ANC.line(t.key)) + ANC.card(t.key, t.pair) : null;
    }
    function renderGroup() {
      const F = groupOf(CARD.target.key);
      if (!F) return null;
      const areas = [...G.units.areas.values()].filter((u) => u.folder && u.F && u.F.key === F.key);
      return head(esc(F.name), "Group") + section(count(areas.length, "area", "areas"), targets(areas.map((u) => ({ kind: "area", key: u.key }))), true);
    }
    // ---- the scroll position of the card is held (todo B238, user, 12 November 2026: "Klick in der Info-Karte darf sie nicht
    // verändern!"): when a section is closed, the card is drawn again or its height changes (the zoom buttons hide behind the
    // grid of trees), an empty block at its end (div.ik-rest) keeps enough room below, so that the browser does not move the
    // scroll position up. held is the position last set by the reader or by holdScroll; a scroll event while the height of the
    // card differs from heldH is the browser shortening the room, not the reader, and does not count.
    let held = 0, heldH = 0;
    function restBlock() {
      let r = card.querySelector(":scope > .ik-rest");
      if (!r) { r = document.createElement("div"); r.className = "ik-rest"; card.appendChild(r); }
      return r;
    }
    function holdScroll(top) {
      const r = restBlock(), h = r.offsetHeight;
      r.style.height = Math.max(0, Math.ceil(top + card.clientHeight - (card.scrollHeight - h))) + "px";
      card.scrollTop = top;
      held = card.scrollTop; heldH = card.clientHeight;
      lineUnderHead();
    }
    // the head stays at the top while the card is scrolled (todo B258, CSS .ik-kopf); a fine line below it once scrolled
    const lineUnderHead = () => card.classList.toggle("gerollt", card.scrollTop > 0);
    card.addEventListener("scroll", () => { if (!card.hidden && card.clientHeight === heldH) held = card.scrollTop; lineUnderHead(); });
    if (window.ResizeObserver) new ResizeObserver(() => { if (!card.hidden && card.clientHeight !== heldH) holdScroll(held); }).observe(card);
    // a section closed: before the browser closes it, the empty block takes its height (no frame with the card moved); after
    // the toggle the block is set to the room needed
    card.addEventListener("toggle", (ev) => { holdScroll(held); const d = ev.target; if (d && d.isConnected && d.dataset && d.dataset.sec) setSectionOpen(d.dataset.sec, d.open); }, true);
    // the one transition of the open sections (todo B255): called only from the event toggle of the card; changes only
    // CARD.open and draws nothing
    function setSectionOpen(id, open) { if (CARD) { if (!CARD.open) CARD.open = {}; CARD.open[id] = !!open; } }
    function beforeToggle(ev) {
      const s = ev.target.closest("summary"), d = s && s.parentNode;
      if (!d || d.tagName !== "DETAILS" || !d.open) return;
      const r = restBlock();
      r.style.height = r.offsetHeight + d.offsetHeight - s.offsetHeight + "px";
    }
    // The one place where the card is drawn. Drawn again for the same target (a proof chosen, its tree opened or closed), the
    // card keeps its scroll position; only another target begins at the top. The open sections are the state CARD.open (todo
    // B255), read by section and fold. While the panel "Display"
    // covers the card (they take turns, cover), the card is drawn but stays hidden.
    let drawn = null;
    let pendingDetails = null;
    // the card takes part in the stack of the panels (todo B453; user, 16 November 2026: "Neue Info-Karte muss sich über die
    // anderen Panels legen. Muss genauso versetzt und mit Schatten versehen sein!"): a card that appears lies on top
    // (PANEL_UI.front of area-filters.js), a card that goes lets the others move up (restack); no panel hides it any more
    const restack = () => { if (!additional && window.PANEL_UI) window.PANEL_UI.restack(); };
    function renderCard() {
      if (!CARD) { card.hidden = true; card.innerHTML = ""; drawn = null; restack(); return; }
      const proofs = window.AREA_PROOF_LOAD, a = proofs && window.AREA_DATA.get().pendingProofArea(CARD.key);
      const entities = window.AREA_ENTITY_LOAD, entity = entities && entities.pendingKey(CARD.key);
      if ((a || entity) && pendingDetails?.card !== CARD) {
        const request = { card: CARD, failed: false };
        pendingDetails = request;
        const loads = [];
        if (a) loads.push(proofs.ensure(a));
        if (entity) loads.push(entities.ensure(entity));
        Promise.all(loads).then(() => {
          if (pendingDetails !== request) return;
          pendingDetails = null;
          if (CARD === request.card) renderCard();
        }, () => {
          if (pendingDetails !== request) return;
          request.failed = true;
          if (CARD === request.card) renderCard();
        });
      }
      const k = CARD.target.kind, html = k === "node" ? renderNode() : k === "area" ? renderArea() : k === "subarea" ? renderSubarea() : k === "group" ? renderGroup() : k === "analogy" ? renderAnalogy() : null;
      if (html == null) { card.hidden = true; drawn = null; restack(); return; }
      const id = `${k}|${CARD.target.key}|${CARD.dir}`, same = !card.hidden && drawn === id;
      const scroll = same ? held : 0;
      card.innerHTML = html;
      if (pendingDetails?.card === CARD) {
        const status = document.createElement("p");
        status.setAttribute("role", "status");
        status.textContent = pendingDetails.failed ? "Details could not be loaded. Reopen this card to retry." : "Loading details…";
        card.append(status);
      }
      drawn = id;
      // also visible in the proof view (user, 7 November 2026)
      showDrawn(scroll);
    }
    // the card drawn made visible at the scroll position top; the formulas measured after the layout and again when the fonts
    // of KaTeX are loaded
    function showDrawn(top) {
      const was = card.hidden;
      card.hidden = false;
      if (was && !additional && window.PANEL_UI) window.PANEL_UI.front(card);
      holdScroll(top);
      fitFormulas();
      requestAnimationFrame(fitFormulas);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitFormulas);
    }
    // ------------------------------------------------------------ opening and closing
    // the card of a target; the panels stay open below it (todo B453); the view does not move. o.from "card": the card
    // before goes into the trail (at most TRAIL_MAX); o.from "trail": the trail o.trail; o.keepTrail: the trail stays; else the
    // trail begins anew (a click on the map). o.proof: the proof highlighted in the card of a theorem; o.unfold: the key of a
    // section opened (a proof shown, "proof<i>", todo B584).
    function openTarget(t, o = {}) {
      if (!t) return;
      const trail = o.from === "card" && CARD ? CARD.trail.concat(sameTarget(CARD.target, t) ? [] : [CARD.target]).slice(-TRAIL_MAX) : o.from === "trail" ? (o.trail || []) : o.keepTrail && CARD ? CARD.trail : [];
      // the open sections stay when the target is the same (a link to the object selected itself), else the defaults
      const open = Object.assign({}, CARD && sameTarget(CARD.target, t) && CARD.open ? CARD.open : {}, o.unfold ? { [o.unfold]: true } : {});
      const pendingProof = !additional && t.kind === "node" ? Z.pendingProof || 0 : 0;
      put({ target: Object.assign({ kind: t.kind, key: t.key }, t.pair ? { pair: t.pair } : {}), key: t.kind === "node" ? t.key : null, dir: t.dir === "out" ? "out" : "in", via: t.via || null, proof: o.proof != null ? o.proof : pendingProof, trail, open });
      if (!additional) Z.pendingProof = 0;
      // the panels stay open: the card lies on top of them in the stack (todo B453; user, 16 November 2026: "Neue Info-Karte muss
      // sich über die anderen Panels legen")
      renderCard();
    }
    const sameTarget = (a, b) => !!a && !!b && a.kind === b.kind && a.key === b.key;
    // the card of a node (older callers: the proof tree, area-select.js)
    function openCard(key, dir, o = {}) { openTarget({ kind: "node", key, dir }, Object.assign({ keepTrail: !o.from }, o)); }
    function openAdditional(key) {
      if (!additionalCard) additionalCard = create(deps, { additional: true });
      additionalCard.openTarget({ kind: "node", key });
    }
    function closeCard(clearAll) { if (!CARD) return; put(null); renderCard(); if (clearAll) api.update(); }
    // the one place where the card gets another state: the window of the proof graph learns its target (todo B584, F3 B)
    function put(next) {
      if (additionalCard && !sameTarget(CARD && CARD.target, next && next.target)) additionalCard.closeCard(false);
      CARD = next;
      if (!additional && deps.cardChanged) deps.cardChanged(CARD ? CARD.target : null);
    }
    // ------------------------------------------------------------ events
    const targetOf = (a) => ({ kind: a.dataset.kind || "node", key: a.dataset.key });
    // The one place of the trail for the links of the card (todo B273; user, 13 November 2026: "Müsste es nicht so sein, dass ein
    // Link aus einer Info-Karte in eine neue die alte im Pfad oben erscheinen lässt"): every link that opens another card puts
    // the card before into the trail. The card before is taken before the link acts; after the action the card shown
    // gets the trail of the card before plus that card. t: the target of the link (a node, area, subarea or group) or null for
    // a proof; a link to the object selected changes no selection, so its card is opened here, but only when t is selected
    // afterwards: the link to the area of the node selected keeps the node selected and its card (todo B234, B419 E9).
    function viaLink(t, act) {
      const before = CARD ? { target: CARD.target, trail: CARD.trail || [] } : null;
      act();
      if (!before) return;
      const trail = before.trail.concat([before.target]).slice(-TRAIL_MAX);
      if (t && CARD && sameTarget(CARD.target, before.target) && !sameTarget(t, before.target) && sameTarget(selected(), t)) { openTarget(t, { from: "trail", trail }); return; }
      if (!CARD || sameTarget(CARD.target, before.target) || JSON.stringify(CARD.trail) === JSON.stringify(trail)) return;
      CARD.trail = trail;
      renderCard();
    }
    card.addEventListener("click", (ev) => {
      ev.stopPropagation();
      beforeToggle(ev);
      const a = ev.target.closest("a[data-key]");
      if (a) {
        ev.preventDefault();
        if (ev.detail > 1) return;
        const t = targetOf(a);
        api.tip.hidden = true;
        if (additional) openTarget(t, { from: "card" }); else viaLink(t, () => reveal(t));
        return;
      }
      // a row of a dictionary: the pair is shown on the map, the card stays with the row marked (todo B486, P9)
      const row = ev.target.closest("tr[data-pair]");
      if (row && CARD && CARD.target.kind === "analogy") {
        api.tip.hidden = true;
        const { key, pair } = CARD.target;
        const t = { kind: "analogy", key, ...(pair === row.dataset.pair ? {} : { pair: row.dataset.pair }) };
        if (additional) openTarget(t, { keepTrail: true }); else select(t, { keepTrail: true });
        return;
      }
      // the × ends the selection (click rule), else it only closes the card
      if (ev.target.closest(".ik-zu")) { if (additional) closeCard(false); else dismissCard(); return; }
      // a name of the trail: back to that card, the trail cut before it, and the view to its object (SELECT.returnTo; todo B278)
      const tr = ev.target.closest("[data-trail]");
      if (tr && CARD) {
        const i = +tr.dataset.trail, t = CARD.trail[i], rest = CARD.trail.slice(0, i);
        if (t) (additional ? openTarget : returnTo)(t, { from: "trail", trail: rest });
        return;
      }
      // the button "Show proof graph" of a reconstruction: the window of the proof graph (todo B584; data-rec the reconstruction);
      // "Hide proof graph" (data-hide) while the window shows it closes the window (todo B623)
      const gl = ev.target.closest("a.ik-graph-link");
      if (gl && CARD) {
        ev.preventDefault();
        if (gl.dataset.hide) { if (deps.closeGraph) deps.closeGraph(); }
        else if (deps.openGraph) deps.openGraph(gl.dataset.proofOf, +gl.dataset.proof, gl.dataset.rec || null);
        return;
      }
      // a proof under "Used in proofs" of a concept or method: the card of its theorem with the proof unfolded (F7 A)
      const go = ev.target.closest("[data-proof-of]");
      if (go && CARD) {
        ev.preventDefault();
        if (additional) {
          const proof = +go.dataset.proof;
          openTarget({ kind: "node", key: go.dataset.proofOf }, { from: "card", proof, unfold: "proof" + proof });
        } else viaLink(null, () => showProof(go.dataset.proofOf, +go.dataset.proof));
        return;
      }
    });
    card.addEventListener("contextmenu", (ev) => {
      const a = ev.target.closest("a[data-key]");
      if (!a || additional) return;
      ev.preventDefault(); ev.stopPropagation();
      // the context menu of the object of the link (todo B487, F1 A)
      api.tip.hidden = true;
      menu(targetOf(a), ev);
    });
    // a double click on a link: its first click did all (B419 E6)
    card.addEventListener("dblclick", (ev) => {
      ev.stopPropagation();
      if (ev.target.closest("a[data-key]")) ev.preventDefault();
    });
    // the mouse over a link: the tooltip of its object at once, after a pause the preview of its connections
    function tipOf(t) {
      if (t.kind === "node") { const L = lookupAny(t.key); return L ? entityTipCls(L.e.name, classTitle(t.key), kindOfKey(t.key, L), L.e.importance, L.e) : ""; }
      if (t.kind === "area") { const u = areaUnit(t.key); return u ? api.areaTip(u) : ""; }
      if (t.kind === "subarea") { const s = subOf(t.key); return classTipOf(s.folder, s.ci); }
      if (t.kind === "analogy") return `<b>${ANC.title(t.key)}</b><div class="tip-grau">${esc(ANC.line(t.key))}</div>`;
      const F = groupOf(t.key);
      return F ? `<b>${esc(F.name)}</b>` : "";
    }
    card.addEventListener("mouseover", (ev) => {
      // a row of a dictionary: the text of its pair in the tooltip of the card (todo B486, P9)
      const tr = ev.target.closest("tr[data-pair]");
      if (tr && !tr.contains(ev.relatedTarget) && !ev.target.closest("a[data-key]")) {
        api.tip.innerHTML = window.AREA_TIP.mathText(tr.dataset.tip, richHtml, "Analogy");
        api.tip.hidden = !api.tip.innerHTML;
        api.moveTip(ev);
        return;
      }
      const a = ev.target.closest("a[data-key]");
      if (!a || a.contains(ev.relatedTarget)) return;
      const t = targetOf(a), html = tipOf(t);
      if (t.kind === "node" && html) nodes.showKeyTip(t.key, () => tipOf(t), ev);
      else if (html) { api.tip.innerHTML = html; api.tip.hidden = false; api.moveTip(ev); }
      if (additional) return;
      hoverEnter(t, { over: true });
      // a premise under "► Used by the proof" (todo B699.2): the steps it enters highlighted in the proof window, as a preview
      const pu = a.closest("[data-uses-of]");
      if (pu && deps.previewUses) deps.previewUses(pu.dataset.usesOf, +pu.dataset.proof, a.dataset.key);
    });
    card.addEventListener("mousemove", (ev) => { if (!api.tip.hidden && ev.target.closest("a[data-key], tr[data-pair]")) api.moveTip(ev); });
    card.addEventListener("mouseout", (ev) => {
      const tr = ev.target.closest("tr[data-pair]");
      if (tr && !tr.contains(ev.relatedTarget)) api.tip.hidden = true;
      const a = ev.target.closest("a[data-key]");
      if (!a || a.contains(ev.relatedTarget)) return;
      api.tip.hidden = true;
      if (additional) return;
      if (a.closest("[data-uses-of]") && deps.previewUses) deps.previewUses(null);
      hoverLeave(ev);
    });
    ["pointerdown", "wheel"].forEach((t) => card.addEventListener(t, (ev) => ev.stopPropagation()));
    void isMethodKey;
    return {
      openTarget, openCard, openAdditional, closeCard, renderCard, element: card, methodName,
      card: () => CARD, cardTarget: () => (CARD ? Object.assign({}, CARD.target) : null),
      // set by the way back of the areas side by side (the card of before; area-multi-areas.js); the same target keeps the open
      // sections, as in openTarget
      setCard: (v) => {
        const prev = CARD;
        put(v ? Object.assign({ trail: [], dir: "in", proof: 0, open: {} }, v, { target: v.target || { kind: "node", key: v.key }, key: v.key || (v.target && v.target.kind === "node" ? v.target.key : null) }) : null);
        if (CARD && !v.open && prev && prev.open && sameTarget(prev.target, CARD.target)) CARD.open = prev.open;
      },
    };
  }

  window.AREA_INFOCARD = { create, credits };
})();
