// The one citation format of every info card of areas.html (todo B639; plan reports/B639 2026-11-23 Zitationsformat/plan.md;
// before it the one drawer of entries of todos B515, B607.5, B622, B633, which it replaces). Every source shown on the page or
// in the export stands in one of two forms, full or compact, made only by the functions here (R3). No state and no DOM.
//   Every form of a source in the data becomes the normal form Cite = { title, who, year, classic, loc, url, page, tip, quote }
//   (who the authors in full or a site, classic the classical citation of an original paper, loc the short place, url the
//   link with anchor, page the address without anchor, tip the tooltip of the title, quote the quote of the entry):
//     citeWork(works, key, loc?, quote?)   a work of GRAPH_REFERENCES
//     citeOriginal(o, journals)            an entry of originalPaper (journals = window.JOURNAL_ABBREVIATIONS)
//     citeWritten(e, works, sources, at?)  an entry of WRITTEN_PROOFS (E3: title, authors, year and address of its work);
//                                          at { url?, locs? } for its page with the places of all entries of the same text
//     citeExposition(x, sources)           a video or interactive page (the length as the place, F4)
//     citeSite(site, name, own)            a reference work of COLLECTIONS.elsewhere at own, the address of the page of the
//                                          node; null without it (no search, todo B1306); site the id of the work
//     citeSource(src, works)               the field source { work, url?, loc? } of formal, ai, acceptance and the lists
//   with surnames(authors) (F1: names in full, "and", from three on "et al.", groups whole, "X contributors" the site X),
//   shortLoc(raw, url) (pages or slides, else theorem or section, a heading in quotation marks on a web page), anchorOf(url,
//   raw) -> { url, how } (F2), classicOf(o, journals) and periodOf(periods, year) (the abbreviation of a journal for a year).
//   Drawn only by
//     full(c, fmt)    the full form: "html" the title as the link with EXTERNAL_SIGN (grey text without an address) and one
//                     grey line "who, year, classic, place" below it, without brackets (Q1 A), the quote and the citation as the
//                     tooltip of the entry; "text" "Title (who, year, classic, place)"; "markdown" "*Title* (…). <url>"
//     compact(c)      the compact form "Title (who, year)", no link, no place, no classical citation
//     dedupe(cites)   the same page with the same place once; without a page the same title and authors once
//     listHtml(cites) (div.ik-liste.ik-refs, "" without cites), groupsHtml([{ id, caption, cites }], fold?, capHtml?) (each group with
//                     cites; with fold(key, cls, summary, body) of area-infocard.js a folded sub-rubric "see-also-<id>" of class
//                     ik-gruppe, folded at first like every sub-rubric of the card (styleguide I3, todo B695); without fold a grey
//                     caption div.ik-sub before the list, the caption through capHtml(text) (default esc; todo B897
//                     passes richHtml for the names of proofs); "" when all are empty)
//     proofRefs(originals, read)  the one list "► References" of the block of a proof (todo B692.9; user, 24 November 2026: "ja"
//                     to the proposal of the coordinator): the original papers (dedupe), each with the label "original paper",
//                     then the text read by the reconstruction (read = { cite, original } of AREA_INFOCARD_SOURCES.proofReference,
//                     or null) with the label "source of the proof graph"; the text read on the page of an original paper joins
//                     that entry (both labels). A Cite may carry labels: full draws them small at the end of its grey line,
//                     separated by " · "
//   Helpers also used elsewhere: EXTERNAL_SIGN (also in the buttons "Open in …"), siteOf(authors), capLine(text) (a capital
//   first letter unless the first word is in code style or a single letter as a variable; todo B633), titleFromUrl(url) ({ title,
//   loc } of a page of a wiki), sameUrl(a, b), urlOf(x) (the first address of an entry with links), whereOf(url) (where an
//   address leads: the module of the Mathlib docs, repository and path on GitHub, else the host).
// Loaded before area-infocard.js (list extra of tests/make-overview.js); in Node through vm or require (tests/test-infocard-cite.js).
(function () {
  "use strict";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const str = (v) => typeof v === "string" && v.trim() !== "";
  // authors that stand for a site: the site is the author, the year (the edition read) is left out
  const siteOf = (authors) => { const m = /^(.+?) (?:contributors|authors)$/.exec(String(authors || "").trim()); return m ? m[1] : null; };
  const CODE_WORD = /^(?:\S*(?:[a-z][A-Z]|[._/]\S)|[a-z](?=[^A-Za-z\s]|\s+[^A-Za-z\s]))/;
  const capLine = (s) => { s = String(s == null ? "" : s); return !s || CODE_WORD.test(s) ? s : s.charAt(0).toUpperCase() + s.slice(1); };
  const decode = (s) => { try { return decodeURIComponent(s); } catch (e) { return s; } };
  function titleFromUrl(url) {
    const m = /^https?:\/\/[^/]+\/(?:wiki|nlab\/show)\/([^?#]+)(?:#(.*))?$/.exec(String(url || ""));
    if (!m) return null;
    const words = (s) => decode(s).replace(/[_+]/g, " ").trim();
    return { title: words(m[1]), loc: m[2] ? words(m[2]) : "" };
  }
  const norm = (u) => decode(String(u || "")).replace(/^http:/, "https:").replace(/\/+$/, "").toLowerCase();
  const sameUrl = (a, b) => !!a && !!b && norm(a) === norm(b);
  const urlOf = (x) => (x && Array.isArray(x.links) && x.links[0] && x.links[0].url) || "";
  function whereOf(url) {
    const m = /^https?:\/\/([^/?#]+)([^?#]*)/.exec(String(url || ""));
    if (!m) return "";
    const host = m[1].toLowerCase().replace(/^www\./, ""), parts = m[2].split("/").filter(Boolean).map(decode);
    if (host === "leanprover-community.github.io" && parts[0] === "mathlib4_docs" && parts.length > 1) return parts.slice(1).join(".").replace(/\.html$/, "");
    if (host === "github.com" && parts.length >= 2) return [parts[1]].concat(/^(blob|tree|raw)$/.test(parts[2] || "") ? parts.slice(4) : parts.slice(2)).join("/");
    return host;
  }
  // the period of a journal for a year (todo B639): periods [{ short, from, to, zbmath }] of one line of zbMATH Open (a
  // renamed journal has an entry per name); the period containing the year, else the latest that begins before it, else the first
  function periodOf(periods, year) {
    const P = Array.isArray(periods) ? periods : [], y = Number(year);
    if (!P.length) return null;
    if (!Number.isFinite(y)) return P[P.length - 1];
    const inside = P.filter((p) => (p.from == null || p.from <= y) && (p.to == null || y <= p.to));
    if (inside.length) return inside[inside.length - 1];
    const before = P.filter((p) => p.from != null && p.from <= y);
    return before.length ? before[before.length - 1] : P[0];
  }
  // ---- the normal form of a citation (todo B639, plan reports/B639 2026-11-23 Zitationsformat/plan.md, task 5, E1)
  // the authors with their names in full (F1; S515): remarks in brackets left out; two with "and", from three on the first with
  // "et al."; "X contributors" is the site X
  function surnames(authors) {
    const a = String(authors == null ? "" : authors).replace(/\s*\([^)]*\)/g, "").trim();
    if (!a) return "";
    const site = siteOf(a);
    if (site) return site;
    let etAl = false;
    const L = a.split(/\s*;\s*|\s*,\s*(?:and\s+)?|\s+and\s+/).map((x) => x.trim()).filter(Boolean)
      .map((x) => { if (/\s+et al\.?$/.test(x)) { etAl = true; return x.replace(/\s+et al\.?$/, ""); } return x; });
    // the names in full, not only the surname (S515; user, 12 December 2026: "Autornamen hier und überall sonst AUSGESCHRIEBEN,
    // nicht nur Nachname")
    const S = L;
    return S.length >= 3 || (etAl && S.length) ? S[0] + " et al." : S.join(" and ");
  }
  const isWeb = (url) => /^https?:/.test(url || "") && !/\.(?:pdf|ps|djvu)(?:$|[?#])/i.test(url);
  const FILE_PAGE = /,?\s*\(?file pp?\.\s*\d+(?:\s*[-–]\s*\d+)?\)?/g;
  // the section headings of a place: in quotation marks, else after "section"
  function sectionsOf(raw) {
    const s = String(raw || "");
    const q = [...s.matchAll(/(?:^|[\s(])['“"](.+?)['”"](?=[\s,;.)]|$)/g)].map((m) => m[1]);
    if (q.length) return q;
    const m = /\bsection\s+([^;(,]+?)\s*(?:\(|;|,|$)/i.exec(s);
    return m ? [m[1].trim()] : [];
  }
  const ABBR = { theorem: "Thm.", thm: "Thm.", lemma: "Lemma", proposition: "Prop.", prop: "Prop.", corollary: "Cor.", cor: "Cor." };
  const range = (a, b) => (b && b !== a ? `${a}–${b}` : `${a}`);
  function merge(xs) {
    const S = xs.slice().sort((p, q) => p[0] - q[0] || p[1] - q[1]), out = [];
    S.forEach(([a, b]) => { const l = out[out.length - 1]; if (l && a <= l[1] + 1) l[1] = Math.max(l[1], b); else out.push([a, b]); });
    return out;
  }
  const numbered = (one, many, xs) => { const M = merge(xs); return (M.length === 1 && M[0][0] === M[0][1] ? one : many) + " " + M.map(([a, b]) => range(a, b)).join(", "); };
  // the place in short form (task 5): pages or slides of the printed text ("file p. N" only for the link), else the number of a
  // theorem or a section; for a web page a section heading in quotation marks, the one beginning with "Proof" first; "" when
  // the place names none of these. The data of the place are never rewritten.
  function shortLoc(raw, url) {
    const s = String(raw || "").replace(FILE_PAGE, "");
    if (!s.trim()) return "";
    if (isWeb(url)) {
      let secs = sectionsOf(s);
      if (!secs.length && s.trim().length <= 25 && !/\d{3,}/.test(s)) secs = [s.trim()];
      const proofs = secs.filter((x) => /^Proof\b/.test(x)), use = [...new Set(proofs.length ? proofs : secs.slice(0, 1))];
      return use.map((x) => `“${x}”`).join(", ");
    }
    const pages = [], slides = [];
    for (const m of s.matchAll(/\b(pp\.|p\.|slides|slide)\s*(\d+)(?:\s*[-–]\s*(\d+))?/gi)) (/^slide/i.test(m[1]) ? slides : pages).push([+m[2], +(m[3] || m[2])]);
    if (slides.length) return numbered("slide", "slides", slides);
    if (pages.length) return numbered("p.", "pp.", pages);
    const t = /\b(Theorem|Thm\.|Lemma|Proposition|Prop\.|Corollary|Cor\.)\s*([\dIVX]+(?:\.\d+)*)/i.exec(s);
    if (t) return `${ABBR[t[1].replace(".", "").toLowerCase()]} ${t[2]}`;
    const sec = /\bSections?\s+(\d+(?:\.\d+)*)(?:\s*[-–]\s*(\d+(?:\.\d+)*))?/i.exec(s);
    if (sec) return "§" + range(sec[1], sec[2]);
    const para = /§\s*([\d.]*\d)/.exec(s);
    if (para) return `§${para[1]}`;
    return s.trim().length <= 12 ? s.trim() : "";
  }
  // the link to the place where the address allows it reliably (F2): a section of a page of Wikipedia or ProofWiki, the page
  // of a PDF file named "file p. N"; an anchor in the data stays
  function anchorOf(url, raw) {
    const u = String(url || "");
    if (!u) return { url: "", how: "" };
    if (u.includes("#")) return { url: u, how: "" };
    const r = String(raw || "");
    if (/^https?:\/\/(?:en\.wikipedia\.org|proofwiki\.org)\/wiki\//.test(u)) {
      const secs = sectionsOf(r), sec = secs.find((x) => /^Proof\b/.test(x)) || secs[0];
      if (sec) return { url: u + "#" + encodeURIComponent(sec.replace(/ /g, "_")).replace(/%2C/g, ","), how: `section “${sec}”` };
    }
    if (/\.pdf$/i.test(u)) { const m = /file pp?\.\s*(\d+)/.exec(r); if (m) return { url: u + "#page=" + m[1], how: `page ${m[1]} of the file` }; }
    return { url: u, how: "" };
  }
  // the classical citation of an original paper (Q2 A): the journal abbreviated after zbMATH Open for the year of the paper
  // (journals = window.JOURNAL_ABBREVIATIONS, periodOf), volume, pages; a book only the place of its publisher (field place, in
  // today's English form, "Padua"; todo B695, styleguide Q7), "" without place and for a free where
  function classicOf(o, journals) {
    if (!o) return "";
    if (str(o.journal)) { const p = periodOf((journals || {})[o.journal], o.year); return `${p && str(p.short) ? p.short : o.journal} ${o.volume}, ${o.pages}`; }
    return str(o.publisher) && str(o.place) ? o.place : "";
  }
  const yearOf = (y) => (y != null && y !== "" ? String(y) : "");
  const pageOf = (u) => String(u || "").replace(/#.*$/, "");
  const cite = (c) => Object.assign({ title: "", who: "", year: "", classic: "", loc: "", url: "", page: "", tip: "", quote: "" }, c);
  // a source has no tooltip that only names its kind or its address ("The text", "The paper", "The page …", the address; todo
  // B1325; user, 15 December 2026: "Tooltip \"The text\" überall entfernen!", "Ja, alle entfernen"): only where the link opens
  const textTip = (A) => (A.how ? `Opens at the ${A.how}` : null);
  function citeWork(works, key, loc, quote) {
    const w = (works || {})[key];
    if (!w) return cite({ title: key || "", loc: shortLoc(loc, ""), quote: quote || "" });
    const site = siteOf(w.authors), A = anchorOf(w.url, loc);
    return cite({ title: w.title, who: surnames(w.authors), year: site ? "" : yearOf(w.year), loc: shortLoc(loc, w.url), url: A.url, page: pageOf(w.url),
      tip: textTip(A), quote: quote || "" });
  }
  function citeOriginal(o, journals) {
    return cite({ title: o.title, who: surnames(o.authors), year: yearOf(o.year), classic: classicOf(o, journals), url: o.url || "", page: pageOf(o.url), tip: null,
      // where the paper stands (journal, volume, pages): the reading panel names it for a scan of a whole volume (S515)
      where: o.where || [o.journal, o.volume, o.pages, o.publisher].filter(Boolean).join(", "), authors: str(o.authors) ? o.authors : "" });
  }
  // a written proof (E3): with work title, authors, year and address of the work, else of the entry; at { url?, title?, locs? }
  // the entry stands for its page with the places of all entries of the same text
  function citeWritten(e, works, sources, at) {
    const w = e.work && works ? works[e.work] : null, src = (sources || []).find((s) => s.id === e.source);
    const authors = w ? w.authors : e.authors, site = siteOf(authors);
    const who = str(authors) ? surnames(authors) : src ? src.name : e.source || "";
    const url = (at && at.url) || (w && w.url) || e.url || "", locs = (at && at.locs) || [e.loc];
    const loc = isWeb(url) ? [...new Set(locs.map((l) => shortLoc(l, url)).filter(Boolean))].join(", ") : shortLoc(locs.filter(str).join("; "), url);
    const A = anchorOf(url, locs.find(str) || "");
    return cite({ title: (at && at.title) || (w ? w.title : e.title), who, year: site || !str(authors) ? "" : yearOf(w ? w.year : e.year), loc, url: A.url, page: pageOf(url),
      tip: textTip(A), quote: e.quote || "" });
  }
  // a video or interactive page: the channel as the author, the length as the place (F4)
  function citeExposition(x, sources) {
    const s = (sources || []).find((y) => y.id === x.source);
    return cite({ title: x.title, who: s ? s.name : x.source || "", year: yearOf(x.year), loc: x.minutes ? Math.round(x.minutes) + " min" : "", url: x.url || "", page: pageOf(x.url),
      tip: x.note || null, format: x.kind === "video" ? "video" : "" });
  }
  // a page of a reference work: the site as the author, the section of its anchor as the place; null without a page of its own (no
  // search: todo B1306, S572; user, 15 December 2026: "entweder konkreter Link oder gar nicht - kein Search");
  // site the id of the reference work (for WRITTEN_PROOF_RULES.splitForCard)
  function citeSite(site, name, own) {
    const plain = String(name || "").replace(/<[^>]*>/g, "").trim();
    if (!own) return null;
    const T = titleFromUrl(own);
    return cite({ title: T ? T.title : plain, who: site.name, loc: T && T.loc ? `“${T.loc}”` : "", url: own, page: pageOf(own), tip: null, site: site.id });
  }
  // the field source { work, url?, loc? } of formal, ai, acceptance and the lists (F7): the work, at the more exact address
  function citeSource(src, works) {
    const c = citeWork(works, src && src.work, src && src.loc);
    return src && str(src.url) ? Object.assign(c, { url: src.url, page: pageOf(src.url) }) : c;
  }
  // the one external-link sign after every external link (todo B627; user, 23 November 2026: "Hinter Reference-Links das
  // extern-symbol!"): the arrow ↗ of the sketch 2026-12-10 1600 b1132-links.html (E2; todo B1132), drawn as SVG, not a character
  const EXTERNAL_SIGN = `<svg class="ik-extern-zeichen" viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M2.5 9.5 9.5 2.5M4 2.5h5.5V8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  // the kind of an external target that is not an ordinary web page (STYLEGUIDE.md H5; todo B1132, decision 6 b): "pdf" for an
  // address of a PDF (ending in .pdf, arXiv /pdf/), "video" for a video (field format of the citation, YouTube, Vimeo), else ""
  function formatOf(c) {
    if (c && c.format) return c.format;
    const u = String((c && c.url) || "").toLowerCase().replace(/[?#].*$/, "");
    if (/\.pdf$/.test(u) || /arxiv\.org\/pdf\//.test(u)) return "pdf";
    if (/(^|\/\/|\.)(youtube\.com|youtu\.be|vimeo\.com)\//.test(u)) return "video";
    return "";
  }
  const FORMAT_WORDS = { pdf: "PDF", video: "Video" };
  // the mark after an external link (H5): "PDF" or "Video", nothing for a web page
  const formatMark = (c) => { const k = formatOf(c); return FORMAT_WORDS[k] ? ` <span class="ik-art-marke">${FORMAT_WORDS[k]}</span>` : ""; };
  // glue(html, tail): html with its last word and tail (a sign after it) kept on one line, so that a sign never stands alone
  // at the start of a line (todo B1299, S566; user, 15 December 2026: "Kein verwaistes Symbol in eigener Zeile -> nbsp;
  // davor, sodass letztes Wort mit umbrochen wird"). The last word is taken after the last blank outside of any tag, so
  // that the span never cuts an element; without such a blank the whole html goes with the sign
  function glue(html, tail) {
    html = String(html == null ? "" : html);
    if (!tail) return html;
    let depth = 0, cut = -1;
    for (let i = 0; i < html.length; i++) {
      const ch = html[i];
      if (ch === "<") {
        const end = html.indexOf(">", i);
        if (end < 0) break;
        const tag = html.slice(i, end + 1);
        if (/^<\//.test(tag)) depth--; else if (!/\/>$/.test(tag) && !/^<(br|img|wbr|hr|input)\b/i.test(tag)) depth++;
        i = end;
      } else if (depth === 0 && (ch === " " || ch === "\n")) cut = i;
    }
    return html.slice(0, cut + 1) + `<span class="ik-glue" style="white-space: nowrap">${html.slice(cut + 1)}${tail}</span>`;
  }
  // the one drawer of an external link (group G3 of STYLEGUIDE.md H1, H5): the text as the link in a new tab, the sign after it,
  // bound to the last word (glue)
  function externalLink(url, html, o = {}) {
    return `<a${o.cls ? ` class="${o.cls}"` : ""} href="${esc(url)}" target="_blank" rel="noopener"${o.tip ? ` title="${esc(o.tip)}"` : ""}>${glue(html, EXTERNAL_SIGN)}</a>`;
  }
  // ---- the two drawers of a citation (task 6, E2): every place of the page draws a source only through these
  const parts = (c) => [c.who, c.year, c.classic, c.loc].filter(str).join(", ");
  const paren = (c) => { const p = parts(c); return p ? ` (${p})` : ""; };
  // full(c, fmt): "html" the title as the link with EXTERNAL_SIGN (grey text without an address) and below it one grey line
  // "who, year, classic, place" without brackets (Q1 A); the quote and the citation in one line as the tooltip of the entry;
  // "text" one line "Title (who, year, classic, place)"; "markdown" "*Title* (…). <url>" for the export
  function full(c, fmt) {
    const title = capLine(c.title), f = fmt || "html";
    if (f === "text") return title + paren(c);
    if (f === "markdown") return `*${c.title}*${paren(c)}.` + (str(c.url) ? ` <${c.url}>` : "");
    const head = str(c.url) ? externalLink(c.url, esc(title), { cls: "ik-ref-titel", tip: c.tip || "" }) + formatMark(c)
      : `<span class="ik-ref-titel ik-leise">${esc(title)}</span>`;
    const p = parts(c), labels = (c.labels || []).filter(str).concat(str(c.access) ? [c.access] : []);
    const marks = labels.map((l, i) => `<span class="ik-ref-marke">${esc(!p && !i ? capLine(l) : l)}</span>`).join(" · ");
    const line = p || marks ? `<span class="ik-unterzeile">${esc(capLine(p))}${p && marks ? " · " : ""}${marks}</span>` : "";
    const tip = str(c.quote) ? ` title="${esc("“" + c.quote + "”\n" + full(c, "text")).replace(/\n/g, "&#10;")}"` : "";
    // c.pill: markup on the line of the title, after it (the pill "Read here" of an original paper, AREA_READING.pillHtml); c.access:
    // words at the end of the grey line ("Free to read · arXiv", AREA_READING.accessWords) (sketch b1132-links, R1; todo B1132)
    return `<div class="ik-eintrag ik-ref"${tip}>${head}${str(c.pill) ? c.pill : ""}${line}</div>`;
  }
  // compact(c): "Title (who, year)", plain text without link, place and classical citation
  const compact = (c) => { const p = [c.who, c.year].filter(str).join(", "); return capLine(c.title) + (p ? ` (${p})` : ""); };
  // the same page with the same place stands once; without a page the same title and authors
  function dedupe(cites) {
    const out = [];
    (cites || []).filter(Boolean).forEach((c) => { if (!out.some((d) => (c.page ? sameUrl(c.page, d.page) && (c.loc || "") === (d.loc || "") : !d.page && c.title === d.title && (c.who || "") === (d.who || "")))) out.push(c); });
    return out;
  }
  const listHtml = (cites) => { const C = dedupe(cites), M = typeof window !== "undefined" && window.AREA_TIP ? window.AREA_TIP.more : (xs) => xs.join(""); return C.length ? `<div class="ik-liste ik-refs">${M(C.map((c) => full(c, "html")))}</div>` : ""; };
  function proofRefs(originals, read) {
    const out = dedupe(originals).map((c) => Object.assign({}, c, { labels: ["original paper"] }));
    if (read && read.cite) {
      const at = out.find((c) => read.cite.page && c.page && sameUrl(c.page, read.cite.page));
      if (at) at.labels = at.labels.concat("source of the proof graph");
      else out.push(Object.assign({}, read.cite, { labels: (read.original ? ["original paper"] : []).concat("source of the proof graph") }));
    }
    return out;
  }
  const groupsHtml = (groups, fold, capHtml) => (groups || []).map((g) => {
    const body = listHtml(g.cites), cap = (capHtml || esc)(g.caption);
    if (!body) return "";
    return fold ? fold("see-also-" + (g.id || g.caption), "ik-gruppe", cap, body) : `<div class="ik-sub">${cap}</div>` + body;
  }).join("");
  const API = { externalLink, glue, formatOf, formatMark, full, compact, dedupe, listHtml, groupsHtml, proofRefs, EXTERNAL_SIGN, periodOf, surnames, shortLoc, anchorOf, classicOf, citeWork, citeOriginal, citeWritten, citeExposition, citeSite, citeSource, siteOf, capLine, titleFromUrl, sameUrl, urlOf, whereOf };
  if (typeof window !== "undefined") window.AREA_INFOCARD_REFS = API;
  if (typeof module !== "undefined") module.exports = API;
})();
