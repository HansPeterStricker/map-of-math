// The multiple selection "Select several" on the page areas.html (todos B165, B102, B180; spec and plan in
// reports/B102 B165 B180 2026-11-11 Mehrfachauswahl/, task A3). One component for every list from which several entries can be
// chosen: the proofs of a theorem in its card (B165), later the areas of the legend (B102) and the statements of a concept
// (B180). A switch in the head of the list shows check boxes before its entries; from two entries checked the view side by side
// stands (the grid of trees, area-tree-grid.js), under two it closes; the switch turned off or the × of the card ends it.
//   State: M (AREA_MULTI_RULES: { list, owner, keys } or null); changed only by the transitions switchOn, switchOff (close),
//          check, choose (todo B276), ctrlArea (todo B463) and fromAddress; each calls onChange(prev, next)
//          once, all but fromAddress write the address.
//   deps: TZ (theorem data), esc, writeHash (the address of the page), onChange(prev, next), areaOrder() (the prefixes of the
//         areas in the order of the legend; for B102).
//   api: state, active, isOpen, switchOn, switchOff, close, check, choose, ctrlArea, fromAddress, hashParts, orderOf,
//        switchHtml, boxHtml.
// Loaded after area-multi-rules.js and before area-infocard.js.
(function () {
  "use strict";
  window.AREA_MULTI = { create(deps) {
    const { TZ, esc, writeHash, onChange } = (window.AREA_DEPS || ((d) => d))(deps, "area-multi.js");
    const R = window.AREA_MULTI_RULES;
    let M = null;
    // the theorem of a card key ("t|ag:hasse-weil-bound") in the theorem data, or null
    function theoremOf(owner) {
      const m = /^t\|([a-z]+):(.+)$/.exec(owner || ""), D0 = TZ && TZ.data(), f = m && D0 && D0.byPrefix[m[1]];
      return f ? D0.get(f + ":" + m[2]) || null : null;
    }
    // a proof of the list "recons" (todo B540.7): owner "t|<prefix>:<theorem>#<proof id>" → { tkey, i }, or null
    function proofOf(owner) {
      const h = String(owner || "").indexOf("#"), tkey = h > 0 ? owner.slice(0, h) : "", t = theoremOf(tkey), i = t ? (t.proofs || []).findIndex((p) => p.id === owner.slice(h + 1)) : -1;
      return i >= 0 ? { tkey, i } : null;
    }
    // the keys of a list in its order: the ids of the proofs of a theorem, the prefixes of the areas, the reconstructions of a
    // proof (in the order of the card, PROOF_VARIANTS.cardItems)
    function orderOf(list, owner) {
      if (list === "proofs") { const t = theoremOf(owner); return t ? (t.proofs || []).map((p) => p.id) : []; }
      if (list === "recons") { const P = proofOf(owner); return P && window.AREA_DATA ? window.AREA_DATA.get().reconstructionsOf(P.tkey, P.i).map((x) => x.key) : []; }
      if (list === "areas") return deps.areaOrder ? deps.areaOrder() : [];
      return [];
    }
    // the references of the address (rules in area-multi-rules.js): the owner without "t|", a proof by the part of its id after
    // "/"; the owner of the reconstructions as "<prefix>:<proof id>" (the id holds the theorem before "/")
    const reconsOwner = (r) => { const m = /^([a-z]+):([^/]+)\/(.+)$/.exec(r || ""); return m ? "t|" + m[1] + ":" + m[2] + "#" + m[2] + "/" + m[3] : null; };
    const ref = {
      owner: (list, owner) => (list === "recons" ? String(owner || "").replace(/^[a-z]\|([a-z]+:)[^#]*#/, "$1") : String(owner || "").replace(/^[a-z]\|/, "")),
      key: (list, owner, key) => (list === "proofs" ? key.slice(key.indexOf("/") + 1) : key),
    };
    const known = {
      owner: (list, r) => (list === "proofs" && orderOf(list, "t|" + r).length >= 2 ? "t|" + r : list === "recons" && orderOf(list, reconsOwner(r)).length >= 2 ? reconsOwner(r) : null),
      key: (list, owner, r) => orderOf(list, owner).find((k) => ref.key(list, owner, k) === r) || null,
      order: orderOf,
    };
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
    const choose = (list, owner, keys) => { const order = orderOf(list, owner); set(keys.reduce((m, k) => R.check(m, k, true, order), R.switchOn(list, owner, null)), true); };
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
      hashParts: () => R.toHash(M, ref), orderOf, switchHtml, boxHtml,
    };
  } };
})();
