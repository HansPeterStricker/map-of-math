// A trial run of way B shown on the page without touching the data (todo B952). graphs/areas.html loads this script only with
// the address parameter ?trial=<name of a run folder>, after proof-runs/<name>/trial-overlay.js, which sets window.PROOF_TRIAL =
// { name, entries: [{ key, global, id, way, variant }] } (written by tests/way-graph.js overlay). Each entry replaces the
// reconstruction `way` of the proof `id` in the data of its folder (window[global], loaded on demand from
// <folder>/data/proof-variants.js) and in the index the map starts with (window.AREA_PROOF_INDEX). The data files stay as
// they are; without the parameter nothing of this runs. The title of the page names the trial run.
(function (W) {
  "use strict";
  const T = W.PROOF_TRIAL;
  if (!T || !Array.isArray(T.entries)) { console.warn("trial: no window.PROOF_TRIAL; is the name of the run folder right and trial-overlay.js written?"); return; }
  const byGlobal = new Map();
  for (const e of T.entries) { if (!byGlobal.has(e.global)) byGlobal.set(e.global, []); byGlobal.get(e.global).push(e); }
  // puts the entries into one object { variants: { id: { way: variant } } }; returns it
  function patch(V, entries) {
    if (!V || typeof V !== "object" || !V.variants) return V;
    for (const e of entries) V.variants[e.id] = Object.assign({}, V.variants[e.id], { [e.way]: e.variant });
    return V;
  }
  for (const [global, entries] of byGlobal) {
    if (W.AREA_PROOF_INDEX && W.AREA_PROOF_INDEX[global]) patch(W.AREA_PROOF_INDEX[global], entries);
    // the data of the folder: now, if they are loaded already, and whenever a script sets them later
    let value = patch(W[global], entries);
    try {
      Object.defineProperty(W, global, { configurable: true, enumerable: true, get() { return value; }, set(v) { value = patch(v, entries); } });
    } catch (e) { console.warn("trial: cannot watch " + global, e); }
  }
  W.PROOF_TRIAL_ACTIVE = { name: T.name, keys: T.entries.map((e) => e.key) };
  if (typeof document !== "undefined") document.title = "[Trial " + T.name + "] " + document.title;
})(typeof window !== "undefined" ? window : globalThis);
