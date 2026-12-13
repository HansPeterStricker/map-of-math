// The entries of the sections "References" and "See also" of the card of every node (statement, concept, method, theory) and
// of "► Reference" of one proof of a statement (todo B607.5, plan reports/B607 2026-11-22 Infokarte eines Satzes/plan.md,
// task 4; rule W1′ of todo B604, user, 22 November 2026, in WRITTEN_PROOF_RULES.splitForCard; todo B607.6, user, 24 November
// 2026: "Es gibt immer (Statements, Konzepte, Theorien, Methoden) References und See also. References aber nur, wenn es eine
// Originalarbeit oder eine in B verwendete Referenz gibt. See also bündelt alles andere gruppiert nach Videos, Wikipedia etc.").
// Pure: data in, citations (Cite of area-infocard-refs.js, todo B639) out; no DOM, no state.
//   "References" (todo B639, F5, F8): the original papers of all proofs (field originalPaper) in the order of the proofs with
//     their classical citation, then the source of a claimed proof (FORMAL_AI.claimSource), then the texts that a
//     reconstruction B (or BP) has read, linked to their page and without place and quote; the same page once. A node without
//     such an entry (every concept, method and theory) gets none. When original papers of more than one proof stand there, the
//     card groups them by proof (todo B897; user, 5 December 2026, question 1 a): referenceGroups has one group per proof with
//     its papers, its caption the name of the proof, and referenceRest the other entries (the source of a claimed proof, texts
//     read by B that are no original paper) in their order; with papers of at most one proof referenceGroups is empty and
//     referenceRest is the whole list. A paper of two proofs stands once, in the group of the first.
//   "See also": everything else in the groups of SEE_ALSO, each with a grey caption on the card, in this order, an empty group
//     not shown: "Encyclopedias" (the pages of the node in the reference works of COLLECTIONS.elsewhere, without those that
//     are already a written proof, then the written proofs of the kinds wiki and encyclopedia), "Lecture notes and textbooks"
//     (notes, textbook; also blog and qa, the nearest kind), "Surveys" (survey, arxiv; also original, a paper that is no
//     original paper of the data and not read by B), "Videos" (shared_scripts/expositions.js, the length as the place). A
//     written proof is one entry per page with the places of all its entries merged; its group is the kind of the source of its
//     first entry (written-proofs.js, else WRITTEN_PROOF_RULES.DEFAULT_SOURCES); a page that is an original paper of the
//     data stands only under "References".
//   The text that the reconstruction B (else BP) of proof j has read, as a citation with the place and the link to it
//     (RF.anchorOf, F2; title, authors and address of its work, E3), and whether it is an original paper of the proof (the kind
//     "original" of its source in written-proofs.js, or the page of an entry of originalPaper). The card lists it under
//     "► References" together with the original papers (RF.proofRefs; todo B692.9).
//   window.AREA_INFOCARD_SOURCES.create({ RF, WPR, works }) -> { sections(input), proofReference(input, j), SEE_ALSO }
//     RF AREA_INFOCARD_REFS, WPR WRITTEN_PROOF_RULES, works GRAPH_REFERENCES
//     input = { key, e, pre, written, variants, siteEntries, expositions, expositionSources, sources, journals?, claim? }
//       key the key of the node ("t|<prefix>:<id>", "c|…", "m|…", "y|…"), e the node, pre its prefix, written WRITTEN_PROOFS.items[key] or [], variants
//       "<prefix>:<proof id>" -> { A?, B?, C?, BP? }, siteEntries the citations of the reference works (RF.citeSite, with site),
//       expositions EXPOSITIONS.items[key] or [], expositionSources EXPOSITIONS.sources, sources WRITTEN_PROOFS.sources,
//       journals window.JOURNAL_ABBREVIATIONS, claim the source of a claimed proof (FORMAL_AI.claimSource(e)) or null
//     sections(input) -> { references: Cite[], referenceGroups: [{ id, caption, cites }], referenceRest: Cite[],
//       seeAlso: [{ id, caption, cites }] } (seeAlso in the order of SEE_ALSO, all groups)
//     proofReference(input, j) -> { cite, original } | null
//     original(input) -> Cite[]: the original papers of all proofs, the proofs in time (the earliest year of their papers; at the
//       same year in the order of the proofs), each paper once, shown in the section "Original paper(s)" at the top of the card of
//       a statement and nowhere else on the card (todo B1075; todo B1194, user, 13 December 2026: "Original papers, die nicht für
//       die Rekonstruktion eines Beweises verwendet werden, sollen nur unter Original paper(s) erscheinen (alle für alle
//       Beweise)"; a paper a reconstruction has read stands again as the "Reference" of its proof); at a conjecture the papers of its
//       conditional proofs the same (todo B1194, user, 13 December 2026: "Ja, wie vorgeschlagen umsetzen")
// Loaded after area-infocard-refs.js and before area-infocard.js; in Node through vm (tests/test-infocard-sources.js).
(function () {
  "use strict";
  const list = (x) => (Array.isArray(x) ? x : []);
  // the groups of "See also" in their order (todo B607.6) and the kinds of written-proofs.js in each
  const SEE_ALSO = [
    { id: "encyclopedias", caption: "Encyclopedias", kinds: ["wiki", "encyclopedia"] },
    { id: "texts", caption: "Lecture notes and textbooks", kinds: ["notes", "textbook", "blog", "qa"] },
    { id: "surveys", caption: "Surveys", kinds: ["survey", "arxiv", "original"] },
    { id: "videos", caption: "Videos", kinds: [] },
  ];
  const GROUP_OF_KIND = {};
  SEE_ALSO.forEach((g) => g.kinds.forEach((k) => { GROUP_OF_KIND[k] = g.id; }));
  function create(deps) {
    const { RF, WPR, works } = deps;
    const proofKey = (input, q) => input.pre + ":" + q.id;
    const proofsOf = (input) => list(input.e && input.e.proofs);
    // the own pages of the node in the reference works, for splitForCard
    const workPages = (input) => list(input.siteEntries).filter((x) => x.site && x.url && !x.search).map((x) => ({ id: x.site, url: x.url }));
    const split = (input) => WPR.splitForCard(input.key, list(input.written), WPR.usedWorks(input.key, input.variants || {}), workPages(input));
    // the group of "See also" of a page of written proofs: the kind of the source of its first entry; an unknown kind goes to the
    // encyclopedias when the entry comes from the five defaults, else to the lecture notes
    const groupOf = (g, src) => {
      const id = g.entries[0] && g.entries[0].source, s = list(src).find((x) => x.id === id) || list(WPR.DEFAULT_SOURCES).find((x) => x.id === id);
      return (s && GROUP_OF_KIND[s.kind]) || (list(WPR.DEFAULT_SOURCES).some((x) => x.id === id) ? "encyclopedias" : "texts");
    };
    function original(input) {
      if (!input.e) return [];
      const yearOf = (q) => Math.min(...list(q.originalPaper).map((o) => (Number.isFinite(+o.year) ? +o.year : Infinity)));
      const qs = proofsOf(input).map((q, i) => ({ q, i, y: yearOf(q) })).filter((x) => list(x.q.originalPaper).length).sort((a, b) => a.y - b.y || a.i - b.i);
      return RF.dedupe([].concat(...qs.map((x) => list(x.q.originalPaper).map((o) => RF.citeOriginal(o, input.journals)))));
    }
    function sections(input) {
      const S = split(input), src = input.sources;
      const originals = [], proofOf = new Map();
      // the papers of the section "Original paper" stand only there (todo B1075)
      const top = original(input), onTop = (c) => top.some((d) => (c.page && d.page ? RF.sameUrl(c.page, d.page) : c.title === d.title && c.who === d.who));
      proofsOf(input).forEach((q) => list(q.originalPaper).forEach((o) => { const c = RF.citeOriginal(o, input.journals); if (onTop(c)) return; proofOf.set(c, q); originals.push(c); }));
      const claim = input.claim ? [RF.citeSource(input.claim, works)] : [];
      // the texts read at the statement without place (F5) and without the quote of one proof
      // a read text belongs to the group of the proof its entry names (field proof or proofs of written-proofs.js; todo B897, user,
      // 5 December 2026: "Darmon gehört zu Frey curve (Wiles), steht aber unter Khare")
      const proofNamed = (r) => { const ps = list(r.atProof && r.atProof.proofs); return proofsOf(input).find((q) => ps.some((p) => p === proofKey(input, q) || p.endsWith("/" + q.id))); };
      const read = S.references.filter((r) => r.atStatement).map((r) => {
        const c = Object.assign(RF.citeWritten(r.entry, works, src, { url: r.atStatement.url }), { loc: "", quote: "" }), q = proofNamed(r);
        if (q) proofOf.set(c, q);
        return c;
      });
      const hidden = new Set(S.hiddenReferenceWorks);
      // one line per page under "See also": the first entry gives title and authors (of its work, E3), linked to the page without
      // anchor and without places (todo B692.10, graphs/CLAUDE.md "Jede Angabe einer Quelle"; places and anchors only at a text
      // a reconstruction has read)
      const lineOf = (g) => Object.assign(RF.citeWritten(g.entries[0], works, src, { url: g.url, locs: [] }), { loc: "", quote: "" });
      // a page that is an original paper of the data stands only under "References"
      const paperPages = new Set(originals.concat(top).map((c) => c.page && WPR.pageOf(c.page)).filter(Boolean));
      const pages = S.seeAlso.filter((g) => !paperPages.has(WPR.pageOf(g.url)));
      const by = { encyclopedias: list(input.siteEntries).filter((x) => !hidden.has(x.site)), texts: [], surveys: [],
        videos: list(input.expositions).map((x) => RF.citeExposition(x, input.expositionSources)) };
      pages.forEach((g) => by[groupOf(g, src)].push(lineOf(g)));
      const references = RF.dedupe(originals.concat(claim, read));
      // the groups by proof (todo B897): dedupe keeps the first of equal entries, so each paper belongs to one proof
      const groups = [];
      references.forEach((c) => {
        const q = proofOf.get(c);
        if (!q) return;
        let g = groups.find((x) => x.proof === q);
        if (!g) groups.push(g = { proof: q, id: q.id, caption: q.name || "Standard proof", cites: [] });
        g.cites.push(c);
      });
      // in the order of the proofs (a proof whose papers stand under "Original paper" can follow with its text read only)
      const order = proofsOf(input);
      groups.sort((x, y) => order.indexOf(x.proof) - order.indexOf(y.proof));
      const grouped = groups.length > 1;
      return { references, referenceGroups: grouped ? groups.map((g) => ({ id: g.id, caption: g.caption, cites: g.cites })) : [],
        referenceRest: grouped ? references.filter((c) => !proofOf.has(c)) : references, seeAlso: SEE_ALSO.map((g) => ({ id: g.id, caption: g.caption, cites: by[g.id] })) };
    }
    function proofReference(input, j) {
      const q = proofsOf(input)[j];
      if (!q) return null;
      // the text read by B, else by BP: the blueprint itself, a document of its own kind (todo B653.4; user, 23 November 2026: "Die
      // Referenz darf das BP-Latex-Dokument sein")
      const pk = proofKey(input, q), V = (input.variants || {})[pk], bp = !!(V && !(V.B && V.B.source) && V.BP), B = V && (bp ? V.BP : V.B), work = B && B.source && B.source.work;
      if (!work) return null;
      if (bp) return { cite: RF.citeWork(works, work, B.source.loc), original: false };
      const e = list(input.written).find((x) => x && x.work === work && WPR.proofsOf(x).includes(pk));
      if (!e) return { cite: RF.citeWork(works, work, B.source.loc), original: false };
      const s = list(input.sources).find((x) => x.id === e.source), page = WPR.pageOf(e.url);
      const original = (s && s.kind === "original") || list(q.originalPaper).some((o) => o.url && WPR.pageOf(o.url) === page);
      return { cite: RF.citeWritten(e, works, input.sources), original };
    }
    return { sections, proofReference, original, SEE_ALSO };
  }
  const API = { create, SEE_ALSO };
  if (typeof window !== "undefined") window.AREA_INFOCARD_SOURCES = API;
  if (typeof module !== "undefined") module.exports = API;
})();
