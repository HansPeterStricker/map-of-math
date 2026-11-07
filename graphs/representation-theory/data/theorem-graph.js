// 4 November 2026: all nodes with first class 22 (Lie groups) moved to ../../lie-theory/ ("lie:"); the folder now covers 20C.
// Data of the theorem graph (theorems.html): theorems, lemmas, corollaries and conjectures of representation theory,
// MSC 2020 20C (representations of groups), 22 (topological and Lie groups) and, provisionally, 17B (Lie algebras, no
// folder of its own yet). In English. Built on 3 November 2026 from the 79 nodes of the older map model in
// data/theorems.js (
// Merged on 3 November 2026: the Lie algebras (17B) now live in ../../lie-theory/ ("lie:"), the Oppenheim conjecture in
// ../../diophantine-number-theory/ ("dio:"); the former placeholders of the area "basic" moved to their home folders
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
// names that theory. `fromDefinitions: true` marks a proof from definitions and axioms alone. `area` is the
// three-character class. Results of linear algebra, functional analysis, measure theory and sheaf theory that the
// proofs use have the area "basic" until they have a folder. References: "st:", "ent:", "gt:", "ca:", "ag:", "ar:",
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

  // areas: as in the concept graph of the folder where it has the class
  areas: {
    basic: "Results from other areas without a home folder yet",
    "20C": "20C Representation theory of groups",
  },

  kinds: { axiom: "Axiom", theorem: "Theorem", lemma: "Lemma", corollary: "Corollary", conjecture: "Conjecture" },

  theorems: [
    // ------------------------------------------------------------ 20C Ordinary characters of finite groups
    { id: "schur-lemma", name: "Schur's lemma", kind: "lemma", importance: 4, area: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "schur-lemma/kernel-and-image", name: "Kernel and image", premises: [], idea: "The kernel of f is a subrepresentation of V and the image a subrepresentation of W. Since V and W are irreducible, f ≠ 0 forces ker f = 0 and im f = W.", fromDefinitions: true, year: 1905, who: "Schur" },
        { id: "schur-lemma/special-case-of-schur-s-lemma", name: "Special case of Schur's lemma for modules", premises: ["aa:schur-lemma-modules"],
          idea: "A representation of G over k is a module over the group algebra k[G], irreducible representations are simple modules and intertwining maps are module homomorphisms; Schur's lemma for modules applies.", specialCaseOf: "aa:schur-lemma-modules" },
      ],
      formula: String.raw`f : V \to W,\ f \ne 0 \;\Rightarrow\; f \text{ is an isomorphism}`,
      text: "An intertwining map between two irreducible representations of a group is either zero or an isomorphism. The same holds for simple modules over any algebra, such as representations of a Lie algebra.",
      concepts: ["intertwining-map", "irreducible-representation"],
      year: 1905, who: "Schur" },
    { id: "schur-lemma-scalars", name: "Schur's lemma over an algebraically closed field", kind: "corollary", importance: 2, area: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "schur-lemma-scalars/an-eigenvalue-and-schur", name: "An eigenvalue and Schur's lemma", premises: ["schur-lemma", "la:eigenvalue-existence"], idea: "An intertwining map f has an eigenvalue λ; f − λ is intertwining and not injective, so it is zero by Schur's lemma." },
      ],
      formula: String.raw`\operatorname{End}_G(V) = k \cdot \mathrm{id}_V`,
      text: "Over an algebraically closed field every intertwining map of a finite-dimensional irreducible representation V to itself is a scalar multiple of the identity.",
      concepts: ["intertwining-map", "irreducible-representation", "gal:algebraic-closure"],
      year: 1905, who: "Schur" },
    { id: "maschke-theorem", name: "Maschke's theorem", kind: "theorem", importance: 3, area: "20C", field: [20], msc: ["20C"], msc5: "20C05",
      proofs: [
        { id: "maschke-theorem/averaging-a-projection", name: "Averaging a projection", premises: ["la:basis-and-dimension"], methods: ["averaging-over-group"], idea: "For a subrepresentation W choose any linear projection p of V onto W along a complementary subspace; the average p′ = (1/|G|) Σ ρ(g) p ρ(g)<sup>−1</sup> is an intertwining projection onto W, and its kernel is an invariant complement. Induction on the dimension." },
      ],
      formula: String.raw`V = V_1 \oplus \dots \oplus V_k`,
      text: "Every finite-dimensional representation of a finite group over a field whose characteristic does not divide the order of the group is completely reducible.",
      concepts: ["completely-reducible", "group-representation", "gt:finite-group"],
      year: 1898, who: "Maschke" },
    { id: "character-orthogonality", name: "Orthogonality relations for characters", kind: "theorem", importance: 3, area: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "character-orthogonality/averaging-and-schur-s-lemma", name: "Averaging and Schur's lemma", premises: ["schur-lemma-scalars"], methods: ["averaging-over-group"], idea: "For a linear map f : V → W the average (1/|G|) Σ σ(g) f ρ(g)<sup>−1</sup> is intertwining; by Schur's lemma it is zero for non-isomorphic irreducible V, W and the scalar tr(f)/dim V for V = W. Taking f to be the matrix units and the trace gives the relations for the matrix coefficients and hence for the characters." },
      ],
      formula: String.raw`\langle \chi, \psi \rangle = \delta_{\chi\psi}`,
      text: "The irreducible complex characters of a finite group are orthonormal for the inner product of class functions; more generally ⟨χ<sub>V</sub>, χ<sub>W</sub>⟩ is the dimension of the space of intertwining maps from V to W.",
      concepts: ["irreducible-character", "character-inner-product"],
      year: 1896, who: "Frobenius" },
    { id: "irreducible-characters-basis", name: "Irreducible characters form a basis of the class functions", kind: "theorem", importance: 3, area: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "irreducible-characters-basis/class-functions-orthogonal", name: "Class functions orthogonal to all characters", premises: ["character-orthogonality", "maschke-theorem"], idea: "Orthonormality gives linear independence. If a class function f is orthogonal to all irreducible characters, the central element Σ f̄(g) g of ℂ[G] acts as zero on every irreducible representation by Schur's lemma, hence on the regular representation, which is completely reducible by Maschke's theorem; so it is zero. The multiplicities in the regular representation are ⟨χ<sub>reg</sub>, χ⟩ = χ(1)." },
      ],
      formula: String.raw`|\operatorname{Irr}(G)| = \#\{\text{conjugacy classes}\},\quad \sum_{\chi} \chi(1)^2 = |G|,\quad \sum_{\chi} \chi(g)\overline{\chi(h)} = |C_G(g)|\,\delta_{g \sim h}`,
      text: "The irreducible characters of a finite group G form an orthonormal basis of the space of class functions; their number is the number of conjugacy classes of G. The regular representation contains each irreducible representation with multiplicity equal to its degree, so the squares of the degrees add up to |G|, and the columns of the character table are orthogonal. A representation is determined by its character.",
      concepts: ["irreducible-character", "class-function", "gt:conjugacy-class", "regular-representation", "character-table"],
      year: 1896, who: "Frobenius, Burnside" },
    { id: "frobenius-reciprocity", name: "Frobenius reciprocity", kind: "theorem", importance: 3, area: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "frobenius-reciprocity/exchanging-the-sums", name: "Exchanging the sums", premises: [], idea: "Insert the formula Ind ψ(g) = (1/|H|) Σ<sub>x</sub> ψ(x<sup>−1</sup>gx) of the definition and substitute h = x<sup>−1</sup>gx in the double sum; both sides become (1/|H|) Σ<sub>h∈H</sub> ψ(h) χ̄(h).", fromDefinitions: true },
      ],
      formula: String.raw`\langle \operatorname{Ind}_H^G \psi, \chi \rangle_G = \langle \psi, \operatorname{Res}^G_H \chi \rangle_H`,
      text: "For a subgroup H of a finite group G, a class function ψ on H and a class function χ on G, the inner product of the induced class function with χ equals the inner product of ψ with the restriction of χ.",
      concepts: ["induced-representation", "restricted-representation", "character-inner-product"],
      year: 1898, who: "Frobenius" },
    { id: "mackey-double-cosets", name: "Intertwining maps of permutation representations", kind: "lemma", importance: 2, area: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "mackey-double-cosets/invariant-matrices-on-pairs", name: "Invariant matrices on pairs of cosets", premises: [], idea: "A linear map from k[G/H] to k[G/K] is a matrix indexed by G/K × G/H; it is intertwining exactly when the matrix is constant on the G-orbits of pairs, and these orbits correspond to the double cosets HgK.", fromDefinitions: true },
      ],
      formula: String.raw`\dim \operatorname{Hom}_G\bigl(\operatorname{Ind}_H^G 1, \operatorname{Ind}_K^G 1\bigr) = |H\backslash G/K|`,
      text: "For subgroups H and K of a finite group G, the intertwining maps from the permutation representation on G/H to that on G/K have a basis indexed by the double cosets HgK (a special case of Mackey's formula).",
      concepts: ["induced-representation", "intertwining-map", "gt:coset", "permutation-representation"],
      year: 1951, who: "Mackey" },
    { id: "central-character-integrality", name: "Integrality of central characters", kind: "lemma", importance: 1, area: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "central-character-integrality/class-sums-form-a-finitely", name: "Class sums form a finitely generated ring", premises: ["schur-lemma-scalars", "ca:integral-element-criterion"], idea: "By Schur's lemma the class sums K̂, which span the centre of ℂ[G], act on the representation by scalars ω<sub>χ</sub>(K̂). The class sums span a subring of the centre that is a finitely generated ℤ-module, since K̂L̂ is an integral combination of class sums; hence its image under the homomorphism ω<sub>χ</sub> consists of algebraic integers." },
      ],
      formula: String.raw`\omega_\chi(\hat K) = \frac{|K|\,\chi(g)}{\chi(1)} \in \overline{\mathbb Z}`,
      text: "For an irreducible character χ of a finite group and a conjugacy class K with g ∈ K, the number |K|χ(g)/χ(1) is an algebraic integer.",
      concepts: ["central-character", "irreducible-character", "ant:algebraic-integer"],
      year: 1896, who: "Frobenius" },
    { id: "degree-divides-group-order", name: "Degrees of irreducible characters divide the group order", kind: "theorem", importance: 2, area: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "degree-divides-group-order/central-characters", name: "Central characters and orthogonality", premises: ["central-character-integrality", "character-orthogonality", "ca:integral-closure-is-ring", "ent:coprime-divides-product"], idea: "By orthogonality |G|/χ(1) = Σ<sub>K</sub> ω<sub>χ</sub>(K̂) χ̄(g<sub>K</sub>), a sum of products of algebraic integers (the character values are sums of roots of unity), hence an algebraic integer. A rational algebraic integer is an integer: in a monic integer equation for a reduced fraction a/b the prime factors of b would divide a." },
      ],
      formula: String.raw`\chi(1) \mid |G|`,
      text: "The degree of every irreducible complex character of a finite group G divides the order of G.",
      concepts: ["irreducible-character", "gt:order-of-group"],
      year: 1896, who: "Frobenius" },
    { id: "burnside-character-vanishing", name: "Burnside's vanishing lemma", kind: "lemma", importance: 2, area: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "burnside-character-vanishing/norm-of-an-average-of-roots", name: "Norm of an average of roots of unity", premises: ["central-character-integrality", "ent:bezout-identity", "ca:integral-closure-is-ring", "gal:fundamental-theorem-of-galois-theory"], idea: "With a|K| + bχ(1) = 1 the number α = χ(g)/χ(1) = aω<sub>χ</sub>(K̂) + bχ(g) is an algebraic integer. It is an average of χ(1) roots of unity, so all its Galois conjugates have absolute value at most 1, and their product, a rational integer fixed by the Galois group, has absolute value less than 1 unless |α| = 1; so α = 0 or |α| = 1." },
      ],
      formula: String.raw`\gcd(|K|, \chi(1)) = 1 \;\Rightarrow\; \chi(g) = 0 \ \text{or}\ |\chi(g)| = \chi(1)`,
      text: "If an irreducible character χ and a conjugacy class K of g have coprime χ(1) and |K|, then χ(g) = 0 or |χ(g)| = χ(1).",
      concepts: ["irreducible-character", "gt:conjugacy-class"],
      year: 1904, who: "Burnside" },
    { id: "clifford-theorem", name: "Clifford's theorem on normal subgroups", kind: "theorem", importance: 2, area: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "clifford-theorem/conjugates-of-an-irreducible", name: "Conjugates of an irreducible constituent", premises: ["maschke-theorem"], idea: "Res V is completely reducible by Maschke's theorem; for an irreducible W in it, Σ<sub>g</sub> gW is G-invariant and hence all of V, and each gW is an irreducible representation of N because N is normal. G permutes the isotypic components transitively, so all multiplicities agree." },
      ],
      formula: String.raw`\operatorname{Res}^G_N V \cong e\,(W_1 \oplus \dots \oplus W_t),\quad W_i = g_i W`,
      text: "The restriction of an irreducible representation V of a finite group G to a normal subgroup N is a direct sum of the G-conjugates g<sub>i</sub>W of one irreducible representation W of N, all with the same multiplicity e.",
      concepts: ["restricted-representation", "irreducible-representation", "gt:normal-subgroup"],
      year: 1937, who: "Clifford" },
    { id: "artin-induction-theorem", name: "Artin's induction theorem", kind: "theorem", importance: 2, area: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "artin-induction-theorem/restriction-to-cyclic", name: "Restriction to cyclic subgroups", premises: ["frobenius-reciprocity", "irreducible-characters-basis"], idea: "The induced characters span the class functions over ℚ: a class function orthogonal to all of them has, by Frobenius reciprocity, restriction orthogonal to every character of every cyclic subgroup C, hence restriction 0 on C; every element lies in a cyclic subgroup. The integral form comes from an explicit formula for |G|·1 as a combination of Ind<sub>C</sub> θ<sub>C</sub>." },
      ],
      formula: String.raw`|G|\,\chi = \sum_{C \text{ cyclic}} a_C \operatorname{Ind}_C^G \theta_C,\quad a_C \in \mathbb Z`,
      text: "Every character of a finite group is a linear combination with rational coefficients of characters induced from cyclic subgroups; |G| times it is an integral combination of such induced characters.",
      concepts: ["induced-representation", "character", "gt:cyclic-group"],
      year: 1930, who: "Artin" },
    { id: "brauer-induction-theorem", name: "Brauer's induction theorem", kind: "theorem", importance: 3, area: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "brauer-induction-theorem/elementary-subgroups-brauer", name: "Elementary subgroups (Brauer, Tate)", premises: ["frobenius-reciprocity", "irreducible-characters-basis", "clifford-theorem", "gt:sylow-theorems", "gt:finite-nilpotent-product-of-sylow", "ca:integral-closure-is-ring"], idea: "By Frobenius reciprocity the integral span of the characters induced from elementary subgroups is an ideal in the ring of virtual characters, so it suffices to show that it contains 1. For each prime p one constructs, with the integrality of character values, a combination congruent to 1 modulo p at every element; with the Sylow theorems the index becomes prime to p (Brauer and Tate). Elementary groups are nilpotent and therefore monomial: by Clifford's theorem each irreducible character is induced from a linear character of a subgroup.", year: 1955, who: "Brauer, Tate" },
        { id: "brauer-induction-theorem/brauer-s-original-proof", name: "Brauer's original proof", premises: ["artin-induction-theorem", "gt:sylow-theorems"], year: 1947, who: "Brauer",
          idea: "Starting from Artin's theorem with denominators |G|, Brauer removes the denominators prime by prime with characters of the p-elementary subgroups attached to the Sylow p-subgroups of centralizers." },
      ],
      formula: String.raw`\chi = \sum_i n_i \operatorname{Ind}_{H_i}^{G} \lambda_i,\quad n_i \in \mathbb Z`,
      text: "Every character of a finite group G is an integral combination of characters induced from linear characters λ<sub>i</sub> of elementary subgroups H<sub>i</sub> (direct products of a cyclic group and a p-group).",
      concepts: ["induced-representation", "linear-character", "character"],
      year: 1947, who: "Brauer" },
    { id: "frobenius-kernel-theorem", name: "Frobenius's theorem on Frobenius groups", kind: "theorem", importance: 2, area: "20C", field: [20], msc: ["20C", "20D"], msc5: "20C15",
      proofs: [
        { id: "frobenius-kernel-theorem/extending-characters-of-h", name: "Extending characters of H (Frobenius)", premises: ["frobenius-reciprocity", "irreducible-characters-basis", "gt:kernel-is-normal"], methods: ["character-method"], idea: "Every irreducible character θ of H extends to a class function θ* on G that is constant on the elements of N; with Frobenius reciprocity θ* is an integral combination of characters with ⟨θ*, θ*⟩ = 1 and θ*(1) > 0, hence an irreducible character. N is the intersection of the kernels of the θ*, and kernels of representations are normal." },
      ],
      formula: String.raw`N = \Bigl(G \setminus \bigcup_{g \in G} gHg^{-1}\Bigr) \cup \{1\} \;\trianglelefteq\; G`,
      text: "If a subgroup H of a finite group G satisfies H ∩ gHg<sup>−1</sup> = 1 for g ∉ H, then the elements outside all conjugates of H, together with 1, form a normal subgroup N with G = NH.",
      concepts: ["induced-representation", "gt:normal-subgroup", "gt:conjugation"],
      year: 1901, who: "Frobenius" },
    { id: "irreducible-representations-symmetric-group", name: "Irreducible representations of the symmetric group", kind: "theorem", importance: 3, area: "20C", field: [20], msc: ["20C", "05E"], msc5: "20C30",
      proofs: [
        { id: "irreducible-representations-symmetric-group/specht-modules-and-james", name: "Specht modules and James's submodule theorem", premises: ["irreducible-characters-basis", "gt:conjugacy-in-symmetric-group"], idea: "James's submodule theorem: every submodule of the permutation module M<sup>λ</sup> on λ-tabloids contains S<sup>λ</sup> or lies in its orthogonal complement, which gives irreducibility; a dominance argument shows Hom(S<sup>λ</sup>, M<sup>μ</sup>) = 0 unless λ ⊵ μ, so the S<sup>λ</sup> are distinct. Their number is the number of partitions, which is the number of conjugacy classes (cycle types), so they are all irreducible representations.", year: 1978, who: "James" },
      ],
      formula: String.raw`\operatorname{Irr}(S_n) = \{\, S^\lambda : \lambda \vdash n \,\},\quad S^\lambda \not\cong S^\mu \;(\lambda \ne \mu)`,
      text: "Over ℚ (and over every field of characteristic 0) the Specht modules S<sup>λ</sup>, one for each partition λ of n, are irreducible, pairwise non-isomorphic, and are all irreducible representations of S<sub>n</sub>.",
      concepts: ["specht-module", "irreducible-representation", "gt:symmetric-group", "co:integer-partition"],
      year: 1900, who: "Frobenius; Young" },
    { id: "frobenius-characteristic-map", name: "Frobenius characteristic map", kind: "theorem", importance: 2, area: "20C", field: [20], msc: ["20C", "05E"], msc5: "20C30",
      proofs: [
        { id: "frobenius-characteristic-map/power-sums-and-the-hall-inner", name: "Power sums and the Hall inner product", premises: ["irreducible-representations-symmetric-group", "frobenius-reciprocity"], idea: "The power sums are orthogonal with ⟨p<sub>ρ</sub>, p<sub>ρ</sub>⟩ = |centralizer|, which makes ch an isometry. Induction from a Young subgroup S<sub>λ<sub>1</sub></sub> × … corresponds to the product of complete symmetric functions h<sub>λ</sub> by Frobenius reciprocity; the Jacobi–Trudi determinant then gives a virtual character with image s<sub>λ</sub> and norm 1 whose positive constituent is χ<sup>λ</sup>." },
      ],
      formula: String.raw`\operatorname{ch}(\chi^\lambda) = s_\lambda,\quad \operatorname{ch}(\chi) = \frac{1}{n!}\sum_{w \in S_n} \chi(w)\, p_{\rho(w)}`,
      text: "The map ch, which sends a class function χ of S<sub>n</sub> to (1/n!) Σ χ(w) p<sub>ρ(w)</sub> (power sums of the cycle type), is an isometry from the class functions with the character inner product to the symmetric functions of degree n with the Hall inner product; it maps the irreducible character χ<sup>λ</sup> to the Schur function s<sub>λ</sub> and induction products to products.",
      concepts: ["irreducible-character", "gt:symmetric-group", "co:symmetric-polynomial", "co:schur-polynomial"],
      year: 1900, who: "Frobenius" },
    { id: "schur-weyl-duality", name: "Schur–Weyl duality", kind: "theorem", importance: 3, area: "20C", field: [20], msc: ["20C", "20G"], msc5: "20C30",
      proofs: [
        { id: "schur-weyl-duality/double-centralizer", name: "Double centralizer", premises: ["irreducible-representations-symmetric-group", "aa:double-centralizer-theorem"], idea: "The commutant of S<sub>k</sub> in End(V<sup>⊗k</sup>) is spanned by the elements g<sup>⊗k</sup> (polarization of symmetric tensors); the double centralizer theorem then pairs the irreducible representations of S<sub>k</sub> occurring in V<sup>⊗k</sup> with irreducible representations of GL(V)." },
      ],
      formula: String.raw`V^{\otimes k} \;\cong\; \bigoplus_{\lambda \vdash k,\ \ell(\lambda) \le n} S^\lambda \otimes \mathbb S_\lambda(V)`,
      text: "For a complex vector space V of dimension n, the actions of S<sub>k</sub> (permuting factors) and of GL(V) on V<sup>⊗k</sup> are each other's commutants; V<sup>⊗k</sup> is the sum of S<sup>λ</sup> ⊗ 𝕊<sub>λ</sub>(V) over the partitions λ of k with at most n rows, where the 𝕊<sub>λ</sub>(V) are pairwise distinct irreducible representations of GL(V).",
      concepts: ["specht-module", "gt:general-linear-group", "ca:tensor-product", "co:integer-partition", "tensor-product-of-representations"],
      year: 1901, who: "Schur; Weyl 1939" },
    { id: "mckay-correspondence", name: "McKay correspondence", kind: "theorem", importance: 3, foundation: true, area: "20C", field: [20, 14], msc: ["20C", "14E"], msc5: "20C15",
      proofs: [
        { id: "mckay-correspondence/character-tables-of-klein", name: "Character tables of Klein's groups (McKay)", premises: ["irreducible-characters-basis"], idea: "Decompose V<sub>i</sub> ⊗ ℂ<sup>2</sup> with characters for each group in Klein's list (cyclic, binary dihedral, tetrahedral, octahedral, icosahedral) and compare with the resolution graphs of the Kleinian singularities. Klein's list and the resolutions are geometry outside these graphs." },
      ],
      formula: String.raw`\Gamma(G) \in \{\tilde A_n,\ \tilde D_n,\ \tilde E_6,\ \tilde E_7,\ \tilde E_8\}`,
      text: "For a finite subgroup G of SL<sub>2</sub>(ℂ), the graph with the irreducible representations as vertices and an edge V<sub>i</sub>—V<sub>j</sub> when V<sub>j</sub> occurs in V<sub>i</sub> ⊗ ℂ<sup>2</sup> is an extended Dynkin diagram of type ADE, the same as the dual graph of the minimal resolution of ℂ<sup>2</sup>/G.",
      concepts: ["irreducible-representation", "lie:dynkin-diagram", "gt:finite-group", "tensor-product-of-representations"],
      year: 1980, who: "McKay" },
    { id: "frobenius-sl2-minimal-degree", name: "Minimal degree of representations of SL₂(𝔽ₚ)", kind: "theorem", importance: 2, area: "20C", field: [20], msc: ["20C"], msc5: "20C33",
      proofs: [
        { id: "frobenius-sl2-minimal-degree/characters-of-the-unipotent", name: "Characters of the unipotent subgroup", premises: ["maschke-theorem", "schur-lemma-scalars"], idea: "Restrict to the unipotent subgroup U ≅ 𝔽<sub>p</sub>: by Maschke's theorem and Schur's lemma it splits into linear characters ψ<sub>a</sub>(x) = e<sup>2πiax/p</sup>, and a nontrivial representation contains some ψ<sub>a</sub> with a ≠ 0, since U and its conjugates generate the group. Conjugation by the diagonal matrices diag(t, t<sup>−1</sup>) maps ψ<sub>a</sub> to ψ<sub>at<sup>2</sup></sub>, so the (p − 1)/2 characters ψ<sub>at<sup>2</sup></sub> all occur." },
      ],
      formula: String.raw`\chi(1) \ge \frac{p - 1}{2}`,
      text: "For a prime p ≥ 3, every nontrivial irreducible complex representation of SL<sub>2</sub>(𝔽<sub>p</sub>) has degree at least (p − 1)/2.",
      concepts: ["irreducible-representation", "gt:special-linear-group", "ft:finite-field"],
      year: 1896, who: "Frobenius" },

    // ------------------------------------------------------------ 20C Modular representations and blocks
    { id: "brauer-characters-basis", name: "Irreducible Brauer characters", kind: "theorem", importance: 2, area: "20C", field: [20], msc: ["20C"], msc5: "20C20",
      proofs: [
        { id: "brauer-characters-basis/p-modular-systems-brauer", name: "p-modular systems (Brauer)", premises: ["irreducible-characters-basis", "ca:hensel-lemma"], idea: "Take a p-modular system (a complete discrete valuation ring 𝒪 of characteristic 0 with residue field k of characteristic p); reduction modulo the maximal ideal of an 𝒪-form of each representation gives the decomposition, and idempotents lift by Hensel's lemma. Linear independence and spanning follow from the corresponding statements for ordinary characters and Brauer's characterization of characters." },
      ],
      formula: String.raw`|\operatorname{IBr}_p(G)| = \#\{p\text{-regular classes}\},\quad \chi|_{G_{p'}} = \sum_{\varphi} d_{\chi\varphi}\, \varphi`,
      text: "For a finite group G and a prime p, the irreducible Brauer characters form a basis of the class functions on the p-regular elements; their number is the number of p-regular conjugacy classes, and the restriction of every ordinary character to the p-regular elements is a non-negative integral combination of them (decomposition numbers).",
      concepts: ["brauer-character", "irreducible-character", "ant:p-adic-integers", "modular-representation"],
      year: 1935, who: "Brauer, Nesbitt" },
    { id: "brauer-first-main-theorem", name: "Brauer's first main theorem", kind: "theorem", importance: 2, area: "20C", field: [20], msc: ["20C"], msc5: "20C20",
      proofs: [
        { id: "brauer-first-main-theorem/brauer-homomorphism", name: "Brauer homomorphism", premises: ["brauer-characters-basis", "gt:sylow-theorems"], idea: "The Brauer homomorphism Br<sub>D</sub>, which keeps the part of a central element supported on the centralizer of D, maps the block idempotents of G with defect group containing D to sums of block idempotents of N<sub>G</sub>(D)C<sub>G</sub>(D); defect groups are p-subgroups and lie in Sylow subgroups, which are conjugate, and a counting with the defect classes gives the bijection." },
      ],
      formula: String.raw`\operatorname{Bl}(G \mid D) \;\longleftrightarrow\; \operatorname{Bl}(N_G(D) \mid D)`,
      text: "For a p-subgroup D of a finite group G, the Brauer correspondence is a bijection between the blocks of G with defect group D and the blocks of the normalizer N<sub>G</sub>(D) with defect group D.",
      concepts: ["block-of-group-algebra", "defect-group", "gt:normalizer"],
      year: 1944, who: "Brauer" },
    { id: "broue-conjecture", name: "Broué's abelian defect group conjecture", kind: "conjecture", importance: 2, area: "20C", field: [20], msc: ["20C"], msc5: "20C20",
      proofs: [],
      formula: String.raw`D^b(B\text{-mod}) \;\simeq\; D^b(b\text{-mod})`,
      text: "If a block B of a finite group has an abelian defect group D, then B and its Brauer correspondent b in N<sub>G</sub>(D) are derived equivalent. Proved among others for blocks with cyclic defect groups (Rickard, Linckelmann) and for the symmetric groups (Chuang, Kessar, Rouquier).",
      concepts: ["block-of-group-algebra", "defect-group", "ha:derived-category"],
      year: 1990, who: "Broué" },
    { id: "alperin-weight-conjecture", name: "Alperin's weight conjecture", kind: "conjecture", importance: 2, area: "20C", field: [20], msc: ["20C"], msc5: "20C20",
      proofs: [],
      formula: String.raw`l(B) = \bigl|\mathcal W(B)\bigr|`,
      text: "The number l(B) of irreducible Brauer characters in a block B of a finite group equals the number of B-weights, conjugacy classes of pairs (Q, S) of a p-subgroup Q and a projective simple module S of k[N<sub>G</sub>(Q)/Q] belonging to B.",
      concepts: ["brauer-character", "block-of-group-algebra", "gt:p-group"],
      year: 1987, who: "Alperin" },
    { id: "chuang-rouquier", name: "Chuang–Rouquier theorem (sl₂-categorification)", kind: "theorem", importance: 2, area: "20C", field: [20], msc: ["20C"], msc5: "20C30",
      proofs: [
        { id: "chuang-rouquier/sl2-categorification", name: "sl<sub>2</sub>-categorification", premises: ["irreducible-representations-symmetric-group", "brauer-first-main-theorem", "iwahori-hecke-standard-basis"], idea: "The functors of inducing and restricting and taking eigenspaces of the Jucys–Murphy elements give an action of the affine Hecke algebra and an sl<sub>2</sub>-categorification on the sum of the module categories; Rickard's complex built from these functors is an equivalence between blocks exchanged by the simple reflection of the affine Weyl group." },
      ],
      formula: String.raw`D^b(B\text{-mod}) \;\simeq\; D^b(B'\text{-mod})`,
      text: "Any two blocks of symmetric groups over a field of characteristic p with the same weight are derived equivalent; with the result of Chuang and Kessar this proves Broué's conjecture for the symmetric groups.",
      concepts: ["block-of-group-algebra", "gt:symmetric-group", "ha:derived-category"],
      year: 2004, who: "Chuang, Rouquier" },

    // ------------------------------------------------------------ 20C Hecke algebras and Kazhdan–Lusztig theory
    { id: "iwahori-hecke-standard-basis", name: "Standard basis of the Iwahori–Hecke algebra", kind: "theorem", importance: 1, area: "20C", field: [20], msc: ["20C", "20F"], msc5: "20C08",
      proofs: [
        { id: "iwahori-hecke-standard-basis/matsumoto-s-theorem", name: "Matsumoto's theorem", premises: ["gt:exchange-condition"], idea: "By Matsumoto's theorem any two reduced expressions are connected by braid relations, so T<sub>w</sub> is well defined. Linear independence comes from a representation of the free module with basis T<sub>w</sub> by left multiplication operators, whose well-definedness rests on the exchange condition." },
      ],
      formula: String.raw`H(W) = \bigoplus_{w \in W} \mathbb Z[q^{\pm 1/2}]\, T_w,\quad T_s T_w = T_{sw} \ (\ell(sw) > \ell(w))`,
      text: "In the Iwahori–Hecke algebra of a Coxeter group W the elements T<sub>w</sub> = T<sub>s<sub>1</sub></sub> ⋯ T<sub>s<sub>k</sub></sub>, for a reduced expression of w, do not depend on the expression and form a basis.",
      concepts: ["iwahori-hecke-algebra", "gt:coxeter-length"],
      year: 1964, who: "Iwahori, Matsumoto; Bourbaki" },
    { id: "iwahori-hecke-endomorphism-algebra", name: "Iwahori's theorem on the endomorphism algebra", kind: "theorem", importance: 2, area: "20C", field: [20], msc: ["20C", "20G"], msc5: "20C08",
      proofs: [
        { id: "iwahori-hecke-endomorphism-algebra/double-cosets-bwb", name: "Double cosets BwB", premises: ["mackey-double-cosets", "gt:bruhat-decomposition", "iwahori-hecke-standard-basis"], idea: "The endomorphisms have a basis indexed by the double cosets BwB, which correspond to the elements of W by the Bruhat decomposition; computing the products of the basis elements for simple reflections gives the quadratic and the braid relations." },
      ],
      formula: String.raw`\operatorname{End}_{G}\bigl(\operatorname{Ind}_B^{G} 1\bigr) \cong H(W)|_{q = |\mathbb F_q|}`,
      text: "For a finite group of Lie type G with Borel subgroup B and Weyl group W, the endomorphism algebra of the permutation representation on G/B is the Iwahori–Hecke algebra of W specialized at q, the order of the field.",
      concepts: ["iwahori-hecke-algebra", "gt:finite-group-of-lie-type", "induced-representation"],
      year: 1964, who: "Iwahori" },
    { id: "kazhdan-lusztig-basis", name: "Kazhdan–Lusztig basis", kind: "theorem", importance: 3, area: "20C", field: [20], msc: ["20C", "20F"], msc5: "20C08",
      proofs: [
        { id: "kazhdan-lusztig-basis/induction-along-the-bruhat", name: "Induction along the Bruhat order", premises: ["iwahori-hecke-standard-basis", "gt:bruhat-order-subword"], methods: ["lo:mathematical-induction"], idea: "Induction on w along the Bruhat order: C′<sub>s</sub>C′<sub>v</sub> for sv > v is bar-invariant, and subtracting suitable multiples of C′<sub>z</sub> for z < sw corrects the degrees; the subword property controls which T<sub>y</sub> occur. Uniqueness follows from the degree bound." },
      ],
      formula: String.raw`\overline{C'_w} = C'_w,\quad C'_w = q^{-\ell(w)/2} \sum_{y \le w} P_{y,w}(q)\, T_y,\quad \deg P_{y,w} \le \tfrac{\ell(w) - \ell(y) - 1}{2}`,
      text: "The Iwahori–Hecke algebra of a Coxeter group has a unique basis C′<sub>w</sub> of bar-invariant elements of the stated form; its coefficients define the Kazhdan–Lusztig polynomials P<sub>y,w</sub>.",
      concepts: ["kazhdan-lusztig-polynomial", "iwahori-hecke-algebra", "gt:bruhat-order"],
      year: 1979, who: "Kazhdan, Lusztig" },
    { id: "soergel-categorification", name: "Soergel's categorification theorem", kind: "theorem", importance: 2, area: "20C", field: [20], msc: ["20C", "20F"], msc5: "20C08",
      proofs: [
        { id: "soergel-categorification/hom-formula-soergel", name: "Hom formula (Soergel)", premises: ["kazhdan-lusztig-basis"], idea: "Soergel's hom formula computes the graded ranks of morphism spaces between Bott–Samelson bimodules from the standard form on the Hecke algebra; this yields the isomorphism and the classification of the indecomposables by their support." },
      ],
      formula: String.raw`[\mathbb S\mathrm{Bim}] \cong H(W),\quad [B_s] \mapsto C'_s`,
      text: "For a Coxeter group W with a reflection faithful representation over an infinite field of characteristic ≠ 2, the split Grothendieck group of Soergel bimodules is isomorphic to the Iwahori–Hecke algebra; the indecomposable Soergel bimodules B<sub>w</sub> are indexed by W.",
      concepts: ["soergel-bimodule", "iwahori-hecke-algebra"],
      year: 2007, who: "Soergel" },
    { id: "kazhdan-lusztig-positivity", name: "Positivity of Kazhdan–Lusztig polynomials", kind: "theorem", importance: 3, area: "20C", field: [20], msc: ["20C", "20F"], msc5: "20C08",
      proofs: [
        { id: "kazhdan-lusztig-positivity/hodge-theory-of-soergel", name: "Hodge theory of Soergel bimodules", premises: ["soergel-categorification"], idea: "Elias and Williamson prove, by an induction that intertwines the statements, hard Lefschetz and the Hodge–Riemann bilinear relations for the Soergel bimodules B<sub>w</sub>; these give Soergel's conjecture, and the coefficients of P<sub>y,w</sub> become dimensions of graded morphism spaces." },
      ],
      formula: String.raw`P_{y,w}(q) \in \mathbb Z_{\ge 0}[q]`,
      text: "For every Coxeter group the Kazhdan–Lusztig polynomials have non-negative coefficients, and the indecomposable Soergel bimodules in characteristic 0 categorify the Kazhdan–Lusztig basis (Soergel's conjecture).",
      concepts: ["kazhdan-lusztig-polynomial", "soergel-bimodule"],
      year: 2012, who: "Elias, Williamson" },

    // ------------------------------------------------------------ 20C Groups of Lie type and the McKay conjecture
    { id: "deligne-lusztig-theory", name: "Deligne–Lusztig theory", kind: "theorem", importance: 3, area: "20C", field: [20], msc: ["20C", "20G"], msc5: "20C33",
      proofs: [
        { id: "deligne-lusztig-theory/adic-cohomology-of-deligne", name: "ℓ-adic cohomology of Deligne–Lusztig varieties", premises: ["ag:lefschetz-trace-formula", "character-orthogonality", "gt:bruhat-decomposition", "gt:lang-theorem"], idea: "Lang's theorem constructs the varieties X̃<sub>T</sub> and lets G<sup>F</sup> × T<sup>F</sup> act; the Lefschetz trace formula computes the character values, and the Bruhat decomposition of the product of two such varieties gives the inner products. The regular character is a combination of the R<sub>T</sub><sup>θ</sup>, so every irreducible character occurs." },
      ],
      formula: String.raw`\bigl\langle \rho,\; R_T^{\theta} \bigr\rangle \neq 0,\quad R_T^{\theta} = \sum_i (-1)^i\, H^i_c\bigl(\tilde X_T, \overline{\mathbb Q}_\ell\bigr)_{\theta}`,
      text: "For a finite group of Lie type G<sup>F</sup>, every irreducible character occurs in some Deligne–Lusztig character R<sub>T</sub><sup>θ</sup>; the R<sub>T</sub><sup>θ</sup> satisfy an orthogonality formula, and for θ in general position ±R<sub>T</sub><sup>θ</sup> is irreducible.",
      concepts: ["deligne-lusztig-character", "gt:finite-group-of-lie-type", "irreducible-character"],
      year: 1976, who: "Deligne, Lusztig" },
    { id: "lusztig-jordan-decomposition", name: "Lusztig's Jordan decomposition of characters", kind: "theorem", importance: 2, area: "20C", field: [20], msc: ["20C", "20G"], msc5: "20C33",
      proofs: [
        { id: "lusztig-jordan-decomposition/families-and-unipotent", name: "Families and unipotent characters (Lusztig)", premises: ["deligne-lusztig-theory", "iwahori-hecke-endomorphism-algebra"], idea: "Lusztig classifies the unipotent characters through families attached to the cells of the Weyl group, using the Hecke algebras of the principal series and the cohomology of the Deligne–Lusztig varieties, and compares the inner products of R<sub>T</sub><sup>θ</sup> in a series with those of the centralizer." },
      ],
      formula: String.raw`\operatorname{Irr}(G^F) = \bigsqcup_{(s)} \mathcal E(G^F, s),\quad \mathcal E(G^F, s) \;\longleftrightarrow\; \mathcal E\bigl(C_{G^*}(s)^F, 1\bigr)`,
      text: "The irreducible characters of a finite group of Lie type with connected centre split into Lusztig series ℰ(G<sup>F</sup>, s) indexed by semisimple classes s of the dual group, and each series is in bijection with the unipotent characters of the centralizer of s, with degrees related by the index.",
      concepts: ["unipotent-character", "deligne-lusztig-character", "gt:finite-group-of-lie-type"],
      year: 1984, who: "Lusztig" },
    { id: "mckay-conjecture-theorem", name: "McKay conjecture (theorem of Cabanes and Späth)", kind: "theorem", importance: 3, area: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "mckay-conjecture-theorem/reduction-to-simple-groups", name: "Reduction to simple groups and the inductive McKay condition", premises: ["gt:classification-of-finite-simple-groups", "lusztig-jordan-decomposition", "clifford-theorem"], methods: ["gt:reduction-to-simple-groups"], idea: "Isaacs, Malle and Navarro reduce the conjecture, with Clifford theory, to an inductive condition for the finite simple groups; by the classification it remains to check it for alternating, sporadic and Lie type groups, which Malle, Späth and finally Cabanes and Späth do for the groups of Lie type with Lusztig's parametrization of characters.", year: 2024, who: "Isaacs, Malle, Navarro; Malle, Späth; Cabanes, Späth" },
      ],
      formula: String.raw`\bigl|\operatorname{Irr}_{p'}(G)\bigr| = \bigl|\operatorname{Irr}_{p'}\bigl(N_G(P)\bigr)\bigr|`,
      text: "For a finite group G, a prime p and a Sylow p-subgroup P, the number of irreducible characters of degree prime to p is the same for G and for the normalizer N<sub>G</sub>(P).",
      concepts: ["irreducible-character", "gt:sylow-subgroup", "gt:normalizer"],
      year: 1972, who: "McKay (conjecture)" },
    { id: "height-zero-theorem", name: "Brauer's height zero conjecture (theorem)", kind: "theorem", importance: 2, area: "20C", field: [20], msc: ["20C"], msc5: "20C20",
      proofs: [
        { id: "height-zero-theorem/reduction-to-simple-groups", name: "Reduction to simple groups", premises: ["gt:classification-of-finite-simple-groups", "lusztig-jordan-decomposition", "brauer-first-main-theorem"], methods: ["gt:reduction-to-simple-groups"], idea: "The direction “abelian ⇒ height zero” was reduced to simple groups by Berger and Knörr and proved by Kessar and Malle (2013); the converse by Malle, Navarro, Schaeffer Fry and Tiep (2024), in both cases with the classification and Lusztig's theory for the groups of Lie type.", year: 2024, who: "Kessar, Malle; Malle, Navarro, Schaeffer Fry, Tiep" },
      ],
      formula: String.raw`\max_{\chi \in \operatorname{Irr}(B)} \operatorname{ht}(\chi) = 0 \iff D \text{ is abelian}`,
      text: "All irreducible characters of a p-block B of a finite group have height zero exactly when the defect groups of B are abelian.",
      concepts: ["character-height", "block-of-group-algebra", "defect-group"],
      year: 1955, who: "Brauer (conjecture)" },

    // ------------------------------------------------------------ 20C Moonshine
    { id: "monstrous-moonshine", name: "Monstrous moonshine", kind: "theorem", importance: 4, area: "20C", field: [20, 11, 17], msc: ["20C", "11F", "17B"], msc5: "20C34",
      proofs: [
        { id: "monstrous-moonshine/twisted-denominator-identities", name: "Twisted denominator identities (Borcherds)", premises: ["lie:monster-lie-algebra"], idea: "The twisted denominator identities of the Monster Lie algebra give replication formulas for the T<sub>g</sub>; a completely replicable series is determined by finitely many coefficients, which Borcherds compares with those of the Hauptmoduln.", year: 1992, who: "Borcherds" },
      ],
      formula: String.raw`T_g(\tau) = \sum_{n \ge 0} \operatorname{tr}\bigl(g \mid V^\natural_n\bigr)\, q^{\,n-1} = J_{\Gamma_g}(\tau)`,
      text: "For every element g of the Monster, the McKay–Thompson series T<sub>g</sub> of the moonshine module V<sup>♮</sup> is the normalized Hauptmodul J<sub>Γ<sub>g</sub></sub> of a genus zero group Γ<sub>g</sub> commensurable with SL<sub>2</sub>(ℤ), as conjectured by Conway and Norton.",
      concepts: ["gt:monster-group", "lie:vertex-operator-algebra", "ar:modular-group"],
      year: 1992, who: "Borcherds" },
    { id: "mathieu-moonshine", name: "Mathieu moonshine", kind: "theorem", importance: 2, foundation: true, area: "20C", field: [20, 11], msc: ["20C", "11F"], msc5: "20C34",
      proofs: [
        { id: "mathieu-moonshine/multiplicities", name: "Multiplicities from congruences (Gannon)", premises: ["irreducible-characters-basis"], idea: "Gannon shows that the virtual multiplicities of each irreducible character, computed from the twisted series with the orthogonality of characters, are non-negative integers, using congruences and growth estimates for mock modular forms; the theory of mock modular forms lies outside these graphs." },
      ],
      formula: String.raw`H(\tau) = 2\,q^{-1/8}\bigl(-1 + 45q + 231q^2 + 770q^3 + \dots\bigr)`,
      text: "The coefficients of the mock modular form H(τ) attached to the elliptic genus of a K3 surface are dimensions of representations K<sub>n</sub> of the Mathieu group M<sub>24</sub> (Eguchi, Ooguri and Tachikawa 2010); there is a graded M<sub>24</sub>-module with the conjectured twisted series.",
      concepts: ["character", "gt:sporadic-group"],
      year: 2012, who: "Gannon" },
    // ------------------------------------------------------------ added 6 November 2026 (B119)
    { id: "frobenius-schur-indicator-theorem", name: "Frobenius–Schur indicator theorem", kind: "theorem", importance: 2, area: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "frobenius-schur-indicator-theorem/symmetric-and-alternating-squares", name: "Symmetric and alternating squares", premises: ["character-orthogonality", "schur-lemma-scalars"], idea: "The character of V ⊗ V splits as χ<sub>Sym²</sub> + χ<sub>Λ²</sub> with χ<sub>Sym²</sub>(g) − χ<sub>Λ²</sub>(g) = χ(g<sup>2</sup>), so ν(χ) = ⟨χ<sub>Sym²</sub>, 1⟩ − ⟨χ<sub>Λ²</sub>, 1⟩ by orthogonality. A G-invariant bilinear form on V is a G-map V → V*; by Schur's lemma there is at most one up to scalars, and it is symmetric or alternating. A symmetric form gives a real structure, an alternating one a quaternionic structure." },
      ],
      formula: String.raw`\nu(\chi) = \frac{1}{|G|}\sum_{g} \chi(g^2) \in \{1, 0, -1\}`,
      text: "For an irreducible complex representation of a finite group with character χ, the indicator ν(χ) is 1 if the representation is realizable over ℝ, 0 if χ is not real-valued, and −1 if χ is real but the representation is not realizable over ℝ (quaternionic type). Consequently Σ<sub>χ</sub> ν(χ) χ(1) is the number of solutions of g<sup>2</sup> = 1 in G.",
      concepts: ["frobenius-schur-indicator", "irreducible-character", "dual-representation", "tensor-product-of-representations"],
      year: 1906, who: "Frobenius, Schur" },
    { id: "mackey-formula", name: "Mackey's decomposition formula", kind: "theorem", importance: 2, area: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "mackey-formula/double-cosets", name: "Decomposition along double cosets", premises: [], idea: "Ind<sub>H</sub><sup>G</sup> W is the direct sum of the subspaces g ⊗ W over the cosets gH; the subgroup K permutes these subspaces, and its orbits are the double cosets KsH. The summand of one orbit is the representation of K induced from the stabilizer K ∩ sHs<sup>−1</sup> acting on s ⊗ W by the conjugated representation.", fromDefinitions: true },
      ],
      formula: String.raw`\operatorname{Res}_K \operatorname{Ind}_H^G W \cong \bigoplus_{s \in K \backslash G / H} \operatorname{Ind}_{K \cap sHs^{-1}}^{K} \bigl({}^{s}W\bigr)`,
      text: "For subgroups H and K of a finite group G and a representation W of H, the restriction to K of the induced representation is the direct sum, over a system of representatives s of the double cosets KsH, of the representations of K induced from K ∩ sHs<sup>−1</sup> by the conjugate representation <sup>s</sup>W(x) = W(s<sup>−1</sup>xs).",
      concepts: ["induced-representation", "restricted-representation", "gt:subgroup"],
      year: 1951, who: "Mackey" },
    { id: "mackey-irreducibility-criterion", name: "Mackey's irreducibility criterion", kind: "corollary", importance: 2, area: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "mackey-irreducibility-criterion/frobenius-and-mackey", name: "Frobenius reciprocity and Mackey's formula", premises: ["mackey-formula", "frobenius-reciprocity"], idea: "By Frobenius reciprocity ⟨Ind W, Ind W⟩<sub>G</sub> = ⟨W, Res<sub>H</sub> Ind W⟩<sub>H</sub>; Mackey's formula with K = H splits the right side into the term s = 1, which is ⟨W, W⟩ = 1, and terms for the other double cosets, each the number of common constituents of the two representations of H ∩ sHs<sup>−1</sup>." },
      ],
      formula: String.raw`\operatorname{Ind}_H^G W \text{ irreducible} \iff W \text{ irreducible and } {}^{s}W, W \text{ disjoint on } H \cap sHs^{-1} \ (s \notin H)`,
      text: "Let H be a subgroup of a finite group G and W a complex representation of H. The induced representation is irreducible if and only if W is irreducible and, for every s ∈ G outside H, the representations <sup>s</sup>W and W restricted to H ∩ sHs<sup>−1</sup> have no common irreducible constituent. For normal H the condition says that W is not isomorphic to any of its conjugates.",
      concepts: ["induced-representation", "irreducible-representation", "restricted-representation"],
      year: 1951, who: "Mackey" },
    { id: "frobenius-group-determinant", name: "Factorization of the group determinant", kind: "theorem", importance: 2, area: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "frobenius-group-determinant/regular-representation", name: "Decomposition of the regular representation", premises: ["irreducible-characters-basis", "aa:burnside-matrix-algebras"], idea: "The matrix (x<sub>gh<sup>−1</sup></sub>) is the matrix of Σ x<sub>g</sub> ρ<sub>reg</sub>(g); the regular representation contains each irreducible ρ<sub>i</sub> with multiplicity d<sub>i</sub>, so the determinant is Π det(Σ x<sub>g</sub> ρ<sub>i</sub>(g))<sup>d<sub>i</sub></sup>. By Burnside's theorem the matrix entries of ρ<sub>i</sub>(g) span all d<sub>i</sub> × d<sub>i</sub> matrices, so each factor is the generic determinant in independent linear forms and therefore irreducible." },
      ],
      formula: String.raw`\det\bigl(x_{gh^{-1}}\bigr)_{g,h \in G} = \prod_{i} \Phi_i(x)^{\,d_i},\quad \deg \Phi_i = d_i`,
      text: "The group determinant of a finite group G, the determinant of the matrix (x<sub>gh<sup>−1</sup></sub>) in |G| variables x<sub>g</sub>, factors over ℂ into distinct irreducible polynomials Φ<sub>i</sub>, one for each irreducible representation, each of degree d<sub>i</sub> equal to the degree of the representation and occurring with multiplicity d<sub>i</sub>. Dedekind's question about this factorization led Frobenius to define characters.",
      concepts: ["regular-representation", "irreducible-representation", "aa:group-ring"],
      year: 1896, who: "Frobenius (question of Dedekind)" },
    { id: "brauer-nesbitt", name: "Brauer–Nesbitt theorem", kind: "theorem", importance: 2, area: "20C", field: [20], msc: ["20C"], msc5: "20C20",
      proofs: [
        { id: "brauer-nesbitt/density-and-composition-factors", name: "Density and composition factors", premises: ["aa:jordan-holder-modules", "aa:jacobson-density"], idea: "Replace both representations by the direct sums of their composition factors (Jordan–Hölder). For non-isomorphic simple modules the images of the group algebra are independent full matrix algebras by the density theorem, so one finds elements acting as an idempotent on one factor and as zero on the others; the characteristic polynomial of such an element counts the multiplicity of that factor, also in positive characteristic." },
      ],
      formula: String.raw`\det\bigl(T - \rho(g)\bigr) = \det\bigl(T - \sigma(g)\bigr) \;\Rightarrow\; \rho^{\mathrm{ss}} \cong \sigma^{\mathrm{ss}}`,
      text: "Two finite-dimensional representations of a group (or of an algebra) over a field have isomorphic semisimplifications, that is the same composition factors with the same multiplicities, if every element has the same characteristic polynomial in both. In characteristic 0 equal traces suffice. The theorem is the basis for reducing Galois representations modulo a prime.",
      concepts: ["group-representation", "modular-representation", "aa:simple-module"],
      year: 1937, who: "Brauer, Nesbitt" },
    { id: "green-correspondence", name: "Green correspondence", kind: "theorem", importance: 2, area: "20C", field: [20], msc: ["20C"], msc5: "20C20",
      proofs: [
        { id: "green-correspondence/mackey-and-krull-schmidt", name: "Mackey's formula and Krull–Schmidt", premises: ["mackey-formula", "aa:krull-schmidt"], idea: "For an indecomposable kG-module U with vertex D, Mackey's formula decomposes Res<sub>H</sub> Ind<sub>H</sub><sup>G</sup> along double cosets; the summands for double cosets outside H are induced from subgroups H ∩ sHs<sup>−1</sup>, and their vertices are p-subgroups of D ∩ sDs<sup>−1</sup>, which are smaller than D because s does not normalize D. By the Krull–Schmidt theorem exactly one indecomposable summand has vertex D, which gives the bijection." },
      ],
      formula: String.raw`\operatorname{Ind}_H^G V = f(V) \oplus (\text{summands with smaller vertices}),\quad H \supseteq N_G(D)`,
      text: "Let k be a field of characteristic p, G a finite group, D a p-subgroup and H a subgroup containing the normalizer of D. Induction and restriction give a bijection between the indecomposable kG-modules with vertex D and the indecomposable kH-modules with vertex D: each side has exactly one indecomposable summand with vertex D in the induced or restricted module, the others have smaller vertices.",
      concepts: ["modular-representation", "induced-representation", "restricted-representation", "defect-group", "aa:indecomposable-module"],
      year: 1964, who: "Green" },
    { id: "ito-theorem", name: "Itô's theorem on character degrees", kind: "theorem", importance: 2, area: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "ito-theorem/clifford-and-integrality", name: "Clifford theory and integrality", premises: ["clifford-theorem", "degree-divides-group-order"], idea: "By Clifford's theorem the restriction of χ to the abelian normal subgroup A is a sum of conjugates of a linear character λ, and χ is induced from an irreducible character ψ of the inertia group T of λ extending a multiple of λ. One shows ψ(1) divides |T : A| by applying the divisibility of degrees to a central extension of T/A, so χ(1) = |G : T| ψ(1) divides |G : A|." },
      ],
      formula: String.raw`A \trianglelefteq G \text{ abelian} \;\Rightarrow\; \chi(1) \mid |G : A|`,
      text: "If A is an abelian normal subgroup of a finite group G, then the degree of every irreducible complex character of G divides the index of A in G.",
      concepts: ["irreducible-character", "gt:normal-subgroup", "gt:abelian-group"],
      year: 1951, who: "Itô" },
    { id: "burnside-brauer-tensor-powers", name: "Burnside–Brauer theorem on tensor powers", kind: "theorem", importance: 2, area: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "burnside-brauer-tensor-powers/vandermonde-argument", name: "Vandermonde argument", premises: ["irreducible-characters-basis"], idea: "The multiplicity of an irreducible ψ in V<sup>⊗n</sup> is (1/|G|) Σ<sub>g</sub> χ(g)<sup>n</sup> ψ̄(g). Group the elements by the m distinct values a<sub>j</sub> of χ; if ψ occurred in none of the first m powers, the vector of the sums over each value would be annihilated by a Vandermonde matrix, hence zero. Faithfulness means χ(g) = χ(1) only for g = 1, so the sum belonging to the value χ(1) is ψ(1) ≠ 0, a contradiction." },
      ],
      formula: String.raw`\rho \text{ faithful},\ |\{\chi_\rho(g)\}| = m \;\Rightarrow\; \text{every irreducible occurs in } V^{\otimes 0}, \dots, V^{\otimes (m-1)}`,
      text: "If V is a faithful complex representation of a finite group G whose character takes m distinct values, then every irreducible representation of G occurs as a constituent of one of the tensor powers V<sup>⊗0</sup>, V<sup>⊗1</sup>, …, V<sup>⊗(m−1)</sup>.",
      concepts: ["tensor-product-of-representations", "irreducible-representation", "character"],
      year: 1911, who: "Burnside (1911), Brauer (1964)" },
    { id: "brauer-splitting-field-theorem", name: "Brauer's theorem on splitting fields", kind: "corollary", importance: 2, area: "20C", field: [20], msc: ["20C"], msc5: "20C15",
      proofs: [
        { id: "brauer-splitting-field-theorem/induction-from-elementary-subgroups", name: "Induction from elementary subgroups", premises: ["brauer-induction-theorem"], idea: "Elementary groups are monomial, so their irreducible characters are induced from linear characters, whose values are e-th roots of unity and which are realized over ℚ(ζ<sub>e</sub>). By Brauer's induction theorem every irreducible character χ is an integral combination of such induced characters, so χ is the character of a virtual representation over ℚ(ζ<sub>e</sub>); since ⟨χ, χ⟩ = 1 and the Schur index divides the multiplicities, χ itself is realized over ℚ(ζ<sub>e</sub>)." },
      ],
      formula: String.raw`e = \exp(G) \;\Rightarrow\; \mathbb Q(\zeta_e) \text{ is a splitting field for } G`,
      text: "Every complex representation of a finite group G of exponent e can be realized by matrices with entries in the cyclotomic field ℚ(ζ<sub>e</sub>); more generally every field of characteristic 0 containing the e-th roots of unity is a splitting field for G. Conjectured by Schur and Maschke.",
      concepts: ["group-representation", "ant:root-of-unity", "ant:cyclotomic-field"],
      year: 1945, who: "Brauer" },
    { id: "murnaghan-nakayama-rule", name: "Murnaghan–Nakayama rule", kind: "theorem", importance: 2, area: "20C", field: [20, 5], msc: ["20C", "05E"], msc5: "20C30",
      proofs: [
        { id: "murnaghan-nakayama-rule/power-sums-times-schur-functions", name: "Power sums times Schur functions", premises: ["frobenius-characteristic-map"], idea: "Under the characteristic map the character values satisfy p<sub>μ</sub> = Σ<sub>λ</sub> χ<sup>λ</sup>(μ) s<sub>λ</sub>. Multiplying a Schur function by a power sum p<sub>r</sub> adds border strips of size r with sign (−1)<sup>height</sup>, as one sees from the bialternant formula for s<sub>λ</sub>; removing the parts of μ one at a time gives the rule." },
      ],
      formula: String.raw`\chi^{\lambda}(\mu) = \sum_{\xi} (-1)^{\operatorname{ht}(\xi)}\, \chi^{\lambda \setminus \xi}(\mu \setminus \mu_1)`,
      text: "The value of the irreducible character χ<sup>λ</sup> of the symmetric group at a permutation of cycle type μ is the sum, over all border strips ξ of size μ<sub>1</sub> that can be removed from the Young diagram of λ, of (−1) to the height of ξ (its number of rows minus one) times χ<sup>λ∖ξ</sup> at the cycle type with μ<sub>1</sub> removed.",
      concepts: ["irreducible-character", "specht-module", "co:integer-partition", "co:young-diagram"],
      year: 1937, who: "Murnaghan (1937), Nakayama (1940)" },
    { id: "branching-rule-symmetric-group", name: "Branching rule for the symmetric groups", kind: "theorem", importance: 2, area: "20C", field: [20, 5], msc: ["20C", "05E"], msc5: "20C30",
      proofs: [
        { id: "branching-rule-symmetric-group/murnaghan-nakayama-with-a-fixed-point", name: "Character values with a fixed point", premises: ["murnaghan-nakayama-rule", "irreducible-characters-basis"], idea: "An element of S<sub>n−1</sub> of cycle type μ has cycle type (μ, 1) in S<sub>n</sub>. The Murnaghan–Nakayama rule with a part of size 1 gives χ<sup>λ</sup>(μ, 1) = Σ χ<sup>λ − □</sup>(μ) over the removable boxes; since a representation is determined by its character, the restriction is the stated direct sum." },
      ],
      formula: String.raw`\operatorname{Res}^{S_n}_{S_{n-1}} S^{\lambda} \cong \bigoplus_{\lambda^- = \lambda - \square} S^{\lambda^-}`,
      text: "The restriction of the irreducible representation S<sup>λ</sup> of the symmetric group S<sub>n</sub> to S<sub>n−1</sub> is multiplicity-free: it is the direct sum of the S<sup>μ</sup> over all partitions μ obtained from λ by removing one corner box. By Frobenius reciprocity, induction to S<sub>n+1</sub> adds one box in all possible ways (Young's rule for one box).",
      concepts: ["specht-module", "restricted-representation", "induced-representation", "co:young-diagram"],
      year: 1900, who: "Young" },
    { id: "brauer-k-b-conjecture", name: "Brauer's k(B) conjecture", kind: "conjecture", importance: 2, area: "20C", field: [20], msc: ["20C"], msc5: "20C20",
      proofs: [],
      formula: String.raw`k(B) \le |D|`,
      text: "For every p-block B of a finite group with defect group D, the number k(B) of ordinary irreducible characters in B is at most the order of D (Brauer's problem 3, 1954). It is known for p-solvable groups (by the solution of the k(GV) problem, 2004) and many other cases.",
      concepts: ["block-of-group-algebra", "defect-group", "irreducible-character"],
      year: 1954, who: "Brauer" },
  ],
};
