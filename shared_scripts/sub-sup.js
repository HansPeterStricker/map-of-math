// Indices and exponents written with _ and ^ in a text of the data ("I_r", "B^(2r)", "Nm_{K/Q}", "(a_ij)", "2^n", "|Δ|^1/2")
// become real sub- and superscripts (<sub>, <sup>), the rule of the project for HTML text (../../CLAUDE.md; todo B659). The one
// place of this conversion: tests/import-variants.js applies it to every new reconstruction, the migration of todo B659 applied it
// once to the files data/proof-variants.js. Not for LaTeX (the fields `formula`), which keeps _ and ^.
//
//   SUB_SUP.convert(text)                 the text with <sub>/<sup>; a text without _ or ^ comes back unchanged (also idempotent)
//   SUB_SUP.convertFields(o, fields)      converts in place every string (also in lists of strings) of the fields named in
//                                         `fields` at every depth of o (objects and lists); returns the number of changed texts
//
// The rule. An operator _ (sub) or ^ (sup) directly after a character that is not a space takes one argument:
//   X_{…}, X^{…}   the content of the balanced braces (converted itself: f_i^{p^μ} -> f<sub>i</sub><sup>p<sup>μ</sup></sup>)
//   X^(…), X_(…)   balanced parentheses: they are dropped when they only group (B^(2r) -> B<sup>2r</sup>, T^((p-1)/2) ->
//                  T<sup>(p-1)/2</sup>) and stay when they hold a single letter or digit, where they are part of the notation
//                  (the derivative φ^(k), the upper index J_i^(r) -> J<sub>i</sub><sup>(r)</sup>)
//   X^|…|          an absolute value or a cardinality without spaces ((−1)^|I| -> (−1)<sup>|I|</sup>)
//   X_y, X^y       a following token with an optional sign − or + (or ASCII -): digits (2^n, x^10), a fraction of digits
//                  of one digit each (|Δ|^1/2; π^4/384 is π<sup>4</sup>/384), ASCII letters of one case with digits after
//                  them (a_ij, M^rho, E^H1; T_pM -> T<sub>p</sub>M), a name of at least three letters with its bracket
//                  (E^Aut(E/F) -> E<sup>Aut(E/F)</sup>), a signed token with a digit denominator (π^−s/2 -> π<sup>−s/2</sup>), a single other symbol (ζ_ℓ, p^∞, (ℤ/mℤ)^×, g_*, Σ*_χ, R_∅, V^♮, f_!), or the sign alone (1^+)
// Arguments follow each other (p_i^(r), ℕ_0^n). Left as they stand: an operator after a space or at the start, an argument that
// contains < (it would read as the start of a tag), identifiers in code style (a word with an underscore between two runs of at least
// two letters, such as exists_unit or Nat.Prime.two_le, Lean declaration names), anything between backticks, inline TeX between
// dollar signs (the formulas of an idea, shared_scripts/idea-tex.js; todo B740), URLs, file names,
// HTML tags and character references.
//
// Classic script (window.SUB_SUP), no DOM, no dependencies; in Node also module.exports.
(function () {
  "use strict";
  const OPEN = { "{": "}", "(": ")" };
  const TAG = { _: "sub", "^": "sup" };
  const SIGN = /[−+\-±∓]/;
  // a word in code style: an underscore between two runs of at least two letters (exists_unit, two_le, sum_comm)
  const SNAKE = /[A-Za-z]{2}_[A-Za-z]{2}/;
  const FILE = /\.(js|json|jsonl|md|html|pdf|lean|txt|tex|png|svg)$/i;
  // the runs of the text that stay as they are: backticks, inline TeX $…$, URLs, tags, character references, and words in code
  // style or file names
  const KEEP = /`[^`]*`|\$[^$]+\$|https?:\/\/\S+|www\.\S+|<\/?(?:sub|sup|i|b|em|strong|br|a|span|code)\b[^<>]*>|&#?\w+;|[A-Za-z0-9_.'\/-]*_[A-Za-z0-9_.'\/-]*/g;

  // the index of the bracket that closes the one at i, or -1
  function closing(s, i) {
    const open = s[i], close = OPEN[open];
    let depth = 0;
    for (let j = i; j < s.length; j++) {
      if (s[j] === open) depth++;
      else if (s[j] === close && --depth === 0) return j;
    }
    return -1;
  }
  // the argument of an operator at s[i]: { arg (converted text), end (index after it) } or null
  function argument(s, i) {
    const c = s[i + 1];
    if (c === undefined) return null;
    if (c === "{" || c === "(") {
      const j = closing(s, i + 1);
      if (j < 0) return null;
      const inner = s.slice(i + 2, j);
      if (!inner.trim() || inner.includes("<")) return null;
      const keep = c === "(" && /^[\p{L}\p{N}]$/u.test(inner);
      return { arg: keep ? "(" + convert(inner) + ")" : convert(inner), end: j + 1 };
    }
    const rest = s.slice(i + 1);
    // a name of at least three letters applied to a bracket (E^Aut(E/F)) takes the bracket with it
    const fn = /^[A-Za-z]{3,}\(/.exec(rest);
    if (fn) {
      const j = closing(s, i + fn[0].length);
      if (j > 0 && !s.slice(i + 1, j).includes("<")) return { arg: convert(s.slice(i + 1, j + 1)), end: j + 1 };
    }
    let m = /^[−+\-]?\d\/\d(?![\d\/])/.exec(rest)
      || /^[−+\-][A-Za-z]+\d*\/\d+(?![\d\/])/.exec(rest)
      || /^[−+\-]?(?:[A-Z]+|[a-z]+)\d*/.exec(rest)
      || /^[−+\-]?\d+/.exec(rest);
    if (!m) {
      // a single symbol: a letter or digit outside ASCII with its combining marks, or one of ∞ × ∗ * † ′ ⊥ ∨ ∧ ⊗
      m = /^[−+\-]?(?:[\p{L}\p{N}][\p{M}]*|[∞×∗*†′⊥∨∧⊗•∅♮♭♯∘!])/u.exec(rest);
      // an absolute value or a cardinality: (−1)^|I|
      if (!m) m = /^\|[^|\s<]{1,12}\|/.exec(rest);
      // the sign alone (s → 1^+, A^±) before a space, a closing bracket, a punctuation mark or the end
      if (!m) m = /^[+\-−±∓](?=$|[\s()\]},.;:])/.exec(rest);
    }
    if (!m) return null;
    return { arg: m[0], end: i + 1 + m[0].length };
  }
  // converts one run of text without parts to keep
  function convertRun(s) {
    if (!/[_^]/.test(s)) return s;
    let out = "", i = 0;
    while (i < s.length) {
      const c = s[i];
      if ((c === "_" || c === "^") && i > 0 && !/\s/.test(s[i - 1]) && s[i - 1] !== "_" && s[i - 1] !== "^") {
        const a = argument(s, i);
        if (a) { out += `<${TAG[c]}>${a.arg}</${TAG[c]}>`; i = a.end; continue; }
      }
      out += c; i++;
    }
    return out;
  }
  function convert(text) {
    if (typeof text !== "string" || !/[_^]/.test(text)) return text;
    let out = "", last = 0;
    for (const m of text.matchAll(KEEP)) {
      const w = m[0];
      // a word with an underscore stays only in code style or as a file name; otherwise it is converted with the rest
      if (w.includes("_") && !w.startsWith("`") && !w.startsWith("$") && !w.startsWith("<") && !/^(https?:|www\.)/.test(w) && !SNAKE.test(w) && !FILE.test(w)) continue;
      out += convertRun(text.slice(last, m.index)) + w;
      last = m.index + w.length;
    }
    return out + convertRun(text.slice(last));
  }
  function convertFields(o, fields) {
    const want = new Set(fields);
    let n = 0;
    const walk = (x) => {
      if (Array.isArray(x)) { x.forEach(walk); return; }
      if (x === null || typeof x !== "object") return;
      for (const k of Object.keys(x)) {
        const v = x[k];
        if (want.has(k) && typeof v === "string") { const y = convert(v); if (y !== v) { x[k] = y; n++; } }
        else if (want.has(k) && Array.isArray(v) && v.every((e) => typeof e === "string")) {
          v.forEach((e, i) => { const y = convert(e); if (y !== e) { v[i] = y; n++; } });
        } else walk(v);
      }
    };
    walk(o);
    return n;
  }
  const api = { convert, convertFields };
  if (typeof window !== "undefined") window.SUB_SUP = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
