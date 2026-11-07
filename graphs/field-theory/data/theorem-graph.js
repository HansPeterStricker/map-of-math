// 4 November 2026: all nodes with first class 12F moved to ../../galois-theory/ ("gal:"); the folder now covers 12 without 12F, and 11T.
// Data of the theorem graph (theorems.html): theorems, lemmas, corollaries and conjectures of field theory and
// polynomials, MSC 2020 12 (12D, 12E, 12F, 12G, 12H, 12J, 12L) and 11T (finite fields). In English. Built on
// 3 November 2026.
//
// Moved here by rule 1 of ../../CLAUDE.md, with their ids: `finite-fields`, `primitive-element-theorem`,
// `dedekind-independence`, `trace-sum-of-embeddings`, `artin-fixed-field`, `fundamental-theorem-of-galois-theory`,
// `hilbert-90`, `kummer-theory`, `solvability-by-radicals`, `abel-ruffini`, `shafarevich-solvable` and the conjecture
// `inverse-galois-problem` from ../../arithmetic-geometry/data/theorem-graph.js; `transcendence-degree-well-defined`
// from ../../commutative-algebra/data/theorem-graph.js. Their premises were revised to the finer theorems of this
// folder (see the report of 3 November 2026).
//
// Model: every theorem has a list `proofs` of proof objects; the first is the standard textbook proof, the others are
// further proofs (see below and graphs/CLAUDE.md). `foundation: true` marks a proof that rests on theory outside these
// graphs (named in the `idea` of the proof). `area` is the three-character MSC class, as in data/concepts.js.
// `concepts` are ids of data/concepts.js or carry the prefix of another folder. `fromDefinitions: true` marks a proof
// that uses only definitions and axioms of its area and no theorem (it has no premises). Computing in ℤ and ℚ by the
// rules of a ring counts as using axioms; induction is a general principle of proof. Linear algebra has no folder yet;
// its results are cited through `rt:basis-and-dimension`, a placeholder in ../../representation-theory/. References to
// theorems of other folders: "st:", "ent:", "gt:", "ca:", "top:", "ana:", "ag:", "ar:", "ant:", "rt:".
//
// Sources: Lang, Algebra (3rd ed. 2002); Jacobson, Basic Algebra I and II (1985, 1989); Bosch, Algebra (8th ed. 2013);
// Milne, Fields and Galois Theory (2022); Lidl and Niederreiter, Finite Fields (2nd ed. 1997); Ireland and Rosen, A
// Classical Introduction to Modern Number Theory (2nd ed. 1990); Serre, Topics in Galois Theory (1992); Malle and
// Matzat, Inverse Galois Theory (1999); Prestel and Delzell, Positive Polynomials (2001); van der Put and Singer,
// Galois Theory of Linear Differential Equations (2003); Engler and Prestel, Valued Fields (2005); Fried and Jarden,
// Field Arithmetic (3rd ed. 2008); Marker, Model Theory: An Introduction (2002). Not checked by a specialist.
// Checked by ../../tests/check-theorems.js.

// Proofs as objects (6 November 2026; graphs/CLAUDE.md): every theorem has a list `proofs` of objects { id, name,
// premises, idea, year?, who?, fromDefinitions?, foundation?, specialCaseOf? }. The first entry is the standard proof
// (the usual short textbook proof), the others are further essentially different proofs, most important first and never
// circular; conjectures and axioms have `proofs: []`. `id` is "<theorem id>/<slug>", unique, stable and usable in
// addresses. On a proof, `fromDefinitions: true` means that it uses only definitions and axioms of the area,
// `foundation: true` that it rests on theory outside these graphs (both only without premises). On the theorem,
// `foundation: true` marks a general tool or foundation of the area: the cards draw it dashed and do not expand its
// premises.

