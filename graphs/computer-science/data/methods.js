// Proof methods with their home in computer-science/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js computer-science.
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
// References from other folders: "cs:<id>". Rated from memory, not checked by a specialist.
window.CS_METHODS = {
  title: "Proof methods of theoretical computer science",
  methods: [
    { id: "exchange-argument", name: "Exchange argument", size: "step", importance: 2, complexity: 2, subarea: "68W40", field: [68, 90], msc: ["68W"], msc5: "68W40",
      text: "Proves that a greedy algorithm is optimal by transforming any optimal solution step by step into the greedy one without making it worse. The matroid property is exactly what makes the exchange possible.",
      example: "opt:greedy-matroid",
      justifiedBy: ["co:matroid-basis-exchange"],
      year: 1971,
      people: ["jack-edmonds"] },
    { id: "adversary-argument", name: "Adversary argument", size: "step", importance: 2, complexity: 2, subarea: "68W40", field: [68], msc: ["68W", "68Q"], msc5: "68W40",
      text: "Proves a lower bound for the number of queries of an algorithm by letting an adversary answer each query so that as many inputs as possible stay consistent; information-theoretic counting is its simplest form. Gives the n log n bound for comparison sorting.",
      example: "cs:sorting-lower-bound",
      year: "1959/1973", yearNote: "Ford and Johnson (1959); Knuth (1973); earliest systematic use not determined.",
       },
    { id: "amortized-analysis", name: "Amortized analysis", size: "step", importance: 2, complexity: 3, subarea: "68W40", field: [68], msc: ["68W", "68P"], msc5: "68W40", example: "union-find-ackermann",
      text: "Bounds the total cost of a sequence of operations by a potential function that rises in cheap steps and pays for the expensive ones. Analyses dynamic arrays, splay trees and union–find.",
      year: 1985,
      people: ["robert-tarjan"] },
    { id: "hybrid-argument-method", name: "Hybrid argument", size: "step", importance: 2, complexity: 3, subarea: "68P25", field: [68, 94], msc: ["68P", "94A"], msc5: "68P25",
      text: "Shows that two distributions are indistinguishable by passing through a chain of intermediate hybrids that differ in one position at a time; a distinguisher for the ends distinguishes some neighbouring pair. Standard in cryptography and pseudorandomness.",
      example: "cs:yao-next-bit",
      justifiedBy: ["cs:hybrid-argument"],
      year: 1982,
      people: ["shafi-goldwasser", "silvio-micali", "andrew-yao"] },
    // ------------------------------------------------------------ B663.3 (23 November 2026): notions named in the citations of the Wolf and Shaw prizes
    { id: "wu-characteristic-set-method", name: "Wu's method of characteristic sets", size: "tool", importance: 2, complexity: 3, subarea: "68W30", field: [68, 51, 13], msc: ["68W", "68V", "13P"], msc5: "68W30",
      text: "Proves theorems of elementary geometry mechanically. Hypotheses and conclusion are written as polynomial equations in the coordinates; the hypothesis polynomials are brought into triangular form by pseudo-division (a characteristic set in Ritt's sense), and the conclusion follows, under the non-degeneracy conditions that the leading coefficients of the triangular set do not vanish, when its pseudo-remainder with respect to the triangular set is zero; for an irreducible characteristic set this test is also necessary. Wu and his school proved several hundred theorems of Euclidean geometry in this way, among them Feuerbach's theorem; the method also solves systems of polynomial equations. Also called the Ritt–Wu method.",
      example: "geo:feuerbach-theorem",
      uses: ["ca:polynomial-ring"],
      year: 1977, tags: { "shaw-prize": [2006] }, yearNote: "Wu, On the decision problem and the mechanization of theorem-proving in elementary geometry, Scientia Sinica 21 (1978), Chinese version 1977; Ritt had introduced characteristic sets for differential polynomials (1932, 1950).",
      people: ["wu-wenjun"] },
  ],
};
