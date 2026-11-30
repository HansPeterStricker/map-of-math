// Data of the theorem graph (theorems.html): theorems, lemmas, corollaries and conjectures of functional analysis, MSC 2020
// 46 and 47. In English. Moved on 4 November 2026 from ../../analysis/data/theorem-graph.js (user: functional analysis is
// an area of its own); all fields are unchanged, except that `area` is now one of four groupings in `groupAreas` instead of the two
// groupings functional (46) and operators (47) of the analysis.
//
// Model: every theorem has a list `proofs` of proof objects; the first is the standard textbook proof, the others are
// further proofs (see below and graphs/CLAUDE.md). `foundation: true` marks general tools and results resting on theory
// outside these graphs; `fromDefinitions: true` marks a proof that uses only definitions and axioms of its area and no
// theorem. `concepts` are ids of data/concepts.js or carry the prefix of another folder.
//
// References to other folders: analysis "ana:" (limits, measure and integration, Fourier analysis), linear algebra "la:", topology "top:", set theory "st:" and others.
// Prefix for references from other folders: "fa:<id>".
// Sources: Rudin, Functional Analysis (2nd ed. 1991); Brezis, Functional Analysis, Sobolev Spaces and Partial Differential
// Equations (2011); Reed and Simon, Methods of Modern Mathematical Physics I (1980); Conway, A Course in Functional
// Analysis (2nd ed. 1990). Not checked by a specialist.
// Checked by ../../tests/check-theorems.js.

// Proofs as objects (6 November 2026; graphs/CLAUDE.md): every theorem has a list `proofs` of objects { id, name,
// premises, idea, year?, who?, fromDefinitions?, foundation?, specialCaseOf? }. The first entry is the standard proof
// (the usual short textbook proof), the others are further essentially different proofs, most important first and never
// circular; conjectures and axioms have `proofs: []`. `id` is "<theorem id>/<slug>", unique, stable and usable in
// addresses. On a proof, `fromDefinitions: true` means that it uses only definitions and axioms of the area,
// `foundation: true` that it rests on theory outside these graphs (both only without premises). On the theorem,
// `foundation: true` marks a general tool or foundation of the area: the cards draw it dashed and do not expand its
// premises.

