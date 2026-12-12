// The export of a proof graph for review by other language models (todo B284; format since todo B654.3: the format F1 of the
// test B654.1, reports/B654 2026-11-23 Exportformat/ergebnis.md; user, 23 November 2026: "B654.3 Markdown umsetzen", and "ok"
// to the idea as a separate summary that is not to be checked).
//
// The text is Markdown after a fixed template, written from the model the proof window draws (PROOF_TREE_RECON.build, R3) and
// the fields of the data (THEOREM_ZOOM.data(), the reconstruction at the proof nodes); no language model takes part:
//   - a fixed review request at the top;
//   - "Summary, not to be checked": the ideas of the proofs in the order of the steps, the theorem last;
//   - how to read the file, with the origin of the graph (the text read at B, general knowledge at A, the premises of the
//     database at A′ and B′);
//   - the assumed results (premises that are no step): fixed id, name, statement;
//   - one section per step in the order of the step numbers, from the bottom up, the theorem last: number and fixed id, kind,
//     statement, place of the proof, "Uses:" (ids of the premises with the name), results used only in the
//     statement, cases, and per premise "applied to", place and quotation (or why it is applied without being named),
//     auxiliary objects and methods; a step taken from the premises of the database (A′, B′) names its source (provenance);
//   - an appendix in JSON with the ids, the premises and the edges.
// Step numbers (graphs/DATENMODELL.md 2.3, display rule 1): the numbers of the proof graph (PROOF_TREE_RECON.steps, the one
// source of the numbers for graph, column, info card and this file; todo B699.2), read at the proof node of a step or at its
// result. A graph without a number for every step (A, A′, B′, a step unfolded by the reader) is numbered here by the same rule,
// every step after the steps it uses, and the file says so.
// Fixed ids: a theorem of the database "<prefix>:<id>", an intermediate result "step:<its name without the description in
// parentheses>", an entry outside the map "ext:<name>". Sub- and superscripts of the data are written as in LaTeX (a_p, x^{q−1}).
// The grid of graphs gives one file with a section per graph.
//
// provenance(theoremKey, proofIndex, proof, labelOf) is the one function that says where a step of the data comes from (todo
// B231, B290, B464.12, B504).
//
// api (window.PROOF_EXPORT): plain(html), provenance(k, pi, p), describe(model), text(models, o), fileName(models),
//      download(name, text, type), svgText(svg, world) (the picture of the graph as SVG, todo B315). The button "Download for
//      review" is removed for now (todo B647); the code is called as PROOF_EXPORT.text([model]).
// Loaded after proof-tree.js and proof-tree-recon.js (and theorem-zoom.js, references.js); classic script, works under file://.
(function () {
  "use strict";

  // ---- text of the data in Markdown ---------------------------------------------------------------------------------
  const ENT = { "&lt;": "<", "&gt;": ">", "&amp;": "&", "&nbsp;": " ", "&quot;": '"', "&#39;": "'" };
  // <sub>x</sub> -> _x, <sub>xy</sub> -> _{xy}, <sup> likewise with ^; innermost first (nested powers 2<sup>2<sup>n</sup></sup>);
  // a raw "<" in the text (x<sub>i<j</sub>) stays; other tags are dropped, <i>/<em> and <b>/<strong> become * and **
  function plain(html) {
    let s = String(html == null ? "" : html);
    const inner = /<(sub|sup)>((?:(?!<\/?(?:sub|sup)>)[\s\S])*?)<\/\1>/;
    for (let k = 0; k < 50 && inner.test(s); k++) s = s.replace(inner, (_, t, x) => (t === "sub" ? "_" : "^") + ([...x].length === 1 ? x : "{" + x + "}"));
    s = s.replace(/<\/?(?:i|em)>/g, "*").replace(/<\/?(?:b|strong)>/g, "**").replace(/<\/?(?:span|a|br|code)\b[^>]*>/g, "");
    return s.replace(/&(?:lt|gt|amp|nbsp|quot|#39);/g, (m) => ENT[m]).replace(/\s+/g, " ").trim();
  }
  // an idea in its form without TeX (IDEA_TEX.rich, todo B638), so that the export writes it like the other texts
  const ideaText = (x) => (window.IDEA_TEX ? window.IDEA_TEX.rich(x) : x);
  // the global id of a node: "<prefix>:<id>" as in the data (dio:fermat-last-theorem, lo:mathematical-induction)
  // the names of the theories whose field axioms names the statement t (todo B333: an axiom is a role in a theory), [] without
  // the data access of the page (AREA_DATA)
  function axiomOf(t) {
    if (!window.AREA_DATA || !t) return [];
    const A = window.AREA_DATA.get();
    return A.axiomTheories(t).map((k) => { const L = A.lookupAny(k); return plain((L && L.e.name) || k); });
  }
  function prefixOf(folder) { const a = (window.GRAPH_AREAS || []).find((x) => x.folder === folder); return a ? a.prefix : folder; }
  function globalId(key) {
    const m = /^([a-z-]+):(?:method:|construction:)?(.+)$/.exec(key.replace(/#proof:\d+$/, ""));
    return m ? prefixOf(m[1]) + ":" + m[2] : key;
  }

  // ---- provenance of a step (the one place todo B231 and B290 extend) ---------------------------------------------------
  // { status: "documented" | "partly documented" | "reconstructed", stale, works: [{ work, loc, access, accessed, match,
  // coverage, quote, text }], reconstructed, questionable (premises as written in the data), complete, text } from
  // PROOF_TREE.evidenceOf (todo B290); labelOf(premise) gives the label S…/V… of a premise for the text (describe).
  // A work formal (todo B464.12): loc is the Lean declaration, parts the declarations of parts of the statement (or null),
  // verified the date at which a second agent compared statement and proof route with the Lean source (or null); its text
  // names the declaration, the match, how the dependencies were read and whether it was compared. The sentence on
  // completeness is PROOF_EVIDENCE.completenessText, the same as on the page. The head of a work is the full form of the one
  // citation format in Markdown, "*Title* (surname, year, place). <address>" (AREA_INFOCARD_REFS.full; todo B639, plan task
  // 14); the works that make the premises complete in the compact form (PROOF_TREE.workNames, F10).
  const RFX = () => window.AREA_INFOCARD_REFS;
  // a list of Lean names in backticks, at most n, the rest as "… and m more" (todo B504)
  const LEAN_MAX = 8;
  const leanList = (xs, n) => xs.slice(0, n).map((x) => "`" + x + "`").join(", ") + (xs.length > n ? ` … and ${xs.length - n} more` : "");
  // the Lean data of a reference formal (todo B504; fields leanCheck, deps, auxiliary and via of proof-evidence.js) as text and
  // as JSON; lab gives the label S…/V… of a premise. How the dependencies were read is said in the line of the work (provenance)
  function leanOf(r, lab) {
    const L = r.leanCheck || {}, aux = Array.isArray(r.auxiliary) ? r.auxiliary : [];
    const prem = Object.entries(r.premises || {}).filter(([, e]) => e && (e.role === "own" || e.role === "cited") && e.loc);
    const parts = [];
    if (L.mathlibRev || L.leanVersion) parts.push(`checked with Mathlib ${L.mathlibRev || "?"} and Lean ${L.leanVersion || "?"}`);
    if (Array.isArray(L.axioms)) parts.push(`#print axioms: ${L.axioms.join(", ") || "none"}`);
    if (aux.length) parts.push(`auxiliary lemmas (${aux.length}): ${leanList(aux, LEAN_MAX)}`);
    prem.forEach(([q, e]) => parts.push(`${lab(q)} reached at \`${e.loc}\`` + (!Array.isArray(e.via) ? "" : e.via.length ? ` via ${leanList(e.via, LEAN_MAX)}` : " directly")));
    const json = { decl: r.decl || null, leanCheck: r.leanCheck || null, deps: r.deps || null, auxiliary: aux.slice(),
      premises: Object.fromEntries(prem.map(([q, e]) => [lab(q), Object.assign({ role: e.role, loc: e.loc }, Array.isArray(e.via) ? { via: e.via.slice() } : {})])) };
    return { text: parts.length ? "; " + parts.join("; ") : "", json };
  }
  function provenance(k, pi, p, labelOf) {
    const R = window.GRAPH_REFERENCES || {}, PT = window.PROOF_TREE;
    const ev = (PT && PT.evidenceOf && PT.evidenceOf(k, pi)) || null, lab = labelOf || ((x) => x);
    const works = ((p && p.refs) || []).map((r, j) => {
      const w = R[r.work], e = ev ? ev.refs[j] : { access: "memory" };
      const formal = e.access === "formal", parts = formal && Array.isArray(r.parts) ? r.parts.filter((x) => x && x.decl).map((x) => ({ decl: x.decl, covers: x.covers })) : null;
      const head = (w ? plain(RFX().full(RFX().citeWork(R, r.work, r.loc), "markdown")) : r.work + (r.loc ? ", " + plain(r.loc) : ""))
        + (formal && r.decl ? " Lean declaration " + r.decl : "")
        + (parts ? "; further declarations for parts of the statement: " + parts.map((x) => `${x.decl} (${plain(x.covers)})`).join(", ") : "");
      const lean = formal ? leanOf(r, lab) : null;
      const how = e.access === "read" ? ` — read ${r.accessed}; match: ${r.match}; coverage: ${r.coverage === "section" ? "whole section" : "named premises only"}` + (r.quote ? `; quote: “${plain(r.quote)}”` : "") + (e.documents ? "; checked against the text by a second model" : "")
        : formal ? ` — formal; match: ${r.match}` + (r.matchNote ? ` (${plain(r.matchNote)})` : "")
          + (r.deps === "machine" ? "; all dependencies of the Lean proof read by machine from the compiled library" : r.deps === "source" ? "; dependencies read from the source text of the repository" : "")
          + (e.verified ? `; statement and proof route compared with the Lean source by a second agent on ${e.verified}` : "; not yet compared with the Lean source by a second agent") + lean.text
        : " — named from memory, not read";
      return Object.assign({ work: r.work, loc: (formal ? r.decl : r.loc) || null, access: e.access, accessed: r.accessed || null, match: r.match || null, coverage: r.coverage || null, quote: r.quote || null, text: head + how }, lean ? { lean: lean.json, parts, verified: e.verified || null } : {});
    });
    const status = ev ? ev.status : "reconstructed", reconstructed = ev ? ev.reconstructed : ((p && p.premises) || []).slice(), questionable = ev ? ev.questionable : [];
    const complete = !!(ev && ev.complete);
    if (!works.length) return { status, stale: !!(ev && ev.stale), works, reconstructed, questionable, complete, text: "none (derived from general knowledge)" };
    const by = PT && PT.workNames ? PT.workNames(ev ? ev.completeBy : []) : (ev ? ev.completeBy : []).join(", ");
    const text = works.map((w) => w.text).join("; ") + `; status: ${status}` + (reconstructed.length ? `; premises not documented: ${reconstructed.map(lab).join(", ")}` : "")
      + (questionable.length ? `; questionable: ${questionable.map(lab).join(", ")}` : "")
      + "; " + window.PROOF_EVIDENCE.completenessText(ev, by) + (ev && ev.stale ? "; suspended: changed since the check" : "");
    return { status, stale: !!(ev && ev.stale), works, reconstructed, questionable, complete, text };
  }

  // ---- the model as numbered steps and assumed results (todo B654.3) -------------------------------------------------
  const list = (x) => (Array.isArray(x) ? x : []);
  const isNum = (x) => Number.isInteger(x) && x > 0;
  const slug = (s) => plain(s).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  // the name without its trailing description in parentheses: "Theorem 3.17 (a) (the correspondence …)" -> "Theorem 3.17 (a)"
  const labelHead = (s) => plain(s).replace(/\s*\([^()]*(?:\([^()]*(?:\([^()]*\)[^()]*)*\)[^()]*)*\)\s*$/, "") || plain(s);
  const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
  // describe(model) -> { theorem, steps, assumed, edges, numbers ("graph" | "computed"), rec, source, prefix }
  //   step: { number, id, key, keys, kind ("theorem" | "intermediate"), name, statement, place, idea, proof, uses,
  //           statementUses, cases, methods, auxiliary, source }; use: { key, id, entry }
  //   assumed: { key, id, name, statement, kind, axiomOf, foundation, folded, usedBy }
  function describe(model) {
    const D0 = window.THEOREM_ZOOM.data(), R = window.GRAPH_REFERENCES || {}, by = new Map(model.nodes.map((n) => [n.id, n]));
    const into = new Map();
    model.edges.forEach(([a, b, t]) => { if (t) return; if (!into.has(b)) into.set(b, []); into.get(b).push(a); });
    const ins = (id) => into.get(id) || [];
    const isResult = (id) => by.get(id) && by.get(id).type === "theorem";
    const proofNodeOf = (id) => ins(id).find((a) => by.get(a).type === "proof") || null;
    // the premises of a proof node: direct ones and those of its cases, in the order of the entries of the reconstruction, then
    // the others in the order of the model
    const premisesOf = (pn) => {
      const out = [], add = (x) => { if (!out.includes(x)) out.push(x); };
      ins(pn).forEach((a) => { const n = by.get(a); if (n.type === "theorem") add(a); else if (n.type === "case") ins(a).filter(isResult).forEach(add); });
      const es = by.get(pn).uses;
      return es ? [...es.keys()].filter((q) => out.includes(q)).concat(out.filter((q) => !es.has(q))) : out;
    };
    const entryAt = (pn, q) => (pn && by.get(pn).uses && by.get(pn).uses.get(q)) || null;
    // the record of a step: the reconstruction A or B at its proof node (at the theorem when it has no premises to show), or the
    // intermediate result
    const recordOf = (k) => { const n = by.get(k), pn = proofNodeOf(k); return n.intermediate ? n.record || null : (pn && by.get(pn).record) || n.record || null; };
    // the step of the data behind a result (todo B886, P3): { v, result } at its proof node or its node; its texts and lists only
    // through PROOF_STEP_DATA
    const PSD = window.PROOF_STEP_DATA;
    const stepRefOf = (k) => { const n = by.get(k), pn = proofNodeOf(k); return (pn && by.get(pn).stepRef) || n.stepRef || null; };
    const atStep = (ref, f) => (ref && PSD ? PSD[f](ref.v, ref.result) : null);
    // a step: the theorem, every result with a proof node, every intermediate result without results of its own, every theorem
    // with a reconstruction but no premises
    const isStep = (n) => n.type === "theorem" && (n.id === model.root || !!proofNodeOf(n.id) || (n.intermediate && !n.count) || (!n.intermediate && !n.external && !!n.record));
    const stepKeys = model.nodes.filter(isStep).map((n) => n.id);
    const usesOf = (k) => { const pn = proofNodeOf(k); return pn ? premisesOf(pn) : []; };
    // the number of a step in the proof graph (PROOF_TREE_RECON.steps): at its proof node, else at the result
    const storedOf = (k) => { const pn = proofNodeOf(k), n = by.get(k); return pn && isNum(by.get(pn).step) ? by.get(pn).step : n.step; };
    const nameOfKey = (k) => {
      const n = by.get(k), rec = recordOf(k), t = n.intermediate || n.external ? null : D0.get(k);
      if (n.intermediate) return plain((rec && rec.label) || n.label || n.name);
      if (n.external) return plain(n.label || n.name);
      return plain((rec && rec.label) || (t && t.name) || n.name || "");
    };
    // the groups of keys of one step, by number
    let groups = null, numbers = "graph";
    if (stepKeys.length && stepKeys.every((k) => isNum(storedOf(k)))) {
      const at = new Map();
      stepKeys.forEach((k) => { const s = storedOf(k); if (!at.has(s)) at.set(s, []); at.get(s).push(k); });
      if ([...at.values()].every((ks) => ks.every((k) => labelHead(nameOfKey(k)) === labelHead(nameOfKey(ks[0]))))) groups = [...at.entries()].sort((a, b) => a[0] - b[0]).map(([number, keys]) => ({ number, keys }));
    }
    if (!groups) {
      // every step after the steps it uses, the theorem last
      numbers = "computed";
      const order = [], seen = new Set(), steps = new Set(stepKeys);
      const visit = (k) => { seen.add(k); usesOf(k).forEach((q) => { if (steps.has(q) && !seen.has(q)) visit(q); }); order.push(k); };
      visit(model.root);
      stepKeys.forEach((k) => { if (!seen.has(k)) { visit(k); order.splice(order.indexOf(model.root), 1); order.push(model.root); } });
      groups = order.map((k, j) => ({ number: j + 1, keys: [k] }));
    }
    const groupOf = new Map();
    groups.forEach((g) => g.keys.forEach((k) => groupOf.set(k, g)));
    // the assumed results: the results used by a step that are no step, in the order of their first use
    const assumedKeys = [];
    groups.forEach((g) => usesOf(g.keys[0]).forEach((q) => { if (!groupOf.has(q) && !assumedKeys.includes(q)) assumedKeys.push(q); }));
    // the fixed ids, unique, the steps first
    const taken = new Set(), idOf = new Map();
    const unique = (base) => { let id = base, n = 2; while (taken.has(id)) id = base + "-" + n++; taken.add(id); return id; };
    const baseId = (k) => { const n = by.get(k); return n.intermediate ? "step:" + (slug(labelHead(nameOfKey(k))) || "unnamed") : n.external ? "ext:" + (slug(labelHead(nameOfKey(k))).slice(0, 60) || "unnamed") : globalId(k); };
    groups.forEach((g) => { const id = unique(baseId(g.keys[0])); g.id = id; g.keys.forEach((k) => idOf.set(k, id)); });
    assumedKeys.forEach((q) => idOf.set(q, unique(baseId(q))));
    const label = (k) => { const g = groupOf.get(k); return g ? `Step ${g.number}: ${nameOfKey(g.keys[0])}` : null; };
    // the name of a method or concept of the data (methods and auxiliary objects are no nodes of the model since todo B886)
    const nameOfRef = (ref, letter) => { const D = window.AREA_DATA && window.AREA_DATA.get(), L = D && D.lookupAny && window.AREA_DATA.hasPrefix(ref) ? D.lookupAny(letter + "|" + ref) : null; return L && L.e ? L.e.name : ref; };
    const namesOf = (xs, letter) => list(xs).map((x) => plain(typeof x === "string" ? nameOfRef(x, letter) : (x && (x.name || (x.node && nameOfRef(x.node, letter)))) || "")).filter(Boolean);
    const steps = groups.map((g) => {
      const k = g.keys[0], n = by.get(k), pn = proofNodeOf(k), rec = recordOf(k), ref = stepRefOf(k), t = n.intermediate || n.external ? null : D0.get(k) || null;
      const pi = pn ? by.get(pn).proofIndex : model.proof, p = t ? list(t.proofs)[pi] || null : null;
      const all = usesOf(k).map((q) => ({ key: q, id: idOf.get(q), entry: entryAt(pn, q) }));
      const near = pn ? ins(pn) : [];
      const source = !rec && t && p ? provenance(k, pi, p, (r) => idOf.get(D0.resolve(r, D0.folderOf(k))) || r) : null;
      return {
        number: g.number, id: g.id, key: k, keys: g.keys.slice(), kind: n.intermediate ? "intermediate" : "theorem", name: nameOfKey(k),
        statement: n.intermediate ? plain((rec && rec.statement) || n.statement || "") : t ? plain(t.text || t.short || "") : plain(n.statement || ""),
        place: rec ? plain(atStep(ref, "proofLoc") || (n.intermediate ? rec.loc : rec.source && rec.source.loc) || "") : "",
        idea: plain(ideaText(atStep(ref, "idea") || (pn && by.get(pn).idea) || (p && p.idea) || "")),
        proof: p && !rec ? { id: p.id || null, name: plain(p.name || (pi ? "Proof " + (pi + 1) : "Standard proof")), persons: window.PERSON_ROLES ? window.PERSON_ROLES.proofByline(t, pi) : "", year: p.year || t.year || null } : null,
        uses: all.filter((u) => !(u.entry && u.entry.usedIn === "statement")),
        statementUses: all.filter((u) => u.entry && u.entry.usedIn === "statement"),
        cases: near.filter((a) => by.get(a).type === "case").map((c) => ({ label: plain(by.get(c).name), premises: ins(c).filter(isResult).map((q) => idOf.get(q)) })),
        methods: namesOf(ref ? atStep(ref, "methods") : p && p.methods, "m"),
        auxiliary: namesOf(ref ? atStep(ref, "constructions") : p && p.constructions, "c"),
        source,
      };
    });
    const assumed = assumedKeys.map((q) => {
      const n = by.get(q), t = n.intermediate || n.external ? null : D0.get(q) || {};
      let e = null;
      for (const s of steps) { const u = s.uses.concat(s.statementUses).find((x) => x.key === q && x.entry); if (u) { e = u.entry; break; } }
      const own = n.intermediate ? plain((recordOf(q) || {}).statement || n.statement || "") : t ? plain(t.text || "") : "";
      const st = e && e.statement && plain(e.statement) !== plain(e.name) ? plain(e.statement) : own;
      return { key: q, id: idOf.get(q), name: e && e.name ? plain(e.name) : nameOfKey(q), statement: st || "(no statement recorded)", kind: (t && t.kind) || "theorem", axiomOf: t ? axiomOf(t) : [],
        foundation: !!(t && t.foundation), folded: !!n.intermediate, usedBy: steps.filter((s) => s.uses.concat(s.statementUses).some((u) => u.key === q)).map((s) => s.id) };
    });
    const edges = steps.flatMap((s) => s.uses.map((u) => [u.id, s.id]));
    const theorem = steps.find((s) => s.keys.includes(model.root)) || steps[steps.length - 1];
    const r0 = recordOf(model.root), src = r0 && r0.source && r0.source.work ? r0.source : null, w = src ? R[src.work] || {} : null;
    const t0 = D0.get(model.root) || {}, p0 = list(t0.proofs)[model.proof] || {};
    return {
      theorem, steps, assumed, edges, numbers, rec: model.rec || null, label, prefix: globalId(model.root).split(":")[0],
      proof: { id: p0.id || null, name: plain(p0.name || (model.proof ? "Proof " + (model.proof + 1) : "Standard proof")) },
      source: src ? { work: src.work, title: w.title || src.work, authors: w.authors || "", year: w.year || "", edition: w.edition || "", place: plain(src.loc || "") } : null,
    };
  }

  // ---- Markdown after the fixed template (format F1 of todo B654.1) -------------------------------------------------
  const year = (y) => (y == null || y === "" ? "" : +y < 0 ? -y + " BC" : String(y));
  // an entry of usedResults that says how the premise is applied (at B; at A the entries name only the result)
  const detailed = (e) => !!(e && (e.appliedTo || e.loc || e.quote || e.why));
  const credit = (p) => [p.persons, year(p.year) ? "(" + year(p.year) + ")" : ""].filter(Boolean).join(" ");
  const kindNote = (x) => (x.kind === "conjecture" ? " — a conjecture: the step that uses it is conditional" : (x.axiomOf || []).length ? " — an axiom of " + x.axiomOf.join(", ") : "");
  const REVIEW = [
    "Review this proof graph. It may contain errors. For every step check:",
    "1. Is the statement of the step mathematically correct as written (hypotheses, constants, signs)?",
    "2. Does the step follow from the premises listed for it, given its short description? Is a premise missing that the proof needs? Is a listed premise not used by this proof?",
    "3. Does the quotation at each premise support that the text applies this premise at this place?",
    "4. Is \"applied to\" the object to which the proof actually applies the premise?",
    "5. Do the step numbers respect the rule that every step uses only steps with smaller numbers?",
    "You do not have the text of the source. Judge from your own mathematical knowledge and from the internal consistency of the graph. Report only problems you consider real.",
  ];
  // how the graph came about, by its reconstruction (glossary: Rekonstruktion A, A′, B, B′)
  const ORIGIN = {
    A: "It was derived by an AI model from its general knowledge, without reading a text.",
    Ap: "It was assembled from the premises that the project database records for each proof; an AI model chose them from its general knowledge. \"Source\" at a step names the texts the proof was checked against, if any.",
    Bp: "It was assembled from the premises that the project database records for each proof; an AI model checked some of them against a text it read. \"Source\" at a step names that text.",
  };
  const SOURCE_NOTE = "\"Source\" names the texts a proof was checked against (\"read\", \"formal\", \"named from memory, not read\" or \"none\") and the status of the step: \"documented\" when every premise is documented by a source and a documenting source read the whole section of the proof; \"partly documented\" when a source documents some premises, not all; \"reconstructed\" otherwise. \"Read\": an AI model read the place named and recorded a quote, and a second model checked the entry against the text. \"Formal\": the step is a declaration of a machine-checked library (Lean 4 with Mathlib); a second model compared statement and route of the proof with the Lean source.";
  function intro(d) {
    const one = d.steps.some((s) => s.kind === "intermediate"), entries = d.steps.some((s) => s.uses.some((u) => detailed(u.entry)));
    const origin = d.rec === "B" && d.source ? `It was derived by an AI model from a written proof: ${d.source.title} (${d.source.authors}, ${d.source.year}${d.source.edition ? ", " + d.source.edition : ""}), ${d.source.place}.` : ORIGIN[d.rec] || ORIGIN.Ap;
    const L = [
      `This file describes one proof of the theorem "${d.theorem.name}" as a graph of numbered steps. ${origin}`,
      `A step is a result together with its proof${one ? " in the text" : ""}. Each step has a number and a fixed id. The numbers go from the bottom up: every step uses only steps with smaller numbers, and the theorem itself is the last step. ` +
        (one ? `A step is either a theorem of the project database (id with an area prefix such as ${d.prefix}:) or an intermediate result of the text (id step:…).` : `A step is a theorem of the project database (id with an area prefix such as ${d.prefix}:).`),
      "The premises of a step (\"uses\") are the earlier steps and the assumed results its proof applies. Assumed results are stated but not proved here." +
        (entries ? " For each premise the file gives the object the proof applies it to (\"applied to\"), the place in the text, and a verbatim quotation from the text at that place; when the text applies the premise without naming it, there is no quotation but a short reason why the premise is used." : ""),
    ];
    if (entries || d.steps.some((s) => s.statementUses.length)) L.push("Results used only to formulate a statement (not in its proof) are listed separately and are not premises.");
    if (d.numbers === "computed") L.push("The proof graph has no number for every step; the export numbered the steps by the same rule (every step after the steps it uses).");
    if (d.steps.some((s) => s.cases.length)) L.push("A case distinction splits a proof into cases that together cover all possibilities, each with its own premises.");
    if (d.steps.some((s) => s.source)) L.push(SOURCE_NOTE);
    L.push("Sub- and superscripts are written as in LaTeX (a_p, x^{q−1}).");
    return L;
  }
  // the ideas of the proofs, a summary that is not to be checked (user, 23 November 2026: "ok")
  function summaryMd(d, h) {
    const xs = d.steps.filter((s) => s.idea);
    if (!xs.length) return [];
    return [`${h} Summary, not to be checked`, "", "The ideas of the proofs in the order of the steps, for orientation only. This summary is not part of the review: check the steps below, not this text.", ""]
      .concat(xs.map((s) => `- Step ${s.number} (${s.name}): ${s.idea}`), [""]);
  }
  const usesText = (d, us) => us.map((u) => `\`${u.id}\` (${d.label(u.key) || "assumed: " + ((d.assumed.find((a) => a.key === u.key) || {}).name || u.id)})`).join("; ");
  function stepMd(d, s, h) {
    const L = [`${h} Step ${s.number} · \`${s.id}\` · ${s.name}`, ""];
    L.push(`- Kind: ${s.kind === "theorem" ? "theorem of the database" : "intermediate result of the text"}`);
    L.push(`- Statement: ${s.statement || "(no statement recorded)"}`);
    if (s.proof) L.push(`- Proof used: *${s.proof.name}*${credit(s.proof) ? " — " + credit(s.proof) : ""}${s.proof.id ? ` (\`${s.proof.id}\`)` : ""}`);
    if (s.place) L.push(`- Place of the proof: ${s.place}`);
    L.push(`- Uses: ${s.uses.length ? usesText(d, s.uses) : "none"}`);
    if (s.statementUses.length) L.push(`- Used only in the statement: ${usesText(d, s.statementUses)}`);
    if (s.cases.length) {
      L.push("- Case distinction:");
      s.cases.forEach((c) => L.push(`  - Case "${c.label}": ${c.premises.length ? c.premises.map((x) => "`" + x + "`").join(", ") : "no premises"}`));
    }
    s.uses.filter((u) => detailed(u.entry)).forEach((u) => {
      const e = u.entry;
      L.push(`- \`${u.id}\``);
      L.push(`  - applied to: ${plain(e.appliedTo || "") || "(not recorded)"}`);
      L.push(`  - place: ${plain(e.loc || "")}`);
      L.push(e.quote ? `  - quotation: “${plain(e.quote)}”` : `  - quotation: none (applied without being named); reason: ${plain(e.why || "")}`);
    });
    L.push(`- Auxiliary objects: ${s.auxiliary.length ? s.auxiliary.join("; ") : "none"}`);
    L.push(`- Methods: ${s.methods.length ? s.methods.join("; ") : "none recorded"}`);
    if (s.source) L.push(`- Source: ${s.source.text}`);
    return L.concat([""]);
  }
  function assumedMd(a) {
    const L = [`- \`${a.id}\` — ${a.name}${kindNote(a)}`, `  Statement: ${a.statement}`];
    if (a.folded) L.push("  An intermediate result of the text whose proof is folded in the graph.");
    return L;
  }
  // one graph as Markdown lines; h the level of its sections
  function graphMd(d, h) {
    const L = summaryMd(d, h);
    L.push(`${h} How to read this file`, "", ...intro(d).map((x) => "- " + x), "");
    L.push(`${h} Assumed results (${d.assumed.length}, stated but not proved here)`, "");
    if (!d.assumed.length) L.push("None.");
    d.assumed.forEach((a) => L.push(...assumedMd(a)));
    L.push("");
    L.push(`${h} Steps (${d.steps.length}, from the bottom up; the theorem is the last step)`, "");
    d.steps.forEach((s) => L.push(...stepMd(d, s, h + "#")));
    return L;
  }
  // the graph as JSON (ids, so that an answer can be matched by a program)
  const graphJson = (d) => ({
    theorem: d.theorem.id, proof: d.proof.id, reconstruction: d.rec, numbers: d.numbers,
    steps: d.steps.map((s) => ({ number: s.number, id: s.id, kind: s.kind, uses: s.uses.map((u) => u.id), statementUses: s.statementUses.map((u) => u.id) })),
    assumed: d.assumed.map((a) => a.id), edges: d.edges,
  });
  // text(models, o): the whole file for one graph or for the graphs of the grid; o.image the name of the picture downloaded with
  // it (todo B315), named at the head
  function text(models, o) {
    const ds = models.filter(Boolean).map(describe);
    if (!ds.length) return "";
    const one = ds.length === 1, t = ds[0].theorem;
    const L = [one ? `# Proof graph for review: ${t.name}` : `# ${ds.length} proof graphs for review: ${t.name}`, ""];
    if (o && o.image) L.push(`The picture of the ${one ? "graph" : "graphs"} as drawn on the page is in the file \`${o.image}\`, downloaded with this file.`, "");
    L.push("## Review request", "", ...REVIEW);
    if (!one) L.push(`This file holds ${ds.length} graphs; name the graph (Graph 1, Graph 2, …) with every step.`);
    L.push("");
    if (one) L.push(...graphMd(ds[0], "##"));
    else ds.forEach((d, j) => { L.push(`## Graph ${j + 1} of ${ds.length}: ${d.proof.name}`, ""); L.push(...graphMd(d, "###")); });
    const json = one ? Object.assign({ format: "math-landscape proof graph", version: 2 }, graphJson(ds[0])) : { format: "math-landscape proof graphs", version: 2, graphs: ds.map(graphJson) };
    L.push(`## Appendix: the ${one ? "graph" : "graphs"} as JSON`, "", "Edges are [premise, step that uses it].", "", "```json", JSON.stringify(json, null, 1), "```", "");
    return L.join("\n");
  }
  // <theorem id>-<proof slug>.md; for the grid <theorem id>-<n>-proofs.md
  function fileName(models) {
    const ms = models.filter(Boolean);
    if (!ms.length) return "proof-tree.md";
    const D0 = window.THEOREM_ZOOM.data(), id = ms[0].root.slice(ms[0].root.indexOf(":") + 1), safe = (s) => String(s).toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "");
    if (ms.length > 1) return `${safe(id)}-${ms.length}-proofs.md`;
    const t = D0.get(ms[0].root) || {}, p = (t.proofs || [])[ms[0].proof] || {}, slug = p.id ? p.id.slice(p.id.lastIndexOf("/") + 1) : "proof-" + (ms[0].proof + 1);
    return `${safe(id)}-${safe(slug)}.md`;
  }

  // ---- the picture of the tree (todo B315) -------------------------------------------------------------------------------
  // svgText(svg, world): the whole drawn tree (in the grid all trees) as a standalone SVG file, independent of the section of
  // the window: a copy of the group world without its pan and zoom, the view box its box with a margin, and the computed styles
  // of every element written into its style attribute, so that the file looks right on its own (colours, shapes, names, boxes,
  // forks of the cases). Elements not displayed are left out. Nothing is drawn anew (R2, R3); "" without a drawn tree.
  const STYLE_PROPS = ["fill", "fill-opacity", "fill-rule", "stroke", "stroke-width", "stroke-opacity", "stroke-dasharray", "stroke-linecap",
    "stroke-linejoin", "opacity", "font-family", "font-size", "font-weight", "font-style", "text-anchor", "dominant-baseline",
    "paint-order", "letter-spacing", "visibility"];
  function svgText(svg, world) {
    if (!svg || !world || !world.getBBox) return "";
    const b = world.getBBox();
    if (!b || !(b.width > 0) || !(b.height > 0)) return "";
    const copy = world.cloneNode(true), src = [world, ...world.querySelectorAll("*")], dst = [copy, ...copy.querySelectorAll("*")];
    const gone = [];
    src.forEach((e, i) => {
      const c = dst[i], cs = getComputedStyle(e);
      if (cs.display === "none") { gone.push(c); return; }
      const st = STYLE_PROPS.map((k) => `${k}:${cs.getPropertyValue(k)}`);
      // a transform set by CSS only (none in the attribute): kept with its box and origin
      if (!e.hasAttribute("transform") && cs.transform && cs.transform !== "none") st.push(`transform:${cs.transform}`, `transform-box:${cs.transformBox}`, `transform-origin:${cs.transformOrigin}`);
      c.setAttribute("style", st.join(";"));
      c.removeAttribute("class");
    });
    gone.forEach((c) => c.remove());
    copy.removeAttribute("transform");
    const m = 20, vb = [b.x - m, b.y - m, b.width + 2 * m, b.height + 2 * m].map((x) => Math.round(x * 10) / 10);
    // the paper: the first background with a colour from the svg upwards (the body of the window), else white
    let paper = "#ffffff";
    for (let e = svg; e && e.nodeType === 1; e = e.parentNode) { const c = getComputedStyle(e).backgroundColor; if (c && c !== "rgba(0, 0, 0, 0)" && c !== "transparent") { paper = c; break; } }
    return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(" ")}" width="${vb[2]}" height="${vb[3]}">` +
      `<rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" fill="${paper}"/>` + new XMLSerializer().serializeToString(copy) + `</svg>\n`;
  }
  function download(name, txt, type) {
    const url = URL.createObjectURL(new Blob([txt], { type: type || "text/markdown;charset=utf-8" })), a = document.createElement("a");
    a.href = url; a.download = name; a.style.display = "none";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  window.PROOF_EXPORT = { plain, provenance, describe, text, fileName, download, svgText };
})();
