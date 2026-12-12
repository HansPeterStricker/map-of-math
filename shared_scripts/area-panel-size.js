// The size of the info card (since todo B872 the only panel with a resize handle; the legend has none since S495), kept in the browser across sessions (todo B850; user, 1 December 2026:
// "Info-Karte und eigentlich alle Panel vergrößer und verkleinerbar", "Größe über Sessions hinweg merken. Nicht aber Position!").
// The panels are made resizable by CSS (resize: both, area-graph.css); a resize by the user writes width and height into the
// style of the element. This module stores those two values per kind of panel (localStorage "areas-panel-size") and writes
// them again whenever a panel of that kind appears or is drawn anew. Only the size, never the position (the places of the panels
// and their shifts by dragging stay as they are).
// Classic script; needs ResizeObserver and MutationObserver; without localStorage it does nothing.
(function () {
  "use strict";
  const KEY = "areas-panel-size";
  // the kinds of panels: a name, the selector of the element that carries the size and the sizes kept; a stored size of the
  // legend is dropped below (no resize handle since S495; user, 10 December 2026: "Panel muss nicht vergrößert werden können")
  const KINDS = [
    ["card", ".graph .infokarte.schwebe-karte", ["w", "h"]],
  ];
  const DIMS = Object.fromEntries(KINDS.map(([n, , d]) => [n, d]));
  let sizes = {};
  try { sizes = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return; }
  // sizes of kinds no longer resizable (todo B872: explore, display, filters, content) are dropped
  for (const k of Object.keys(sizes)) if (!DIMS[k]) delete sizes[k]; else { if (!DIMS[k].includes("w")) delete sizes[k].w; if (!DIMS[k].includes("h")) delete sizes[k].h; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(sizes)); } catch (e) { /* storage blocked */ } };
  save();
  const watched = new WeakSet();
  // a size the user set: the element is shown and carries width or height in its own style (set by the resize handle)
  const ro = new ResizeObserver((entries) => {
    entries.forEach(({ target }) => {
      const k = target.dataset.panelSize;
      if (!k || !target.getClientRects().length) return;
      const w = DIMS[k].includes("w") ? target.style.width : "", h = DIMS[k].includes("h") ? target.style.height : "";
      if (!w && !h) return;
      const old = sizes[k] || {};
      if ((old.w || "") === w && (old.h || "") === h) return;
      sizes[k] = w ? { w, h } : { h };
      save();
    });
  });
  function apply() {
    KINDS.forEach(([k, sel]) => {
      document.querySelectorAll(sel).forEach((el) => {
        if (watched.has(el)) return;
        watched.add(el);
        el.dataset.panelSize = k;
        const s = sizes[k];
        if (s) { if (s.w) el.style.width = s.w; if (s.h) el.style.height = s.h; }
        ro.observe(el);
      });
    });
  }
  const start = () => {
    apply();
    // once per frame at most, the page redraws its picture often
    let pending = false;
    new MutationObserver(() => { if (pending) return; pending = true; requestAnimationFrame(() => { pending = false; apply(); }); }).observe(document.body, { childList: true, subtree: true });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  // "Reset" of the toolbar sets every size back (user, 1 December 2026: "Reset setzt alle Größen zurück"): the stored sizes are
  // removed and the panels lose the size written into their style
  function reset() {
    sizes = {};
    try { localStorage.removeItem(KEY); } catch (e) { /* storage blocked */ }
    document.querySelectorAll("[data-panel-size]").forEach((el) => { el.style.width = ""; el.style.height = ""; });
  }
  window.AREA_PANEL_SIZE = { reset };
})();
