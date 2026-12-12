// The reconstructions of a proof (todo B509; data model reports/B509 2026-11-17 Pilot Praemissen neu zuordnen/datenmodell-varianten.md,
// sections 2 to 6; plans/plan-migration.md of the same folder, 5.2): the one place of the rules for the reconstructions A, B and C of
// data/proof-variants.js. The check tests/check-proof-variants.js, the import tool and the page read them only through
// this file. (File and identifier names keep the word "variant"; the German glossary says "Rekonstruktion".)
//
// A proof has up to six reconstructions, told apart by their origin: A′ is the proof as it stands in data/theorem-graph.js
// (the former database: premises, idea, methods, theories, constructions, cases, refs, checked); B′ and C′ are the references
// `access: "read"` and `access: "formal"` in `refs` of A′, not stored but computed by PROOF_EVIDENCE; a reconstruction D from an
// existing declaration graph of another project (GLOSSAR.md) is planned (todo B509.10) and does not exist yet; A (from the general knowledge of a model),
// B (from a text that was read), C (from a Lean proof) and BP (generated mechanically from a Lean blueprint by tests/blueprint-import.js,
// no language model; todo B653.3, B653.4) stand in data/proof-variants.js of the folder:
//   window.<PREFIX>_PROOF_VARIANTS = { title, runs: { "<run id>": origin }, variants: { "<proof id without prefix>": { A?: {…}, B?: {…}, C?: {…}, BP?: {…} } } }
// BP follows the rules of B (rulesOf; origin.way "B", the blueprint is the text read). A blueprint is a written proof of its own:
// its proof is an entry of `proofs` beside the proof of the paper (user, 23 November 2026: "DANN sind es zwei verschiedene written
// proofs und kriegen jeweils einen Eintrag unter ► Proofs"; "Es ist Rekonstruktion BP!!"), so a proof has B or BP, normally not both.
// No reconstruction replaces another. A proof without reconstruction A′ carries `legacy: false` and `premises: []` in theorem-graph.js.
//
// Fields of a reconstruction (all ways): origin { way, prompt, model, date, run } (in the file once per run in `runs`, the record
// holds the run id; resolveRuns and the last line of the file give the object, todo B509.5d), idea, usedResults (the applied results, may be
// empty), optional assumes [{ name, node? }] (at B also loc, quote), theories, methods, constructions [{ name, node? }].
//   only A: background [{ name, behind, node?, fit? }]; empty { reason: "definitions only" } or
//           { reason: "result not recalled", step, why }; required when usedResults is empty,
//           beside entries only with the reason "result not recalled"
//   only B: source { work, loc }, label, fit, fitNote, intermediate [{ label, statement, loc }], sameWhy,
//           steps (todo B886, P3; graphs/DATENMODELL.md 2.3 "Beweisschritte"; stepsProblems): instead of idea, usedResults, methods,
//           constructions and the texts of the proof node at the reconstruction and at its intermediate results, one record per
//           proof step { result, name?, idea?, ideaShort?, uses, methods?, constructions?, definitions?, coreWhy?, proofLoc?,
//           formulation?, execution?, unsure? }; an entry of uses is an applied result (an entry of usedResults as below) or
//           { result: <label of an intermediate result>, appliedTo?, … } (PROOF_STEP_DATA.USE_FIELDS_OF_RESULT); every reader
//           reads steps only through PROOF_STEP_DATA (proof-step-data.js),
//           step, coreSteps, explained { basis, run, checked? } at the reconstruction, step and stepOf at an intermediate result,
//           step and appliedTo at an entry (explanationProblems); the texts of the cards (todo B699.16, cardTextProblems):
//           sectionTexts { "<section>": { text, long?, formula? } } at the reconstruction, statementShort at an intermediate result,
//           openPoints [{ id, group: A|B|C, sub?, at: { result, zone, entry? }, title, text, source }] (todo B957, written by
//           tests/way-graph.js open; openPointsProblems), the facts of the run in origin.steps, origin.prompts, origin.verdicts,
//           sameAsUnsure, notRead, reviews, cases [{ id, label, results }] (todo B559.4: the case distinction of the text, at
//           least two cases, id a slug, label a text, results the names of entries of usedResults, by name or node, or the
//           labels of intermediate results used in that case; the proof graph draws it as a fork)
//   only C: decl, covers, parts [{ decl, covers }], fit, fitNote, leanCheck { mathlibRev, leanVersion, axioms },
//           intermediate [{ label?, decl, statement, usedResults }], leanOrigin, leanOriginNote, sameWhy, sameAsUnsure, reviews
//   sameAsUnsure (B and C, todo B592, decision F4 a): true when the agent could not decide whether the text or the Lean proof
//           is the proof it was assigned to (the closest existing proof); only the value true, else absent.
//   leanDecls, leanState (only BP, todo B653.3, B653.4; graphs/DATENMODELL.md 2.3, "Rekonstruktion aus einem Lean-Blueprint"): at the
//           reconstruction, at an intermediate result, at an entry of usedResults and at a construction of a reconstruction
//           BP: the Lean declarations of the blueprint item (a
//           non-empty list of names) and the state of its formalization (LEAN_STATES, the legend of the blueprint graph);
//           leanDecls only together with leanState.
//   shortName (A and B, todo B662; GLOSSAR.md "Kurzname", graphs/DATENMODELL.md 2.3, "Kurznamen"): the short name that the proof
//           graph draws beside a node that is no node of the map, written by step N1 (tests/short-names.js import): at an
//           intermediate result, at an entry of usedResults without node (also inside intermediate) that is no intermediate
//           result of the same reconstruction, at a method and a construction without node. Form (shortNameForm): at most
//           SHORT_NAME_WORDS words, no article, a capital first letter, no "_" and no "^" (<sub> and <sup>), no closing
//           punctuation, no quotation marks. In one reconstruction the same long name has the same short name and different
//           long names have different short names.
//   proofShortName (A and B, todo B698; GLOSSAR.md "Kurzname"): the short name of a proof node, drawn beside its square, written
//           by step N1 from version 2 on: at the reconstruction (the proof node of its theorem) and at an intermediate result (the
//           proof node of its own proof). It says how the step goes, never what holds (stepNameForm): the form of shortNameForm,
//           and it begins with "By", "Via", a verb in the imperative (STEP_VERBS) or the name of a method (STEP_METHODS), contains
//           no verb of being or holding (STEP_CLAIM) and is not the name of the result it proves.
//   section (B and BP, todo B699.2; graphs/DATENMODELL.md 2.3, "Abschnitt eines Zwischenergebnisses"): at an intermediate result
//           the title of the section of the text read in which it stands, written mechanically by tests/proof-sections.js (also
//           on every import): at B the heading of text.txt of the run that stands last before it, at BP the chapter at the head
//           of its loc. Form (sectionForm): a string of at most SECTION_LENGTH characters, no markup, no closing punctuation.
//           Missing when the text gives no section (no text.txt, no heading before the result).
//   reviews of kind "blueprint" (todo B653.3; only and always at BP): the structure was taken mechanically from a Lean
//           blueprint, a text written by people whose items are checked by Lean as far as leanState says; only kind and date,
//           exactly once. It does not change the review state; the status box shows BP as the level "Derived from a Lean
//           blueprint" (todo B653.4, PROOF_GRAPH_STATUS).
// An entry of usedResults is linked (node with prefix, fit, fitNote unless fit is "same") or unlinked (name, statement,
// optional candidates, unsure); further fields by way, see ENTRY_FIELDS. At B and C an entry may carry usedIn (USED_IN): "statement"
// when the result is used in the statement (its formulation or well-definedness), "proof" when the proof applies it (todo
// B592, suggestion 2 of plan section 9, like the dashed and solid edges of a blueprint graph). Only an entry "proof" can give a
// premise; an entry without usedIn counts as "proof" (the data before todo B592).
// forRigor (A and B, todo B678.5; graphs/DATENMODELL.md 2.3): true at an entry whose result is younger than the proof and that
// the proof needs only for today's rigour: the historical proof did the step formally, implicitly or by a direct argument.
// Only the value true. At a linked entry the node must be younger than the proof (the test of rule P1 of plausibility.js,
// ctx.laterThanProof); at an entry without node (user, 25 November 2026: "JA") the data have no year, and the check is skipped.
//
// ctx (every function optional; a check whose function is missing is skipped):
//   statementKind(key)  "theorem" or "conjecture" for a key "<prefix>:<id>" of an entry of `theorems`, else undefined
//   hasConcept(key), hasMethod(key), hasTheory(key)  whether the key names a concept, a method, a theory or program
//   hasWork(key)        whether the key is a work of shared_scripts/references.js
//   laterThanProof(key) whether the statement key is younger than the proof of the variant (rule P1, todo B678.5); the check
//                       of forRigor against the years is skipped without it
//
// Classic script (window.PROOF_VARIANTS), no DOM; reads the steps through PROOF_STEP_DATA (loaded before, or required in Node);
// in Node also module.exports.
(function () {
  "use strict";
  // the ways with their names; A′ is the proof itself and is never stored in data/proof-variants.js
  const WAYS = [
    { key: "A", label: "A", name: "Reconstruction A", from: "the general knowledge of a model", heading: "from general knowledge" },
    { key: "B", label: "B", name: "Reconstruction B", from: "a text that was read", heading: "from a written proof" },
    { key: "C", label: "C", name: "Reconstruction C", from: "a Lean proof", heading: "from a formalized proof" },
    { key: "BP", label: "BP", name: "Reconstruction BP", from: "a Lean blueprint, generated mechanically", heading: "from a Lean blueprint" },
    { key: "Bp", label: "B′", name: "Reconstruction B′", from: "an older reading of a text, stored with the proof (refs read)", heading: "from an older reading of a text" },
    { key: "Ap", label: "A′", name: "Reconstruction A′", from: "the former database (data before 18 November 2026)", heading: "by educated guessing (deprecated)" },
  ];
  const STORED = ["A", "B", "C", "BP"];
  // the rules a stored key follows: BP those of B (todo B653.4)
  const rulesOf = (key) => (key === "BP" ? "B" : key);
  // the variants of a proof in the order of the page; `tree`: shown with a proof tree, the others as a list only
  const VIEWS = [
    { key: "Ap", label: "A′", way: "Ap", tree: false },
    { key: "Bp", label: "B′", way: "Ap", tree: true },
    { key: "Cp", label: "C′", way: "Ap", tree: true },
    { key: "A", label: "A", way: "A", tree: false },
    { key: "B", label: "B", way: "B", tree: true },
    { key: "BP", label: "BP", way: "B", tree: true },
    { key: "C", label: "C", way: "C", tree: true },
  ];
  // the fit of an applied result to its node; the fit of the whole statement at B and C also knows "weaker"
  // "variant": the text names the result by the node's name, the versions differ in their hypotheses (todo B952.2, prompt L1 version 5)
  const FIT = ["same", "general", "special", "part", "variant"];
  const STATEMENT_FIT = FIT.concat(["weaker"]);
  const REVIEW_KINDS = ["ai", "human", "blueprint"];
  const REVIEW_STATES = ["unreviewed", "ai", "human"];
  const LEAN_ORIGINS = ["formalization", "authored", "library", "unknown"];
  // where an applied result is used (B and C): in the statement or in the proof
  const USED_IN = ["statement", "proof"];
  // the state of the formalization of a blueprint item (todo B653.3): in Mathlib (\mathlibok), proof formalized with all its
  // ancestors, proof formalized, definition formalized, statement formalized, ready to be formalized, not ready
  const LEAN_STATES = ["mathlib", "complete", "proved", "defined", "stated", "ready", "not-ready"];
  const LEAN_FIELDS = ["leanDecls", "leanState"];
  const EMPTY_REASONS = { "definitions only": ["reason"], "result not recalled": ["reason", "step", "why"] };

  const COMMON_FIELDS = ["origin", "idea", "usedResults", "assumes", "theories", "methods", "constructions"];
  const VARIANT_FIELDS = {
    A: COMMON_FIELDS.concat(["background", "empty", "proofShortName"]),
    // B and BP: the proof steps in steps (todo B886, P3)
    B: ["origin", "assumes", "theories", "steps", "source", "label", "designation", "fit", "fitNote", "intermediate", "sameWhy", "sameAsUnsure", "notRead", "reviews", "cases",
      "step", "coreSteps", "explained", "sectionTexts", "openPoints"].concat(LEAN_FIELDS),
    C: COMMON_FIELDS.concat(["decl", "covers", "parts", "fit", "fitNote", "leanCheck", "intermediate", "leanOrigin", "leanOriginNote", "sameWhy", "sameAsUnsure", "reviews"]),
  };
  const ENTRY_COMMON = ["node", "fit", "fitNote", "name", "statement", "candidates", "unsure"];
  const ENTRY_FIELDS = {
    A: ENTRY_COMMON.concat(["provedHere", "case", "shortName", "forRigor"]),
    B: ENTRY_COMMON.concat(["provedHere", "case", "designation", "usualName", "loc", "quote", "silent", "why", "inText", "provedAt", "cites", "attributedAt", "attributedQuote", "usedIn",
      "step", "appliedTo", "shortName", "forRigor"], LEAN_FIELDS),
    C: ENTRY_COMMON.concat(["decl", "path", "usedIn"]),
  };
  // steps, prompts and verdicts: the facts of a run of way B written by tests/way-graph.js open (todo B957; DATENMODELL.md 2.3)
  const ORIGIN_FIELDS = ["way", "prompt", "model", "date", "run", "steps", "prompts", "verdicts"];
  const RUN_STEP_FIELDS = ["step", "round", "model", "started", "ended"];
  // an open point of a reconstruction B or BP (todo B957): group A a possible error, B an open question, C a note with sub
  const POINT_FIELDS = ["id", "group", "sub", "at", "title", "text", "source"], POINT_GROUPS = ["A", "B", "C"], POINT_SUBS = ["rule", "link", "meta"];
  const INTERMEDIATE_FIELDS = { B: ["label", "statement", "loc"], C: ["label", "decl", "statement", "usedResults"] };
  // further fields of an intermediate result that may stand (the fields of the statement; its proof is a step, todo B886)
  const INTERMEDIATE_MORE = { B: ["designation", "step", "stepOf", "shortName", "section", "statementShort"].concat(LEAN_FIELDS), C: [] };
  // the steps of a reconstruction B or BP (todo B886, P3): the fields of a step and of an entry that means an intermediate result
  const STEP_FIELDS = ["result", "name", "idea", "ideaShort", "uses", "methods", "constructions", "definitions", "coreWhy", "proofLoc", "formulation", "execution", "unsure"];
  const DEFINITION_FIELDS = ["name", "formula", "section"];
  // the explanation of pipeline B.6: difficulties 0 to 3 (GLOSSAR.md, "Schwierigkeit der Formulierung", "Schwierigkeit der
  // Ausführung"), at most three constructions per proof node, the bases of B3
  const DIFFICULTY = [0, 1, 2, 3];
  const EXPLAINED_BASIS = ["text", "structure"];
  const MAX_CONSTRUCTIONS = 3;
  // fields of an intermediate result that may be missing: label at C (the data before todo B592 has none)
  const INTERMEDIATE_OPTIONAL = { B: [], C: ["label"] };
  const NAMED_FIELDS = { A: ["name", "node", "shortName"], B: ["name", "node", "shortName"], C: ["name", "node"] };
  // a construction of a reconstruction B from a blueprint carries the Lean fields of its definition (todo B653.3)
  const CONSTRUCTION_FIELDS = { A: NAMED_FIELDS.A, B: NAMED_FIELDS.B.concat(LEAN_FIELDS), C: NAMED_FIELDS.C };
  const ASSUMES_FIELDS = { A: ["name", "node"], B: ["name", "node", "loc", "quote"], C: ["name", "node"] };
  const BACKGROUND_FIELDS = ["name", "behind", "node", "fit"];
  const LEAN_CHECK_FIELDS = ["mathlibRev", "leanVersion", "axioms"];

  const KEY = /^[a-z]+:\S+$/;
  const DATE = /^\d{4}-\d{2}-\d{2}$/;
  const isObj = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  const list = (x) => (Array.isArray(x) ? x : []);
  const text = (x) => typeof x === "string" && x.trim() !== "";
  const show = (x) => JSON.stringify(x);
  // the steps only through PROOF_STEP_DATA (todo B886, P3)
  const PSD = () => (typeof window !== "undefined" && window.PROOF_STEP_DATA) || globalThis.PROOF_STEP_DATA || (typeof require === "function" ? require("./proof-step-data.js") : null);
  const hasSteps = (v) => isObj(v) && Array.isArray(v.steps);
  // the places of the lists of a reconstruction: the reconstruction and its intermediate results (older form) or its steps,
  // each { w (where, for the messages), o (the object with methods and constructions), uses (the entries), usesKey }
  function places(v) {
    if (hasSteps(v)) return v.steps.map((s, i) => ({ w: `steps[${i}].`, o: isObj(s) ? s : {}, uses: isObj(s) ? s.uses : undefined, usesKey: "uses" }));
    return [{ w: "", o: v, uses: v.usedResults, usesKey: "usedResults" }].concat(list(v.intermediate).map((m, i) => ({ w: `intermediate[${i}].`, o: isObj(m) ? m : {}, uses: isObj(m) ? m.usedResults : undefined, usesKey: "usedResults" })));
  }

  function unknownFields(obj, fields, where, out) {
    for (const k of Object.keys(obj)) if (!fields.includes(k)) out.push(`${where}unknown field ${k}`);
  }
  // optional fields that are texts
  function texts(obj, keys, where, out) {
    for (const k of keys) if (obj[k] !== undefined && !text(obj[k])) out.push(`${where}${k} is not a non-empty text`);
  }
  // a reference to a node of the data: what is "statement", "concept", "method" or "theory"
  function nodeProblem(key, what, c) {
    if (typeof key !== "string" || !KEY.test(key)) return `node ${show(key)} has no prefix`;
    if (what === "statement" && c.statementKind && !c.statementKind(key)) return `node ${key} is no theorem or conjecture of the data`;
    if (what === "concept" && c.hasConcept && !c.hasConcept(key)) return `node ${key} is no concept of the data`;
    if (what === "method" && c.hasMethod && !c.hasMethod(key)) return `node ${key} is no method of the data`;
    if (what === "theory" && c.hasTheory && !c.hasTheory(key)) return `node ${key} is no theory or program of the data`;
    return null;
  }

  // the Lean fields of an object of a reconstruction B from a blueprint (todo B653.3)
  function leanProblems(o, where, out) {
    if (o.leanDecls !== undefined && !(Array.isArray(o.leanDecls) && o.leanDecls.length && o.leanDecls.every(text))) out.push(`${where}leanDecls is not a non-empty list of declarations`);
    if (o.leanState !== undefined && !LEAN_STATES.includes(o.leanState)) out.push(`${where}leanState ${show(o.leanState)} is not one of ${LEAN_STATES.join(", ")}`);
    if (o.leanDecls !== undefined && o.leanState === undefined) out.push(`${where}leanDecls without leanState`);
  }

  // the short names of the proof graph (todo B662): the form of one short name as a list of texts, empty when it has none
  // at most ten words (rule S3 of graph-data-prompts/proof-graph-text-rules.md, decision 21 of todo B886; before: six)
  const SHORT_NAME_WORDS = 10;
  function shortNameForm(s) {
    if (!text(s)) return ["is not a non-empty text"];
    const out = [], plain = s.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim(), words = plain.split(" ");
    if (words.length > SHORT_NAME_WORDS) out.push(`has ${words.length} words (at most ${SHORT_NAME_WORDS})`);
    // "the" and "an" everywhere; "a" in lower case before another word; "A" as the first word before a word in lower case
    // "a" before or after a formula sign is the variable a ("A ≤ b", "x + a"; todo B886)
    const sign = (w) => !!w && !/^\p{L}{2,}/u.test(w);
    if (words.some((w, i) => /^(the|an)$/i.test(w) || (w === "a" && i < words.length - 1 && !sign(words[i + 1]) && !sign(words[i - 1])) || (w === "A" && i === 0 && /^[a-z]{2,}/.test(words[1] || "")))) out.push("contains an article");
    const first = plain.match(/\p{L}/u);
    if (first && first[0] !== first[0].toUpperCase()) out.push("does not begin with a capital letter");
    if (/[_^]/.test(plain)) out.push('contains "_" or "^" (write <sub> and <sup>)');
    if (/[.,;:]$/.test(plain)) out.push("ends with a punctuation mark");
    if (/["“”„]/.test(plain)) out.push("contains quotation marks");
    return out;
  }
  // the short name of a proof node (todo B698; user, 24 November 2026: "Darauf achten, dass proof step NICHT wie ein Satz klingt,
  // im Zweifel ‚via …' oder ‚by …' wenn die Methode wichtiger ist!"): the form of shortNameForm, then how the step goes, never
  // what holds. results: the long and short names of the result the proof node proves (it must not repeat them).
  const STEP_LEAD = ["By", "Via"];
  const STEP_VERBS = ("Add Adapt Adjoin Apply Approximate Argue Assemble Average Bound Bring Build Cancel Change Chain Chase Check Choose Clear Close Combine " +
    "Compare Complete Compose Compute Condition Conjugate Construct Count Couple Cover Cut Decide Decompose Deduce Define Deform Derive Describe Detect " +
    "Diagonalize Differentiate Divide Double Drop Dualize Embed Enclose Estimate Evaluate Exclude Expand Express Extend Extract Factor Fibre Find Fix Follow " +
    "Glue Identify Induct Inherit Insert Integrate Interpolate Introduce Invert Isolate Iterate Kill Let Lift Linearize Localize Locate Lower Make Map Match Measure Merge " +
    "Minimize Move Multiply Normalize Optimize Pair Partition Pass Patch Present Produce Project Propagate Prove Push Raise Read Realize Recover Reduce " +
    "Refine Reflect Relate Remove Repeat Replace Represent Restrict Retract Reuse Reverse Rewrite Rule Run Scale Select Separate Shift Show Simplify Solve Sort Specialize " +
    "Splice Split Squeeze Stabilize Subtract Substitute Sum Switch Take Test Transfer Transform Translate Trade Transport Triangulate Trivialize Truncate Twist " +
    "Unfold Untwist Use Verify Write").split(" ");
  const STEP_METHODS = ["Induction", "Contradiction", "Descent", "Recursion", "Diagonalization", "Compactness", "Pigeonhole", "Double", "Case", "Cases", "Duality"];
  const STEP_CLAIM = /\b(?:is|are|was|were|be|holds?|exists?|equals?|has|have|stays|remains|lies|vanishes|forces|meets|determines|contains|preserves|spans|blocks|leads|implies)\b/i;
  // a step name has at most STEP_NAME_WORDS words (rule P1 of graph-data-prompts/proof-graph-text-rules.md: about three to six,
  // at most eight; todo B886)
  const STEP_NAME_WORDS = 8;
  function stepNameForm(s, results) {
    const out = shortNameForm(s);
    if (!text(s)) return out;
    const plain = s.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim(), first = plain.split(" ")[0].replace(/[,;:]$/, "");
    if (plain.split(" ").length > STEP_NAME_WORDS) out.push(`has ${plain.split(" ").length} words (at most ${STEP_NAME_WORDS})`);
    if (!STEP_LEAD.includes(first) && !STEP_VERBS.includes(first) && !STEP_METHODS.includes(first)) out.push(`does not begin with "By", "Via", a verb in the imperative or a method (${show(first)})`);
    if (STEP_CLAIM.test(plain)) out.push("states what holds (a verb of being or holding)");
    const low = plain.toLowerCase();
    if (list(results).some((r) => text(r) && r.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim().toLowerCase() === low)) out.push("is the name of the result it proves");
    return out;
  }
  // the designation of the source at the head of a long name (moved here from tests/short-names.js, todo B700.2): "Lemma 4",
  // "Theorem 3.17 (a)", "Theorem 3.10, (a) ⇒ (b)", "(2)", "(A.2)", "III", "4.15", a bare "Claim"; the whole name or the part
  // before its last group in parentheses, or null
  const DESIGNATION_KINDS = "Lemma|Theorem|Proposition|Corollary|Claim|Statement|Step|Remark|Definition|Fact|Observation|Example|Exercise|Equation|Eq\\.|" +
    "Formula|Inequality|Relation|Case|Part|Problem|Conjecture|Hypothesis|Assertion|Sublemma|Addendum|Scholium";
  const DESIGNATION_NUM = "(?:\\d+(?:\\.\\d+)*[a-z]?|[A-Z]\\.\\d+(?:\\.\\d+)*|[IVXL]+)";
  const DESIGNATION_PART = "(?:\\s*,?\\s*(?:\\([a-z]\\)|\\([ivx]+\\)|\\(\\d+\\)|⇒|⇔|→|(?:first|second|third|last|main) (?:statement|part|assertion)|part))";
  const DESIGNATION = new RegExp(`^(?:(?:${DESIGNATION_KINDS})(?:\\s+${DESIGNATION_NUM})?|\\(${DESIGNATION_NUM}\\)|${DESIGNATION_NUM})${DESIGNATION_PART}*$`);
  // the index of the "(" that opens the last group in parentheses of s, or -1 when s does not end with ")"
  function lastGroup(s) {
    if (!s.endsWith(")")) return -1;
    let depth = 0, i = s.length - 1;
    for (; i >= 0; i--) {
      if (s[i] === ")") depth++;
      else if (s[i] === "(" && --depth === 0) break;
    }
    return i;
  }
  function designation(name) {
    if (!text(name)) return null;
    const s = name.replace(/\s+/g, " ").trim();
    if (DESIGNATION.test(s)) return s;
    // the last group in parentheses at the end is the name of the statement; the part before it may be a designation
    const i = lastGroup(s);
    if (i <= 0) return null;
    const head = s.slice(0, i).replace(/[\s,:]+$/, "");
    return DESIGNATION.test(head) ? head : null;
  }
  // a short name that is only a number of the source ("(7.8)", "4.15", "(A.2)", "III"): never a label, the word goes before it
  // ("Eq. (7.8)"; graphs/NAMING.md, N2; user, 25 November 2026: "Wenn kein beschreibender Name gefunden, zumindest so etwas wie
  // ‚Eq. (7.8)‘", todo B708.5d)
  const BARE_NUMBER = new RegExp(`^(?:\\(${DESIGNATION_NUM}\\)|\\([ivx]+\\)|${DESIGNATION_NUM})$`);
  const bareNumber = (s) => text(s) && BARE_NUMBER.test(s.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim());
  // a designation that tells a result apart: it carries a number or a numeral (a bare "Claim" does not)
  const distinguishes = (d) => text(d) && /\d|\b[IVXL]+\b/.test(d);

  // rule N1 of graphs/NAMING.md (todo B700.2): a name contains no explanatory parenthesis. A group in parentheses is explanatory
  // when it stands apart (at the head or after a space, not as the argument of a symbol like L(s, χ)) and holds a word of at
  // least three letters that is no numeral and no operator (mod, log, sup …); "(1)", "(iv)", "(p, q)", "(∗)" are designations or
  // formulas. Returns the texts inside the explanatory groups.
  const OPERATOR_WORDS = new Set("mod log exp sin cos tan sup inf max min lim deg dim ker det rank span".split(" "));
  function explanatoryBrackets(s) {
    if (!text(s)) return [];
    // the letters of an index or exponent are part of a formula ("(a<sub>ij</sub>)"; todo B708.5f)
    const plain = s.replace(/<(sub|sup)>[\s\S]*?<\/\1>/g, "0").replace(/<[^>]*>/g, ""), out = [];
    let depth = 0, start = -1;
    for (let i = 0; i < plain.length; i++) {
      if (plain[i] === "(") { if (depth++ === 0) start = i; }
      else if (plain[i] === ")" && depth > 0 && --depth === 0) {
        const inner = plain.slice(start + 1, i), apart = start === 0 || /\s/.test(plain[start - 1]);
        const words = inner.match(/\p{L}[\p{L}'’-]*/gu) || [];
        if (apart && words.some((w) => w.replace(/[-'’]/g, "").length >= 3 && !/^[ivxlIVXL]+$/.test(w) && !OPERATOR_WORDS.has(w.toLowerCase()))) out.push(inner.trim());
      }
    }
    return out;
  }
  // rule N2 of graphs/NAMING.md (todo B700.2): a long name "<designation> (<explanatory name>)" ("Lemma 3.24 (Upper bound on
  // conditioned Ruzsa distance)") as { designation, name }, else null
  function namedResult(label) {
    if (!text(label)) return null;
    const s = label.replace(/\s+/g, " ").trim(), i = lastGroup(s);
    if (i <= 0) return null;
    const head = s.slice(0, i).replace(/[\s,:]+$/, ""), inner = s.slice(i + 1, -1).trim();
    if (!DESIGNATION.test(head) || !explanatoryBrackets(`(${inner})`).length) return null;
    return { designation: head, name: inner };
  }
  // ---------------------------------------------------------------- long names without brackets (todo B708.5f)
  // Rules N1 and N2 of graphs/NAMING.md at the long names (name, label) of the objects of a reconstruction (user, 25 November
  // 2026: "So ein Name darf NIRGENDS erscheinen"). A long name is the plain name of the result; the designation of the source
  // ("Lemma 6.5", "(9.2)", "[37, Lemma 2.14]") stands in the field designation (B and BP: the reconstruction, its intermediate
  // results and the entries of usedResults), the explanation of the result in statement. The tooltip shows "Short name:
  // Statement", the column of steps "Short name: Statement (designation)" (NAMING.md, N2; tipName, stepName).
  // designationLike: a head or a group that is a designation of the source; wider than designation (plural kinds, "and",
  // parts, references into another work in square brackets)
  const LIKE_KINDS = DESIGNATION_KINDS + "|Subsection|Condition|Item|Section|Chapter|Appendix|Propert(?:y|ies)|Axiom|Assumption|Display|Table|Thm\\.|Prop\\.|Cor\\.|Lem\\.|Eqs\\.";
  const LIKE_LEAD = new RegExp(`^(?:(?:${LIKE_KINDS})(?:s|ies)?(?![\\p{L}])|[(\\[])`, "iu");
  const LIKE_WORDS = new Set(("and or item items part parts first second third last inclusion converse implies direction statement assertion case cases " +
    "for with from prop thm lemma lemmas section sec table chapter theorem theorems proposition propositions corollary").split(" "));
  function designationLike(h) {
    if (!text(h)) return false;
    const p = h.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
    if (designation(p) === p || /^\d+\.? step$/i.test(p)) return true;
    // a reference into a work by its abbreviation and a number ("GT, 1.57")
    if (/^\p{Lu}{2,5}, \d+(?:\.\d+)*$/u.test(p)) return true;
    if (!LIKE_LEAD.test(p) || p.split(" ").length > 8) return false;
    if (!/\d|\b[IVXL]+\b|\([a-zA-Z]\)|^\[[^\]]+\]/.test(p)) return false;
    const words = p.match(/\p{L}+/gu) || [];
    return words.every((w, i) => w.length < 4 || (i === 0 && LIKE_LEAD.test(w)) || /^\p{Lu}/u.test(w) || LIKE_WORDS.has(w.toLowerCase()));
  }
  const capText = (s) => String(s).replace(/^((?:<[^>]+>|\s)*)(\p{Ll})/u, (m, pre, c) => pre + c.toUpperCase());
  // a long name s as { name, designation, explanation } (designation and explanation may be null), or null when s has no
  // explanatory group. The last group in parentheses is the designation, the explanation, or the designation with its
  // explanation ("Euclid's lemma in the Gaussian integers (Lemma 6.5 (a Gaussian prime that divides …))"); a head that is a
  // designation goes to designation and the group becomes the name; an explanatory group inside the name is taken out
  function splitLongName(s) {
    if (!text(s) || !explanatoryBrackets(s).length) return null;
    let name = s.replace(/\s+/g, " ").trim(), des = null;
    const expl = [];
    const trimHead = (x) => x.replace(/[\s,:]+$/, "");
    for (let guard = 0; guard < 4 && explanatoryBrackets(name).length; guard++) {
      const i = lastGroup(name);
      if (i > 0) {
        const head = trimHead(name.slice(0, i)), inner = name.slice(i + 1, -1).trim(), j = lastGroup(inner);
        if (!des && designationLike(head)) { des = head; name = inner; continue; }
        if (!des && designationLike(inner)) { des = inner; name = head; continue; }
        if (!des && j > 0 && designationLike(trimHead(inner.slice(0, j)))) { des = trimHead(inner.slice(0, j)); expl.push(inner.slice(j + 1, -1).trim()); name = head; continue; }
        if (explanatoryBrackets(`(${inner})`).length) { expl.push(inner); name = head; continue; }
      }
      // an explanatory group inside the name: taken out
      const g = explanatoryBrackets(name)[0], k = name.indexOf(`(${g})`);
      if (k < 0) break;
      expl.push(g);
      name = (name.slice(0, k) + name.slice(k + g.length + 2)).replace(/\s+/g, " ").replace(/\s+([,;:)])/g, "$1").trim();
    }
    return { name, designation: des, explanation: expl.length ? expl.join("; ") : null };
  }
  // the designation of an object of a reconstruction: the field, else the head of its long name (data before todo B708.5f)
  const designationOf = (x) => (isObj(x) ? (text(x.designation) ? x.designation : designation(x.label || x.name)) : null);
  // the designation as the column of steps shows it behind the name, without nested parentheses (NAMING.md, N2): its own groups
  // lose their parentheses ("Theorem 3.17 (a)" -> "Theorem 3.17 a"); a bare number gets a word before it ("(9.2)" -> "Eq. 9.2")
  function designationShown(d) {
    if (!text(d)) return "";
    const s = d.replace(/\s+/g, " ").trim();
    if (/^\([^()]*\)$/.test(s)) { const x = s.slice(1, -1); return /^(?:[a-zA-Z]|[ivx]+)$/.test(x) ? "Part " + x : "Eq. " + x; }
    return s.replace(/\(([^()]*)\)/g, "$1");
  }
  // "Short name: Statement" of the tooltip and "Short name: Statement (designation)" of the column of steps (NAMING.md, N2)
  function tipName(short, statement) {
    const a = capText(String(short || "").trim()), b = capText(String(statement || "").trim());
    return a && b ? `${a}: ${b}` : a || b;
  }
  function stepName(short, statement, des) {
    const t = tipName(short, statement), d = designationShown(des);
    return d ? `${t} (${d})` : t;
  }
  // normalizes the long names of a reconstruction of way `way` in place (tests/import-variants.js on every import; the
  // migration of todo B708.5f): every name and label with an explanatory group becomes its plain name; the designation goes to
  // designation (where the way has the field), the explanation to statement when the object has none (capital first letter),
  // else it is dropped because the statement says it fully (the run keeps the old name). References by name (stepOf,
  // cases[].results) follow. Returns the changes [{ where, old, name, designation, explanation, to }].
  function normalizeNames(v, way) {
    const out = [];
    if (!isObj(v)) return out;
    const B = way === "B" || way === "BP";
    const map = new Map();
    // two different long names that would become the same plain name keep their groups: there the group tells them apart
    // (NAMING.md, N1 "als Unterscheidung"; "Jordan–Hölder theorem (complements …)" and "Jordan–Hölder theorem (summand count …)")
    const all = [];
    const collect = (o, k) => { if (isObj(o) && text(o[k])) all.push(o[k]); };
    const NAMED = ["methods", "constructions", "theories", "assumes", "background"];
    collect(v, "label");
    for (const k of ["theories", "assumes", "background"]) list(v[k]).forEach((e) => collect(e, "name"));
    places(v).forEach((P) => { list(P.uses).forEach((e) => collect(e, "name")); for (const k of ["methods", "constructions"]) list(P.o[k]).forEach((e) => collect(e, "name")); });
    list(v.intermediate).forEach((m) => collect(m, "label"));
    const plainOf = new Map();
    for (const s of new Set(all)) { const r = splitLongName(s), p = r ? r.name + "|" + (r.designation || "") : s + "|"; plainOf.set(p, (plainOf.get(p) || new Set()).add(s)); }
    const apart = new Set();
    for (const set of plainOf.values()) if (set.size > 1) set.forEach((s) => { if (splitLongName(s)) apart.add(s); });
    const fix = (o, k, where, hasDes, hasStatement) => {
      if (!isObj(o) || !text(o[k]) || apart.has(o[k])) return;
      const r = splitLongName(o[k]);
      if (!r) return;
      const ch = { where: where + k, old: o[k], name: r.name, designation: r.designation, explanation: r.explanation, to: [] };
      map.set(o[k], r.name);
      o[k] = r.name;
      if (r.designation) { if (hasDes && !text(o.designation)) o.designation = r.designation; else if (!hasDes) ch.to.push("designation dropped"); }
      if (r.explanation) {
        if (hasStatement && !text(o.statement)) { o.statement = capText(r.explanation); ch.to.push("explanation to statement"); }
        else ch.to.push(hasStatement ? "explanation dropped (statement present)" : "explanation dropped (no statement field)");
      }
      out.push(ch);
    };
    const named = (o, w, ks) => { for (const k of ks) list(o[k]).forEach((e, i) => fix(e, "name", `${w}${k}[${i}].`, false, false)); };
    fix(v, "label", "", B, false);
    places(v).forEach((P) => { list(P.uses).forEach((e, i) => fix(e, "name", `${P.w}${P.usesKey}[${i}].`, B, true)); named(P.o, P.w, ["methods", "constructions"]); });
    named(v, "", NAMED.filter((k) => k !== "methods" && k !== "constructions"));
    list(v.intermediate).forEach((m, i) => fix(m, "label", `intermediate[${i}].`, B, true));
    const ref = (s) => { if (map.has(s)) return map.get(s); if (apart.has(s)) return s; const r = splitLongName(s); return r ? r.name : s; };
    list(v.intermediate).forEach((m) => { if (isObj(m) && text(m.stepOf)) m.stepOf = ref(m.stepOf); });
    list(v.cases).forEach((c) => { if (isObj(c) && Array.isArray(c.results)) c.results = c.results.map((x) => (text(x) ? ref(x) : x)); });
    return out;
  }
  // N1 at the long names of a reconstruction (todo B708.5f; NAMING.md, N1 "Prüfung"): no name or label of an object has an
  // explanatory group, unless it tells apart two names of the same reconstruction
  function longNameProblems(v) {
    const names = [];
    const at = (o, k, w) => { if (isObj(o) && text(o[k])) names.push([`${w}${k} `, o[k]]); };
    at(v, "label", "");
    places(v).forEach((P) => {
      list(P.uses).forEach((e, i) => at(e, "name", `${P.w}${P.usesKey}[${i}]: `));
      for (const k of ["methods", "constructions"]) list(P.o[k]).forEach((e, i) => at(e, "name", `${P.w}${k}[${i}]: `));
    });
    for (const k of ["theories", "assumes", "background"]) list(v[k]).forEach((e, i) => at(e, "name", `${k}[${i}]: `));
    list(v.intermediate).forEach((m, i) => at(m, "label", `intermediate[${i}]: `));
    return bracketProblems(names).map((p) => p.replace("(graphs/NAMING.md, N1)", "(graphs/NAMING.md, N1, long name; tests/import-variants.js normalizes it)"));
  }
  // the short name that rule N2 makes of an explanatory name: without articles, with a capital first letter; null when the
  // result still breaks a rule of shortNameForm or N1 (then step N1 or a person names it)
  function shortNameOfName(name) {
    if (!text(name)) return null;
    let s = name.replace(/\s+/g, " ").trim().replace(/^(?:the|a|an) /i, "").replace(/ (?:the|an) /gi, " ").replace(/ a (?=\S)/g, " ");
    s = s.replace(/^((?:<[^>]*>)*)(\p{Ll})/u, (m, tags, c) => tags + c.toUpperCase());
    return shortNameForm(s).length || explanatoryBrackets(s).length ? null : s;
  }
  // the problems of rule N1 at a list of [where, name] of one reconstruction: an explanatory group is allowed only where it tells
  // apart two names of the list that are equal without it (graphs/NAMING.md, N1: "als Unterscheidung")
  function bracketProblems(names) {
    const base = (s) => { let b = s.replace(/<[^>]*>/g, ""); for (const g of explanatoryBrackets(s)) b = b.split(`(${g})`).join(""); return b.replace(/\s+/g, " ").trim(); };
    const bases = new Map();
    for (const [, s] of names) bases.set(base(s), (bases.get(base(s)) || new Set()).add(s));
    const out = [];
    for (const [w, s] of names) {
      const g = explanatoryBrackets(s);
      if (g.length && bases.get(base(s)).size < 2) out.push(`${w}${show(s)} has an explanatory parenthesis ${g.map((x) => show(`(${x})`)).join(", ")} (graphs/NAMING.md, N1)`);
    }
    return out;
  }

  // the title of a section (todo B699.2): short, plain, without closing punctuation
  const SECTION_LENGTH = 60;
  function sectionForm(s) {
    const out = [];
    if (!text(s)) return ["is not a non-empty string"];
    if (s.length > SECTION_LENGTH) out.push(`is longer than ${SECTION_LENGTH} characters`);
    if (/[<>]/.test(s)) out.push("contains markup");
    if (/[.,;:]$/.test(s.trim()) || s !== s.trim()) out.push("ends with punctuation or a space");
    return out;
  }
  // the texts of the proof graph as cards (todo B699.16; graphs/DATENMODELL.md 2.3, "Texte der Karten"): sectionTexts at a
  // reconstruction B, keyed by a section of the graph (the field section of its intermediate results) or "Theorem", each
  // { text, long?, formula? }; statementShort at an intermediate result, the short form of a long statement shown on its card.
  // Texts with no markup but <sub> and <sup> (a "<" before a space or digit is the sign less than); text at most SECTION_TEXT_LENGTH visible characters (three lines, five at most),
  // long at most SECTION_LONG_LENGTH, statementShort at most STATEMENT_SHORT_LENGTH (five lines of a card)
  const SECTION_TEXT_LENGTH = 240, SECTION_LONG_LENGTH = 600, STATEMENT_SHORT_LENGTH = 360;
  const visible = (t) => String(t).replace(/<\/?su[bp]>/g, "");
  function cardText(t, max, where, out) {
    if (!text(t)) { out.push(`${where} is not a non-empty text`); return; }
    if (/<(?!\/?su[bp]>)\/?[a-zA-Z]/.test(t)) out.push(`${where} contains markup other than <sub> and <sup>`);
    if (visible(t).length > max) out.push(`${where} is longer than ${max} characters`);
  }
  function cardTextProblems(v, out) {
    if (v.sectionTexts !== undefined) {
      if (!isObj(v.sectionTexts) || !Object.keys(v.sectionTexts).length) out.push("sectionTexts is not a non-empty object");
      else for (const [k, x] of Object.entries(v.sectionTexts)) {
        const w = `sectionTexts[${show(k)}]`;
        // the key names a section of the graph as the data write it; its length is checked at the field section (todo B805)
        if (k !== "Theorem") for (const p of sectionForm(k).filter((p) => !/^is longer than/.test(p))) out.push(`${w}: the section ${p}`);
        if (!isObj(x)) { out.push(`${w} is not an object`); continue; }
        unknownFields(x, ["text", "long", "formula"], w + ": ", out);
        cardText(x.text, SECTION_TEXT_LENGTH, w + ": text", out);
        if (x.long !== undefined) cardText(x.long, SECTION_LONG_LENGTH, w + ": long", out);
        if (x.formula !== undefined && !text(x.formula)) out.push(`${w}: formula is not a non-empty text`);
      }
    }
    list(v.intermediate).forEach((m, i) => { if (isObj(m) && m.statementShort !== undefined) cardText(m.statementShort, STATEMENT_SHORT_LENGTH, `intermediate[${i}]: statementShort`, out); });
  }
  // the field shortName in a reconstruction A or B: only at the places of the data model, in its form, the same long name with
  // the same short name and different long names with different short names
  function shortNamesProblems(v, out, key) {
    const labels = new Set(list(v.intermediate).filter((m) => isObj(m) && text(m.label)).map((m) => m.label));
    const seen = new Map(), byShort = new Map(), shorts = [], steps = [];
    const at = (o, w, longName, isEntry) => {
      if (!isObj(o) || o.shortName === undefined) return;
      if (text(o.shortName)) shorts.push([`${w}shortName `, o.shortName]);
      if (o.node !== undefined) { out.push(`${w}shortName only at an object without node`); return; }
      if (isEntry && labels.has(o.name)) { out.push(`${w}shortName at an entry that means an intermediate result (the result carries it)`); return; }
      for (const p of shortNameForm(o.shortName)) out.push(`${w}shortName ${show(o.shortName)} ${p}`);
      if (bareNumber(o.shortName)) out.push(`${w}shortName ${show(o.shortName)} is a bare number; write a short name by the statement or the word before the number, as "Eq. (7.8)" (graphs/NAMING.md, N2)`);
      if (!text(longName) || !text(o.shortName)) return;
      if (seen.has(longName) && seen.get(longName) !== o.shortName) out.push(`${w}shortName ${show(o.shortName)} differs from ${show(seen.get(longName))} at the same name`);
      seen.set(longName, o.shortName);
      const other = byShort.get(o.shortName);
      if (other !== undefined && other !== longName) out.push(`${w}shortName ${show(o.shortName)} also stands at ${show(other)}`);
      byShort.set(o.shortName, longName);
    };
    list(v.intermediate).forEach((m, i) => { at(m, `intermediate[${i}]: `, m && m.label, false); });
    // the names of the proof steps (todo B698, B886): proofShortName of the older form (A), name of a step (B, BP)
    if (hasSteps(v)) v.steps.forEach((s, i) => {
      if (!isObj(s) || s.name === undefined) return;
      const m = s.result === "theorem" ? null : list(v.intermediate).find((x) => isObj(x) && x.label === s.result);
      if (text(s.name)) steps.push([`steps[${i}]: name `, s.name]);
      for (const p of stepNameForm(s.name, m ? [m.label, m.shortName] : [v.label])) out.push(`steps[${i}]: name ${show(s.name)} ${p}`);
    });
    else {
      if (v.proofShortName !== undefined) for (const p of stepNameForm(v.proofShortName, [v.label])) out.push(`proofShortName ${show(v.proofShortName)} ${p}`);
      if (text(v.proofShortName)) steps.push(["proofShortName ", v.proofShortName]);
      list(v.intermediate).forEach((m, i) => {
        if (isObj(m) && text(m.proofShortName)) steps.push([`intermediate[${i}]: proofShortName `, m.proofShortName]);
        if (isObj(m) && m.proofShortName !== undefined) for (const p of stepNameForm(m.proofShortName, [m.label, m.shortName])) out.push(`intermediate[${i}]: proofShortName ${show(m.proofShortName)} ${p}`);
      });
    }
    places(v).forEach((P) => {
      list(P.uses).forEach((e, i) => at(e, `${P.w}${P.usesKey}[${i}]: `, e && e.name, true));
      for (const k of ["methods", "constructions"]) list(P.o[k]).forEach((e, i) => at(e, `${P.w}${k}[${i}]: `, e && e.name, false));
    });
    for (const k of ["theories", "assumes", "background"]) list(v[k]).forEach((e, i) => {
      if (isObj(e) && e.shortName !== undefined) out.push(`${k}[${i}]: shortName only at intermediate results, entries of usedResults, methods and constructions`);
    });
    // N1 (graphs/NAMING.md, todo B700.2): no explanatory parenthesis in a short name of a node or of a proof node
    bracketProblems(shorts).concat(bracketProblems(steps)).forEach((p) => out.push(p));
    // N2 (graphs/NAMING.md, todo B700.2): at BP every item of the blueprint with a designation and a name carries a short name
    // without the designation (written by tests/short-names.js named, also on every import)
    if (key === "BP") list(v.intermediate).forEach((m, i) => {
      // the designation in its field (todo B708.5f) or, in data before, at the head of the label
      const n = isObj(m) && (text(m.designation) && !designationLike(m.label) ? { designation: m.designation, name: m.label } : namedResult(m.label));
      if (!n) return;
      if (!text(m.shortName)) out.push(`intermediate[${i}]: ${show(m.label)} has a name in the text but no shortName (graphs/NAMING.md, N2)`);
      else if (m.shortName.includes(n.designation)) out.push(`intermediate[${i}]: shortName ${show(m.shortName)} contains the designation ${show(n.designation)} (graphs/NAMING.md, N2)`);
    });
  }

  // one entry of usedResults (data model, section 3)
  function entryProblems(e, way, c, where, out) {
    if (!isObj(e)) { out.push(`${where}not an object`); return; }
    unknownFields(e, ENTRY_FIELDS[way], where, out);
    const linked = e.node !== undefined;
    if (linked) {
      const p = nodeProblem(e.node, "statement", c);
      if (p) out.push(where + p);
      if (!FIT.includes(e.fit)) out.push(`${where}fit ${show(e.fit)} is not one of ${FIT.join(", ")}`);
      else if (e.fit !== "same" && !text(e.fitNote)) out.push(`${where}fit ${e.fit} without fitNote`);
      for (const k of ["candidates", "unsure"]) if (e[k] !== undefined) out.push(`${where}${k} only at an entry without node`);
    } else {
      for (const k of ["fit", "fitNote"]) if (e[k] !== undefined) out.push(`${where}${k} only at an entry with node`);
      if (e.candidates !== undefined) {
        if (!Array.isArray(e.candidates)) out.push(`${where}candidates is not a list`);
        // a candidate may be a node of another sort (prompt A2: otherSort names it in candidates)
        else for (const k of e.candidates) { if (!["statement", "concept", "method", "theory"].some((w) => !nodeProblem(k, w, c))) out.push(`${where}candidates: ${nodeProblem(k, "statement", c).replace(" is no theorem or conjecture of the data", " is no node of the data")}`); }
      }
      if (e.unsure !== undefined && typeof e.unsure !== "boolean") out.push(`${where}unsure is not true or false`);
    }
    // name and statement: required at an unlinked entry and at a fit other than "same"
    const needs = !linked || (FIT.includes(e.fit) && e.fit !== "same");
    for (const k of ["name", "statement"]) {
      if (e[k] === undefined) { if (needs) out.push(`${where}${k} missing (required without node and at a fit other than same)`); }
      else if (!text(e[k])) out.push(`${where}${k} is not a non-empty text`);
    }
    if (way === "A" || way === "B") {
      if (e.provedHere !== undefined && typeof e.provedHere !== "boolean") out.push(`${where}provedHere is not true or false`);
      // todo B678.5: forRigor only true; at an entry with node only when the node is younger than the proof (an entry without
      // node has no year in the data)
      if (e.forRigor !== undefined) {
        if (e.forRigor !== true) out.push(`${where}forRigor must be true or absent`);
        else if (linked && c.laterThanProof && typeof e.node === "string" && !c.laterThanProof(e.node)) out.push(`${where}forRigor at ${e.node}, which is not younger than the proof`);
      }
      texts(e, ["case"], where, out);
    }
    if (way === "B") {
      leanProblems(e, where, out);
      texts(e, ["usualName", "loc", "quote", "why", "provedAt", "cites", "attributedAt", "attributedQuote"], where, out);
      if (e.silent !== undefined && e.silent !== true) out.push(`${where}silent must be true or absent`);
      if (e.silent === true && !text(e.why)) out.push(`${where}silent without why`);
      if (e.silent !== true && e.why !== undefined) out.push(`${where}why only together with silent`);
      // a silent entry may name the place of the application (prompt B1), but has no quote
      if (e.silent === true && e.quote !== undefined) out.push(`${where}silent together with quote`);
      if (e.inText !== undefined && typeof e.inText !== "boolean") out.push(`${where}inText is not true or false`);
      if (e.provedAt !== undefined && e.inText !== true) out.push(`${where}provedAt only together with inText: true`);
      if ((e.attributedAt === undefined) !== (e.attributedQuote === undefined)) out.push(`${where}attributedAt and attributedQuote only together`);
    }
    if ((way === "B" || way === "C") && e.usedIn !== undefined && !USED_IN.includes(e.usedIn)) out.push(`${where}usedIn ${show(e.usedIn)} is not one of ${USED_IN.join(", ")}`);
    if (way === "C") {
      texts(e, ["decl"], where, out);
      if (e.path !== undefined && !(Array.isArray(e.path) && e.path.every(text))) out.push(`${where}path is not a list of declarations`);
    }
  }
  // the proof steps of a reconstruction B or BP (todo B886, P3; graphs/DATENMODELL.md 2.3 "Beweisschritte"): a non-empty list,
  // one step per proved result ("theorem" once, the label of an intermediate result at most once), the fields of STEP_FIELDS,
  // texts non-empty where they stand, idea at the step of the theorem, uses as entries of usedResults or { result: <label> } with
  // the fields of a use, methods and constructions with an optional role (rule R1 of the text rules: at most ROLE_LENGTH
  // characters), definitions [{ name, formula?, section? }]. Empty texts are the task of check-proof-graph-texts.js.
  const ROLE_LENGTH = 150;
  function stepsProblems(v, c, out) {
    if (!Array.isArray(v.steps) || !v.steps.length) { out.push("steps is not a non-empty list (graphs/DATENMODELL.md 2.3, proof steps)"); return; }
    const labels = new Set(list(v.intermediate).filter((m) => isObj(m) && text(m.label)).map((m) => m.label));
    const seen = new Set();
    v.steps.forEach((s, i) => {
      const w = `steps[${i}]: `;
      if (!isObj(s)) { out.push(`${w}not an object`); return; }
      unknownFields(s, STEP_FIELDS, w, out);
      if (s.result !== "theorem" && !labels.has(s.result)) out.push(`${w}result ${show(s.result)} is neither "theorem" nor the label of an intermediate result`);
      else if (seen.has(s.result)) out.push(`${w}result ${show(s.result)} has two steps`);
      seen.add(s.result);
      texts(s, ["name", "idea", "ideaShort", "coreWhy", "proofLoc"], w, out);
      if (s.result === "theorem" && !text(s.idea)) out.push(`${w}idea missing at the step of the theorem`);
      if (s.result === "theorem" && s.formulation !== undefined) out.push(`${w}formulation only at the step of an intermediate result`);
      if (s.uses === undefined) out.push(`${w}uses missing (an empty list when the step applies nothing)`);
      else if (!Array.isArray(s.uses)) out.push(`${w}uses is not a list`);
      else s.uses.forEach((e, j) => {
        const we = `${w}uses[${j}]: `;
        if (isObj(e) && e.result !== undefined) {
          unknownFields(e, ["result"].concat(PSD().USE_FIELDS_OF_RESULT), we, out);
          if (!labels.has(e.result)) out.push(`${we}result ${show(e.result)} is no intermediate result`);
          else if (e.result === s.result) out.push(`${we}the step uses its own result`);
          texts(e, ["appliedTo", "loc", "quote", "why", "case", "cites"], we, out);
          if (e.usedIn !== undefined && !USED_IN.includes(e.usedIn)) out.push(`${we}usedIn ${show(e.usedIn)} is not one of ${USED_IN.join(", ")}`);
          if (e.silent !== undefined && e.silent !== true) out.push(`${we}silent must be true or absent`);
          if (e.forRigor !== undefined && e.forRigor !== true) out.push(`${we}forRigor must be true or absent`);
        } else entryProblems(e, "B", c, we, out);
      });
      const roles = (k) => list(s[k]).forEach((e, j) => { if (isObj(e) && e.role !== undefined && (!text(e.role) || e.role.replace(/<[^>]*>/g, "").length > ROLE_LENGTH)) out.push(`${w}${k}[${j}]: role is not a text of 1 to ${ROLE_LENGTH} visible characters (without tags)`); });
      namedProblems(s.methods, NAMED_FIELDS.B.concat(["role"]), "method", c, `${w}methods`, out);
      namedProblems(s.constructions, CONSTRUCTION_FIELDS.B.concat(["role"]), "concept", c, `${w}constructions`, out);
      roles("methods"); roles("constructions");
      namedProblems(s.definitions, DEFINITION_FIELDS, "concept", c, `${w}definitions`, out);
      if (s.unsure !== undefined && !Array.isArray(s.unsure)) out.push(`${w}unsure is not a list`);
    });
    if (!seen.has("theorem")) out.push("steps: no step of the theorem");
  }
  function entriesProblems(v, way, c, where, out) {
    if (!Array.isArray(v)) { out.push(`${where} is not a list`); return; }
    v.forEach((e, i) => entryProblems(e, way, c, `${where}[${i}]: `, out));
  }
  // lists [{ name, node? }] with further fields; what is the kind of node the entries may name
  function namedProblems(v, fields, what, c, where, out) {
    if (v === undefined) return;
    if (!Array.isArray(v)) { out.push(`${where} is not a list`); return; }
    v.forEach((e, i) => {
      const w = `${where}[${i}]: `;
      if (!isObj(e)) { out.push(`${w}not an object`); return; }
      unknownFields(e, fields, w, out);
      if (!text(e.name)) out.push(`${w}name missing`);
      texts(e, fields.filter((k) => k !== "name" && k !== "node" && k !== "fit" && !LEAN_FIELDS.includes(k)), w, out);
      leanProblems(e, w, out);
      if (e.node !== undefined) { const p = nodeProblem(e.node, what, c); if (p) out.push(w + p); }
      if (e.fit !== undefined) {
        if (e.node === undefined) out.push(`${w}fit only at an entry with node`);
        else if (!FIT.includes(e.fit)) out.push(`${w}fit ${show(e.fit)} is not one of ${FIT.join(", ")}`);
      }
    });
  }
  function originProblems(o, way, out) {
    if (typeof o === "string") { out.push(`origin: unknown run ${show(o)} (not in runs of the file)`); return; }
    if (!isObj(o)) { out.push("origin missing or not an object"); return; }
    unknownFields(o, ORIGIN_FIELDS, "origin: ", out);
    if (o.way !== way) out.push(`origin: way ${show(o.way)} at the variant ${way}`);
    for (const k of ["prompt", "model", "run"]) if (!text(o[k])) out.push(`origin: ${k} missing`);
    if (typeof o.date !== "string" || !DATE.test(o.date)) out.push(`origin: date ${show(o.date)} is not YYYY-MM-DD`);
    if (o.steps !== undefined) {
      if (!Array.isArray(o.steps)) out.push("origin: steps is not a list");
      else o.steps.forEach((s, i) => {
        const w = `origin: steps[${i}]: `;
        if (!isObj(s)) { out.push(w + "not an object"); return; }
        unknownFields(s, RUN_STEP_FIELDS, w, out);
        for (const k of ["step", "model"]) if (!text(s[k])) out.push(w + k + " missing");
        for (const k of ["started", "ended"]) if (s[k] !== undefined && !(typeof s[k] === "string" && !isNaN(Date.parse(s[k])))) out.push(w + k + " is not a time");
      });
    }
    if (o.prompts !== undefined && !(isObj(o.prompts) && Object.values(o.prompts).every(text))) out.push("origin: prompts is not an object of versions");
    if (o.verdicts !== undefined && !isObj(o.verdicts)) out.push("origin: verdicts is not an object");
  }
  // the open points of a reconstruction B or BP (todo B957): a list (empty: collected, none open)
  function openPointsProblems(v, out) {
    if (v.openPoints === undefined) return;
    if (!Array.isArray(v.openPoints)) { out.push("openPoints is not a list"); return; }
    const ids = new Set();
    v.openPoints.forEach((p, i) => {
      const w = `openPoints[${i}]: `;
      if (!isObj(p)) { out.push(w + "not an object"); return; }
      unknownFields(p, POINT_FIELDS, w, out);
      if (!text(p.id)) out.push(w + "id missing"); else if (ids.has(p.id)) out.push(w + "id " + show(p.id) + " twice"); else ids.add(p.id);
      if (!POINT_GROUPS.includes(p.group)) out.push(w + "group " + show(p.group) + " is not A, B or C");
      if (p.sub !== undefined && !(p.group === "C" && POINT_SUBS.includes(p.sub))) out.push(w + "sub " + show(p.sub) + " (only at group C: " + POINT_SUBS.join(", ") + ")");
      if (!isObj(p.at) || !text(p.at.result) || !["step", "result"].includes(p.at.zone)) out.push(w + "at is not { result, zone: step|result, entry? }");
      for (const k of ["title", "text", "source"]) if (typeof p[k] !== "string" || (k !== "text" && !text(p[k]))) out.push(w + k + " missing");
    });
  }
  function reviewsProblems(v, out) {
    if (v === undefined) return;
    if (!Array.isArray(v)) { out.push("reviews is not a list"); return; }
    v.forEach((r, i) => {
      const w = `reviews[${i}]: `;
      if (!isObj(r)) { out.push(`${w}not an object`); return; }
      unknownFields(r, ["kind", "date", "by", "model"], w, out);
      if (r.kind === "blueprint" && v.findIndex((x) => isObj(x) && x.kind === "blueprint") !== i) out.push(`${w}kind blueprint occurs twice`);
      if (!REVIEW_KINDS.includes(r.kind)) out.push(`${w}kind ${show(r.kind)} is not one of ${REVIEW_KINDS.join(", ")}`);
      if (typeof r.date !== "string" || !DATE.test(r.date)) out.push(`${w}date ${show(r.date)} is not YYYY-MM-DD`);
      if (r.by !== undefined && r.kind !== "human") out.push(`${w}by only at kind human`);
      else if (r.by !== undefined && !text(r.by)) out.push(`${w}by is not a non-empty text`);
      // the model of the second instance (user, 18 November 2026: "ok" to naming it)
      if (r.kind === "ai" && !text(r.model)) out.push(`${w}model missing at kind ai`);
      if (r.kind !== "ai" && r.model !== undefined) out.push(`${w}model only at kind ai`);
    });
  }
  // the fit of the statement of the text or of the declaration to the statement of the data (B and C)
  function statementFitProblems(v, out) {
    if (!STATEMENT_FIT.includes(v.fit)) out.push(`fit ${show(v.fit)} is not one of ${STATEMENT_FIT.join(", ")}`);
    else if (v.fit !== "same" && !text(v.fitNote)) out.push(`fit ${v.fit} without fitNote`);
    if (v.fitNote !== undefined && !text(v.fitNote)) out.push("fitNote is not a non-empty text");
  }
  // the cases of a reconstruction B (todo B559.4)
  const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
  function casesProblems(v, out) {
    if (v.cases === undefined) return;
    if (!Array.isArray(v.cases)) { out.push("cases is not a list"); return; }
    if (v.cases.length < 2) out.push("cases needs at least two cases");
    const names = new Set();
    allEntries(v).forEach((e) => { if (text(e.name)) names.add(e.name); if (typeof e.node === "string") names.add(e.node); });
    list(v.intermediate).forEach((m) => { if (isObj(m) && text(m.label)) names.add(m.label); });
    const ids = new Set();
    v.cases.forEach((k, i) => {
      const w = `cases[${i}]: `;
      if (!isObj(k)) { out.push(`${w}not an object`); return; }
      unknownFields(k, ["id", "label", "results"], w, out);
      if (typeof k.id !== "string" || !SLUG.test(k.id)) out.push(`${w}id ${show(k.id)} is not a slug`);
      else if (ids.has(k.id)) out.push(`${w}id ${k.id} occurs twice`);
      else ids.add(k.id);
      if (!text(k.label)) out.push(`${w}label missing`);
      if (!Array.isArray(k.results)) out.push(`${w}results is not a list`);
      else k.results.forEach((r) => { if (!names.has(r)) out.push(`${w}result ${show(r)} is no entry of usedResults and no intermediate result`); });
    });
  }
  function intermediateProblems(v, way, c, out) {
    if (v === undefined) return;
    if (!Array.isArray(v)) { out.push("intermediate is not a list"); return; }
    const fields = INTERMEDIATE_FIELDS[way], optional = INTERMEDIATE_OPTIONAL[way];
    v.forEach((m, i) => {
      const w = `intermediate[${i}]: `;
      if (!isObj(m)) { out.push(`${w}not an object`); return; }
      unknownFields(m, fields.concat(INTERMEDIATE_MORE[way]), w, out);
      for (const k of fields) if (k !== "usedResults" && !optional.includes(k) && !text(m[k])) out.push(`${w}${k} missing`);
      namedProblems(m.methods, NAMED_FIELDS[way], "method", c, `${w}methods`, out);
      namedProblems(m.constructions, CONSTRUCTION_FIELDS[way], "concept", c, `${w}constructions`, out);
      if (way === "B") leanProblems(m, w, out);
      texts(m, optional, w, out);
      if (way === "C") entriesProblems(m.usedResults, way, c, `intermediate[${i}].usedResults`, out);
    });
  }

  // the fields of the explanation of pipeline B.6 at a reconstruction B (todo B509.12.9): the difficulties and unsure of every
  // proof node, at most three constructions (with explained), the numbers (step at the reconstruction is the highest; the intermediate results have
  // distinct numbers below it; the number of an entry, the number of another line of the run, lies below it and is no number of an
  // intermediate result), coreSteps (numbers of the graph), coreWhy, explained, stepOf, proofLoc, short and idea of an intermediate
  // result, appliedTo
  function explanationProblems(v, out) {
    const node = (o, w, fields) => {
      for (const k of fields) if (o[k] !== undefined && !DIFFICULTY.includes(o[k])) out.push(`${w}${k} ${show(o[k])} is not one of ${DIFFICULTY.join(", ")}`);
      if (o.unsure !== undefined) {
        if (!Array.isArray(o.unsure) || !o.unsure.length || new Set(o.unsure).size !== o.unsure.length) out.push(`${w}unsure is not a non-empty list without repetition`);
        else for (const k of o.unsure) {
          if (!fields.includes(k)) out.push(`${w}unsure: ${show(k)} is not one of ${fields.join(", ")}`);
          else if (o[k] === undefined) out.push(`${w}unsure names ${k}, which has no value`);
        }
      }
      texts(o, ["proofLoc"], w, out);
      // older reconstructions B (before pipeline B.6) have no limit
      if (v.explained !== undefined && Array.isArray(o.constructions) && o.constructions.length > MAX_CONSTRUCTIONS) out.push(`${w}more than ${MAX_CONSTRUCTIONS} constructions`);
    };
    list(v.steps).forEach((s, i) => { if (isObj(s)) node(s, `steps[${i}]: `, s.result === "theorem" ? ["execution"] : ["formulation", "execution"]); });
    const inter = list(v.intermediate).filter(isObj);
    inter.forEach((m, i) => {
      const w = `intermediate[${i}]: `;
      if (m.stepOf !== undefined && m.stepOf !== true && !text(m.stepOf)) out.push(`${w}stepOf is neither true nor a label`);
    });
    if (v.explained !== undefined) {
      const x = v.explained;
      if (!isObj(x)) out.push("explained is not an object");
      else {
        unknownFields(x, ["basis", "run", "checked"], "explained: ", out);
        if (!EXPLAINED_BASIS.includes(x.basis)) out.push(`explained: basis ${show(x.basis)} is not one of ${EXPLAINED_BASIS.join(", ")}`);
        if (!text(x.run)) out.push("explained: run missing");
        if (x.checked !== undefined && x.checked !== true) out.push("explained: checked must be true or absent");
      }
    }
    // the numbers
    const isNum = (n) => Number.isInteger(n) && n >= 1;
    const entries = allEntries(v).filter((e) => e.step !== undefined);
    const inner = inter.filter((m) => m.step !== undefined);
    if (v.step === undefined) {
      if (inner.length || entries.length || v.coreSteps !== undefined) out.push("numbers of steps without step at the reconstruction");
    } else if (!isNum(v.step)) out.push(`step ${show(v.step)} is not a whole number from 1`);
    else {
      const seen = new Set();
      inner.forEach((m) => {
        const i = inter.indexOf(m);
        if (!isNum(m.step) || m.step >= v.step) out.push(`intermediate[${i}]: step ${show(m.step)} is not a whole number from 1 to ${v.step - 1}`);
        else if (seen.has(m.step)) out.push(`intermediate[${i}]: step ${m.step} occurs twice`);
        else seen.add(m.step);
      });
      const byNode = new Map();
      entries.forEach((e) => {
        const k = e.node || e.name;
        if (!isNum(e.step) || e.step >= v.step) out.push(`entry ${show(k)}: step ${show(e.step)} is not a whole number from 1 to ${v.step - 1}`);
        else if (seen.has(e.step)) out.push(`entry ${show(k)}: step ${e.step} is the number of an intermediate result`);
        if (byNode.has(k) && byNode.get(k) !== e.step) out.push(`entry ${show(k)}: two different steps`);
        byNode.set(k, e.step);
      });
      if (v.coreSteps !== undefined) {
        if (!Array.isArray(v.coreSteps) || !v.coreSteps.length || new Set(v.coreSteps).size !== v.coreSteps.length) out.push("coreSteps is not a non-empty list without repetition");
        else for (const n of v.coreSteps) if (!isNum(n) || n > v.step) out.push(`coreSteps: ${show(n)} is not a whole number from 1 to ${v.step}`);
      }
    }
    allEntries(v).forEach((e) => { if (e.appliedTo !== undefined && !text(e.appliedTo)) out.push(`entry ${show(e.name || e.node)}: appliedTo is not a non-empty text`); });
  }

  // The origin of a record is stored once per run (todo B509.5d): the file holds runs { "<run id>": { way, prompt, model, date, run } }
  // and a record holds origin: "<run id>". resolveRuns replaces such a reference in place by the object of the table (a record
  // that still carries the full object stays as it is) and returns the list of texts for the references the table does not know;
  // those references stay unchanged, problems() reports them. The data files do the same with one inline line at their end.
  function resolveRuns(file) {
    const out = [];
    if (!isObj(file) || !isObj(file.variants)) return out;
    const runs = isObj(file.runs) ? file.runs : {};
    for (const [id, entry] of Object.entries(file.variants)) {
      if (!isObj(entry)) continue;
      for (const [way, v] of Object.entries(entry)) {
        if (!isObj(v) || typeof v.origin !== "string") continue;
        if (Object.prototype.hasOwnProperty.call(runs, v.origin)) v.origin = runs[v.origin];
        else out.push(`${id}: ${way}: unknown run ${show(v.origin)}`);
      }
    }
    return out;
  }

  // the form errors of a variant as a list of texts, empty when there are none; key "A", "B", "C" or "BP" (the rules of B)
  function problems(variant, key, ctx) {
    const out = [], c = ctx || {};
    if (!STORED.includes(key)) return [`unknown way ${show(key)}; a file of variants holds only ${STORED.join(", ")}`];
    if (!isObj(variant)) return [`variant ${key} is not an object`];
    const v = variant, way = rulesOf(key);
    // BP and only BP: the review of kind blueprint and the Lean fields (todo B653.4)
    const bp = list(v.reviews).some((r) => isObj(r) && r.kind === "blueprint");
    if (key === "BP" && !bp) out.push("BP without a review of kind blueprint");
    if (key === "B" && bp) out.push("review of kind blueprint at B (a reconstruction from a Lean blueprint is stored as BP)");
    if (key === "B" && /"lean(Decls|State)":/.test(JSON.stringify(v))) out.push("leanDecls or leanState at B (only at BP)");
    unknownFields(v, VARIANT_FIELDS[way], "", out);
    originProblems(v.origin, way, out);
    if (way === "B") openPointsProblems(v, out);
    if (way === "B") stepsProblems(v, c, out);
    else {
      if (!text(v.idea)) out.push("idea missing");
      entriesProblems(v.usedResults, way, c, "usedResults", out);
      namedProblems(v.methods, NAMED_FIELDS[way], "method", c, "methods", out);
      namedProblems(v.constructions, CONSTRUCTION_FIELDS[way], "concept", c, "constructions", out);
    }
    namedProblems(v.assumes, ASSUMES_FIELDS[way], "statement", c, "assumes", out);
    namedProblems(v.theories, NAMED_FIELDS[way], "theory", c, "theories", out);
    if (way === "A" || way === "B") shortNamesProblems(v, out, key);
    // N1 at the long names (todo B708.5f) and the form of the designation
    longNameProblems(v).forEach((p) => out.push(p));
    if (way === "B") {
      const des = (o, w) => { if (isObj(o) && o.designation !== undefined && !text(o.designation)) out.push(w + "designation is not a non-empty text"); };
      des(v, "");
      places(v).forEach((P) => list(P.uses).forEach((e, i) => des(e, `${P.w}${P.usesKey}[${i}]: `)));
      list(v.intermediate).forEach((m, i) => des(m, `intermediate[${i}]: `));
    }
    if (way === "B") list(v.intermediate).forEach((m, i) => { if (isObj(m) && m.section !== undefined) for (const p of sectionForm(m.section)) out.push(`intermediate[${i}]: section ${show(m.section)} ${p}`); });
    if (way === "A") {
      namedProblems(v.background, BACKGROUND_FIELDS, "statement", c, "background", out);
      list(v.background).forEach((e, i) => { if (isObj(e) && e.behind === undefined) out.push(`background[${i}]: behind missing`); });
      const none = Array.isArray(v.usedResults) && !v.usedResults.length;
      if (none && v.empty === undefined) out.push("usedResults is empty, but empty with the reason is missing");
      // beside entries only "result not recalled": a step of the idea stays open although other results are named (prompt A1)
      if (!none && isObj(v.empty) && v.empty.reason !== "result not recalled" && Array.isArray(v.usedResults)) out.push("empty together with entries in usedResults");
      if (v.empty !== undefined) {
        const fields = isObj(v.empty) ? EMPTY_REASONS[v.empty.reason] : null;
        if (!isObj(v.empty)) out.push("empty is not an object");
        else if (!fields) out.push(`empty: reason ${show(v.empty.reason)} is not one of ${Object.keys(EMPTY_REASONS).join(", ")}`);
        else {
          unknownFields(v.empty, fields, "empty: ", out);
          for (const k of fields) if (!text(v.empty[k])) out.push(`empty: ${k} missing`);
        }
      }
    }
    if (way === "B") {
      if (!isObj(v.source)) out.push("source missing or not an object");
      else {
        unknownFields(v.source, ["work", "loc"], "source: ", out);
        if (!text(v.source.work)) out.push("source: work missing");
        else if (c.hasWork && !c.hasWork(v.source.work)) out.push(`source: work ${v.source.work} is not in references.js`);
        if (!text(v.source.loc)) out.push("source: loc missing");
      }
      texts(v, ["label", "sameWhy"], "", out);
      leanProblems(v, "", out);
      explanationProblems(v, out);
      cardTextProblems(v, out);
      if (v.notRead !== undefined && !(Array.isArray(v.notRead) && v.notRead.every(text))) out.push("notRead is not a list of texts");
      casesProblems(v, out);
    }
    if (way === "C") {
      if (!text(v.decl)) out.push("decl missing");
      const decls = [v.decl];
      if (v.parts !== undefined) {
        if (!Array.isArray(v.parts) || !v.parts.length) out.push("parts is not a non-empty list");
        else v.parts.forEach((p, i) => {
          const w = `parts[${i}]: `;
          if (!isObj(p)) { out.push(`${w}not an object`); return; }
          unknownFields(p, ["decl", "covers"], w, out);
          if (!text(p.decl)) out.push(`${w}decl missing`);
          else if (decls.includes(p.decl)) out.push(`${w}decl ${p.decl} occurs twice`);
          decls.push(p.decl);
          if (!text(p.covers)) out.push(`${w}covers missing`);
        });
        if (!text(v.covers)) out.push("parts without covers at the variant");
      } else if (v.covers !== undefined) out.push("covers without parts");
      const L = v.leanCheck;
      if (!isObj(L)) out.push("leanCheck missing or not an object");
      else {
        unknownFields(L, LEAN_CHECK_FIELDS, "leanCheck: ", out);
        for (const k of ["mathlibRev", "leanVersion"]) if (!text(L[k])) out.push(`leanCheck: ${k} missing`);
        if (!Array.isArray(L.axioms) || !L.axioms.every(text)) out.push("leanCheck: axioms is not a list of names");
        else if (L.axioms.includes("sorryAx")) out.push("leanCheck: axioms contains sorryAx");
      }
      if (v.leanOrigin !== undefined && !LEAN_ORIGINS.includes(v.leanOrigin)) out.push(`leanOrigin ${show(v.leanOrigin)} is not one of ${LEAN_ORIGINS.join(", ")}`);
      if (v.leanOriginNote !== undefined && v.leanOrigin === undefined) out.push("leanOriginNote without leanOrigin");
      texts(v, ["leanOriginNote", "sameWhy"], "", out);
    }
    if (way === "B" || way === "C") {
      if (v.sameAsUnsure !== undefined && v.sameAsUnsure !== true) out.push("sameAsUnsure must be true or absent");
      statementFitProblems(v, out);
      intermediateProblems(v.intermediate, way, c, out);
      reviewsProblems(v.reviews, out);
    }
    return out;
  }

  // the entries that later give premises (data model, section 6): the keys of the entries of the top list usedResults that
  // carry `node` and whose node is a theorem, with every fit, each key once, in the order of the list. Entries of
  // `intermediate`, `background` and `assumes`, entries whose node is a conjecture and entries with usedIn "statement"
  // (todo B592) do not belong to it. Without
  // ctx.statementKind every linked entry of the top list counts.
  function linkedPremises(variant, ctx) {
    const kind = ctx && ctx.statementKind, out = [];
    for (const e of isObj(variant) ? PSD().uses(variant, "theorem") : []) {
      if (!isObj(e) || typeof e.node !== "string" || out.includes(e.node) || e.usedIn === "statement") continue;
      if (kind && kind(e.node) !== "theorem") continue;
      out.push(e.node);
    }
    return out;
  }

  // the conditional premises of a variant (todo B610.4; graphs/DATENMODELL.md 2.3, decision F7 a of B610): the keys of the
  // entries of `assumes` and of the top list usedResults (without usedIn "statement") whose node is a conjecture, each key once,
  // first those of assumes. linkedPremises leaves them out. Without ctx.statementKind the list is empty.
  function conditionalPremises(variant, ctx) {
    const kind = ctx && ctx.statementKind, out = [];
    if (!kind) return out;
    for (const e of list(variant && variant.assumes).concat(isObj(variant) ? PSD().uses(variant, "theorem") : [])) {
      if (!isObj(e) || typeof e.node !== "string" || out.includes(e.node) || e.usedIn === "statement") continue;
      if (kind(e.node) === "conjecture") out.push(e.node);
    }
    return out;
  }

  // the review state of a variant: "human" when a review by a person is entered, else "ai", else "unreviewed"; a review of kind
  // "blueprint" (todo B653.3) does not count; the status box shows it through the key BP (todo B653.4)
  function reviewState(variant) {
    const kinds = list(variant && variant.reviews).map((r) => r && r.kind);
    return kinds.includes("human") ? "human" : kinds.includes("ai") ? "ai" : "unreviewed";
  }

  // all entries of a variant: those of every step (PROOF_STEP_DATA.allUses; in the older form the top list usedResults and those of
  // every intermediate result); C keeps the older form
  function allEntries(variant) {
    if (!isObj(variant)) return [];
    if (hasSteps(variant)) return PSD().allUses(variant).filter(isObj);
    const out = list(variant.usedResults).slice();
    for (const m of list(variant.intermediate)) out.push(...list(m && m.usedResults));
    return out.filter(isObj);
  }

  // whether a variant B is documented (data model, section 5): every entry of usedResults and of all intermediate results has
  // loc and quote (none is silent), and its review state is at least "ai". Always false for A and C.
  function documented(variant) {
    if (!isObj(variant) || !isObj(variant.origin) || variant.origin.way !== "B") return false;
    if (reviewState(variant) === "unreviewed") return false;
    return allEntries(variant).every((e) => e.silent !== true && text(e.loc) && text(e.quote));
  }

  // the views B′ and C′ of reconstruction A′ from the result of PROOF_EVIDENCE.assess: the references `read` and the references
  // `formal` in `refs` of the proof. Each is null without such a reference, else { refs (as assess gives them), indices
  // (positions in `refs` of the proof), documents (whether one of them documents) }.
  function legacyViews(evidence) {
    const refs = list(evidence && evidence.refs);
    const pick = (access) => {
      const indices = [];
      refs.forEach((r, i) => { if (r && r.access === access) indices.push(i); });
      return indices.length ? { refs: indices.map((i) => refs[i]), indices, documents: indices.some((i) => refs[i].documents === true) } : null;
    };
    return { bPrime: pick("read"), cPrime: pick("formal") };
  }

  // the variants of a proof that exist, in the order of the page (A′, B′, C′, A, B, C): proof is the entry of `proofs`, entry
  // the entry of the proof in data/proof-variants.js ({ A?, B?, C? }) or undefined, evidence the result of
  // PROOF_EVIDENCE.assess or undefined. Each item: { key, label, way, tree } of VIEWS, with `variant` and `reviewState` at
  // A, B, C and `view` (of legacyViews) at B′ and C′. A′ is missing at a proof with `legacy: false`.
  function available(proof, entry, evidence) {
    const hasAp = !(proof && proof.legacy === false), old = hasAp ? legacyViews(evidence) : { bPrime: null, cPrime: null };
    const out = [];
    for (const V of VIEWS) {
      if (V.key === "Ap") { if (hasAp) out.push(Object.assign({}, V)); }
      else if (V.key === "Bp") { if (old.bPrime) out.push(Object.assign({ view: old.bPrime }, V)); }
      else if (V.key === "Cp") { if (old.cPrime) out.push(Object.assign({ view: old.cPrime }, V)); }
      else if (isObj(entry) && isObj(entry[V.key])) out.push(Object.assign({ variant: entry[V.key], reviewState: V.key === "A" ? null : reviewState(entry[V.key]) }, V));
    }
    return out;
  }

  // --- the card and the proof graph (todo B540.7; plan reports/B540 2026-11-19 Rekonstruktionen auf der Infokarte/plan.md,
  // decisions E1, E2, E10) ---
  const wayOf = (key) => WAYS.find((w) => w.key === key);

  // the reconstructions of a proof shown on the info card and as proof graphs, in the order A, B or B′, A′; never C or C′
  // (todo B559.4: C stays as data and in the check, but has no graph). Each item { key, label, heading, variant? (A, B),
  // reviewState? (B), work? (B′) }. B′ stands in for a missing B (F2 b of the plan reports/B559 2026-11-23 Beweisgraph
  // zusammenfuehren/plan.md): a proof without B whose refs hold a reference read with coverage "section" has B′, with the work
  // of the first such reference; its graph reads the premises and cases of the proof (A′). A′ is missing at a proof with
  // `legacy: false`.
  const sectionRead = (proof) => list(proof && proof.refs).find((r) => isObj(r) && r.access === "read" && r.coverage === "section" && text(r.work));
  function cardItems(proof, entry) {
    const out = [];
    for (const key of ["A", "B", "BP"]) {
      if (!isObj(entry) || !isObj(entry[key])) continue;
      const W = wayOf(key), it = { key, label: W.label, heading: W.heading, variant: entry[key] };
      if (key !== "A") it.reviewState = reviewState(entry[key]);
      out.push(it);
    }
    const read = sectionRead(proof);
    if (read && !out.some((x) => x.key === "B" || x.key === "BP") && !(proof && proof.legacy === false)) { const W = wayOf("Bp"); out.push({ key: "Bp", label: W.label, heading: W.heading, work: read.work }); }
    if (!(proof && proof.legacy === false)) { const W = wayOf("Ap"); out.push({ key: "Ap", label: W.label, heading: W.heading }); }
    return out;
  }
  const itemOf = (items, key) => list(items).find((x) => x && x.key === key);

  // the reconstructions of a proof in the order of preference for the default graph (todo B540.10; without C and with B′ after
  // todo B559.4, F2 b; BP after todo B653.4): B, BP, B′, A, A′
  function preferred(items) {
    return ["B", "BP", "Bp", "A", "Ap"].map((k) => itemOf(items, k)).filter(Boolean);
  }
  // the key of the reconstruction whose proof graph is shown by default: the first in the order of preference; null for an
  // empty list
  function bestGraph(items) {
    const it = preferred(items)[0];
    return it ? it.key : null;
  }

  // the line on the review state of a reconstruction B, BP or C (E10); BP: the review of kind blueprint (todo B653.4)
  function reviewText(variant) {
    const state = reviewState(variant);
    const bp = state === "unreviewed" ? list(variant && variant.reviews).find((x) => isObj(x) && x.kind === "blueprint") : null;
    if (bp) return `Generated mechanically from a Lean blueprint (${bp.date})`;
    if (state === "unreviewed") return "Not yet reviewed";
    const r = list(variant.reviews).filter((x) => x && x.kind === state).slice(-1)[0];
    if (state === "ai") return `Reviewed by a second AI instance (${r.model}, ${r.date})`;
    return `Reviewed by an expert (${text(r.by) ? r.by : "expert"}, ${r.date})`;
  }

  const PROOF_VARIANTS = { WAYS, STORED, rulesOf, VIEWS, FIT, STATEMENT_FIT, REVIEW_KINDS, REVIEW_STATES, LEAN_ORIGINS, LEAN_STATES, USED_IN, VARIANT_FIELDS, ENTRY_FIELDS,
    INTERMEDIATE_FIELDS, INTERMEDIATE_MORE, DIFFICULTY, EXPLAINED_BASIS, SHORT_NAME_WORDS, shortNameForm, stepNameForm,
    designation, distinguishes, bareNumber, explanatoryBrackets, namedResult, shortNameOfName, designationLike, splitLongName, designationOf, designationShown,
    tipName, stepName, normalizeNames, longNameProblems, SECTION_LENGTH, sectionForm, SECTION_TEXT_LENGTH, STATEMENT_SHORT_LENGTH, STEP_VERBS, STEP_METHODS,
    problems, resolveRuns, linkedPremises, conditionalPremises, reviewState, documented, allEntries, legacyViews, available, cardItems, bestGraph, reviewText };
  if (typeof window !== "undefined") window.PROOF_VARIANTS = PROOF_VARIANTS;
  if (typeof module !== "undefined") module.exports = PROOF_VARIANTS;
})();
