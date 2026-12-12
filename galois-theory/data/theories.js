// Theories and programs with their home in galois-theory/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js galois-theory.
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
window.GAL_THEORIES = {
  title: "Theories and programs of Galois theory",
  theories: [
    { id: "galois-theory", name: "Galois theory", kind: "theory", year: 1846, yearNote: "Galois' memoir on the solvability of equations (submitted 1830, rejected 1831), published by Liouville in 1846; field-theoretic form by Dedekind and Weber, abstract form by Artin (1938, 1942). Dedekind and Artin developed the field-theoretic form.", yearRef: { url: "https://en.wikipedia.org/wiki/Galois_theory", loc: "History", quote: "remained unpublished until 1846 when it was published by Joseph Liouville", accessed: "2026-11-15" }, importance: 5, complexity: 3, subarea: "12F10", field: [12], msc: ["12F"], msc5: "12F10", people: ["evariste-galois"],
      text: "Relates a field extension to its group of automorphisms: for a finite Galois extension the intermediate fields correspond to the subgroups of the Galois group. It decides solvability of equations by radicals and constructibility with ruler and compass, and many proofs in other areas use it as a whole.",
      short: "Galois theory relates a field extension to its automorphism group: for a finite Galois extension the intermediate fields correspond to the subgroups.",
      central: ["fundamental-theorem-of-galois-theory", "solvability-by-radicals"],
      members: {"concepts":["fixed-field", "galois-extension", "galois-group-of-polynomial", "abelian-extension", "cyclic-extension", "radical-extension", "solvable-by-radicals", "general-polynomial", "kummer-extension", "artin-schreier-extension", "normal-basis"],"theorems":["fundamental-theorem-of-galois-theory", "solvability-by-radicals", "dedekind-independence", "artin-fixed-field", "galois-characterizations", "galois-group-permutes-roots", "discriminant-alternating-criterion", "translation-theorem", "cyclotomic-extension-galois", "normal-basis-theorem", "hilbert-90", "additive-hilbert-90", "cyclic-kummer-extensions", "kummer-theory", "artin-schreier-theorem", "prime-degree-transposition-symmetric", "abel-ruffini", "casus-irreducibilis", "general-polynomial-galois-group", "dedekind-reduction-mod-p", "galois-prime-degree", "every-finite-group-is-galois", "geo:gauss-wantzel", "ft:subfields-of-finite-field", "ft:real-closed-adjoin-i"],"methods":["galois-group-reduction", "reduction-mod-p-galois"]} },
    { id: "infinite-galois-theory", name: "Infinite Galois theory", kind: "theory", year: 1928, yearNote: "Krull, Galoissche Theorie der unendlichen algebraischen Erweiterungen (Mathematische Annalen 100, 1928).", importance: 3, complexity: 4, subarea: "12F10", field: [12], msc: ["12F"], msc5: "12F10", people: ["wolfgang-krull"],
      text: "Galois theory of infinite algebraic extensions: the Galois group is a profinite group, and the intermediate fields correspond to its closed subgroups (Krull 1928). It makes absolute Galois groups the central objects of algebraic number theory.",
      short: "Infinite Galois theory treats infinite algebraic extensions, whose intermediate fields match the closed subgroups of the profinite Galois group.",
      partOf: ["galois-theory"],
      central: ["krull-infinite-galois-correspondence", "galois-group-profinite"],
      members: {
        concepts: ["krull-topology", "absolute-galois-group"],
        theorems: ["krull-infinite-galois-correspondence", "galois-group-profinite", "absolute-galois-group-finite-field", "shafarevich-free-conjecture"],
        methods: [],
      } },
    { id: "inverse-galois-theory", name: "Inverse Galois theory", kind: "program", year: "1892/1918", yearNote: "Hilbert's irreducibility theorem (1892) realizes the symmetric and alternating groups over the rationals; Noether's approach via invariant fields (1918) states the goal for all finite groups. Shafarevich, Matzat and Thompson developed the program further.", state: "partly-realized", importance: 3, complexity: 4, subarea: "12F12", field: [12], msc: ["12F", "11R", "14H"], msc5: "12F12", people: ["david-hilbert", "emmy-noether"],
      goal: "Realize every finite group as the Galois group of a Galois extension of ℚ, preferably as a regular extension of ℚ(t).",
      text: "Collects methods for the inverse Galois problem: Hilbert's irreducibility theorem, rigidity of conjugacy classes and Belyi's theorem. Abelian, symmetric and solvable groups (Shafarevich) and many simple groups, the Monster among them, are realized over ℚ; the general problem is open.",
      short: "Inverse Galois theory aims to realize every finite group as a Galois group over ℚ and collects methods for this problem.",
      uses: ["galois-theory"],
      central: ["inverse-galois-problem", "regular-inverse-galois-problem"],
      members: {"concepts":["ft:hilbertian-field"],"theorems":["inverse-galois-problem", "regular-inverse-galois-problem", "symmetric-groups-over-q", "abelian-groups-over-q", "shafarevich-solvable", "rigidity-criterion", "monster-over-q", "galois-groups-over-c-t", "ft:hilbert-irreducibility-theorem"],"methods":[]} },
  ],
};
