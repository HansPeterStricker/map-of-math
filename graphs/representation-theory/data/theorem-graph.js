// 4 November 2026: all nodes with first class 22 (Lie groups) moved to ../../lie-theory/ ("lie:"); the folder now covers 20C.
// Data of the theorem graph (theorems.html): theorems, lemmas, corollaries and conjectures of representation theory,
// MSC 2020 20C (representations of groups), 22 (topological and Lie groups) and, provisionally, 17B (Lie algebras, no
// folder of its own yet). In English. Built on 3 November 2026 from the 79 nodes of the older map model in
// data/theorems.js (
// Merged on 3 November 2026: the Lie algebras (17B) now live in ../../lie-theory/ ("lie:"), the Oppenheim conjecture in
// ../../diophantine-number-theory/ ("dio:"); the former placeholders of the subarea "basic" moved to their home folders
// (linear algebra "la:", associative algebras "aa:", several complex variables "scv:", mathematical physics "mp:", algebraic
// geometry "ag:"). Report: reports/2026-11-03 Zusammenfuehren Daten/bericht.md.window.RT), with new ids: the collective nodes of that file (character theory, modular
// representations, Hecke algebras, structure of Lie algebras, category 𝒪, Kac–Moody algebras, vertex operator algebras,
// quantum groups) are split into the single theorems that the proofs use. Nodes whose first class is 20D, 20F or 20G
// (Burnside, Feit–Thompson, the classification of finite simple groups, Coxeter groups, Chevalley groups, Springer,
// Tamagawa numbers) moved to ../../group-theory/data/theorem-graph.js, nodes of 11F (Ogg, Selberg's eigenvalue
// conjecture, Ramanujan's conjecture for GL(n); the Selberg trace formula is ar:arthur-selberg-trace-formula) to
// ../../arithmetic-geometry/data/theorem-graph.js (rule 1 of ../../CLAUDE.md). The Oppenheim conjecture (11E) stays here
// until forms have a folder.
//
// Model: every theorem has a list `proofs` of proof objects; the first is the standard textbook proof, the others are
// further proofs (see below and graphs/CLAUDE.md). `foundation: true` marks general tools and theorems whose proof
// rests on theory outside these graphs (linear algebra, analysis, topology, measure theory); the `idea` of the proof
// names that theory. `fromDefinitions: true` marks a proof from definitions and axioms alone. `subarea` is the
// three-character class. Results of linear algebra, functional analysis, measure theory and sheaf theory that the
// proofs use have the subarea "basic" until they have a folder. References: "st:", "ent:", "gt:", "ca:", "ag:", "ar:",
// "ant:". Prefix for references from other folders: "rt:<id>".
//
// Sources: Serre, Linear Representations of Finite Groups (1977); Isaacs, Character Theory of Finite Groups (1976);
// Navarro, Characters and Blocks of Finite Groups (1998); Humphreys, Introduction to Lie Algebras and Representation
// Theory (1972); Humphreys, Representations of Semisimple Lie Algebras in the BGG Category 𝒪 (2008); Kac, Infinite
// Dimensional Lie Algebras (3rd ed. 1990); Knapp, Representation Theory of Semisimple Groups (1986); Bump, Lie Groups
// (2nd ed. 2013); Elias, Makisumi, Thiel, Williamson, Introduction to Soergel Bimodules (2020). Not checked by a
// specialist. Checked by ../../tests/check-theorems.js.

// Proofs as objects (6 November 2026; graphs/CLAUDE.md): every theorem has a list `proofs` of objects { id, name,
// premises, idea, year?, who?, fromDefinitions?, foundation?, specialCaseOf? }. The first entry is the standard proof
// (the usual short textbook proof), the others are further essentially different proofs, most important first and never
// circular; conjectures and axioms have `proofs: []`. `id` is "<theorem id>/<slug>", unique, stable and usable in
// addresses. On a proof, `fromDefinitions: true` means that it uses only definitions and axioms of the area,
// `foundation: true` that it rests on theory outside these graphs (both only without premises). On the theorem,
// `foundation: true` marks a general tool or foundation of the area: the cards draw it dashed and do not expand its
// premises.

