// The comparison matrix of a proof (todo B647.4; plan reports/B647 2026-11-23 Statusbox/plan.md, E6; decisions F3 a and F4 a;
// look of the sketch skizzen/B647 2026-11-23 1230 Statusbox.html and of todo B637): one row per premise or method, the union of
// all sources, one column per source (first model B1, second model B2, Lean check C only where the same proof exists in Lean, A),
// and the votes V1 (majority) and V2 (weighted).
//
// Rows (E6): the applied results of the top list of B (without usedIn "statement"), of A and of C, the entries of `missing` of
// the check and the intermediate results to which the second model objects; one row per node, without a node one row per name
// (ignoring case). Second model: ✓ at a verdict "ok" and at an entry of `missing`, ✗ at another verdict and at a row that B does
// not have and `missing` does not name. Methods (F3 a): ✓ at every method of B when `other` is "ok", else "–" with the note
// in the tooltip.
//
// Classic script (window.PROOF_COMPARE), no DOM, no dependencies; in Node also module.exports.
(function () {
  "use strict";
  const list = (v) => (Array.isArray(v) ? v : []);
  const isObj = (o) => o !== null && typeof o === "object" && !Array.isArray(o);
  const text = (s) => typeof s === "string" && s.trim() !== "";
  const low = (s) => String(s || "").trim().toLowerCase();
  const cap = (s) => { s = String(s == null ? "" : s); return s.charAt(0).toUpperCase() + s.slice(1); };
  const plain = (s) => String(s).replace(/<sub>(.*?)<\/sub>/g, "_$1").replace(/<sup>(.*?)<\/sup>/g, "^$1").replace(/<\/?[A-Za-z][^>]*>/g, "")
    .replace(/the second AI/g, "the second model").replace(/second AI/g, "second model");
  const SHORT = { B1: "B", B2: "the second model", C: "the Lean check", A: "A" };
  const WEIGHT = { B1: 1, B2: 2, C: 2, A: 1 };

  function columns(entry, lean) {
    const cols = [
      { key: "B1", head: "First model", sub: "Reads the text, prompt B1", weight: WEIGHT.B1 },
      { key: "B2", head: "Second model", sub: "Checks B1 at the text, prompt B2", weight: WEIGHT.B2 },
    ];
    if (isObj(lean) && lean.sameProof === "agree") cols.push({ key: "C", head: "Lean check", sub: "The same proof in Lean", weight: WEIGHT.C });
    cols.push({ key: "A", head: "A", sub: "General knowledge", weight: WEIGHT.A });
    return cols;
  }
  const named = (way, e) => `${way} names it as “${e.name || e.node}”` + (text(e.statement) ? ": " + e.statement : "") + (e.node ? "" : " (no node)");

  // the rows of one kind; add(row source, entry) merges by node, else by name
  function rows(kind, nameOf) {
    const out = [];
    const find = (node, name) => out.find((r) => (node ? r.node === node : !r.node && low(r.name) === low(name)));
    return {
      out,
      add(src, e, tip) {
        if (typeof e === "string") e = { name: e };
        if (!isObj(e)) return null;
        const node = text(e.node) ? e.node : null, name = (node && nameOf && nameOf(node)) || e.usualName || e.name || node;
        if (!text(name)) return null;
        let r = find(node, name);
        if (!r) { r = { key: node || "n:" + low(name), node, name: cap(name), kind, cells: {}, conflict: "", v1: null, v2: null }; out.push(r); }
        if (!r.cells[src]) r.cells[src] = { v: "yes", tip: [tip || named(src === "B1" ? "B" : src, e)] };
        return r;
      },
    };
  }
  // the step of the theorem only through PROOF_STEP_DATA (todo B886, P3)
  const PSD = () => (typeof window !== "undefined" && window.PROOF_STEP_DATA) || globalThis.PROOF_STEP_DATA || (typeof require === "function" ? require("./proof-step-data.js") : null);
  const topEntries = (v) => (isObj(v) ? PSD().uses(v, "theorem") : []).filter((e) => isObj(e) && e.usedIn !== "statement");
  const topMethods = (v) => (isObj(v) ? PSD().methods(v, "theorem") : []);

  // the verdict of the second model on an entry of the top list of B: the entry of `entries` whose `at` is no intermediate result
  // of B and whose name equals the name of the entry or begins it
  function verdictOf(check, e, inner) {
    const n = low(e.name);
    return list(check && check.entries).find((x) => isObj(x) && !inner.has(low(x.at)) && text(x.name)
      && (low(x.name) === n || n.startsWith(low(x.name) + " "))) || null;
  }

  // entry { A?, B?, C? } of data/proof-variants.js, check of PROOF_CHECKS.checks (or null), lean of PROOF_CHECKS.lean (or null),
  // o.nameOf(key) the name of a node
  function matrix(entry, check, lean, o) {
    const nameOf = o && o.nameOf, cols = columns(entry, lean), hasC = cols.some((c) => c.key === "C");
    const B = isObj(entry && entry.B) ? entry.B : {}, A = isObj(entry && entry.A) ? entry.A : null, Cv = isObj(entry && entry.C) ? entry.C : null;
    const inner = new Set(list(B.intermediate).map((m) => low(m && m.label)).filter(Boolean));
    const P = rows("theorem", nameOf), M = rows("method", nameOf);
    for (const e of topEntries(B)) {
      const r = P.add("B1", e);
      if (!r || !check || r.cells.B2) continue;
      const x = verdictOf(check, e, inner);
      r.cells.B2 = x ? { v: x.verdict === "ok" ? "yes" : "no", tip: [`Verdict: ${x.verdict}. ${x.note}`.trim()] }
        : { v: "na", tip: ["The second model gives no verdict on this entry"] };
    }
    if (A) for (const e of topEntries(A)) P.add("A", e);
    if (hasC && Cv) for (const e of topEntries(Cv)) P.add("C", e);
    for (const x of list(check && check.missing)) {
      const r = P.add("B2", { name: x.name }, "Named as missing by the second model" + (text(x.note) ? ": " + x.note : ""));
      if (r && !r.cells.B1) r.cells.B1 = { v: "no", tip: ["Not named in B"] };
    }
    for (const x of list(check && check.entries)) {
      if (!isObj(x) || x.verdict === "ok" || !inner.has(low(x.at))) continue;
      const r = P.add("B1", { name: `${x.name} (as applied in ${x.at})` }, `B names “${x.name}” in ${x.at}`);
      if (r) r.cells.B2 = { v: "no", tip: [`Verdict: ${x.verdict}. ${x.note}`.trim()] };
    }
    for (const e of topMethods(B)) {
      const r = M.add("B1", e);
      if (!r || !check || r.cells.B2) continue;
      const note = text(check.otherNote) ? " " + check.otherNote : "";
      r.cells.B2 = check.other === "ok" ? { v: "yes", tip: ["Check of the methods: ok." + note] } : { v: "na", tip: [`Check of the methods: ${check.other || "none"}.${note}`] };
    }
    if (A) for (const e of topMethods(A)) M.add("A", e);
    if (hasC && Cv) for (const e of topMethods(Cv)) M.add("C", e);
    // the cells left empty
    for (const r of P.out.concat(M.out)) {
      if (!r.cells.B1) r.cells.B1 = { v: "no", tip: ["Not named in B"] };
      if (!r.cells.B2) r.cells.B2 = check ? (r.cells.B1.v === "yes" ? { v: "na", tip: ["The second model gives no verdict on this entry"] }
        : { v: "no", tip: ["Not in B; the second model names nothing missing here"] }) : { v: "na", tip: ["Source not available"] };
      if (hasC && !r.cells.C) r.cells.C = { v: "no", tip: ["Not named in C"] };
      if (!r.cells.A) r.cells.A = A ? { v: "no", tip: ["Not named in A"] } : { v: "na", tip: ["Source not available"] };
      r.conflict = conflict(r, cols);
      r.v1 = vote(r, cols, false);
      r.v2 = vote(r, cols, true);
    }
    return { cols, premises: P.out, methods: M.out,
      disagree: { premises: P.out.filter((r) => r.conflict).length, methods: M.out.filter((r) => r.conflict).length } };
  }

  // the vote of a row (sketch B647): every available column counts once (V1) or with its weight (V2); confirmed above half,
  // doubtful at half, rejected below
  function vote(row, cols, weighted) {
    let yes = 0, all = 0;
    for (const col of cols) {
      const c = row.cells[col.key];
      if (!c || c.v === "na") continue;
      const w = weighted ? col.weight : 1;
      all += w;
      if (c.v === "yes") yes += w;
    }
    return { yes, all, state: 2 * yes > all ? "confirmed" : 2 * yes === all ? "doubtful" : "rejected" };
  }
  // "Only in …" when fewer columns name the row than leave it out, else "Missing in …"; "" without a column that leaves it out
  function conflict(row, cols) {
    const yes = [], no = [];
    for (const col of cols) { const c = row.cells[col.key]; if (c && c.v === "yes") yes.push(col.key); else if (c && c.v === "no") no.push(col.key); }
    if (!no.length) return "";
    const names = (ks) => ks.map((k) => SHORT[k]).join(", ").replace(/, ([^,]*)$/, " and $1");
    return yes.length < no.length ? "Only in " + names(yes) : "Missing in " + names(no);
  }

  // the sentence on the disagreement, the legend and the two votes (sketch B647)
  function introHtml(m, o) {
    const esc = o.esc;
    return `<p class="pc-count">${esc(`The sources disagree on ${m.disagree.premises} of ${m.premises.length} premises and ${m.disagree.methods} of ${m.methods.length} methods.`)}</p>`
      + `<p class="pc-legend"><span class="pc-yes">✓</span> Present or agrees · <span class="pc-no">✗</span> Missing or disagrees · <span class="pc-na">–</span> Source not available</p>`
      + `<p class="pc-grey">For the second model ✓ means that it confirms the entry and ✗ that it objects to it or names it as missing. Each source's own wording is in the tooltip of the cell.</p>`
      + `<p class="pc-grey">Vote V1, simple majority: Every available column counts once; confirmed above half, doubtful at half, rejected below.</p>`
      + `<p class="pc-grey">Vote V2, weighted: The second model and the Lean check count 2, the first model and A count 1.</p>`;
  }
  // the two tables; symbol(row) gives the symbol of the node (NODE_DRAW.symbolHtml on the page)
  function tableHtml(m, o) {
    // o.rich (richHtml of the page) keeps <sub> and <sup> of the names (todo B659); without it a name is escaped
    const esc = o.esc, rich = o.rich || esc, symbol = o.symbol || (() => "");
    const cell = (c) => {
      if (!c) return `<td class="pc-x pc-na" title="Source not available">–</td>`;
      const tip = esc(plain(c.tip.join("\n\n")));
      const [cls, ch] = c.v === "yes" ? ["pc-yes", "✓"] : c.v === "no" ? ["pc-no", "✗"] : ["pc-na", "–"];
      return `<td class="pc-x ${cls}" title="${tip}">${ch}</td>`;
    };
    const voteCell = (v) => `<td class="pc-vote pc-v-${v.state}">${cap(v.state)}<span class="pc-grey">${v.yes} of ${v.all}</span></td>`;
    const table = (rs, title, first) => {
      if (!rs.length) return `<h4>${title}</h4><p class="pc-grey">No ${title.toLowerCase()} in any source.</p>`;
      const head = m.cols.map((c) => `<th class="pc-col">${esc(c.head)}<span class="pc-grey">${esc(c.sub)}</span></th>`).join("");
      const body = rs.map((r) => `<tr class="${r.conflict ? "pc-conflict" : ""}"><td class="pc-name">${symbol(r)}<span class="pc-label">${rich(r.name)}`
        + `<span class="pc-grey">${esc(r.node ? "Node " + r.node : "No node")}</span>${r.conflict ? `<span class="pc-cf">${esc(r.conflict)}</span>` : ""}</span></td>`
        + m.cols.map((c) => cell(r.cells[c.key])).join("") + voteCell(r.v1) + voteCell(r.v2) + "</tr>").join("");
      return `<h4>${title}</h4><table class="pc-table"><thead><tr><th class="pc-namehead">${first}</th>${head}`
        + `<th class="pc-col">Vote V1<span class="pc-grey">Majority</span></th><th class="pc-col">Vote V2<span class="pc-grey">Weighted</span></th></tr></thead><tbody>${body}</tbody></table>`;
    };
    return table(m.premises, "Premises", "Premise") + table(m.methods, "Methods", "Method");
  }

  const PROOF_COMPARE = { matrix, vote, conflict, introHtml, tableHtml };
  if (typeof window !== "undefined") window.PROOF_COMPARE = PROOF_COMPARE;
  if (typeof module !== "undefined") module.exports = PROOF_COMPARE;
})();
