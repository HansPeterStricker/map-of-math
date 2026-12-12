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
      short: "The exchange argument proves a greedy algorithm optimal by turning any optimal solution step by step into the greedy one without making it worse.",
      example: "opt:greedy-matroid",
      justifiedBy: ["co:matroid-basis-exchange"],
      year: 1971,
      people: ["jack-edmonds"] },
    { id: "adversary-argument", name: "Adversary argument", size: "step", importance: 2, complexity: 2, subarea: "68W40", field: [68], msc: ["68W", "68Q"], msc5: "68W40",
      text: "Proves a lower bound for the number of queries of an algorithm by letting an adversary answer each query so that as many inputs as possible stay consistent; information-theoretic counting is its simplest form. Gives the n log n bound for comparison sorting.",
      short: "The adversary argument proves query lower bounds by answering each query so that as many inputs as possible stay consistent.",
      example: "cs:sorting-lower-bound",
      year: "1959/1973", yearNote: "Ford and Johnson (1959); Knuth (1973); earliest systematic use not determined.",
       },
    { id: "amortized-analysis", name: "Amortized analysis", size: "step", importance: 2, complexity: 3, subarea: "68W40", field: [68], msc: ["68W", "68P"], msc5: "68W40", example: "union-find-ackermann",
      text: "Bounds the total cost of a sequence of operations by a potential function that rises in cheap steps and pays for the expensive ones. Analyses dynamic arrays, splay trees and union–find.",
      short: "Amortized analysis bounds the total cost of a sequence of operations by a potential that rises in cheap steps and pays for expensive ones.",
      year: 1985,
      people: ["robert-tarjan"] },
    { id: "hybrid-argument-method", name: "Hybrid argument", size: "step", importance: 2, complexity: 3, subarea: "68P25", field: [68, 94], msc: ["68P", "94A"], msc5: "68P25",
      text: "Shows that two distributions are indistinguishable by passing through a chain of intermediate hybrids that differ in one position at a time; a distinguisher for the ends distinguishes some neighbouring pair. Standard in cryptography and pseudorandomness.",
      short: "The hybrid argument shows two distributions indistinguishable via a chain of hybrids, each differing from the next in one position.",
      example: "cs:yao-next-bit",
      justifiedBy: ["cs:hybrid-argument"],
      year: 1982,
      people: ["shafi-goldwasser", "silvio-micali", "andrew-yao"] },
    // ------------------------------------------------------------ B663.3 (23 November 2026): notions named in the citations of the Wolf and Shaw prizes
    { id: "wu-characteristic-set-method", name: "Wu's method of characteristic sets", size: "tool", importance: 2, complexity: 3, subarea: "68W30", field: [68, 51, 13], msc: ["68W", "68V", "13P"], msc5: "68W30",
      text: "Proves theorems of elementary geometry mechanically. Hypotheses and conclusion are written as polynomial equations in the coordinates; the hypothesis polynomials are brought into triangular form by pseudo-division (a characteristic set in Ritt's sense), and the conclusion follows, under the non-degeneracy conditions that the leading coefficients of the triangular set do not vanish, when its pseudo-remainder with respect to the triangular set is zero; for an irreducible characteristic set this test is also necessary. Wu and his school proved several hundred theorems of Euclidean geometry in this way, among them Feuerbach's theorem; the method also solves systems of polynomial equations. Also called the Ritt–Wu method.",
      short: "Wu's method proves geometry theorems by writing them as polynomial equations, triangularizing the hypotheses and pseudo-dividing the conclusion.",
      example: "geo:feuerbach-theorem",
      uses: ["ca:polynomial-ring"],
      year: 1977, tags: { "shaw-prize": [2006] }, yearNote: "Wu, On the decision problem and the mechanization of theorem-proving in elementary geometry, Scientia Sinica 21 (1978), Chinese version 1977; Ritt had introduced characteristic sets for differential polynomials (1932, 1950).",
      people: ["wu-wenjun"] },
    { id: "computer-assisted-proof", name: "Computer-assisted proof", size: "tool", importance: 3, complexity: 3, subarea: "68V05", field: [68,65], msc: ["68V", "65G"], msc5: "68V05", example: "gr:four-color-theorem", text: "Reduces a statement to finitely many cases or to finitely many numerical inequalities and settles these with a computer program: an exhaustive search, the check of a list of configurations, or computations in interval arithmetic that give rigorous bounds. The proof consists of the reduction and of the program with its result; the computation is too long to be checked by hand. Proves the four colour theorem, the Kepler conjecture, the existence of the Lorenz attractor and the non-existence of a projective plane of order 10.", short: "A computer-assisted proof reduces a statement to finitely many cases or numerical inequalities and settles them with a program.", uses: ["num:interval-arithmetic"], justifiedBy: ["num:interval-inclusion"], year: "1967/1976", yearNote: "Wikipedia's list of theorems proved with the help of computer programs begins with the common fixed point problem (1967); the four colour theorem (1976) was the first major theorem proved in this way." },
    { id: "divide-and-conquer", name: "Divide and conquer", size: "step", importance: 3, complexity: 2, subarea: "68W40", field: [68], msc: ["68W"], msc5: "68W40", example: "merge-sort-bound", text: "Splits a problem of size n into smaller instances of the same problem, solves them recursively and combines their solutions. The cost then satisfies a divide-and-conquer recurrence, which the master theorem or a direct induction solves. Gives the bounds for merge sort, the fast Fourier transform, Strassen's matrix multiplication and selection in linear time.", short: "Divide and conquer splits a problem into smaller instances of itself, solves them recursively and combines their solutions.", uses: ["divide-and-conquer-recurrence"], year: 1945, yearNote: "Merge sort, von Neumann (1945), the first algorithm of this kind developed for computers and analysed; Gauss described the scheme of the fast Fourier transform in 1805, Karatsuba's multiplication is of 1960.", people: ["john-von-neumann"] },
  ],
};
