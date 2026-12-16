// The persons of the entities (todo B360; graphs/DATENMODELL.md 2.10; plan reports/B360 2026-11-16 Personen/plan.md, 1.3): the one
// place that reads the register of persons (shared_scripts/persons.js, window.PERSONS) and the fields `people`, `statedBy` and
// `folklore` of concepts, statements, proofs, methods, theories and programs. The page, the check tests/check-persons.js, the
// tools of the collection and make-collections.js read persons only through this file.
//
// Fields (plan 1.2): `people` at every entity, a list of ids of the register, the persons of the dated event of the year
// (graphs/DATENMODELL.md 2.9): at a theorem the first proof (role "proved"; at an axiom, a theorem without proofs, the first
// formulation, role "stated"), at a conjecture the first formulation ("stated"), at a proof its publication ("proved"), at a
// concept the first explicit definition ("defined"), at a method, theory or program the beginning ("introduced").
// `statedBy` only at a theorem with `stated`: the persons of the first formulation ("stated"). `folklore: true` at a statement
// or proof instead of `people`. The one proof of a theorem without its own `year` takes the `people` of the theorem as long as
// it has no `people` of its own (proofPeople), as it takes its year (DATING.proofYear).
//
// Classic script (window.PERSON_ROLES), no DOM; in Node also module.exports. Load after persons.js (register() without an
// argument reads window.PERSONS).
(function () {
  "use strict";
  const FIELDS = ["id", "name", "short", "aliases", "wikipedia", "group", "wikidata", "born", "died"];
  const QID = /^Q[1-9]\d*$/;
  // the years of the life dates (todo B705.2) are read only through dating.js (DATENMODELL.md 2.9); without it they are not checked
  const dating = () => (typeof window !== "undefined" && window.DATING) || (typeof require === "function" ? (() => { try { return require("./dating.js"); } catch (e) { return null; } })() : null);
  const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  const WIKI = /^https:\/\/en\.wikipedia\.org\/wiki\/[^\s?#]+$/;
  // the labels of the lines of the info card (CREDIT_LABEL of area-infocard.js), "Stated by" for statedBy
  // (user, 18 November 2026: "Infokarten müssen um Person und Jahr systematisch ergänzt werden: auch COncepte, Methoden und
  // Theorien. Introduced by, Invented by, Established by")
  const CREDIT_LABEL = { theorem: "Proved by", conjecture: "Conjectured by", axiom: "Introduced by", concept: "Introduced by", method: "Invented by", theory: "Established by", program: "Established by" };
  const STATED_LABEL = "Stated by";

  const has = (x, k) => x && x[k] !== undefined && x[k] !== null;
  const list = (v) => (Array.isArray(v) ? v : []);
  // a text for comparing: without accents, ß as ss, lower case, single spaces
  const fold = (s) => String(s == null ? "" : s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss")
    .toLowerCase().replace(/\s+/g, " ").trim();
  const formsOf = (p) => [p.name, p.short].concat(list(p.aliases)).filter((x) => typeof x === "string" && x);

  // the index of a register: { persons, byId, find(text, { prefix, limit }) }. find gives the persons whose name, short or an
  // alias equals the text (folded); with prefix: true after them the persons with a form or a word of a form that begins
  // with the text, in the order of the register.
  function register(P) {
    const R = P || (typeof window !== "undefined" ? window.PERSONS : null) || { persons: [] };
    const persons = list(R.persons);
    const byId = new Map(persons.map((p) => [p.id, p]));
    const folded = persons.map((p) => ({ p, forms: formsOf(p).map(fold) }));
    function find(text, opts) {
      const q = fold(text);
      if (!q) return [];
      const exact = folded.filter((f) => f.forms.includes(q)).map((f) => f.p);
      let out = exact;
      if (opts && opts.prefix) {
        const more = folded.filter((f) => !exact.includes(f.p) && f.forms.some((s) => s.startsWith(q) || s.split(/[\s-]+/).some((w) => w.startsWith(q)))).map((f) => f.p);
        out = exact.concat(more);
      }
      return opts && opts.limit ? out.slice(0, opts.limit) : out;
    }
    return { persons, byId, find };
  }

  const isConjecture = (e) => e && e.kind === "conjecture";
  const isAxiom = (e) => e && !isConjecture(e) && !list(e.proofs).length;

  // [{ id, role }] of the node itself (without its proofs); type "theorem", "concept", "method", "theory"
  function rolesOf(e, type) {
    if (!e) return [];
    const out = [];
    if (type === "theorem") {
      for (const id of list(e.statedBy)) out.push({ id, role: "stated" });
      const role = isConjecture(e) || isAxiom(e) ? "stated" : "proved";
      for (const id of list(e.people)) out.push({ id, role });
      return out;
    }
    const role = type === "concept" ? "defined" : "introduced";
    for (const id of list(e.people)) out.push({ id, role });
    return out;
  }

  // the ids of the proof j of the theorem t: its people; else, at the one proof without its own year, the people of t
  function proofPeople(t, j) {
    const proofs = list(t && t.proofs), p = proofs[j];
    if (!p) return [];
    if (Array.isArray(p.people)) return p.people.slice();
    const first = proofs.findIndex((q) => !has(q, "year"));
    return first === j ? list(t.people).slice() : [];
  }

  // which part of the theorem t the filter of the person id shows: { statement, proofs } with the indices of the proofs.
  // Statement and proofs independently (todo B532; user, 18 November 2026: "Bei den Contributors sollten Statements und Proofs
  // unabhängig gezählt und dargestellt werden. Z.Zt. werden Statements angezeigt, die der Contributor bewiesen, aber nicht
  // aufgestellt hat"): the statement when the person stated it (statedBy; at a conjecture or an axiom people, who formulated
  // it), the proofs j with the person in proofPeople(t, j). Who proved a theorem first is no author of its statement.
  function personView(t, id) {
    const U = list(t && t.people).includes(id);
    if (isConjecture(t) || isAxiom(t)) return { statement: U, proofs: [] };
    const S = list(t && t.statedBy).includes(id);
    const P = list(t && t.proofs).map((_, j) => j).filter((j) => proofPeople(t, j).includes(id));
    return { statement: S, proofs: P };
  }

  // the key of CREDIT_LABEL of an entity of the type "theorem", "concept", "method" or "theory"
  const roleOf = (e, type) => (type === "theorem" ? (isConjecture(e) ? "conjecture" : isAxiom(e) ? "axiom" : "theorem")
    : type === "theory" ? (e && e.kind === "program" ? "program" : "theory") : type);
  // the lines of the info card [{ label, ids }], "Stated by" first; "Folklore" with no ids
  function creditRows(e, type) {
    if (!e) return [];
    const out = [];
    if (type === "theorem" && list(e.statedBy).length) out.push({ label: STATED_LABEL, ids: e.statedBy.slice() });
    if (list(e.people).length) out.push({ label: CREDIT_LABEL[roleOf(e, type)] || "By", ids: e.people.slice() });
    else if (e.folklore === true) out.push({ label: "Folklore", ids: [] });
    return out;
  }

  // ---- the readers of the page (todo B360.7; plan task 11): info card, proof graph, export and search read
  // the persons only through these functions
  // the register of window.PERSONS (or of P), made once per object of the register
  let cache = null;
  function cached(P) {
    const R = P || (typeof window !== "undefined" ? window.PERSONS : null) || null;
    if (!cache || cache.of !== R) cache = { of: R, reg: register(R || { persons: [] }) };
    return cache.reg;
  }
  // the names of a list of ids: o.field "name" (the default) or "short"; an id not in the register stays as it is
  function namesOf(ids, o) {
    const R = (o && o.reg) || cached(), f = (o && o.field) || "name";
    return list(ids).map((id) => { const p = R.byId.get(id); return p ? p[f] || p.name : String(id); });
  }
  // names in English: "A", "A and B", "A, B and C"
  const joinNames = (names) => { const N = list(names).filter(Boolean); return N.length < 2 ? N.join("") : N.slice(0, -1).join(", ") + " and " + N[N.length - 1]; };
  // The AI a proof was found with (todo B1044; user, 8 December 2026: "Proved by Levent Alpäge -> \"together with Claude\" o.ä.!!"):
  // the system of its field ai (formal-ai.js, share full or substantial) up to a bracket or a semicolon, "an AI model" for a
  // description in small letters ("unnamed internal OpenAI model"); "" without ai. withAi(names, ai) appends " together with …".
  function aiName(p) {
    const a = p && p.ai, sys = a && typeof a.system === "string" ? a.system.split(/[(;]/)[0].trim() : "";
    if (!sys) return "";
    return /^[a-z]/.test(sys) ? "an AI model" : sys;
  }
  const withAi = (names, ai) => (names && ai ? names + " together with " + ai : names);
  // the AI of the credited proof of a theorem: the first proof with an AI whose persons are among the persons of the theorem
  function creditAi(e) {
    const P = list(e && e.people);
    if (!P.length) return "";
    for (let j = 0; j < list(e.proofs).length; j++) {
      const n = aiName(e.proofs[j]);
      if (n && proofPeople(e, j).some((id) => P.includes(id))) return n;
    }
    return "";
  }
  // the lines of the info card [{ label, text }] (creditRows with the full names): "Stated by" with the year stated, the other
  // line with the year of e; "Folklore" with the year in brackets or alone. Without persons but with a year the line names only
  // the year, its label without "by" ("Introduced 1871", "Stated 1640"; user, 18 November 2026: "Infokarten müssen um Person und
  // Jahr systematisch ergänzt werden"). The same for every type. o: { reg, format } (format writes a value of year,
  // DATING.format on the page; else the value as it is)
  function creditLines(e, type, o) {
    if (!e) return [];
    const fmt = (o && o.format) || ((y) => String(y)), yr = (y) => (y === undefined || y === null || y === "" ? "" : fmt(y));
    const out = creditRows(e, type).map((r) => {
      const y = yr(r.label === STATED_LABEL ? e.stated : e.year);
      if (!r.ids.length) return { label: r.label, text: y ? `(${y})` : "" };
      const names = r.label === STATED_LABEL ? joinNames(namesOf(r.ids, o)) : withAi(joinNames(namesOf(r.ids, o)), type === "theorem" ? creditAi(e) : "");
      return { label: r.label, text: y ? `${names} (${y})` : names };
    });
    // the same persons stated and proved the theorem: one line "Stated and proved by X (year stated, year proved)" (user,
    // 24 November 2026: "wenn derselbe einen Satz stated und proved hat, sollte es heißen Stated and proved by X (year1, year2)")
    const same = (a, b) => { const A = list(a), B = list(b); return A.length > 0 && A.length === B.length && A.every((x) => B.includes(x)); };
    if (type === "theorem" && roleOf(e, type) === "theorem" && same(e.statedBy, e.people)) {
      const y1 = yr(e.stated), y2 = yr(e.year), ys2 = [y1, y2].filter(Boolean).filter((v, i, A) => A.indexOf(v) === i).join(", ");
      const names = withAi(joinNames(namesOf(e.people, o)), creditAi(e));
      return [{ label: "Stated and proved by", text: ys2 ? `${names} (${ys2})` : names }];
    }
    const bare = (label) => label.replace(/ by$/, "");
    const ys = type === "theorem" && !isConjecture(e) ? yr(e.stated) : "";
    if (ys && !list(e.statedBy).length) out.unshift({ label: bare(STATED_LABEL), text: ys });
    const y = yr(e.year);
    if (!list(e.people).length && e.folklore !== true && y) out.push({ label: bare(CREDIT_LABEL[roleOf(e, type)] || "By"), text: y });
    return out;
  }
  // the persons of the proof j of the theorem t in one short line: the short names of proofPeople ("Wiles and Taylor"), else
  // "Folklore" when the proof, or for the one proof without its own year the theorem, says so, else "". o: { reg, field }
  function proofByline(t, j, o) {
    const ids = proofPeople(t, j);
    if (ids.length) return withAi(joinNames(namesOf(ids, Object.assign({ field: "short" }, o || {}))), aiName(list(t && t.proofs)[j]));
    const proofs = list(t && t.proofs), p = proofs[j];
    if (!p) return "";
    // a proof of an AI without persons: the AI alone, an unnamed model with its company (todo B1344; "AI model of OpenAI")
    const ai = aiName(p), co = p.ai && typeof p.ai.company === "string" ? p.ai.company : "";
    if (ai) return ai === "an AI model" ? (co ? "AI model of " + co : "AI model") : ai;
    const first = proofs.findIndex((q) => !has(q, "year")) === j;
    return p.folklore === true || (first && !Array.isArray(p.people) && t.folklore === true) ? "Folklore" : "";
  }
  // the text a search finds the persons by: name, short and aliases of every id, parted by spaces
  function searchNames(ids, o) {
    const R = (o && o.reg) || cached();
    return list(ids).map((id) => R.byId.get(id)).filter(Boolean).map((p) => formsOf(p).join(" ")).join(" ");
  }

  // the problems of one node and, at a theorem, of its proofs: [{ code, error, msg, at }] (at: the id of the proof or
  // undefined). reg: the result of register(). Codes: list, unknown, repeat, statedBy, folklore, who (errors); same (warning).
  // who: the old text field of the persons, removed from the data (todo B360, 18 November 2026); a new one is an error.
  function problems(e, type, reg) {
    const out = [];
    const push = (code, error, msg, at) => out.push({ code, error, msg, at });
    const R = reg || register();
    function ids(x, field, at) {
      if (!has(x, field)) return;
      const v = x[field];
      if (!Array.isArray(v)) { push("list", true, field + " is no list", at); return; }
      const seen = new Set();
      for (const id of v) {
        if (seen.has(id)) push("repeat", true, field + ": " + id + " twice", at);
        seen.add(id);
        if (!R.byId.has(id)) push("unknown", true, field + ": unknown person " + JSON.stringify(id), at);
      }
    }
    function folklore(x, allowed, at) {
      if (!has(x, "folklore")) return;
      if (!allowed) push("folklore", true, "folklore only at statements and proofs", at);
      else if (x.folklore !== true) push("folklore", true, "folklore is not true", at);
      else if (list(x.people).length) push("folklore", true, "folklore together with people", at);
    }
    const oldField = (x, at) => { if (has(x, "who")) push("who", true, "who is no field any more: the persons stand in people or statedBy, remarks in yearNote", at); };
    if (!e) return out;
    oldField(e);
    ids(e, "people");
    ids(e, "statedBy");
    folklore(e, type === "theorem");
    if (has(e, "statedBy")) {
      if (type !== "theorem") push("statedBy", true, "statedBy only at theorems");
      else if (isConjecture(e)) push("statedBy", true, "statedBy at a conjecture (its people are the persons of the formulation)");
      else if (!has(e, "stated")) push("statedBy", true, "statedBy without stated");
      else if (Array.isArray(e.statedBy) && Array.isArray(e.people) && e.people.length
        && JSON.stringify(e.statedBy.slice().sort()) === JSON.stringify(e.people.slice().sort()))
        push("same", false, "statedBy equal to people (is stated right?)");
    }
    if (type === "theorem") for (const p of list(e.proofs)) {
      oldField(p, p.id);
      ids(p, "people", p.id);
      folklore(p, true, p.id);
      if (has(p, "statedBy")) push("statedBy", true, "statedBy at a proof", p.id);
    }
    return out;
  }

  // the problems of the register: [{ code, error, msg, id }]. Codes: id, name, short, alias, field, wikipedia, group.
  function registerProblems(P) {
    const out = [];
    const persons = list(P && P.persons);
    const push = (code, msg, id) => out.push({ code, error: true, msg, id });
    const ids = new Set();
    const owners = new Map();                      // folded name or short -> ids
    const aliasOwners = new Map();                 // folded alias -> ids
    const add = (m, k, id) => { if (!m.has(k)) m.set(k, new Set()); m.get(k).add(id); };
    for (const p of persons) {
      if (typeof p.name === "string" && p.name) add(owners, fold(p.name), p.id);
      if (typeof p.short === "string" && p.short) add(owners, fold(p.short), p.id);
      for (const a of list(p.aliases)) if (typeof a === "string") add(aliasOwners, fold(a), p.id);
    }
    for (const p of persons) {
      const id = p && p.id;
      if (typeof id !== "string" || !SLUG.test(id)) push("id", "id not of the form of a slug: " + JSON.stringify(id), id);
      else if (ids.has(id)) push("id", "id twice: " + id, id);
      ids.add(id);
      for (const k of Object.keys(p || {})) if (!FIELDS.includes(k)) push("field", "unknown field " + k, id);
      if (typeof p.name !== "string" || !p.name.trim()) push("name", "name missing", id);
      if (typeof p.short !== "string" || !p.short.trim()) push("short", "short missing", id);
      if (has(p, "aliases")) {
        if (!Array.isArray(p.aliases)) push("alias", "aliases is no list", id);
        else {
          const own = [fold(p.name), fold(p.short)], seen = new Set();
          for (const a of p.aliases) {
            const f = fold(a);
            if (typeof a !== "string" || !f) { push("alias", "empty alias", id); continue; }
            if (own.includes(f)) push("alias", "alias equal to the own name or short: " + a, id);
            else if (seen.has(f)) push("alias", "alias twice: " + a, id);
            else if ([...(owners.get(f) || [])].some((o) => o !== id)) push("alias", "alias equal to the name or short of another person: " + a, id);
            else if ([...(aliasOwners.get(f) || [])].some((o) => o !== id)) push("alias", "alias equal to an alias of another person: " + a, id);
            seen.add(f);
          }
        }
      }
      if (has(p, "wikipedia") && !(typeof p.wikipedia === "string" && WIKI.test(p.wikipedia))) push("wikipedia", "wikipedia is no address https://en.wikipedia.org/wiki/…", id);
      if (has(p, "group") && p.group !== true) push("group", "group is not true", id);
      // life dates (todo B705.2): wikidata an item id, born and died values in the forms of DATING, died not before born,
      // none at a group
      if (has(p, "wikidata") && !(typeof p.wikidata === "string" && QID.test(p.wikidata))) push("wikidata", "wikidata is no item id Q…: " + JSON.stringify(p.wikidata), id);
      const DATING = dating();
      for (const k of ["born", "died"]) {
        if (!has(p, k)) continue;
        if (p.group === true) push("life", k + " at a group", id);
        const m = DATING ? DATING.problem(p[k]) : null;
        if (m) push("life", k + " " + JSON.stringify(p[k]) + ": " + m, id);
      }
      if (DATING && has(p, "born") && has(p, "died")) {
        const b = DATING.parse(p.born), d = DATING.parse(p.died);
        if (b && d && d.to < b.from) push("life", "died " + JSON.stringify(p.died) + " before born " + JSON.stringify(p.born), id);
      }
    }
    return out;
  }

  // Map id -> Set of node keys over folders [{ prefix, concepts, theorems, methods, theories }]: "c|", "t|", "m|", "y|" for the
  // node itself (every role), "p|<prefix>:<proof id>" for a proof by proofPeople
  function index(folders) {
    const map = new Map();
    const add = (id, key) => { if (!map.has(id)) map.set(id, new Set()); map.get(id).add(key); };
    for (const F of list(folders)) {
      const pre = F.prefix + ":";
      for (const c of list(F.concepts)) for (const r of rolesOf(c, "concept")) add(r.id, "c|" + pre + c.id);
      for (const m of list(F.methods)) for (const r of rolesOf(m, "method")) add(r.id, "m|" + pre + m.id);
      for (const y of list(F.theories)) for (const r of rolesOf(y, "theory")) add(r.id, "y|" + pre + y.id);
      for (const t of list(F.theorems)) {
        // the statement only for the persons who stated it (todo B532), the proofs for their authors
        for (const r of rolesOf(t, "theorem")) if (r.role === "stated") add(r.id, "t|" + pre + t.id);
        list(t.proofs).forEach((p, j) => { for (const id of proofPeople(t, j)) add(id, "p|" + pre + p.id); });
      }
    }
    return map;
  }

  // the number of entities of a set of keys for rankings: statements and proofs count independently (todo B532), every key once
  function countOf(keys) {
    return new Set(keys || []).size;
  }

  const PERSON_ROLES = { register, rolesOf, proofPeople, personView, creditRows, problems, registerProblems, index, countOf, fold,
    cached, namesOf, joinNames, creditLines, proofByline, searchNames, CREDIT_LABEL, STATED_LABEL, FIELDS };
  if (typeof window !== "undefined") window.PERSON_ROLES = PERSON_ROLES;
  if (typeof module !== "undefined") module.exports = PERSON_ROLES;
})();
