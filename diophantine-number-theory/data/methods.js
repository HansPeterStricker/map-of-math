// Proof methods with their home in diophantine-number-theory/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js diophantine-number-theory.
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
// References from other folders: "dio:<id>". Rated from memory, not checked by a specialist.
window.DIO_METHODS = {
  title: "Proof methods of Diophantine number theory",
  methods: [
    { id: "infinite-descent", name: "Infinite descent", size: "tool", importance: 3, complexity: 2, subarea: "11D", field: [11], msc: ["11D"], msc5: "11D41",
      text: "Shows that an equation has no positive solution by constructing from any solution a smaller one, which is impossible because the natural numbers are well-ordered. Fermat's method for x<sup>4</sup> + y<sup>4</sup> = z<sup>2</sup>; its modern form with heights proves the Mordell–Weil theorem.",
      short: "Infinite descent shows that an equation has no positive solution by constructing from any solution a smaller one, which well-ordering rules out.",
      example: "dio:flt-exponent-4",
      justifiedBy: ["st:naturals-well-ordered"],
      year: 1659,
      people: ["pierre-de-fermat"] },
    { id: "local-global-method", name: "Local–global principle", size: "tool", importance: 3, complexity: 4, subarea: "11E", field: [11], msc: ["11E", "11D"], msc5: "11E08",
      text: "Decides whether an equation has rational solutions by checking solvability over the reals and over every p-adic field, which are finite computations. Holds for quadratic forms (Hasse–Minkowski) and fails in general; the failure is measured by the Brauer–Manin obstruction and Tate–Shafarevich groups.",
      short: "The local–global principle tests whether an equation has rational solutions by checking solvability over the reals and over every p-adic field.",
      example: "dio:legendre-three-squares",
      justifiedBy: ["dio:hasse-minkowski"],
      uses: ["dio:hasse-principle"],
      year: 1923,
      people: ["helmut-hasse"] },
    { id: "geometry-of-numbers", name: "Geometry of numbers", size: "tool", importance: 3, complexity: 3, subarea: "11H", field: [11], msc: ["11H"], msc5: "11H06",
      text: "Finds integer points with small values of a form by comparing the volume of a convex symmetric body with the covolume of a lattice. Gives the finiteness of the class number, Dirichlet's unit theorem, sums of four squares and bounds for discriminants.",
      short: "The geometry of numbers finds integer points where a form is small by comparing the volume of a convex symmetric body with the covolume of a lattice.",
      example: "ant:finiteness-of-class-number",
      justifiedBy: ["dio:minkowski-convex-body"],
      uses: ["dio:euclidean-lattice"],
      year: 1896, tags: { "fields-medal": [2014] },
      people: ["hermann-minkowski"] },
    { id: "auxiliary-polynomial", name: "Auxiliary polynomial", size: "tool", importance: 3, complexity: 4, subarea: "11J", field: [11], msc: ["11J"], msc5: "11J68",
      text: "Constructs, by Siegel's lemma, a polynomial with integer coefficients that vanishes to high order at the points in question, then shows that some value is a non-zero integer that is too small. The method of Thue–Siegel–Roth and of transcendence proofs; the polynomial method in combinatorics descends from it.",
      short: "The auxiliary polynomial method builds an integer polynomial vanishing highly at given points and shows some value is a non-zero integer too small.",
      example: "dio:roth-theorem",
      year: 1909, yearNote: "Developed further by Siegel and Roth.",
      people: ["axel-thue"] },
    { id: "linear-forms-in-logarithms", name: "Linear forms in logarithms", size: "tool", importance: 2, complexity: 5, subarea: "11J", field: [11], msc: ["11J"], msc5: "11J86",
      text: "Bounds a non-vanishing linear form in logarithms of algebraic numbers from below, which yields effective bounds for the solutions of Thue, unit and S-unit equations. Turns finiteness theorems into algorithms.",
      short: "The method of linear forms in logarithms bounds such forms of algebraic numbers from below and so gives effective bounds for Diophantine equations.",
      example: "dio:thue-theorem",
      justifiedBy: ["dio:baker-theorem"],
      year: 1966,
      people: ["alan-baker"] },
    { id: "escalation", name: "Escalation of lattices", size: "step", importance: 2, complexity: 3, subarea: "11E", field: [11], msc: ["11E"], msc5: "11E20",
      text: "Finds all candidates for a universal quadratic form by starting with the smallest number a form must represent and adding, step by step, a vector of the smallest norm not yet represented; the finitely many escalator lattices are then checked one by one. Proves the 15 and 290 theorems.",
      short: "Escalation of lattices finds all candidates for a universal quadratic form by repeatedly adding a vector of the smallest norm not yet represented.",
      example: "dio:fifteen-theorem",
      year: 1993, yearNote: "Bhargava (2000) published the method.",
      people: ["john-horton-conway", "william-schneeberger"] },
  ],
};
