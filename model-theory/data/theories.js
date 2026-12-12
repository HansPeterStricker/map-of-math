// Theories and programs with their home in model-theory/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js model-theory.
//
// Fields of an entry:
//   id, name        identifier (unique among the theories of this file) and English name
//   kind            "theory" or "program"
//   formal          true at a formal system (optional)
//   state           only programs: "open" | "partly-realized" | "realized" | "abandoned"
//   aliases         further names (optional; rules of graphs/CLAUDE.md 2.1)
//   importance      1 to 5 (skill 20); complexity 1 to 5 (skill 50: of the central statements, at a program of its goal)
//   subarea, field, msc, msc5   classification as for theorems; the first class of msc gives the home folder
//   year, who       origin (optional)
//   goal            only programs, required: the goal in one or two sentences
//   formula         only formal systems: the axioms in short form
//   text            what the theory describes and what its central statements achieve
//   concepts        concepts in which the theory is formulated without belonging to it (optional)
//   isA             concepts of which the theory is a case (optional; formal systems)
//   uses            theories this one builds on (optional)
//   partOf          theories or programs this one is a part of (optional)
//   central         the central theorems of a theory or the guiding conjectures of a program; a subset of members.theorems
//                   (with the members of the parts)
//   missingCentral  names of central theorems that are not nodes yet; step 5 of todo B305 replaces them by ids in central
//   members         { concepts, theorems, methods }: the nodes that belong to the theory
//   refs            standard works: { work, loc? }, work a key of shared_scripts/references.js (optional)
// References without prefix are nodes of this folder; "<prefix>:<id>" are nodes of other folders.
window.MT_THEORIES = {
  title: "Theories and programs of model theory",
  theories: [
    { id: "theory-acf", name: "Theory of algebraically closed fields", kind: "theory", year: "1930/1951", yearNote: "Algebraically closed fields in Steinitz (1910); completeness and quantifier elimination by Tarski (about 1930, published 1948 and 1951).", formal: true, importance: 2, complexity: 3, subarea: "tame", field: [3], msc: ["03C"], msc5: "03C60",
      formula: String.raw`\mathrm{ACF}_p`,
      text: "The field axioms together with, for each n ≥ 1, the sentence that every monic polynomial of degree n has a root; ACF<sub>p</sub> adds the sentences fixing the characteristic p (a prime or 0).",
      short: "The theory of algebraically closed fields consists of the field axioms and, for each degree, the axiom that every monic polynomial of it has a root.",
      concepts: ["gal:algebraically-closed-field", "ca:characteristic"], isA: ["lo:theory"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "theory-rcf", name: "Theory of real closed fields", kind: "theory", year: "1927/1948", yearNote: "Real closed fields in Artin and Schreier (1927); Tarski's decision method (about 1930, published 1948).", formal: true, importance: 2, complexity: 3, subarea: "tame", field: [3], msc: ["03C"], msc5: "03C64",
      formula: String.raw`\mathrm{RCF}`,
      text: "In the language of ordered rings: the ordered field axioms, every positive element is a square, and every polynomial of odd degree has a root. Its models are the real closed fields, ℝ and the real algebraic numbers among them.",
      short: "The theory of real closed fields axiomatizes ordered fields in which every positive element is a square and every odd-degree polynomial has a root.",
      concepts: ["ft:real-closed-field"], isA: ["lo:theory"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "stability-theory", name: "Stability theory", kind: "theory", year: "1962/1965", tags: { "wolf-prize": [2001] }, yearNote: "Morley's categoricity theorem (thesis 1962, published 1965). Shelah developed the general theory from 1969.", importance: 3, complexity: 5, subarea: "03C45", field: [3], msc: ["03C"], msc5: "03C45", people: ["michael-d-morley"],
      text: "The study of complete first-order theories by counting types: a theory is stable if it has few types over every set of parameters. Its central results are Morley's categoricity theorem and Shelah's classification theory, culminating in the main gap theorem on the number of models.",
      short: "Stability theory studies complete first-order theories by counting types, a theory being stable if it has few types over every set of parameters.",
      central: ["morley-categoricity", "shelah-main-gap", "baldwin-lachlan"],
      members: {
        concepts: ["stable-theory", "omega-stable", "morley-rank", "strongly-minimal", "nip-theory"],
        theorems: ["morley-categoricity", "shelah-main-gap", "baldwin-lachlan", "categorical-implies-omega-stable", "omega-stable-ranked", "omega-stable-prime-models", "stable-iff-nip-nsop", "cherlin-zilber-conjecture", "differential-closure"],
        methods: [],
      } },
    { id: "geometric-stability-theory", name: "Geometric stability theory", kind: "theory", year: "1975/1985", yearNote: "Zilber's work of the late 1970s and early 1980s; earliest founding paper not determined. Developed further by Hrushovski and Pillay.", importance: 2, complexity: 5, subarea: "03C45", field: [3], msc: ["03C", "14A"], msc5: "03C45", people: ["boris-zilber"],
      text: "The part of stability theory that studies the combinatorial geometry of forking and of strongly minimal sets and recovers groups and fields from it. Hrushovski used it, with Zariski geometries, to prove the Mordell–Lang conjecture for function fields.",
      short: "Geometric stability theory studies the combinatorial geometry of forking and of strongly minimal sets and recovers groups and fields from it.",
      partOf: ["stability-theory"],
      central: ["zariski-geometries-trichotomy", "group-configuration-theorem"],
      members: {
        concepts: [],
        theorems: ["zariski-geometries-trichotomy", "group-configuration-theorem","hrushovski-construction", "hrushovski-mordell-lang"],
        methods: [],
      } },
    { id: "o-minimality", name: "O-minimality", kind: "theory", year: "1984/1986", tags: { "fields-medal": [2026] }, yearNote: "Van den Dries (1984); Pillay and Steinhorn (1986).", aliases: ["o-minimal geometry"], importance: 3, complexity: 4, subarea: "03C64", field: [3], msc: ["03C", "14P"], msc5: "03C64", people: ["lou-van-den-dries", "anand-pillay", "charles-steinhorn", "julia-f-knight"],
      text: "The theory of o-minimal structures, ordered structures in which every definable subset of the line is a finite union of points and intervals. Definable sets then admit cell decompositions and behave like semialgebraic sets; the Pila–Wilkie counting theorem has made the theory a tool in Diophantine geometry.",
      short: "O-minimality studies ordered structures in which every definable subset of the line is a finite union of points and intervals.",
      central: ["cell-decomposition", "o-minimal-monotonicity", "pila-wilkie", "wilkie-theorem"],
      members: {
        concepts: ["o-minimal-structure"],
        theorems: ["cell-decomposition", "o-minimal-monotonicity", "pila-wilkie", "wilkie-theorem", "rcf-o-minimal"],
        methods: [],
      } },
    { id: "theory-dlo", name: "Theory of dense linear orders without endpoints", kind: "theory", year: "1895/1927", yearNote: "Cantor's isomorphism theorem (1895); quantifier elimination by Langford (1927).", formal: true, aliases: ["DLO"], importance: 2, complexity: 1, subarea: "basics", field: [3], msc: ["03C", "06A"], msc5: "03C35",
      formula: String.raw`mathrm{LO} + mathrm{dense} + mathrm{no endpoints}`,
      text: "The first-order theory of dense linear orders without endpoints. By Cantor's back-and-forth argument any two countable models are isomorphic, so the theory is ℵ<sub>0</sub>-categorical and, by the Łoś–Vaught test, complete; it also has quantifier elimination. Its countable model is the ordered set of rational numbers.",
      short: "The theory of dense linear orders without endpoints is a complete first-order theory whose countable model is the ordered set of rational numbers.",
      concepts: ["st:total-order"], isA: ["lo:theory"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "theory-dcf0", name: "Theory of differentially closed fields of characteristic 0", kind: "theory", year: 1959, yearNote: "A. Robinson (1959); Blum's thesis (1968).", formal: true, aliases: ["DCF0"], importance: 2, complexity: 4, subarea: "classification", field: [3, 12], msc: ["03C", "12H"], msc5: "03C60", people: ["abraham-robinson"],
      formula: String.raw`mathrm{DF}_0 + mathrm{DC}`,
      text: "The model companion of the theory of differential fields of characteristic 0. It is complete, has quantifier elimination and is ω-stable; hence every differential field has a prime model over it, the differential closure, which is unique up to isomorphism but in general not minimal.",
      short: "The theory of differentially closed fields of characteristic 0 is the model companion of the theory of differential fields of characteristic 0.",
      concepts: ["differentially-closed-field"], isA: ["lo:theory"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "theory-scf", name: "Theory of separably closed fields", kind: "theory", formal: true, aliases: ["SCF"], importance: 1, complexity: 4, subarea: "classification", field: [3,12], msc: ["03C", "12L"], msc5: "03C60", year: "1967/1979", yearNote: "Unverified: Ershov, Fields with a solvable theory (1967): completeness for a fixed characteristic and degree of imperfection; stability in Wood (1979); elimination of quantifiers in a suitable language in Delon (1988).", formula: "\\mathrm{SCF}_{p,e}", text: "SCF<sub>p,e</sub>: the theory of the separably closed fields K of characteristic p > 0 with degree of imperfection e, that is, with [K : K<sup>p</sup>] = p<sup>e</sup> (e = ∞ if this degree is infinite). Each of these theories is complete (Ershov) and stable, but not superstable for e > 0 (Wood); for e = 0 it is the theory of the algebraically closed fields of characteristic p. In characteristic p Hrushovski uses it in the place of the theory of differentially closed fields in his proof of the Mordell–Lang conjecture for function fields.", short: "The theory of separably closed fields axiomatizes the separably closed fields of characteristic p > 0 with a fixed degree of imperfection e.", concepts: ["gal:separably-closed-field", "ca:characteristic"], isA: ["lo:theory"], central: [], members: {"concepts":[],"theorems":[],"methods":[]} },
  ],
};
