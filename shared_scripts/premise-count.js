// The rule "at most five immediate premises" (todo B678.4; user, 24 November 2026: "Kein Satz sollte mehr als 3-5
// unmittelbare Prämissen haben"). The one place of the rule; check-theorems.js (field premises, A′) and
// check-proof-variants.js (reconstructions A, B, BP) report a violation as a warning, never as an error.
//
// window.PREMISE_COUNT = { MAX, tooMany(n), message(n, withoutNode), ofList(list), ofVariant(v) }; in Node also module.exports.
//   MAX              5
//   tooMany(n)       n > MAX
//   message(n, w)    "more than 5 immediate premises (n; w without node)"
//   ofList(list)     { total, withNode, withoutNode } of a list of premises (strings, distinct)
//   ofVariant(v)     the same for a reconstruction: the entries of the steps (PROOF_STEP_DATA) and assumes that are not used in
//                    the statement only; an entry that names an intermediate result of the text (PROOF_STEP_DATA.usedLabel) is passed
//                    through to the entries of that intermediate result, and an intermediate result no entry names is opened
//                    (as PROOF_USES.immediate does, without looking at the data); entries are counted once, by node or name
(function () {
  "use strict";
  const list = (x) => (Array.isArray(x) ? x : []);
  const isObj = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  const MAX = 5;
  // the steps of a reconstruction only through PROOF_STEP_DATA (todo B886, P3)
  const PSD = () => (typeof window !== "undefined" && window.PROOF_STEP_DATA) || globalThis.PROOF_STEP_DATA || (typeof require === "function" ? require("./proof-step-data.js") : null);
  const tooMany = (n) => n > MAX;
  const message = (n, w) => `more than ${MAX} immediate premises (${n}${w ? `; ${w} without node` : ""})`;
  function ofList(l) {
    const s = new Set(list(l).filter((x) => typeof x === "string"));
    return { total: s.size, withNode: s.size, withoutNode: 0 };
  }
  function ofVariant(v) {
    const ints = list(v && v.intermediate), idx = new Map(ints.map((m, j) => [m && m.label, j]));
    const P = PSD(), named = (e) => { const L = isObj(v) ? P.usedLabel(v, e) : null; return L !== null && idx.has(L) ? idx.get(L) : -1; };
    const lists = isObj(v) ? [P.uses(v, "theorem")].concat(ints.map((m) => P.uses(v, m && m.label))) : [[]];
    const withNode = new Set(), without = new Set(), seenInt = new Set();
    const open = (j) => { if (!seenInt.has(j)) { seenInt.add(j); take(lists[j + 1]); } };
    const take = (entries) => entries.forEach((e) => {
      if (!isObj(e) || e.usedIn === "statement") return;
      const j = named(e);
      if (j >= 0) { open(j); return; }
      if (typeof e.node === "string") withNode.add(e.node);
      else if (typeof e.name === "string") without.add(e.name);
    });
    if (!isObj(v)) return { total: 0, withNode: 0, withoutNode: 0 };
    take(lists[0].concat(list(v.assumes)));
    ints.forEach((_, j) => { if (!lists.some((es, u) => u - 1 !== j && es.some((e) => named(e) === j))) open(j); });
    ints.forEach((_, j) => open(j));
    return { total: withNode.size + without.size, withNode: withNode.size, withoutNode: without.size };
  }
  const PREMISE_COUNT = { MAX, tooMany, message, ofList, ofVariant };
  if (typeof window !== "undefined") window.PREMISE_COUNT = PREMISE_COUNT;
  if (typeof module !== "undefined") module.exports = PREMISE_COUNT;
})();
