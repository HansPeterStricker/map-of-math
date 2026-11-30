// geprüft: category-theory, 2026-11-09 (B119 review of new and changed entries)
// 4 November 2026: all nodes with first class 18G moved to ../../homological-algebra/ ("ha:"); the folder now covers 18 without 18G.
// Data model: theorems of category theory (MSC 2020 18) and the premises of one usual textbook proof of each: general
// theory, limits and adjunctions (18A), topoi (18B), monads (18C), abelian categories (18E), sheaves and Grothendieck
// topologies (18F), homological algebra (18G), monoidal categories (18M) and higher categories (18N).
//
// Model (see reports/2026-11-03 Satzgraphen aller Gebiete/auftrag.md): id, name, kind, subarea, field, msc, msc5,
// formula (without quantifiers), text, proofs, concepts, year, who. `subarea` is the five-character MSC class
// (`msc5`) or "basic" for results from areas without a home folder (modules, 16D). The premises of a proof are only its direct
// premises; references to other folders have a prefix ("st:zorn-lemma"). `concepts` are
// the concepts of ./concepts.js that occur in the statement (prefixed ones from other folders). `proofs` is a list of proof objects, the
// first being the standard proof (see below); `foundation: true` on a theorem marks general tools (3 November 2026).
//
// Prefix for references from other folders: "ct:<id>". Sources: Mac Lane, Categories for the Working Mathematician (2nd
// ed. 1998); Riehl, Category Theory in Context (2016); Weibel, An Introduction to Homological Algebra (1994); Mac Lane
// and Moerdijk, Sheaves in Geometry and Logic (1992); Grothendieck, Sur quelques points d'algèbre homologique (Tôhoku
// 1957); Freyd, Abelian Categories (1964); Hovey, Model Categories (1999); Lurie, Higher Topos Theory (2009). Not
// checked by a specialist. Checked by ../../tests/check-theorems.js. A proof without premises carries `fromDefinitions:
// true` if it uses only definitions and axioms of its area, or `foundation: true` if it rests on theory outside these
// graphs; the `idea` of the proof names that theory. tests/check-theorems.js warns about proofs without premises that
// have neither mark.

// Proofs as objects (6 November 2026; graphs/CLAUDE.md): every theorem has a list `proofs` of objects { id, name,
// premises, idea, year?, who?, fromDefinitions?, foundation?, specialCaseOf? }. The first entry is the standard proof
// (the usual short textbook proof), the others are further essentially different proofs, most important first and never
// circular; conjectures and axioms have `proofs: []`. `id` is "<theorem id>/<slug>", unique, stable and usable in
// addresses. On a proof, `fromDefinitions: true` means that it uses only definitions and axioms of the area,
// `foundation: true` that it rests on theory outside these graphs (both only without premises). On the theorem,
// `foundation: true` marks a general tool or foundation of the area: the cards draw it dashed and do not expand its
// premises.

