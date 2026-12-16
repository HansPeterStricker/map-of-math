// Temporary (todo B975; user, 6 December 2026: "Zeige vorübergehend auf der Info-karte mehrere B-Graph-Versionen (als v.1 und
// v.2 - ohne weiteren Kommentar)", then: "v.1 v.2 direkt hinter den Namen des Beweises. Klick auf Version ändert nur die
// Einträge in Proof idea, used by the proof und show proof graph. Keine weiteren Aktionen, insbesondere Graph nicht sofort
// öffnen. Im Head des Beweisgraphen version auch anzeigen").
// A proof listed in window.PROOF_TRIAL_RUNS (proof-trial-runs.js, written by tests/make-proof-trial-runs.js) has a second
// graph after B from a trial run of pipeline B. v.1 is the stored state, v.2 puts the reconstruction B of the run in place of the
// stored one, in the data of its folder and in AREA_PROOF_INDEX; the run's trial-overlay.js is loaded when first asked for.
// The computed lists of AREA_DATA and PROOF_USES are forgotten after each switch. Not with ?trial= (proof-trial.js).
// To remove: this file, proof-trial-runs.js, their script tags in areas.html, the calls of PROOF_VERSIONS in area-infocard.js and
// area-tree-view.js, forgetProofs in area-data.js and forget in proof-uses.js.
//   window.PROOF_VERSIONS = { html(tkey, j, esc), select(tkey, j, version, after), markShown(tkey, j), headLabel(tkey, j),
//     hashParts(tkey?, j?, version?), fromAddress(q, after) }
// v.2 is the default (todo B1332; user, 16 December 2026, S581: "By default v2 anzeigen!!"): every proof with a second version
// shows it once its run is loaded; a run is loaded when a card or a proof window first asks for one of its proofs (html,
// headLabel), and then every proof of that run that the user has not set to v.1 switches to v.2 at once, so that a proof graph
// unfolding the proofs of its intermediate results shows v.2 throughout (before, v.2 of Fermat's Last Theorem changed only its
// own last steps, S581); a click on v.1 or v.2 sets the version of all proofs of the run. The address (todo B996, R1: the
// version chosen is state): v1=<key>,… a key "<prefix>:<proof id>" of each run set to v.1; v2= of older addresses asks for the default and is ignored. hashParts with tkey, j and version the
// parameter with that version of proof j (the href of the links v.1 and v.2, area-new-tab.js). fromAddress chooses the versions
// of an address and keeps after, which is called once something changed (also after a run loaded for the default).
(function (W) {
  "use strict";
  // ONE: the proofs set to v.1 (the address); CHOSEN: the proofs whose version 2 is in the data
  const CHOSEN = new Map(), ONE = new Set(), SHOWN = new Map(), LOADED = new Map(), LOADING = new Map(), ORIG = new Map();
  // changed: the callback of the address; missed: a run loaded before the address gave it (the first card asks earlier)
  let changed = null, missed = false;
  // "<prefix>:<proof id>" of proof j of the theorem tkey if it has a second version, else null
  function keyOf(tkey, j) {
    if (W.PROOF_TRIAL_ACTIVE || !W.PROOF_TRIAL_RUNS || !W.AREA_DATA) return null;
    const L = W.AREA_DATA.get().lookup(tkey), p = L && L.t ? (L.e.proofs || [])[j] : null, k = p && p.id ? L.pre + ":" + p.id : null;
    return k && W.PROOF_TRIAL_RUNS[k] ? k : null;
  }
  // a version is chosen for a whole run: its graph after B unfolds the proofs of its intermediate results, which are proofs of
  // the same run (todo B1332); ONE holds the runs set to v.1
  const runOf = (k) => W.PROOF_TRIAL_RUNS[k].run;
  const keysOf = (run) => Object.keys(W.PROOF_TRIAL_RUNS).filter((k) => runOf(k) === run);
  const wanted = (k) => (ONE.has(runOf(k)) ? 1 : 2);
  // the version the data hold: v.2 only once its run is loaded
  const current = (k) => CHOSEN.get(k) || 1;
  // the entries of a run by key, its trial-overlay.js loaded once (it sets window.PROOF_TRIAL, which is put back); the callbacks
  // of a load under way wait for it
  function load(run, done) {
    if (LOADED.has(run)) { done(LOADED.get(run)); return; }
    if (LOADING.has(run)) { LOADING.get(run).push(done); return; }
    LOADING.set(run, [done]);
    const keep = W.PROOF_TRIAL, s = document.createElement("script");
    s.src = "proof-runs/" + encodeURIComponent(run) + "/trial-overlay.js";
    s.onload = () => {
      const T = W.PROOF_TRIAL, m = new Map(((T && T.entries) || []).map((e) => [e.key, e]));
      W.PROOF_TRIAL = keep;
      LOADED.set(run, m);
      const waiting = LOADING.get(run) || [];
      LOADING.delete(run);
      waiting.forEach((f) => f(m));
    };
    s.onerror = () => { LOADING.delete(run); console.warn("PROOF_VERSIONS: cannot load " + s.src); };
    document.head.appendChild(s);
  }
  // the objects { variants } that hold the reconstructions of the entry's folder
  const targets = (e) => [W[e.global], (W.AREA_PROOF_INDEX || {})[e.global]].filter((V, i, a) => V && V.variants && a.indexOf(V) === i);
  function put(k, e) {
    if (!ORIG.has(k)) ORIG.set(k, targets(e).map((V) => { const slot = V.variants[e.id]; return { V, had: !!slot, has: !!slot && e.way in slot, value: slot && slot[e.way] }; }));
    targets(e).forEach((V) => { V.variants[e.id] = V.variants[e.id] || {}; V.variants[e.id][e.way] = e.variant; });
  }
  function restore(k, e) {
    (ORIG.get(k) || []).forEach((o) => {
      if (!o.had) { delete o.V.variants[e.id]; return; }
      if (o.has) o.V.variants[e.id][e.way] = o.value; else delete o.V.variants[e.id][e.way];
    });
    ORIG.delete(k);
  }
  const forget = () => { const D = W.AREA_DATA.get(); if (D.forgetProofs) D.forgetProofs(); };
  // every proof of the run brought to the version wanted; after (or the callback of the address) once something changed
  function sync(run, after) {
    load(run, (m) => {
      let any = false;
      keysOf(run).forEach((k) => {
        const e = m.get(k), v = wanted(k);
        if (!e || current(k) === v) return;
        if (v === 2) { put(k, e); CHOSEN.set(k, 2); } else { restore(k, e); CHOSEN.delete(k); }
        if (SHOWN.has(k)) SHOWN.set(k, v);
        any = true;
      });
      if (!any) return;
      forget();
      const f = after || changed;
      if (f) f(); else missed = true;
    });
  }
  // the run of k loaded and its default applied, once, when a card or a window first asks for one of its proofs
  const ask = (k) => { const run = runOf(k); if (!LOADED.has(run) && !LOADING.has(run)) sync(run); };
  function select(tkey, j, version, after) {
    const k = keyOf(tkey, j);
    if (!k) return;
    if (version === 1) ONE.add(runOf(k)); else ONE.delete(runOf(k));
    sync(runOf(k), after);
  }
  // "v.1 v.2" after the name of the proof; the version the card shows is marked
  function html(tkey, j, esc) {
    const k = keyOf(tkey, j);
    if (!k) return "";
    ask(k);
    const one = (n) => `<a href="#" class="ik-version${current(k) === n ? " an" : ""}" data-ver-of="${esc(tkey)}" data-ver-proof="${j}" data-version="${n}">v.${n}</a>`;
    return `<span class="ik-versionen">${one(1)} ${one(2)}</span>`;
  }
  // the version of the graph opened from the card ("Show proof graph"), for the head of the proof window
  function markShown(tkey, j) { const k = keyOf(tkey, j); if (k) SHOWN.set(k, current(k)); }
  function headLabel(tkey, j) { const k = keyOf(tkey, j); if (!k) return ""; ask(k); return "v." + (SHOWN.get(k) || current(k)); }
  function hashParts(tkey, j, version) {
    const rs = new Set(ONE), k = tkey ? keyOf(tkey, j) : null;
    if (k) { if (version === 1) rs.add(runOf(k)); else rs.delete(runOf(k)); }
    // one key per run, the first of the run
    return rs.size ? ["v1=" + [...rs].map((r) => encodeURIComponent(keysOf(r)[0])).join(",")] : [];
  }
  function fromAddress(q, after) {
    changed = after;
    if (missed && after) { missed = false; after(); }
    if (W.PROOF_TRIAL_ACTIVE || !W.PROOF_TRIAL_RUNS) return;
    const one = new Set(String(q.get("v1") || "").split(",").filter(Boolean).map((x) => { try { return decodeURIComponent(x); } catch (e) { return x; } }).filter((k) => W.PROOF_TRIAL_RUNS[k]));
    const runs = new Set([...ONE, ...[...one].map(runOf)]);
    ONE.clear(); one.forEach((k) => ONE.add(runOf(k)));
    // runs already loaded follow the address at once; the others when a card or window asks for them
    [...LOADED.keys()].forEach((r) => runs.add(r));
    runs.forEach((r) => { if (LOADED.has(r) || ONE.size) sync(r, after); });
  }
  W.PROOF_VERSIONS = { html, select, markShown, headLabel, hashParts, fromAddress };
})(window);
