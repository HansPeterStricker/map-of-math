// The extra information of an entity of the page areas.html (todo B1159; user, 11 December 2026: "Im Tooltip aller Entitäten
// anzeigen, welche Extra-Informationen für sie vorliegen", answers 1 b and 2 a): proof graph, Lean (stated or proven), original
// paper (a link, or readable here), video, encyclopedia. One place for the rules, used by the facets of the panel "Filters"
// (area-model.js: "Original paper", "Original paper readable here", "Stated in", "Proven in", "Video", "Encyclopedia") and by the
// grey line at the end of the tooltip of every entity (area-nodes.js), so that both always name the same facts.
//   api (window.AREA_EXTRAS):
//     hasOriginalPaper(e)      a proof of the statement e names its original paper (the rule of tests/collection-rules.js)
//     formalOf(key, e, type)   { statedIn, provenIn }: Sets of the libraries with "any" and "lean" when one of them counts
//                              (todo B1162); a formalization of only a special case or a part does not count; null where
//                              the type has none (provenIn only for statements, statedIn for statements and concepts)
//     sitesOf(key)             the reference works with a page of the node of its own (wikipedia and the pages of
//                              collections-data.js; todo B759.2.1)
//     videosOf(key)            the sources of the links of the node in expositions.js
//     lineHtml(key, e, type)   the grey line of the tooltip, "" when the entity has none of them
// Loaded after formal-ai.js, collections-data.js, expositions.js and area-data.js, before area-model.js and area-nodes.js.
(function () {
  "use strict";
  const hasOriginalPaper = (e) => (e.proofs || []).some((p) => p.hasOriginalPaper || (Array.isArray(p.originalPaper) ? p.originalPaper.length > 0 : !!p.originalPaper));
  function formalOf(key, e, type) {
    const DATA = window.AREA_DATA.get();
    const FE = (e.formal || []).filter((x) => x && typeof x === "object" && (x.match === undefined || x.match === "same" || x.match === "general"));
    const libs = (E, leanExtra) => { const S = new Set(E.map((x) => x.library)); if (E.length || leanExtra) S.add("any"); if (E.some((x) => x.system === "lean") || leanExtra) S.add("lean"); return S; };
    const C = type === "theorem" ? DATA.hasReconstruction(key, "C") : false;
    const statedIn = type === "theorem" || type === "concept" ? libs(FE, C) : null;
    let provenIn = null;
    if (type === "theorem") {
      provenIn = libs(FE.filter((x) => window.FORMAL_AI.effectiveLevel(x) === "complete"), C);
      const s = window.FORMAL_AI.summary(e);
      if (s.lean === "complete" || s.other === "complete" || C) provenIn.add("any");
    }
    return { statedIn, provenIn, systems: FE };
  }
  function sitesOf(key) {
    const CD = window.COLLECTION_DATA || {};
    const S = new Set(Object.keys(CD.pages || {}).filter((id) => CD.pages[id][key]));
    if (CD.wikipedia && CD.wikipedia[key]) S.add("wikipedia");
    return S;
  }
  const videosOf = (key) => new Set(((window.EXPOSITIONS && window.EXPOSITIONS.items[key]) || []).map((x) => x.source));

  // the small signs of the line (sketch skizzen/2026-12-11 1300 tooltip-extras.html, variant B), 11 px, in the colour of the text;
  // only outlined signs, none filled (todo B1173; user, 12 December 2026: "nur weisse Symbole, keine invertierten")
  const svg = (inner) => `<svg class="tip-extra-zeichen" width="11" height="11" viewBox="0 0 12 12" aria-hidden="true">${inner}</svg>`;
  const SIGN = {
    leanStated: svg('<rect x="1.2" y="1.2" width="9.6" height="9.6" rx="2" fill="none" stroke="currentColor" stroke-width="1.2"/><text x="6" y="9" text-anchor="middle" font-size="8" font-family="system-ui" font-weight="700" fill="currentColor">L</text>'),
    paper: svg('<path d="M2.5 1h5l2.5 2.5V11h-7.5z" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M4 5.5h4M4 7.5h4M4 9.2h2.5" stroke="currentColor" stroke-width=".9"/>'),
    video: svg('<rect x="0.8" y="2" width="10.4" height="8" rx="2" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M5 4.4v3.2L7.8 6z" fill="currentColor"/>'),
    encyc: svg('<path d="M6 3c-1.5-1-3-1.2-4.8-1v7.6c1.8-.2 3.3 0 4.8 1 1.5-1 3-1.2 4.8-1V2C9 1.8 7.5 2 6 3zM6 3v7.6" fill="none" stroke="currentColor" stroke-width="1.1"/>'),
  };
  const systemName = (k) => { const s = window.FORMAL_AI.SYSTEMS.find((x) => x.key === k); return s ? s.name : k; };
  // the line: proof graph (the graph sign of the card, todo B1133), formalization (Lean first, else the first system),
  // original paper, video, encyclopedia; each only when the entity has it. What lies outside the page (a library of a proof
  // assistant, the original paper unless it can be read here, a video, an encyclopedia) ends with the sign of an external link
  // (todo B1173; user, 12 December 2026: "Sachen, die extern sind durch -> markieren, wenn Original proof embeddable: ohne")
  function lineHtml(key, e, type) {
    if (!e || !key) return "";
    const ext = (window.AREA_INFOCARD_REFS && window.AREA_INFOCARD_REFS.EXTERNAL_SIGN) || "↗";
    const items = [];
    if (type === "theorem") {
      const sign = window.AREA_INFOCARD_PROOF ? window.AREA_INFOCARD_PROOF.statementSign(key) : "";
      if (sign) items.push(sign + " Proof graph");
    }
    if (type === "theorem" || type === "concept") {
      const F = formalOf(key, e, type);
      const other = (complete) => { const x = F.systems.find((s) => s.system !== "lean" && (!complete || window.FORMAL_AI.effectiveLevel(s) === "complete")); return x ? systemName(x.system) : ""; };
      if (F.provenIn && F.provenIn.has("lean")) items.push(SIGN.leanStated + " Proven in Lean" + ext);
      else if (F.provenIn && F.provenIn.has("any")) items.push(SIGN.leanStated + " Proven in " + (other(true) || "a proof assistant") + ext);
      else if (F.statedIn.has("lean")) items.push(SIGN.leanStated + " Stated in Lean" + ext);
      else if (F.statedIn.has("any")) items.push(SIGN.leanStated + " Stated in " + (other(false) || "a proof assistant") + ext);
    }
    if (type === "theorem" && hasOriginalPaper(e)) items.push(e.originalReadable ? SIGN.paper + " Original paper, readable here" : SIGN.paper + " Original paper" + ext);
    if (videosOf(key).size) items.push(SIGN.video + " Video" + ext);
    if (sitesOf(key).size) items.push(SIGN.encyc + " Encyclopedia" + ext);
    return items.length ? `<div class="tip-grau tip-extras">${items.join(" · ")}</div>` : "";
  }
  window.AREA_EXTRAS = { hasOriginalPaper, formalOf, sitesOf, videosOf, lineHtml };
})();
