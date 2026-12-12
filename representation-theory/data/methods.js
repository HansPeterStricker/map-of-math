// Proof methods with their home in representation-theory/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js representation-theory.
//
// Fields of a method:
//   id, name     identifier (unique in this file) and English name
//   size         "tool" (a large tool that carries whole proofs or theories) or "step" (a small recurring step)
//   importance   1 to 5, for the whole of mathematics (skill 20-rating-importance, section 2.4)
//   subarea, field, msc, msc5   classification as for theorems (subarea: a subarea key of this folder)
//   text         what the method does and when it applies; synonyms
//   example      a typical theorem proved with the method ("<prefix>:<id>")
//   justifiedBy  theorems that prove that the method is correct (optional)
//   uses         concepts the method needs (optional)
//   year, who    first use or first systematic use (optional)
// The proofs that apply a method name it in their field `methods` (data/theorem-graph.js; assigned in a later step).
// References from other folders: "rt:<id>". Rated from memory, not checked by a specialist.
window.RT_METHODS = {
  title: "Proof methods of representation theory",
  methods: [
    { id: "averaging-over-group", name: "Averaging over a group", size: "step", importance: 2, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      text: "Turns an arbitrary linear map, inner product or projection into an invariant one by averaging it over a finite group (or integrating over a compact group with Haar measure; the Reynolds operator). Proves Maschke's theorem, the existence of invariant inner products and the finite generation of invariant rings.",
      short: "Averaging over a group makes a linear map, inner product or projection invariant by averaging over a finite group or integrating over a compact one.",
      example: "rt:maschke-theorem",
      justifiedBy: ["ana:haar-measure-existence"],
      year: 1899, yearNote: "Hurwitz (1897) averaged over compact groups.",
      people: ["heinrich-maschke"] },
    { id: "character-method", name: "Character-theoretic arguments", size: "tool", importance: 2, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      text: "Proves statements about finite groups through the values and orthogonality of their irreducible characters, often with arithmetic of algebraic integers. Burnside's p<sup>a</sup>q<sup>b</sup> theorem and Frobenius's theorem on Frobenius groups have no early character-free proofs.",
      short: "Character-theoretic arguments prove statements about finite groups through values and orthogonality of irreducible characters and algebraic integers.",
      example: "gt:burnside-paqb",
      justifiedBy: ["rt:character-orthogonality", "rt:burnside-character-vanishing"],
      year: 1896,
      people: ["ferdinand-georg-frobenius"] },
  ],
};
