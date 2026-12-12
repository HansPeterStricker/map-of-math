// The map starts with AREA_PROOF_INDEX. Load the original data of an area when a card or graph needs them.
// A classic script also works when areas.html is opened from the filesystem.
(function (W) {
  "use strict";
  const index = W.AREA_PROOF_INDEX || {};
  const pending = new Map();
  function ensure(a) {
    if (!a || !Object.hasOwn(index, a.proofVariants) || W[a.proofVariants]) return Promise.resolve();
    if (pending.has(a.folder)) return pending.get(a.folder);
    const script = document.createElement("script");
    script.src = a.folder + "/data/proof-variants.js";
    const promise = new Promise((resolve, reject) => {
      const done = () => {
        pending.delete(a.folder);
        script.remove();
        if (W[a.proofVariants]) resolve();
        else reject(new Error("Could not load " + script.src));
      };
      script.onload = done;
      script.onerror = done;
    });
    pending.set(a.folder, promise);
    document.head.append(script);
    return promise;
  }
  W.AREA_PROOF_LOAD = { ensure };
})(window);
