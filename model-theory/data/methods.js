// Proof methods with their home in model-theory/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js model-theory.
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
// References from other folders: "mt:<id>". Rated from memory, not checked by a specialist.
window.MT_METHODS = {
  title: "Proof methods of model theory",
  methods: [
    { id: "compactness-method", name: "Compactness method", size: "tool", importance: 3, complexity: 3, subarea: "basics", field: [3], msc: ["03C"], msc5: "03C07",
      text: "Obtains a model with a desired infinite property by writing the property as a set of sentences and checking only finitely many of them at a time. Produces nonstandard models, transfers results from finite to infinite structures and back, and gives bounds by contraposition. Not to be confused with the topological compactness argument, of which it is a special case via the Stone space of types.",
      short: "The compactness method obtains a model with a desired infinite property by writing it as a set of sentences and checking finitely many at a time.",
      example: "mt:nonstandard-models-exist",
      justifiedBy: ["mt:compactness-theorem"],
      year: 1936,
      people: ["anatoly-maltsev"] },
    { id: "ultraproduct-method", name: "Ultraproducts", size: "tool", importance: 3, complexity: 3, subarea: "basics", field: [3], msc: ["03C"], msc5: "03C20",
      text: "Forms the product of a family of structures modulo an ultrafilter; by Łoś's theorem a first-order sentence holds in the ultraproduct exactly when it holds in almost all factors. Used for compactness, nonstandard analysis, transfer between characteristics and asymptotic results in algebra and geometry.",
      short: "The ultraproduct method forms a product of structures modulo an ultrafilter, in which a sentence holds exactly when it holds in almost all factors.",
      example: "mt:ax-grothendieck",
      justifiedBy: ["mt:los-theorem"],
      uses: ["mt:ultraproduct"],
      year: 1955,
      people: ["jerzy-los"] },
    { id: "back-and-forth", name: "Back-and-forth argument", size: "step", importance: 2, complexity: 2, subarea: "basics", field: [3], msc: ["03C"], msc5: "03C07",
      text: "Builds an isomorphism between two countable structures by alternately extending a finite partial isomorphism to the next element of each side. Proves categoricity and homogeneity results; Ehrenfeucht–Fraïssé games are its finite, quantitative form.",
      short: "The back-and-forth argument builds an isomorphism of two countable structures by alternately extending a finite partial isomorphism on each side.",
      example: "mt:cantor-dlo-categorical",
      year: 1895, yearNote: "Named and developed as a method by Fraïssé and Ehrenfeucht.",
      people: ["georg-cantor"] },
    { id: "quantifier-elimination-method", name: "Quantifier elimination", size: "tool", importance: 2, complexity: 4, subarea: "tame", field: [3], msc: ["03C"], msc5: "03C10",
      text: "Shows that every formula of a theory is equivalent to a quantifier-free one, so that definable sets have a simple description. Gives completeness and decidability of the theory and geometric statements such as Chevalley's theorem or the Tarski–Seidenberg theorem.",
      short: "Quantifier elimination shows that every formula of a theory is equivalent to a quantifier-free one, giving a simple description of definable sets.",
      example: "mt:acf-quantifier-elimination",
      justifiedBy: ["mt:qe-test"],
      uses: ["mt:quantifier-elimination"],
      year: "1919/1930", yearNote: "Skolem (1919), Langford (1927), Presburger (1929), Tarski (about 1930).",
       },
    { id: "lefschetz-principle-method", name: "Lefschetz principle", size: "step", importance: 2, complexity: 3, subarea: "tame", field: [3], msc: ["03C"], msc5: "03C60",
      text: "Proves a first-order statement about all algebraically closed fields of characteristic 0 by proving it over the complex numbers, where analysis and topology are available, or transfers statements from large characteristic p to characteristic 0. Stated informally by Lefschetz in algebraic geometry; the precise form is the completeness of the theory of algebraically closed fields.",
      short: "The Lefschetz principle proves first-order statements about algebraically closed fields of characteristic 0 by proving them over the complex numbers.",
      example: "mt:ax-grothendieck",
      justifiedBy: ["mt:lefschetz-principle", "mt:acf-quantifier-elimination"],
      year: 1953, yearNote: "Made precise by Tarski and A. Robinson.",
      people: ["solomon-lefschetz"] },
    { id: "indiscernibles", name: "Indiscernibles", size: "tool", importance: 2, complexity: 4, subarea: "classification", field: [3], msc: ["03C"], msc5: "03C50",
      text: "Uses compactness and Ramsey's theorem to find an infinite sequence of elements that no formula can tell apart, and stretches it to models with many automorphisms or few types. Basis of the Ehrenfeucht–Mostowski models and of stability theory.",
      short: "The method of indiscernibles finds an infinite sequence no formula can tell apart and stretches it to models with many automorphisms or few types.",
      example: "mt:ehrenfeucht-mostowski",
      justifiedBy: ["co:ramsey-theorem", "mt:compactness-theorem"],
      year: 1956,
      people: ["andrzej-ehrenfeucht", "andrzej-mostowski"] },
    { id: "nonstandard-analysis-method", name: "Nonstandard analysis", size: "tool", importance: 2, complexity: 3, subarea: "basics", field: [3], msc: ["03C", "26E"], msc5: "03C20",
      text: "Works in an elementary extension of the reals with infinitesimal and infinite elements; by transfer a statement about the reals holds exactly when its nonstandard counterpart does. Replaces ε–δ arguments by algebra with infinitesimals and turns limits into finite computations.",
      short: "Nonstandard analysis works in an elementary extension of the reals with infinitesimals and transfers statements between the reals and this extension.",
      example: "ana:nonstandard-continuity",
      justifiedBy: ["mt:los-theorem", "mt:transfer-principle"],
      uses: ["mt:nonstandard-model"],
      year: 1961,
      people: ["abraham-robinson"] },
  ],
};
