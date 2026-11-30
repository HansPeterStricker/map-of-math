// 4 November 2026: all nodes with first class 12F moved to ../../galois-theory/ ("gal:"); the folder now covers 12 without 12F, and 11T.
// Data of the concept graph (concepts.html): concepts (definitions) of field theory and polynomials, MSC 2020 12
// (12D real and complex fields, 12E general field theory, 12F field extensions and Galois theory, 12G homological
// methods, 12H differential algebra, 12J topological fields and valuations, 12L connections with logic) and 11T
// (finite fields and their number-theoretic aspects). In English. Built on 3 November 2026.
//
// Moved here by rule 1 of ../../CLAUDE.md, with their ids: `field` and `algebraic-closure` from
// ../../commutative-algebra/data/concepts.js; `finite-field`, `irreducible-polynomial`, `field-extension`,
// `field-norm`, `field-trace`, `galois-extension`, `abelian-extension`, `radical-extension`, `absolute-galois-group`
// and `absolute-value` from ../../arithmetic-geometry/data/concept-graph.js.
//
// Same model as ../../elementary-number-theory/data/concepts.js (see its header comment). `subarea` is the
// three-character MSC class; classes with few concepts share the sector "Smaller classes". Every concept that a
// definition (name, formula, defining prose) uses explicitly is in `uses`. Polynomials are in one variable over a
// field unless said otherwise.
//
// Division of work with the neighbouring folders: rings, ideals, polynomial rings, integral extensions, valuation
// rings and Hensel's lemma belong to commutative algebra ("ca:"); number fields, cyclotomic fields over ℚ, local
// fields, p-adic numbers, Galois cohomology and the Brauer group to algebraic number theory ("ant:"); constructible
// numbers to geometry ("geo:"); symmetric polynomials as a basis of symmetric functions to combinatorics ("co:").
// References: set theory "st:", elementary number theory "ent:", group theory "gt:", commutative algebra "ca:",
// category theory "ct:", topology "top:", analysis "ana:", algebraic geometry "ag:", algebraic number theory "ant:",
// combinatorics "co:", geometry "geo:", and the planned folder logic "lo:".
// Prefix for references from other folders: "ft:<id>".
// Sources: Lang, Algebra (3rd ed. 2002); Jacobson, Basic Algebra I and II (1985, 1989); Bosch, Algebra (8th ed. 2013);
// Milne, Fields and Galois Theory (2022); Lidl and Niederreiter, Finite Fields (2nd ed. 1997); Serre, Topics in
// Galois Theory (1992); Prestel and Delzell, Positive Polynomials (2001); van der Put and Singer, Galois Theory of
// Linear Differential Equations (2003); Engler and Prestel, Valued Fields (2005); Fried and Jarden, Field Arithmetic
// (3rd ed. 2008). Not checked by a specialist.
// Checked by ../../tests/check-concepts.js.

