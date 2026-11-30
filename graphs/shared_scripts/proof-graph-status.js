// The status box of a proof graph (todo B647.4; plan reports/B647 2026-11-23 Statusbox/plan.md, E1 to E5; sketch
// skizzen/B647 2026-11-23 1230 Statusbox.html): the level a reconstruction has reached, its colour, the headline (the origin)
// and one line on the state of the check (todo B692.1), and the details, computed from the data alone (statusOf), and the one
// drawer of the box and of the mark (boxHtml, shortBoxHtml, noneBoxHtml, markHtml) for the proof window, the info card and the
// comparison window (R3).
//
// Levels (E1): old (A′, grey), A (red), Bold (B′), B, Bunclear, Bfix, Bredo, Bok (all yellow), H (green), BP (blue: the
// reconstruction BP, generated mechanically from a Lean blueprint without a language model; todo B653.4, user's decision 2 of
// 23 November 2026: "Statusbox mit eigener Stufe Derived from a Lean blueprint"; a review by a human still gives H). The entries of
// `reviews` of a reconstruction B decide before any verdict of a check file (E2): kind "human" gives H, kind "ai" gives Bok.
// Without a review the verdict of the second model in PROOF_CHECKS.checks decides: "unclear" Bunclear, "corrections" Bfix, or
// Bredo when the corrections are worked in and not checked again; else B. Reconstruction C has no status (no graph).
//
// Classic script (window.PROOF_GRAPH_STATUS), no DOM, no dependencies; in Node also module.exports.
(function () {
  "use strict";
  // Todo B692.1 (user, 24 November 2026: "‚Derived from reference by AI‘ Unterzeile … ‚Confirmed against reference by another
  // AI‘ oder ggf. ‚.. by two other AIs‘"): head = the origin, the same for every level of one origin; sub = the state of the
  // check, one per level (statusOf may make it more precise: two other AIs, the name of the human, the steps formalized); only
  // where a check happened (todo B692.12; user, 24 November 2026, S245: "Unterzeile der Statusbox kann fehlen"): none at old, A,
  // B and an older reading without a check of its quotes.
  // "none" is the box of a proof without any reconstruction (noneBoxHtml; todo B692, addendum b).
  const REF = "Derived from a reference by AI";
  const LEVELS = {
    old: { colour: "grey", head: "From the former database", sub: "",
      tip: "The graph comes from the data entered before 18 November 2026; how it was derived is not recorded." },
    A: { colour: "red", head: "Derived from general knowledge by AI", sub: "",
      tip: "A large language model wrote this graph from what it knows, without reading a text, so no step is tied to a source." },
    Bold: { colour: "yellow", head: REF, sub: "",
      tip: "The graph was read from a text before the prompts of 18 November 2026; it counts as derived from a written proof until a new reading replaces it." },
    B: { colour: "yellow", head: REF, sub: "",
      tip: "A large language model read the text named in the details and wrote the graph from it; no second model has checked it yet." },
    Bunclear: { colour: "yellow", head: REF, sub: "Another AI could not decide whether it matches the reference",
      tip: "A second large language model compared the graph with the same text and could not decide whether it is right." },
    Bfix: { colour: "yellow", head: REF, sub: "Corrections requested by another AI",
      tip: "A second large language model compared the graph with the same text and found points to correct; they are not yet worked in." },
    Bredo: { colour: "yellow", head: REF, sub: "Corrections worked in, not yet checked again",
      tip: "A second large language model asked for corrections; they are worked in, but no second model has checked the corrected graph yet." },
    Bok: { colour: "yellow", head: REF, sub: "Confirmed against the reference by another AI",
      tip: "A second large language model compared every entry of the graph with the same text and confirmed it." },
    H: { colour: "green", head: REF, sub: "Approved by a human",
      tip: "A mathematician compared the graph with the text and approved it." },
    BP: { colour: "blue", head: "Translated from a Lean blueprint", sub: "",
      tip: "The graph was generated mechanically, without a language model, from the blueprint of a Lean project: a text written by people whose steps the proof assistant Lean checks as far as the marks of the nodes say." },
    none: { colour: "grey", head: "Proof idea and graph not yet derived by AI", sub: "",
      tip: "Neither an AI model nor a reader has derived the idea and the premises of this proof yet." },
  };
  // the state of the formalization of a blueprint item in words (PROOF_VARIANTS.LEAN_STATES)
  const LEAN_WORDS = { mathlib: "In Mathlib", complete: "Proof formalized with all its steps", proved: "Proof formalized", defined: "Definition formalized",
    stated: "Statement formalized, proof not yet", ready: "Ready to be formalized", "not-ready": "Not yet ready to be formalized" };
  const FORMALIZED = ["mathlib", "complete", "proved"];
  const list = (v) => (Array.isArray(v) ? v : []);
  const isObj = (o) => o !== null && typeof o === "object" && !Array.isArray(o);
  const text = (s) => typeof s === "string" && s.trim() !== "";
  const cap = (s) => { s = String(s == null ? "" : s); return s.charAt(0).toUpperCase() + s.slice(1); };
  const lastOf = (reviews, kind) => list(reviews).filter((r) => isObj(r) && r.kind === kind).slice(-1)[0] || null;

  // the open points of a check (E4): entries with a verdict other than "ok", the entries of `missing`, then the fields
  const FIELDS = [["statement", "Statement", "ok"], ["idea", "Idea", "ok"], ["other", "Methods and constructions", "ok"], ["sameProof", "Same proof", "agree"]];
  function openPoints(check) {
    const names = [], points = [];
    for (const e of list(check && check.entries)) {
      if (!isObj(e) || e.verdict === "ok" || !text(e.name)) continue;
      if (!names.includes(e.name)) names.push(e.name);
      points.push({ text: cap(e.name), sub: text(e.note) ? cap(e.note) : "" });
    }
    for (const m of list(check && check.missing)) {
      if (!isObj(m) || !text(m.name)) continue;
      if (!names.includes(m.name)) names.push(m.name);
      points.push({ text: cap(m.name), sub: "Missing" + (text(m.note) ? ": " + m.note : "") });
    }
    const fields = [];
    for (const [k, label, good] of FIELDS) {
      if (!check || !text(check[k]) || check[k] === good) continue;
      fields.push(label);
      const note = check[k + "Note"];
      points.push({ text: label, sub: text(note) ? cap(note) : "" });
    }
    return { names, fields, points };
  }
  function verdictText(check) {
    if (!check || !text(check.verdict)) return "";
    if (check.verdict === "confirmed") return "Confirmed";
    if (check.verdict === "unclear") return "Unclear";
    if (check.verdict === "corrections") {
      if (check.corrected && check.rechecked) return "Corrections, worked in and checked again";
      if (check.corrected) return "Corrections, worked in, not checked again";
      return "Corrections, not yet worked in";
    }
    return cap(check.verdict);
  }
  const promptRow = (run) => {
    const p = list(run && run.prompts);
    if (!p.length) return { label: "Prompt", text: "Not recorded" };
    return { label: "Prompt", text: "", links: p.map((x) => (text(x.path) ? { label: x.label, href: x.path } : { label: x.label })) };
  };

  // the level of a reconstruction B (E2)
  function levelB(variant, check) {
    if (lastOf(variant && variant.reviews, "human")) return "H";
    if (lastOf(variant && variant.reviews, "ai")) return "Bok";
    const v = check && check.verdict;
    if (v === "unclear") return "Bunclear";
    if (v === "corrections") return check.corrected && !check.rechecked ? "Bredo" : "Bfix";
    return "B";
  }

  // o = { item, proof, check, run, cite, lean?, blueprint? }: item an entry of PROOF_VARIANTS.cardItems, proof the proof of the data,
  // check the entry of PROOF_CHECKS.checks or null, run the entry of PROOF_CHECKS.runs or null, cite the text read in short form or
  // "", lean the entry of PROOF_CHECKS.lean or null, blueprint the project of LEAN_BLUEPRINTS whose work the reconstruction BP
  // reads, or null. Returns { level, colour, head, sub, tip, details, compare } or null: head the origin, sub the state of the
  // check in one line (todo B692.1).
  function statusOf(o) {
    const item = o && o.item;
    if (!isObj(item) || !text(item.key) || !["A", "B", "Bp", "Ap", "BP"].includes(item.key)) return null;
    const run = isObj(o.run) ? o.run : null, models = (run && run.models) || {}, cite = text(o.cite) ? o.cite : "";
    const v = isObj(item.variant) ? item.variant : {}, origin = isObj(v.origin) ? v.origin : {};
    const date = text(origin.date) ? origin.date : run && text(run.date) ? run.date : "Not recorded";
    let level, sub = null, details = [];
    if (item.key === "Ap") {
      level = "old";
      details = [{ label: "Derived by", text: "Not recorded" }, { label: "Checked by", text: "None" }, { label: "Approved by", text: "None" },
        { label: "Date", text: "Before 2026-11-18" }, { label: "Prompt", text: "None" }, { label: "Text read", text: "None" }];
    } else if (item.key === "A") {
      level = "A";
      details = [{ label: "Derived by", text: models.derive || "Not recorded" }];
      if (models.link) details.push({ label: "Linked to the nodes by", text: models.link });
      details.push({ label: "Checked by", text: "None" }, { label: "Approved by", text: "None" }, { label: "Date", text: date }, promptRow(run),
        { label: "Text read", text: "None" });
    } else if (item.key === "BP" && !lastOf(v.reviews, "human")) {
      // generated mechanically from a Lean blueprint (todo B653.4; user, 23 November 2026: "Der Baum wird mechanisch aus Blueprint
      // erzeugt. Die Referenz darf das BP-Latex-Dokument sein")
      level = "BP";
      const steps = [v].concat(list(v.intermediate)).filter(isObj), done = steps.filter((x) => FORMALIZED.includes(x.leanState)).length;
      const bp = isObj(o.blueprint) ? o.blueprint : null, src = isObj(v.source) ? v.source : {};
      sub = `Lean has formalized ${done} of ${steps.length} steps of this graph`;
      details = [{ label: "Generated by", text: "The import tool of the project, no language model", sub: "Tool " + (text(origin.prompt) ? origin.prompt : "blueprint-import") }];
      if (bp) details.push({ label: "Blueprint", text: bp.name, links: [{ label: "web page", href: bp.url }] }); // one link: the web page links to the dependency graph (S233)
      details.push(Object.assign({ label: "Text read", text: cite || (text(src.work) ? src.work : "Not recorded") }, text(src.loc) ? { sub: cap(src.loc) } : {}));
      details.push(Object.assign({ label: "Target in Lean", text: LEAN_WORDS[v.leanState] || "Not recorded" }, list(v.leanDecls).length ? { sub: list(v.leanDecls).join(", ") } : {}));
      if (bp && isObj(bp.state)) details.push({ label: "Whole blueprint", text: `${bp.state.proofFormalized} of ${bp.state.nodes} items with a formalized proof`, sub: "Counted " + bp.state.counted });
      details.push({ label: "Approved by", text: "None" }, { label: "Date", text: date });
    } else if (item.key === "Bp") {
      level = "Bold";
      const ref = list(o.proof && o.proof.refs).find((r) => isObj(r) && r.access === "read" && r.coverage === "section" && (!item.work || r.work === item.work)) || {};
      const verified = isObj(ref.verified) && text(ref.verified.date) ? ref.verified.date : "";
      if (verified) sub = "Older reading, quotes checked by another AI";
      details = [{ label: "Read by", text: "Not recorded" },
        verified ? { label: "Checked by", text: "A second agent, model not recorded", sub: "Quotes and places checked, " + verified } : { label: "Checked by", text: "None" },
        { label: "Approved by", text: "None" }, { label: "Date", text: text(ref.accessed) ? ref.accessed : "Not recorded" },
        { label: "Prompt", text: "None, before the prompts of 18 November 2026" }];
      const at = text(ref.scope) ? ref.scope : text(ref.loc) ? ref.loc : "";
      details.push(Object.assign({ label: "Text read", text: cite || (text(item.work) ? item.work : "Not recorded") }, at ? { sub: cap(at) } : {}));
    } else {
      const check = isObj(o.check) ? o.check : null, ai = lastOf(v.reviews, "ai"), human = lastOf(v.reviews, "human");
      level = levelB(v, check);
      const open = openPoints(check);
      // two reviews by AIs of different models: "… by two other AIs"
      const aiModels = new Set(list(v.reviews).filter((r) => isObj(r) && r.kind === "ai").map((r, i) => (text(r.model) ? r.model : "#" + i)));
      if (level === "H") sub = (ai ? "Confirmed by another AI, approved by " : "Approved by ") + (text(human.by) ? human.by : "an expert");
      else if (level === "Bok" && aiModels.size >= 2) sub = "Confirmed against the reference by " + (aiModels.size === 2 ? "two" : aiModels.size) + " other AIs";
      else if (level === "B" && check && check.verdict === "confirmed") sub = "Confirmed by another AI, the review is not yet entered";
      details = [{ label: "Read by", text: models.derive || "Not recorded" }];
      const checker = ai && text(ai.model) ? ai.model : models.check || (check ? "Not recorded" : "None");
      const vt = verdictText(check), vsub = vt ? "Verdict: " + vt + (ai ? ", " + ai.date : "") : ai ? "Review entered, " + ai.date : "";
      details.push(Object.assign({ label: "Checked by", text: checker }, vsub ? { sub: vsub } : {}));
      // the open points only in the details (todo B647; user, 23 November 2026: "Open: Lemma kann in Details")
      if (level === "Bfix" || level === "Bunclear") open.points.forEach((p, i) => details.push(Object.assign({ label: i ? "" : "Open points", text: p.text }, p.sub ? { sub: p.sub } : {})));
      if (models.link) details.push({ label: "Linked to the nodes by", text: models.link });
      details.push(human ? { label: "Approved by", text: text(human.by) ? human.by : "An expert", sub: human.date } : { label: "Approved by", text: "None" });
      details.push({ label: "Date", text: date }, promptRow(run));
      const src = isObj(v.source) ? v.source : {};
      details.push(Object.assign({ label: "Text read", text: cite || (text(src.work) ? src.work : "Not recorded") }, text(src.loc) ? { sub: cap(src.loc) } : {}));
      const lean = isObj(o.lean) ? o.lean : null;
      if (lean && lean.sameProof === "agree" && text(lean.decl)) details.push({ label: "Lean check", text: lean.decl, sub: "The same proof in Lean, compared by machine" });
      const L = LEVELS[level];
      return { level, colour: L.colour, head: L.head, sub: sub || L.sub, tip: L.tip, details, compare: !!check };
    }
    const L = LEVELS[level];
    return { level, colour: L.colour, head: L.head, sub: sub || L.sub, tip: L.tip, details, compare: false };
  }

  // the box (sketch B647): mark and headline with the tooltip, the line of the check (sub) and the collapsible details; prefix goes before
  // the relative paths of the prompts. No link "Comparison" for now (todo B637; user, 23 November 2026: "Link auf \"Comparison\"
  // vorerst ausblenden -> Backlog"); the comparison window still opens with compare=1 in the address
  function markHtml(s, o) {
    if (!s) return "";
    const esc = o.esc, tip = esc(s.tip);
    // o.bare: the mark alone, without the headline, its tooltip naming the origin in words (todo B559.27: after the name of a
    // folded proof on the info card; user, 24 November 2026: "A B BP sind als kürzel nicht bekannt! Besser die farben rot gelb
    // blau und später grün")
    if (o.bare) return `<span class="ps-top ps-c-${s.colour}${o.cls ? " " + o.cls : ""}"><span class="ps-mark" title="${esc(bareTip(s))}"></span></span>`;
    return `<span class="ps-top ps-c-${s.colour}"><span class="ps-mark" title="${tip}"></span><span class="ps-head" title="${tip}">${esc(s.head)}</span></span>`;
  }
  // the headline inside a box: no mark, the coloured left edge of the box shows the colour (user, 24 November 2026, S228:
  // "Balken nicht wiederholen, am Rahmen genügt")
  function headHtml(s, o) {
    const tip = o.esc(s.tip);
    return `<span class="ps-top ps-c-${s.colour}"><span class="ps-head" title="${tip}">${o.esc(s.head)}</span></span>`;
  }
  // the line of the check below the headline (todo B692.1): on the info card very small, in the proof window small (CSS)
  const subHtml = (s, o) => (text(s.sub) ? `<div class="ps-line">${o.esc(s.sub)}</div>` : "");
  // the short box: the headline and the line of the check, without the details (the info card below "Show proof graph"; user,
  // 24 November 2026, S228: "Erklärung im selben Kasten wie auf der Beweis-Karte (nur ohne … Details)"; todo B692.1: "Unterzeile
  // (auf Infokarte tiny …)")
  function shortBoxHtml(s, o) {
    return s ? `<div class="ps-box ps-short ps-c-${s.colour}">` + headHtml(s, o) + subHtml(s, o) + `</div>` : "";
  }
  // the box of a proof without any reconstruction (todo B692, addendum b; user, 24 November 2026, S243: "im selben Stil wie die
  // Statusbox (Farbe grau, stimmt schon)"): the short box of the level "none"
  function noneBoxHtml(o) {
    const L = LEVELS.none;
    return shortBoxHtml({ level: "none", colour: L.colour, head: L.head, sub: L.sub, tip: L.tip }, o);
  }
  // the tooltip of the bare mark: the origin, and the state of the check when the level says more than the origin
  function bareTip(s) {
    return s.head + (["A", "B", "BP", "old"].includes(s.level) || !text(s.sub) ? "" : ". " + s.sub);
  }
  function boxHtml(s, o) {
    if (!s) return "";
    const esc = o.esc, prefix = (o && o.prefix) || "";
    const dd = (d) => {
      // a relative path (a prompt) after prefix, an address of the web as it is (the blueprint, todo B653.4)
      const links = list(d.links).map((x) => (x.href ? `<a href="${esc((/^https?:/.test(x.href) ? "" : prefix) + x.href)}" target="_blank" rel="noopener">${esc(x.label)}</a>` : esc(x.label))).join(", ");
      return (d.text ? esc(d.text) : "") + (d.text && links ? ", " : "") + links + (d.sub ? `<span class="ps-sub">${esc(d.sub)}</span>` : "");
    };
    const rows = s.details.map((d) => `<dt>${esc(d.label)}</dt><dd>${dd(d)}</dd>`).join("");
    return `<div class="ps-box ps-c-${s.colour}">` + headHtml(s, o) + subHtml(s, o)
      + `<div class="ps-foot"><details><summary>Details</summary><dl>${rows}</dl></details></div></div>`;
  }

  const PROOF_GRAPH_STATUS = { LEVELS, LEAN_WORDS, statusOf, boxHtml, shortBoxHtml, noneBoxHtml, markHtml, bareTip, openPoints };
  if (typeof window !== "undefined") window.PROOF_GRAPH_STATUS = PROOF_GRAPH_STATUS;
  if (typeof module !== "undefined") module.exports = PROOF_GRAPH_STATUS;
})();
