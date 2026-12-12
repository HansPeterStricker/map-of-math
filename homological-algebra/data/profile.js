// Profile of the area Homological algebra (todo B255). Texts by hand; the lists of the profile (main concepts and theorems, open
// conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.HA_PROFILE = {
  area: {
    about: "Chain complexes and their homology as a tool for algebra, topology and geometry. The area measures how far " +
      "functors fail to be exact through derived functors such as Ext and Tor, computes them with projective and injective " +
      "resolutions and spectral sequences, and works with complexes up to quasi-isomorphism in derived and triangulated " +
      "categories (MSC 18G).",
    questions: [
      { text: "How far is a functor from being exact, and how is this defect measured by its derived functors?" },
      { text: "How long must projective or injective resolutions of a module be, and which rings have finite global dimension?" },
      { text: "How can the homology of a complex be computed from a filtration or from a double complex?" },
      { text: "Which information about a complex is preserved up to quasi-isomorphism, and when are the derived categories of two rings or spaces equivalent?" },
    ],
    thinking: [
      { tag: "resolutions", text: "An object is replaced by a complex of projective or injective objects with the same homology; a functor applied to this complex gives the derived functors." },
      { tag: "long exact sequences", text: "A short exact sequence of complexes gives a long exact sequence in homology; unknown groups are computed from known ones by diagram chasing." },
      { tag: "universal δ-functors", text: "Derived functors are characterized by a universal property; this allows dimension shifting and the comparison of different constructions." },
      { tag: "filtrations and spectral sequences", text: "A complex is filtered, and its homology is approximated page by page from the homology of the graded pieces." },
      { tag: "up to quasi-isomorphism", text: "Maps that induce isomorphisms in homology are inverted; distinguished triangles take the place of short exact sequences." },
    ],
    origin: "Homological algebra grew out of algebraic topology, where homology groups of spaces had been studied since " +
      "Poincaré. In the 1940s Eilenberg and Mac Lane defined the cohomology of groups and Hochschild that of associative " +
      "algebras, and Leray introduced spectral sequences. Cartan and Eilenberg's book Homological Algebra (1956) gave the " +
      "theory of derived functors for modules. Grothendieck's Tôhoku paper (1957) extended it to abelian categories and to " +
      "sheaf cohomology. Verdier, following Grothendieck, introduced derived and triangulated categories in the early 1960s.",
    events: [
      { year: 1945, text: "Hochschild: cohomology of associative algebras" },
      { year: 1946, text: "Leray: first announcement of spectral sequences" },
      { year: 1956, text: "Cartan and Eilenberg: Homological Algebra" },
      { year: 1957, text: "Grothendieck: Sur quelques points d'algèbre homologique (Tôhoku paper)" },
      { year: 1963, text: "Verdier: Catégories dérivées, derived and triangulated categories" },
    ],
    sources: [
      { who: "C. A. Weibel", title: "An Introduction to Homological Algebra", year: "1994" },
      { who: "H. Cartan, S. Eilenberg", title: "Homological Algebra", year: "1956" },
      { who: "P. J. Hilton, U. Stammbach", title: "A Course in Homological Algebra", year: "2nd ed. 1997" },
      { who: "S. I. Gelfand, Yu. I. Manin", title: "Methods of Homological Algebra", year: "2nd ed. 2003", note: "derived categories" },
      { who: "J. McCleary", title: "A User's Guide to Spectral Sequences", year: "2nd ed. 2001", note: "spectral sequences" },
    ],
  },
};
