// Proof methods with their home in elementary-number-theory/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js elementary-number-theory.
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
// References from other folders: "ent:<id>". Rated from memory, not checked by a specialist.
window.ENT_METHODS = {
  title: "Proof methods of elementary number theory",
  methods: [
    { id: "congruence-argument", name: "Working modulo n", size: "step", importance: 3, complexity: 2, subarea: "11A07", field: [11], msc: ["11A"], msc5: "11A07",
      text: "Reduces an equation or a divisibility question modulo a well-chosen n, where only finitely many residues have to be checked. Shows that equations have no integer solutions (no square is 3 modulo 4) and organizes computations with powers.",
      short: "Working modulo n reduces an equation or a divisibility question modulo a well-chosen n, where only finitely many residues have to be checked.",
      example: "ent:fermat-little-theorem",
      uses: ["ent:congruence", "ent:residue-class-ring"],
      year: 1801,
      people: ["carl-friedrich-gauss"] },
    { id: "euclidean-algorithm-method", name: "Euclidean algorithm", size: "step", importance: 3, complexity: 1, subarea: "11A05", field: [11], msc: ["11A"], msc5: "11A05",
      text: "Replaces a pair (a, b) by (b, a mod b) until the remainder vanishes; the last non-zero remainder is the greatest common divisor, and running the steps backwards expresses it as a combination of a and b. Works in every Euclidean domain and underlies continued fractions.",
      short: "The Euclidean algorithm replaces (a, b) by (b, a mod b) until the remainder vanishes; the last non-zero remainder is the greatest common divisor.",
      example: "ent:bezout-identity",
      justifiedBy: ["ent:euclidean-algorithm", "ent:division-with-remainder"],
      year: "-350/-250", yearNote: "Euclid, Elements VII.1–2 (about 300 BC).",
      people: ["euclid"] },
    { id: "multiplicativity-reduction", name: "Reduction to prime powers", size: "step", year: "1750/1850", yearNote: "Euler's computation of φ and σ from prime powers (1750s and 1760s); earliest systematic use not determined.", importance: 2, complexity: 2, subarea: "11A25", field: [11], msc: ["11A"], msc5: "11A25",
      text: "Proves a statement about a multiplicative function or a congruence modulo n by proving it for prime powers and combining the factors, through multiplicativity or the Chinese remainder theorem.",
      short: "Reduction to prime powers proves a statement about a multiplicative function or a congruence modulo n for prime powers and then combines the factors.",
      example: "ent:euler-phi-multiplicative",
      justifiedBy: ["ent:chinese-remainder-theorem", "ent:fundamental-theorem-of-arithmetic"],
      uses: ["ent:multiplicative-function"] },
    { id: "moebius-inversion-method", name: "Möbius inversion", size: "step", importance: 2, complexity: 2, subarea: "11A25", field: [11], msc: ["11A"], msc5: "11A25",
      text: "Recovers a function from its divisor sums by summing against the Möbius function; in counting problems it removes the contributions of proper divisors. Gives formulas for Euler's φ, for the number of irreducible polynomials over a finite field and for primitive necklaces.",
      short: "Möbius inversion recovers a function from its divisor sums by summing against the Möbius function.",
      example: "fnt:cyclotomic-moebius-formula",
      justifiedBy: ["ent:moebius-inversion"],
      uses: ["ent:moebius"],
      year: 1832,
      people: ["august-ferdinand-mobius"] },
    { id: "pairing-inverses", name: "Pairing with inverses", size: "step", year: "1770/1801", yearNote: "Gauss, Disquisitiones Arithmeticae (1801), Art. 77, for Wilson's theorem; earliest use not determined.", importance: 2, complexity: 2, subarea: "11A07", field: [11], msc: ["11A"], msc5: "11A07",
      text: "Evaluates a product or counts a set in a finite group by pairing each element with its inverse (or with another involution); only the self-paired elements remain. Proves Wilson's theorem and, with a different involution, Zagier's one-sentence proof of the two-squares theorem.",
      short: "Pairing with inverses evaluates a product or counts a set by pairing each element with its inverse or another involution; only fixed points remain.",
      example: "ent:wilson-theorem" },
  ],
};
