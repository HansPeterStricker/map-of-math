// Proof methods with their home in field-theory/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js field-theory.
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
// References from other folders: "ft:<id>". Rated from memory, not checked by a specialist.
window.FT_METHODS = {
  title: "Proof methods of field theory",
  methods: [
    { id: "frobenius-argument", name: "Frobenius argument in characteristic p", size: "step", year: "1830/1910", yearNote: "The p-th power map in Galois (1830); systematic for fields of characteristic p with Steinitz (1910).", importance: 2, complexity: 3, subarea: "12E", field: [12], msc: ["12E"], msc5: "12E20",
      text: "Uses that x ↦ x<sup>p</sup> is a ring homomorphism in characteristic p and that its fixed points form the prime field. Proves the structure of finite fields, Fermat's little theorem in a field form and many congruences for binomial coefficients.",
      short: "The Frobenius argument uses that x ↦ x<sup>p</sup> is a ring homomorphism in characteristic p whose fixed points form the prime field.",
      example: "ft:galois-group-of-finite-field",
      justifiedBy: ["ft:frobenius-endomorphism-homomorphism"],
      uses: ["ft:frobenius-endomorphism"] },
    { id: "character-sums-finite-fields", name: "Character sums over finite fields", size: "tool", importance: 3, complexity: 3, subarea: "11T", field: [11, 12], msc: ["11T"], msc5: "11T24",
      text: "Counts solutions of equations over a finite field by expanding indicator functions in additive and multiplicative characters, so that the count becomes a sum of Gauss and Jacobi sums whose absolute values are known. Proves Weil's formula for diagonal equations, the Hasse–Davenport relation and Ax's divisibility theorem.",
      short: "Character sums over finite fields count solutions of equations by expanding indicators in characters, turning the count into Gauss and Jacobi sums.",
      example: "ft:weil-diagonal-equations",
      justifiedBy: ["ft:character-sum-orthogonality"],
      year: 1801, yearNote: "Gauss sums in the Disquisitiones Arithmeticae (1801); Jacobi sums, Weil (1949). Jacobi and Weil (1949) developed the method further.",
      people: ["carl-friedrich-gauss"] },
  ],
};
