// geprüft: homological-algebra, 2026-11-09 (B119 review of new and changed entries)
// Data of the theorem graph (theorems.html): theorems, lemmas, corollaries and conjectures of homological algebra, MSC 2020
// 18G. In English. Moved on 4 November 2026 from ../../category-theory/data/theorem-graph.js (user: homological algebra is
// an area of its own); all fields are unchanged, except that `subarea` is now one of the groupings in `groupSubareas` (one sector each; the
// five-character classes of `msc5` grouped) instead of the single class 18G.
//
// Model: every theorem has a list `proofs` of proof objects; the first is the standard textbook proof, the others are
// further proofs (see below and graphs/CLAUDE.md). `foundation: true` marks general tools and results resting on theory
// outside these graphs; `fromDefinitions: true` marks a proof that uses only definitions and axioms of its area and no
// theorem. `concepts` are ids of data/concepts.js or carry the prefix of another folder.
//
// References to other folders: category theory "ct:" (abelian categories, exact sequences, functors), commutative algebra "ca:", set theory "st:" and others.
// Prefix for references from other folders: "ha:<id>".
// Sources: Weibel, An Introduction to Homological Algebra (1994); Cartan and Eilenberg, Homological Algebra (1956); Gelfand
// and Manin, Methods of Homological Algebra (2nd ed. 2003). Not checked by a specialist.
// Checked by ../../tests/check-theorems.js.

// Proofs as objects (6 November 2026; graphs/CLAUDE.md): every theorem has a list `proofs` of objects { id, name,
// premises, idea, year?, who?, fromDefinitions?, foundation?, specialCaseOf? }. The first entry is the standard proof
// (the usual short textbook proof), the others are further essentially different proofs, most important first and never
// circular; conjectures and axioms have `proofs: []`. `id` is "<theorem id>/<slug>", unique, stable and usable in
// addresses. On a proof, `fromDefinitions: true` means that it uses only definitions and axioms of the area,
// `foundation: true` that it rests on theory outside these graphs (both only without premises). On the theorem,
// `foundation: true` marks a general tool or foundation of the area: the cards draw it dashed and do not expand its
// premises.

