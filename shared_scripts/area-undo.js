// The rules of the button "↶ Back" of graphs/areas.html (todo B399; user, 16 November 2026: "Kann man nicht jeden einzelnen
// Mausklick tracken und einen Zurückknopf anbieten, der alles rückgängig macht"; plan reports/B399 2026-11-16 Zurueck statt
// Escape/plan.md, T1 to T6). No DOM: the file also loads in Node (tests/test-undo.js).
// A step is a change of the address after an input of the user, outside the parameters NON_STEP_KEYS (the panel "Explore"
// and the tab of the legend). Each step is one entry in the history of the browser; its state is
// { b399: 1, depth, view?, auto? }: depth counts the own entries before it, view is the view of the picture when it was left,
// auto the memory of the actions of graphs/ACTIONS.md (state.auto, todo B558, plan T6; "↶ Back" brings it back).
//   State: none.
//   deps: none.
//   api: NON_STEP_KEYS, stepPart, decide, carry, own, canBack, canForward, leaving, entered, withAuto, sameAuto, reloadNeeded (described
//   at each function).
// Loaded before area-graph-address.js, which uses it in writeHash and onHashChange.
(function () {
  "use strict";
  const NON_STEP_KEYS = ["explore", "legend"];
  // the parameters of an address as [name, raw value] in their order (the same split as parseHash of area-graph-address.js,
  // without decoding: only compared and put together again)
  const pairs = (hash) => String(hash || "").replace(/^#/, "").split("&").filter(Boolean).map((p) => { const i = p.indexOf("="); return i < 0 ? [p, ""] : [p.slice(0, i), p.slice(i + 1)]; });
  const join = (ps) => "#" + ps.map(([k, v]) => k + "=" + v).join("&");
  // the parameters that make a step, sorted by name, as "a=1&b=2"
  // at= (the view chosen by the reader, todo B1219) is no step either, but a step back does not carry it: the entry keeps its own
  function stepPart(hash) {
    return pairs(hash).filter(([k]) => !NON_STEP_KEYS.includes(k) && k !== "at").sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0)).map(([k, v]) => k + "=" + v).join("&");
  }
  // what writeHash does with a new address: "none" (unchanged), "push" (a step of the user: a new entry), "replace"
  function decide({ armed, from, to }) {
    if (from === to) return "none";
    return armed && stepPart(from) !== stepPart(to) ? "push" : "replace";
  }
  // the target of a step back with the values of NON_STEP_KEYS of the current address: the panel "Explore" and the tab of
  // the legend stay as they are (T4); a key missing in current is missing in the result
  function carry(target, current) {
    const cur = pairs(current), keep = NON_STEP_KEYS.map((k) => cur.find(([c]) => c === k)).filter(Boolean);
    return join(pairs(target).filter(([k]) => !NON_STEP_KEYS.includes(k)).concat(keep));
  }
  const own = (s) => !!s && typeof s === "object" && s.b399 === 1 && Number.isInteger(s.depth) && s.depth >= 0;
  const canBack = (s) => own(s) && s.depth > 0;
  // whether "Forward ↷" has a step (todo B1009, decision 1 a): with the Navigation API of the browser (nav, window.navigation)
  // an entry after the current one in the same document; without it the page's own count: tip is the depth of the last entry
  // of the current branch (set by every new entry)
  function canForward(s, nav, tip) {
    if (nav && nav.currentEntry && typeof nav.entries === "function") {
      const next = nav.entries()[nav.currentEntry.index + 1];
      return !!next && next.sameDocument !== false;
    }
    return own(s) && Number.isInteger(tip) && s.depth < tip;
  }
  const r4 = (x) => Math.round(x * 1e4) / 1e4;
  // a copy of the memory of the actions that history.pushState can keep (plain data; null without one)
  const plain = (auto) => (auto ? JSON.parse(JSON.stringify(auto)) : null);
  const resetEpoch = (s) => own(s) ? s.resetEpoch || 0 : 0;
  // the state of the entry being left: its depth, the view it showed and its memory of the actions
  function leaving(s, view) {
    const out = { b399: 1, depth: own(s) ? s.depth : 0, view: view ? { x: r4(view.x), y: r4(view.y), w: r4(view.w), h: r4(view.h) } : null };
    if (own(s) && s.auto) out.auto = plain(s.auto);
    if (resetEpoch(s)) out.resetEpoch = s.resetEpoch;
    if (own(s) && Object.hasOwn(s, "resetPanels")) out.resetPanels = s.resetPanels;
    return out;
  }
  // the state of a new entry, with the memory of the actions after its step
  const entered = (s, auto) => Object.assign({ b399: 1, depth: (own(s) ? s.depth : 0) + 1 },
    resetEpoch(s) ? { resetEpoch: s.resetEpoch } : {}, auto ? { auto: plain(auto) } : {});
  // the state of the current entry with another memory of the actions (replaceState)
  const withAuto = (s, auto) => Object.assign({}, own(s) ? s : { b399: 1, depth: 0 }, { auto: plain(auto) });
  const sameAuto = (s, auto) => JSON.stringify((own(s) && s.auto) || null) === JSON.stringify(plain(auto));
  // another grouping (fields=; missing: the default) needs the page loaded again (area-layout.js reads it when loading)
  function reloadNeeded(target, grouping, defaultGrouping) {
    const f = pairs(target).find(([k]) => k === "fields");
    return (f ? f[1] : defaultGrouping) !== grouping;
  }
  const api = { NON_STEP_KEYS, stepPart, decide, carry, own, canBack, canForward, leaving, entered, withAuto, sameAuto, reloadNeeded, resetEpoch };
  if (typeof window !== "undefined") window.AREA_UNDO = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
