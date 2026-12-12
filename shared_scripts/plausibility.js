// Plausibility rules of the data (todo B705.1; user, 24 November 2026: "inkonsistente und unplausible Daten wie zuletzt bei
// 'PFR Blueprint', dem Jahr des Eulerschen Beweises 1740, der Weierstraß verwendet, mehrere Beweiser und dann doch nur einer,
// Beweise mit Angaben wie 1930–1975 … Aber das wäre nur der Anfang"; "Mach mal"). The one place of the rules; the checkers
// (check-theorems.js, check-concepts.js, check-methods.js, check-theories.js, check-references.js) report every finding as a
// warning with the id of its rule in front, never as an error; tests/plausibility-report.js counts them. Nothing is written
// into the data. Years are read only through shared_scripts/dating.js (DATENMODELL.md 2.9).
//
// The exceptions of todo B863 (task P, coordinator decision of 1 December 2026, analysis in reports/B863 2026-12-01 Cloud
// Datenbereinigung Befunde/analyse-P.md) keep documented, intended states out of the findings: a premise marked forRigor or
// applied only in part (P1), a period explained by its yearNote or by its epoch (P4), a precursor named in the yearNote of the
// younger concept and nodes below importance 4 (P5, P9), proofs without a date of their own (P10), other spellings of a
// person and an announcement year explained in the yearNote (P2, P6). The years of a yearNote are read only by DATING.yearsIn.
//
// window.PLAUSIBILITY = { RULES, TOL, run(ctx, ids?), creditOf(t, j, nameOf), line(f), fold(text), tolP4(to) }; in Node also module.exports.
//   ctx = { entities: [{ type: "statement" | "concept" | "method" | "theory", prefix, key: "<prefix>:<id>", x }],
//           works: { <key>: work } (references.js),
//           immediate(key, j)   the immediate premises "<prefix>:<id>" of proof j (PROOF_USES.immediate); without it the
//                               field premises of the proof,
//           conditional(key, j) true when proof j is conditional (FORMAL_AI.conditionalOf); without it no proof is,
//           forRigor(key, j)    the premises "<prefix>:<id>" of proof j that the reconstruction read by immediate marks forRigor
//                               at every entry that names them (DATENMODELL.md 2.3, todo B678.5), partOnly(key, j) those whose
//                               entries all have the fit "part" or "special" (tests/plausibility-data.js, premiseMarks);
//                               without them rule P1 reports every premise,
//           claimed(x)          true for a statement x whose proofs are all only claimed (FORMAL_AI.summary(x).claimed); without
//                               it no statement is (rule P1, todo B610.12*),
//           creditProblems(proof, credit)  PROOF_EVIDENCE.creditProblems (B702); without it rule P2 finds nothing,
//           personName(id)      the name of a person (persons.js), personNames(id) all its names (name, short, aliases),
//           isGroup(id)         true for a group or pseudonym,
//           personLife(id)      { born, died } of a person (persons.js, values in the forms of DATING; todo B705.2); without
//                               it rule P11 finds nothing }
//   finding = { rule, type, prefix, key, at, importance, name, message, a, b, gap }: at is the place as the checkers print it
//           ("<id>" or "<id>: proof <proof id>", a work "<key>"), importance that of the node (of the statement for a proof;
//           null for a work), a and b the two values compared, gap the size of the deviation in years (0 when not a year).
//   The rules:
//   P1 a proof is not older than the statements it uses: the earliest year of an immediate premise lies more than TOL.P1
//      years after the latest year of the proof ("premise year after proof year"; "premise proved after proof year" when
//      the premise was already formulated (stated) by then, so that the proof used a then unproved result). A premise that
//      makes a proof conditional is compared by the year of its formulation: a conjecture by its year, a statement with only
//      claimed proofs (ctx.claimed) by stated, else by its year (todo B610.12*; ar:riemann-hypothesis, year 2026, stated 1859).
//      Not reported (todo B863): a premise that the reconstruction marks forRigor (needed only for today's rigour,
//      ctx.forRigor) and a premise of which the proof applies only a part or a special case (ctx.partOnly; the year of the
//      node is that of the full statement)
//   P2 the year and persons of a proof against its original papers (PROOF_EVIDENCE.creditProblems, todo B702). Not reported
//      (todo B863): a person one of whose names (name, short, aliases of persons.js, ctx.personNames; folded with fold) occurs
//      among the authors; a year before the first original paper when the yearNote that belongs to it (of the proof with an
//      own year, else of the statement) names a year of an original paper (the proof carries the year of the announcement or
//      preprint, the paper the year of print)
//   P3 a statement is not younger than its first proof: the year of a theorem (its first proof) or of a conjecture (its
//      formulation) lies more than TOL.P3 years after the latest year of its earliest proof (of a theorem: unconditional)
//   P4 a period "a/b" over more than TOL.P4 years (year and stated of statements, proofs, concepts, methods, theories); by
//      the epoch of its latest year more is allowed (tolP4, TOL.P4_EPOCHS: before 500 150 years, before 1500 100, before 1800
//      50). Not reported (todo B863): a period both ends of which the yearNote of the same object names as years (at most
//      TOL.P4_NAMED years off; a decade or century named covers its years): the note gives the reason of the wide period
//      (DATENMODELL.md 2.9). A note that only says "unverified" or "not determined" names no end; the period stays reported
//   P5 a concept of a statement (field concepts) is surely younger than the statement: its earliest year lies more than
//      TOL.P5 years after the latest year of the statement (field year, as the timeline: such a use counts there as a modern
//      formulation and does not date the concept back, DATENMODELL.md 2.9, todo B524; P5 only reports it). Only at a
//      statement of importance 4 or 5, and not when the yearNote of the concept names a year not more than TOL.P5 years after
//      the statement (a documented precursor; todo B863)
//   P6 an author of an original paper of a proof who is not among the persons of the proof (the converse of the person part
//      of P2: P2 reports a person who is no author, P6 an author who is no person); names compared through name, short and
//      aliases of the persons, folded with fold (accents, ß, æ, ø, ł …; todo B863)
//   P7 only the century ("18XX") as year of a node of importance 4 or 5, or of a proof of such a statement
//   P8 a work of references.js with an addition in parentheses in its title ("(lecture notes)", "(blueprint …)") or with
//      "et al." or "and the contributors" in its authors (todo B701; a heuristic)
//   P9 a concept whose definition (uses, isA) names a concept surely younger than itself (more than TOL.P9 years; the
//      timeline ignores such a use as well, todo B524). Only at a concept of importance 4 or 5, and not when the yearNote of
//      the younger concept names a year not more than TOL.P9 years after the concept (todo B863)
//   P10 a method of a proof (field methods) surely younger than the proof (more than TOL.P10 years); only at a proof with a
//      year of its own or with an original paper: another proof is a present-day account dated by its statement (todo B863)
//   P11 a person of a node or proof was alive in the year of the contribution (todo B705.2): the contribution lies surely
//      before the person was TOL.P11_YOUNG years old, or surely more than TOL.P11_DEAD years after the death (posthumous
//      publication). The contribution: people of a statement, concept, method or theory with its year, statedBy of a theorem
//      with stated, own people of a proof with the year of the proof (DATING.proofYear); groups and persons without life
//      dates are skipped
(function () {
  "use strict";
  const DATING = (typeof window !== "undefined" && window.DATING) || (typeof require === "function" ? require("./dating.js") : null);
  const list = (x) => (Array.isArray(x) ? x : []);
  const isObj = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  const has = (v) => v !== undefined && v !== null;
  const TOL = { P1: 2, P3: 2, P4: 20, P4_EPOCHS: [[500, 150], [1500, 100], [1800, 50]], P4_NAMED: 1, P5: 5, P9: 5, P10: 5, P11_YOUNG: 10, P11_DEAD: 3 };
  // the width allowed for a period that ends in the year to (rule P4): datings before 1800 are less certain
  const tolP4 = (to) => { const e = TOL.P4_EPOCHS.find(([before]) => to < before); return e ? e[1] : TOL.P4; };
  // whether the text (a yearNote) names a year from from - slack to to + slack (DATING.yearsIn; a heuristic)
  const names = (text, from, to, slack) => typeof text === "string" && DATING.yearsIn(text).some((r) => r.from <= to + (slack || 0) && r.to >= from - (slack || 0));
  // whether the text names a year not after the year to (a precursor from the time of the older node; P5, P9)
  const namesUntil = (text, to) => typeof text === "string" && DATING.yearsIn(text).some((r) => r.from <= to);
  const resolve = (prefix, r) => (String(r).includes(":") ? String(r) : prefix + ":" + r);
  const show = (v) => (typeof v === "string" ? `"${v}"` : String(v));
  const isPeriod = (v) => typeof v === "string" && /^-?\d+\/-?\d+$/.test(v);
  const isCentury = (v) => typeof v === "string" && /^\d{2}XX$/.test(v);
  // a name in lower case without accents; the letters that NFD does not split are folded by hand (todo B863)
  const FOLDED = { "ß": "ss", "æ": "ae", "œ": "oe", "ø": "o", "ł": "l", "đ": "d", "ð": "d", "þ": "th", "ı": "i" };
  const fold = (x) => String(x || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[ßæœøłđðþı]/g, (c) => FOLDED[c]);
  const SUFFIX = /^(jr|sr|ii|iii)\.?$/i;

  // the credit the info card shows at proof j of statement t (the rule of check-theorems.js since B702): the year and persons
  // of the proof, else, for the first proof, those of the statement
  function creditOf(t, j, nameOf) {
    const b = list(t && t.proofs)[j] || {};
    const ppl = b.people || (j === 0 ? t.people : null) || [];
    return { year: has(b.year) ? b.year : j === 0 ? t.year : undefined, people: ppl.map((id) => (nameOf ? nameOf(id) : id) || id), ids: ppl };
  }

  // the index of a context: per type a map key -> entity
  function indexOf(ctx) {
    const I = { statement: new Map(), concept: new Map(), method: new Map(), theory: new Map() };
    list(ctx && ctx.entities).forEach((e) => { if (e && I[e.type] && !I[e.type].has(e.key)) I[e.type].set(e.key, e); });
    return I;
  }
  const finding = (rule, e, at, message, a, b, gap) => ({ rule, type: e.type, prefix: e.prefix, key: e.key, at, importance: Number.isInteger(e.x.importance) ? e.x.importance : null,
    name: e.x.name || e.x.title || e.key, message, a, b, gap: gap || 0 });
  const statements = (I) => [...I.statement.values()];
  const proofsOf = (e) => list(e.x.proofs).map((b, j) => ({ b, j })).filter(({ b }) => isObj(b));

  const RULES = [
    { id: "P1", types: ["statement"], text: "A proof is not older than the statements it uses (immediate premises, tolerance 2 years; not premises marked forRigor or applied only in part).",
      check(ctx, I) {
        const out = [];
        for (const e of statements(I)) for (const { b, j } of proofsOf(e)) {
          const pv = DATING.proofYear(e.x, j), pp = DATING.parse(pv);
          if (!pp) continue;
          const keys = (ctx.immediate && ctx.immediate(e.key, j)) || list(b.premises).map((r) => resolve(e.prefix, r));
          const skip = new Set(list(ctx.forRigor && ctx.forRigor(e.key, j)).concat(list(ctx.partOnly && ctx.partOnly(e.key, j))));
          for (const q of new Set(keys)) {
            if (skip.has(q)) continue;
            const Q = I.statement.get(q), cl = !!(Q && ctx.claimed && ctx.claimed(Q.x));
            const qy = Q && DATING.parse(cl && has(Q.x.stated) ? Q.x.stated : Q.x.year);
            if (!qy || qy.from <= pp.to + TOL.P1) continue;
            const qs = !cl && Q.x.kind !== "conjecture" && has(Q.x.stated) ? DATING.parse(Q.x.stated) : null;
            const proved = qs && qs.from <= pp.to + TOL.P1;
            out.push(finding("P1", e, `${e.x.id}: proof ${b.id}`, `${proved ? "premise proved after proof year" : "premise year after proof year"}: ${q} (${show(Q.x.year)}${qs ? `, stated ${show(Q.x.stated)}` : ""}) in a proof of ${show(pv)}`,
              pv, Q.x.year, qy.from - pp.to));
          }
        }
        return out;
      } },
    { id: "P2", types: ["statement"], text: "Year and persons of a proof agree with its original papers (PROOF_EVIDENCE.creditProblems, todo B702; persons by name, short and aliases; an earlier year passes when the yearNote names the year of the paper).",
      check(ctx, I) {
        const out = [];
        if (!ctx.creditProblems) return out;
        for (const e of statements(I)) for (const { b, j } of proofsOf(e)) {
          const c = creditOf(e.x, j, ctx.personName);
          // the years of the papers read with DATING (todo B855*): first the earliest, last the latest year a paper may have
          const P = list(b.originalPaper).map((o) => o && DATING.parse(o.year)).filter(Boolean);
          const first = P.length ? Math.min(...P.map((p) => p.from)) : null, last = P.length ? Math.max(...P.map((p) => p.to)) : null;
          const cp = DATING.parse(c.year);
          // todo B863: a person is an author when one of its names (ctx.personNames: name, short, aliases), whole or its last
          // word, occurs among the folded authors; the year of an announcement passes when the yearNote names a year of a paper
          const authors = fold(list(b.originalPaper).map((o) => o && o.authors).join(" "));
          const isAuthor = (id) => list(ctx.personNames && ctx.personNames(id)).some((n) => { const w = String(n).split(" ").filter((x) => x && !SUFFIX.test(x));
            return [w.join(" "), w[w.length - 1]].some((x) => fold(x).length >= 3 && authors.includes(fold(x))); });
          const cleared = new Set(c.ids.map((id, i) => (isAuthor(id) ? `credit ${c.people[i]} is no author of an original paper` : null)));
          const note = has(b.year) ? b.yearNote : e.x.yearNote;
          const announced = !!cp && first !== null && cp.to < first && P.some((p) => names(note, p.from, p.to));
          ctx.creditProblems(b, { year: c.year, people: c.people }).forEach((m) => {
            // a year outside the years of the papers: b is the first year (or "first/last"), gap the distance to them
            const y = /^credit year/.test(m);
            if (y ? announced : cleared.has(m)) return;
            const gap = y && first !== null && cp ? (cp.to < first ? first - cp.to : Math.max(0, cp.from - last)) : 0;
            out.push(finding("P2", e, `${e.x.id}: proof ${b.id}`, m, y ? c.year : c.people.join(", "),
              y ? (first === last ? first : first + "/" + last) : list(b.originalPaper).map((o) => o && o.authors).join("; "), gap));
          });
        }
        return out;
      } },
    { id: "P3", types: ["statement"], text: "A statement is not younger than its first proof (of a theorem the first unconditional proof; tolerance 2 years).",
      check(ctx, I) {
        const out = [];
        for (const e of statements(I)) {
          const y = DATING.parse(e.x.year);
          if (!y) continue;
          const conj = e.x.kind === "conjecture";
          let best = null;
          for (const { b, j } of proofsOf(e)) {
            if (!conj && ctx.conditional && ctx.conditional(e.key, j)) continue;
            const pv = DATING.proofYear(e.x, j), pp = DATING.parse(pv);
            if (pp && (!best || pp.to < best.pp.to)) best = { b, pv, pp };
          }
          if (!best || y.from <= best.pp.to + TOL.P3) continue;
          out.push(finding("P3", e, e.x.id, conj ? `conjecture formulated ${show(e.x.year)} after its conditional proof ${best.b.id} (${show(best.pv)})`
            : `statement year ${show(e.x.year)} (its first proof) after the proof ${best.b.id} (${show(best.pv)})`, e.x.year, best.pv, y.from - best.pp.to));
        }
        return out;
      } },
    { id: "P4", types: ["statement", "concept", "method", "theory"], text: "A period a/b spans at most 20 years (before 500: 150, before 1500: 100, before 1800: 50), unless its yearNote names both ends.",
      check(ctx, I) {
        const out = [];
        // note: the yearNote of the object that carries the period (of the node for year and stated, of the proof for its year)
        const look = (e, at, field, v, note) => {
          const p = isPeriod(v) ? DATING.parse(v) : null;
          if (!p || p.to - p.from <= tolP4(p.to)) return;
          if (names(note, p.from, p.from, TOL.P4_NAMED) && names(note, p.to, p.to, TOL.P4_NAMED)) return;
          out.push(finding("P4", e, at, `${field} ${show(v)} spans ${p.to - p.from} years`, v, null, p.to - p.from));
        };
        for (const M of Object.values(I)) for (const e of M.values()) {
          look(e, e.x.id, "year", e.x.year, e.x.yearNote);
          if (e.type === "statement") { look(e, e.x.id, "stated", e.x.stated, e.x.yearNote); proofsOf(e).forEach(({ b }) => look(e, `${e.x.id}: proof ${b.id}`, "proof year", b.year, b.yearNote)); }
        }
        return out;
      } },
    { id: "P5", types: ["statement"], text: "A concept of a statement of importance 4 or 5 is not surely younger than the statement (tolerance 5 years; not when the yearNote of the concept names a year of that time; the timeline counts such a use as a modern formulation).",
      check(ctx, I) {
        const out = [];
        for (const e of statements(I)) {
          const y = DATING.parse(e.x.year);
          if (!y || !(e.x.importance >= 4)) continue;
          for (const c of new Set(list(e.x.concepts).map((r) => resolve(e.prefix, r)))) {
            const C = I.concept.get(c), cy = C && DATING.parse(C.x.year);
            if (cy && cy.from > y.to + TOL.P5 && !namesUntil(C.x.yearNote, y.to + TOL.P5)) out.push(finding("P5", e, e.x.id, `concept ${c} (${show(C.x.year)}) is younger than the statement (${show(e.x.year)})`, e.x.year, C.x.year, cy.from - y.to));
          }
        }
        return out;
      } },
    { id: "P6", types: ["statement"], text: "Every author of an original paper of a proof is among the persons of the proof (the converse of P2; by name, short and aliases).",
      check(ctx, I) {
        const out = [];
        for (const e of statements(I)) for (const { b, j } of proofsOf(e)) {
          const L = list(b.originalPaper).filter(isObj), c = creditOf(e.x, j, ctx.personName);
          if (!L.length || !c.ids.length || (ctx.isGroup && c.ids.some(ctx.isGroup))) continue;
          // the words of all names of the persons; an author (a part of the author lines between ";", ",", "&" and "and", so
          // also "Hausdorff, Felix") counts as a person when one of its words of three or more letters is such a word
          const words = (s) => fold(s).split(/[^a-z'-]+/).filter((w) => w.length >= 3);
          // (fold also resolves ß, æ, ø, ł: "J. Faergeman" is Færgeman; todo B863)
          const known = new Set(words(c.ids.flatMap((id) => (ctx.personNames ? ctx.personNames(id) : [id])).concat(c.people).join(" ")));
          const authors = new Set(L.flatMap((o) => String(o.authors || "").split(/\s*(?:;|,|&|\band\b)\s*/)).map((s) => s.trim()).filter((s) => s && !/et al|contributors|^(jr|sr)\.?$/i.test(s)));
          for (const a of authors) {
            const ws = words(a);
            if (ws.length && !ws.some((w) => known.has(w))) out.push(finding("P6", e, `${e.x.id}: proof ${b.id}`, `author ${a} of an original paper is not among the persons of the proof (${c.people.join(", ")})`, a, c.people.join(", "), 0));
          }
        }
        return out;
      } },
    { id: "P7", types: ["statement", "concept", "method", "theory"], text: "A node of importance 4 or 5 and each of its proofs has a year more precise than the century.",
      check(ctx, I) {
        const out = [];
        for (const M of Object.values(I)) for (const e of M.values()) {
          if (!(e.x.importance >= 4)) continue;
          for (const f of ["year", "stated"]) if (isCentury(e.x[f])) out.push(finding("P7", e, e.x.id, `${f} only the century (${show(e.x[f])}) at importance ${e.x.importance}`, e.x[f], e.x.importance, 99));
          if (e.type === "statement") proofsOf(e).forEach(({ b }) => { if (isCentury(b.year)) out.push(finding("P7", e, `${e.x.id}: proof ${b.id}`, `proof year only the century (${show(b.year)}) at a statement of importance ${e.x.importance}`, b.year, e.x.importance, 99)); });
        }
        return out;
      } },
    { id: "P8", types: ["work"], text: "A work has its title and authors as on its title page: no addition in parentheses, no \"et al.\" or \"and the contributors\" (heuristic, todo B701).",
      check(ctx) {
        const out = [];
        const ADD = /lecture notes|\bnotes\b|draft|blueprint|paper|mentor|preprint|thesis|slides|\bbook\b|formali[sz]|version|translat|course|\bof the\b/i;
        const AUTH = /\bet al\b|\band (the )?contributors\b|\bcontributors of\b|\band others\b/i;
        for (const [k, w] of Object.entries((ctx && ctx.works) || {})) {
          if (!isObj(w)) continue;
          const e = { type: "work", prefix: null, key: k, x: { name: w.title || k } };
          for (const m of String(w.title || "").matchAll(/\(([^()]*)\)/g)) if (ADD.test(m[1])) out.push(finding("P8", e, k, `title with an addition in parentheses: ${w.title}`, w.title, null, 0));
          if (AUTH.test(String(w.authors || ""))) out.push(finding("P8", e, k, `authors not as on a title page: ${w.authors}`, w.authors, null, 0));
        }
        return out;
      } },
    { id: "P9", types: ["concept"], text: "The definition (uses, isA) of a concept of importance 4 or 5 names no concept surely younger than itself (tolerance 5 years; not when the yearNote of the younger concept names a year of that time).",
      check(ctx, I) {
        const out = [];
        for (const e of I.concept.values()) {
          const y = DATING.parse(e.x.year);
          if (!y || !(e.x.importance >= 4)) continue;
          for (const d of new Set(list(e.x.uses).concat(list(e.x.isA)).map((r) => resolve(e.prefix, r)))) {
            const D = I.concept.get(d), dy = D && DATING.parse(D.x.year);
            if (dy && dy.from > y.to + TOL.P9 && !namesUntil(D.x.yearNote, y.to + TOL.P9)) out.push(finding("P9", e, e.x.id, `definition names ${d} (${show(D.x.year)}), younger than the concept (${show(e.x.year)})`, e.x.year, D.x.year, dy.from - y.to));
          }
        }
        return out;
      } },
    { id: "P10", types: ["statement"], text: "A method of a proof with its own year or an original paper is not surely younger than the proof (tolerance 5 years).",
      check(ctx, I) {
        const out = [];
        for (const e of statements(I)) for (const { b, j } of proofsOf(e)) {
          const pv = DATING.proofYear(e.x, j), pp = DATING.parse(pv);
          if (!pp || (!has(b.year) && !list(b.originalPaper).filter(isObj).length)) continue;
          for (const m of new Set(list(b.methods).map((r) => resolve(e.prefix, r)))) {
            const M = I.method.get(m), my = M && DATING.parse(M.x.year);
            if (my && my.from > pp.to + TOL.P10) out.push(finding("P10", e, `${e.x.id}: proof ${b.id}`, `method ${m} (${show(M.x.year)}) is younger than the proof (${show(pv)})`, pv, M.x.year, my.from - pp.to));
          }
        }
        return out;
      } },
    { id: "P11", types: ["statement", "concept", "method", "theory"], text: "A person of a node or proof was alive in the year of the contribution (from age 10, up to 3 years after death).",
      check(ctx, I) {
        const out = [];
        if (!ctx.personLife) return out;
        const look = (e, at, field, ids, v) => {
          const y = DATING.parse(v);
          if (!y) return;
          for (const id of new Set(list(ids))) {
            if (ctx.isGroup && ctx.isGroup(id)) continue;
            const L = ctx.personLife(id) || {}, b = has(L.born) ? DATING.parse(L.born) : null, d = has(L.died) ? DATING.parse(L.died) : null;
            const who = (ctx.personName && ctx.personName(id)) || id;
            if (b && y.to < b.from + TOL.P11_YOUNG) out.push(finding("P11", e, at, `${field}: ${who} (born ${show(L.born)}) was younger than ${TOL.P11_YOUNG} in ${show(v)}`, v, L.born, b.from + TOL.P11_YOUNG - y.to));
            else if (d && y.from > d.to + TOL.P11_DEAD) out.push(finding("P11", e, at, `${field}: ${who} (died ${show(L.died)}) was dead in ${show(v)}`, v, L.died, y.from - d.to));
          }
        };
        for (const M of Object.values(I)) for (const e of M.values()) {
          look(e, e.x.id, "people", e.x.people, e.x.year);
          if (e.type !== "statement") continue;
          if (e.x.kind !== "conjecture") look(e, e.x.id, "statedBy", e.x.statedBy, e.x.stated);
          proofsOf(e).forEach(({ b, j }) => { if (Array.isArray(b.people)) look(e, `${e.x.id}: proof ${b.id}`, "proof people", b.people, DATING.proofYear(e.x, j)); });
        }
        return out;
      } },
  ];

  // all findings of the rules ids (all rules without ids), in the order of the rules
  function run(ctx, ids) {
    const I = indexOf(ctx), want = ids ? new Set(ids) : null;
    return RULES.filter((r) => !want || want.has(r.id)).flatMap((r) => r.check(ctx || {}, I));
  }
  // the line of a warning in the checkers
  const line = (f) => `${f.rule}: ${f.at}: ${f.message}`;

  const PLAUSIBILITY = { RULES, TOL, run, creditOf, line, fold, tolP4 };
  if (typeof window !== "undefined") window.PLAUSIBILITY = PLAUSIBILITY;
  if (typeof module !== "undefined") module.exports = PLAUSIBILITY;
})();
