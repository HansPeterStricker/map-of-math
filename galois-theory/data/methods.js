// Proof methods with their home in galois-theory/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js galois-theory.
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
// References from other folders: "gal:<id>". Rated from memory, not checked by a specialist.
window.GAL_METHODS = {
  title: "Proof methods of Galois theory",
  methods: [
    { id: "degree-argument", name: "Degree argument", size: "step", importance: 3, complexity: 3, subarea: "algebraic", field: [12], msc: ["12F"], msc5: "12F05",
      text: "Computes the degree of a field extension in a tower by multiplying the degrees of the steps and derives a contradiction from divisibility. Shows that doubling the cube and trisecting the angle are impossible with ruler and compass and bounds degrees of compositum fields.",
      short: "The degree argument multiplies the degrees of the steps in a tower of field extensions and derives a contradiction from divisibility.",
      example: "geo:classical-constructions-impossible",
      justifiedBy: ["gal:tower-law"],
      uses: ["gal:field-extension"],
      year: 1837, yearNote: "Wantzel, Recherches sur les moyens de reconnaître si un problème de géométrie peut se résoudre avec la règle et le compas (1837).",
      people: ["pierre-wantzel"] },
    { id: "galois-group-reduction", name: "Passage to the Galois group", size: "tool", importance: 3, complexity: 3, subarea: "galois", field: [12], msc: ["12F"], msc5: "12F10",
      text: "Translates a question about intermediate fields or about the solution of an equation into a question about subgroups of the Galois group, solves it with group theory and translates back. Proves the unsolvability of the general quintic and characterizes constructible polygons.",
      short: "Passage to the Galois group translates a question about intermediate fields or equations into one about subgroups, solves it and translates back.",
      example: "gal:abel-ruffini",
      justifiedBy: ["gal:fundamental-theorem-of-galois-theory"],
      year: 1832, yearNote: "Galois' letter to Chevalier, printed in the Revue encyclopédique (1832); the memoir itself was published in 1846.",
      people: ["evariste-galois"] },
    { id: "reduction-mod-p-galois", name: "Galois groups by reduction modulo p", size: "step", importance: 2, complexity: 3, subarea: "galois", field: [12], msc: ["12F"], msc5: "12F10",
      text: "Finds cycle types in the Galois group of an integer polynomial by factoring it modulo primes that do not divide the discriminant. A practical way to show that a Galois group is the full symmetric group.",
      short: "Reduction modulo p finds cycle types in the Galois group of an integer polynomial by factoring it modulo primes not dividing the discriminant.",
      example: "gal:dedekind-reduction-mod-p",
      justifiedBy: ["gal:dedekind-reduction-mod-p"],
      year: 1878, yearNote: "Dedekind, Über den Zusammenhang zwischen der Theorie der Ideale und der Theorie der höheren Congruenzen (1878); Frobenius (1880, published 1896).",
      people: ["richard-dedekind"] },
  ],
};
