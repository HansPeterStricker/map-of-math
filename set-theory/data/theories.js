// Theories and programs with their home in set-theory/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js set-theory.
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
//   axioms          only theories: the statements the theory assumes without proof; a subset of members.theorems (todo B333)
//   missingCentral  names of central theorems that are not nodes yet; step 5 of todo B305 replaces them by ids in central
//   members         { concepts, theorems, methods }: the nodes that belong to the theory
//   refs            standard works: { work, loc? }, work a key of shared_scripts/references.js (optional)
// References without prefix are nodes of this folder; "<prefix>:<id>" are nodes of other folders.
window.ST_THEORIES = {
  title: "Theories and programs of set theory",
  theories: [
    { id: "zfc", name: "Zermelo–Fraenkel set theory ZFC", kind: "theory", year: 1908, people: ["ernst-zermelo"], yearNote: "Zermelo (1908); replacement in Fraenkel and Skolem (1922), foundation in von Neumann (1925) and Zermelo (1930).", formal: true, importance: 4, complexity: 3, subarea: "03E30", field: [3], msc: ["03E"], msc5: "03E30",
      formula: String.raw`\mathrm{ZF} + \mathrm{AC}`,
      text: "The first-order axioms of extensionality, pairing, union, power set, infinity, separation, replacement and foundation (ZF), with the axiom of choice AC (every family of non-empty sets has a choice function); the usual foundation of mathematics.",
      short: "ZFC is the first-order set theory of the Zermelo–Fraenkel axioms together with the axiom of choice, the usual foundation of mathematics.",
      concepts: ["lo:formula", "set", "union", "power-set", "choice-function"], uses: ["zf"],
      central: [],
      axioms: ["ax-extensionality", "ax-pairing", "ax-union", "ax-power-set", "ax-infinity", "ax-separation", "ax-replacement", "ax-foundation", "axiom-of-choice"],
      members: {
        concepts: [],
        theorems: ["ax-extensionality", "ax-pairing", "ax-union", "ax-power-set", "ax-infinity", "ax-separation", "ax-replacement", "ax-foundation", "axiom-of-choice"],
        methods: [],
      } },
    { id: "inner-model-theory", name: "Inner model theory", kind: "theory", year: 1938, yearNote: "Gödel's constructible universe (1938). Developed further by Jensen, Mitchell and Steel.", aliases: ["inner model program"], importance: 3, complexity: 5, subarea: "03E45", field: [3], msc: ["03E"], msc5: "03E45", people: ["kurt-godel"],
      text: "The construction and fine analysis of canonical transitive class models of ZFC such as Gödel's constructible universe L and the core models for large cardinals. Its results give lower bounds for the consistency strength of statements, for example through Jensen's covering lemma.",
      short: "Inner model theory constructs and analyzes canonical transitive class models of ZFC such as L, giving lower bounds for consistency strength.",
      uses: ["zfc"],
      central: ["constructible-universe-zf", "l-satisfies-gch", "jensen-covering-lemma"],
      members: {
        concepts: ["constructible-universe"],
        theorems: ["constructible-universe-zf", "l-satisfies-gch", "jensen-covering-lemma","l-satisfies-ac", "condensation-lemma", "consistency-ac-gch", "scott-measurable-not-l"],
        methods: ["inner-model-method"],
      } },
    { id: "pcf-theory", name: "PCF theory", kind: "theory", year: "1978/1989", tags: { "wolf-prize": [2001] }, yearNote: "Shelah (from 1978); earliest founding paper not determined.", aliases: ["theory of possible cofinalities"], importance: 2, complexity: 5, subarea: "03E04", field: [3], msc: ["03E"], msc5: "03E04", people: ["saharon-shelah"],
      text: "Shelah's theory of the possible cofinalities of ultraproducts of sets of regular cardinals. It yields bounds on cardinal exponentiation that ZFC proves, for example ℵ<sub>ω</sub><sup>ℵ<sub>0</sub></sup> < ℵ<sub>ω<sub>4</sub></sub> when ℵ<sub>ω</sub> is a strong limit cardinal.",
      short: "PCF theory studies the possible cofinalities of ultraproducts of sets of regular cardinals and yields bounds on cardinal exponentiation in ZFC.",
      uses: ["zfc"],
      central: ["shelah-aleph-omega-bound"],
      members: {
        concepts: [],
        theorems: ["shelah-aleph-omega-bound"],
        methods: [],
      } },
    { id: "zf", name: "Zermelo–Fraenkel set theory ZF", kind: "theory", year: 1908, yearNote: "Zermelo (1908); replacement in Fraenkel and Skolem (1922).", formal: true, aliases: ["ZF"], importance: 3, complexity: 3, subarea: "03E30", field: [3], msc: ["03E"], msc5: "03E30", people: ["ernst-zermelo"],
      text: "The first-order axioms of extensionality, pairing, union, power set, infinity, separation, replacement and foundation, without the axiom of choice. Gödel's constructible universe L is a model of ZF in which choice holds, and Cohen's forcing gives models of ZF in which it fails, so choice is independent of ZF.",
      short: "ZF is the first-order set theory of extensionality, pairing, union, power set, infinity, separation, replacement and foundation, without choice.",
      concepts: ["lo:formula", "set", "union", "power-set"],
      central: [],
      axioms: ["ax-extensionality", "ax-pairing", "ax-union", "ax-power-set", "ax-infinity", "ax-separation", "ax-replacement", "ax-foundation"],
      members: {
        concepts: [],
        theorems: ["ax-extensionality", "ax-pairing", "ax-union", "ax-power-set", "ax-infinity", "ax-separation", "ax-replacement", "ax-foundation"],
        methods: [],
      } },
    { id: "zfc-ma", name: "ZFC with Martin's axiom", kind: "theory", formal: true, aliases: ["ZFC + MA"], importance: 2, complexity: 4, subarea: "03E50", field: [3], msc: ["03E"], msc5: "03E50", year: 1970, people: ["donald-a-martin", "robert-m-solovay"],
      formula: String.raw`\mathrm{ZFC} + \mathrm{MA}`,
      text: "ZFC together with Martin's axiom MA: every partial order with the countable chain condition has a filter meeting any fewer than 2<sup>ℵ<sub>0</sub></sup> dense sets. With the negation of the continuum hypothesis it is consistent relative to ZFC and decides many questions of analysis and topology, such as the Suslin hypothesis.",
      short: "ZFC with Martin's axiom adds that every partial order with the countable chain condition has a filter meeting fewer than continuum many dense sets.",
      uses: ["zfc"],
      central: [],
      axioms: ["martin-axiom"],
      members: {
        concepts: [],
        theorems: ["martin-axiom"],
        methods: [],
      } },
    { id: "zf-ad", name: "ZF with the axiom of determinacy", kind: "theory", formal: true, aliases: ["ZF + AD"], importance: 2, complexity: 4, subarea: "03E60", field: [3], msc: ["03E"], msc5: "03E60", year: 1962, people: ["jan-mycielski", "hugo-steinhaus"],
      formula: String.raw`\mathrm{ZF} + \mathrm{AD}`,
      text: "ZF together with the axiom of determinacy AD: every infinite game of natural numbers with a winning set of sequences is determined. It contradicts the axiom of choice, but in it every set of reals is Lebesgue measurable and has the Baire property; its consistency follows from large cardinals.",
      short: "ZF with the axiom of determinacy adds to ZF that every infinite game of natural numbers is determined; it contradicts the axiom of choice.",
      uses: ["zf"],
      central: [],
      axioms: ["axiom-of-determinacy"],
      members: {
        concepts: [],
        theorems: ["axiom-of-determinacy"],
        methods: [],
      } },
  ],
};
