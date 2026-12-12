// The tabs of the info card of graphs/areas.html (todo B1132, STYLEGUIDE.md H6; user, 10 December 2026: "andere Entität per
// Kontext im selben Browsertab öffnen (mit Tab auf Infokarte)", decision 10 a). They replace the trail of the cards visited.
// Pure rules and the markup of the row; the state (CARD.tabs) and the events stay in area-infocard.js.
//   window.AREA_INFOCARD_TABS = { MAX, add(tabs, t), replace(tabs, active, t), rowHtml(tabs, active, o) }
//     MAX                        at most 6 tabs; a seventh drops the oldest
//     add(tabs, t)               t as a new tab at the right; a target that has a tab keeps it (it only becomes active)
//     replace(tabs, active, t)   t in place of the active tab (a click on the map, another way of selecting); a target that
//                                has a tab keeps it; without tabs [t]
//     rowHtml(tabs, active, o)   the row of the tabs, "" with fewer than two; o: { nameOf(t), symbolOf(t), esc }; each tab
//                                span.ik-reiter[data-tab] with its symbol, its name (shortened by CSS, the whole name in the
//                                tooltip) and button.ik-reiter-zu[data-tab-close]; the active one .an
// Targets: { kind, key, pair? }, the same when kind and key agree. Loaded before area-infocard.js.
(function () {
  "use strict";
  const MAX = 6;
  const same = (a, b) => !!a && !!b && a.kind === b.kind && a.key === b.key;
  const add = (tabs, t) => (tabs.some((x) => same(x, t)) ? tabs.slice() : tabs.concat([t]).slice(-MAX));
  function replace(tabs, active, t) {
    if (tabs.some((x) => same(x, t))) return tabs.slice();
    const i = tabs.findIndex((x) => same(x, active));
    return i < 0 ? [t] : tabs.map((x, j) => (j === i ? t : x));
  }
  function rowHtml(tabs, active, o) {
    if (!tabs || tabs.length < 2) return "";
    return tabs.map((t, i) => {
      const n = String(o.nameOf(t)).replace(/<[^>]*>/g, ""), on = same(t, active);
      return `<span class="ik-reiter${on ? " an" : ""}" data-tab="${i}" title="${o.esc(n)}" role="tab" aria-selected="${on}">${o.symbolOf(t)}` +
        `<span class="ik-reiter-name">${o.esc(n)}</span><button type="button" class="ik-reiter-zu" data-tab-close="${i}" aria-label="Close tab">×</button></span>`;
    }).join("");
  }
  const API = { MAX, add, replace, rowHtml };
  if (typeof window !== "undefined") window.AREA_INFOCARD_TABS = API;
  if (typeof module !== "undefined") module.exports = API;
})();
