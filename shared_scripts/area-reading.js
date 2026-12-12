// The original papers in the tool (todo B1075; sketch skizzen/2026-12-09 1115 b1075-originals.html; user, 9 December 2026:
// "Wie könnten wir die Originalarbeiten prominenter platzieren. Evt IM Tool (in schwebenden Panels) direkt anzeigen?",
// "B1075 wie empfohlen"): the access to a source, the markup of the buttons that open it, and the floating reading panel.
//   Access of an address (the headers of the servers, 9 December 2026): "read", it can be shown in the panel (arXiv as PDF,
//   archive.org through /embed/; the page "abs" of arXiv forbids framing, so the PDF is shown); "" otherwise. Only "read" gets a
//   mark on the card (todo B1116; user, 10 December 2026, S489: "ersatzlos raus. Nur wenn es ausnahmsweise ein PDF gibt, dass
//   wir embedded anzeigen können, sollte es leicht hervorgehoben hier angezeigt werden"; the marks "Free to read" and
//   "Publisher" of todo B1075 are gone).
//   The panel: one at a time, floating over the map and the windows (above every other panel while it is open, so that it
//   stays readable beside a proof window), moved by its head, resized at its corner; it loads the source anew from its server
//   for each source or page (nothing is kept in the project). With a page (arXiv) the PDF opens there; its head names the
//   source in the compact form and the place in the text. A click on an element with data-read (JSON { url, title, page,
//   place }) opens it, wherever the element stands (card, proof window, column of the steps).
//   window.AREA_READING = { accessOf(url), samePaper(a, b), readerOf(url), pageOf(loc), attrs(o), pillHtml(cite, alt?), accessWords(cite, alt?), buttonHtml(o, label),
//     placeHtml(target, loc, text), open(o), close() }
//     cite: a citation of AREA_INFOCARD_REFS (title, who, year, url); o / target: { url, title, page?, place? }
// Loaded after area-infocard-refs.js and before area-infocard.js and area-tree-view.js.
(function () {
  "use strict";
  const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  // the reader of an address that can be shown in a frame, with the address of a page
  function readerOf(url) {
    const u = String(url || "");
    let m = /^https?:\/\/(?:www\.)?arxiv\.org\/(?:abs|pdf)\/([^?#]+?)(?:\.pdf)?(?:[?#].*)?$/i.exec(u);
    if (m) return { kind: "arXiv", pages: true, src: (page) => "https://arxiv.org/pdf/" + m[1] + (page ? "#page=" + page : "") };
    m = /^https?:\/\/archive\.org\/(?:details|embed)\/([^/?#]+)/i.exec(u);
    if (m) return { kind: "archive.org", pages: false, src: () => "https://archive.org/embed/" + m[1] };
    return null;
  }
  const accessOf = (url) => (readerOf(url) ? "read" : "");
  // the first page of a place in the text: "pp. 30-31, Appendix B …", "p. 7, from …"
  const pageOf = (loc) => { const m = /\bpp?\.\s*(\d+)/i.exec(String(loc || "")); return m ? +m[1] : null; };
  const attrs = (o) => ` data-read="${esc(JSON.stringify(o))}"`;
  const titleOf = (c) => { const p = [c.who, c.year].filter(Boolean).join(", "); return (c.title || "") + (p ? ` (${p})` : ""); };
  // the line under an original paper on the card: only when the panel can show it (the paper or a free version), a light mark
  // with "Read here"; nothing otherwise (todo B1116)
  // alt: a free version of the same paper that the panel can show (the text read by a reconstruction B with the same title), used
  // when the paper itself is only at a publisher (todo B1075)
  // the pill that opens the reading panel (group G2 of STYLEGUIDE.md H1, H4; todo B1132, decision 7 a): drawn like "⊢ Lean" and
  // "Proof graph", with the sign of an open page
  const READ_SIGN = `<svg class="ik-lese-zeichen" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M6 3C4.6 2 3 1.8 1.5 2v7.5c1.5-.2 3.1 0 4.5 1 1.4-1 3-1.2 4.5-1V2C9 1.8 7.4 2 6 3Zm0 0v7.5" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/></svg>`;
  const readPill = (o, label) => `<button type="button" class="ik-graph-link lp-lesen"${attrs(o)}>${READ_SIGN}${esc(label)}</button>`;
  // the source the panel shows for an original paper: the paper itself, or else a free version of it (alt), or null
  function readable(c, alt) {
    // a paper in a scan of a whole volume (archive.org opens at its cover): the head names where it stands in the volume and the
    // title to search for (S515; user, 12 December 2026: "Es sollte mindestens einen Hinweis geben, auf welche Seite zu springen ist")
    // the head names the authors in full and the source (S515; user, 12 December 2026: "Autornamen … AUSGESCHRIEBEN, nicht nur
    // Nachname. Wenn es Quellenangaben gibt, ebenfalls hier anzeigen")
    if (accessOf(c && c.url) === "read") return { o: Object.assign({ url: c.url, title: titleOf(c) }, c.authors ? { head: c.title, who: [c.authors, c.year].filter(Boolean).join(", ") } : {}, c.where ? { source: c.where } : {}, !readerOf(c.url).pages && c.where ? { search: c.title || "" } : {}), words: "Free to read · " + readerOf(c.url).kind };
    if (alt && readerOf(alt.url)) return { o: { url: alt.url, title: alt.title || titleOf(c) }, words: "Free version · " + readerOf(alt.url).kind };
    return null;
  }
  // the pill "Read here" on the line of the title and the words of the access at the end of the grey line (sketch
  // skizzen/2026-12-10 1600 b1132-links.html, R1; todo B1132): nothing when the panel cannot show the paper
  const pillHtml = (c, alt) => { const r = readable(c, alt); return r ? readPill(r.o, "Read here") : ""; };
  const accessWords = (c, alt) => { const r = readable(c, alt); return r ? r.words : ""; };
  // the same paper: equal titles without case, spaces and punctuation
  const samePaper = (a, b) => { const k = (x) => String(x || "").toLowerCase().replace(/[^a-z0-9]+/g, ""); return !!k(a) && k(a) === k(b); };
  // a button that opens a source: in the panel when it can show it, else a link to a new tab
  function buttonHtml(o, label) {
    if (!o || !o.url) return "";
    // in the panel: the pill (G2); else an external link (G3) (STYLEGUIDE.md H4, H5; todo B1132)
    if (readerOf(o.url)) return readPill(o, label);
    return window.AREA_INFOCARD_REFS.externalLink(o.url, esc(label));
  }
  // the place of a step in the text, a link that opens the source at its page when the panel can show it
  function placeHtml(target, loc, text) {
    if (!target || !readerOf(target.url)) return esc(text);
    return `<a class="lp-stelle-link" href="#"${attrs({ url: target.url, title: target.title, page: pageOf(loc), place: String(loc || "") })}>${esc(text)}</a>`;
  }

  // ---- the panel
  let panel = null, current = null;
  function build() {
    if (panel && panel.isConnected) return panel;
    const host = document.querySelector(".graph") || document.body;
    panel = document.createElement("section");
    panel.className = "lese-panel";
    panel.hidden = true;
    panel.innerHTML = `<div class="lp-kopf"><div class="lp-zeile"><span class="lp-titel"></span><a class="lp-extern" target="_blank" rel="noopener">New tab${window.AREA_INFOCARD_REFS.EXTERNAL_SIGN}</a><button type="button" class="lp-zu zu-knopf" aria-label="Close">×</button></div>` +
      `<div class="lp-wer"></div><div class="lp-zeile"><span class="lp-ort"></span><label class="lp-seite">Page <input type="number" min="1"></label></div></div><div class="lp-rumpf"></div>`;
    host.appendChild(panel);
    panel.querySelector(".lp-zu").addEventListener("click", close);
    panel.querySelector(".lp-seite input").addEventListener("change", (ev) => {
      if (!current) return;
      const p = Math.max(1, +ev.target.value || 1);
      panel.querySelector(".lp-ort").textContent = "";
      show(current.R.src(p));
    });
    // moving by the head; the frame takes no mouse while the panel moves
    const head = panel.querySelector(".lp-kopf");
    head.addEventListener("pointerdown", (ev) => {
      // over text the head selects instead of moving (S515; STYLEGUIDE.md, H9; AREA_FLOATING.overText)
      if (ev.button !== 0 || ev.target.closest("button, a, input, label") || (window.AREA_FLOATING && window.AREA_FLOATING.overText(ev))) return;
      const x0 = ev.clientX - panel.offsetLeft, y0 = ev.clientY - panel.offsetTop;
      panel.classList.add("zieht");
      head.setPointerCapture(ev.pointerId);
      const move = (e) => { panel.style.left = Math.max(0, e.clientX - x0) + "px"; panel.style.top = Math.max(0, e.clientY - y0) + "px"; };
      const up = () => { panel.classList.remove("zieht"); head.removeEventListener("pointermove", move); head.removeEventListener("pointerup", up); };
      head.addEventListener("pointermove", move);
      head.addEventListener("pointerup", up);
    });
    return panel;
  }
  // a new frame for each source or page (a change of the hash alone does not move the PDF viewer of every browser)
  function show(src) {
    const box = panel.querySelector(".lp-rumpf"), f = document.createElement("iframe");
    box.textContent = "";
    f.src = src;
    f.title = "Original text";
    box.appendChild(f);
    panel.querySelector(".lp-extern").href = src;
  }
  function open(o) {
    const R = o && readerOf(o.url);
    if (!R) { if (o && o.url) window.open(o.url, "_blank", "noopener"); return; }
    build();
    const page = o.page || null;
    // the authors and the year of a compact citation "Title (who, year)" on a line of their own, smaller and grey (STYLEGUIDE.md;
    // user, 12 December 2026: "Autor in Kopfzeile gemäß Stylesheet (eigene Zeile, kleiner, grau)")
    const m = o.head ? [null, o.head, o.who] : /^(.*\S)\s+\(([^()]*)\)$/.exec(o.title || "");
    panel.querySelector(".lp-titel").textContent = m ? m[1] : o.title || "";
    panel.querySelector(".lp-titel").title = m ? m[1] : o.title || "";
    const who = panel.querySelector(".lp-wer");
    who.textContent = [m ? m[2] : "", o.source || ""].filter(Boolean).join(" · ");
    who.hidden = !who.textContent;
    panel.querySelector(".lp-ort").textContent = o.place ? "In the text: " + o.place : o.search ? "The scan shows the whole volume: search (🔍) for “" + o.search + "”" : "";
    panel.querySelector(".lp-seite").hidden = !R.pages;
    panel.querySelector(".lp-seite input").value = page || 1;
    show(R.src(page));
    if (panel.hidden) {
      panel.hidden = false;
      dock();
    }
    current = { o, R };
  }
  // The place when it opens: docked to the info card, its right edge at the left edge of the card, top and bottom as the card
  // (todo B1173; user, 12 December 2026: "Embedded original proof rechts oben und unten an Infokarte andocken"); without a card
  // visible left in the picture, under the toolbar. Moved or resized afterwards it stays where the reader put it.
  function dock() {
    const host = panel.offsetParent || panel.parentNode, H = host.getBoundingClientRect();
    const card = [...document.querySelectorAll(".infokarte")].find((k) => !k.hidden && k.getBoundingClientRect().width > 0);
    const C = card && card.getBoundingClientRect();
    if (!C || C.left - H.left < 320 + 16) { Object.assign(panel.style, { left: "16px", top: "16px", width: "", height: "", maxHeight: "" }); return; }
    const w = Math.min(560, C.left - H.left - 16);
    // as high as the info card may grow (its max-height), even over the zoom buttons (user, 12 December 2026: "selbe max. Höhe
    // wie Infokarte (Zoom-Knöpfe dürfen überdeckt werden)")
    const cs = getComputedStyle(card), frame = (card.offsetParent || host).getBoundingClientRect();
    const most = frame.height - (parseFloat(cs.getPropertyValue("--zl-h")) || 0) - (parseFloat(cs.getPropertyValue("--zieh-ik-y")) || 0);
    const h = Math.max(240, C.height, Math.min(most, H.bottom - C.top));
    Object.assign(panel.style, { left: (C.left - H.left - w) + "px", top: (C.top - H.top) + "px", width: w + "px", height: h + "px", maxHeight: "none" });
    // the border lies outside width and height: the outer box takes their place
    Object.assign(panel.style, { width: (2 * w - panel.offsetWidth) + "px", height: (2 * h - panel.offsetHeight) + "px" });
  }
  function close() {
    if (!panel) return;
    panel.hidden = true;
    panel.querySelector(".lp-rumpf").textContent = "";
    current = null;
  }
  if (typeof document !== "undefined") document.addEventListener("click", (ev) => {
    const el = ev.target.closest && ev.target.closest("[data-read]");
    if (!el) return;
    ev.preventDefault();
    ev.stopPropagation();
    let o = null;
    try { o = JSON.parse(el.getAttribute("data-read")); } catch (e) { return; }
    open(o);
  }, true);
  const API = { READ_SIGN, accessOf, samePaper, readerOf, pageOf, attrs, pillHtml, accessWords, buttonHtml, placeHtml, open, close };
  if (typeof window !== "undefined") window.AREA_READING = API;
  if (typeof module !== "undefined") module.exports = API;
})();