window.FA_THEOREMS = {
  title: "Theorems of functional analysis",

  // areas: as in the concept graph of the folder (same sectors and colours)
  areas: {
    basic: "Results from other areas without a home folder yet",
    banach: "46A, 46B, 46C, 46G Topological vector, Banach and Hilbert spaces",
    "function-spaces": "46E, 46F Function spaces and distributions",
    algebras: "46H, 46J, 46L Banach algebras and operator algebras",
    operators: "47 Operator theory",
  },
  groupAreas: ["banach", "function-spaces", "algebras", "operators"],

  kinds: { axiom: "Axiom", theorem: "Theorem", lemma: "Lemma", corollary: "Corollary", conjecture: "Conjecture" },

  theorems: [
    // ------------------------------------------------------------ 46A, 46B, 46C, 46G Topological vector, Banach and Hilbert spaces
    { id: "hahn-banach-theorem", name: "Hahn–Banach theorem", kind: "theorem", importance: 4, area: "banach", field: [46], msc: ["46A"], msc5: "46A22",
      proofs: [
        { id: "hahn-banach-theorem/one-dimensional-extension", name: "One-dimensional extension and Zorn's lemma", premises: ["st:zorn-lemma"], methods: ["st:zorn-argument"], idea: "A dominated functional extends to one more dimension: the admissible values at the new vector form a non-empty interval, by the sublinearity inequality. Zorn's lemma applied to the partially ordered set of dominated extensions gives a maximal one, which must be defined everywhere. Complex functionals are handled through their real parts." },
      ],
      formula: String.raw`\varphi|_M = \varphi_0,\quad \|\varphi\| = \|\varphi_0\|`,
      text: "Every bounded linear functional on a subspace M of a normed space X extends to a bounded linear functional on X with the same norm; more generally a linear functional dominated by a sublinear functional extends with the same domination. Hence the dual space separates the points of X.",
      concepts: ["dual-space", "normed-space"],
      year: 1927, who: "Hahn, Banach" },
    { id: "uniform-boundedness-principle", name: "Uniform boundedness principle (Banach–Steinhaus)", kind: "theorem", importance: 4, area: "banach", field: [46], msc: ["46A"], msc5: "46A32",
      proofs: [
        { id: "uniform-boundedness-principle/baire-category", name: "Baire category", premises: ["top:baire-category-theorem"], methods: ["top:baire-category-argument"], idea: "The closed sets {x : ‖T<sub>i</sub>x‖ ≤ n for all i} cover the complete space X, so by Baire's theorem one of them contains a ball; translating the ball to 0 bounds all ‖T<sub>i</sub>‖.", year: 1927, who: "Banach, Steinhaus" },
      ],
      formula: String.raw`\sup_i \|T_i x\| < \infty \;\Rightarrow\; \sup_i \|T_i\| < \infty`,
      text: "A family of bounded operators from a Banach space to a normed space that is bounded at every point is bounded in operator norm.",
      concepts: ["bounded-linear-operator", "banach-space"],
      year: 1927, who: "Banach, Steinhaus" },
    { id: "open-mapping-theorem", name: "Open mapping theorem", kind: "theorem", importance: 4, area: "banach", field: [46], msc: ["46A"], msc5: "46A30",
      proofs: [
        { id: "open-mapping-theorem/baire-category-and-successive", name: "Baire category and successive approximation", premises: ["top:baire-category-theorem"], methods: ["top:baire-category-argument"], idea: "The closures of the images T(B<sub>n</sub>) of the balls of radius n cover Y, so by Baire's theorem one of them contains a ball, and then the closure of T(B<sub>1</sub>) contains a ball around 0. An iteration that corrects the error at each step with geometrically decreasing radii, using completeness of X, removes the closure.", year: 1930, who: "Schauder" },
      ],
      formula: String.raw`T(B_1) \supseteq B_\delta`,
      text: "A surjective bounded linear operator between Banach spaces maps open sets to open sets; in particular a bijective bounded operator has a bounded inverse.",
      concepts: ["bounded-linear-operator", "banach-space"],
      year: 1929, who: "Banach, Schauder" },
    { id: "closed-graph-theorem", name: "Closed graph theorem", kind: "corollary", importance: 3, area: "banach", field: [46], msc: ["46A"], msc5: "46A30",
      proofs: [
        { id: "closed-graph-theorem/open-mapping-theorem", name: "Open mapping theorem for the projection from the graph", premises: ["open-mapping-theorem"], idea: "The graph is a closed subspace of the Banach space X × Y, hence complete, and the projection (x, Tx) ↦ x is a bounded bijection onto X; its inverse is bounded by the open mapping theorem, and T is this inverse followed by the other projection." },
      ],
      formula: String.raw`\Gamma(T) = \{(x, Tx)\} \text{ closed} \;\Rightarrow\; T \text{ bounded}`,
      text: "A linear operator between Banach spaces whose graph is closed in X × Y is bounded.",
      concepts: ["bounded-linear-operator", "banach-space"],
      year: 1932, who: "Banach" },
    { id: "banach-alaoglu", name: "Banach–Alaoglu theorem", kind: "theorem", importance: 3, area: "banach", field: [46], msc: ["46B"], msc5: "46B10",
      proofs: [
        { id: "banach-alaoglu/embedding-into-a-product", name: "Embedding into a product of discs", premises: ["top:tychonoff-theorem"], idea: "Map the ball into the product of the closed discs of radius ‖x‖, one for each x in X, by φ ↦ (φ(x))<sub>x</sub>. This is a homeomorphism onto its image for the weak-* topology, the product is compact by Tychonoff's theorem, and the image is closed because linearity is preserved under pointwise limits." },
      ],
      formula: String.raw`\{\varphi \in X' : \|\varphi\| \le 1\} \text{ weak-* compact}`,
      text: "The closed unit ball of the dual space of a normed space is compact in the weak-* topology; for separable X it is sequentially compact.",
      concepts: ["weak-star-topology", "dual-space"],
      year: 1940, who: "Banach, Alaoglu" },
    { id: "weak-compactness-reflexive", name: "Weak sequential compactness in reflexive spaces", kind: "theorem", importance: 2, area: "banach", field: [46], msc: ["46B"], msc5: "46B10",
      proofs: [
        { id: "weak-compactness-reflexive/reduction-to-a-separable", name: "Reduction to a separable subspace", premises: ["banach-alaoglu", "hahn-banach-theorem"], idea: "The closed linear span Y of the sequence is separable and reflexive, so its dual Y* is separable too. On bounded sets of Y** = Y the weak-* topology is then metrizable, and Banach–Alaoglu gives a weak-* convergent subsequence, which is weakly convergent in Y; Hahn–Banach extends functionals from Y to X, so it converges weakly in X." },
      ],
      formula: String.raw`\sup_n \|u_n\| < \infty \;\Rightarrow\; u_{n_k} \rightharpoonup u`,
      text: "In a reflexive Banach space every bounded sequence has a weakly convergent subsequence. Applied to W<sup>1,p</sup> with 1 < p < ∞, it is the compactness behind the direct method.",
      concepts: ["reflexive-space", "weak-convergence"],
      year: 1947, who: "Banach, Eberlein, Šmulian" },
    { id: "projection-theorem", name: "Projection theorem", kind: "theorem", importance: 2, area: "banach", field: [46], msc: ["46C"], msc5: "46C05",
      proofs: [
        { id: "projection-theorem/parallelogram-identity", name: "Parallelogram identity", premises: [], idea: "For a minimizing sequence y<sub>n</sub> in C the parallelogram identity, a computation with the inner product, gives ‖y<sub>n</sub> − y<sub>m</sub>‖<sup>2</sup> ≤ 2‖x − y<sub>n</sub>‖<sup>2</sup> + 2‖x − y<sub>m</sub>‖<sup>2</sup> − 4d<sup>2</sup> → 0, so it is a Cauchy sequence whose limit, by completeness and closedness, is the nearest point. For a subspace the first-order condition is x − Px ⊥ M.", fromDefinitions: true },
      ],
      formula: String.raw`H = M \oplus M^\perp,\quad \|x - Px\| = \min_{y \in M} \|x - y\|`,
      text: "For every closed convex subset C of a Hilbert space and every x there is a unique point of C nearest to x; for a closed subspace M this point Px is the orthogonal projection, and H is the orthogonal direct sum of M and M<sup>⊥</sup>.",
      concepts: ["hilbert-space"],
      year: 1907, who: "F. Riesz" },
    { id: "riesz-representation-hilbert", name: "Riesz representation theorem for Hilbert spaces", kind: "theorem", importance: 3, area: "banach", field: [46], msc: ["46C"], msc5: "46C05",
      proofs: [
        { id: "riesz-representation-hilbert/orthogonal-complement", name: "Orthogonal complement of the kernel", premises: ["projection-theorem"], idea: "If φ ≠ 0 its kernel is a closed subspace of codimension 1; by the projection theorem its orthogonal complement contains a unit vector z, and y = conj(φ(z))z works because x − (φ(x)/φ(z))z lies in the kernel." },
      ],
      formula: String.raw`\varphi(x) = \langle x, y \rangle,\quad \|\varphi\| = \|y\|`,
      text: "Every bounded linear functional φ on a Hilbert space H is φ(x) = ⟨x, y⟩ for a unique y in H; so H is conjugate-linearly isometric to its dual, and every bounded operator has an adjoint.",
      concepts: ["hilbert-space", "dual-space", "adjoint-operator"],
      year: 1907, who: "F. Riesz, Fréchet" },
    { id: "parseval-identity", name: "Bessel's inequality and Parseval's identity", kind: "theorem", importance: 3, area: "banach", field: [46], msc: ["46C"], msc5: "46C05",
      proofs: [
        { id: "parseval-identity/pythagoras-and-maximality", name: "Pythagoras and maximality", premises: [], idea: "Expanding ‖x − Σ<sub>finite</sub>⟨x, e<sub>i</sub>⟩e<sub>i</sub>‖<sup>2</sup> ≥ 0 gives Bessel's inequality. Hence the partial sums of the series form a Cauchy sequence and converge by completeness; the difference between x and the sum is orthogonal to every e<sub>i</sub>, so it is 0 for a maximal system.", fromDefinitions: true },
      ],
      formula: String.raw`\sum_i |\langle x, e_i \rangle|^2 \le \|x\|^2,\quad x = \sum_i \langle x, e_i \rangle e_i`,
      text: "For an orthonormal system (e<sub>i</sub>) in a Hilbert space Bessel's inequality holds; the system is an orthonormal basis if and only if every x is the sum of its Fourier series Σ⟨x, e<sub>i</sub>⟩e<sub>i</sub>, if and only if equality (Parseval's identity) holds for every x.",
      concepts: ["orthonormal-basis", "hilbert-space"],
      year: 1828, who: "Bessel, Parseval, Hilbert" },
    { id: "riesz-lemma", name: "Riesz's lemma", kind: "lemma", importance: 2, area: "banach", field: [46], msc: ["46B"], msc5: "46B99",
      proofs: [
        { id: "riesz-lemma/nearly-closest-point", name: "Nearly closest point", premises: [], idea: "Take z not in M; its distance d to the closed set M is positive. Choose y in M with ‖z − y‖ < d/α; the unit vector x = (z − y)/‖z − y‖ has distance at least α from M. In an infinite-dimensional space this gives a sequence of unit vectors at mutual distance at least ½, which has no convergent subsequence.", fromDefinitions: true },
      ],
      formula: String.raw`\|x\| = 1,\quad \operatorname{dist}(x, M) \ge \alpha`,
      text: "For a closed proper subspace M of a normed space X and every α < 1 there is a unit vector x with distance at least α from M. Consequently the closed unit ball of X is compact only if X has finite dimension.",
      concepts: ["normed-space"],
      year: 1918, who: "F. Riesz" },

    // ------------------------------------------------------------ 46E, 46F Function spaces and distributions
    { id: "continuous-dense-in-lp", name: "Density of continuous functions in Lᵖ", kind: "theorem", importance: 1, area: "function-spaces", field: [46], msc: ["46E"], msc5: "46E30",
      proofs: [
        { id: "continuous-dense-in-lp/regularity-of-lebesgue-measure", name: "Regularity of Lebesgue measure", premises: ["ana:lebesgue-measure-existence", "ana:dominated-convergence"], methods: ["ana:standard-machine"], idea: "Simple functions are dense by dominated convergence. A measurable set of finite measure lies between a compact set and an open set of almost the same measure (regularity of Lebesgue measure, from its construction by covers with boxes), and a continuous function equal to 1 on the compact set and 0 outside the open set, built from distance functions, approximates its indicator function." },
      ],
      formula: String.raw`\overline{C_c(\mathbb R^n)}^{\|\cdot\|_p} = L^p(\mathbb R^n),\quad 1 \le p < \infty`,
      text: "For 1 ≤ p < ∞ the continuous functions with compact support, and also the step functions and the smooth functions with compact support, are dense in Lᵖ(ℝ<sup>n</sup>).",
      concepts: ["lp-space", "ana:continuous-function", "ana:lebesgue-measure"],
      year: 1910, who: "F. Riesz" },
    { id: "riesz-fischer-theorem", name: "Riesz–Fischer theorem", kind: "theorem", importance: 2, area: "function-spaces", field: [46], msc: ["46E"], msc5: "46E30",
      proofs: [
        { id: "riesz-fischer-theorem/absolutely-summable-series", name: "Absolutely summable series converge", premises: ["ana:minkowski-inequality", "ana:dominated-convergence"], idea: "A normed space is complete if every absolutely summable series converges. For Σ‖f<sub>k</sub>‖<sub>p</sub> < ∞, Minkowski's inequality and monotone convergence show that g = Σ|f<sub>k</sub>| lies in Lᵖ, so Σf<sub>k</sub> converges almost everywhere, and dominated convergence (with dominating function g<sup>p</sup>) gives convergence in Lᵖ." },
      ],
      formula: String.raw`\|f_n - f_m\|_p \to 0 \;\Rightarrow\; f_n \to f \text{ in } L^p`,
      text: "For 1 ≤ p ≤ ∞ the space Lᵖ(μ) is complete, a Banach space; L<sup>2</sup>(μ) is a Hilbert space. Every Cauchy sequence in Lᵖ has a subsequence converging almost everywhere.",
      concepts: ["lp-space", "banach-space", "hilbert-space"],
      year: 1907, who: "F. Riesz, Fischer" },
    { id: "stone-weierstrass", name: "Stone–Weierstrass theorem", kind: "theorem", importance: 3, area: "function-spaces", field: [46], msc: ["46E"], msc5: "46E15",
      proofs: [
        { id: "stone-weierstrass/lattice-operations", name: "Lattice operations and compactness", premises: ["apt:weierstrass-approximation-theorem"], methods: ["top:compactness-argument"], idea: "By the Weierstrass approximation theorem |t| is a uniform limit of polynomials on bounded intervals, so the closure of A is closed under |f|, max and min. Given f and ε, the separation property gives for each pair of points a function of A agreeing with f at both; finitely many maxima and minima of these, chosen by compactness of K, approximate f within ε everywhere." },
      ],
      formula: String.raw`\overline{A} = C(K)`,
      text: "A subalgebra A of the real continuous functions on a compact Hausdorff space K that contains the constants and separates points is dense in C(K) for the supremum norm; for complex functions A must also be closed under complex conjugation.",
      concepts: ["continuous-function-space", "ana:uniform-convergence"],
      year: 1937, who: "Stone" },
    { id: "arzela-ascoli", name: "Arzelà–Ascoli theorem", kind: "theorem", importance: 3, area: "function-spaces", field: [46], msc: ["46E"], msc5: "46E15",
      proofs: [
        { id: "arzela-ascoli/diagonal-argument", name: "Diagonal argument", premises: ["ana:bolzano-weierstrass"], methods: ["ana:diagonal-subsequence", "top:compactness-argument"], idea: "Choose a countable dense subset of K. By Bolzano–Weierstrass and a diagonal argument a subsequence converges at all its points; equicontinuity and compactness (finitely many δ-balls cover K) turn this into uniform convergence. The converse follows from total boundedness of compact sets." },
      ],
      formula: String.raw`F \subseteq C(K) \text{ relatively compact} \iff F \text{ bounded and equicontinuous}`,
      text: "A set of continuous functions on a compact metric space K is relatively compact in C(K) if and only if it is pointwise bounded and equicontinuous; so every bounded equicontinuous sequence has a uniformly convergent subsequence.",
      concepts: ["continuous-function-space", "ana:uniform-convergence", "ana:uniform-continuity"],
      year: 1889, who: "Ascoli, Arzelà" },
    { id: "meyers-serrin", name: "Meyers–Serrin theorem (H = W)", kind: "theorem", importance: 2, area: "function-spaces", field: [46], msc: ["46E"], msc5: "46E35",
      proofs: [
        { id: "meyers-serrin/mollification-subordinate", name: "Mollification subordinate to a partition of unity", premises: ["top:partition-of-unity-existence", "continuous-dense-in-lp"], methods: ["mollification"], idea: "Choose a partition of unity subordinate to a locally finite cover of U by sets with compact closure in U, mollify each piece with a parameter small enough that its support stays in U and the error is at most ε2<sup>−j</sup>; mollification converges in L<sup>p</sup> because translations are continuous in L<sup>p</sup> (density of continuous functions), and it commutes with weak derivatives." },
      ],
      formula: String.raw`\overline{C^\infty(U) \cap W^{k,p}(U)} = W^{k,p}(U) \ (p < \infty)`,
      text: "For 1 ≤ p < ∞ the smooth functions in W<sup>k,p</sup>(U) are dense in W<sup>k,p</sup>(U), for every open set U; the space defined by weak derivatives equals the completion of smooth functions.",
      concepts: ["sobolev-space", "weak-derivative"],
      year: 1964, who: "Meyers, Serrin" },
    { id: "poincare-inequality", name: "Poincaré inequality", kind: "theorem", importance: 3, area: "function-spaces", field: [46, 35], msc: ["46E", "35J"], msc5: "46E35",
      proofs: [
        { id: "poincare-inequality/integrating-the-derivative", name: "Integrating the derivative across the domain", premises: ["ana:holder-inequality"], methods: ["density-argument"], idea: "For a test function u and U inside the slab 0 < x<sub>1</sub> < d, u(x) is the integral of ∂<sub>1</sub>u along the x<sub>1</sub>-line from the boundary (fundamental theorem of calculus); Hölder's inequality gives |u(x)|<sup>p</sup> ≤ d<sup>p−1</sup> ∫|∂<sub>1</sub>u|<sup>p</sup> dx<sub>1</sub>, and integrating gives ‖u‖<sub>p</sub> ≤ d‖∂<sub>1</sub>u‖<sub>p</sub>. By definition of W<sup>1,p</sup><sub>0</sub> the test functions are dense." },
      ],
      formula: String.raw`\|u\|_{L^p(U)} \le C(U)\, \|\nabla u\|_{L^p(U)} \ \ (u \in W^{1,p}_0(U))`,
      text: "For a bounded open set U ⊆ ℝ<sup>n</sup> and 1 ≤ p < ∞ there is a constant C depending on U such that every function of W<sup>1,p</sup><sub>0</sub>(U) satisfies the inequality shown (Friedrichs' form). On H<sup>1</sup><sub>0</sub>(U) the L<sup>2</sup> norm of the gradient is therefore an equivalent norm.",
      concepts: ["sobolev-space-zero", "sobolev-space"],
      year: 1890, who: "Poincaré; Friedrichs (1928)" },
    { id: "gagliardo-nirenberg-sobolev", name: "Gagliardo–Nirenberg–Sobolev inequality", kind: "theorem", importance: 3, area: "function-spaces", field: [46], msc: ["46E"], msc5: "46E35",
      proofs: [
        { id: "gagliardo-nirenberg-sobolev/gagliardo-s-product-of-line", name: "Gagliardo's product of line integrals", premises: ["ana:holder-inequality", "ana:fubini-tonelli"], idea: "For p = 1: |u(x)| is at most the integral of |∂<sub>i</sub>u| along the i-th coordinate line, for each i. Multiplying the n bounds, taking the (n−1)-th root and integrating successively in x<sub>1</sub>, …, x<sub>n</sub> with the generalized Hölder inequality and Fubini gives ‖u‖<sub>n/(n−1)</sub> ≤ ∏‖∂<sub>i</sub>u‖<sub>1</sub><sup>1/n</sup>. For p > 1 apply this to |u|<sup>γ</sup> with a suitable γ." },
      ],
      formula: String.raw`\|u\|_{L^{p^*}(\mathbb R^n)} \le C\, \|\nabla u\|_{L^p(\mathbb R^n)},\quad p^* = \frac{np}{n - p}`,
      text: "For 1 ≤ p < n there is a constant C = C(n, p) such that the inequality shown holds for every u in W<sup>1,p</sup>(ℝ<sup>n</sup>) (in particular for every C<sup>1</sup> function with compact support). Hence W<sup>1,p</sup> embeds continuously in L<sup>q</sup> for p ≤ q ≤ p*, also on bounded domains with C<sup>1</sup> boundary (Sobolev embedding theorem).",
      concepts: ["sobolev-space", "lp-space"],
      year: 1959, who: "Gagliardo, Nirenberg; Sobolev (1938)" },
    { id: "morrey-inequality", name: "Morrey's inequality", kind: "theorem", importance: 2, area: "function-spaces", field: [46], msc: ["46E"], msc5: "46E35",
      proofs: [
        { id: "morrey-inequality/averages-over-balls-in-polar", name: "Averages over balls in polar coordinates", premises: ["ana:holder-inequality", "ana:change-of-variables"], idea: "In polar coordinates about x, the mean of |u(y) − u(x)| over a ball B(x, r) is bounded by a constant times the integral of |∇u(y)|/|x − y|<sup>n−1</sup> over the ball. Hölder's inequality bounds this by r<sup>1−n/p</sup>‖∇u‖<sub>p</sub>, since |x − y|<sup>(1−n)p/(p−1)</sup> is integrable for p > n; comparing u(x) and u(y) with the mean over a ball containing both gives the estimate." },
      ],
      formula: String.raw`|u(x) - u(y)| \le C\, r^{1 - n/p}\, \|\nabla u\|_{L^p(B(x, 2r))},\quad r = |x - y|`,
      text: "For n < p ≤ ∞ every function in W<sup>1,p</sup>(ℝ<sup>n</sup>) agrees almost everywhere with a Hölder continuous function with exponent 1 − n/p, with the estimate shown. Iterated, H<sup>k</sup> functions with k > m + n/2 are of class C<sup>m</sup>.",
      concepts: ["sobolev-space", "holder-space"],
      year: 1940, who: "Morrey" },
    { id: "rellich-kondrachov", name: "Rellich–Kondrachov compactness theorem", kind: "theorem", importance: 2, area: "function-spaces", field: [46], msc: ["46E"], msc5: "46E35",
      proofs: [
        { id: "rellich-kondrachov/uniform-mollification", name: "Uniform mollification and Arzelà–Ascoli", premises: ["gagliardo-nirenberg-sobolev", "arzela-ascoli"], methods: ["mollification", "ana:diagonal-subsequence"], idea: "Mollifications u<sub>ε</sub> of a bounded family are close to u in L<sup>1</sup>, uniformly in the family, since ‖u<sub>ε</sub> − u‖<sub>1</sub> ≤ ε‖∇u‖<sub>1</sub>; for fixed ε they are uniformly bounded and equicontinuous, so Arzelà–Ascoli gives uniformly convergent subsequences. A diagonal argument gives convergence in L<sup>1</sup>, and interpolation with the bound in L<sup>p*</sup> from the Sobolev inequality gives convergence in L<sup>q</sup>." },
      ],
      formula: String.raw`W^{1,p}(U) \hookrightarrow L^q(U) \text{ compact} \ (1 \le q < p^*)`,
      text: "For a bounded open set U with C<sup>1</sup> boundary and 1 ≤ p < n, the embedding of W<sup>1,p</sup>(U) in L<sup>q</sup>(U) is compact for q < p*; in particular H<sup>1</sup><sub>0</sub>(U) embeds compactly in L<sup>2</sup>(U) for every bounded U, and more generally W<sup>1,p</sup><sub>0</sub>(U) embeds compactly in L<sup>p</sup>(U) for 1 ≤ p < ∞. Bounded sequences in H<sup>1</sup> have subsequences converging in L<sup>2</sup>.",
      concepts: ["sobolev-space", "sobolev-space-zero", "compact-operator"],
      year: 1930, who: "Rellich; Kondrachov (1945)" },

    // ------------------------------------------------------------ 46H, 46J, 46L Banach algebras and operator algebras
    { id: "gelfand-naimark", name: "Gelfand–Naimark theorem (commutative case)", kind: "theorem", importance: 3, area: "algebras", field: [46], msc: ["46L"], msc5: "46L05",
      proofs: [
        { id: "gelfand-naimark/gelfand-transform", name: "Gelfand transform", premises: ["spectral-radius-formula", "banach-alaoglu", "stone-weierstrass"], idea: "Maximal ideals are kernels of characters, because a Banach division algebra is ℂ (Gelfand–Mazur, from the non-emptiness of the spectrum); so the range of â is the spectrum of a. Δ is weak-* closed in the unit ball of the dual, hence compact (Banach–Alaoglu). The C*-identity and the spectral radius formula give ‖â‖<sub>∞</sub> = ‖a‖, so the Gelfand transform is isometric; its image is a closed self-adjoint subalgebra separating points, hence all of C(Δ) by Stone–Weierstrass." },
      ],
      formula: String.raw`A \cong C(\Delta),\quad \hat a(\chi) = \chi(a)`,
      text: "Every commutative C*-algebra A with unit is isometrically *-isomorphic to the algebra C(Δ) of continuous functions on the compact space Δ of its characters (non-zero multiplicative linear functionals).",
      concepts: ["c-star-algebra", "banach-algebra", "spectrum", "continuous-function-space"],
      year: 1943, who: "Gelfand, Naimark" },
    { id: "gelfand-representation-theorem", name: "Gelfand's representation theorem", kind: "theorem", importance: 2, area: "algebras", field: [46], msc: ["46J"], msc5: "46J05",
      proofs: [
        { id: "gelfand-representation-theorem/maximal-ideals-as-kernels", name: "Maximal ideals as kernels of characters", premises: ["spectral-radius-formula", "banach-alaoglu"], idea: "A maximal ideal M is closed, and A/M is a Banach division algebra, hence ℂ by Gelfand–Mazur, which follows from the non-emptiness of spectra; so M is the kernel of a character. a − λ is invertible exactly when no character takes the value λ at a, so σ(a) is the range of â, and the spectral radius formula gives the norm of â. Δ(A) is weak-* closed in the unit ball of the dual, hence compact by Banach–Alaoglu." },
      ],
      formula: String.raw`\sigma(a) = \hat a(\Delta(A)),\quad \| \hat a \|_\infty = \lim_n \| a^n \|^{1/n}`,
      text: "For a commutative Banach algebra A with unit, the character space Δ(A) is a compact Hausdorff space, every maximal ideal is the kernel of a character, an element a is invertible exactly when â has no zero, the spectrum of a is the range of â, and the Gelfand transform a ↦ â is a homomorphism of norm 1 into C(Δ(A)) with ‖â‖<sub>∞</sub> equal to the spectral radius.",
      concepts: ["gelfand-transform", "banach-algebra", "spectrum"],
      year: 1941, who: "Gelfand" },

    // ------------------------------------------------------------ 47 Operator theory
    { id: "neumann-series", name: "Neumann series", kind: "lemma", importance: 2, area: "operators", field: [47], msc: ["47A"], msc5: "47A10",
      proofs: [
        { id: "neumann-series/geometric-series-in-a-banach", name: "Geometric series in a Banach algebra", premises: ["ana:geometric-series"], idea: "‖T<sup>n</sup>‖ ≤ ‖T‖<sup>n</sup>, so the partial sums form a Cauchy sequence by the geometric series and converge by completeness; (I − T) times the partial sum is I − T<sup>N+1</sup> → I." },
      ],
      formula: String.raw`(I - T)^{-1} = \sum_{n=0}^{\infty} T^n,\quad \|T\| < 1`,
      text: "If T is a bounded operator on a Banach space (or an element of a Banach algebra) with ‖T‖ < 1, then I − T is invertible and its inverse is the series Σ T<sup>n</sup>; hence the invertible elements form an open set and the spectrum is closed and bounded by ‖T‖.",
      concepts: ["bounded-linear-operator", "banach-algebra", "spectrum"],
      year: 1877, who: "C. Neumann" },
    { id: "spectrum-nonempty-compact", name: "The spectrum is non-empty and compact", kind: "theorem", importance: 2, area: "operators", field: [47], msc: ["47A"], msc5: "47A10",
      proofs: [
        { id: "spectrum-nonempty-compact/liouville-s-theorem", name: "Liouville's theorem for the resolvent", premises: ["neumann-series", "ana:liouville-theorem", "hahn-banach-theorem"], methods: ["weak-holomorphy"], idea: "By the Neumann series the spectrum is closed and bounded and the resolvent (T − λ)<sup>−1</sup> is holomorphic off σ(T) and tends to 0 at infinity. If the spectrum were empty, for every bounded functional φ the entire function φ((T − λ)<sup>−1</sup>) would be bounded and tend to 0, hence vanish by Liouville's theorem; by Hahn–Banach the resolvent itself would be 0, which is absurd." },
      ],
      formula: String.raw`\emptyset \ne \sigma(T) \subseteq \{|\lambda| \le \|T\|\}`,
      text: "The spectrum of a bounded operator on a non-zero complex Banach space, or of an element of a complex Banach algebra with unit, is a non-empty compact subset of the disc of radius ‖T‖. Consequently a Banach division algebra over ℂ is ℂ (Gelfand–Mazur).",
      concepts: ["spectrum", "bounded-linear-operator", "banach-algebra"],
      year: 1941, who: "Gelfand" },
    { id: "spectral-radius-formula", name: "Spectral radius formula", kind: "theorem", importance: 2, area: "operators", field: [47], msc: ["47A"], msc5: "47A10",
      proofs: [
        { id: "spectral-radius-formula/laurent-expansion", name: "Laurent expansion of the resolvent at infinity", premises: ["spectrum-nonempty-compact", "ana:laurent-expansion", "uniform-boundedness-principle"], methods: ["weak-holomorphy"], idea: "λ<sup>n</sup> − T<sup>n</sup> factors through λ − T, so r(T)<sup>n</sup> ≤ ‖T<sup>n</sup>‖. Conversely the resolvent is holomorphic for |λ| > r(T) with Laurent series Σ T<sup>n</sup>λ<sup>−n−1</sup>; for each bounded functional the scalar series converges there, so the T<sup>n</sup>λ<sup>−n</sup> are weakly bounded and, by the uniform boundedness principle, bounded in norm, which gives lim sup ‖T<sup>n</sup>‖<sup>1/n</sup> ≤ r(T). For self-adjoint T, ‖T<sup>2</sup>‖ = ‖T‖<sup>2</sup>." },
      ],
      formula: String.raw`r(T) = \max_{\lambda \in \sigma(T)} |\lambda| = \lim_{n \to \infty} \|T^n\|^{1/n}`,
      text: "The spectral radius of an element T of a complex Banach algebra equals the limit of ‖T<sup>n</sup>‖<sup>1/n</sup>; for a normal operator on a Hilbert space (or a normal element of a C*-algebra) it equals ‖T‖.",
      concepts: ["spectrum", "banach-algebra", "normal-operator"],
      year: 1941, who: "Gelfand" },
    { id: "spectral-theorem-compact-operators", name: "Spectral theorem for compact self-adjoint operators", kind: "theorem", importance: 3, area: "operators", field: [47], msc: ["47B"], msc5: "47B07",
      proofs: [
        { id: "spectral-theorem-compact-operators/maximizing-the-quadratic-form", name: "Maximizing the quadratic form", premises: ["ana:cauchy-schwarz-inequality", "banach-alaoglu", "projection-theorem"], methods: ["cv:direct-method-method"], idea: "For self-adjoint T, ‖T‖ is the supremum of |⟨Tv, v⟩| on the unit sphere (Cauchy–Schwarz and polarization). A maximizing sequence has a weakly convergent subsequence (Banach–Alaoglu), which compactness of T turns into a norm-convergent image; the limit is an eigenvector for ±‖T‖. The orthogonal complement of an eigenvector is invariant, and one proceeds there (projection theorem)." },
      ],
      formula: String.raw`H = \ker T \oplus \widehat{\bigoplus_{\lambda \ne 0}} \ker(T - \lambda),\quad \dim \ker(T - \lambda) < \infty`,
      text: "A compact self-adjoint operator T on a Hilbert space H has an orthonormal basis of eigenvectors; the nonzero eigenvalues are real, have finite multiplicity and accumulate only at 0.",
      concepts: ["compact-operator", "self-adjoint-operator", "hilbert-space", "orthonormal-basis"],
      year: 1906, who: "Hilbert, Schmidt" },
    { id: "fredholm-alternative", name: "Fredholm alternative", kind: "theorem", importance: 3, area: "operators", field: [47], msc: ["47A"], msc5: "47A53",
      proofs: [
        { id: "fredholm-alternative/riesz-theory-of-compact", name: "Riesz theory of compact operators", premises: ["riesz-lemma"], idea: "The kernel of I − K has a compact unit ball, so it is finite-dimensional by Riesz's lemma; the range is closed. The chains of kernels of (I − K)<sup>n</sup> and of their ranges become stationary, since otherwise Riesz's lemma would give a sequence of unit vectors whose images under K have no convergent subsequence; this yields index 0." },
      ],
      formula: String.raw`\operatorname{ind}(I - K) = 0`,
      text: "For a compact operator K on a Banach space, I − K is a Fredholm operator of index 0: either (I − K)x = y has a unique solution for every y, or the homogeneous equation has non-trivial solutions, finitely many independent ones, and then the equation is solvable exactly for y annihilated by the solutions of the adjoint equation.",
      concepts: ["fredholm-operator", "compact-operator"],
      year: 1903, who: "Fredholm, F. Riesz" },
    { id: "spectral-theorem-self-adjoint", name: "Spectral theorem for bounded self-adjoint operators", kind: "theorem", importance: 4, area: "operators", field: [47], msc: ["47B"], msc5: "47B15",
      proofs: [
        { id: "spectral-theorem-self-adjoint/continuous-functional-calculus", name: "Continuous functional calculus and spectral measures", premises: ["apt:weierstrass-approximation-theorem", "spectral-radius-formula", "ana:riesz-markov-kakutani"], methods: ["density-argument", "functional-calculus-method"], idea: "For a real polynomial p, ‖p(T)‖ equals the maximum of |p| on σ(T) (spectral mapping and the spectral radius formula for self-adjoint elements), so p ↦ p(T) extends to C(σ(T)) by the Weierstrass approximation theorem. For each vector x, f ↦ ⟨f(T)x, x⟩ is a positive functional, hence a measure μ<sub>x</sub> by the Riesz–Markov–Kakutani theorem; polarization gives the spectral measure." },
      ],
      formula: String.raw`T = \int_{\sigma(T)} \lambda\, dE(\lambda)`,
      text: "Every bounded self-adjoint operator T on a Hilbert space is the integral of λ against a unique spectral measure E on its spectrum; equivalently T is unitarily equivalent to a multiplication operator on a space L<sup>2</sup>(μ). The same holds for normal operators with complex spectrum.",
      concepts: ["self-adjoint-operator", "spectral-measure", "spectrum"],
      year: 1906, who: "Hilbert, von Neumann, Stone" },
    { id: "spectral-theorem-unbounded", name: "Spectral theorem for unbounded self-adjoint operators", kind: "theorem", importance: 2, area: "operators", field: [47], msc: ["47B"], msc5: "47B25",
      proofs: [
        { id: "spectral-theorem-unbounded/reduction-to-bounded-operators", name: "Reduction to bounded operators (von Neumann)", premises: ["spectral-theorem-self-adjoint"], idea: "The operators (A + i)<sup>−1</sup> and (A − i)<sup>−1</sup> are bounded, commute and are adjoint to each other; their real and imaginary parts are commuting bounded self-adjoint operators, and the spectral theorem for them (applied to the C*-algebra they generate) gives a common spectral measure, which is transported to A by λ ↦ 1/(λ + i)." },
      ],
      formula: String.raw`A = \int_{\mathbb R} \lambda\, dE(\lambda)`,
      text: "Every self-adjoint operator A on a Hilbert space, bounded or not, has a unique projection-valued measure E on ℝ with A = ∫ λ dE(λ); hence functions f(A) such as e<sup>−itA</sup> are defined.",
      concepts: ["unbounded-self-adjoint-operator", "spectral-measure"],
      year: 1929, who: "von Neumann; Stone (1932)" },
    { id: "stone-theorem", name: "Stone's theorem on one-parameter unitary groups", kind: "theorem", importance: 2, area: "operators", field: [47, 81], msc: ["47D", "81Q"], msc5: "47D03",
      proofs: [
        { id: "stone-theorem/generator-and-spectral", name: "Generator and spectral calculus", premises: ["spectral-theorem-unbounded"], methods: ["functional-calculus-method"], idea: "For self-adjoint A, e<sup>itA</sup> is defined by the spectral theorem, and strong continuity follows from dominated convergence in the spectral measure. Conversely the generator of U is densely defined (Gårding's smoothed vectors ∫ f(t) U(t)ψ dt) and symmetric, and (A ± i)<sup>−1</sup> are given by the Laplace transforms ∓i∫<sub>0</sub><sup>∞</sup> e<sup>−t</sup> U(±t) dt, so A is self-adjoint." },
      ],
      formula: String.raw`U(t) = e^{itA},\quad A\psi = \lim_{t \to 0} \frac{U(t)\psi - \psi}{i t}`,
      text: "The strongly continuous one-parameter unitary groups on a Hilbert space correspond one-to-one to the self-adjoint operators A, by U(t) = e<sup>itA</sup>; A is the generator, defined on the vectors where the limit shown exists.",
      concepts: ["one-parameter-unitary-group", "unbounded-self-adjoint-operator"],
      year: 1932, who: "Stone; von Neumann" },
    { id: "kato-rellich", name: "Kato–Rellich theorem", kind: "theorem", importance: 2, area: "operators", field: [47, 81], msc: ["47A", "81Q"], msc5: "47A55",
      proofs: [
        { id: "kato-rellich/resolvent-by-a-neumann-series", name: "Resolvent by a Neumann series", premises: ["neumann-series"], idea: "For large μ the operator V(A ± iμ)<sup>−1</sup> has norm at most a + b/μ < 1, so 1 + V(A ± iμ)<sup>−1</sup> is invertible by the Neumann series. Then A + V ± iμ = (1 + V(A ± iμ)<sup>−1</sup>)(A ± iμ) is onto, and a symmetric operator with this property is self-adjoint." },
      ],
      formula: String.raw`\|V\psi\| \le a\|A\psi\| + b\|\psi\|,\ a < 1 \;\Rightarrow\; (A + V)^* = A + V \text{ on } D(A)`,
      text: "If A is self-adjoint and V symmetric with D(V) ⊇ D(A) and relative bound a < 1 as shown, then A + V is self-adjoint on D(A).",
      concepts: ["unbounded-self-adjoint-operator"],
      year: 1951, who: "Rellich (1939); Kato" },
    { id: "invariant-subspace-problem", name: "Invariant subspace problem", kind: "conjecture", importance: 3, area: "operators", field: [47], msc: ["47A"], msc5: "47A15",
      proofs: [],
      formula: String.raw`T(M) \subseteq M,\quad 0 \ne M \ne H`,
      text: "Every bounded operator on a complex separable Hilbert space of infinite dimension has a non-trivial closed invariant subspace. It holds for compact operators (Aronszajn and Smith 1954) and for operators commuting with a non-zero compact operator (Lomonosov 1973); on some Banach spaces it fails (Enflo 1987, Read 1985).",
      concepts: ["invariant-subspace", "hilbert-space", "bounded-linear-operator"],
      year: 1935, who: "von Neumann" },
    // ------------------------------------------------------------ added for todo B119 (6 November 2026)
    { id: "sobolev-embedding-theorem", name: "Sobolev embedding theorem", kind: "theorem", importance: 3, area: "function-spaces", field: [46], msc: ["46E"], msc5: "46E35",
      proofs: [
        { id: "sobolev-embedding-theorem/gns-and-morrey", name: "Gagliardo–Nirenberg–Sobolev and Morrey", premises: ["gagliardo-nirenberg-sobolev", "morrey-inequality"], idea: "For kp < n the Gagliardo–Nirenberg–Sobolev inequality, applied k times to the derivatives, gives the embedding into L<sup>q</sup>; for kp > n the first part lowers the order until Morrey's inequality gives Hölder continuity." },
      ],
      formula: String.raw`W^{k,p}(\mathbb R^n) \hookrightarrow L^q,\ \tfrac1q = \tfrac1p - \tfrac kn,\quad W^{k,p}(\mathbb R^n) \hookrightarrow C^{r,\alpha},\ r + \alpha = k - \tfrac np`,
      text: "If kp < n, the Sobolev space W<sup>k,p</sup>(ℝ<sup>n</sup>) embeds continuously into L<sup>q</sup> with the exponent q shown; if kp > n (and k − n/p is not an integer), its functions are Hölder continuous with the exponents shown. The same holds on bounded Lipschitz domains, where the embeddings into smaller exponents are compact (Rellich–Kondrachov).",
      concepts: ["sobolev-space", "lp-space", "holder-space"], year: 1938, who: "Sobolev; Gagliardo, Nirenberg (1958), Morrey (1940)" },
    { id: "riesz-thorin-theorem", name: "Riesz–Thorin interpolation theorem", kind: "theorem", importance: 3, area: "banach", field: [46], msc: ["46B"], msc5: "46B70",
      proofs: [
        { id: "riesz-thorin-theorem/three-lines", name: "Thorin's complex interpolation", premises: ["ana:maximum-modulus-principle", "ana:holder-inequality"], methods: ["complex-interpolation"], idea: "For simple functions f and g the pairing ∫ T(f<sub>z</sub>) g<sub>z</sub>, with exponents depending linearly on a complex parameter z in the strip 0 ≤ Re z ≤ 1, is a bounded holomorphic function; Hadamard's three-lines lemma, a form of the maximum modulus principle, interpolates its bounds on the two boundary lines, and duality via Hölder's inequality gives the operator norm." },
      ],
      formula: String.raw`\|T\|_{L^{p_\theta} \to L^{q_\theta}} \le M_0^{1-\theta} M_1^\theta,\quad \tfrac1{p_\theta} = \tfrac{1-\theta}{p_0} + \tfrac\theta{p_1}`,
      text: "A linear operator bounded from L<sup>p<sub>0</sub></sup> to L<sup>q<sub>0</sub></sup> with norm M<sub>0</sub> and from L<sup>p<sub>1</sub></sup> to L<sup>q<sub>1</sub></sup> with norm M<sub>1</sub> is bounded between the intermediate spaces with the bound shown, for 0 < θ < 1 and q<sub>θ</sub> defined like p<sub>θ</sub>. It gives the Hausdorff–Young and Young inequalities and began the theory of interpolation of operators.",
      concepts: ["lp-space", "bounded-linear-operator"], year: 1939, who: "M. Riesz (1927); Thorin (1939)" },
    { id: "krein-milman-theorem", name: "Krein–Milman theorem", kind: "theorem", importance: 3, area: "banach", field: [46], msc: ["46A"], msc5: "46A55",
      proofs: [
        { id: "krein-milman-theorem/extreme-subsets-and-separation", name: "Minimal extreme subsets and separation", premises: ["hahn-banach-theorem", "st:zorn-lemma"], methods: ["st:zorn-argument", "separation-argument"], idea: "By Zorn's lemma every compact extreme subset contains a minimal one, and the Hahn–Banach theorem shows that a minimal one is a single point, an extreme point. If a point of K lay outside the closed convex hull of the extreme points, a continuous functional separating them (Hahn–Banach) would attain its maximum on K on a compact extreme subset without extreme points." },
      ],
      formula: String.raw`K = \overline{\operatorname{conv}}\, \operatorname{ext} K`,
      text: "A compact convex subset K of a Hausdorff locally convex space is the closed convex hull of its extreme points; in particular a nonempty one has extreme points. It generalizes Minkowski's theorem in finite dimensions and is used for the existence of pure states, ergodic measures and extremal representations.",
      concepts: ["locally-convex-space", "geo:extreme-point", "geo:convex-hull", "top:compact-space"], year: 1940, who: "Krein, Milman" },
    { id: "schauder-fixed-point-theorem", name: "Schauder fixed-point theorem", kind: "theorem", importance: 3, area: "operators", field: [47], msc: ["47H"], msc5: "47H10",
      proofs: [
        { id: "schauder-fixed-point-theorem/schauder-projection", name: "Schauder projection onto finite dimensions", premises: ["top:brouwer-fixed-point-theorem"], methods: ["top:compactness-argument"], idea: "For ε > 0 the compact image f(K) has a finite ε-net; the Schauder projection onto the convex hull of the net moves points by less than ε, and composing it with f gives a map of a finite-dimensional compact convex set to itself, which has a fixed point by Brouwer's theorem. These ε-fixed points have a convergent subsequence whose limit is a fixed point." },
      ],
      formula: String.raw`f(x) = x`,
      text: "Every continuous map f of a nonempty closed convex subset K of a Banach space into itself with relatively compact image f(K) has a fixed point (Schauder 1930; Tychonoff 1935 for compact convex sets in locally convex spaces). With the Leray–Schauder degree it is a main tool for existence theorems of nonlinear differential equations.",
      concepts: ["banach-space", "geo:convex-set", "top:compact-space"], year: 1930, who: "Schauder; Tychonoff (1935)" },
    { id: "hille-yosida-theorem", name: "Hille–Yosida theorem", kind: "theorem", importance: 3, area: "operators", field: [47], msc: ["47D"], msc5: "47D06",
      proofs: [
        { id: "hille-yosida-theorem/yosida-approximation", name: "Yosida approximation", premises: [], idea: "Necessity: the resolvent is the Laplace transform ∫<sub>0</sub><sup>∞</sup> e<sup>−λt</sup>T(t) dt of the semigroup, of norm at most 1/λ. Sufficiency: the bounded Yosida approximations A<sub>λ</sub> = λA(λ − A)<sup>−1</sup> converge to A on its domain, and the exponentials e<sup>tA<sub>λ</sub></sup>, given by the exponential series, are contractions that converge strongly to the semigroup.", fromDefinitions: true },
      ],
      formula: String.raw`\|(\lambda - A)^{-1}\| \le \tfrac1\lambda \ (\lambda > 0)`,
      text: "A closed, densely defined operator A on a Banach space generates a strongly continuous semigroup of contractions exactly when every λ > 0 lies in its resolvent set with the resolvent bound shown. It turns evolution equations u′ = Au, such as the heat equation, into questions about the resolvent; the Lumer–Phillips theorem restates it for dissipative operators.",
      concepts: ["c0-semigroup", "spectrum", "banach-space"], year: 1948, who: "Hille, Yosida" },
    { id: "bicommutant-theorem", name: "Von Neumann's bicommutant theorem", kind: "theorem", importance: 3, area: "algebras", field: [46], msc: ["46L"], msc5: "46L10",
      proofs: [
        { id: "bicommutant-theorem/projection-onto-orbit-closure", name: "Projection onto the closure of an orbit", premises: ["projection-theorem"], idea: "For a vector ξ the orthogonal projection P onto the closure of Mξ commutes with M, so every T in M'' commutes with P and Tξ lies in the closure of Mξ. Applying this to the diagonal action of M on the direct sum of n copies of H shows that T is a strong limit of elements of M." },
      ],
      formula: String.raw`M'' = \overline{M}^{\,\mathrm{SOT}} = \overline{M}^{\,\mathrm{WOT}}`,
      text: "For a unital *-algebra M of bounded operators on a Hilbert space, its double commutant M″ equals its closure in the strong and in the weak operator topology. So the algebraic and the topological definition of a von Neumann algebra agree.",
      concepts: ["von-neumann-algebra", "bounded-linear-operator", "hilbert-space"], year: 1930, who: "von Neumann" },
    { id: "gelfand-naimark-noncommutative", name: "Gelfand–Naimark theorem (general case) and GNS construction", kind: "theorem", importance: 3, area: "algebras", field: [46], msc: ["46L"], msc5: "46L05",
      proofs: [
        { id: "gelfand-naimark-noncommutative/gns-construction", name: "GNS construction", premises: ["hahn-banach-theorem", "gelfand-naimark"], idea: "Each state φ gives the inner product ⟨x, y⟩ = φ(y*x); dividing out the null vectors and completing yields a Hilbert space on which the algebra acts by left multiplication (Gelfand–Naimark–Segal). By the commutative case, applied to the C*-algebra generated by x*x, and Hahn–Banach there is a state with φ(x*x) = ‖x‖<sup>2</sup>, so the direct sum of these representations is isometric." },
      ],
      formula: String.raw`A \cong \pi(A) \subseteq B(H)`,
      text: "Every C*-algebra A is isometrically *-isomorphic to a norm-closed *-subalgebra of the bounded operators on some Hilbert space H. Every state φ gives a cyclic representation (π<sub>φ</sub>, H<sub>φ</sub>, ξ<sub>φ</sub>) with φ(x) = ⟨π<sub>φ</sub>(x)ξ<sub>φ</sub>, ξ<sub>φ</sub>⟩.",
      concepts: ["c-star-algebra", "c-star-state", "hilbert-space"], year: 1943, who: "Gelfand, Naimark; Segal (1947)" },
    { id: "dvoretzky-theorem", name: "Dvoretzky's theorem", kind: "theorem", importance: 2, area: "banach", field: [46], msc: ["46B"], msc5: "46B07",
      proofs: [
        { id: "dvoretzky-theorem/concentration-of-measure", name: "Concentration of measure on the sphere", premises: [], methods: ["pr:concentration-method", "co:probabilistic-method"], idea: "Milman's proof: the norm, as a Lipschitz function on the Euclidean unit sphere of a suitable position of the space, is concentrated near its median by Lévy's isoperimetric inequality; a net argument then finds a random subspace of dimension of order ε<sup>2</sup> log n on which the norm is almost constant (concentration of measure outside these graphs).", foundation: true },
      ],
      formula: String.raw`d(E, \ell_2^k) \le 1 + \varepsilon,\quad k \ge c(\varepsilon) \log n`,
      text: "For every ε > 0 there is c(ε) > 0 such that every n-dimensional normed space has a subspace E of dimension k ≥ c(ε) log n whose Banach–Mazur distance to the k-dimensional Euclidean space is at most 1 + ε. So every infinite-dimensional Banach space contains almost Euclidean subspaces of every finite dimension (Grothendieck's question).",
      concepts: ["normed-space", "inner-product-space"], year: 1961, who: "Dvoretzky; Milman (1971)" },
    { id: "enflo-basis-problem", name: "Enflo's solution of the basis problem", kind: "theorem", importance: 2, area: "banach", field: [46], msc: ["46B"], msc5: "46B15",
      proofs: [
        { id: "enflo-basis-problem/space-without-approximation-property", name: "A space without the approximation property", premises: [], idea: "Enflo constructs a closed subspace of c<sub>0</sub> in which no sequence of finite-rank operators converges to the identity uniformly on compact sets, by a combinatorial construction of finite blocks with incompatible approximate identities; a space with a Schauder basis would have such a sequence.", fromDefinitions: true },
      ],
      text: "There is a separable Banach space without a Schauder basis, indeed without the approximation property. This answered Banach's basis problem and Grothendieck's approximation problem; Mazur had offered a live goose for the solution (problem 153 of the Scottish Book).",
      concepts: ["schauder-basis", "banach-space"], year: 1973, who: "Enflo" },
    { id: "kadison-singer-theorem", name: "Kadison–Singer problem (Marcus–Spielman–Srivastava)", kind: "theorem", importance: 2, area: "algebras", field: [46], msc: ["46L"], msc5: "46L05",
      proofs: [
        { id: "kadison-singer-theorem/interlacing-polynomials", name: "Interlacing families of polynomials", premises: [], idea: "Marcus, Spielman and Srivastava prove Weaver's equivalent discrepancy statement for sums of rank-one positive matrices with the method of interlacing families: the expected characteristic polynomial of a random partition has real roots, a barrier argument bounds its largest root, and some partition has a characteristic polynomial with an equally small largest root (method outside these graphs).", foundation: true },
      ],
      text: "Every pure state on the algebra of diagonal operators on ℓ<sup>2</sup>(ℕ) extends to a unique state on the algebra of all bounded operators. The problem of Kadison and Singer (1959) was equivalent to questions in frame theory, signal processing and Banach space theory and was solved in 2013.",
      concepts: ["c-star-state", "von-neumann-algebra", "hilbert-space"], year: 2013, who: "Marcus, Spielman, Srivastava; Kadison, Singer (1959)" },
    { id: "riesz-schauder-theorem", name: "Riesz–Schauder theorem", kind: "theorem", importance: 2, area: "operators", field: [47], msc: ["47B"], msc5: "47B07",
      proofs: [
        { id: "riesz-schauder-theorem/fredholm-alternative-for-each-lambda", name: "Fredholm alternative for each λ", premises: ["fredholm-alternative", "riesz-lemma"], idea: "For λ ≠ 0 the operator I − K/λ has index 0, so λ is either an eigenvalue of finite multiplicity or in the resolvent set. If infinitely many eigenvalues had modulus at least ε, eigenvectors for them would give, by the argument of Riesz's lemma, unit vectors whose images under K have no convergent subsequence." },
      ],
      formula: String.raw`\sigma(K) \setminus \{0\} = \{\lambda_1, \lambda_2, \dots\},\quad \lambda_n \to 0`,
      text: "The spectrum of a compact operator K on an infinite-dimensional Banach space consists of 0 and at most countably many eigenvalues of finite multiplicity, which can accumulate only at 0.",
      concepts: ["compact-operator", "spectrum"], year: 1930, who: "F. Riesz (1918), Schauder (1930)" },
    { id: "atkinson-theorem", name: "Atkinson's theorem", kind: "theorem", importance: 2, area: "operators", field: [47], msc: ["47A"], msc5: "47A53",
      proofs: [
        { id: "atkinson-theorem/inverse-modulo-compact", name: "Inverse modulo compact operators", premises: ["fredholm-alternative", "open-mapping-theorem"], idea: "A Fredholm operator restricted to a complement of its kernel is a bijection onto its closed range, with bounded inverse by the open mapping theorem; extending this inverse by 0 gives an inverse up to finite-rank operators. Conversely, if QT = I − K<sub>1</sub> and TQ = I − K<sub>2</sub> with K<sub>i</sub> compact, the Fredholm alternative for I − K<sub>i</sub> makes the kernel of T finite-dimensional and its range closed of finite codimension." },
      ],
      formula: String.raw`T \text{ Fredholm} \iff QT - I,\ TQ - I \text{ compact}`,
      text: "A bounded operator T between Banach spaces is a Fredholm operator exactly when it is invertible modulo compact operators, that is, when a bounded Q exists with the property shown. Consequently Fredholm operators form an open set, and the index is invariant under compact perturbations.",
      concepts: ["fredholm-operator", "compact-operator"], year: 1951, who: "Atkinson" },
    { id: "weyl-essential-spectrum", name: "Weyl's theorem on the essential spectrum", kind: "theorem", importance: 2, area: "operators", field: [47], msc: ["47A"], msc5: "47A55",
      proofs: [
        { id: "weyl-essential-spectrum/compact-perturbation-of-fredholm", name: "Compact perturbations of Fredholm operators", premises: ["atkinson-theorem"], idea: "For a self-adjoint operator a point λ lies outside the essential spectrum exactly when T − λ is Fredholm. By Atkinson's theorem T − λ is Fredholm exactly when it is invertible modulo compact operators, which does not change when the compact operator K is added." },
      ],
      formula: String.raw`\sigma_{\mathrm{ess}}(T + K) = \sigma_{\mathrm{ess}}(T)`,
      text: "Adding a compact self-adjoint operator K does not change the essential spectrum of a bounded self-adjoint operator T (Weyl 1909); for arbitrary bounded operators the same holds for the set of λ where T − λ is not Fredholm. In quantum mechanics it shows that the continuous spectrum of a Schrödinger operator is that of the free operator when the potential decays.",
      concepts: ["mp:essential-spectrum", "compact-operator"], year: 1909, who: "Weyl" },
    { id: "closed-range-theorem", name: "Closed range theorem", kind: "theorem", importance: 2, area: "operators", field: [47], msc: ["47A"], msc5: "47A05",
      proofs: [
        { id: "closed-range-theorem/open-mapping-and-annihilators", name: "Open mapping and annihilators", premises: ["open-mapping-theorem", "hahn-banach-theorem"], idea: "The Hahn–Banach theorem identifies the closure of the range of T with the annihilator of the kernel of T′; if the range is closed, the open mapping theorem gives a bounded inverse on it, from which the range of T′ is closed, and the converse runs through the same estimates." },
      ],
      formula: String.raw`\operatorname{ran} T = (\ker T')_\perp`,
      text: "For a closed densely defined operator T between Banach spaces the following are equivalent: the range of T is closed, the range of the adjoint T′ is closed, and the range of T is the annihilator of the kernel of T′ as shown (Banach 1932). So Tx = y is solvable exactly when y is annihilated by all solutions of the adjoint homogeneous equation.",
      concepts: ["bounded-linear-operator", "adjoint-operator", "dual-space"], year: 1932, who: "Banach" },
    { id: "lomonosov-theorem", name: "Lomonosov's invariant subspace theorem", kind: "theorem", importance: 2, area: "operators", field: [47], msc: ["47A"], msc5: "47A15",
      proofs: [
        { id: "lomonosov-theorem/schauder-fixed-point", name: "Schauder fixed point for a nonlinear map", premises: ["schauder-fixed-point-theorem"], idea: "If the commutant of T had no non-trivial invariant subspace, the translates of a small ball by the operators of the commutant would cover a compact set, and a partition of unity gives a continuous map that Schauder's fixed-point theorem turns into an operator of the commutant with an eigenvector; its eigenspace is invariant under T." },
      ],
      text: "If a bounded operator T on a complex Banach space of infinite dimension commutes with a non-zero compact operator, then T has a non-trivial closed invariant subspace, and indeed one that is invariant under all operators commuting with T.",
      concepts: ["invariant-subspace", "compact-operator", "bounded-linear-operator"], year: 1973, who: "Lomonosov" },
    { id: "mazur-ulam-theorem", name: "Mazur–Ulam theorem", kind: "theorem", importance: 2, area: "banach", field: [46], msc: ["46B"], msc5: "46B04",
      proofs: [
        { id: "mazur-ulam-theorem/reflections-at-midpoints", name: "Reflections at midpoints", premises: [], idea: "The midpoint of x and y is characterized metrically by iterating reflections in it (Väisälä's proof), so a surjective isometry maps midpoints to midpoints; with continuity this makes f − f(0) additive and ℝ-linear.", fromDefinitions: true },
      ],
      formula: String.raw`f(x) - f(0) \text{ linear}`,
      text: "Every surjective isometry f between real normed spaces is affine, that is, f − f(0) is linear. Over the complex numbers this fails (complex conjugation on ℂ).",
      concepts: ["normed-space", "la:linear-map"], year: 1932, who: "Mazur, Ulam" },
    { id: "lieb-concavity", name: "Lieb's concavity theorem", kind: "theorem", importance: 2, foundation: true, area: "operators", field: [47, 15], msc: ["47A", "15A"], msc5: "47A63",
      proofs: [
        { id: "lieb-concavity/operator-concavity-ando", name: "Operator concavity of the weighted geometric mean (Ando)", premises: [], idea: "Ando writes tr(K*A<sup>p</sup>KB<sup>1−p</sup>) as ⟨K, L<sub>A</sub><sup>p</sup>R<sub>B</sub><sup>1−p</sup>K⟩ with the commuting operators L<sub>A</sub> (left multiplication by A) and R<sub>B</sub> (right multiplication by B) on the space of matrices with the Hilbert–Schmidt inner product, and shows that (X, Y) ↦ X<sup>p</sup>Y<sup>1−p</sup> is jointly concave on commuting positive operators, using Löwner's theory of operator monotone functions; Lieb's original proof used complex interpolation. Matrix analysis lies outside these graphs.", foundation: true, year: 1979, who: "Ando" },
      ],
      formula: String.raw`(A, B) \mapsto \operatorname{tr}\bigl(K^{*} A^{p} K B^{1-p}\bigr) \text{ jointly concave},\quad 0 \le p \le 1`,
      text: "For every complex matrix K and 0 ≤ p ≤ 1 the function (A, B) ↦ tr(K*A<sup>p</sup>KB<sup>1−p</sup>) is jointly concave on pairs of positive semidefinite matrices; this proved the Wigner–Yanase–Dyson conjecture. In the same paper Lieb showed that A ↦ tr exp(H + log A) is concave on positive definite matrices. Each implies the joint convexity of the quantum relative entropy.",
      concepts: ["la:positive-definite", "la:matrix-trace"],
      year: 1973, who: "Elliott Lieb" },
  ],
};
