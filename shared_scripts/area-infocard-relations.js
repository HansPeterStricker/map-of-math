// The relations and analogies in the card of graphs/areas.html (todo B377.7; plan reports/B377 2026-11-16 Relationen umsetzen/
// plan.md, task 8; plan reports/B178 2026-11-11 Analogien/plan-2.md, task 7; graphs/DATENMODELL.md 2.8). No state and no DOM: the
// card (area-infocard.js) calls these functions while it builds its HTML.
//   window.AREA_INFOCARD_RELATIONS.create({ section, nodeEntry, esc, fold }) with the helpers of the card:
//     section(title, body, open, cls, id), nodeEntry(key) (symbol and link of a node), esc(text), fold(key, cls, summary, body)
//   returns
//     sections(key, o)         one folded section per kind of RELATION_KINDS with page: true (todo B505, which ends the rule
//                              of B487 P2 that the card shows only the analogies) and per side, after the sections
//                              "Used in …" of the card: the heading out (the node is from, or an undirected kind) or in (the
//                              node is to) of the table with the number ("Special cases (3)"), without the number when o.counts is
//                              false (the card of a statement, todo B607.5; the cards of concepts and theories keep it, O8);
//                              per partner its link and, folded,
//                              the text; at an equivalence the line "over <theory>" and "by <statement>", at a well-definedness
//                              the role, at a pair of a dictionary the line "Part of: <name>" (a link to the card of the
//                              dictionary), the link "Open" to its card only at an analogy with a dictionary between two
//                              theories and at a pair of two theories (todo B486, P11; todo B566: the other pairs stand only in
//                              the cards of their nodes)
//     refutedLine(key)         the line of a refuted conjecture under "Proof", else "" (decision T8; open ones without, todo B1217)
//     subareaSections(isMine, subLink)  the section "Analogies with other subareas (n)" of the card of a subarea: isMine(folder,
//                              cls) whether a subarea of the data ("<prefix>|<Subarea>") is this subarea, subLink(folder, cls)
//                              its link; per analogy its name (a link to its card, which shows the pairs; todo B486), the
//                              number of pairs, the two subareas and its text
// Data only through AREA_DATA (relationIndex, conjectureState, analogyIndex); the kinds from RELATION_KINDS.
// Loaded before area-infocard.js (list extra of tests/make-overview.js); in Node through require (tests/test-infocard-relations.js).
(function () {
  "use strict";
  const ROLE = { existence: "existence", uniqueness: "uniqueness", independence: "independence of choices" };
  function create(h) {
    const { section, nodeEntry, esc } = h;
    const root = typeof window !== "undefined" ? window : globalThis;
    const D = () => root.AREA_DATA.get(), RK = () => root.RELATION_KINDS || {};
    const analogyName = (k) => { const A = D().analogyIndex().byKey.get(k); return A ? A.name : k; };
    // the link to the card of an analogy (todo B486, P11): a dictionary by its key, a single pair by "<a>~<b>"
    const anaLink = (k, text) => `<a href="#" data-kind="analogy" data-key="${esc(k)}">${text}</a>`;
    // the key of the card of an analogy entry: the dictionary an analogy between two theories carries, else the pair
    const anaKey = (r) => { const AI = D().analogyIndex(), pk = AI.pairKey(r.a, r.b); if (!Array.isArray(r.pairs)) return pk; const k = (AI.ofTheory.get("y|" + r.a) || []).find((d) => AI.byKey.get(d).ends.some((E) => E.key === "y|" + r.b)); return k || pk; };
    // one entry: the partner, then the lines of the relation; no fold "Note" and, until todo B1326, no tooltip with the text of the
    // relation (todo B1327); node the key of the card
    function entry(x, key, i, node) {
      const r = x.rel || {}, lines = [];
      if (x.kind === "equivalence" && r.over) lines.push(`<div class="ik-zeile ik-leise">over ${nodeEntry("y|" + r.over)}</div>`);
      if (x.kind === "equivalence" && r.by) lines.push(`<div class="ik-zeile ik-leise">by ${nodeEntry("t|" + r.by)}</div>`);
      if (x.kind === "well-defined" && r.role) lines.push(`<div class="ik-zeile ik-leise">${esc(ROLE[r.role] || r.role)}</div>`);
      if (r.analogy) lines.push(`<div class="ik-zeile ik-leise">Part of: ${anaLink(r.analogy, esc(analogyName(r.analogy)))}</div>`);
      if (x.kind === "analogy" && r.a && r.b && !r.analogy && (Array.isArray(r.pairs) || D().analogyShown(node, x.partner))) lines.push(`<div class="ik-zeile ik-leise">${anaLink(anaKey(r), "Open")}</div>`);
      // the text of the relation is not shown as a second tooltip over the tooltip of the partner (todo B1327; user, 15 December
      // 2026: "zwei konkurrierende Tooltips sind unerwünscht. Bis dahin das zweite (erklärende) nicht anzeigen"; concept B1326)
      return `<div class="ik-eintrag">${nodeEntry(x.partner)}${lines.join("")}</div>`;
    }
    function sections(key, o) {
      const counts = !(o && o.counts === false);
      const all = D().relationIndex().of(key), K = RK();
      let html = "";
      Object.keys(K).filter((k) => K[k].page).forEach((k) => {
        [["from", K[k].out], ["to", K[k].in], [null, K[k].out]].forEach(([side, title]) => {
          if (!title || (side === null) === !!K[k].directed) return;
          const xs = all.filter((x) => x.kind === k && x.side === side);
          if (!xs.length) return;
          // the singular for one entry (todo B1317, S574), as the other headings of the card
          const t1 = xs.length === 1 ? ({ "Special cases": "Special case", Analogies: "Analogy" })[title] || title : title;
          html += section(counts ? `${esc(t1)} (${xs.length})` : esc(t1), `<div class="ik-liste ik-beziehungen">${xs.map((x, i) => entry(x, side || "u", i, key)).join("")}</div>`, false, "ik-folgen", "rel-" + k + "-" + (side || "u"));
        });
      });
      return html;
    }
    function refutedLine(key) {
      if (D().conjectureState(key) !== "refuted") return "";
      return `<p class="ik-zeile"><b>Refuted:</b> a statement gives a counterexample or proves the negation (see “Refuted by”); the conjecture stays a conjecture.</p>`;
    }
    function subareaSections(isMine, subLink) {
      const AI = D().analogyIndex(), keys = [...AI.byKey.values()].filter((A) => A.ends.some((E) => E.type === "subarea" && isMine(E.folder, E.cls))).map((A) => A.key);
      if (!keys.length) return "";
      const body = keys.map((k) => {
        // the pairs stand in the card of the dictionary (todo B486, P11)
        const A = AI.byKey.get(k), between = A.ends.map((E) => subLink(E.folder, E.cls)).join(" and ");
        return `<div class="ik-analogie"><div class="ik-zeile"><b>${anaLink(k, esc(A.name))}</b></div><div class="ik-zeile ik-leise">Dictionary, ${A.pairs.length} pairs</div>` + (between ? `<div class="ik-zeile ik-leise">Between ${between}</div>` : "") +
          (A.text ? `<p>${A.text}</p>` : "") + `</div>`;
      }).join("");
      return section(`Analogies with other subareas (${keys.length})`, body, true, "", "analogies-sub");
    }
    return { sections, refutedLine, subareaSections };
  }
  const API = { create, ROLE };
  if (typeof window !== "undefined") window.AREA_INFOCARD_RELATIONS = API;
  if (typeof module !== "undefined") module.exports = API;
})();
