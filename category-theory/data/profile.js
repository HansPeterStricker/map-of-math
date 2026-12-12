// Profile of the area Category theory (todo B255). Texts by hand; the lists of the profile (main concepts and theorems, open
// conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.CT_PROFILE = {
  area: {
    about: "Categories, functors and natural transformations as a common language for mathematical structures and the maps " +
      "between them. The area studies universal constructions, adjunctions and monads, abelian categories, sheaves and " +
      "topoi, monoidal and higher categories. Homological algebra (18G) is an area of its own in this landscape.",
    questions: [
      { text: "Which constructions are determined by a universal property, and when do limits, colimits and adjoint functors exist?", ref: "18A" },
      { text: "When is a category equivalent to a category of algebras over a monad, of modules or of sheaves?", ref: "18C, 18E, 18F" },
      { text: "What is the internal logic of a topos, and which theories does a topos classify?", ref: "18B" },
      { text: "Which coherence conditions make a monoidal or higher categorical structure well defined, so that all diagrams of structure maps commute?", ref: "18M, 18N" },
      { text: "How can homotopy theory be carried out in a category, through model categories or ∞-categories?", ref: "18N" },
    ],
    thinking: [
      { tag: "universal properties", text: "An object is defined by the maps into it or out of it; it is then unique up to unique isomorphism, and its construction matters less than its property." },
      { tag: "Yoneda", text: "An object is determined by the functor of maps into it; questions about objects become questions about functors." },
      { tag: "adjunctions", text: "Free and forgetful functors, quantifiers, completions and many other pairs of constructions are adjoint; general facts about adjoints then apply to all of them." },
      { tag: "duality", text: "Reversing all arrows turns every statement into a dual statement with the dual proof." },
      { tag: "internal reasoning", text: "Mathematical notions such as groups or rings are defined inside a category with enough structure; in a topos one may reason in its internal intuitionistic logic." },
      { tag: "up to coherent isomorphism", text: "Equality of objects or functors is replaced by specified isomorphisms that satisfy coherence conditions, and in higher categories by homotopies." },
    ],
    origin: "Eilenberg and Mac Lane introduced categories, functors and natural transformations in 1945 to make precise " +
      "the naturality of constructions in algebraic topology. Buchsbaum and Grothendieck (Tôhoku paper, 1957) introduced " +
      "abelian categories, and Kan defined adjoint functors in 1958. Grothendieck's school in algebraic geometry developed " +
      "sheaves on sites and topoi in the early 1960s. Lawvere's thesis (1963) described algebraic theories by categories, " +
      "and Lawvere and Tierney defined elementary topoi around 1970. Quillen's model categories (1967) and, from the 1980s " +
      "on, the work of Grothendieck, Joyal and Lurie on higher categories brought homotopy theory into the subject.",
    events: [
      { year: 1945, text: "Eilenberg and Mac Lane: General theory of natural equivalences" },
      { year: 1958, text: "Kan: Adjoint functors" },
      { year: 1963, text: "Lawvere: Functorial semantics of algebraic theories (thesis)" },
      { year: 1967, text: "Quillen: Homotopical Algebra, model categories" },
      { year: 1971, text: "Mac Lane: Categories for the Working Mathematician, first edition" },
      { year: 2009, text: "Lurie: Higher Topos Theory" },
    ],
    sources: [
      { who: "S. Mac Lane", title: "Categories for the Working Mathematician", year: "2nd ed. 1998" },
      { who: "E. Riehl", title: "Category Theory in Context", year: "2016" },
      { who: "F. Borceux", title: "Handbook of Categorical Algebra", year: "3 vols., 1994" },
      { who: "S. Mac Lane, I. Moerdijk", title: "Sheaves in Geometry and Logic", year: "1992", note: "18B, 18F" },
      { who: "P. T. Johnstone", title: "Sketches of an Elephant: A Topos Theory Compendium", year: "2002", note: "18B" },
      { who: "J. Lurie", title: "Higher Topos Theory", year: "2009", note: "18N" },
    ],
  },
};
