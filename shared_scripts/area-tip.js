// The tooltips of graphs/areas.html (todo B513; user, 17 November 2026: "geht FETT in Tooltips, dann die Ziffern fett // TODO:
// Alle Tooltips auf Breite prüfen. In solchen die zu breit sind Zeilenumbrüche einfügen"). window.AREA_TIP:
//   create()        the page's own tooltip, one element for the whole page (taken out of area-graph.js): { tip, moveTip,
//                   tipSoon, tipMove, tipOff }. tip is the element (class knoten-tip), moveTip(ev) keeps it inside the window
//                   beside the mouse, tipSoon(html, ev) shows it after TIP_DELAY ms of rest (html a string or a function),
//                   tipMove(ev) follows the mouse, tipOff() hides it and drops a pending one. Called again it returns the same.
//   MAX_LINE        the limit of a line of a tooltip in characters: 60, about the width of the statement in the tooltip of a
//                   node (.tip-satz, 360 px); Chrome on Windows breaks a native tooltip only at about 800 px
//   wrap(text)      breaks every line longer than MAX_LINE: after the end of a sentence or a colon if the line is at least
//                   two fifths full, else before a bracket or "e.g." or after a comma if it is at least half full, else at the
//                   last space that fits (not after an article, not before a last word alone); tags (<b>) and entities
//                   count as what they show. Lines that fit stay.
//   wrapHtml(html)  wrap for HTML: a block tag (div, p, br, tr, td, li …) ends a line, a tag is never cut (todo B522)
//   plain(html)     the text a rich tooltip shows (tags dropped, entities read), for tests and lengths
//   rich(html)      the attribute data-rich-tip="…" of an element whose tooltip is the page's own tooltip with HTML from the
//                   code (bold digits of the levels); setRich(el, html) sets it later. Only fixed strings of the code, never
//                   text of the data without esc
// Every attribute title of the page is wrapped when it is set (a MutationObserver of the whole document), so that no code that
// writes a title needs to know the limit; the text of every <title> of an svg element as well, and every content of the
// page's own tooltip (wrapHtml, an observer of the element; todo B522, user, 18 November 2026: "Alle Tooltips mit
// Zeilenumbruch"). The rich tooltips are shown
// by one listener of the document with the delay and place of the tooltip of an area; a press of the mouse hides them, as the
// browser hides a native tooltip.
(function () {
  "use strict";
  const MAX_LINE = 60, TIP_DELAY = 500;
  const plain = (html) => String(html).replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]*>/g, "")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&#39;/g, "'").replace(/&#10;/g, "\n").replace(/&amp;/g, "&");
  const shown = (s) => s.replace(/<[^>]*>/g, "").replace(/&[a-z0-9#]+;/gi, "x").length;
  const ABBR = /^(e\.g|i\.e|cf|vs|etc|resp)\.$/;
  // the index of the word that begins the next line (words[0 .. k) stay on this line)
  function cut(words, max) {
    let fit = 1;
    while (fit < words.length && shown(words.slice(0, fit + 1).join(" ")) <= max) fit++;
    const at = (test, share) => { for (let i = fit; i >= 1; i--) if (i < words.length && shown(words.slice(0, i).join(" ")) >= max * share && test(i)) return i; return 0; };
    const k = at((i) => /[.;:!?]["”)]?$/.test(words[i - 1]) && !ABBR.test(words[i - 1]), 0.4)
      || at((i) => /^[(“"]|^e\.g\./.test(words[i]), 0.4)
      || at((i) => /,$/.test(words[i - 1]), 0.5)
      || (fit > 1 && /^(a|A|an|An|the|The)$/.test(words[fit - 1]) ? fit - 1 : fit);
    // no last line of one short word: the break one word earlier
    return k === fit && fit > 1 && fit < words.length && shown(words.slice(fit).join(" ")) < 12 ? fit - 1 : k;
  }
  function wrapLine(line, max) {
    if (shown(line) <= max) return line;
    const words = line.split(" ");
    if (words.length < 2) return line;
    const k = cut(words, max);
    return words.slice(0, k).join(" ") + "\n" + wrapLine(words.slice(k).join(" "), max);
  }
  const wrap = (text, max) => String(text).split("\n").map((l) => wrapLine(l, max || MAX_LINE)).join("\n");
  // the same rule for HTML (todo B522; user, 18 November 2026: "Alle Tooltips mit Zeilenumbruch"): a block tag (div, p, br, tr,
  // td, li, …) ends a line as "\n" does, the text between two of them is wrapped by wrap, a tag is never cut (its spaces are
  // kept out of the words). The page's tooltip shows "\n" as a break (white-space: pre of .knoten-tip.mehrzeilig).
  const BLOCK = /(<\/?(?:div|p|br|tr|td|th|li|ul|ol|table|h[1-6]|hr)\b[^>]*>)/i, KEEP = String.fromCharCode(1);
  const wrapHtml = (html, max) => String(html).split(BLOCK).map((part, i) => {
    if (i % 2 || shown(part) <= (max || MAX_LINE)) return part;
    const kept = part.replace(/<[^>]*>/g, (tag) => tag.replace(/\s/g, KEEP));
    return wrap(kept, max).split(KEEP).join(" ");
  }).join("");
  const attr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/\n/g, "&#10;");
  const rich = (html) => ` data-rich-tip="${attr(wrap(html))}"`;
  const setRich = (el, html) => { el.dataset.richTip = wrap(html); el.removeAttribute("title"); };
  const content = (...values) => {
    const value = values.find((entry) => typeof entry === "string" && entry.trim());
    return value ? value.trim() : "";
  };
  // A reviewed summary takes precedence. The stored formulation is the fallback while summaries are being collected.
  function statementOf(record, local, render) {
    return contentOf(record, local, render, { preferShort: true }) || "Statement unavailable";
  }
  function contentOf(record, local, render, { preferShort = false } = {}) {
    const short = preferShort && content(record && record.short);
    if (short) return render(short);
    const text = content(record && record.text, local, record && record.description, record && record.goal);
    const formulaField = record && record.formula;
    const formulas = Array.isArray(formulaField) ? formulaField : [formulaField];
    const formula = formulas.filter((value) => content(value)).map((value) => {
      const html = window.katex ? window.katex.renderToString(value, { throwOnError: false }) : render(value);
      return `<div class="tip-formula">${html}</div>`;
    }).join("");
    return (text ? render(text) : "") + formula;
  }
  const mathBox = (html, cls = "") => html ? `<div class="math-content${cls ? " " + cls : ""}">${html}</div>` : "";
  const mathText = (text, render, heading = "") => {
    const value = content(text);
    if (!value) return "";
    const body = window.IDEA_TEX ? window.IDEA_TEX.html(value) : render(value);
    return mathBox(heading ? `<strong>${attr(heading)}</strong><div>${body}</div>` : body);
  };
  // The caller renders the name and the formulation with the entity's usual text renderer.
  const typeLine = (type) => `<div class="tip-grau">${type}</div>`;
  // The lines of the persons with the year under the name, the same lines as on the info card (PERSON_ROLES.creditLines;
  // todo B869, user, 2 December 2026: "dieselbe Unterzeile zu Autor und Jahr wie auf Infokarte (ersetzt Entitättyp)").
  // type: "theorem", "concept", "method" or "theory"; "" when the record or the register is missing.
  function creditsHtml(record, type) {
    const PR = window.PERSON_ROLES;
    if (!PR || !record || !type) return "";
    const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
    return PR.creditLines(record, type, { format: window.DATING ? window.DATING.format : undefined })
      .map((c) => typeLine(esc(c.label) + (c.text ? " " + esc(c.text) : ""))).join("");
  }
  // A long list on the second level (todo B871; user, 2 December 2026: "+n more Lösung ist gut"): the first n entries, the
  // others hidden behind the line "+k more"; a click on it shows them. items: the markup of the entries, each one element.
  function more(items, n = 5) {
    if (items.length <= n + 1) return items.join("");
    const hide = (h) => String(h).replace(/^\s*<([a-zA-Z0-9-]+)/, "<$1 hidden data-mehr-rest");
    const tag = (/^\s*<([a-zA-Z0-9-]+)/.exec(items[0]) || [])[1] === "li" ? "li" : "div";
    return items.slice(0, n).join("") + items.slice(n).map(hide).join("") +
      `<${tag} class="mehr-zeile"><a href="#" class="mehr-link" data-mehr>+${items.length - n} more</a></${tag}>`;
  }
  if (typeof document !== "undefined" && document.addEventListener) document.addEventListener("click", (ev) => {
    const a = ev.target && ev.target.closest && ev.target.closest("[data-mehr]");
    if (!a) return;
    ev.preventDefault(); ev.stopPropagation();
    const row = a.parentElement, list = row && row.parentElement;
    if (list) list.querySelectorAll(":scope > [data-mehr-rest]").forEach((x) => { x.hidden = false; });
    if (row) row.remove();
  }, true);
  const entity = (name, body, { credits = "", sign = "", description = "", note = "" } = {}) =>
    `<div class="tip-zeile"><span>${sign ? sign + " " : ""}<b>${name}</b></span></div>` +
    credits +
    mathBox(body + (description ? `<div>${description}</div>` : ""), "tip-satz") +
    (note ? `<div class="tip-grau">${note}</div>` : "");

  function mapEdge(kind, from, to) {
    const build = window.AREA_GRAPH_BUILD;
    const k = build && build.KINDS.find((entry) => entry.key === kind || entry.inside === kind);
    if (!k || !k.verb || !from || !to) return "";
    const ends = [from, to].map((name) => `<b>${attr(plain(name))}</b>`);
    const verb = kind === "theory" ? k.verb : "is " + (/^in /.test(k.verb) ? "used " : "") + k.verb;
    return mathBox(`${ends[0]} ${verb} ${ends[1]}.`, "tip-satz");
  }
  function wireEdge(path, html, api) {
    if (!html) return;
    path.dataset.edgeDescription = "";
    path.addEventListener("mouseenter", (event) => {
      const text = typeof html === "function" ? html() : html;
      api.tip.innerHTML = text;
      api.tip.hidden = !text;
      api.moveTip(event);
    });
    path.addEventListener("mousemove", api.moveTip);
    path.addEventListener("mouseleave", () => { api.tip.hidden = true; });
  }

  // ---- the one tooltip element of the page
  let made = null;
  function create() {
    if (made) return made;
    const tip = document.createElement("div");
    tip.className = "knoten-tip mehrzeilig";
    tip.hidden = true;
    document.body.appendChild(tip);
    // the tooltip stays inside the window: left of or above the mouse where it would run out (7 November 2026). A hidden
    // tooltip is not moved; its size is read only after a change of its content or class and kept until the next one (todo
    // B1061: until then every move of the mouse read it and laid out the page). The callers show it before they move it.
    let size = null;
    const moveTip = (ev) => {
      if (tip.hidden) return;
      if (watch && watch.takeRecords().length) { fixTip(); size = null; }
      if (!size || !size.w) size = { w: tip.offsetWidth || 0, h: tip.offsetHeight || 0 };
      const { w, h } = size;
      const contentElement = tip.firstElementChild, target = ev.target;
      const button = contentElement && contentElement.classList.contains("edge-tip") && target && target.closest && target.closest("[data-edge-tip]");
      if (button) {
        const r = button.getBoundingClientRect();
        tip.style.left = Math.max(4, Math.min(r.left, innerWidth - w - 4)) + "px";
        tip.style.top = (r.bottom + h + 8 <= innerHeight ? r.bottom + 4 : Math.max(4, r.top - h - 4)) + "px";
        return;
      }
      const x = ev.clientX + 14 + w > innerWidth - 4 ? Math.max(4, ev.clientX - 14 - w) : ev.clientX + 14;
      const y = ev.clientY + 14 + h > innerHeight - 4 ? Math.max(4, ev.clientY - 14 - h) : ev.clientY + 14;
      tip.style.left = x + "px"; tip.style.top = y + "px";
    };
    // The tooltip of an area (its region and its point) appears after TIP_DELAY ms of rest, not at once (user, 16 November
    // 2026: "Das war schon besser: Tooltip für Gebiete erst mit Verzögerung, oder?"); nodes keep their tooltip at once.
    let timer = 0, last = null;
    const tipSoon = (html, ev) => { clearTimeout(timer); last = ev; timer = setTimeout(() => { timer = 0; tip.innerHTML = typeof html === "function" ? html() : html; tip.hidden = false; moveTip(last); }, TIP_DELAY); };
    const tipMove = (ev) => { last = ev; if (!tip.hidden) moveTip(ev); };
    const tipOff = () => { clearTimeout(timer); timer = 0; tip.hidden = true; };
    made = { tip, moveTip, tipSoon, tipMove, tipOff };
    // every content of the tooltip wrapped when it is set (todo B522): the code writes tip.innerHTML or tip.textContent at many
    // places (nodes, analogies, bands, the legend, the card, the proof tree); one observer of the element wraps them all. A
    // wrapped content is wrapped again unchanged, so the observer's own change ends there.
    // The same observer marks the size as unknown (moveTip reads it again); it takes the records of a change made just
    // before moveTip itself.
    function fixTip() { size = null; const h = tip.innerHTML, w = wrapHtml(h); if (w !== h) tip.innerHTML = w; }
    const watch = typeof MutationObserver === "function" ? new MutationObserver(fixTip) : null;
    if (watch) watch.observe(tip, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["class"] });
    // the rich tooltips (data-rich-tip): shown like the tooltip of an area, hidden on leaving and on a press of the mouse
    let over = null;
    const leave = () => { if (over) { over = null; tipOff(); } };
    document.addEventListener("mouseover", (ev) => {
      const e = ev.target && ev.target.closest ? ev.target.closest("[data-rich-tip]") : null;
      if (e === over) return;
      leave();
      if (e) { over = e; tipSoon(() => e.dataset.richTip || "", ev); }
    });
    document.addEventListener("mousemove", (ev) => { if (over) tipMove(ev); });
    document.addEventListener("mouseout", (ev) => { if (over && !(ev.relatedTarget && over.contains(ev.relatedTarget))) leave(); });
    document.addEventListener("pointerdown", () => { if (over) tipOff(); }, true);
    return made;
  }

  // ---- every title wrapped when it is set
  const fix = (e) => { const t = e.getAttribute("title"); if (t && t.length > MAX_LINE) { const w = wrap(t); if (w !== t) e.setAttribute("title", w); } };
  // the <title> of an svg element as well (todo B522): its text, set after the element is in the document or with it
  const isSvgTitle = (e) => !!e && e.nodeType === 1 && e.localName === "title" && e.namespaceURI === "http://www.w3.org/2000/svg";
  const fixSvg = (e) => { const t = e.textContent; if (t && t.length > MAX_LINE) { const w = wrap(t); if (w !== t) e.textContent = w; } };
  const fixAll = (root) => {
    if (root.nodeType !== 1) return;
    if (root.hasAttribute("title")) fix(root);
    if (isSvgTitle(root)) fixSvg(root);
    root.querySelectorAll("[title], title").forEach((e) => { if (isSvgTitle(e)) fixSvg(e); else fix(e); });
  };
  if (typeof MutationObserver === "function" && typeof document !== "undefined") {
    new MutationObserver((records) => records.forEach((r) => {
      if (r.type === "attributes") fix(r.target);
      else { r.addedNodes.forEach(fixAll); const p = r.target.nodeType === 1 ? r.target : r.target.parentNode; if (isSvgTitle(p)) fixSvg(p); }
    }))
      .observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["title"] });
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => fixAll(document.documentElement)); else fixAll(document.documentElement);
  }

  window.AREA_TIP = { MAX_LINE, TIP_DELAY, wrap, wrapHtml, plain, rich, setRich, contentOf, statementOf, mathBox, mathText, typeLine, creditsHtml, more, entity, mapEdge, wireEdge, create };
})();