window.FT_THEOREMS = {
  title: "Theorems of field theory",

  // areas: as in the concept graph of the folder (same sectors and colours)
  areas: {
    basic: "Results from other areas without a home folder yet",
    "12D": "12D Real and complex fields",
    "12E": "12E General field theory, polynomials",
    "12G": "12G Homological methods (field theory)",
    "12H": "12H Differential and difference algebra",
    "12J": "12J Topological fields, valuations, ordered fields",
    "12L": "12L Connections with logic",
    "11T": "11T Finite fields and commutative rings (number-theoretic aspects)",
  },

  kinds: { axiom: "Axiom", theorem: "Theorem", lemma: "Lemma", corollary: "Corollary", conjecture: "Conjecture" },

  theorems: [
    // ------------------------------------------------------------ 12E Fields and polynomials
    { id: "field-homomorphism-injective", name: "Field homomorphisms are injective", kind: "lemma", importance: 1, area: "12E", field: [12], msc: ["12E"], msc5: "12E99",
      proofs: [
        { id: "field-homomorphism-injective/kernel-is-an-ideal", name: "Kernel is an ideal", premises: [], idea: "If σ(a) = 0 for some a ≠ 0, then 1 = σ(1) = σ(a)σ(a<sup>−1</sup>) = 0 in the target, which is impossible in a non-zero ring. So the kernel is 0.", fromDefinitions: true },
      ],
      formula: String.raw`\sigma(a) = 0 \;\Rightarrow\; 1 = \sigma(a)\sigma(a^{-1}) = 0`,
      text: "Every ring homomorphism σ from a field K to a non-zero ring is injective; so a homomorphism of fields identifies K with a subfield of its target.",
      concepts: ["field", "field-homomorphism"],
      year: 1910, who: "Steinitz" },
    { id: "prime-subfield", name: "Characteristic and prime field", kind: "theorem", importance: 2, area: "12E", field: [12], msc: ["12E"], msc5: "12E99",
      proofs: [
        { id: "prime-subfield/kernel-of-k", name: "Kernel of ℤ → K", premises: ["field-homomorphism-injective", "ent:division-with-remainder"], idea: "The kernel of the ring homomorphism ℤ → K, m ↦ m · 1, is an ideal of ℤ, hence nℤ by division with remainder. If n = ab with 1 < a, b < n, then (a · 1)(b · 1) = 0 in the field K, so one factor is 0, contradicting the minimality of n; so n = 0 or n is prime. For n = p the image is the field ℤ/pℤ; for n = 0 the injective map ℤ → K extends to ℚ → K by m/k ↦ (m · 1)(k · 1)<sup>−1</sup>, which is injective as a field homomorphism." },
      ],
      formula: String.raw`\operatorname{char} K \in \{0\} \cup \{\text{primes}\},\quad \text{prime field} \cong \mathbb Q \ \text{or}\ \mathbb F_p`,
      text: "The characteristic of a field K is 0 or a prime p. Its prime field is isomorphic to ℚ in the first case and to 𝔽<sub>p</sub> = ℤ/pℤ in the second.",
      concepts: ["prime-field", "ca:characteristic", "field"],
      year: 1910, who: "Steinitz" },
    { id: "frobenius-endomorphism-homomorphism", name: "The Frobenius map is a field homomorphism", kind: "lemma", importance: 2, area: "12E", field: [12], msc: ["12E"], msc5: "12E20",
      proofs: [
        { id: "frobenius-endomorphism-homomorphism/binomial-coefficients", name: "Binomial coefficients divisible by p", premises: ["ent:binomial-coefficients-mod-p", "field-homomorphism-injective"], idea: "(a + b)<sup>p</sup> = Σ C(p, k) a<sup>k</sup>b<sup>p−k</sup>, and the binomial coefficients C(p, k) for 0 < k < p are divisible by p, hence 0 in K. Multiplicativity is clear, injectivity holds for every field homomorphism, and an injective map of a finite set to itself is bijective." },
      ],
      formula: String.raw`(a + b)^p = a^p + b^p`,
      text: "In a field K of prime characteristic p the map a ↦ a<sup>p</sup> is an injective field homomorphism K → K; for finite K it is an automorphism.",
      concepts: ["frobenius-endomorphism", "ca:characteristic"],
      year: 1896, who: "Frobenius; Galois (1830)" },
    { id: "multiplicative-group-cyclic", name: "Finite multiplicative groups of fields are cyclic", kind: "theorem", importance: 3, area: "12E", field: [12], msc: ["12E"], msc5: "12E20",
      proofs: [
        { id: "multiplicative-group-cyclic/element-of-maximal-order", name: "Element of maximal order", premises: ["ca:polynomial-division", "gt:element-of-maximal-order"], idea: "In the finite abelian group G there is an element g whose order m is the exponent of G, so x<sup>m</sup> = 1 for all x in G. The polynomial x<sup>m</sup> − 1 has at most m roots in the field, so |G| ≤ m, and g generates G." },
        { id: "multiplicative-group-cyclic/counting-elements-of-each", name: "Counting elements of each order (Gauss)", premises: ["ca:polynomial-division", "ent:phi-divisor-sum"], idea: "For each d dividing n = |G|, the elements of order d are roots of x<sup>d</sup> − 1; if there is one, they are the generators of a cyclic group of order d, so there are 0 or φ(d) of them. Since Σ<sub>d | n</sub> φ(d) = n, there are exactly φ(d) for every d, in particular φ(n) > 0 elements of order n.", year: 1801, who: "Gauss" },
      ],
      formula: String.raw`G \subseteq K^\times \ \text{finite} \;\Rightarrow\; G \cong \mathbb Z/n\mathbb Z`,
      text: "Every finite subgroup G of the multiplicative group of a field is cyclic. In particular the multiplicative group of a finite field is cyclic, and the n-th roots of unity in a field form a cyclic group.",
      concepts: ["field", "gt:cyclic-group", "finite-field"],
      year: 1801, who: "Gauss; Euler (1774) for 𝔽<sub>p</sub>" },
    { id: "gauss-lemma-primitive-polynomials", name: "Gauss's lemma on primitive polynomials", kind: "lemma", importance: 3, area: "12E", field: [12, 13], msc: ["12E", "13F"], msc5: "12E05",
      proofs: [
        { id: "gauss-lemma-primitive-polynomials/reduction-modulo-a-prime", name: "Reduction modulo a prime", premises: ["ent:euclid-lemma"], methods: ["ent:congruence-argument"], idea: "If a prime p divided all coefficients of fg, then fg = 0 in (ℤ/pℤ)[x]; this ring has no zero divisors because ℤ/pℤ is a field (Euclid's lemma), so p divides all coefficients of f or of g. For the second statement write a rational factorization as a product of contents and primitive polynomials and compare contents." },
      ],
      formula: String.raw`c(fg) = c(f)\, c(g)`,
      text: "The product of two primitive polynomials with integer coefficients is primitive, so the content is multiplicative. Hence a polynomial in ℤ[x] that factors over ℚ factors over ℤ into factors of the same degrees. The same holds over every factorial ring and its fraction field.",
      concepts: ["polynomial-content", "irreducible-polynomial", "ent:integer"],
      year: 1801, who: "Gauss" },
    { id: "eisenstein-criterion", name: "Eisenstein's criterion", kind: "theorem", importance: 3, area: "12E", field: [12], msc: ["12E"], msc5: "12E05",
      proofs: [
        { id: "eisenstein-criterion/reduction-modulo-p", name: "Reduction modulo p", premises: ["gauss-lemma-primitive-polynomials"], methods: ["ent:congruence-argument"], idea: "By Gauss's lemma a factorization over ℚ gives f = gh in ℤ[x] with factors of positive degree. Modulo p, f ≡ a<sub>n</sub>x<sup>n</sup>, so by unique factorization in 𝔽<sub>p</sub>[x] both g and h reduce to monomials, and their constant terms are divisible by p; then p<sup>2</sup> divides a<sub>0</sub> = g(0)h(0), a contradiction." },
      ],
      formula: String.raw`p \mid a_0, \dots, a_{n-1},\quad p \nmid a_n,\quad p^2 \nmid a_0`,
      text: "If a prime p divides all coefficients of f = a<sub>n</sub>x<sup>n</sup> + … + a<sub>0</sub> in ℤ[x] except the leading one, and p<sup>2</sup> does not divide a<sub>0</sub>, then f is irreducible over ℚ. Example: x<sup>n</sup> − 2 and the cyclotomic polynomial Φ<sub>p</sub>(x + 1).",
      concepts: ["irreducible-polynomial", "ent:prime-number"],
      year: 1850, who: "Eisenstein; Schönemann (1846)" },
    { id: "rational-root-test", name: "Rational root test", kind: "lemma", importance: 2, area: "12E", field: [12], msc: ["12E"], msc5: "12E05",
      proofs: [
        { id: "rational-root-test/clearing-denominators", name: "Clearing denominators", premises: ["ent:coprime-divides-product"], idea: "Multiply f(r/s) = 0 by s<sup>n</sup>: a<sub>n</sub>r<sup>n</sup> + a<sub>n−1</sub>r<sup>n−1</sup>s + … + a<sub>0</sub>s<sup>n</sup> = 0. All terms but the last are divisible by r, so r divides a<sub>0</sub>s<sup>n</sup>, hence a<sub>0</sub> since r and s are coprime; symmetrically s divides a<sub>n</sub>r<sup>n</sup>, hence a<sub>n</sub>." },
      ],
      formula: String.raw`f(r/s) = 0,\ \gcd(r, s) = 1 \;\Rightarrow\; r \mid a_0,\ s \mid a_n`,
      text: "If a reduced fraction r/s is a root of a polynomial a<sub>n</sub>x<sup>n</sup> + … + a<sub>0</sub> with integer coefficients, then r divides a<sub>0</sub> and s divides a<sub>n</sub>. So x<sup>3</sup> − 2 and 8x<sup>3</sup> − 6x − 1 have no rational roots and, being cubic, are irreducible over ℚ.",
      concepts: ["root-of-polynomial", "st:rational-number"],
      year: 1637, who: "Descartes" },
    { id: "derivative-criterion-multiple-roots", name: "Derivative criterion for multiple roots", kind: "lemma", importance: 1, area: "12E", field: [12], msc: ["12E"], msc5: "12E05",
      proofs: [
        { id: "derivative-criterion-multiple-roots/product-rule-and-the-greatest", name: "Product rule and the greatest common divisor", premises: ["ca:polynomial-ring-over-field-pid", "gal:splitting-field-existence"], methods: ["ent:euclidean-algorithm-method"], idea: "In a splitting field write f = (x − α)<sup>m</sup>g with g(α) ≠ 0; by the product rule f′ = (x − α)<sup>m−1</sup>(mg + (x − α)g′), so α is a root of f′ exactly when m ≥ 2. The greatest common divisor of f and f′, computed by the Euclidean algorithm in the principal ideal domain K[x], is the same over K and over the splitting field, and it has the multiple roots as roots. For irreducible f any common factor is f itself, which divides f′ of smaller degree only if f′ = 0." },
      ],
      formula: String.raw`f \ \text{has a multiple root} \iff \gcd(f, f') \ne 1`,
      text: "A polynomial f over a field K has a multiple root in some extension of K exactly when f and its formal derivative f′ have a common factor of positive degree in K[x]. An irreducible f has a multiple root only if f′ = 0, which happens only in characteristic p for polynomials in x<sup>p</sup>.",
      concepts: ["multiple-root", "formal-derivative", "gal:separable-polynomial"],
      year: 1910, who: "Steinitz" },
    { id: "fundamental-theorem-symmetric-polynomials", name: "Fundamental theorem on symmetric polynomials", kind: "theorem", importance: 3, area: "12E", field: [12, 5], msc: ["12E", "05E"], msc5: "12E05",
      proofs: [
        { id: "fundamental-theorem-symmetric-polynomials/induction-on-the-leading", name: "Induction on the leading monomial", premises: [], methods: ["lo:mathematical-induction"], idea: "Order monomials lexicographically. The leading monomial x<sub>1</sub><sup>a<sub>1</sub></sup>⋯x<sub>n</sub><sup>a<sub>n</sub></sup> of a symmetric f has a<sub>1</sub> ≥ … ≥ a<sub>n</sub>, and it is also the leading monomial of s<sub>1</sub><sup>a<sub>1</sub>−a<sub>2</sub></sup>⋯s<sub>n−1</sub><sup>a<sub>n−1</sub>−a<sub>n</sub></sup>s<sub>n</sub><sup>a<sub>n</sub></sup>. Subtracting a multiple lowers the leading monomial, and there are only finitely many smaller monomials of the same degree. Uniqueness follows by comparing leading monomials of a non-trivial polynomial in the s<sub>k</sub>.", fromDefinitions: true },
      ],
      formula: String.raw`R[x_1, \dots, x_n]^{S_n} = R[s_1, \dots, s_n]`,
      text: "Every symmetric polynomial in x<sub>1</sub>, …, x<sub>n</sub> with coefficients in a commutative ring R is a polynomial, in a unique way, in the elementary symmetric polynomials s<sub>1</sub>, …, s<sub>n</sub>. So symmetric expressions in the roots of a polynomial, like its discriminant, are polynomials in its coefficients.",
      concepts: ["elementary-symmetric-polynomial", "co:symmetric-polynomial"],
      year: 1816, who: "Gauss; Newton, Waring (1770)" },
    { id: "hilbert-irreducibility-theorem", name: "Hilbert's irreducibility theorem", kind: "theorem", importance: 3, foundation: true, area: "12E", field: [12, 11], msc: ["12E", "11R"], msc5: "12E25",
      proofs: [
        { id: "hilbert-irreducibility-theorem/puiseux-expansions", name: "Puiseux expansions and counting integers", premises: [], idea: "A factor of f(a, x) for large a is described by the Puiseux expansions of the roots x(t) of f in t<sup>−1/e</sup>, which converge for large |t|. A factorization that does not come from a factorization over ℚ(t) forces certain combinations of these expansions to take integer values with denominators bounded; this happens only for O(N<sup>1/2</sup>) integers a up to N (Dörge's counting). The proof rests on complex analysis of algebraic functions.", foundation: true },
      ],
      formula: String.raw`f(t, x) \ \text{irreducible over}\ \mathbb Q \;\Rightarrow\; f(a, x) \ \text{irreducible for infinitely many}\ a \in \mathbb Z`,
      text: "ℚ is a Hilbertian field: if f(t, x) is irreducible over ℚ, then f(a, x) is irreducible over ℚ for infinitely many integers a, in fact for all a outside a thin set. The same holds for every number field.",
      concepts: ["hilbertian-field", "irreducible-polynomial"],
      year: 1892, who: "Hilbert" },
    { id: "tsen-lang-theorem", name: "Tsen–Lang theorem on C<sub>i</sub> fields", kind: "theorem", importance: 2, area: "12E", field: [12, 14], msc: ["12E", "14H"], msc5: "12E99",
      proofs: [
        { id: "tsen-lang-theorem/counting-coefficients", name: "Counting coefficients", premises: ["ca:krull-principal-ideal-theorem"], methods: ["ag:parameter-count"], idea: "Look for a zero whose coordinates are elements of K with poles of order at most N at a fixed point. Their coefficients form a vector of about nN unknowns over k; the equation f = 0 imposes about dN + c conditions, homogeneous polynomial equations over k. For n > d and large N there are more unknowns than equations, and a system of homogeneous equations over an algebraically closed field with more unknowns than equations has a non-zero solution, by Krull's principal ideal theorem applied to the projective dimension." },
      ],
      formula: String.raw`K = k(C),\ k = \bar k \;\Rightarrow\; K \ \text{is}\ C_1`,
      text: "The function field K of a curve over an algebraically closed field k is C<sub>1</sub>: every homogeneous polynomial of degree d in more than d variables over K has a non-trivial zero. Lang extended this: a field of transcendence degree n over an algebraically closed field is C<sub>n</sub>.",
      concepts: ["c1-field", "gal:rational-function-field", "gal:algebraically-closed-field"],
      year: 1933, who: "Tsen; Lang (1952)" },

    // ------------------------------------------------------------ 12E20 Finite fields
    { id: "finite-field-order", name: "A finite field has prime power order", kind: "lemma", importance: 2, area: "12E", field: [12], msc: ["12E"], msc5: "12E20",
      proofs: [
        { id: "finite-field-order/vector-space-over-the-prime", name: "Vector space over the prime field", premises: ["prime-subfield", "la:basis-and-dimension"], idea: "F is finite, so its characteristic is a prime p and its prime field is 𝔽<sub>p</sub>. F is a finite-dimensional vector space over 𝔽<sub>p</sub>; a basis of n elements gives a bijection F ≅ 𝔽<sub>p</sub><sup>n</sup>." },
      ],
      formula: String.raw`|F| = p^n`,
      text: "A finite field F has p<sup>n</sup> elements, where p is its characteristic and n its degree over the prime field 𝔽<sub>p</sub>.",
      concepts: ["finite-field", "prime-field"],
      year: 1830, who: "Galois" },
    { id: "finite-fields", name: "Classification of finite fields", kind: "theorem", importance: 4, area: "12E", field: [12, 11], msc: ["12E", "11T"], msc5: "12E20",
      proofs: [
        { id: "finite-fields/splitting-field-of-x-q-x", name: "Splitting field of x^q − x", premises: ["finite-field-order", "gt:lagrange-theorem", "gal:splitting-field-uniqueness", "derivative-criterion-multiple-roots", "frobenius-endomorphism-homomorphism"], methods: ["frobenius-argument"], idea: "By Lagrange's theorem for the multiplicative group every element of a field F with q elements satisfies x<sup>q</sup> = x, so F consists of the q roots of x<sup>q</sup> − x and is its splitting field over 𝔽<sub>p</sub>, unique up to isomorphism. Conversely, x<sup>q</sup> − x has derivative −1 and hence q distinct roots in its splitting field; these roots form a subfield because the Frobenius map is additive, so the splitting field has exactly q elements." },
      ],
      formula: String.raw`|F| = q = p^n,\quad F \cong \mathbb F_q = \text{splitting field of } x^q - x \ \text{over}\ \mathbb F_p`,
      text: "Every finite field has q = p<sup>n</sup> elements for a prime p and some n ≥ 1; for every such q there is a field with q elements, unique up to isomorphism: the splitting field of x<sup>q</sup> − x over 𝔽<sub>p</sub>.",
      concepts: ["finite-field", "gal:splitting-field"],
      year: 1830, who: "Galois; Moore (1893)" },
    { id: "galois-group-of-finite-field", name: "Galois groups of finite fields are cyclic", kind: "theorem", importance: 2, area: "12E", field: [12, 11], msc: ["12E", "11T"], msc5: "12E20",
      proofs: [
        { id: "galois-group-of-finite-field/order-of-the-frobenius", name: "Order of the Frobenius", premises: ["finite-fields", "frobenius-endomorphism-homomorphism", "gal:artin-fixed-field"], methods: ["frobenius-argument"], idea: "The Frobenius φ is an automorphism of 𝔽<sub>p<sup>n</sup></sub>. If φ<sup>k</sup> = id with k < n, every element would be a root of x<sup>p<sup>k</sup></sup> − x, which has fewer than p<sup>n</sup> roots; so φ has order n. The fixed field of the group ⟨φ⟩ consists of the roots of x<sup>p</sup> − x, which is 𝔽<sub>p</sub>, so by Artin's theorem the extension is Galois with group ⟨φ⟩." },
      ],
      formula: String.raw`\operatorname{Gal}(\mathbb F_{p^n}/\mathbb F_p) = \langle \varphi \rangle \cong \mathbb Z/n\mathbb Z,\quad \varphi(a) = a^p`,
      text: "The extension 𝔽<sub>p<sup>n</sup></sub>/𝔽<sub>p</sub> is Galois with cyclic Galois group of order n, generated by the Frobenius automorphism a ↦ a<sup>p</sup>. More generally Gal(𝔽<sub>q<sup>n</sup></sub>/𝔽<sub>q</sub>) is generated by a ↦ a<sup>q</sup>.",
      concepts: ["finite-field", "frobenius-endomorphism", "gal:cyclic-extension"],
      year: 1830, who: "Galois" },
    { id: "subfields-of-finite-field", name: "Subfields of finite fields", kind: "corollary", importance: 2, area: "12E", field: [12, 11], msc: ["12E", "11T"], msc5: "12E20",
      proofs: [
        { id: "subfields-of-finite-field/galois-correspondence", name: "Galois correspondence for a cyclic group", premises: ["galois-group-of-finite-field", "gal:fundamental-theorem-of-galois-theory", "gt:cyclic-subgroup-per-divisor"], methods: ["gal:galois-group-reduction"], idea: "The cyclic Galois group of order n has exactly one subgroup of each order dividing n, and the Galois correspondence turns these into the intermediate fields. An irreducible f of degree d over 𝔽<sub>q</sub> has its roots in 𝔽<sub>q<sup>d</sup></sub>, which lies in 𝔽<sub>q<sup>n</sup></sub> exactly when d divides n; since x<sup>q<sup>n</sup></sup> − x has no multiple roots, the product formula follows." },
      ],
      formula: String.raw`\mathbb F_{p^m} \subseteq \mathbb F_{p^n} \iff m \mid n,\qquad x^{q^n} - x = \prod_{d \mid n}\ \prod_{\deg f = d} f`,
      text: "𝔽<sub>p<sup>n</sup></sub> contains exactly one subfield with p<sup>m</sup> elements for each divisor m of n and no others. Equivalently, x<sup>q<sup>n</sup></sup> − x is the product of all monic irreducible polynomials over 𝔽<sub>q</sub> whose degree divides n.",
      concepts: ["finite-field", "gal:intermediate-field", "irreducible-polynomial"],
      year: 1830, who: "Galois" },

    // ------------------------------------------------------------ 11T Finite fields: number-theoretic aspects
    { id: "irreducible-polynomials-count", name: "Number of irreducible polynomials over a finite field", kind: "theorem", importance: 2, area: "11T", field: [11, 12], msc: ["11T", "12E"], msc5: "11T06",
      proofs: [
        { id: "irreducible-polynomials-count/mobius-inversion-of-the-degree", name: "Möbius inversion of the degree count", premises: ["subfields-of-finite-field", "ent:moebius-inversion"], methods: ["ent:moebius-inversion-method"], idea: "Comparing degrees in x<sup>q<sup>n</sup></sup> − x = ∏<sub>d | n</sub> ∏<sub>deg f = d</sub> f gives q<sup>n</sup> = Σ<sub>d | n</sub> d N<sub>q</sub>(d); Möbius inversion yields the formula, and the term q<sup>n</sup> dominates the others." },
      ],
      formula: String.raw`N_q(n) = \frac1n \sum_{d \mid n} \mu(d)\, q^{n/d},\qquad q^n = \sum_{d \mid n} d\, N_q(d)`,
      text: "The number N<sub>q</sub>(n) of monic irreducible polynomials of degree n over 𝔽<sub>q</sub> is given by the formula shown; it is positive for every n and close to q<sup>n</sup>/n, an analogue of the prime number theorem.",
      concepts: ["irreducible-polynomial", "finite-field", "ent:moebius"],
      year: 1830, who: "Gauss (1797, unpublished); Dedekind (1857)" },
    { id: "primitive-polynomials-exist", name: "Existence of primitive polynomials", kind: "corollary", importance: 1, area: "11T", field: [11, 12], msc: ["11T", "12E"], msc5: "11T06",
      proofs: [
        { id: "primitive-polynomials-exist/minimal-polynomials", name: "Minimal polynomials of generators", premises: ["multiplicative-group-cyclic", "finite-fields"], idea: "The multiplicative group of 𝔽<sub>q<sup>n</sup></sub> is cyclic of order q<sup>n</sup> − 1 and has φ(q<sup>n</sup> − 1) generators. A generator generates 𝔽<sub>q<sup>n</sup></sub> over 𝔽<sub>q</sub>, so its minimal polynomial has degree n, and its n conjugates are generators with the same minimal polynomial." },
      ],
      formula: String.raw`\#\{\text{primitive polynomials of degree } n\} = \varphi(q^n - 1)/n`,
      text: "For every finite field 𝔽<sub>q</sub> and every n ≥ 1 there are primitive polynomials of degree n over 𝔽<sub>q</sub>, exactly φ(q<sup>n</sup> − 1)/n of them.",
      concepts: ["primitive-polynomial", "finite-field", "ent:euler-phi"],
      year: 1830, who: "Galois" },
    { id: "cyclotomic-polynomial-mod-p", name: "Factorization of cyclotomic polynomials modulo p", kind: "theorem", importance: 2, area: "11T", field: [11, 12], msc: ["11T", "12E"], msc5: "11T06",
      proofs: [
        { id: "cyclotomic-polynomial-mod-p/smallest-field-containing", name: "Smallest field containing the n-th roots of unity", premises: ["subfields-of-finite-field", "multiplicative-group-cyclic"], idea: "The primitive n-th roots of unity over 𝔽<sub>p</sub> are the roots of Φ<sub>n</sub>, distinct because x<sup>n</sup> − 1 is separable. The cyclic group 𝔽<sub>p<sup>k</sup></sub><sup>×</sup> contains elements of order n exactly when n divides p<sup>k</sup> − 1; so every primitive n-th root of unity generates 𝔽<sub>p<sup>d</sup></sub> and has degree d over 𝔽<sub>p</sub>." },
      ],
      formula: String.raw`\Phi_n \equiv f_1 \cdots f_{\varphi(n)/d} \pmod p,\quad \deg f_i = d = \operatorname{ord}_n(p)`,
      text: "For a prime p not dividing n, the cyclotomic polynomial Φ<sub>n</sub> factors over 𝔽<sub>p</sub> into φ(n)/d distinct irreducible polynomials, all of degree d, the order of p modulo n.",
      concepts: ["finite-field", "irreducible-polynomial", "ant:cyclotomic-polynomial", "ent:multiplicative-order"],
      year: 1857, who: "Dedekind" },
    { id: "character-sum-orthogonality", name: "Orthogonality of characters of finite fields", kind: "lemma", importance: 1, area: "11T", field: [11], msc: ["11T"], msc5: "11T24",
      proofs: [
        { id: "character-sum-orthogonality/shifting-the-summation", name: "Shifting the summation variable", premises: [], idea: "Choose b with χ(b) ≠ 1. Replacing a by ba permutes 𝔽<sub>q</sub><sup>×</sup>, so the sum S satisfies χ(b)S = S, hence S = 0. The same argument with a ↦ a + b works for ψ.", fromDefinitions: true },
      ],
      formula: String.raw`\sum_{a \in \mathbb F_q^\times} \chi(a) = 0,\qquad \sum_{a \in \mathbb F_q} \psi(a) = 0`,
      text: "The sum of a non-trivial multiplicative character over 𝔽<sub>q</sub><sup>×</sup> and of a non-trivial additive character over 𝔽<sub>q</sub> vanish.",
      concepts: ["multiplicative-character", "additive-character"],
      year: 1837, who: "Dirichlet" },
    { id: "gauss-sum-absolute-value", name: "Absolute value of Gauss sums", kind: "theorem", importance: 3, area: "11T", field: [11], msc: ["11T"], msc5: "11T24",
      proofs: [
        { id: "gauss-sum-absolute-value/expanding-the-square", name: "Expanding the square", premises: ["character-sum-orthogonality"], methods: ["character-sums-finite-fields"], idea: "Write |g|<sup>2</sup> = Σ<sub>a,b</sub> χ(a b<sup>−1</sup>)ψ(a − b), substitute a = cb and sum over b first: by orthogonality of ψ the inner sum is q − 1 for c = 1 and −1 otherwise, and orthogonality of χ gives |g|<sup>2</sup> = (q − 1) + 1 = q." },
      ],
      formula: String.raw`|g(\chi, \psi)| = \sqrt q`,
      text: "For a non-trivial multiplicative character χ and a non-trivial additive character ψ of 𝔽<sub>q</sub>, the Gauss sum has absolute value √q. For the quadratic character of 𝔽<sub>p</sub> one gets g<sup>2</sup> = (−1)<sup>(p−1)/2</sup>p, from which quadratic reciprocity follows.",
      concepts: ["finite-field-gauss-sum", "multiplicative-character", "additive-character"],
      year: 1805, who: "Gauss (sign 1805); general case Stickelberger (1890)" },
    { id: "jacobi-sum-gauss-sum", name: "Jacobi sums as quotients of Gauss sums", kind: "theorem", importance: 2, area: "11T", field: [11], msc: ["11T"], msc5: "11T24",
      proofs: [
        { id: "jacobi-sum-gauss-sum/multiplying-two-gauss-sums", name: "Multiplying two Gauss sums", premises: ["gauss-sum-absolute-value"], methods: ["character-sums-finite-fields"], idea: "Expand g(χ<sub>1</sub>)g(χ<sub>2</sub>) = Σ<sub>a,b</sub> χ<sub>1</sub>(a)χ<sub>2</sub>(b)ψ(a + b), group the terms by c = a + b and substitute a = ct, b = c(1 − t) for c ≠ 0; this gives J(χ<sub>1</sub>, χ<sub>2</sub>)g(χ<sub>1</sub>χ<sub>2</sub>), and the terms with c = 0 vanish by orthogonality. The absolute value follows from that of the Gauss sums." },
      ],
      formula: String.raw`J(\chi_1, \chi_2) = \frac{g(\chi_1)\, g(\chi_2)}{g(\chi_1 \chi_2)},\qquad |J(\chi_1, \chi_2)| = \sqrt q`,
      text: "If χ<sub>1</sub>, χ<sub>2</sub> and χ<sub>1</sub>χ<sub>2</sub> are non-trivial, the Jacobi sum is the quotient of Gauss sums shown and has absolute value √q. Applied to quartic characters it gives p = a<sup>2</sup> + b<sup>2</sup> for p ≡ 1 mod 4, and it counts the points of the Fermat curves x<sup>n</sup> + y<sup>n</sup> = 1 over finite fields.",
      concepts: ["jacobi-sum", "finite-field-gauss-sum"],
      year: 1837, who: "Jacobi" },
    { id: "weil-bound-character-sums", name: "Weil bound for character sums", kind: "theorem", importance: 3, area: "11T", field: [11, 14], msc: ["11T", "14G"], msc5: "11T23",
      proofs: [
        { id: "weil-bound-character-sums/riemann-hypothesis-for-curves", name: "Riemann hypothesis for curves over finite fields", premises: ["ag:weil-conjectures"], idea: "The sum is, up to sign and a bounded term, the sum of the eigenvalues of Frobenius on the cohomology of the curve y<sup>m</sup> = f(x) cut out by χ. Weil's Riemann hypothesis for curves over finite fields gives every eigenvalue absolute value √q, and there are at most d − 1 of them in the χ-part." },
      ],
      formula: String.raw`\Big|\sum_{x \in \mathbb F_q} \chi\big(f(x)\big)\Big| \le (d - 1)\sqrt q`,
      text: "If χ is a multiplicative character of order m > 1 of 𝔽<sub>q</sub> and f is a polynomial with d distinct roots that is not a constant times an m-th power, the character sum is at most (d − 1)√q in absolute value. Similar bounds hold for additive characters, such as Kloosterman sums with |K| ≤ 2√q.",
      concepts: ["multiplicative-character", "finite-field", "ag:zeta-function"],
      year: 1948, who: "Weil" },
    { id: "chevalley-warning", name: "Chevalley–Warning theorem", kind: "theorem", importance: 3, area: "11T", field: [11, 12], msc: ["11T", "12E"], msc5: "11T06",
      proofs: [
        { id: "chevalley-warning/power-sums-over-a-finite-field", name: "Power sums over a finite field", premises: ["multiplicative-group-cyclic"], methods: ["co:polynomial-method"], idea: "The number of common zeros is congruent modulo p to Σ<sub>x</sub> ∏<sub>i</sub> (1 − f<sub>i</sub>(x)<sup>q−1</sup>), because a<sup>q−1</sup> = 1 for a ≠ 0. This polynomial has degree less than n(q − 1), so each monomial misses some variable or has an exponent k with 0 < k < q − 1 in it. Σ<sub>a ∈ 𝔽<sub>q</sub></sub> a<sup>k</sup> = 0 for such k because a generator g of the cyclic group 𝔽<sub>q</sub><sup>×</sup> has g<sup>k</sup> ≠ 1, and the sum of a constant over all q values of a variable is 0." },
        { id: "chevalley-warning/ax-katz", name: "Special case of the Ax–Katz theorem", premises: ["ax-katz"], idea: "If Σ deg f<sub>i</sub> < n, the exponent μ in the Ax–Katz theorem is at least 1, so the number of common zeros is divisible by q and hence by p." },
      ],
      formula: String.raw`\textstyle\sum_i \deg f_i < n \;\Rightarrow\; \#\{ x \in \mathbb F_q^n : f_1(x) = \dots = f_r(x) = 0 \} \equiv 0 \pmod p`,
      text: "If polynomials f<sub>1</sub>, …, f<sub>r</sub> in n variables over 𝔽<sub>q</sub> have total degree less than n, the number of their common zeros in 𝔽<sub>q</sub><sup>n</sup> is divisible by the characteristic p.",
      concepts: ["finite-field", "ca:polynomial-ring"],
      year: 1935, who: "Chevalley, Warning" },
    { id: "chevalley-theorem-c1", name: "Finite fields are quasi-algebraically closed", kind: "corollary", importance: 2, area: "11T", field: [11, 12], msc: ["11T", "12E"], msc5: "11T06",
      proofs: [
        { id: "chevalley-theorem-c1/the-trivial-zero-is-not-alone", name: "The trivial zero is not alone", premises: ["chevalley-warning"], idea: "By Chevalley–Warning the number of zeros is divisible by p; the zero vector is one of them, so there are at least p of them." },
      ],
      formula: String.raw`n > d \;\Rightarrow\; f(x) = 0 \ \text{has a non-zero solution in}\ \mathbb F_q^n`,
      text: "Every homogeneous polynomial of degree d in n > d variables over a finite field has a non-trivial zero: finite fields are C<sub>1</sub>. This answers Artin's question; a quadratic form in three variables over 𝔽<sub>q</sub> is always isotropic.",
      concepts: ["c1-field", "finite-field"],
      year: 1935, who: "Chevalley" },

    // ------------------------------------------------------------ 12D Real fields
    { id: "ordering-extension-lemma", name: "Artin–Schreier: orderings and sums of squares", kind: "theorem", importance: 2, area: "12D", field: [12], msc: ["12D"], msc5: "12D15",
      proofs: [
        { id: "ordering-extension-lemma/maximal-positive-cones", name: "Maximal positive cones", premises: ["st:zorn-lemma"], methods: ["st:zorn-argument"], idea: "The sums of squares form a cone T, closed under sums and products, with −1 ∉ T. By Zorn's lemma there is a maximal such cone P containing T and −a. A short computation shows that a maximal cone satisfies P ∪ −P = K, so it is the set of non-negative elements of an ordering, in which a < 0." },
      ],
      formula: String.raw`a \notin \textstyle\sum K^2 \;\Rightarrow\; a < 0 \ \text{in some ordering of}\ K`,
      text: "A field admits an ordering exactly when −1 is not a sum of squares, that is when it is formally real. In a formally real field the elements positive in every ordering are exactly the non-zero sums of squares.",
      concepts: ["formally-real-field", "ordered-field", "sum-of-squares"],
      year: 1927, who: "Artin, Schreier" },
    { id: "real-closed-adjoin-i", name: "Real closed fields: R(i) is algebraically closed", kind: "theorem", importance: 2, area: "12D", field: [12], msc: ["12D"], msc5: "12D15",
      proofs: [
        { id: "real-closed-adjoin-i/sylow-2-subgroups", name: "Sylow 2-subgroups and quadratic extensions", premises: ["gal:fundamental-theorem-of-galois-theory", "gt:sylow-theorems"], methods: ["gal:galois-group-reduction"], idea: "R has no proper extension of odd degree > 1 (primitive element and the odd-degree root), and every element of R(i) has a square root, so R(i) has no quadratic extension. For a finite Galois extension L ⊇ R(i) of R, the fixed field of a Sylow 2-subgroup has odd degree, hence the group is a 2-group; a proper subgroup of index 2 of Gal(L/R(i)) would give a quadratic extension of R(i). So L = R(i)." },
      ],
      formula: String.raw`R \ \text{real closed} \;\Rightarrow\; R(\sqrt{-1}) \ \text{algebraically closed}`,
      text: "Let R be an ordered field in which every positive element is a square and every polynomial of odd degree has a root. Then R(i), i<sup>2</sup> = −1, is algebraically closed. For R = ℝ this is the fundamental theorem of algebra.",
      concepts: ["real-closed-field", "gal:algebraically-closed-field", "ordered-field"],
      year: 1927, who: "Artin, Schreier; Gauss (1816), Laplace" },
    { id: "artin-schreier-finite-absolute-galois", name: "Artin–Schreier theorem on finite absolute Galois groups", kind: "theorem", importance: 2, area: "12D", field: [12], msc: ["12D"], msc5: "12D15",
      proofs: [
        { id: "artin-schreier-finite-absolute-galois/excluding-cyclic-extensions", name: "Excluding cyclic extensions of prime degree", premises: ["real-closed-adjoin-i", "gal:cyclic-kummer-extensions", "gal:artin-schreier-theorem"], idea: "K is perfect and K̄ is Galois over K; let L = K(i). In characteristic p, Artin–Schreier theory gives cyclic extensions of degree p of every finite extension of 𝔽<sub>p</sub>-type, a contradiction; so the characteristic is 0. A cyclic subextension of prime degree q of K̄/L is a Kummer extension; q odd or i ∈ L leads to an infinite tower of q-power roots. Hence K̄ = L, and −1 is not a sum of squares, so K is real closed." },
      ],
      formula: String.raw`1 < [\bar K : K] < \infty \;\Rightarrow\; \bar K = K(\sqrt{-1}),\ K \ \text{real closed}`,
      text: "If the algebraic closure of a field K is a finite extension of K other than K itself, then K is real closed, its characteristic is 0 and K̄ = K(√−1). So ℝ ⊂ ℂ is the typical case, and no field has an algebraic closure of degree 3.",
      concepts: ["real-closed-field", "gal:absolute-galois-group", "gal:algebraic-closure"],
      year: 1927, who: "Artin, Schreier" },
    { id: "real-closure-existence-uniqueness", name: "Existence and uniqueness of the real closure", kind: "theorem", importance: 2, area: "12D", field: [12], msc: ["12D"], msc5: "12D15",
      proofs: [
        { id: "real-closure-existence-uniqueness/maximal-ordered-algebraic", name: "Maximal ordered algebraic extension; Sturm's theorem for uniqueness", premises: ["ordering-extension-lemma", "sturm-theorem", "gal:algebraic-closure-existence", "st:zorn-lemma"], methods: ["st:zorn-argument"], idea: "Among the algebraic extensions of K inside an algebraic closure that admit an ordering extending that of K, Zorn's lemma gives a maximal one, which is real closed. For uniqueness, Sturm's theorem counts the roots of a polynomial over K in R by sign changes of a sequence computed in K, so it is the same number in any real closure; one maps roots to roots in order." },
      ],
      formula: String.raw`(K, \le) \subseteq R,\quad R \ \text{unique up to unique}\ K\text{-isomorphism}`,
      text: "Every ordered field K has a real closure R, a real closed algebraic extension whose ordering extends that of K, and it is unique up to a unique isomorphism over K. ℝ<sub>alg</sub>, the real algebraic numbers, is the real closure of ℚ.",
      concepts: ["real-closure", "real-closed-field", "ordered-field"],
      year: 1927, who: "Artin, Schreier" },
    { id: "sturm-theorem", name: "Sturm's theorem", kind: "theorem", importance: 3, area: "12D", field: [12, 26], msc: ["12D", "26C"], msc5: "12D10",
      proofs: [
        { id: "sturm-theorem/sign-changes-only-at-roots", name: "Sign changes only at roots of f", premises: ["ca:polynomial-division", "ana:intermediate-value-theorem"], idea: "Between roots of the f<sub>i</sub> no value changes sign, by the intermediate value theorem. At a root of some f<sub>i</sub> with 0 < i the relation f<sub>i−1</sub> = q f<sub>i</sub> − f<sub>i+1</sub> shows that the neighbours have opposite signs, so the count does not change; at a root of f the signs of f and f′ go from opposite to equal, so exactly one sign change is lost." },
      ],
      formula: String.raw`\#\{ x \in (a, b] : f(x) = 0 \} = V(a) - V(b)`,
      text: "For a real polynomial f without multiple roots and a < b not roots of f, the number of distinct real roots of f in (a, b] equals the number of sign changes V(a) in its Sturm sequence at a minus the number V(b) at b. The same holds over every real closed field.",
      concepts: ["sturm-sequence", "root-of-polynomial", "st:real-number"],
      year: 1829, who: "Sturm" },
    { id: "descartes-rule-of-signs", name: "Descartes' rule of signs", kind: "theorem", importance: 3, area: "12D", field: [12, 26], msc: ["12D", "26C"], msc5: "12D10",
      proofs: [
        { id: "descartes-rule-of-signs/induction-on-the-degree", name: "Induction on the degree with Rolle's theorem", premises: ["ana:mean-value-theorem"], methods: ["lo:mathematical-induction"], idea: "Induction on the degree: if f has k positive roots, f′ has at least k − 1 between them by Rolle's theorem, and the coefficient sequence of f′ has at most one sign change less than that of f. The parity statement compares the signs of f(0) and of f at large x." },
        { id: "descartes-rule-of-signs/budan-fourier", name: "Budan–Fourier on (0, ∞)", premises: ["budan-fourier"], idea: "Apply the Budan–Fourier theorem to the interval (0, b] with b large: at 0 the derivatives f<sup>(k)</sup>(0) = k! a<sub>k</sub> have the signs of the coefficients, and for large b all derivatives have the sign of the leading coefficient, so V(0) − V(b) is the number of sign changes of the coefficients." },
      ],
      formula: String.raw`\#\{ x > 0 : f(x) = 0 \} \le V(a_0, \dots, a_n),\quad \equiv \pmod 2`,
      text: "The number of positive roots of a real polynomial, counted with multiplicity, is at most the number of sign changes in its sequence of non-zero coefficients, and differs from it by an even number.",
      concepts: ["root-of-polynomial", "st:real-number"],
      year: 1637, who: "Descartes; Gauss (1828)" },
    { id: "hilbert-17th-artin", name: "Artin's solution of Hilbert's 17th problem", kind: "theorem", importance: 4, area: "12D", field: [12], msc: ["12D"], msc5: "12D15",
      proofs: [
        { id: "hilbert-17th-artin/ordering-in-which-f", name: "Ordering in which f is negative, then transfer to ℝ", premises: ["real-closure-existence-uniqueness", "mt:tarski-seidenberg"], idea: "If f were not a sum of squares in ℝ(x<sub>1</sub>, …, x<sub>n</sub>), some ordering of this field would make f negative. In the real closure R of this ordered field the point (x<sub>1</sub>, …, x<sub>n</sub>) satisfies f < 0, so the sentence ‘there is a point with f < 0’ holds in R. By Tarski's transfer principle it holds in ℝ, a contradiction." },
      ],
      formula: String.raw`f \ge 0 \ \text{on}\ \mathbb R^n \;\Rightarrow\; f = \sum_i g_i^2,\quad g_i \in \mathbb R(x_1, \dots, x_n)`,
      text: "Every real polynomial in n variables that takes no negative values on ℝ<sup>n</sup> is a sum of squares of rational functions.",
      concepts: ["sum-of-squares", "gal:rational-function-field", "real-closure", "nonnegative-polynomial"],
      year: 1927, who: "Artin" },
    { id: "pfister-squares", name: "Pfister's bound for Hilbert's 17th problem", kind: "theorem", importance: 2, area: "12D", field: [12, 11], msc: ["12D", "11E"], msc5: "12D15",
      proofs: [
        { id: "pfister-squares/multiplicative-quadratic-forms", name: "Multiplicative quadratic forms and the C<sub>n</sub> property", premises: ["hilbert-17th-artin", "tsen-lang-theorem"], idea: "Pfister forms ⟨1, a<sub>1</sub>⟩ ⊗ … ⊗ ⟨1, a<sub>n</sub>⟩ represent a multiplicative group of values. ℂ(x<sub>1</sub>, …, x<sub>n</sub>) is C<sub>n</sub> by Tsen–Lang, which forces every form in more than 2<sup>n</sup> variables over it to be isotropic; from this and Artin's theorem Pfister shows that the sums of 2<sup>n</sup> squares in ℝ(x<sub>1</sub>, …, x<sub>n</sub>) already exhaust all sums of squares." },
      ],
      formula: String.raw`f \ge 0 \;\Rightarrow\; f = g_1^2 + \dots + g_{2^n}^2`,
      text: "A non-negative real polynomial in n variables is a sum of 2<sup>n</sup> squares of rational functions.",
      concepts: ["sum-of-squares", "c1-field", "gal:rational-function-field"],
      year: 1967, who: "Pfister" },

    // ------------------------------------------------------------ 12G Homological methods
    { id: "c1-brauer-trivial", name: "C<sub>1</sub> fields have trivial Brauer group", kind: "theorem", importance: 2, area: "12G", field: [12, 16], msc: ["12G", "16K"], msc5: "12G05",
      proofs: [
        { id: "c1-brauer-trivial/zeros-of-the-reduced-norm", name: "Zeros of the reduced norm", premises: ["aa:reduced-norm-properties"], idea: "A central division algebra D of dimension n<sup>2</sup> over K has a reduced norm, a homogeneous form of degree n in n<sup>2</sup> variables that vanishes only at 0 because non-zero elements are invertible. For n > 1, n<sup>2</sup> > n contradicts the C<sub>1</sub> property. The two consequences need in addition that finite fields (Chevalley) and function fields of curves over algebraically closed fields (Tsen) are C<sub>1</sub>." },
      ],
      formula: String.raw`K \ \text{is}\ C_1 \;\Rightarrow\; \operatorname{Br}(K) = 0`,
      text: "Over a C<sub>1</sub> field every central division algebra is the field itself, so the Brauer group vanishes. This gives Wedderburn's theorem that finite division rings are commutative, and Tsen's theorem that function fields of curves over algebraically closed fields have trivial Brauer group.",
      concepts: ["c1-field", "aa:brauer-group", "aa:central-simple-algebra"],
      year: 1933, who: "Tsen; Wedderburn (1905), Chevalley (1935)" },
    { id: "serre-conjecture-ii", name: "Serre's Conjecture II", kind: "conjecture", importance: 2, area: "12G", field: [12, 20], msc: ["12G", "20G"], msc5: "12G05",
      proofs: [],
      formula: String.raw`\operatorname{cd} G_K \le 2 \;\Rightarrow\; H^1(K, G) = 1`,
      text: "For a perfect field K of cohomological dimension at most 2 and a simply connected semisimple algebraic group G over K, every G-torsor over K is trivial. Known for groups of classical type and for E<sub>8</sub> only in special cases; Conjecture I, the case of cohomological dimension 1, is Steinberg's theorem (1965).",
      concepts: ["cohomological-dimension", "ant:galois-cohomology", "ag:reductive-group"],
      who: "Serre" },

    // ------------------------------------------------------------ 12H Differential algebra
    { id: "derivation-extension", name: "Derivations extend to separable algebraic extensions", kind: "lemma", importance: 1, area: "12H", field: [12], msc: ["12H"], msc5: "12H05",
      proofs: [
        { id: "derivation-extension/differentiating-the-minimal", name: "Differentiating the minimal polynomial", premises: ["gal:primitive-element-theorem"], idea: "Write L = K(α) with separable minimal polynomial m. Applying a derivation to m(α) = 0 gives m<sup>∂</sup>(α) + m′(α)∂α = 0, where m<sup>∂</sup> applies ∂ to the coefficients; m′(α) ≠ 0 by separability, so ∂α is forced, and the formula defines a derivation on K[x]/(m). Uniqueness gives the commutation with automorphisms." },
      ],
      formula: String.raw`\partial \alpha = -\frac{m_\alpha^{\partial}(\alpha)}{m_\alpha'(\alpha)}`,
      text: "A derivation of a field K extends uniquely to every finite separable extension L of K, and every automorphism of L over K commutes with the extension.",
      concepts: ["differential-field", "gal:separable-extension", "ca:derivation"],
      year: 1948, who: "Kolchin; Ritt" },
    { id: "liouville-elementary-integration", name: "Liouville's theorem on elementary integrals", kind: "theorem", importance: 3, area: "12H", field: [12], msc: ["12H"], msc5: "12H05",
      proofs: [
        { id: "liouville-elementary-integration/rosenlicht-s-algebraic-proof", name: "Rosenlicht's algebraic proof", premises: ["derivation-extension", "ca:pid-is-ufd"], idea: "Induction on the length of the elementary tower K ⊆ K(t<sub>1</sub>) ⊆ …. For a transcendental logarithm or exponential t, write the elements involved as rational functions of t and compare the factorizations into irreducible polynomials in K[t] on both sides; the derivation raises the multiplicity of a non-special irreducible factor in the denominator, which forces the given shape. For an algebraic step one takes traces, using that derivations extend uniquely and commute with the conjugations." },
      ],
      formula: String.raw`\int f = v_0 + \sum_{i} c_i \log v_i,\quad v_i \in K,\ c_i \ \text{constants}`,
      text: "Let K be a differential field of characteristic 0 with algebraically closed field of constants, and f ∈ K. If f has an antiderivative in some elementary extension of K, then f = ∂v<sub>0</sub> + Σ c<sub>i</sub> ∂v<sub>i</sub>/v<sub>i</sub> with v<sub>i</sub> in K and constants c<sub>i</sub>: only logarithms of elements of K may be added.",
      concepts: ["elementary-extension", "differential-field"],
      year: 1835, who: "Liouville; Rosenlicht (1968)" },
    { id: "gaussian-not-elementary", name: "e<sup>−x²</sup> has no elementary antiderivative", kind: "corollary", importance: 2, area: "12H", field: [12, 26], msc: ["12H", "26A"], msc5: "12H05",
      proofs: [
        { id: "gaussian-not-elementary/liouville-s-criterion-for-f-e", name: "Liouville's criterion for f e^g", premises: ["liouville-elementary-integration"], idea: "For f = r e<sup>g</sup> with rational r and g, Liouville's theorem reduces the question to whether the differential equation a′ + g′a = r has a rational solution a. For r = 1, g = −x<sup>2</sup> the equation a′ − 2xa = 1 has none, by comparing degrees and poles." },
      ],
      formula: String.raw`\int e^{-x^2}\,dx,\quad \int \frac{e^x}{x}\,dx,\quad \int \frac{dx}{\log x} \ \ \text{not elementary}`,
      text: "The antiderivatives of e<sup>−x<sup>2</sup></sup>, e<sup>x</sup>/x and 1/log x are not elementary functions; this is why the error function and the logarithmic integral are new functions.",
      concepts: ["elementary-extension", "ana:exponential-function"],
      year: 1835, who: "Liouville" },
    { id: "picard-vessiot-theory", name: "Fundamental theorem of Picard–Vessiot theory", kind: "theorem", importance: 2, foundation: true, area: "12H", field: [12, 34], msc: ["12H", "34M"], msc5: "12H05",
      proofs: [
        { id: "picard-vessiot-theory/quotient-of-the-universal", name: "Quotient of the universal solution algebra by a maximal differential ideal", premises: ["ca:hilbert-nullstellensatz", "ca:existence-of-maximal-ideals"], idea: "Adjoin the entries of a generic fundamental matrix and their inverse determinant and divide by a maximal differential ideal; its fraction field has no new constants, which follows from a Nullstellensatz argument. The Galois group is cut out in GL<sub>n</sub>(C) by polynomial equations, and the correspondence is proved as in Galois theory using the torsor structure; the theory of linear algebraic groups used here is outside these graphs." },
      ],
      formula: String.raw`H \mapsto L^H,\quad \operatorname{Gal}_\partial(L/K) \subseteq \operatorname{GL}_n(C) \ \text{algebraic}`,
      text: "For a linear differential equation over a differential field K of characteristic 0 with algebraically closed constants C, a Picard–Vessiot extension L exists and is unique up to isomorphism; its differential Galois group is a linear algebraic group over C, and closed subgroups correspond bijectively to intermediate differential fields.",
      concepts: ["picard-vessiot-extension", "differential-galois-group"],
      year: 1948, who: "Picard (1883), Vessiot (1892), Kolchin" },
    { id: "kolchin-liouvillian-solvability", name: "Solvability by quadratures (Kolchin)", kind: "theorem", importance: 2, foundation: true, area: "12H", field: [12, 34], msc: ["12H", "34M"], msc5: "12H05",
      proofs: [
        { id: "kolchin-liouvillian-solvability/lie-kolchin-theorem", name: "Lie–Kolchin theorem on solvable algebraic groups", premises: ["picard-vessiot-theory"], idea: "A Liouvillian tower gives successive extensions with additive or multiplicative groups, so the group is solvable up to finite index. Conversely, by the Lie–Kolchin theorem a connected solvable group can be triangularized, and a triangular system is solved by successive integrations and exponentials. The Lie–Kolchin theorem belongs to linear algebraic groups, outside these graphs." },
      ],
      formula: String.raw`L/K \ \text{Liouvillian} \iff \operatorname{Gal}_\partial(L/K)^0 \ \text{solvable}`,
      text: "A linear differential equation is solvable in Liouvillian terms (integrals, exponentials of integrals and algebraic functions) exactly when the identity component of its differential Galois group is solvable; the analogue of Galois' criterion. The Airy equation y″ = xy is not.",
      concepts: ["differential-galois-group", "elementary-extension", "gt:solvable-group"],
      year: 1948, who: "Kolchin" },

    // ------------------------------------------------------------ 12J Valued fields, ordered fields
    { id: "completion-of-valued-field", name: "Existence of the completion of a valued field", kind: "theorem", importance: 2, area: "12J", field: [12], msc: ["12J"], msc5: "12J10",
      proofs: [
        { id: "completion-of-valued-field/cauchy-sequences-modulo-null", name: "Cauchy sequences modulo null sequences", premises: [], idea: "The Cauchy sequences form a ring 𝒞 and the null sequences a maximal ideal 𝒩: a Cauchy sequence not tending to 0 is eventually bounded away from 0, so its inverse is eventually defined and Cauchy. |x| = lim |x<sub>n</sub>| extends the absolute value, and the diagonal argument shows completeness. Uniqueness: a map from a dense subfield to a complete field extends uniquely by continuity.", fromDefinitions: true },
      ],
      formula: String.raw`\hat K = \mathcal C / \mathcal N,\quad K \subseteq \hat K \ \text{dense}`,
      text: "Every field K with an absolute value has a completion: a complete valued field containing K as a dense subfield, unique up to a unique isometric isomorphism over K.",
      concepts: ["complete-valued-field", "absolute-value"],
      year: 1913, who: "Kürschák; Cantor (1872) for ℝ" },
    { id: "ostrowski-complete-archimedean", name: "Ostrowski's theorem on complete archimedean fields", kind: "theorem", importance: 2, area: "12J", field: [12], msc: ["12J"], msc5: "12J10",
      proofs: [
        { id: "ostrowski-complete-archimedean/embedding-and-finding-square", name: "Embedding ℝ and finding square roots", premises: ["completion-of-valued-field", "ana:fundamental-theorem-of-algebra"], idea: "An archimedean absolute value restricts on ℚ to a power of the usual one, so K contains the completion ℝ. Ostrowski's argument shows that every element of K satisfies a quadratic equation over ℝ, by minimizing |x<sup>2</sup> − tx + s| over (t, s) and using the completeness; hence K is a finite extension of ℝ, which is ℝ or ℂ since ℂ is algebraically closed." },
        { id: "ostrowski-complete-archimedean/gelfand-mazur", name: "Gelfand–Mazur", premises: ["ana:cauchy-integral-formula"], idea: "Adjoining i if needed, K becomes a normed field over ℂ; a complex Banach division algebra is ℂ, because the resolvent (x − λ)<sup>−1</sup> would be a bounded entire function of λ, constant by Liouville.", year: 1938, who: "Mazur, Gelfand (1941)" },
      ],
      formula: String.raw`K \ \text{complete, archimedean} \;\Rightarrow\; K \cong \mathbb R \ \text{or}\ \mathbb C`,
      text: "A field complete with respect to an archimedean absolute value is isomorphic to ℝ or to ℂ, with an absolute value equivalent to the usual one. So the only archimedean completions of number fields are ℝ and ℂ.",
      concepts: ["absolute-value", "complete-valued-field", "st:real-number", "st:complex-number"],
      year: 1916, who: "Ostrowski" },
    { id: "artin-whaples-approximation", name: "Approximation theorem (Artin–Whaples)", kind: "theorem", importance: 2, area: "12J", field: [12, 11], msc: ["12J", "11R"], msc5: "12J10",
      proofs: [
        { id: "artin-whaples-approximation/elements-large-at-one-place", name: "Elements large at one place and small at the others", premises: [], idea: "Inequivalence gives, by induction on n, an element z with |z|<sub>1</sub> > 1 and |z|<sub>i</sub> < 1 for i ≥ 2. Then z<sup>r</sup>/(1 + z<sup>r</sup>) tends to 1 in |·|<sub>1</sub> and to 0 in the others, and Σ a<sub>i</sub>z<sub>i</sub><sup>r</sup>/(1 + z<sub>i</sub><sup>r</sup>) with such elements for each i approximates all a<sub>i</sub>.", fromDefinitions: true },
      ],
      formula: String.raw`|x - a_i|_i < \varepsilon \quad (i = 1, \dots, n)`,
      text: "Let |·|<sub>1</sub>, …, |·|<sub>n</sub> be pairwise inequivalent non-trivial absolute values on a field K. For any a<sub>1</sub>, …, a<sub>n</sub> in K and ε > 0 there is x in K with |x − a<sub>i</sub>|<sub>i</sub> < ε for all i: the diagonal image of K is dense in the product of the completions. In number theory it is called the weak approximation theorem.",
      concepts: ["absolute-value", "complete-valued-field"],
      year: 1945, who: "Artin, Whaples" },
    { id: "chevalley-valuation-extension", name: "Chevalley's extension theorem", kind: "theorem", importance: 2, area: "12J", field: [12, 13], msc: ["12J", "13A"], msc5: "12J20",
      proofs: [
        { id: "chevalley-valuation-extension/maximal-dominating-local-rings", name: "Maximal dominating local rings are valuation rings", premises: ["st:zorn-lemma", "ca:nakayama-lemma"], methods: ["st:zorn-argument"], idea: "Zorn's lemma gives a local subring of L maximal among those dominating the given valuation ring. For x in L with x not in it, either the ring with x adjoined or with 1/x adjoined still has a proper extension of the maximal ideal, by a Nakayama-type argument on the relation of x and 1/x; maximality then forces x or 1/x into the ring, which is therefore a valuation ring." },
      ],
      formula: String.raw`v|_K = w \ \text{extends to}\ v \ \text{on}\ L`,
      text: "Every valuation of a field K extends to a valuation of any extension field L; more generally every local subring of L is dominated by a valuation ring of L.",
      concepts: ["krull-valuation", "ca:valuation-ring", "ca:local-ring"],
      year: 1954, who: "Chevalley; Krull (1932)" },
    { id: "krasner-lemma", name: "Krasner's lemma", kind: "lemma", importance: 2, area: "12J", field: [12, 11], msc: ["12J", "11S"], msc5: "12J25",
      proofs: [
        { id: "krasner-lemma/conjugates-of-alpha", name: "Conjugates of α are farther than β", premises: ["ant:extension-of-absolute-values", "gal:galois-characterizations"], idea: "Otherwise some automorphism σ of the Galois closure over K(β) moves α to a conjugate α′ ≠ α. By uniqueness of the extension of the absolute value, |σ(x)| = |x|, so |β − α′| = |σ(β − α)| = |β − α|, and |α − α′| ≤ max(|α − β|, |β − α′|) = |β − α|, a contradiction." },
      ],
      formula: String.raw`|\beta - \alpha| < |\alpha - \alpha'| \ \text{for}\ \alpha' \ne \alpha \;\Rightarrow\; K(\alpha) \subseteq K(\beta)`,
      text: "Let K be complete with respect to a non-archimedean absolute value and α separable algebraic over K. If β is closer to α than all other conjugates of α are, then K(α) ⊆ K(β). Hence polynomials close enough to a separable irreducible one define the same extension.",
      concepts: ["absolute-value", "complete-valued-field", "gal:separable-extension"],
      year: 1946, who: "Krasner; Ostrowski (1917)" },
    { id: "newton-polygon-theorem", name: "Newton polygon theorem", kind: "theorem", importance: 2, area: "12J", field: [12, 11], msc: ["12J", "11S"], msc5: "12J25",
      proofs: [
        { id: "newton-polygon-theorem/valuations-of-the-elementary", name: "Valuations of the elementary symmetric functions", premises: ["ant:extension-of-absolute-values", "gal:splitting-field-existence"], idea: "Extend v uniquely to the splitting field and order the roots by valuation. The coefficients are, up to sign, elementary symmetric functions of the roots, and the valuation of each is at least the minimum over its terms, with equality at the vertices; this gives exactly the lower convex hull. The factor whose roots have valuation λ has coefficients fixed by the Galois group, hence in K." },
      ],
      formula: String.raw`\text{slope } -\lambda \ \text{of length}\ \ell \;\Rightarrow\; \#\{ i : v(\alpha_i) = \lambda \} = \ell`,
      text: "Over a field complete for a valuation v, if the Newton polygon of f has a segment of slope −λ and horizontal length ℓ, then f has exactly ℓ roots of valuation λ in a splitting field, and f factors over K accordingly, one factor for each segment.",
      concepts: ["newton-polygon", "krull-valuation", "root-of-polynomial"],
      year: 1910, who: "Dumas (1906); Hensel; Newton (1676)" },

    // ------------------------------------------------------------ 12L Connections with logic
    { id: "ax-kochen", name: "Ax–Kochen theorem", kind: "theorem", importance: 3, foundation: true, area: "12L", field: [12, 11, 3], msc: ["12L", "11S", "03C"], msc5: "12L12",
      proofs: [
        { id: "ax-kochen/transfer-between-p-and-p-t", name: "Transfer between ℚ<sub>p</sub> and 𝔽<sub>p</sub>((t))", premises: ["tsen-lang-theorem", "ca:hensel-lemma", "mt:los-theorem"], methods: ["mt:ultraproduct-method"], idea: "Henselian valued fields of residue characteristic 0 with the same residue field and value group are elementarily equivalent (Ax–Kochen–Ershov). A non-principal ultraproduct of the ℚ<sub>p</sub> is thus elementarily equivalent to the ultraproduct of the 𝔽<sub>p</sub>((t)), which are C<sub>2</sub> by Lang's extension of Tsen's theorem; by Łoś's theorem the statement holds for almost all p. The model theory of valued fields used here is outside these graphs." },
      ],
      formula: String.raw`d \ \text{fixed},\ n > d^2,\ p \gg 0 \;\Rightarrow\; f(x_1, \dots, x_n) = 0 \ \text{has a non-zero solution in}\ \mathbb Q_p`,
      text: "For every degree d there is a bound p<sub>0</sub>(d) such that for all primes p > p<sub>0</sub>(d) every homogeneous form of degree d in more than d<sup>2</sup> variables over ℚ<sub>p</sub> has a non-trivial zero. Artin had conjectured this for all p; Terjanian (1966) gave a counterexample for p = 2.",
      concepts: ["c1-field", "ant:p-adic-numbers", "krull-valuation"],
      year: 1965, who: "Ax, Kochen; Ershov" },
    { id: "fpt-decidability", name: "Decidability of 𝔽<sub>p</sub>((t))", kind: "conjecture", importance: 2, area: "12L", field: [12, 3], msc: ["12L", "03C"], msc5: "12L12",
      proofs: [],
      formula: String.raw`\operatorname{Th}\big(\mathbb F_p((t))\big) \ \text{decidable}`,
      text: "The first-order theory of the field of formal Laurent series over 𝔽<sub>p</sub> is decidable and has a natural axiomatization, as Ax, Kochen and Ershov showed for ℚ<sub>p</sub>. Open; the main obstacle is the behaviour of Henselian fields in positive characteristic and the lack of resolution of singularities there.",
      concepts: ["krull-valuation", "lo:decidable-theory", "finite-field"],
      who: "Ax, Kochen; Kuhlmann" },
    // ------------------------------------------------------------ added 6 November 2026 (B119)
    { id: "newton-identities", name: "Newton's identities", kind: "theorem", importance: 2, area: "12E", field: [12, 5], msc: ["12E", "05E"], msc5: "12E05",
      proofs: [
        { id: "newton-identities/logarithmic-derivative", name: "Logarithmic derivative of the generating polynomial", premises: [], methods: ["co:generating-functions"], idea: "Write E(t) = Π (1 + x<sub>i</sub>t) = Σ e<sub>k</sub>t<sup>k</sup>. Then t E′(t)/E(t) = Σ<sub>i</sub> x<sub>i</sub>t/(1 + x<sub>i</sub>t) = Σ<sub>k≥1</sub> (−1)<sup>k−1</sup> p<sub>k</sub> t<sup>k</sup> as formal power series; multiplying by E(t) and comparing coefficients of t<sup>k</sup> gives the identities, over any commutative ring.", fromDefinitions: true },
      ],
      formula: String.raw`k\,e_k = \sum_{i=1}^{k} (-1)^{i-1} e_{k-i}\, p_i`,
      text: "For n variables and every k ≥ 1, the elementary symmetric polynomials e<sub>k</sub> and the power sums p<sub>k</sub> satisfy k e<sub>k</sub> = Σ<sub>i=1</sub><sup>k</sup> (−1)<sup>i−1</sup> e<sub>k−i</sub> p<sub>i</sub> (with e<sub>k</sub> = 0 for k > n). In characteristic 0 the power sums p<sub>1</sub>, …, p<sub>n</sub> therefore determine the e<sub>k</sub> and hence the polynomial with roots x<sub>1</sub>, …, x<sub>n</sub>.",
      concepts: ["elementary-symmetric-polynomial", "power-sum-polynomial"],
      year: 1666, who: "Girard (1629), Newton" },
    { id: "budan-fourier", name: "Budan–Fourier theorem", kind: "theorem", importance: 2, area: "12D", field: [12, 26], msc: ["12D", "26C"], msc5: "12D10",
      proofs: [
        { id: "budan-fourier/sign-changes-of-the-derivatives", name: "Sign changes of the derivatives", premises: ["ana:taylor-theorem"], methods: ["ana:taylor-approximation"], idea: "Let V(x) be the number of sign changes in f(x), f′(x), …, f<sup>(n)</sup>(x). V can only change where some derivative vanishes. Taylor's theorem at such a point c shows that passing a root of f<sup>(k)</sup> of multiplicity m with f<sup>(k−1)</sup>(c) ≠ 0 lowers V by m, or by m plus an even number when the neighbouring derivatives also vanish; for k = 0 this counts the root of f with its multiplicity." },
      ],
      formula: String.raw`\#\{ x \in (a, b] : f(x) = 0 \} \le V(a) - V(b),\quad \equiv \pmod 2`,
      text: "For a real polynomial f of degree n and a < b with f(a)f(b) ≠ 0, let V(x) be the number of sign changes in the sequence f(x), f′(x), …, f<sup>(n)</sup>(x). The number of roots of f in (a, b], counted with multiplicity, is at most V(a) − V(b) and differs from it by an even number. For (0, ∞) this is Descartes' rule of signs.",
      concepts: ["root-of-polynomial", "polynomial-degree", "st:real-number"],
      year: 1820, who: "Budan (1807), Fourier (1820)" },
    { id: "hilbert-nonnegative-forms", name: "Hilbert's theorem on nonnegative forms", kind: "theorem", importance: 2, foundation: true, area: "12D", field: [12, 14], msc: ["12D", "14P"], msc5: "12D15",
      proofs: [
        { id: "hilbert-nonnegative-forms/plane-cubics", name: "Quadratic forms, binary forms and plane cubics", premises: [], idea: "For quadratic forms diagonalize; binary forms factor over ℝ into real linear and positive definite quadratic factors. Ternary quartics need an argument of Hilbert on the topology of plane quartics. For the remaining cases Hilbert used the Cayley–Bacharach theorem for plane cubics to construct a nonnegative form that is not a sum of squares; the first explicit example is Motzkin's x<sup>4</sup>y<sup>2</sup> + x<sup>2</sup>y<sup>4</sup> − 3x<sup>2</sup>y<sup>2</sup>z<sup>2</sup> + z<sup>6</sup> (1967). The geometry of plane curves lies outside these graphs.", foundation: true },
      ],
      formula: String.raw`P_{n,2d} = \Sigma_{n,2d} \iff n = 2 \ \text{or}\ 2d = 2 \ \text{or}\ (n, 2d) = (3, 4)`,
      text: "Every nonnegative real form (homogeneous polynomial) of degree 2d in n variables is a sum of squares of real forms exactly in three cases: binary forms (n = 2), quadratic forms (2d = 2) and ternary quartics (n = 3, 2d = 4). In all other cases there are nonnegative forms that are not sums of squares of polynomials, which led Hilbert to his 17th problem.",
      concepts: ["nonnegative-polynomial", "sum-of-squares", "ca:polynomial-ring"],
      year: 1888, who: "Hilbert" },
    { id: "archimedean-field-embedding", name: "Archimedean ordered fields are subfields of ℝ", kind: "theorem", importance: 2, area: "12J", field: [12], msc: ["12J"], msc5: "12J15",
      proofs: [
        { id: "archimedean-field-embedding/hoelder-on-the-additive-group", name: "Hölder's theorem on the additive group", premises: ["ga:holder-theorem"], idea: "The additive group of an archimedean ordered field is an archimedean ordered group, so by Hölder's theorem it embeds order-preservingly into (ℝ, +); normalizing the image of 1 to 1, the embedding sends a to the supremum of the rationals m/n with m ≤ n a. Comparing these cuts shows that the map is also multiplicative, and it is unique." },
      ],
      formula: String.raw`K \text{ archimedean} \;\Rightarrow\; K \hookrightarrow \mathbb R \text{ (unique order embedding)}`,
      text: "Every archimedean ordered field is isomorphic, as an ordered field, to a subfield of the real numbers, and the order-preserving embedding is unique. In particular ℝ is, up to unique isomorphism, the only complete archimedean ordered field.",
      concepts: ["archimedean-ordered-field", "ordered-field", "st:real-number"],
      year: 1901, who: "Hölder, Hilbert" },
    { id: "newton-puiseux", name: "Newton–Puiseux theorem", kind: "theorem", importance: 3, area: "12J", field: [12, 14], msc: ["12J", "14H"], msc5: "12J25",
      proofs: [
        { id: "newton-puiseux/newton-polygon-and-hensel", name: "Newton polygon and Hensel's lemma", premises: ["newton-polygon-theorem", "ca:hensel-lemma"], methods: ["ant:hensel-lifting"], idea: "For F(t, y) over K((t)) the slopes of the Newton polygon give the leading exponents of the roots y; substituting y = t<sup>q</sup>(c + y<sub>1</sub>), with c a root of the polynomial of the edge, lowers the problem, and after finitely many steps a simple root of the edge polynomial appears, which Hensel's lemma lifts to a root in some K((t<sup>1/n</sup>)). The denominators stay bounded because the degree in y does not increase." },
      ],
      formula: String.raw`\overline{K((t))} = \bigcup_{n \ge 1} K((t^{1/n})) \quad (K \text{ alg. closed}, \operatorname{char} K = 0)`,
      text: "For an algebraically closed field K of characteristic 0, the field of Puiseux series over K is algebraically closed and is the algebraic closure of the field of formal Laurent series K((t)). Hence every polynomial equation F(t, y) = 0 has its solutions y as Puiseux series in t, which Newton computed with his polygon.",
      concepts: ["puiseux-series", "gal:algebraically-closed-field", "newton-polygon"],
      year: 1850, who: "Newton (1676), Puiseux (1850)" },
    { id: "hasse-davenport", name: "Hasse–Davenport relation", kind: "theorem", importance: 2, area: "11T", field: [11], msc: ["11T"], msc5: "11T24",
      proofs: [
        { id: "hasse-davenport/l-functions-of-characters", name: "L-functions of the characters (Weil)", premises: ["character-sum-orthogonality", "galois-group-of-finite-field"], methods: ["character-sums-finite-fields"], idea: "Attach to χ and ψ the series L(T) = Σ over monic polynomials g of χψ(g) T<sup>deg g</sup>. By orthogonality the sums over polynomials of degree ≥ 2 vanish, so L(T) = 1 + g(χ, ψ) T. Expanding the Euler product over the monic irreducibles and grouping the Frobenius orbits of 𝔽<sub>q<sup>m</sup></sub> gives L for the lifted characters as Π<sub>ζ<sup>m</sup> = 1</sub> L(ζT), which yields the relation." },
      ],
      formula: String.raw`-g(\chi \circ N, \psi \circ \operatorname{Tr}) = \bigl(-g(\chi, \psi)\bigr)^{m}`,
      text: "For a multiplicative character χ and a non-trivial additive character ψ of 𝔽<sub>q</sub>, and their lifts to 𝔽<sub>q<sup>m</sup></sub> by the norm and the trace, the Gauss sum of the lifted characters equals (−1)<sup>m−1</sup> times the m-th power of the Gauss sum g(χ, ψ) over 𝔽<sub>q</sub>.",
      concepts: ["finite-field-gauss-sum", "multiplicative-character", "additive-character", "gal:field-trace", "gal:field-norm"],
      year: 1935, who: "Hasse, Davenport" },
    { id: "weil-diagonal-equations", name: "Weil's formula for diagonal equations", kind: "theorem", importance: 2, area: "11T", field: [11, 14], msc: ["11T", "11G"], msc5: "11T24",
      proofs: [
        { id: "weil-diagonal-equations/counting-with-characters", name: "Counting with multiplicative characters", premises: ["jacobi-sum-gauss-sum", "multiplicative-group-cyclic", "gauss-sum-absolute-value"], methods: ["character-sums-finite-fields"], idea: "Since 𝔽<sub>q</sub><sup>×</sup> is cyclic, the number of solutions of x<sup>n</sup> = u is Σ<sub>χ<sup>n</sup> = 1</sub> χ(u). Substituting u<sub>i</sub> = a<sub>i</sub>x<sub>i</sub><sup>n<sub>i</sub></sup> and summing over u<sub>1</sub> + … + u<sub>r</sub> = b gives a sum of products of characters, that is of Jacobi sums, which are quotients of Gauss sums of absolute value √q." },
      ],
      formula: String.raw`N = q^{r-1} + \sum_{\chi_1, \dots, \chi_r} \chi_1(a_1^{-1}) \cdots \chi_r(a_r^{-1})\, J_0(\chi_1, \dots, \chi_r)`,
      text: "The number N of solutions in 𝔽<sub>q</sub><sup>r</sup> of a diagonal equation a<sub>1</sub>x<sub>1</sub><sup>n<sub>1</sub></sup> + … + a<sub>r</sub>x<sub>r</sub><sup>n<sub>r</sub></sup> = 0 is q<sup>r−1</sup> plus a sum of Jacobi sums over the non-trivial characters χ<sub>i</sub> with χ<sub>i</sub><sup>n<sub>i</sub></sup> = 1 and χ<sub>1</sub>⋯χ<sub>r</sub> = 1; each term has absolute value q<sup>(r−2)/2</sup>(q − 1). With the Hasse–Davenport relation this computed the zeta functions of Fermat hypersurfaces and led Weil to his conjectures.",
      concepts: ["jacobi-sum", "multiplicative-character", "finite-field"],
      year: 1949, who: "Weil" },
    { id: "ax-katz", name: "Ax–Katz theorem", kind: "theorem", importance: 2, area: "11T", field: [11, 12], msc: ["11T", "12E"], msc5: "11T06",
      proofs: [
        { id: "ax-katz/gauss-sums-and-stickelberger-s-congruence", name: "Gauss sums and Stickelberger's congruence (Ax)", premises: ["character-sum-orthogonality"], methods: ["character-sums-finite-fields"], idea: "By orthogonality of the additive characters, q<sup>r</sup>N = Σ<sub>y ∈ 𝔽<sub>q</sub><sup>r</sup></sub> Σ<sub>x</sub> ψ(Σ y<sub>i</sub>f<sub>i</sub>(x)). Expanding ψ through the Teichmüller character turns each term into products of Gauss sums, and Stickelberger's congruence for the p-adic valuation of Gauss sums (outside these graphs) bounds the divisibility by q. Katz extended Ax's case r = 1 by a reduction to it." },
      ],
      formula: String.raw`\#\{ x \in \mathbb F_q^n : f_1(x) = \dots = f_r(x) = 0 \} \equiv 0 \pmod{q^{\mu}},\quad \mu = \Bigl\lceil \tfrac{n - \sum_i \deg f_i}{\max_i \deg f_i} \Bigr\rceil`,
      text: "If polynomials f<sub>1</sub>, …, f<sub>r</sub> in n variables over 𝔽<sub>q</sub> have degrees d<sub>i</sub> with Σ d<sub>i</sub> < n, the number of their common zeros in 𝔽<sub>q</sub><sup>n</sup> is divisible by q<sup>μ</sup> with μ the least integer at least (n − Σ d<sub>i</sub>)/max d<sub>i</sub>; the exponent is best possible. This sharpens the Chevalley–Warning theorem.",
      concepts: ["finite-field", "additive-character", "finite-field-gauss-sum", "ca:polynomial-ring"],
      year: 1971, who: "Ax (1964), Katz (1971)" },
    { id: "berlekamp-factorization", name: "Berlekamp's factorization theorem", kind: "theorem", importance: 2, area: "11T", field: [11, 12], msc: ["11T", "11Y"], msc5: "11T06",
      proofs: [
        { id: "berlekamp-factorization/frobenius-fixed-algebra", name: "The Frobenius-fixed subalgebra", premises: ["frobenius-endomorphism-homomorphism", "ca:chinese-remainder-theorem-rings", "la:rank-nullity"], methods: ["frobenius-argument"], idea: "For squarefree f = f<sub>1</sub>⋯f<sub>k</sub> the Chinese remainder theorem gives 𝔽<sub>q</sub>[x]/(f) ≅ Π 𝔽<sub>q</sub>[x]/(f<sub>i</sub>); since the q-th power map is a ring homomorphism, its fixed elements are the tuples of constants, a subalgebra of dimension k. It is the kernel of the 𝔽<sub>q</sub>-linear map g ↦ g<sup>q</sup> − g, computed by linear algebra; for a non-constant g in it, the gcds of f with g − c for c ∈ 𝔽<sub>q</sub> split f." },
      ],
      formula: String.raw`\dim_{\mathbb F_q} \{ g \bmod f : g^q \equiv g \} = k,\quad f = \prod_{c \in \mathbb F_q} \gcd(f, g - c)`,
      text: "For a squarefree polynomial f over 𝔽<sub>q</sub> with k irreducible factors, the residues g modulo f with g<sup>q</sup> ≡ g (mod f) form an 𝔽<sub>q</sub>-subalgebra of dimension k (the Berlekamp algebra), and for every such g, f is the product of the gcds of f and g − c over c ∈ 𝔽<sub>q</sub>. This gives a deterministic factorization algorithm, polynomial in deg f and q.",
      concepts: ["finite-field", "irreducible-polynomial", "frobenius-endomorphism"],
      year: 1967, who: "Berlekamp" },
    { id: "ax-finite-fields", name: "Ax's theorem on the elementary theory of finite fields", kind: "theorem", importance: 2, area: "12L", field: [12, 3], msc: ["12L", "03C"], msc5: "12L12",
      proofs: [
        { id: "ax-finite-fields/weil-bound-and-ultraproducts", name: "Weil's bound and ultraproducts", premises: ["ag:hasse-weil-bound", "galois-group-of-finite-field"], methods: ["mt:ultraproduct-method"], idea: "By Weil's bound an absolutely irreducible curve over 𝔽<sub>q</sub> has q + O(√q) points, so every absolutely irreducible variety over a non-principal ultraproduct of finite fields has a rational point; the absolute Galois group of the ultraproduct is still ℤ̂ with one extension of each degree. Hence infinite ultraproducts of finite fields are pseudo-finite, and conversely; a sentence holds in almost all 𝔽<sub>p</sub> exactly when it holds in all pseudo-finite fields of characteristic 0 with the right absolute numbers, which gives decidability." },
      ],
      formula: String.raw`\mathrm{Th}\bigl(\{\mathbb F_q\}\bigr) \text{ decidable},\quad \prod_{\mathcal U} \mathbb F_{q_i} \text{ pseudo-finite}`,
      text: "The infinite models of the theory of all finite fields are exactly the pseudo-finite fields (perfect, with one extension of each degree, and every absolutely irreducible variety has a rational point), and this theory is decidable: there is an algorithm deciding whether a first-order sentence in the language of rings holds in all, or in almost all, finite fields.",
      concepts: ["pseudo-finite-field", "finite-field", "mt:ultraproduct"],
      year: 1968, who: "Ax" },
  ],
};
