// The proof steps of a reconstruction (todo B886, P3; graphs/DATENMODELL.md 2.3 "Beweisschritte (B886, P2 …)"; principle
// "Beweisschritte sind eigene Objekte des Datenmodells" in graphs/CLAUDE.md). The only reader of the fields of a proof step:
// every other module reads steps, their uses, methods, constructions and texts through these functions, never from the
// fields of a reconstruction or an intermediate result.
//
// A reconstruction B or BP carries `steps`, one record per proof step: { result ("theorem" or the label of an intermediate
// result), name, idea, ideaShort, uses [{ result } | { node } | { name }, each with appliedTo], methods and constructions (each
// entry with role), definitions, coreWhy, proofLoc, formulation, execution, unsure }. The reconstructions A and C (and B before
// the migration) keep the older form: usedResults, idea, proofShortName, methods, constructions … at the reconstruction and at
// its intermediate results; this module gives them the same view (one step for the theorem and one per intermediate result
// with a proof), so that one interface serves every reader.
//
//   steps(v)              the steps of the reconstruction v (stored, or the view of the older form)
//   stepOf(v, result)     the step whose result is result ("theorem" or a label), or null
//   resultOf(v, step)     the record of the result of a step: v itself for "theorem", else the intermediate result
//   uses(v, result)       the entries of the statements the step of result uses (stable objects; [] without a step)
//   usedLabel(v, e)       the label of the intermediate result of v that the entry e means, or null (an applied result)
//   allUses(v)            the entries of all steps, the step of the theorem first
//   methods(v, result), constructions(v, result), definitions(v, result)   the lists of a step ([] without one)
//   allMethods(v), allConstructions(v)   the lists of all steps
//   name, idea, ideaShort, coreWhy, proofLoc (v, result) the texts of a step ("" without one); formulation, execution (number or
//                         null), unsure (list) of a step
//   coreWhyAt(v, n)       the explanation of the core step with the stored number n of v: the coreWhy of its own step with
//                         that number, else (no text of its own, or a core step in the line of another theorem of the run) the
//                         first coreWhy of the steps of v, where the migration put the text of the reconstruction (decision 3 of
//                         plan-P3-P5.md)
//   storedNumber(v, result) the stored number (field step of the reconstruction or the intermediate result) or null
//   hasStep(v, result)    whether the text proves the result (the result has a step)
//   resultName(x)         the short name of a result: of a node of the data its field shortName, else its name (question 18 of
//                         todo B886, provisional answer (a): one short name per node); of an intermediate result or an entry
//                         without node shortName, else label or name
//   resultStatementShort(x) the short statement of a result: statementShort of an intermediate result, short of a node of the
//                         data (rule S2 of graph-data-prompts/proof-graph-text-rules.md)
//   toSteps(v)            -> { v, archive, changed }: the reconstruction B or BP in the form with steps (a copy; v unchanged),
//                         the values it drops ([{ where, field, value }]); idempotent. Used by tests/migrate-proof-steps.js
//                         and tests/import-variants.js
//   STEP_FIELDS, OLD_FIELDS, USE_FIELDS_OF_RESULT
// Classic script (window.PROOF_STEP_DATA), also module.exports; no DOM.
(function () {
  "use strict";
  const list = (x) => (Array.isArray(x) ? x : []);
  const isObj = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  const text = (x) => (typeof x === "string" ? x : "");
  // the fields of a step, in the order of the data
  const STEP_FIELDS = ["result", "name", "idea", "ideaShort", "uses", "methods", "constructions", "definitions", "coreWhy", "proofLoc", "formulation", "execution", "unsure"];
  // the fields that move from the reconstruction and its intermediate results into the steps
  // (ideaShort, definitions and stepCoreWhy are written by tests/way-result.js finish for a run of pipeline B.8, todo B952)
  const OLD_FIELDS = ["usedResults", "idea", "proofShortName", "short", "methods", "constructions", "proofLoc", "formulation", "execution", "unsure", "coreWhy",
    "ideaShort", "definitions", "stepCoreWhy"];
  // the fields an entry that means an intermediate result keeps (the use, not the statement)
  const USE_FIELDS_OF_RESULT = ["appliedTo", "usedIn", "loc", "quote", "silent", "why", "forRigor", "unsure", "case", "cites"];
  // the fields of such an entry that only repeat the intermediate result, and the field of the intermediate result they repeat
  // (null: only says that the text proves it; a field not named here is archived)
  const REPEATED = { name: "label", statement: "statement", designation: "designation", shortName: "shortName", provedHere: null, inText: null, step: "step", leanState: "leanState", leanDecls: "leanDecls" };

  const hasSteps = (v) => isObj(v) && Array.isArray(v.steps);
  const labelsOf = (v) => new Set(list(v && v.intermediate).filter(isObj).map((m) => m.label).filter((x) => typeof x === "string" && x));
  // the label an entry of the older form means: an entry with inText or without node whose name is the label (rule (0) of
  // PROOF_TREE_RECON); of the form with steps the field result
  function usedLabel(v, e) {
    if (!isObj(e)) return null;
    if (typeof e.result === "string") return e.result;
    if ((e.inText === true || e.node === undefined) && typeof e.name === "string" && labelsOf(v).has(e.name)) return e.name;
    return null;
  }
  // whether an intermediate result of the older form has a proof in the text
  const provedOld = (m) => isObj(m) && (list(m.usedResults).length > 0 || !!text(m.idea) || !!text(m.proofShortName) || !!text(m.short) || !!text(m.proofLoc) ||
    list(m.methods).length > 0 || list(m.constructions).length > 0 || Number.isInteger(m.execution));
  // the view of the older form: one step for the theorem and one per intermediate result with a proof; the lists are the stored
  // arrays (the entries keep their identity), memoised per reconstruction
  const views = new WeakMap();
  function oldView(v) {
    if (views.has(v)) return views.get(v);
    const one = (x, result) => ({ result, name: text(x.proofShortName), idea: text(x.idea), uses: list(x.usedResults), methods: list(x.methods), constructions: list(x.constructions),
      definitions: [], coreWhy: result === "theorem" ? text(x.coreWhy) : "", proofLoc: text(x.proofLoc), formulation: x.formulation, execution: x.execution, unsure: list(x.unsure) });
    const out = [one(v, "theorem")].concat(list(v.intermediate).filter((m) => provedOld(m) && typeof m.label === "string").map((m) => one(m, m.label)));
    views.set(v, out);
    return out;
  }
  const steps = (v) => (!isObj(v) ? [] : hasSteps(v) ? v.steps.filter(isObj) : oldView(v));
  const stepOf = (v, result) => steps(v).find((s) => s.result === result) || null;
  const hasStep = (v, result) => !!stepOf(v, result);
  function resultOf(v, s) {
    const r = isObj(s) ? s.result : s;
    if (r === "theorem") return v;
    return list(v && v.intermediate).find((m) => isObj(m) && m.label === r) || null;
  }
  const uses = (v, result) => list((stepOf(v, result) || {}).uses);
  const methods = (v, result) => list((stepOf(v, result) || {}).methods);
  const constructions = (v, result) => list((stepOf(v, result) || {}).constructions);
  const definitions = (v, result) => list((stepOf(v, result) || {}).definitions);
  const allUses = (v) => steps(v).flatMap((s) => list(s.uses));
  const allMethods = (v) => steps(v).flatMap((s) => list(s.methods));
  const allConstructions = (v) => steps(v).flatMap((s) => list(s.constructions));
  const str = (name) => (v, result) => text((stepOf(v, result) || {})[name]);
  const num = (name) => (v, result) => { const x = (stepOf(v, result) || {})[name]; return Number.isInteger(x) ? x : null; };
  const unsure = (v, result) => list((stepOf(v, result) || {}).unsure).slice();
  function storedNumber(v, result) {
    const r = result === "theorem" ? v : resultOf(v, result);
    return r && Number.isInteger(r.step) ? r.step : null;
  }
  function coreWhyAt(v, n) {
    if (!isObj(v) || !list(v.coreSteps).includes(n)) return "";
    // until every core step has a text of its own (rule C1), a core step without one shows the text the migration kept for the
    // reconstruction (the first coreWhy of its steps), as the column did before
    const own = steps(v).find((s) => storedNumber(v, s.result) === n), first = steps(v).map((s) => text(s.coreWhy)).find(Boolean) || "";
    if (own) return text(own.coreWhy) || (hasSteps(v) ? first : text(v.coreWhy));
    return first;
  }
  // the short name and the short statement of a result (rules S2, S3)
  function resultName(x) {
    if (!isObj(x)) return "";
    return text(x.shortName) || text(x.label) || text(x.name);
  }
  function resultStatementShort(x) {
    if (!isObj(x)) return "";
    return text(x.statementShort) || (typeof x.id === "string" ? text(x.short) : "");
  }

  // ---- the migration of one reconstruction into the form with steps (tests/migrate-proof-steps.js, tests/import-variants.js)
  function toSteps(v) {
    if (!isObj(v)) return { v, archive: [], changed: false };
    const old = OLD_FIELDS.some((k) => v[k] !== undefined) || list(v.intermediate).some((m) => isObj(m) && OLD_FIELDS.some((k) => m[k] !== undefined));
    if (hasSteps(v) && !old) return { v, archive: [], changed: false };
    const archive = [], ints = list(v.intermediate), byLabel = new Map(ints.filter(isObj).map((m) => [m.label, m]));
    const labels = labelsOf(v);
    const meansResult = (e) => isObj(e) && (e.inText === true || e.node === undefined) && typeof e.name === "string" && labels.has(e.name);
    const convertUse = (e, where) => {
      if (!meansResult(e)) return e;
      const m = byLabel.get(e.name), out = { result: e.name };
      USE_FIELDS_OF_RESULT.forEach((k) => { if (e[k] !== undefined) out[k] = e[k]; });
      // a dropped field is archived unless it repeats the intermediate result or only says that the text proves it
      Object.keys(e).forEach((k) => {
        if (k === "name" || USE_FIELDS_OF_RESULT.includes(k)) return;
        const at = REPEATED[k];
        if (at === null) return;
        if (typeof at === "string" && JSON.stringify(e[k]) === JSON.stringify(m && m[at])) return;
        archive.push({ where, field: k, value: e[k] });
      });
      return out;
    };
    const stepFrom = (x, result, where) => {
      const s = { result };
      if (text(x.proofShortName)) s.name = x.proofShortName;
      if (x.idea !== undefined) s.idea = x.idea;
      if (x.ideaShort !== undefined) s.ideaShort = x.ideaShort;
      if (Array.isArray(x.usedResults)) s.uses = x.usedResults.map((e, i) => convertUse(e, `${where}usedResults[${i}]`));
      if (x.methods !== undefined) s.methods = x.methods;
      if (x.constructions !== undefined) s.constructions = x.constructions;
      if (x.definitions !== undefined) s.definitions = x.definitions;
      // the reason of a core step written at its own proof node (prompt B3 from version 3, rule C1)
      if (text(x.stepCoreWhy)) s.coreWhy = x.stepCoreWhy;
      if (x.proofLoc !== undefined) s.proofLoc = x.proofLoc;
      if (x.formulation !== undefined) s.formulation = x.formulation;
      if (x.execution !== undefined) s.execution = x.execution;
      if (x.unsure !== undefined) s.unsure = x.unsure;
      if (x.short !== undefined) archive.push({ where: where || "reconstruction", field: "short", value: x.short });
      return s;
    };
    const out = {}, newSteps = hasSteps(v) ? v.steps.slice() : [];
    if (!hasSteps(v)) {
      newSteps.push(stepFrom(v, "theorem", ""));
      ints.forEach((m, j) => { if (isObj(m) && provedOld(m)) newSteps.push(stepFrom(m, m.label, `intermediate[${j}].`)); });
      // coreWhy: at the first core step of this reconstruction, else at the step of the theorem (decision 3)
      if (text(v.coreWhy)) {
        const own = list(v.coreSteps).map((n) => newSteps.find((s) => (s.result === "theorem" ? v.step : (byLabel.get(s.result) || {}).step) === n)).find(Boolean);
        (own || newSteps[0]).coreWhy = v.coreWhy;
        if (!own) archive.push({ where: "reconstruction", field: "coreWhy at the step of the theorem (no core step of its own)", value: list(v.coreSteps) });
        if (list(v.coreSteps).length > 1) archive.push({ where: "reconstruction", field: "coreWhy of several core steps, put at the first of its own", value: list(v.coreSteps) });
      }
    }
    // the fields in the order of the data: steps where the first moved field stood
    let placed = false;
    Object.keys(v).forEach((k) => {
      if (OLD_FIELDS.includes(k)) { if (!placed) { out.steps = newSteps; placed = true; } return; }
      if (k === "steps") { if (!placed) { out.steps = newSteps; placed = true; } return; }
      out[k] = k === "intermediate" ? list(v[k]).map((m) => { if (!isObj(m)) return m; const c = {}; Object.keys(m).forEach((f) => { if (!OLD_FIELDS.includes(f)) c[f] = m[f]; }); return c; }) : v[k];
    });
    if (!placed) out.steps = newSteps;
    return { v: out, archive, changed: true };
  }

  const API = { steps, stepOf, hasStep, resultOf, uses, usedLabel, allUses, methods, constructions, definitions, allMethods, allConstructions,
    name: str("name"), idea: str("idea"), ideaShort: str("ideaShort"), coreWhy: str("coreWhy"), proofLoc: str("proofLoc"),
    formulation: num("formulation"), execution: num("execution"), unsure, coreWhyAt, storedNumber, resultName, resultStatementShort,
    hasSteps, toSteps, STEP_FIELDS, OLD_FIELDS, USE_FIELDS_OF_RESULT };
  if (typeof window !== "undefined") window.PROOF_STEP_DATA = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})();
