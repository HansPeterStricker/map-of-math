// The year of an entity (todo B350; graphs/DATENMODELL.md 2.9): the one place that reads, checks and shows a value of the fields
// `year` and `stated`. A value is a period from an earliest to a latest year in which the dated event surely lies:
//   1854, -300            an exact year (an integer, not 0, from -3000; negative years are BC)
//   "183X"                a decade (1830–1839), only for the years 1000 to 2099
//   "18XX"                a century (1800–1899), only for the years 1000 to 2099
//   "1830/1854"           a period a/b with integers a < b ("-600/-300", "-50/30")
// The latest year of an exact year or a period a/b lies not after the current year; a decade or century may not begin after it.
// mid(v) is the middle of the period, the year by which the timeline of areas.html counts an entity as known (todo B470).
// yearsIn(text) reads the years an English remark (the field `yearNote`) names; a heuristic for the plausibility rules
// (shared_scripts/plausibility.js; todo B863, task P), never a value of `year`.
// Classic script (window.DATING), no DOM; the Node scripts load it with `run` from tests/register.js.
(function () {
  "use strict";
  const MIN = -3000;
  const DECADE = /^(\d{3})X$/, CENTURY = /^(\d{2})XX$/, PERIOD = /^(-?\d+)\/(-?\d+)$/;
  const thisYear = () => new Date().getFullYear();

  // { from, to, form } or a message; no exceptions
  function read(v, now) {
    if (now == null) now = thisYear();
    if (v === undefined || v === null) return "no value";
    if (typeof v === "number") {
      if (!Number.isInteger(v)) return "not an integer year";
      if (v === 0) return "year 0 does not exist";
      if (v < MIN) return "before " + MIN;
      if (v > now) return "after the current year";
      return { from: v, to: v, form: "year" };
    }
    if (typeof v !== "string") return "neither a number nor a string";
    if (/^-?\d+$/.test(v)) return "an exact year is a number, not a string";
    let m = DECADE.exec(v);
    if (m) {
      const from = +m[1] * 10;
      if (from < 1000) return "decades only from 1000";
      if (from > now) return "decade after the current year";
      return { from, to: from + 9, form: "decade" };
    }
    m = CENTURY.exec(v);
    if (m) {
      const from = +m[1] * 100;
      if (from < 1000) return "centuries only from 1000";
      if (from > now) return "century after the current year";
      return { from, to: from + 99, form: "century" };
    }
    m = PERIOD.exec(v);
    if (m) {
      const from = +m[1], to = +m[2];
      if (from === 0 || to === 0) return "year 0 does not exist";
      if (from < MIN) return "before " + MIN;
      if (from >= to) return "from not before to";
      if (to > now) return "after the current year";
      return { from, to, form: "period" };
    }
    return "unknown form (allowed: 1854, -300, \"183X\", \"18XX\", \"1830/1854\")";
  }

  const parse = (v) => { const r = read(v); return typeof r === "string" ? null : { from: r.from, to: r.to }; };
  const problem = (v, now) => { const r = read(v, now); return typeof r === "string" ? r : null; };
  const width = (v) => { const p = parse(v); return p ? p.to - p.from : null; };
  // the middle of the period, null without a valid year (the timeline of areas.html, todo B470: "Nimm einfach die Mitte")
  const mid = (v) => { const p = parse(v); return p ? (p.from + p.to) / 2 : null; };

  const ordinal = (k) => k + (k % 100 >= 11 && k % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][k % 10] || "th");
  const plain = (y) => (y < 0 ? -y + " BC" : String(y));
  function format(v) {
    if (v === undefined || v === null) return "";
    const r = read(v);
    if (typeof r === "string") return String(v);
    if (r.form === "year") return plain(r.from);
    if (r.form === "decade") return r.from + "s";
    if (r.form === "century") return ordinal(r.from / 100 + 1) + " century";
    if (r.to < 0) return -r.from + "–" + -r.to + " BC";
    if (r.from < 0) return -r.from + " BC – AD " + r.to;
    return r.from + "–" + r.to;
  }

  // the year that holds for proof j of statement t: its own year, else the year of t if j is the only proof of t without year
  function proofYear(t, j) {
    const ps = (t && t.proofs) || [], p = ps[j];
    if (!p) return undefined;
    if (p.year !== undefined && p.year !== null) return p.year;
    const without = ps.filter((q) => q && (q.year === undefined || q.year === null)).length;
    return without === 1 ? t.year : undefined;
  }

  // range [a, b] (or { a, b, uncertain }) with ±Infinity for open ends; sure: a ≤ from and to ≤ b; uncertain: the period
  // touches the range. A value without valid year never passes.
  function passes(range, v, uncertain) {
    const a = Array.isArray(range) ? range[0] : range.a, b = Array.isArray(range) ? range[1] : range.b;
    if (uncertain === undefined && !Array.isArray(range)) uncertain = !!range.uncertain;
    const p = parse(v);
    if (!p) return false;
    return uncertain ? p.from <= b && p.to >= a : a <= p.from && p.to <= b;
  }

  // the value of the address: "1800-1950", "-400-1500", "-300-", "--300", "1800-1950~"; the old forms "1900-" and "-1900"
  // ("until 1900") stay valid
  function parseRange(s) {
    if (typeof s !== "string") return null;
    const m = /^(-?\d+)?-(-?\d+)?(~)?$/.exec(s);
    if (!m || (m[1] == null && m[2] == null)) return null;
    const a = m[1] == null ? -Infinity : +m[1], b = m[2] == null ? Infinity : +m[2];
    if (a > b) return null;
    return { a, b, uncertain: !!m[3] };
  }
  const rangeText = (r) => (isFinite(r.a) ? String(r.a) : "") + "-" + (isFinite(r.b) ? String(r.b) : "") + (r.uncertain ? "~" : "");

  // the years a free English text names (a yearNote: "Dedekind (1871); axioms in Noether (1927)"), each as a period
  // { from, to } in the order met within its kind (todo B863, task P). Read are: a year from 1000 to 2099 ("1871"), a decade
  // ("1930s", 1930–1939; "1800s" the century), both ends of "1903–04", "1935–38", "1869/1872" and "1860s–1875", a year BC
  // ("300 BC", "c. 300–250 BCE"), a year marked AD or CE ("AD 628", "628 CE") and a century ("19th century", "fifth century
  // BC"). A number below 1000 without such a mark is no year (volumes and pages: "Math. Ann. 60 (1905), 20–116"), nor is a
  // number inside a longer number or an identifier ("arXiv:1503.02952", "math/0610203"). A heuristic: a page number from 1000
  // to 2099 is read as a year. No lookbehind, the file also runs in older browsers.
  const ORDINALS = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth", "thirteenth",
    "fourteenth", "fifteenth", "sixteenth", "seventeenth", "eighteenth", "nineteenth", "twentieth", "twenty-first"];
  const CENTURY_TEXT = new RegExp("\\b(" + ORDINALS.join("|") + "|\\d{1,2}(?:st|nd|rd|th))[ -]century(\\s+(?:BCE?\\b|B\\.C\\.))?", "gi");
  function yearsIn(text) {
    const out = [], add = (from, to) => { out.push({ from, to }); return " "; };
    let s = String(text === undefined || text === null ? "" : text).replace(/<\/?[A-Za-z][^>]*>/g, " ");
    s = s.replace(CENTURY_TEXT, (m, w, bc) => {
      const i = ORDINALS.indexOf(w.toLowerCase()), k = i >= 0 ? i + 1 : parseInt(w, 10);
      if (!(k >= 1)) return " ";
      return bc ? add(-k * 100, -(k - 1) * 100 - 1) : add((k - 1) * 100, k * 100);
    });
    s = s.replace(/\b(\d{1,4})(?:\s*[–—-]\s*(\d{1,4}))?\s*(?:BCE?\b|B\.C\.)/g, (m, a, b) => { add(-a, -a); if (b) add(-b, -b); return " "; });
    s = s.replace(/\b(?:AD|A\.D\.)\s*(\d{1,4})\b|\b(\d{1,4})\s*(?:AD|CE)\b/g, (m, a, b) => add(+(a || b), +(a || b)));
    const AD = /(^|[^\w.\/:])(1\d{3}|20\d{2})(s)?(?:\s*[–—\/-]\s*(\d{4}|\d{2})(?![\d]|\.\d))?(?![\dA-Za-z]|\.\d)/g;
    let m;
    while ((m = AD.exec(s))) {
      const a = +m[2];
      add(a, m[3] ? a + (a % 100 === 0 ? 99 : 9) : a);
      if (m[4]) { const b = m[4].length === 2 ? Math.floor(a / 100) * 100 + +m[4] : +m[4]; if (b > a && b < 2100) add(b, b); }
    }
    return out;
  }

  const DATING = { parse, problem, format, width, mid, proofYear, passes, parseRange, rangeText, yearsIn };
  if (typeof window !== "undefined") window.DATING = DATING;
  if (typeof module !== "undefined") module.exports = DATING;
})();
