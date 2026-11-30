// Proof methods with their home in diophantine-number-theory/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js diophantine-number-theory.
//
// Fields of a method:
//   id, name     identifier (unique in this file) and English name
//   size         "tool" (a large tool that carries whole proofs or theories) or "step" (a small recurring step)
//   importance   1 to 5, for the whole of mathematics (skill 20-rating-importance, section 2.4)
//   area, field, msc, msc5   classification as for theorems (area: an area key of this folder)
//   text         what the method does and when it applies; synonyms
//   example      a typical theorem proved with the method ("<prefix>:<id>")
//   justifiedBy  theorems that prove that the method is correct (optional)
//   uses         concepts the method needs (optional)
//   year, who    first use or first systematic use (optional)
// The proofs that apply a method name it in their field `methods` (data/theorem-graph.js; assigned in a later step).
// References from other folders: "dio:<id>". Rated from memory, not checked by a specialist.
window.DIO_METHODS = {
  title: "Proof methods of Diophantine number theory",
  methods: [
    { id: "infinite-descent", name: "Infinite descent", size: "tool", importance: 3, area: "11D", field: [11], msc: ["11D"], msc5: "11D41",
      text: "Shows that an equation has no positive solution by constructing from any solution a smaller one, which is impossible because the natural numbers are well-ordered. Fermat's method for x<sup>4</sup> + y<sup>4</sup> = z<sup>2</sup>; its modern form with heights proves the Mordell–Weil theorem.",
      example: "dio:flt-exponent-4",
      justifiedBy: ["st:naturals-well-ordered"],
      year: 1659,
      who: "Fermat" },
    { id: "local-global-method", name: "Local–global principle", size: "tool", importance: 3, area: "11E", field: [11], msc: ["11E", "11D"], msc5: "11E08",
      text: "Decides whether an equation has rational solutions by checking solvability over the reals and over every p-adic field, which are finite computations. Holds for quadratic forms (Hasse–Minkowski) and fails in general; the failure is measured by the Brauer–Manin obstruction and Tate–Shafarevich groups.",
      example: "dio:legendre-three-squares",
      justifiedBy: ["dio:hasse-minkowski"],
      uses: ["dio:hasse-principle"],
      year: 1923,
      who: "Hasse" },
    { id: "geometry-of-numbers", name: "Geometry of numbers", size: "tool", importance: 3, area: "11H", field: [11], msc: ["11H"], msc5: "11H06",
      text: "Finds integer points with small values of a form by comparing the volume of a convex symmetric body with the covolume of a lattice. Gives the finiteness of the class number, Dirichlet's unit theorem, sums of four squares and bounds for discriminants.",
      example: "ant:finiteness-of-class-number",
      justifiedBy: ["dio:minkowski-convex-body"],
      uses: ["dio:euclidean-lattice"],
      year: 1896,
      who: "Minkowski" },
    { id: "auxiliary-polynomial", name: "Auxiliary polynomial", size: "tool", importance: 3, area: "11J", field: [11], msc: ["11J"], msc5: "11J68",
      text: "Constructs, by Siegel's lemma, a polynomial with integer coefficients that vanishes to high order at the points in question, then shows that some value is a non-zero integer that is too small. The method of Thue–Siegel–Roth and of transcendence proofs; the polynomial method in combinatorics descends from it.",
      example: "dio:roth-theorem",
      year: 1909,
      who: "Thue; Siegel, Roth" },
    { id: "linear-forms-in-logarithms", name: "Linear forms in logarithms", size: "tool", importance: 2, area: "11J", field: [11], msc: ["11J"], msc5: "11J86",
      text: "Bounds a non-vanishing linear form in logarithms of algebraic numbers from below, which yields effective bounds for the solutions of Thue, unit and S-unit equations. Turns finiteness theorems into algorithms.",
      example: "dio:thue-theorem",
      justifiedBy: ["dio:baker-theorem"],
      year: 1966,
      who: "Baker" },
    { id: "escalation", name: "Escalation of lattices", size: "step", importance: 2, area: "11E", field: [11], msc: ["11E"], msc5: "11E20",
      text: "Finds all candidates for a universal quadratic form by starting with the smallest number a form must represent and adding, step by step, a vector of the smallest norm not yet represented; the finitely many escalator lattices are then checked one by one. Proves the 15 and 290 theorems.",
      example: "dio:fifteen-theorem",
      year: 1993,
      who: "Conway–Schneeberger; Bhargava (2000)" },
  ],
};
