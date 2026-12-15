// The rule of the parts of a proof graph after B (todo B896; plan reports/B896 2026-12-04 Grosse Abschnitte teilen/plan.md,
// sections 2 and 4): the order of the parts and the moving of a step whose premise stands in a later part, one rule for both
// levels (R3). PROOF_TREE_RECON.numberSteps uses it for the parts of the graph (the first level, todo B699.2) and, within a part
// with more than MAX_STEPS steps, for its sections of the second level (subParts; user, 4 December 2026: "Alles wie
// empfohlen"). Glossary "Abschnitt": a group of steps from the same section of the text read; on the page "Section".
//   MAX_STEPS 15  a part with more steps is split by the field section of the results of its steps (plan 2.5, F3 b; 15 instead
//                 of 12 since todo B1324, user, 15 December 2026)
//   MIN_STEPS 3   a section of the second level with fewer steps joins the section of its first user (plan 2.1, rule 2)
//   secOf(k), bySec(a, b)  the place of a section in the text by its number ("6 Entropy version of PFR", "18.2 Dirichlet
//                          characters", "Appendix B …" after the numbered ones); a title without a number sorts last
//   order(names, prem, cmp, prefer) -> names in the order of their dependencies: the next is the first by cmp whose premise
//                          parts (prem: Map name -> Set of names) all stand before it; in a cycle the one with the fewest premise
//                          parts not yet placed, the first by cmp among them; prefer (a Set, the second level only) puts one of
//                          its names first among them
//   settle(ids, partOf, prems, rank, movesBack, moveTo)  moves until no step of ids has a premise (prems(id)) in a later part
//                          (rank: Map part -> place): when every such premise a may move back (movesBack(a, rank of the user)),
//                          the premises move to the part of their user, else the user moves to the latest such part;
//                          moveTo(id, part) does the move. partOf: Map id -> part, read only
//   subParts(ids, o) -> { subOf: Map id -> key, order: [keys] } or null: the sections of the second level of one part (plan 2.1):
//                          ids the numbered steps of the part in the order of their numbers; o.sectionOf(id) the field section
//                          of the result of the step or ""; o.prems(id) its numbered premises; o.end the key of the last
//                          section (the part itself: the steps without a section and without a user in the part, the theorem
//                          of the part). A step without a section takes the key of its first user in the part; cycles by
//                          settle (the rule of the first level); a section below MIN_STEPS joins the section of its first user
//                          (else of its first premise). When the largest section is then above MAX_STEPS, each section is tried
//                          first in a cycle (order, prefer) and the smallest largest section taken. Null when fewer than two
//                          sections of the text remain. order: the sections in the order of their numbers.
// Classic script (window.PROOF_TREE_PARTS), no DOM; also module.exports. Loaded before proof-tree-recon.js.
(function () {
  "use strict";
  const MAX_STEPS = 15, MIN_STEPS = 3;
  const secOf = (k) => { const d = /^(\d+(?:\.\d+)*)[.\s]/.exec(k + " "), a = /^Appendix ([A-Z])\b/.exec(k); return d ? d[1].split(".").map(Number) : a ? [1e4 + a[1].charCodeAt(0)] : [Infinity]; };
  const bySec = (a, b) => { const x = secOf(a), y = secOf(b); for (let i = 0; i < Math.max(x.length, y.length); i++) { const u = x[i] === undefined ? -1 : x[i], v = y[i] === undefined ? -1 : y[i]; if (u !== v) return u < v ? -1 : 1; } return 0; };
  function order(names, prem, cmp, prefer) {
    const rest = names.slice().sort(cmp), ord = [], placed = new Set(), known = new Set(names);
    while (rest.length) {
      const open = (k) => [...(prem.get(k) || [])].filter((x) => x !== k && !placed.has(x) && known.has(x)).length;
      let j = rest.findIndex((k) => open(k) === 0);
      if (j < 0) {
        const least = Math.min(...rest.map(open));
        j = rest.findIndex((k) => open(k) === least && prefer && prefer.has(k));
        if (j < 0) j = rest.findIndex((k) => open(k) === least);
      }
      const k = rest.splice(j, 1)[0];
      placed.add(k); ord.push(k);
    }
    return ord;
  }
  function settle(ids, partOf, prems, rank, movesBack, moveTo) {
    for (let pass = 0; pass < 200; pass++) {
      let changed = false;
      ids.forEach((b) => {
        const rb = rank.get(partOf.get(b)), later = prems(b).filter((a) => rank.get(partOf.get(a)) > rb);
        if (!later.length) return;
        if (later.every((a) => movesBack(a, rb))) { later.forEach((a) => moveTo(a, partOf.get(b))); changed = true; return; }
        let to = null, rt = rb;
        later.forEach((a) => { const ra = rank.get(partOf.get(a)); if (ra > rt) { rt = ra; to = partOf.get(a); } });
        moveTo(b, to);
        changed = true;
      });
      if (!changed) break;
    }
  }
  function subParts(ids, o) {
    const inside = new Set(ids), pos = new Map(ids.map((id, i) => [id, i]));
    const pre = new Map(ids.map((id) => [id, o.prems(id).filter((x) => inside.has(x) && x !== id)]));
    const users = new Map(ids.map((id) => [id, []]));
    ids.forEach((b) => pre.get(b).forEach((a) => users.get(a).push(b)));
    const sub = new Map(), real = new Set();
    ids.forEach((id) => { const s = o.sectionOf(id); if (s) { sub.set(id, s); real.add(s); } });
    if (real.size < 2) return null;
    // a step without a section: the key of its first user in the part, else the last section
    for (let pass = 0; pass < 80; pass++) {
      let changed = false;
      ids.forEach((id) => { if (sub.has(id)) return; const u = users.get(id).find((x) => sub.has(x)); if (u) { sub.set(id, sub.get(u)); changed = true; } });
      if (!changed) break;
    }
    ids.forEach((id) => { if (!sub.has(id)) sub.set(id, o.end); });
    const start = new Map(sub);
    const keysOf = (m) => [...new Set(ids.map((id) => m.get(id)))];
    const sizeOf = (m) => { const size = new Map(); ids.forEach((id) => size.set(m.get(id), (size.get(m.get(id)) || 0) + 1)); return size; };
    // one trial: the order, the moving (settle) and the joining of small sections until nothing changes; prefer: the sections
    // placed first in a cycle
    const trial = (prefer) => {
      const m = new Map(start);
      const ordered = () => {
        const names = keysOf(m), prem = new Map(names.map((k) => [k, new Set()])), first = new Map();
        ids.forEach((b) => { const k = m.get(b); if (!first.has(k)) first.set(k, pos.get(b)); pre.get(b).forEach((a) => { if (m.get(a) !== k) prem.get(k).add(m.get(a)); }); });
        // the last section last, else by the number of the text, then by the first step
        return order(names, prem, (a, b) => (a === o.end) - (b === o.end) || bySec(a, b) || first.get(a) - first.get(b), prefer);
      };
      let ord = ordered();
      for (let round = 0; round < 40; round++) {
        settle(ids, m, (id) => pre.get(id), new Map(ord.map((k, i) => [k, i])), () => false, (b, to) => m.set(b, to));
        const size = sizeOf(m), small = size.size > 1 ? ord.find((k) => size.has(k) && size.get(k) < MIN_STEPS) : null;
        let to = null;
        if (small) {
          const ms = ids.filter((id) => m.get(id) === small);
          ms.some((id) => users.get(id).some((u) => { if (m.get(u) !== small) { to = m.get(u); return true; } return false; }));
          if (!to) ms.some((id) => pre.get(id).some((a) => { if (m.get(a) !== small) { to = m.get(a); return true; } return false; }));
          if (to) ms.forEach((id) => m.set(id, to));
        }
        ord = ordered();
        if (!to) break;
      }
      return { m, ord, max: Math.max(...sizeOf(m).values()) };
    };
    // where sections use each other, the order of the text may move a whole chain of steps into one section (Fermat,
    // "Modularity lifting theorem": §3.3 states what §4.2 proves): when the largest section is above MAX_STEPS, every section in
    // turn is tried first in a cycle, and the trial with the smallest largest section is taken (ties: the order of the text)
    let best = trial(null);
    if (best.max > MAX_STEPS) keysOf(start).forEach((k) => { const t = trial(new Set([k])); if (t.max < best.max) best = t; });
    const left = keysOf(best.m);
    if (left.length < 2 || left.filter((k) => real.has(k)).length < 2) return null;
    return { subOf: best.m, order: best.ord.filter((k) => left.includes(k)) };
  }
  const API = { MAX_STEPS, MIN_STEPS, secOf, bySec, order, settle, subParts };
  if (typeof window !== "undefined") window.PROOF_TREE_PARTS = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})();
