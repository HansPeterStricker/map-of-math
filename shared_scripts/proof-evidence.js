// The evidence of a proof: how each of its references came about, which edges premise -> proof a source documents, the status
// of the proof, the hash of the checked state and the reasons for a check by a person. The one place that decides these
// questions (R3); check-theorems.js, the proof tree, the info card and the export call these functions and decide nothing
// themselves. Sources: todo B231 (plan reports/B231 2026-11-13 Belegte und rekonstruierte Kanten/plan-2.md); todo B285;
// todo B287 (first model); todo B296 (reports/B285 2026-11-13 Plan Datenbasis/erwiderung-2.md, section 1, numbers 1, 3 to 12
// and 14; user, 13 November 2026: "1 ja, 2 ja, 3 je Kante"); GLOSSAR.md, section 3.
//
// A reference (an entry of refs of a proof, or ref of a step):
//   work      key in shared_scripts/references.js (always)
//   access    "read" (an AI model read the place; ProofWiki counts here), "formal" (a machine-checked library: Lean/Mathlib,
//             later Isabelle, Mizar) or "memory" (named from memory, documents nothing); missing means "memory"
//   loc       the place of the section (theorem, section, page); required at read; at memory an unchecked hint
//   quote     at read: a contiguous verbatim excerpt of the place, 10 to 500 characters, without "…"
//   accessed  at read: "YYYY-MM-DD", the date of reading
//   url       optional: the single page of a work of many pages (ProofWiki, Stacks Project)
//   decl      at formal: the name of the declaration
//   leanCheck at formal: { mathlibRev, leanVersion, axioms }: the revision of the library, the version of Lean and the list
//             printed by #print axioms for decl; sorryAx is an error, an axiom other than propext, Classical.choice and
//             Quot.sound a reason for a check by a person
//   match     at read and formal: "same" | "general" | "part" | "special": the statement of the source is the same as, more
//             general than, a part of, a special case of the theorem of the data; at formal with parts the match of decl and
//             all parts together; at formal an agent enters it after reading the signature of the declaration, the tool
//             graphs/tests/lean-deps.js never writes it (todo B464.12)
//   matchNote at match other than "same": how the statement of the source and the theorem differ (the specialisation)
//   coverage  at read and formal: "edges" (only the premises named in premises were checked; premises may be a subset of the
//             premises of the proof) | "section" (the whole section of the proof was read and searched for missing
//             dependencies); at formal "edges" as soon as the Lean proof uses a named theorem that is no node (todo B464.12)
//   scope     at coverage "section": the section or the steps that were read
//   premises  at read and formal: object premise -> { role, loc?, quote?, via?, why?, review? }; keys spelt exactly as in
//             premises of the proof; {} for no premises
//               role    "own" (proved in this source) | "cited" (used in this proof with a reference, not proved; a mere
//                       mention or further reading is not cited) | "implicit" (used without being named)
//               loc     the place where this proof uses the premise; required at read and formal for own and cited; at
//                       formal the declaration of the premise that the formal proof reaches
//               quote   at read: verbatim excerpt of that place as above; required for own and cited; not at formal
//               via     only at formal: the auxiliary lemmas on the shortest path from decl to loc, without both ends; [] when
//                       decl uses loc directly (todo B464)
//               why     exactly at role implicit: the reason why the proof uses the premise
//               review  list of "premises-changed" | "place-unclear": holds this edge until a person removes the entry
//   deps      at formal, required (todo B464): "machine" (the dependencies were read from the compiled library by the tool
//             graphs/tests/lean-deps.js) | "source" (read from the source text and the description of a repository); at
//             "source" only coverage "edges"
//   auxiliary only at formal, optional (todo B464): the auxiliary lemmas (GLOSSAR.md: lemmas of the library without a name of
//             their own in the literature, no nodes) that the value of decl uses directly; without repetition, not decl
//   parts     only at formal, optional (todo B464.12): further declarations of the same library that prove another part of
//             the statement than decl, [{ decl, covers }]: a non-empty list, decl different from decl of the reference and
//             from each other, covers an English text that names the part; an entry of parts is not in auxiliary or via
//   covers    only at formal, exactly with parts: the part of the statement that decl proves
//   review    optional list of "premises-changed" | "place-unclear": holds the whole reference until a person removes it
//   verified  { date: "YYYY-MM-DD", hash: <64 hex digits> }: the check of this reference by a second agent, bound to the hash
//             of the checked state (proofHash); at read with the text of the source; at formal after reading signature and
//             proof of decl and the signatures of all parts in the Lean source of the revision in leanCheck and comparing
//             them with statement, formula and proof idea (todo B464.12)
//   refIndex  only at a step instead of ref: the index of a reference in refs of the proof that documents the step
// At memory only work, access, loc and url are allowed.
//
// At the proof:
//   checked   { date: "YYYY-MM-DD", hash: <64 hex digits> }: the state the reading agent checked; required as soon as a
//             reference is read or formal
//   cases     (todo B216, B296) [{ id, label, premises }]: id a slug unique in the proof
//   casesCover  (todo B279) at a proof with cases: { by: "trivial" | "premise", premise?, note }; note always; premise exactly
//             at by "premise" and then one of premises of the proof
//   steps     optional list of steps (todo B142, B285 F1, B296): { id, claim, uses, assumes?, case?, discharges?,
//             ref? | refIndex? | reconstructed: true }: id a slug unique in the proof and stable; claim the local statement;
//             uses premises of the proof or "step:<id>" of earlier steps; assumes local assumptions (strings); case the id of
//             a case: then uses names only premises of this case and premises in no case, and only steps without case or
//             of the same case; discharges at a step without case: "case:<id>" for the cases whose steps it uses (then all
//             cases of the proof) and assumptions of earlier steps it ends; exactly one of ref, refIndex and reconstructed;
//             ref names in premises only premises of the proof in uses
//
// Hash of the checked state (proofHash): SHA-256 over the canonical form (JSON with sorted keys) of the statement of the
// theorem, the premises with their statements (global id, text, formula), the cases, the steps, the theories of the proof (todo
// B305; only a non-empty list, sorted), the proof idea (only at a proof with a reference formal in refs or in ref of a step,
// so that verified is bound to the idea that was compared with the Lean proof; todo B464.12; in its form without TeX,
// IDEA_TEX.rich, so that idea-tex.js must be loaded before this script; todo B638), the assignments of every
// reference read or formal (work, access, loc, quote, match, matchNote, coverage, scope, roles, loc, quote and via of each
// premise, decl, leanCheck, deps, auxiliary sorted, parts sorted by decl, covers; the same for ref of a step; missing fields do
// not enter, todo B464) and the read edition of each such work (todo B297, 13 November 2026: places
// and quotes enter, so that a change of them removes verified). Names, why, review entries and accessed do not enter.
//
// Rules (hash = proofHash of the current data):
//   stale      checked.hash differs from hash; the status of the proof is suspended: no reference documents
//   a reference documents when access is read or formal, refFieldProblems is empty, it has no review entry, the proof is not
//              stale, and verified.hash equals hash (user, 13 November 2026: documented only after the check by a
//              second agent; for formal user, 17 November 2026: "Alles wie empfohlen", todo B464.12)
//   an edge p -> proof is documented when a documenting reference gives p the role own or cited and p has no review entry
//              there; every other edge is reconstructed
//   status of the proof: "documented" when every premise is documented, a documenting reference has coverage "section"
//              and, at a proof with cases, casesCover is present without problems; "partly documented" when a reference
//              documents but not all of this holds; else "reconstructed"
//   reasons for a check by a person, in this order: stale, implicit (a role implicit), match (match other than same),
//              axioms (an axiom outside the standard ones), premises-changed and place-unclear (fields review); only proofs
//              with a reference read or formal without problems of form have reasons
//   mark of an edge on the page (edgeMark; todo B290, B311; user, 14 November 2026: "Todo für fragliche Kanten und
//              Vollständigkeit anlegen"): "documented" as above; "questionable" when the edge is not documented, the proof is
//              not stale and a reference read or formal without problems of form gives p the role implicit or a review entry
//              at p, or has a review entry itself and names p (questionReasons); else "reconstructed". A questionable edge is
//              a reconstructed edge; the mark only shows it apart
//   premises complete according to a source (premisesComplete): a documenting reference has coverage "section" (todo
//              B464.12); otherwise the premise list is not checked for completeness. At formal this refers to the nodes
//              of the database and to the named theorems the second agent found in the Lean proof
//   nodeDeclProblems(proof, nodeDecls): an entry of auxiliary or via that is the declaration of a node (decl, variants or
//              parts of an entry formal of a theorem) belongs into premises (todo B464); check-theorems.js passes the set
//   completenessText(a, names): the one sentence on the completeness of the premise list for the export, the info card and
//              the tooltip (todo B464.12, decision K1): after formal sources only it says that no theorem of the database
//              is missing, because the Lean proof may use results that are no nodes
//   partDecls(ref): the declarations of parts of a reference formal or of an entry formal of a statement, [] without parts
//   originalPaperProblems(proof): the problems of the field originalPaper of a proof (todo B607.4, decision F3; glossary
//              "Originalarbeit"; todo B639, Q2 A): a non-empty list [{ authors, title, year, journal?, volume?, pages?,
//              publisher?, place?, where?, url?, accessed? }], the paper with the first proof first; authors and title non-empty
//              strings, year an integer; journal, volume and pages non-empty strings, all three or none ("XVII", "349–360");
//              publisher (a book) only without journal; place (the town of the publisher in today's English form, "Padua";
//              the info card shows only it, todo B695) only with publisher; where (free text not yet split) only without journal
//              and publisher;
//              url with https:// and no search (the rule of urlProblems in formal-ai.js), accessed "YYYY-MM-DD" exactly when url
//              is there; no other fields
//   originalPaperWarnings(proof): one message per entry of originalPaper that still has where (not yet split, todo B639)
//   assess(theorem, proof, premiseOf, editions) computes the hash and gives the page all of this at once; the page calls it
//              only through PROOF_TREE.evidenceOf
//
// Classic script without dependencies: window.PROOF_EVIDENCE; runs in Node with vm and { window: {} }.
(function () {
  "use strict";
  const ACCESS = ["read", "formal", "memory"];
  const ROLES = ["own", "cited", "implicit"];
  const MATCH = ["same", "general", "part", "special"];
  const COVERAGE = ["edges", "section"];
  const REVIEW = ["stale", "implicit", "match", "axioms", "premises-changed", "place-unclear"];
  const REVIEW_FIELD = ["premises-changed", "place-unclear"];
  const STATUS = ["documented", "partly documented", "reconstructed"];
  const MARKS = ["documented", "questionable", "reconstructed"];
  const STANDARD_AXIOMS = ["propext", "Classical.choice", "Quot.sound"];
  const FIELDS = ["work", "access", "loc", "quote", "accessed", "url", "decl", "leanCheck", "deps", "auxiliary", "parts", "covers", "match", "matchNote", "coverage", "scope", "premises", "review", "verified"];
  const DEPS = ["machine", "source"];
  const MEMORY_FIELDS = ["work", "access", "loc", "url"];
  const PREMISE_FIELDS = ["role", "loc", "quote", "via", "why", "review"];
  const QUOTE_MAX = 500;
  const DATE = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
  const HASH = /^[0-9a-f]{64}$/;
  const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
  const isObj = (x) => !!x && typeof x === "object" && !Array.isArray(x);
  const str = (x) => typeof x === "string" && x.trim() !== "";

  const accessOf = (ref) => (ref && (ref.access === "read" || ref.access === "formal") ? ref.access : "memory");

  function quoteProblem(q, what) {
    if (typeof q !== "string") return `${what} is not a string`;
    if (/…|\.\.\./.test(q)) return `${what} contains an ellipsis`;
    if (q.trim().length < 10 || q.length > QUOTE_MAX) return `${what} has ${q.length} characters, not 10 to ${QUOTE_MAX}`;
    return null;
  }

  function stampProblems(s, name) {
    if (!isObj(s)) return [`${name} is not an object`];
    const P = [];
    for (const k of Object.keys(s)) if (k !== "date" && k !== "hash") P.push(`${name}: unknown field ${k}`);
    if (typeof s.date !== "string" || !DATE.test(s.date)) P.push(`${name}.date ${s.date} is not YYYY-MM-DD`);
    if (typeof s.hash !== "string" || !HASH.test(s.hash)) P.push(`${name}.hash is not 64 hex digits`);
    return P;
  }

  const reviewProblems = (r, name) => (!Array.isArray(r) ? [`${name} is not a list`] : r.filter((c) => !REVIEW_FIELD.includes(c)).map((c) => `${name} ${c} is not one of ${REVIEW_FIELD.join(", ")}`));

  // the problems of one entry of premises of a reference
  function premiseProblems(p, e, access) {
    const P = [], n = `premise ${p}`;
    if (!isObj(e)) return [`${n}: entry is not an object { role, … }`];
    for (const k of Object.keys(e)) if (!PREMISE_FIELDS.includes(k)) P.push(`${n}: unknown field ${k}`);
    if (!ROLES.includes(e.role)) { P.push(`${n}: role ${e.role} is not one of ${ROLES.join(", ")}`); return P; }
    if (e.loc !== undefined && !str(e.loc)) P.push(`${n}: loc is not a non-empty string`);
    if (access === "formal" && e.quote !== undefined) P.push(`${n}: quote at formal`);
    if (access === "formal" && (e.role === "own" || e.role === "cited") && e.loc === undefined) P.push(`${n}: loc missing at role ${e.role}`);
    if (e.via !== undefined) {
      if (access !== "formal") P.push(`${n}: via at ${access}`);
      else if (!(Array.isArray(e.via) && e.via.every(str))) P.push(`${n}: via is not a list`);
    }
    if (access === "read" && (e.role === "own" || e.role === "cited")) {
      if (e.loc === undefined) P.push(`${n}: loc missing at role ${e.role}`);
      if (e.quote === undefined) P.push(`${n}: quote missing at role ${e.role}`);
    }
    if (access === "read" && e.quote !== undefined) { const q = quoteProblem(e.quote, `${n}: quote`); if (q) P.push(q); }
    if (e.role === "implicit" && !str(e.why)) P.push(`${n}: role implicit without why`);
    if (e.role !== "implicit" && e.why !== undefined) P.push(`${n}: why at role ${e.role}`);
    if (e.review !== undefined) reviewProblems(e.review, `${n}: review`).forEach((m) => P.push(m));
    return P;
  }

  // the problems of one reference without knowledge of the proof
  function refFieldProblems(ref) {
    const P = [];
    if (!isObj(ref)) return ["reference is not an object"];
    for (const k of Object.keys(ref)) if (!FIELDS.includes(k)) P.push(`unknown field ${k}`);
    if (!str(ref.work)) P.push("work missing");
    if (ref.access !== undefined && !ACCESS.includes(ref.access)) { P.push(`access ${ref.access} is not one of ${ACCESS.join(", ")}`); return P; }
    if (ref.loc !== undefined && !str(ref.loc)) P.push("loc is not a non-empty string");
    if (ref.url !== undefined && !str(ref.url)) P.push("url is not a non-empty string");
    const a = accessOf(ref);
    if (a === "memory") {
      for (const k of Object.keys(ref)) if (FIELDS.includes(k) && !MEMORY_FIELDS.includes(k)) P.push(`field ${k} at a reference from memory`);
      return P;
    }
    if (a === "read") {
      if (ref.loc === undefined) P.push("loc missing at read");
      if (ref.quote === undefined) P.push("quote missing at read");
      else { const q = quoteProblem(ref.quote, "quote"); if (q) P.push(q); }
      if (ref.accessed === undefined) P.push("accessed missing at read");
      else if (typeof ref.accessed !== "string" || !DATE.test(ref.accessed)) P.push(`accessed ${ref.accessed} is not YYYY-MM-DD`);
      for (const k of ["decl", "leanCheck", "deps", "auxiliary", "parts", "covers"]) if (ref[k] !== undefined) P.push(`field ${k} at read`);
    } else {
      if (!str(ref.decl)) P.push("decl missing at formal");
      const L = ref.leanCheck;
      if (L === undefined) P.push("leanCheck missing at formal");
      else if (!isObj(L)) P.push("leanCheck is not an object");
      else {
        for (const k of Object.keys(L)) if (!["mathlibRev", "leanVersion", "axioms"].includes(k)) P.push(`leanCheck: unknown field ${k}`);
        if (!str(L.mathlibRev)) P.push("leanCheck.mathlibRev missing");
        if (!str(L.leanVersion)) P.push("leanCheck.leanVersion missing");
        if (!(Array.isArray(L.axioms) && L.axioms.every(str))) P.push("leanCheck.axioms is not a list of names");
        else if (L.axioms.includes("sorryAx")) P.push("leanCheck.axioms contains sorryAx");
      }
      if (ref.quote !== undefined) P.push("field quote at formal");
      if (ref.deps === undefined) P.push("deps missing at formal");
      else if (!DEPS.includes(ref.deps)) P.push(`deps ${ref.deps} is not one of ${DEPS.join(", ")}`);
      else if (ref.deps === "source" && ref.coverage === "section") P.push("coverage section at deps source");
      const X = ref.auxiliary;
      if (X !== undefined) {
        if (!(Array.isArray(X) && X.every(str))) P.push("auxiliary is not a list of names");
        else {
          const twice = X.find((x, i) => X.indexOf(x) !== i);
          if (twice !== undefined) P.push(`auxiliary has a repeated entry ${twice}`);
          if (X.includes(ref.decl)) P.push("auxiliary contains decl");
        }
      }
      // parts and covers (todo B464.12)
      const T = ref.parts;
      if (T === undefined) { if (ref.covers !== undefined) P.push("covers without parts"); }
      else if (!(Array.isArray(T) && T.length)) P.push("parts is not a non-empty list");
      else {
        const seen = new Set([ref.decl]);
        T.forEach((t, j) => {
          const n = `parts[${j}]`;
          if (!isObj(t)) { P.push(`${n} is not an object { decl, covers }`); return; }
          for (const k of Object.keys(t)) if (k !== "decl" && k !== "covers") P.push(`${n}: unknown field ${k}`);
          if (!str(t.decl)) P.push(`${n}: decl missing`);
          else if (seen.has(t.decl)) P.push(`${n}: decl ${t.decl} twice or equal to decl`);
          else seen.add(t.decl);
          if (!str(t.covers)) P.push(`${n}: covers missing`);
        });
        if (!str(ref.covers)) P.push("covers missing at a reference with parts");
        const D = partDecls(ref);
        if (Array.isArray(X) && X.some((x) => D.includes(x))) P.push("auxiliary contains a declaration of parts");
        if (isObj(ref.premises)) for (const [p, e] of Object.entries(ref.premises))
          if (isObj(e) && Array.isArray(e.via) && e.via.some((x) => D.includes(x))) P.push(`premise ${p}: via contains a declaration of parts`);
      }
      if (ref.accessed !== undefined && (typeof ref.accessed !== "string" || !DATE.test(ref.accessed))) P.push(`accessed ${ref.accessed} is not YYYY-MM-DD`);
    }
    if (ref.match === undefined) P.push(`match missing at ${a}`);
    else if (!MATCH.includes(ref.match)) P.push(`match ${ref.match} is not one of ${MATCH.join(", ")}`);
    if (ref.match !== undefined && ref.match !== "same" && !str(ref.matchNote)) P.push(`matchNote missing at match ${ref.match}`);
    if (ref.match === "same" && ref.matchNote !== undefined) P.push("matchNote at match same");
    if (ref.coverage === undefined) P.push(`coverage missing at ${a}`);
    else if (!COVERAGE.includes(ref.coverage)) P.push(`coverage ${ref.coverage} is not one of ${COVERAGE.join(", ")}`);
    if (ref.coverage === "section" && !str(ref.scope)) P.push("scope missing at coverage section");
    if (ref.scope !== undefined && !str(ref.scope)) P.push("scope is not a non-empty string");
    if (ref.premises === undefined) P.push(`premises missing at ${a}`);
    else if (!isObj(ref.premises)) P.push("premises is not an object");
    else for (const [p, e] of Object.entries(ref.premises)) premiseProblems(p, e, a).forEach((m) => P.push(m));
    if (ref.review !== undefined) reviewProblems(ref.review, "review").forEach((m) => P.push(m));
    if (ref.verified !== undefined) stampProblems(ref.verified, "verified").forEach((m) => P.push(m));
    return P;
  }

  // the declarations of parts of a reference formal or of an entry formal of a statement (todo B464.12)
  const partDecls = (ref) => (isObj(ref) && Array.isArray(ref.parts) ? ref.parts : []).filter((t) => isObj(t) && str(t.decl)).map((t) => t.decl);

  // a reference read or formal without problems of form: it can document, and it gives reasons for a check by a person
  const candidate = (ref) => accessOf(ref) !== "memory" && refFieldProblems(ref).length === 0;
  const isStale = (proof, hash) => !!(proof && isObj(proof.checked) && typeof hash === "string" && proof.checked.hash !== hash);

  function documents(ref, proof, hash) {
    if (!candidate(ref) || (ref.review && ref.review.length) || isStale(proof, hash)) return false;
    return isObj(ref.verified) && typeof hash === "string" && ref.verified.hash === hash;
  }
  const documenting = (proof, hash) => ((proof && Array.isArray(proof.refs) && proof.refs) || []).filter((r) => documents(r, proof, hash));

  function edgeEvidence(proof, premiseRef, hash) {
    return documenting(proof, hash).some((r) => {
      const e = r.premises[premiseRef];
      return e && (e.role === "own" || e.role === "cited") && !(e.review && e.review.length);
    }) ? "documented" : "reconstructed";
  }

  // status, works of the documenting references, reconstructed premises, stale, and what is missing for "documented"
  function proofEvidence(proof, hash) {
    const D = documenting(proof, hash), works = [];
    D.forEach((r) => { if (!works.includes(r.work)) works.push(r.work); });
    const reconstructed = ((proof && proof.premises) || []).filter((p) => edgeEvidence(proof, p, hash) === "reconstructed");
    const missing = [];
    if (reconstructed.length) missing.push("reconstructed edges");
    if (!D.some((r) => r.coverage === "section")) missing.push("no documenting reference with coverage section");
    if (proof && Array.isArray(proof.cases) && (proof.casesCover === undefined || casesCoverProblems(proof).length)) missing.push("cases without casesCover");
    const status = !D.length ? "reconstructed" : missing.length ? "partly documented" : "documented";
    return { status, works, reconstructed, stale: isStale(proof, hash), missing: D.length ? missing : ["no documenting reference"] };
  }

  // the problems of the field checked; at a proof with a reference read or formal it is required
  function checkedProblems(proof) {
    if (proof.checked === undefined) return ((proof.refs || []).some((r) => accessOf(r) !== "memory")) ? ["checked missing at a proof with a reference read or formal"] : [];
    return stampProblems(proof.checked, "checked");
  }

  // the problems of the references of a proof and of checked
  function refProblems(proof) {
    const P = [], premises = new Set((proof && proof.premises) || []);
    if (proof.refs !== undefined && !Array.isArray(proof.refs)) return ["refs is not a list"];
    (proof.refs || []).forEach((r, i) => {
      const w = (r && r.work) || `entry ${i}`;
      refFieldProblems(r).forEach((m) => P.push(`refs ${w}: ${m}`));
      if (isObj(r) && isObj(r.premises)) for (const p of Object.keys(r.premises)) if (!premises.has(p)) P.push(`refs ${w}: premises: ${p} is not a premise of the proof`);
    });
    checkedProblems(proof).forEach((m) => P.push(m));
    return P;
  }

  // the original paper of a proof (todo B607.4)
  const ORIGINAL_FIELDS = ["authors", "title", "year", "journal", "volume", "pages", "publisher", "place", "where", "url", "accessed"];
  const CITATION = ["journal", "volume", "pages"];
  const SEARCH = /\/search(?=[/?#.]|$)|[?&](q|query|search)=/i;
  function originalPaperProblems(proof) {
    const L = proof && proof.originalPaper;
    if (L === undefined) return [];
    if (!(Array.isArray(L) && L.length)) return ["originalPaper is not a non-empty list"];
    const P = [];
    L.forEach((o, i) => {
      const at = `originalPaper[${i}]`;
      if (!isObj(o)) { P.push(`${at} is not an object`); return; }
      for (const k of Object.keys(o)) if (!ORIGINAL_FIELDS.includes(k)) P.push(`${at}: unknown field ${k}`);
      for (const k of ["authors", "title"]) if (!str(o[k])) P.push(`${at}: ${k} missing or empty`);
      if (!Number.isInteger(o.year)) P.push(`${at}: year is not an integer`);
      if (o.where !== undefined && !str(o.where)) P.push(`${at}: where is empty`);
      for (const k of CITATION.concat(["publisher", "place"])) if (o[k] !== undefined && !str(o[k])) P.push(`${at}: ${k} is not a string or empty`);
      const n = CITATION.filter((k) => o[k] !== undefined).length;
      if (n && n < 3) P.push(`${at}: journal, volume and pages stand together or not at all`);
      if (o.publisher !== undefined && o.journal !== undefined) P.push(`${at}: publisher together with journal`);
      if (o.where !== undefined && o.journal !== undefined) P.push(`${at}: where together with journal`);
      if (o.where !== undefined && o.publisher !== undefined) P.push(`${at}: where together with publisher`);
      if (o.place !== undefined && o.publisher === undefined) P.push(`${at}: place without publisher`);
      if (o.url !== undefined) {
        if (!str(o.url)) P.push(`${at}: url is empty`);
        else if (!o.url.startsWith("https://")) P.push(`${at}: url does not begin with https://`);
        else if (SEARCH.test(o.url)) P.push(`${at}: url is a search, not a page: ${o.url}`);
        if (o.accessed === undefined) P.push(`${at}: accessed missing at a url`);
      } else if (o.accessed !== undefined) P.push(`${at}: accessed without url`);
      if (o.accessed !== undefined && !(typeof o.accessed === "string" && DATE.test(o.accessed))) P.push(`${at}: accessed is not YYYY-MM-DD`);
    });
    return P;
  }
  function originalPaperWarnings(proof) {
    const L = proof && proof.originalPaper;
    return Array.isArray(L) ? L.map((o, i) => (o && o.where !== undefined ? `originalPaper[${i}]: where not yet split into journal, volume and pages: ${o.where}` : null)).filter(Boolean) : [];
  }

  // the credit of a proof against its original papers (user, 24 November 2026, S253: "Autor und Jahr eines Beweises müssen falls
  // vorhanden mit Autor und Jahr eines Originalpapers des Beweises übereinstimmen"): credit = { year, people: [names] }, the year
  // and the persons the card shows at the proof; one message when the year lies outside the years of the original papers (with
  // one paper or one year: is not that year; with papers of several years: before the first or after the last, because such a
  // proof is spread over several papers; coordinator, 25 November 2026, todo B705.4*), one per person whose last name stands in
  // no author line of the original papers; nothing without original papers
  function creditProblems(proof, credit) {
    const L = (proof && Array.isArray(proof.originalPaper) ? proof.originalPaper : []).filter(Boolean), out = [];
    if (!L.length || !credit) return out;
    const fold = (x) => String(x || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    // years only through DATING (shared_scripts/dating.js; todo B855*): a decade "196X" is the period 1960–1969, not 196
    const D = window.DATING || (typeof require === "function" ? require("./dating.js") : null);
    const span = creditSpan(L, credit, D);
    if (span && (span.credit.to < span.first || span.credit.from > span.last)) {
      const y = D.format(credit.year), a = D.format(span.firstValue), b = D.format(span.lastValue);
      out.push(span.first === span.last && a === b ? `credit year ${y} differs from the year ${a} of the first original paper`
        : `credit year ${y} lies outside the years ${a} to ${b} of the original papers`);
    }
    const authors = fold(L.map((o) => o.authors).join(" "));
    // the last word of a person name, without suffixes such as "Jr.", must occur among the authors
    for (const name of credit.people || []) { const words = String(name).split(" ").filter((w) => !/^(jr|sr|ii|iii).?$/i.test(w)); const last = fold(words.pop() || ""); if (last && !authors.includes(last)) out.push(`credit ${name} is no author of an original paper`); }
    return out;
  }

  // the periods of the credit year and of the original papers, read with DATING: { credit: { from, to }, first, last, firstValue,
  // lastValue, gap }; first is the earliest year a paper may have, last the latest; gap the distance of the credit period to
  // [first, last] (0 when they touch); null without DATING, without a valid credit year or without a paper with a valid year
  function creditSpan(papers, credit, D) {
    if (!D || !credit) return null;
    const c = D.parse(credit.year);
    const P = (papers || []).filter(Boolean).map((o) => ({ v: o.year, p: D.parse(o.year) })).filter((x) => x.p);
    if (!c || !P.length) return null;
    const lo = P.reduce((m, x) => (x.p.from < m.p.from ? x : m)), hi = P.reduce((m, x) => (x.p.to > m.p.to ? x : m));
    const first = lo.p.from, last = hi.p.to;
    const gap = c.to < first ? first - c.to : c.from > last ? c.from - last : 0;
    return { credit: c, first, last, firstValue: lo.v, lastValue: hi.v, gap };
  }

  // SHA-256 (FIPS 180-4) of a string, encoded as UTF-8; synchronous, so that the page and Node compute the same value
  function sha256(text) {
    const bytes = unescape(encodeURIComponent(text)), n = bytes.length;
    const K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01,
      0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f,
      0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70,
      0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a,
      0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
    const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const words = new Array(((n + 9 + 63) >> 6) << 4).fill(0);
    for (let i = 0; i < n; i++) words[i >> 2] |= bytes.charCodeAt(i) << (24 - (i % 4) * 8);
    words[n >> 2] |= 0x80 << (24 - (n % 4) * 8);
    words[words.length - 1] = (n * 8) >>> 0;
    words[words.length - 2] = Math.floor(n / 0x20000000);
    const rot = (x, k) => (x >>> k) | (x << (32 - k)), W = new Array(64);
    for (let b = 0; b < words.length; b += 16) {
      for (let t = 0; t < 64; t++) {
        if (t < 16) W[t] = words[b + t] | 0;
        else {
          const s0 = rot(W[t - 15], 7) ^ rot(W[t - 15], 18) ^ (W[t - 15] >>> 3), s1 = rot(W[t - 2], 17) ^ rot(W[t - 2], 19) ^ (W[t - 2] >>> 10);
          W[t] = (W[t - 16] + s0 + W[t - 7] + s1) | 0;
        }
      }
      let [a, bb, c, d, e, f, g, h] = H;
      for (let t = 0; t < 64; t++) {
        const t1 = (h + (rot(e, 6) ^ rot(e, 11) ^ rot(e, 25)) + ((e & f) ^ (~e & g)) + K[t] + W[t]) | 0;
        const t2 = ((rot(a, 2) ^ rot(a, 13) ^ rot(a, 22)) + ((a & bb) ^ (a & c) ^ (bb & c))) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + bb) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    return H.map((x) => ("0000000" + (x >>> 0).toString(16)).slice(-8)).join("");
  }

  // JSON with sorted keys and without undefined values
  function canonical(x) {
    if (Array.isArray(x)) return "[" + x.map((v) => (v === undefined ? "null" : canonical(v))).join(",") + "]";
    if (isObj(x)) return "{" + Object.keys(x).sort().filter((k) => x[k] !== undefined).map((k) => JSON.stringify(k) + ":" + canonical(x[k])).join(",") + "}";
    return JSON.stringify(x === undefined ? null : x);
  }

  // the assignments of a reference that enter the hash, with the places and quotes of the reference and of its premises,
  // scope and matchNote (todo B297)
  function assignment(ref, editions) {
    if (!isObj(ref)) return null;
    const roles = {}, places = {};
    if (isObj(ref.premises)) for (const [p, e] of Object.entries(ref.premises)) {
      roles[p] = isObj(e) ? e.role : e;
      places[p] = isObj(e) ? { loc: e.loc, quote: e.quote, via: e.via } : null;
    }
    return { work: ref.work, access: accessOf(ref), loc: ref.loc, quote: ref.quote, match: ref.match, matchNote: ref.matchNote,
      coverage: ref.coverage, scope: ref.scope, roles, places, decl: ref.decl, leanCheck: ref.leanCheck, deps: ref.deps,
      auxiliary: Array.isArray(ref.auxiliary) ? ref.auxiliary.slice().sort() : ref.auxiliary,
      covers: ref.covers, parts: Array.isArray(ref.parts) ? ref.parts.filter(isObj).map((t) => ({ decl: t.decl, covers: t.covers }))
        .sort((a, b) => (String(a.decl) < String(b.decl) ? -1 : String(a.decl) > String(b.decl) ? 1 : 0)) : ref.parts,
      edition: accessOf(ref) === "read" ? ((editions || {})[ref.work] || "") : undefined };
  }

  // the canonical form of the checked state: theorem { text, formula }, premises [{ id (global), text, formula }], the proof,
  // editions { work: edition } (references.js)
  // an idea without TeX; an idea with $…$ needs IDEA_TEX (shared_scripts/idea-tex.js, loaded before this script or found by
  // require in Node)
  function ideaText(s) {
    if (s.indexOf("$") < 0) return s;
    const IT = window.IDEA_TEX || (typeof require === "function" ? require("./idea-tex.js") : null);
    // without IDEA_TEX (a script that loads this file alone) the idea as it stands
    return IT ? IT.rich(s) : s;
  }
  function canonicalForm(theorem, premises, proof, editions) {
    const P = (premises || []).map((p) => ({ id: p.id || "", text: p.text || "", formula: p.formula || "" })).sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
    const cases = (proof && Array.isArray(proof.cases) ? proof.cases : []).map((c) => ({ id: c && c.id, label: c && c.label, premises: ((c && c.premises) || []).slice().sort() }));
    const steps = (proof && Array.isArray(proof.steps) ? proof.steps : []).map((s) => (!isObj(s) ? null : { id: s.id, claim: s.claim, uses: s.uses, assumes: s.assumes, case: s.case,
      discharges: s.discharges, refIndex: s.refIndex, reconstructed: s.reconstructed, ref: s.ref === undefined ? undefined : assignment(s.ref, editions) }));
    const refs = (proof && Array.isArray(proof.refs) ? proof.refs : []).filter((r) => accessOf(r) !== "memory").map((r) => assignment(r, editions));
    // theories the proof presupposes as a whole (todo B305): only a non-empty list enters, sorted, so that the hashes of proofs
    // without the field stay valid
    const theories = proof && Array.isArray(proof.theories) && proof.theories.length ? proof.theories.slice().sort() : undefined;
    // the proof idea (todo B464.12): only at a proof with a reference formal, in refs or in ref of a step, so that the hashes
    // of proofs with read references only stay valid; verified at formal is bound to the idea that was compared
    const formal = (proof && Array.isArray(proof.refs) ? proof.refs : []).concat((proof && Array.isArray(proof.steps) ? proof.steps : []).map((s) => isObj(s) && s.ref))
      .some((r) => isObj(r) && accessOf(r) === "formal");
    // the idea in its form without TeX (IDEA_TEX.rich, todo B638), so that writing formulas as $…$ keeps the hash
    const idea = formal ? ideaText(typeof proof.idea === "string" ? proof.idea : "") : undefined;
    return canonical({ theorem: { text: (theorem && theorem.text) || "", formula: (theorem && theorem.formula) || "" }, premises: P, cases, steps, refs, theories, idea });
  }
  const proofHash = (theorem, premises, proof, editions) => sha256(canonicalForm(theorem, premises, proof, editions));

  function reviewReasons(proof, hash) {
    const C = ((proof && Array.isArray(proof.refs) && proof.refs) || []).filter(candidate);
    if (!C.length) return [];
    const got = new Set();
    if (isStale(proof, hash)) got.add("stale");
    C.forEach((r) => {
      const E = Object.values(r.premises);
      if (E.some((e) => e.role === "implicit")) got.add("implicit");
      if (r.match !== "same") got.add("match");
      if (r.leanCheck && r.leanCheck.axioms.some((x) => !STANDARD_AXIOMS.includes(x))) got.add("axioms");
      (r.review || []).forEach((c) => got.add(c));
      E.forEach((e) => (e.review || []).forEach((c) => got.add(c)));
    });
    return REVIEW.filter((c) => got.has(c));
  }

  const accessLabel = (ref) => ({ read: "read", formal: "formal", memory: "from memory" })[accessOf(ref)];

  // casesCover (todo B279): form only; a proof with cases without it is a warning of check-theorems.js until B279 fills it
  function casesCoverProblems(proof) {
    const c = proof.casesCover, P = [];
    if (c === undefined) return P;
    if (!Array.isArray(proof.cases)) P.push("casesCover at a proof without cases");
    if (!isObj(c)) return P.concat("casesCover is not an object");
    for (const k of Object.keys(c)) if (!["by", "premise", "note"].includes(k)) P.push(`casesCover: unknown field ${k}`);
    if (c.by !== "trivial" && c.by !== "premise") P.push(`casesCover.by ${c.by} is not trivial or premise`);
    if (!str(c.note)) P.push("casesCover.note missing");
    if (c.by === "premise") {
      if (!str(c.premise)) P.push("casesCover.premise missing at by premise");
      else if (!((proof.premises || []).includes(c.premise))) P.push(`casesCover.premise ${c.premise} is not a premise of the proof`);
    } else if (c.premise !== undefined) P.push("casesCover.premise at by trivial");
    return P;
  }

  // steps (todo B142, B285 F1, B296): form, cases and discharges
  function stepProblems(proof) {
    const S = proof.steps, P = [];
    if (S === undefined) return P;
    if (!Array.isArray(S)) return ["steps is not a list"];
    const premises = new Set(proof.premises || []), cases = (Array.isArray(proof.cases) ? proof.cases : []).filter(isObj);
    const caseOf = new Map(cases.map((c) => [c.id, new Set(Array.isArray(c.premises) ? c.premises : [])]));
    const inSomeCase = new Set(cases.flatMap((c) => (Array.isArray(c.premises) ? c.premises : [])));
    const refs = Array.isArray(proof.refs) ? proof.refs : [];
    const seen = new Map(); // id -> step
    S.forEach((s, j) => {
      if (!isObj(s)) { P.push(`steps: entry ${j} is not an object`); return; }
      const n = `steps: ${typeof s.id === "string" ? s.id : "entry " + j}`;
      for (const k of Object.keys(s)) if (!["id", "claim", "uses", "assumes", "case", "discharges", "ref", "refIndex", "reconstructed"].includes(k)) P.push(`${n}: unknown field ${k}`);
      if (typeof s.id !== "string" || !SLUG.test(s.id)) P.push(`${n}: id is not a slug`);
      else if (seen.has(s.id)) P.push(`${n}: id twice`);
      if (!str(s.claim)) P.push(`${n}: claim missing`);
      const usedSteps = [], usedPremises = [];
      if (!Array.isArray(s.uses)) P.push(`${n}: uses is not a list`);
      else for (const u of s.uses) {
        if (typeof u === "string" && u.startsWith("step:")) { const t = seen.get(u.slice(5)); if (t) usedSteps.push(t); else P.push(`${n}: uses ${u}, not an earlier step`); }
        else if (premises.has(u)) usedPremises.push(u);
        else P.push(`${n}: uses ${u}, not a premise of the proof (steps are written step:<id>)`);
      }
      if (s.assumes !== undefined && !(Array.isArray(s.assumes) && s.assumes.every(str))) P.push(`${n}: assumes is not a list of non-empty strings`);
      if (s.case !== undefined) {
        if (!caseOf.has(s.case)) P.push(`${n}: case ${s.case} is not the id of a case`);
        else {
          const own = caseOf.get(s.case);
          usedPremises.filter((u) => inSomeCase.has(u) && !own.has(u)).forEach((u) => P.push(`${n}: uses ${u}, a premise of another case`));
          usedSteps.filter((t) => t.case !== undefined && t.case !== s.case).forEach((t) => P.push(`${n}: uses step:${t.id} of case ${t.case}`));
        }
      }
      const D = s.discharges;
      if (D !== undefined && !(Array.isArray(D) && D.every(str))) P.push(`${n}: discharges is not a list of non-empty strings`);
      else {
        const dCases = (D || []).filter((d) => d.startsWith("case:")).map((d) => d.slice(5));
        const assumed = new Set(); const walk = (t) => { (t.assumes || []).forEach((a) => assumed.add(a)); }; [...seen.values()].forEach(walk);
        dCases.filter((c) => !caseOf.has(c)).forEach((c) => P.push(`${n}: discharges case:${c}, not the id of a case`));
        (D || []).filter((d) => !d.startsWith("case:") && !assumed.has(d)).forEach((d) => P.push(`${n}: discharges "${d}", not an assumption of an earlier step`));
        if (s.case !== undefined && dCases.length) P.push(`${n}: a step of a case discharges cases`);
        if (s.case === undefined) {
          const needed = [...new Set(usedSteps.map((t) => t.case).filter((c) => c !== undefined))];
          const undischarged = needed.filter((c) => !dCases.includes(c));
          undischarged.forEach((c) => P.push(`${n}: uses steps of case ${c} without discharges case:${c}`));
          if (!undischarged.length && dCases.length && dCases.length < caseOf.size) P.push(`${n}: discharges only ${dCases.length} of ${caseOf.size} cases`);
        }
      }
      const kinds = ["ref", "refIndex", "reconstructed"].filter((k) => s[k] !== undefined);
      if (kinds.length !== 1) P.push(`${n}: exactly one of ref, refIndex and reconstructed: true`);
      if (s.reconstructed !== undefined && s.reconstructed !== true) P.push(`${n}: reconstructed must be true or absent`);
      if (s.refIndex !== undefined && !(Number.isInteger(s.refIndex) && s.refIndex >= 0 && s.refIndex < refs.length && accessOf(refs[s.refIndex]) !== "memory"))
        P.push(`${n}: refIndex ${s.refIndex} is not the index of a reference read or formal in refs`);
      if (s.ref !== undefined) {
        refFieldProblems(s.ref).forEach((m) => P.push(`${n}: ref: ${m}`));
        if (isObj(s.ref) && isObj(s.ref.premises)) for (const p of Object.keys(s.ref.premises)) if (!usedPremises.includes(p)) P.push(`${n}: ref: premises: ${p} is not a premise in uses`);
      }
      if (typeof s.id === "string" && !seen.has(s.id)) seen.set(s.id, s);
    });
    return P;
  }

  // the read edition of each work of references.js, "" when it has none (the hash contains it)
  const editionsOf = (references) => Object.fromEntries(Object.entries(references || {}).map(([k, w]) => [k, (w && w.edition) || ""]));

  // the references read or formal without problems of form that make the edge p -> proof questionable, with their codes:
  // the role implicit, a review entry at the premise, or a review entry of the reference that names the premise (todo B290)
  function questionReasons(proof, premiseRef) {
    const out = [];
    ((proof && Array.isArray(proof.refs) && proof.refs) || []).filter(candidate).forEach((r) => {
      const e = r.premises[premiseRef];
      if (!e) return;
      if (e.role === "implicit") out.push({ work: r.work, code: "implicit", why: e.why });
      (e.review || []).forEach((c) => out.push({ work: r.work, code: c }));
      (r.review || []).forEach((c) => out.push({ work: r.work, code: c }));
    });
    return out;
  }

  // the mark of the edge p -> proof on the page: documented, questionable (a reconstructed edge that a source uses without
  // documenting it) or reconstructed; a stale proof has no questionable edges (todo B290)
  function edgeMark(proof, premiseRef, hash) {
    if (edgeEvidence(proof, premiseRef, hash) === "documented") return "documented";
    if (!isStale(proof, hash) && questionReasons(proof, premiseRef).length) return "questionable";
    return "reconstructed";
  }

  // the premise list is complete according to a source when a documenting reference has coverage section (todo B311,
  // B464.12)
  function premisesComplete(proof, hash) {
    const works = [], D = documenting(proof, hash).filter((r) => r.coverage === "section");
    D.forEach((r) => { if (!works.includes(r.work)) works.push(r.work); });
    return { complete: works.length > 0, works, formal: D.length > 0 && D.every((r) => accessOf(r) === "formal") };
  }
  // the sentence on the completeness of the premise list (todo B464.12, K1): a = { complete, completeFormal } as assess gives
  // them, names = the works of completeBy as text; lower case, the page capitalises it
  function completenessText(a, names) {
    if (!a || !a.complete) return "premises not checked for completeness";
    return a.completeFormal ? `no theorem of the database is missing among the premises according to ${names} (the Lean proof may use further results that are not nodes of the database)`
      : `premises complete according to ${names}`;
  }

  // the paths of a formal reference per premise: { premise: [auxiliary lemmas] }, undefined when no premise has via (todo B464)
  function viaOf(ref) {
    if (!isObj(ref) || accessOf(ref) !== "formal" || !isObj(ref.premises)) return undefined;
    const out = {};
    for (const [p, e] of Object.entries(ref.premises)) if (isObj(e) && Array.isArray(e.via)) out[p] = e.via.slice();
    return Object.keys(out).length ? out : undefined;
  }

  // the entries of auxiliary and via of the formal references of a proof (and of ref of its steps) that are declarations of
  // nodes (nodeDecls: a Set of decl, variants and parts of all entries formal); such a lemma is a node and belongs into premises
  // (todo B464)
  function nodeDeclProblems(proof, nodeDecls) {
    const P = [], steps = (proof && Array.isArray(proof.steps) && proof.steps) || [];
    const refs = ((proof && Array.isArray(proof.refs) && proof.refs) || []).concat(steps.map((s) => s && s.ref).filter(Boolean));
    refs.forEach((r) => {
      if (!isObj(r) || accessOf(r) !== "formal") return;
      const w = r.work || "formal";
      (Array.isArray(r.auxiliary) ? r.auxiliary : []).filter((x) => nodeDecls.has(x)).forEach((x) => P.push(`refs ${w}: auxiliary ${x} is the declaration of a node; it belongs into premises`));
      if (isObj(r.premises)) for (const [p, e] of Object.entries(r.premises))
        (isObj(e) && Array.isArray(e.via) ? e.via : []).filter((x) => nodeDecls.has(x)).forEach((x) => P.push(`refs ${w}: premise ${p}: via ${x} is the declaration of a node; it belongs into premises`));
    });
    return P;
  }

  // everything the page shows about the evidence of a proof: theorem { text, formula }, premiseOf(ref) -> { id (global),
  // text, formula } | null, editions (editionsOf); hash null when a premise does not exist (as proofHashOf in
  // check-theorems.js), then nothing read documents
  function assess(theorem, proof, premiseOf, editions) {
    const premises = (proof && proof.premises) || [], P = [];
    let missing = false;
    for (const p of premises) { const x = premiseOf(p); if (!x) { missing = true; break; } P.push(x); }
    const hash = missing ? null : proofHash(theorem, P, proof, editions);
    const ev = proofEvidence(proof, hash), marks = {};
    premises.forEach((p) => { marks[p] = edgeMark(proof, p, hash); });
    const done = premisesComplete(proof, hash);
    const refs = ((proof && Array.isArray(proof.refs) && proof.refs) || []).map((r) => ({ work: r && r.work, access: accessOf(r), label: accessLabel(r),
      accessed: r && r.accessed, loc: r && r.loc, quote: r && r.quote, match: r && r.match, coverage: r && r.coverage, documents: documents(r, proof, hash),
      deps: r && r.deps, auxiliary: r && Array.isArray(r.auxiliary) ? r.auxiliary.slice() : undefined, via: viaOf(r),
      matchNote: r && r.matchNote, decl: r && r.decl, covers: r && r.covers,
      parts: r && Array.isArray(r.parts) ? r.parts.filter(isObj).map((t) => ({ decl: t.decl, covers: t.covers })) : undefined,
      // the date of the check by the second agent, only while it fits the current hash
      verified: r && isObj(r.verified) && typeof hash === "string" && r.verified.hash === hash ? r.verified.date : undefined }));
    return { hash, status: ev.status, stale: ev.stale, works: ev.works, marks,
      questionable: premises.filter((p) => marks[p] === "questionable"), reconstructed: premises.filter((p) => marks[p] === "reconstructed"),
      complete: done.complete, completeBy: done.works, completeFormal: done.formal, refs };
  }

  window.PROOF_EVIDENCE = { ACCESS, DEPS, ROLES, MATCH, COVERAGE, REVIEW, STATUS, MARKS, QUOTE_MAX, accessOf, refFieldProblems, documents, edgeEvidence,
    proofEvidence, refProblems, sha256, canonicalForm, proofHash, reviewReasons, accessLabel, casesCoverProblems, stepProblems,
    editionsOf, questionReasons, edgeMark, premisesComplete, completenessText, nodeDeclProblems, partDecls, originalPaperProblems, originalPaperWarnings, creditProblems, creditSpan, assess };
})();
