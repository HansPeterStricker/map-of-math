// The Lean card of areas.html (todo B931; sketch graphs/skizzen/B931 2026-12-04 2145 lean-card-v3.html, user, 4 December 2026:
// "Ok"): a floating window with the formal statement in Lean 4 of a statement of the data, opened by the button "⊢ Lean" at the
// right of the heading "Statement" of its info card. The proof of a theorem only with the switch "Show proof" (todo B1175; user,
// 12 December 2026: "Lean-Beweise anzeigen"): off at first; on, the text of the proof from the source (from ":=" on,
// shared_scripts/lean-proofs.js, written by tests/make-lean-proofs.js, about 250 KB, loaded when the switch is first turned on)
// follows the statement on the board; hidden while "Unfold" is on, which shows no source. The same card for a concept (todo
// B995.4; report reports/B995 2026-12-07 Lean fuer Begriffe/brainstorming.md, decisions of 7 December 2026): the button at the
// heading "Definition", the head "Formal definition in Lean 4", the board with the head of a class or structure (extends) and
// all its own fields. "Unfold" at a class or structure (todo B998, step B995.8; user, 7 December 2026: "B995.8 GO"): the flat
// list of all its fields, the inherited ones included, under a comment line naming the class or structure that declares them
// (flatText, from the field flat of lean-statements.js, read from the source by tests/lean-flatten.js; only when a parent adds
// a field).
//   - Head with the same look as the head of the window of the proof graph (.bf-kopf): the name of the statement, "Formal
//     statement in Lean 4" (concept: "Formal definition in Lean 4"), in grey the library with its revision and one link to the declaration on GitHub; with several
//     declarations (decl, variants, parts of the entry formal) tabs with their names in sans serif, else the one name; below
//     in grey one of the fixed explanations of EXPLANATIONS (noteOf, todo B1016). The revision never stands on the black board.
//   - Below only the black board in typewriter type: the docstring of Mathlib, the variable lines in force, the statement up to
//     ":=" (shared_scripts/lean-statements.js, written by tests/make-lean-statements.js); instance binders dimmed.
//   - First stage only Mathlib (user's decision 2, 4 December 2026): entries with system "lean", library "mathlib" and decl.
//   - lean-statements.js (about 400 KB) is loaded at the first opening as a classic script (works under file://).
//   - Check boxes in the grey line of the library (todo B948; user, 5 December 2026: „Keine zwei Tabs, sondern Checkbox []
//     Unfolded (by default OFF); S404: sliders at the right, "Unfold", Show comments ebenfalls als checkbox … rechts daneben und ausgeblendet wenn Unfolded ON“;
//     „Erklärung, was Unfolded macht nur im Tooltip“): "Unfolded" only when shared_scripts/lean-expansions.js
//     (tests/make-lean-expansions.js from graphs/tests/lean/Expand.lean) has the declaration; it shows instead of the source
//     the statement with its predicates unfolded, its tooltip names them. "Show comments" (the docstring and the docstrings of the
//     fields of a class or structure inside the code) right of it, hidden
//     while "Unfolded" is on. Both choices are kept while the page is open.
//   - State: the tab shown is CARD.lean of area-infocard.js (null: closed), address lean=<tab + 1>. This module only draws
//     what it is given (show) and reports the × and a tab (onClose, onTab); it changes no state itself (R1, R2).
// Pure functions (also in Node, tests/test-lean-card.js): declsOf(t, concept), noteOf(d, f), titleOf(f), leanText(e, comments),
// highlight(src), buttonHtml(t, on, concept), flatView(e, decl).
//   declsOf(t, concept)  the Mathlib entry of a statement or (concept true) a concept: { concept, match, matchNote, definition,
//                        level, decls: [{ decl, role: main|variant|part, note }] } or null
//   window.AREA_LEAN_CARD.create({ host, onClose, onTab }) -> { show({ t, tab, concept }), hide(), shown(), element }
// Loaded before area-infocard.js, which creates it; uses area-floating.js (loaded later) only when it draws.
(function () {
  "use strict";
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const plain = (s) => String(s || "").replace(/<[^>]*>/g, "");
  const SRC = "shared_scripts/lean-statements.js", SRC_X = "shared_scripts/lean-expansions.js", SRC_P = "shared_scripts/lean-proofs.js";

  function declsOf(t, concept) {
    // only the first Mathlib entry: a further one beside a statement (FLT: the cases n = 3 and n = 4) is not shown (todo B1269)
    const f = t && Array.isArray(t.formal) ? t.formal.find((x) => x && x.system === "lean" && x.library === "mathlib" && x.decl) : null;
    if (!f) return null;
    const decls = [{ decl: f.decl, role: "main", note: null }]
      .concat((f.variants || []).filter((v) => v && v.decl).map((v) => ({ decl: v.decl, role: "variant", note: v.matchNote || null })))
      .concat((f.parts || []).filter((v) => v && v.decl).map((v) => ({ decl: v.decl, role: "part", note: v.covers || null })));
    return { concept: !!concept, match: f.match || null, matchNote: f.matchNote || null, definition: f.definition || null, level: f.level || null, decls };
  }
  const titleOf = (f) => (f && f.concept ? "Formal definition in Lean 4" : "Formal statement in Lean 4");
  // The grey note under the head: one of a fixed, finite list of explanations with fixed wording, the same rule for concepts
  // and statements, never free text of the data (todo B1016; user, 7 December 2026: „nur eine endliche Zahl von
  // Erklärungstypen … fest definiert und in einer Regel festgehalten“; rule L4 of STYLEGUIDE.md). Only for the main
  // declaration; variants and parts are named by their tabs. "what" is "definition" for a concept, else "statement".
  //   same            no note
  //   alternative     "Follows the alternative definition via <name>." (concept with field definition and match same;
  //                   user: „mit via und ohne ""“; the name with a small first letter unless it starts with a person)
  //   general         "More general than the <what>."
  //   part            "Part of the <what>."
  //   special         "Special case of the <what>."
  const EXPLANATIONS = {
    alternative: (f) => "Follows the alternative definition via " + viaName(f.definition) + ".",
    general: (f) => "More general than the " + (f.concept ? "definition" : "statement") + ".",
    part: (f) => "Part of the " + (f.concept ? "definition" : "statement") + ".",
    special: (f) => "Special case of the " + (f.concept ? "definition" : "statement") + ".",
  };
  // the first letter small, unless the first word is the short name of a person of persons.js (Cauchy sequences)
  const surnames = () => new Set(((window.PERSONS && window.PERSONS.persons) || []).map((p) => p.short).filter(Boolean));
  const viaName = (n) => {
    const first = String(n).split(/[\s–-]/)[0];
    return /^[A-Z][a-z]/.test(n) && !surnames().has(first) ? n[0].toLowerCase() + n.slice(1) : n;
  };
  function noteOf(d, f) {
    if (!d || d.role !== "main") return "";
    if (f.match && EXPLANATIONS[f.match]) return EXPLANATIONS[f.match](f);
    if (f.concept && f.definition) return EXPLANATIONS.alternative(f);
    return "";
  }
  // the Lean text: docstring, the variable lines in force (wrapped at 70 characters), the statement
  // comments: the docstring of Mathlib, hidden by default (todo B956; user, 5 December 2026: „Kommentare im LeanCode ein- und
  // ausblenden, default OFF“); without comments also the docstrings of the fields of a class or structure in the code (todo
  // B995.4, decision 3), each with the line it stands on when nothing else is left there
  const DOC_IN_CODE = /^[ \t]*\/--[\s\S]*?-\/[ \t]*\n|\/--[\s\S]*?-\/[ \t]*/gm;
  const hasComments = (e) => !!(e && (e.doc || /\/--/.test(e.code || "")));
  function leanText(e, comments) {
    const parts = [];
    if (e.doc && comments) parts.push("/-- " + e.doc + " -/");
    if (e.vars) {
      const lines = [];
      let cur = "variable";
      for (const v of e.vars) {
        if (cur.length + 1 + v.length > 70 && cur !== "variable") { lines.push(cur); cur = "   "; }
        cur += " " + v;
      }
      parts.push(lines.concat(cur).join("\n"));
    }
    parts.push(comments ? e.code : String(e.code).replace(DOC_IN_CODE, ""));
    return parts.join("\n");
  }
  // the unfolded form of a class or structure (todo B998): { text, unfolded: [the classes and structures it inherits from] } or
  // null; text: the variable lines, the head without "extends …" and "where", then per class or structure a comment line and
  // its fields; parents not found in the source in a last comment line
  function flatView(e, decl) {
    if (!e || !e.flat || !e.flat.groups) return null;
    const code = String(e.code).replace(DOC_IN_CODE, "").replace(/\/-[\s\S]*?-\//g, "");
    const head = code.split(/\s+extends\b|\s+where\b/)[0].replace(/\s+/g, " ").trim() + " where";
    const out = [];
    for (const g of e.flat.groups) out.push("  -- " + g.from, ...g.fields.map((x) => "  " + x));
    if (e.flat.unresolved && e.flat.unresolved.length) out.push("  -- not unfolded: " + e.flat.unresolved.join(", "));
    const text = leanText(Object.assign({}, e, { doc: null, code: head }), false) + "\n" + out.join("\n");
    return { text, unfolded: e.flat.groups.map((g) => g.from).filter((n) => n !== decl) };
  }
  // ---------- highlighting: keywords, the name of the declaration, operators, comments; instance binders dimmed ----------
  const KW = new Set(["theorem", "lemma", "def", "instance", "alias", "abbrev", "structure", "class", "inductive", "irreducible_def", "proof_wanted", "variable", "extends", "protected",
    "fun", "λ", "let", "in", "by", "where", "if", "then", "else", "match", "with", "at", "Type", "Prop", "Sort", "∀", "∃"]);
  const DECL_KW = new Set(["theorem", "lemma", "def", "instance", "alias", "abbrev", "structure", "class", "inductive", "irreducible_def", "proof_wanted"]);
  const OPS = "→↔∧∨¬=≠≤≥<>∣≡:∈∉⊆⊂•∘^*+-/|↦⁻¹∑∏∫⨆⨅∂‖≃×";
  const ID = /^[\p{L}_][\p{L}\p{N}_'!?.₀-ₜᵢ-ᵪ]*/u;
  function tokens(src) {
    const out = [];
    let i = 0, prevDecl = false;
    while (i < src.length) {
      const r = src.slice(i);
      let m;
      if (r.startsWith("/-")) { const j = src.indexOf("-/", i + 2), e = j < 0 ? src.length : j + 2; out.push({ s: src.slice(i, e), c: "com", at: i }); i = e; continue; }
      if (r.startsWith("--")) { const j = src.indexOf("\n", i), e = j < 0 ? src.length : j; out.push({ s: src.slice(i, e), c: "com", at: i }); i = e; continue; }
      if (r.startsWith(":=")) { out.push({ s: ":=", c: "op", at: i }); i += 2; continue; }
      if ((m = r.match(/^Type\*/))) { out.push({ s: m[0], c: "kw", at: i }); i += m[0].length; continue; }
      if ((m = r.match(ID))) {
        const w = m[0], c = prevDecl ? "name" : KW.has(w) ? "kw" : "";
        prevDecl = DECL_KW.has(w);
        out.push({ s: w, c, at: i }); i += w.length; continue;
      }
      const ch = String.fromCodePoint(src.codePointAt(i));
      out.push({ s: ch, c: KW.has(ch) ? "kw" : OPS.includes(ch) ? "op" : "", at: i });
      i += ch.length;
    }
    return out;
  }
  function instanceRanges(src) {
    const out = [];
    for (let i = 0; i < src.length; i++) {
      if (src[i] !== "[" || (i > 0 && !/\s|\(/.test(src[i - 1]))) continue;
      if (!/^\[\s*(?:[\p{L}_][\p{L}\p{N}_']*\s*:\s*)?\p{Lu}/u.test(src.slice(i))) continue;
      let d = 0, j = i;
      for (; j < src.length; j++) { if (src[j] === "[") d++; else if (src[j] === "]" && --d === 0) break; }
      out.push([i, j + 1]); i = j;
    }
    return out;
  }
  function highlight(src) {
    const R = instanceRanges(src);
    let html = "", inInst = false;
    for (const t of tokens(src)) {
      const inR = R.some(([a, b]) => t.at >= a && t.at < b);
      if (inR && !inInst) { html += '<span class="t-inst">'; inInst = true; }
      if (!inR && inInst) { html += "</span>"; inInst = false; }
      html += t.c ? '<span class="t-' + t.c + '">' + esc(t.s) + "</span>" : esc(t.s);
    }
    return html + (inInst ? "</span>" : "");
  }
  // one block per line of the source with a hanging indent: the wrapped rest of a line stands 2ch right of the start of its
  // text (todo B982, S413); the leading spaces stay in the text, so that a copy keeps the indent; spans open at a line break are closed and opened again in the next line
  function lineBlocks(html) {
    const open = [];
    return html.split("\n").map((line) => {
      const head = open.join("");
      for (const m of line.matchAll(/<span[^>]*>|<\/span>/g)) { if (m[0] === "</span>") open.pop(); else open.push(m[0]); }
      const plain = line.replace(/<[^>]*>/g, ""), lead = plain.length - plain.replace(/^ +/, "").length;
      return '<span class="lf-zeile" style="padding-left:' + (lead + 2) + 'ch;text-indent:-' + (lead + 2) + 'ch">' + head + (line || " ") + "</span>".repeat(open.length) + "</span>";
    }).join("");
  }
  // the button at the heading "Statement" (concept: "Definition"): a bordered pill (a.ik-graph-link, area-graph.css), highlighted
  // while the card is open; nothing without a Mathlib entry
  const buttonHtml = (t, on, concept) => (declsOf(t) ? `<a href="#" class="ik-graph-link ik-lean-knopf${on ? " an" : ""}" title="The ${concept ? "definition" : "statement"} in Lean 4 (Mathlib)"><span class="ik-lean-zeichen" aria-hidden="true">⊢</span>Lean</a>` : "");

  // ---------- the window ----------
  const loading = {};
  function load(src, ready) {
    if (ready()) return Promise.resolve();
    if (!loading[src]) loading[src] = new Promise((ok, fail) => {
      const s = document.createElement("script");
      s.src = src; s.onload = ok; s.onerror = () => { loading[src] = null; fail(new Error(src)); };
      document.head.appendChild(s);
    });
    return loading[src];
  }
  // the unfolded forms are optional: a missing file leaves only "Source"
  const ensure = () => Promise.all([load(SRC, () => window.LEAN_STATEMENTS), load(SRC_X, () => window.LEAN_EXPANSIONS).catch(() => {})]);
  const expansionOf = (decl) => (window.LEAN_EXPANSIONS && window.LEAN_EXPANSIONS.decls["mathlib:" + decl]) || null;
  function create(deps) {
    const { host } = deps;
    const box = document.createElement("aside");
    box.className = "lean-fenster schwebe-karte";
    box.hidden = true;
    host.appendChild(box);
    let FL = null, want = null, comments = false, auto = null, unfolded = false, proof = false;
    // the proof of the declaration shown (todo B1175): only of a theorem or lemma of Mathlib
    const proofable = (e, f) => !!e && !f.concept && /^(theorem|lemma)$/.test(e.kind || "");
    const proofOf = (decl) => (window.LEAN_PROOFS && window.LEAN_PROOFS.proofs["mathlib:" + decl]) || null;
    function headHtml(t, f, k, e, x) {
      const L = window.LEAN_STATEMENTS, d = f.decls[k];
      const url = e && L ? "https://github.com/leanprover-community/mathlib4/blob/" + L.mathlibRev + "/" + e.file + "#L" + e.line : null;
      const note = noteOf(d, f);
      const tabs = f.decls.length > 1
        ? '<div class="lf-reiter">' + f.decls.map((x, i) => '<button type="button" data-tab="' + i + '"' + (i === k ? ' class="an"' : "") + ">" + esc(x.decl) + "</button>").join("") + "</div>"
        : "";
      // small sliders of the page (.toggle .regler, concept-graph.css), at the right edge of the grey line (user, 5 December 2026,
      // S404: „checkboxen nach rechts“, „Besser der Mini-Schieberegler (für beides) und besser "Unfold" statt "Unfolded"“)
      const box1 = (opt, on, label, tip) => '<label class="toggle lf-haken"' + (tip ? ' title="' + esc(tip) + '"' : "") + '><input type="checkbox" data-opt="' + opt + '"' + (on ? " checked" : "") + '><span class="regler"></span><span>' + label + "</span></label>";
      const un = x && unfolded;
      // "Show comments" first, "Unfold" last: hiding "Show comments" does not move "Unfold" (user, 5 December 2026)
      const sw = (hasComments(e) && !un ? box1("comments", comments, "Show comments", "") : "") +
        (proofable(e, f) && !un ? box1("proof", proof, "Show proof", "") : "") +
        (x ? box1("unfold", un, "Unfold", f.concept ? "Lists all fields, the inherited ones included, grouped by the class or structure that declares them (" + x.unfolded.slice(0, 12).join(", ") + (x.unfolded.length > 12 ? ", …" : "") + ")"
          : "Replaces the definitions of the properties in the statement by their content (" + x.unfolded.join(", ") + ")") : "");
      return '<div class="lf-titel"><h3>' + esc(plain(t.name)) + '</h3><div class="lf-unter"><div class="lf-art">' + (proof && proofable(e, f) && !un ? "Formal statement and proof in Lean 4" : titleOf(f)) + "</div>" +
        '<div class="lf-meta"><span>Mathlib' + (L ? ", revision " + esc(L.mathlibRev.slice(0, 7)) : "") +
        (url ? " · " + window.AREA_INFOCARD_REFS.externalLink(url, "GitHub") : "") + "</span>" +
        (sw ? '<span class="lf-haken-zeile">' + sw + "</span>" : "") + "</div></div>" +
        tabs + (note ? '<div class="lf-notiz">' + esc(note) + "</div>" : "") + "</div>" +
        '<button type="button" class="lf-zu zu-knopf" aria-label="Close">×</button>';
    }
    function draw() {
      const { t, tab, concept } = want, f = declsOf(t, concept);
      if (!f) { hide(); return; }
      const k = Math.max(0, Math.min(f.decls.length - 1, tab || 0)), L = window.LEAN_STATEMENTS;
      const e = L ? L.decls["mathlib:" + f.decls[k].decl] : null, x = f.concept ? flatView(e, f.decls[k].decl) : expansionOf(f.decls[k].decl);
      let src = x && unfolded ? x.text : e ? leanText(e, comments) : null;
      // the proof after the statement (todo B1175); "Loading …" until lean-proofs.js is there
      if (src && proof && !(x && unfolded) && proofable(e, f)) {
        const P = proofOf(f.decls[k].decl);
        src += P ? " " + P.code + (P.cut ? "\n  -- … " + P.cut + " more lines, see GitHub" : "") : window.LEAN_PROOFS ? "\n-- the proof is not in the source of this revision" : "\n-- loading the proof …";
      }
      box.innerHTML = '<div class="lf-kopf schwebe-kopf">' + headHtml(t, f, k, e, x) + "</div>" +
        '<div class="lf-tafel"><pre>' + (src ? lineBlocks(highlight(src)) : L ? "" : "Loading …") + "</pre></div>";
      if (!FL) {
        FL = window.AREA_FLOATING.attach({ box, head: box, host, skip: "button, a, label, input, .lf-tafel" });
        box.addEventListener("change", (ev) => {
          const o = ev.target.dataset && ev.target.dataset.opt;
          if (o === "unfold") unfolded = ev.target.checked; else if (o === "comments") comments = ev.target.checked;
          else if (o === "proof") { proof = ev.target.checked; if (proof && !window.LEAN_PROOFS) load(SRC_P, () => window.LEAN_PROOFS).then(() => { if (want) draw(); }, () => {}); }
          else return;
          if (want) draw();
        });
        box.addEventListener("click", (ev) => {
          if (ev.target.closest(".lf-zu")) { deps.onClose(); return; }

          const b = ev.target.closest("[data-tab]");
          if (b) deps.onTab(+b.dataset.tab);
        });
      }
      const was = box.hidden;
      box.hidden = false;
      if (was) box.classList.add("vorn");
      // opening: directly left of the info card, top edges aligned (todo B956, S397: „Lean direkt neben Info-Karte platzieren“)
      // also after a redraw that changes the width (the Lean text arrives later), as long as the user has not moved the window
      const p = FL.place(), still = p && auto && p.x === auto.x && p.y === auto.y;
      if (was || !p || still) placeBeside(p);
      // opened from the address before the info card is drawn: try again once the card stands
      if (was && !auto) requestAnimationFrame(() => setTimeout(() => { const q = FL.place(); if (!box.hidden && q && q.x === 12 && q.y === 12) placeBeside(q); }, 300));
      FL.clamp();
    }
    function placeBeside(p) {
      const q = besideCard();
      FL.place(q || p || { x: 12, y: 12 });
      FL.clamp();
      auto = q ? Object.assign({}, FL.place()) : null;
    }
    function besideCard() {
      const card = [...host.querySelectorAll(".infokarte")].find((c) => !c.hidden && c.offsetWidth > 0 && !c.classList.contains("ik-zusatz"));
      if (!card) return null;
      const hr = host.getBoundingClientRect(), cr = card.getBoundingClientRect();
      return { x: Math.max(0, cr.left - hr.left - box.offsetWidth - 8), y: Math.max(0, cr.top - hr.top) };
    }
    function show(o) {
      want = { t: o.t, tab: o.tab, concept: !!o.concept };
      draw();
      if (!window.LEAN_STATEMENTS || !loading[SRC_X]) ensure().then(() => { if (want) draw(); }, () => {});
    }
    function hide() { want = null; box.hidden = true; box.innerHTML = ""; }
    // "Show proof" on, from the link "⊢ Proof" of a formalized proof in the info card (todo B1175); the caller then shows the card
    function proofOn() {
      proof = true;
      if (!window.LEAN_PROOFS) load(SRC_P, () => window.LEAN_PROOFS).then(() => { if (want) draw(); }, () => {});
    }
    // the button "⊢ Lean" of the statement opens the card with "Show proof" off: from the statement and from "Read here" the card
    // is the same, only the switch differs (todo B1273; user, 15 December 2026: "Der show-Proof Schieber kann auch beim Statement
    // erscheinen, nur AUS")
    function proofOff() { proof = false; }
    return { show, hide, proofOn, proofOff, shown: () => !box.hidden, element: box };
  }
  window.AREA_LEAN_CARD = { create, declsOf, noteOf, titleOf, EXPLANATIONS, leanText, highlight, buttonHtml, ensure, flatView };
})();
