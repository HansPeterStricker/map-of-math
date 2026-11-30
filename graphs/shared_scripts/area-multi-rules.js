// Pure rules of the multiple selection on the page areas.html (todos B165, B102, B180; spec and plan in
// reports/B102 B165 B180 2026-11-11 Mehrfachauswahl/, task A1). No DOM: the state of the switch "Select several" and of the
// check boxes, its address, and the measures of the grid of trees. The transitions that use these rules stand in
// area-multi.js, the grid in area-tree-grid.js.
//   M = { list: "proofs" | "statements" | "areas" | "recons", owner, keys } or null (switch off). owner: the key of the card
//   the list belongs to ("t|ag:hasse-weil-bound"; for areas null; for the reconstructions of a proof (todo B540.7) the key of
//   the theorem, "#" and the id of the proof: "t|mt:compactness-theorem#compactness-theorem/ultraproducts"); keys: the entries
//   checked, in the order of the list (proofs: the id of the proof; areas: the prefix; recons: "A", "B", "C", "Ap").
//   Address: multi=<prefix>,<prefix> for areas (multi= with the switch on and nothing checked); multi=<list>~<owner>~<keys>
//   for proofs, statements and recons, with the references that ref.owner and ref.key give (proofs: the part of the id after
//   "/"; recons: multi=recons~mt:compactness-theorem/ultraproducts~Ap,A,B).
// Loaded before area-multi.js (areas.html); in Node through require (tests/test-multi-rules.js).
(function () {
  "use strict";
  // up to five areas side by side (user, 18 November 2026: "Ctrl-Klick soll auch weitere Mehrfachauswahlen zulassen, auch 3 4 5")
  // the reconstructions A, B, C and A′ of one proof side by side (todo B540.7, task 6)
  const MAX = { proofs: 6, statements: 6, areas: 5, recons: 4 };
  // the switch turned on; preset: an entry checked at once (the proof of the tree open, the area in focus)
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
  // ":", "," and "/" (the owner of the reconstructions, todo B540.7) stay readable in the address (keys and ids hold neither ","
  // nor "~")
  const enc = (s) => encodeURIComponent(s).replace(/%3A/g, ":").replace(/%2C/g, ",").replace(/%2F/g, "/");
  function toHash(M, ref) {
    if (!M) return [];
    if (M.list === "areas") return ["multi=" + enc(M.keys.map((k) => ref.key(M.list, null, k)).join(","))];
    return ["multi=" + enc([M.list, ref.owner(M.list, M.owner), M.keys.map((k) => ref.key(M.list, M.owner, k)).join(",")].join("~"))];
  }
  // the state of the address: unknown keys drop out, doubles count once, the keys in the order of the list, above MAX the
  // first ones in that order; an unknown or empty owner of proofs or statements gives null
  function fromHash(q, known) {
    if (!q.has("multi")) return null;
    const v = q.get("multi") || "", parts = v.split("~");
    let list, owner = null, refs;
    if (parts.length === 1) { list = "areas"; refs = v; }
    else if (parts.length === 3 && (parts[0] === "proofs" || parts[0] === "statements" || parts[0] === "recons")) {
      list = parts[0];
      owner = parts[1] ? known.owner(list, parts[1]) : null;
      if (!owner) return null;
      refs = parts[2];
    } else return null;
    const order = known.order(list, owner) || [];
    const set = new Set(refs.split(",").filter(Boolean).map((r) => known.key(list, owner, r)).filter(Boolean));
    return { list, owner, keys: order.filter((k) => set.has(k)).slice(0, MAX[list]) };
  }
  // The cells of the grid of trees (todo B540.7, decision E6 of reports/B540 2026-11-19 Rekonstruktionen auf der Infokarte/
  // plan.md; it follows B527*): every cell as wide as its own tree + 40 and as high as the highest tree of its row + 44 (the
  // head), in units of the layout. In the order of the list each row takes as many trees as fit into the width of the frame at
  // the scale k; k is the largest scale between 0.5 and 1 at which all rows fit into its height. When 0.5 is not enough k stays
  // 0.5 and the grid pans (pan: true). sizes [{ W, H }] of the layouts, frame { w, h } in pixels. Returns { k, cells: [{ x, y,
  // w, h }] (a cell in units of the layout, the rows centred), W, H (the size of the grid), pan }.
  const FLOW_STEP = 0.01;
  function rowsAt(sizes, width) {
    const rows = [];
    sizes.forEach((s, i) => {
      const w = s.W + 40, r = rows[rows.length - 1];
      if (r && r.w + w <= width + 0.5) { r.items.push(i); r.w += w; r.h = Math.max(r.h, s.H + 44); }
      else rows.push({ items: [i], w, h: s.H + 44 });
    });
    return rows;
  }
  function gridFlow(sizes, frame) {
    let k = 1, rows = rowsAt(sizes, frame.w), fits = false;
    for (; k >= 0.5 - 1e-9; k = Math.round((k - FLOW_STEP) * 100) / 100) {
      rows = rowsAt(sizes, frame.w / k);
      const W = Math.max(0, ...rows.map((r) => r.w)), H = rows.reduce((t, r) => t + r.h, 0);
      if (W * k <= frame.w + 0.5 && H * k <= frame.h + 0.5) { fits = true; break; }
    }
    if (!fits) { k = 0.5; rows = rowsAt(sizes, frame.w / k); }
    const W = Math.max(0, ...rows.map((r) => r.w)), H = rows.reduce((t, r) => t + r.h, 0), cells = new Array(sizes.length);
    let y = 0;
    rows.forEach((r) => {
      let x = (W - r.w) / 2;
      r.items.forEach((i) => { const w = sizes[i].W + 40; cells[i] = { x, y, w, h: r.h }; x += w; });
      y += r.h;
    });
    return { k, cells, W, H, rows: rows.length, pan: !fits || W * k > frame.w + 0.5 || H * k > frame.h + 0.5 };
  }
  const api = { MAX, switchOn, check, ctrlArea, isOpen, same, toHash, fromHash, gridFlow };
  if (typeof window !== "undefined") window.AREA_MULTI_RULES = api;
  if (typeof module !== "undefined") module.exports = api;
})();
