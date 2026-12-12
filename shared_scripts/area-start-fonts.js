// The fonts of graphs/areas.html before the map is built (todo B1061, third stage: no task of the load over 1 s).
// 1. The web fonts Source Serif 4 and Source Sans 3 (normal style, every subset of their unicode ranges): until a face is
//    loaded the browser lays out its text with the next family of the stack, Cambria Math, and loads Cambria Math in every
//    weight used (about 0.8 s each on Windows, inside the task that happens to lay out); a subset loaded after the map was
//    drawn (Greek, Latin Extended in the names of the nodes) made the nodes and names be decided once more (listener
//    loadingdone of area-zoom.js). At most 1.5 s, then the page goes on without them.
// 2. A sign the web fonts lack (↶ ↷ of the buttons Back and Forward, ⌕ of the search) is looked up in Cambria Math as well;
//    the weights of the toolbar (400 and 700) are loaded here, each in a task of its own, by laying out a hidden probe once.
//    The glyphs stay the same; only the moment of loading moves out of the task that lays out the toolbar and the map.
// Interface: window.AREA_START_FONTS() → Promise, resolved when both steps are done (or the time is up).
//   called from the start script at the end of areas.html
(function () {
  "use strict";
  const FAMILIES = /^"?Source (Serif 4|Sans 3)"?$/;
  const WEIGHTS = ["400", "700"];
  const LIMIT_MS = 1500;
  function webFonts() {
    if (!document.fonts || !document.fonts.forEach) return Promise.resolve();
    const all = [];
    document.fonts.forEach((f) => { if (FAMILIES.test(f.family)) all.push(f.load().catch(() => null)); });
    return Promise.race([Promise.all(all), new Promise((r) => setTimeout(r, LIMIT_MS))]);
  }
  const probe = (w) => new Promise((r) => setTimeout(() => {
    const p = document.createElement("span");
    p.style.cssText = "position:absolute;left:-99px;top:0;visibility:hidden;font-weight:" + w;
    p.textContent = "↶↷⌕";
    document.body.appendChild(p);
    void p.offsetWidth;
    p.remove();
    r();
  }, 0));
  window.AREA_START_FONTS = () => webFonts().then(() => WEIGHTS.reduce((pr, w) => pr.then(() => probe(w)), Promise.resolve()));
})();
