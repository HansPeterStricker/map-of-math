// 4 November 2026: all nodes with first class 22 (Lie groups) moved to ../../lie-theory/ ("lie:"); the folder now covers 20C.
// Data model of the concept graph (concepts.html): concepts (definitions) of representation theory, MSC 2020 20C
// (representations of groups), 22 (topological and Lie groups) and, provisionally, 17B (Lie algebras; no folder of
// its own yet, rule 1 of ../../CLAUDE.md). In English. Built on 3 November 2026 for the statements of
// data/theorem-graph.js.
//
// Same model as ../../elementary-number-theory/data/concepts.js (see its header comment). `subarea` is the three-character
// MSC class (20C, 17B, 22A, 22D, 22E). Concepts used here without a home folder (associative algebra, trace of an
// endomorphism, Hilbert space, Haar measure, flag variety, affine Grassmannian, perverse sheaf, D-module) have the subarea
// "basic" and their own MSC class. Concepts with first class 20D, 20F or 20G (Coxeter group, Bruhat order, Chevalley
// group, finite group of Lie type, Monster) live in ../../group-theory/data/concepts.js and are referred to with "gt:".
// Every concept that a definition (name, formula, defining prose) uses explicitly is in `uses`.
//
// References: set theory "st:", elementary number theory "ent:", group theory "gt:", commutative algebra "ca:",
// category theory "ct:", algebraic geometry "ag:", arithmetic geometry "ar:", algebraic number theory "ant:",
// combinatorics "co:" (partitions, Young tableaux, symmetric functions).
// Prefix for references from other folders: "rt:<id>".
// Sources: Serre, Linear Representations of Finite Groups (1977); Isaacs, Character Theory of Finite Groups (1976);
// Humphreys, Introduction to Lie Algebras and Representation Theory (1972); Humphreys, Representations of Semisimple Lie
// Algebras in the BGG Category O (2008); Kac, Infinite Dimensional Lie Algebras (3rd ed. 1990); Knapp, Representation
// Theory of Semisimple Groups (1986); Bump, Lie Groups (2nd ed. 2013). Not checked by a specialist.
// Checked by ../../tests/check-concepts.js.
// Merged on 3 November 2026: the Lie algebras (17B) now live in ../../lie-theory/ ("lie:"), the Oppenheim conjecture in
// ../../diophantine-number-theory/ ("dio:"); the former placeholders of the subarea "basic" moved to their home folders
// (linear algebra "la:", associative algebras "aa:", several complex variables "scv:", mathematical physics "mp:", algebraic
// geometry "ag:"). Report: reports/2026-11-03 Zusammenfuehren Daten/bericht.md.