window.FT_CONCEPTS = {
  title: "Concepts of field theory",

  subareas: {
    basic: "Defined elsewhere, no home folder yet",
    "12D": "12D Real and complex fields",
    "12E": "12E General field theory, polynomials",
    "12G": "12G Homological methods (field theory)",
    "12H": "12H Differential and difference algebra",
    "12J": "12J Topological fields, valuations, ordered fields",
    "12L": "12L Connections with logic",
    "11T": "11T Finite fields and commutative rings (number-theoretic aspects)",
  },

  kinds: {
    objekt: "Class of objects",
    konstruktion: "Construction",
    eigenschaft: "Property",
    morphismus: "Map",
    invariante: "Invariant",
  },

  concepts: [
    // ------------------------------------------------------------ 12E General field theory, polynomials
    { id: "field", name: "Field", kind: "objekt", year: 1893, people: ["heinrich-martin-weber"], yearNote: "Abstract axiomatic definition by H. Weber, Die allgemeinen Grundlagen der Galois'schen Gleichungstheorie (Mathematische Annalen 43, 1893). Fields of numbers (subfields of the complex numbers) as 'Körper' in Dedekind's Supplement X to Dirichlet's Vorlesungen über Zahlentheorie (1871); systematic theory in Steinitz (1910).", importance: 4, complexity: 3, subarea: "12E", field: [12, 13], msc: ["12E", "13A"], msc5: "12E99", uses: ["ca:unit"], isA: ["ca:commutative-ring"],
      formula: String.raw`a \ne 0 \Rightarrow a \in R^\times`,
      text: "A field is a commutative ring with 1 ≠ 0 in which every non-zero element is a unit. Examples are ℚ, ℝ, ℂ and 𝔽<sub>p</sub>.", short: "A field is a commutative ring with 1 ≠ 0 in which every non-zero element is a unit." },
    { id: "subfield", name: "Subfield", kind: "eigenschaft", year: "1871/1910", tags: { "wiki-glossaries": true }, yearNote: "Dedekind's fields of 1871 are subfields of the complex numbers; for abstract fields with Weber (1893) and Steinitz, Algebraische Theorie der Körper (1910).", importance: 2, complexity: 3, subarea: "12E", field: [12], msc: ["12E"], msc5: "12E99", uses: ["field", "st:subset"],
      formula: String.raw`K \subseteq L,\quad 0, 1 \in K,\quad a - b,\ ab,\ a^{-1} \in K`,
      text: "A subset K of a field L that contains 0 and 1 and is closed under subtraction, multiplication and inverses of non-zero elements; with the operations of L it is a field itself." },
    { id: "field-homomorphism", name: "Field homomorphism", aliases: ["Field embedding"], kind: "morphismus", year: "1871/1910", tags: { "wiki-glossaries": true }, yearNote: "Dedekind's 'Permutationen' of fields (1871, 1894) and isomorphisms of abstract fields in Weber (1893) and Steinitz (1910).", importance: 2, complexity: 3, subarea: "12E", field: [12], msc: ["12E"], msc5: "12E99", uses: ["field", "ca:ring-homomorphism"], isA: ["ca:ring-homomorphism"],
      formula: String.raw`\sigma : K \to L,\quad \sigma(a + b) = \sigma(a) + \sigma(b),\quad \sigma(ab) = \sigma(a)\sigma(b),\quad \sigma(1) = 1`,
      text: "A ring homomorphism between fields. It is always injective, so it identifies K with a subfield of L; therefore it is also called an embedding. A bijective one is an isomorphism, from a field to itself an automorphism." },
    { id: "prime-field", name: "Prime field", kind: "konstruktion", year: 1910, people: ["ernst-steinitz"], tags: { "wiki-glossaries": true }, yearNote: "Steinitz, Algebraische Theorie der Körper (Crelle 137, 1910), with the characteristic of a field.", importance: 2, complexity: 3, subarea: "12E", field: [12], msc: ["12E"], msc5: "12E99", uses: ["field", "subfield", "st:intersection", "ca:characteristic"],
      formula: String.raw`\bigcap_{K' \subseteq K} K' \;\cong\; \mathbb Q \ \text{or}\ \mathbb F_p`,
      text: "The smallest subfield of a field K, the intersection of all its subfields. It is isomorphic to ℚ if K has characteristic 0 and to 𝔽<sub>p</sub> = ℤ/pℤ if K has characteristic p." },
    { id: "polynomial-degree", name: "Degree of a polynomial", kind: "invariante", year: "1500/1700", yearNote: "Equations classified by their highest power in Cardano (1545), Viète and Descartes, La Géométrie (1637). Earliest source not determined.", importance: 4, complexity: 1, subarea: "12E", field: [12, 13], msc: ["12E", "13B"], msc5: "12E05", uses: ["ca:polynomial-ring", "ent:natural-number"],
      formula: String.raw`\deg\Big(\sum_{i=0}^n a_i x^i\Big) = n,\quad a_n \ne 0`,
      text: "The degree of a non-zero polynomial is the largest exponent n with non-zero coefficient a<sub>n</sub>; this coefficient is the leading coefficient. The polynomial is monic if a<sub>n</sub> = 1. The zero polynomial has degree −∞. Over a field deg(fg) = deg f + deg g.", short: "The degree of a non-zero polynomial is the largest exponent n whose coefficient a<sub>n</sub> is non-zero; the zero polynomial has degree −∞." },
    { id: "root-of-polynomial", name: "Root of a polynomial", kind: "eigenschaft", year: "813/850", yearNote: "The root ('jidhr', Latin radix) of an equation in al-Khwarizmi's Algebra (about 820); for polynomials of any degree in Descartes, La Géométrie (1637).", importance: 3, complexity: 2, subarea: "12E", field: [12], msc: ["12E"], msc5: "12E05", uses: ["ca:polynomial-ring", "field"],
      formula: String.raw`f(\alpha) = 0`,
      text: "A root of a polynomial f in a field L containing the coefficients of f is an element α of L such that substituting α for x in f gives 0. The element α is a root exactly when the linear polynomial x − α divides f in L[x].", short: "A root of a polynomial f in a field L containing its coefficients is an element α of L with f(α) = 0." },
    { id: "formal-derivative", name: "Formal derivative", kind: "konstruktion", year: "1657/1910", yearNote: "Hudde's rule for multiple roots (1657, printed 1659) multiplies the coefficients by an arithmetic progression; formal derivative over arbitrary fields with Steinitz (1910). Earliest source not determined.", importance: 1, complexity: 2, subarea: "12E", field: [12], msc: ["12E"], msc5: "12E05", uses: ["ca:polynomial-ring"],
      formula: String.raw`\Big(\sum_i a_i x^i\Big)' = \sum_{i \ge 1} i\, a_i x^{i-1}`,
      text: "The polynomial obtained by differentiating term by term, without limits. It is additive and satisfies the product rule (fg)′ = f′g + fg′. In characteristic p the derivative of x<sup>p</sup> is 0." },
    { id: "multiple-root", name: "Multiple root", kind: "eigenschaft", year: "1600/1659", yearNote: "Equal roots of an equation in the seventeenth century; Hudde's test for multiple roots (1657, printed in van Schooten's Geometria 1659).", importance: 2, complexity: 2, subarea: "12E", field: [12], msc: ["12E"], msc5: "12E05", uses: ["root-of-polynomial", "ca:polynomial-ring"],
      formula: String.raw`(x - \alpha)^2 \mid f`,
      text: "A root α of f whose square (x − α)<sup>2</sup> divides f; its multiplicity is the largest m with (x − α)<sup>m</sup> dividing f. A root is multiple exactly when it is also a root of the formal derivative f′." },
    { id: "irreducible-polynomial", name: "Irreducible polynomial", aliases: ["Prime polynomial"], kind: "eigenschaft", year: "1700/1801", yearNote: "Gauss proves the irreducibility of the cyclotomic polynomial for a prime in the Disquisitiones Arithmeticae (1801, art. 341); irreducible equations are central for Abel (1829) and Galois. Earliest source not determined.", importance: 3, complexity: 2, subarea: "12E", field: [12], msc: ["12E"], msc5: "12E05", uses: ["ca:polynomial-ring", "ca:irreducible-element", "field", "polynomial-degree"], isA: ["ca:irreducible-element"],
      formula: String.raw`f = gh \Rightarrow \deg g = 0 \ \text{or}\ \deg h = 0`,
      text: "A polynomial f over a field K is irreducible if it is non-constant and is not a product of two polynomials in K[x] of smaller degree. Equivalently, f is an irreducible element of the polynomial ring K[x].", short: "A polynomial over a field K is irreducible if it is non-constant and not a product of two polynomials in K[x] of smaller degree." },
    { id: "polynomial-content", name: "Content and primitive polynomial", kind: "invariante", year: "1801/1900", yearNote: "Gauss's lemma on products of polynomials with integer coefficients in the Disquisitiones Arithmeticae (1801, art. 42); content of a polynomial in Kronecker's arithmetic of forms (1882). Earliest source of the name not determined.", importance: 2, complexity: 3, subarea: "12E", field: [12, 13], msc: ["12E", "13F"], msc5: "12E05", uses: ["ca:polynomial-ring", "ca:ufd", "ent:gcd"],
      formula: String.raw`c(f) = \gcd(a_0, \dots, a_n)`,
      text: "For a polynomial f with coefficients in a factorial ring R (such as ℤ), the greatest common divisor of its coefficients, defined up to a unit; f is primitive if its content is 1. Every non-zero f is c(f) times a primitive polynomial." },
    { id: "elementary-symmetric-polynomial", name: "Elementary symmetric polynomial", aliases: ["Elementary symmetric function"], kind: "konstruktion", year: "1590/1629", yearNote: "Relations between coefficients and roots in Viète and explicitly for all roots in Girard, Invention nouvelle en l'algèbre (1629).", importance: 3, complexity: 2, subarea: "12E", field: [12, 5], msc: ["12E", "05E"], msc5: "12E05", uses: ["ca:polynomial-ring", "co:symmetric-polynomial"], isA: ["co:symmetric-polynomial"],
      formula: String.raw`\prod_{i=1}^n (t - x_i) = t^n - s_1 t^{n-1} + s_2 t^{n-2} - \dots + (-1)^n s_n`,
      text: "The k-th elementary symmetric polynomial s<sub>k</sub> in x<sub>1</sub>, …, x<sub>n</sub> (1 ≤ k ≤ n) is the symmetric polynomial that is the sum of all products of k distinct variables. Up to sign, s<sub>k</sub> is a coefficient of the polynomial with roots x<sub>1</sub>, …, x<sub>n</sub> (Vieta's formulas).", short: "The k-th elementary symmetric polynomial s<sub>k</sub> in x<sub>1</sub>, …, x<sub>n</sub> is the sum of all products of k distinct variables among them." },
    { id: "polynomial-discriminant", name: "Discriminant of a polynomial", kind: "invariante", year: "1770/1851", yearNote: "Name 'discriminant' by Sylvester (1851); products of squared differences of roots earlier with Lagrange, Vandermonde and Cauchy. Earliest source not determined.", importance: 3, complexity: 2, subarea: "12E", field: [12], msc: ["12E"], msc5: "12E05", uses: ["root-of-polynomial", "elementary-symmetric-polynomial", "gal:splitting-field"],
      formula: String.raw`\operatorname{disc}(f) = \prod_{i < j} (\alpha_i - \alpha_j)^2`,
      text: "The discriminant of a monic polynomial f with roots α<sub>1</sub>, …, α<sub>n</sub> in a splitting field is the product of the squared differences (α<sub>i</sub> − α<sub>j</sub>)<sup>2</sup> over all i < j. It is symmetric in the roots, hence a polynomial in the coefficients of f, and vanishes exactly when f has a multiple root. For x<sup>2</sup> + bx + c it is b<sup>2</sup> − 4c.", short: "The discriminant of a monic polynomial with roots α<sub>1</sub>, …, α<sub>n</sub> in a splitting field is the product of all (α<sub>i</sub> − α<sub>j</sub>)<sup>2</sup> with i < j." },
    { id: "frobenius-endomorphism", name: "Frobenius endomorphism", kind: "morphismus", year: "1830/1910", yearNote: "The p-th power map in Galois' imaginaries (1830); named after Frobenius' substitution (1896); as an endomorphism of fields of characteristic p with Steinitz (1910).", importance: 3, complexity: 3, subarea: "12E", field: [12], msc: ["12E"], msc5: "12E20", uses: ["field", "ca:characteristic", "field-homomorphism", "ent:prime-number"], isA: ["field-homomorphism"],
      formula: String.raw`\varphi(a) = a^p`,
      text: "Let K be a field of prime characteristic p. The Frobenius endomorphism of K is the map a ↦ a<sup>p</sup> from K to itself. It is a field homomorphism because (a + b)<sup>p</sup> = a<sup>p</sup> + b<sup>p</sup>.", short: "The Frobenius endomorphism of a field K of prime characteristic p is the field homomorphism K → K, a ↦ a<sup>p</sup>." },
    { id: "finite-field", name: "Finite field", aliases: ["Galois field"], kind: "eigenschaft", year: 1830, people: ["evariste-galois"], tags: { "wiki-glossaries": true }, yearNote: "Galois, Sur la théorie des nombres (Bulletin de Férussac, 1830), 'Galois imaginaries'; abstract finite fields and their classification by E. H. Moore (1893).", importance: 4, complexity: 3, subarea: "12E", field: [12, 11], msc: ["12E", "11T"], msc5: "12E20", uses: ["field", "st:finite-set", "ent:prime-number"], isA: ["field"],
      formula: String.raw`\mathbb F_q,\quad q = p^n`,
      text: "A finite field is a field with finitely many elements, written 𝔽<sub>q</sub> with q the number of elements. The number q is always a power p<sup>n</sup> of a prime p, and for every prime power there is exactly one finite field up to isomorphism (Galois).", short: "A finite field is a field with finitely many elements; it is written 𝔽<sub>q</sub>, where q is the number of elements." },
    { id: "hilbertian-field", name: "Hilbertian field", kind: "eigenschaft", year: "1930/1962", tags: { "wiki-glossaries": true }, yearNote: "Hilbert's irreducibility theorem for the rationals (1892); general Hilbertian fields with W. Franz (1931), Inaba (1944) and Lang, Diophantine Geometry (1962).", importance: 1, complexity: 4, subarea: "12E", field: [12], msc: ["12E"], msc5: "12E25", uses: ["field", "irreducible-polynomial", "ca:polynomial-ring", "st:subset"], isA: ["field"],
      formula: String.raw`f(t, x) \ \text{irreducible} \;\Rightarrow\; f(a, x) \ \text{irreducible for many } a \in K`,
      text: "A field K such that for every polynomial f(t, x) in two variables that is irreducible over K, the polynomial f(a, x) in x stays irreducible for all a in a subset of K that is not thin; in particular for infinitely many a. ℚ and every number field are Hilbertian (Hilbert's irreducibility theorem); finite and algebraically closed fields are not." },
    { id: "c1-field", name: "Quasi-algebraically closed field", aliases: ["C₁ field"], kind: "eigenschaft", year: "1936/1952", yearNote: "Tsen (1933, 1936) for function fields; the name 'quasi-algebraically closed' in Lang, On quasi algebraic closure (Annals of Mathematics, 1952).", importance: 1, complexity: 4, subarea: "12E", field: [12], msc: ["12E"], msc5: "12E99", uses: ["field", "ca:polynomial-ring", "root-of-polynomial", "polynomial-degree"], isA: ["field"],
      formula: String.raw`n > d \;\Rightarrow\; f(x_1, \dots, x_n) = 0 \ \text{has a non-zero solution}`,
      text: "A field K over which every homogeneous polynomial of degree d in n > d variables has a non-trivial zero in K<sup>n</sup>; more generally C<sub>i</sub> if this holds for n > d<sup>i</sup>. Algebraically closed fields are C<sub>0</sub>; finite fields (Chevalley) and function fields of curves over algebraically closed fields (Tsen) are C<sub>1</sub>." },

    // ------------------------------------------------------------ 12D Real and complex fields
    { id: "formally-real-field", name: "Formally real field", kind: "eigenschaft", year: 1927, people: ["emil-artin", "otto-schreier"], tags: { "wiki-glossaries": true }, yearNote: "Artin and Schreier, Algebraische Konstruktion reeller Körper (Abhandlungen Hamburg 5, 1927).", importance: 2, complexity: 3, subarea: "12D", field: [12], msc: ["12D"], msc5: "12D15", uses: ["field", "sum-of-squares"], isA: ["field"],
      formula: String.raw`-1 \ne a_1^2 + \dots + a_n^2`,
      text: "A field in which −1 is not a sum of squares; by Artin–Schreier these are exactly the fields that admit an ordering. ℚ and ℝ are formally real, ℂ and finite fields are not." },
    { id: "real-closed-field", name: "Real closed field", kind: "eigenschaft", year: 1927, people: ["emil-artin", "otto-schreier"], tags: { "wiki-glossaries": true }, yearNote: "Artin and Schreier (Abhandlungen Hamburg 5, 1927).", importance: 2, complexity: 3, subarea: "12D", field: [12], msc: ["12D"], msc5: "12D15", uses: ["formally-real-field", "gal:algebraic-extension"], isA: ["formally-real-field"],
      formula: String.raw`R \subsetneq L \ \text{algebraic} \;\Rightarrow\; L \ \text{not formally real}`,
      text: "A formally real field without proper formally real algebraic extensions. Equivalently, it has an ordering in which the positive elements are exactly the non-zero squares, and every polynomial of odd degree has a root; or R(√−1) is algebraically closed and R ≠ R(√−1). Examples: ℝ, the real algebraic numbers." },
    { id: "real-closure", name: "Real closure", kind: "konstruktion", year: 1927, people: ["emil-artin", "otto-schreier"], yearNote: "Existence and uniqueness of the real closure in Artin and Schreier (1927).", importance: 1, complexity: 4, subarea: "12D", field: [12], msc: ["12D"], msc5: "12D15", uses: ["real-closed-field", "ordered-field", "gal:algebraic-extension"],
      formula: String.raw`(K, \le) \subseteq R,\quad R \ \text{real closed, algebraic over}\ K`,
      text: "For an ordered field K, a real closed field R algebraic over K whose unique ordering extends the ordering of K. It exists and is unique up to a unique isomorphism over K (Artin–Schreier)." },
    { id: "sum-of-squares", name: "Sum of squares", kind: "eigenschaft", year: "150/350", yearNote: "Sums of squares in Diophantus' Arithmetica (about 250); as elements of a field in Artin and Schreier (1927).", importance: 2, complexity: 1, subarea: "12D", field: [12], msc: ["12D"], msc5: "12D15", uses: ["field", "ent:natural-number"],
      formula: String.raw`a = a_1^2 + \dots + a_n^2`,
      text: "An element of a field (or ring) that is a finite sum of squares. A real polynomial that is a sum of squares of polynomials is non-negative on ℝ<sup>n</sup>; the converse fails for polynomials (Hilbert 1888) but holds for rational functions (Artin 1927)." },
    { id: "sturm-sequence", name: "Sturm sequence", kind: "konstruktion", year: 1829, people: ["jacques-charles-francois-sturm"], yearNote: "Sturm, note in the Bulletin de Férussac (1829); memoir 1835.", importance: 2, complexity: 2, subarea: "12D", field: [12], msc: ["12D"], msc5: "12D10", uses: ["formal-derivative", "ca:polynomial-ring", "st:real-number"],
      formula: String.raw`f_0 = f,\quad f_1 = f',\quad f_{i+1} = -(f_{i-1} \bmod f_i)`,
      text: "For a real polynomial f, the sequence of polynomials f, f′ and then the negatives of the successive remainders of the Euclidean algorithm. The number of sign changes in the values f<sub>i</sub>(a) is denoted V(a)." },

    // ------------------------------------------------------------ 12G Homological methods
    { id: "crossed-homomorphism", name: "Crossed homomorphism", aliases: ["1-cocycle"], kind: "morphismus", year: "193X", yearNote: "Noether's generalization of Hilbert's Theorem 90 with crossed homomorphisms (1933); factor sets (2-cocycles) earlier with Schur (1904) and Brauer.", importance: 1, complexity: 4, subarea: "12G", field: [12, 20], msc: ["12G", "20J"], msc5: "12G05", uses: ["gt:group-action", "gt:abelian-group", "st:map"],
      formula: String.raw`a_{\sigma\tau} = a_\sigma\, \sigma(a_\tau)`,
      text: "For a group G acting on an abelian group A (written multiplicatively), a map σ ↦ a<sub>σ</sub> from G to A satisfying the cocycle condition shown. Those of the form a<sub>σ</sub> = σ(b)/b are coboundaries; the quotient is the first cohomology group H<sup>1</sup>(G, A)." },
    { id: "cohomological-dimension", name: "Cohomological dimension", kind: "invariante", year: "1958/1965", yearNote: "Tate and Serre, Cohomologie galoisienne (1964).", importance: 2, complexity: 5, subarea: "12G", field: [12], msc: ["12G"], msc5: "12G10", uses: ["gal:absolute-galois-group", "ant:galois-cohomology", "ent:natural-number"],
      formula: String.raw`\operatorname{cd} G_K = \min\{ n : H^{m}(G_K, A) = 0 \ \text{for}\ m > n \}`,
      text: "For a field K, the smallest n such that the Galois cohomology H<sup>m</sup>(G<sub>K</sub>, A) vanishes for all m > n and all finite torsion modules A of the absolute Galois group. Finite fields and C<sub>1</sub> fields have cohomological dimension at most 1, p-adic and totally imaginary number fields 2." },

    // ------------------------------------------------------------ 12H Differential algebra
    { id: "differential-field", name: "Differential field", kind: "objekt", year: "1930/1950", yearNote: "Ritt, Differential Equations from the Algebraic Standpoint (1932) and Kolchin (1940s).", importance: 2, complexity: 3, subarea: "12H", field: [12], msc: ["12H"], msc5: "12H05", uses: ["field", "ca:derivation"],
      formula: String.raw`(K, \partial),\quad \partial(a + b) = \partial a + \partial b,\quad \partial(ab) = a\, \partial b + b\, \partial a`,
      text: "A field K with a derivation ∂, an additive map satisfying the Leibniz rule. Its constants, the a with ∂a = 0, form a subfield. Example: ℂ(x) with ∂ = d/dx." },
    { id: "elementary-extension", name: "Elementary and Liouvillian extension", kind: "eigenschaft", year: "1940/1972", yearNote: "Liouville's theory of integration in finite terms (1833 to 1841) as background; algebraic definition with Ritt, Integration in Finite Terms (1948), and Rosenlicht (1968).", importance: 2, complexity: 4, subarea: "12H", field: [12], msc: ["12H"], msc5: "12H05", uses: ["differential-field", "gal:algebraic-element", "gal:generated-extension", "ana:exponential-function", "ana:logarithm"],
      formula: String.raw`\partial t = \frac{\partial a}{a} \ \ (\log),\qquad \frac{\partial t}{t} = \partial a \ \ (\exp)`,
      text: "A tower of differential field extensions, each obtained by adjoining an element t that is algebraic, a logarithm (∂t = ∂a/a) or an exponential (∂t/t = ∂a) of an element a of the previous field. Liouvillian extensions also allow integrals (∂t = a). The elementary functions of calculus lie in elementary extensions of ℂ(x)." },
    { id: "picard-vessiot-extension", name: "Picard–Vessiot extension", kind: "konstruktion", year: "1883/1948", yearNote: "Picard (1883) and Vessiot (1892) for linear differential equations; algebraic definition by Kolchin (1948).", importance: 2, complexity: 4, subarea: "12H", field: [12], msc: ["12H"], msc5: "12H05", uses: ["differential-field", "gal:generated-extension", "la:vector-space-dimension", "de:fundamental-system"],
      formula: String.raw`L = K\langle y_1, \dots, y_n \rangle,\quad L(y) = y^{(n)} + a_{n-1} y^{(n-1)} + \dots + a_0 y = 0`,
      text: "For a linear differential equation of order n over a differential field K, a differential extension L generated by n solutions that are linearly independent over the constants, and with no new constants. It is the analogue of the splitting field." },
    { id: "differential-galois-group", name: "Differential Galois group", kind: "invariante", year: "1883/1948", yearNote: "Picard's group of a linear differential equation (1883), Vessiot (1892); as an algebraic group in Kolchin (1948).", importance: 2, complexity: 4, subarea: "12H", field: [12], msc: ["12H"], msc5: "12H05", uses: ["picard-vessiot-extension", "field-homomorphism", "gt:general-linear-group"],
      formula: String.raw`\operatorname{Gal}_\partial(L/K) \subseteq \operatorname{GL}_n(C)`,
      text: "The group of field automorphisms of a Picard–Vessiot extension L/K that fix K and commute with the derivation. It acts linearly on the n-dimensional space of solutions and is a linear algebraic group over the field C of constants." },

    // ------------------------------------------------------------ 12J Topological fields, valuations, ordered fields
    { id: "absolute-value", name: "Absolute value", kind: "morphismus", year: 1913, people: ["jozsef-kurschak"], yearNote: "Kürschák, Über Limesbildung und allgemeine Körpertheorie (Crelle 142, 1913); classification over the rationals by Ostrowski (1916).", importance: 3, complexity: 3, subarea: "12J", field: [12, 11], msc: ["12J", "11R"], msc5: "12J10", uses: ["field", "st:real-number", "st:map"],
      formula: String.raw`|xy| = |x|\,|y|,\quad |x + y| \le |x| + |y|`,
      text: "An absolute value on a field K is a map x ↦ |x| from K to the non-negative real numbers that is multiplicative, satisfies the triangle inequality and has |x| = 0 only for x = 0. It is non-archimedean if even |x + y| ≤ max(|x|, |y|). Two absolute values are equivalent if one is a positive power of the other; equivalent absolute values define the same topology. Example: |x|<sub>p</sub> = p<sup>−v<sub>p</sub>(x)</sup> on ℚ.", short: "An absolute value on a field K is a multiplicative map K → [0, ∞) with |x| = 0 only for x = 0 and |x + y| ≤ |x| + |y|." },
    { id: "complete-valued-field", name: "Completion of a valued field", kind: "konstruktion", year: 1913, yearNote: "Completion of a field with an absolute value in Kürschák (1913); the p-adic numbers of Hensel (1897) as the model.", importance: 2, complexity: 3, subarea: "12J", field: [12], msc: ["12J"], msc5: "12J10", uses: ["absolute-value", "top:cauchy-sequence", "st:equivalence-class"],
      formula: String.raw`\hat K = \{\text{Cauchy sequences}\} / \{\text{null sequences}\}`,
      text: "For a field K with an absolute value, the field of Cauchy sequences modulo sequences tending to 0, with the extended absolute value; it is complete, and K is dense in it. ℝ is the completion of ℚ for the usual absolute value, ℚ<sub>p</sub> for the p-adic one." },
    { id: "krull-valuation", name: "Krull valuation", kind: "morphismus", year: 1932, people: ["wolfgang-krull"], yearNote: "Krull, Allgemeine Bewertungstheorie (Crelle 167, 1932).", importance: 3, complexity: 4, subarea: "12J", field: [12], msc: ["12J"], msc5: "12J20", uses: ["field", "gt:abelian-group", "st:total-order", "gt:homomorphism"],
      formula: String.raw`v : K^\times \to \Gamma,\quad v(xy) = v(x) + v(y),\quad v(x + y) \ge \min(v(x), v(y))`,
      text: "A Krull valuation on a field K is a surjective group homomorphism v from the multiplicative group K<sup>×</sup> onto a totally ordered abelian group Γ, the value group, with v(x + y) ≥ min(v(x), v(y)) for all x, y in K<sup>×</sup> with x + y ≠ 0. Its valuation ring consists of 0 and the x with v(x) ≥ 0, and its residue field is that ring modulo its maximal ideal, which consists of 0 and the x with v(x) > 0. For Γ = ℤ it is a discrete valuation.", short: "A Krull valuation on a field K is a surjective homomorphism v of K<sup>×</sup> onto a totally ordered abelian group with v(x + y) ≥ min(v(x), v(y)) if x + y ≠ 0." },
    { id: "newton-polygon", name: "Newton polygon", kind: "konstruktion", year: "190X", yearNote: "For p-adic valuations in Dumas (1906); Newton's parallelogram for power series in his letters of 1676.", importance: 2, complexity: 3, subarea: "12J", field: [12], msc: ["12J"], msc5: "12J25", uses: ["krull-valuation", "ca:polynomial-ring", "st:real-number"],
      formula: String.raw`\text{lower convex hull of } \{ (i, v(a_i)) \}`,
      text: "For a polynomial Σ a<sub>i</sub>x<sup>i</sup> over a field with a valuation v, the lower boundary of the convex hull of the points (i, v(a<sub>i</sub>)) in the plane. Its slopes and their lengths give the valuations of the roots and how many roots have each valuation." },
    { id: "ordered-field", name: "Ordered field", kind: "objekt", year: "1899/1927", tags: { "wiki-glossaries": true }, yearNote: "Ordered number systems in Hilbert, Grundlagen der Geometrie (1899); general theory in Artin and Schreier (1927).", importance: 3, complexity: 3, subarea: "12J", field: [12], msc: ["12J"], msc5: "12J15", uses: ["field", "st:total-order"],
      formula: String.raw`a \le b \Rightarrow a + c \le b + c,\quad 0 \le a,\ 0 \le b \Rightarrow 0 \le ab`,
      text: "An ordered field is a field with a total order that is compatible with addition and with multiplication by non-negative elements. ℚ and ℝ are ordered fields; squares are non-negative in every ordering.", short: "An ordered field is a field with a total order compatible with addition and with multiplication by non-negative elements." },

    // ------------------------------------------------------------ 12L Connections with logic
    { id: "pseudo-finite-field", name: "Pseudo-finite field", kind: "eigenschaft", year: 1968, people: ["james-ax"], yearNote: "Ax, The elementary theory of finite fields (Annals of Mathematics, 1968).", importance: 1, complexity: 5, subarea: "12L", field: [12, 3], msc: ["12L", "03C"], msc5: "12L12", uses: ["field", "finite-field", "mt:model", "lo:formula"], isA: ["field"],
      formula: String.raw`K \equiv \textstyle\prod_{\mathcal U} \mathbb F_{q_i},\quad |K| = \infty`,
      text: "An infinite field that satisfies every first-order sentence true in all finite fields. Ax (1968) characterised them as the perfect fields with exactly one extension of each degree on which every absolutely irreducible variety has a point; non-principal ultraproducts of finite fields are examples." },

    // ------------------------------------------------------------ 11T Finite fields: number-theoretic aspects
    { id: "primitive-polynomial", name: "Primitive polynomial over a finite field", kind: "eigenschaft", year: "1830/1960", yearNote: "Primitive elements of finite fields with Galois (1830); the minimal polynomial of a primitive element as 'primitive polynomial' later. Earliest source not determined.", importance: 2, complexity: 3, subarea: "11T", field: [11, 12], msc: ["11T"], msc5: "11T06", uses: ["irreducible-polynomial", "finite-field", "gal:minimal-polynomial", "gt:cyclic-group"], isA: ["irreducible-polynomial"],
      formula: String.raw`\langle \alpha \rangle = \mathbb F_{q^n}^\times,\quad m_\alpha = f`,
      text: "A monic irreducible polynomial f of degree n over 𝔽<sub>q</sub> whose roots generate the cyclic multiplicative group of 𝔽<sub>q<sup>n</sup></sub>. Such polynomials drive linear feedback shift registers of maximal period q<sup>n</sup> − 1. Not to be confused with a primitive polynomial over ℤ (content 1)." },
    { id: "multiplicative-character", name: "Multiplicative character of a finite field", kind: "morphismus", year: "1837/1934", yearNote: "Dirichlet's characters modulo a prime (1837); characters of all finite fields in Davenport and Hasse (1934).", importance: 2, complexity: 3, subarea: "11T", field: [11], msc: ["11T"], msc5: "11T24", uses: ["finite-field", "gt:homomorphism", "st:complex-number"],
      formula: String.raw`\chi : \mathbb F_q^\times \to \mathbb C^\times,\quad \chi(ab) = \chi(a)\chi(b)`,
      text: "A group homomorphism from the multiplicative group of 𝔽<sub>q</sub> to the non-zero complex numbers, extended by χ(0) = 0 for non-trivial χ. The Legendre symbol is the character of order 2 of 𝔽<sub>p</sub>." },
    { id: "additive-character", name: "Additive character of a finite field", kind: "morphismus", year: "1801/1934", yearNote: "Additive characters of the prime field in Gauss' sums (1801); for all finite fields via the trace with Davenport and Hasse (1934). Earliest source not determined.", importance: 1, complexity: 3, subarea: "11T", field: [11], msc: ["11T"], msc5: "11T24", uses: ["finite-field", "gt:homomorphism", "st:complex-number", "gal:field-trace"],
      formula: String.raw`\psi(a) = e^{2\pi i \operatorname{Tr}(a)/p}`,
      text: "A group homomorphism from the additive group of 𝔽<sub>q</sub> to the complex numbers of absolute value 1. Every one has the form a ↦ ψ(ba) for the canonical character ψ shown, built from the trace to 𝔽<sub>p</sub>." },
    { id: "finite-field-gauss-sum", name: "Gauss sum over a finite field", kind: "konstruktion", year: "1801/1890", yearNote: "Quadratic Gauss sums in the Disquisitiones Arithmeticae (1801); sums with general characters with Jacobi and Cauchy; over finite fields with Stickelberger (1890).", importance: 3, complexity: 3, subarea: "11T", field: [11], msc: ["11T"], msc5: "11T24", uses: ["multiplicative-character", "additive-character"],
      formula: String.raw`g(\chi, \psi) = \sum_{a \in \mathbb F_q^\times} \chi(a)\, \psi(a)`,
      text: "Let χ be a multiplicative character and ψ an additive character of the finite field 𝔽<sub>q</sub>. The Gauss sum g(χ, ψ) is the sum of the products χ(a)ψ(a) over the non-zero elements a of 𝔽<sub>q</sub>. It is the finite Fourier coefficient of χ. For the quadratic character of 𝔽<sub>p</sub> and ψ(a) = e<sup>2πia/p</sup> it is Gauss's quadratic Gauss sum.", short: "The Gauss sum g(χ, ψ) of a multiplicative character χ and an additive character ψ of 𝔽<sub>q</sub> is the sum of χ(a)ψ(a) over all a in 𝔽<sub>q</sub><sup>×</sup>." },
    { id: "jacobi-sum", name: "Jacobi sum", kind: "konstruktion", year: "1827/1846", yearNote: "Jacobi's letter to Gauss (1827) and his note of 1837; published in Crelle (1846).", importance: 2, complexity: 3, subarea: "11T", field: [11], msc: ["11T"], msc5: "11T24", uses: ["multiplicative-character"],
      formula: String.raw`J(\chi_1, \chi_2) = \sum_{a + b = 1} \chi_1(a)\, \chi_2(b)`,
      text: "For two multiplicative characters of 𝔽<sub>q</sub>, the sum of χ<sub>1</sub>(a)χ<sub>2</sub>(b) over all pairs a, b in 𝔽<sub>q</sub> with a + b = 1. It counts points on curves such as x<sup>n</sup> + y<sup>n</sup> = 1 over 𝔽<sub>q</sub>." },
    // ------------------------------------------------------------ added 6 November 2026 (B119)
    { id: "power-sum-polynomial", name: "Power sum polynomial", kind: "konstruktion", year: "1629/1707", yearNote: "Power sums of the roots in Girard (1629) and Newton's identities in the Arithmetica Universalis (1707, written about 1666).", importance: 1, complexity: 2, subarea: "12E", field: [12], msc: ["12E"], msc5: "12E05", uses: ["ca:polynomial-ring", "ent:natural-number"],
      formula: String.raw`p_k = x_1^k + x_2^k + \dots + x_n^k`,
      text: "For a natural number k, the symmetric polynomial p<sub>k</sub> in n variables that is the sum of the k-th powers of the variables." },
    { id: "nonnegative-polynomial", name: "Nonnegative polynomial", kind: "eigenschaft", year: "1850/1888", yearNote: "Definite forms in the nineteenth century; Hilbert, Über die Darstellung definiter Formen als Summe von Formenquadraten (Mathematische Annalen 32, 1888).", importance: 2, complexity: 2, subarea: "12D", field: [12], msc: ["12D"], msc5: "12D15", uses: ["ca:polynomial-ring", "st:real-number"],
      formula: String.raw`f(x) \ge 0 \text{ on } \mathbb R^n`,
      text: "A polynomial f with real coefficients in n variables is nonnegative (positive semidefinite) if f(x) ≥ 0 for every point x of ℝ<sup>n</sup>. Every sum of squares of real polynomials is nonnegative; the converse fails in general." },
    { id: "archimedean-ordered-field", name: "Archimedean ordered field", kind: "eigenschaft", year: "1883/1927", yearNote: "Name 'Archimedean axiom' by Stolz (1883); in Hilbert, Grundlagen der Geometrie (1899), for ordered fields in Artin and Schreier (1927).", importance: 2, complexity: 3, subarea: "12J", field: [12], msc: ["12J"], msc5: "12J15", uses: ["ordered-field", "ent:natural-number"], isA: ["ordered-field"],
      formula: String.raw`n \cdot 1 > a,\quad n \in \mathbb N`,
      text: "An ordered field in which for every element a there is a natural number n with n · 1 > a, so that no element is infinitely large compared with 1. ℚ and ℝ are archimedean; the field ℝ(t) ordered with t larger than every real number is not." },
    { id: "puiseux-series", name: "Field of Puiseux series", kind: "konstruktion", year: "1850/1950", yearNote: "Series with fractional exponents in Newton (1676) and Puiseux (1850); the field of Puiseux series as an algebraic closure of a Laurent series field later. Earliest source not determined.", importance: 2, complexity: 3, subarea: "12J", field: [12, 13], msc: ["12J", "13F"], msc5: "12J25", uses: ["ca:formal-power-series", "field", "ent:natural-number"],
      formula: String.raw`K\{\{t\}\} = \bigcup_{n \ge 1} K((t^{1/n}))`,
      text: "For a field K, the field of formal series Σ a<sub>q</sub> t<sup>q</sup> with exponents in (1/n)ℤ for some natural number n and bounded below, that is the union of the fields of formal Laurent series in t<sup>1/n</sup> over all n ≥ 1. It carries the valuation by the smallest exponent." },
  ],
};
