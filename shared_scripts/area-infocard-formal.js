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
//   listHtml(entries)  the section "Formalized proofs" (todo B804; user, 2 December 2026, S353: "wie alle (Link-)Listen auch hier
//             natürlich Bullettpoints, aber einheitlich braune Quadrate … Pro Formalem Beweis genau 1 Link mit vernünftigem
//             Link-Text, z.B. einfach nur "Lean", "Blueprint", "Isabelle". Das Ziel soll DIE relevante Einstiegsseite für den
//             Beweis sein. Wenn nötig eine Unterzeile (im üblichen Stil) zur Erläuterung"): a list of sources (RF.listHtml, the
//             bullets of .ik-refs) with one entry per formalization: the link text the proof assistant (at system other the
//             library, which names the system), the target x.entry (the statement page, else the proof document, the project
//             page, the source file, a tree, the source). An entry without any address is grey text. The full rows stay in
//             "► Formalization" of a proof.
//             The grey sub-line follows one rule (todo B892; user, 3 December 2026, S373: "Die Unterzeilen folgen keiner Logik
//             und Regel, sollen sie aber"; "ja" to the proposal): always three parts in this order, joined by " · ", a part
//             without a value left out:
//               1 where      the library or project, FORMAL_AI.placeOf (unambiguous display names, "distribution" for the
//                            system's own library); a library without a display name that has a blueprint is named after
//                            the blueprint (its short name in LEAN_BLUEPRINTS), else the slug stands
//               2 what       exactly one phrase from level and match (WHAT): level partial "in progress"; else match same
//                            "complete proof", general "more general statement", special matchShort or "special case", part
//                            matchShort or "part of the statement"
//               3 who, when  "AI-generated" when ai is set (a formalization written by an AI system), then the year:
//                            "AI-generated, 2026"
//             The order of the entries (RANK, stable within a rank): complete proofs (complete with match same or general),
//             then running projects (level partial) and blueprints without an entry of their own project, then special cases
//             and parts (complete with match special or part), last related blueprints. A blueprint stands directly under the
//             entry in Lean of its own project, link text "Blueprint", sub-line the place of that entry.
//   The blueprints (todo B653.4, user's decision 1, 23 November 2026: "Unter ► Lean eine graue Zeile Blueprint: ‹Projekt› mit Link
//   auf die Webseite und auf den Abhängigkeitsgraphen des Blueprints; ohne Formalisierung Blueprint (in progress); kein eigener
//   Abschnitt"): a theorem with the tag lean-blueprint gets each blueprint of LEAN_BLUEPRINTS (lean-blueprints.js, written by
//   tests/make-lean-blueprints.js) at the formalization in Lean of its own project (todo B892): the entry one of whose addresses
//   (links, trees) has the same project root as the blueprint's url or graph (rootOf: a page on <owner>.github.io/<repo> and
//   github.com/<owner>/<repo> are the same project; else host and first path segment). A blueprint without such an entry, and
//   every related blueprint, goes into an entry "Lean" of its own with inProgress true (fold rows "Blueprint (in progress): …"
//   or "Related blueprint: …"). A conjecture gets no blueprint line: a blueprint that names it proves something else. An entry
//   carries them as blueprints [{ short, url, graph, related }] and inProgress.
// Pure: no DOM, no state.
//   window.AREA_INFOCARD_FORMAL.create({ RF, FA, fold, LB? }) -> { entries(t), oneToOne(t, q), entryOf(t, f), foldHtml, listHtml, siteOf }
//     entries(t, key)     entry[] in the order of the data, the entries "Lean" of blueprints without a project entry last; key: the key of the statement (a blueprint that lists it in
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
  // the project root of an address (todo B892): <owner>.github.io/<repo> and github.com/<owner>/<repo> give the same root
  // "gh:<owner>/<repo>"; else host and first path segment; lower case
  const rootOf = (u) => {
    const m = /^https?:\/\/(?:www\.)?([^/?#]+)\/?([^/?#]*)\/?([^/?#]*)/i.exec(String(u || ""));
    if (!m) return "";
    const host = m[1].toLowerCase(), a = m[2].toLowerCase(), b = m[3].toLowerCase();
    if (/\.github\.io$/.test(host)) return "gh:" + host.slice(0, -10) + "/" + a;
    if (host === "github.com") return a && b ? "gh:" + a + "/" + b : "";
    return host + "/" + a;
  };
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
      const title = (f.system === "other" && str(FA.libraryName(f.library)) ? cap(FA.libraryName(f.library)) : nameIn(FA.SYSTEMS, f.system)) || (str(f.decl) ? f.decl : q && str(q.name) ? q.name : t.name);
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
      // the page with the code of the formalization for the line of "Formalized proofs" (todo B804)
      const byKind = (k) => FA.linksOf(f).find((l) => l.kind === k && str(l.url));
      const entryLink = byKind("statement") || byKind("document") || byKind("project") || byKind("source") || null;
      const entry = entryLink ? entryLink.url : more.length ? more[0].url : "";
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
      const facts = { status: FA.effectiveLevel(f), level: f.level, match: f.match && f.match !== "same" ? f.match : "", matchShort: str(f.matchShort) ? f.matchShort : "",
        matchNote: str(f.matchNote) ? f.matchNote : "", place: FA.placeOf(f), ai, who: f.who || "", year: f.year != null ? String(f.year) : "" };
      // the project roots of the addresses of the entry, for the blueprint of its project (todo B892)
      const roots = FA.linksOf(f).map((l) => l.url).concat((Array.isArray(f.trees) ? f.trees : []).map((x) => x && x.url)).map(rootOf).filter(Boolean);
      return { title, system: f.system || "", slug: f.library || "", library: FA.libraryName(f.library) || "", decl: str(f.decl) ? f.decl : "", rows, button, entry, facts, roots };
    }
    const entries = (t, key) => {
      // an entry of special cases or a part beside an entry of the statement in the same library (the exception of todo B892:
      // Mathlib states Fermat's Last Theorem and proves n = 3 and n = 4) is not shown (todo B1269; user, 15 December 2026: "Die
      // LEAN-Formalisierungen für die Special cases werden für FLT einfach nicht angezeigt (der komplette Eintrag nicht)")
      const beside = (f) => ["part", "special"].includes(f.match) && (t.formal || []).some((g) => g && g !== f && g.system === f.system && g.library === f.library && g.level === "statement");
      const E = FA.provedFormally(t).filter((f) => !beside(f)).map((f) => entryOf(t, f));
      E.forEach((x) => { if (x.library && x.library !== x.title && E.filter((y) => y.title === x.title).length > 1) x.title += ", " + x.library; });
      // the blueprints of the statement in the first fold in Lean, else in a fold "Lean" of their own (todo B653.4)
      const tags = (t && t.tags) || {}, P = LB();
      const bps = (Array.isArray(tags["lean-blueprint"]) ? tags["lean-blueprint"] : []).filter((id) => P[id]).map((id) => ({ id, short: P[id].short, url: P[id].url, graph: P[id].graph, related: !!key && Array.isArray(P[id].related) && P[id].related.includes(key) }));
      if (bps.length && t.kind !== "conjecture") {
        // each blueprint at the entry in Lean of its own project (todo B892), else in an entry "Lean" of its own
        const alone = [], related = [];
        bps.forEach((b) => {
          if (b.related) { related.push(b); return; }
          const r = [rootOf(b.url), rootOf(b.graph)].filter(Boolean), home = E.find((x) => x.system === "lean" && x.roots && x.roots.some((y) => r.includes(y)));
          if (home) {
            Object.assign(home, { blueprints: (home.blueprints || []).concat(b), inProgress: false });
            // a project without a display name of its library is named after its blueprint ("pfr" → "PFR")
            if (home.facts && home.facts.place === home.slug && !Object.prototype.hasOwnProperty.call(FA.LIBRARY_NAMES, home.slug) && str(b.short)) home.facts.place = b.short;
          }
          else alone.push(b);
        });
        const own = (B) => ({ title: nameIn(FA.SYSTEMS, "lean") || "Lean", system: "lean", library: "", decl: "", rows: [], button: null, blueprints: B, inProgress: true });
        if (alone.length) E.push(own(alone));
        if (related.length) E.push(own(related));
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
      Declaration: "The name of the statement in the proof assistant",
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
    // an external address through the one drawer of external links (STYLEGUIDE.md H5, H7; todo B1132)
    const linkHtml = (r, cls) => /^(?:https?:)?\/\//i.test(r.url) ? RF.externalLink(r.url, breakable(r.text), { cls, tip: r.tip || r.url })
      : `<a${cls ? ' class="' + cls + '"' : ""} href="${esc(r.url)}" target="_blank" rel="noopener" title="${esc(r.tip || r.url)}">${breakable(r.text)}</a>`;
    const rowHtml = (r) => {
      if (r.note) return `<div class="ik-formal-notiz"><div class="ik-leise">Note: ${esc(r.note)}</div></div>`; // todo B871: no fold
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
    // the entries of "Formalized proofs" (todo B804, S353) as citations for RF.listHtml: title the proof assistant, url the entry
    // page of the formal proof, labels the three parts of the grey line (todo B892, see the head of this file), the declaration
    // and the note on the match in the tooltip
    const WHAT = (F) => F.level === "partial" ? "in progress" : F.match === "special" ? F.matchShort || "special case"
      : F.match === "part" ? F.matchShort || "part of the statement" : F.match === "general" ? "more general statement" : "complete proof";
    const WHEN = (F) => [F.ai ? "AI-generated" : "", F.year || ""].filter(Boolean).join(", ");
    const sublineOf = (x) => { const F = x.facts || {}; return [F.place || "", WHAT(F), WHEN(F)].filter(Boolean); };
    // the rank of an entry in the list: complete proofs, running projects (and blueprints without a project entry), special cases
    // and parts, related blueprints
    const RANK = (x) => x.inProgress ? ((x.blueprints || []).every((b) => b.related) ? 3 : 1)
      : (x.facts || {}).level === "partial" ? 1 : ["special", "part"].includes((x.facts || {}).match) ? 2 : 0;
    function citesOf(x) {
      const F = x.facts || {}, name = x.system === "other" ? x.title : nameIn(FA.SYSTEMS, x.system) || x.title;
      // a proof in Mathlib: the pill "Read here" with the sign ⊢ of the button "⊢ Lean" of the statement (todo B1272, S559: "dasselbe
      // Lean-Symbol wie für Statement, nicht das Buch"; S510; user, 12 December 2026: "Proof -> Read here,
      // auch rechts ausrichten") opens the Lean card with its proof (todo B1175; "Am Formalized proof soll ein eigener Link + Panel hängen")
      const pill = x.system === "lean" && x.slug === "mathlib" && x.decl
        ? ` <a href="#" class="ik-graph-link ik-lean-beweis" data-decl="${esc(x.decl)}" title="The proof in Lean 4, from the source of Mathlib"><span class="ik-lean-zeichen" aria-hidden="true">⊢</span>Read here</a>` : "";
      const own = x.entry || x.rows.length ? [{ title: name, url: x.entry, page: x.entry, tip: [x.decl, F.matchNote, x.entry].filter(Boolean).join(" · "),
        labels: sublineOf(x), pill }] : [];
      // the sub-line of a blueprint: the place of the entry of its project, else its short name
      const bps = (Array.isArray(x.blueprints) ? x.blueprints : []).map((b) => ({ title: b.related ? "Related blueprint" : "Blueprint", url: b.url, page: b.url,
        tip: "The blueprint: " + b.url, labels: [(!x.inProgress && F.place) || b.short].filter(Boolean) }));
      return own.concat(bps);
    }
    const listHtml = (E) => RF.listHtml(E.map((x, i) => [RANK(x), i, x]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).flatMap((y) => citesOf(y[2])));
    return { entries, oneToOne, entryOf, foldHtml, listHtml, citesOf, siteOf };
  }
  const API = { create };
  if (typeof window !== "undefined") window.AREA_INFOCARD_FORMAL = API;
  if (typeof module !== "undefined") module.exports = API;
})();
