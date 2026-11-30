// The entries of the section "Formalized proofs" of the card of a statement and of "► Formalization" of one of its written
// proofs (todo B607.5; todo B625, 23 November 2026, user: "Unter formalized proofs: Jeden als Unterrubrik aufklappen um mehr
// Info zu sehen, jede Zeile mit Erklärung versehen … Ganz unten dann (wie bei den written proofs): Link auf die Website
// (ähnlich gestaltet wie [Proof graph], aber mit Symbol für extern versehen"). One entry per entry of formal that proves the
// statement at least in part (FORMAL_AI.provedFormally; a formalization of the statement only is not shown, todo B608).
//   entryOf(t, f) -> { title, decl, rows, button }
//     title   decl; without decl the name of the proof named in proof; else the name of the statement (plain text, no link)
//     rows    one labelled line per fact, only lines with a value, in this order: "Proof assistant" (SYSTEMS), "Library"
//             (FORMAL_AI.libraryName), "Location" (RF.whereOf of the address of the button: the module of the Mathlib docs, the
//             file on GitHub, else the host), "Author" or "Authors" (who), "AI system" (ai), "Year", "Status" (LEVELS, of FORMAL_AI.effectiveLevel),
//             "Checked by" (checkedBy in words, CHECKED_WORDS), "Match" only when match is not "same" (MATCH_WORDS) with
//             matchNote as a grey line below it, "AI proof" (FORMAL_AI.aiLine, only at a proof with formalOnly), then every
//             further address of links ("<kind>: <RF.whereOf>"), of trees ("<kind>: <scope>") and of source ("Found in:
//             <title>") as a link; the same address only once. A row is { label, text, url?, tip? } or { note } (a grey line)
//     button  the first address of links, else of trees, else source.url: { url, text "Open in <site>" (siteOf), tip the
//             address }; null without any address
//   foldHtml(x, key, caption)  the one drawer of an entry (R3): a fold of the card (fold of area-infocard.js, closed at the
//             start) with the summary caption or, without caption, the title; inside the rows (label grey, value normal) and
//             last the button, a bordered pill like "Show proof graph" with a small external-link sign after its text, a new
//             tab, rel noopener. With caption ("► Formalization" in the block of a proof) the first row is "Declaration: <decl>"
//   listHtml(entries, keyOf)   the folds of the section "Formalized proofs" (div.ik-formal-liste), keyOf(i) the key of fold i
//   The blueprints (todo B653.4, user's decision 1, 23 November 2026: "Unter ► Lean eine graue Zeile Blueprint: ‹Projekt› mit Link
//   auf die Webseite und auf den Abhängigkeitsgraphen des Blueprints; ohne Formalisierung Blueprint (in progress); kein eigener
//   Abschnitt"): a theorem with the tag lean-blueprint gets in the first fold of a formalization in Lean one grey line per
//   project, "Blueprint: <short name>, dependency graph", both links to the pages of LEAN_BLUEPRINTS (lean-blueprints.js, written
//   by tests/make-lean-blueprints.js); without such a formalization entries() adds a fold "Lean" with only the lines
//   "Blueprint (in progress): …". A conjecture gets no blueprint line: a blueprint that names it proves something else. An entry carries them as blueprints [{ short, url, graph }] and inProgress.
// Pure: no DOM, no state.
//   window.AREA_INFOCARD_FORMAL.create({ RF, FA, fold, LB? }) -> { entries(t), oneToOne(t, q), entryOf(t, f), foldHtml, listHtml, siteOf }
//     entries(t, key)     entry[] in the order of the data; key: the key of the statement (a blueprint that lists it in
//                   related gets the line "Related blueprint", todo B653.4; user, 23 November 2026: "ja")
//     oneToOne(t, q) the entry of the formalization that follows the proof q one to one (FORMAL_AI.oneToOne), or null
//     fold           fold(key, cls, summary, body) of area-infocard.js; without it foldHtml and listHtml are not usable
//     LB             the projects of LEAN_BLUEPRINTS (default window.LEAN_BLUEPRINTS); without it no blueprint lines
// Loaded after formal-ai.js and area-infocard-refs.js, before area-infocard.js; in Node through vm (tests/test-infocard-formal.js).
(function () {
  "use strict";
  const str = (v) => typeof v === "string" && v.trim() !== "";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const nameIn = (T, k) => { const x = (T || []).find((y) => y.key === k); return x ? x.name : k || ""; };
  const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);
  // the state of the check as the value of "Checked by" (glossary "Stand der Prüfung einer Formalisierung")
  const CHECKED_WORDS = { kernel: "the maintainers of the library", author: "the author only", independent: "others" };
  // the values of match other than "same" (graphs/DATENMODELL.md 2.3)
  const MATCH_WORDS = { general: "a more general statement", part: "a part of the statement", special: "a special case" };
  // the sites of the button by host (and path); a page on GitHub is named after its library or system
  const SITES = [
    [/^leanprover-community\.github\.io\/mathlib4_docs\//, "Mathlib docs"], [/^isa-afp\.org\//, "Archive of Formal Proofs"],
    [/^us\.metamath\.org\//, "Metamath Proof Explorer"], [/^cs\.ru\.nl\/~freek\/100\//, "Formalizing 100 Theorems"],
    [/^mizar\.uwb\.edu\.pl\//, "Mizar Mathematical Library"], [/^isabelle\.in\.tum\.de\/library\//, "Isabelle library"],
    [/^acl2\.org\/doc\//, "ACL2 documentation"],
  ];
  function create(deps) {
    const { RF, FA, fold } = deps;
    const LB = () => deps.LB || (typeof window !== "undefined" && window.LEAN_BLUEPRINTS) || {};
    const proofOf = (t, id) => (Array.isArray(t.proofs) ? t.proofs : []).find((q) => q && q.id === id) || null;
    // the site the button opens: a known site by its address, else on GitHub the library (or the system when the library is
    // the system's own), else the library when it has a display name, else the host
    function siteOf(url, f) {
      const m = /^https?:\/\/(?:www\.)?([^?#]*)/.exec(String(url || "")), path = m ? m[1].toLowerCase() : "";
      const hit = SITES.find(([re]) => re.test(path));
      if (hit) return hit[1];
      const lib = f && FA.LIBRARY_NAMES && Object.prototype.hasOwnProperty.call(FA.LIBRARY_NAMES, f.library) ? FA.LIBRARY_NAMES[f.library] : "";
      const own = f && f.library === f.system ? nameIn(FA.SYSTEMS, f.system) : "";
      if (/^github\.com\//.test(path)) return lib || own || "GitHub";
      return lib || own || RF.whereOf(url);
    }
    function entryOf(t, f) {
      const q = f.proof ? proofOf(t, f.proof) : null;
      // the title is the proof assistant, not the declaration (user, 23 November 2026: "Statt der kryptischen Namen der formalized
      // Proofs den Proof assistant anzeigen und darunter Name: (oder was?)"); the declaration is the first row; entries() adds the
      // library when two formalizations of the card have the same proof assistant
      const title = nameIn(FA.SYSTEMS, f.system) || (str(f.decl) ? f.decl : q && str(q.name) ? q.name : t.name);
      const ai = f.ai && (str(f.ai.system) || str(f.ai.company)) ? (str(f.ai.system) ? f.ai.system + (str(f.ai.company) && f.ai.company !== f.ai.system ? ` (${f.ai.company})` : "") : f.ai.company) : "";
      // every address in its order: links, trees, source; the same address only once
      const seen = [], fresh = (u) => str(u) && !seen.some((v) => RF.sameUrl(u, v)) && seen.push(u);
      const more = [];
      FA.linksOf(f).forEach((l) => { if (fresh(l.url)) more.push({ label: cap(nameIn(FA.LINK_KINDS, l.kind)), text: RF.whereOf(l.url), url: l.url, tip: cap(nameIn(FA.LINK_KINDS, l.kind)) + ": " + l.url }); });
      // a tree at the same address as a link gives no second line (Metamath: the statement page is the proof step list)
      (Array.isArray(f.trees) ? f.trees : []).forEach((x) => { if (x && fresh(x.url)) more.push({ label: cap(nameIn(FA.TREE_KINDS, x.kind)), text: x.scope ? nameIn(FA.SCOPES, x.scope) : RF.whereOf(x.url), url: x.url, tip: cap(nameIn(FA.TREE_KINDS, x.kind)) + ": " + x.url }); });
      // "Found in": the source, a work of references.js, in the compact form with the link to the more exact address of the
      // source or to the work (todo B639, F3, F7); foundBy is no source and is not shown (Q3)
      const fc = f.source ? RF.citeSource(f.source, (typeof window !== "undefined" && window.GRAPH_REFERENCES) || {}) : null;
      if (fc && fresh(fc.url)) more.push({ label: "Found in", text: RF.compact(fc), url: fc.url, tip: "Where this formalization was found: " + fc.url });
      const first = more.shift() || null;
      const button = first ? { url: first.url, text: "Open in " + siteOf(first.url, f), tip: first.url } : null;
      const match = f.match && f.match !== "same" ? MATCH_WORDS[f.match] || f.match : "";
      const aiLine = q && q.formalOnly === true ? FA.aiLine(q) : null;
      const rows = [
        { label: "Library", text: FA.libraryName(f.library) },
        // the last two parts of the module as a link, the whole path in its tooltip (todo B645, 2)
        (() => { const w = button ? RF.whereOf(button.url) : "", parts = w.split("."); return { label: "Location", text: parts.length > 2 ? "…" + parts.slice(-2).join(".") : w, url: button ? button.url : "", tip: w }; })(),
        // the further addresses (source file, trees, "Found in") right after the location (user, 23 November 2026, S208: "Other
        // hat sich dazwischengemogelt, muss weg. Found in nach Location")
        ...more,
        { label: /,| and |;/.test(f.who || "") ? "Authors" : "Author", text: f.who },
        { label: "AI system", text: ai },
        { label: "Year", text: f.year != null ? String(f.year) : "" },
        // the level for the status through FORMAL_AI.effectiveLevel (todo B603.11*: complete counts as partial at match part
        // or special)
        { label: "Status", text: nameIn(FA.LEVELS, FA.effectiveLevel(f)) },
        { label: "Checked by", text: f.checkedBy ? CHECKED_WORDS[f.checkedBy] || nameIn(FA.CHECKED_BY, f.checkedBy) : "" },
        { label: "Match", text: match },
      ].filter((r) => str(r.text));
      if (match && str(f.matchNote)) rows.push({ note: f.matchNote });
      if (aiLine) rows.push({ label: "AI proof", text: aiLine });
      return { title, system: f.system || "", library: FA.libraryName(f.library) || "", decl: str(f.decl) ? f.decl : "", rows, button };
    }
    const entries = (t, key) => {
      const E = FA.provedFormally(t).map((f) => entryOf(t, f));
      E.forEach((x) => { if (x.library && x.library !== x.title && E.filter((y) => y.title === x.title).length > 1) x.title += ", " + x.library; });
      // the blueprints of the statement in the first fold in Lean, else in a fold "Lean" of their own (todo B653.4)
      const tags = (t && t.tags) || {}, P = LB();
      const bps = (Array.isArray(tags["lean-blueprint"]) ? tags["lean-blueprint"] : []).filter((id) => P[id]).map((id) => ({ id, short: P[id].short, url: P[id].url, graph: P[id].graph, related: !!key && Array.isArray(P[id].related) && P[id].related.includes(key) }));
      if (bps.length && t.kind !== "conjecture") {
        const lean = E.find((x) => x.system === "lean");
        if (lean) Object.assign(lean, { blueprints: bps, inProgress: false });
        else E.push({ title: nameIn(FA.SYSTEMS, "lean") || "Lean", system: "lean", library: "", decl: "", rows: [], button: null, blueprints: bps, inProgress: true });
      }
      return E;
    };
    function oneToOne(t, q) {
      const f = q ? FA.oneToOne(t, q.id) : null;
      return f ? entryOf(t, f) : null;
    }
    // todo B645 (user, 23 November 2026, S217): long names break only after "." and "/" (1); the note on the match folded behind
    // "► Note" (4); every label explains itself in its tooltip (5)
    const LABEL_TIPS = {
      Declaration: "The name of the theorem in the proof assistant",
      Library: "The library of formal proofs it belongs to",
      Location: "The file or module where it stands",
      Status: "How much is formalized: the whole proof, part of it, or only the statement",
      Match: "How the formal statement compares with the statement here: the same, more general, a part of it, or a special case",
      "Checked by": "Who checked the formalization",
      Blueprint: "The written plan of a project that formalizes the proof in Lean, with the graph of its results and definitions",
      "Related blueprint": "The written plan of a Lean project that formalizes a related result",
      "Blueprint (in progress)": "The written plan of a project that is formalizing the proof in Lean",
    };
    const breakable = (t) => esc(t).replace(/([./])(?=\S)/g, "$1<wbr>");
    const linkHtml = (r, cls) => `<a${cls ? ' class="' + cls + '"' : ""} href="${esc(r.url)}" target="_blank" rel="noopener" title="${esc(r.tip || r.url)}">${breakable(r.text)}${/^(?:https?:)?\/\//i.test(r.url) ? RF.EXTERNAL_SIGN || "" : ""}</a>`;
    const rowHtml = (r) => {
      if (r.note) return `<details class="ik-formal-notiz"><summary>Note</summary><div class="ik-leise">${esc(r.note)}</div></details>`;
      const value = r.url ? linkHtml(r) : breakable(r.text);
      const tip = LABEL_TIPS[r.label];
      return `<div class="ik-formal-zeile"><span class="ik-formal-label"${tip ? ` title="${esc(tip)}"` : ""}>${esc(r.label)}:</span> ${value}</div>`;
    };
    const openLinkHtml = (b) => `<div class="ik-formal-zeile">${linkHtml(b, "ik-formal-open")}</div>`;
    // one row per blueprint like the other rows, before the note (S233; user, 24 November 2026: "Blueprint wie die anderen und vor
    // Note"); only the link to the web page of the blueprint, which links to its dependency graph ("wenn der eine über den anderen
    // erreichbar ist, genügt einer")
    const blueprintRows = (x) => (Array.isArray(x.blueprints) ? x.blueprints : []).map((b) => ({ label: b.related ? "Related blueprint" : x.inProgress ? "Blueprint (in progress)" : "Blueprint",
      text: b.short, url: b.url, tip: "The blueprint: " + b.url }));
    function foldHtml(x, key, caption) {
      const own = (x.decl ? [{ label: "Declaration", text: x.decl }] : []).concat(x.rows), at = own.findIndex((r) => r.note);
      const rows = at < 0 ? own.concat(blueprintRows(x)) : own.slice(0, at).concat(blueprintRows(x), own.slice(at));
      return fold(key, "ik-formal", caption ? esc(caption) : `<span class="ik-formal-name">${esc(x.title)}</span>`, rows.map(rowHtml).join("") + (x.button ? openLinkHtml(x.button) : ""));
    }
    const listHtml = (E, keyOf) => `<div class="ik-formal-liste">${E.map((x, i) => foldHtml(x, keyOf(i))).join("")}</div>`;
    return { entries, oneToOne, entryOf, foldHtml, listHtml, siteOf };
  }
  const API = { create };
  if (typeof window !== "undefined") window.AREA_INFOCARD_FORMAL = API;
  if (typeof module !== "undefined") module.exports = API;
})();