window.RT_THEOREMS = {
  title: "Theorems of representation theory",

  // subareas: as in the concept graph of the folder where it has the class
  subareas: {
    basic: "Results from other areas without a home folder yet",
    "20C": "20C Representation theory of groups",
  },

  kinds: { theorem: "Theorem", conjecture: "Conjecture" },

  theorems: [
    // ------------------------------------------------------------ 20C Ordinary characters of finite groups
    { id: "schur-lemma", name: "Schur's lemma", kind: "theorem", types: ["property"], importance: 4, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "schur-lemma/kernel-and-image", name: "Kernel and image", premises: [], idea: "The kernel of f is a subrepresentation of V and the image a subrepresentation of W. Since V and W are irreducible, $f \\ne 0$ forces $\\ker f = 0$ and im $f = W$.", originalPaper: [{"authors":"Issai Schur", "title":"Neue Begründung der Theorie der Gruppencharaktere", "journal":"Sitzungsberichte der Königlich Preussischen Akademie der Wissenschaften zu Berlin", "volume":"1905", "pages":"406–432", "year":1905,"url":"https://archive.org/details/bub_gb_KwUoAAAAYAAJ", "accessed":"2026-11-22"}], complexity: 2, fromDefinitions: true, year: 1905, people: ["issai-schur"] },
        { id: "schur-lemma/special-case-of-schur-s-lemma", name: "Special case of Schur's lemma for modules", year: "19XX", yearNote: "Module form after Noether (1929).", premises: ["aa:schur-lemma-modules"],
          idea: "A representation of G over k is a module over the group algebra k[G], irreducible representations are simple modules and intertwining maps are module homomorphisms; Schur's lemma for modules applies.", complexity: 2, specialCaseOf: "aa:schur-lemma-modules" },
      ],
      formal: [
        { system: "lean", library: "mathlib", level: "complete", decl: "CategoryTheory.isIso_of_hom_simple", variants: [{ decl: "CategoryTheory.finrank_endomorphism_simple_eq_one", matchNote: "Dimension form over an algebraically closed field: the endomorphisms of a simple object form a one-dimensional space." }, { decl: "CategoryTheory.isIso_iff_ne_zero", matchNote: "Iff form of the same statement for simple objects." }, { decl: "LinearMap.bijective_or_eq_zero", matchNote: "A linear map between simple modules over any ring is bijective or zero, the module form of our statement (Mathlib/RingTheory/SimpleModule/Basic)." }, { decl: "FDRep.finrank_hom_simple_simple", matchNote: "Dimension form for finite-dimensional representations of a monoid over an algebraically closed field: the Hom space between simple representations has dimension 1 if they are isomorphic and 0 otherwise." }], links: [{ kind: "statement", url: "https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Preadditive/Schur.html#CategoryTheory.finrank_endomorphism_simple_eq_one" }], source: { work: "Mathlib", url: "https://leanprover-community.github.io/1000.html#Q1816952", loc: "docs/1000.yaml" }, accessed: "2026-11-25" },
        { system: "isabelle", library: "afp", level: "complete", decl: "IrrFinGroupRepresentation.Schur1", variants: [{ decl: "IrrFinGroupRepresentation.Schur2", matchNote: "Endomorphism form: over an algebraically closed field every endomorphism of a finite-dimensional irreducible representation is a scalar." }], parts: [{ decl: "IrrFinGroupRepresentation.Schur_Ker", covers: "A nonzero homomorphism from an irreducible representation is injective." }, { decl: "FinGroupRepresentation.Schur_Im", covers: "A nonzero homomorphism into an irreducible representation is surjective." }], covers: "Schur1 is the isomorphism statement; Schur_Ker and Schur_Im are its injective and surjective halves.", match: "special", matchNote: "Proved for representations of finite groups over a field whose characteristic does not divide the group order, not for arbitrary groups or simple modules over any algebra.", links: [{ kind: "statement", url: "https://isa-afp.org/entries/Rep_Fin_Groups.html" }, { kind: "document", url: "https://isa-afp.org/browser_info/current/AFP/Rep_Fin_Groups/document.pdf" }], trees: [{ kind: "import-graph", format: "pdf", url: "https://isa-afp.org/browser_info/current/AFP/Rep_Fin_Groups/session_graph.pdf", scope: "project" }, { kind: "proof-outline", format: "pdf", url: "https://isa-afp.org/browser_info/current/AFP/Rep_Fin_Groups/outline.pdf", scope: "project" }, { kind: "proof-outline", format: "html", url: "https://isa-afp.org/browser_info/current/AFP/Rep_Fin_Groups/Rep_Fin_Groups.html", scope: "project" }], year: 2015, who: "Jeremy Sylvestre", checkedBy: "kernel", accessed: "2026-11-25", foundBy: "Formalization search, run 2026-11-25 P1P2 collection-5-4/package-10 (B603.5)" },
        { system: "rocq", library: "mathcomp", level: "complete", decl: "mx_Schur_iso", variants: [{ decl: "mx_Schur", matchNote: "Endomorphism form: for an irreducible matrix representation every nonzero matrix commuting with the representation is invertible." }], parts: [{ decl: "mx_Schur_inj", covers: "The injective part: a nonzero homomorphism from a simple module has trivial kernel on it." }, { decl: "mx_Schur_onto", covers: "The surjective part: a nonzero homomorphism into a simple module is onto it." }], covers: "mx_Schur_iso gives the isomorphism of the simple modules; mx_Schur_inj and mx_Schur_onto are its two halves.", match: "special", matchNote: "Stated for matrix representations of finite groups over a field, not for arbitrary groups or simple modules over any algebra.", links: [{ kind: "source", url: "https://github.com/math-comp/math-comp/blob/99f568a2d09c9bc7b80270f147ac53a77b10ab9c/group_representation/mxrepresentation.v#L1657" }], who: "Georges Gonthier et al.", checkedBy: "kernel", accessed: "2026-11-25", foundBy: "Formalization search, run 2026-11-25 P1P2 collection-5-4/package-10 (B603.5)" },
      ],
      formula: String.raw`f : V \to W,\ f \ne 0 \;\Rightarrow\; f \text{ is an isomorphism}`,
      text: "An intertwining map between two irreducible representations of a group is either zero or an isomorphism. The same holds for simple modules over any algebra, such as representations of a Lie algebra.",
      short: "An intertwining map between irreducible representations of a group is zero or an isomorphism; the same holds for simple modules over any algebra.",
      concepts: ["intertwining-map", "irreducible-representation", "aa:simple-module"],
      year: 1905, people: ["issai-schur"], tags: { wiki: true, "thousand-plus": true } },
    { id: "schur-lemma-scalars", name: "Schur's lemma over an algebraically closed field", kind: "theorem", types: ["formula"], importance: 2, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "schur-lemma-scalars/an-eigenvalue-and-schur", name: "An eigenvalue and Schur's lemma", premises: ["schur-lemma", "la:eigenvalue-existence"], idea: "An intertwining map f has an eigenvalue $\\lambda$; $f - \\lambda$ is intertwining and not injective, so it is zero by Schur's lemma.", complexity: 2 },
      ],
      formula: String.raw`\operatorname{End}_G(V) = k \cdot \mathrm{id}_V`,
      text: "Over an algebraically closed field every intertwining map of a finite-dimensional irreducible representation V to itself is a scalar multiple of the identity.",
      concepts: ["intertwining-map", "irreducible-representation", "gal:algebraic-closure"],
      year: 1905, people: ["issai-schur"] },
    { id: "abelian-irreducibles-one-dimensional", name: "Irreducible representations of abelian groups are one-dimensional", kind: "theorem", year: "1896/1905", yearNote: "A consequence of Frobenius's character theory (1896) and of Schur's lemma (1905).", types: ["classification", "formula"], importance: 2, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "abelian-irreducibles-one-dimensional/all-operators-are-scalars", name: "All operators are scalars", premises: ["schur-lemma-scalars"], idea: "In an abelian group every $\\rho(g)$ commutes with all $\\rho(h)$, so it is an intertwining map of V to itself and by Schur's lemma a scalar. Then every subspace of V is invariant, and irreducibility forces $\\dim V = 1$.", complexity: 2, refs: [{ work: "Serre1977", access: "memory", loc: "§3.1" }] },
      ],
      formula: String.raw`G \text{ abelian},\ V \text{ irreducible over } \mathbb C \;\Rightarrow\; \dim V = 1`,
      text: "Every irreducible finite-dimensional complex representation of an abelian group, more generally over an algebraically closed field, is one-dimensional, given by a homomorphism to the multiplicative group (a linear character). A finite abelian group of order n has exactly n of them.",
      concepts: ["irreducible-representation", "gt:abelian-group"] },
    { id: "maschke-theorem", name: "Maschke's theorem", kind: "theorem", types: ["structure"], importance: 3, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C05",
      proofs: [
        { id: "maschke-theorem/averaging-a-projection", name: "Averaging a projection", year: 1899, yearNote: "Later standard proof by averaging a projection; Maschke's first proof (1898, published 1899) used an invariant Hermitian form over the complex numbers.", premises: ["la:basis-and-dimension"], methods: ["averaging-over-group", "lo:mathematical-induction"], idea: "For a subrepresentation W choose any linear projection p of V onto W along a complementary subspace; the average $p' = (1/|G|)$ $\\Sigma \\rho(g)$ p $\\rho(g)^{-1}$ is an intertwining projection onto W, and its kernel is an invariant complement. Induction on the dimension.", originalPaper: [{ authors: "Heinrich Maschke", title: "Beweis des Satzes, dass diejenigen endlichen linearen Substitutionsgruppen, in welchen einige durchgehends verschwindende Coefficienten auftreten, intransitiv sind", journal: "Math. Ann.", volume: "52", pages: "363–368", year: 1899, url: "https://doi.org/10.1007/BF01476165", accessed: "2026-11-22" }], complexity: 2 },
      ],
      formal: [
        { system: "lean", library: "mathlib", level: "complete", decl: "MonoidAlgebra.Submodule.exists_isCompl", links: [{ kind: "statement", url: "https://leanprover-community.github.io/mathlib4_docs/Mathlib/RepresentationTheory/Maschke.html#MonoidAlgebra.Submodule.exists_isCompl" }], source: { work: "Mathlib", url: "https://leanprover-community.github.io/1000.html#Q656198", loc: "docs/1000.yaml" }, accessed: "2026-11-15" },
      ],
      formula: String.raw`V = V_1 \oplus \dots \oplus V_k`,
      text: "Every finite-dimensional representation of a finite group over a field whose characteristic does not divide the order of the group is completely reducible.",
      yearNote: "Maschke proved a special case in 1898 (Math. Ann. 50, 492–498) and the general theorem in 1899 (Math. Ann. 52, 363–368), using the Loewy–Moore theorem on invariant Hermitian forms; the condition on the characteristic is the later general form.",
      statedBy: ["heinrich-maschke"],
      stated: 1898,
      short: "Every finite-dimensional representation of a finite group over a field whose characteristic does not divide the group order is completely reducible.",
      concepts: ["completely-reducible", "group-representation", "gt:finite-group", "ft:field", "ca:characteristic", "gt:order-of-group"],
      year: 1899, people: ["heinrich-maschke"], tags: { wiki: true, "thousand-plus": true } },
    { id: "character-orthogonality", name: "Orthogonality relations for characters", aliases: ["Schur orthogonality relations", "Great orthogonality theorem"], kind: "theorem", types: ["formula"], importance: 3, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "character-orthogonality/averaging-and-schur-s-lemma", name: "Averaging and Schur's lemma", originalPaper: [{"authors":"I. Schur", "title":"Neue Begründung der Theorie der Gruppencharaktere", "journal":"Sitzungsberichte der Königlich Preussischen Akademie der Wissenschaften zu Berlin", "volume":"1905", "pages":"406–432", "year":1905}], people: ["issai-schur"], year: 1905, yearNote: "Schur (1905).", premises: ["schur-lemma-scalars"], methods: ["averaging-over-group"], idea: "For a linear map f : $V \\to W$ the average $(1/|G|)$ $\\Sigma \\sigma(g)$ f $\\rho(g)^{-1}$ is intertwining; by Schur's lemma it is zero for non-isomorphic irreducible V, W and the scalar $\\operatorname{tr}(f)/\\dim V$ for $V = W$. Taking f to be the matrix units and the trace gives the relations for the matrix coefficients and hence for the characters.", complexity: 3 },
      ],
      formula: String.raw`\langle \chi, \psi \rangle = \delta_{\chi\psi}`,
      text: "The irreducible complex characters of a finite group are orthonormal for the inner product of class functions; more generally ⟨χ<sub>V</sub>, χ<sub>W</sub>⟩ is the dimension of the space of intertwining maps from V to W.",
      yearNote: "Frobenius, Ueber Gruppencharaktere (Sitzungsber. Preuss. Akad. Wiss. Berlin 1896, 985–1021), presented on 16 July 1896.",
      short: "The irreducible complex characters of a finite group are orthonormal; in general ⟨χ<sub>V</sub>, χ<sub>W</sub>⟩ is the dimension of the space of intertwining maps V → W.",
      concepts: ["irreducible-character", "character-inner-product", "character", "class-function", "intertwining-map", "gt:finite-group", "la:vector-space-dimension"],
      year: 1896, people: ["ferdinand-georg-frobenius"], tags: { wiki: true, "thousand-plus": true } },
    { id: "irreducible-characters-basis", name: "Irreducible characters form a basis of the class functions", kind: "theorem", types: ["formula", "uniqueness"], importance: 3, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "irreducible-characters-basis/class-functions-orthogonal", name: "Class functions orthogonal to all characters", year: "19XX", yearNote: "Earliest source not determined.", premises: ["character-orthogonality", "maschke-theorem"], idea: "Orthonormality gives linear independence. If a class function f is orthogonal to all irreducible characters, the central element $\\Sigma \\bar{f}(g)$ g of $\\mathbb{C}[G]$ acts as zero on every irreducible representation by Schur's lemma, hence on the regular representation, which is completely reducible by Maschke's theorem; so it is zero. The multiplicities in the regular representation are $\\langle\\chi_{\\mathrm{reg}}, \\chi\\rangle = \\chi(1)$.", complexity: 3 },
      ],
      formula: String.raw`|\operatorname{Irr}(G)| = \#\{\text{conjugacy classes}\},\quad \sum_{\chi} \chi(1)^2 = |G|,\quad \sum_{\chi} \chi(g)\overline{\chi(h)} = |C_G(g)|\,\delta_{g \sim h}`,
      text: "The irreducible characters of a finite group G form an orthonormal basis of the space of class functions; their number is the number of conjugacy classes of G. The regular representation contains each irreducible representation with multiplicity equal to its degree, so the squares of the degrees add up to |G|, and the columns of the character table are orthogonal. A representation is determined by its character.",
      short: "The irreducible characters of a finite group G are an orthonormal basis of the class functions, as many as conjugacy classes, with Σ χ(1)<sup>2</sup> = |G|.",
      concepts: ["irreducible-character", "class-function", "gt:conjugacy-class", "regular-representation", "character-table", "character", "character-inner-product", "irreducible-representation", "gt:finite-group", "gt:centralizer", "la:basis"],
      year: 1896, yearNote: "Burnside is also credited.", people: ["ferdinand-georg-frobenius"] },
    { id: "frobenius-reciprocity", name: "Frobenius reciprocity", kind: "theorem", types: ["formula"], importance: 3, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "frobenius-reciprocity/exchanging-the-sums", name: "Exchanging the sums", originalPaper: [{"authors":"G. Frobenius", "title":"Ueber Relationen zwischen den Charakteren einer Gruppe und denen ihrer Untergruppen", "journal":"Sitzungsberichte der Königlich Preussischen Akademie der Wissenschaften zu Berlin", "volume":"1898", "pages":"501–515", "year":1898}], premises: [], idea: "Insert the formula $\\operatorname{Ind} \\psi(g) = (1/|H|)$ Σ<sub>x</sub> ψ(x<sup>−1</sup>gx) of the definition and substitute h = x<sup>−1</sup>gx in the double sum; both sides become $(1/|H|)$ $\\Sigma_{h{\\in}H} \\psi(h)$ $\\bar{\\chi}(h)$.", complexity: 2, fromDefinitions: true },
      ],
      formula: String.raw`\langle \operatorname{Ind}_H^G \psi, \chi \rangle_G = \langle \psi, \operatorname{Res}^G_H \chi \rangle_H`,
      text: "For a subgroup H of a finite group G, a class function ψ on H and a class function χ on G, the inner product of the induced class function with χ equals the inner product of ψ with the restriction of χ.",
      short: "For a subgroup H of a finite group G and class functions ψ on H and χ on G, ⟨Ind<sub>H</sub><sup>G</sup> ψ, χ⟩<sub>G</sub> = ⟨ψ, Res<sub>H</sub><sup>G</sup> χ⟩<sub>H</sub>.",
      concepts: ["induced-representation", "restricted-representation", "character-inner-product", "class-function", "gt:finite-group", "gt:subgroup"],
      year: 1898, people: ["ferdinand-georg-frobenius"], tags: { wiki: true, "thousand-plus": true } },
    { id: "mackey-double-cosets", name: "Intertwining maps of permutation representations", kind: "theorem", types: ["formula"], importance: 2, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "mackey-double-cosets/invariant-matrices-on-pairs", name: "Invariant matrices on pairs of cosets", premises: [], idea: "A linear map from $k[G/H]$ to $k[G/K]$ is a matrix indexed by $G/K \\times G/H$; it is intertwining exactly when the matrix is constant on the G-orbits of pairs, and these orbits correspond to the double cosets HgK.", complexity: 2, fromDefinitions: true },
      ],
      formula: String.raw`\dim \operatorname{Hom}_G\bigl(\operatorname{Ind}_H^G 1, \operatorname{Ind}_K^G 1\bigr) = |H\backslash G/K|`,
      text: "For subgroups H and K of a finite group G, the intertwining maps from the permutation representation on G/H to that on G/K have a basis indexed by the double cosets HgK (a special case of Mackey's formula).",
      concepts: ["induced-representation", "intertwining-map", "gt:coset", "permutation-representation"],
      year: 1951, people: ["george-mackey"] },
    { id: "central-character-integrality", name: "Integrality of central characters", kind: "theorem", types: ["property"], importance: 1, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "central-character-integrality/class-sums-form-a-finitely", name: "Class sums form a finitely generated ring", premises: ["schur-lemma-scalars", "ca:integral-element-criterion"], idea: "By Schur's lemma the class sums $\\hat{K}$, which span the centre of $\\mathbb{C}[G]$, act on the representation by scalars $\\omega_{\\chi}(\\hat{K})$. The class sums span a subring of the centre that is a finitely generated ℤ-module, since K̂L̂ is an integral combination of class sums; hence its image under the homomorphism $\\omega_{\\chi}$ consists of algebraic integers.", complexity: 3 },
      ],
      formula: String.raw`\omega_\chi(\hat K) = \frac{|K|\,\chi(g)}{\chi(1)} \in \overline{\mathbb Z}`,
      text: "For an irreducible character χ of a finite group and a conjugacy class K with g ∈ K, the number |K|χ(g)/χ(1) is an algebraic integer.",
      concepts: ["central-character", "irreducible-character", "ant:algebraic-integer"],
      year: 1896, people: ["ferdinand-georg-frobenius"] },
    { id: "degree-divides-group-order", name: "Degrees of irreducible characters divide the group order", kind: "theorem", types: ["property"], importance: 2, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "degree-divides-group-order/central-characters", name: "Central characters and orthogonality", premises: ["central-character-integrality", "character-orthogonality", "ca:integral-closure-is-ring", "ent:coprime-divides-product"], idea: "By orthogonality $|G|/\\chi(1) = \\Sigma_{K} \\omega_{\\chi}(\\hat{K})$ $\\bar{\\chi}(g_{K})$, a sum of products of algebraic integers (the character values are sums of roots of unity), hence an algebraic integer. A rational algebraic integer is an integer: in a monic integer equation for a reduced fraction $a/b$ the prime factors of b would divide a.", complexity: 3 },
      ],
      formula: String.raw`\chi(1) \mid |G|`,
      text: "The degree of every irreducible complex character of a finite group G divides the order of G.",
      concepts: ["irreducible-character", "gt:order-of-group"],
      year: 1896, people: ["ferdinand-georg-frobenius"] },
    { id: "burnside-character-vanishing", name: "Burnside's vanishing lemma", kind: "theorem", types: ["formula"], importance: 2, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "burnside-character-vanishing/norm-of-an-average-of-roots", name: "Norm of an average of roots of unity", premises: ["central-character-integrality", "ent:bezout-identity", "ca:integral-closure-is-ring", "gal:fundamental-theorem-of-galois-theory"], idea: "With $a|K| + b\\chi(1) = 1$ the number $\\alpha = \\chi(g)/\\chi(1) = a\\omega_{\\chi}(\\hat{K}) + b\\chi(g)$ is an algebraic integer. It is an average of $\\chi(1)$ roots of unity, so all its Galois conjugates have absolute value at most 1, and their product, a rational integer fixed by the Galois group, has absolute value less than 1 unless $|\\alpha| = 1$; so $\\alpha = 0$ or $|\\alpha| = 1$.", complexity: 3 },
      ],
      formula: String.raw`\gcd(|K|, \chi(1)) = 1 \;\Rightarrow\; \chi(g) = 0 \ \text{or}\ |\chi(g)| = \chi(1)`,
      text: "If an irreducible character χ and a conjugacy class K of g have coprime χ(1) and |K|, then χ(g) = 0 or |χ(g)| = χ(1).",
      concepts: ["irreducible-character", "gt:conjugacy-class"],
      year: 1904, people: ["william-burnside"] },
    { id: "clifford-theorem", name: "Clifford's theorem on normal subgroups", kind: "theorem", types: ["structure"], importance: 2, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "clifford-theorem/conjugates-of-an-irreducible", name: "Conjugates of an irreducible constituent", premises: ["maschke-theorem"], idea: "$\\operatorname{Res} V$ is completely reducible by Maschke's theorem; for an irreducible W in it, $\\Sigma_{g}$ gW is G-invariant and hence all of V, and each gW is an irreducible representation of N because N is normal. G permutes the isotypic components transitively, so all multiplicities agree.", complexity: 3 },
      ],
      formula: String.raw`\operatorname{Res}^G_N V \cong e\,(W_1 \oplus \dots \oplus W_t),\quad W_i = g_i W`,
      text: "The restriction of an irreducible representation V of a finite group G to a normal subgroup N is a direct sum of the G-conjugates g<sub>i</sub>W of one irreducible representation W of N, all with the same multiplicity e.",
      concepts: ["restricted-representation", "irreducible-representation", "gt:normal-subgroup"],
      year: 1937, people: ["alfred-h-clifford"] },
    { id: "artin-induction-theorem", name: "Artin's induction theorem", kind: "theorem", types: ["structure"], importance: 2, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "artin-induction-theorem/restriction-to-cyclic", name: "Restriction to cyclic subgroups", premises: ["frobenius-reciprocity", "irreducible-characters-basis"], idea: "The induced characters span the class functions over $\\mathbb{Q}$: a class function orthogonal to all of them has, by Frobenius reciprocity, restriction orthogonal to every character of every cyclic subgroup C, hence restriction 0 on C; every element lies in a cyclic subgroup. The integral form comes from an explicit formula for $|G|\\cdot1$ as a combination of $\\operatorname{Ind}_{C} \\theta_{C}$.", complexity: 3 },
      ],
      formula: String.raw`|G|\,\chi = \sum_{C \text{ cyclic}} a_C \operatorname{Ind}_C^G \theta_C,\quad a_C \in \mathbb Z`,
      text: "Every character of a finite group is a linear combination with rational coefficients of characters induced from cyclic subgroups; |G| times it is an integral combination of such induced characters.",
      concepts: ["induced-representation", "character", "gt:cyclic-group"],
      year: 1930, people: ["emil-artin"] },
    { id: "brauer-induction-theorem", name: "Brauer's induction theorem", aliases: ["Brauer's theorem on induced characters"], kind: "theorem", types: ["structure"], importance: 3, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "brauer-induction-theorem/elementary-subgroups-brauer", name: "Elementary subgroups", originalPaper: [{"authors":"Richard Brauer and John Tate", "title":"On the characters of finite groups", "journal":"Annals of Mathematics", "volume":"62", "pages":"1–7", "year":1955,"url":"https://doi.org/10.2307/2007097", "accessed":"2026-11-29"}], premises: ["frobenius-reciprocity", "irreducible-characters-basis", "clifford-theorem", "gt:sylow-theorems", "gt:finite-nilpotent-product-of-sylow", "ca:integral-closure-is-ring"], idea: "By Frobenius reciprocity the integral span of the characters induced from elementary subgroups is an ideal in the ring of virtual characters, so it suffices to show that it contains 1. For each prime p one constructs, with the integrality of character values, a combination congruent to 1 modulo p at every element; with the Sylow theorems the index becomes prime to p (Brauer and Tate). Elementary groups are nilpotent and therefore monomial: by Clifford's theorem each irreducible character is induced from a linear character of a subgroup.", complexity: 4, year: 1955, people: ["richard-brauer", "john-tate"] },
        { id: "brauer-induction-theorem/brauer-s-original-proof", name: "Brauer's original proof", originalPaper: [{"authors":"Richard Brauer", "title":"On Artin's L-series with general group characters", "journal":"Annals of Mathematics", "volume":"48", "pages":"502–514", "year":1947,"url":"https://doi.org/10.2307/1969183", "accessed":"2026-11-29"}], premises: ["artin-induction-theorem", "gt:sylow-theorems"], year: 1947, people: ["richard-brauer"],
          idea: "Starting from Artin's theorem with denominators $|G|$, Brauer removes the denominators prime by prime with characters of the p-elementary subgroups attached to the Sylow p-subgroups of centralizers.", complexity: 4 },
      ],
      formula: String.raw`\chi = \sum_i n_i \operatorname{Ind}_{H_i}^{G} \lambda_i,\quad n_i \in \mathbb Z`,
      text: "Every character of a finite group G is an integral combination of characters induced from linear characters λ<sub>i</sub> of elementary subgroups H<sub>i</sub> (direct products of a cyclic group and a p-group).",
      short: "Every character of a finite group is an integral linear combination of characters induced from linear characters of elementary subgroups.",
      concepts: ["induced-representation", "linear-character", "character", "gt:finite-group", "gt:subgroup", "gt:cyclic-group", "gt:p-group"],
      year: 1947, people: ["richard-brauer"], tags: { wiki: true, "thousand-plus": true } },
    { id: "frobenius-kernel-theorem", name: "Frobenius's theorem on Frobenius groups", kind: "theorem", types: ["existence", "structure"], importance: 2, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C", "20D"], msc5: "20C15",
      proofs: [
        { id: "frobenius-kernel-theorem/extending-characters-of-h", name: "Extending characters of H", premises: ["frobenius-reciprocity", "irreducible-characters-basis", "gt:kernel-is-normal"], methods: ["character-method"], idea: "Every irreducible character $\\theta$ of H extends to a class function θ* on G that is constant on the elements of N; with Frobenius reciprocity θ* is an integral combination of characters with $\\langle\\theta*, \\theta*\\rangle = 1$ and $\\theta*(1) > 0$, hence an irreducible character. N is the intersection of the kernels of the θ*, and kernels of representations are normal.", complexity: 4 },
      ],
      formula: String.raw`N = \Bigl(G \setminus \bigcup_{g \in G} gHg^{-1}\Bigr) \cup \{1\} \;\trianglelefteq\; G`,
      text: "If a subgroup H of a finite group G satisfies H ∩ gHg<sup>−1</sup> = 1 for g ∉ H, then the elements outside all conjugates of H, together with 1, form a normal subgroup N with G = NH.",
      concepts: ["induced-representation", "gt:normal-subgroup", "gt:conjugation"],
      year: 1901, people: ["ferdinand-georg-frobenius"] },
    { id: "irreducible-representations-symmetric-group", name: "Irreducible representations of the symmetric group", kind: "theorem", types: ["classification"], importance: 3, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C", "05E"], msc5: "20C30",
      proofs: [
        { id: "irreducible-representations-symmetric-group/specht-modules-and-james", name: "Specht modules and James's submodule theorem", premises: ["irreducible-characters-basis", "gt:conjugacy-in-symmetric-group"], idea: "James's submodule theorem: every submodule of the permutation module $M^{\\lambda}$ on λ-tabloids contains $S^{\\lambda}$ or lies in its orthogonal complement, which gives irreducibility; a dominance argument shows $\\operatorname{Hom}(S^{\\lambda}, M^{\\mu}) = 0$ unless $\\lambda \\trianglerighteq \\mu$, so the $S^{\\lambda}$ are distinct. Their number is the number of partitions, which is the number of conjugacy classes (cycle types), so they are all irreducible representations.", complexity: 4, year: 1978, people: ["gordon-james"] },
        { id: "irreducible-representations-symmetric-group/characters-via-symmetric-functions", name: "Characters via symmetric functions", originalPaper: [{"authors":"G. Frobenius", "title":"Ueber die Charaktere der symmetrischen Gruppe", "journal":"Sitzungsberichte der Königlich Preussischen Akademie der Wissenschaften zu Berlin", "volume":"1900", "pages":"516–534", "year":1900}], premises: ["character-orthogonality", "irreducible-characters-basis", "frobenius-reciprocity"], theories: ["character-theory"], year: 1900, people: ["ferdinand-georg-frobenius"], idea: "Frobenius defines for every partition $\\lambda$ a class function $\\chi^{\\lambda}$ through the expansion of the power sums in Schur functions. The orthonormality of the Schur functions shows that the $\\chi^{\\lambda}$ are orthonormal; they are integral combinations of characters induced from Young subgroups (Frobenius reciprocity) with $\\chi^{\\lambda}(1) > 0$, hence irreducible characters by the orthogonality relations. Their number is the number of partitions, which is the number of conjugacy classes, so they are all irreducible characters.", complexity: 4 },
      ],
      formula: String.raw`\operatorname{Irr}(S_n) = \{\, S^\lambda : \lambda \vdash n \,\},\quad S^\lambda \not\cong S^\mu \;(\lambda \ne \mu)`,
      text: "Over ℚ (and over every field of characteristic 0) the Specht modules S<sup>λ</sup>, one for each partition λ of n, are irreducible, pairwise non-isomorphic, and are all irreducible representations of S<sub>n</sub>.",
      short: "In characteristic 0 the Specht modules S<sup>λ</sup>, λ a partition of n, are pairwise non-isomorphic and are all the irreducible representations of S<sub>n</sub>.",
      concepts: ["specht-module", "irreducible-representation", "gt:symmetric-group", "co:integer-partition", "ca:characteristic"],
      year: 1900, yearNote: "Young (1901) gave the construction with tableaux.", people: ["ferdinand-georg-frobenius"] },
    { id: "frobenius-characteristic-map", name: "Frobenius characteristic map", kind: "theorem", types: ["correspondence", "formula"], importance: 2, statementComplexity: 4, subarea: "20C", field: [20], msc: ["20C", "05E"], msc5: "20C30",
      proofs: [
        { id: "frobenius-characteristic-map/power-sums-and-the-hall-inner", name: "Power sums and the Hall inner product", premises: ["irreducible-representations-symmetric-group", "frobenius-reciprocity"], idea: "The power sums are orthogonal with ⟨p<sub>ρ</sub>, p<sub>ρ</sub>⟩ = |centralizer|, which makes ch an isometry. Induction from a Young subgroup $S_{\\lambda_{1}} \\times \\ldots$ corresponds to the product of complete symmetric functions $h_{\\lambda}$ by Frobenius reciprocity; the Jacobi–Trudi determinant then gives a virtual character with image $s_{\\lambda}$ and norm 1 whose positive constituent is $\\chi^{\\lambda}$.", complexity: 3 },
      ],
      formula: String.raw`\operatorname{ch}(\chi^\lambda) = s_\lambda,\quad \operatorname{ch}(\chi) = \frac{1}{n!}\sum_{w \in S_n} \chi(w)\, p_{\rho(w)}`,
      text: "The map ch, which sends a class function χ of S<sub>n</sub> to (1/n!) Σ χ(w) p<sub>ρ(w)</sub> (power sums of the cycle type), is an isometry from the class functions with the character inner product to the symmetric functions of degree n with the Hall inner product; it maps the irreducible character χ<sup>λ</sup> to the Schur function s<sub>λ</sub> and induction products to products.",
      concepts: ["irreducible-character", "gt:symmetric-group", "co:symmetric-polynomial", "co:schur-polynomial"],
      year: 1900, people: ["ferdinand-georg-frobenius"] },
    { id: "schur-weyl-duality", name: "Schur–Weyl duality", kind: "theorem", types: ["correspondence", "structure"], importance: 3, statementComplexity: 4, subarea: "20C", field: [20], msc: ["20C", "20G"], msc5: "20C30",
      proofs: [
        { id: "schur-weyl-duality/double-centralizer", name: "Double centralizer", year: "19XX", yearNote: "Later proof with the double centralizer theorem (Schur 1927, Weyl 1939); Schur's first proof (1901) used invariant theory.", premises: ["irreducible-representations-symmetric-group", "aa:double-centralizer-theorem"], idea: "The commutant of $S_{k}$ in $\\operatorname{End}(V^{{\\otimes}k})$ is spanned by the elements $g^{{\\otimes}k}$ (polarization of symmetric tensors); the double centralizer theorem then pairs the irreducible representations of $S_{k}$ occurring in $V^{{\\otimes}k}$ with irreducible representations of $\\operatorname{GL}(V)$.", complexity: 3 },
      ],
      formula: String.raw`V^{\otimes k} \;\cong\; \bigoplus_{\lambda \vdash k,\ \ell(\lambda) \le n} S^\lambda \otimes \mathbb S_\lambda(V)`,
      text: "For a complex vector space V of dimension n, the actions of S<sub>k</sub> (permuting factors) and of GL(V) on V<sup>⊗k</sup> are each other's commutants; V<sup>⊗k</sup> is the sum of S<sup>λ</sup> ⊗ 𝕊<sub>λ</sub>(V) over the partitions λ of k with at most n rows, where the 𝕊<sub>λ</sub>(V) are pairwise distinct irreducible representations of GL(V).",
      short: "For a complex vector space V of dimension n, S<sub>k</sub> and GL(V) are mutual commutants on V<sup>⊗k</sup>, and V<sup>⊗k</sup> ≅ ⊕ S<sup>λ</sup> ⊗ 𝕊<sub>λ</sub>(V) over λ ⊢ k with at most n rows.",
      concepts: ["specht-module", "gt:general-linear-group", "ca:tensor-product", "co:integer-partition", "tensor-product-of-representations", "gt:symmetric-group", "irreducible-representation", "la:vector-space-dimension"],
      year: 1901, yearNote: "First proved in Schur's dissertation 'Über eine Klasse von Matrizen, die sich einer gegebenen Matrix zuordnen lassen' (Berlin, 1901), which belongs to no stored proof; Schur (1927) derived the results anew. Weyl (1939) made the duality widely known.", people: ["issai-schur"] },
    { id: "mckay-correspondence", name: "McKay correspondence", kind: "theorem", types: ["correspondence", "classification"], importance: 3, statementComplexity: 4, foundation: true, subarea: "20C", field: [20, 14], msc: ["20C", "14E"], msc5: "20C15",
      proofs: [
        { id: "mckay-correspondence/character-tables-of-klein", name: "Character tables of Klein's groups", premises: ["irreducible-characters-basis"], idea: "Decompose $V_{i} \\otimes \\mathbb{C}^{2}$ with characters for each group in Klein's list (cyclic, binary dihedral, tetrahedral, octahedral, icosahedral) and compare with the resolution graphs of the Kleinian singularities. Klein's list and the resolutions are geometry outside these graphs.", originalPaper: [{"authors":"John McKay", "title":"Graphs, singularities, and finite groups", "journal":"Proceedings of Symposia in Pure Mathematics", "volume":"37", "pages":"183–186", "year":1980,"url":"https://doi.org/10.1090/pspum/037/604577", "accessed":"2026-11-29"}], complexity: 3 },
      ],
      formula: String.raw`\Gamma(G) \in \{\tilde A_n,\ \tilde D_n,\ \tilde E_6,\ \tilde E_7,\ \tilde E_8\}`,
      text: "For a finite subgroup G of SL<sub>2</sub>(ℂ), the graph with the irreducible representations as vertices and an edge V<sub>i</sub>—V<sub>j</sub> when V<sub>j</sub> occurs in V<sub>i</sub> ⊗ ℂ<sup>2</sup> is an extended Dynkin diagram of type ADE, the same as the dual graph of the minimal resolution of ℂ<sup>2</sup>/G.",
      yearNote: "McKay's note in the proceedings of the Santa Cruz Conference on Finite Groups (1979), printed 1980.",
      short: "For finite G ⊂ SL<sub>2</sub>(ℂ), joining irreducible representations by ⊗ ℂ<sup>2</sup> gives an extended ADE Dynkin diagram, matching the minimal resolution of ℂ<sup>2</sup>/G.",
      concepts: ["irreducible-representation", "lie:dynkin-diagram", "gt:finite-group", "tensor-product-of-representations", "gt:subgroup", "gt:special-linear-group", "gr:graph", "ag:kleinian-singularity", "ag:resolution-of-singularities"],
      year: 1980, people: ["john-mckay"] },
    { id: "frobenius-sl2-minimal-degree", name: "Minimal degree of representations of SL₂(𝔽ₚ)", kind: "theorem", types: ["estimate"], importance: 2, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C33",
      proofs: [
        { id: "frobenius-sl2-minimal-degree/characters-of-the-unipotent", name: "Characters of the unipotent subgroup", premises: ["maschke-theorem", "schur-lemma-scalars"], idea: "Restrict to the unipotent subgroup $U \\cong \\mathbb{F}_{p}$: by Maschke's theorem and Schur's lemma it splits into linear characters $\\psi_{a}(x) = e^{2{\\pi}iax/p}$, and a nontrivial representation contains some $\\psi_{a}$ with $a \\ne 0$, since U and its conjugates generate the group. Conjugation by the diagonal matrices $\\operatorname{diag}(t, t^{-1})$ maps $\\psi_{a}$ to $\\psi_{at^{2}}$, so the $(p - 1)/2$ characters $\\psi_{at^{2}}$ all occur.", complexity: 3 },
      ],
      formula: String.raw`\chi(1) \ge \frac{p - 1}{2}`,
      text: "For a prime p ≥ 3, every nontrivial irreducible complex representation of SL<sub>2</sub>(𝔽<sub>p</sub>) has degree at least (p − 1)/2.",
      concepts: ["irreducible-representation", "gt:special-linear-group", "ft:finite-field"],
      year: 1896, people: ["ferdinand-georg-frobenius"] },

    // ------------------------------------------------------------ 20C Modular representations and blocks
    { id: "brauer-characters-basis", name: "Irreducible Brauer characters", kind: "theorem", types: ["formula", "structure"], importance: 2, statementComplexity: 4, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C20",
      proofs: [
        { id: "brauer-characters-basis/p-modular-systems-brauer", name: "p-modular systems", premises: ["irreducible-characters-basis", "ca:hensel-lemma"], idea: "Take a p-modular system (a complete discrete valuation ring $\\mathcal{O}$ of characteristic 0 with residue field k of characteristic p); reduction modulo the maximal ideal of an 𝒪-form of each representation gives the decomposition, and idempotents lift by Hensel's lemma. Linear independence and spanning follow from the corresponding statements for ordinary characters and Brauer's characterization of characters.", complexity: 4 },
      ],
      formula: String.raw`|\operatorname{IBr}_p(G)| = \#\{p\text{-regular classes}\},\quad \chi|_{G_{p'}} = \sum_{\varphi} d_{\chi\varphi}\, \varphi`,
      text: "For a finite group G and a prime p, the irreducible Brauer characters form a basis of the class functions on the p-regular elements; their number is the number of p-regular conjugacy classes, and the restriction of every ordinary character to the p-regular elements is a non-negative integral combination of them (decomposition numbers).",
      concepts: ["brauer-character", "irreducible-character", "ant:p-adic-integers", "modular-representation"],
      year: 1935, people: ["richard-brauer", "cecil-j-nesbitt"] },
    { id: "brauer-first-main-theorem", name: "Brauer's first main theorem", kind: "theorem", types: ["correspondence"], importance: 2, statementComplexity: 4, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C20",
      proofs: [
        { id: "brauer-first-main-theorem/brauer-homomorphism", name: "Brauer homomorphism", premises: ["brauer-characters-basis", "gt:sylow-theorems"], idea: "The Brauer homomorphism $\\operatorname{Br}_{D}$, which keeps the part of a central element supported on the centralizer of D, maps the block idempotents of G with defect group containing D to sums of block idempotents of $N_{G}(D)C_{G}(D)$; defect groups are p-subgroups and lie in Sylow subgroups, which are conjugate, and a counting with the defect classes gives the bijection.", originalPaper: [{ authors: "Richard Brauer", title: "On the arithmetic in a group ring", journal: "Proceedings of the National Academy of Sciences of the United States of America", volume: "30", pages: "109–114", year: 1944, url: "https://doi.org/10.1073/pnas.30.5.109", accessed: "2026-11-22" }], complexity: 4 },
      ],
      formula: String.raw`\operatorname{Bl}(G \mid D) \;\longleftrightarrow\; \operatorname{Bl}(N_G(D) \mid D)`,
      text: "For a p-subgroup D of a finite group G, the Brauer correspondence is a bijection between the blocks of G with defect group D and the blocks of the normalizer N<sub>G</sub>(D) with defect group D.",
      concepts: ["block-of-group-algebra", "defect-group", "gt:normalizer"],
      year: 1944, people: ["richard-brauer"], tags: { wiki: true } },
    { id: "broue-conjecture", name: "Broué's abelian defect group conjecture", kind: "conjecture", types: ["correspondence"], importance: 2, statementComplexity: 5, expectedProofComplexity: 5, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C20",
      proofs: [],
      formula: String.raw`D^b(B\text{-mod}) \;\simeq\; D^b(b\text{-mod})`,
      text: "If a block B of a finite group has an abelian defect group D, then B and its Brauer correspondent b in N<sub>G</sub>(D) are derived equivalent. Proved among others for blocks with cyclic defect groups (Rickard, Linckelmann) and for the symmetric groups (Chuang, Kessar, Rouquier).",
      concepts: ["block-of-group-algebra", "defect-group", "ha:derived-category"],
      year: 1990, people: ["michel-broue"] },
    { id: "alperin-weight-conjecture", name: "Alperin's weight conjecture", kind: "theorem", types: ["formula"], importance: 2, statementComplexity: 4, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C20",
      proofs: [
        { id: "alperin-weight-conjecture/ai-blockwise-numerical", name: "Numerical blockwise form for all finite groups", premises: [], foundation: true, idea: "According to the summary of the manuscript, the proof establishes the numerical blockwise form for every prime and every finite group: the number of irreducible Brauer characters in a block equals the number of conjugacy classes of its weights. The argument uses modular representation theory outside these graphs; the proof has not been checked by experts.", complexity: 5, year: 2026,
          ai: { system: "unnamed internal OpenAI model", company: "OpenAI", share: "full", date: "2026-09-23", verification: "unconfirmed", source: { work: "OpenAIMath", url: "https://github.com/openai/math/tree/main/preprints/The-Blockwise-Alperin-Weight-Conjecture-September-23-2026", loc: "CONTENTS.md and lean/formalization.yaml" }, accessed: "2026-11-15", note: "Family 202 of the collection." } },
      ],
      formula: String.raw`l(B) = \bigl|\mathcal W(B)\bigr|`,
      text: "The number l(B) of irreducible Brauer characters in a block B of a finite group equals the number of B-weights, conjugacy classes of pairs (Q, S) of a p-subgroup Q and a projective simple module S of k[N<sub>G</sub>(Q)/Q] belonging to B. In September 2026 an unnamed internal OpenAI model announced a proof of this numerical blockwise form for every prime and every finite group; the proof is unconfirmed.",
      concepts: ["brauer-character", "block-of-group-algebra", "gt:p-group"],
      year: 2026, stated: 1987, statedBy: ["jonathan-lazare-alperin"] },
    { id: "chuang-rouquier", name: "Chuang–Rouquier theorem", kind: "theorem", types: ["correspondence"], importance: 2, statementComplexity: 5, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C30",
      proofs: [
        { id: "chuang-rouquier/sl2-categorification", name: "sl<sub>2</sub>-categorification", premises: ["irreducible-representations-symmetric-group", "brauer-first-main-theorem", "iwahori-hecke-standard-basis"], idea: "The functors of inducing and restricting and taking eigenspaces of the Jucys–Murphy elements give an action of the affine Hecke algebra and an sl<sub>2</sub>-categorification on the sum of the module categories; Rickard's complex built from these functors is an equivalence between blocks exchanged by the simple reflection of the affine Weyl group.", complexity: 5 },
      ],
      formula: String.raw`D^b(B\text{-mod}) \;\simeq\; D^b(B'\text{-mod})`,
      text: "Any two blocks of symmetric groups over a field of characteristic p with the same weight are derived equivalent; with the result of Chuang and Kessar this proves Broué's conjecture for the symmetric groups.",
      concepts: ["block-of-group-algebra", "gt:symmetric-group", "ha:derived-category"],
      year: 2004, people: ["joseph-chuang", "raphael-rouquier"] },

    // ------------------------------------------------------------ 20C Hecke algebras and Kazhdan–Lusztig theory
    { id: "iwahori-hecke-standard-basis", name: "Standard basis of the Iwahori–Hecke algebra", kind: "theorem", types: ["structure", "formula"], importance: 1, statementComplexity: 4, subarea: "20C", field: [20], msc: ["20C", "20F"], msc5: "20C08",
      proofs: [
        { id: "iwahori-hecke-standard-basis/matsumoto-s-theorem", name: "Matsumoto's theorem", premises: ["gt:exchange-condition"], idea: "By Matsumoto's theorem any two reduced expressions are connected by braid relations, so $T_{w}$ is well defined. Linear independence comes from a representation of the free module with basis $T_{w}$ by left multiplication operators, whose well-definedness rests on the exchange condition.", complexity: 3 },
      ],
      formula: String.raw`H(W) = \bigoplus_{w \in W} \mathbb Z[q^{\pm 1/2}]\, T_w,\quad T_s T_w = T_{sw} \ (\ell(sw) > \ell(w))`,
      text: "In the Iwahori–Hecke algebra of a Coxeter group W the elements T<sub>w</sub> = T<sub>s<sub>1</sub></sub> ⋯ T<sub>s<sub>k</sub></sub>, for a reduced expression of w, do not depend on the expression and form a basis.",
      concepts: ["iwahori-hecke-algebra", "gt:coxeter-length"],
      year: 1964, yearNote: "Bourbaki is also credited.", people: ["nagayoshi-iwahori", "hideya-matsumoto"] },
    { id: "iwahori-hecke-endomorphism-algebra", name: "Iwahori's theorem on the endomorphism algebra", kind: "theorem", types: ["formula"], importance: 2, statementComplexity: 4, subarea: "20C", field: [20], msc: ["20C", "20G"], msc5: "20C08",
      proofs: [
        { id: "iwahori-hecke-endomorphism-algebra/double-cosets-bwb", name: "Double cosets BwB", premises: ["mackey-double-cosets", "gt:bruhat-decomposition", "iwahori-hecke-standard-basis"], idea: "The endomorphisms have a basis indexed by the double cosets BwB, which correspond to the elements of W by the Bruhat decomposition; computing the products of the basis elements for simple reflections gives the quadratic and the braid relations.", complexity: 4 },
      ],
      formula: String.raw`\operatorname{End}_{G}\bigl(\operatorname{Ind}_B^{G} 1\bigr) \cong H(W)|_{q = |\mathbb F_q|}`,
      text: "For a finite group of Lie type G with Borel subgroup B and Weyl group W, the endomorphism algebra of the permutation representation on G/B is the Iwahori–Hecke algebra of W specialized at q, the order of the field.",
      concepts: ["iwahori-hecke-algebra", "gt:finite-group-of-lie-type", "induced-representation"],
      year: 1964, people: ["nagayoshi-iwahori"] },
    { id: "kazhdan-lusztig-basis", name: "Kazhdan–Lusztig basis", kind: "theorem", types: ["structure", "uniqueness", "estimate"], importance: 3, statementComplexity: 4, subarea: "20C", field: [20], msc: ["20C", "20F"], msc5: "20C08",
      proofs: [
        { id: "kazhdan-lusztig-basis/induction-along-the-bruhat", name: "Induction along the Bruhat order", premises: ["iwahori-hecke-standard-basis", "gt:bruhat-order-subword"], methods: ["lo:mathematical-induction"], idea: "Induction on w along the Bruhat order: $C'_{s}C'_{v}$ for sv > v is bar-invariant, and subtracting suitable multiples of $C'_{z}$ for z < sw corrects the degrees; the subword property controls which $T_{y}$ occur. Uniqueness follows from the degree bound.", originalPaper: [{ authors: "David Kazhdan and George Lusztig", title: "Representations of Coxeter groups and Hecke algebras", journal: "Inventiones Mathematicae", volume: "53", pages: "165–184", year: 1979, url: "https://doi.org/10.1007/BF01390031", accessed: "2026-11-22" }], complexity: 4 },
      ],
      formula: String.raw`\overline{C'_w} = C'_w,\quad C'_w = q^{-\ell(w)/2} \sum_{y \le w} P_{y,w}(q)\, T_y,\quad \deg P_{y,w} \le \tfrac{\ell(w) - \ell(y) - 1}{2}`,
      text: "The Iwahori–Hecke algebra of a Coxeter group has a unique basis C′<sub>w</sub> of bar-invariant elements of the stated form; its coefficients define the Kazhdan–Lusztig polynomials P<sub>y,w</sub>.",
      short: "The Hecke algebra of a Coxeter group has a unique bar-invariant basis C′<sub>w</sub> = q<sup>−ℓ(w)/2</sup> Σ<sub>y≤w</sub> P<sub>y,w</sub> T<sub>y</sub>, P<sub>w,w</sub> = 1, deg P<sub>y,w</sub> ≤ (ℓ(w)−ℓ(y)−1)/2 for y < w.",
      concepts: ["kazhdan-lusztig-polynomial", "iwahori-hecke-algebra", "gt:bruhat-order", "gt:coxeter-group", "gt:coxeter-length", "la:basis"],
      year: 1979, people: ["david-kazhdan", "george-lusztig"], tags: { "wolf-prize": [2022, 2026] } },
    { id: "soergel-categorification", name: "Soergel's categorification theorem", kind: "theorem", types: ["correspondence", "classification"], importance: 2, statementComplexity: 5, subarea: "20C", field: [20], msc: ["20C", "20F"], msc5: "20C08",
      proofs: [
        { id: "soergel-categorification/hom-formula-soergel", name: "Hom formula", premises: ["kazhdan-lusztig-basis"], idea: "Soergel's hom formula computes the graded ranks of morphism spaces between Bott–Samelson bimodules from the standard form on the Hecke algebra; this yields the isomorphism and the classification of the indecomposables by their support.", complexity: 5 },
      ],
      formula: String.raw`[\mathbb S\mathrm{Bim}] \cong H(W),\quad [B_s] \mapsto C'_s`,
      text: "For a Coxeter group W with a reflection faithful representation over an infinite field of characteristic ≠ 2, the split Grothendieck group of Soergel bimodules is isomorphic to the Iwahori–Hecke algebra; the indecomposable Soergel bimodules B<sub>w</sub> are indexed by W.",
      concepts: ["soergel-bimodule", "iwahori-hecke-algebra"],
      year: 2007, people: ["wolfgang-soergel"] },
    { id: "kazhdan-lusztig-positivity", name: "Positivity of Kazhdan–Lusztig polynomials", kind: "theorem", types: ["estimate", "correspondence"], importance: 3, statementComplexity: 4, subarea: "20C", field: [20], msc: ["20C", "20F"], msc5: "20C08",
      proofs: [
        { id: "kazhdan-lusztig-positivity/hodge-theory-of-soergel", name: "Hodge theory of Soergel bimodules", originalPaper: [{"authors":"Ben Elias and Geordie Williamson", "title":"The Hodge theory of Soergel bimodules", "year":2012,"url":"https://arxiv.org/abs/1212.0791", "accessed":"2026-11-29"},{"authors":"Ben Elias and Geordie Williamson", "title":"The Hodge theory of Soergel bimodules", "journal":"Annals of Mathematics", "volume":"180", "pages":"1089–1136", "year":2014,"url":"https://doi.org/10.4007/annals.2014.180.3.6", "accessed":"2026-11-29"}], premises: ["soergel-categorification"], idea: "Elias and Williamson prove, by an induction that intertwines the statements, hard Lefschetz and the Hodge–Riemann bilinear relations for the Soergel bimodules $B_{w}$; these give Soergel's conjecture, and the coefficients of $P_{y,w}$ become dimensions of graded morphism spaces.", complexity: 5 },
      ],
      formula: String.raw`P_{y,w}(q) \in \mathbb Z_{\ge 0}[q]`,
      text: "For every Coxeter group the Kazhdan–Lusztig polynomials have non-negative coefficients, and the indecomposable Soergel bimodules in characteristic 0 categorify the Kazhdan–Lusztig basis (Soergel's conjecture).",
      yearNote: "Preprint arXiv:1212.0791 (December 2012); published in Annals of Mathematics 180 (2014).",
      short: "The Kazhdan–Lusztig polynomials of every Coxeter group have non-negative coefficients, and Soergel's conjecture holds in characteristic 0.",
      concepts: ["kazhdan-lusztig-polynomial", "soergel-bimodule", "gt:coxeter-group", "iwahori-hecke-algebra", "aa:indecomposable-module", "ca:characteristic"],
      year: 2012, people: ["ben-elias", "geordie-williamson"] },

    // ------------------------------------------------------------ 20C Groups of Lie type and the McKay conjecture
    { id: "deligne-lusztig-theory", name: "Deligne–Lusztig theory", kind: "theorem", types: ["existence", "formula"], importance: 3, statementComplexity: 5, subarea: "20C", field: [20], msc: ["20C", "20G"], msc5: "20C33",
      proofs: [
        { id: "deligne-lusztig-theory/adic-cohomology-of-deligne", name: "ℓ-adic cohomology of Deligne–Lusztig varieties", premises: ["ag:lefschetz-trace-formula", "character-orthogonality", "gt:bruhat-decomposition", "gt:lang-theorem"], idea: "Lang's theorem constructs the varieties $\\tilde{X}_{T}$ and lets $G^{F} \\times T^{F}$ act; the Lefschetz trace formula computes the character values, and the Bruhat decomposition of the product of two such varieties gives the inner products. The regular character is a combination of the $R_{T}^{\\theta}$, so every irreducible character occurs.", originalPaper: [{"authors":"Pierre Deligne and George Lusztig", "title":"Representations of reductive groups over finite fields", "journal":"Annals of Mathematics", "volume":"103", "pages":"103–161", "year":1976,"url":"https://doi.org/10.2307/1971021", "accessed":"2026-11-22"}], complexity: 5 },
      ],
      formula: String.raw`\bigl\langle \rho,\; R_T^{\theta} \bigr\rangle \neq 0,\quad R_T^{\theta} = \sum_i (-1)^i\, H^i_c\bigl(\tilde X_T, \overline{\mathbb Q}_\ell\bigr)_{\theta}`,
      text: "For a finite group of Lie type G<sup>F</sup>, every irreducible character occurs in some Deligne–Lusztig character R<sub>T</sub><sup>θ</sup>; the R<sub>T</sub><sup>θ</sup> satisfy an orthogonality formula, and for θ in general position ±R<sub>T</sub><sup>θ</sup> is irreducible.",
      short: "Every irreducible character of a finite group of Lie type G<sup>F</sup> occurs in some R<sub>T</sub><sup>θ</sup>, and ±R<sub>T</sub><sup>θ</sup> is irreducible for θ in general position.",
      concepts: ["deligne-lusztig-character", "gt:finite-group-of-lie-type", "irreducible-character", "character-inner-product"],
      year: 1976, people: ["pierre-deligne", "george-lusztig"], tags: { "abel-prize": [2013], "wolf-prize": [2022], "shaw-prize": [2014] } },
    { id: "lusztig-jordan-decomposition", name: "Lusztig's Jordan decomposition of characters", kind: "theorem", types: ["structure", "correspondence"], importance: 2, statementComplexity: 5, subarea: "20C", field: [20], msc: ["20C", "20G"], msc5: "20C33",
      proofs: [
        { id: "lusztig-jordan-decomposition/families-and-unipotent", name: "Families and unipotent characters", premises: ["deligne-lusztig-theory", "iwahori-hecke-endomorphism-algebra"], idea: "Lusztig classifies the unipotent characters through families attached to the cells of the Weyl group, using the Hecke algebras of the principal series and the cohomology of the Deligne–Lusztig varieties, and compares the inner products of $R_{T}^{\\theta}$ in a series with those of the centralizer.", complexity: 5 },
      ],
      formula: String.raw`\operatorname{Irr}(G^F) = \bigsqcup_{(s)} \mathcal E(G^F, s),\quad \mathcal E(G^F, s) \;\longleftrightarrow\; \mathcal E\bigl(C_{G^*}(s)^F, 1\bigr)`,
      text: "The irreducible characters of a finite group of Lie type with connected centre split into Lusztig series ℰ(G<sup>F</sup>, s) indexed by semisimple classes s of the dual group, and each series is in bijection with the unipotent characters of the centralizer of s, with degrees related by the index.",
      concepts: ["unipotent-character", "deligne-lusztig-character", "gt:finite-group-of-lie-type"],
      year: 1984, people: ["george-lusztig"], tags: { "wolf-prize": [2022] } },
    { id: "mckay-conjecture-theorem", name: "McKay conjecture", kind: "theorem", types: ["formula"], importance: 3, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "mckay-conjecture-theorem/reduction-to-simple-groups", name: "Reduction to simple groups and the inductive McKay condition", yearNote: "Reduction by Isaacs, Malle and Navarro (2007); completion announced by Cabanes and Späth in October 2023, preprint arXiv:2410.20392 (2024).", premises: ["gt:classification-of-finite-simple-groups", "lusztig-jordan-decomposition", "clifford-theorem"], methods: ["gt:reduction-to-simple-groups"], theories: ["clifford-theory", "deligne-lusztig-character-theory"], idea: "Isaacs, Malle and Navarro reduce the conjecture, with Clifford theory, to an inductive condition for the finite simple groups; by the classification it remains to check it for alternating, sporadic and Lie type groups, which Malle, Späth and finally Cabanes and Späth do for the groups of Lie type with Lusztig's parametrization of characters.", originalPaper: [{"authors":"I. M. Isaacs, Gunter Malle and Gabriel Navarro", "title":"A reduction theorem for the McKay conjecture", "journal":"Inventiones Mathematicae", "volume":"170", "pages":"33–101", "year":2007,"url":"https://doi.org/10.1007/s00222-007-0057-y", "accessed":"2026-11-29"},{"authors":"Marc Cabanes and Britta Späth", "title":"The McKay Conjecture on character degrees", "year":2024,"url":"https://arxiv.org/abs/2410.20392", "accessed":"2026-11-22"}], complexity: 5, year: 2023, people: ["i-martin-isaacs", "gunter-malle", "gabriel-navarro", "marc-cabanes", "britta-spath"] },
      ],
      formula: String.raw`\bigl|\operatorname{Irr}_{p'}(G)\bigr| = \bigl|\operatorname{Irr}_{p'}\bigl(N_G(P)\bigr)\bigr|`,
      text: "For a finite group G, a prime p and a Sylow p-subgroup P, the number of irreducible characters of degree prime to p is the same for G and for the normalizer N<sub>G</sub>(P).",
      yearRef: {"url":"https://en.wikipedia.org/wiki/McKay_conjecture", "quote":"A proof of the McKay conjecture for all primes and all finite groups was announced by Britta Späth and Marc Cabanes in October 2023 in various conferences", "accessed":"2026-11-29"},
      short: "For a finite group G, a prime p and a Sylow p-subgroup P, G and N<sub>G</sub>(P) have equally many irreducible characters of degree prime to p.",
      concepts: ["irreducible-character", "gt:sylow-subgroup", "gt:normalizer", "gt:finite-group", "ent:prime-number"],
      year: 2023, stated: 1972, yearNote: "Conjectured by McKay (1972) for p = 2 and simple groups; Isaacs, Malle and Navarro (2007) reduced it to the inductive McKay condition for simple groups; Malle and Späth proved the case p = 2 (2016). Cabanes and Späth announced the completion in October 2023 (preprint 2024).", statedBy: ["john-mckay"], people: ["marc-cabanes", "britta-spath"] },
    { id: "height-zero-theorem", name: "Brauer's height zero conjecture", kind: "theorem", types: ["characterization"], importance: 2, statementComplexity: 4, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C20",
      proofs: [
        { id: "height-zero-theorem/reduction-to-simple-groups", name: "Reduction to simple groups", premises: ["gt:classification-of-finite-simple-groups", "lusztig-jordan-decomposition", "brauer-first-main-theorem"], methods: ["gt:reduction-to-simple-groups"], idea: "The direction “abelian ⇒ height zero” was reduced to simple groups by Berger and Knörr and proved by Kessar and Malle (2013); the converse by Malle, Navarro, Schaeffer Fry and Tiep (2024), in both cases with the classification and Lusztig's theory for the groups of Lie type.", originalPaper: [{ authors: "Malle, Gunter, Navarro, Gabriel, Schaeffer Fry, A. A. and Tiep, Pham Huu", title: "Brauer's Height Zero Conjecture", journal: "Annals of Mathematics", volume: "200", pages: "557–608", year: 2024, url: "https://doi.org/10.4007/annals.2024.200.2.4", accessed: "2026-11-22" }], complexity: 5, year: 2024, people: ["radha-kessar", "gunter-malle", "gabriel-navarro", "a-a-schaeffer-fry", "pham-huu-tiep"] },
      ],
      formula: String.raw`\max_{\chi \in \operatorname{Irr}(B)} \operatorname{ht}(\chi) = 0 \iff D \text{ is abelian}`,
      text: "All irreducible characters of a p-block B of a finite group have height zero exactly when the defect groups of B are abelian.",
      concepts: ["character-height", "block-of-group-algebra", "defect-group"],
      year: "2022/2024", stated: 1955, yearNote: "Conjectured by Brauer (1955); Malle, Navarro, Schaeffer Fry and Tiep (preprint 2022, published 2024).", statedBy: ["richard-brauer"], people: ["gunter-malle", "gabriel-navarro", "a-a-schaeffer-fry", "pham-huu-tiep"] },

    // ------------------------------------------------------------ 20C Moonshine
    { id: "monstrous-moonshine", name: "Monstrous moonshine", aliases: ["Conway–Norton conjecture"], kind: "theorem", types: ["formula", "correspondence"], importance: 4, statementComplexity: 4, subarea: "20C", field: [20, 11, 17], msc: ["20C", "11F", "17B"], msc5: "20C34",
      proofs: [
        { id: "monstrous-moonshine/twisted-denominator-identities", name: "Twisted denominator identities", premises: ["lie:monster-lie-algebra"], idea: "The twisted denominator identities of the Monster Lie algebra give replication formulas for the $T_{g}$; a completely replicable series is determined by finitely many coefficients, which Borcherds compares with those of the Hauptmoduln.", originalPaper: [{"authors":"Richard Borcherds", "title":"Monstrous Moonshine and Monstrous Lie Superalgebras", "journal":"Inventiones Mathematicae", "volume":"109", "pages":"405–444", "year":1992,"url":"https://doi.org/10.1007/bf01232032", "accessed":"2026-11-22"}], complexity: 5, year: 1992, people: ["richard-borcherds"] },
      ],
      formal: [
        { system: "lean", library: "lean-voa", level: "complete", decl: "VOA.Moonshine.ConwayNorton.monstrousMoonshine_unconditional", variants: [{ decl: "VOA.Moonshine.ConwayNorton.M8.conwayNortonConjecture_holds", matchNote: "States the Conway–Norton conjecture for every automorphism of the moonshine module V♮, without identifying Aut V♮ with the Monster; it lives in the library itself, which depends only on Mathlib." }], links: [{ kind: "project", url: "https://github.com/Fedor-Popov/Lean_VOA" }, { kind: "source", url: "https://github.com/Fedor-Popov/Lean_VOA/blob/faedf8eb9e3fe275d3ac09e645aac694e496e965/MoonshineCFSG/MoonshineCFSG/MoonshineLRCFSGBridge.lean" }, { kind: "document", url: "https://fedor-popov.github.io/Lean_VOA-book/" }], year: 2026, who: "Fedor K. Popov, Leonardo Rastelli", ai: { system: "Claude Opus, Claude Fable, Codex", company: "Anthropic, OpenAI" }, checkedBy: "author", accessed: "2026-11-25", foundBy: "Formalization search, run 2026-11-25 P1P2 collection-5-4/package-10 (B603.5)" },
      ],
      formula: String.raw`T_g(\tau) = \sum_{n \ge 0} \operatorname{tr}\bigl(g \mid V^\natural_n\bigr)\, q^{\,n-1} = J_{\Gamma_g}(\tau)`,
      text: "For every element g of the Monster, the McKay–Thompson series T<sub>g</sub> of the moonshine module V<sup>♮</sup> is the normalized Hauptmodul J<sub>Γ<sub>g</sub></sub> of a genus zero group Γ<sub>g</sub> commensurable with SL<sub>2</sub>(ℤ), as conjectured by Conway and Norton.",
      short: "For every element g of the Monster, the McKay–Thompson series T<sub>g</sub> of V<sup>♮</sup> is the normalized Hauptmodul of a genus zero group commensurable with SL<sub>2</sub>(ℤ).",
      concepts: ["gt:monster-group", "lie:vertex-operator-algebra", "ar:modular-group"],
      year: 1992, tags: { "fields-medal": [1998], "wolf-prize": [1992] }, stated: 1979, yearNote: "Conjectured by Conway and Norton (1979).", statedBy: ["john-horton-conway", "simon-p-norton"], people: ["richard-borcherds"] },
    { id: "mathieu-moonshine", name: "Mathieu moonshine", kind: "theorem", types: ["existence", "formula"], importance: 2, statementComplexity: 5, foundation: true, subarea: "20C", field: [20, 11], msc: ["20C", "11F"], msc5: "20C34",
      proofs: [
        { id: "mathieu-moonshine/multiplicities", name: "Multiplicities from congruences", premises: ["irreducible-characters-basis"], idea: "Gannon shows that the virtual multiplicities of each irreducible character, computed from the twisted series with the orthogonality of characters, are non-negative integers, using congruences and growth estimates for mock modular forms; the theory of mock modular forms lies outside these graphs.", complexity: 4 },
      ],
      formula: String.raw`H(\tau) = 2\,q^{-1/8}\bigl(-1 + 45q + 231q^2 + 770q^3 + \dots\bigr)`,
      text: "The coefficients of the mock modular form H(τ) attached to the elliptic genus of a K3 surface are dimensions of representations K<sub>n</sub> of the Mathieu group M<sub>24</sub> (Eguchi, Ooguri and Tachikawa 2010); there is a graded M<sub>24</sub>-module with the conjectured twisted series.",
      concepts: ["character", "gt:sporadic-group"],
      year: 2012, people: ["terry-gannon"] },
    // ------------------------------------------------------------ added 6 November 2026 (B119)
    { id: "frobenius-schur-indicator-theorem", name: "Frobenius–Schur indicator theorem", kind: "theorem", types: ["characterization", "formula"], importance: 2, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "frobenius-schur-indicator-theorem/symmetric-and-alternating-squares", name: "Symmetric and alternating squares", premises: ["character-orthogonality", "schur-lemma-scalars"], idea: "The character of $V \\otimes V$ splits as $\\chi_{\\operatorname{Sym}^2} + \\chi_{\\Lambda^2}$ with $\\chi_{\\operatorname{Sym}^2}(g) - \\chi_{\\Lambda^2}(g) = \\chi(g^{2})$, so $\\nu(\\chi) = \\langle\\chi_{\\operatorname{Sym}^2}, 1\\rangle - \\langle\\chi_{\\Lambda^2}, 1\\rangle$ by orthogonality. A G-invariant bilinear form on V is a G-map V → V*; by Schur's lemma there is at most one up to scalars, and it is symmetric or alternating. A symmetric form gives a real structure, an alternating one a quaternionic structure.", complexity: 3 },
      ],
      formula: String.raw`\nu(\chi) = \frac{1}{|G|}\sum_{g} \chi(g^2) \in \{1, 0, -1\}`,
      text: "For an irreducible complex representation of a finite group with character χ, the indicator ν(χ) is 1 if the representation is realizable over ℝ, 0 if χ is not real-valued, and −1 if χ is real but the representation is not realizable over ℝ (quaternionic type). Consequently Σ<sub>χ</sub> ν(χ) χ(1) is the number of solutions of g<sup>2</sup> = 1 in G.",
      concepts: ["frobenius-schur-indicator", "irreducible-character", "dual-representation", "tensor-product-of-representations"],
      year: 1906, people: ["ferdinand-georg-frobenius", "issai-schur"] },
    { id: "mackey-formula", name: "Mackey's decomposition formula", kind: "theorem", types: ["formula"], importance: 2, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "mackey-formula/double-cosets", name: "Decomposition along double cosets", premises: [], idea: "$\\operatorname{Ind}_{H}^{G} W$ is the direct sum of the subspaces $g \\otimes W$ over the cosets gH; the subgroup K permutes these subspaces, and its orbits are the double cosets KsH. The summand of one orbit is the representation of K induced from the stabilizer K ∩ sHs<sup>−1</sup> acting on $s \\otimes W$ by the conjugated representation.", complexity: 3, fromDefinitions: true },
      ],
      formula: String.raw`\operatorname{Res}_K \operatorname{Ind}_H^G W \cong \bigoplus_{s \in K \backslash G / H} \operatorname{Ind}_{K \cap sHs^{-1}}^{K} \bigl({}^{s}W\bigr)`,
      text: "For subgroups H and K of a finite group G and a representation W of H, the restriction to K of the induced representation is the direct sum, over a system of representatives s of the double cosets KsH, of the representations of K induced from K ∩ sHs<sup>−1</sup> by the conjugate representation <sup>s</sup>W(x) = W(s<sup>−1</sup>xs).",
      concepts: ["induced-representation", "restricted-representation", "gt:subgroup"],
      year: 1951, people: ["george-mackey"] },
    { id: "mackey-irreducibility-criterion", name: "Mackey's irreducibility criterion", kind: "theorem", types: ["characterization"], importance: 2, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "mackey-irreducibility-criterion/frobenius-and-mackey", name: "Frobenius reciprocity and Mackey's formula", premises: ["mackey-formula", "frobenius-reciprocity"], idea: "By Frobenius reciprocity $\\langle\\operatorname{Ind} W, \\operatorname{Ind} W\\rangle_{G} = {\\langle}W, \\operatorname{Res}_{H} \\operatorname{Ind} W\\rangle_{H}$; Mackey's formula with $K = H$ splits the right side into the term $s = 1$, which is ${\\langle}W, W\\rangle = 1$, and terms for the other double cosets, each the number of common constituents of the two representations of H ∩ sHs<sup>−1</sup>.", complexity: 3 },
      ],
      formula: String.raw`\operatorname{Ind}_H^G W \text{ irreducible} \iff W \text{ irreducible and } {}^{s}W, W \text{ disjoint on } H \cap sHs^{-1} \ (s \notin H)`,
      text: "Let H be a subgroup of a finite group G and W a complex representation of H. The induced representation is irreducible if and only if W is irreducible and, for every s ∈ G outside H, the representations <sup>s</sup>W and W restricted to H ∩ sHs<sup>−1</sup> have no common irreducible constituent. For normal H the condition says that W is not isomorphic to any of its conjugates.",
      concepts: ["induced-representation", "irreducible-representation", "restricted-representation"],
      year: 1951, people: ["george-mackey"] },
    { id: "frobenius-group-determinant", name: "Factorization of the group determinant", kind: "theorem", types: ["formula", "structure"], importance: 2, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "frobenius-group-determinant/regular-representation", name: "Decomposition of the regular representation", premises: ["irreducible-characters-basis", "aa:burnside-matrix-algebras"], idea: "The matrix $(x_{gh^{-1}})$ is the matrix of $\\Sigma x_{g}$ $\\rho_{\\mathrm{reg}}(g)$; the regular representation contains each irreducible $\\rho_{i}$ with multiplicity $d_{i}$, so the determinant is Π det($\\Sigma x_{g}$ $\\rho_{i}(g)$)<sup>d<sub>i</sub></sup>. By Burnside's theorem the matrix entries of $\\rho_{i}(g)$ span all $d_{i} \\times d_{i}$ matrices, so each factor is the generic determinant in independent linear forms and therefore irreducible.", complexity: 3 },
      ],
      formula: String.raw`\det\bigl(x_{gh^{-1}}\bigr)_{g,h \in G} = \prod_{i} \Phi_i(x)^{\,d_i},\quad \deg \Phi_i = d_i`,
      text: "The group determinant of a finite group G, the determinant of the matrix (x<sub>gh<sup>−1</sup></sub>) in |G| variables x<sub>g</sub>, factors over ℂ into distinct irreducible polynomials Φ<sub>i</sub>, one for each irreducible representation, each of degree d<sub>i</sub> equal to the degree of the representation and occurring with multiplicity d<sub>i</sub>. Dedekind's question about this factorization led Frobenius to define characters.",
      concepts: ["regular-representation", "irreducible-representation", "aa:group-ring"],
      year: 1896, tags: { wiki: true, "thousand-plus": true }, yearNote: "Dedekind posed the question.", people: ["ferdinand-georg-frobenius"] },
    { id: "brauer-nesbitt", name: "Brauer–Nesbitt theorem", kind: "theorem", types: ["characterization"], importance: 2, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C20",
      proofs: [
        { id: "brauer-nesbitt/density-and-composition-factors", name: "Density and composition factors", premises: ["aa:jordan-holder-modules", "aa:jacobson-density"], idea: "Replace both representations by the direct sums of their composition factors (Jordan–Hölder). For non-isomorphic simple modules the images of the group algebra are independent full matrix algebras by the density theorem, so one finds elements acting as an idempotent on one factor and as zero on the others; the characteristic polynomial of such an element counts the multiplicity of that factor, also in positive characteristic.", complexity: 3 },
      ],
      formula: String.raw`\det\bigl(T - \rho(g)\bigr) = \det\bigl(T - \sigma(g)\bigr) \;\Rightarrow\; \rho^{\mathrm{ss}} \cong \sigma^{\mathrm{ss}}`,
      text: "Two finite-dimensional representations of a group (or of an algebra) over a field have isomorphic semisimplifications, that is the same composition factors with the same multiplicities, if every element has the same characteristic polynomial in both. In characteristic 0 equal traces suffice. The theorem is the basis for reducing Galois representations modulo a prime.",
      concepts: ["group-representation", "modular-representation", "aa:simple-module"],
      year: 1937, people: ["richard-brauer", "cecil-j-nesbitt"], tags: { wiki: true, "thousand-plus": true } },
    { id: "green-correspondence", name: "Green correspondence", kind: "theorem", types: ["correspondence"], importance: 2, statementComplexity: 4, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C20",
      proofs: [
        { id: "green-correspondence/mackey-and-krull-schmidt", name: "Mackey's formula and Krull–Schmidt", premises: ["mackey-formula", "aa:krull-schmidt"], idea: "For an indecomposable kG-module U with vertex D, Mackey's formula decomposes $\\operatorname{Res}_{H} \\operatorname{Ind}_{H}^{G}$ along double cosets; the summands for double cosets outside H are induced from subgroups H ∩ sHs<sup>−1</sup>, and their vertices are p-subgroups of D ∩ sDs<sup>−1</sup>, which are smaller than D because s does not normalize D. By the Krull–Schmidt theorem exactly one indecomposable summand has vertex D, which gives the bijection.", complexity: 4 },
      ],
      formula: String.raw`\operatorname{Ind}_H^G V = f(V) \oplus (\text{summands with smaller vertices}),\quad H \supseteq N_G(D)`,
      text: "Let k be a field of characteristic p, G a finite group, D a p-subgroup and H a subgroup containing the normalizer of D. Induction and restriction give a bijection between the indecomposable kG-modules with vertex D and the indecomposable kH-modules with vertex D: each side has exactly one indecomposable summand with vertex D in the induced or restricted module, the others have smaller vertices.",
      concepts: ["modular-representation", "induced-representation", "restricted-representation", "defect-group", "aa:indecomposable-module"],
      year: 1964, people: ["sandy-green"] },
    { id: "ito-theorem", name: "Itô's theorem on character degrees", kind: "theorem", types: ["property"], importance: 2, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "ito-theorem/clifford-and-integrality", name: "Clifford theory and integrality", premises: ["clifford-theorem", "degree-divides-group-order"], idea: "By Clifford's theorem the restriction of $\\chi$ to the abelian normal subgroup A is a sum of conjugates of a linear character $\\lambda$, and $\\chi$ is induced from an irreducible character $\\psi$ of the inertia group T of $\\lambda$ extending a multiple of $\\lambda$. One shows $\\psi(1)$ divides |T : A| by applying the divisibility of degrees to a central extension of $T/A$, so χ(1) = |G : T| ψ(1) divides |G : A|.", complexity: 3 },
      ],
      formula: String.raw`A \trianglelefteq G \text{ abelian} \;\Rightarrow\; \chi(1) \mid |G : A|`,
      text: "If A is an abelian normal subgroup of a finite group G, then the degree of every irreducible complex character of G divides the index of A in G.",
      concepts: ["irreducible-character", "gt:normal-subgroup", "gt:abelian-group"],
      year: 1951, people: ["noboru-ito"] },
    { id: "burnside-brauer-tensor-powers", name: "Burnside–Brauer theorem on tensor powers", kind: "theorem", types: ["existence", "estimate"], importance: 2, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "burnside-brauer-tensor-powers/vandermonde-argument", name: "Vandermonde argument", premises: ["irreducible-characters-basis"], idea: "The multiplicity of an irreducible $\\psi$ in $V^{{\\otimes}n}$ is $(1/|G|)$ $\\Sigma_{g} \\chi(g)^{n}$ $\\bar{\\psi}(g)$. Group the elements by the m distinct values $a_{j}$ of $\\chi$; if $\\psi$ occurred in none of the first m powers, the vector of the sums over each value would be annihilated by a Vandermonde matrix, hence zero. Faithfulness means $\\chi(g) = \\chi(1)$ only for $g = 1$, so the sum belonging to the value $\\chi(1)$ is $\\psi(1) \\ne 0$, a contradiction.", complexity: 3 },
      ],
      formula: String.raw`\rho \text{ faithful},\ |\{\chi_\rho(g)\}| = m \;\Rightarrow\; \text{every irreducible occurs in } V^{\otimes 0}, \dots, V^{\otimes (m-1)}`,
      text: "If V is a faithful complex representation of a finite group G whose character takes m distinct values, then every irreducible representation of G occurs as a constituent of one of the tensor powers V<sup>⊗0</sup>, V<sup>⊗1</sup>, …, V<sup>⊗(m−1)</sup>.",
      concepts: ["tensor-product-of-representations", "irreducible-representation", "character"],
      year: 1911, yearNote: "Brauer (1964) extended the theorem.", people: ["william-burnside"] },
    { id: "brauer-splitting-field-theorem", name: "Brauer's theorem on splitting fields", kind: "theorem", types: ["existence"], importance: 2, statementComplexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "brauer-splitting-field-theorem/induction-from-elementary-subgroups", name: "Induction from elementary subgroups", premises: ["brauer-induction-theorem"], idea: "Elementary groups are monomial, so their irreducible characters are induced from linear characters, whose values are e-th roots of unity and which are realized over $\\mathbb{Q}(\\zeta_{e})$. By Brauer's induction theorem every irreducible character $\\chi$ is an integral combination of such induced characters, so $\\chi$ is the character of a virtual representation over $\\mathbb{Q}(\\zeta_{e})$; since $\\langle\\chi, \\chi\\rangle = 1$ and the Schur index divides the multiplicities, $\\chi$ itself is realized over $\\mathbb{Q}(\\zeta_{e})$.", complexity: 4 },
      ],
      formula: String.raw`e = \exp(G) \;\Rightarrow\; \mathbb Q(\zeta_e) \text{ is a splitting field for } G`,
      text: "Every complex representation of a finite group G of exponent e can be realized by matrices with entries in the cyclotomic field ℚ(ζ<sub>e</sub>); more generally every field of characteristic 0 containing the e-th roots of unity is a splitting field for G. Conjectured by Schur and Maschke.",
      concepts: ["group-representation", "ant:root-of-unity", "ant:cyclotomic-field"],
      year: 1945, people: ["richard-brauer"] },
    { id: "murnaghan-nakayama-rule", name: "Murnaghan–Nakayama rule", kind: "theorem", types: ["formula"], importance: 2, statementComplexity: 3, subarea: "20C", field: [20, 5], msc: ["20C", "05E"], msc5: "20C30",
      proofs: [
        { id: "murnaghan-nakayama-rule/power-sums-times-schur-functions", name: "Power sums times Schur functions", premises: ["frobenius-characteristic-map"], idea: "Under the characteristic map the character values satisfy $p_{\\mu} = \\Sigma_{\\lambda} \\chi^{\\lambda}(\\mu)$ $s_{\\lambda}$. Multiplying a Schur function by a power sum $p_{r}$ adds border strips of size r with sign $(-1)^{\\mathrm{height}}$, as one sees from the bialternant formula for $s_{\\lambda}$; removing the parts of $\\mu$ one at a time gives the rule.", complexity: 3 },
      ],
      formula: String.raw`\chi^{\lambda}(\mu) = \sum_{\xi} (-1)^{\operatorname{ht}(\xi)}\, \chi^{\lambda \setminus \xi}(\mu \setminus \mu_1)`,
      text: "The value of the irreducible character χ<sup>λ</sup> of the symmetric group at a permutation of cycle type μ is the sum, over all border strips ξ of size μ<sub>1</sub> that can be removed from the Young diagram of λ, of (−1) to the height of ξ (its number of rows minus one) times χ<sup>λ∖ξ</sup> at the cycle type with μ<sub>1</sub> removed.",
      concepts: ["irreducible-character", "specht-module", "co:integer-partition", "co:young-diagram"],
      year: 1937, people: ["francis-dominic-murnaghan", "tadashi-nakayama"] },
    { id: "branching-rule-symmetric-group", name: "Branching rule for the symmetric groups", kind: "theorem", types: ["formula"], importance: 2, statementComplexity: 3, subarea: "20C", field: [20, 5], msc: ["20C", "05E"], msc5: "20C30",
      proofs: [
        { id: "branching-rule-symmetric-group/murnaghan-nakayama-with-a-fixed-point", name: "Character values with a fixed point", year: "19XX", yearNote: "Later proof from the Murnaghan–Nakayama rule (1937); the first proof was given by Young (around 1900).", premises: ["murnaghan-nakayama-rule", "irreducible-characters-basis"], idea: "An element of $S_{n-1}$ of cycle type $\\mu$ has cycle type $(\\mu, 1)$ in $S_{n}$. The Murnaghan–Nakayama rule with a part of size 1 gives $\\chi^{\\lambda}(\\mu, 1) = \\Sigma \\chi^{\\lambda - \\Box}(\\mu)$ over the removable boxes; since a representation is determined by its character, the restriction is the stated direct sum.", complexity: 3 },
      ],
      formula: String.raw`\operatorname{Res}^{S_n}_{S_{n-1}} S^{\lambda} \cong \bigoplus_{\lambda^- = \lambda - \square} S^{\lambda^-}`,
      text: "The restriction of the irreducible representation S<sup>λ</sup> of the symmetric group S<sub>n</sub> to S<sub>n−1</sub> is multiplicity-free: it is the direct sum of the S<sup>μ</sup> over all partitions μ obtained from λ by removing one corner box. By Frobenius reciprocity, induction to S<sub>n+1</sub> adds one box in all possible ways (Young's rule for one box).",
      concepts: ["specht-module", "restricted-representation", "induced-representation", "co:young-diagram"],
      year: 1900, people: ["alfred-young"] },
    { id: "brauer-k-b-conjecture", name: "Brauer's k(B) conjecture", kind: "conjecture", types: ["estimate"], importance: 2, statementComplexity: 4, expectedProofComplexity: 5, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C20",
      proofs: [],
      formula: String.raw`k(B) \le |D|`,
      text: "For every p-block B of a finite group with defect group D, the number k(B) of ordinary irreducible characters in B is at most the order of D (Brauer's problem 3, 1954). It is known for p-solvable groups (by the solution of the k(GV) problem, 2004) and many other cases.",
      concepts: ["block-of-group-algebra", "defect-group", "irreducible-character"],
      year: 1954, people: ["richard-brauer"] },
  ],
};
