// Pure rules of the multiple selection of areas on the page areas.html (todos B102, B463; spec and plan in
// reports/B102 B165 B180 2026-11-11 Mehrfachauswahl/, task A1). No DOM: the state of the switch "Select several" of the
// legend and of its check boxes, and its address. The transitions that use these rules stand in area-multi.js.
//   M = { list: "areas", owner: null, keys } or null (switch off); keys: the prefixes of the areas checked, in the order of
//   the legend.
//   Address: multi=<prefix>,<prefix> (multi= with the switch on and nothing checked). A value with "~" gives no state; the
//   window of the proof graph reads such an address (AREA_PROOF_WINDOW_RULES.fromAddress, todo B807).
// Loaded before area-multi.js (areas.html); in Node through require (tests/test-multi-rules.js).
(function () {
  "use strict";
  // up to five areas side by side (user, 18 November 2026: "Ctrl-Klick soll auch weitere Mehrfachauswahlen zulassen, auch 3 4 5")
  const MAX = { areas: 5 };
  // the switch turned on; preset: an entry checked at once (the area in focus)
  function switchOn(list, owner, preset) {
    return { list, owner: owner == null ? null : owner, keys: preset ? [preset] : [] };
  }
  // an entry checked (on) or unchecked: a new object with the keys in the order of the list; above MAX, or with a key not in
  // the list, unchanged
  function check(M, key, on, order) {
    if (!M || !order.includes(key)) return M;
    const has = M.keys.includes(key);
    if (on === has) return M;
    if (on && M.keys.length >= MAX[M.list]) return M;
    const set = new Set(M.keys);
    if (on) set.add(key); else set.delete(key);
    return { list: M.list, owner: M.owner, keys: order.filter((k) => set.has(k)) };
  }
  // A Ctrl-click (Cmd-click on the Mac) on an area of the map, the legend or the small world map (todo B463, with B313): the
  // area joins the areas side by side or leaves them, the same state as the check boxes of the switch "Select several".
  // key: the prefix of the area clicked; base: the prefix of the area selected, else of the area in focus, else null (only
  // read while the switch is off). Gives null when the Ctrl-click is an ordinary click (switch off and no other area as base),
  // else { M, select }: M the next state (the same object when nothing changes, at most MAX areas), select the prefix of the
  // area to select afterwards (the one area left when the view side by side ends) or null.
  function ctrlArea(M, key, base, order) {
    if (!order.includes(key)) return null;
    if (M && M.list === "areas") {
      if (!M.keys.includes(key)) return { M: check(M, key, true, order), select: null };
      const rest = M.keys.filter((k) => k !== key);
      return rest.length >= 2 ? { M: check(M, key, false, order), select: null } : { M: null, select: rest[0] || null };
    }
    if (!base || base === key || !order.includes(base)) return null;
    return { M: check(check(switchOn("areas", null, null), base, true, order), key, true, order), select: null };
  }
  // the view side by side stands from two entries on
  const isOpen = (M) => !!M && M.keys.length >= 2;
  const same = (a, b) => (!a && !b) || (!!a && !!b && a.list === b.list && a.owner === b.owner && a.keys.length === b.keys.length && a.keys.every((k, i) => k === b.keys[i]));
  // ":" and "," stay readable in the address (prefixes hold neither "," nor "~")
  const enc = (s) => encodeURIComponent(s).replace(/%3A/g, ":").replace(/%2C/g, ",");
  function toHash(M, ref) {
    if (!M) return [];
    return ["multi=" + enc(M.keys.map((k) => ref.key(M.list, null, k)).join(","))];
  }
  // the state of the address: unknown keys drop out, doubles count once, the keys in the order of the legend, above MAX the
  // first ones in that order; a value with "~" gives null
  function fromHash(q, known) {
    if (!q.has("multi")) return null;
    const v = q.get("multi") || "";
    if (v.includes("~")) return null;
    const list = "areas", order = known.order(list, null) || [];
    const set = new Set(v.split(",").filter(Boolean).map((r) => known.key(list, null, r)).filter(Boolean));
    return { list, owner: null, keys: order.filter((k) => set.has(k)).slice(0, MAX[list]) };
  }
  const api = { MAX, switchOn, check, ctrlArea, isOpen, same, toHash, fromHash };
  if (typeof window !== "undefined") window.AREA_MULTI_RULES = api;
  if (typeof module !== "undefined") module.exports = api;
})();
