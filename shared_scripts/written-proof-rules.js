// The rules of the written proofs (todo B604.4; plan reports/B604 2026-11-22 Geschriebene Beweise/plan.md, sections 3.1 to
// 3.3, with the decisions of the user of 22 November 2026 at the end of section 7; glossary "geschriebener Beweis"). A written
// proof is a freely accessible text that carries out a proof of a statement. The data stand in shared_scripts/written-proofs.js
// (window.WRITTEN_PROOFS = { sources, items }), written only by tests/import-written-proofs.js; the rules stand only here.
// tests/check-written-proofs.js reports them, graphs/DATENMODELL.md 2.11 describes them.
//
//   sources   [{ id, name, url, kind }]; kind one of SOURCE_KINDS
//   items     key of the node ("t|<prefix>:<id>" statement; "c|", "m|", "y|" concept, method, theory only with via "index",
//             decision W9) -> list of entries, in the order of rank (section 3.8 of the plan), each
//     source    id of a source
//     url       the text itself (https, no search address), with the anchor of the section of the proof for web pages
//     title     as the text shows it; authors?, year? (integer)
//     lang      two letters; English first (decision W6)
//     accessed  date YYYY-MM-DD on which the text was opened
//     proof     the id of the proof of this statement ("<prefix>:<theorem>/<slug>") that the text follows exactly; proofs
//               instead when the text carries out several of our proofs completely; neither: the text belongs to the
//               statement (E3)
//     extent    complete (rule block rule-complete-proof-v1) | outline (the text calls itself a sketch or overview or only
//               describes the structure; decision W2) | statement (only the five defaults, a page without a proof section)
//     loc       place of the proof (theorem, section, page); required with complete and outline
//     quote?, note?
//     flag      a mark of the source itself: questionable, requires-proof, explain, tidy (ProofWiki); no mark for copies
//               with unclear permission, they are not taken (decision W4)
//     via       where the find came from: index (the script of the defaults), b509 (research B0 of B509 or an existing
//               reconstruction B), agent (search of B604)
//     work      key of the work in shared_scripts/references.js, once a reconstruction B has read the text or a run of
//               way B was set up for it; set only by the import
// The five defaults (decision W7): Wikipedia, ProofWiki, MathWorld, PlanetMath and the Encyclopedia of Mathematics, collected
// by a script (tests/written-proof-index.js, step 4 of the plan); only they have via "index".
//
//   window.WRITTEN_PROOF_RULES (in Node also module.exports):
//     SOURCE_KINDS, EXTENTS, VIA, FLAGS, FIELDS, REQUIRED, DEFAULT_SOURCES, LIMIT
//     entryProblems(entry, statement, ctx?)   problems of one entry; statement { key, proofs: [ids of its proofs] }; ctx
//                                             optional { sources: Set of source ids, hasWork(key) }
//     limitCount(list)                        the entries of a statement that count against the limit of three (3.2); the
//                                             pages of the five reference works never count
//     normalizeUrl(u), pageOf(u), sameText(a, b)
//     usedWorks(statementKey, variants)       Set of the works that reconstructions B of the proofs of the statement read;
//                                             variants maps "<prefix>:<theorem>/<slug>" to { A?, B?, C? }
//     splitForCard(statementKey, items, usedWorks, referenceWorkUrls)
//                                             the places of the entries on the info card (3.3 and W1'); referenceWorkUrls
//                                             [{ id, url }] the own pages of the node in the reference works of
//                                             COLLECTIONS.elsewhere
(function () {
  "use strict";
  const SOURCE_KINDS = ["wiki", "encyclopedia", "notes", "textbook", "survey", "original", "arxiv", "blog", "qa"];
  const EXTENTS = ["complete", "outline", "statement"];
  const VIA = ["index", "b509", "agent"];
  const FLAGS = ["questionable", "requires-proof", "explain", "tidy"];
  const FIELDS = ["source", "url", "title", "authors", "year", "lang", "accessed", "proof", "proofs", "extent", "loc", "quote", "flag", "via", "work", "note"];
  const REQUIRED = ["source", "url", "title", "lang", "accessed", "extent", "via"];
  const SOURCE_FIELDS = ["id", "name", "url", "kind"];
  const LIMIT = 3;
  // the five defaults, collected by script for all nodes (E1, W7)
  const DEFAULT_SOURCES = [
    { id: "wikipedia", name: "Wikipedia", url: "https://en.wikipedia.org/", kind: "wiki" },
    { id: "proofwiki", name: "ProofWiki", url: "https://proofwiki.org/", kind: "wiki" },
    { id: "mathworld", name: "Wolfram MathWorld", url: "https://mathworld.wolfram.com/", kind: "encyclopedia" },
    { id: "planetmath", name: "PlanetMath", url: "https://planetmath.org/", kind: "encyclopedia" },
    { id: "eom", name: "Encyclopedia of Mathematics", url: "https://encyclopediaofmath.org/", kind: "encyclopedia" },
  ];
  const DEFAULT_IDS = DEFAULT_SOURCES.map((s) => s.id);
  const SHORT_LINKS = /^https:\/\/(youtu\.be|bit\.ly|t\.co|tinyurl\.com|goo\.gl|ow\.ly|is\.gd|buff\.ly)\//;
  const SEARCH = [/[?&](search|q|query|search_api_fulltext)=/i, /Special:Search/i, /\/search\/?(\?|#|$)/i, /google\.[a-z.]+\/search/i];
  const text = (v) => typeof v === "string" && v.trim() !== "";
  const isObj = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  const proofsOf = (e) => (text(e.proof) ? [e.proof] : Array.isArray(e.proofs) ? e.proofs : []);

  function entryProblems(e, statement, ctx) {
    const out = [], bad = (m) => out.push(m), st = statement || { key: "", proofs: [] };
    if (!isObj(e)) return ["no object"];
    Object.keys(e).forEach((f) => { if (!FIELDS.includes(f)) bad(`unknown field ${f}`); });
    REQUIRED.forEach((f) => { if (!text(e[f])) bad(`field ${f} missing`); });
    if (text(e.url)) {
      if (!/^https:\/\//.test(e.url)) bad("url is not https://");
      if (SHORT_LINKS.test(e.url)) bad("url is a short link");
      if (SEARCH.some((re) => re.test(e.url))) bad("url is a search address");
    }
    if (text(e.extent) && !EXTENTS.includes(e.extent)) bad(`extent ${e.extent}`);
    if (text(e.via) && !VIA.includes(e.via)) bad(`via ${e.via}`);
    if (e.flag !== undefined && !FLAGS.includes(e.flag)) bad(`flag ${e.flag}`);
    if (text(e.lang) && !/^[a-z]{2}$/.test(e.lang)) bad(`lang ${e.lang}`);
    if (text(e.accessed) && !/^\d{4}-\d{2}-\d{2}$/.test(e.accessed)) bad(`accessed ${e.accessed}`);
    if (e.year !== undefined && !(Number.isInteger(e.year) && e.year >= -600 && e.year <= 2100)) bad(`year ${e.year}`);
    ["authors", "quote", "note", "work", "loc", "proof"].forEach((f) => { if (e[f] !== undefined && !text(e[f])) bad(`empty field ${f}`); });
    if ((e.extent === "complete" || e.extent === "outline") && !text(e.loc)) bad(`loc missing (required with extent ${e.extent})`);
    if (e.extent === "statement" && !(e.via === "index" && DEFAULT_IDS.includes(e.source))) bad("extent statement only for the five defaults (via index)");
    if (e.via === "index" && text(e.source) && !DEFAULT_IDS.includes(e.source)) bad(`via index only for the five defaults, not for source ${e.source}`);
    if (e.proof !== undefined && e.proofs !== undefined) bad("proof and proofs together");
    if (e.proofs !== undefined && !(Array.isArray(e.proofs) && e.proofs.length >= 2 && e.proofs.every(text) && new Set(e.proofs).size === e.proofs.length))
      bad("proofs must list at least two different proofs");
    const own = new Set(st.proofs || []);
    proofsOf(e).forEach((p) => { if (text(p) && !own.has(p)) bad(`${p} is not a proof of ${st.key}`); });
    if (/^[cmy]\|/.test(st.key || "") && text(e.via) && e.via !== "index") bad(`a concept, method or theory has entries only via index, not via ${e.via}`);
    if (ctx && ctx.sources && text(e.source) && !ctx.sources.has(e.source)) bad(`source ${e.source} is not defined`);
    if (ctx && ctx.hasWork && text(e.work) && !ctx.hasWork(e.work)) bad(`work ${e.work} is not in references.js`);
    return out;
  }

  // section 3.2: the first entry with a given proof and extent complete is free; every other entry counts, except the pages of
  // the five reference works (source in DEFAULT_IDS), which never count, whatever their via (decision of 22 November 2026)
  function limitCount(list) {
    const free = new Set();
    let n = 0;
    (list || []).forEach((e) => {
      if (!isObj(e) || e.via === "index" || DEFAULT_IDS.includes(e.source)) return;
      if (text(e.proof) && e.extent === "complete" && !free.has(e.proof)) { free.add(e.proof); return; }
      n++;
    });
    return n;
  }

  const decode = (s) => { try { return decodeURIComponent(s); } catch (err) { return s; } };
  // the address in one form: https, host in lower case without www., no slash at the end, MediaWiki addresses with title
  // and oldid as /wiki/<title>, arXiv without version; the anchor stays
  function normalizeUrl(u) {
    let s = String(u == null ? "" : u).trim();
    const hash = s.indexOf("#"), anchor = hash >= 0 ? s.slice(hash) : "";
    if (hash >= 0) s = s.slice(0, hash);
    const m = /^([a-z][a-z0-9+.-]*):\/\/([^/?]+)([^?]*)(\?.*)?$/i.exec(s);
    if (!m) return s + anchor;
    let scheme = m[1].toLowerCase(), host = m[2].toLowerCase(), pathPart = m[3] || "", query = m[4] || "";
    if (scheme === "http") scheme = "https";
    host = host.replace(/^www\./, "");
    if ((host === "proofwiki.org" || /(^|\.)wikipedia\.org$/.test(host)) && /^\/w\/index\.php$/.test(pathPart)) {
      const t = /[?&]title=([^&]*)/.exec(query);
      if (t) { pathPart = "/wiki/" + encodeURI(decode(t[1].replace(/\+/g, "_")).replace(/ /g, "_")); query = ""; }
    }
    if (host === "arxiv.org") {
      const a = /^\/(abs|pdf)\/(.+?)(v\d+)?(\.pdf)?$/.exec(pathPart);
      if (a) pathPart = "/abs/" + a[2];
    }
    pathPart = pathPart.replace(/\/+$/, "");
    return scheme + "://" + host + pathPart + query + anchor;
  }
  const pageOf = (u) => normalizeUrl(u).replace(/#.*$/, "");
  const sameText = (a, b) => text(a) && text(b) && pageOf(a) === pageOf(b);

  function usedWorks(statementKey, variants) {
    const out = new Set(), id = String(statementKey || "").replace(/^t\|/, "");
    Object.keys(variants || {}).forEach((p) => {
      if (p.slice(0, p.indexOf("/")) !== id) return;
      // the texts read by B and by BP (the Lean blueprint, todo B653.4)
      for (const k of ["B", "BP"]) { const B = variants[p] && variants[p][k], w = B && B.source && B.source.work; if (text(w)) out.add(w); }
    });
    return out;
  }

  // W1' (user, 22 November 2026): a page that a reconstruction B has read stands under "References" of the proof (link to the
  // section of the proof) and under "References" of the statement (link to the page); every other page stands exactly once
  // under "See also" of the statement.
  //   references  [{ entry, atProof: { proofs, url }, atStatement: { url } | null, samePage: [entries] }] for the entries whose
  //               work lies in usedWorks; atStatement is null for a second entry of a page already placed at the statement;
  //               samePage: entries of the same page that no reconstruction B has read (they stand nowhere else)
  //   seeAlso     [{ url, title, entries }] one line per page, url the page itself without anchor (todo B692.10; user, 24
  //               November 2026, S244: "dass hier nur der ProofWiki-Link und ‚ProofWiki‘ darunter stünde. WICHTIG!!"); its
  //               group on the card follows the kind of its source (area-infocard-sources.js, todo B607.6)
  //   hiddenReferenceWorks  ids of referenceWorkUrls whose page is one of these pages; the line of the reference work is not
  //               shown, so that no page stands twice
  function splitForCard(statementKey, items, used, referenceWorkUrls) {
    const list = (Array.isArray(items) ? items : []).filter(isObj), works = used || new Set();
    const references = [], seeAlso = [], placed = new Map();
    list.forEach((e) => {
      if (!(text(e.work) && works.has(e.work))) return;
      const page = pageOf(e.url), first = !placed.has(page);
      const r = { entry: e, atProof: { proofs: proofsOf(e).slice(), url: e.url }, atStatement: first ? { url: page } : null, samePage: [] };
      if (first) placed.set(page, r);
      references.push(r);
    });
    const groups = new Map();
    list.forEach((e) => {
      if (text(e.work) && works.has(e.work)) return;
      const page = pageOf(e.url);
      if (placed.has(page)) { placed.get(page).samePage.push(e); return; }
      if (!groups.has(page)) { const g = { url: page, title: e.title, entries: [] }; groups.set(page, g); seeAlso.push(g); }
      groups.get(page).entries.push(e);
    });
    const pages = new Set([...placed.keys(), ...groups.keys()]);
    const hiddenReferenceWorks = (Array.isArray(referenceWorkUrls) ? referenceWorkUrls : [])
      .filter((w) => w && text(w.url) && pages.has(pageOf(w.url))).map((w) => w.id);
    return { references, seeAlso, hiddenReferenceWorks };
  }

  // problems of a source of WRITTEN_PROOFS.sources
  function sourceProblems(s) {
    const out = [];
    if (!isObj(s)) return ["no object"];
    SOURCE_FIELDS.forEach((f) => { if (!text(s[f])) out.push(`field ${f} missing`); });
    Object.keys(s).forEach((f) => { if (!SOURCE_FIELDS.includes(f)) out.push(`unknown field ${f}`); });
    if (text(s.kind) && !SOURCE_KINDS.includes(s.kind)) out.push(`kind ${s.kind}`);
    if (text(s.url) && !/^https:\/\//.test(s.url)) out.push("url is not https://");
    return out;
  }

  const API = { SOURCE_KINDS, EXTENTS, VIA, FLAGS, FIELDS, REQUIRED, SOURCE_FIELDS, LIMIT, DEFAULT_SOURCES, entryProblems, sourceProblems, limitCount,
    normalizeUrl, pageOf, sameText, usedWorks, splitForCard, proofsOf };
  if (typeof window !== "undefined") window.WRITTEN_PROOF_RULES = API;
  if (typeof module !== "undefined") module.exports = API;
})();