window.CT_THEOREMS = {
  title: "Theorems of category theory",

  // subareas: the three-character classes, as in the concept graph of the folder (same sectors and colours)
  subareas: {
    basic: "Results from other areas without a home folder yet",
    "18A": "18A General theory of categories and functors",
    "18B": "18B Special categories, topoi",
    "18C": "18C Monads",
    "18D": "18D Categories with structure",
    "18E": "18E Additive and abelian categories",
    "18F": "18F Sheaves, Grothendieck topologies",
    "18M": "18M Monoidal categories",
    "18N": "18N Higher categories, homotopical algebra",
  },

  kinds: { theorem: "Theorem", conjecture: "Conjecture" },

  theorems: [
    // ------------------------------------------------------------ 18A05 Yoneda, representability, equivalences
    { id: "yoneda-lemma", name: "Yoneda lemma", kind: "theorem", types: ["correspondence"], importance: 4, statementComplexity: 3, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A05",
      proofs: [
        { id: "yoneda-lemma/standard", name: "Standard proof", premises: [], idea: "A natural transformation is determined by the image u of id<sub>X</sub>, since naturality forces the component at Y to send f to $F(f)(u)$; conversely every u defines a natural transformation in this way.", complexity: 3, fromDefinitions: true, year: 1954, people: ["nobuo-yoneda"] },
      ],
      formal: [
        { system: "lean", library: "mathlib", level: "complete", decl: "CategoryTheory.yonedaEquiv", variants: [{ decl: "CategoryTheory.yonedaLemma", matchNote: "The natural isomorphism between the Yoneda pairing and the evaluation functor (naturality in X and F)." }], links: [{ kind: "statement", url: "https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Yoneda.html#CategoryTheory.yonedaEquiv" }], match: "same", checkedBy: "kernel", foundBy: "Formalization search, reference list R1 (B603.5)", accessed: "2026-11-22" },
        { system: "metamath", library: "set-mm", level: "complete", decl: "yoneda", variants: [{ decl: "yonffth", matchNote: "Corollary: the Yoneda embedding is full and faithful." }], links: [{ kind: "statement", url: "https://us.metamath.org/mpeuni/yoneda.html" }], trees: [{ kind: "proof-step-list", format: "html", url: "https://us.metamath.org/mpeuni/yoneda.html", scope: "theorem" }], match: "same", checkedBy: "kernel", foundBy: "Formalization search, reference list R1 (B603.5)", accessed: "2026-11-22" },
        { system: "isabelle", library: "afp", level: "complete", decl: "Yoneda", variants: [{ decl: "yoneda_lemma", matchNote: "Locale yoneda_lemma in the theory Yoneda of the entry Category3, https://isa-afp.org/browser_info/current/AFP/Category3/Yoneda.html." }], links: [{ kind: "statement", url: "https://isa-afp.org/entries/Category.html" }, { kind: "document", url: "https://isa-afp.org/browser_info/current/AFP/Category/document.pdf" }], trees: [{ kind: "import-graph", format: "pdf", url: "https://isa-afp.org/browser_info/current/AFP/Category/session_graph.pdf", scope: "project" }, { kind: "proof-outline", format: "pdf", url: "https://isa-afp.org/browser_info/current/AFP/Category/outline.pdf", scope: "project" }], match: "same", checkedBy: "kernel", foundBy: "Formalization search, reference list R1 (B603.5)", accessed: "2026-11-22" },
        { system: "mizar", library: "mml", level: "complete", links: [{ kind: "statement", url: "https://mizar.uwb.edu.pl/version/current/html/yoneda_1.html" }], match: "special", matchNote: "YONEDA_1 proves only the corollary that the Yoneda embedding is full and faithful, not the bijection Nat(Hom(-, X), F) = F(X).", checkedBy: "kernel", foundBy: "Formalization search, reference list R1 (B603.5)", accessed: "2026-11-22" },
        { system: "rocq", library: "unimath", level: "complete", decl: "yoneda_iso_sets", links: [{ kind: "source", url: "https://github.com/UniMath/UniMath/blob/8ed793d8ecee661cf5df7a475dad5758d918f23d/UniMath/CategoryTheory/yoneda.v" }], match: "same", checkedBy: "author", foundBy: "Formalization search, reference list R1 (B603.5)", accessed: "2026-11-22" },
        { system: "agda", library: "agda-categories", level: "complete", decl: "yoneda-inverse", links: [{ kind: "source", url: "https://github.com/agda/agda-categories/blob/ade267a5a02688fb97ec9d6e03ab6192be94439e/src/Categories/Yoneda.agda" }], match: "same", checkedBy: "author", foundBy: "Formalization search, reference list R1 (B603.5)", accessed: "2026-11-22" },
      ],
      formula: String.raw`\operatorname{Nat}\big(\operatorname{Hom}(-, X), F\big) \cong F(X)`,
      text: "For a locally small category C, an object X and a presheaf F on C, natural transformations from Hom(−, X) to F correspond bijectively to elements of F(X), by evaluating at the identity of X. The bijection is natural in X and F.",
      short: "For an object X and a presheaf F on a locally small category, natural transformations Hom(−, X) → F correspond bijectively to elements of F(X).",
      concepts: ["natural-transformation", "hom-functor", "presheaf", "category"],
      year: 1954, people: ["nobuo-yoneda"], tags: { wiki: true } },
    { id: "yoneda-embedding-fully-faithful", name: "Yoneda embedding is fully faithful", kind: "theorem", year: "1954/1960", yearNote: "Yoneda (1954); Grothendieck (1960).", types: ["correspondence", "characterization"], importance: 2, statementComplexity: 4, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A05",
      proofs: [
        { id: "yoneda-embedding-fully-faithful/yoneda-lemma", name: "Yoneda lemma for a representable presheaf", premises: ["yoneda-lemma"], idea: "Apply the Yoneda lemma to the representable presheaf $F = \\operatorname{Hom}(-, Y)$: natural transformations $\\operatorname{Hom}(-, X) \\to \\operatorname{Hom}(-, Y)$ correspond to elements of $\\operatorname{Hom}(X, Y)$.", complexity: 3 },
      ],
      formula: String.raw`\operatorname{Hom}_{\mathcal C}(X, Y) \cong \operatorname{Nat}\big(h_X, h_Y\big)`,
      text: "For every locally small category C the Yoneda embedding X ↦ Hom(−, X) from C into the category of presheaves on C is fully faithful. Two objects are isomorphic if and only if the functors they represent are isomorphic.",
      concepts: ["yoneda-embedding", "fully-faithful", "functor-category", "representable-functor"] },
    { id: "representing-object-unique", name: "Representing objects are unique", kind: "theorem", year: "1957/1960", yearNote: "Grothendieck (1957–60).", types: ["uniqueness"], importance: 1, statementComplexity: 4, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A05",
      proofs: [
        { id: "representing-object-unique/yoneda-embedding", name: "Yoneda embedding", premises: ["yoneda-embedding-fully-faithful"], methods: ["yoneda-argument"], idea: "An isomorphism $\\operatorname{Hom}(-, X) \\cong F \\cong \\operatorname{Hom}(-, X')$ of presheaves comes, because the Yoneda embedding is fully faithful, from exactly one isomorphism $X \\to X'$; under the Yoneda lemma it carries $u'$ to u.", complexity: 3 },
        { id: "representing-object-unique/category-of-elements", name: "Category of elements", year: "19XX", yearNote: "Earliest source not determined.", premises: ["terminal-object-unique"], methods: ["universal-property-argument"], idea: "A representation of F is the same as a terminal object of the category of elements of F; two terminal objects are uniquely isomorphic (Riehl 2.4).", complexity: 3 },
      ],
      formula: String.raw`F \cong \operatorname{Hom}(-, X) \cong \operatorname{Hom}(-, X') \;\Rightarrow\; X \cong X'`,
      text: "If a presheaf F is represented by X with universal element u and by X′ with universal element u′, then there is exactly one isomorphism X → X′ that carries u′ to u. Every object defined by a universal property is unique up to unique isomorphism.",
      concepts: ["representable-functor", "isomorphism", "presheaf"] },
    { id: "equivalence-criterion", name: "Equivalence criterion", kind: "theorem", year: "1957/1964", yearNote: "Grothendieck (1957); Freyd (1964).", types: ["characterization"], importance: 2, statementComplexity: 3, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A05",
      proofs: [
        { id: "equivalence-criterion/choice-of-objects-up", name: "Choice of objects up to isomorphism", premises: ["st:axiom-of-choice"], idea: "Choose for every object Y of D an object $G(Y)$ and an isomorphism $F(G(Y)) \\cong Y$ (axiom of choice); define G on morphisms through the bijection on Hom-sets given by full faithfulness; the chosen isomorphisms form the natural isomorphisms FG ≅ id and GF ≅ id.", complexity: 3 },
      ],
      text: "A functor F: C → D is an equivalence of categories if and only if it is fully faithful and essentially surjective, that is, every object of D is isomorphic to an object F(X).",
      concepts: ["equivalence-of-categories", "fully-faithful", "functor"] },

    // ------------------------------------------------------------ 18A30, 18A35 Limits
    { id: "terminal-object-unique", name: "Uniqueness of terminal objects", kind: "theorem", year: "1948/1950", yearNote: "Samuel (1948); Mac Lane (1950).", types: ["uniqueness"], importance: 1, statementComplexity: 3, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A30",
      proofs: [
        { id: "terminal-object-unique/standard", name: "Standard proof", premises: [], idea: "If T and $T'$ are terminal, there are unique morphisms $T \\to T'$ and $T' \\to T$; both composites equal the identity, the only endomorphism of a terminal object.", complexity: 1, fromDefinitions: true },
      ],
      foundation: true,
      text: "Any two terminal objects of a category are isomorphic by exactly one isomorphism. Dually for initial objects; since a limit is a terminal cone, limits are unique up to unique isomorphism.",
      concepts: ["terminal-object", "isomorphism"] },
    { id: "limits-in-set", name: "Limits and colimits in Set", kind: "theorem", year: "1945/1958", yearNote: "Kan (1958); inverse and direct limits of sets earlier.", types: ["existence", "formula"], importance: 1, statementComplexity: 3, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A30",
      proofs: [
        { id: "limits-in-set/standard", name: "Standard proof", premises: ["st:equivalence-classes-partition"], idea: "Check the universal property directly: a cone from a one-point set is exactly a compatible family, and a cone from any set X is a map from X into these families. Dually, a cocone to a set Y is a map from the disjoint union that is constant on the classes of the generated equivalence relation; these classes partition the disjoint union and form the colimit.", complexity: 2 },
      ],
      foundation: true,
      formula: String.raw`\lim D = \Big\{ (x_j) \in \prod_j D(j) \;:\; D(f)(x_j) = x_k \Big\}`,
      text: "The category of sets has all small limits and colimits. The limit of a diagram D is the set of compatible families in the product of the sets D(j); the colimit is the quotient of the disjoint union by the equivalence relation generated by the maps of the diagram.",
      concepts: ["category-of-sets", "limit", "colimit", "diagram"] },
    { id: "hom-preserves-limits", name: "Representable functors preserve limits", kind: "theorem", year: "1958/1964", yearNote: "Kan (1958).", types: ["formula"], importance: 2, statementComplexity: 3, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A30",
      proofs: [
        { id: "hom-preserves-limits/cones-from-a", name: "Cones from A", premises: ["limits-in-set"], idea: "By the definition of a limit, morphisms $A \\to \\lim D$ correspond to cones from A to D; by the description of limits in Set, these cones form the limit of the sets $\\operatorname{Hom}(A, D(j))$.", complexity: 2 },
      ],
      formula: String.raw`\operatorname{Hom}(A, \lim D) \cong \lim \operatorname{Hom}(A, D)`,
      text: "For every object A of a locally small category, the functor Hom(A, −) sends limits to limits in the category of sets.",
      concepts: ["hom-functor", "limit", "category-of-sets"] },
    { id: "limit-adjoint-to-diagonal", name: "Limit functor is right adjoint to the diagonal", kind: "theorem", year: 1958, yearNote: "Kan (1958).", types: ["correspondence", "existence"], importance: 1, statementComplexity: 4, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A30",
      proofs: [
        { id: "limit-adjoint-to-diagonal/standard", name: "Standard proof", premises: [], idea: "A natural transformation from the constant diagram ${\\Delta}A$ to D is a cone from A to D; the universal property of $\\lim D$ says that these cones correspond to morphisms $A \\to \\lim D$, naturally in A and D.", complexity: 3, fromDefinitions: true },
      ],
      formula: String.raw`\Delta \dashv \lim : \mathcal D^{J} \to \mathcal D`,
      text: "If a category D has all limits of shape J, then taking the limit is a functor from the functor category D<sup>J</sup> to D, and it is right adjoint to the diagonal functor that sends an object to the constant diagram. Dually, the colimit is left adjoint to the diagonal.",
      concepts: ["limit", "adjunction", "functor-category"] },
    { id: "limits-commute-with-limits", name: "Limits commute with limits", kind: "theorem", year: "1958/1971", yearNote: "Earliest source not determined.", types: ["formula"], importance: 1, statementComplexity: 3, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A30",
      proofs: [
        { id: "limits-commute-with-limits/limit-functors-as-right", name: "Limit functors as right adjoints", year: "19XX", yearNote: "Earliest source not determined.", premises: ["limit-adjoint-to-diagonal", "adjoints-preserve-limits", "limits-in-functor-categories-pointwise"], methods: ["adjunction-argument"], idea: "Limits in $D^{I}$ are computed pointwise; the functor $\\lim_{J}$, being right adjoint to the diagonal, preserves the limit over I.", complexity: 3 },
        { id: "limits-commute-with-limits/comparison-of-cones", name: "Comparison of cones", year: "19XX", yearNote: "Earliest source not determined.", premises: ["terminal-object-unique"], methods: ["universal-property-argument"], idea: "A cone over $I \\times J$ is the same as a cone over I of limit cones over J; hence $\\lim_{I} \\lim_{J} F$ has the universal property of the limit over $I \\times J$, and limits with the same universal property are uniquely isomorphic.", complexity: 3 },
      ],
      formula: String.raw`\lim_{I} \lim_{J} F \cong \lim_{I \times J} F \cong \lim_{J} \lim_{I} F`,
      text: "For a functor F: I × J → D into a category with limits of shape I and J, the iterated limits in both orders exist and are isomorphic to the limit over I × J. Dually, colimits commute with colimits.",
      concepts: ["limit", "functor-category"] },
    { id: "filtered-colimits-commute-finite-limits", name: "Filtered colimits commute with finite limits in Set", kind: "theorem", year: "1957/1964", yearNote: "Grothendieck (1957); SGA 4 (1963–64).", types: ["formula"], importance: 2, statementComplexity: 4, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A30",
      proofs: [
        { id: "filtered-colimits-commute-finite-limits/explicit-computation-in-set", name: "Explicit computation in Set", premises: ["limits-in-set"], idea: "Use the explicit descriptions of limits and colimits in Set: in a filtered colimit finitely many elements and finitely many equations already appear at one stage, so a compatible family of classes lifts to one stage (Mac Lane IX.2).", complexity: 3 },
      ],
      formula: String.raw`\operatorname*{colim}_{I} \lim_{J} F \cong \lim_{J} \operatorname*{colim}_{I} F`,
      text: "For a filtered small category I, a finite category J and a functor F: I × J → Set, the canonical map from the colimit over I of the limits over J to the limit over J of the colimits over I is a bijection.",
      concepts: ["colimit", "limit", "category-of-sets"] },
    { id: "split-coequalizers-absolute", name: "Split coequalizers are absolute", kind: "theorem", year: "1966/1971", yearNote: "Beck (1967); Paré (1971).", types: ["property"], importance: 1, statementComplexity: 4, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A30",
      proofs: [
        { id: "split-coequalizers-absolute/standard", name: "Standard proof", premises: [], idea: "For h with h $f = h$ g the morphism h s is the unique factorisation through e, because h s $e = h$ g $t = h$ f $t = h$; the defining equations are preserved by every functor.", complexity: 3, fromDefinitions: true },
      ],
      formula: String.raw`e f = e g,\quad e s = \mathrm{id},\quad f t = \mathrm{id},\quad g t = s e`,
      text: "If two parallel morphisms f, g: A → B and a morphism e: B → C admit sections s of e and t of f with g t = s e, then e is a coequalizer of f and g, and it remains a coequalizer after applying any functor.",
      concepts: ["colimit", "functor"] },
    { id: "freyd-initial-object-lemma", name: "Initial object lemma", kind: "theorem", types: ["characterization", "existence"], importance: 1, statementComplexity: 4, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A30",
      proofs: [
        { id: "freyd-initial-object-lemma/standard", name: "Standard proof", premises: [], idea: "Take the product P of the members of S and the joint equalizer of all endomorphisms of P; it is weakly initial and admits at most one morphism to each object.", complexity: 3, fromDefinitions: true },
      ],
      text: "A complete and locally small category has an initial object if and only if it has a weakly initial set of objects, that is, a set S such that every object receives a morphism from some member of S.",
      concepts: ["terminal-object", "limit", "product", "equalizer"],
      year: 1964, people: ["peter-j-freyd"] },
    { id: "limits-from-products-equalizers", name: "Limits from products and equalizers", kind: "theorem", year: "1958/1965", yearNote: "Maranda (1962); Freyd (1964).", types: ["existence", "formula"], importance: 2, statementComplexity: 3, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A35",
      proofs: [
        { id: "limits-from-products-equalizers/standard", name: "Standard proof", premises: [], idea: "A morphism into the product of the $D(j)$ is a family of morphisms; it equalizes the two maps into the product over all arrows of the diagram exactly when the family is a cone.", complexity: 3, fromDefinitions: true },
      ],
      foundation: true,
      formula: String.raw`\lim D \to \prod_{j} D(j) \rightrightarrows \prod_{f: j \to k} D(k)`,
      text: "A category with all small products and all equalizers has all small limits; one with finite products and equalizers (or pullbacks and a terminal object) has all finite limits. The limit of D is the equalizer of two morphisms between products.",
      concepts: ["limit", "product", "equalizer", "pullback", "terminal-object"] },

    // ------------------------------------------------------------ 18A25 Functor categories
    { id: "limits-in-functor-categories-pointwise", name: "Limits in functor categories are pointwise", kind: "theorem", year: "1957/1964", yearNote: "Grothendieck (1957).", types: ["existence", "formula"], importance: 1, statementComplexity: 3, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A25",
      proofs: [
        { id: "limits-in-functor-categories-pointwise/standard", name: "Standard proof", premises: [], idea: "Form the limit at each object c; the universal property defines the functor on morphisms and shows that the resulting cone is a limit.", complexity: 3, fromDefinitions: true },
      ],
      foundation: true,
      formula: String.raw`(\lim D)(c) = \lim D(-)(c)`,
      text: "If a category D has all limits (or colimits) of shape J, then so has every functor category D<sup>C</sup>, and they are computed objectwise in D.",
      concepts: ["functor-category", "limit", "colimit"] },
    { id: "colimits-of-representables", name: "Density theorem", kind: "theorem", year: "1960/1971", yearNote: "SGA 4 (1963–64); Ulmer (1968).", types: ["structure", "formula"], importance: 2, statementComplexity: 4, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A25",
      proofs: [
        { id: "colimits-of-representables/category-of-elements", name: "Category of elements", premises: ["yoneda-lemma"], idea: "By the Yoneda lemma an element x of $F(c)$ is a morphism from $\\operatorname{Hom}(-, c)$ to F; these morphisms form a cocone, and the colimit is checked objectwise in Set.", complexity: 3 },
      ],
      formula: String.raw`F \cong \operatorname*{colim}_{(c, x) \in \int F} \operatorname{Hom}(-, c)`,
      text: "Every presheaf F on a small category is canonically a colimit of representable presheaves, indexed by its category of elements.",
      concepts: ["presheaf", "representable-functor", "colimit"] },
    { id: "free-cocompletion", name: "Presheaves form the free cocompletion", kind: "theorem", year: "1958/1971", yearNote: "Kan (1958).", types: ["existence", "uniqueness"], importance: 2, statementComplexity: 4, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A25",
      proofs: [
        { id: "free-cocompletion/left-kan-extension-along", name: "Left Kan extension along the Yoneda embedding", premises: ["colimits-of-representables", "left-adjoints-preserve-colimits"], idea: "Define the extension by the colimit formula over the category of elements; it is left adjoint to $E \\mapsto \\operatorname{Hom}(F(-), E)$, hence preserves colimits, and it is unique because every presheaf is a colimit of representables.", complexity: 4 },
      ],
      text: "For a small category C and a cocomplete category E, every functor from C to E extends along the Yoneda embedding to a colimit-preserving functor from presheaves on C to E, unique up to isomorphism. It is left adjoint to the functor E ↦ Hom(F(−), E).",
      concepts: ["presheaf", "yoneda-embedding", "colimit", "adjunction"] },

    // ------------------------------------------------------------ 18A40 Adjunctions
    { id: "adjunction-unit-counit", name: "Unit–counit characterisation of adjunctions", kind: "theorem", types: ["characterization"], importance: 2, statementComplexity: 4, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A40",
      proofs: [
        { id: "adjunction-unit-counit/yoneda-lemma-applied", name: "Yoneda lemma applied to the hom-bijection", premises: ["yoneda-lemma"], idea: "The unit is the image of the identities under the bijection Hom(FA, FA) ≅ Hom(A, GFA); by the Yoneda lemma the natural bijection is determined by $\\eta$ and $\\varepsilon$, and naturality translates into the triangle identities.", complexity: 3 },
      ],
      formula: String.raw`\varepsilon F \circ F\eta = \mathrm{id}_F,\quad G\varepsilon \circ \eta G = \mathrm{id}_G`,
      text: "An adjunction between F: C → D and G: D → C is the same as a pair of natural transformations, the unit η: id → GF and the counit ε: FG → id, satisfying the two triangle identities.",
      concepts: ["adjunction", "natural-transformation"],
      year: 1958, people: ["daniel-kan"] },
    { id: "adjoint-unique", name: "Uniqueness of adjoints", kind: "theorem", year: 1958, yearNote: "Kan (1958).", types: ["uniqueness"], importance: 1, statementComplexity: 4, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A40",
      proofs: [
        { id: "adjoint-unique/yoneda-embedding", name: "Yoneda embedding", premises: ["yoneda-embedding-fully-faithful"], methods: ["yoneda-argument"], idea: "Hom(−, GA) ≅ Hom(F−, A) ≅ Hom(−, $G'A$) naturally in A; since the Yoneda embedding is fully faithful, this comes from a natural isomorphism $G \\cong G'$.", complexity: 3 },
        { id: "adjoint-unique/units-and-counits", name: "Units and counits", year: "19XX", yearNote: "Earliest source not determined.", premises: ["adjunction-unit-counit"], idea: "The composites G → G′FG → G′ and G′ → GFG′ → G, built from the units and counits of the two adjunctions, are inverse to each other by the triangle identities.", complexity: 3 },
      ],
      formula: String.raw`F \dashv G,\ F \dashv G' \;\Rightarrow\; G \cong G'`,
      text: "Two right adjoints of the same functor F are naturally isomorphic, and dually for left adjoints.",
      concepts: ["adjunction", "natural-isomorphism"] },
    { id: "adjunction-via-universal-arrows", name: "Adjoints from universal arrows", kind: "theorem", year: "1958/1965", yearNote: "Kan (1958).", types: ["characterization", "existence"], importance: 2, statementComplexity: 4, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A40",
      proofs: [
        { id: "adjunction-via-universal-arrows/universal-elements", name: "Universal elements", premises: ["yoneda-lemma"], methods: ["universal-property-argument"], idea: "By the Yoneda lemma a representation of $\\operatorname{Hom}(A, G(-))$ is a universal element $\\eta_{A}$: A → GFA; the universal property defines F on morphisms and makes the bijections natural.", complexity: 3 },
      ],
      text: "A functor G: D → C has a left adjoint if and only if for every object A of C the functor Hom(A, G(−)) is representable, that is, there is a universal arrow from A to G. The left adjoint sends A to the representing object.",
      concepts: ["adjunction", "representable-functor"] },
    { id: "adjoints-preserve-limits", name: "Right adjoints preserve limits", kind: "theorem", year: 1958, yearNote: "Kan (1958).", types: ["formula"], importance: 3, statementComplexity: 4, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A40",
      proofs: [
        { id: "adjoints-preserve-limits/transposing-cones", name: "Transposing cones", methods: ["adjunction-argument"], premises: ["adjunction-unit-counit"], idea: "Apply G to a limit cone of D. A cone from A to GD transposes under the natural hom-bijection of the adjunction to a cone from FA to D, which factors uniquely through $\\lim D$; transposing the factorisation back gives the unique factorisation through $G(\\lim D)$.", complexity: 3 },
        { id: "adjoints-preserve-limits/representable-functors", name: "Representable functors and the Yoneda embedding", year: "19XX", yearNote: "Earliest source not determined.", premises: ["hom-preserves-limits", "yoneda-embedding-fully-faithful"], methods: ["yoneda-argument", "adjunction-argument"], idea: "Hom(A, G lim D) ≅ Hom(FA, lim D) ≅ lim Hom(FA, D) ≅ lim Hom(A, GD) ≅ Hom(A, lim GD) naturally in A; since the Yoneda embedding is fully faithful, this comes from an isomorphism G(lim D) ≅ lim GD.", complexity: 3 },
        { id: "adjoints-preserve-limits/uniqueness-of-adjoints", name: "Uniqueness of adjoints", year: "19XX", yearNote: "Earliest source not determined.", premises: ["limit-adjoint-to-diagonal", "adjoint-unique"], idea: "If both categories have all limits of shape J, then G ∘ lim and $\\lim \\circ G^{J}$ are both right adjoint to the composite of F and the diagonal, which equals $F^{J} \\circ \\Delta$; two right adjoints of one functor are isomorphic. This covers only the case where all limits of shape J exist.", complexity: 3 },
      ],
      formula: String.raw`G(\lim D) \cong \lim G D`,
      text: "Every functor that has a left adjoint preserves all limits that exist in its domain.",
      short: "Every functor that has a left adjoint preserves all limits that exist in its domain.",
      concepts: ["adjunction", "limit"] },
    { id: "left-adjoints-preserve-colimits", name: "Left adjoints preserve colimits", kind: "theorem", year: 1958, yearNote: "Kan (1958).", types: ["formula"], importance: 2, statementComplexity: 4, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A40",
      proofs: [
        { id: "left-adjoints-preserve-colimits/duality", name: "Duality", premises: ["adjoints-preserve-limits"], methods: ["duality-principle"], idea: "Apply the theorem for right adjoints to the opposite categories, where F becomes a right adjoint and colimits become limits.", complexity: 3 },
      ],
      formula: String.raw`F(\operatorname*{colim} D) \cong \operatorname*{colim} F D`,
      text: "Every functor that has a right adjoint preserves all colimits that exist in its domain. For instance the product with a fixed object in a cartesian closed category preserves colimits.",
      concepts: ["adjunction", "colimit", "opposite-category"] },
    { id: "freyd-adjoint-functor-theorem", name: "Freyd's adjoint functor theorem", kind: "theorem", types: ["existence", "characterization"], importance: 3, statementComplexity: 4, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A40",
      proofs: [
        { id: "freyd-adjoint-functor-theorem/initial-objects-of-comma", name: "Initial objects of comma categories", originalPaper: [{"authors":"Peter Freyd", "title":"Abelian Categories: An Introduction to the Theory of Functors", "publisher":"Harper and Row", "place":"New York", "year":1964,"url":"https://www.tac.mta.ca/tac/reprints/articles/3/tr3.pdf", "accessed":"2026-11-29"}], premises: ["freyd-initial-object-lemma", "adjunction-via-universal-arrows"], idea: "Since G preserves limits, the comma category of arrows A → GX is complete; the solution set is weakly initial, so the comma category has an initial object, which is a universal arrow from A to G.", complexity: 4, year: 1964, people: ["peter-j-freyd"] },
      ],
      text: "Let D be complete and locally small. A functor G: D → C has a left adjoint if and only if G preserves all small limits and satisfies the solution set condition: for every object A of C there is a set of arrows A → GX through which every arrow A → GY factors.",
      short: "A functor G from a complete, locally small category has a left adjoint exactly when G preserves small limits and satisfies the solution set condition.",
      concepts: ["adjunction", "limit"],
      year: 1964, people: ["peter-j-freyd"], tags: { wiki: true, "thousand-plus": true } },

    // ------------------------------------------------------------ 18C Monads
    { id: "adjunction-gives-monad", name: "Every adjunction defines a monad", kind: "theorem", types: ["existence"], importance: 2, statementComplexity: 4, subarea: "18C", field: [18], msc: ["18C"], msc5: "18C15",
      proofs: [
        { id: "adjunction-gives-monad/triangle-identities", name: "Triangle identities", premises: ["adjunction-unit-counit"], idea: "The associativity and unit laws of the monad follow from naturality of $\\varepsilon$ and from the two triangle identities.", complexity: 3 },
      ],
      formula: String.raw`T = GF,\quad \eta,\quad \mu = G \varepsilon F`,
      text: "For an adjunction F ⊣ G with unit η and counit ε, the functor GF with unit η and multiplication GεF is a monad.",
      concepts: ["monad", "adjunction"],
      year: 1961, people: ["peter-j-huber"] },
    { id: "eilenberg-moore-adjunction", name: "Eilenberg–Moore adjunction", kind: "theorem", types: ["existence"], importance: 2, statementComplexity: 4, subarea: "18C", field: [18], msc: ["18C"], msc5: "18C20",
      proofs: [
        { id: "eilenberg-moore-adjunction/standard", name: "Standard proof", premises: [], idea: "A morphism of algebras from (TA, $\\mu_{A}$) to (B, b) corresponds to a morphism $A \\to B$ by composing with $\\eta_{A}$ and conversely by applying T and b; the monad laws make this a bijection.", complexity: 3, fromDefinitions: true },
      ],
      formula: String.raw`F^{T} \dashv U^{T},\quad U^{T} F^{T} = T`,
      text: "For every monad T on C the forgetful functor from the category of T-algebras to C has a left adjoint sending A to the free algebra TA; the monad of this adjunction is T. Every monad therefore arises from an adjunction.",
      concepts: ["monad", "monad-algebra", "adjunction"],
      year: 1965, people: ["samuel-eilenberg", "john-coleman-moore"] },
    { id: "comparison-functor", name: "Comparison functor", kind: "theorem", year: 1965, yearNote: "Eilenberg and Moore (1965).", types: ["existence", "uniqueness"], importance: 1, statementComplexity: 4, subarea: "18C", field: [18], msc: ["18C"], msc5: "18C20",
      proofs: [
        { id: "comparison-functor/algebra-structure", name: "Algebra structure from the counit", premises: ["adjunction-gives-monad", "eilenberg-moore-adjunction"], idea: "The object GX carries the algebra structure $G\\varepsilon_{X}$; the algebra laws follow from the triangle identities, and uniqueness from the conditions on K.", complexity: 3 },
      ],
      formula: String.raw`K : \mathcal D \to \mathcal C^{T},\quad K(X) = (GX, G\varepsilon_X)`,
      text: "For an adjunction F ⊣ G: D → C with monad T = GF there is a unique functor K from D to the category of T-algebras with U<sup>T</sup>K = G and KF = F<sup>T</sup>. The Eilenberg–Moore adjunction is terminal among the adjunctions that induce T.",
      concepts: ["monad", "monad-algebra", "adjunction"] },
    { id: "monadic-creates-limits", name: "Forgetful functors of algebras create limits", kind: "theorem", year: "1965/1971", yearNote: "Eilenberg and Moore (1965); earliest source not determined.", types: ["existence", "uniqueness"], importance: 1, statementComplexity: 4, subarea: "18C", field: [18], msc: ["18C"], msc5: "18C20",
      proofs: [
        { id: "monadic-creates-limits/standard", name: "Standard proof", premises: [], idea: "The structure maps of the algebras form a cone from $T(\\lim)$ to the diagram; its factorisation through the limit is the required structure map, and the algebra laws follow from uniqueness of factorisations.", complexity: 3, fromDefinitions: true },
      ],
      text: "For every monad T on C the forgetful functor from T-algebras to C creates all limits that exist in C: the limit of the underlying objects carries a unique algebra structure making it the limit of the algebras.",
      concepts: ["monad-algebra", "limit"] },
    { id: "beck-monadicity", name: "Beck's monadicity theorem", kind: "theorem", types: ["characterization"], importance: 2, statementComplexity: 4, subarea: "18C", field: [18], msc: ["18C"], msc5: "18C15",
      proofs: [
        { id: "beck-monadicity/split-coequalizers-of-free", name: "Split coequalizers of free algebras", premises: ["comparison-functor", "split-coequalizers-absolute"], idea: "Every algebra is the coequalizer of a pair of free algebras that is split after applying G; the hypotheses give a left adjoint of the comparison functor by such coequalizers, and unit and counit are isomorphisms because split coequalizers are preserved by every functor.", complexity: 4, year: 1967, people: ["jonathan-mock-beck"] },
      ],
      formal: [
        { system: "lean", library: "mathlib", level: "complete", decl: "CategoryTheory.Monad.monadicOfCreatesGSplitCoequalizers", links: [{ kind: "statement", url: "https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Monad/Monadicity.html#CategoryTheory.Monad.monadicOfCreatesGSplitCoequalizers" }], year: 2020, who: "Bhavik Mehta", source: { work: "Mathlib", url: "https://leanprover-community.github.io/1000.html#Q4878586", loc: "docs/1000.yaml" }, accessed: "2026-11-15" },
      ],
      text: "A functor G: D → C with a left adjoint is monadic, that is, its comparison functor into the T-algebras is an equivalence, if and only if G reflects isomorphisms and D has, and G preserves, coequalizers of pairs whose image under G has a split coequalizer.",
      concepts: ["monad", "monad-algebra", "adjunction", "equivalence-of-categories"],
      year: 1967, people: ["jonathan-mock-beck"], tags: { wiki: true, "thousand-plus": true } },
    { id: "groups-monadic", name: "Groups are monadic over sets", kind: "theorem", year: "1963/1967", yearNote: "Lawvere (1963); Linton (1966); Beck (1967).", types: ["correspondence"], importance: 1, statementComplexity: 4, subarea: "18C", field: [18, 20], msc: ["18C", "20A"], msc5: "18C20",
      proofs: [
        { id: "groups-monadic/beck-s-monadicity-theorem", name: "Beck's monadicity theorem", year: 1967, yearNote: "Beck (1967).", premises: ["beck-monadicity"], idea: "The forgetful functor has the free group as left adjoint, reflects isomorphisms (a bijective homomorphism is an isomorphism), and creates coequalizers of pairs that are split in Set.", complexity: 3 },
        { id: "groups-monadic/direct-identification", name: "Direct identification of the algebras", year: "19XX", yearNote: "Earliest source not determined.", premises: [], idea: "An algebra of the free group monad is a set X with a map from the words in X to X compatible with substitution of words; the values on the words xy, $x^{-1}$ and the empty word define a group structure, and conversely every group evaluates words. Morphisms of algebras are exactly homomorphisms.", complexity: 3 },
        { id: "groups-monadic/groups-form-a-variety", name: "Groups form a variety", year: "196X", yearNote: "Lawvere (1963); Linton (1966).", premises: ["varieties-monadic"], idea: "Groups, with multiplication, inverse and neutral element as operations, are the variety defined by the group axioms written as identities; the forgetful functor of every variety is monadic.", complexity: 3, refs: [{ work: "MacLane1998", access: "memory", loc: "Theorem VI.8.1" }] },
      ],
      text: "The forgetful functor from the category of groups to the category of sets is monadic: groups are the algebras of the free group monad. The same holds for every variety of universal algebras.",
      concepts: ["category-of-groups", "category-of-sets", "monad-algebra", "gt:group"] },
    { id: "varieties-monadic", name: "Varieties of algebras are monadic over sets", kind: "theorem", types: ["correspondence", "existence"], importance: 2, statementComplexity: 4, subarea: "18C", field: [18, 8], msc: ["18C", "08B"], msc5: "18C20",
      proofs: [
        { id: "varieties-monadic/beck-s-monadicity-theorem", name: "Beck's monadicity theorem", premises: ["ga:free-algebra-existence", "beck-monadicity"], idea: "The free algebras of the variety give a left adjoint of the forgetful functor U to sets. U reflects isomorphisms, since a bijective homomorphism has a homomorphic inverse. For a pair of homomorphisms f, g : $A \\to B$ whose images in Set have a split coequalizer $B \\to C$, the kernel of $B \\to C$ is a congruence because the splitting makes the operations of B compatible with it, so C carries a unique algebra structure, lies in the variety as a quotient, and is the coequalizer of f and g in the variety. Beck's theorem then says that U is monadic.", complexity: 3, people: ["fred-linton"],  refs: [{ work: "MacLane1998", loc: "VI.8" }, { work: "MacLane1998", access: "memory", loc: "Theorem VI.8.1" }, { work: "Linton1966", access: "memory" }] },
      ],
      formula: String.raw`\mathcal V \simeq \mathbf{Set}^{T}`,
      text: "For every variety 𝒱 of algebras (a class defined by identities), the forgetful functor from 𝒱 to sets has a left adjoint, the free algebra, and is monadic: 𝒱 is equivalent to the category of algebras of the monad T of the free 𝒱-algebra on a set (Linton 1966; Mac Lane, Categories for the Working Mathematician, Theorem VI.8.1). Groups, rings, modules and lattices are examples; compact Hausdorff spaces show that monadic categories need not be varieties of finitary algebras.",
      concepts: ["monad-algebra", "monad", "equivalence-of-categories", "category-of-sets", "ga:variety", "ga:free-algebra"],
      year: 1966, people: ["fred-linton", "jonathan-mock-beck"] },
    { id: "lawvere-theories-varieties", name: "Varieties correspond to Lawvere theories", kind: "theorem", types: ["correspondence"], importance: 2, statementComplexity: 4, subarea: "18C", field: [18, 8], msc: ["18C", "08B"], msc5: "18C10",
      proofs: [
        { id: "lawvere-theories-varieties/finitely-generated-free-algebras", name: "Theory of finitely generated free algebras", premises: ["ga:free-algebra-existence", "ga:birkhoff-hsp-theorem"], idea: "For a variety $\\mathcal{V}$ let $T_{\\mathcal{V}}$ be the opposite of the category of the free algebras $F(n)$ on n generators; morphisms $x^{n} \\to x$ are elements of $F(n)$, that is, n-ary terms modulo the identities of $\\mathcal{V}$. An algebra A of $\\mathcal{V}$ gives the product-preserving functor $x^{n} \\mapsto A^{n}$ that evaluates terms, and a product-preserving functor M gives on $M(x)$ one operation for each morphism $x^{n} \\to x$, satisfying all identities of $\\mathcal{V}$, so $M(x)$ lies in $\\mathcal{V}$. Conversely the models of any Lawvere theory are the algebras of the signature of its morphisms satisfying the identities given by its commutative diagrams, an equational class, hence a variety by Birkhoff's theorem.", complexity: 3, refs: [{ work: "Lawvere1963", access: "memory" }] },
      ],
      formula: String.raw`\mathcal V \simeq \mathrm{Mod}(T_{\mathcal V})`,
      text: "Every variety of algebras is equivalent to the category of models in Set of a Lawvere theory, the theory T<sub>𝒱</sub> of its finitely generated free algebras, and the models of every Lawvere theory form a variety. Varieties and Lawvere theories thus describe the same thing, the second independently of a choice of signature and identities (Lawvere's thesis, 1963).",
      concepts: ["lawvere-theory", "equivalence-of-categories", "ga:variety", "ga:free-algebra"],
      year: 1963, people: ["william-lawvere"] },

    // ------------------------------------------------------------ 18B25, 18F Presheaves, sheaves and topoi
    { id: "presheaf-category-complete-cocomplete", name: "Presheaf categories are complete and cocomplete", kind: "theorem", year: "1957/1964", yearNote: "Grothendieck (1957); SGA 4.", types: ["existence", "formula"], importance: 1, statementComplexity: 3, subarea: "18F", field: [18], msc: ["18F"], msc5: "18F20",
      proofs: [
        { id: "presheaf-category-complete-cocomplete/pointwise-limits-and-colimits", name: "Pointwise limits and colimits", premises: ["limits-in-functor-categories-pointwise", "limits-in-set"], idea: "Set is complete and cocomplete, and limits and colimits in a functor category are computed pointwise.", complexity: 2 },
      ],
      text: "For every small category C the category of presheaves on C has all small limits and colimits, computed objectwise in the category of sets.",
      concepts: ["presheaf", "limit", "colimit"] },
    { id: "plus-construction-lemma", name: "Plus construction", kind: "theorem", year: "1962/1964", yearNote: "Artin (1962); SGA 4 (1963–64).", types: ["existence", "uniqueness"], importance: 1, statementComplexity: 4, subarea: "18F", field: [18], msc: ["18F"], msc5: "18F10",
      proofs: [
        { id: "plus-construction-lemma/standard", name: "Standard proof", premises: ["limits-in-set"], idea: "The covering sieves of U are directed by intersection, so by the description of colimits in Set every section of $F^{+}$ is represented by a compatible family on one covering sieve, and two families define the same section exactly when they agree on a common refinement. Hence two sections of $F^{+}$ that agree locally already agree on a common refinement of covering sieves; gluing for separated F follows by choosing representatives on a covering sieve and using the transitivity axiom of the Grothendieck topology.", complexity: 4 },
      ],
      formula: String.raw`F^{+}(U) = \operatorname*{colim}_{R \in J(U)} \operatorname{Hom}(R, F)`,
      text: "For a presheaf F on a site, the presheaf F<sup>+</sup> of compatible families over covering sieves, modulo refinement, is separated; if F is separated, then F<sup>+</sup> is a sheaf. Every morphism from F to a sheaf factors uniquely through F → F<sup>+</sup>.",
      concepts: ["presheaf", "sheaf-on-site", "sieve", "grothendieck-topology"] },
    { id: "sheafification", name: "Sheafification", kind: "theorem", year: "1962/1964", yearNote: "Artin (1962); SGA 4 (1963–64); for sheaves on spaces in the Cartan seminar (1950–51).", types: ["existence"], importance: 2, statementComplexity: 4, subarea: "18F", field: [18], msc: ["18F"], msc5: "18F20",
      proofs: [
        { id: "sheafification/plus-construction-applied", name: "Plus construction applied twice", premises: ["plus-construction-lemma", "filtered-colimits-commute-finite-limits"], idea: "Applying the plus construction twice gives a sheaf with the universal property of a left adjoint; $F^{+}$ is a filtered colimit of finite limits of F, and in Set filtered colimits commute with finite limits.", complexity: 4, people: ["alexander-grothendieck"] },
        { id: "sheafification/lawvere-tierney-topology", name: "Lawvere–Tierney topology on the presheaf topos", year: "197X", yearNote: "Lawvere and Tierney (1970); Johnstone (1977).", premises: ["presheaf-topos"], idea: "A Grothendieck topology is the same as a Lawvere–Tierney topology j on the presheaf topos; the associated sheaf of F is the closure of the image of F in the j-sheaf $\\Omega_{j}^{F}$, and this construction preserves finite limits (Mac Lane and Moerdijk V.3).", complexity: 4, people: ["william-lawvere", "myles-tierney", "peter-johnstone"] },
      ],
      formula: String.raw`a = (-)^{++} \dashv i,\quad a \text{ preserves finite limits}`,
      text: "For every site the inclusion of sheaves into presheaves has a left adjoint, the sheafification a(F) = F<sup>++</sup>, and sheafification preserves finite limits. On a topological space the sheaf of germs of continuous sections gives the same result.",
      concepts: ["sheaf-on-site", "sheaf", "presheaf", "adjunction"] },
    { id: "sheaves-complete-cocomplete", name: "Sheaf categories are complete and cocomplete", kind: "theorem", year: "1962/1964", yearNote: "SGA 4 (1963–64).", types: ["existence"], importance: 1, statementComplexity: 4, subarea: "18F", field: [18], msc: ["18F"], msc5: "18F20",
      proofs: [
        { id: "sheaves-complete-cocomplete/limits-in-presheaves-colimits", name: "Limits in presheaves, colimits by sheafification", premises: ["sheafification", "presheaf-category-complete-cocomplete", "limits-commute-with-limits"], methods: ["adjunction-argument"], idea: "A limit of sheaves in presheaves satisfies the sheaf condition, since limits commute with limits; colimits are preserved by the left adjoint sheafification.", complexity: 3 },
      ],
      text: "The category of sheaves on a site has all small limits, computed as in presheaves, and all small colimits, obtained by sheafifying the colimit of presheaves.",
      concepts: ["sheaf-on-site", "limit", "colimit"] },
    { id: "presheaf-topos", name: "Presheaf categories are topoi", kind: "theorem", year: "1969/1971", yearNote: "Lawvere and Tierney (1969–71).", types: ["existence", "formula"], importance: 2, statementComplexity: 4, subarea: "18B", field: [18], msc: ["18B"], msc5: "18B25",
      proofs: [
        { id: "presheaf-topos/formulas-forced-by-the-yoneda", name: "Formulas forced by the Yoneda lemma", premises: ["presheaf-category-complete-cocomplete", "yoneda-lemma"], methods: ["yoneda-argument"], idea: "The Yoneda lemma forces these formulas: $G^{F}(c)$ must be Hom(yc, G<sup>F</sup>) ≅ Hom(yc × F, G), and a subobject of yc is a sieve on c; one then checks the universal properties.", complexity: 4 },
      ],
      formula: String.raw`G^{F}(c) = \operatorname{Hom}\big(y c \times F, G\big),\quad \Omega(c) = \{\text{sieves on } c\}`,
      text: "For every small category C the category of presheaves on C is a topos. Exponentials and the subobject classifier are given by the formulas shown, where y is the Yoneda embedding.",
      concepts: ["topos", "presheaf", "subobject-classifier", "cartesian-closed", "sieve"] },
    { id: "sheaves-form-topos", name: "Grothendieck topoi are elementary topoi", kind: "theorem", types: ["existence"], importance: 2, statementComplexity: 4, subarea: "18F", field: [18], msc: ["18F", "18B"], msc5: "18F10",
      proofs: [
        { id: "sheaves-form-topos/sheaf-of-closed-sieves", name: "Sheaf of closed sieves", premises: ["sheaves-complete-cocomplete", "presheaf-topos"], idea: "Finite limits are computed in presheaves; the presheaf exponential $G^{F}$ of sheaves is a sheaf, and the presheaf of sieves that are closed for the topology is a sheaf classifying subsheaves.", complexity: 4 },
      ],
      text: "The category of sheaves on a site is a topos. Its subobject classifier is the sheaf of closed sieves, and exponentials are computed as for presheaves.",
      concepts: ["grothendieck-topos", "topos", "sheaf-on-site", "subobject-classifier"],
      year: 1970, people: ["william-lawvere", "myles-tierney"] },
    { id: "giraud-theorem", name: "Giraud's theorem", kind: "theorem", types: ["characterization"], importance: 2, statementComplexity: 5, subarea: "18F", field: [18], msc: ["18F", "18B"], msc5: "18F10",
      proofs: [
        { id: "giraud-theorem/canonical-topology", name: "Canonical topology on a generating subcategory", premises: ["sheaves-complete-cocomplete", "free-cocompletion"], idea: "Sheaf categories satisfy these conditions because limits and colimits are computed as above. Conversely, take a small generating full subcategory with the canonical topology; the functor $E \\mapsto \\operatorname{Hom}(-, E)$ into its sheaves has a left adjoint given by the free cocompletion, and Giraud's conditions make both unit and counit isomorphisms.", complexity: 5, people: ["jean-giraud"] },
      ],
      text: "A locally small category is equivalent to the category of sheaves on a small site if and only if it has finite limits and small coproducts that are disjoint and stable under pullback, every equivalence relation is effective with stable quotient, and it has a small set of generators.",
      concepts: ["grothendieck-topos", "equivalence-of-categories", "site"],
      year: 1964, people: ["jean-giraud"] },
    { id: "topos-has-finite-colimits", name: "Topoi have finite colimits", kind: "theorem", types: ["existence"], importance: 1, statementComplexity: 4, subarea: "18B", field: [18], msc: ["18B"], msc5: "18B25",
      proofs: [
        { id: "topos-has-finite-colimits/monadicity-of-the-power-object", name: "Monadicity of the power object", premises: ["beck-monadicity", "monadic-creates-limits"], idea: "The power object functor P: $E^{\\mathrm{op}} \\to E$ is monadic by Beck's theorem; since E has finite limits and monadic functors create limits, $E^{\\mathrm{op}}$ has finite limits, that is, E has finite colimits.", complexity: 4, year: 1974, people: ["robert-pare"] },
        { id: "topos-has-finite-colimits/direct-construction", name: "Direct construction of coequalizers", year: "197X", yearNote: "Mikkelsen (announced about 1972; thesis 1976).", premises: [], idea: "Construct the coequalizer of a relation directly inside the topos: take the equivalence relation it generates, described with power objects, and the image of its classifying map into the power object as the quotient.", complexity: 4, people: ["christian-juul-mikkelsen"] },
      ],
      text: "Every elementary topos has all finite colimits.",
      concepts: ["topos", "colimit"],
      year: "1971/1974", yearNote: "Mikkelsen (about 1972); Paré (1974)." },

    // ------------------------------------------------------------ 18E10 Abelian categories
    { id: "abelian-epi-pullback", name: "Images and pullbacks of epimorphisms in abelian categories", kind: "theorem", year: "1955/1964", yearNote: "Buchsbaum (1955), Grothendieck (1957), Freyd (1964).", types: ["structure"], importance: 1, statementComplexity: 4, subarea: "18E", field: [18], msc: ["18E"], msc5: "18E10",
      proofs: [
        { id: "abelian-epi-pullback/standard", name: "Standard proof", premises: [], idea: "In an abelian category every monomorphism is the kernel of its cokernel and every epimorphism the cokernel of its kernel; from this f factors as an epimorphism onto $\\ker(\\operatorname{coker} f)$ followed by the inclusion. For an epimorphism g: $B \\to C$ and f: $A \\to C$ the map $(f, -g)$: $A \\oplus B \\to C$ is an epimorphism with kernel the pullback P. If h: $A \\to Z$ vanishes on P, then (h, 0) factors as $k \\circ (f, -g)$; so $k \\circ g = 0$, hence $k = 0$ and $h = 0$. Thus $P \\to A$ is an epimorphism (Mac Lane, Categories for the Working Mathematician VIII.4).", complexity: 3, fromDefinitions: true },
      ],
      formula: String.raw`f = m \circ e,\quad e \text{ epi},\ m \text{ mono}`,
      text: "In an abelian category every morphism f factors as an epimorphism e followed by a monomorphism m, through the image of f, and the pullback of an epimorphism along any morphism is again an epimorphism.",
      concepts: ["abelian-category", "epimorphism", "pullback", "image"] },
    { id: "member-chasing", name: "Diagram chasing with members", kind: "theorem", year: "1963/1971", yearNote: "Mac Lane (1963, 1971).", types: ["characterization"], importance: 1, statementComplexity: 4, subarea: "18E", field: [18], msc: ["18E"], msc5: "18E10",
      proofs: [
        { id: "member-chasing/standard", name: "Standard proof", premises: ["abelian-epi-pullback"], idea: "The rules follow from two facts that hold in every abelian category: epimorphisms are stable under pullback, and every morphism factors as an epimorphism followed by a monomorphism through its image.", complexity: 4 },
      ],
      foundation: true,
      formula: String.raw`x \equiv y \iff x u = y v,\quad u, v \ \text{epimorphisms}`,
      text: "In an abelian category, call two morphisms x and y with target A equivalent if x u = y v for some epimorphisms u and v; the classes are the members of A. Members behave like elements: a morphism is a monomorphism if and only if it sends only the zero member to zero, and an epimorphism if and only if every member of the target is the image of a member; a sequence A → B → C is exact at B if and only if every member of B mapped to zero is the image of a member of A; and a further rule replaces the difference of two elements with the same image (Mac Lane VIII.4, Theorem 3). Diagram chases with elements therefore work in every abelian category.",
      concepts: ["abelian-category", "exact-sequence", "monomorphism", "epimorphism"],
      people: ["saunders-mac-lane"] },
    { id: "four-lemma", name: "Four lemma", kind: "theorem", year: "1952/1963", yearNote: "Eilenberg and Steenrod (1952); Mac Lane (1963).", types: ["property"], importance: 1, statementComplexity: 3, subarea: "18E", field: [18], msc: ["18E"], msc5: "18E10",
      proofs: [
        { id: "four-lemma/diagram-chase-with-members", name: "Diagram chase with members", year: "19XX", yearNote: "Mac Lane (1963, 1971).", premises: ["member-chasing"], methods: ["diagram-chasing"], idea: "Diagram chase, with elements in module categories or with generalised elements (members) in an abelian category (Mac Lane VIII.4).", complexity: 3 },
        { id: "four-lemma/diagram-chase-in-modules", name: "Diagram chase in modules", year: "19XX", yearNote: "Transfer by the embedding theorem of Freyd and Mitchell (1964).", premises: ["freyd-mitchell-embedding"], methods: ["diagram-chasing"], idea: "Prove the statement for modules by chasing elements and transfer it to any abelian category with a fully faithful exact embedding of the small abelian subcategory generated by the diagram into a module category.", complexity: 3 },
      ],
      text: "In a commutative diagram with exact rows A → B → C → D and A′ → B′ → C′ → D′ in an abelian category, if the maps at B and D are monomorphisms and the map at A is an epimorphism, then the map at C is a monomorphism. Dually for epimorphisms.",
      concepts: ["abelian-category", "exact-sequence", "monomorphism", "epimorphism"] },
    { id: "five-lemma", name: "Five lemma", kind: "theorem", year: "1945/1952", yearNote: "Eilenberg and Steenrod (1952).", types: ["property"], importance: 2, statementComplexity: 3, subarea: "18E", field: [18], msc: ["18E"], msc5: "18E10",
      proofs: [
        { id: "five-lemma/four-lemma-and-its-dual", name: "Four lemma and its dual", year: "19XX", yearNote: "Earliest source not determined.", premises: ["four-lemma"], methods: ["duality-principle"], idea: "The four lemma and its dual show that the middle map is both a monomorphism and an epimorphism; in an abelian category such a map is an isomorphism.", complexity: 2 },
        { id: "five-lemma/diagram-chase-in-modules", name: "Diagram chase in modules", year: "19XX", yearNote: "Transfer by the embedding theorem of Freyd and Mitchell (1964).", premises: ["freyd-mitchell-embedding"], methods: ["diagram-chasing"], idea: "Prove the statement for modules by chasing elements and transfer it to any abelian category with a fully faithful exact embedding of the small abelian subcategory generated by the diagram into a module category.", complexity: 3 },
      ],
      text: "In a commutative diagram of two exact rows of five objects in an abelian category, if the four outer vertical maps are isomorphisms, then the middle map is an isomorphism.",
      concepts: ["abelian-category", "exact-sequence", "isomorphism", "commutative-diagram"] },
    { id: "splitting-lemma", name: "Splitting lemma", kind: "theorem", year: "1940/1956", yearNote: "Cartan and Eilenberg (1956); earliest source not determined.", types: ["characterization"], importance: 3, statementComplexity: 3, subarea: "18E", field: [18, 13], msc: ["18E", "18G"], msc5: "18E10",
      proofs: [
        { id: "splitting-lemma/kernel-of-the-retraction", name: "Kernel of the retraction", premises: [], methods: ["diagram-chasing"], idea: "Given a retraction r of $A \\to B$, every b is the sum of $i(r(b))$ and $b - i(r(b)) \\in \\ker r$, and ker r ∩ im $i = 0$, so B = im $i \\oplus \\ker r$ with $\\ker r$ mapped isomorphically onto C. Given a section s of $B \\to C$, symmetrically B = im i ⊕ im s. A direct sum decomposition compatible with the maps gives both r and s.", complexity: 2, fromDefinitions: true, refs: [{ work: "Hatcher2002", access: "memory", loc: "§2.2" }] },
      ],
      formula: String.raw`0 \to A \xrightarrow{\,i\,} B \xrightarrow{\,p\,} C \to 0:\quad r i = \mathrm{id}_A \iff p s = \mathrm{id}_C \iff B \cong A \oplus C`,
      text: "For a short exact sequence 0 → A → B → C → 0 of modules over a ring, or more generally in an abelian category, the following are equivalent: the map A → B has a left inverse (a retraction), the map B → C has a right inverse (a section), and B is isomorphic to A ⊕ C compatibly with the two maps. The sequence is then called split.",
      short: "For a short exact sequence 0 → A → B → C → 0 in an abelian category, A → B has a retraction iff B → C has a section iff B ≅ A ⊕ C compatibly.",
      concepts: ["exact-sequence", "ca:module", "ca:direct-sum", "abelian-category"] },
    { id: "snake-lemma", name: "Snake lemma", kind: "theorem", year: "1950/1956", yearNote: "Cartan and Eilenberg (written 1953, published 1956).", types: ["existence"], importance: 3, statementComplexity: 3, subarea: "18E", field: [18], msc: ["18E"], msc5: "18E10",
      proofs: [
        { id: "snake-lemma/diagram-chase-with-members", name: "Diagram chase with members", year: "19XX", yearNote: "Mac Lane (1963, 1971).", premises: ["member-chasing"], methods: ["diagram-chasing"], idea: "Define $\\delta$ by lifting an element of $\\ker c$ to B, applying b and pulling back to $A'$; a diagram chase shows that $\\delta$ is well defined and that the sequence is exact.", complexity: 3 },
        { id: "snake-lemma/diagram-chase-in-modules", name: "Diagram chase in modules", year: "19XX", yearNote: "Transfer by the embedding theorem of Freyd and Mitchell (1964).", premises: ["freyd-mitchell-embedding"], methods: ["diagram-chasing"], idea: "Construct $\\delta$ and check exactness for modules by chasing elements; a fully faithful exact embedding of the small abelian subcategory generated by the diagram into a module category transfers the result.", complexity: 3 },
      ],
      formula: String.raw`\ker a \to \ker b \to \ker c \xrightarrow{\ \delta\ } \operatorname{coker} a \to \operatorname{coker} b \to \operatorname{coker} c`,
      text: "For a commutative diagram with exact rows A → B → C → 0 and 0 → A′ → B′ → C′ in an abelian category and vertical maps a, b, c, there is a connecting morphism δ making the sequence of kernels and cokernels shown exact.",
      short: "In an abelian category, a map between exact rows A → B → C → 0 and 0 → A′ → B′ → C′ gives an exact kernel–cokernel sequence with a connecting map.",
      concepts: ["abelian-category", "exact-sequence", "kernel", "cokernel", "commutative-diagram"] },
    { id: "enough-injectives-grothendieck", name: "Grothendieck categories have enough injectives", kind: "theorem", types: ["existence"], importance: 2, statementComplexity: 4, subarea: "18E", field: [18], msc: ["18E"], msc5: "18E10",
      proofs: [
        { id: "enough-injectives-grothendieck/baer-criterion-for-a-generator", name: "Baer criterion for a generator and transfinite pushouts", premises: ["st:zorn-lemma"], methods: ["st:zorn-argument", "st:transfinite-recursion-method"], idea: "With a generator U, an object is injective if it extends every morphism from a subobject of U (a Baer criterion proved with Zorn's lemma); a transfinite iteration of pushouts along these subobjects embeds every object into an injective one.", complexity: 4, year: 1957, people: ["alexander-grothendieck"] },
      ],
      text: "Every abelian category with a generator, exact filtered colimits and all small colimits (a Grothendieck category) has enough injective objects: every object is a subobject of an injective object.",
      concepts: ["abelian-category", "ha:injective-object", "colimit"],
      year: 1957, people: ["alexander-grothendieck"] },
    { id: "freyd-mitchell-embedding", name: "Freyd–Mitchell embedding theorem", aliases: ["Mitchell's embedding theorem", "Full embedding theorem"], kind: "theorem", types: ["existence"], importance: 3, statementComplexity: 4, subarea: "18E", field: [18, 16], msc: ["18E", "16D"], msc5: "18E10",
      proofs: [
        { id: "freyd-mitchell-embedding/embedding-into-left-exact", name: "Embedding into left exact functors", premises: ["enough-injectives-grothendieck", "yoneda-embedding-fully-faithful"], idea: "The Yoneda embedding into the left exact functors to abelian groups is fully faithful and exact; this category is a Grothendieck category, so it has an injective cogenerator, and Hom from a suitable projective generator of the opposite category gives the embedding into modules over its endomorphism ring.", originalPaper: [{ authors: "Barry Mitchell", title: "The Full Imbedding Theorem", journal: "American Journal of Mathematics", volume: "86", pages: "619–637", year: 1964, url: "https://doi.org/10.2307/2373027", accessed: "2026-11-22" }], complexity: 5, year: 1964, people: ["barry-mitchell"] },
      ],
      formal: [
        { system: "lean", library: "mathlib", level: "complete", decl: "CategoryTheory.Abelian.freyd_mitchell", links: [{ kind: "statement", url: "https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Abelian/FreydMitchell.html#CategoryTheory.Abelian.freyd_mitchell" }], who: "Markus Himmel, Jakob von Raumer, Paul Reichert, Joël Riou", source: { work: "Mathlib", url: "https://leanprover-community.github.io/1000.html#Q1148215", loc: "docs/1000.yaml" }, accessed: "2026-11-15" },
      ],
      text: "Every small abelian category admits a fully faithful exact functor into the category of modules over some ring. Diagram lemmas proved for modules by chasing elements therefore hold in every abelian category.",
      short: "Every small abelian category admits a fully faithful exact functor into the category of modules over some ring.",
      concepts: ["abelian-category", "exact-functor", "fully-faithful", "ca:module"],
      year: 1964, people: ["peter-j-freyd", "barry-mitchell"], tags: { wiki: true, "thousand-plus": true } },

    { id: "sheaves-have-enough-injectives", name: "Abelian sheaves have enough injectives", kind: "theorem", types: ["existence"], importance: 1, statementComplexity: 4, subarea: "18F", field: [18], msc: ["18F"], msc5: "18F20",
      proofs: [
        { id: "sheaves-have-enough-injectives/abelian-sheaves-form", name: "Abelian sheaves form a Grothendieck category", premises: ["enough-injectives-grothendieck", "sheafification"], idea: "Colimits of abelian sheaves are sheafified colimits of presheaves; since sheafification preserves finite limits, filtered colimits are exact, and the sheafified free abelian presheaves on the representables form a generating set.", complexity: 3 },
        { id: "sheaves-have-enough-injectives/godement-s-construction", name: "Godement resolution", premises: ["aa:enough-injectives-modules"], idea: "For sheaves on a topological space, embed each stalk $F_{x}$ into an injective abelian group $I_{x}$; the product over all points x of the skyscraper sheaves with value $I_{x}$ is an injective sheaf containing F. This proves the statement only for topological spaces, not for general sites.", complexity: 3, year: 1958, people: ["roger-godement"] },
      ],
      text: "The sheaves of abelian groups on a site form a Grothendieck category and therefore have enough injectives. Sheaf cohomology is thus defined as the derived functor of global sections.",
      concepts: ["sheaf-on-site", "abelian-category", "ha:injective-object", "ha:derived-functor"],
      year: 1957, people: ["alexander-grothendieck"] },

    // ------------------------------------------------------------ 18M05 Monoidal categories
    { id: "mac-lane-strictification", name: "Mac Lane's coherence theorem", kind: "theorem", types: ["existence", "formula"], importance: 2, statementComplexity: 4, subarea: "18M", field: [18], msc: ["18M"], msc5: "18M05",
      proofs: [
        { id: "mac-lane-strictification/strictification", name: "Strictification by endofunctors", premises: ["equivalence-criterion"], idea: "The functor sending A to the endofunctor A ⊗ − with its compatibility isomorphisms is fully faithful and essentially surjective onto its image, which is a strict monoidal category under composition (Joyal and Street).", complexity: 4, year: 1993, people: ["andre-joyal", "ross-street"] },
        { id: "mac-lane-strictification/normal-forms-of-words", name: "Normal forms of words", premises: [], idea: "Show that any two bracketings of a word of objects are connected by a unique composite of associators, by reducing every bracketing to the normal form bracketed to the right and using the pentagon and triangle axioms to show that the reduction is independent of the chosen steps.", originalPaper: [{ authors: "MacLane", title: "Natural Associativity and Commutativity", journal: "Rice University Studies", volume: "49", pages: "28–46", year: 1963, url: "https://hdl.handle.net/1911/62865", accessed: "2026-11-22" }], complexity: 4, year: 1963, people: ["saunders-mac-lane"] },
      ],
      text: "Every monoidal category is monoidally equivalent to a strict monoidal category. Equivalently, every diagram built from associators and unit isomorphisms commutes.",
      concepts: ["monoidal-category", "equivalence-of-categories"],
      year: 1963, people: ["saunders-mac-lane"] },

    // ------------------------------------------------------------ 18N Higher categories and homotopical algebra
    { id: "nerve-fully-faithful", name: "The nerve is fully faithful", kind: "theorem", year: "1961/1967", yearNote: "Grothendieck (1961); Gabriel and Zisman (1967).", types: ["correspondence", "characterization"], importance: 1, statementComplexity: 4, subarea: "18N", field: [18], msc: ["18N"], msc5: "18N50",
      proofs: [
        { id: "nerve-fully-faithful/standard", name: "Standard proof", premises: [], idea: "A map of nerves is determined by its values on vertices and edges, and compatibility with 2-simplices means that it preserves composition; the unique fillers of inner horns of dimension 2 define the composition of a category.", complexity: 3, fromDefinitions: true },
      ],
      text: "The nerve functor from small categories to simplicial sets is fully faithful. A simplicial set is isomorphic to the nerve of a category if and only if every inner horn has exactly one filler.",
      concepts: ["nerve", "simplicial-set", "fully-faithful"] },
    { id: "nerve-is-quasi-category", name: "Nerves are quasi-categories", kind: "theorem", types: ["characterization"], importance: 1, statementComplexity: 5, subarea: "18N", field: [18], msc: ["18N"], msc5: "18N60",
      proofs: [
        { id: "nerve-is-quasi-category/characterisation-of-nerves", name: "Characterisation of nerves by inner horn fillers", premises: ["nerve-fully-faithful"], idea: "This is the characterisation of nerves by unique inner horn fillers, read in the definition of a quasi-category, which only requires the existence of fillers.", complexity: 4 },
      ],
      text: "The nerve of every category is a quasi-category, and a quasi-category is the nerve of a category exactly when its inner horn fillers are unique. Quasi-categories therefore generalise categories.",
      concepts: ["quasi-category", "nerve", "simplicial-set"],
      year: 1973, people: ["j-michael-boardman", "rainer-vogt"], tags: { "lean-blueprint": ["infinity-cosmos"] } },
    { id: "model-category-retract-argument", name: "Lifting characterisation of cofibrations and fibrations", kind: "theorem", year: "1967/1969", yearNote: "Quillen (1967, 1969).", types: ["characterization"], importance: 1, statementComplexity: 4, subarea: "18N", field: [18], msc: ["18N"], msc5: "18N40",
      proofs: [
        { id: "model-category-retract-argument/standard", name: "Standard proof", premises: [], idea: "If f has the left lifting property with respect to all trivial fibrations, factor f = pi with a cofibration i and a trivial fibration p; a lift in the square formed by i, f, p and the identity exhibits f as a retract of i, so f is a cofibration by the retract axiom. The other cases are the same. A lifting property passes to composites and to pushouts, which gives the closure properties (Hovey, Model Categories 1.1.10).", complexity: 3, fromDefinitions: true },
      ],
      text: "In a model category a map is a cofibration exactly when it has the left lifting property with respect to all trivial fibrations, and a trivial cofibration exactly when it has it with respect to all fibrations; dually for fibrations and trivial fibrations. Hence cofibrations and trivial cofibrations are closed under composition and pushout, fibrations and trivial fibrations under composition and pullback.",
      concepts: ["model-category", "pushout", "pullback"] },
    { id: "model-category-homotopy-relations", name: "Homotopy relations in a model category", kind: "theorem", year: 1967, yearNote: "Quillen (1967).", types: ["characterization"], importance: 1, statementComplexity: 4, subarea: "18N", field: [18], msc: ["18N"], msc5: "18N40",
      proofs: [
        { id: "model-category-homotopy-relations/standard", name: "Standard proof", premises: ["model-category-retract-argument"], idea: "A cylinder object comes from factoring $A \\sqcup A \\to A$ into a cofibration and a weak equivalence. Since A is cofibrant, the two inclusions $A \\to A \\sqcup A$ are cofibrations as pushouts of the initial map to A, so the two inclusions of A into a cylinder are trivial cofibrations. Symmetry swaps the two ends; transitivity glues two cylinders along A by a pushout. A left homotopy gives a right homotopy by a lift against the trivial fibration of a path object of X, and dually; compatibility with composition follows by composing cylinders and path objects with the maps (Quillen, Homotopical Algebra I.1; Hovey 1.2.5).", complexity: 4 },
      ],
      text: "Let A be cofibrant and X fibrant in a model category. Then left homotopy (through cylinder objects) and right homotopy (through path objects) of maps A → X coincide, form an equivalence relation, and are compatible with composition on both sides.",
      concepts: ["model-category"] },
    { id: "model-category-homotopy-category", name: "Homotopy category of a model category", kind: "theorem", types: ["existence", "formula"], importance: 2, statementComplexity: 4, subarea: "18N", field: [18], msc: ["18N"], msc5: "18N40",
      proofs: [
        { id: "model-category-homotopy-category/standard", name: "Standard proof", premises: ["model-category-homotopy-relations"], idea: "By the lemma on homotopy relations, homotopy is an equivalence relation compatible with composition on maps between objects that are fibrant and cofibrant, so these objects and the homotopy classes form a category. A weak equivalence between such objects is a homotopy equivalence: factor it into a trivial cofibration and a trivial fibration and construct homotopy inverses for both by lifting (Whitehead's argument). Cofibrant and fibrant replacements given by the factorisation axioms then make this category the localisation of M at the weak equivalences (Quillen, Homotopical Algebra I.1).", complexity: 4 },
      ],
      formula: String.raw`\operatorname{Ho}(\mathcal M)(X, Y) \cong \mathcal M(QX, RY) / \simeq`,
      text: "For a model category M, the localisation of M at the weak equivalences exists and is locally small: its morphisms from X to Y are the homotopy classes of maps from a cofibrant replacement QX to a fibrant replacement RY. A weak equivalence between objects that are both fibrant and cofibrant is a homotopy equivalence.",
      concepts: ["model-category"],
      year: 1967, people: ["daniel-quillen"] },
    // ------------------------------------------------------------ added 6 November 2026 (B119)
    { id: "pointwise-kan-extension", name: "Kan extensions as colimits", kind: "theorem", types: ["existence", "formula"], importance: 2, statementComplexity: 4, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A40",
      proofs: [
        { id: "pointwise-kan-extension/universal-property-of-colimits", name: "Universal property of the colimits", premises: [], idea: "The colimits over the comma categories $K \\downarrow d$ are functorial in d, and the canonical maps F(c) → (Lan<sub>K</sub>F)(Kc) form a natural transformation. A natural transformation Lan<sub>K</sub>F ⇒ G is, by the universal property of each colimit, the same as a compatible family $F(c) \\to G(d)$ for all arrows Kc → d, which is a natural transformation F ⇒ GK.", complexity: 4, fromDefinitions: true },
      ],
      formula: String.raw`(\operatorname{Lan}_K F)(d) = \operatorname*{colim}_{(c,\, Kc \to d)} F(c)`,
      text: "If C is small and E cocomplete, every functor F : C → E has a left Kan extension along every functor K : C → D, computed pointwise by the colimit over the comma category K ↓ d; dually for right Kan extensions and limits. If K is fully faithful, the extension restricts to F along K.",
      concepts: ["kan-extension", "colimit", "functor"],
      year: 1958, people: ["daniel-kan"] },
    { id: "special-adjoint-functor-theorem", name: "Special adjoint functor theorem", kind: "theorem", types: ["existence"], importance: 2, statementComplexity: 4, subarea: "18A", field: [18], msc: ["18A"], msc5: "18A40",
      proofs: [
        { id: "special-adjoint-functor-theorem/intersection-of-subobjects", name: "Intersection of subobjects of a product of cogenerators", premises: ["adjunction-via-universal-arrows", "limits-from-products-equalizers"], idea: "For an object A of C, the comma category $A \\downarrow G$ is complete because G preserves limits. The product of all arrows from A into the images of the cogenerators, and the intersection of all its subobjects, which exists because D is well-powered, is an initial object of $A \\downarrow G$, that is a universal arrow; universal arrows for all A give the left adjoint.", complexity: 4 },
      ],
      formula: String.raw`G \text{ preserves limits} \;\Rightarrow\; F \dashv G`,
      text: "Let D be complete, locally small and well-powered, with a cogenerating set. Then every functor G : D → C into a locally small category that preserves small limits has a left adjoint, without a solution set condition. It gives the Stone–Čech compactification as left adjoint to the inclusion of compact Hausdorff spaces.",
      concepts: ["adjunction", "limit"],
      year: 1964, people: ["peter-j-freyd"] },
    { id: "lawvere-fixed-point", name: "Lawvere's fixed-point theorem", kind: "theorem", types: ["existence"], importance: 3, statementComplexity: 3, subarea: "18D", field: [18, 3], msc: ["18D", "03A"], msc5: "18D15",
      proofs: [
        { id: "lawvere-fixed-point/diagonal-argument", name: "Diagonal argument", premises: [], methods: ["st:diagonal-argument"], idea: "Given f : $A \\to B$, consider the composite g : $A \\to B$ of the diagonal $A \\to A \\times A$, the evaluation $\\hat{\\varphi}$ : $A \\times A \\to B$ adjoint to $\\varphi$, and f. Since $\\varphi$ is point-surjective, $g = \\varphi(a)$ for some point a; evaluating at a gives $f(\\varphi(a)(a)) = g(a) = \\varphi(a)(a)$, so $\\varphi(a)(a)$ is a fixed point of f.", originalPaper: [{"authors":"F. William Lawvere", "title":"Diagonal arguments and cartesian closed categories", "where":"Category Theory, Homology Theory and their Applications II, Lecture Notes in Mathematics 92, Springer, Berlin, 134–145", "year":1969,"url":"https://doi.org/10.1007/BFb0080769", "accessed":"2026-11-29"}], complexity: 2, fromDefinitions: true },
      ],
      formula: String.raw`\varphi : A \to B^A \text{ point-surjective} \;\Rightarrow\; f(b) = b \text{ has a solution}`,
      text: "In a cartesian closed category, if there is a point-surjective morphism φ : A → B<sup>A</sup>, then every endomorphism f of B has a fixed point. Its contrapositive unifies Cantor's diagonal argument (no surjection A → 2<sup>A</sup>, because negation on 2 has no fixed point), Russell's paradox, Tarski's undefinability of truth and Gödel's diagonal lemma.",
      short: "In a cartesian closed category, if some morphism A → B<sup>A</sup> is point-surjective, then every endomorphism of B has a fixed point.",
      concepts: ["cartesian-closed", "morphism"],
      year: 1969, people: ["william-lawvere"], tags: { wiki: true } },
    { id: "lambek-ccc-lambda-calculus", name: "Cartesian closed categories and the simply typed λ-calculus", aliases: ["Curry–Howard–Lambek correspondence"], kind: "theorem", types: ["correspondence"], importance: 3, statementComplexity: 4, subarea: "18D", field: [18, 3], msc: ["18D", "03B"], msc5: "18D15",
      proofs: [
        { id: "lambek-ccc-lambda-calculus/syntactic-category", name: "Syntactic category of a typed λ-theory", premises: [], fromDefinitions: true, methods: ["lo:structural-induction"], idea: "From a typed λ-theory with products build the category whose objects are the types and whose morphisms $A \\to B$ are terms of type B in one free variable of type A, modulo $\\beta\\eta$-equality; products are pair types, the exponential $B^{A}$ is the type $A \\to B$, evaluation is application and currying is λ-abstraction, and the $\\beta$- and η-equations are exactly the equations of a cartesian closed category. Conversely, the objects and morphisms of a cartesian closed category form the types and terms of its internal language. Interpreting terms in a cartesian closed category by induction on terms (variables as projections, application as evaluation, abstraction as currying) is sound for $\\beta\\eta$-equality, and the syntactic category is the free cartesian closed category on the base types.", complexity: 3, refs: [{ work: "Lambek1980", access: "memory" }, { work: "LS1986", access: "memory", loc: "Part I" }] },
      ],
      formula: String.raw`\mathbf{CCC} \simeq \lambda\text{-}\mathbf{Th}_{\times}`,
      text: "The simply typed λ-calculus with product types is the internal language of cartesian closed categories: types are objects, terms in one free variable are morphisms, β- and η-equality of terms is equality of morphisms. Every cartesian closed category is equivalent to the syntactic category of a typed λ-theory, every typed λ-theory with products has a syntactic cartesian closed category, and the two constructions give an equivalence of categories (Lambek 1980; Lambek and Scott, Introduction to Higher Order Categorical Logic, 1986, Part I). Together with Curry–Howard this matches formulas, types and objects, and proofs, terms and morphisms.",
      short: "Cartesian closed categories are equivalent to typed λ-theories with products: types are objects, terms modulo βη-equality are morphisms.",
      concepts: ["cartesian-closed", "equivalence-of-categories", "lo:simply-typed-lambda-term", "lo:beta-reduction"], theories: ["lo:simply-typed-lambda-calculus"],
      year: 1980, yearNote: "Lambek and Philip Scott (1986) gave the full treatment.", people: ["joachim-lambek"] },
    { id: "reflexive-object-lambda-model", name: "Reflexive objects are models of the untyped λ-calculus", kind: "theorem", types: ["existence"], importance: 1, statementComplexity: 4, subarea: "18D", field: [18, 3], msc: ["18D", "03B"], msc5: "18D15",
      proofs: [
        { id: "reflexive-object-lambda-model/interpretation-by-retraction", name: "Interpretation by the retraction", premises: [], fromDefinitions: true, methods: ["lo:structural-induction"], idea: "Interpret a term with free variables among $x_{1}$, …, $x_{n}$ as a morphism $D^{n} \\to D$ by induction on the term: a variable is a projection, M N is ev ∘ ⟨app ∘ M, N⟩, the evaluation applied to app after the interpretation of M and to the interpretation of N, and ${\\lambda}x$. M is lam applied to the curried form of the interpretation of M. The β-rule holds because app ∘ lam is the identity and evaluation after currying returns the original morphism; substitution lemma by induction. If also lam ∘ app is the identity, the η-rule holds.", complexity: 3, refs: [{ work: "Scott1980", access: "memory" }, { work: "Koymans1982", access: "memory" }] },
      ],
      formula: String.raw`[\![ (\lambda x.\,M)\,N ]\!] = [\![ M[x := N] ]\!]`,
      text: "Every reflexive object D of a cartesian closed category, with app : D → D<sup>D</sup> and lam : D<sup>D</sup> → D and app ∘ lam = id, gives a model of the untyped λ-calculus: terms are interpreted as morphisms D<sup>n</sup> → D, and β-convertible terms get equal interpretations; extensional (η) models arise when D ≅ D<sup>D</sup>. Conversely every λ-model arises this way from a reflexive object in a suitable cartesian closed category (Scott 1980; Koymans 1982). Scott's D<sub>∞</sub> is the first example.",
      concepts: ["reflexive-object", "cartesian-closed", "lo:lambda-term", "lo:beta-reduction"], theories: ["lo:lambda-calculus"],
      year: 1980, yearNote: "Koymans (1982) gave the precise form.", people: ["dana-scott"] },
    { id: "diaconescu-theorem", name: "Diaconescu's theorem", kind: "theorem", types: ["property"], importance: 2, statementComplexity: 4, subarea: "18B", field: [18, 3], msc: ["18B", "03E"], msc5: "18B25",
      proofs: [
        { id: "diaconescu-theorem/choice-on-two-sets", name: "Choice on two subsets of {0, 1}", year: 1978, people: ["nicolas-d-goodman", "john-myhill"], yearNote: "Later set-theoretic proof by Goodman and Myhill (1978); the first proof was given by Diaconescu in 1975 for toposes.", premises: [], idea: "For a proposition p let U = {$x \\in \\{0, 1\\}$ : $x = 0 \\vee p$} and V = {$x \\in \\{0, 1\\}$ : $x = 1 \\vee p$}. A choice function f on {U, V} gives $f(U)$ and $f(V)$ in {0, 1}, whose equality is decidable. If they differ, p fails, since p would make $U = V$; if they are equal, p holds. Hence $p \\vee {\\neg}p$.", originalPaper: [{ authors: "Radu Diaconescu", title: "Axiom of choice and complementation", journal: "Proceedings of the American Mathematical Society", volume: "51", pages: "176–178", year: 1975, url: "https://doi.org/10.1090/S0002-9939-1975-0373893-X", accessed: "2026-11-22" }], complexity: 3, fromDefinitions: true },
      ],
      formula: String.raw`\text{epimorphisms split} \;\Rightarrow\; \Omega \cong 1 + 1`,
      text: "A topos in which every epimorphism splits (the internal axiom of choice) is Boolean: its subobject classifier is 1 + 1 and every subobject has a complement. In intuitionistic set theory the axiom of choice implies the law of excluded middle.",
      concepts: ["topos", "subobject-classifier", "epimorphism"], theories: ["lo:intuitionistic-logic"],
      year: 1975, tags: { wiki: true }, yearNote: "Goodman and Myhill (1978) gave the set-theoretic version.", people: ["radu-diaconescu"] },
    { id: "fundamental-theorem-topos-theory", name: "Fundamental theorem of topos theory", aliases: ["slice theorem for toposes"], kind: "theorem", types: ["existence"], importance: 2, statementComplexity: 4, subarea: "18B", field: [18], msc: ["18B"], msc5: "18B25",
      proofs: [
        { id: "fundamental-theorem-topos-theory/power-objects-in-slice", name: "Power objects in the slice", premises: [], fromDefinitions: true, idea: "Finite limits in $E/X$ are computed in E (the terminal object is X, products are pullbacks over X). For an object $A \\to X$ the power object in $E/X$ is the subobject of $P(A) \\times X$, mapped to X by the projection, of the pairs (S, x) with $S \\subseteq A_{x}$, the fibre over x; it is cut out with the subobject classifier of E, and its universal property follows from that of $P(A)$. So $E/X$ is a topos. The left adjoint of pullback $X^{*}$ is composition with $A \\to X$, the right adjoint $\\Pi_{X}$ is built from exponentials and a pullback, and $X^{*}$ preserves power objects and the subobject classifier, so it is logical.", complexity: 4, year: 1972, people: ["peter-j-freyd", "anders-kock", "gavin-wraith"] },
      ],
      formula: String.raw`\Sigma_X \dashv X^* \dashv \Pi_X`,
      text: "For every topos 𝓔 and every object X of 𝓔, the slice category 𝓔/X is again a topos, and the pullback functor X<sup>*</sup> : 𝓔 → 𝓔/X has a left adjoint Σ<sub>X</sub> and a right adjoint Π<sub>X</sub> and preserves the topos structure (it is a logical functor). In logic Σ<sub>X</sub> and Π<sub>X</sub> interpret the quantifiers ∃ and ∀ over X; for the sheaves on a space Y and a sheaf X, 𝓔/X is equivalent to the sheaves on the étale space of X.",
      concepts: ["topos", "slice-category", "pullback", "adjunction", "subobject-classifier"],
      year: 1972, yearNote: "Lawvere and Tierney are also named.", people: ["peter-j-freyd", "anders-kock", "gavin-wraith"] },
    { id: "topos-subobjects-heyting", name: "Subobjects in a topos form a Heyting algebra", kind: "theorem", types: ["property"], importance: 2, statementComplexity: 4, subarea: "18B", field: [18, 3, 6], msc: ["18B", "03G", "06D"], msc5: "18B25",
      proofs: [
        { id: "topos-subobjects-heyting/reduction-to-the-slice", name: "Reduction to subterminal objects of the slice", premises: ["fundamental-theorem-topos-theory"], idea: "Subobjects of A in $\\mathscr{E}$ are the subobjects of the terminal object of the slice $\\mathscr{E}/A$, which is again a topos by the fundamental theorem; so it suffices to treat the subterminal objects of a topos. They are closed under finite products (meet), under the image of the coproduct (join; the empty object is the least element) and under exponentials: for subterminal U and V the exponential $V^{U}$ is subterminal, and $W \\le V^{U}$ holds exactly when $W \\times U \\le V$. This is the implication $U \\Rightarrow V$ of a Heyting algebra.", complexity: 3, people: ["william-lawvere", "myles-tierney"],  refs: [{ work: "MLM1992", access: "memory", loc: "Theorem IV.8.1" }] },
      ],
      formula: String.raw`W \le (U \Rightarrow V) \iff W \wedge U \le V`,
      text: "For every object A of a topos, the partially ordered set Sub(A) of subobjects of A is a Heyting algebra; equivalently Hom(A, Ω) is one, and the subobject classifier Ω is an internal Heyting algebra. It is in general not a Boolean algebra, so the internal logic of a topos is intuitionistic (Mac Lane and Moerdijk, Sheaves in Geometry and Logic, 1992, Theorem IV.8.1). For the open subsets of a space, in the topos of sheaves, it is the Heyting algebra of open sets.",
      concepts: ["topos", "subobject-classifier", "monomorphism", "ga:heyting-algebra"],
      year: 1970, people: ["william-lawvere", "myles-tierney"] },
    { id: "effective-topos-church-thesis", name: "Church's thesis holds in the effective topos", kind: "theorem", types: ["existence"], importance: 1, statementComplexity: 5, subarea: "18B", field: [18, 3], msc: ["18B", "03D", "03F"], msc5: "18B25",
      proofs: [
        { id: "effective-topos-church-thesis/realizers-are-indices", name: "Realizers are indices of computable functions", premises: ["lo:realizability-soundness"], idea: "The natural numbers object of the effective topos is $\\mathbb{N}$ with the equality realized by n itself, and the first-order arithmetic of its internal logic is Kleene realizability (Hyland 1982). A realizer of the statement that f is a total function from $\\mathbb{N}$ to $\\mathbb{N}$ is an index e of a partial computable function that sends every n to a realizer of a value, that is, to $f(n)$; so e itself witnesses that f is computable. This is the realizability of Church's thesis, which Kleene realizability validates together with the axioms of Heyting arithmetic.", complexity: 4, refs: [{ work: "Hyland1982", access: "memory" }, { work: "nLabEffectiveTopos", access: "memory" }] },
      ],
      formula: String.raw`f = \varphi_e`,
      text: "In the internal logic of the effective topos it is provable that every total function from the natural numbers to the natural numbers is computable: for every f : ℕ → ℕ there is an index e with f = φ<sub>e</sub> (Hyland 1982). Classically false statements of this kind are consistent with intuitionistic higher-order arithmetic, and the topos gives a model of constructive mathematics in which computability is built in.",
      concepts: ["effective-topos", "cc:computable-function", "ent:natural-number"],
      year: 1982, people: ["martin-hyland"] },
    { id: "lambek-lemma", name: "Lambek's lemma", kind: "theorem", types: ["formula", "nonexistence"], importance: 2, statementComplexity: 3, subarea: "18C", field: [18, 68], msc: ["18C"], msc5: "18C15",
      proofs: [
        { id: "lambek-lemma/initial-algebra-iso", name: "The initial algebra maps to F of itself", premises: [], methods: ["universal-property-argument"], idea: "$F(\\alpha)$ : F(F A) → F(A) is again an F-algebra, so initiality gives a unique algebra map h : $A \\to F(A)$. Then $\\alpha \\circ h$ is an algebra map $A \\to A$, hence the identity by initiality, and h ∘ α = F(α) ∘ F(h) = F(α ∘ h) = id; so h is inverse to $\\alpha$.", complexity: 2, fromDefinitions: true },
      ],
      formula: String.raw`\alpha : F(A) \xrightarrow{\ \sim\ } A`,
      text: "The structure map of an initial algebra (A, α) of an endofunctor F is an isomorphism, so the initial algebra is a fixed point of F; for example ℕ ≅ 1 + ℕ. In particular the power-set functor has no initial algebra.",
      concepts: ["f-algebra", "initial-object", "isomorphism"],
      year: 1968, people: ["joachim-lambek"] },
    { id: "adamek-theorem", name: "Adámek's initial algebra theorem", aliases: ["Adámek's fixed point theorem"], kind: "theorem", types: ["existence", "formula"], importance: 2, statementComplexity: 3, subarea: "18C", field: [18, 68], msc: ["18C", "18A"], msc5: "18C15",
      proofs: [
        { id: "adamek-theorem/colimit-of-the-initial-chain", name: "Colimit of the initial chain", premises: [], fromDefinitions: true, methods: ["universal-property-argument"], idea: "The unique maps $0 \\to F0$, F applied repeatedly, form the chain $0 \\to F0 \\to F^{2}0 \\to \\ldots$; let A be its colimit. Since F preserves the colimit, FA is the colimit of the shifted chain $F0 \\to F^{2}0 \\to \\ldots$, which is the same colimit, so there is a canonical isomorphism FA → A, an F-algebra. For any algebra $(B, \\beta)$ the maps $F^{n}0 \\to B$ defined by induction (the unique map from 0, then $\\beta$ after F of the previous one) form a cocone and induce an algebra map $A \\to B$; it is unique because every algebra map out of A must agree with these maps on each $F^{n}0$.", complexity: 2, refs: [{ work: "Adamek1974", access: "memory" }, { work: "nLabInitialAlgebra", access: "memory" }] },
      ],
      formula: String.raw`\mu F = \operatorname{colim}_{n} F^n(0)`,
      text: "If a category has an initial object 0 and colimits of chains indexed by the natural numbers, and an endofunctor F preserves these colimits, then the colimit of the initial chain 0 → F0 → F(F0) → … carries the structure of an initial F-algebra (Adámek 1974; earlier for functors on sets Pohlová 1973). Every polynomial functor on sets, such as X ↦ 1 + A × X, preserves these colimits, so its initial algebra exists and is the union of the finite iterates: here the lists of elements of A.",
      concepts: ["f-algebra", "initial-object", "colimit", "functor"],
      year: 1974, people: ["jiri-adamek"] },
    { id: "kleisli-adjunction", name: "Every monad comes from an adjunction", kind: "theorem", types: ["existence"], importance: 1, statementComplexity: 4, subarea: "18C", field: [18], msc: ["18C"], msc5: "18C20",
      proofs: [
        { id: "kleisli-adjunction/free-and-forgetful", name: "Free functor and forgetful functor of the Kleisli category", premises: [], idea: "Let $F_{T}$ be the identity on objects and send f to $\\eta \\circ f$, and let $G_{T}$ send X to TX and a Kleisli morphism g : X → TY to μ ∘ Tg. The bijection C<sub>T</sub>(F<sub>T</sub>X, Y) = C(X, TY) is the adjunction, and $G_{T}F_{T} = T$ with the monad structure of T; a comparison functor to any other such adjunction is defined in the same way.", complexity: 3, fromDefinitions: true },
      ],
      formula: String.raw`F_T \dashv G_T,\quad G_T F_T = T`,
      text: "For every monad T on a category C there is an adjunction between C and the Kleisli category whose monad is T; it is initial among all adjunctions inducing T, while the Eilenberg–Moore adjunction is terminal.",
      concepts: ["kleisli-category", "monad", "adjunction"],
      year: 1965, people: ["heinrich-kleisli"] },
    { id: "gabriel-popescu", name: "Gabriel–Popescu theorem", kind: "theorem", types: ["correspondence"], importance: 2, statementComplexity: 5, subarea: "18E", field: [18, 16], msc: ["18E"], msc5: "18E35",
      proofs: [
        { id: "gabriel-popescu/mitchell-s-lemma", name: "Mitchell's exactness lemma", year: 1981, yearNote: "Later short proof by Mitchell (1981); the first proof was given by Gabriel and Popescu in 1964.", premises: [], idea: "With a generator U and $R = \\operatorname{End}(U)$, the functor $\\operatorname{Hom}(U, -)$ is fully faithful into right R-modules and has the left adjoint − ⊗<sub>R</sub> U. Mitchell's lemma, proved with the generator alone, shows that this left adjoint is exact; a reflective subcategory with exact reflector is a localization.", complexity: 5, fromDefinitions: true },
      ],
      formula: String.raw`\mathcal A \simeq \mathrm{Mod}\text{-}R \,/\, \mathcal T,\quad R = \operatorname{End}(U)`,
      text: "Every Grothendieck abelian category with a generator U is equivalent to a localization of the category of right modules over R = End(U) at a hereditary torsion class: Hom(U, −) is fully faithful and has an exact left adjoint.",
      concepts: ["abelian-category", "ca:module", "exact-functor", "adjunction"],
      year: 1964, people: ["pierre-gabriel", "nicolae-popescu"] },
    { id: "tannaka-duality", name: "Tannaka duality", kind: "theorem", types: ["correspondence"], importance: 3, statementComplexity: 5, subarea: "18M", field: [18, 14, 20], msc: ["18M", "14L"], msc5: "18M25",
      proofs: [
        { id: "tannaka-duality/reconstruction-from-the-fibre-functor", name: "Reconstruction from the fibre functor", premises: ["yoneda-lemma"], methods: ["yoneda-argument"], idea: "The functor sending a k-algebra R to the tensor automorphisms of $\\omega \\otimes R$ is representable by the coend of $\\omega \\otimes \\omega^{\\vee}$, a commutative Hopf algebra, by a Yoneda argument; so it is an affine group scheme G. Every object is a comodule over this Hopf algebra, and $\\omega$ factors through an equivalence with the comodules, that is with Rep(G).", originalPaper: [{"authors":"Neantro Saavedra Rivano", "title":"Catégories tannakiennes", "journal":"Bulletin de la Société Mathématique de France", "volume":"100", "pages":"417–430", "year":1972,"url":"https://doi.org/10.24033/bsmf.1745", "accessed":"2026-11-29"},{"authors":"Neantro Saavedra Rivano", "title":"Catégories Tannakiennes", "publisher":"Springer", "place":"Berlin", "year":1972,"url":"https://doi.org/10.1007/BFb0059108", "accessed":"2026-11-29"}], complexity: 5 },
      ],
      formula: String.raw`\mathcal T \simeq \operatorname{Rep}_k(G),\quad G = \underline{\operatorname{Aut}}^\otimes(\omega)`,
      text: "For every neutral Tannakian category T over a field k with fibre functor ω, the tensor automorphisms of ω form an affine group scheme G, and ω induces an equivalence of T with the category of finite-dimensional representations of G. For compact groups it is the duality of Tannaka (1939) and Krein; it underlies motivic Galois groups and the geometric Satake equivalence. The general form is due to Saavedra Rivano and to Deligne and Milne.",
      short: "A neutral Tannakian category over k with fibre functor ω is equivalent to the finite-dimensional representations of the group scheme Aut<sup>⊗</sup>(ω).",
      concepts: ["tannakian-category", "ag:group-scheme", "equivalence-of-categories"],
      year: 1972, yearNote: "Tannaka (1939) proved the duality for compact groups; Deligne and Milne (1982) completed the treatment.", people: ["neantro-saavedra-rivano"] },
    { id: "small-object-argument", name: "Small object argument", kind: "theorem", types: ["existence"], importance: 2, statementComplexity: 4, subarea: "18N", field: [18, 55], msc: ["18N"], msc5: "18N40",
      proofs: [
        { id: "small-object-argument/transfinite-pushouts", name: "Transfinite composition of pushouts", premises: [], methods: ["st:transfinite-recursion-method"], idea: "Given f : $X \\to Y$, glue in a pushout of a coproduct of maps of I along all commutative squares from maps of I to the current map, and repeat transfinitely up to a regular cardinal larger than the sizes of the domains. Since these domains are small, every square at the end factors through an earlier stage, which gives the lift.", complexity: 4, fromDefinitions: true },
      ],
      formula: String.raw`f = p \circ i,\quad i \in \operatorname{cell}(I),\quad p \in I^{\pitchfork}`,
      text: "If the domains of a set I of maps in a cocomplete category are small, every morphism factors as a relative I-cell complex followed by a map with the right lifting property with respect to I. It produces the factorizations of cofibrantly generated model categories (Quillen 1967).",
      concepts: ["model-category", "colimit"],
      year: 1967, yearNote: "Hovey (1999) gave the general form.", people: ["daniel-quillen"] },
    { id: "quillen-equivalence-homotopy-categories", name: "Quillen adjunctions induce derived adjunctions", kind: "theorem", types: ["existence", "characterization"], importance: 2, statementComplexity: 5, subarea: "18N", field: [18], msc: ["18N"], msc5: "18N40",
      proofs: [
        { id: "quillen-equivalence-homotopy-categories/cofibrant-and-fibrant-replacement", name: "Cofibrant and fibrant replacement", premises: ["model-category-homotopy-category"], idea: "A left Quillen functor preserves weak equivalences between cofibrant objects (Ken Brown's lemma), so LF = F ∘ Q descends to the homotopy categories, and dually RG = G ∘ R. The adjunction bijection respects the homotopy relations between cofibrant and fibrant objects; the Quillen condition makes unit and counit of the derived adjunction isomorphisms.", complexity: 4 },
      ],
      formula: String.raw`\mathbf L F : \operatorname{Ho}(\mathcal M) \rightleftarrows \operatorname{Ho}(\mathcal N) : \mathbf R G`,
      text: "Every Quillen adjunction F ⊣ G between model categories induces an adjunction of total derived functors between the homotopy categories, and it is an adjoint equivalence exactly when F ⊣ G is a Quillen equivalence.",
      concepts: ["quillen-equivalence", "model-category", "adjunction"],
      year: 1967, people: ["daniel-quillen"] },
    { id: "kan-quillen-equivalence", name: "Simplicial sets and spaces are Quillen equivalent", kind: "theorem", types: ["correspondence"], importance: 2, statementComplexity: 5, foundation: true, subarea: "18N", field: [18, 55], msc: ["18N", "55U"], msc5: "18N40",
      proofs: [
        { id: "kan-quillen-equivalence/minimal-fibrations", name: "Kan fibrations and minimal fibrations", premises: ["small-object-argument"], idea: "The small object argument with the boundary inclusions and the horn inclusions gives the Kan–Quillen model structure on simplicial sets, whose fibrant objects are the Kan complexes. Quillen shows with minimal fibrations that geometric realization of a Kan fibration is a Serre fibration, and Milnor's theorem that |Sing X| → X is a weak equivalence gives the Quillen equivalence. The proof rests on simplicial homotopy theory, outside these graphs.", complexity: 5 },
      ],
      formula: String.raw`|{-}| : \mathrm{sSet} \rightleftarrows \mathrm{Top} : \operatorname{Sing}`,
      text: "Geometric realization and the singular simplicial set form a Quillen equivalence between simplicial sets with the Kan–Quillen model structure and topological spaces with the Serre model structure. Hence Kan complexes, the ∞-groupoids, model all homotopy types: the homotopy hypothesis for ∞-groupoids.",
      concepts: ["quillen-equivalence", "kan-complex", "simplicial-set", "top:topological-space"],
      year: 1967, yearNote: "Milnor (1957) and Kan (1957) compared the homotopy theories earlier.", people: ["daniel-quillen"] },
    { id: "joyal-model-structure", name: "Joyal model structure", kind: "theorem", types: ["existence"], importance: 2, statementComplexity: 5, subarea: "18N", field: [18], msc: ["18N"], msc5: "18N60",
      proofs: [
        { id: "joyal-model-structure/cisinski-s-method", name: "Cofibrantly generated by monomorphisms", premises: ["small-object-argument"], idea: "Take the monomorphisms as cofibrations and as weak equivalences the maps that become equivalences after applying the homotopy category functor to mapping objects into quasi-categories. The small object argument produces the factorizations, and Joyal's combinatorics of inner and special outer horns shows that the fibrant objects are exactly the quasi-categories.", complexity: 5 },
      ],
      formula: String.raw`\mathrm{sSet}_{\mathrm{Joyal}}:\ \text{cofibrations} = \text{monos},\ \text{fibrant objects} = \text{quasi-categories}`,
      text: "There is a model structure on simplicial sets whose cofibrations are the monomorphisms and whose fibrant objects are the quasi-categories; its homotopy theory is the homotopy theory of (∞, 1)-categories, Quillen equivalent to simplicial categories (Bergner) and complete Segal spaces (Joyal–Tierney).",
      concepts: ["quasi-category", "model-category", "simplicial-set"],
      year: 2008, people: ["andre-joyal"] },
    // ------------------------------------------------------------ added 9 November 2026 (B119): Wikipedia "List of theorems"
    { id: "bruguieres-modularity", name: "Bruguières modularity theorem", kind: "theorem", types: ["characterization", "uniqueness"], importance: 1, statementComplexity: 5, foundation: true, subarea: "18M", field: [18], msc: ["18M"], msc5: "18M15",
      proofs: [
        { id: "bruguieres-modularity/modularization", name: "Modularization by the transparent subcategory", premises: [], theories: ["tannakian-formalism"], foundation: true, year: 2000, people: ["alain-bruguieres", "michael-muger"],
          idea: "The transparent objects form a symmetric fusion subcategory; when it is Tannakian with trivial twists, it is the representation category of a finite group by Deligne's theorem, and de-equivariantisation by this group gives a modular category. Tensor categories outside these graphs.", originalPaper: [{ authors: "Alain Bruguières", title: "Catégories prémodulaires, modularisations et invariants des variétés de dimension 3", journal: "Mathematische Annalen", volume: "316", pages: "215–236", year: 2000, url: "https://doi.org/10.1007/s002080050011", accessed: "2026-11-22" }], complexity: 5 },
      ],
      text: "A premodular (ribbon fusion) category over ℂ is modularizable, that is admits a dominant ribbon functor to a modular category, if and only if all its transparent simple objects have twist 1 and positive dimension; the modularization is then essentially unique (Bruguières 2000, Müger).",
      concepts: ["monoidal-category", "symmetric-monoidal"],
      year: 2000, people: ["alain-bruguieres", "michael-muger"], tags: { wiki: true } },
  ],
};
