// The multiple selection "Select several" of the areas on the page areas.html (todos B102, B463; spec and plan in
// reports/B102 B165 B180 2026-11-11 Mehrfachauswahl/, task A3). The switch in the legend shows check boxes before the areas;
// from two areas checked they stand side by side (area-multi-areas.js), under two the view closes; the switch turned off
// ends it.
//   State: M (AREA_MULTI_RULES: { list, owner, keys } or null); changed only by the transitions switchOn, switchOff (close),
//          check, choose (todo B276), ctrlArea (todo B463) and fromAddress; each calls onChange(prev, next)
//          once, all but fromAddress write the address.
//   deps: esc, writeHash (the address of the page), onChange(prev, next), areaOrder() (the prefixes of the areas in the order
//         of the legend).
//   api: state, active, isOpen, switchOn, switchOff, close, check, choose, ctrlArea, fromAddress, hashParts, hashOf (todo B996), orderOf,
//        switchHtml, boxHtml.
// Loaded after area-multi-rules.js and before area-infocard.js.
(function () {
  "use strict";
  window.AREA_MULTI = { create(deps) {
    const { esc, writeHash, onChange } = (window.AREA_DEPS || ((d) => d))(deps, "area-multi.js");
    const R = window.AREA_MULTI_RULES;
    let M = null;
    // the keys of the list "areas": the prefixes in the order of the legend
    const orderOf = (list) => (list === "areas" && deps.areaOrder ? deps.areaOrder() : []);
    const ref = { key: (list, owner, key) => key };
    const known = { key: (list, owner, r) => (orderOf(list).includes(r) ? r : null), order: orderOf };
    function set(next, write) {
      if (R.same(M, next)) return;
      const prev = M;
      M = next;
      onChange(prev, M);
      if (write) writeHash();
    }
    const switchOn = (list, owner, preset) => set(R.switchOn(list, owner, preset), true);
    const switchOff = () => set(null, true);
    const check = (key, on, order) => { if (M) set(R.check(M, key, on, order || orderOf(M.list, M.owner)), true); };
    // the switch on with exactly these keys checked (in the order of the list, at most MAX): a group of related areas chosen in
    // the panel "Explore" (todo B276); the same state as the switch turned on and the keys checked one after the other
    const chosen = (list, owner, keys) => { const order = orderOf(list, owner); return keys.reduce((m, k) => R.check(m, k, true, order), R.switchOn(list, owner, null)); };
    const choose = (list, owner, keys) => set(chosen(list, owner, keys), true);
    // the parameter of the address with exactly these keys chosen (todo B996: the href of a group of related areas in "Explore")
    const hashOf = (list, keys) => R.toHash(chosen(list, null, keys), ref);
    // a Ctrl-click on an area (todo B463, rule ctrlArea of area-multi-rules.js): null for an ordinary click, else the state
    // set (one step of the address) and { select } (the prefix of the area to select afterwards, or null)
    function ctrlArea(key, base) {
      const r = R.ctrlArea(M, key, base, orderOf("areas", null));
      if (!r) return null;
      set(r.M, true);
      return { select: r.select };
    }
    function fromAddress(q) { set(R.fromHash(q, known), false); }
    const on = (list, owner) => !!M && M.list === list && M.owner === (owner == null ? null : owner);
    // the switch in the head of a list of n entries (only from two entries on); a click on it does not fold the section
    function switchHtml(list, owner, n) {
      if (n < 2) return "";
      const a = on(list, owner);
      return `<button type="button" class="mehrfach-schalter${a ? " an" : ""}" aria-pressed="${a}" data-multi-list="${list}" data-multi-owner="${esc(owner || "")}">Select several</button>`;
    }
    // the check box before an entry, only while the switch of its list is on; above the maximum the others are disabled
    function boxHtml(list, owner, key) {
      if (!on(list, owner)) return "";
      const c = M.keys.includes(key), full = !c && M.keys.length >= R.MAX[list];
      return `<input type="checkbox" class="mehrfach-kasten" data-multi-key="${esc(key)}"${c ? " checked" : ""}${full ? " disabled" : ""}>`;
    }
    return {
      state: () => (M ? { list: M.list, owner: M.owner, keys: M.keys.slice() } : null),
      active: () => !!M, isOpen: () => R.isOpen(M),
      switchOn, switchOff, close: switchOff, check, choose, ctrlArea, fromAddress,
      hashParts: () => R.toHash(M, ref), hashOf, orderOf, switchHtml, boxHtml,
    };
  } };
})();
