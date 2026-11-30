// Data of the theorem graph (theorems.html): theorems, lemmas, corollaries and conjectures of homological algebra, MSC 2020
// 18G. In English. Moved on 4 November 2026 from ../../category-theory/data/theorem-graph.js (user: homological algebra is
// an area of its own); all fields are unchanged, except that `area` is now one of the groupings in `groupAreas` (one sector each; the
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

  // areas: as in the concept graph of the folder (same sectors and colours)
  areas: {
    basic: "Results from other areas without a home folder yet",
    complexes: "18G35 Chain complexes and homology",
    derived: "18G05–18G20 Resolutions, derived functors, Ext and Tor",
    triangulated: "18G40, 18G80 Spectral sequences and derived categories",
  },
  groupAreas: ["complexes", "derived", "triangulated"],

  kinds: { axiom: "Axiom", theorem: "Theorem", lemma: "Lemma", corollary: "Corollary", conjecture: "Conjecture" },

  theorems: [
    // ------------------------------------------------------------ 18G35 Chain complexes and homology
    { id: "long-exact-homology-sequence", name: "Long exact homology sequence", kind: "theorem", importance: 3, area: "complexes", field: [18], msc: ["18G"], msc5: "18G35",
      proofs: [
        { id: "long-exact-homology-sequence/snake-lemma", name: "Snake lemma", premises: ["ct:snake-lemma"], idea: "Apply the snake lemma to the maps induced by the differentials between the cokernels of the boundaries and the kernels in the next degree; its connecting morphism is δ." },
        { id: "long-exact-homology-sequence/direct-diagram-chase", name: "Direct diagram chase", premises: ["ct:member-chasing"], methods: ["ct:diagram-chasing"], idea: "Define δ[c] by lifting a cycle c of C to B, applying the differential and pulling the result back to a cycle of A; check well-definedness and exactness at each of the three places by a diagram chase." },
      ],
      formula: String.raw`\cdots \to H_n(A) \to H_n(B) \to H_n(C) \xrightarrow{\ \delta\ } H_{n-1}(A) \to \cdots`,
      text: "A short exact sequence 0 → A → B → C → 0 of chain complexes in an abelian category gives a long exact sequence of homology objects with natural connecting morphisms δ.",
      concepts: ["chain-complex", "homology", "ct:exact-sequence"] },
    { id: "homotopic-maps-same-homology", name: "Homotopic maps induce the same map on homology", kind: "lemma", importance: 1, area: "complexes", field: [18], msc: ["18G"], msc5: "18G35",
      proofs: [
        { id: "homotopic-maps-same-homology/standard", name: "Standard proof", premises: [], idea: "On a cycle z the difference f(z) − g(z) = d(s(z)) is a boundary.", fromDefinitions: true },
      ],
      foundation: true,
      formula: String.raw`f - g = d s + s d \;\Rightarrow\; H_n(f) = H_n(g)`,
      text: "Chain homotopic maps of chain complexes induce the same morphisms on homology; a chain homotopy equivalence is a quasi-isomorphism.",
      concepts: ["chain-homotopy", "homology", "quasi-isomorphism"] },
    { id: "cone-acyclic-iff-quasi-isomorphism", name: "A chain map is a quasi-isomorphism if and only if its cone is acyclic", kind: "lemma", importance: 1, area: "complexes", field: [18], msc: ["18G"], msc5: "18G35",
      proofs: [
        { id: "cone-acyclic-iff-quasi-isomorphism/long-exact-sequence", name: "Long exact sequence of the cone", premises: ["long-exact-homology-sequence"], methods: ["ha:long-exact-sequence-argument"], idea: "The short exact sequence 0 → D → cone(f) → C[−1] → 0 gives a long exact homology sequence whose connecting morphism is H(f), up to sign. Its terms H<sub>n</sub>(cone f) vanish for all n exactly when every H<sub>n</sub>(f) is an isomorphism." },
      ],
      formula: String.raw`\cdots \to H_n(D) \to H_n(\operatorname{cone} f) \to H_{n-1}(C) \xrightarrow{\ H_{n-1}(f)\ } H_{n-1}(D) \to \cdots`,
      text: "A chain map f: C → D of chain complexes in an abelian category is a quasi-isomorphism if and only if its mapping cone has zero homology in every degree.",
      concepts: ["mapping-cone", "quasi-isomorphism", "homology"] },

    // ------------------------------------------------------------ 18G05–18G20 Resolutions, derived functors, Ext and Tor
    { id: "comparison-theorem", name: "Comparison theorem", kind: "theorem", importance: 2, area: "derived", field: [18], msc: ["18G"], msc5: "18G10",
      proofs: [
        { id: "comparison-theorem/standard", name: "Standard proof", premises: ["ct:abelian-epi-pullback"], idea: "Construct the chain map and the homotopy degree by degree. At each step the map to be extended vanishes on the image of the previous differential, so it factors through the cokernel of that differential; by exactness of the resolution and the factorisation through the image in an abelian category, this cokernel embeds into the next term of the resolution, and injectivity of the target extends the map along this monomorphism." },
      ],
      text: "Every morphism A → B extends to a chain map from any resolution of A to an injective resolution of B, and any two such extensions are chain homotopic. Dually for projective resolutions.",
      concepts: ["resolution", "injective-object", "chain-homotopy"] },
    { id: "horseshoe-lemma", name: "Horseshoe lemma", kind: "lemma", importance: 2, area: "derived", field: [18], msc: ["18G"], msc5: "18G10",
      proofs: [
        { id: "horseshoe-lemma/extension-degree-by-degree", name: "Extension degree by degree", premises: ["ct:snake-lemma"], idea: "Extend A → I<sub>A</sub><sup>0</sup> to B by injectivity and combine it with B → C → I<sub>C</sub><sup>0</sup>; the snake lemma shows that the cokernels again form a short exact sequence, and one continues by induction.", year: 1956, who: "Cartan and Eilenberg" },
      ],
      formula: String.raw`I_B^n = I_A^n \oplus I_C^n`,
      text: "For a short exact sequence 0 → A → B → C → 0 and injective resolutions of A and C, there is an injective resolution of B by the direct sums of the given terms, fitting into a short exact sequence of resolutions.",
      concepts: ["resolution", "injective-object", "ct:exact-sequence"],
      year: 1956, who: "Cartan and Eilenberg" },
    { id: "derived-functors-well-defined", name: "Existence and uniqueness of derived functors", kind: "theorem", importance: 3, area: "derived", field: [18], msc: ["18G"], msc5: "18G10",
      proofs: [
        { id: "derived-functors-well-defined/comparison-of-injective", name: "Comparison of injective resolutions", premises: ["comparison-theorem", "homotopic-maps-same-homology"], idea: "Two injective resolutions are chain homotopy equivalent by the comparison theorem; additive functors preserve chain homotopies, so the homology of F applied to them is canonically isomorphic.", year: 1956, who: "Cartan and Eilenberg" },
        { id: "derived-functors-well-defined/total-derived-functor", name: "Total derived functor on the derived category", premises: ["derived-category-triangulated", "comparison-theorem"], idea: "Every bounded below complex is quasi-isomorphic to a bounded below complex of injectives, and the argument of the comparison theorem shows that quasi-isomorphisms between such complexes are homotopy equivalences; so RF, defined by applying F to such a replacement, is well defined, and R<sup>i</sup>F is its i-th cohomology.", who: "Verdier" },
      ],
      formula: String.raw`R^{i}F(A) = H^{i}\big(F(I^{\bullet})\big)`,
      text: "In an abelian category with enough injectives, the right derived functors R<sup>i</sup>F of an additive left exact functor F are well defined up to canonical isomorphism, independent of the chosen injective resolutions, and R<sup>0</sup>F ≅ F.",
      concepts: ["derived-functor", "resolution", "injective-object", "ct:exact-functor"],
      year: 1956, who: "Cartan and Eilenberg" },
    { id: "long-exact-sequence-derived-functors", name: "Long exact sequence of derived functors", kind: "theorem", importance: 2, area: "derived", field: [18], msc: ["18G"], msc5: "18G10",
      proofs: [
        { id: "long-exact-sequence-derived-functors/horseshoe-lemma", name: "Horseshoe lemma", premises: ["horseshoe-lemma", "long-exact-homology-sequence", "derived-functors-well-defined"], idea: "The horseshoe lemma gives a short exact sequence of injective resolutions that is split in each degree, so it stays exact after applying F; the long exact homology sequence of the result is the required sequence.", year: 1956, who: "Cartan and Eilenberg" },
        { id: "long-exact-sequence-derived-functors/distinguished-triangles", name: "Distinguished triangles", premises: ["derived-category-triangulated", "derived-functors-well-defined"], idea: "The short exact sequence gives a distinguished triangle A → B → C → A[1] in the derived category; the total derived functor RF, computed on injective replacements, sends it to a distinguished triangle, and the cohomology of a distinguished triangle is a long exact sequence.", who: "Verdier" },
      ],
      formula: String.raw`0 \to FA \to FB \to FC \xrightarrow{\ \delta\ } R^{1}F(A) \to R^{1}F(B) \to \cdots`,
      text: "For a left exact additive functor F on an abelian category with enough injectives, every short exact sequence 0 → A → B → C → 0 gives a long exact sequence of right derived functors with natural connecting morphisms.",
      concepts: ["derived-functor", "ct:exact-sequence", "ct:exact-functor"],
      year: 1956, who: "Cartan and Eilenberg" },
    { id: "derived-functors-universal-delta-functor", name: "Derived functors are universal δ-functors", kind: "theorem", importance: 2, area: "derived", field: [18], msc: ["18G"], msc5: "18G10",
      proofs: [
        { id: "derived-functors-universal-delta-functor/effaceability-and-dimension", name: "Effaceability and dimension shifting", premises: ["long-exact-sequence-derived-functors"], methods: ["ha:dimension-shifting"], idea: "The long exact sequences make the derived functors a δ-functor whose higher terms vanish on injective objects; such an effaceable δ-functor is universal by dimension shifting along 0 → A → I → A/I → 0.", year: 1957, who: "Grothendieck" },
      ],
      text: "The right derived functors of a left exact functor form a universal cohomological δ-functor: every other δ-functor receives a unique morphism extending a given transformation in degree 0. Any δ-functor whose higher terms vanish on injectives is isomorphic to it.",
      concepts: ["derived-functor", "injective-object", "delta-functor"],
      year: 1957, who: "Grothendieck" },
    { id: "cartan-eilenberg-resolutions", name: "Cartan–Eilenberg resolutions", kind: "lemma", importance: 1, area: "derived", field: [18], msc: ["18G"], msc5: "18G10",
      proofs: [
        { id: "cartan-eilenberg-resolutions/horseshoe-lemma-for-boundaries", name: "Horseshoe lemma for boundaries, cycles and cohomology", premises: ["horseshoe-lemma"], idea: "Choose injective resolutions of the boundaries and the cohomology objects and build those of the cycles and the terms with the horseshoe lemma, applied to 0 → B → Z → H → 0 and 0 → Z → C → B → 0." },
      ],
      text: "In an abelian category with enough injectives every bounded below cochain complex has a Cartan–Eilenberg resolution: a double complex of injectives whose rows resolve the terms, the boundaries, the cycles and the cohomology of the complex.",
      concepts: ["resolution", "chain-complex", "injective-object"],
      year: 1956, who: "Cartan and Eilenberg" },
    { id: "acyclic-resolutions-compute-derived-functors", name: "Acyclic resolutions compute derived functors", kind: "theorem", importance: 2, area: "derived", field: [18], msc: ["18G"], msc5: "18G10",
      proofs: [
        { id: "acyclic-resolutions-compute-derived-functors/dimension-shifting", name: "Dimension shifting", premises: ["long-exact-sequence-derived-functors"], methods: ["ha:dimension-shifting"], idea: "Split the resolution into short exact sequences 0 → K<sup>i</sup> → J<sup>i</sup> → K<sup>i+1</sup> → 0. Their long exact sequences of derived functors, with R<sup>j</sup>F(J<sup>i</sup>) = 0 for j > 0, give R<sup>j</sup>F(K<sup>i+1</sup>) ≅ R<sup>j+1</sup>F(K<sup>i</sup>) for j ≥ 1 and identify R<sup>1</sup>F(K<sup>i</sup>) with the cokernel of F(J<sup>i</sup>) → F(K<sup>i+1</sup>); by induction this is the cohomology of F(J<sup>•</sup>)." },
      ],
      formula: String.raw`R^i F(A) \cong H^i\big(F(J^{\bullet})\big)`,
      text: "Let F be a left exact additive functor on an abelian category with enough injectives. For every resolution 0 → A → J<sup>0</sup> → J<sup>1</sup> → ⋯ of A by F-acyclic objects, the derived functors of F are the cohomology of F applied to it.",
      concepts: ["acyclic-object", "resolution", "derived-functor"] },
    { id: "ext-tor-balanced", name: "Balance of Ext and Tor", kind: "theorem", importance: 2, area: "derived", field: [18], msc: ["18G"], msc5: "18G15",
      proofs: [
        { id: "ext-tor-balanced/universal-delta-functors", name: "Universal δ-functors", premises: ["derived-functors-universal-delta-functor"], idea: "Both families are δ-functors in A with the same value Hom(A, B) in degree 0 and vanish on projective A in positive degrees; by universality they are isomorphic." },
        { id: "ext-tor-balanced/double-complex", name: "Double complex", premises: ["spectral-sequence-double-complex"], methods: ["top:spectral-sequence-method"], idea: "For a projective resolution P of A and an injective resolution I of B, the double complex Hom(P, I) has exact rows and columns away from the edges; both spectral sequences degenerate, so both one-sided computations agree with the cohomology of the total complex (Weibel 2.7 uses the acyclic assembly lemma instead).", year: 1956, who: "Cartan and Eilenberg" },
      ],
      formula: String.raw`\operatorname{Ext}^{n}(A, B) \cong R^{n}\operatorname{Hom}(A, -)(B) \cong R^{n}\operatorname{Hom}(-, B)(A)`,
      text: "For modules A and B, the groups Ext<sup>n</sup>(A, B) can be computed by an injective resolution of B or by a projective resolution of A, with the same result; similarly Tor<sub>n</sub>(A, B) can be computed by resolving either variable.",
      concepts: ["ext", "tor", "resolution", "ca:module"],
      year: 1956, who: "Cartan and Eilenberg" },
    { id: "ext-classifies-extensions", name: "Ext<sup>1</sup> classifies extensions", kind: "theorem", importance: 3, area: "derived", field: [18], msc: ["18G"], msc5: "18G15",
      proofs: [
        { id: "ext-classifies-extensions/connecting-morphism-of-hom-a", name: "Connecting morphism of Hom(−, A)", premises: ["long-exact-sequence-derived-functors"], methods: ["ha:long-exact-sequence-argument"], idea: "An extension gives, through the long exact sequence of Hom(−, A), the element δ(id<sub>A</sub>) of Ext<sup>1</sup>(C, A); conversely an element is realised as a pullback of the extension 0 → A → I → I/A → 0 with I injective." },
      ],
      formula: String.raw`\operatorname{Ext}^{1}(C, A) \cong \{0 \to A \to E \to C \to 0\} / \cong`,
      text: "In an abelian category with enough injectives, the equivalence classes of extensions 0 → A → E → C → 0 correspond bijectively to the elements of Ext<sup>1</sup>(C, A); the split extension corresponds to 0.",
      concepts: ["ext", "ct:exact-sequence"] },

    // ------------------------------------------------------------ 18G40, 18G80 Spectral sequences and derived categories
    { id: "spectral-sequence-filtered-complex", name: "Spectral sequence of a filtered complex", kind: "theorem", importance: 3, area: "triangulated", field: [18], msc: ["18G"], msc5: "18G40",
      proofs: [
        { id: "spectral-sequence-filtered-complex/exact-couple-of-the-filtration", name: "Exact couple of the filtration", premises: ["long-exact-homology-sequence"], idea: "The long exact cohomology sequences of the short exact sequences 0 → F<sup>p+1</sup>C → F<sup>p</sup>C → F<sup>p</sup>C / F<sup>p+1</sup>C → 0 form an exact couple; its derived couples give the pages E<sub>r</sub>, and for a filtration that is finite in each degree the pages become stationary and compute the graded pieces of the cohomology of C." },
      ],
      formula: String.raw`E_1^{p,q} = H^{p+q}\big(F^p C / F^{p+1} C\big) \Rightarrow H^{p+q}(C)`,
      text: "A filtration of a cochain complex C in an abelian category by subcomplexes F<sup>p</sup>C gives a spectral sequence whose E<sub>1</sub>-term is the cohomology of the graded pieces. If the filtration is finite in each degree, the spectral sequence converges to the cohomology of C.",
      concepts: ["chain-complex", "homology", "spectral-sequence"],
      year: 1950, who: "Massey (exact couples), Koszul, Leray" },
    { id: "spectral-sequence-double-complex", name: "Spectral sequences of a double complex", kind: "theorem", importance: 2, area: "triangulated", field: [18], msc: ["18G"], msc5: "18G40",
      proofs: [
        { id: "spectral-sequence-double-complex/filtrations-by-columns", name: "Filtrations by columns and by rows", premises: ["spectral-sequence-filtered-complex"], idea: "Each filtration of the total complex by columns or rows gives an exact couple; the filtration is finite in each degree, so the spectral sequence converges." },
      ],
      formula: String.raw`E_2^{p,q} = H^{p}_{\mathrm{I}} H^{q}_{\mathrm{II}}(C) \Rightarrow H^{p+q}(\operatorname{Tot} C)`,
      text: "A first-quadrant double complex has two spectral sequences, one for each filtration of its total complex, and both converge to the cohomology of the total complex.",
      concepts: ["double-complex", "spectral-sequence", "homology"] },
    { id: "grothendieck-spectral-sequence", name: "Grothendieck spectral sequence", kind: "theorem", importance: 3, area: "triangulated", field: [18], msc: ["18G"], msc5: "18G40",
      proofs: [
        { id: "grothendieck-spectral-sequence/cartan-eilenberg-resolution", name: "Cartan–Eilenberg resolution of F(I)", premises: ["cartan-eilenberg-resolutions", "spectral-sequence-double-complex", "derived-functors-well-defined"], methods: ["top:spectral-sequence-method"], idea: "Apply G to a Cartan–Eilenberg resolution of F(I<sup>•</sup>) for an injective resolution I<sup>•</sup> of A; one spectral sequence of this double complex degenerates to R<sup>n</sup>(GF)(A), the other has the E<sub>2</sub>-term shown.", year: 1957, who: "Grothendieck" },
        { id: "grothendieck-spectral-sequence/derived-categories", name: "Composite of total derived functors", premises: ["composition-of-derived-functors", "hypercohomology-spectral-sequences"], idea: "R(G ∘ F)(A) = RG(RF(A)) by the composition theorem; the first hypercohomology spectral sequence of G applied to the complex RF(A), whose cohomology objects are R<sup>q</sup>F(A), has E<sub>2</sub> = R<sup>p</sup>G(R<sup>q</sup>F(A)) and converges to it." },
      ],
      formula: String.raw`E_2^{p,q} = R^{p}G\big(R^{q}F(A)\big) \Rightarrow R^{p+q}(G \circ F)(A)`,
      text: "Let F and G be left exact additive functors between abelian categories with enough injectives, such that F sends injective objects to objects on which the higher derived functors of G vanish. Then for every object A there is a convergent spectral sequence as shown.",
      concepts: ["derived-functor", "spectral-sequence", "injective-object"],
      year: 1957, who: "Grothendieck" },
    { id: "homotopy-category-triangulated", name: "Homotopy category of complexes is triangulated", kind: "theorem", importance: 2, area: "triangulated", field: [18], msc: ["18G"], msc5: "18G80",
      proofs: [
        { id: "homotopy-category-triangulated/standard", name: "Standard proof", premises: [], idea: "The axioms are verified with explicit homotopies between mapping cones; the octahedral axiom uses the cones of a composite of two maps.", fromDefinitions: true },
      ],
      text: "For an additive category, the category of chain complexes with homotopy classes of chain maps is a triangulated category: the shift is the translation functor, and the distinguished triangles are those isomorphic to the triangles of mapping cones.",
      concepts: ["triangulated-category", "chain-complex", "chain-homotopy", "mapping-cone", "homotopy-category"],
      who: "Verdier" },
    { id: "derived-category-triangulated", name: "Derived category is triangulated", kind: "theorem", importance: 2, area: "triangulated", field: [18], msc: ["18G"], msc5: "18G80",
      proofs: [
        { id: "derived-category-triangulated/verdier-quotient", name: "Verdier quotient by the acyclic complexes", premises: ["homotopy-category-triangulated", "long-exact-homology-sequence"], idea: "A map is a quasi-isomorphism exactly when its cone is acyclic, by the long exact homology sequence; the acyclic complexes form a thick triangulated subcategory, and the Verdier quotient by it is D(A).", who: "Verdier" },
      ],
      text: "For an abelian category A, the derived category D(A), obtained from the homotopy category by inverting the quasi-isomorphisms, exists and is triangulated, and the localisation functor is exact. Every short exact sequence of complexes gives a distinguished triangle.",
      concepts: ["derived-category", "triangulated-category", "quasi-isomorphism", "homotopy-category"],
      who: "Verdier" },
    // ------------------------------------------------------------ added 6 November 2026 (Todo B119)
    { id: "kunneth-formula", name: "Künneth formula", kind: "theorem", importance: 3, area: "derived", field: [18, 55], msc: ["18G", "55U"], msc5: "18G15",
      proofs: [
        { id: "kunneth-formula/cycles-and-boundaries", name: "Cycles and boundaries", premises: ["long-exact-homology-sequence", "ca:structure-theorem-pid"], methods: ["ha:long-exact-sequence-argument"],
          idea: "Over a principal ideal domain the boundaries B of a complex P of free modules are free, by the structure theorem, so 0 → Z → P → B[−1] → 0 splits in each degree and stays exact after tensoring with Q. Its long exact homology sequence, whose connecting map is induced by B → Z, gives the short exact sequence with the torsion term." },
      ],
      formula: String.raw`0 \to \bigoplus_{p+q=n} H_p(P) \otimes H_q(Q) \to H_n(P \otimes Q) \to \bigoplus_{p+q=n-1} \operatorname{Tor}_1^R\big(H_p(P), H_q(Q)\big) \to 0`,
      text: "For a complex P of free modules over a principal ideal domain R and any complex Q of R-modules, there is a natural short exact sequence relating the homology of the tensor product complex to the homology of the factors; it splits, but not naturally. Applied to singular chains it gives the Künneth theorem for the homology of a product of spaces.",
      concepts: ["homology", "tor", "chain-complex", "ca:tensor-product", "ca:pid"],
      year: 1923, who: "Künneth; Cartan and Eilenberg (1956), algebraic form" },
    { id: "dold-kan-correspondence", name: "Dold–Kan correspondence", kind: "theorem", importance: 3, area: "complexes", field: [18, 55], msc: ["18G", "55U"], msc5: "18G30",
      proofs: [
        { id: "dold-kan-correspondence/normalization-and-inverse", name: "Normalization and its inverse", premises: [], fromDefinitions: true, year: 1958, who: "Dold; Kan",
          idea: "Construct the inverse functor Γ explicitly: Γ(C)<sub>n</sub> is the sum of copies of C<sub>k</sub> indexed by the surjections [n] → [k] of the simplex category, with faces defined by factorizations of maps in Δ; a combinatorial check of the simplicial identities shows that N ∘ Γ and Γ ∘ N are naturally isomorphic to the identities." },
      ],
      formula: String.raw`N : s\mathcal A \;\simeq\; \operatorname{Ch}_{\ge 0}(\mathcal A) : \Gamma`,
      text: "For an abelian category A, the normalized chain complex is an equivalence between simplicial objects in A and chain complexes concentrated in non-negative degrees; simplicial homotopy corresponds to chain homotopy, and the homotopy groups of a simplicial abelian group are the homology of its normalized complex.",
      concepts: ["simplicial-object", "normalized-chain-complex", "chain-complex", "chain-homotopy", "ct:abelian-category"],
      year: 1958, who: "Dold; Kan" },
    { id: "eilenberg-zilber-theorem", name: "Eilenberg–Zilber theorem", kind: "theorem", importance: 2, area: "complexes", field: [18, 55], msc: ["18G", "55U"], msc5: "18G30",
      proofs: [
        { id: "eilenberg-zilber-theorem/acyclic-models", name: "Acyclic models", premises: ["comparison-theorem", "homotopic-maps-same-homology"], year: 1953, who: "Eilenberg and Zilber",
          idea: "Both functors (A, B) ↦ N(A ⊗ B) and (A, B) ↦ N(A) ⊗ N(B) are free and acyclic on the models ℤ[Δ<sup>p</sup>] ⊗ ℤ[Δ<sup>q</sup>]; the method of acyclic models, a form of the comparison theorem, gives natural chain maps in both directions (Alexander–Whitney and the shuffle map), unique up to natural homotopy, whose composites are homotopic to the identities." },
      ],
      formula: String.raw`N(A \otimes B) \simeq N(A) \otimes N(B)`,
      text: "For simplicial abelian groups A and B, the normalized complex of the degreewise tensor product A ⊗ B is naturally chain homotopy equivalent to the tensor product of the normalized complexes. For singular chains this gives C<sub>*</sub>(X × Y) ≃ C<sub>*</sub>(X) ⊗ C<sub>*</sub>(Y).",
      concepts: ["simplicial-object", "normalized-chain-complex", "chain-homotopy", "ca:tensor-product"],
      year: 1953, who: "Eilenberg and Zilber" },
    { id: "exact-couple-spectral-sequence", name: "Exact couples give spectral sequences", kind: "theorem", importance: 2, area: "triangulated", field: [18], msc: ["18G"], msc5: "18G40",
      proofs: [
        { id: "exact-couple-spectral-sequence/derived-couple", name: "Derived couple", premises: [], methods: ["ct:diagram-chasing"], fromDefinitions: true, year: 1952, who: "Massey",
          idea: "Set D′ = i(D), E′ = H(E, jk), i′ = i restricted, j′(i(x)) = [j(x)] and k′[e] = k(e); a diagram chase shows that these maps are well defined and that the derived couple is again exact. Iterating gives the pages E<sub>r</sub> with differentials d<sub>r</sub>." },
      ],
      formula: String.raw`E_{r+1} = H(E_r, d_r),\quad d_r = j \circ i^{-(r-1)} \circ k`,
      text: "Every exact couple (D, E, i, j, k) has a derived exact couple (i(D), H(E, jk), …); iterating gives a spectral sequence whose r-th page is the homology of the previous one. The spectral sequences of a filtered complex, of a double complex and the Serre spectral sequence arise in this way.",
      concepts: ["exact-couple", "spectral-sequence"],
      year: 1952, who: "Massey" },
    { id: "hypercohomology-spectral-sequences", name: "Hypercohomology spectral sequences", kind: "theorem", importance: 2, area: "triangulated", field: [18], msc: ["18G"], msc5: "18G40",
      proofs: [
        { id: "hypercohomology-spectral-sequences/cartan-eilenberg-double-complex", name: "Cartan–Eilenberg double complex", premises: ["cartan-eilenberg-resolutions", "spectral-sequence-double-complex"], year: 1956, who: "Cartan and Eilenberg",
          idea: "Apply F to a Cartan–Eilenberg resolution of the complex; the two filtrations of the resulting double complex give two spectral sequences converging to its total cohomology, which is the hypercohomology. The properties of Cartan–Eilenberg resolutions identify the E<sub>2</sub> and E<sub>1</sub> pages." },
      ],
      formula: String.raw`{}^{I}E_2^{p,q} = R^pF\big(H^q(C^\bullet)\big) \Rightarrow \mathbb R^{p+q}F(C^\bullet),\quad {}^{II}E_1^{p,q} = R^qF(C^p) \Rightarrow \mathbb R^{p+q}F(C^\bullet)`,
      text: "For a left exact functor F on an abelian category with enough injectives and a bounded below complex C<sup>•</sup>, there are two convergent spectral sequences from derived functors of F to the hypercohomology of C<sup>•</sup>. The second is the Hodge-to-de Rham (Frölicher) spectral sequence when C<sup>•</sup> is the de Rham complex.",
      concepts: ["hypercohomology", "spectral-sequence", "derived-functor"],
      year: 1956, who: "Cartan and Eilenberg" },
    { id: "injectives-compute-derived-category", name: "Complexes of injectives compute the derived category", kind: "lemma", importance: 2, area: "triangulated", field: [18], msc: ["18G"], msc5: "18G80",
      proofs: [
        { id: "injectives-compute-derived-category/resolutions-of-complexes", name: "Resolutions of complexes", premises: ["cartan-eilenberg-resolutions", "cone-acyclic-iff-quasi-isomorphism"], who: "Verdier; Hartshorne (1966)",
          idea: "Every bounded below complex is quasi-isomorphic to the total complex of a Cartan–Eilenberg resolution, a bounded below complex of injectives. A quasi-isomorphism between bounded below complexes of injectives has an acyclic cone, which is a bounded below acyclic complex of injectives and therefore contractible; so the quasi-isomorphism is a homotopy equivalence." },
      ],
      formula: String.raw`K^+(\operatorname{Inj}\mathcal A) \xrightarrow{\ \sim\ } D^+(\mathcal A),\quad \operatorname{Hom}_{D}(X, I) = \operatorname{Hom}_{K}(X, I)`,
      text: "If an abelian category A has enough injectives, the functor from the homotopy category of bounded below complexes of injective objects to the bounded below derived category is an equivalence of triangulated categories; morphisms into a complex of injectives in D(A) are chain maps up to homotopy.",
      concepts: ["homotopy-category", "derived-category", "injective-object", "quasi-isomorphism"],
      who: "Verdier; Hartshorne" },
    { id: "total-derived-functor-existence", name: "Existence of total derived functors", kind: "theorem", importance: 2, area: "triangulated", field: [18], msc: ["18G"], msc5: "18G80",
      proofs: [
        { id: "total-derived-functor-existence/injective-replacement", name: "Injective replacement", premises: ["injectives-compute-derived-category", "derived-functors-well-defined"], who: "Verdier; Hartshorne (1966)",
          idea: "Define RF(X) = F(I) for a complex of injectives I quasi-isomorphic to X; by the equivalence K<sup>+</sup>(Inj A) ≃ D<sup>+</sup>(A) this is a well-defined exact functor with the universal property, and for an object X its cohomology is F applied to an injective resolution, the classical R<sup>n</sup>F(X)." },
      ],
      formula: String.raw`RF(X) = F(I^\bullet),\quad X \xrightarrow{\ \mathrm{qis}\ } I^\bullet,\quad H^n(RF(X)) = R^nF(X)`,
      text: "Every additive functor F: A → B between abelian categories, where A has enough injectives, has a total right derived functor RF: D<sup>+</sup>(A) → D<sup>+</sup>(B), computed by injective resolutions of complexes; its cohomology objects are the classical right derived functors. Dually for left derived functors and projectives.",
      concepts: ["total-derived-functor", "derived-category", "derived-functor", "injective-object"],
      who: "Verdier; Hartshorne" },
    { id: "ext-as-derived-hom", name: "Ext as morphisms in the derived category", kind: "corollary", importance: 2, area: "triangulated", field: [18], msc: ["18G"], msc5: "18G80",
      proofs: [
        { id: "ext-as-derived-hom/injective-resolution", name: "Injective resolution", premises: ["injectives-compute-derived-category", "derived-functors-well-defined"],
          idea: "Replace B by an injective resolution I; then Hom<sub>D</sub>(A, B[n]) = Hom<sub>K</sub>(A, I[n]), the n-th cohomology of the complex Hom(A, I), which is Ext<sup>n</sup>(A, B) by the definition of derived functors." },
      ],
      formula: String.raw`\operatorname{Ext}^n_{\mathcal A}(A, B) \cong \operatorname{Hom}_{D(\mathcal A)}(A, B[n])`,
      text: "For objects A and B of an abelian category with enough injectives, the Ext groups are the morphism groups in the derived category from A to the shifts of B; the Yoneda product of extensions corresponds to composition.",
      concepts: ["ext", "derived-category"],
      who: "Verdier" },
    { id: "composition-of-derived-functors", name: "Composition of total derived functors", kind: "theorem", importance: 2, area: "triangulated", field: [18], msc: ["18G"], msc5: "18G80",
      proofs: [
        { id: "composition-of-derived-functors/acyclic-images", name: "Images of injectives are acyclic", premises: ["total-derived-functor-existence", "acyclic-resolutions-compute-derived-functors"],
          idea: "For a complex of injectives I, RF(X) = F(I) is a complex of G-acyclic objects, so RG(F(I)) = G(F(I)) because G-acyclic complexes compute RG; this is R(G ∘ F)(X)." },
      ],
      formula: String.raw`R(G \circ F) \cong RG \circ RF`,
      text: "Let F: A → B and G: B → C be left exact functors between abelian categories with enough injectives. If F maps injective objects to G-acyclic objects, then the total derived functor of G ∘ F is the composite of the total derived functors. The Grothendieck spectral sequence is the spectral sequence of this composite.",
      concepts: ["total-derived-functor", "acyclic-object", "injective-object"],
      who: "Verdier; Hartshorne" },
    { id: "heart-is-abelian", name: "The heart of a t-structure is abelian", kind: "theorem", importance: 2, area: "triangulated", field: [18, 14], msc: ["18G", "14F"], msc5: "18G80",
      proofs: [
        { id: "heart-is-abelian/truncation-functors", name: "Truncation functors", premises: [], fromDefinitions: true, year: 1982, who: "Beilinson, Bernstein and Deligne",
          idea: "The axioms give truncation functors τ<sub>≤0</sub> and τ<sub>≥0</sub> adjoint to the inclusions. For a morphism f in the heart, complete it to a triangle X → Y → Z; the kernel and cokernel of f are τ<sub>≥0</sub>(Z[−1]) and τ<sub>≤0</sub>(Z), and the octahedral axiom shows that image and coimage agree." },
      ],
      text: "The heart D<sup>≤0</sup> ∩ D<sup>≥0</sup> of a t-structure on a triangulated category is an abelian category, its short exact sequences are the distinguished triangles with all three vertices in the heart, and there are cohomological functors H<sup>n</sup> from the triangulated category to the heart. Examples: the standard t-structure on D(A) with heart A, and perverse sheaves.",
      concepts: ["t-structure", "triangulated-category", "ct:abelian-category"],
      year: 1982, who: "Beilinson, Bernstein and Deligne" },
  ],
};
