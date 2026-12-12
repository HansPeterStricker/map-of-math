// The rules of the timeline of areas.html (todo B470; user, 17 November 2026: "Schieberegler am unteren Bildschirmrand, mit dem
// man die Zeit von rechts nach links zurücklaufen lassen kann und jeweils nur die Knoten angezeigt werden, die vor der
// jeweiligen Zeit bekannt waren"; plan reports/B470 2026-11-17 Zeitleiste/plan.md, task 1). Pure, no DOM, no state; loads in
// Node for tests/test-timeline-rules.js. Years are read only through shared_scripts/dating.js (DATING.mid: "Nimm einfach die
// Mitte"); the slider, its button and the animation are area-timeline.js, the facet "until" is a row of area-filters.js.
//   MIN, OFFSET, now()   the scale runs from 2000 BC (MIN) to the current year, shortly before the earliest node (the
//                        quadratic formula, year 2000–1600 BC, shown from its middle 1800 BC; user, 21 November 2026: "Nur
//                        kurz vorher soll die Timeline beginnen"); OFFSET in years sets how strongly it is
//                        logarithmic (user: "Am Anfang Jahrhunderte, dann Jahrzehnte, am Schluss Jahre")
//   filters(until)       whether the year until filters at all (not null and before the current year)
//   toPos(year), fromPos(p)   year → place in [0, 1] on the slider and back (never 0, within [MIN, now]); fromPos counts in
//                        steps (STEPS): whole centuries before 1600, decades until 2000, years after (todo B1160; user,
//                        11 December 2026: "Jahre sollen am Anfang in Jhd., dann bis 2000 in Jahrzehnten und erst am Schluss
//                        in Jahren gezählt werden"; 1600 because before it lie only 57 of about 680 dates of the data)
//   labels(widthPx)      the labels of the scale [{ year, pos, text }]; of two closer than 36 px the left one goes, the current
//                        year and 2000 always stay
//   dateOf(n)            the value that dates a node: stated of a theorem when valid, else year
//   shownFrom(n)         the middle from which the timeline shows a node: the middle of dateOf(n), for a concept the earlier
//                        of it and n.firstUse, the middle of its first use (todo B524)
//   knownAt(n, until)    a node is known by until when shownFrom(n) is at most until; without a date it is not
//   usedAt(n, until)     a concept used before its definition: n.firstUse <= until < middle of its year (todo B524; drawn as
//                        the derived kind "used-then" of NODE_KINDS, a diamond white inside)
//   firstUse(sources, keyOf)   the index of the earliest use of every concept, computed once (below)
//   openAt(e, until)     a theorem that was a conjecture in the year until: middle of stated ≤ until < middle of year
//   proofKnownAt(t, j, until, from)   proof j of t is known by until (DATING.proofYear); with from (todo B679) its year is
//                        also not before from
//   normFrom(raw)        the start of the interval (todo B679): as norm, the left end MIN (and anything before) is null
//   fromFilters(from, until)   whether the start from filters at all: both set, from after MIN
//   eventIn(n, from, until)   the second slider (todo B679; user, 24 November 2026: "2 Timeslider, nur für Zeitintervalle,
//                        nur der erste läuft"): a node is in the interval [from, until] when one of its events lies in it:
//                        shownFrom(n) (formulation, definition or first use), the middle of year and of stated, and the
//                        middle of every proof year (n.proofYears, as DATING.proofYear gives them); without from always
//   inInterval(n, from, until)   knownAt(n, until) and eventIn(n, from, until): the one rule of the nodes shown
//   events(entities)     the sorted, distinct middles of year, stated and every proof year of the entities given
//   changes(events, a, b)   whether an event lies between a and b (half open: (min, max]), so that the nodes shown differ
//   norm(raw)            a year of the address or of the slider: an integer within [MIN, now]; "0", empty and unreadable: null
(function () {
  "use strict";
  const G = typeof window !== "undefined" ? window : globalThis;
  const DATING = G.DATING || (typeof require === "function" ? require("./dating.js") : null);
  const MIN = -2000, OFFSET = 30, GAP = 36;
  const now = () => new Date().getFullYear();
  const filters = (until) => until != null && until < now();
  const span = () => Math.log((now() - MIN + OFFSET) / OFFSET);
  const clamp = (y) => Math.max(MIN, Math.min(now(), y));
  const toPos = (year) => { const y = clamp(year); return 1 - Math.log((now() - y + OFFSET) / OFFSET) / span(); };
  // [the first year of a range, its step]: centuries, decades, years (todo B1160)
  const STEPS = [[MIN, 100], [1600, 10], [2000, 1]];
  const stepAt = (y) => STEPS.reduce((s, [from, k]) => (y >= from - s / 2 ? k : s), STEPS[0][1]);
  function fromPos(p) {
    const q = Math.max(0, Math.min(1, p)), x = now() + OFFSET - OFFSET * Math.exp((1 - q) * span()), k = stepAt(x);
    const y = q >= 1 ? now() : Math.round(x / k) * k;
    return clamp(y === 0 ? 1 : y);
  }
  const MARKS = [MIN, -300, 1000, 1600, 1800, 1900, 1950, 2000];
  function labels(widthPx) {
    const all = MARKS.concat([now()]).filter((y, i, a) => a.indexOf(y) === i).map((year) => ({ year, pos: toPos(year), text: DATING.format(year) }));
    const keep = all.filter((L) => L.year === now() || L.year === 2000);
    all.slice().reverse().forEach((L) => {
      if (keep.includes(L)) return;
      if (keep.every((K) => Math.abs(K.pos - L.pos) * widthPx >= GAP)) keep.push(L);
    });
    return all.filter((L) => keep.includes(L));
  }
  const isTheorem = (n) => n && n.type === "theorem" && n.kind !== "conjecture";
  const dateOf = (n) => (isTheorem(n) && DATING.mid(n.stated) != null ? n.stated : n && n.year);
  // the middle from which a node is shown: the middle of dateOf(n), for a concept the earlier of it and n.firstUse (todo B524)
  const firstOf = (n) => (n && typeof n.firstUse === "number" ? n.firstUse : null);
  function shownFrom(n) {
    const m = DATING.mid(dateOf(n)), f = firstOf(n);
    return m == null ? f : f == null ? m : Math.min(m, f);
  }
  function knownAt(n, until) {
    if (!filters(until)) return true;
    const m = shownFrom(n);
    return m != null && m <= until;
  }
  // a concept used before its own definition in the year until: first use ≤ until < middle of its year (or without a year)
  function usedAt(n, until) {
    const f = firstOf(n);
    if (!filters(until) || f == null || f > until) return false;
    const m = DATING.mid(n.year);
    return m == null || until < m;
  }
  // The earliest use of every concept (todo B524; user, 18 November 2026: "Pythagor Theo kommt vor Triangle und Angle - kann
  // nicht sein", decision "B524 wie vorgeschlagen"). The data stay as they are: a concept is dated by its first explicit
  // definition, a statement by its first formulation (graphs/DATENMODELL.md 2.9); the timeline shows a concept from the earlier of
  // its year and the first node that uses it. Uses: a concept in uses or isA of a concept (dated by the middle from which that
  // concept is shown, so the rule runs through the definitions), in concepts of a statement (dateOf: stated of a theorem, else
  // year), in constructions of a proof (DATING.proofYear), in uses of a method and in concepts of a theory (their year).
  // sources: [{ prefix, concepts, theorems, methods, theories }] the lists of the data per folder; keyOf(prefix, id) the key of
  // a concept. Returns { byKey: Map key → middle, byEntity: Map concept object → middle } for the concepts with a use; the
  // caller computes it once (AREA_DATA.firstUse) and gives a node the field firstUse.
  function firstUse(sources, keyOf) {
    const own = new Map(), first = new Map(), objects = [], links = [];
    // a use by a statement, proof, method or theory counts only when the concept is not younger than the entity that uses
    // it (its year; for a statement the year of its proof, not stated): the Pythagorean triples use the triangle (Euclid is
    // older than the proof), a modern formulation with "commutative ring" does not date the ring back (same rule as below)
    const pending = [];
    const put = (k, m, ref) => pending.push([k, m, ref]);
    const setFirst = (k, m) => { if (m != null && !(first.get(k) <= m)) first.set(k, m); };
    (sources || []).forEach((S) => {
      const K = (id) => keyOf(S.prefix, id);
      (S.concepts || []).forEach((c) => {
        const k = K(c.id);
        own.set(k, DATING.mid(c.year));
        objects.push([c, k]);
        [...new Set([].concat(c.uses || [], c.isA || []))].forEach((u) => links.push([k, K(u)]));
      });
      (S.theorems || []).forEach((t) => {
        const m = DATING.mid(dateOf({ type: "theorem", kind: t.kind, stated: t.stated, year: t.year }));
        const ref = DATING.mid(t.year);
        (t.concepts || []).forEach((u) => put(K(u), m, ref));
        (t.proofs || []).forEach((p, j) => { const pm = DATING.mid(DATING.proofYear(t, j)); (p.constructions || []).forEach((u) => put(K(u), pm, pm)); });
      });
      (S.methods || []).forEach((x) => { const m = DATING.mid(x.year); (x.uses || []).forEach((u) => put(K(u), m, m)); });
      (S.theories || []).forEach((y) => { const m = DATING.mid(y.year); (y.concepts || []).forEach((u) => put(K(u), m, m)); });
    });
    pending.forEach(([k, m, ref]) => { const o = own.get(k); if (o == null || ref == null || o <= ref) setFirst(k, m); });
    // through the definitions until nothing changes (the values only fall, so a cycle ends as well), but only to a concept
    // that is not younger than the concept whose definition uses it (user, 20 November 2026: "Dreieck ist ein gutes Beispiel
    // für leere Raute, Ring nicht"): segment and angle (Euclid) come with the triangle of the Babylonian Pythagorean triples,
    // ring (1914/1921) does not come with "root of a polynomial" through the modern definition via field
    const from = (k) => { const a = own.get(k), b = first.get(k); return a == null ? (b == null ? null : b) : b == null ? a : Math.min(a, b); };
    const notYounger = (user, used) => { const a = own.get(user), b = own.get(used); return a == null || b == null || b <= a; };
    for (let changed = true, pass = 0; changed && pass < 1000; pass++) {
      changed = false;
      links.forEach(([user, used]) => { if (!notYounger(user, used)) return; const m = from(user); if (m != null && !(first.get(used) <= m)) { first.set(used, m); changed = true; } });
    }
    const byEntity = new Map();
    objects.forEach(([c, k]) => { if (first.has(k)) byEntity.set(c, first.get(k)); });
    return { byKey: first, byEntity };
  }
  function openAt(e, until) {
    if (!filters(until) || !e || e.kind !== "theorem") return false;
    const s = DATING.mid(e.stated), y = DATING.mid(e.year);
    return s != null && y != null && s <= until && until < y;
  }
  function proofKnownAt(t, j, until, from) {
    const lo = fromFilters(from, until);
    if (!filters(until) && !lo) return true;
    const m = DATING.mid(DATING.proofYear(t, j));
    return m != null && (!filters(until) || m <= until) && (!lo || m >= Math.min(from, until));
  }
  function normFrom(raw) {
    const y = norm(raw);
    return y == null || y <= MIN ? null : y;
  }
  const fromFilters = (from, until) => from != null && until != null && from > MIN;
  // the events of a node for the interval; from after until (an address written by hand) counts as until
  function eventIn(n, from, until) {
    if (!fromFilters(from, until)) return true;
    if (!n) return false;
    const lo = Math.min(from, until), hi = filters(until) ? until : Infinity;
    const all = [shownFrom(n), DATING.mid(n.year), DATING.mid(n.stated)].concat((n.proofYears || []).map((y) => DATING.mid(y)));
    return all.some((m) => m != null && m >= lo && m <= hi);
  }
  const inInterval = (n, from, until) => knownAt(n, until) && eventIn(n, from, until);
  function events(entities) {
    const out = new Set(), add = (v) => { const m = DATING.mid(v); if (m != null) out.add(m); };
    (entities || []).forEach((e) => {
      if (!e) return;
      add(e.year); add(e.stated);
      (e.proofs || []).forEach((p, j) => add(DATING.proofYear(e, j)));
    });
    return [...out].sort((a, b) => a - b);
  }
  function changes(list, a, b) {
    if (a == null || b == null) return a !== b;
    const lo = Math.min(a, b), hi = Math.max(a, b);
    return (list || []).some((x) => x > lo && x <= hi);
  }
  function norm(raw) {
    const s = raw == null ? "" : String(raw).trim();
    if (!/^-?\d+$/.test(s)) return null;
    const y = +s;
    return y === 0 ? null : clamp(y);
  }
  const TLR = { MIN, OFFSET, STEPS, now, filters, toPos, fromPos, labels, dateOf, shownFrom, knownAt, usedAt, firstUse, openAt, proofKnownAt, events, changes, norm, normFrom, fromFilters, eventIn, inInterval };
  if (typeof window !== "undefined") window.AREA_TIMELINE_RULES = TLR;
  if (typeof module !== "undefined") module.exports = TLR;
})();
