// The one transition of the actions of graphs/areas.html (todo B558.4, plan reports/B558 2026-11-20 Tabelle der
// Aktionen/plan.md, task 2, decisions T1 to T3). An action is a row of graphs/ACTIONS.md (window.AREA_ACTIONS_DATA.rows,
// written by tests/make-actions.js). No DOM: the file also loads in Node (tests/test-actions.js); the page calls settle in
// one place, writeHash, through area-actions-run.js.
//   Memo (state.auto, the one memory of the actions): { active: [ids of the rows running, in the order they began],
//   holds: { name: [{ id, before, set }] }, last: the snapshot after the last settle }
//   emptyMemo()                     a memo without rows running
//   holds(conds, snap, env)         whether every condition holds; env = { event, last }
//   settle(memo, rows, snap, env)   -> { memo, puts: [[name, value]], ended, started, warnings }; pure: memo and snap stay
//                                   as they are. snap holds every setting and every fact as a plain value; env = { event }
//   adopt(rows, snap, env)          -> memo: the rows whose Start holds are running without values kept (T6: an address
//                                   without memory, a link or a bookmark, changes nothing, and its end puts nothing back);
//                                   except a row that sets a setting of env.unstated (not stated by the address) to another
//                                   value: it begins in the next settle (todo B725). With env.home (the settings of the start
//                                   page) every row adopted keeps the value of the start page as its value before for each
//                                   setting it sets that home names, so that its end leads to the start page (todo B1209)
// Rules (plan, T1 to T3): a row begins when Start holds (and every word of Where), and ends when End holds, without End when
// Start no longer holds. Per setting one stack of entries of the rows running, in the order they began; a row that sets a
// value always gets an entry, also when the value is set already. When the top entry ends, the setting gets its value before
// if it still has the value set (rule R-W, AREA_SETTINGS.same); when a lower entry ends, its value before goes to the entry
// above it. "show:a|b=on" (alt): when one of the groups is on, nothing is set or kept. settle repeats the evaluation until
// nothing changes, at most rows.length + 1 passes, then a warning; within a pass the order of the table, first the ends, then
// the beginnings; the facts that follow from settings (AREA_SETTINGS.derive) are computed again after every change. An event
// (env.event) holds only in the first pass.
// Loaded after area-settings.js and area-actions-data.js, before area-actions-run.js (list extra of tests/make-overview.js).
(function () {
  "use strict";
  const G = typeof window !== "undefined" ? window : globalThis;
  const S = () => {
    if (!G.AREA_SETTINGS && typeof require === "function") G.AREA_SETTINGS = require("./area-settings.js");
    return G.AREA_SETTINGS;
  };
  const emptyMemo = () => ({ active: [], holds: {}, last: null });
  const copy = (x) => (x == null ? x : JSON.parse(JSON.stringify(x)));
  function holdsOne(c, snap, env) {
    const same = S().same;
    if (c.op === "=") return same(c.name, snap[c.name], c.value);
    if (c.op === "!=") return !same(c.name, snap[c.name], c.value);
    if (c.op === "true") return snap[c.name] === "on";
    if (c.op === "false") return snap[c.name] !== "on";
    const changed = !!(env && env.last) && !same(c.name, snap[c.name], env.last[c.name]);
    if (c.op === "changed") return changed;
    if (c.op === "unchanged") return !changed;
    if (c.op === "event") return !!env && env.event === c.value;
    return false;
  }
  const holds = (conds, snap, env) => (conds || []).every((c) => holdsOne(c, snap, env));
  const whereOk = (words, snap) => (words || []).every((w) => S().whereHolds(w, snap));
  const mayBegin = (row, snap, env) => holds(row.start, snap, env) && whereOk(row.where, snap);
  function settle(memo, rows, snap, env) {
    const SET = S(), m0 = memo || emptyMemo(), ids = new Set(rows.map((r) => r.id));
    const m = { active: (m0.active || []).filter((id) => ids.has(id)), holds: {} };
    Object.keys(m0.holds || {}).forEach((name) => {
      const es = (m0.holds[name] || []).filter((e) => ids.has(e.id) && m.active.includes(e.id)).map(copy);
      if (es.length) m.holds[name] = es;
    });
    const ev = { event: env && env.event ? env.event : null, last: m0.last || null };
    let cur = SET.derive(copy(snap));
    const ended = [], started = [], warnings = [];
    function begin(row) {
      m.active.push(row.id);
      started.push(row.id);
      row.sets.forEach((s) => {
        if (!whereOk(s.where, cur)) return;
        if (s.alt) {
          const prefix = s.name.slice(0, s.name.indexOf(":") + 1);
          if (s.alt.some((g) => cur[prefix + g] === "on")) return;
        }
        (m.holds[s.name] = m.holds[s.name] || []).push({ id: row.id, before: copy(cur[s.name]), set: s.value });
        if (!SET.same(s.name, cur[s.name], s.value)) cur[s.name] = s.value;
      });
      cur = SET.derive(cur);
    }
    function end(row) {
      m.active = m.active.filter((id) => id !== row.id);
      ended.push(row.id);
      Object.keys(m.holds).forEach((name) => {
        const es = m.holds[name], i = es.findIndex((e) => e.id === row.id);
        if (i < 0) return;
        const e = es[i];
        if (i === es.length - 1) { if (SET.same(name, cur[name], e.set)) cur[name] = copy(e.before); }
        else es[i + 1].before = e.before;
        es.splice(i, 1);
        if (!es.length) delete m.holds[name];
      });
      cur = SET.derive(cur);
    }
    const max = rows.length + 1;
    for (let pass = 1; ; pass++) {
      let changed = false;
      rows.forEach((row) => {
        if (!m.active.includes(row.id)) return;
        if (row.end ? holds(row.end, cur, ev) : !holds(row.start, cur, ev)) { end(row); changed = true; }
      });
      rows.forEach((row) => {
        if (m.active.includes(row.id) || !mayBegin(row, cur, ev)) return;
        begin(row);
        changed = true;
      });
      // an event holds only in the first pass: a row it began and that ended at once does not begin again
      ev.event = null;
      if (!changed) break;
      if (pass >= max) { warnings.push("settle: still changing after " + max + " passes (rows " + m.active.join(", ") + ")"); break; }
    }
    const names = new Set(Object.keys(cur).concat(Object.keys(snap)));
    const puts = [...names].filter((n) => { const r = SET.resolve(n); return r && r.kind === "setting" && JSON.stringify(cur[n]) !== JSON.stringify(snap[n]); }).map((n) => [n, cur[n]]);
    m.last = cur;
    return { memo: m, puts, ended, started, warnings };
  }
  // env.unstated: the settings the address does not state (todo B725). A row whose Start holds but that sets one of them to
  // another value than it has is not adopted: the settle that follows begins it, sets the value and keeps the value before, so
  // that its end puts it back (a link with a kind of edges on and without orphans= hides the orphans, and switching the edges off
  // shows them again)
  function adopt(rows, snap, env) {
    const cur = S().derive(copy(snap)), ev = { event: env && env.event ? env.event : null, last: null }, unstated = new Set((env && env.unstated) || []);
    const open = (r) => (r.sets || []).some((s) => unstated.has(s.name) && !S().same(s.name, cur[s.name], s.value));
    const active = rows.filter((r) => mayBegin(r, cur, ev) && !open(r)), held = {}, home = env && env.home;
    // a link that opens a list: closing the list shows the start page (user, 13 December 2026: "Wenn der Link der Einstieg in
    // den Atlas ist und ich die Liste schließe, möchte ich auf der normalen Startseite landen"; todo B1209)
    if (home) active.forEach((r) => (r.sets || []).forEach((s) => {
      if (!(s.name in home) || !whereOk(s.where, cur)) return;
      if (s.alt) { const prefix = s.name.slice(0, s.name.indexOf(":") + 1); if (s.alt.some((g) => cur[prefix + g] === "on")) return; }
      (held[s.name] = held[s.name] || []).push({ id: r.id, before: copy(home[s.name]), set: s.value });
    }));
    return { active: active.map((r) => r.id), holds: held, last: cur };
  }
  const api = { emptyMemo, holds, settle, adopt };
  if (typeof window !== "undefined") window.AREA_ACTIONS = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
