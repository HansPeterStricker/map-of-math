// Proof ideas with TeX formulas (todo B638; plan reports/B638 2026-11-23 Beweisideen mit TeX/plan.md). An idea (field `idea`
// of proofs in data/theorem-graph.js and of reconstructions and their intermediate results in data/proof-variants.js,
// DATENMODELL.md 2.3) is English text in which formulas stand as inline TeX between dollar signs: "Expand $(1 - p^{-s})^{-1}$
// as a geometric series". The one place of the rules: the mechanical conversion of the older form (Unicode and <sub>/<sup>),
// its inverse and the one drawer of idea text.
//
//   IDEA_TEX.convert(text, { katex }?)  -> the text with $…$ around every formula found; a text without a formula comes back
//                                          unchanged (byte-identical), a text that already contains $ too. Idempotent.
//                                          Needs KaTeX (option, window.katex, or the vendored copy in Node): a span that
//                                          KaTeX cannot render stays as it is.
//   IDEA_TEX.convertCounted(text, o)    -> { text, spans, left }: the same with the number of spans converted and of
//                                          candidate spans left as they are (no exact inverse or a KaTeX error)
//   IDEA_TEX.rich(text)                 -> the text with every $…$ replaced by Unicode with <sub>/<sup> (the inverse:
//                                          rich(convert(x)) === x for every x); for SVG text, plain contexts and hashes
//   IDEA_TEX.texToRich(tex)             -> the Unicode form of one TeX formula (also of hand-written TeX, as far as known)
//   IDEA_TEX.html(text, { cap }?)       -> HTML of an idea: the text escaped with <sub>/<sup> kept, every $…$ as KaTeX
//                                          (inline); without KaTeX or on an error the Unicode form of that span. cap: the
//                                          first letter capital (Grundsatzentscheidung of graphs/CLAUDE.md) unless the idea
//                                          starts with a formula, whose letters keep their case (a variable is not a word)
//   IDEA_TEX.problems(text, { katex }?) -> the problems of the TeX in a text: an odd number of $, an empty $$, a span KaTeX
//                                          cannot render (data checks check-theorems.js, check-proof-variants.js)
//
// The rule of the conversion (conservative; words are never changed):
//   - tokens of a formula: a single ASCII letter (with combining accents), digits, Greek letters, the letters of the
//     alphabets ℤ 𝔭 𝒪 𝓕 𝐗 and a few others (ℓ ∞ ℵ ħ), operators, relations, arrows, brackets, <sub>/<sup> whose whole
//     content is a formula, primes, known function names (log, Hom, GL …), dx, and spaces between them
//   - a span is converted only when it contains a clear sign of a formula (an index, an exponent, a Greek letter, a letter of
//     a special alphabet, an operator, a relation); a single letter or number alone stays text
//   - a span stays text when it touches a word (a letter or digit, an apostrophe, a hyphen before it), and a span of a single
//     token stays text before a hyphen ("Γ-function"; "ℤ<sub>p</sub>-module" is converted)
//   - other words end a span; a span does not begin or end with an operator or relation (unary −, ± and prefix operators
//     excepted); commas split a span outside brackets; unmatched brackets split it; two operands separated by a space
//     ("a ℤ") split it
//   - a superscript "th", "st", "nd", "rd" (an ordinal) is text
//   - a span is converted only when texToRich of its TeX gives exactly the original span and KaTeX renders it
// Classic script (window.IDEA_TEX), no DOM; in Node also module.exports.
(function () {
  "use strict";
  const W = typeof window !== "undefined" ? window : globalThis;
  // ------------------------------------------------------------------ the table of single characters
  // cls: L operand (a letter-like sign), O binary operator, U operator that may stand first (−, ±), R relation or arrow,
  // P prefix operator (big operators, ¬, ∀, ∂ …), Q postfix sign (primes, !, °), OPEN, CLOSE, BAR, D dots (weak)
  const FWD = new Map();
  const put = (cls, pairs) => pairs.trim().split(/\s+/).forEach((p) => { const i = p.indexOf("="); FWD.set(p.slice(0, i), { tex: p.slice(i + 1), cls }); });
  put("L", "α=\\alpha β=\\beta γ=\\gamma δ=\\delta ε=\\varepsilon ϵ=\\epsilon ζ=\\zeta η=\\eta θ=\\theta ϑ=\\vartheta ι=\\iota κ=\\kappa " +
    "λ=\\lambda μ=\\mu ν=\\nu ξ=\\xi π=\\pi ϖ=\\varpi ρ=\\rho ϱ=\\varrho σ=\\sigma ς=\\varsigma τ=\\tau υ=\\upsilon φ=\\varphi ϕ=\\phi " +
    "χ=\\chi ψ=\\psi ω=\\omega Γ=\\Gamma Δ=\\Delta Θ=\\Theta Λ=\\Lambda Ξ=\\Xi Υ=\\Upsilon Φ=\\Phi Ψ=\\Psi Ω=\\Omega " +
    "ℓ=\\ell ∞=\\infty ∅=\\emptyset ℵ=\\aleph ħ=\\hbar ı=\\imath ℘=\\wp ⊤=\\top □=\\Box △=\\triangle");
  put("P", "Σ=\\Sigma Π=\\Pi ∑=\\sum ∏=\\prod ∫=\\int ∬=\\iint ∮=\\oint ⋂=\\bigcap ⋃=\\bigcup ⋁=\\bigvee ⨁=\\bigoplus " +
    "#=\\# ¬=\\neg ∀=\\forall ∃=\\exists ∂=\\partial ∇=\\nabla ∠=\\angle");
  put("O", "+=+ /=/ *=* ·=\\cdot ×=\\times ∘=\\circ ⊗=\\otimes ⊕=\\oplus ⊖=\\ominus ⊠=\\boxtimes ∗=\\ast ⋆=\\star ∩=\\cap " +
    "∪=\\cup ∖=\\setminus ∧=\\wedge ∨=\\vee ⊔=\\sqcup ⋊=\\rtimes ⋉=\\ltimes •=\\bullet");
  put("U", "−=- ±=\\pm ∓=\\mp");
  put("R", "<=< >=> ≤=\\le ≥=\\ge ≠=\\ne ≡=\\equiv ≢=\\not\\equiv ≅=\\cong ≃=\\simeq ≈=\\approx ∼=\\sim ≁=\\nsim ≪=\\ll ≫=\\gg " +
    "≲=\\lesssim ≺=\\prec ≻=\\succ ≼=\\preccurlyeq ⪯=\\preceq ∝=\\propto ≍=\\asymp ∈=\\in ∉=\\notin ∋=\\ni ⊆=\\subseteq " +
    "⊂=\\subset ⊇=\\supseteq ⊃=\\supset ⊊=\\subsetneq ⊄=\\not\\subset ⊑=\\sqsubseteq ⊢=\\vdash ⊬=\\nvdash ⊨=\\models ⊩=\\Vdash " +
    "∣=\\mid ∤=\\nmid ⊥=\\perp ≰=\\nleq ⊴=\\trianglelefteq ⊵=\\trianglerighteq ⋔=\\pitchfork " +
    "→=\\to ←=\\gets ↦=\\mapsto ⇒=\\Rightarrow ⇔=\\Leftrightarrow ↔=\\leftrightarrow ↪=\\hookrightarrow ↓=\\downarrow " +
    "↑=\\uparrow ⇉=\\rightrightarrows");
  FWD.set("=", { tex: "=", cls: "R" });
  put("Q", "′=' ″='' ‴=''' !=! °=^\\circ †=\\dagger ♭=\\flat ♯=\\sharp ♮=\\natural");
  put("OPEN", "(=( [=[ {=\\{ ⟨=\\langle ⌊=\\lfloor ⌈=\\lceil ⌜=\\ulcorner");
  put("CLOSE", ")=) ]=] }=\\} ⟩=\\rangle ⌋=\\rfloor ⌉=\\rceil ⌝=\\urcorner");
  put("BAR", "|=| ‖=\\|");
  put("D", "…=\\ldots ⋯=\\cdots");
  // fractions and Unicode super- and subscripts (written without braces, so that the inverse tells them from <sup>/<sub>)
  const FRAC = { "½": "1/2", "¼": "1/4", "¾": "3/4", "⅓": "1/3", "⅔": "2/3" };
  for (const [c, f] of Object.entries(FRAC)) FWD.set(c, { tex: `\\tfrac{${f[0]}}{${f[2]}}`, cls: "L" });
  const SUPC = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "ⁿ": "n", "ⁱ": "i", "ᵖ": "p" };
  const SUBC = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9" };
  for (const [c, x] of Object.entries(SUPC)) FWD.set(c, { tex: "^" + x, cls: "Q" });
  for (const [c, x] of Object.entries(SUBC)) FWD.set(c, { tex: "_" + x, cls: "Q" });
  // the alphabets: [command, capitals, small letters]; the holes of the blocks are the older letterlike symbols
  const ALPHA = [
    ["mathbb", 0x1d538, null, { C: "ℂ", H: "ℍ", N: "ℕ", P: "ℙ", Q: "ℚ", R: "ℝ", Z: "ℤ" }],
    ["mathfrak", 0x1d504, 0x1d51e, { C: "ℭ", H: "ℌ", I: "ℑ", R: "ℜ", Z: "ℨ" }],
    ["mathcal", 0x1d49c, null, { B: "ℬ", E: "ℰ", F: "ℱ", H: "ℋ", I: "ℐ", L: "ℒ", M: "ℳ", R: "ℛ" }],
    ["mathscr", 0x1d4d0, null, {}],
    ["mathbf", 0x1d400, 0x1d41a, {}],
  ];
  const ALPHA_REV = {};
  ALPHA.forEach(([cmd, cap, small, holes]) => {
    ALPHA_REV[cmd] = {};
    for (let i = 0; i < 26; i++) {
      const L = String.fromCharCode(65 + i), l = String.fromCharCode(97 + i);
      const cc = holes[L] || String.fromCodePoint(cap + i);
      FWD.set(cc, { tex: `\\${cmd}{${L}}`, cls: "L" }); ALPHA_REV[cmd][L] = cc;
      if (small) { const sc = String.fromCodePoint(small + i); FWD.set(sc, { tex: `\\${cmd}{${l}}`, cls: "L" }); ALPHA_REV[cmd][l] = sc; }
    }
  });
  FWD.set("Ш", { tex: "\\text{Ш}", cls: "L" });
  // combining accents after a letter
  const ACCENT = { "\u0304": "bar", "\u0305": "overline", "\u0302": "hat", "\u0303": "tilde", "\u0307": "dot", "\u0308": "ddot", "\u030C": "check", "\u030A": "mathring", "\u20D7": "vec" };
  const ACCENT_REV = Object.fromEntries(Object.entries(ACCENT).map(([c, n]) => [n, c]));
  // function names: KaTeX commands and names set upright with \operatorname
  const BUILTIN = "log ln lg exp sin cos tan sec csc cot sinh cosh tanh arcsin arccos arctan lim limsup liminf sup inf max min deg det dim ker gcd arg Pr".split(" ");
  const NAMED = "Hom End Aut Gal Spec Proj Tr tr rank rk ord Pic Cl Frac Ext Tor Sym Res Ind Li li Var vol sgn Frob Nm lcm GL SL PGL PSL SO SU Sp Mat Re Im Ker Coker coker supp Supp Br Sel disc Disc diag Out Inn Stab Ann Jac Alb Lie".split(" ");
  const FN = new Map(BUILTIN.map((w) => [w, "\\" + w]).concat(NAMED.map((w) => [w, `\\operatorname{${w}}`]), [["mod", "\\bmod"]]));
  const DIFF = new Set("dx dy dz dt ds du dv dw dr".split(" "));
  const ORDINAL = new Set(["th", "st", "nd", "rd"]);
  // labels in indices and exponents that are set upright: listed short ones, lowercase words of at least four letters, capitals
  // of at least three letters, a capital followed by small letters
  const LABELS = new Set("dR PL RG II op alg reg top odd tors tor an et ab sep ur nr sym red cris crys sing new old cusp univ fin Sk".split(" "));
  const uprightLabel = (w) => LABELS.has(w) || /^[a-z]{4,}$/.test(w) || /^[A-Z]{3,}$/.test(w) || /^[A-Z][a-z]+$/.test(w);
  // the inverse of the single commands
  const REV = new Map();
  for (const [c, x] of FWD) if (/^\\[A-Za-z]+(\\[A-Za-z]+)?$/.test(x.tex) && !REV.has(x.tex)) REV.set(x.tex, c);
  for (const [w, t] of FN) REV.set(t.startsWith("\\operatorname") ? null : t, w);
  REV.delete(null);
  const FRAC_REV = Object.fromEntries(Object.entries(FRAC).map(([c, f]) => [f, c]));
  const SUPC_REV = Object.fromEntries(Object.entries(SUPC).map(([c, x]) => [x, c]));
  const SUBC_REV = Object.fromEntries(Object.entries(SUBC).map(([c, x]) => [x, c]));

  // ------------------------------------------------------------------ the inverse: TeX -> Unicode with <sub>/<sup>
  // the control symbols (a backslash and one sign); spacing commands give nothing
  const SYMBOL2 = { "\\{": "{", "\\}": "}", "\\|": "‖", "\\#": "#", "\\ ": " ", "\\,": "", "\\;": "", "\\!": "", "\\:": "" };
  function texToRich(t) {
    t = String(t);
    let i = 0, out = "";
    const n = t.length;
    // the content of the group that opens at i (t[i] === "{"), i behind its "}"
    const group = () => {
      let d = 0, j = i;
      for (; j < n; j++) { if (t[j] === "\\") { j++; continue; } if (t[j] === "{") d++; else if (t[j] === "}" && --d === 0) break; }
      const g = t.slice(i + 1, j); i = j + 1; return g;
    };
    const word = () => { const m = /^\\([A-Za-z]+)/.exec(t.slice(i)); if (!m) return null; i += m[0].length; return m[1]; };
    const arg = () => { while (t[i] === " ") i++; if (t[i] === "{") return group(); if (t[i] === "\\") { const s = i, w = word(); return w ? t.slice(s, i) : t[i++]; } return t[i++] || ""; };
    while (i < n) {
      const c = t[i];
      if (c === "\\") {
        const w = word();
        if (w === null) { const two = t.slice(i, i + 2); i += 2; out += Object.prototype.hasOwnProperty.call(SYMBOL2, two) ? SYMBOL2[two] : two; continue; }
        if (w === "not") { const s = i, w2 = word(); const k = "\\not" + (w2 ? "\\" + w2 : ""); if (REV.has(k)) { out += REV.get(k); continue; } i = s; out += "\u0338"; continue; }
        if (ALPHA_REV[w]) { const a = arg(); out += ALPHA_REV[w][a] || a; continue; }
        if (w === "operatorname" || w === "mathrm" || w === "text" || w === "textrm" || w === "mathit") { out += texToRich(arg()); continue; }
        if (ACCENT_REV[w]) { out += (texToRich(arg()) + ACCENT_REV[w]).normalize("NFC"); continue; }
        if (w === "sqrt") { let three = false; if (t[i] === "[") { const j = t.indexOf("]", i); three = t.slice(i + 1, j).trim() === "3"; i = j + 1; } out += (three ? "∛" : "√") + texToRich(arg()); continue; }
        if (w === "tfrac" || w === "frac" || w === "dfrac") { const a = texToRich(arg()), b = texToRich(arg()); out += FRAC_REV[a + "/" + b] || `${a}/${b}`; continue; }
        if (w === "left" || w === "right" || w === "big" || w === "Big" || w === "bigl" || w === "bigr" || w === "displaystyle") continue;
        out += REV.has("\\" + w) ? REV.get("\\" + w) : w === "cdotp" ? "·" : w === "dots" ? "…" : w === "colon" ? ":" : w === "quad" || w === "qquad" ? " " : "\\" + w;
        continue;
      }
      if (c === "{") { out += texToRich(group()); continue; }
      if (c === "^" || c === "_") {
        i++;
        const tag = c === "^" ? "sup" : "sub";
        if (t[i] === "{") { out += `<${tag}>${texToRich(group())}</${tag}>`; continue; }
        if (t[i] === "\\") { const w = word(); if (c === "^" && w === "circ") { out += "°"; continue; } out += `<${tag}>${texToRich("\\" + (w || ""))}</${tag}>`; continue; }
        const ch = t[i++] || "", u = (c === "^" ? SUPC_REV : SUBC_REV)[ch];
        out += u || `<${tag}>${texToRich(ch)}</${tag}>`;
        continue;
      }
      if (c === "'") { let k = 0; while (t[i] === "'") { k++; i++; } out += k <= 3 ? ["′", "″", "‴"][k - 1] : "′".repeat(k); continue; }
      if (c === "-") { out += "−"; i++; continue; }
      out += c; i++;
    }
    return out;
  }

  // ------------------------------------------------------------------ the conversion
  const LATIN = /^[A-Za-zÀ-ÖØ-öø-ɏḀ-ỿ](?:[A-Za-zÀ-ÖØ-öø-ɏḀ-ỿ]|[\u0300-\u036F])*/;
  const MARKS = /^[\u0300-\u036F\u20D0-\u20FF]+/;
  // the tag <sub>/<sup> at i and the index behind its closing tag, or null
  function tagAt(s, i) {
    const m = /^<(sub|sup)>/.exec(s.slice(i, i + 5));
    if (!m) return null;
    const re = /<(\/?)(sub|sup)>/g;
    re.lastIndex = i;
    const stack = [];
    let x;
    while ((x = re.exec(s))) {
      if (!x[1]) stack.push(x[2]);
      else { if (stack.pop() !== x[2]) return null; if (!stack.length) return { name: m[1], inner: s.slice(i + 5, x.index), end: x.index + x[0].length }; }
    }
    return null;
  }
  // tokens { k, cls, tex, start, end }; k: sp, brk, var, num, sym, fn, dd, sub, sup. Inner (the content of <sub>/<sup>): words
  // of letters are allowed (upright), a break gives null.
  function tokenize(s, inner) {
    const out = [];
    let i = 0;
    const push = (k, cls, tex, end) => { out.push({ k, cls, tex, start: i, end }); i = end; };
    while (i < s.length) {
      const rest = s.slice(i), c = String.fromCodePoint(s.codePointAt(i));
      let m;
      if ((m = /^\s+/.exec(rest))) { push("sp", "sp", m[0], i + m[0].length); continue; }
      if (rest[0] === "<") {
        const tg = tagAt(s, i);
        if (tg) {
          const inn = tg.inner.trim() && tg.inner === tg.inner.trim() && !ORDINAL.has(tg.inner) ? tokenize(tg.inner, true) : null;
          const base = [...out].reverse().find((x) => x.k !== "sub" && x.k !== "sup");
          const prev = out[out.length - 1];
          const itex = inn ? emit(inn, 0, inn.length) : null;
          if (itex !== null && prev && prev.k !== "sp" && prev.k !== "brk") { push(tg.name, tg.name, (tg.name === "sub" ? "_{" : "^{") + itex + "}", tg.end); out[out.length - 1].base = base ? base.cls : null; continue; }
          if (inner) return null;
          push("brk", "brk", "", tg.end);
          continue;
        }
        if ((m = /^<\/?[A-Za-z][^<>]*>/.exec(rest))) { if (inner) return null; push("brk", "brk", "", i + m[0].length); continue; }
      }
      if ((m = /^\d+(?:\.\d+)?/.exec(rest))) { push("num", "num", m[0], i + m[0].length); continue; }
      if ((m = LATIN.exec(rest))) {
        const w = m[0], d = w.normalize("NFD"), letters = d.replace(/[\u0300-\u036F]/g, "");
        if (/^[A-Za-z]$/.test(letters) && w.length > 1 || (/^[A-Za-z]$/.test(letters) && d !== w)) {
          // a single letter with accents, combining or precomposed; the inverse writes the composed form where one exists
          // (texToRich), so only that form is converted
          const marks = d.slice(1);
          if (w.normalize("NFC") === w && [...marks].every((x) => ACCENT[x])) { let tex = d[0]; for (const x of marks) tex = `\\${ACCENT[x]}{${tex}}`; push("var", "L", tex, i + w.length); continue; }
        } else if (/^[A-Za-z]$/.test(w)) { push("var", "L", w, i + 1); continue; }
        else if (/^[A-Za-z]+$/.test(w)) {
          if (FN.has(w)) { push("fn", w === "mod" ? "O" : "F", FN.get(w), i + w.length); continue; }
          if (DIFF.has(w)) { push("dd", "L", w, i + w.length); continue; }
          // in an index or exponent: a label upright (B<sub>dR</sub>, χ<sub>top</sub>, ‖f‖<sub>BMO</sub>), a product of
          // variables italic (e<sup>inx</sup>, e<sup>zT</sup>)
          if (inner && !ORDINAL.has(w)) { push("var", "L", uprightLabel(w) ? `\\mathrm{${w}}` : w, i + w.length); continue; }
        }
        if (inner) return null;
        push("brk", "brk", "", i + w.length);
        continue;
      }
      // a precomposed Greek letter with an accent (ᾱ)
      const dc = c.normalize("NFD");
      if (!FWD.get(c) && dc.length > 1 && FWD.get(dc[0]) && FWD.get(dc[0]).cls === "L" && [...dc.slice(1)].every((x) => ACCENT[x])) {
        let tex = FWD.get(dc[0]).tex;
        for (const x of dc.slice(1)) tex = `\\${ACCENT[x]}{${tex}}`;
        push("sym", "L", tex, i + c.length);
        continue;
      }
      const f = FWD.get(c);
      if (f) {
        let end = i + c.length, tex = f.tex;
        const mk = MARKS.exec(s.slice(end));
        if (mk) {
          if (f.cls !== "L" || ![...mk[0]].every((x) => ACCENT[x])) { if (inner) return null; push("brk", "brk", "", end + mk[0].length); continue; }
          for (const x of mk[0]) tex = `\\${ACCENT[x]}{${tex}}`;
          end += mk[0].length;
        }
        push(c === "√" ? "sqrt" : "sym", f.cls, tex, end);
        continue;
      }
      if (c === "√" || c === "∛") { push("sqrt", "P", c === "√" ? "\\sqrt" : "\\sqrt[3]", i + 1); continue; }
      if (c === ",") { push("sym", "C", ",", i + 1); continue; }
      if (inner) return null;
      push("brk", "brk", "", i + c.length);
    }
    return out;
  }
  // the TeX of tokens a..b-1: original spaces, a control word directly before a letter in braces, √ with its argument
  function emit(T, a, b) {
    let out = "";
    for (let j = a; j < b; j++) {
      const x = T[j];
      if (x.k === "sqrt") {
        const y = T[j + 1];
        if (!y || y.start !== x.end) return null;
        let e = j + 2;
        if (y.cls === "OPEN") { let d = 0; for (e = j + 1; e < b; e++) { if (T[e].cls === "OPEN") d++; else if (T[e].cls === "CLOSE" && --d === 0) break; } e++; if (e > b) return null; }
        else if (y.cls === "U") { const z = T[j + 2]; if (!z || z.start !== y.end || !(z.k === "var" || z.k === "num" || (z.k === "sym" && z.cls === "L"))) return null; e = j + 3; }
        else if (!(y.k === "var" || y.k === "num" || (y.k === "sym" && y.cls === "L"))) return null;
        if (T[e] && (T[e].k === "sub" || T[e].k === "sup") && T[e].start === T[e - 1].end) return null;
        const inner = emit(T, j + 1, e);
        if (inner === null) return null;
        out += `${x.tex}{${inner}}`;
        j = e - 1;
        continue;
      }
      let tex = x.tex;
      const next = T[j + 1];
      if (/\\[A-Za-z]+$/.test(tex) && next && next.start === x.end && next.k !== "sp" && /^[A-Za-z]/.test(next.tex)) tex = `{${tex}}`;
      out += tex;
    }
    return out;
  }
  let KATEX = null;
  function katexOf(o) {
    if (o && o.katex) return o.katex;
    if (W.katex) return W.katex;
    if (KATEX) return KATEX;
    if (typeof require === "function") { try { KATEX = require("../vendor/katex-0.16.9/katex.min.js"); } catch (e) { KATEX = null; } }
    return KATEX;
  }
  const renders = (K, tex) => { try { K.renderToString(tex, { throwOnError: true, strict: "error" }); return true; } catch (e) { return false; } };
  const STRONG = new Set(["O", "U", "R", "P", "Q", "BAR"]);
  const opEnd = (x) => x.k === "var" || x.k === "num" || (x.k === "sym" && (x.cls === "L" || x.cls === "Q" || x.cls === "CLOSE")) || ((x.k === "sub" || x.k === "sup") && x.base !== "P" && x.base !== "F");
  const opStart = (x) => x.k === "var" || x.k === "num" || x.k === "sqrt" || (x.k === "sym" && (x.cls === "L" || x.cls === "OPEN" || x.cls === "P"));
  function convertCounted(text, o) {
    const s = String(text == null ? "" : text);
    if (s.indexOf("$") >= 0) return { text: s, spans: 0, left: 0 };
    const K = katexOf(o);
    if (!K) throw new Error("IDEA_TEX.convert needs KaTeX");
    const T = tokenize(s, false), spans = [];
    let left = 0;
    // the runs without a break, split at commas outside brackets and between two operands separated by a space
    const segs = [];
    let cur = [], depth = 0;
    const close = () => { if (cur.length) segs.push(cur); cur = []; depth = 0; };
    T.forEach((x, j) => {
      if (x.k === "brk") { close(); return; }
      if (x.cls === "OPEN") depth++;
      if (x.cls === "CLOSE") depth--;
      if (x.cls === "C" && depth <= 0) { close(); return; }
      if (x.k === "sp") {
        const p = cur.map((y) => y.x).filter((y) => y.k !== "sp").pop(), q = T.slice(j + 1).find((y) => y.k !== "sp");
        // not after a quantifier with its variable (∃x φ(x)) and not before an opening bracket (b (mod n))
        const solid = cur.map((y) => y.x).filter((y) => y.k !== "sp"), pp = solid[solid.length - 2];
        const quantified = pp && (pp.tex === "\\exists" || pp.tex === "\\forall") && pp.end === p.start;
        const article = p && p.k === "var" && /^(a|A|I)$/.test(p.tex) && solid.length === 1;
        if (p && q && q.k !== "brk" && (q.cls !== "OPEN" || article) && !quantified && opEnd(p) && opStart(q)) { close(); return; }
      }
      cur.push({ x, j });
    });
    close();
    const work = segs.map((sg) => sg.map((y) => y.j));
    while (work.length) {
      let idx = work.shift();
      const tk = (n) => T[idx[n]];
      // trim: spaces; at the start commas, operators and relations (not U, P); at the end commas, operators, relations, P, U, OPEN
      // an operator or relation cut off at an end means that the formula goes on in words ("r = a − qb"): the span stays text
      let changed = true, cut = false;
      while (changed && idx.length) {
        changed = false;
        const a = tk(0), z = tk(idx.length - 1);
        if (a.k === "sp" || a.cls === "C" || a.cls === "O" || a.cls === "R" || a.cls === "CLOSE" || a.k === "sub" || a.k === "sup") { cut = cut || a.cls === "O" || a.cls === "R"; idx = idx.slice(1); changed = true; continue; }
        if (z.k === "sp" || z.cls === "C" || z.cls === "O" || z.cls === "R" || z.cls === "P" || z.cls === "U" || z.cls === "OPEN" || z.k === "sqrt" || z.cls === "F") { cut = cut || ["O", "R", "P", "U"].includes(z.cls) || z.k === "sqrt"; idx = idx.slice(0, -1); changed = true; }
      }
      if (!idx.length) continue;
      if (cut) { left++; continue; }
      // unmatched brackets split the span
      const stack = [];
      let bad = -1;
      for (let n = 0; n < idx.length; n++) { const c = tk(n).cls; if (c === "OPEN") stack.push(n); else if (c === "CLOSE") { if (!stack.length) { bad = n; break; } stack.pop(); } }
      if (bad < 0 && stack.length) bad = stack[0];
      if (bad >= 0) { work.unshift(idx.slice(0, bad), idx.slice(bad + 1)); continue; }
      const toks = idx.map((n) => T[n]), solid = toks.filter((x) => x.k !== "sp");
      // bars: those not between two spaces (absolute values, norms) come in pairs; a lone one ("|Sing X|" cut by a word) leaves
      // the span as text
      const spaced = (n) => n > 0 && n < idx.length - 1 && tk(n - 1).k === "sp" && tk(n + 1).k === "sp";
      if (["|", "\\|"].some((b) => idx.filter((m, n) => tk(n).tex === b && !spaced(n)).length % 2)) { left++; continue; }
      const strong = solid.some((x) => STRONG.has(x.cls) || x.k === "sub" || x.k === "sup" || x.k === "sqrt" || (x.k === "sym" && x.cls === "L") || (x.k === "var" && x.tex.length > 1)) ||
        (solid.some((x) => x.cls === "F") && solid.length > 1) ||
        // a letter applied to an argument: f(x), L(E, s)
        idx.some((m, n) => n < idx.length - 1 && tk(n).k === "var" && tk(n + 1).tex === "(" && tk(n + 1).start === tk(n).end);
      if (!strong) continue;
      const start = toks[0].start, end = toks[toks.length - 1].end;
      const before = s.slice(0, start), after = s.slice(end);
      const touches = /[\p{L}\p{N}_'’\-]$/u.test(before) || /^[\p{L}\p{N}_'’]/u.test(after) || /^<su[bp]>/.test(after) || /<\/su[bp]>$/.test(before) || /[)\]⟩]$/.test(before) || /^[([⟨]/.test(after) || /^[\u0300-\u036F]/.test(after) ||
        (/^-\p{L}/u.test(after) && solid.length < 2);
      // a sign − or ± at the start, followed by a space, after an operand in words ("(pq − 1)") is a binary operator: the
      // formula began earlier; an attached sign is unary ("slope −γ")
      if (solid[0].cls === "U" && toks[1] && toks[1].k === "sp" && /[\p{L}\p{N})\]]$/u.test(before.replace(/\s+$/, ""))) { left++; continue; }
      if (touches) {
        // a span in brackets that touches a word: the content of the brackets alone
        if (solid.length > 2 && toks[0].cls === "OPEN" && toks[toks.length - 1].cls === "CLOSE") work.unshift(idx.slice(1, -1));
        else left++;
        continue;
      }
      const tex = emit(T, idx[0], idx[idx.length - 1] + 1);
      if (tex === null || texToRich(tex) !== s.slice(start, end) || !renders(K, tex)) { left++; continue; }
      spans.push({ start, end, tex });
    }
    if (!spans.length) return { text: s, spans: 0, left };
    spans.sort((p, q) => p.start - q.start);
    let out = "", at = 0;
    spans.forEach((x) => { out += s.slice(at, x.start) + "$" + x.tex + "$"; at = x.end; });
    out += s.slice(at);
    return { text: out, spans: spans.length, left };
  }
  const convert = (text, o) => convertCounted(text, o).text;
  // the parts of a text: [{ math: false, text }, { math: true, tex }]; an unmatched $ stays text
  function parts(text) {
    const s = String(text == null ? "" : text), out = [];
    const re = /\$([^$]+)\$/g;
    let at = 0, m;
    while ((m = re.exec(s))) { if (m.index > at) out.push({ math: false, text: s.slice(at, m.index) }); out.push({ math: true, tex: m[1] }); at = m.index + m[0].length; }
    if (at < s.length) out.push({ math: false, text: s.slice(at) });
    return out;
  }
  const rich = (text) => { const s = String(text == null ? "" : text); return s.indexOf("$") < 0 ? s : parts(s).map((p) => (p.math ? texToRich(p.tex) : p.text)).join(""); };
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const richHtml = (s) => esc(s).replace(/&lt;(\/?)(sub|sup)&gt;/g, "<$1$2>");
  const capFirst = (x) => String(x).replace(/^((?:<[^>]+>|\s)*)([a-z])/, (m, pre, c) => pre + c.toUpperCase());
  const CACHE = new Map();
  function texHtml(tex) {
    const K = W.katex;
    if (!K) return richHtml(texToRich(tex));
    if (CACHE.has(tex)) return CACHE.get(tex);
    let h;
    try { h = K.renderToString(tex, { throwOnError: true, strict: "ignore" }); } catch (e) { h = richHtml(texToRich(tex)); }
    if (CACHE.size > 5000) CACHE.clear();
    CACHE.set(tex, h);
    return h;
  }
  function html(text, o) {
    const ps = parts(text);
    if (o && o.cap && ps.length && !ps[0].math) ps[0] = { math: false, text: capFirst(ps[0].text) };
    return ps.map((p) => (p.math ? texHtml(p.tex) : richHtml(p.text))).join("");
  }
  function problems(text, o) {
    const s = String(text == null ? "" : text), out = [];
    if (s.indexOf("$") < 0) return out;
    if ((s.match(/\$/g) || []).length % 2) out.push("odd number of $");
    if (/\$\$/.test(s)) out.push("empty $$ or display math");
    const K = katexOf(o);
    parts(s).filter((p) => p.math).forEach((p) => { if (K && !renders(K, p.tex)) out.push(`KaTeX cannot render $${p.tex}$`); });
    return out;
  }
  const API = { convert, convertCounted, rich, texToRich, html, problems, parts };
  W.IDEA_TEX = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})();
