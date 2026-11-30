// Load complete sources into the existing index objects so selection, search and graph caches keep their references.
(function (W) {
  "use strict";
  const pending = new Map(), ready = new Set();
  function load(src, receive) {
    if (pending.has(src)) return pending.get(src);
    const script = document.createElement("script");
    script.src = src;
    const promise = new Promise((resolve, reject) => {
      const cleanup = () => { pending.delete(src); script.remove(); };
      script.onload = () => {
        cleanup();
        try { resolve(receive()); } catch (e) { reject(e); }
      };
      script.onerror = () => { cleanup(); reject(new Error("Could not load " + src)); };
    });
    pending.set(src, promise);
    document.head.append(script);
    return promise;
  }
  function pendingKey(key) {
    const match = W.AREA_ENTITY_INDEX && /^[ct]\|([a-z]+):/.exec(key || "");
    if (!match) return null;
    const a = W.AREA_DATA.get().areaOfPrefix(match[1]), kind = key[0] === "t" ? "theorems" : "concepts";
    const global = a && a[kind];
    return global && W[global] && !ready.has(global) ? { a, kind, global } : null;
  }
  function merge(index, source, kind) {
    const byId = new Map(source[kind].map((e) => [e.id, e]));
    for (const target of index[kind]) {
      const data = byId.get(target.id);
      if (!data) continue;
      const proofs = target.proofs;
      Object.assign(target, data);
      if (proofs && data.proofs) {
        const details = new Map(data.proofs.map((proof) => [proof.id, proof]));
        proofs.forEach((proof) => {
          Object.assign(proof, details.get(proof.id));
          delete proof.hasOriginalPaper;
        });
        target.proofs = proofs;
      }
    }
  }
  function ensure({ a, kind, global }) {
    if (ready.has(global)) return Promise.resolve();
    const index = W[global], file = kind === "theorems" ? "theorem-graph.js" : a.conceptFile;
    return load(a.folder + "/data/" + file, () => {
      const source = W[global];
      W[global] = index;
      if (source === index || !Array.isArray(source?.[kind])) throw new Error("Missing data in " + file);
      merge(index, source, kind);
      ready.add(global);
    });
  }
  function search() {
    return W.AREA_ENTITY_SEARCH ? Promise.resolve(W.AREA_ENTITY_SEARCH)
      : load("shared_scripts/area-entity-search.js", () => {
        if (!W.AREA_ENTITY_SEARCH) throw new Error("Missing description search index");
        return W.AREA_ENTITY_SEARCH;
      });
  }
  W.AREA_ENTITY_LOAD = { pendingKey, ensure, search };
})(window);
