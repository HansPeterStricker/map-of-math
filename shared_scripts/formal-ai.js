// Rules for two independent fields of a statement (todo B367; user, 15 November 2026: "B366 wie empfohlen"; from B373:
// "Formalisiert in Lean, von KI bewiesen: das sollen zwei unabhängige Felder sein!"). Plan and data model:
// reports/B366 2026-11-15 Lean und KI/plan.md; description in graphs/DATENMODELL.md 2.2 ("formal") and 2.3 ("ai").
//   formal  at the statement: a list, one entry per proof assistant and library or project (extended by todo B603.4; plan
//           reports/B603 2026-11-22 Formalisierungen und Beweisbaeume/plan.md, 3.1; decisions O1 to O5 a, 22 November 2026),
//           { system, library, level, decl?, variants?, parts?, covers?, links?, trees?, match?, matchNote?, matchShort?, proof?,
//             year?, who?, ai?: { system, company }, checkedBy?, source?: { work, url?, loc? }, foundBy?, accessed }
//           the same pair of system and library at most once, with one exception (todo B892): next to an entry with level
//           statement (the library states the whole statement) one entry with level partial or complete and match part or
//           special may stand (the same library proves a special case or a part, Mathlib: FLT for n = 3 and n = 4); a
//           declaration that proves only a special case or a part is such an entry, never a variant
//           matchShort (todo B892): only at match part or special, a short English noun phrase of at most 60 characters that
//           names the special case or the part for the sub-line of the card ("special cases n = 3 and n = 4"); without it the
//           card says "special case" or "part of the statement"
//           variants (todo B464; every system since B603.4, O3 a): further declarations of the same library that prove the
//           same statement in another form, [{ decl, matchNote }]; decl not empty and different from decl of the entry and
//           from each other, matchNote not empty (graphs/tests/lean-deps.js counts decl, all variants and all parts of the
//           entries with system lean as declarations of the node)
//           parts (todo B464.12; every system since B603.4, O3 a): further declarations of the same library that prove
//           another part of the statement than decl, [{ decl, covers }]: a non-empty list, decl different from decl of the
//           entry, from all variants and from each other, covers an English text that names the part. With parts, covers at
//           the entry is required and names the part that decl proves; without parts covers is an error. match is then the
//           match of decl and all parts together
//           links (todo B603.4, Q2 a): the addresses of the entry by kind, a non-empty list [{ kind, url }], kind from
//           LINK_KINDS, each kind at most once, url by urlProblems; replaces the former field url. linksOf(e) is the one
//           place where the page reads them (an entry without links gives an empty list and is shown grey, Q10 a)
//           trees (todo B603.4, Q3 a): representations of the formal proof as a tree or graph, a non-empty list
//           [{ kind, format, url, scope }], kind from TREE_KINDS (only at the systems named there), format from FORMATS,
//           scope from SCOPES, the same pair of kind and url at most once
//           checkedBy (todo B603.4, Q6 a, O1 a; glossary "Stand der Prüfung einer Formalisierung"): one of CHECKED_BY,
//           required at an entry with ai
//           formalWarnings(t): library wiedijk-100 (a list, not a library; Q1 a) and a link of kind source to GitHub on a
//           branch (blob/master, blob/main, blob/develop) instead of a commit
//   ai      at a proof: an AI system found the proof fully or to a substantial part,
//           { system, company, share, date, people?: [{ name, role? }], verification, rediscovered?: true,
//             source: { work, url?, loc? }, accessed, note? }
//   acceptance  at a proof by people that is claimed but not accepted (todo B371; plan reports/B371 2026-11-16 Begonnen nicht
//           abgeschlossen/plan.md), { state, source: { work, url?, loc? }, accessed, note? }; state "claimed" (announced or a
//           preprint, not yet accepted by experts) or "disputed" (a published objection that is not resolved); never at a
//           proof with ai (an AI proof keeps its state only in ai.verification)
// A statement is claimed if it is no conjecture and every proof that is not withdrawn is unaccepted: an AI proof whose
// verification is not confirmed (unconfirmed, in review or checked by the authors), or a proof with acceptance (todo B371,
// decision F1 A). A complete Lean formalization does not lift the claim: the kernel checks only that the proof fits the
// formal statement; whether that statement expresses the theorem and what the proof means, experts judge (todo B610.10;
// user, 25 November 2026: "SO!"). Lean-checked proofs (todo B610.11; user, 25 November 2026, and 7 December 2026: "GO"):
// leanChecked(t, b) is true for a proof b that is not withdrawn when an entry of formal has system lean, effective level
// complete and proof equal to the id of b. summary(t, { lean: true }) counts such a proof as proved (claimed and conditional);
// without the option the result is unchanged. The checks, conditionalOf and the generated lists keep the default; the option
// serves only the switch of areas.html. Like "claimed", "Lean-checked" does not carry over premises (decision D2 a).
// summary(t).aiConfirmed: an AI proof with verification confirmed.
// source (todo B639, F7, E4; plan reports/B639 2026-11-23 Zitationsformat/plan.md, task 3): the source of an entry formal, of
// ai and of acceptance, { work, url?, loc? }: work a key of shared_scripts/references.js (checked with hasWork when the caller
// passes it), url only when it is more exact than the address of the work (a line of a list, a file on GitHub), loc a
// non-empty place; a free title is an error. foundBy (formal only; Q3 of the plan, user, 23 November 2026: "Meines Erachtens
// sind das keine zu nennenden Quellen"): how the project found the entry, an internal non-empty text that is no source and is
// shown nowhere; an entry formal has source or foundBy. sourceProblems(o, at, hasWork, foundBy) is the one check, also for the
// sources of the published lists (tests/check-collections.js). claimSource(t): the source of the first proof with
// acceptance.source or with ai.source and ai.verification not withdrawn, else null; the one choice of the source of "Proof
// claimed" for the card and its references.
// This is the only place of the rules: tests/check-theorems.js reports what formalProblems, formalWarnings, aiProblems,
// acceptanceProblems, acceptanceWarnings and refWarnings find; the page, tests/make-collections.js and the tests read derived facts only through
// summary(t).
// summary(t).easiestProofComplexity (todo B501): the smallest complexity (1 to 5) of the proofs that are not withdrawn, null
// without such a proof with a value and at a conjecture; the one computation for the facet "Proof difficulty"
// of areas.html, the list "Easy to state, hard to prove" (tests/collection-rules.js) and NODE_SHAPES.difficulty.
// summary(t).trees (todo B603.4): the number of entries of trees over all entries of formal, for the later filter (B603.8).
// inLean(e) (todo B1012; before, todo B942, summary(t).statementFormalized for any system): the statement or concept e is
// stated or defined in Lean, an entry of formal with system lean of any level with match same or general (absent match counts
// as same); an entry with match part or special states only a part or a special case and does not count (graphs/CLAUDE.md, "Die
// Passung entscheidet, ob ein Satz formalisiert ist"); other proof assistants do not count. summary(t).leanStatement is
// inLean(t). The one rule of the list "Formalized statements" (tests/collection-rules.js) and of the switch "With Lean
// formalization" of areas.html (concepts too: their entries of formal are Lean entries of Mathlib, todo B995).
// Conditional proofs (todo B610.4; decisions F7 a, F8 a and P4 a of B610, user, 23 November 2026; graphs/DATENMODELL.md 2.2,
// 2.3). A proof is conditional when a premise is a conjecture, or when the proof itself is not claimed and a premise is a
// statement whose proofs are all only claimed (summary(x).claimed). There is no field for it: conditionalOf(t, b, lookup)
// returns these premises of the proof b of the statement t (lookup(ref) gives the statement of a premise of t, or a falsy
// value). A conjecture has only conditional proofs, a theorem never has a conditional proof as the first entry of proofs, and
// a refuted conjecture is never a premise: conditionalProblems(t, lookup, refuted) returns the violations (refuted(ref) is true
// for a premise that is a refuted conjecture; a refutation from a theorem with only claimed proofs does not count, refutedKeys
// of tests/check-theorems.js, todo B610.15), reported as errors by tests/check-theorems.js. summary(t).conditional: t is a
// conjecture with at least one proof that is not withdrawn and not claimed (by these rules every such proof is conditional;
// todo B610.14, user, 25 November 2026: "RH -> X ist natürlich ein vollwertiger Satz mit vollwertigem Beweis. Interessant ist
// aber natürlich vor allem X, deshalb bedingter Beweis mit weißem Kreis und farbigem Punkt in der Mitte"): the conditional proof
// is complete and correct when it is accepted, that is no AI proof without verification confirmed and no proof with acceptance.
// The premise may be any conjecture or a statement with only claimed proofs (RH, GRH for Dirichlet L-functions); claimed does
// not pass on to t through its premises. The premises these rules read are the
// field premises of b as the caller passes it; the page (area-graph-build.js) and tests/check-theorems.js pass the proofs with
// the full list of PROOF_USES.of (shared_scripts/proof-uses.js, every statement of the proof graph; todo B678, B688*).
// effectiveLevel(e) (todo B603.11*; user, 25 November 2026: "wie empfohlen"): the level of an entry formal for the status of
// the statement. Only an entry with match same or general (the formal statement is ours or implies it) counts as complete; at
// match part or special the level complete counts as partial; partial and statement stay. summary (lean, other, systems) and the
// field Status of the card (area-infocard-formal.js) read the level only through it; the card keeps every entry with its line
// Match. An entry whose formal statement neither contains nor implies ours is not entered (the importer's rule). The checks of
// the field itself (formalProblems, formalOnly, provedFormally, refWarnings) read the level as it stands in the data.
// formalDecls(t, system) (todo B603.4): decl, variants and parts of the entries of formal with this system, in this order;
// the declarations a check of way C looks up by the key of the statement (graphs/DATENMODELL.md 2.2.2).
//   window.FORMAL_AI = { SYSTEMS, LEVELS, MATCHES, LINK_KINDS, TREE_KINDS, FORMATS, SCOPES, CHECKED_BY, SHARES,
//                        VERIFICATIONS, ACCEPTANCE, formalProblems, formalWarnings, linksOf, formalDecls, aiProblems,
//                        acceptanceProblems, acceptanceWarnings, refWarnings, summary, aiLine, provedFormally, oneToOne,
//                        libraryName, placeOf, LIBRARY_NAMES, sourceProblems, claimSource, claimSourceOf, conditionalOf, conditionalProblems,
//                        effectiveLevel, leanChecked, conceptFormalProblems, conceptDeclKindProblems,
//                        CONCEPT_FORMAL_FIELDS, CONCEPT_LIBRARIES, CONCEPT_DECL_KINDS, theoryState }
// theoryState(central, opts) (todo B1342): "proved", "claimed" or "none" for a theory by the entities of its central statements
//   formalProblems, aiProblems and acceptanceProblems take hasWork(key) as an optional second argument (tests/check-theorems.js)
// formalOnly (todo B607.4, decision F4 a): a proof with formalOnly: true exists only as a formalization, there is no written
// text; it needs an entry of formal with proof equal to its id and level partial or complete; another value than true is an
// error (formalProblems). provedFormally(t): the entries of formal with level partial or complete, in the order of the data.
// oneToOne(t, proofId): the first of them with proof === proofId (the formalization follows this proof, DATENMODELL.md 2.2.2),
// otherwise null. libraryName(slug): the display name of a library from LIBRARY_NAMES, otherwise the slug. Display names are
// unambiguous: two slugs never share a name (todo B892; user, 3 December 2026: two projects were both "FLT project"), checked
// by tests/test-formal-ai.js. placeOf(e) (todo B892): where a formalization stands, the first part of its sub-line on the card:
// the display name of the library; "distribution" when the library is the system's own (library equal to system: HOL Light,
// HOL4, ACL2, PVS, Naproche); empty at system other (the library names the system, it is the link text) and at an unknown
// library.
// formal at a concept (todo B995.1; graphs/DATENMODELL.md 2.1): conceptFormalProblems(c, hasWork) checks the field formal of a
// concept c, the same form as at a statement without level, proof and trees, with definition (an alternative definition of c
// that the declaration follows), only Lean with Mathlib for now (CONCEPT_LIBRARIES), decl required, matchNote also at match
// same; conceptDeclKindProblems(c, kindOf) reports declarations whose kind is not in CONCEPT_DECL_KINDS (class, structure,
// def, abbrev, irreducible_def, inductive). tests/check-concepts.js reports both as errors. formalDecls and linksOf read a
// concept as they read a statement.
// Messages are without the id of the statement. No DOM access. Loads in the browser as a classic script after
// proof-evidence.js and in Node with vm and a global `window`.
(function () {
  "use strict";
  const root = typeof window !== "undefined" ? window : globalThis;
  const SYSTEMS = [
    { key: "lean", name: "Lean" }, { key: "isabelle", name: "Isabelle" }, { key: "hol-light", name: "HOL Light" },
    { key: "rocq", name: "Rocq (Coq)" }, { key: "metamath", name: "Metamath" }, { key: "mizar", name: "Mizar" },
    // todo B603.4, Q5 a
    { key: "hol4", name: "HOL4" }, { key: "naproche", name: "Naproche" }, { key: "acl2", name: "ACL2" }, { key: "pvs", name: "PVS" },
    { key: "agda", name: "Agda" },
    { key: "other", name: "other" },
  ];
  // the kinds of an address of an entry (todo B603.4, Q2 a)
  const LINK_KINDS = [
    { key: "statement", name: "statement page" }, { key: "source", name: "source file" }, { key: "project", name: "project page" },
    { key: "document", name: "proof document" },
  ];
  // the kinds of a representation as a tree or graph (todo B603.4, Q3 a; names from GLOSSAR.md, section 3) with the systems at
  // which they occur (import-graph also at isabelle: session_graph.pdf of an entry of the Archive of Formal Proofs, O2 a)
  const TREE_KINDS = [
    { key: "blueprint-graph", name: "blueprint graph", systems: ["lean"] },
    { key: "declaration-graph", name: "declaration graph", systems: ["lean"] },
    { key: "tactic-tree", name: "tactic tree", systems: ["lean"] },
    { key: "import-graph", name: "import graph", systems: ["lean", "isabelle"] },
    { key: "proof-outline", name: "proof outline", systems: ["isabelle"] },
    { key: "proof-step-list", name: "proof step list", systems: ["metamath"] },
  ];
  // display names of libraries and projects (todo B607.4); a slug without entry is shown as it is
  const LIBRARY_NAMES = {
    // two different projects formalize Fermat's Last Theorem: the AI project of Anthropic and the project at Imperial College
    // (todo B892)
    mathlib: "Mathlib", flt: "FLT project, Imperial College", "fermats-last-theorem": "Anthropic FLT repository",
    // two repositories formalize the sphere packing in dimension 8: Math Inc completed a fork of the project at EPFL, whose
    // name comes from its blueprint "Sphere Packing in Lean" (todo B892)
    "sphere-packing": "Math Inc sphere packing repository",
    afp: "Archive of Formal Proofs", "set-mm": "set.mm", mml: "Mizar Mathematical Library", "isabelle-hol": "Isabelle/HOL",
    "isabelle-zf": "Isabelle/ZF", "agda-stdlib": "Agda standard library", "pnt-plus": "PrimeNumberTheoremAnd",
    "formal-conjectures": "Formal Conjectures", "erdos-problems": "Erdős problems", "wiedijk-100": "Formalizing 100 Theorems",
    // the libraries of system other name the system (graphs/DATENMODELL.md 2.2.2)
    proofpower: "ProofPower", imandra: "Imandra", megalodon: "Megalodon", nuprl: "Nuprl", nqthm: "Nqthm",
    unknown: "",
  };
  const FORMATS = [{ key: "html", name: "HTML" }, { key: "pdf", name: "PDF" }, { key: "json", name: "JSON" }, { key: "csv", name: "CSV" }, { key: "dot", name: "DOT" }];
  const SCOPES = [{ key: "theorem", name: "this statement" }, { key: "project", name: "the whole project" }];
  // the state of the check of a formalization (todo B603.4, Q6 a, O1 a)
  const CHECKED_BY = [
    { key: "kernel", name: "accepted into the library" }, { key: "author", name: "stated by the author" },
    { key: "independent", name: "checked by others" },
  ];
  // in rank order: statement only < partial (a proof with sorry, or a running project) < complete (no sorry, standard axioms)
  const LEVELS = [{ key: "statement", name: "statement only" }, { key: "partial", name: "partial" }, { key: "complete", name: "complete" }];
  // the values of match as in refs of a proof (graphs/DATENMODELL.md 2.3); read from proof-evidence.js when it is loaded, otherwise
  // this copy of the same four values
  const MATCHES = (root.PROOF_EVIDENCE && root.PROOF_EVIDENCE.MATCH) || ["same", "general", "part", "special"];
  const SHARES = [{ key: "full", name: "fully by AI" }, { key: "substantial", name: "substantial AI share" }];
  const VERIFICATIONS = [
    { key: "unconfirmed", name: "unconfirmed" }, { key: "in-review", name: "in review" },
    { key: "author-checked", name: "checked by the authors" }, { key: "confirmed", name: "confirmed by experts" },
    { key: "withdrawn", name: "withdrawn" },
  ];
  const ACCEPTANCE = [{ key: "claimed", name: "claimed, not yet accepted" }, { key: "disputed", name: "disputed" }];
  const keys = (T) => T.map((x) => x.key);
  const ACCEPTANCE_FIELDS = ["state", "source", "accessed", "note"];
  const FORMAL_FIELDS = ["system", "library", "level", "decl", "variants", "parts", "covers", "links", "trees", "match", "matchNote", "matchShort", "proof", "year", "who", "ai", "checkedBy", "source", "foundBy", "accessed"];
  const AI_FIELDS = ["system", "company", "share", "date", "people", "verification", "rediscovered", "source", "accessed", "note"];
  const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
  const DAY = /^\d{4}-\d{2}-\d{2}$/;
  const DATE = /^\d{4}(-\d{2}(-\d{2})?)?$/;
  // a link to a search instead of a page (B380, B383): a path segment "search" or a query parameter q, query or search
  const SEARCH = /\/search(?=[/?#.]|$)|[?&](q|query|search)=/i;
  const str = (v) => typeof v === "string" && v.trim() !== "";
  const present = (o) => Object.keys(o).filter((k) => o[k] !== undefined);
  const isObj = (o) => o !== null && typeof o === "object" && !Array.isArray(o);

  // problems of a link: empty, not https, or a search
  function urlProblems(u, at) {
    if (!str(u)) return [`${at} is empty`];
    if (!u.startsWith("https://")) return [`${at} does not begin with https://`];
    return SEARCH.test(u) ? [`${at} is a search, not a page: ${u}`] : [];
  }
  // problems of source (or foundBy, only where foundBy is allowed) and accessed (required in formal, ai and acceptance;
  // accessed not at a list, where accessed is undefined and noAccessed set)
  function sourceProblems(o, at, hasWork, foundBy, noAccessed) {
    const P = [];
    if (o.foundBy !== undefined && !foundBy) P.push(`${at}: foundBy is only allowed at an entry formal or a list`);
    if (o.foundBy !== undefined && !str(o.foundBy)) P.push(`${at}: foundBy is empty`);
    if (o.source === undefined && foundBy && o.foundBy !== undefined) { /* an internal note only (Q3) */ }
    else if (!isObj(o.source)) P.push(`${at}: source missing`);
    else {
      for (const k of present(o.source)) if (!["work", "url", "loc"].includes(k)) P.push(`${at}: source: unknown field ${k}${k === "title" ? " (free text; name the work, todo B639)" : ""}`);
      if (!str(o.source.work)) P.push(`${at}: source.work missing`);
      else if (typeof hasWork === "function" && !hasWork(o.source.work)) P.push(`${at}: source.work ${o.source.work} is not in references.js`);
      if (o.source.url !== undefined) P.push(...urlProblems(o.source.url, `${at}: source.url`));
      if (o.source.loc !== undefined && !str(o.source.loc)) P.push(`${at}: source.loc is empty`);
    }
    if (!noAccessed && !(typeof o.accessed === "string" && DAY.test(o.accessed))) P.push(`${at}: accessed missing or not YYYY-MM-DD`);
    return P;
  }
  // the source of one proof q of a claim: its acceptance, else its AI proof unless withdrawn; null without (todo B1194)
  function claimSourceOf(q) {
    if (!q) return null;
    if (isObj(q.acceptance) && q.acceptance.source) return q.acceptance.source;
    return isObj(q.ai) && q.ai.source && q.ai.verification !== "withdrawn" ? q.ai.source : null;
  }
  function claimSource(t) {
    const q = (Array.isArray(t && t.proofs) ? t.proofs : []).find((p) => claimSourceOf(p));
    return q ? claimSourceOf(q) : null;
  }

  // the problems of the field formal of a statement t
  function formalProblems(t, hasWork) {
    const F = t.formal, P = formalOnlyProblems(t);
    if (F === undefined) return P;
    if (!Array.isArray(F)) return P.concat(["formal is not a list"]);
    const proofIds = new Set((Array.isArray(t.proofs) ? t.proofs : []).map((b) => b && b.id));
    const pairs = new Map(), conjecture = t.kind === "conjecture";
    F.forEach((e, i) => {
      const at = `formal[${i}]`;
      if (!isObj(e)) { P.push(`${at} is not an object`); return; }
      for (const k of present(e)) if (!FORMAL_FIELDS.includes(k)) P.push(`${at}: unknown field ${k}`);
      if (!keys(SYSTEMS).includes(e.system)) P.push(`${at}: system ${JSON.stringify(e.system)} is not one of ${keys(SYSTEMS).join(", ")}`);
      if (!(typeof e.library === "string" && SLUG.test(e.library))) P.push(`${at}: library ${JSON.stringify(e.library)} is not a slug`);
      if (!keys(LEVELS).includes(e.level)) P.push(`${at}: level ${JSON.stringify(e.level)} is not one of ${keys(LEVELS).join(", ")}`);
      if (e.decl !== undefined && !str(e.decl)) P.push(`${at}: decl is empty`);
      if (e.links !== undefined) P.push(...linkProblems(e.links, `${at}: links`));
      if (e.trees !== undefined) P.push(...treeProblems(e.trees, e.system, `${at}: trees`));
      if (e.checkedBy !== undefined && !keys(CHECKED_BY).includes(e.checkedBy)) P.push(`${at}: checkedBy ${JSON.stringify(e.checkedBy)} is not one of ${keys(CHECKED_BY).join(", ")}`);
      const match = declListProblems(e, at, P);
      if (e.proof !== undefined && !conjecture && !proofIds.has(e.proof)) P.push(`${at}: proof ${e.proof} is no proof of this statement`);
      if (conjecture && e.proof !== undefined) P.push(`${at}: proof at a conjecture`);
      if (conjecture && e.level !== undefined && e.level !== "statement") P.push(`${at}: level ${e.level} at a conjecture (only statement)`);
      authorProblems(e, at, P);
      P.push(...sourceProblems(e, at, hasWork, true));
      // one entry per pair, or one entry with level statement and one with match part or special beside it (todo B892)
      const pair = e.system + "|" + e.library, slot = e.level === "statement" ? "statement" : match === "part" || match === "special" ? "case" : "proof";
      const before = pairs.get(pair) || [];
      if (before.length && !(before.length === 1 && [before[0], slot].sort().join() === "case,statement")) P.push(`${at}: system ${e.system} with library ${e.library} twice`);
      pairs.set(pair, before.concat(slot));
    });
    return P;
  }
  // the problems of variants, parts, covers, match, matchNote and matchShort of an entry e of formal at the place at (todo
  // B995.1: shared by formalProblems and conceptFormalProblems); pushes the messages to P and returns the match (same when absent).
  // noteAtSame (concepts): a matchNote may stand at match same (the same class of objects, defined differently in the library)
  function declListProblems(e, at, P, noteAtSame) {
    // one set for decl, variants and parts: every declaration of the entry occurs once
    const seen = new Set([e.decl]);
    if (e.variants !== undefined) {
      if (!Array.isArray(e.variants)) P.push(`${at}: variants is not a list`);
      else {
        e.variants.forEach((v, j) => {
          const vt = `${at}: variants[${j}]`;
          if (!isObj(v)) { P.push(`${vt} is not an object { decl, matchNote }`); return; }
          for (const k of present(v)) if (k !== "decl" && k !== "matchNote") P.push(`${vt}: unknown field ${k}`);
          if (!str(v.decl)) P.push(`${vt}: decl missing`);
          else if (seen.has(v.decl)) P.push(`${vt}: decl ${v.decl} twice or equal to decl of the entry`);
          else seen.add(v.decl);
          if (!str(v.matchNote)) P.push(`${vt}: matchNote missing`);
        });
      }
    }
    // parts and covers (todo B464.12)
    if (e.parts === undefined) { if (e.covers !== undefined) P.push(`${at}: covers without parts`); }
    else {
      if (!(Array.isArray(e.parts) && e.parts.length)) P.push(`${at}: parts is not a non-empty list`);
      else {
        e.parts.forEach((v, j) => {
          const vt = `${at}: parts[${j}]`;
          if (!isObj(v)) { P.push(`${vt} is not an object { decl, covers }`); return; }
          for (const k of present(v)) if (k !== "decl" && k !== "covers") P.push(`${vt}: unknown field ${k}`);
          if (!str(v.decl)) P.push(`${vt}: decl missing`);
          else if (seen.has(v.decl)) P.push(`${vt}: decl ${v.decl} twice or equal to decl or a variant`);
          else seen.add(v.decl);
          if (!str(v.covers)) P.push(`${vt}: covers missing`);
        });
        if (!str(e.covers)) P.push(`${at}: covers missing at an entry with parts`);
      }
    }
    const match = e.match === undefined ? "same" : e.match;
    if (!MATCHES.includes(match)) P.push(`${at}: match ${JSON.stringify(e.match)} is not one of ${MATCHES.join(", ")}`);
    else if (match !== "same" && !str(e.matchNote)) P.push(`${at}: matchNote missing at match ${match}`);
    else if (match === "same" && e.matchNote !== undefined && !noteAtSame) P.push(`${at}: matchNote at match same`);
    else if (match === "same" && e.matchNote !== undefined && !str(e.matchNote)) P.push(`${at}: matchNote is empty`);
    if (e.matchShort !== undefined) {
      if (match !== "part" && match !== "special") P.push(`${at}: matchShort only at match part or special`);
      else if (!str(e.matchShort) || e.matchShort.length > 60) P.push(`${at}: matchShort is not a text of at most 60 characters`);
    }
    return match;
  }
  // the problems of year, who and ai of an entry e of formal (todo B995.1: shared by formalProblems and conceptFormalProblems)
  function authorProblems(e, at, P) {
    if (e.year !== undefined && !Number.isInteger(e.year)) P.push(`${at}: year is not an integer`);
    if (e.who !== undefined && !str(e.who)) P.push(`${at}: who is empty`);
    if (e.ai !== undefined) {
      if (!isObj(e.ai)) P.push(`${at}: ai is not an object`);
      else {
        for (const k of present(e.ai)) if (k !== "system" && k !== "company") P.push(`${at}: ai: unknown field ${k}`);
        for (const k of ["system", "company"]) if (!str(e.ai[k])) P.push(`${at}: ai.${k} missing`);
      }
      if (e.checkedBy === undefined) P.push(`${at}: checkedBy missing at an entry with ai`);
    }
  }
  // ---------- the formalization of a definition (todo B995.1; plan reports/B995 2026-12-07 Lean fuer Begriffe/brainstorming.md,
  // decisions of 7 December 2026; graphs/DATENMODELL.md 2.1, "Formalisierung einer Definition") ----------
  // formal at a concept: a list in the form of formal at a statement (2.2.2) without level, proof and trees, with the optional
  // field definition (the name of an alternative definition of the concept that the declaration follows; match is then read
  // against that definition). For now only Lean with Mathlib (CONCEPT_LIBRARIES). decl is required. A matchNote may stand at
  // match same: the declaration defines the same class of objects in another way ("Mathlib defines compactness by filters").
  const CONCEPT_FORMAL_FIELDS = ["system", "library", "decl", "variants", "parts", "covers", "links", "match", "matchNote", "matchShort", "definition", "year", "who", "ai", "checkedBy", "source", "foundBy", "accessed"];
  const CONCEPT_LIBRARIES = [{ system: "lean", library: "mathlib" }];
  // the kinds of a Lean declaration that can formalize a definition (no instance, theorem or lemma)
  const CONCEPT_DECL_KINDS = ["class", "structure", "def", "abbrev", "irreducible_def", "inductive"];
  function conceptFormalProblems(c, hasWork) {
    const F = c && c.formal, P = [];
    if (F === undefined) return P;
    if (!Array.isArray(F)) return ["formal is not a list"];
    const alternatives = (Array.isArray(c.alternativeDefinitions) ? c.alternativeDefinitions : []).filter(isObj).map((d) => d.name).filter(str);
    const pairs = new Set();
    F.forEach((e, i) => {
      const at = `formal[${i}]`;
      if (!isObj(e)) { P.push(`${at} is not an object`); return; }
      for (const k of present(e)) {
        if (CONCEPT_FORMAL_FIELDS.includes(k)) continue;
        P.push(FORMAL_FIELDS.includes(k) ? `${at}: field ${k} is not used at a concept` : `${at}: unknown field ${k}`);
      }
      if (!CONCEPT_LIBRARIES.some((x) => x.system === e.system && x.library === e.library)) P.push(`${at}: system ${JSON.stringify(e.system)} with library ${JSON.stringify(e.library)}; at a concept only ${CONCEPT_LIBRARIES.map((x) => x.system + " with " + x.library).join(", ")} for now`);
      if (!str(e.decl)) P.push(`${at}: decl missing`);
      if (e.links !== undefined) P.push(...linkProblems(e.links, `${at}: links`));
      if (e.checkedBy !== undefined && !keys(CHECKED_BY).includes(e.checkedBy)) P.push(`${at}: checkedBy ${JSON.stringify(e.checkedBy)} is not one of ${keys(CHECKED_BY).join(", ")}`);
      declListProblems(e, at, P, true);
      if (e.definition !== undefined) {
        if (!str(e.definition)) P.push(`${at}: definition is empty`);
        else if (e.definition === c.definitionName && !alternatives.includes(e.definition)) P.push(`${at}: definition names the chosen definition (definitionName); leave it out`);
        else if (!alternatives.includes(e.definition)) P.push(`${at}: definition ${JSON.stringify(e.definition)} is no alternative definition of the concept${alternatives.length ? " (" + alternatives.map((n) => JSON.stringify(n)).join(", ") + ")" : ""}`);
      }
      authorProblems(e, at, P);
      P.push(...sourceProblems(e, at, hasWork, true));
      const pair = e.system + "|" + e.library;
      if (pairs.has(pair)) P.push(`${at}: system ${e.system} with library ${e.library} twice`);
      pairs.add(pair);
    });
    return P;
  }
  // the declarations of formal at a concept c whose kind is no kind of a definition (CONCEPT_DECL_KINDS); kindOf(decl) gives the
  // kind of a Mathlib declaration (from lean-statements.js) or a falsy value when it is not known
  function conceptDeclKindProblems(c, kindOf) {
    const P = [];
    (c && Array.isArray(c.formal) ? c.formal : []).forEach((e, i) => {
      if (!isObj(e) || e.system !== "lean" || e.library !== "mathlib") return;
      for (const d of formalDecls({ formal: [e] }, "lean")) {
        const k = kindOf(d);
        if (k && !CONCEPT_DECL_KINDS.includes(k)) P.push(`formal[${i}]: ${d} is a ${k}, not a definition (${CONCEPT_DECL_KINDS.join(", ")})`);
      }
    });
    return P;
  }
  // the problems of formalOnly at the proofs of t (todo B607.4)
  function formalOnlyProblems(t) {
    const P = [], proved = provedFormally(t);
    for (const b of Array.isArray(t.proofs) ? t.proofs : []) {
      if (!isObj(b) || b.formalOnly === undefined) continue;
      if (b.formalOnly !== true) P.push(`proof ${b.id}: formalOnly must be true or absent`);
      else if (!proved.some((e) => e.proof === b.id)) P.push(`proof ${b.id}: formalOnly without an entry of formal with proof ${b.id} and level partial or complete`);
    }
    return P;
  }
  // the entries of formal that prove the statement at least in part, in the order of the data (todo B607.4)
  function provedFormally(t) {
    return (t && Array.isArray(t.formal) ? t.formal : []).filter((e) => isObj(e) && (e.level === "partial" || e.level === "complete"));
  }
  // the entry of formal that follows the proof proofId one to one, or null (todo B607.4, O7)
  function oneToOne(t, proofId) {
    return provedFormally(t).find((e) => e.proof === proofId) || null;
  }
  // a proof b of t checked in Lean (todo B610.11): not withdrawn, and an entry of formal with system lean, effective level
  // complete and proof equal to the id of b
  function leanChecked(t, b) {
    if (!isObj(b) || withdrawn(b)) return false;
    return (t && Array.isArray(t.formal) ? t.formal : []).some((e) => isObj(e) && e.system === "lean" && effectiveLevel(e) === "complete" && e.proof === b.id);
  }
  const libraryName = (slug) => (Object.prototype.hasOwnProperty.call(LIBRARY_NAMES, slug) ? LIBRARY_NAMES[slug] : slug);
  // where a formalization stands (todo B892): the first part of its sub-line on the card
  const placeOf = (e) => (!isObj(e) || e.system === "other" ? "" : Object.prototype.hasOwnProperty.call(LIBRARY_NAMES, e.library) ? LIBRARY_NAMES[e.library] : e.library === e.system ? "distribution" : e.library || "");

  // problems of the field links of an entry (todo B603.4)
  function linkProblems(L, at) {
    if (!(Array.isArray(L) && L.length)) return [`${at} is not a non-empty list`];
    const P = [], kinds = new Set();
    L.forEach((l, j) => {
      const lt = `${at}[${j}]`;
      if (!isObj(l)) { P.push(`${lt} is not an object { kind, url }`); return; }
      for (const k of present(l)) if (k !== "kind" && k !== "url") P.push(`${lt}: unknown field ${k}`);
      if (!keys(LINK_KINDS).includes(l.kind)) P.push(`${lt}: kind ${JSON.stringify(l.kind)} is not one of ${keys(LINK_KINDS).join(", ")}`);
      else if (kinds.has(l.kind)) P.push(`${lt}: kind ${l.kind} twice`);
      else kinds.add(l.kind);
      P.push(...urlProblems(l.url, `${lt}: url`));
    });
    return P;
  }
  // problems of the field trees of an entry of the given system (todo B603.4)
  const TREE_FIELDS = ["kind", "format", "url", "scope"];
  function treeProblems(T, system, at) {
    if (!(Array.isArray(T) && T.length)) return [`${at} is not a non-empty list`];
    const P = [], seen = new Set();
    T.forEach((x, j) => {
      const xt = `${at}[${j}]`;
      if (!isObj(x)) { P.push(`${xt} is not an object { kind, format, url, scope }`); return; }
      for (const k of present(x)) if (!TREE_FIELDS.includes(k)) P.push(`${xt}: unknown field ${k}`);
      const kind = TREE_KINDS.find((y) => y.key === x.kind);
      if (!kind) P.push(`${xt}: kind ${JSON.stringify(x.kind)} is not one of ${keys(TREE_KINDS).join(", ")}`);
      else if (!kind.systems.includes(system)) P.push(`${xt}: ${x.kind} at system ${system} (only ${kind.systems.join(", ")})`);
      if (!keys(FORMATS).includes(x.format)) P.push(`${xt}: format ${JSON.stringify(x.format)} is not one of ${keys(FORMATS).join(", ")}`);
      if (!keys(SCOPES).includes(x.scope)) P.push(`${xt}: scope ${JSON.stringify(x.scope)} is not one of ${keys(SCOPES).join(", ")}`);
      P.push(...urlProblems(x.url, `${xt}: url`));
      const pair = x.kind + "|" + x.url;
      if (seen.has(pair)) P.push(`${xt}: kind ${x.kind} with url ${x.url} twice`);
      seen.add(pair);
    });
    return P;
  }
  // the warnings of the field formal of a statement t (todo B603.4): library wiedijk-100 (Q1 a; becomes an error after the
  // conversion in step 9 of the plan) and a link of kind source to GitHub on a branch instead of a commit
  const BRANCH = /^https:\/\/github\.com\/.*\/blob\/(master|main|develop)\//;
  function formalWarnings(t) {
    const W = [];
    (Array.isArray(t.formal) ? t.formal : []).forEach((e, i) => {
      if (!isObj(e)) return;
      const at = `formal[${i}]`;
      if (e.library === "wiedijk-100") W.push(`${at}: library is a list, not a library: wiedijk-100 (the list belongs in source)`);
      linksOf(e).forEach((l) => { if (l.kind === "source" && BRANCH.test(l.url)) W.push(`${at}: link without commit: ${l.url}`); });
    });
    return W;
  }
  // the addresses of an entry of formal, [{ kind, url }]; an empty list for an entry without links (todo B603.4, Q10 a)
  function linksOf(e) {
    return (isObj(e) && Array.isArray(e.links) ? e.links : []).filter((l) => isObj(l) && str(l.url)).map((l) => ({ kind: l.kind, url: l.url }));
  }
  // decl, variants and parts of the entries of formal of a statement t with the given system (todo B603.4, way C)
  function formalDecls(t, system) {
    const D = [];
    for (const e of Array.isArray(t.formal) ? t.formal.filter(isObj) : []) {
      if (e.system !== system) continue;
      if (str(e.decl)) D.push(e.decl);
      for (const v of Array.isArray(e.variants) ? e.variants : []) if (isObj(v) && str(v.decl)) D.push(v.decl);
      D.push(...partDecls(e));
    }
    return D;
  }

  // the problems of the field ai at the proofs of a statement t; messages name the proof
  function aiProblems(t, hasWork) {
    const B = Array.isArray(t.proofs) ? t.proofs : [], P = [];
    B.forEach((b, i) => {
      if (!b || b.ai === undefined) return;
      const at = `proof ${b.id}: ai`, a = b.ai;
      if (!isObj(a)) { P.push(`${at} is not an object`); return; }
      for (const k of present(a)) if (!AI_FIELDS.includes(k)) P.push(`${at}: unknown field ${k}`);
      for (const k of ["system", "company"]) if (!str(a[k])) P.push(`${at}: ${k} missing`);
      if (!keys(SHARES).includes(a.share)) P.push(`${at}: share ${JSON.stringify(a.share)} is not one of ${keys(SHARES).join(", ")}`);
      if (!keys(VERIFICATIONS).includes(a.verification)) P.push(`${at}: verification ${JSON.stringify(a.verification)} is not one of ${keys(VERIFICATIONS).join(", ")}`);
      if (!(typeof a.date === "string" && DATE.test(a.date))) P.push(`${at}: date missing or not YYYY-MM-DD, YYYY-MM or YYYY`);
      if (a.rediscovered !== undefined && a.rediscovered !== true) P.push(`${at}: rediscovered must be true or absent`);
      if (a.note !== undefined && !str(a.note)) P.push(`${at}: note is empty`);
      if (a.people !== undefined) {
        if (!Array.isArray(a.people)) P.push(`${at}: people is not a list`);
        else a.people.forEach((p, j) => {
          if (!isObj(p) || !str(p.name)) P.push(`${at}: people[${j}] without name`);
          else for (const k of present(p)) if (k !== "name" && k !== "role") P.push(`${at}: people[${j}]: unknown field ${k}`);
        });
      }
      P.push(...sourceProblems(a, at, hasWork));
      if (i === 0 && a.verification === "withdrawn") P.push(`${at}: a withdrawn proof is never the first entry of proofs`);
    });
    if (t.kind !== "conjecture" && B.length && B.every(withdrawn))
      P.push("every proof is withdrawn; a theorem needs a proof without withdrawn (otherwise it is a conjecture, the claim goes into text)");
    return P;
  }
  const withdrawn = (b) => !!(b && isObj(b.ai) && b.ai.verification === "withdrawn");

  // the problems of the field acceptance at the proofs of a statement t; messages name the proof (todo B371)
  function acceptanceProblems(t, hasWork) {
    const P = [];
    for (const b of Array.isArray(t.proofs) ? t.proofs : []) {
      if (!b || b.acceptance === undefined) continue;
      const at = `proof ${b.id}: acceptance`, a = b.acceptance;
      if (b.ai !== undefined) P.push(`${at} at an AI proof (its state is ai.verification)`);
      if (!isObj(a)) { P.push(`${at} is not an object`); continue; }
      for (const k of present(a)) if (!ACCEPTANCE_FIELDS.includes(k)) P.push(`${at}: unknown field ${k}`);
      if (!keys(ACCEPTANCE).includes(a.state)) P.push(`${at}: state ${JSON.stringify(a.state)} is not one of ${keys(ACCEPTANCE).join(", ")}`);
      if (a.note !== undefined && !str(a.note)) P.push(`${at}: note is empty`);
      P.push(...sourceProblems(a, at, hasWork));
    }
    return P;
  }
  // warnings: the standard proof is claimed although the statement has an accepted proof (todo B371)
  function acceptanceWarnings(t) {
    const B = (Array.isArray(t.proofs) ? t.proofs : []).filter(Boolean);
    if (!B.length || !unaccepted(B[0]) || !B.some((b) => !withdrawn(b) && !unaccepted(b))) return [];
    return [`proof ${B[0].id}: a claimed proof is the first entry of proofs, but the statement has an accepted proof`];
  }
  // a proof that is not accepted: an AI proof not confirmed by experts (and not withdrawn), whether or not it is formalized
  // (todo B610.10), or a proof with acceptance
  const aiOpen = (b) => isObj(b.ai) && b.ai.verification !== "confirmed" && b.ai.verification !== "withdrawn";
  const unaccepted = (b) => aiOpen(b) || (!isObj(b.ai) && b.acceptance !== undefined);

  // the declarations of parts of an entry formal or of a reference formal
  const partDecls = (e) => (isObj(e) && Array.isArray(e.parts) ? e.parts : []).filter((v) => isObj(v) && str(v.decl)).map((v) => v.decl);
  // warnings: a reference with access formal in refs of a proof whose decl, or one of whose parts, is neither decl nor a part
  // of an entry of formal with system lean and level complete (both stay separate: formal for the overview, access formal for
  // the evidence of single edges, B231; parts todo B464.12)
  function refWarnings(t) {
    const decls = new Set((Array.isArray(t.formal) ? t.formal : []).filter((e) => e && e.system === "lean" && e.level === "complete").flatMap((e) => [e.decl, ...partDecls(e)]));
    const W = [];
    for (const b of Array.isArray(t.proofs) ? t.proofs : []) for (const r of (b && Array.isArray(b.refs)) ? b.refs : [])
      if (r && r.access === "formal") for (const d of [r.decl, ...partDecls(r)])
        if (!decls.has(d)) W.push(`proof ${b.id}: reference formal ${d} is in no entry formal with system lean and level complete`);
    return W;
  }

  // the level of an entry formal for the status of the statement (todo B603.11*): complete counts as partial at match part or
  // special; null for a value that is not an object
  function effectiveLevel(e) {
    if (!isObj(e)) return null;
    return e.level === "complete" && (e.match === "part" || e.match === "special") ? "partial" : e.level;
  }

  // the statement or concept e stated or defined in Lean (todo B1012): an entry with system lean, match same, general or absent
  const inLean = (e) => !!e && Array.isArray(e.formal) && e.formal.some((x) => isObj(x) && x.system === "lean" && (x.match === undefined || x.match === "same" || x.match === "general"));
  // the derived facts of a statement t with its proofs (pure; used by the checks, the generator and the page)
  function summary(t, opts) {
    const F = Array.isArray(t.formal) ? t.formal.filter(isObj) : [], B = (Array.isArray(t.proofs) ? t.proofs : []).filter(Boolean);
    const rank = (lv) => keys(LEVELS).indexOf(lv);
    const best = (E) => E.reduce((m, e) => { const lv = effectiveLevel(e); return rank(lv) > rank(m) ? lv : m; }, null);
    const systems = [];
    for (const s of SYSTEMS) { const lv = best(F.filter((e) => e.system === s.key)); if (lv) systems.push({ system: s.key, name: s.name, level: lv }); }
    const live = B.filter((b) => !withdrawn(b)), byAi = live.filter((b) => isObj(b.ai));
    // the earliest proof by year; at equal or missing year by ai.date, a proof without ai.date counting as earlier
    const sortKey = (b) => [Number.isFinite(b.year) ? b.year : Infinity, isObj(b.ai) && typeof b.ai.date === "string" ? b.ai.date : ""];
    const first = live.slice().sort((x, y) => { const a = sortKey(x), c = sortKey(y); return a[0] - c[0] || (a[1] < c[1] ? -1 : a[1] > c[1] ? 1 : 0); })[0];
    // a proof that counts as not accepted; with opts.lean a Lean-checked proof counts as proved (todo B610.11)
    const open = (b) => unaccepted(b) && !(opts && opts.lean && leanChecked(t, b));
    const claimed = t.kind !== "conjecture" && live.length > 0 && live.every((b) => open(b));
    const byPeople = claimed && live.some((b) => !isObj(b.ai)), byMachine = claimed && live.some((b) => isObj(b.ai));
    return {
      lean: best(F.filter((e) => e.system === "lean")),
      other: best(F.filter((e) => e.system !== "lean")),
      // the statement itself is stated in Lean: an entry of any level with match same or general (todo B942, B1012)
      leanStatement: inLean(t),
      systems,
      formalizedByAi: F.some((e) => isObj(e.ai)),
      aiProof: byAi.length > 0,
      firstByAi: !!(first && isObj(first.ai) && first.ai.rediscovered !== true),
      aiConfirmed: byAi.some((b) => !aiOpen(b)),
      claimed,
      // a conjecture with a conditional proof that is complete and correct: not claimed (todo B610.14)
      conditional: t.kind === "conjecture" && live.some((b) => !open(b)),
      disputed: claimed && live.some((b) => !isObj(b.ai) && isObj(b.acceptance) && b.acceptance.state === "disputed"),
      claimBy: byPeople && byMachine ? "both" : byPeople ? "human" : byMachine ? "ai" : null,
      trees: F.reduce((n, e) => n + (Array.isArray(e.trees) ? e.trees.length : 0), 0),
      easiestProofComplexity: t.kind === "conjecture" ? null : live.map((b) => b.complexity).filter((c) => Number.isInteger(c) && c >= 1 && c <= 5).reduce((m, c) => (m == null || c < m ? c : m), null),
    };
  }

  // the premises of the proof b of t that make it conditional (todo B610.4, F7 a, F8 a, P4 a): conjectures always, statements
  // with only claimed proofs only when b itself is not claimed; in the order of premises
  function conditionalOf(t, b, lookup) {
    const own = isObj(b) && unaccepted(b);
    return (isObj(b) && Array.isArray(b.premises) ? b.premises : []).filter((p) => {
      const x = lookup(p);
      return isObj(x) && (x.kind === "conjecture" || (!own && summary(x).claimed));
    });
  }
  // the violations of the rules of conditional proofs (todo B610.4); messages without the id of the statement
  function conditionalProblems(t, lookup, refuted) {
    const out = [], B = (Array.isArray(t.proofs) ? t.proofs : []).filter(isObj);
    B.forEach((b, i) => {
      const C = conditionalOf(t, b, lookup);
      if (t.kind === "conjecture" && !C.length) out.push(`proof ${b.id}: a conjecture has only conditional proofs, but no premise is a conjecture or a statement with only claimed proofs`);
      if (t.kind !== "conjecture" && i === 0 && C.length) out.push(`proof ${b.id}: the first proof of a theorem is conditional (assumes ${C.join(", ")}); a proof without condition comes first, or the statement is a conjecture`);
      for (const p of Array.isArray(b.premises) ? b.premises : []) if (refuted && refuted(p)) out.push(`proof ${b.id}: premise ${p} is a refuted conjecture`);
    });
    return out;
  }

  // aiLine(b) (todo B529*): the AI of a proof as one line of plain text for the card, "<system> (<company>), <share>, <state of
  // the check>", with ", rediscovery" for a rediscovered proof; null for a proof without ai. The one wording of these fields.
  const nameOf = (T, k) => { const x = T.find((y) => y.key === k); return x ? x.name : null; };
  function aiLine(b) {
    const a = b && b.ai;
    if (!isObj(a)) return null;
    const who = str(a.system) ? a.system + (str(a.company) && a.company !== a.system ? " (" + a.company + ")" : "") : str(a.company) ? a.company : "";
    const parts = [who, nameOf(SHARES, a.share), nameOf(VERIFICATIONS, a.verification), a.rediscovered ? "rediscovery" : null].filter(Boolean);
    return parts.length ? parts.join(", ") : null;
  }

  // the state of a theory by its central statements (todo B1342; user, 16 December 2026, answer b): "proved" when one of them
  // is proved (no conjecture, a proof, not only claimed proofs), else "claimed" when one is a statement whose proofs are all
  // claimed (the theory is drawn with a white circle inside, as such a statement), else "none"; central: the entities
  function theoryState(central, opts) {
    const xs = (central || []).filter((x) => x && x.kind !== "conjecture" && Array.isArray(x.proofs) && x.proofs.length > 0);
    if (xs.some((x) => !summary(x, opts).claimed)) return "proved";
    return xs.length ? "claimed" : "none";
  }

  root.FORMAL_AI = { SYSTEMS, LEVELS, MATCHES, LINK_KINDS, TREE_KINDS, FORMATS, SCOPES, CHECKED_BY, SHARES, VERIFICATIONS,
    ACCEPTANCE, formalProblems, formalWarnings, linksOf, formalDecls, aiProblems, acceptanceProblems, acceptanceWarnings,
    refWarnings, summary, aiLine, provedFormally, oneToOne, libraryName, placeOf, LIBRARY_NAMES, sourceProblems, claimSource, claimSourceOf,
    conditionalOf, conditionalProblems, effectiveLevel, leanChecked, inLean, conceptFormalProblems, conceptDeclKindProblems,
    CONCEPT_FORMAL_FIELDS, CONCEPT_LIBRARIES, CONCEPT_DECL_KINDS, theoryState };
})();
