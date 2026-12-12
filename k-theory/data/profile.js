// Profile of the area K-theory (todo B255). Texts by hand; the lists of the profile (main concepts and theorems, open
// conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.KT_PROFILE = {
  area: {
    about: "Abelian groups K<sub>n</sub> attached to rings, schemes, topological spaces and operator algebras, starting " +
      "with the Grothendieck group K<sub>0</sub> of finitely generated projective modules or vector bundles. The area " +
      "covers algebraic K-theory of rings and schemes (19A–19G), topological K-theory (19L), K-theory of C*-algebras (19K) " +
      "and the K-theoretic obstructions of geometric topology (19J).",
    questions: [
      { text: "What are the K-groups of fields, of finite fields and of rings of integers, and how are they related to special values of zeta functions?", ref: "19D, 19F" },
      { text: "How is the K-theory of a field related to its Galois cohomology?", ref: "19D" },
      { text: "Which vector bundles on a space are stably trivial, and how does K-theory behave as a generalized cohomology theory?", ref: "19L" },
      { text: "Is the K-theory of a group ring or of a group C*-algebra computed by the homology of a classifying space through an assembly map?", ref: "19D, 19K" },
      { text: "Which algebraic invariants obstruct a homotopy equivalence from being simple or a space from being homotopy equivalent to a finite complex?", ref: "19J" },
    ],
    thinking: [
      { tag: "group completion", text: "The isomorphism classes of projective modules or vector bundles form a monoid under direct sum; formal differences turn it into a group." },
      { tag: "stabilization", text: "Matrices of all sizes are combined into GL(R), and modules or bundles are compared after adding free summands; stable questions are simpler than unstable ones." },
      { tag: "homotopy groups of a space", text: "Higher K-groups are defined as homotopy groups of a space or spectrum built from the ring, through the plus construction or the Q-construction." },
      { tag: "exact sequences", text: "Localization and dévissage give long exact sequences that compute the K-groups of a ring from those of simpler rings." },
      { tag: "assembly", text: "K-groups of a group ring or group C*-algebra are compared with a homology theory of a classifying space by an assembly map." },
      { tag: "index", text: "An elliptic operator defines an element of a K-group; index theorems compare its analytic and topological descriptions." },
    ],
    origin: "Grothendieck introduced the group K(X) of coherent sheaves in 1957 to formulate his Riemann–Roch theorem. " +
      "Atiyah and Hirzebruch transferred the construction to vector bundles on spaces around 1959–1961 and obtained, with " +
      "Bott periodicity, a generalized cohomology theory. Bass developed K<sub>1</sub> and negative K-groups in the 1960s, " +
      "and Milnor defined K<sub>2</sub> of a ring and Milnor K-theory of fields around 1970. Quillen gave the definition of " +
      "higher algebraic K-groups in 1972–1973. Operator K-theory and Kasparov's KK-theory (around 1980) carried the methods " +
      "to C*-algebras and index theory; Voevodsky's motivic methods in the 1990s and 2000s connected K-theory with Galois " +
      "cohomology.",
    events: [
      { year: 1957, text: "Grothendieck: the group K(X) for the Riemann–Roch theorem" },
      { year: 1961, text: "Atiyah and Hirzebruch: topological K-theory as a generalized cohomology theory" },
      { year: 1968, text: "Bass: Algebraic K-Theory" },
      { year: 1970, text: "Milnor: Algebraic K-theory and quadratic forms, Milnor K-theory of fields" },
      { year: 1973, text: "Quillen: Higher algebraic K-theory I, the Q-construction" },
      { year: 1980, text: "Kasparov: KK-theory of C*-algebras" },
    ],
    sources: [
      { who: "C. A. Weibel", title: "The K-Book: An Introduction to Algebraic K-Theory", year: "2013" },
      { who: "J. Rosenberg", title: "Algebraic K-Theory and Its Applications", year: "1994" },
      { who: "J. Milnor", title: "Introduction to Algebraic K-Theory", year: "1971", note: "K<sub>1</sub>, K<sub>2</sub>" },
      { who: "M. F. Atiyah", title: "K-Theory", year: "1967", note: "19L" },
      { who: "B. Blackadar", title: "K-Theory for Operator Algebras", year: "2nd ed. 1998", note: "19K" },
    ],
  },
};
