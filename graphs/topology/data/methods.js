// Proof methods with their home in topology/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js topology.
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
// References from other folders: "top:<id>". Rated from memory, not checked by a specialist.
window.TOP_METHODS = {
  title: "Proof methods of topology",
  methods: [
    { id: "compactness-argument", name: "Compactness argument", size: "tool", importance: 4, complexity: 3, subarea: "54D", field: [54], msc: ["54D"], msc5: "54D30",
      text: "Turns local or pointwise information into uniform information by covering a compact space with finitely many good neighbourhoods, or extracts a convergent subsequence from a bounded sequence. Gives uniform continuity, maxima of continuous functions, finite subcovers and limits of approximate solutions.",
      example: "ana:extreme-value-theorem",
      justifiedBy: ["top:heine-borel", "ana:bolzano-weierstrass", "top:tychonoff-theorem", "top:lebesgue-number-lemma"],
      uses: ["top:compact-space", "top:open-cover"],
      year: 1895, yearNote: "Also named in connection with this method: Heine, Lebesgue.",
      people: ["emile-borel"] },
    { id: "baire-category-argument", name: "Baire category argument", size: "tool", importance: 3, complexity: 3, subarea: "54E", field: [54], msc: ["54E"], msc5: "54E52",
      text: "Shows that a set is non-empty, or even large, by proving that its complement is a countable union of nowhere dense sets in a complete metric space. Gives continuous nowhere differentiable functions, the uniform boundedness and open mapping theorems and generic properties in dynamics.",
      example: "fa:uniform-boundedness-principle",
      justifiedBy: ["top:baire-category-theorem"],
      year: 1899,
      people: ["rene-louis-baire"] },
    { id: "algebraic-invariant-argument", name: "Algebraic invariants and functoriality", size: "tool", importance: 3, complexity: 3, subarea: "55N", field: [55], msc: ["55N", "55M"], msc5: "55N10",
      text: "Proves that a map or a space with given properties cannot exist by applying a functor (fundamental group, homology) and obtaining an impossible algebraic situation. The basic pattern of algebraic topology: the no-retraction theorem, Brouwer's fixed point theorem and the invariance of dimension.",
      example: "top:no-retraction-theorem",
      year: 1895,
      people: ["henri-poincare"] },
    { id: "degree-method", name: "Degree and winding number", size: "step", importance: 3, complexity: 3, subarea: "55M", field: [55], msc: ["55M"], msc5: "55M25",
      text: "Proves the existence of zeros or fixed points by computing the degree of a map on a boundary sphere, which is invariant under homotopy. Proofs of the fundamental theorem of algebra, the hairy ball theorem and, in infinite dimensions, Leray–Schauder existence theorems.",
      example: "ana:fundamental-theorem-of-algebra",
      justifiedBy: ["top:homology-of-spheres"],
      year: 1912,
      people: ["l-e-j-brouwer"] },
    { id: "fixed-point-method", name: "Topological fixed point argument", size: "step", importance: 3, complexity: 3, subarea: "55M", field: [55, 54], msc: ["55M"], msc5: "55M20",
      text: "Obtains a solution of an equation as a fixed point of a continuous map of a compact convex set (Brouwer, Kakutani, Schauder). The existence proofs of Nash equilibria, of competitive equilibria in economics and of solutions of nonlinear differential equations.",
      example: "gm:nash-existence",
      justifiedBy: ["top:brouwer-fixed-point-theorem", "top:kakutani-fixed-point-theorem"],
      year: "1909/1912", yearNote: "Brouwer (1909–12).",
      people: ["l-e-j-brouwer"] },
    { id: "general-position", name: "General position and transversality", size: "tool", importance: 3, complexity: 4, subarea: "57R", field: [57, 58], msc: ["57R", "58A"], msc5: "57R45",
      text: "Perturbs maps or submanifolds slightly so that they meet transversally, which is possible because bad positions have measure zero (Sard). Gives Whitney's embedding theorem, intersection numbers and Thom's cobordism theory.",
      example: "top:whitney-embedding",
      justifiedBy: ["top:sard-theorem", "top:parametric-transversality-theorem"],
      uses: ["top:transversality"],
      year: 1954,
      people: ["rene-thom", "hassler-whitney"] },
    { id: "mayer-vietoris-argument", name: "Mayer–Vietoris argument", size: "step", importance: 2, complexity: 4, subarea: "55N", field: [55], msc: ["55N"], msc5: "55N10",
      text: "Computes the homology of a space, or proves a statement about all manifolds, by covering it with two pieces and induction on the number of pieces of a good cover. Proofs of Poincaré duality and of de Rham's theorem.",
      example: "top:poincare-duality",
      justifiedBy: ["top:mayer-vietoris-sequence"],
      year: "1929/1930", yearNote: "Mayer (1929), Vietoris (1930).",
      people: ["walther-mayer", "leopold-vietoris"] },
    { id: "lifting-argument", name: "Lifting to a covering space", size: "step", year: "1883/1913", yearNote: "Poincaré (1883); Weyl (1913).", importance: 2, complexity: 3, subarea: "57M", field: [57, 55], msc: ["57M", "55R"], msc5: "57M10",
      text: "Lifts paths and homotopies uniquely to a covering space and reads off information on the fundamental group from where the lifts end. Computes π<sub>1</sub> of the circle and classifies coverings.",
      example: "top:fundamental-group-circle",
      justifiedBy: ["top:path-lifting"],
      uses: ["top:covering-map"] },
    { id: "simplicial-approximation-method", name: "Simplicial approximation", size: "step", importance: 2, complexity: 3, subarea: "55U", field: [55], msc: ["55U"], msc5: "55U10",
      text: "Replaces a continuous map between polyhedra by a homotopic simplicial map after subdividing, so that combinatorial counting applies. Basis of the invariance of simplicial homology and of early fixed point theorems.",
      example: "top:brouwer-fixed-point-theorem",
      justifiedBy: ["top:simplicial-approximation"],
      year: 1912, yearNote: "Alexander (1915) gave the general form.",
      people: ["l-e-j-brouwer"] },
    { id: "morse-theory-method", name: "Morse-theoretic method", size: "tool", importance: 3, complexity: 4, subarea: "57R", field: [57, 58], msc: ["57R", "58E"], msc5: "57R70",
      text: "Studies a manifold through the critical points of a generic function: passing a critical value of index k attaches a k-handle. Gives handle decompositions, the Morse inequalities, the h-cobordism theorem and, for path spaces, Bott periodicity.",
      example: "top:h-cobordism-theorem",
      justifiedBy: ["top:morse-handle-theorem", "top:morse-functions-exist"],
      uses: ["top:morse-function"],
      year: 1925,
      people: ["marston-morse"] },
    { id: "spectral-sequence-method", name: "Spectral sequences", size: "tool", importance: 3, complexity: 4, subarea: "55T", field: [55, 18], msc: ["55T", "18G"], msc5: "55T10",
      text: "Computes the (co)homology of a filtered object, a double complex or a fibration through successive approximations whose terms are known groups. Leray's tool from topology, now used in algebra, algebraic geometry and number theory (Serre, Grothendieck, Atiyah–Hirzebruch).",
      example: "kt:atiyah-hirzebruch-spectral-sequence",
      justifiedBy: ["ha:spectral-sequence-filtered-complex"],
      uses: ["ha:spectral-sequence"],
      year: 1946,
      people: ["jean-leray"] },
  ],
};
