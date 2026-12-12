// The open points of a proof graph (todo B957; plan reports/B957 2026-12-05 Offene Punkte anzeigen/plan.md): the points of the
// field openPoints of every reconstruction the model draws (graphs/DATENMODELL.md 2.3), their place in the picture, their
// counts and the verdict of the card "About this proof graph". Pure, without the DOM (R2); window.PROOF_OPEN_POINTS, in Node
// also module.exports.
//   of(model) -> { recorded, points: [point] }: the points of all variants reached by the proof nodes of the model (stepRef.v),
//     each once (by id), in the order A, B, C; recorded false when no variant reached carries the field (nothing recorded)
//   locate(model, C, P, points) -> [{ p, card, zone, n, part }]: the card of a point (PROOF_CARDS.merge: the card of the result of
//     the step, or with at.entry the card of that used result), its zone, the number of its step and the title of its part (P.partOf, P.title)
//   counts(points) -> { A, B, C }
//   verdict(points, located) the sentence of the verdict (sketch, variant d): "No known errors." / "One step may be wrong." /
//     "n steps may be wrong.", then " One open question: step n may use a result that the graph does not show." or " n open
//     questions about the structure of the graph."
//   buttonCount(c) the count on the button: "2 possible errors", "1 open question" (only A and B)
(function () {
  "use strict";
  const W = typeof window !== "undefined" ? window : globalThis;
  const list = (x) => (Array.isArray(x) ? x : []);
  const plain = (s) => String(s == null ? "" : s).replace(/<\/?[a-zA-Z][^>]*>/g, "").replace(/\s+/g, " ").trim();
  const desig = (s) => { const t = plain(s), i = t.indexOf(" ("); return i > 0 ? t.slice(0, i) : t; };
  const ORDER = { A: 0, B: 1, C: 2 };
  const GROUPS = { A: "Possible errors", B: "Open questions", C: "Notes" };
  const SUBS = { rule: "How finely the text is divided", link: "Links to the nodes of the data", meta: "Data of the graph" };

  function variantsOf(model) {
    const out = [];
    for (const n of (model && model.nodes) || []) {
      const v = n.type === "proof" && n.stepRef && n.stepRef.v;
      if (v && !out.includes(v)) out.push(v);
    }
    return out;
  }
  function of(model) {
    const vs = variantsOf(model), seen = new Set(), points = [];
    let recorded = false;
    for (const v of vs) {
      if (!Array.isArray(v.openPoints)) continue;
      recorded = true;
      for (const p of v.openPoints) if (p && !seen.has(p.id)) { seen.add(p.id); points.push(Object.assign({ v }, p)); }
    }
    points.sort((a, b) => ORDER[a.group] - ORDER[b.group]);
    return { recorded, points };
  }
  // does the input node n with its use entry e of a step match the entry of a point?
  const matches = (ent, n, e) => !!ent && ((e && (e.node === ent || desig(e.name) === ent || plain(e.designation) === ent)) ||
    plain(n.designation) === ent || desig(n.label) === ent || plain(n.name) === ent || n.key === ent);
  function locate(model, C, P, points) {
    const nodes = (model && model.nodes) || [], byId = new Map(nodes.map((n) => [n.id, n]));
    return points.map((p) => {
      const at = p.at || {};
      const pn = nodes.find((n) => n.type === "proof" && n.stepRef && n.stepRef.v === p.v && n.stepRef.result === at.result);
      if (!pn) return { p, card: null, zone: at.zone, n: null, part: null };
      let card = C ? C.cardOf(pn.id) : pn.id, zone = at.zone;
      if (at.entry && pn.uses) for (const [q, e] of pn.uses) {
        const n = byId.get(q);
        if (n && matches(at.entry, n, e)) { card = C ? C.cardOf(q) : q; zone = "result"; break; }
      }
      return { p, card, zone, n: Number.isInteger(pn.step) ? pn.step : null, part: P && P.partOf && P.partOf.get(card) ? (P.title ? P.title(P.partOf.get(card)) : P.partOf.get(card)) : null, entry: card !== (C ? C.cardOf(pn.id) : pn.id) };
    });
  }
  function counts(points) {
    const c = { A: 0, B: 0, C: 0 };
    for (const p of points) c[p.group]++;
    return c;
  }
  function verdict(points, located) {
    const c = counts(points), B = located.filter((x) => x.p.group === "B");
    const first = c.A ? (c.A === 1 ? "One step may be wrong." : c.A + " steps may be wrong.") : "No known errors.";
    let second = "";
    if (c.B === 1) {
      const x = B[0], n = x && x.n;
      second = x && /used result may be missing/i.test(x.p.title) && n ? ` One open question: step ${n} may use a result that the graph does not show.` : " One open question about the structure of the graph.";
    } else if (c.B > 1) second = ` ${c.B} open questions about the structure of the graph.`;
    return first + second;
  }
  function buttonCount(c) {
    return [c.A ? c.A + (c.A === 1 ? " possible error" : " possible errors") : "", c.B ? c.B + (c.B === 1 ? " open question" : " open questions") : ""].filter(Boolean);
  }
  const API = { GROUPS, SUBS, of, locate, counts, verdict, buttonCount };
  W.PROOF_OPEN_POINTS = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})();