window.RT_CONCEPTS = {
  title: "Concepts of representation theory",

  subareas: {
    basic: "Defined elsewhere, no home folder yet",
    "20C": "20C Representation theory of groups",
  },

  kinds: {
    objekt: "Class of objects",
    konstruktion: "Construction",
    eigenschaft: "Property",
    morphismus: "Map",
    invariante: "Invariant",
  },

  concepts: [
    // ------------------------------------------------------------ 20C Representations of finite groups
    { id: "group-representation", name: "Representation of a group", kind: "objekt", year: "1896/1897", yearNote: "Frobenius (1896, 1897); Molien (1897).", importance: 4, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15", uses: ["gt:group", "gt:homomorphism", "gt:general-linear-group", "ca:module", "ft:field"],
      formula: String.raw`\rho : G \to \mathrm{GL}(V)`,
      text: "A representation of a group G is a group homomorphism ρ from G to the general linear group of a vector space V over a field k (a k-module). Equivalently, a representation is a linear action of G on V. Its degree is the dimension of V.", short: "A representation of a group G is a group homomorphism ρ : G → GL(V) to the general linear group of a vector space V over a field k." },
    { id: "subrepresentation", name: "Subrepresentation", kind: "objekt", year: "1897/1929", tags: { "wiki-glossaries": true }, yearNote: "Frobenius (1897); as submodule in Noether (1929).", importance: 1, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15", uses: ["group-representation", "ca:submodule"], isA: ["group-representation"],
      formula: String.raw`\rho(g)W \subseteq W`,
      text: "A subspace W of V (a submodule) that is mapped into itself by every ρ(g), with the restricted action." },
    { id: "intertwining-map", name: "Intertwining map", kind: "morphismus", year: "1897/1905", people: ["issai-schur"], yearNote: "Schur (1905).", importance: 2, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15", uses: ["group-representation", "ca:module-homomorphism"],
      formula: String.raw`f \circ \rho(g) = \sigma(g) \circ f`,
      text: "A linear map f : V → W between representations ρ and σ of the same group with f ρ(g) = σ(g) f for every g; also called a G-homomorphism. An isomorphism of representations is a bijective intertwining map." },
    { id: "irreducible-representation", name: "Irreducible representation", aliases: ["Irrep", "Simple representation"], kind: "eigenschaft", year: "1897/1899", yearNote: "Frobenius (1897); Maschke (1899).", importance: 3, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15", uses: ["subrepresentation"], isA: ["group-representation"],
      formula: String.raw`W \subseteq V \text{ invariant} \;\Rightarrow\; W = 0 \text{ or } W = V`,
      text: "A representation V of a group is irreducible if V ≠ 0 and its only subrepresentations are 0 and V.", short: "A representation V of a group is irreducible if V ≠ 0 and its only subrepresentations are 0 and V." },
    { id: "completely-reducible", name: "Completely reducible representation", kind: "eigenschaft", year: "1898/1899", people: ["heinrich-maschke"], yearNote: "Maschke (1899).", importance: 2, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15", uses: ["irreducible-representation", "ca:direct-sum"], isA: ["group-representation"],
      formula: String.raw`V = V_1 \oplus \dots \oplus V_k`,
      text: "A representation that is the direct sum of irreducible subrepresentations; also called semisimple." },
    { id: "regular-representation", name: "Regular representation", kind: "konstruktion", year: "1896/1897", people: ["ferdinand-georg-frobenius"], yearNote: "Frobenius (1896–97), group determinant.", importance: 2, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15", uses: ["group-representation", "aa:group-ring"], isA: ["group-representation"],
      formula: String.raw`\rho(g)\, e_h = e_{gh}`,
      text: "The representation of a finite group G on its group algebra k[G], with basis e<sub>h</sub> (h ∈ G), by left multiplication." },
    { id: "character", name: "Character", kind: "invariante", year: 1896, people: ["ferdinand-georg-frobenius"], tags: { "wiki-glossaries": true }, yearNote: "Frobenius (1896); for abelian groups in Dirichlet (1837) and Dedekind.", importance: 3, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15", uses: ["group-representation", "la:trace-of-endomorphism"],
      formula: String.raw`\chi_\rho(g) = \operatorname{tr} \rho(g)`,
      text: "The character of a finite-dimensional representation ρ of a group G is the function χ<sub>ρ</sub> on G whose value at g is the trace of ρ(g). Its value χ<sub>ρ</sub>(1), the degree of the character, is the degree of ρ.", short: "The character of a finite-dimensional representation ρ of a group G is the function χ<sub>ρ</sub> on G with χ<sub>ρ</sub>(g) = tr ρ(g)." },
    { id: "linear-character", name: "Linear character", kind: "objekt", year: "1837/1882", yearNote: "Dirichlet (1837); Dedekind (1879); Weber (1882).", importance: 1, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15", uses: ["character"], isA: ["character"],
      formula: String.raw`\lambda : G \to \mathbb C^\times,\quad \lambda(gh) = \lambda(g)\lambda(h)`,
      text: "The character of a representation of degree 1, that is, a homomorphism from G to the multiplicative group of the field." },
    { id: "class-function", name: "Class function", kind: "objekt", year: "1896/1911", tags: { "wiki-glossaries": true }, yearNote: "Frobenius (1896).", importance: 2, complexity: 2, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15", uses: ["gt:conjugacy-class", "st:map", "st:complex-number"],
      formula: String.raw`f(hgh^{-1}) = f(g)`,
      text: "A map f from a group G to the complex numbers that is constant on every conjugacy class. Characters are class functions." },
    { id: "character-inner-product", name: "Inner product of class functions", kind: "konstruktion", year: "1896/1911", yearNote: "Orthogonality relations in Frobenius (1896).", importance: 1, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15", uses: ["class-function", "gt:finite-group"],
      formula: String.raw`\langle f_1, f_2 \rangle = \frac{1}{|G|} \sum_{g \in G} f_1(g)\, \overline{f_2(g)}`,
      text: "On the class functions of a finite group G, the Hermitian inner product given by the average of f<sub>1</sub>(g) times the complex conjugate of f<sub>2</sub>(g) over G." },
    { id: "irreducible-character", name: "Irreducible character", kind: "objekt", year: "1896/1897", people: ["ferdinand-georg-frobenius"], yearNote: "Frobenius (1896–97).", importance: 2, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15", uses: ["character", "irreducible-representation"], isA: ["character"],
      formula: String.raw`\chi \in \operatorname{Irr}(G)`,
      text: "The character of an irreducible representation over ℂ; Irr(G) is the set of these characters." },
    { id: "central-character", name: "Central character", kind: "invariante", year: "1896/1930", yearNote: "Frobenius (1896).", importance: 1, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15", uses: ["irreducible-character", "gt:conjugacy-class", "aa:group-ring"],
      formula: String.raw`\omega_\chi(\hat K) = \frac{|K|\, \chi(g)}{\chi(1)},\quad g \in K`,
      text: "For an irreducible character χ, the homomorphism ω<sub>χ</sub> from the centre of the group algebra ℂ[G] to ℂ by which the centre acts on the representation; on the class sum K̂ of a conjugacy class K it is |K|χ(g)/χ(1)." },
    { id: "induced-representation", name: "Induced representation", kind: "konstruktion", year: 1898, people: ["ferdinand-georg-frobenius"], yearNote: "Frobenius (1898).", importance: 3, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15", uses: ["group-representation", "gt:subgroup", "gt:coset", "ca:direct-sum"], isA: ["group-representation"],
      formula: String.raw`\operatorname{Ind}_H^G W = \bigoplus_{i} g_i W`,
      text: "Let W be a representation of a subgroup H of finite index in a group G, and let g<sub>1</sub>, …, g<sub>r</sub> be representatives of the cosets g<sub>i</sub>H. The induced representation Ind<sub>H</sub><sup>G</sup> W is the direct sum of copies g<sub>i</sub>W of W, on which g ∈ G acts by g g<sub>i</sub>w = g<sub>j</sub>(hw) when gg<sub>i</sub> = g<sub>j</sub>h with h ∈ H. If G is finite and ψ is the character of W, its character is Ind ψ(g) = (1/|H|) Σ<sub>x</sub> ψ(x<sup>−1</sup>gx), the sum over x in G with x<sup>−1</sup>gx in H.", short: "For W a representation of a subgroup H of finite index in G, Ind<sub>H</sub><sup>G</sup> W is the direct sum of the translates g<sub>i</sub>W over coset representatives g<sub>i</sub>." },
    { id: "restricted-representation", name: "Restriction of a representation", kind: "konstruktion", year: "1897/1898", people: ["ferdinand-georg-frobenius"], yearNote: "Frobenius (1898).", importance: 1, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15", uses: ["group-representation", "gt:subgroup"], isA: ["group-representation"],
      formula: String.raw`\operatorname{Res}^G_H \rho = \rho|_H`,
      text: "For a representation ρ of G and a subgroup H, the representation ρ restricted to H." },
    { id: "brauer-character", name: "Brauer character", kind: "invariante", year: "1935/1937", people: ["richard-brauer"], yearNote: "Brauer (1935); Brauer and Nesbitt (1937).", importance: 2, complexity: 4, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C20", uses: ["group-representation", "ft:finite-field", "ant:root-of-unity", "ent:prime-number"],
      formula: String.raw`\varphi(g) = \sum_i \tilde\lambda_i`,
      text: "For a representation of a finite group over an algebraically closed field of prime characteristic p (containing a finite field), the function on the p-regular elements g (order prime to p) that sums the complex roots of unity λ̃<sub>i</sub> lifting the eigenvalues λ<sub>i</sub> of g, under a fixed isomorphism of the groups of roots of unity of order prime to p." },
    { id: "block-of-group-algebra", name: "Block of a group algebra", kind: "konstruktion", year: "1935/1941", people: ["richard-brauer", "cecil-j-nesbitt"], yearNote: "Brauer and Nesbitt (1937, 1941).", importance: 2, complexity: 4, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C20", uses: ["aa:group-ring", "ft:finite-field", "gt:finite-group"],
      formula: String.raw`kG = B_1 \times \dots \times B_s`,
      text: "For a finite group G and a field k of characteristic p, one of the indecomposable two-sided ideals B<sub>i</sub> in the unique decomposition of the group algebra kG into a product of indecomposable algebras. Each irreducible character and each simple module belongs to exactly one block." },
    { id: "defect-group", name: "Defect group", kind: "invariante", year: "1941/1959", yearNote: "Brauer (1940s); Green (1959).", importance: 1, complexity: 4, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C20", uses: ["block-of-group-algebra", "gt:p-group", "gt:subgroup"],
      formula: String.raw`D \le G,\quad |D| = p^{d(B)}`,
      text: "For a block B of kG, a p-subgroup D of G, minimal such that B is a direct summand of kG induced as a module over k[G × G] from the diagonal copy of D; it is unique up to conjugation and p<sup>d(B)</sup> = |D|, where d(B) is the defect of B." },
    { id: "character-height", name: "Height of a character", kind: "invariante", year: "1941/1956", yearNote: "Brauer (1940s–50s).", importance: 1, complexity: 4, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C20", uses: ["defect-group", "irreducible-character", "ent:p-adic-valuation"],
      formula: String.raw`\nu_p(\chi(1)) = \nu_p(|G|) - d(B) + \operatorname{ht}(\chi)`,
      text: "For an irreducible character χ in a block B with defect d(B), the non-negative integer ht(χ) defined by the p-adic valuation of its degree: ν<sub>p</sub>(χ(1)) = ν<sub>p</sub>(|G|) − d(B) + ht(χ)." },
    { id: "iwahori-hecke-algebra", name: "Iwahori–Hecke algebra", kind: "konstruktion", year: 1964, people: ["nagayoshi-iwahori"], yearNote: "Iwahori (1964).", importance: 2, complexity: 4, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C08", uses: ["gt:coxeter-group", "aa:associative-algebra", "ent:integer"], isA: ["aa:associative-algebra"],
      formula: String.raw`(T_s - q)(T_s + 1) = 0,\quad T_s T_t T_s \cdots = T_t T_s T_t \cdots`,
      text: "For a Coxeter group (W, S), the algebra over ℤ[q<sup>±1/2</sup>] (integer Laurent polynomials) generated by elements T<sub>s</sub> (s ∈ S) with the quadratic relations (T<sub>s</sub> − q)(T<sub>s</sub> + 1) = 0 and the braid relations of W, with m<sub>st</sub> factors on each side. For q = 1 it is the group algebra of W." },
    { id: "kazhdan-lusztig-polynomial", name: "Kazhdan–Lusztig polynomial", kind: "invariante", year: 1979, people: ["david-kazhdan", "george-lusztig"], tags: { "wolf-prize": [2022, 2026], "shaw-prize": [2014, 2020] }, yearNote: "Kazhdan and Lusztig (1979).", importance: 2, complexity: 4, subarea: "20C", field: [20], msc: ["20C", "20F"], msc5: "20C08", uses: ["iwahori-hecke-algebra", "gt:bruhat-order", "ca:polynomial-ring"],
      formula: String.raw`C'_w = q^{-\ell(w)/2} \sum_{y \le w} P_{y,w}(q)\, T_y`,
      text: "For elements y ≤ w of a Coxeter group in the Bruhat order, the polynomial P<sub>y,w</sub>(q) with integer coefficients that is the coefficient of T<sub>y</sub> in the Kazhdan–Lusztig basis element C′<sub>w</sub> of the Iwahori–Hecke algebra, the unique bar-invariant element of this form with P<sub>w,w</sub> = 1 and deg P<sub>y,w</sub> ≤ (ℓ(w) − ℓ(y) − 1)/2 for y < w." },
    { id: "soergel-bimodule", name: "Soergel bimodule", kind: "objekt", year: "1990/1992", people: ["wolfgang-soergel"], yearNote: "Soergel (1990, 1992).", importance: 2, complexity: 5, subarea: "20C", field: [20], msc: ["20C", "20F"], msc5: "20C08", uses: ["gt:coxeter-group", "ca:polynomial-ring", "ca:tensor-product", "ca:graded-ring"],
      formula: String.raw`B_s = R \otimes_{R^s} R(1)`,
      text: "For a Coxeter group W acting on a polynomial ring R (graded, functions on a reflection representation), a graded R-bimodule that is a direct summand of a shift of a tensor product B<sub>s<sub>1</sub></sub> ⊗<sub>R</sub> … ⊗<sub>R</sub> B<sub>s<sub>k</sub></sub>, where B<sub>s</sub> = R ⊗<sub>R<sup>s</sup></sub> R(1) and R<sup>s</sup> are the s-invariants." },
    { id: "specht-module", name: "Specht module", kind: "konstruktion", year: 1935, people: ["wilhelm-specht"], yearNote: "Specht (1935).", importance: 2, complexity: 3, subarea: "20C", field: [20], msc: ["20C", "05E"], msc5: "20C30", uses: ["gt:symmetric-group", "co:young-tableau", "co:integer-partition", "group-representation"], isA: ["group-representation"],
      formula: String.raw`S^\lambda = \operatorname{span}\{ e_t : t \text{ a } \lambda\text{-tableau} \}`,
      text: "For a partition λ of n, the representation of the symmetric group S<sub>n</sub> spanned by the polytabloids e<sub>t</sub> = Σ<sub>σ</sub> sgn(σ) σ{t}, one for each Young tableau t of shape λ, where σ runs through the permutations preserving the columns of t and {t} is the row class of t." },
    { id: "deligne-lusztig-character", name: "Deligne–Lusztig character", kind: "konstruktion", year: 1976, people: ["pierre-deligne", "george-lusztig"], tags: { "wolf-prize": [2022] }, yearNote: "Deligne and Lusztig (1976).", importance: 2, complexity: 5, subarea: "20C", field: [20], msc: ["20C", "20G"], msc5: "20C33", uses: ["gt:finite-group-of-lie-type", "ag:l-adic-cohomology", "linear-character", "ag:algebraic-torus"],
      formula: String.raw`R_T^\theta(g) = \sum_i (-1)^i \operatorname{tr}\bigl(g \mid H^i_c(\tilde X_T, \overline{\mathbb Q}_\ell)_\theta\bigr)`,
      text: "For a finite group of Lie type G<sup>F</sup>, an F-stable maximal torus T and a linear character θ of T<sup>F</sup>, the virtual character of G<sup>F</sup> given by the alternating sum of the θ-parts of the ℓ-adic cohomology with compact support of the Deligne–Lusztig variety X̃<sub>T</sub>." },
    { id: "unipotent-character", name: "Unipotent character", kind: "eigenschaft", year: "1976/1977", yearNote: "Deligne and Lusztig (1976); Lusztig (1977).", importance: 1, complexity: 5, subarea: "20C", field: [20], msc: ["20C", "20G"], msc5: "20C33", uses: ["deligne-lusztig-character", "irreducible-character"], isA: ["irreducible-character"],
      formula: String.raw`\langle \chi, R_T^{1} \rangle \ne 0`,
      text: "An irreducible character χ of a finite group of Lie type that occurs in a Deligne–Lusztig character R<sub>T</sub><sup>1</sup> with trivial θ for some maximal torus T." },
    // ------------------------------------------------------------ added 6 November 2026 (B119)
    { id: "character-table", name: "Character table", kind: "konstruktion", year: "1896/1899", people: ["ferdinand-georg-frobenius"], yearNote: "Frobenius (1896).", importance: 3, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15", uses: ["irreducible-character", "gt:conjugacy-class", "gt:finite-group"],
      formula: String.raw`\bigl(\chi_i(g_j)\bigr)_{i,j}`,
      text: "The character table of a finite group G is the square matrix whose rows are the irreducible complex characters χ<sub>i</sub> and whose columns are the conjugacy classes of G (with representatives g<sub>j</sub>). Its entry in row i and column j is the value χ<sub>i</sub>(g<sub>j</sub>).", short: "The character table of a finite group G is the square matrix of the values χ<sub>i</sub>(g<sub>j</sub>) of its irreducible complex characters on its conjugacy classes." },
    { id: "tensor-product-of-representations", name: "Tensor product of representations", kind: "konstruktion", year: "1896/1911", yearNote: "Frobenius (1899); Burnside (1911).", importance: 2, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15", uses: ["group-representation", "ca:tensor-product"],
      formula: String.raw`(\rho \otimes \sigma)(g) = \rho(g) \otimes \sigma(g),\quad \chi_{V \otimes W} = \chi_V \chi_W`,
      text: "For representations ρ on V and σ on W of the same group G, the representation of G on V ⊗ W in which g acts by ρ(g) ⊗ σ(g). Its character is the product of the characters." },
    { id: "dual-representation", name: "Dual representation", aliases: ["Contragredient representation"], kind: "konstruktion", year: "1897/1911", yearNote: "Earliest source not determined.", importance: 2, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15", uses: ["group-representation", "la:dual-vector-space", "la:transpose-map"],
      formula: String.raw`\rho^*(g) = \rho(g^{-1})^{\mathsf T},\quad \chi_{V^*}(g) = \chi_V(g^{-1})`,
      text: "For a representation ρ of G on V, the representation on the dual space V* in which g acts by the dual map of ρ(g<sup>−1</sup>). Over ℂ its character is the complex conjugate of the character of V." },
    { id: "permutation-representation", name: "Permutation representation", kind: "konstruktion", year: "1896/1904", yearNote: "Frobenius (1896–1904).", importance: 2, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15", uses: ["group-representation", "gt:group-action", "st:finite-set"], isA: ["group-representation"],
      formula: String.raw`g \cdot e_x = e_{g x},\quad \chi(g) = \#\{x \in X : gx = x\}`,
      text: "For an action of a group G on a finite set X, the representation of G on the vector space with basis (e<sub>x</sub>)<sub>x∈X</sub> in which g sends e<sub>x</sub> to e<sub>gx</sub>. Its character counts fixed points. The regular representation is the case of G acting on itself." },
    { id: "frobenius-schur-indicator", name: "Frobenius–Schur indicator", kind: "invariante", year: 1906, people: ["ferdinand-georg-frobenius", "issai-schur"], yearNote: "Frobenius and Schur (1906).", importance: 2, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15", uses: ["irreducible-character", "gt:finite-group"],
      formula: String.raw`\nu(\chi) = \frac{1}{|G|} \sum_{g \in G} \chi(g^2)`,
      text: "For an irreducible complex character χ of a finite group G, the average of χ(g<sup>2</sup>) over the group. It takes the values 1, 0 or −1 according to whether the representation is real, not self-dual, or quaternionic." },
    { id: "projective-representation", name: "Projective representation", kind: "objekt", year: 1904, people: ["issai-schur"], yearNote: "Schur (1904).", importance: 2, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C25", uses: ["gt:group", "gt:homomorphism", "gt:general-linear-group", "gt:quotient-group"],
      formula: String.raw`\rho : G \to \mathrm{PGL}(V) = \mathrm{GL}(V)/k^\times`,
      text: "A group homomorphism from G to the projective linear group PGL(V), the quotient of GL(V) by the scalars; equivalently, a map ρ : G → GL(V) with ρ(g)ρ(h) = c(g, h) ρ(gh) for scalars c(g, h). Schur showed that the projective representations of a finite group come from linear representations of a central extension (a Schur cover); the obstruction is the Schur multiplier H<sup>2</sup>(G, ℂ<sup>×</sup>)." },
    { id: "modular-representation", name: "Modular representation", kind: "eigenschaft", year: "1902/1907", yearNote: "Dickson (1902, 1907); Brauer (1935).", importance: 2, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C20", uses: ["group-representation", "gt:finite-group", "ft:field", "ent:prime-number"], isA: ["group-representation"],
      formula: String.raw`\operatorname{char} k = p,\quad p \mid |G|`,
      text: "A representation of a finite group G over a field k whose characteristic p divides the order of G. Maschke's theorem fails, so representations need not be completely reducible; Brauer characters and blocks describe them." },
  ],
};
