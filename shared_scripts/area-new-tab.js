// Links in a new tab (todo B996; user, 7 December 2026, decision 1 a: "In neuem Tab öffnen" for every link and action of the
// page that leads to another state of the map). Such a link is a real link <a href="#…"> with the address of that state (R1),
// so that the menu of the browser offers "Open link in new tab"; two reconstructions of a proof are compared by opening their
// proof graphs in two tabs. A plain click does what it did (its handler calls preventDefault and runs the transition); a
// middle click, Ctrl/Cmd/Shift + click and "Open link in new tab" open the address in a new tab.
// The href of a link is put from its target just before the browser can use it (the mouse over it, a press of a button, the
// focus, the menu of the browser), so that it is the address of now (filters, focus, panels) and not of the moment the link
// was drawn. A link whose owner gives no target (a grey part of a switch) keeps the href it has.
//   window.AREA_NEW_TAB = { register(fn), hashOf(spec), nodeSpec(t, j), create(deps) }
//     register(fn)    fn(a) → spec of the link a of its owner, else null (the card: create below; the panel "Explore":
//                     area-explore.js)
//     spec            { drop, parts }: the parameters taken out of the address now and those put in
//                     (AREA_GRAPH_ADDRESS.targetHash, KEYS), or { hash }: a whole address (a path, area-tour.js)
//     hashOf(spec)    the address of the target, "#…"
//     nodeSpec(t, j)  the selection t (AREA_SELECTION.toHash) with its card, proof j unfolded on the card (proof=j+1) when
//                     j > 0; the card, the window of the proof graph and the selection of now give way
//   create(deps)      the links of the info card: deps.graphParts(tkey, j, rec) the parameters of the window of the proof
//                     graph (area-tree-view.js, graphParts). Created by area-zoom.js.
// Loaded before area-explore.js and area-zoom.js.
(function () {
  "use strict";
  const owners = [];
  const ADDR = () => window.AREA_GRAPH_ADDRESS;
  const register = (fn) => { owners.push(fn); };
  const hashOf = (spec) => (spec.hash != null ? spec.hash : ADDR().targetHash(location.hash, spec.drop, spec.parts));
  const all = () => { const K = ADDR().KEYS; return K.selection.concat(K.card, K.window); };
  const nodeSpec = (t, j) => ({ drop: all(), parts: window.AREA_SELECTION.toHash(Object.assign({ dir: "in" }, t)).concat(+j > 0 ? ["proof=" + (+j + 1)] : []) });
  function specOf(a) {
    for (const fn of owners) { const s = fn(a); if (s) return s; }
    return null;
  }
  // the href put; false when no owner knows the link
  function put(a) {
    const s = specOf(a);
    if (!s) return false;
    a.setAttribute("href", hashOf(s));
    return true;
  }
  const linkOf = (ev) => (ev.target && ev.target.closest ? ev.target.closest("a") : null);
  ["pointerdown", "mouseover", "focusin", "contextmenu"].forEach((type) => document.addEventListener(type, (ev) => { const a = linkOf(ev); if (a) put(a); }, true));
  // Ctrl/Cmd/Shift + click: the browser opens the href in a new tab or window; the handler of the page does not run (a middle
  // click sends no click)
  window.addEventListener("click", (ev) => {
    if (!(ev.ctrlKey || ev.metaKey || ev.shiftKey)) return;
    const a = linkOf(ev);
    if (a && put(a)) ev.stopPropagation();
  }, true);
  // the links of the info card (area-infocard.js and its parts): a node, area, subarea, group or analogy (a[data-key]), a proof
  // of a theorem (data-proof-of), the switch "Proof graph: Diagram | On the map" (area-infocard-proof.js: the part shown ends
  // its view, the statement alone), the version v.1 / v.2 of a proof (PROOF_VERSIONS), the button "⊢ Lean" (area-lean-card.js)
  function create(deps) {
    register((a) => {
      if (!a.closest(".infokarte")) return null;
      if (a.classList.contains("ik-umschalter-teil")) {
        if (a.getAttribute("aria-disabled") === "true") return null;
        const tkey = a.dataset.graphOf, j = +a.dataset.proof || 0, plain = nodeSpec({ kind: "node", key: tkey }, j);
        if (a.classList.contains("an")) return plain;
        if (a.dataset.view === "diagram") return { drop: plain.drop, parts: plain.parts.concat(deps.graphParts(tkey, j, a.dataset.rec || null)) };
        return nodeSpec(window.AREA_SELECTION.proofGraphTarget(tkey, j), j);
      }
      if (a.classList.contains("ik-version")) return window.PROOF_VERSIONS ? { drop: ["v1", "v2"], parts: window.PROOF_VERSIONS.hashParts(a.dataset.verOf, +a.dataset.verProof, +a.dataset.version) } : null;
      if (a.classList.contains("ik-lean-knopf")) return { drop: ["lean"], parts: ADDR().parseHash(location.hash).has("lean") ? [] : ["lean=1"] };
      if (a.dataset.proofOf) return nodeSpec({ kind: "node", key: a.dataset.proofOf }, +a.dataset.proof || 0);
      if (a.dataset.key) return nodeSpec({ kind: a.dataset.kind || "node", key: a.dataset.key });
      return null;
    });
    return { hashOf, nodeSpec };
  }
  window.AREA_NEW_TAB = { register, hashOf, nodeSpec, create };
})();
