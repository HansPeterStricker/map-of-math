// Theories and programs with their home in field-theory/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js field-theory.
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
window.FT_THEORIES = {
  title: "Theories and programs of field theory",
  theories: [
    { id: "differential-galois-theory", name: "Differential Galois theory", kind: "theory", year: "188X", yearNote: "Picard (Comptes rendus 1883, Annales de Toulouse 1887); Vessiot (1892) and Kolchin (from 1948). Vessiot (1892) and Kolchin (from 1948) developed the theory further.", aliases: ["Picard–Vessiot theory"], importance: 3, complexity: 4, subarea: "12H05", field: [12, 34], msc: ["12H", "34M"], msc5: "12H05", people: ["emile-picard"],
      text: "The Galois theory of linear differential equations: a Picard–Vessiot extension has a differential Galois group, a linear algebraic group whose closed subgroups correspond to the intermediate differential fields. An equation is solvable by quadratures exactly when the identity component of its group is solvable.",
      short: "Differential Galois theory is the Galois theory of linear differential equations, with linear algebraic groups as Galois groups.",
      central: ["picard-vessiot-theory", "kolchin-liouvillian-solvability"],
      members: {"concepts":["picard-vessiot-extension", "differential-galois-group"],"theorems":["picard-vessiot-theory", "kolchin-liouvillian-solvability", "de:airy-no-liouvillian-solutions", "de:schlesinger-theorem"],"methods":[]} },
    { id: "galois-cohomology", name: "Galois cohomology", kind: "theory", year: "195X", tags: { "wolf-prize": [2000] }, yearNote: "Tate's cohomology of class field theory (1952) and Hochschild and Nakayama (1952); Serre, Cohomologie galoisienne (1964).", importance: 3, complexity: 4, subarea: "12G05", field: [12, 11], msc: ["12G", "11R", "11S"], msc5: "12G05",
      text: "The cohomology of profinite Galois groups with coefficients in Galois modules. Hilbert's Theorem 90, the description of the Brauer group as H<sup>2</sup> and the duality theorems of Tate and Poitou–Tate make it the language of class field theory and of the arithmetic of algebraic groups.",
      short: "Galois cohomology studies the cohomology of profinite Galois groups with coefficients in Galois modules, the language of class field theory.",
      uses: ["gal:infinite-galois-theory"],
      central: ["gal:hilbert-90", "aa:brauer-group-galois-cohomology"],
      members: {"concepts":["crossed-homomorphism", "cohomological-dimension", "ant:galois-cohomology"],"theorems":["gal:hilbert-90", "aa:brauer-group-galois-cohomology", "serre-conjecture-ii", "aa:period-divides-index", "kt:merkurjev-suslin", "kt:norm-residue-isomorphism-theorem"],"methods":[]} },
    { id: "real-field-theory", name: "Artin–Schreier theory of real fields", kind: "theory", aliases: ["theory of formally real fields"], importance: 2, complexity: 3, subarea: "12D15", field: [12], msc: ["12D"], msc5: "12D15", year: 1927, yearNote: "Artin and Schreier (Abhandlungen Hamburg 5, 1927).", people: ["emil-artin", "otto-schreier"],
      text: "The theory of ordered and formally real fields: a field can be ordered if and only if −1 is not a sum of squares, and every ordered field has a real closure, unique up to isomorphism. It answers Hilbert's seventeenth problem: a real polynomial that is nonnegative everywhere is a sum of squares of rational functions.",
      short: "Artin–Schreier theory studies ordered and formally real fields: a field can be ordered exactly when −1 is not a sum of squares.",
      uses: ["gal:galois-theory"],
      central: ["ordering-extension-lemma", "real-closure-existence-uniqueness", "hilbert-17th-artin"],
      members: {"concepts":["formally-real-field", "real-closed-field", "real-closure"],"theorems":["ordering-extension-lemma", "real-closure-existence-uniqueness", "hilbert-17th-artin", "real-closed-adjoin-i", "artin-schreier-finite-absolute-galois", "pfister-squares"],"methods":[]} },
  ],
};
