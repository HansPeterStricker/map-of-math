// The card of an analogy on the page areas.html (todo B486; plan reports/B486 2026-11-17 Woerterbuecher/plan.md, P9, P10; user,
// 17 November 2026, answers 3a and 4a: "Es erscheint eine Info-Karte der Analogie, die sie kurz erklärt und dann ihr Wörterbuch
// anzeigt (2 Spalten)"). No state and no DOM: the card (area-infocard.js) calls these functions while it builds its HTML.
// The layout of the other cards (todo B493; user, 17 November 2026: "Keine zuklappbaren Zwischenüberschriften ► Between
// ► Description ► Dictionary ► References. References im einheitlichen Format als Liste"): the folded sections of the card
// (section) and the list of references of the proofs (refsHtml), author and year as the grey lines under the head (credits).
//   window.AREA_INFOCARD_ANALOGY.create({ section, refsHtml, credits, nodeEntry, symbol, nameOf, subLink, esc, richHtml }) with
//     the helpers of the card: section(title, body, open, cls, id) a folded section, refsHtml(refs) the list of references,
//     credits(x) the lines "By <who> (<year>)" of x.who and x.year, nodeEntry(key) symbol and link of a node, symbol(key) its
//     symbol, nameOf(key) its name, subLink(folder, cls) the link of the subarea of a class of the data, esc(text),
//     richHtml(name) (names with <sub>, <sup>)
//   returns
//     title(key)        the name of a dictionary, "<name a> ↔ <name b>" of a single pair; "" for an unknown key
//     line(key)         the grey line under the title: "Analogy between two subareas", "… two theories", "Analogy"
//     card(key, pair)   the body: the credits, then the sections "Between" (the two ends, links), "Description" (the text, when
//                       given), for a dictionary "Dictionary" with the table table.ik-woerterbuch of two columns (head: the two
//                       ends; per pair a row tr[data-pair] with symbol and name of both nodes as plain text, the text of the
//                       pair in data-tip; the row of pair has the class gewaehlt; the left column belongs to the first end, a
//                       pair the other way round in the data is turned), for a pair of a dictionary "Part of" (link to the
//                       card of the dictionary), and "References" (folded) when the data have them
// Data only through AREA_DATA (analogyIndex, analogyPair, lookupAny).
// Loaded before area-infocard.js (list extra of tests/make-overview.js); in Node through require (tests/test-infocard-analogy.js).
(function () {
  "use strict";
  function create(h) {
    const { section, refsHtml, credits, nodeEntry, symbol, nameOf, subLink, subName, esc, richHtml } = h;
    const root = typeof window !== "undefined" ? window : globalThis;
    const D = () => root.AREA_DATA.get();
    const anaLink = (key, text) => `<a href="#" data-kind="analogy" data-key="${esc(key)}">${text}</a>`;
    const endLink = (E) => (E.type === "subarea" ? subLink(E.folder, E.cls) : nodeEntry(E.key));
    const endName = (E) => richHtml(E.type === "subarea" ? subName(E.folder, E.cls) : nameOf(E.key));
    // the folder of a node of the page and of an end of a dictionary
    const folderOfKey = (k) => { const L = D().lookupAny(k); return L && L.a ? L.a.folder : null; };
    const folderOfEnd = (E) => (E.type === "subarea" ? E.folder : folderOfKey(E.key));
    function title(key) {
      const A = D().analogyIndex().byKey.get(key);
      if (A) return richHtml(A.name);
      const P = D().analogyPair(key);
      return P ? `${richHtml(nameOf(P.a))} ↔ ${richHtml(nameOf(P.b))}` : "";
    }
    function line(key) {
      const A = D().analogyIndex().byKey.get(key);
      return A ? (A.between === "theories" ? "Analogy between two theories" : "Analogy between two subareas") : "Analogy";
    }
    const list = (xs) => `<div class="ik-liste">${xs.map((x) => `<div class="ik-eintrag">${x}</div>`).join("")}</div>`;
    const between = (a, b) => section("Between", list([a, b]), true, "", "between");
    const description = (x) => {
      const body = root.AREA_TIP.mathText(x.text, richHtml);
      return body ? section("Description", body, true, "", "description") : "";
    };
    const references = (x) => (x.refs && x.refs.length ? section("References", refsHtml(x.refs), false, "", "references") : "");
    const cell = (k) => `<td>${symbol(k)}<span class="ik-wb-name">${richHtml(nameOf(k))}</span></td>`;
    function card(key, pair) {
      const A = D().analogyIndex().byKey.get(key);
      if (A) {
        const left = folderOfEnd(A.ends[0]);
        const rows = A.pairs.map((p) => {
          const turn = folderOfKey(p.a) !== left && folderOfKey(p.b) === left, [x, y] = turn ? [p.b, p.a] : [p.a, p.b];
          return `<tr data-pair="${esc(p.pkey)}"${p.pkey === pair ? ` class="gewaehlt"` : ""} data-tip="${esc(p.text || "")}">${cell(x)}${cell(y)}</tr>`;
        }).join("");
        const heads = A.ends.map((E) => `<th>${endName(E)}</th>`).join("");
        const table = `<table class="ik-woerterbuch"><thead><tr>${heads}</tr></thead><tbody>${rows}</tbody></table>`;
        const selected = pair && A.pairs.find((p) => p.pkey === pair);
        const explanation = selected && root.AREA_TIP.mathText(selected.text, richHtml);
        return credits(A) + between(endLink(A.ends[0]), endLink(A.ends[1])) + description(A) +
          section("Dictionary", table, true, "", "dictionary") +
          (explanation ? section("Analogy", explanation, true, "", "pair-description") : "") + references(A);
      }
      const P = D().analogyPair(key);
      if (!P) return "";
      const dict = P.dictionary ? D().analogyIndex().byKey.get(P.dictionary) : null;
      return credits(P) + between(nodeEntry(P.a), nodeEntry(P.b)) + description(P) +
        (dict ? section("Part of", list([anaLink(dict.key, richHtml(dict.name))]), true, "", "part-of") : "") + references(P);
    }
    return { title, line, card };
  }
  const API = { create };
  if (typeof window !== "undefined") window.AREA_INFOCARD_ANALOGY = API;
  if (typeof module !== "undefined") module.exports = API;
})();
