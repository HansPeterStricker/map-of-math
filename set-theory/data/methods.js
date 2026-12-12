// Proof methods with their home in set-theory/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js set-theory.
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
// References from other folders: "st:<id>". Rated from memory, not checked by a specialist.
window.ST_METHODS = {
  title: "Proof methods of set theory",
  methods: [
    { id: "diagonal-argument", name: "Diagonal argument", size: "step", importance: 5, complexity: 2, subarea: "03E10", field: [3], msc: ["03E"], msc5: "03E10",
      text: "Constructs an object that differs from the n-th member of a given list at the n-th place, so the list cannot contain all objects. Shows that ℝ and power sets are uncountable and, in computability, that the halting problem is undecidable; Russell's paradox, the incompleteness theorems and the hierarchy theorems follow the same pattern.",
      short: "The diagonal argument constructs an object differing from the n-th member of a given list at the n-th place, so the list cannot contain all objects.",
      example: "st:reals-uncountable",
      uses: ["st:set", "st:map"],
      year: 1891, yearRef: { url: "https://en.wikipedia.org/wiki/Cantor%27s_diagonal_argument", quote: "Georg Cantor published this proof in 1891, but it was not his first proof of the uncountability of the real numbers, which appeared in 1874.", accessed: "2026-11-17" },
      people: ["georg-cantor"] },
    { id: "transfinite-induction-method", name: "Transfinite induction", size: "tool", importance: 4, complexity: 3, subarea: "03E10", field: [3], msc: ["03E"], msc5: "03E10",
      text: "Proves a statement for all ordinals (or along any well-order) by showing that it holds for an ordinal whenever it holds for all smaller ones; in practice: zero, successor and limit steps. Extends mathematical induction beyond the natural numbers.",
      short: "Transfinite induction proves a statement for all ordinals by showing that it holds for an ordinal whenever it holds for all smaller ones.",
      example: "st:well-orders-isomorphic-to-ordinals",
      justifiedBy: ["st:transfinite-induction", "st:ordinals-well-ordered"],
      uses: ["st:ordinal", "st:well-order"],
      year: 1897,
      people: ["georg-cantor"] },
    { id: "transfinite-recursion-method", name: "Transfinite recursion", size: "step", importance: 3, complexity: 3, subarea: "03E10", field: [3], msc: ["03E"], msc5: "03E10",
      text: "Defines an object at each ordinal from the objects at all smaller ordinals, with a rule for limits. Constructs the cumulative hierarchy, the constructible universe, Borel hierarchies and well-orderings, and strings choices along a well-order.",
      short: "Transfinite recursion defines an object at each ordinal from the objects at all smaller ordinals, with a rule for limit ordinals.",
      example: "st:constructible-universe-zf",
      justifiedBy: ["st:transfinite-recursion"],
      uses: ["st:ordinal"],
      year: 1908, yearNote: "Von Neumann (1923) gave the general form.",
      people: ["ernst-zermelo"] },
    { id: "zorn-argument", name: "Maximality argument via Zorn's lemma", size: "step", importance: 4, complexity: 3, subarea: "03E25", field: [3], msc: ["03E"], msc5: "03E25",
      text: "Proves that an object exists by ordering partial solutions, checking that every chain has an upper bound and showing that a maximal element is a full solution. Gives bases of vector spaces, maximal ideals, algebraic closures and the Hahn–Banach theorem; equivalent to the axiom of choice.",
      short: "The Zorn maximality argument orders partial solutions, checks that every chain has an upper bound and shows that a maximal element is a full solution.",
      example: "ca:existence-of-maximal-ideals",
      justifiedBy: ["st:zorn-lemma"],
      year: 1935, yearNote: "Kuratowski (1922) used an equivalent principle.",
      people: ["max-august-zorn"] },
    { id: "forcing-method", name: "Forcing", size: "tool", importance: 4, complexity: 4, subarea: "03E40", field: [3], msc: ["03E"], msc5: "03E40",
      text: "Extends a model of set theory by a generic object over a partial order of conditions and decides which statements hold in the extension through the forcing relation. Proves independence results such as that of the continuum hypothesis; variants are used in descriptive set theory and combinatorics.",
      short: "Forcing extends a model of set theory by a generic object over a partial order and decides truth in the extension by the forcing relation.",
      example: "st:generic-extension-zfc",
      justifiedBy: ["st:forcing-theorem", "st:generic-filter-exists"],
      uses: ["st:forcing-poset", "st:generic-filter", "st:forcing-relation"],
      year: 1963, tags: { "fields-medal": [1966] },
      people: ["paul-cohen"] },
    { id: "inner-model-method", name: "Inner models", size: "tool", importance: 2, complexity: 4, subarea: "03E35", field: [3], msc: ["03E"], msc5: "03E35",
      text: "Proves the relative consistency of a statement by finding, inside any model of set theory, a definable class model in which it holds, above all the constructible universe L. Gives the consistency of the axiom of choice and of the generalized continuum hypothesis.",
      short: "The inner model method proves relative consistency by finding, inside any model of set theory, a definable class model in which the statement holds.",
      example: "st:consistency-ac-gch",
      justifiedBy: ["st:constructible-universe-zf"],
      year: 1938,
      people: ["kurt-godel"] },
    { id: "minimal-bad-sequence", name: "Minimal bad sequence", size: "step", importance: 2, complexity: 3, subarea: "06A", field: [6,5], msc: ["06A", "05C"], msc5: "06A07", example: "gr:kruskal-tree-theorem", text: "Proves that a quasi-order is a well-quasi-order by contradiction. If there were a bad sequence, one would choose a minimal one, in which every term is as small as possible among all bad sequences with the same earlier terms. Minimality shows that the parts of its terms (the branches of trees, the tails of words) are well-quasi-ordered, and this gives two comparable terms of the sequence itself. Proves Higman's lemma, Kruskal's tree theorem and the well-quasi-ordering steps of graph minor theory.", short: "The minimal bad sequence argument proves a well-quasi-ordering by contradiction, finding two comparable terms in a minimal bad sequence.", uses: ["well-quasi-order"], year: 1963, yearNote: "Nash-Williams, On well-quasi-ordering finite trees, Proc. Cambridge Philos. Soc. 59 (1963) 833–835.", people: ["crispin-nash-williams"] },
  ],
};
