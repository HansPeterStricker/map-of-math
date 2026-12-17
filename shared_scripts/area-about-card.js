// The card "About this reconstruction" (before todo B1310 "About this proof graph") of the proof window of areas.html and the floating window of a prompt (todo B957; plan
// reports/B957 2026-12-05 Offene Punkte anzeigen/plan.md; target picture graphs/skizzen/B957 2026-12-07 0920
// about-proof-graph.html, variant a with the line of the verdict of variant d). It replaces the status box of the head.
//   - headHtml(info): the pill "About this reconstruction" with an info sign (todo B1310) with the count of the points of the groups A and B ("1 open question",
//     "2 possible errors"; none when nothing is recorded); no line of the verdict below it (todo B1323; user, 15 December 2026, S576:
//     "no known errors oder ähnliches hier WEG!!"), the verdict stands only on the card.
//   - The card floats over the window (div.bf-about), opened directly below the button "About this proof graph",
//     flush with the right and the lower edge of the window, about half as wide as the room right of the legend and the zoom
//     buttons, at least 420 px wide (todo B1362, S586) (it covers the pill "Annotated proof graph as PDF"), and moves by its head like
//     every panel (AREA_FLOATING; todo B1271; user, 15 December 2026: "About proof graph panel direkt unter "About this proof
//     graph" (verdeckt download pill) und verschiebbar wie alle Panels"); moved, it keeps its place until it is closed: the verdict with the line on
//     the check, "Possible errors" (red "!"), "Open questions" (ochre "?"), "Notes" folded to one grey line (its points by sub:
//     rule, link, meta), "How it was derived" (origin, text read, the model of each step from origin.steps, approval,
//     date, the prompts as links) and a grey foot. A point names its place ("Proof step 8 · §21.3 …"); a click on the place
//     calls deps.onPlace(located) and the card stays open. Without openPoints the groups give way to the sentence that nothing
//     is recorded (decision 8 of the brief).
//   - The signs "!" and "?" (signsHtml) stand at the bottom right of the zone of a card, of the head of a box and of the head of
//     an entry of the right column; group C has none. A click on a sign opens the card at that point (the click is caught on
//     the window before the handlers of the cards).
//   - The window of a prompt (div.prompt-fenster in the parent of the map): head "Prompt: <the step in words>", grey line
//     "<the purpose of the step in one sentence>" (todo B1032: no abbreviation, no version), ×; moved by its head (AREA_FLOATING), resized at its lower right corner; the
//     body in monospace, headings in capitals bold: the brief as the agents of the run received it, rule blocks expanded and
//     placeholders filled, without the internal lines "Brief …" and "Reply to the coordinator …" (proof-runs/<run>/briefs.js,
//     tests/make-run-briefs.js, loaded when a prompt of the run is first opened; todo B957, S433); without that file the
//     template of shared_scripts/prompt-texts.js (tests/make-prompt-texts.js) with its blocks expanded.
//   - Whether the card is open, the point it shows, whether "Notes" is unfolded and the prompt shown are state of this module,
//     not of the address, like the open "Details" of the former status box; a new graph closes the card.
//   window.AREA_ABOUT_CARD.contentOf(info, o): the content of the card without DOM (verdict, groups, rows of "How it was derived",
//     origin, foot), used by the card and by the last page of the PDF of a proof graph (todo B1309); .shown() the info drawn last.
//   window.AREA_ABOUT_CARD.create({ win (AREA_PROOF_WINDOW), host, esc, onPlace(located), onChange() }) ->
//     { headHtml(info), draw(info), signsHtml(list), reset(key) }
//   Every graph shows the same parts and rows (todo B1031): verdict, the three groups of points ("n/a" without recorded open
//   points) and the template TEMPLATE of "How it was derived", a row without a value "n/a".
//   info = { key (the tree), way (the reconstruction: "A", "B", "BP" …), points, located, counts, verdict, recorded, status (PROOF_GRAPH_STATUS.statusOf), origin, reviews }
(function () {
  "use strict";
  const list = (x) => (Array.isArray(x) ? x : []);
  // the key "<step> <version>" of PROMPT_TEXTS for the path of a prompt file (the same rule as tests/make-prompt-texts.js; todo B1029)
  const promptKeyOf = (href) => { const m = /prompt-([A-Za-z0-9]+(?:-blind)?)-v(\d+)\.md$/.exec(String(href || "")); return m ? m[1] + " " + m[2] : null; };
  const text = (s) => typeof s === "string" && s.trim() !== "";
  const cap = (s) => String(s || "").replace(/^[a-z]/, (c) => c.toUpperCase());
  const SIGN = { A: "!", B: "?" };
  const STEP_ORDER = ["B1", "B2", "B1c", "B3", "B4", "L1"];
  const WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
  const word = (n) => WORDS[n] || String(n);
  const rounds = (n) => word(n) + (n === 1 ? " round" : " rounds");
  const CHECK = { agree: "same proof", disagree: "not the same proof", unclear: "undecided", mixed: "the lines differ" };
  // ---- the content of the card, without DOM and without state of its own (todo B1309): the card in the proof window and the
  // last page "About this proof reconstruction" of the PDF of a proof graph (tests/export-proof-graph-pdf.js) draw it with this
  // one code. o = { esc, prompts (the steps of the run as links to the windows of their prompts; default true), notes ("Notes"
  // unfolded; the PDF keeps it folded to its grey line), target (the id of the point shown), promptKey (the prompt shown) }
  const ESC = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const G = () => window.PROOF_OPEN_POINTS;
  // text with <sub> and <sup> kept (the texts of the points and the names of the data)
  const rich = (o, s) => o.esc(String(s == null ? "" : s)).replace(/&lt;(\/?)(sub|sup)&gt;/g, "<$1$2>");
  // the place of a point: "Proof step 8 · §21.3 Positive …", "Result of step 8 · …", "Step 7, used result Exercise 6.7 · …"
  function placeOf(x) {
    if (!x.card) return "";
    const part = x.part ? " · " + String(x.part).replace(/^Proof of /, "") : "";
    if (x.n == null) return "The statement" + part;
    if (x.entry) return `Step ${x.n}, used result ${x.p.at.entry}` + part;
    return (x.zone === "step" ? "Proof step " : "Result of step ") + x.n + part;
  }
  const pointHtml = (o, x, cls) => `<div class="${cls}${o.target === x.p.id ? " ziel" : ""}" data-pkt="${o.esc(x.p.id)}">` + (cls === "ab-pkt" ? `<span class="pk-mk pk-mk-${x.p.group}">${SIGN[x.p.group]}</span>` : "") +
    `<div><div class="ab-t">${rich(o, x.p.title)}</div>` + (text(x.p.text) ? `<div class="ab-x">${rich(o, x.p.text)}</div>` : "") +
    (x.card ? `<div class="ab-ort" data-ort="${o.esc(x.p.id)}">${rich(o, placeOf(x))}</div>` : "") + `</div></div>`;
  function pointsHtml(info, o) {
    // the same groups for every graph (todo B1031): without recorded open points each group says "n/a"
    if (!info.recorded) return ["A", "B", "C"].map((g) => `<div class="ab-rubrik" data-g="${g}"><div class="ab-r-kopf">${G().GROUPS[g]}</div><div class="ab-leer">n/a</div></div>`).join("");
    const of = (g) => info.located.filter((x) => x.p.group === g), group = (g) => {
      const xs = of(g);
      return `<div class="ab-rubrik" data-g="${g}"><div class="ab-r-kopf">${G().GROUPS[g]}${xs.length ? ` <span class="ab-anz">${xs.length}</span>` : ""}</div>` +
        (xs.length ? xs.map((x) => pointHtml(o, x, "ab-pkt")).join("") : `<div class="ab-leer">None known.</div>`) + `</div>`;
    };
    let h = group("A") + group("B");
    const c = of("C");
    if (!c.length) h += `<div class="ab-rubrik" data-g="C"><div class="ab-r-kopf">${G().GROUPS.C}</div><div class="ab-leer">None known.</div></div>`;
    else {
      h += `<div class="ab-rubrik" data-g="C"><div class="ab-r-kopf ab-klapp" data-notes="1"><span class="ab-pf">${o.notes ? "▼" : "►"}</span>${G().GROUPS.C} <span class="ab-anz">${c.length}</span></div>`;
      if (o.notes) ["rule", "link", "meta"].forEach((k) => { const xs = c.filter((x) => (x.p.sub || "meta") === k); if (xs.length) h += `<div class="ab-gruppe">${G().SUBS[k]}</div>` + xs.map((x) => pointHtml(o, x, "ab-notiz")).join(""); });
      else h += `<div class="ab-grau">About how the proof is divided into sections, how it links to the map, and small data issues. None concerns the mathematics.</div>`;
      h += `</div>`;
    }
    return h;
  }
  // the date and times of the run from its steps (tokens.jsonl), in the time of Berlin
  const fmt = (d, o) => new Intl.DateTimeFormat("en-GB", Object.assign({ timeZone: "Europe/Berlin" }, o)).format(d);
  function dateRow(steps) {
    const t0 = new Date(Math.min(...steps.map((s) => Date.parse(s.started)).filter(isFinite))), t1 = new Date(Math.max(...steps.map((s) => Date.parse(s.ended || s.started)).filter(isFinite)));
    if (!isFinite(t0) || !isFinite(t1)) return null;
    const day = (d) => fmt(d, { day: "numeric", month: "long" }), year = fmt(t1, { year: "numeric" }), hm = (d) => fmt(d, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
    const same = day(t0) === day(t1);
    return { label: "Date", text: same ? `${day(t0)} ${year}` : `${day(t0)} to ${day(t1)} ${year}`, sub: same ? `Run from ${hm(t0)} to ${hm(t1)}` : `Run from ${day(t0)}, ${hm(t0)} to ${day(t1)}, ${hm(t1)}` };
  }
  // the template of "How it was derived" (todo B1031; user, 7 December 2026: "Template für dieses Panel! … Überall die
  // gleichen Felder, wenn not available "n/a""): the same rows in the same order for every reconstruction; a row without a
  // value says "n/a" (todo B1354; user, 16 December 2026: "Prüfe, ob alle About this... gleich aufgebaut und befüllt sind.
  // Identische Felder!"). The facts on Lean (the target in Lean and the whole blueprint of a blueprint, the Lean check of a
  // reconstruction B) are no rows of the template: they follow it only where they have a value (todo B1364, S587; user,
  // 17 December 2026: "kann raus" for the rows "Target in Lean", "Whole blueprint", "Lean check" with "n/a").
  const TEMPLATE = ["Origin", "Text read", "Written by", "Checked by", "Explained by", "Linked by", "Approved by", "Date", "Prompts"];
  // the labels of the details of PROOF_GRAPH_STATUS.statusOf, mapped onto the template; "Open points" and "Blueprint" stand elsewhere
  const ALIAS = { "Derived by": "Written by", "Generated by": "Written by", "Read by": "Written by", "Linked to the nodes by": "Linked by", Prompt: "Prompts" };
  const DROP = new Set(["Open issues", "Blueprint", ""]);
  const NONE = /^not recorded\b/i;
  // a model id of the data in the form of the runs ("claude-opus-5-5" -> "Opus 5.5"), a day "2026-11-25" as "25 November 2026"
  const model = (t) => String(t).replace(/\bclaude-([a-z]+)-(\d+)-(\d+)\b/g, (m, n, a, b) => cap(n) + " " + a + "." + b);
  const day = (t) => (/^\d{4}-\d\d-\d\d$/.test(t) ? fmt(new Date(t + "T12:00:00Z"), { day: "numeric", month: "long", year: "numeric" }) : t);
  // the row "Prompts" (todo B1360; user, 17 December 2026: "Steps -> Prompts"): what happens in the pipeline, one understandable line per step, each a link to the window of its prompt;
  // no abbreviations and no version numbers (todo B1032, S435; user, 7 December 2026: "Statt Kürzel: eine Liste von
  // verständlichen Schritten in Kurzfassung: was passiert in der Pipeline, Versionsnummern sind irrelevant"); without o.prompts
  // the same lines without links (the PDF, todo B1309: "ausser den Prompts")
  const STEP_TEXT = { A1: "Names the premises from general knowledge", B0: "Prepares the reading: the source text and the places to read",
    B1: "Reads the text and reconstructs the logical structure of the proof", B2: "Checks the graph against the text",
    "B2-blind": "Checks the graph against the text without seeing the first reading", B1c: "Corrects the graph after the check",
    B3: "Writes the texts of the steps", B4: "Checks these texts against the text", L1: "Links the used results to the nodes of the map",
    C1: "Reads the Lean proof and reconstructs the logical structure of the proof", C2: "Checks the graph against the Lean proof" };
  // step 0, the preparation, stands before the reading of a text (B1); its version is not recorded, the window shows the newest
  const stepsHtml = (o, keys, pipe) => `<ol class="ab-schritte">` + (keys.some((k) => /^B1 /.test(k)) ? ["B0"] : []).concat(keys).map((k) => { const step = k.split(" ")[0];
    return o.prompts ? `<li><a class="ab-p-link${o.promptKey === k ? " an" : ""}" data-prompt="${o.esc(k)}" data-pipe="${o.esc(pipe)}">${o.esc(STEP_TEXT[step] || step)}</a></li>` : `<li>${o.esc(STEP_TEXT[step] || step)}</li>`; }).join("") + `</ol>`;
  function madeRows(info, o) {
    const st = info.status, by = {}, extra = [];
    list(st && st.details).forEach((d) => {
      const label = ALIAS[d.label] || d.label;
      if (DROP.has(d.label) || !d.label) return;
      const row = Object.assign({}, d, { label }, text(d.text) ? { text: label === "Date" ? day(d.text) : model(d.text) } : {}, text(d.sub) ? { sub: model(d.sub) } : {});
      // the prompts of an older run (links to the prompt files) as the same list of steps
      if (label === "Prompts") { const ks = list(d.links).map((x) => promptKeyOf(x.href)).filter(Boolean); if (ks.length) { by.Prompts = { label, html: stepsHtml(o, ks, "") }; return; } }
      if (TEMPLATE.includes(label)) { if (!by[label]) by[label] = row; } else extra.push(row);
    });
    if (st) by.Origin = { label: "Origin", text: st.head, sub: st.sub || "" };
    Object.assign(by, runRows(info, by, o));
    return TEMPLATE.map((label) => { const r = by[label]; return r && (r.html || r.links || (text(r.text) && !NONE.test(r.text))) ? r : { label, text: "n/a" }; }).concat(extra);
  }
  // the rows that the facts of a run (origin.steps) give: the model of each step, the date and the prompts
  function runRows(info, by, o) {
    const og = info.origin || {}, steps = list(og.steps), rows = {};
    if (!steps.length) return rows;
    const models = (name) => [...new Set(steps.filter((s) => s.step === name).map((s) => cap(s.model)))].join(", ");
    const has = (name) => steps.some((s) => s.step === name), V = og.verdicts || {};
    const push = (r) => { rows[r.label] = r; };
    if (has("B1")) push({ label: "Written by", text: models("B1"), sub: "Step B1: reads the text and writes the graph" });
    if (has("B2")) {
      const n2 = steps.filter((s) => s.step === "B2").length, nc = steps.filter((s) => s.step === "B1c").length, tail = steps.filter((s) => s.step === "B2" || s.step === "B1c").slice(-1)[0];
      const fix = nc ? (tail && tail.step === "B1c" ? `, then ${rounds(nc)} of corrections (B1c) without a further check` : ` with ${rounds(nc)} of corrections (B1c) between them`) : "";
      const verdict = V.check ? `. Verdict of the last round: ${CHECK[V.check] || V.check}` + (V.ruleUnclear ? `, ${word(V.ruleUnclear)} ${V.ruleUnclear === 1 ? "entry" : "entries"} “rule unclear”` : "") : "";
      push({ label: "Checked by", text: models("B2") + ", in a separate run", sub: `Step B2, ${rounds(n2)}${fix}${verdict}` });
    }
    if (has("B3")) {
      const n4 = steps.filter((s) => s.step === "B4").length, E = { confirmed: "confirmed", corrections: "corrections asked", unclear: "undecided" }[V.explanation];
      push({ label: "Explained by", text: models("B3"), sub: "Step B3 writes the texts of the steps" + (n4 ? `, step B4 checks them` + (E ? `: ${E} after ${rounds(n4)}` : "") : "") });
    }
    if (has("L1")) push({ label: "Linked by", text: models("L1"), sub: "Step L1 links the used results to the nodes of the data" });
    const d = dateRow(steps);
    if (d) push(d);
    const P = og.prompts || {}, pipe = /^(B\.\d+)/.exec(String(og.prompt || "")), keys = STEP_ORDER.filter((k) => P[k]);
    if (keys.length) push({ label: "Prompts", html: stepsHtml(o, keys.map((k) => k + " " + P[k]), pipe ? pipe[1] : "") });
    return rows;
  }
  // the line on the check below the verdict: checked by a second AI when the origin names step B2 or a review by an AI is
  // entered, as for the line "Origin" (PROOF_GRAPH_STATUS; todo B1261, S555: before, FLT showed "Not checked by a second AI"
  // above "Confirmed against the reference by another AI"); "a human" as the counterpart of the AI (user, 15 December 2026)
  function checkLine(info) {
    const steps = list((info.origin || {}).steps), reviews = list(info.reviews), human = reviews.filter((r) => r && r.kind === "human").slice(-1)[0];
    const checked = steps.some((s) => s.step === "B2") || reviews.some((r) => r && r.kind === "ai");
    const second = checked ? "Checked against the source text by a second AI" : "Not checked by a second AI";
    return second + (human ? `; reviewed by ${text(human.by) ? human.by : "an expert"}.` : "; not yet reviewed by a human.");
  }
  // the value of a row: its text, its links, the list of steps or the grey line below. A link to a prompt file opens the window
  // of the prompt, not the file in a new tab (todo B1029; user, 7 December 2026: "Noch öffnen sich in neuem Browsertab
  // MD-Prompts"); without o.prompts it is left out
  function valueHtml(o, d) {
    const link = (x) => { const k = promptKeyOf(x.href); return k ? (o.prompts ? ` <a class="ab-p-link${o.promptKey === k ? " an" : ""}" data-prompt="${o.esc(k)}" data-pipe="">${o.esc(x.label)}</a>` : "") : " " + window.AREA_INFOCARD_REFS.externalLink(x.href, o.esc(x.label)); }; // STYLEGUIDE.md H5 (todo B1132)
    return (d.text ? o.esc(d.text) : "") + (d.links ? list(d.links).map((x) => (x.href ? link(x) : "")).join("") : "") +
      (d.html ? `<div class="ab-g">${d.html}</div>` : d.sub ? `<div class="ab-g">${o.esc(d.sub)}</div>` : "");
  }
  // contentOf(info, o) -> { red, verdictHtml (the verdict with the line on the check), pointsHtml (the three groups), rows
  //   ([{ label, html (the value), list (the list of steps alone, or ""), na }] of "How it was derived"), origin ({ head, sub,
  //   colour } of PROOF_GRAPH_STATUS, or null), foot (text, or "") }
  function contentOf(info, opts) {
    const o = Object.assign({ esc: ESC, prompts: true, notes: false, target: null, promptKey: null }, opts);
    const red = !!(info.recorded && info.counts.A > 0), st = info.status;
    return {
      red,
      verdictHtml: `<div class="ab-urteil${red ? " ab-rot" : ""}">${o.esc(info.recorded ? info.verdict : "No open issues are recorded for this graph.")}<div class="ab-g">${o.esc(checkLine(info))}</div></div>`,
      pointsHtml: pointsHtml(info, o),
      rows: madeRows(info, o).map((d) => ({ label: d.label, html: valueHtml(o, d), list: d.html || "", na: d.text === "n/a" })),
      origin: st ? { head: st.head || "", sub: st.sub || "", colour: st.colour || "" } : null,
      foot: info.recorded ? "The open issues are collected from the files of the last round of the run." : "",
    };
  }
  // the info of the graph drawn last in the proof window (draw), read by the export of the PDF (todo B1309)
  let shown = null;
  window.AREA_ABOUT_CARD = { contentOf, shown: () => shown, create(deps) {
    const { win, host, esc } = deps;
    const card = document.createElement("div");
    card.className = "bf-about schwebe-karte";
    card.hidden = true;
    card.innerHTML = `<div class="ab-kopf schwebe-kopf"><div class="ab-titel">About this reconstruction</div><button type="button" class="ab-zu zu-knopf" data-zu="1">×</button></div><div class="ab-inhalt"></div>`;
    win.element.appendChild(card);
    const inner = card.querySelector(".ab-inhalt");
    const FL = window.AREA_FLOATING.attach({ box: card, head: card.querySelector(".ab-kopf"), host: win.element });
    // at its opening the card stands directly below the button and closes flush with the right and the lower edge of the
    // window; it is about half as wide as the room right of the column of the legend and the zoom buttons (LEFT), at least
    // 420 px; long lines wrap (todo B1362, S586; user, 17 December 2026: "About-Panel an dieser Stelle und Größe öffnen",
    // "ca. nur halb so breit, lange Zeilen müssen dafür umbrechen // schliesst unten und rechts bündig ab")
    const LEFT = 212;
    function placeBelowButton() {
      const b = win.element.querySelector("[data-about]"), H = win.element.getBoundingClientRect();
      const W = win.element.clientWidth, Hh = win.element.clientHeight, top = H.top + win.element.clientTop;
      if (!b) { FL.place({ x: W - card.offsetWidth, y: 8 }); FL.clamp(); return; }
      const y = b.getBoundingClientRect().bottom - top + 4;
      const h = Math.max(160, Hh - y) + "px";
      card.style.maxHeight = h; card.style.height = h;
      card.style.width = Math.max(420, Math.round((W - LEFT) / 2)) + "px";
      FL.place({ x: W - card.offsetWidth, y });
      FL.clamp();
    }
    ["pointerdown", "wheel", "dblclick"].forEach((t) => card.addEventListener(t, (ev) => ev.stopPropagation()));
    let open = false, target = null, notes = false, promptKey = null, last = null, key = null;
    // ---- the head
    function headHtml(info) {
      if (!info) return "";
      const c = info.counts, n = info.recorded ? window.PROOF_OPEN_POINTS.buttonCount(c) : [];
      const count = (c.A && info.recorded ? `<span class="ab-zahl ab-rot"><span class="pk-mk pk-mk-A">!</span>${n[0]}</span>` : "") +
        (c.B && info.recorded ? `<span class="ab-zahl"><span class="pk-mk pk-mk-B">?</span>${n[n.length - 1]}</span>` : "");
      return `<button type="button" class="ab-knopf${open ? " an" : ""}" data-about="1"><svg class="ab-i" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><circle cx="8" cy="8" r="7.2" fill="none" stroke="currentColor"/><circle cx="8" cy="4.7" r="1" fill="currentColor"/><path d="M8 7.2v4.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>About this reconstruction${count}</button>`;
    }
    // ---- the signs of a card, a box or an entry: the points of A and B, in this order
    function signsHtml(items) {
      const ps = list(items).filter((x) => x.p.group === "A" || x.p.group === "B");
      return ps.length ? `<span class="pk-mks">` + ps.map((x) => `<span class="pk-mk pk-mk-${x.p.group}" data-mk="${esc(x.p.id)}">${SIGN[x.p.group]}</span>`).join("") + `</span>` : "";
    }
    // ---- the card: the content of contentOf with the state of this module (the point shown, "Notes" unfolded, the prompt shown)
    function cardHtml(info) {
      const c = contentOf(info, { esc, notes, target, promptKey });
      return c.verdictHtml + c.pointsHtml +
        `<div class="ab-rubrik"><div class="ab-r-kopf">How it was derived</div><table>` + c.rows.map((d) => `<tr><td class="ab-l">${esc(d.label)}</td><td>${d.html}</td></tr>`).join("") + `</table></div>` +
        (c.foot ? `<div class="ab-fuss">${esc(c.foot)}</div>` : "");
    }
    // draws the card and the prompt window from the state of this module; a new tree closes both
    function draw(info) {
      if (!info || info.key !== key) { key = info ? info.key : null; open = false; target = null; notes = false; promptKey = null; }
      last = info; shown = info;
      const was = !card.hidden;
      card.hidden = !open || !info;
      if (!card.hidden) {
        inner.innerHTML = cardHtml(info);
        if (!was) placeBelowButton();
        const t = target && card.querySelector(`[data-pkt="${CSS.escape(target)}"]`);
        if (t) t.scrollIntoView({ block: "nearest" });
      }
      drawPrompt();
    }
    function openAt(id) {
      open = true; target = id || null;
      const x = id && last && last.located.find((y) => y.p.id === id);
      if (x && x.p.group === "C") notes = true;
      redraw();
    }
    const redraw = () => { if (deps.onChange) deps.onChange(); else draw(last); };
    // ---- the window of a prompt
    let pwin = null, FLp = null, loading = false;
    function promptHtml(t) {
      return String(t).split("\n").map((line) => {
        if (/^\s*#{1,6} /.test(line) || /^[A-Z][A-Z ,()/-]{3,}$/.test(line)) return `<span class="hd">${esc(line)}</span>`;
        return esc(line).replace(/\{\{block: ([^}]+)\}\}/g, '<span class="blk">{{block: $1}}</span>')
          .replace(/\{\{(?!block: )([^}]+)\}\}/g, '<span class="ph">{{$1}}</span>')
          .replace(/&lt;([^&<>]{1,60})&gt;/g, '<span class="ph">&lt;$1&gt;</span>')
          .replace(/`([^`]+)`/g, '<span class="cd">`$1`</span>');
      }).join("\n");
    }
    function ensureTexts(then) {
      if (window.PROMPT_TEXTS) { then(); return; }
      if (loading) return;
      loading = true;
      const s = document.createElement("script");
      s.src = "shared_scripts/prompt-texts.js";
      s.onload = () => { loading = false; then(); };
      s.onerror = () => { loading = false; window.PROMPT_TEXTS = window.PROMPT_TEXTS || {}; then(); };
      document.head.appendChild(s);
    }
    // the briefs of a run as its agents received them (proof-runs/<run>/briefs.js, tests/make-run-briefs.js; todo B957, S433:
    // "Der Prompt sollte selfcontained sein … Platzhalter sind sinnlos"), loaded once per run; without the file the template
    const runsTried = new Set();
    function ensureRun(run, then) {
      if (!run || runsTried.has(run) || (window.RUN_BRIEFS && window.RUN_BRIEFS[run])) { then(); return; }
      runsTried.add(run);
      const s = document.createElement("script");
      s.src = "proof-runs/" + encodeURIComponent(run) + "/briefs.js";
      s.onload = then; s.onerror = then;
      document.head.appendChild(s);
    }
    function drawPrompt() {
      if (!promptKey) { if (pwin) pwin.hidden = true; return; }
      const run = last && last.origin && last.origin.run;
      ensureTexts(() => ensureRun(run, () => {
        if (!promptKey) return;
        const T = window.PROMPT_TEXTS || {}, key = promptKey === "B0" ? Object.keys(T).filter((k) => /^B0 /.test(k)).sort((a, b) => b.split(" ")[1] - a.split(" ")[1])[0] : promptKey;
        const P = T[key];
        const brief = run && window.RUN_BRIEFS && window.RUN_BRIEFS[run] ? window.RUN_BRIEFS[run][promptKey.split(" ")[0]] : null;
        if (!pwin) {
          pwin = document.createElement("div");
          pwin.className = "prompt-fenster schwebe-karte";
          pwin.innerHTML = `<div class="pf-kopf schwebe-kopf"><div class="pf-titel"><h3></h3><div class="pf-unter"></div></div><button type="button" class="pf-zu zu-knopf">×</button></div><pre class="pf-text"></pre>`;
          host.appendChild(pwin);
          FLp = window.AREA_FLOATING.attach({ box: pwin, head: pwin.querySelector(".pf-kopf"), host });
          pwin.querySelector(".pf-zu").addEventListener("click", () => { promptKey = null; redraw(); });
          FLp.place({ x: 40, y: 60 });
        }
        const [step, version] = promptKey.split(" ");
        // the head names the step in words, without abbreviation and version (todo B1032)
        pwin.querySelector("h3").textContent = "Prompt: " + (STEP_TEXT[step] || step);
        pwin.querySelector(".pf-unter").textContent = cap(P ? P.what : "");
        pwin.querySelector(".pf-text").innerHTML = brief ? promptHtml(brief) : P ? promptHtml(P.text) : esc("The text of this prompt is not available.");
        pwin.hidden = false;
        pwin.classList.add("vorn");
        FLp.clamp();
      }));
    }
    let promptPipe = "";
    // ---- clicks: the signs on the window are caught before the handlers of the cards and boxes
    win.element.addEventListener("click", (ev) => {
      const mk = ev.target.closest && ev.target.closest("[data-mk]");
      if (mk && !card.contains(mk)) { ev.stopPropagation(); ev.preventDefault(); openAt(mk.dataset.mk); return; }
      const ab = ev.target.closest && ev.target.closest("[data-about]");
      if (ab) { ev.stopPropagation(); open = !open; target = null; redraw(); }
    }, true);
    card.addEventListener("click", (ev) => {
      const t = ev.target.closest("[data-zu], [data-notes], [data-ort], [data-prompt]");
      ev.stopPropagation();
      if (!t) return;
      if (t.dataset.zu) { open = false; target = null; redraw(); return; }
      if (t.dataset.notes) { notes = !notes; target = null; redraw(); return; }
      if (t.dataset.prompt) { promptKey = promptKey === t.dataset.prompt ? null : t.dataset.prompt; promptPipe = t.dataset.pipe || ""; redraw(); return; }
      if (t.dataset.ort) { target = t.dataset.ort; const x = last && last.located.find((y) => y.p.id === target); redraw(); if (x && deps.onPlace) deps.onPlace(x); }
    });
    // the window of the proof graph closed: the prompt window too
    function reset() { shown = null; open = false; target = null; notes = false; promptKey = null; key = null; card.hidden = true; if (pwin) pwin.hidden = true; }
    return { headHtml, draw, signsHtml, reset, isOpen: () => open, openAt };
  } };
})();