window.HA_THEOREMS = {
  title: "Theorems of homological algebra",

  // subareas: as in the concept graph of the folder (same sectors and colours)
  subareas: {
    basic: "Results from other areas without a home folder yet",
    complexes: "18G35 Chain complexes and homology",
    derived: "18G05–18G20 Resolutions, derived functors, Ext and Tor",
    triangulated: "18G40, 18G80 Spectral sequences and derived categories",
  },
  groupSubareas: ["complexes", "derived", "triangulated"],

  kinds: { theorem: "Theorem", conjecture: "Conjecture" },

  theorems: [
    // ------------------------------------------------------------ 18G35 Chain complexes and homology
    { id: "long-exact-homology-sequence", name: "Long exact homology sequence", aliases: ["Zig-zag lemma"], kind: "theorem", year: "1940/1956", yearNote: "Exact homology sequences of pairs with Hurewicz (1941), Eilenberg and Steenrod (1945) and Kelley and Pitcher (1947); for chain complexes in abelian categories in Cartan and Eilenberg (1956) and Grothendieck (1957).", types: ["existence"], importance: 3, statementComplexity: 3, subarea: "complexes", field: [18], msc: ["18G"], msc5: "18G35",
      proofs: [
        { id: "long-exact-homology-sequence/snake-lemma", name: "Via snake lemma", year: "195X", yearNote: "The snake lemma as a separate lemma in the 1950s (Cartan and Eilenberg 1956, Bourbaki).", premises: ["ct:snake-lemma"], idea: "Apply the snake lemma to the maps induced by the differentials between the cokernels of the boundaries and the kernels in the next degree; its connecting morphism is $\\delta$.", complexity: 2 },
        { id: "long-exact-homology-sequence/direct-diagram-chase", name: "Via direct diagram chase", premises: ["ct:member-chasing"], methods: ["ct:diagram-chasing"], idea: "Define $\\delta[c]$ by lifting a cycle c of C to B, applying the differential and pulling the result back to a cycle of A; check well-definedness and exactness at each of the three places by a diagram chase.", complexity: 3 },
      ],
      formula: String.raw`\cdots \to H_n(A) \to H_n(B) \to H_n(C) \xrightarrow{\ \delta\ } H_{n-1}(A) \to \cdots`,
      text: "A short exact sequence 0 → A → B → C → 0 of chain complexes in an abelian category gives a long exact sequence of homology objects with natural connecting morphisms δ.",
      short: "A short exact sequence 0 → A → B → C → 0 of chain complexes in an abelian category gives a long exact homology sequence with natural connecting maps.",
      concepts: ["chain-complex", "homology", "ct:exact-sequence", "ct:abelian-category"] },
    { id: "homotopic-maps-same-homology", name: "Homotopic maps induce the same map on homology", kind: "theorem", year: "1930/1945", yearNote: "With the chain homotopies of the 1930s; earliest source not determined.", types: ["formula"], importance: 1, statementComplexity: 3, subarea: "complexes", field: [18], msc: ["18G"], msc5: "18G35",
      proofs: [
        { id: "homotopic-maps-same-homology/standard", name: "Standard proof", premises: [], idea: "On a cycle z the difference $f(z) - g(z) = d(s(z))$ is a boundary.", complexity: 1, fromDefinitions: true },
      ],
      foundation: true,
      formula: String.raw`f - g = d s + s d \;\Rightarrow\; H_n(f) = H_n(g)`,
      text: "Chain homotopic maps of chain complexes induce the same morphisms on homology; a chain homotopy equivalence is a quasi-isomorphism.",
      short: "Chain homotopic maps of chain complexes induce the same maps on homology; hence every chain homotopy equivalence is a quasi-isomorphism.",
      concepts: ["chain-homotopy", "homology", "quasi-isomorphism"] },
    { id: "cone-acyclic-iff-quasi-isomorphism", name: "A chain map is a quasi-isomorphism if and only if its cone is acyclic", kind: "theorem", year: "1950/1967", yearNote: "With the mapping cone and the derived categories (Verdier 1963); earliest source not determined.", types: ["characterization"], importance: 1, statementComplexity: 4, subarea: "complexes", field: [18], msc: ["18G"], msc5: "18G35",
      proofs: [
        { id: "cone-acyclic-iff-quasi-isomorphism/long-exact-sequence", name: "Via long exact sequence of the cone", premises: ["long-exact-homology-sequence"], methods: ["ha:long-exact-sequence-argument"], idea: "The short exact sequence 0 → D → cone(f) → C[−1] → 0 gives a long exact homology sequence whose connecting morphism is $H(f)$, up to sign. Its terms H<sub>n</sub>(cone f) vanish for all n exactly when every $H_{n}(f)$ is an isomorphism.", complexity: 3 },
      ],
      formula: String.raw`\cdots \to H_n(D) \to H_n(\operatorname{cone} f) \to H_{n-1}(C) \xrightarrow{\ H_{n-1}(f)\ } H_{n-1}(D) \to \cdots`,
      text: "A chain map f: C → D of chain complexes in an abelian category is a quasi-isomorphism if and only if its mapping cone has zero homology in every degree.",
      short: "A chain map f of chain complexes in an abelian category is a quasi-isomorphism if and only if its mapping cone has zero homology in every degree.",
      concepts: ["mapping-cone", "quasi-isomorphism", "homology", "ct:abelian-category"] },

    // ------------------------------------------------------------ 18G05–18G20 Resolutions, derived functors, Ext and Tor
    { id: "comparison-theorem", name: "Comparison theorem", kind: "theorem", year: "1945/1956", yearNote: "For free resolutions in the cohomology of groups (1940s); in general in Cartan and Eilenberg (1956).", types: ["existence", "uniqueness"], importance: 2, statementComplexity: 4, subarea: "derived", field: [18], msc: ["18G"], msc5: "18G10",
      proofs: [
        { id: "comparison-theorem/standard", name: "Standard proof", premises: ["ct:abelian-epi-pullback"], idea: "Construct the chain map and the homotopy degree by degree. At each step the map to be extended vanishes on the image of the previous differential, so it factors through the cokernel of that differential; by exactness of the resolution and the factorisation through the image in an abelian category, this cokernel embeds into the next term of the resolution, and injectivity of the target extends the map along this monomorphism.", complexity: 3 },
      ],
      text: "Every morphism A → B extends to a chain map from any resolution of A to an injective resolution of B, and any two such extensions are chain homotopic. Dually for projective resolutions.",
      short: "Each morphism A → B extends to a chain map from a resolution of A to an injective resolution of B, unique up to chain homotopy; dually for projective.",
      concepts: ["resolution", "injective-object", "chain-homotopy", "chain-map"] },
    { id: "horseshoe-lemma", name: "Horseshoe lemma", kind: "theorem", types: ["existence"], importance: 2, statementComplexity: 4, subarea: "derived", field: [18], msc: ["18G"], msc5: "18G10",
      proofs: [
        { id: "horseshoe-lemma/extension-degree-by-degree", name: "Via extension degree by degree", premises: ["ct:snake-lemma"], idea: "Extend $A \\to I_{A}^{0}$ to B by injectivity and combine it with $B \\to C \\to I_{C}^{0}$; the snake lemma shows that the cokernels again form a short exact sequence, and one continues by induction.", complexity: 3, year: 1956, people: ["henri-cartan", "samuel-eilenberg"] },
      ],
      formula: String.raw`I_B^n = I_A^n \oplus I_C^n`,
      text: "For a short exact sequence 0 → A → B → C → 0 and injective resolutions of A and C, there is an injective resolution of B by the direct sums of the given terms, fitting into a short exact sequence of resolutions.",
      short: "Given 0 → A → B → C → 0 and injective resolutions of A and C, B has an injective resolution by the sums I<sub>A</sub><sup>n</sup> ⊕ I<sub>C</sub><sup>n</sup> fitting into a short exact sequence.",
      concepts: ["resolution", "injective-object", "ct:exact-sequence"],
      year: 1956, people: ["henri-cartan", "samuel-eilenberg"] },
    { id: "derived-functors-well-defined", name: "Existence and uniqueness of derived functors", kind: "theorem", types: ["existence", "uniqueness"], importance: 3, statementComplexity: 4, subarea: "derived", field: [18], msc: ["18G"], msc5: "18G10",
      proofs: [
        { id: "derived-functors-well-defined/comparison-of-injective", name: "Via comparison of injective resolutions", originalPaper: [{"authors":"Henri Cartan, Samuel Eilenberg", "title":"Homological Algebra", "year":1956,"publisher":"Princeton University Press", "place":"Princeton", "url":"https://zbmath.org/0075.24305", "accessed":"2026-11-29"}], premises: ["comparison-theorem", "homotopic-maps-same-homology"], idea: "Two injective resolutions are chain homotopy equivalent by the comparison theorem; additive functors preserve chain homotopies, so the homology of F applied to them is canonically isomorphic.", complexity: 3, year: 1956, people: ["henri-cartan", "samuel-eilenberg"] },
        { id: "derived-functors-well-defined/total-derived-functor", name: "Via total derived functor on the derived category", year: "196X", yearNote: "Verdier (1963).", premises: ["derived-category-triangulated", "comparison-theorem"], idea: "Every bounded below complex is quasi-isomorphic to a bounded below complex of injectives, and the argument of the comparison theorem shows that quasi-isomorphisms between such complexes are homotopy equivalences; so RF, defined by applying F to such a replacement, is well defined, and $R^{i}F$ is its i-th cohomology.", complexity: 4, people: ["jean-louis-verdier"] },
      ],
      formula: String.raw`R^{i}F(A) = H^{i}\big(F(I^{\bullet})\big)`,
      text: "In an abelian category with enough injectives, the right derived functors R<sup>i</sup>F of an additive left exact functor F are well defined up to canonical isomorphism, independent of the chosen injective resolutions, and R<sup>0</sup>F ≅ F.",
      short: "In an abelian category with enough injectives, R<sup>i</sup>F of a left exact additive F is well defined up to canonical isomorphism, and R<sup>0</sup>F ≅ F.",
      concepts: ["derived-functor", "resolution", "injective-object", "ct:exact-functor", "ct:abelian-category"],
      year: 1956, people: ["henri-cartan", "samuel-eilenberg"] },
    { id: "long-exact-sequence-derived-functors", name: "Long exact sequence of derived functors", kind: "theorem", types: ["existence"], importance: 2, statementComplexity: 4, subarea: "derived", field: [18], msc: ["18G"], msc5: "18G10",
      proofs: [
        { id: "long-exact-sequence-derived-functors/horseshoe-lemma", name: "Via horseshoe lemma", premises: ["horseshoe-lemma", "long-exact-homology-sequence", "derived-functors-well-defined"], idea: "The horseshoe lemma gives a short exact sequence of injective resolutions that is split in each degree, so it stays exact after applying F; the long exact homology sequence of the result is the required sequence.", complexity: 3, year: 1956, people: ["henri-cartan", "samuel-eilenberg"] },
        { id: "long-exact-sequence-derived-functors/distinguished-triangles", name: "Via distinguished triangles", year: "196X", yearNote: "Verdier (1963).", premises: ["derived-category-triangulated", "derived-functors-well-defined"], idea: "The short exact sequence gives a distinguished triangle $A \\to B \\to C \\to A[1]$ in the derived category; the total derived functor RF, computed on injective replacements, sends it to a distinguished triangle, and the cohomology of a distinguished triangle is a long exact sequence.", complexity: 4, people: ["jean-louis-verdier"] },
      ],
      formula: String.raw`0 \to FA \to FB \to FC \xrightarrow{\ \delta\ } R^{1}F(A) \to R^{1}F(B) \to \cdots`,
      text: "For a left exact additive functor F on an abelian category with enough injectives, every short exact sequence 0 → A → B → C → 0 gives a long exact sequence of right derived functors with natural connecting morphisms.",
      short: "For a left exact additive functor F on an abelian category with enough injectives, each short exact sequence gives a long exact sequence of the R<sup>i</sup>F.",
      concepts: ["derived-functor", "ct:exact-sequence", "ct:exact-functor"],
      year: 1956, people: ["henri-cartan", "samuel-eilenberg"] },
    { id: "derived-functors-universal-delta-functor", name: "Derived functors are universal δ-functors", kind: "theorem", types: ["characterization", "uniqueness"], importance: 2, statementComplexity: 4, subarea: "derived", field: [18], msc: ["18G"], msc5: "18G10",
      proofs: [
        { id: "derived-functors-universal-delta-functor/effaceability-and-dimension", name: "Via effaceability and dimension shifting", premises: ["long-exact-sequence-derived-functors"], methods: ["ha:dimension-shifting"], idea: "The long exact sequences make the derived functors a δ-functor whose higher terms vanish on injective objects; such an effaceable δ-functor is universal by dimension shifting along $0 \\to A \\to I \\to A/I \\to 0$.", complexity: 4, year: 1957, people: ["alexander-grothendieck"] },
      ],
      text: "The right derived functors of a left exact functor form a universal cohomological δ-functor: every other δ-functor receives a unique morphism extending a given transformation in degree 0. Any δ-functor whose higher terms vanish on injectives is isomorphic to it.",
      short: "The derived functors of a left exact F form a universal δ-functor; each δ-functor extending F whose higher terms kill injectives is isomorphic to it.",
      concepts: ["derived-functor", "injective-object", "delta-functor"],
      year: 1957, people: ["alexander-grothendieck"] },
    { id: "cartan-eilenberg-resolutions", name: "Cartan–Eilenberg resolutions", kind: "theorem", types: ["existence"], importance: 1, statementComplexity: 4, subarea: "derived", field: [18], msc: ["18G"], msc5: "18G10",
      proofs: [
        { id: "cartan-eilenberg-resolutions/horseshoe-lemma-for-boundaries", name: "Via horseshoe lemma for boundaries, cycles and cohomology", premises: ["horseshoe-lemma"], idea: "Choose injective resolutions of the boundaries and the cohomology objects and build those of the cycles and the terms with the horseshoe lemma, applied to $0 \\to B \\to Z \\to H \\to 0$ and $0 \\to Z \\to C \\to B \\to 0$.", complexity: 4 },
      ],
      text: "In an abelian category with enough injectives every bounded below cochain complex has a Cartan–Eilenberg resolution: a double complex of injectives whose rows resolve the terms, the boundaries, the cycles and the cohomology of the complex.",
      short: "In an abelian category with enough injectives, every bounded below cochain complex has a Cartan–Eilenberg resolution, a double complex of injectives.",
      concepts: ["resolution", "chain-complex", "injective-object", "double-complex", "ct:abelian-category", "homology"],
      year: 1956, people: ["henri-cartan", "samuel-eilenberg"] },
    { id: "acyclic-resolutions-compute-derived-functors", name: "Acyclic resolutions compute derived functors", kind: "theorem", year: "1950/1957", yearNote: "Acyclic resolutions with Leray; Cartan and Eilenberg (1956), Grothendieck (1957).", types: ["formula"], importance: 2, statementComplexity: 4, subarea: "derived", field: [18], msc: ["18G"], msc5: "18G10",
      proofs: [
        { id: "acyclic-resolutions-compute-derived-functors/dimension-shifting", name: "By dimension shifting", premises: ["long-exact-sequence-derived-functors"], methods: ["ha:dimension-shifting"], idea: "Split the resolution into short exact sequences $0 \\to K^{i} \\to J^{i} \\to K^{i+1} \\to 0$. Their long exact sequences of derived functors, with $R^{j}F(J^{i}) = 0$ for $j > 0$, give $R^{j}F(K^{i+1}) \\cong R^{j+1}F(K^{i})$ for $j \\ge 1$ and identify $R^{1}F(K^{i})$ with the cokernel of $F(J^{i}) \\to F(K^{i+1})$; by induction this is the cohomology of $F(J^{\\bullet})$.", complexity: 3 },
      ],
      formula: String.raw`R^i F(A) \cong H^i\big(F(J^{\bullet})\big)`,
      text: "Let F be a left exact additive functor on an abelian category with enough injectives. For every resolution 0 → A → J<sup>0</sup> → J<sup>1</sup> → ⋯ of A by F-acyclic objects, the derived functors of F are the cohomology of F applied to it.",
      short: "For a left exact additive F on an abelian category with enough injectives, R<sup>i</sup>F(A) is the cohomology of F applied to any F-acyclic resolution of A.",
      concepts: ["acyclic-object", "resolution", "derived-functor"] },
    { id: "ext-tor-balanced", name: "Balance of Ext and Tor", kind: "theorem", types: ["formula"], importance: 2, statementComplexity: 4, subarea: "derived", field: [18], msc: ["18G"], msc5: "18G15",
      proofs: [
        { id: "ext-tor-balanced/universal-delta-functors", name: "Via universal δ-functors", year: "19XX", yearNote: "After Grothendieck's universal δ-functors (1957); in this form in Weibel (1994).", premises: ["derived-functors-universal-delta-functor"], idea: "Both families are δ-functors in A with the same value $\\operatorname{Hom}(A, B)$ in degree 0 and vanish on projective A in positive degrees; by universality they are isomorphic.", complexity: 3 },
        { id: "ext-tor-balanced/double-complex", name: "Via double complex", premises: ["spectral-sequence-double-complex"], methods: ["top:spectral-sequence-method"], idea: "For a projective resolution P of A and an injective resolution I of B, the double complex $\\operatorname{Hom}(P, I)$ has exact rows and columns away from the edges; both spectral sequences degenerate, so both one-sided computations agree with the cohomology of the total complex (Weibel 2.7 uses the acyclic assembly lemma instead).", complexity: 4, year: 1956, people: ["henri-cartan", "samuel-eilenberg"] },
      ],
      formula: String.raw`\operatorname{Ext}^{n}(A, B) \cong R^{n}\operatorname{Hom}(A, -)(B) \cong R^{n}\operatorname{Hom}(-, B)(A)`,
      text: "For modules A and B, the groups Ext<sup>n</sup>(A, B) can be computed by an injective resolution of B or by a projective resolution of A, with the same result; similarly Tor<sub>n</sub>(A, B) can be computed by resolving either variable.",
      short: "For modules A, B, Ext<sup>n</sup>(A, B) is computed alike by a projective resolution of A or an injective one of B, and Tor<sub>n</sub>(A, B) by resolving either variable.",
      concepts: ["ext", "tor", "resolution", "ca:module"],
      year: 1956, people: ["henri-cartan", "samuel-eilenberg"] },
    { id: "ext-classifies-extensions", name: "Ext<sup>1</sup> classifies extensions", kind: "theorem", year: "1942/1960", yearNote: "For abelian groups Eilenberg and Mac Lane (1942); for modules Cartan and Eilenberg (1956); in abelian categories Yoneda (1954) and Buchsbaum (1959).", types: ["correspondence", "classification"], importance: 3, statementComplexity: 4, subarea: "derived", field: [18], msc: ["18G"], msc5: "18G15",
      proofs: [
        { id: "ext-classifies-extensions/connecting-morphism-of-hom-a", name: "Via connecting morphism of Hom(−, A)", constructions: ["ct:pullback"], premises: ["long-exact-sequence-derived-functors"], methods: ["ha:long-exact-sequence-argument"], idea: "An extension gives, through the long exact sequence of $\\operatorname{Hom}(-, A)$, the element δ(id<sub>A</sub>) of $\\operatorname{Ext}^{1}(C, A)$; conversely an element is realised as a pullback of the extension $0 \\to A \\to I \\to I/A \\to 0$ with I injective.", complexity: 4 },
      ],
      formula: String.raw`\operatorname{Ext}^{1}(C, A) \cong \{0 \to A \to E \to C \to 0\} / \cong`,
      text: "In an abelian category with enough injectives, the equivalence classes of extensions 0 → A → E → C → 0 correspond bijectively to the elements of Ext<sup>1</sup>(C, A); the split extension corresponds to 0.",
      short: "In an abelian category with enough injectives, the classes of extensions 0 → A → E → C → 0 correspond bijectively to Ext<sup>1</sup>(C, A), the split one to 0.",
      concepts: ["ext", "ct:exact-sequence", "ct:abelian-category", "injective-object"] },

    // ------------------------------------------------------------ 18G40, 18G80 Spectral sequences and derived categories
    { id: "spectral-sequence-filtered-complex", name: "Spectral sequence of a filtered complex", kind: "theorem", types: ["existence"], importance: 3, statementComplexity: 4, subarea: "triangulated", field: [18], msc: ["18G"], msc5: "18G40",
      proofs: [
        { id: "spectral-sequence-filtered-complex/exact-couple-of-the-filtration", name: "Via exact couple of the filtration", originalPaper: [{"authors":"W. S. Massey", "title":"Exact couples in algebraic topology (Parts I and II)", "journal":"Annals of Mathematics", "volume":"56", "pages":"363–396", "year":1952,"url":"https://doi.org/10.2307/1969805", "accessed":"2026-11-29"}], constructions: ["exact-couple"], year: 1952, people: ["william-s-massey"], yearNote: "Massey (1952); the first proof (Leray, Koszul) is not in the data.", premises: ["long-exact-homology-sequence"], idea: "The long exact cohomology sequences of the short exact sequences $0 \\to F^{p+1}C \\to F^{p}C \\to F^{p}C / F^{p+1}C \\to 0$ form an exact couple; its derived couples give the pages $E_{r}$, and for a filtration that is finite in each degree the pages become stationary and compute the graded pieces of the cohomology of C.", complexity: 4 },
      ],
      formula: String.raw`E_1^{p,q} = H^{p+q}\big(F^p C / F^{p+1} C\big) \Rightarrow H^{p+q}(C)`,
      text: "A filtration of a cochain complex C in an abelian category by subcomplexes F<sup>p</sup>C gives a spectral sequence whose E<sub>1</sub>-term is the cohomology of the graded pieces. If the filtration is finite in each degree, the spectral sequence converges to the cohomology of C.",
      short: "A filtration of a cochain complex C by subcomplexes gives a spectral sequence with E<sub>1</sub> = H(graded pieces), converging to H(C) if finite in each degree.",
      concepts: ["chain-complex", "homology", "spectral-sequence", "ct:abelian-category"],
      year: "1946/1950", yearNote: "Leray's notes (1946), Koszul's algebraic formulation (1947), Séminaire Cartan (1950–1951); exact couples by Massey (1952). Massey's exact couples (1952) give a later proof.", people: ["jean-leray", "jean-louis-koszul"] },
    { id: "spectral-sequence-double-complex", name: "Spectral sequences of a double complex", kind: "theorem", year: "1950/1956", yearNote: "Séminaire Cartan and Cartan and Eilenberg (1956).", types: ["existence"], importance: 2, statementComplexity: 4, subarea: "triangulated", field: [18], msc: ["18G"], msc5: "18G40",
      proofs: [
        { id: "spectral-sequence-double-complex/filtrations-by-columns", name: "Via filtrations by columns and by rows", premises: ["spectral-sequence-filtered-complex"], idea: "Each filtration of the total complex by columns or rows gives an exact couple; the filtration is finite in each degree, so the spectral sequence converges.", complexity: 4 },
      ],
      formula: String.raw`E_2^{p,q} = H^{p}_{\mathrm{I}} H^{q}_{\mathrm{II}}(C) \Rightarrow H^{p+q}(\operatorname{Tot} C)`,
      text: "A first-quadrant double complex has two spectral sequences, one for each filtration of its total complex, and both converge to the cohomology of the total complex.",
      short: "A first-quadrant double complex has two spectral sequences, one for each filtration of its total complex, both converging to the total cohomology.",
      concepts: ["double-complex", "spectral-sequence", "homology"] },
    { id: "grothendieck-spectral-sequence", name: "Grothendieck spectral sequence", kind: "theorem", types: ["existence"], importance: 3, statementComplexity: 5, subarea: "triangulated", field: [18], msc: ["18G"], msc5: "18G40",
      proofs: [
        { id: "grothendieck-spectral-sequence/cartan-eilenberg-resolution", name: "Via Cartan–Eilenberg resolution of F(I)", originalPaper: [{"authors":"Alexander Grothendieck", "title":"Sur quelques points d'algèbre homologique", "journal":"Tohoku Mathematical Journal", "volume":"9", "pages":"119–221", "year":1957,"url":"https://doi.org/10.2748/tmj/1178244839", "accessed":"2026-11-29"}], constructions: ["double-complex"], premises: ["cartan-eilenberg-resolutions", "spectral-sequence-double-complex", "derived-functors-well-defined"], methods: ["top:spectral-sequence-method"], idea: "Apply G to a Cartan–Eilenberg resolution of $F(I^{\\bullet})$ for an injective resolution $I^{\\bullet}$ of A; one spectral sequence of this double complex degenerates to R<sup>n</sup>(GF)(A), the other has the $E_{2}$-term shown.", complexity: 4, year: 1957, people: ["alexander-grothendieck"] },
        { id: "grothendieck-spectral-sequence/derived-categories", name: "Via composite of total derived functors", methods: ["top:spectral-sequence-method"], year: "196X", yearNote: "With the total derived functors of Verdier (1963).", premises: ["composition-of-derived-functors", "hypercohomology-spectral-sequences"], idea: "R(G ∘ F)(A) = RG(RF(A)) by the composition theorem; the first hypercohomology spectral sequence of G applied to the complex RF(A), whose cohomology objects are $R^{q}F(A)$, has $E_{2} = R^{p}G(R^{q}F(A))$ and converges to it.", complexity: 4 },
      ],
      formula: String.raw`E_2^{p,q} = R^{p}G\big(R^{q}F(A)\big) \Rightarrow R^{p+q}(G \circ F)(A)`,
      text: "Let F and G be left exact additive functors between abelian categories with enough injectives, such that F sends injective objects to objects on which the higher derived functors of G vanish. Then for every object A there is a convergent spectral sequence as shown.",
      short: "For left exact additive F, G between abelian categories with enough injectives, F sending injectives to G-acyclics: R<sup>p</sup>G R<sup>q</sup>F(A) ⇒ R<sup>p+q</sup>(GF)(A).",
      concepts: ["derived-functor", "spectral-sequence", "injective-object", "ct:abelian-category", "ct:exact-functor", "acyclic-object"],
      year: 1957, people: ["alexander-grothendieck"] },
    { id: "homotopy-category-triangulated", name: "Homotopy category of complexes is triangulated", kind: "theorem", year: "196X", yearNote: "Verdier (1963) and Puppe (1962).", types: ["property"], importance: 2, statementComplexity: 4, subarea: "triangulated", field: [18], msc: ["18G"], msc5: "18G80",
      proofs: [
        { id: "homotopy-category-triangulated/standard", name: "Standard proof", premises: [], idea: "The axioms are verified with explicit homotopies between mapping cones; the octahedral axiom uses the cones of a composite of two maps.", complexity: 4, fromDefinitions: true },
      ],
      text: "For an additive category, the category of chain complexes with homotopy classes of chain maps is a triangulated category: the shift is the translation functor, and the distinguished triangles are those isomorphic to the triangles of mapping cones.",
      short: "Over an additive category, the homotopy category of complexes is triangulated; the shift is the translation, and the mapping cones give the triangles.",
      concepts: ["triangulated-category", "chain-complex", "chain-homotopy", "mapping-cone", "homotopy-category"],
      people: ["jean-louis-verdier"] },
    { id: "derived-category-triangulated", name: "Derived category is triangulated", kind: "theorem", year: "196X", yearNote: "Verdier (1963).", types: ["existence"], importance: 2, statementComplexity: 5, subarea: "triangulated", field: [18], msc: ["18G"], msc5: "18G80",
      proofs: [
        { id: "derived-category-triangulated/verdier-quotient", name: "Via Verdier quotient by the acyclic complexes", premises: ["homotopy-category-triangulated", "long-exact-homology-sequence"], idea: "A map is a quasi-isomorphism exactly when its cone is acyclic, by the long exact homology sequence; the acyclic complexes form a thick triangulated subcategory, and the Verdier quotient by it is $D(A)$.", complexity: 4, people: ["jean-louis-verdier"] },
      ],
      text: "For an abelian category A, the derived category D(A), obtained from the homotopy category by inverting the quasi-isomorphisms, exists and is triangulated, and the localisation functor is exact. Every short exact sequence of complexes gives a distinguished triangle.",
      short: "The derived category of an abelian category is triangulated, its localization functor is exact, and short exact sequences give exact triangles.",
      concepts: ["derived-category", "triangulated-category", "quasi-isomorphism", "homotopy-category", "ct:exact-sequence"],
      people: ["jean-louis-verdier"] },
    // ------------------------------------------------------------ added 6 November 2026 (Todo B119)
    { id: "kunneth-formula", name: "Künneth formula", aliases: ["Künneth theorem"], kind: "theorem", types: ["formula"], importance: 3, statementComplexity: 4, subarea: "derived", field: [18, 55], msc: ["18G", "55U"], msc5: "18G15",
      proofs: [
        { id: "kunneth-formula/cycles-and-boundaries", name: "Via cycles and boundaries", year: "19XX", yearNote: "Algebraic Künneth formula with the torsion product (Čech 1935, Whitney 1938); in this form Cartan and Eilenberg (1956).", premises: ["long-exact-homology-sequence", "ca:structure-theorem-pid"], methods: ["ha:long-exact-sequence-argument"],
          idea: "Over a principal ideal domain the boundaries B of a complex P of free modules are free, by the structure theorem, so $0 \\to Z \\to P \\to B[-1] \\to 0$ splits in each degree and stays exact after tensoring with Q. Its long exact homology sequence, whose connecting map is induced by $B \\to Z$, gives the short exact sequence with the torsion term.", complexity: 3 },
      ],
      formula: String.raw`0 \to \bigoplus_{p+q=n} H_p(P) \otimes H_q(Q) \to H_n(P \otimes Q) \to \bigoplus_{p+q=n-1} \operatorname{Tor}_1^R\big(H_p(P), H_q(Q)\big) \to 0`,
      text: "For a complex P of free modules over a principal ideal domain R and any complex Q of R-modules, there is a natural short exact sequence relating the homology of the tensor product complex to the homology of the factors; it splits, but not naturally. Applied to singular chains it gives the Künneth theorem for the homology of a product of spaces.",
      short: "For complexes P, Q over a PID with P free, H<sub>n</sub>(P ⊗ Q) is naturally an extension of ⊕<sub>p+q=n−1</sub> Tor<sub>1</sub>(H<sub>p</sub>P, H<sub>q</sub>Q) by ⊕<sub>p+q=n</sub> H<sub>p</sub>P ⊗ H<sub>q</sub>Q, split non-naturally.",
      concepts: ["homology", "tor", "chain-complex", "ca:tensor-product", "ca:pid", "ca:free-module"],
      year: 1923, tags: { wiki: true, "thousand-plus": true }, yearNote: "Künneth proved the formula for Betti numbers (Math. Ann. 90, 1923) and for torsion numbers (Math. Ann. 91, 1924). Cartan and Eilenberg (1956) gave the algebraic form.", people: ["hermann-kunneth"] },
    { id: "dold-kan-correspondence", name: "Dold–Kan correspondence", kind: "theorem", types: ["correspondence"], importance: 3, statementComplexity: 4, subarea: "complexes", field: [18, 55], msc: ["18G", "55U"], msc5: "18G30",
      proofs: [
        { id: "dold-kan-correspondence/normalization-and-inverse", name: "Via normalization and its inverse", premises: [], fromDefinitions: true, year: 1958, people: ["albrecht-dold", "daniel-kan"],
          idea: "Construct the inverse functor $\\Gamma$ explicitly: $\\Gamma(C)_{n}$ is the sum of copies of $C_{k}$ indexed by the surjections $[n] \\to [k]$ of the simplex category, with faces defined by factorizations of maps in $\\Delta$; a combinatorial check of the simplicial identities shows that $N \\circ \\Gamma$ and $\\Gamma \\circ N$ are naturally isomorphic to the identities.", complexity: 4 },
      ],
      formula: String.raw`N : s\mathcal A \;\simeq\; \operatorname{Ch}_{\ge 0}(\mathcal A) : \Gamma`,
      text: "For an abelian category A, the normalized chain complex is an equivalence between simplicial objects in A and chain complexes concentrated in non-negative degrees; simplicial homotopy corresponds to chain homotopy, and the homotopy groups of a simplicial abelian group are the homology of its normalized complex.",
      short: "For an abelian category 𝒜, the normalized chain complex is an equivalence between simplicial objects in 𝒜 and chain complexes in degrees ≥ 0.",
      concepts: ["simplicial-object", "normalized-chain-complex", "chain-complex", "chain-homotopy", "ct:abelian-category", "ct:equivalence-of-categories"],
      year: 1958, people: ["albrecht-dold", "daniel-kan"] },
    { id: "eilenberg-zilber-theorem", name: "Eilenberg–Zilber theorem", kind: "theorem", types: ["formula"], importance: 2, statementComplexity: 4, subarea: "complexes", field: [18, 55], msc: ["18G", "55U"], msc5: "18G30",
      proofs: [
        { id: "eilenberg-zilber-theorem/acyclic-models", name: "Via acyclic models", premises: ["acyclic-models-theorem", "homotopic-maps-same-homology"], year: 1953, people: ["samuel-eilenberg", "joseph-a-zilber"],
          idea: "Both functors $(A, B) \\mapsto N(A \\otimes B)$ and $(A, B) \\mapsto N(A) \\otimes N(B)$ are free and acyclic on the models $\\mathbb{Z}[\\Delta^{p}] \\otimes \\mathbb{Z}[\\Delta^{q}]$; the method of acyclic models, a form of the comparison theorem, gives natural chain maps in both directions (Alexander–Whitney and the shuffle map), unique up to natural homotopy, whose composites are homotopic to the identities.", originalPaper: [{ authors: "Samuel Eilenberg and Joseph A. Zilber", title: "On Products of Complexes", journal: "American Journal of Mathematics", volume: "75", pages: "200", year: 1953, url: "https://doi.org/10.2307/2372629", accessed: "2026-11-22" }], complexity: 3 },
      ],
      formula: String.raw`N(A \otimes B) \simeq N(A) \otimes N(B)`,
      text: "For simplicial abelian groups A and B, the normalized complex of the degreewise tensor product A ⊗ B is naturally chain homotopy equivalent to the tensor product of the normalized complexes. For singular chains this gives C<sub>*</sub>(X × Y) ≃ C<sub>*</sub>(X) ⊗ C<sub>*</sub>(Y).",
      short: "For simplicial abelian groups A and B, N(A ⊗ B) is naturally chain homotopy equivalent to N(A) ⊗ N(B); hence C<sub>*</sub>(X × Y) ≃ C<sub>*</sub>(X) ⊗ C<sub>*</sub>(Y).",
      concepts: ["simplicial-object", "normalized-chain-complex", "chain-homotopy", "ca:tensor-product", "top:singular-chain-complex"],
      year: 1953, people: ["samuel-eilenberg", "joseph-a-zilber"], tags: { wiki: true, "thousand-plus": true } },
    { id: "exact-couple-spectral-sequence", name: "Exact couples give spectral sequences", kind: "theorem", types: ["existence"], importance: 2, statementComplexity: 4, subarea: "triangulated", field: [18], msc: ["18G"], msc5: "18G40",
      proofs: [
        { id: "exact-couple-spectral-sequence/derived-couple", name: "Via derived couple", premises: [], methods: ["ct:diagram-chasing"], fromDefinitions: true, year: 1952, people: ["william-s-massey"],
          idea: "Set $D' = i(D)$, E′ = H(E, jk), $i' = i$ restricted, $j'(i(x)) = [j(x)]$ and $k'[e] = k(e)$; a diagram chase shows that these maps are well defined and that the derived couple is again exact. Iterating gives the pages $E_{r}$ with differentials $d_{r}$.", complexity: 3 },
      ],
      formula: String.raw`E_{r+1} = H(E_r, d_r),\quad d_r = j \circ i^{-(r-1)} \circ k`,
      text: "Every exact couple (D, E, i, j, k) has a derived exact couple (i(D), H(E, jk), …); iterating gives a spectral sequence whose r-th page is the homology of the previous one. The spectral sequences of a filtered complex, of a double complex and the Serre spectral sequence arise in this way.",
      short: "Every exact couple has a derived exact couple, and iterating gives a spectral sequence whose page E<sub>r+1</sub> is the homology of E<sub>r</sub> with respect to d<sub>r</sub>.",
      concepts: ["exact-couple", "spectral-sequence"],
      year: 1952, people: ["william-s-massey"] },
    { id: "hypercohomology-spectral-sequences", name: "Hypercohomology spectral sequences", kind: "theorem", types: ["existence"], importance: 2, statementComplexity: 5, subarea: "triangulated", field: [18], msc: ["18G"], msc5: "18G40",
      proofs: [
        { id: "hypercohomology-spectral-sequences/cartan-eilenberg-double-complex", name: "Via Cartan–Eilenberg double complex", premises: ["cartan-eilenberg-resolutions", "spectral-sequence-double-complex"], year: 1956, people: ["henri-cartan", "samuel-eilenberg"],
          idea: "Apply F to a Cartan–Eilenberg resolution of the complex; the two filtrations of the resulting double complex give two spectral sequences converging to its total cohomology, which is the hypercohomology. The properties of Cartan–Eilenberg resolutions identify the $E_{2}$ and $E_{1}$ pages.", complexity: 4 },
      ],
      formula: String.raw`{}^{I}E_2^{p,q} = R^pF\big(H^q(C^\bullet)\big) \Rightarrow \mathbb R^{p+q}F(C^\bullet),\quad {}^{II}E_1^{p,q} = R^qF(C^p) \Rightarrow \mathbb R^{p+q}F(C^\bullet)`,
      text: "For a left exact functor F on an abelian category with enough injectives and a bounded below complex C<sup>•</sup>, there are two convergent spectral sequences from derived functors of F to the hypercohomology of C<sup>•</sup>. The second is the Hodge-to-de Rham (Frölicher) spectral sequence when C<sup>•</sup> is the de Rham complex.",
      short: "For left exact F with enough injectives and bounded below C<sup>•</sup>, two spectral sequences from derived functors of F converge to the hypercohomology of C<sup>•</sup>.",
      concepts: ["hypercohomology", "spectral-sequence", "derived-functor"],
      year: 1956, people: ["henri-cartan", "samuel-eilenberg"] },
    { id: "injectives-compute-derived-category", name: "Complexes of injectives compute the derived category", kind: "theorem", year: "1963/1966", yearNote: "Verdier's notes (1963); Hartshorne, Residues and Duality (1966).", types: ["correspondence"], importance: 2, statementComplexity: 5, subarea: "triangulated", field: [18], msc: ["18G"], msc5: "18G80",
      proofs: [
        { id: "injectives-compute-derived-category/resolutions-of-complexes", name: "Via resolutions of complexes", premises: ["cartan-eilenberg-resolutions", "cone-acyclic-iff-quasi-isomorphism"], people: ["jean-louis-verdier"],
          idea: "Every bounded below complex is quasi-isomorphic to the total complex of a Cartan–Eilenberg resolution, a bounded below complex of injectives. A quasi-isomorphism between bounded below complexes of injectives has an acyclic cone, which is a bounded below acyclic complex of injectives and therefore contractible; so the quasi-isomorphism is a homotopy equivalence.", complexity: 4 },
      ],
      formula: String.raw`K^+(\operatorname{Inj}\mathcal A) \xrightarrow{\ \sim\ } D^+(\mathcal A),\quad \operatorname{Hom}_{D}(X, I) = \operatorname{Hom}_{K}(X, I)`,
      text: "If an abelian category A has enough injectives, the functor from the homotopy category of bounded below complexes of injective objects to the bounded below derived category is an equivalence of triangulated categories; morphisms into a complex of injectives in D(A) are chain maps up to homotopy.",
      short: "With enough injectives, K<sup>+</sup>(Inj 𝒜) → D<sup>+</sup>(𝒜) is a triangulated equivalence; maps into a complex of injectives in D(𝒜) are chain maps up to homotopy.",
      concepts: ["homotopy-category", "derived-category", "injective-object", "triangulated-category"],
      people: ["jean-louis-verdier"] },
    { id: "total-derived-functor-existence", name: "Existence of total derived functors", kind: "theorem", year: "1963/1966", yearNote: "Verdier's notes (1963); Hartshorne, Residues and Duality (1966).", types: ["existence"], importance: 2, statementComplexity: 5, subarea: "triangulated", field: [18], msc: ["18G"], msc5: "18G80",
      proofs: [
        { id: "total-derived-functor-existence/injective-replacement", name: "Via injective replacement", premises: ["injectives-compute-derived-category", "derived-functors-well-defined"], people: ["jean-louis-verdier"],
          idea: "Define RF(X) = F(I) for a complex of injectives I quasi-isomorphic to X; by the equivalence K<sup>+</sup>(Inj A) ≃ D<sup>+</sup>(A) this is a well-defined exact functor with the universal property, and for an object X its cohomology is F applied to an injective resolution, the classical $R^{n}F(X)$.", complexity: 4 },
      ],
      formula: String.raw`RF(X) = F(I^\bullet),\quad X \xrightarrow{\ \mathrm{qis}\ } I^\bullet,\quad H^n(RF(X)) = R^nF(X)`,
      text: "Every additive functor F: A → B between abelian categories, where A has enough injectives, has a total right derived functor RF: D<sup>+</sup>(A) → D<sup>+</sup>(B), computed by injective resolutions of complexes; its cohomology objects are the classical right derived functors. Dually for left derived functors and projectives.",
      short: "If A has enough injectives, each additive functor F: A → B of abelian categories has a total derived functor RF: D<sup>+</sup>(A) → D<sup>+</sup>(B) with H<sup>n</sup>RF = R<sup>n</sup>F.",
      concepts: ["total-derived-functor", "derived-category", "derived-functor", "injective-object", "quasi-isomorphism"],
      people: ["jean-louis-verdier"] },
    { id: "ext-as-derived-hom", name: "Ext as morphisms in the derived category", kind: "theorem", year: "1963/1966", yearNote: "Verdier's notes (1963); Hartshorne, Residues and Duality (1966).", types: ["formula"], importance: 2, statementComplexity: 5, subarea: "triangulated", field: [18], msc: ["18G"], msc5: "18G80",
      proofs: [
        { id: "ext-as-derived-hom/injective-resolution", name: "Via injective resolution", premises: ["injectives-compute-derived-category", "derived-functors-well-defined"],
          idea: "Replace B by an injective resolution I; then $\\operatorname{Hom}_{D}(A, B[n]) = \\operatorname{Hom}_{K}(A, I[n])$, the n-th cohomology of the complex $\\operatorname{Hom}(A, I)$, which is $\\operatorname{Ext}^{n}(A, B)$ by the definition of derived functors.", complexity: 4 },
      ],
      formula: String.raw`\operatorname{Ext}^n_{\mathcal A}(A, B) \cong \operatorname{Hom}_{D(\mathcal A)}(A, B[n])`,
      text: "For objects A and B of an abelian category with enough injectives, the Ext groups are the morphism groups in the derived category from A to the shifts of B; the Yoneda product of extensions corresponds to composition.",
      short: "In an abelian category with enough injectives, Ext<sup>n</sup>(A, B) ≅ Hom<sub>D</sub>(A, B[n]), and the Yoneda product of extensions corresponds to composition.",
      concepts: ["ext", "derived-category"],
      people: ["jean-louis-verdier"] },
    { id: "composition-of-derived-functors", name: "Composition of total derived functors", kind: "theorem", year: "1963/1966", yearNote: "Verdier's notes (1963); Hartshorne, Residues and Duality (1966).", types: ["formula"], importance: 2, statementComplexity: 5, subarea: "triangulated", field: [18], msc: ["18G"], msc5: "18G80",
      proofs: [
        { id: "composition-of-derived-functors/acyclic-images", name: "Via images of injectives are acyclic", premises: ["total-derived-functor-existence", "acyclic-resolutions-compute-derived-functors"],
          idea: "For a complex of injectives I, RF(X) = F(I) is a complex of G-acyclic objects, so RG($F(I)$) = G(F(I)) because G-acyclic complexes compute RG; this is $R(G \\circ F)(X)$.", complexity: 4 },
      ],
      formula: String.raw`R(G \circ F) \cong RG \circ RF`,
      text: "Let F: A → B and G: B → C be left exact functors between abelian categories with enough injectives. If F maps injective objects to G-acyclic objects, then the total derived functor of G ∘ F is the composite of the total derived functors. The Grothendieck spectral sequence is the spectral sequence of this composite.",
      short: "For left exact functors F and G between abelian categories with enough injectives, if F maps injectives to G-acyclic objects, then R(G ∘ F) ≅ RG ∘ RF.",
      concepts: ["total-derived-functor", "acyclic-object", "injective-object"],
      people: ["jean-louis-verdier"] },
    { id: "heart-is-abelian", name: "The heart of a t-structure is abelian", kind: "theorem", types: ["property"], importance: 2, statementComplexity: 5, subarea: "triangulated", field: [18, 14], msc: ["18G", "14F"], msc5: "18G80",
      proofs: [
        { id: "heart-is-abelian/truncation-functors", name: "Via truncation functors", premises: [], fromDefinitions: true, year: 1982, people: ["alexander-beilinson", "joseph-bernstein", "pierre-deligne"],
          idea: "The axioms give truncation functors $\\tau_{\\le0}$ and $\\tau_{\\ge0}$ adjoint to the inclusions. For a morphism f in the heart, complete it to a triangle $X \\to Y \\to Z$; the kernel and cokernel of f are $\\tau_{\\ge0}(Z[-1])$ and $\\tau_{\\le0}(Z)$, and the octahedral axiom shows that image and coimage agree.", complexity: 4 },
      ],
      text: "The heart D<sup>≤0</sup> ∩ D<sup>≥0</sup> of a t-structure on a triangulated category is an abelian category, its short exact sequences are the distinguished triangles with all three vertices in the heart, and there are cohomological functors H<sup>n</sup> from the triangulated category to the heart. Examples: the standard t-structure on D(A) with heart A, and perverse sheaves.",
      short: "The heart of a t-structure is abelian, its short exact sequences are the distinguished triangles inside it, and cohomological functors H<sup>n</sup> map to it.",
      concepts: ["t-structure", "triangulated-category", "ct:abelian-category"],
      year: 1982, people: ["alexander-beilinson", "joseph-bernstein", "pierre-deligne"] },
    // ------------------------------------------------------------ added 9 November 2026 (B119): Wikipedia "List of theorems"
    { id: "acyclic-models-theorem", name: "Acyclic models theorem", kind: "theorem", types: ["existence", "uniqueness"], importance: 2, statementComplexity: 4, subarea: "complexes", field: [18, 55], msc: ["18G", "55N"], msc5: "18G35",
      proofs: [
        { id: "acyclic-models-theorem/inductive-construction-on-models", name: "Via inductive construction on the models", premises: ["comparison-theorem"], year: 1953, people: ["samuel-eilenberg", "saunders-mac-lane"],
          idea: "Define the natural chain map degree by degree: on a model M the image of the canonical generator in $F_{n}(M)$ is chosen with the right boundary, which is possible because G is acyclic on M, and freeness extends it naturally to all objects. A homotopy between two such maps is built in the same way; this is the comparison theorem with models in place of projective resolutions.", complexity: 3 },
      ],
      text: "Let F and G be functors from a category with a set of models to non-negatively graded chain complexes, with F free on the models and G acyclic on the models. Then every natural transformation H<sub>0</sub>F → H<sub>0</sub>G is induced by a natural chain map F → G, unique up to natural chain homotopy. It gives the Eilenberg–Zilber theorem, the homotopy invariance of singular homology and the cup product.",
      short: "For functors F, G to chain complexes, F free and G acyclic on models, each natural map H<sub>0</sub>F → H<sub>0</sub>G comes from a natural chain map unique up to homotopy.",
      concepts: ["chain-complex", "chain-map", "chain-homotopy", "ct:functor", "ct:natural-transformation", "homology"],
      year: 1953, people: ["samuel-eilenberg", "saunders-mac-lane"], tags: { wiki: true, "thousand-plus": true } },
    { id: "eilenberg-ganea-theorem", name: "Eilenberg–Ganea theorem", kind: "theorem", types: ["formula"], importance: 2, statementComplexity: 4, subarea: "derived", field: [18, 20, 55], msc: ["18G", "20J", "55P"], msc5: "18G20",
      proofs: [
        { id: "eilenberg-ganea-theorem/killing-homotopy-in-the-top-dimension", name: "By building a K(G, 1) of dimension n", premises: ["top:hurewicz-theorem", "top:whitehead-theorem"], year: 1957, people: ["samuel-eilenberg", "tudor-ganea"],
          idea: "Take the $(n - 1)$-skeleton of a $K(G, 1)$ and attach n-cells to kill $\\pi_{n-1}$ of its universal cover, which by Hurewicz is $H_{n-1}$ of the cover; cohomological dimension n makes the resulting module of cycles projective, so after adding a free summand by an Eilenberg swindle the n-dimensional complex has no higher homology in its universal cover. By Hurewicz and Whitehead it is aspherical, a $K(G, 1)$.", originalPaper: [{ authors: "Samuel Eilenberg and Tudor Ganea", title: "On the Lusternik–Schnirelmann category of abstract groups", journal: "Annals of Mathematics", volume: "65", pages: "517–518", year: 1957, url: "https://doi.org/10.2307/1970062", accessed: "2026-11-22" }], complexity: 4 },
      ],
      formula: String.raw`\operatorname{cd} G = n \ge 3 \;\Rightarrow\; \operatorname{gd} G = n`,
      text: "For a group G of cohomological dimension n ≥ 3, the geometric dimension (the least dimension of a CW model of the classifying space K(G, 1)) is also n. For n = 1 the equality holds by Stallings and Swan; whether it holds for n = 2 is the Eilenberg–Ganea problem.",
      short: "For a group G of cohomological dimension n ≥ 3, the least dimension of a CW complex that is a K(G, 1) is also n.",
      concepts: ["gt:group-cohomology", "top:eilenberg-maclane-space", "top:cw-complex"],
      year: 1957, people: ["samuel-eilenberg", "tudor-ganea"], tags: { wiki: true } },
  ],
};
