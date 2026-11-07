// 4 November 2026: all nodes with first class 18G moved to ../../homological-algebra/ ("ha:"); the folder now covers 18 without 18G.
// Data model: theorems of category theory (MSC 2020 18) and the premises of one usual textbook proof of each: general
// theory, limits and adjunctions (18A), topoi (18B), monads (18C), abelian categories (18E), sheaves and Grothendieck
// topologies (18F), homological algebra (18G), monoidal categories (18M) and higher categories (18N).
//
// Model (see reports/2026-11-03 Satzgraphen aller Gebiete/auftrag.md): id, name, kind, area, field, msc, msc5,
// formula (without quantifiers), text, proofs, concepts, year, who. `area` is the five-character MSC class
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

  // areas: the three-character classes, as in the concept graph of the folder (same sectors and colours)
  areas: {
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

  kinds: { axiom: "Axiom", theorem: "Theorem", lemma: "Lemma", corollary: "Corollary", conjecture: "Conjecture" },

  theorems: [
    // ------------------------------------------------------------ 18A05 Yoneda, representability, equivalences
    { id: "yoneda-lemma", name: "Yoneda lemma", kind: "lemma", importance: 4, area: "18A", field: [18], msc: ["18A"], msc5: "18A05",
      proofs: [
        { id: "yoneda-lemma/standard", name: "Standard proof", premises: [], idea: "A natural transformation is determined by the image u of id<sub>X</sub>, since naturality forces the component at Y to send f to F(f)(u); conversely every u defines a natural transformation in this way.", fromDefinitions: true, year: 1954, who: "Yoneda" },
      ],
      formula: String.raw`\operatorname{Nat}\big(\operatorname{Hom}(-, X), F\big) \cong F(X)`,
      text: "For a locally small category C, an object X and a presheaf F on C, natural transformations from Hom(−, X) to F correspond bijectively to elements of F(X), by evaluating at the identity of X. The bijection is natural in X and F.",
      concepts: ["natural-transformation", "hom-functor", "presheaf"],
      year: 1954, who: "Yoneda" },
    { id: "yoneda-embedding-fully-faithful", name: "Yoneda embedding is fully faithful", kind: "corollary", importance: 2, area: "18A", field: [18], msc: ["18A"], msc5: "18A05",
      proofs: [
        { id: "yoneda-embedding-fully-faithful/yoneda-lemma", name: "Yoneda lemma for a representable presheaf", premises: ["yoneda-lemma"], idea: "Apply the Yoneda lemma to the representable presheaf F = Hom(−, Y): natural transformations Hom(−, X) → Hom(−, Y) correspond to elements of Hom(X, Y)." },
      ],
      formula: String.raw`\operatorname{Hom}_{\mathcal C}(X, Y) \cong \operatorname{Nat}\big(h_X, h_Y\big)`,
      text: "For every locally small category C the Yoneda embedding X ↦ Hom(−, X) from C into the category of presheaves on C is fully faithful. Two objects are isomorphic if and only if the functors they represent are isomorphic.",
      concepts: ["yoneda-embedding", "fully-faithful", "functor-category", "representable-functor"] },
    { id: "representing-object-unique", name: "Representing objects are unique", kind: "corollary", importance: 1, area: "18A", field: [18], msc: ["18A"], msc5: "18A05",
      proofs: [
        { id: "representing-object-unique/yoneda-embedding", name: "Yoneda embedding", premises: ["yoneda-embedding-fully-faithful"], methods: ["yoneda-argument"], idea: "An isomorphism Hom(−, X) ≅ F ≅ Hom(−, X′) of presheaves comes, because the Yoneda embedding is fully faithful, from exactly one isomorphism X → X′; under the Yoneda lemma it carries u′ to u." },
        { id: "representing-object-unique/category-of-elements", name: "Category of elements", premises: ["terminal-object-unique"], methods: ["universal-property-argument"], idea: "A representation of F is the same as a terminal object of the category of elements of F; two terminal objects are uniquely isomorphic (Riehl 2.4)." },
      ],
      formula: String.raw`F \cong \operatorname{Hom}(-, X) \cong \operatorname{Hom}(-, X') \;\Rightarrow\; X \cong X'`,
      text: "If a presheaf F is represented by X with universal element u and by X′ with universal element u′, then there is exactly one isomorphism X → X′ that carries u′ to u. Every object defined by a universal property is unique up to unique isomorphism.",
      concepts: ["representable-functor", "isomorphism", "presheaf"] },
    { id: "equivalence-criterion", name: "Equivalence criterion", kind: "theorem", importance: 2, area: "18A", field: [18], msc: ["18A"], msc5: "18A05",
      proofs: [
        { id: "equivalence-criterion/choice-of-objects-up", name: "Choice of objects up to isomorphism", premises: ["st:axiom-of-choice"], idea: "Choose for every object Y of D an object G(Y) and an isomorphism F(G(Y)) ≅ Y (axiom of choice); define G on morphisms through the bijection on Hom-sets given by full faithfulness; the chosen isomorphisms form the natural isomorphisms FG ≅ id and GF ≅ id." },
      ],
      text: "A functor F: C → D is an equivalence of categories if and only if it is fully faithful and essentially surjective, that is, every object of D is isomorphic to an object F(X).",
      concepts: ["equivalence-of-categories", "fully-faithful", "functor"] },

    // ------------------------------------------------------------ 18A30, 18A35 Limits
    { id: "terminal-object-unique", name: "Uniqueness of terminal objects", kind: "lemma", importance: 1, area: "18A", field: [18], msc: ["18A"], msc5: "18A30",
      proofs: [
        { id: "terminal-object-unique/standard", name: "Standard proof", premises: [], idea: "If T and T′ are terminal, there are unique morphisms T → T′ and T′ → T; both composites equal the identity, the only endomorphism of a terminal object.", fromDefinitions: true },
      ],
      foundation: true,
      text: "Any two terminal objects of a category are isomorphic by exactly one isomorphism. Dually for initial objects; since a limit is a terminal cone, limits are unique up to unique isomorphism.",
      concepts: ["terminal-object", "isomorphism"] },
    { id: "limits-in-set", name: "Limits and colimits in Set", kind: "theorem", importance: 1, area: "18A", field: [18], msc: ["18A"], msc5: "18A30",
      proofs: [
        { id: "limits-in-set/standard", name: "Standard proof", premises: ["st:equivalence-classes-partition"], idea: "Check the universal property directly: a cone from a one-point set is exactly a compatible family, and a cone from any set X is a map from X into these families. Dually, a cocone to a set Y is a map from the disjoint union that is constant on the classes of the generated equivalence relation; these classes partition the disjoint union and form the colimit." },
      ],
      foundation: true,
      formula: String.raw`\lim D = \Big\{ (x_j) \in \prod_j D(j) \;:\; D(f)(x_j) = x_k \Big\}`,
      text: "The category of sets has all small limits and colimits. The limit of a diagram D is the set of compatible families in the product of the sets D(j); the colimit is the quotient of the disjoint union by the equivalence relation generated by the maps of the diagram.",
      concepts: ["category-of-sets", "limit", "colimit", "diagram"] },
    { id: "hom-preserves-limits", name: "Representable functors preserve limits", kind: "lemma", importance: 2, area: "18A", field: [18], msc: ["18A"], msc5: "18A30",
      proofs: [
        { id: "hom-preserves-limits/cones-from-a", name: "Cones from A", premises: ["limits-in-set"], idea: "By the definition of a limit, morphisms A → lim D correspond to cones from A to D; by the description of limits in Set, these cones form the limit of the sets Hom(A, D(j))." },
      ],
      formula: String.raw`\operatorname{Hom}(A, \lim D) \cong \lim \operatorname{Hom}(A, D)`,
      text: "For every object A of a locally small category, the functor Hom(A, −) sends limits to limits in the category of sets.",
      concepts: ["hom-functor", "limit", "category-of-sets"] },
    { id: "limit-adjoint-to-diagonal", name: "Limit functor is right adjoint to the diagonal", kind: "lemma", importance: 1, area: "18A", field: [18], msc: ["18A"], msc5: "18A30",
      proofs: [
        { id: "limit-adjoint-to-diagonal/standard", name: "Standard proof", premises: [], idea: "A natural transformation from the constant diagram ΔA to D is a cone from A to D; the universal property of lim D says that these cones correspond to morphisms A → lim D, naturally in A and D.", fromDefinitions: true },
      ],
      formula: String.raw`\Delta \dashv \lim : \mathcal D^{J} \to \mathcal D`,
      text: "If a category D has all limits of shape J, then taking the limit is a functor from the functor category D<sup>J</sup> to D, and it is right adjoint to the diagonal functor that sends an object to the constant diagram. Dually, the colimit is left adjoint to the diagonal.",
      concepts: ["limit", "adjunction", "functor-category"] },
    { id: "limits-commute-with-limits", name: "Limits commute with limits", kind: "theorem", importance: 1, area: "18A", field: [18], msc: ["18A"], msc5: "18A30",
      proofs: [
        { id: "limits-commute-with-limits/limit-functors-as-right", name: "Limit functors as right adjoints", premises: ["limit-adjoint-to-diagonal", "adjoints-preserve-limits", "limits-in-functor-categories-pointwise"], methods: ["adjunction-argument"], idea: "Limits in D<sup>I</sup> are computed pointwise; the functor lim<sub>J</sub>, being right adjoint to the diagonal, preserves the limit over I." },
        { id: "limits-commute-with-limits/comparison-of-cones", name: "Comparison of cones", premises: ["terminal-object-unique"], methods: ["universal-property-argument"], idea: "A cone over I × J is the same as a cone over I of limit cones over J; hence lim<sub>I</sub> lim<sub>J</sub> F has the universal property of the limit over I × J, and limits with the same universal property are uniquely isomorphic." },
      ],
      formula: String.raw`\lim_{I} \lim_{J} F \cong \lim_{I \times J} F \cong \lim_{J} \lim_{I} F`,
      text: "For a functor F: I × J → D into a category with limits of shape I and J, the iterated limits in both orders exist and are isomorphic to the limit over I × J. Dually, colimits commute with colimits.",
      concepts: ["limit", "functor-category"] },
    { id: "filtered-colimits-commute-finite-limits", name: "Filtered colimits commute with finite limits in Set", kind: "theorem", importance: 2, area: "18A", field: [18], msc: ["18A"], msc5: "18A30",
      proofs: [
        { id: "filtered-colimits-commute-finite-limits/explicit-computation-in-set", name: "Explicit computation in Set", premises: ["limits-in-set"], idea: "Use the explicit descriptions of limits and colimits in Set: in a filtered colimit finitely many elements and finitely many equations already appear at one stage, so a compatible family of classes lifts to one stage (Mac Lane IX.2)." },
      ],
      formula: String.raw`\operatorname*{colim}_{I} \lim_{J} F \cong \lim_{J} \operatorname*{colim}_{I} F`,
      text: "For a filtered small category I, a finite category J and a functor F: I × J → Set, the canonical map from the colimit over I of the limits over J to the limit over J of the colimits over I is a bijection.",
      concepts: ["colimit", "limit", "category-of-sets"] },
    { id: "split-coequalizers-absolute", name: "Split coequalizers are absolute", kind: "lemma", importance: 1, area: "18A", field: [18], msc: ["18A"], msc5: "18A30",
      proofs: [
        { id: "split-coequalizers-absolute/standard", name: "Standard proof", premises: [], idea: "For h with h f = h g the morphism h s is the unique factorisation through e, because h s e = h g t = h f t = h; the defining equations are preserved by every functor.", fromDefinitions: true },
      ],
      formula: String.raw`e f = e g,\quad e s = \mathrm{id},\quad f t = \mathrm{id},\quad g t = s e`,
      text: "If two parallel morphisms f, g: A → B and a morphism e: B → C admit sections s of e and t of f with g t = s e, then e is a coequalizer of f and g, and it remains a coequalizer after applying any functor.",
      concepts: ["colimit", "functor"] },
    { id: "freyd-initial-object-lemma", name: "Initial object lemma", kind: "lemma", importance: 1, area: "18A", field: [18], msc: ["18A"], msc5: "18A30",
      proofs: [
        { id: "freyd-initial-object-lemma/standard", name: "Standard proof", premises: [], idea: "Take the product P of the members of S and the joint equalizer of all endomorphisms of P; it is weakly initial and admits at most one morphism to each object.", fromDefinitions: true },
      ],
      text: "A complete and locally small category has an initial object if and only if it has a weakly initial set of objects, that is, a set S such that every object receives a morphism from some member of S.",
      concepts: ["terminal-object", "limit", "product", "equalizer"],
      year: 1964, who: "Freyd" },
    { id: "limits-from-products-equalizers", name: "Limits from products and equalizers", kind: "theorem", importance: 2, area: "18A", field: [18], msc: ["18A"], msc5: "18A35",
      proofs: [
        { id: "limits-from-products-equalizers/standard", name: "Standard proof", premises: [], idea: "A morphism into the product of the D(j) is a family of morphisms; it equalizes the two maps into the product over all arrows of the diagram exactly when the family is a cone.", fromDefinitions: true },
      ],
      foundation: true,
      formula: String.raw`\lim D \to \prod_{j} D(j) \rightrightarrows \prod_{f: j \to k} D(k)`,
      text: "A category with all small products and all equalizers has all small limits; one with finite products and equalizers (or pullbacks and a terminal object) has all finite limits. The limit of D is the equalizer of two morphisms between products.",
      concepts: ["limit", "product", "equalizer", "pullback", "terminal-object"] },

    // ------------------------------------------------------------ 18A25 Functor categories
    { id: "limits-in-functor-categories-pointwise", name: "Limits in functor categories are pointwise", kind: "theorem", importance: 1, area: "18A", field: [18], msc: ["18A"], msc5: "18A25",
      proofs: [
        { id: "limits-in-functor-categories-pointwise/standard", name: "Standard proof", premises: [], idea: "Form the limit at each object c; the universal property defines the functor on morphisms and shows that the resulting cone is a limit.", fromDefinitions: true },
      ],
      foundation: true,
      formula: String.raw`(\lim D)(c) = \lim D(-)(c)`,
      text: "If a category D has all limits (or colimits) of shape J, then so has every functor category D<sup>C</sup>, and they are computed objectwise in D.",
      concepts: ["functor-category", "limit", "colimit"] },
    { id: "colimits-of-representables", name: "Density theorem", kind: "theorem", importance: 2, area: "18A", field: [18], msc: ["18A"], msc5: "18A25",
      proofs: [
        { id: "colimits-of-representables/category-of-elements", name: "Category of elements", premises: ["yoneda-lemma"], idea: "By the Yoneda lemma an element x of F(c) is a morphism from Hom(−, c) to F; these morphisms form a cocone, and the colimit is checked objectwise in Set." },
      ],
      formula: String.raw`F \cong \operatorname*{colim}_{(c, x) \in \int F} \operatorname{Hom}(-, c)`,
      text: "Every presheaf F on a small category is canonically a colimit of representable presheaves, indexed by its category of elements.",
      concepts: ["presheaf", "representable-functor", "colimit"] },
    { id: "free-cocompletion", name: "Presheaves form the free cocompletion", kind: "theorem", importance: 2, area: "18A", field: [18], msc: ["18A"], msc5: "18A25",
      proofs: [
        { id: "free-cocompletion/left-kan-extension-along", name: "Left Kan extension along the Yoneda embedding", premises: ["colimits-of-representables", "left-adjoints-preserve-colimits"], idea: "Define the extension by the colimit formula over the category of elements; it is left adjoint to E ↦ Hom(F(−), E), hence preserves colimits, and it is unique because every presheaf is a colimit of representables." },
      ],
      text: "For a small category C and a cocomplete category E, every functor from C to E extends along the Yoneda embedding to a colimit-preserving functor from presheaves on C to E, unique up to isomorphism. It is left adjoint to the functor E ↦ Hom(F(−), E).",
      concepts: ["presheaf", "yoneda-embedding", "colimit", "adjunction"] },

    // ------------------------------------------------------------ 18A40 Adjunctions
    { id: "adjunction-unit-counit", name: "Unit–counit characterisation of adjunctions", kind: "theorem", importance: 2, area: "18A", field: [18], msc: ["18A"], msc5: "18A40",
      proofs: [
        { id: "adjunction-unit-counit/yoneda-lemma-applied", name: "Yoneda lemma applied to the hom-bijection", premises: ["yoneda-lemma"], idea: "The unit is the image of the identities under the bijection Hom(FA, FA) ≅ Hom(A, GFA); by the Yoneda lemma the natural bijection is determined by η and ε, and naturality translates into the triangle identities." },
      ],
      formula: String.raw`\varepsilon F \circ F\eta = \mathrm{id}_F,\quad G\varepsilon \circ \eta G = \mathrm{id}_G`,
      text: "An adjunction between F: C → D and G: D → C is the same as a pair of natural transformations, the unit η: id → GF and the counit ε: FG → id, satisfying the two triangle identities.",
      concepts: ["adjunction", "natural-transformation"],
      year: 1958, who: "Kan" },
    { id: "adjoint-unique", name: "Uniqueness of adjoints", kind: "corollary", importance: 1, area: "18A", field: [18], msc: ["18A"], msc5: "18A40",
      proofs: [
        { id: "adjoint-unique/yoneda-embedding", name: "Yoneda embedding", premises: ["yoneda-embedding-fully-faithful"], methods: ["yoneda-argument"], idea: "Hom(−, GA) ≅ Hom(F−, A) ≅ Hom(−, G′A) naturally in A; since the Yoneda embedding is fully faithful, this comes from a natural isomorphism G ≅ G′." },
        { id: "adjoint-unique/units-and-counits", name: "Units and counits", premises: ["adjunction-unit-counit"], idea: "The composites G → G′FG → G′ and G′ → GFG′ → G, built from the units and counits of the two adjunctions, are inverse to each other by the triangle identities." },
      ],
      formula: String.raw`F \dashv G,\ F \dashv G' \;\Rightarrow\; G \cong G'`,
      text: "Two right adjoints of the same functor F are naturally isomorphic, and dually for left adjoints.",
      concepts: ["adjunction", "natural-isomorphism"] },
    { id: "adjunction-via-universal-arrows", name: "Adjoints from universal arrows", kind: "theorem", importance: 2, area: "18A", field: [18], msc: ["18A"], msc5: "18A40",
      proofs: [
        { id: "adjunction-via-universal-arrows/universal-elements", name: "Universal elements", premises: ["yoneda-lemma"], methods: ["universal-property-argument"], idea: "By the Yoneda lemma a representation of Hom(A, G(−)) is a universal element η<sub>A</sub>: A → GFA; the universal property defines F on morphisms and makes the bijections natural." },
      ],
      text: "A functor G: D → C has a left adjoint if and only if for every object A of C the functor Hom(A, G(−)) is representable, that is, there is a universal arrow from A to G. The left adjoint sends A to the representing object.",
      concepts: ["adjunction", "representable-functor"] },
    { id: "adjoints-preserve-limits", name: "Right adjoints preserve limits", kind: "theorem", importance: 3, area: "18A", field: [18], msc: ["18A"], msc5: "18A40",
      proofs: [
        { id: "adjoints-preserve-limits/transposing-cones", name: "Transposing cones", premises: ["adjunction-unit-counit"], idea: "Apply G to a limit cone of D. A cone from A to GD transposes under the natural hom-bijection of the adjunction to a cone from FA to D, which factors uniquely through lim D; transposing the factorisation back gives the unique factorisation through G(lim D)." },
        { id: "adjoints-preserve-limits/representable-functors", name: "Representable functors and the Yoneda embedding", premises: ["hom-preserves-limits", "yoneda-embedding-fully-faithful"], methods: ["yoneda-argument"], idea: "Hom(A, G lim D) ≅ Hom(FA, lim D) ≅ lim Hom(FA, D) ≅ lim Hom(A, GD) ≅ Hom(A, lim GD) naturally in A; since the Yoneda embedding is fully faithful, this comes from an isomorphism G(lim D) ≅ lim GD." },
        { id: "adjoints-preserve-limits/uniqueness-of-adjoints", name: "Uniqueness of adjoints", premises: ["limit-adjoint-to-diagonal", "adjoint-unique"], idea: "If both categories have all limits of shape J, then G ∘ lim and lim ∘ G<sup>J</sup> are both right adjoint to the composite of F and the diagonal, which equals F<sup>J</sup> ∘ Δ; two right adjoints of one functor are isomorphic. This covers only the case where all limits of shape J exist." },
      ],
      formula: String.raw`G(\lim D) \cong \lim G D`,
      text: "Every functor that has a left adjoint preserves all limits that exist in its domain.",
      concepts: ["adjunction", "limit"] },
    { id: "left-adjoints-preserve-colimits", name: "Left adjoints preserve colimits", kind: "corollary", importance: 2, area: "18A", field: [18], msc: ["18A"], msc5: "18A40",
      proofs: [
        { id: "left-adjoints-preserve-colimits/duality", name: "Duality", premises: ["adjoints-preserve-limits"], methods: ["duality-principle"], idea: "Apply the theorem for right adjoints to the opposite categories, where F becomes a right adjoint and colimits become limits." },
      ],
      formula: String.raw`F(\operatorname*{colim} D) \cong \operatorname*{colim} F D`,
      text: "Every functor that has a right adjoint preserves all colimits that exist in its domain. For instance the product with a fixed object in a cartesian closed category preserves colimits.",
      concepts: ["adjunction", "colimit", "opposite-category"] },
    { id: "freyd-adjoint-functor-theorem", name: "Freyd's adjoint functor theorem", kind: "theorem", importance: 3, area: "18A", field: [18], msc: ["18A"], msc5: "18A40",
      proofs: [
        { id: "freyd-adjoint-functor-theorem/initial-objects-of-comma", name: "Initial objects of comma categories", premises: ["freyd-initial-object-lemma", "adjunction-via-universal-arrows"], idea: "Since G preserves limits, the comma category of arrows A → GX is complete; the solution set is weakly initial, so the comma category has an initial object, which is a universal arrow from A to G.", year: 1964, who: "Freyd" },
      ],
      text: "Let D be complete and locally small. A functor G: D → C has a left adjoint if and only if G preserves all small limits and satisfies the solution set condition: for every object A of C there is a set of arrows A → GX through which every arrow A → GY factors.",
      concepts: ["adjunction", "limit"],
      year: 1964, who: "Freyd" },

    // ------------------------------------------------------------ 18C Monads
    { id: "adjunction-gives-monad", name: "Every adjunction defines a monad", kind: "theorem", importance: 2, area: "18C", field: [18], msc: ["18C"], msc5: "18C15",
      proofs: [
        { id: "adjunction-gives-monad/triangle-identities", name: "Triangle identities", premises: ["adjunction-unit-counit"], idea: "The associativity and unit laws of the monad follow from naturality of ε and from the two triangle identities." },
      ],
      formula: String.raw`T = GF,\quad \eta,\quad \mu = G \varepsilon F`,
      text: "For an adjunction F ⊣ G with unit η and counit ε, the functor GF with unit η and multiplication GεF is a monad.",
      concepts: ["monad", "adjunction"],
      year: 1961, who: "Huber" },
    { id: "eilenberg-moore-adjunction", name: "Eilenberg–Moore adjunction", kind: "theorem", importance: 2, area: "18C", field: [18], msc: ["18C"], msc5: "18C20",
      proofs: [
        { id: "eilenberg-moore-adjunction/standard", name: "Standard proof", premises: [], idea: "A morphism of algebras from (TA, μ<sub>A</sub>) to (B, b) corresponds to a morphism A → B by composing with η<sub>A</sub> and conversely by applying T and b; the monad laws make this a bijection.", fromDefinitions: true },
      ],
      formula: String.raw`F^{T} \dashv U^{T},\quad U^{T} F^{T} = T`,
      text: "For every monad T on C the forgetful functor from the category of T-algebras to C has a left adjoint sending A to the free algebra TA; the monad of this adjunction is T. Every monad therefore arises from an adjunction.",
      concepts: ["monad", "monad-algebra", "adjunction"],
      year: 1965, who: "Eilenberg and Moore" },
    { id: "comparison-functor", name: "Comparison functor", kind: "theorem", importance: 1, area: "18C", field: [18], msc: ["18C"], msc5: "18C20",
      proofs: [
        { id: "comparison-functor/algebra-structure", name: "Algebra structure from the counit", premises: ["adjunction-gives-monad", "eilenberg-moore-adjunction"], idea: "The object GX carries the algebra structure Gε<sub>X</sub>; the algebra laws follow from the triangle identities, and uniqueness from the conditions on K." },
      ],
      formula: String.raw`K : \mathcal D \to \mathcal C^{T},\quad K(X) = (GX, G\varepsilon_X)`,
      text: "For an adjunction F ⊣ G: D → C with monad T = GF there is a unique functor K from D to the category of T-algebras with U<sup>T</sup>K = G and KF = F<sup>T</sup>. The Eilenberg–Moore adjunction is terminal among the adjunctions that induce T.",
      concepts: ["monad", "monad-algebra", "adjunction"] },
    { id: "monadic-creates-limits", name: "Forgetful functors of algebras create limits", kind: "theorem", importance: 1, area: "18C", field: [18], msc: ["18C"], msc5: "18C20",
      proofs: [
        { id: "monadic-creates-limits/standard", name: "Standard proof", premises: [], idea: "The structure maps of the algebras form a cone from T(lim) to the diagram; its factorisation through the limit is the required structure map, and the algebra laws follow from uniqueness of factorisations.", fromDefinitions: true },
      ],
      text: "For every monad T on C the forgetful functor from T-algebras to C creates all limits that exist in C: the limit of the underlying objects carries a unique algebra structure making it the limit of the algebras.",
      concepts: ["monad-algebra", "limit"] },
    { id: "beck-monadicity", name: "Beck's monadicity theorem", kind: "theorem", importance: 2, area: "18C", field: [18], msc: ["18C"], msc5: "18C15",
      proofs: [
        { id: "beck-monadicity/split-coequalizers-of-free", name: "Split coequalizers of free algebras", premises: ["comparison-functor", "split-coequalizers-absolute"], idea: "Every algebra is the coequalizer of a pair of free algebras that is split after applying G; the hypotheses give a left adjoint of the comparison functor by such coequalizers, and unit and counit are isomorphisms because split coequalizers are preserved by every functor.", year: 1967, who: "Beck" },
      ],
      text: "A functor G: D → C with a left adjoint is monadic, that is, its comparison functor into the T-algebras is an equivalence, if and only if G reflects isomorphisms and D has, and G preserves, coequalizers of pairs whose image under G has a split coequalizer.",
      concepts: ["monad", "monad-algebra", "adjunction", "equivalence-of-categories"],
      year: 1967, who: "Beck" },
    { id: "groups-monadic", name: "Groups are monadic over sets", kind: "corollary", importance: 1, area: "18C", field: [18, 20], msc: ["18C", "20A"], msc5: "18C20",
      proofs: [
        { id: "groups-monadic/beck-s-monadicity-theorem", name: "Beck's monadicity theorem", premises: ["beck-monadicity"], idea: "The forgetful functor has the free group as left adjoint, reflects isomorphisms (a bijective homomorphism is an isomorphism), and creates coequalizers of pairs that are split in Set." },
        { id: "groups-monadic/direct-identification", name: "Direct identification of the algebras", premises: [], idea: "An algebra of the free group monad is a set X with a map from the words in X to X compatible with substitution of words; the values on the words xy, x<sup>−1</sup> and the empty word define a group structure, and conversely every group evaluates words. Morphisms of algebras are exactly homomorphisms." },
      ],
      text: "The forgetful functor from the category of groups to the category of sets is monadic: groups are the algebras of the free group monad. The same holds for every variety of universal algebras.",
      concepts: ["category-of-groups", "category-of-sets", "monad-algebra", "gt:group"] },

    // ------------------------------------------------------------ 18B25, 18F Presheaves, sheaves and topoi
    { id: "presheaf-category-complete-cocomplete", name: "Presheaf categories are complete and cocomplete", kind: "corollary", importance: 1, area: "18F", field: [18], msc: ["18F"], msc5: "18F20",
      proofs: [
        { id: "presheaf-category-complete-cocomplete/pointwise-limits-and-colimits", name: "Pointwise limits and colimits", premises: ["limits-in-functor-categories-pointwise", "limits-in-set"], idea: "Set is complete and cocomplete, and limits and colimits in a functor category are computed pointwise." },
      ],
      text: "For every small category C the category of presheaves on C has all small limits and colimits, computed objectwise in the category of sets.",
      concepts: ["presheaf", "limit", "colimit"] },
    { id: "plus-construction-lemma", name: "Plus construction", kind: "lemma", importance: 1, area: "18F", field: [18], msc: ["18F"], msc5: "18F10",
      proofs: [
        { id: "plus-construction-lemma/standard", name: "Standard proof", premises: ["limits-in-set"], idea: "The covering sieves of U are directed by intersection, so by the description of colimits in Set every section of F<sup>+</sup> is represented by a compatible family on one covering sieve, and two families define the same section exactly when they agree on a common refinement. Hence two sections of F<sup>+</sup> that agree locally already agree on a common refinement of covering sieves; gluing for separated F follows by choosing representatives on a covering sieve and using the transitivity axiom of the Grothendieck topology." },
      ],
      formula: String.raw`F^{+}(U) = \operatorname*{colim}_{R \in J(U)} \operatorname{Hom}(R, F)`,
      text: "For a presheaf F on a site, the presheaf F<sup>+</sup> of compatible families over covering sieves, modulo refinement, is separated; if F is separated, then F<sup>+</sup> is a sheaf. Every morphism from F to a sheaf factors uniquely through F → F<sup>+</sup>.",
      concepts: ["presheaf", "sheaf-on-site", "sieve", "grothendieck-topology"] },
    { id: "sheafification", name: "Sheafification", kind: "theorem", importance: 2, area: "18F", field: [18], msc: ["18F"], msc5: "18F20",
      proofs: [
        { id: "sheafification/plus-construction-applied", name: "Plus construction applied twice", premises: ["plus-construction-lemma", "filtered-colimits-commute-finite-limits"], idea: "Applying the plus construction twice gives a sheaf with the universal property of a left adjoint; F<sup>+</sup> is a filtered colimit of finite limits of F, and in Set filtered colimits commute with finite limits.", who: "Grothendieck" },
        { id: "sheafification/lawvere-tierney-topology", name: "Lawvere–Tierney topology on the presheaf topos", premises: ["presheaf-topos"], idea: "A Grothendieck topology is the same as a Lawvere–Tierney topology j on the presheaf topos; the associated sheaf of F is the closure of the image of F in the j-sheaf Ω<sub>j</sub><sup>F</sup>, and this construction preserves finite limits (Mac Lane and Moerdijk V.3).", who: "Lawvere, Tierney and Johnstone" },
      ],
      formula: String.raw`a = (-)^{++} \dashv i,\quad a \text{ preserves finite limits}`,
      text: "For every site the inclusion of sheaves into presheaves has a left adjoint, the sheafification a(F) = F<sup>++</sup>, and sheafification preserves finite limits. On a topological space the sheaf of germs of continuous sections gives the same result.",
      concepts: ["sheaf-on-site", "sheaf", "presheaf", "adjunction"] },
    { id: "sheaves-complete-cocomplete", name: "Sheaf categories are complete and cocomplete", kind: "corollary", importance: 1, area: "18F", field: [18], msc: ["18F"], msc5: "18F20",
      proofs: [
        { id: "sheaves-complete-cocomplete/limits-in-presheaves-colimits", name: "Limits in presheaves, colimits by sheafification", premises: ["sheafification", "presheaf-category-complete-cocomplete", "limits-commute-with-limits"], methods: ["adjunction-argument"], idea: "A limit of sheaves in presheaves satisfies the sheaf condition, since limits commute with limits; colimits are preserved by the left adjoint sheafification." },
      ],
      text: "The category of sheaves on a site has all small limits, computed as in presheaves, and all small colimits, obtained by sheafifying the colimit of presheaves.",
      concepts: ["sheaf-on-site", "limit", "colimit"] },
    { id: "presheaf-topos", name: "Presheaf categories are topoi", kind: "theorem", importance: 2, area: "18B", field: [18], msc: ["18B"], msc5: "18B25",
      proofs: [
        { id: "presheaf-topos/formulas-forced-by-the-yoneda", name: "Formulas forced by the Yoneda lemma", premises: ["presheaf-category-complete-cocomplete", "yoneda-lemma"], methods: ["yoneda-argument"], idea: "The Yoneda lemma forces these formulas: G<sup>F</sup>(c) must be Hom(yc, G<sup>F</sup>) ≅ Hom(yc × F, G), and a subobject of yc is a sieve on c; one then checks the universal properties." },
      ],
      formula: String.raw`G^{F}(c) = \operatorname{Hom}\big(y c \times F, G\big),\quad \Omega(c) = \{\text{sieves on } c\}`,
      text: "For every small category C the category of presheaves on C is a topos. Exponentials and the subobject classifier are given by the formulas shown, where y is the Yoneda embedding.",
      concepts: ["topos", "presheaf", "subobject-classifier", "cartesian-closed", "sieve"] },
    { id: "sheaves-form-topos", name: "Grothendieck topoi are elementary topoi", kind: "theorem", importance: 2, area: "18F", field: [18], msc: ["18F", "18B"], msc5: "18F10",
      proofs: [
        { id: "sheaves-form-topos/sheaf-of-closed-sieves", name: "Sheaf of closed sieves", premises: ["sheaves-complete-cocomplete", "presheaf-topos"], idea: "Finite limits are computed in presheaves; the presheaf exponential G<sup>F</sup> of sheaves is a sheaf, and the presheaf of sieves that are closed for the topology is a sheaf classifying subsheaves." },
      ],
      text: "The category of sheaves on a site is a topos. Its subobject classifier is the sheaf of closed sieves, and exponentials are computed as for presheaves.",
      concepts: ["grothendieck-topos", "topos", "sheaf-on-site", "subobject-classifier"],
      year: 1970, who: "Lawvere and Tierney" },
    { id: "giraud-theorem", name: "Giraud's theorem", kind: "theorem", importance: 2, area: "18F", field: [18], msc: ["18F", "18B"], msc5: "18F10",
      proofs: [
        { id: "giraud-theorem/canonical-topology", name: "Canonical topology on a generating subcategory", premises: ["sheaves-complete-cocomplete", "free-cocompletion"], idea: "Sheaf categories satisfy these conditions because limits and colimits are computed as above. Conversely, take a small generating full subcategory with the canonical topology; the functor E ↦ Hom(−, E) into its sheaves has a left adjoint given by the free cocompletion, and Giraud's conditions make both unit and counit isomorphisms.", who: "Giraud" },
      ],
      text: "A locally small category is equivalent to the category of sheaves on a small site if and only if it has finite limits and small coproducts that are disjoint and stable under pullback, every equivalence relation is effective with stable quotient, and it has a small set of generators.",
      concepts: ["grothendieck-topos", "equivalence-of-categories", "site"],
      year: 1964, who: "Giraud" },
    { id: "topos-has-finite-colimits", name: "Topoi have finite colimits", kind: "theorem", importance: 1, area: "18B", field: [18], msc: ["18B"], msc5: "18B25",
      proofs: [
        { id: "topos-has-finite-colimits/monadicity-of-the-power-object", name: "Monadicity of the power object", premises: ["beck-monadicity", "monadic-creates-limits"], idea: "The power object functor P: E<sup>op</sup> → E is monadic by Beck's theorem; since E has finite limits and monadic functors create limits, E<sup>op</sup> has finite limits, that is, E has finite colimits.", year: 1974, who: "Paré" },
        { id: "topos-has-finite-colimits/direct-construction", name: "Direct construction of coequalizers", premises: [], idea: "Construct the coequalizer of a relation directly inside the topos: take the equivalence relation it generates, described with power objects, and the image of its classifying map into the power object as the quotient.", who: "Mikkelsen" },
      ],
      text: "Every elementary topos has all finite colimits.",
      concepts: ["topos", "colimit"],
      year: 1974, who: "Paré" },

    // ------------------------------------------------------------ 18E10 Abelian categories
    { id: "abelian-epi-pullback", name: "Images and pullbacks of epimorphisms in abelian categories", kind: "lemma", importance: 1, area: "18E", field: [18], msc: ["18E"], msc5: "18E10",
      proofs: [
        { id: "abelian-epi-pullback/standard", name: "Standard proof", premises: [], idea: "In an abelian category every monomorphism is the kernel of its cokernel and every epimorphism the cokernel of its kernel; from this f factors as an epimorphism onto ker(coker f) followed by the inclusion. For an epimorphism g: B → C and f: A → C the map (f, −g): A ⊕ B → C is an epimorphism with kernel the pullback P. If h: A → Z vanishes on P, then (h, 0) factors as k ∘ (f, −g); so k ∘ g = 0, hence k = 0 and h = 0. Thus P → A is an epimorphism (Mac Lane, Categories for the Working Mathematician VIII.4).", fromDefinitions: true },
      ],
      formula: String.raw`f = m \circ e,\quad e \text{ epi},\ m \text{ mono}`,
      text: "In an abelian category every morphism f factors as an epimorphism e followed by a monomorphism m, through the image of f, and the pullback of an epimorphism along any morphism is again an epimorphism.",
      concepts: ["abelian-category", "epimorphism", "pullback", "image"] },
    { id: "member-chasing", name: "Diagram chasing with members", kind: "lemma", importance: 1, area: "18E", field: [18], msc: ["18E"], msc5: "18E10",
      proofs: [
        { id: "member-chasing/standard", name: "Standard proof", premises: ["abelian-epi-pullback"], idea: "The rules follow from two facts that hold in every abelian category: epimorphisms are stable under pullback, and every morphism factors as an epimorphism followed by a monomorphism through its image." },
      ],
      foundation: true,
      formula: String.raw`x \equiv y \iff x u = y v,\quad u, v \ \text{epimorphisms}`,
      text: "In an abelian category, call two morphisms x and y with target A equivalent if x u = y v for some epimorphisms u and v; the classes are the members of A. Members behave like elements: a morphism is a monomorphism if and only if it sends only the zero member to zero, and an epimorphism if and only if every member of the target is the image of a member; a sequence A → B → C is exact at B if and only if every member of B mapped to zero is the image of a member of A; and a further rule replaces the difference of two elements with the same image (Mac Lane VIII.4, Theorem 3). Diagram chases with elements therefore work in every abelian category.",
      concepts: ["abelian-category", "exact-sequence", "monomorphism", "epimorphism"],
      who: "Mac Lane" },
    { id: "four-lemma", name: "Four lemma", kind: "lemma", importance: 1, area: "18E", field: [18], msc: ["18E"], msc5: "18E10",
      proofs: [
        { id: "four-lemma/diagram-chase-with-members", name: "Diagram chase with members", premises: ["member-chasing"], methods: ["diagram-chasing"], idea: "Diagram chase, with elements in module categories or with generalised elements (members) in an abelian category (Mac Lane VIII.4)." },
        { id: "four-lemma/diagram-chase-in-modules", name: "Diagram chase in modules", premises: ["freyd-mitchell-embedding"], methods: ["diagram-chasing"], idea: "Prove the statement for modules by chasing elements and transfer it to any abelian category with a fully faithful exact embedding of the small abelian subcategory generated by the diagram into a module category." },
      ],
      text: "In a commutative diagram with exact rows A → B → C → D and A′ → B′ → C′ → D′ in an abelian category, if the maps at B and D are monomorphisms and the map at A is an epimorphism, then the map at C is a monomorphism. Dually for epimorphisms.",
      concepts: ["abelian-category", "exact-sequence", "monomorphism", "epimorphism"] },
    { id: "five-lemma", name: "Five lemma", kind: "corollary", importance: 2, area: "18E", field: [18], msc: ["18E"], msc5: "18E10",
      proofs: [
        { id: "five-lemma/four-lemma-and-its-dual", name: "Four lemma and its dual", premises: ["four-lemma"], methods: ["duality-principle"], idea: "The four lemma and its dual show that the middle map is both a monomorphism and an epimorphism; in an abelian category such a map is an isomorphism." },
        { id: "five-lemma/diagram-chase-in-modules", name: "Diagram chase in modules", premises: ["freyd-mitchell-embedding"], methods: ["diagram-chasing"], idea: "Prove the statement for modules by chasing elements and transfer it to any abelian category with a fully faithful exact embedding of the small abelian subcategory generated by the diagram into a module category." },
      ],
      text: "In a commutative diagram of two exact rows of five objects in an abelian category, if the four outer vertical maps are isomorphisms, then the middle map is an isomorphism.",
      concepts: ["abelian-category", "exact-sequence", "isomorphism"] },
    { id: "snake-lemma", name: "Snake lemma", kind: "lemma", importance: 3, area: "18E", field: [18], msc: ["18E"], msc5: "18E10",
      proofs: [
        { id: "snake-lemma/diagram-chase-with-members", name: "Diagram chase with members", premises: ["member-chasing"], methods: ["diagram-chasing"], idea: "Define δ by lifting an element of ker c to B, applying b and pulling back to A′; a diagram chase shows that δ is well defined and that the sequence is exact." },
        { id: "snake-lemma/diagram-chase-in-modules", name: "Diagram chase in modules", premises: ["freyd-mitchell-embedding"], methods: ["diagram-chasing"], idea: "Construct δ and check exactness for modules by chasing elements; a fully faithful exact embedding of the small abelian subcategory generated by the diagram into a module category transfers the result." },
      ],
      formula: String.raw`\ker a \to \ker b \to \ker c \xrightarrow{\ \delta\ } \operatorname{coker} a \to \operatorname{coker} b \to \operatorname{coker} c`,
      text: "For a commutative diagram with exact rows A → B → C → 0 and 0 → A′ → B′ → C′ in an abelian category and vertical maps a, b, c, there is a connecting morphism δ making the sequence of kernels and cokernels shown exact.",
      concepts: ["abelian-category", "exact-sequence", "kernel", "cokernel"] },
    { id: "enough-injectives-grothendieck", name: "Grothendieck categories have enough injectives", kind: "theorem", importance: 2, area: "18E", field: [18], msc: ["18E"], msc5: "18E10",
      proofs: [
        { id: "enough-injectives-grothendieck/baer-criterion-for-a-generator", name: "Baer criterion for a generator and transfinite pushouts", premises: ["st:zorn-lemma"], methods: ["st:zorn-argument", "st:transfinite-recursion-method"], idea: "With a generator U, an object is injective if it extends every morphism from a subobject of U (a Baer criterion proved with Zorn's lemma); a transfinite iteration of pushouts along these subobjects embeds every object into an injective one.", year: 1957, who: "Grothendieck" },
      ],
      text: "Every abelian category with a generator, exact filtered colimits and all small colimits (a Grothendieck category) has enough injective objects: every object is a subobject of an injective object.",
      concepts: ["abelian-category", "ha:injective-object", "colimit"],
      year: 1957, who: "Grothendieck" },
    { id: "freyd-mitchell-embedding", name: "Freyd–Mitchell embedding theorem", kind: "theorem", importance: 3, area: "18E", field: [18, 16], msc: ["18E", "16D"], msc5: "18E10",
      proofs: [
        { id: "freyd-mitchell-embedding/embedding-into-left-exact", name: "Embedding into left exact functors", premises: ["enough-injectives-grothendieck", "yoneda-embedding-fully-faithful"], idea: "The Yoneda embedding into the left exact functors to abelian groups is fully faithful and exact; this category is a Grothendieck category, so it has an injective cogenerator, and Hom from a suitable projective generator of the opposite category gives the embedding into modules over its endomorphism ring.", year: 1964, who: "Mitchell" },
      ],
      text: "Every small abelian category admits a fully faithful exact functor into the category of modules over some ring. Diagram lemmas proved for modules by chasing elements therefore hold in every abelian category.",
      concepts: ["abelian-category", "exact-functor", "fully-faithful", "ca:module"],
      year: 1964, who: "Freyd and Mitchell" },

    { id: "sheaves-have-enough-injectives", name: "Abelian sheaves have enough injectives", kind: "corollary", importance: 1, area: "18F", field: [18], msc: ["18F"], msc5: "18F20",
      proofs: [
        { id: "sheaves-have-enough-injectives/abelian-sheaves-form", name: "Abelian sheaves form a Grothendieck category", premises: ["enough-injectives-grothendieck", "sheafification"], idea: "Colimits of abelian sheaves are sheafified colimits of presheaves; since sheafification preserves finite limits, filtered colimits are exact, and the sheafified free abelian presheaves on the representables form a generating set." },
        { id: "sheaves-have-enough-injectives/godement-s-construction", name: "Godement's construction (topological spaces)", premises: ["aa:enough-injectives-modules"], idea: "For sheaves on a topological space, embed each stalk F<sub>x</sub> into an injective abelian group I<sub>x</sub>; the product over all points x of the skyscraper sheaves with value I<sub>x</sub> is an injective sheaf containing F. This proves the statement only for topological spaces, not for general sites.", year: 1958, who: "Godement" },
      ],
      text: "The sheaves of abelian groups on a site form a Grothendieck category and therefore have enough injectives. Sheaf cohomology is thus defined as the derived functor of global sections.",
      concepts: ["sheaf-on-site", "abelian-category", "ha:injective-object", "ha:derived-functor"],
      year: 1957, who: "Grothendieck" },

    // ------------------------------------------------------------ 18M05 Monoidal categories
    { id: "mac-lane-strictification", name: "Mac Lane's coherence theorem", kind: "theorem", importance: 2, area: "18M", field: [18], msc: ["18M"], msc5: "18M05",
      proofs: [
        { id: "mac-lane-strictification/strictification", name: "Strictification by endofunctors", premises: ["equivalence-criterion"], idea: "The functor sending A to the endofunctor A ⊗ − with its compatibility isomorphisms is fully faithful and essentially surjective onto its image, which is a strict monoidal category under composition (Joyal and Street).", year: 1993, who: "Joyal and Street" },
        { id: "mac-lane-strictification/normal-forms-of-words", name: "Normal forms of words", premises: [], idea: "Show that any two bracketings of a word of objects are connected by a unique composite of associators, by reducing every bracketing to the normal form bracketed to the right and using the pentagon and triangle axioms to show that the reduction is independent of the chosen steps.", year: 1963, who: "Mac Lane" },
      ],
      text: "Every monoidal category is monoidally equivalent to a strict monoidal category. Equivalently, every diagram built from associators and unit isomorphisms commutes.",
      concepts: ["monoidal-category", "equivalence-of-categories"],
      year: 1963, who: "Mac Lane" },

    // ------------------------------------------------------------ 18N Higher categories and homotopical algebra
    { id: "nerve-fully-faithful", name: "The nerve is fully faithful", kind: "theorem", importance: 1, area: "18N", field: [18], msc: ["18N"], msc5: "18N50",
      proofs: [
        { id: "nerve-fully-faithful/standard", name: "Standard proof", premises: [], idea: "A map of nerves is determined by its values on vertices and edges, and compatibility with 2-simplices means that it preserves composition; the unique fillers of inner horns of dimension 2 define the composition of a category.", fromDefinitions: true },
      ],
      text: "The nerve functor from small categories to simplicial sets is fully faithful. A simplicial set is isomorphic to the nerve of a category if and only if every inner horn has exactly one filler.",
      concepts: ["nerve", "simplicial-set", "fully-faithful"] },
    { id: "nerve-is-quasi-category", name: "Nerves are quasi-categories", kind: "corollary", importance: 1, area: "18N", field: [18], msc: ["18N"], msc5: "18N60",
      proofs: [
        { id: "nerve-is-quasi-category/characterisation-of-nerves", name: "Characterisation of nerves by inner horn fillers", premises: ["nerve-fully-faithful"], idea: "This is the characterisation of nerves by unique inner horn fillers, read in the definition of a quasi-category, which only requires the existence of fillers." },
      ],
      text: "The nerve of every category is a quasi-category, and a quasi-category is the nerve of a category exactly when its inner horn fillers are unique. Quasi-categories therefore generalise categories.",
      concepts: ["quasi-category", "nerve", "simplicial-set"],
      year: 1973, who: "Boardman and Vogt" },
    { id: "model-category-retract-argument", name: "Lifting characterisation of cofibrations and fibrations", kind: "lemma", importance: 1, area: "18N", field: [18], msc: ["18N"], msc5: "18N40",
      proofs: [
        { id: "model-category-retract-argument/standard", name: "Standard proof", premises: [], idea: "If f has the left lifting property with respect to all trivial fibrations, factor f = pi with a cofibration i and a trivial fibration p; a lift in the square formed by i, f, p and the identity exhibits f as a retract of i, so f is a cofibration by the retract axiom. The other cases are the same. A lifting property passes to composites and to pushouts, which gives the closure properties (Hovey, Model Categories 1.1.10).", fromDefinitions: true },
      ],
      text: "In a model category a map is a cofibration exactly when it has the left lifting property with respect to all trivial fibrations, and a trivial cofibration exactly when it has it with respect to all fibrations; dually for fibrations and trivial fibrations. Hence cofibrations and trivial cofibrations are closed under composition and pushout, fibrations and trivial fibrations under composition and pullback.",
      concepts: ["model-category", "pushout", "pullback"] },
    { id: "model-category-homotopy-relations", name: "Homotopy relations in a model category", kind: "lemma", importance: 1, area: "18N", field: [18], msc: ["18N"], msc5: "18N40",
      proofs: [
        { id: "model-category-homotopy-relations/standard", name: "Standard proof", premises: ["model-category-retract-argument"], idea: "A cylinder object comes from factoring A ⊔ A → A into a cofibration and a weak equivalence. Since A is cofibrant, the two inclusions A → A ⊔ A are cofibrations as pushouts of the initial map to A, so the two inclusions of A into a cylinder are trivial cofibrations. Symmetry swaps the two ends; transitivity glues two cylinders along A by a pushout. A left homotopy gives a right homotopy by a lift against the trivial fibration of a path object of X, and dually; compatibility with composition follows by composing cylinders and path objects with the maps (Quillen, Homotopical Algebra I.1; Hovey 1.2.5)." },
      ],
      text: "Let A be cofibrant and X fibrant in a model category. Then left homotopy (through cylinder objects) and right homotopy (through path objects) of maps A → X coincide, form an equivalence relation, and are compatible with composition on both sides.",
      concepts: ["model-category"] },
    { id: "model-category-homotopy-category", name: "Homotopy category of a model category", kind: "theorem", importance: 2, area: "18N", field: [18], msc: ["18N"], msc5: "18N40",
      proofs: [
        { id: "model-category-homotopy-category/standard", name: "Standard proof", premises: ["model-category-homotopy-relations"], idea: "By the lemma on homotopy relations, homotopy is an equivalence relation compatible with composition on maps between objects that are fibrant and cofibrant, so these objects and the homotopy classes form a category. A weak equivalence between such objects is a homotopy equivalence: factor it into a trivial cofibration and a trivial fibration and construct homotopy inverses for both by lifting (Whitehead's argument). Cofibrant and fibrant replacements given by the factorisation axioms then make this category the localisation of M at the weak equivalences (Quillen, Homotopical Algebra I.1)." },
      ],
      formula: String.raw`\operatorname{Ho}(\mathcal M)(X, Y) \cong \mathcal M(QX, RY) / \simeq`,
      text: "For a model category M, the localisation of M at the weak equivalences exists and is locally small: its morphisms from X to Y are the homotopy classes of maps from a cofibrant replacement QX to a fibrant replacement RY. A weak equivalence between objects that are both fibrant and cofibrant is a homotopy equivalence.",
      concepts: ["model-category"],
      year: 1967, who: "Quillen" },
    // ------------------------------------------------------------ added 6 November 2026 (B119)
    { id: "pointwise-kan-extension", name: "Kan extensions as colimits", kind: "theorem", importance: 2, area: "18A", field: [18], msc: ["18A"], msc5: "18A40",
      proofs: [
        { id: "pointwise-kan-extension/universal-property-of-colimits", name: "Universal property of the colimits", premises: [], idea: "The colimits over the comma categories K ↓ d are functorial in d, and the canonical maps F(c) → (Lan<sub>K</sub>F)(Kc) form a natural transformation. A natural transformation Lan<sub>K</sub>F ⇒ G is, by the universal property of each colimit, the same as a compatible family F(c) → G(d) for all arrows Kc → d, which is a natural transformation F ⇒ GK.", fromDefinitions: true },
      ],
      formula: String.raw`(\operatorname{Lan}_K F)(d) = \operatorname*{colim}_{(c,\, Kc \to d)} F(c)`,
      text: "If C is small and E cocomplete, every functor F : C → E has a left Kan extension along every functor K : C → D, computed pointwise by the colimit over the comma category K ↓ d; dually for right Kan extensions and limits. If K is fully faithful, the extension restricts to F along K.",
      concepts: ["kan-extension", "colimit", "functor"],
      year: 1958, who: "Kan" },
    { id: "special-adjoint-functor-theorem", name: "Special adjoint functor theorem", kind: "theorem", importance: 2, area: "18A", field: [18], msc: ["18A"], msc5: "18A40",
      proofs: [
        { id: "special-adjoint-functor-theorem/intersection-of-subobjects", name: "Intersection of subobjects of a product of cogenerators", premises: ["adjunction-via-universal-arrows", "limits-from-products-equalizers"], idea: "For an object A of C, the comma category A ↓ G is complete because G preserves limits. The product of all arrows from A into the images of the cogenerators, and the intersection of all its subobjects, which exists because D is well-powered, is an initial object of A ↓ G, that is a universal arrow; universal arrows for all A give the left adjoint." },
      ],
      formula: String.raw`G \text{ preserves limits} \;\Rightarrow\; F \dashv G`,
      text: "Let D be complete, locally small and well-powered, with a cogenerating set. Then every functor G : D → C into a locally small category that preserves small limits has a left adjoint, without a solution set condition. It gives the Stone–Čech compactification as left adjoint to the inclusion of compact Hausdorff spaces.",
      concepts: ["adjunction", "limit"],
      year: 1964, who: "Freyd" },
    { id: "lawvere-fixed-point", name: "Lawvere's fixed-point theorem", kind: "theorem", importance: 3, area: "18D", field: [18, 3], msc: ["18D", "03A"], msc5: "18D15",
      proofs: [
        { id: "lawvere-fixed-point/diagonal-argument", name: "Diagonal argument", premises: [], methods: ["st:diagonal-argument"], idea: "Given f : A → B, consider the composite g : A → B of the diagonal A → A × A, the evaluation φ̂ : A × A → B adjoint to φ, and f. Since φ is point-surjective, g = φ(a) for some point a; evaluating at a gives f(φ(a)(a)) = g(a) = φ(a)(a), so φ(a)(a) is a fixed point of f.", fromDefinitions: true },
      ],
      formula: String.raw`\varphi : A \to B^A \text{ point-surjective} \;\Rightarrow\; f(b) = b \text{ has a solution}`,
      text: "In a cartesian closed category, if there is a point-surjective morphism φ : A → B<sup>A</sup>, then every endomorphism f of B has a fixed point. Its contrapositive unifies Cantor's diagonal argument (no surjection A → 2<sup>A</sup>, because negation on 2 has no fixed point), Russell's paradox, Tarski's undefinability of truth and Gödel's diagonal lemma.",
      concepts: ["cartesian-closed", "morphism"],
      year: 1969, who: "Lawvere" },
    { id: "diaconescu-theorem", name: "Diaconescu's theorem", kind: "theorem", importance: 2, area: "18B", field: [18, 3], msc: ["18B", "03E"], msc5: "18B25",
      proofs: [
        { id: "diaconescu-theorem/choice-on-two-sets", name: "Choice on two subsets of {0, 1}", premises: [], idea: "For a proposition p let U = {x ∈ {0, 1} : x = 0 ∨ p} and V = {x ∈ {0, 1} : x = 1 ∨ p}. A choice function f on {U, V} gives f(U) and f(V) in {0, 1}, whose equality is decidable. If they differ, p fails, since p would make U = V; if they are equal, p holds. Hence p ∨ ¬p.", fromDefinitions: true },
      ],
      formula: String.raw`\text{epimorphisms split} \;\Rightarrow\; \Omega \cong 1 + 1`,
      text: "A topos in which every epimorphism splits (the internal axiom of choice) is Boolean: its subobject classifier is 1 + 1 and every subobject has a complement. In intuitionistic set theory the axiom of choice implies the law of excluded middle.",
      concepts: ["topos", "subobject-classifier", "epimorphism", "lo:intuitionistic-logic"],
      year: 1975, who: "Diaconescu; Goodman, Myhill (1978)" },
    { id: "lambek-lemma", name: "Lambek's lemma", kind: "lemma", importance: 2, area: "18C", field: [18, 68], msc: ["18C"], msc5: "18C15",
      proofs: [
        { id: "lambek-lemma/initial-algebra-iso", name: "The initial algebra maps to F of itself", premises: [], methods: ["universal-property-argument"], idea: "F(α) : F(F A) → F(A) is again an F-algebra, so initiality gives a unique algebra map h : A → F(A). Then α ∘ h is an algebra map A → A, hence the identity by initiality, and h ∘ α = F(α) ∘ F(h) = F(α ∘ h) = id; so h is inverse to α.", fromDefinitions: true },
      ],
      formula: String.raw`\alpha : F(A) \xrightarrow{\ \sim\ } A`,
      text: "The structure map of an initial algebra (A, α) of an endofunctor F is an isomorphism, so the initial algebra is a fixed point of F; for example ℕ ≅ 1 + ℕ. In particular the power-set functor has no initial algebra.",
      concepts: ["f-algebra", "initial-object", "isomorphism"],
      year: 1968, who: "Lambek" },
    { id: "kleisli-adjunction", name: "Every monad comes from an adjunction (Kleisli)", kind: "theorem", importance: 1, area: "18C", field: [18], msc: ["18C"], msc5: "18C20",
      proofs: [
        { id: "kleisli-adjunction/free-and-forgetful", name: "Free functor and forgetful functor of the Kleisli category", premises: [], idea: "Let F<sub>T</sub> be the identity on objects and send f to η ∘ f, and let G<sub>T</sub> send X to TX and a Kleisli morphism g : X → TY to μ ∘ Tg. The bijection C<sub>T</sub>(F<sub>T</sub>X, Y) = C(X, TY) is the adjunction, and G<sub>T</sub>F<sub>T</sub> = T with the monad structure of T; a comparison functor to any other such adjunction is defined in the same way.", fromDefinitions: true },
      ],
      formula: String.raw`F_T \dashv G_T,\quad G_T F_T = T`,
      text: "For every monad T on a category C there is an adjunction between C and the Kleisli category whose monad is T; it is initial among all adjunctions inducing T, while the Eilenberg–Moore adjunction is terminal.",
      concepts: ["kleisli-category", "monad", "adjunction"],
      year: 1965, who: "Kleisli" },
    { id: "gabriel-popescu", name: "Gabriel–Popescu theorem", kind: "theorem", importance: 2, area: "18E", field: [18, 16], msc: ["18E"], msc5: "18E35",
      proofs: [
        { id: "gabriel-popescu/mitchell-s-lemma", name: "Mitchell's exactness lemma", premises: [], idea: "With a generator U and R = End(U), the functor Hom(U, −) is fully faithful into right R-modules and has the left adjoint − ⊗<sub>R</sub> U. Mitchell's lemma, proved with the generator alone, shows that this left adjoint is exact; a reflective subcategory with exact reflector is a localization.", fromDefinitions: true },
      ],
      formula: String.raw`\mathcal A \simeq \mathrm{Mod}\text{-}R \,/\, \mathcal T,\quad R = \operatorname{End}(U)`,
      text: "Every Grothendieck abelian category with a generator U is equivalent to a localization of the category of right modules over R = End(U) at a hereditary torsion class: Hom(U, −) is fully faithful and has an exact left adjoint.",
      concepts: ["abelian-category", "ca:module", "exact-functor", "adjunction"],
      year: 1964, who: "Gabriel, Popescu" },
    { id: "tannaka-duality", name: "Tannaka duality (Saavedra, Deligne–Milne)", kind: "theorem", importance: 3, area: "18M", field: [18, 14, 20], msc: ["18M", "14L"], msc5: "18M25",
      proofs: [
        { id: "tannaka-duality/reconstruction-from-the-fibre-functor", name: "Reconstruction from the fibre functor", premises: ["yoneda-lemma"], methods: ["yoneda-argument"], idea: "The functor sending a k-algebra R to the tensor automorphisms of ω ⊗ R is representable by the coend of ω ⊗ ω<sup>∨</sup>, a commutative Hopf algebra, by a Yoneda argument; so it is an affine group scheme G. Every object is a comodule over this Hopf algebra, and ω factors through an equivalence with the comodules, that is with Rep(G)." },
      ],
      formula: String.raw`\mathcal T \simeq \operatorname{Rep}_k(G),\quad G = \underline{\operatorname{Aut}}^\otimes(\omega)`,
      text: "For every neutral Tannakian category T over a field k with fibre functor ω, the tensor automorphisms of ω form an affine group scheme G, and ω induces an equivalence of T with the category of finite-dimensional representations of G. For compact groups it is the duality of Tannaka (1939) and Krein; it underlies motivic Galois groups and the geometric Satake equivalence.",
      concepts: ["tannakian-category", "ag:group-scheme", "equivalence-of-categories"],
      year: 1972, who: "Saavedra Rivano; Deligne, Milne (1982); Tannaka (1939)" },
    { id: "small-object-argument", name: "Small object argument", kind: "theorem", importance: 2, area: "18N", field: [18, 55], msc: ["18N"], msc5: "18N40",
      proofs: [
        { id: "small-object-argument/transfinite-pushouts", name: "Transfinite composition of pushouts", premises: [], methods: ["st:transfinite-recursion-method"], idea: "Given f : X → Y, glue in a pushout of a coproduct of maps of I along all commutative squares from maps of I to the current map, and repeat transfinitely up to a regular cardinal larger than the sizes of the domains. Since these domains are small, every square at the end factors through an earlier stage, which gives the lift.", fromDefinitions: true },
      ],
      formula: String.raw`f = p \circ i,\quad i \in \operatorname{cell}(I),\quad p \in I^{\pitchfork}`,
      text: "If the domains of a set I of maps in a cocomplete category are small, every morphism factors as a relative I-cell complex followed by a map with the right lifting property with respect to I. It produces the factorizations of cofibrantly generated model categories (Quillen 1967).",
      concepts: ["model-category", "colimit"],
      year: 1967, who: "Quillen; Hovey (1999)" },
    { id: "quillen-equivalence-homotopy-categories", name: "Quillen adjunctions induce derived adjunctions", kind: "theorem", importance: 2, area: "18N", field: [18], msc: ["18N"], msc5: "18N40",
      proofs: [
        { id: "quillen-equivalence-homotopy-categories/cofibrant-and-fibrant-replacement", name: "Cofibrant and fibrant replacement", premises: ["model-category-homotopy-category"], idea: "A left Quillen functor preserves weak equivalences between cofibrant objects (Ken Brown's lemma), so LF = F ∘ Q descends to the homotopy categories, and dually RG = G ∘ R. The adjunction bijection respects the homotopy relations between cofibrant and fibrant objects; the Quillen condition makes unit and counit of the derived adjunction isomorphisms." },
      ],
      formula: String.raw`\mathbf L F : \operatorname{Ho}(\mathcal M) \rightleftarrows \operatorname{Ho}(\mathcal N) : \mathbf R G`,
      text: "Every Quillen adjunction F ⊣ G between model categories induces an adjunction of total derived functors between the homotopy categories, and it is an adjoint equivalence exactly when F ⊣ G is a Quillen equivalence.",
      concepts: ["quillen-equivalence", "model-category", "adjunction"],
      year: 1967, who: "Quillen" },
    { id: "kan-quillen-equivalence", name: "Simplicial sets and spaces are Quillen equivalent", kind: "theorem", importance: 2, foundation: true, area: "18N", field: [18, 55], msc: ["18N", "55U"], msc5: "18N40",
      proofs: [
        { id: "kan-quillen-equivalence/minimal-fibrations", name: "Kan fibrations and minimal fibrations (Quillen)", premises: ["small-object-argument"], idea: "The small object argument with the boundary inclusions and the horn inclusions gives the Kan–Quillen model structure on simplicial sets, whose fibrant objects are the Kan complexes. Quillen shows with minimal fibrations that geometric realization of a Kan fibration is a Serre fibration, and Milnor's theorem that |Sing X| → X is a weak equivalence gives the Quillen equivalence. The proof rests on simplicial homotopy theory, outside these graphs." },
      ],
      formula: String.raw`|{-}| : \mathrm{sSet} \rightleftarrows \mathrm{Top} : \operatorname{Sing}`,
      text: "Geometric realization and the singular simplicial set form a Quillen equivalence between simplicial sets with the Kan–Quillen model structure and topological spaces with the Serre model structure. Hence Kan complexes, the ∞-groupoids, model all homotopy types: the homotopy hypothesis for ∞-groupoids.",
      concepts: ["quillen-equivalence", "kan-complex", "simplicial-set", "top:topological-space"],
      year: 1967, who: "Quillen; Milnor (1957), Kan (1957)" },
    { id: "joyal-model-structure", name: "Joyal model structure", kind: "theorem", importance: 2, area: "18N", field: [18], msc: ["18N"], msc5: "18N60",
      proofs: [
        { id: "joyal-model-structure/cisinski-s-method", name: "Cofibrantly generated by monomorphisms (Joyal, Cisinski)", premises: ["small-object-argument"], idea: "Take the monomorphisms as cofibrations and as weak equivalences the maps that become equivalences after applying the homotopy category functor to mapping objects into quasi-categories. The small object argument produces the factorizations, and Joyal's combinatorics of inner and special outer horns shows that the fibrant objects are exactly the quasi-categories." },
      ],
      formula: String.raw`\mathrm{sSet}_{\mathrm{Joyal}}:\ \text{cofibrations} = \text{monos},\ \text{fibrant objects} = \text{quasi-categories}`,
      text: "There is a model structure on simplicial sets whose cofibrations are the monomorphisms and whose fibrant objects are the quasi-categories; its homotopy theory is the homotopy theory of (∞, 1)-categories, Quillen equivalent to simplicial categories (Bergner) and complete Segal spaces (Joyal–Tierney).",
      concepts: ["quasi-category", "model-category", "simplicial-set"],
      year: 2008, who: "Joyal" },
  ],
};
