// Data of the theorem graph (theorems.html): theorems, lemmas, corollaries and conjectures of model theory, MSC 2020
// 03C. In English. Moved on 4 November 2026 from ../../logic/data/theorem-graph.js (user: model theory is
// an area of its own); all fields are unchanged, except that `area` is now one of the groupings in `groupAreas` (one sector each; the
// five-character classes of `msc5` grouped) instead of the single class 03C.
//
// Model: every theorem has a list `proofs` of proof objects; the first is the standard textbook proof, the others are
// further proofs (see below and graphs/CLAUDE.md). `foundation: true` marks general tools and results resting on theory
// outside these graphs; `fromDefinitions: true` marks a proof that uses only definitions and axioms of its area and no
// theorem. `concepts` are ids of data/concepts.js or carry the prefix of another folder.
//
// References to other folders: logic "lo:", computability "cc:", set theory "st:", field theory "ft:", Galois theory "gal:" and others.
// Prefix for references from other folders: "mt:<id>".
// Sources: Marker, Model Theory: An Introduction (2002); Hodges, Model Theory (1993); Tent and Ziegler, A Course in Model
// Theory (2012); Enderton, A Mathematical Introduction to Logic (2nd ed. 2001). Not checked by a specialist.
// Checked by ../../tests/check-theorems.js.

// Proofs as objects (6 November 2026; graphs/CLAUDE.md): every theorem has a list `proofs` of objects { id, name,
// premises, idea, year?, who?, fromDefinitions?, foundation?, specialCaseOf? }. The first entry is the standard proof
// (the usual short textbook proof), the others are further essentially different proofs, most important first and never
// circular; conjectures and axioms have `proofs: []`. `id` is "<theorem id>/<slug>", unique, stable and usable in
// addresses. On a proof, `fromDefinitions: true` means that it uses only definitions and axioms of the area,
// `foundation: true` that it rests on theory outside these graphs (both only without premises). On the theorem,
// `foundation: true` marks a general tool or foundation of the area: the cards draw it dashed and do not expand its
// premises.

window.MT_THEOREMS = {
  title: "Theorems of model theory",

  // areas: as in the concept graph of the folder (same sectors and colours)
  areas: {
    basic: "Results from other areas without a home folder yet",
    basics: "03C07, 03C13, 03C40, 03C62, 03C95 Structures, theories and models",
    classification: "03C15–03C50 Ultraproducts, categoricity, stability and saturation",
    tame: "03C10, 03C60, 03C64 Quantifier elimination, algebraic and o-minimal structures",
  },
  groupAreas: ["basics", "classification", "tame"],

  kinds: { axiom: "Axiom", theorem: "Theorem", lemma: "Lemma", corollary: "Corollary", conjecture: "Conjecture" },

  theorems: [
    // ------------------------------------------------------------ 03C07, 03C13, 03C40, 03C62, 03C95 Structures, theories and models
    { id: "trakhtenbrot-theorem", name: "Trakhtenbrot's theorem", kind: "theorem", importance: 2, area: "basics", field: [3], msc: ["03C"], msc5: "03C13",
      proofs: [
        { id: "trakhtenbrot-theorem/finite-computations-as-finite", name: "Finite computations as finite models", premises: ["cc:halting-problem-undecidable"], methods: ["cc:reduction"], idea: "For each machine e one writes a sentence that has a finite model exactly when e halts on the empty tape, the model encoding the finite computation. So finite satisfiability is c.e. but not decidable, and its complement, finite validity of the negation, is not c.e." },
      ],
      formula: String.raw`\{ \sigma : \sigma \text{ true in all finite structures} \} \text{ not c.e.}`,
      text: "For a signature with at least one binary relation symbol, the set of sentences true in all finite structures is not computably enumerable; there is no complete proof calculus for finite structures.",
      concepts: ["lo:valid-formula", "cc:computably-enumerable-set", "cc:halting-problem"], year: 1950, who: "Trakhtenbrot" },
    { id: "compactness-theorem", name: "Compactness theorem", kind: "theorem", importance: 4, area: "basics", field: [3], msc: ["03C"], msc5: "03C07",
      proofs: [
        { id: "compactness-theorem/finiteness-of-proofs", name: "Finiteness of proofs", premises: ["lo:soundness-theorem", "lo:goedel-completeness"], idea: "If every finite subset has a model, every finite subset is consistent by soundness. A proof of a contradiction from T uses only finitely many axioms, so T is consistent and has a model by the completeness theorem.", year: 1930, who: "Gödel" },
        { id: "compactness-theorem/ultraproducts", name: "Ultraproducts", premises: ["los-theorem", "st:ultrafilter-lemma"], methods: ["ultraproduct-method"], year: 1962, who: "Frayne, Morel, Scott; Kochen",
          idea: "Take a model of each finite subset Δ; on the set I of finite subsets the sets {Δ : Δ ⊇ Δ<sub>0</sub>} have the finite intersection property and extend to an ultrafilter. By Łoś's theorem the ultraproduct of the models satisfies every axiom of T." },
      ],
      formula: String.raw`T_0 \text{ has a model } (T_0 \subseteq T \text{ finite}) \;\Rightarrow\; T \text{ has a model}`,
      text: "A first-order theory has a model if every finite subset of it has a model. Consequences: theories with arbitrarily large finite models have infinite models, and finiteness, torsion or being well-ordered cannot be expressed by first-order theories.",
      concepts: ["model", "lo:theory"], year: 1930, who: "Gödel (countable); Malcev (1936)" },
    { id: "tarski-vaught-test", name: "Tarski–Vaught test", kind: "lemma", importance: 2, area: "basics", field: [3], msc: ["03C"], msc5: "03C07",
      proofs: [
        { id: "tarski-vaught-test/induction-on-formulas", name: "Induction on formulas", premises: [], methods: ["lo:structural-induction"], idea: "Induction on formulas: atomic formulas and connectives are preserved by any substructure, and the condition handles the existential quantifier.", fromDefinitions: true },
      ],
      formula: String.raw`\mathcal M \models \varphi[\bar a, b] \;\Rightarrow\; \mathcal M \models \varphi[\bar a, b'],\ b' \in A`,
      text: "A substructure 𝒜 of ℳ is an elementary substructure exactly when, for every formula φ(x̄, y) and every tuple ā from A, if some element b of M satisfies φ(ā, y) in ℳ, then some element b′ of A does.",
      concepts: ["elementary-substructure", "substructure", "satisfaction"], year: 1957, who: "Tarski, Vaught" },
    { id: "lowenheim-skolem", name: "Löwenheim–Skolem theorem", kind: "theorem", importance: 4, area: "basics", field: [3], msc: ["03C"], msc5: "03C07",
      proofs: [
        { id: "lowenheim-skolem/skolem-functions", name: "Skolem functions", premises: ["tarski-vaught-test", "st:axiom-of-choice"], idea: "Choose Skolem functions for all formulas with the axiom of choice and close X under them in countably many steps; the closure is countable and satisfies the Tarski–Vaught test.", year: 1920, who: "Skolem" },
      ],
      formula: String.raw`\mathcal N \preceq \mathcal M,\quad X \subseteq N,\quad |N| \le |X| + |L| + \aleph_0`,
      text: "Every structure ℳ for a countable language has a countable elementary substructure containing any given countable subset X (downward Löwenheim–Skolem theorem); in general one of cardinality at most |X| + |L| + ℵ<sub>0</sub>. Consequence (Skolem's paradox): if ZFC is consistent, it has a countable model.",
      concepts: ["elementary-substructure", "model", "lo:formula", "skolem-function", "st:countable-set"], year: 1920, who: "Löwenheim (1915), Skolem" },
    { id: "upward-lowenheim-skolem", name: "Upward Löwenheim–Skolem theorem", kind: "theorem", importance: 2, area: "basics", field: [3], msc: ["03C"], msc5: "03C07",
      proofs: [
        { id: "upward-lowenheim-skolem/many-new-constants", name: "Many new constants", premises: ["compactness-theorem", "lowenheim-skolem"], methods: ["compactness-method"], idea: "Add to the elementary diagram of ℳ (all sentences true in ℳ with names for its elements) κ new constants that are pairwise different. Every finite subset has a model, ℳ itself, so by compactness the whole set has a model; it has an elementary substructure of cardinality κ containing the new constants and the elements of M (downward Löwenheim–Skolem).", year: 1928, who: "Tarski" },
      ],
      formula: String.raw`\mathcal M \preceq \mathcal N,\quad |N| = \kappa \ \ (\kappa \ge |M| + |L|)`,
      text: "Every infinite structure ℳ has elementary extensions of every cardinality κ ≥ |M| + |L|. So no first-order theory with an infinite model determines its models up to isomorphism.",
      concepts: ["elementary-embedding", "model", "st:cardinal-number"], year: 1928, who: "Tarski; Malcev (1936)" },
    { id: "lindstrom-theorem", name: "Lindström's theorem", kind: "theorem", importance: 3, area: "basics", field: [3], msc: ["03C"], msc5: "03C95",
      proofs: [
        { id: "lindstrom-theorem/partial-isomorphisms-coded", name: "Partial isomorphisms coded in a stronger logic", premises: ["compactness-theorem", "lowenheim-skolem"], methods: ["compactness-method", "back-and-forth"], idea: "If a sentence of the stronger logic were not first-order expressible, one could find structures that agree up to every finite quantifier rank but are separated by it. Coding the finite back-and-forth systems between them in the stronger logic, compactness yields a model with an infinite back-and-forth chain, and Löwenheim–Skolem a countable one, in which the two structures are isomorphic, a contradiction." },
      ],
      formula: String.raw`\mathcal L \supseteq \mathrm{FO},\ \text{compact},\ \text{L\"owenheim--Skolem} \;\Rightarrow\; \mathcal L \equiv \mathrm{FO}`,
      text: "First-order logic is a maximal logic with the compactness theorem and the downward Löwenheim–Skolem property: every regular logic extending it that has both properties expresses no more classes of structures.",
      concepts: ["lo:formula", "model"], year: 1969, who: "Lindström" },
    { id: "nonstandard-models-exist", name: "Existence of nonstandard models of arithmetic", kind: "corollary", importance: 2, area: "basics", field: [3], msc: ["03C"], msc5: "03C62",
      proofs: [
        { id: "nonstandard-models-exist/a-constant-above-all-numerals", name: "A constant above all numerals", premises: ["compactness-theorem"], methods: ["compactness-method"], idea: "Every finite subset of the theory shown is satisfied in ℕ by interpreting c as a large number; by compactness the whole theory has a model, countable by the completeness theorem, in which c is larger than every standard number." },
      ],
      formula: String.raw`\operatorname{Th}(\mathbb N) \cup \{ c > \underline n : n \in \mathbb N \}`,
      text: "True arithmetic, and so Peano arithmetic, has countable models that are not isomorphic to ℕ; they contain infinite elements.",
      concepts: ["nonstandard-model", "lo:true-arithmetic"], year: 1934, who: "Skolem" },
    { id: "tennenbaum-theorem", name: "Tennenbaum's theorem", kind: "theorem", importance: 2, area: "basics", field: [3], msc: ["03C"], msc5: "03C62",
      proofs: [
        { id: "tennenbaum-theorem/coding-an-inseparable-pair", name: "Coding an inseparable pair", premises: ["cc:recursively-inseparable"], idea: "Take disjoint c.e. sets A and B that no decidable set separates. In a nonstandard model an element c codes, via divisibility by the n-th prime, a set that contains A and is disjoint from B (overspill). If + were computable, one could compute from c whether p<sub>n</sub> divides c by computing c modulo p<sub>n</sub> with repeated addition, which would give a decidable separating set." },
      ],
      formula: String.raw`\mathcal M \models \mathrm{PA} \text{ countable, nonstandard} \;\Rightarrow\; +^{\mathcal M}, \cdot^{\mathcal M} \text{ not computable}`,
      text: "In no countable nonstandard model of Peano arithmetic, with domain ℕ, is addition or multiplication computable. ℕ is the only computable model of PA.",
      concepts: ["nonstandard-model", "cc:computable-function", "lo:peano-arithmetic"], year: 1959, who: "Tennenbaum" },
    { id: "craig-interpolation", name: "Craig's interpolation theorem", kind: "theorem", importance: 3, area: "basics", field: [3], msc: ["03C"], msc5: "03C40",
      proofs: [
        { id: "craig-interpolation/maehara-s-method-on-cut-free", name: "Maehara's method on cut-free derivations", premises: ["lo:cut-elimination"], methods: ["lo:structural-induction"], idea: "Split each sequent of a cut-free derivation into a part coming from φ and a part coming from ψ, and construct the interpolant by induction from the axioms down, rule by rule.", year: 1960, who: "Maehara" },
        { id: "craig-interpolation/robinson-s-joint-consistency", name: "Robinson's joint consistency", premises: ["compactness-theorem"], methods: ["compactness-method"], year: 1956, who: "Robinson",
          idea: "If no interpolant existed, compactness would give a complete theory in the common language consistent with φ and with ¬ψ; models of both are amalgamated along elementary chains into one model of φ ∧ ¬ψ, contradicting validity." },
      ],
      formula: String.raw`\models \varphi \to \psi \;\Rightarrow\; \models \varphi \to \theta,\ \models \theta \to \psi,\ L(\theta) \subseteq L(\varphi) \cap L(\psi)`,
      text: "If φ → ψ is valid, there is an interpolant θ that uses only the non-logical symbols common to φ and ψ, with φ → θ and θ → ψ valid.",
      concepts: ["lo:valid-formula", "lo:signature", "lo:formula"], year: 1957, who: "Craig" },
    { id: "beth-definability", name: "Beth's definability theorem", kind: "corollary", importance: 2, area: "basics", field: [3], msc: ["03C"], msc5: "03C40",
      proofs: [
        { id: "beth-definability/interpolating-between-two", name: "Interpolating between two copies", premises: ["craig-interpolation"], idea: "Implicit definability says that T(R) ∧ T(R′) ⊨ R(x̄) → R′(x̄) for a copy R′ of R; by compactness finitely many axioms suffice, and a Craig interpolant between the R-part and the R′-part is the explicit definition." },
      ],
      formula: String.raw`\text{implicitly definable} \iff \text{explicitly definable}`,
      text: "If a theory T determines a relation symbol R implicitly (any two models of T on the same structure for the other symbols have the same R), then R is explicitly definable by a formula without R, modulo T.",
      concepts: ["lo:theory", "definable-set"], year: 1953, who: "Beth" },

    // ------------------------------------------------------------ 03C15–03C50 Ultraproducts, categoricity, stability and saturation
    { id: "los-theorem", name: "Łoś's theorem", kind: "theorem", importance: 3, area: "classification", field: [3], msc: ["03C"], msc5: "03C20",
      proofs: [
        { id: "los-theorem/induction-on-formulas", name: "Induction on formulas", premises: ["st:axiom-of-choice"], methods: ["lo:structural-induction"], idea: "Induction on formulas: negation uses that U contains a set or its complement, conjunction that U is closed under intersection; for ∃ the witnesses chosen in the factors, by the axiom of choice, form an element of the product." },
      ],
      formula: String.raw`\textstyle\prod_i \mathcal M_i / U \models \varphi[(a_i)] \iff \{ i : \mathcal M_i \models \varphi[a_i] \} \in U`,
      text: "A formula holds in an ultraproduct of a tuple of classes exactly when it holds in the factors for a set of indices that belongs to the ultrafilter. In particular a structure is an elementary substructure of its ultrapowers.",
      concepts: ["ultraproduct", "st:ultrafilter", "satisfaction"], year: 1955, who: "Łoś" },
    { id: "keisler-shelah", name: "Keisler–Shelah theorem", kind: "theorem", importance: 2, area: "classification", field: [3], msc: ["03C"], msc5: "03C20",
      proofs: [
        { id: "keisler-shelah/good-ultrafilters", name: "Good ultrafilters and saturated ultrapowers", premises: ["los-theorem"], idea: "One direction is Łoś's theorem. For the other Keisler (1961, assuming the generalized continuum hypothesis) used good ultrafilters, whose ultrapowers are saturated, so equivalent ultrapowers of equal cardinality are isomorphic; Shelah removed the assumption by a combinatorial construction of the ultrafilter.", year: 1971, who: "Shelah" },
      ],
      formula: String.raw`\mathcal M \equiv \mathcal N \iff \mathcal M^I / U \cong \mathcal N^I / U`,
      text: "Two structures are elementarily equivalent exactly when they have isomorphic ultrapowers (by one ultrafilter). Elementary equivalence thus has a purely algebraic description.",
      concepts: ["ultraproduct", "elementary-equivalence", "isomorphism-of-structures", "saturated-model"], year: 1971, who: "Keisler (1961), Shelah" },
    { id: "cantor-dlo-categorical", name: "Dense linear orders are ℵ<sub>0</sub>-categorical", kind: "theorem", importance: 3, area: "classification", field: [3], msc: ["03C"], msc5: "03C35",
      proofs: [
        { id: "cantor-dlo-categorical/back-and-forth", name: "Back and forth", premises: [], methods: ["back-and-forth"], idea: "Enumerate both orders and build an isomorphism as a union of finite order-preserving maps, extending alternately to the next element of the domain and of the range; density and the absence of endpoints make each extension possible.", fromDefinitions: true },
      ],
      formula: String.raw`(A, <) \cong (\mathbb Q, <)`,
      text: "Every countable dense linear order without endpoints is isomorphic to (ℚ, <). So the theory DLO is ℵ<sub>0</sub>-categorical and complete.",
      concepts: ["kappa-categorical", "isomorphism-of-structures", "st:total-order"], year: 1895, who: "Cantor; Hausdorff (back and forth, 1914)" },
    { id: "los-vaught-test", name: "Łoś–Vaught test", kind: "theorem", importance: 2, area: "classification", field: [3], msc: ["03C"], msc5: "03C35",
      proofs: [
        { id: "los-vaught-test/two-models-of-the-same", name: "Two models of the same cardinality", premises: ["upward-lowenheim-skolem"], idea: "If T proved neither σ nor ¬σ, the theories T ∪ {σ} and T ∪ {¬σ} would have infinite models, by Löwenheim–Skolem upward and downward also models of cardinality κ; these would be isomorphic but disagree on σ." },
      ],
      formula: String.raw`T \ \kappa\text{-categorical},\ \text{no finite models},\ \kappa \ge |L| \;\Rightarrow\; T \text{ complete}`,
      text: "A consistent theory without finite models that is κ-categorical for some infinite κ ≥ |L| is complete.",
      concepts: ["kappa-categorical", "complete-theory"], year: 1954, who: "Łoś; Vaught" },
    { id: "omitting-types-theorem", name: "Omitting types theorem", kind: "theorem", importance: 2, area: "classification", field: [3], msc: ["03C"], msc5: "03C50",
      proofs: [
        { id: "omitting-types-theorem/henkin-construction-with-extra", name: "Henkin construction with extra requirements", premises: ["lo:deduction-theorem", "lo:substitution-lemma"], methods: ["lo:henkin-construction"], idea: "Run the Henkin construction of the completeness theorem and interleave the requirements that each new constant c fails some formula of p: since no formula consistent with the finite part built so far isolates p, some ¬φ(c) with φ ∈ p can be added consistently. The deduction theorem keeps track of consistency; the term model omits p." },
      ],
      formula: String.raw`p \text{ not isolated} \;\Rightarrow\; \mathcal M \models T \text{ omits } p,\ \mathcal M \text{ countable}`,
      text: "A consistent theory T in a countable language has a countable model that omits (does not realize) any given non-isolated type; countably many such types can be omitted at once.",
      concepts: ["type", "model", "complete-theory"], year: 1955, who: "Henkin; Orey (1956)" },
    { id: "ryll-nardzewski", name: "Ryll-Nardzewski theorem", kind: "theorem", importance: 2, area: "classification", field: [3], msc: ["03C"], msc5: "03C35",
      proofs: [
        { id: "ryll-nardzewski/omitting-types-and-back", name: "Omitting types and back and forth", premises: ["omitting-types-theorem", "compactness-theorem", "lowenheim-skolem"], methods: ["back-and-forth"], idea: "If some type is not isolated, one countable model realizes it (compactness and Löwenheim–Skolem) and another omits it, so they are not isomorphic. If all types are isolated, every countable model realizes exactly the isolated types, and a back-and-forth argument along isolating formulas gives an isomorphism." },
      ],
      formula: String.raw`T\ \aleph_0\text{-categorical} \iff |S_n(T)| < \aleph_0 \ \ (n \ge 1)`,
      text: "A complete theory in a countable language with infinite models is ℵ<sub>0</sub>-categorical exactly when it has only finitely many complete n-types for each n, equivalently when every type is isolated.",
      concepts: ["kappa-categorical", "type"], year: 1959, who: "Ryll-Nardzewski; Engeler; Svenonius" },
    { id: "countable-saturated-model-existence", name: "Existence of countable saturated models", kind: "theorem", importance: 1, area: "classification", field: [3], msc: ["03C"], msc5: "03C50",
      proofs: [
        { id: "countable-saturated-model-existence/elementary-chain-realizing-all", name: "Elementary chain realizing all types", premises: ["compactness-theorem", "lowenheim-skolem"], methods: ["compactness-method"], idea: "Starting with a countable model, realize every type over each finite set of parameters in a countable elementary extension (compactness for the type, Löwenheim–Skolem to stay countable); smallness keeps the number of types countable. The union of the countable elementary chain is saturated." },
      ],
      formula: String.raw`|S_n(T)| \le \aleph_0 \ \ (n \ge 1) \;\Rightarrow\; \text{countable saturated } \mathcal M \models T`,
      text: "A complete theory in a countable language has a countable saturated model exactly when it has only countably many complete types over the empty set (it is small).",
      concepts: ["saturated-model", "type"], year: 1961, who: "Vaught" },
    { id: "vaught-never-two", name: "Vaught's never-two theorem", kind: "theorem", importance: 2, area: "classification", field: [3], msc: ["03C"], msc5: "03C15",
      proofs: [
        { id: "vaught-never-two/prime-saturated-and-a-third", name: "Prime, saturated and a third model", premises: ["ryll-nardzewski", "countable-saturated-model-existence"], idea: "If there are finitely many countable models, T is small, so it has a countable prime and a countable saturated model, and they differ because T is not ℵ<sub>0</sub>-categorical (Ryll-Nardzewski). Take a non-isolated type p realized by ā; the prime model over ā is a third model: it realizes p, and it is not saturated, since otherwise T would be ℵ<sub>0</sub>-categorical after naming ā, which is impossible." },
      ],
      formula: String.raw`I(T, \aleph_0) \ne 2`,
      text: "A complete theory in a countable language never has exactly two countable models up to isomorphism. Ehrenfeucht's example shows that every finite number n ≥ 3 occurs.",
      concepts: ["prime-model", "saturated-model", "kappa-categorical"], year: 1961, who: "Vaught" },
    { id: "morley-countable-models", name: "Morley's theorem on countable models", kind: "theorem", importance: 2, foundation: true, area: "classification", field: [3], msc: ["03C"], msc5: "03C15",
      proofs: [
        { id: "morley-countable-models/descriptive-set-theory", name: "Descriptive set theory of the space of countable models", premises: [], idea: "The countable models form a Polish space on which isomorphism is an analytic equivalence relation, whose classes are Borel and are separated by Scott ranks below ω<sub>1</sub>; the dichotomy follows from the perfect set theorem for analytic sets. The proof rests on descriptive set theory (03E15), outside these graphs.", foundation: true },
      ],
      formula: String.raw`I(T, \aleph_0) \le \aleph_1 \ \text{or}\ I(T, \aleph_0) = 2^{\aleph_0}`,
      text: "A complete theory in a countable language has at most ℵ<sub>1</sub> or exactly 2<sup>ℵ<sub>0</sub></sup> countable models up to isomorphism.",
      concepts: ["model", "isomorphism-of-structures", "st:countable-set"], year: 1970, who: "Morley" },
    { id: "vaught-conjecture", name: "Vaught's conjecture", kind: "conjecture", importance: 3, area: "classification", field: [3], msc: ["03C"], msc5: "03C15",
      proofs: [],
      formula: String.raw`I(T, \aleph_0) \le \aleph_0 \ \text{or}\ I(T, \aleph_0) = 2^{\aleph_0}`,
      text: "A complete theory in a countable language has either at most countably many or exactly 2<sup>ℵ<sub>0</sub></sup> countable models up to isomorphism; it matters only without the continuum hypothesis. Open since 1961; proved for ω-stable theories (Shelah, Harrington, Makkai 1984) and o-minimal theories (Mayer 1988).",
      concepts: ["model", "isomorphism-of-structures"], year: 1961, who: "Vaught" },
    { id: "ehrenfeucht-mostowski", name: "Ehrenfeucht–Mostowski theorem", kind: "theorem", importance: 2, area: "classification", field: [3], msc: ["03C"], msc5: "03C50",
      proofs: [
        { id: "ehrenfeucht-mostowski/indiscernibles-by-ramsey", name: "Indiscernibles by Ramsey and compactness", premises: ["co:ramsey-theorem", "compactness-theorem"], methods: ["indiscernibles", "compactness-method"], idea: "Add constants c<sub>i</sub> for i ∈ I and the sentences saying that they are indiscernible. A finite part mentions finitely many formulas and constants; by Ramsey's theorem an infinite model contains an arbitrarily long finite sequence indiscernible for these formulas. Compactness gives the whole set a model, and the Skolem hull of the c<sub>i</sub> is the required model." },
      ],
      formula: String.raw`(a_i)_{i \in I} \text{ indiscernible},\quad \mathcal M = \operatorname{Sk}(\{a_i\})`,
      text: "For a theory with infinite models and every linear order I there is a model generated (by Skolem functions) by an indiscernible sequence of order type I; such models realize few types: over every countable subset only countably many.",
      concepts: ["model", "skolem-function", "type"], year: 1956, who: "Ehrenfeucht, Mostowski" },
    { id: "categorical-implies-omega-stable", name: "Uncountably categorical theories are ω-stable", kind: "theorem", importance: 1, area: "classification", field: [3], msc: ["03C"], msc5: "03C45",
      proofs: [
        { id: "categorical-implies-omega-stable/comparing-a-model-with-many", name: "Comparing a model with many types to an Ehrenfeucht–Mostowski model", premises: ["ehrenfeucht-mostowski", "lowenheim-skolem"], idea: "If over a countable set uncountably many types existed, one could build a model of cardinality κ realizing ℵ<sub>1</sub> types over a countable subset (Löwenheim–Skolem). The Ehrenfeucht–Mostowski model of cardinality κ over a well-order realizes only countably many types over each countable subset; the two models are not isomorphic." },
      ],
      formula: String.raw`T\ \kappa\text{-categorical},\ \kappa > \aleph_0 \;\Rightarrow\; T\ \omega\text{-stable}`,
      text: "A complete theory in a countable language that is κ-categorical for some uncountable κ is ω-stable.",
      concepts: ["omega-stable", "kappa-categorical"], year: 1965, who: "Morley" },
    { id: "omega-stable-ranked", name: "ω-stable theories have Morley rank", kind: "theorem", importance: 1, area: "classification", field: [3], msc: ["03C"], msc5: "03C45",
      proofs: [
        { id: "omega-stable-ranked/binary-tree-of-definable-sets", name: "Binary tree of definable sets", premises: ["st:cantor-theorem"], idea: "If some definable set had no ordinal rank, it would split into two disjoint definable sets without ordinal rank, and repeating gives a binary tree of depth ω whose formulas use countably many parameters. Its 2<sup>ℵ<sub>0</sub></sup> branches give 2<sup>ℵ<sub>0</sub></sup> types over a countable set, more than countably many by Cantor's theorem." },
      ],
      formula: String.raw`T\ \omega\text{-stable} \;\Rightarrow\; \operatorname{RM}(x = x) < \infty`,
      text: "In an ω-stable theory every definable set has ordinal Morley rank, and every complete type over a set has an isolated restriction-minimal formula; over every set the isolated types are dense.",
      concepts: ["morley-rank", "omega-stable", "definable-set"], year: 1965, who: "Morley" },
    { id: "omega-stable-prime-models", name: "Prime models over sets in ω-stable theories", kind: "theorem", importance: 1, area: "classification", field: [3], msc: ["03C"], msc5: "03C45",
      proofs: [
        { id: "omega-stable-prime-models/constructible-models", name: "Constructible models", premises: ["omega-stable-ranked"], idea: "Because isolated types are dense, one can add elements one at a time, each realizing a type isolated over what has been built (a constructible sequence); the union is a model that embeds elementarily over A into every model containing A. Uniqueness is Shelah's.", year: 1972, who: "Shelah" },
      ],
      formula: String.raw`A \subseteq \mathcal M_A \preceq \mathcal N \ \ (A \subseteq \mathcal N)`,
      text: "In an ω-stable theory every set of parameters A in a model has a prime model over A, unique up to isomorphism over A.",
      concepts: ["prime-model", "omega-stable", "type"], year: 1965, who: "Morley; Shelah (uniqueness, 1972)" },
    { id: "baldwin-lachlan", name: "Baldwin–Lachlan theorem", kind: "theorem", importance: 2, area: "classification", field: [3], msc: ["03C"], msc5: "03C35",
      proofs: [
        { id: "baldwin-lachlan/strongly-minimal-sets", name: "Strongly minimal sets and dimension", premises: ["categorical-implies-omega-stable", "omega-stable-prime-models"], idea: "ω-stability gives a strongly minimal formula in the prime model; without Vaughtian pairs every model is prime and minimal over this set, so it is determined by a basis of the set's algebraic-closure pregeometry. Models of the same uncountable cardinality have bases of that cardinality and are isomorphic." },
      ],
      formula: String.raw`T\ \aleph_1\text{-categorical} \iff \omega\text{-stable, no Vaughtian pairs}`,
      text: "A countable complete theory is κ-categorical for some uncountable κ exactly when it is ω-stable and has no Vaughtian pairs; then every model is prime over a strongly minimal set and determined by the dimension (transcendence degree) of that set.",
      concepts: ["kappa-categorical", "omega-stable", "prime-model"], year: 1971, who: "Baldwin, Lachlan" },
    { id: "morley-categoricity", name: "Morley's categoricity theorem", kind: "theorem", importance: 3, area: "classification", field: [3], msc: ["03C"], msc5: "03C35",
      proofs: [
        { id: "morley-categoricity/characterization-independent", name: "Characterization independent of the cardinal", premises: ["baldwin-lachlan"], idea: "The Baldwin–Lachlan characterization of uncountable categoricity, ω-stable without Vaughtian pairs, does not mention the cardinal.", year: 1971, who: "Baldwin, Lachlan" },
      ],
      formula: String.raw`T\ \kappa\text{-categorical} \ (\text{one } \kappa > \aleph_0) \;\Rightarrow\; T\ \lambda\text{-categorical}\ (\text{every } \lambda > \aleph_0)`,
      text: "A theory in a countable language that is categorical in one uncountable cardinality is categorical in every uncountable cardinality. The theorem started stability theory.",
      concepts: ["kappa-categorical"], year: 1965, who: "Morley (Łoś's conjecture of 1954)" },
    { id: "shelah-main-gap", name: "Shelah's main gap theorem", kind: "theorem", importance: 2, foundation: true, area: "classification", field: [3], msc: ["03C"], msc5: "03C45",
      proofs: [
        { id: "shelah-main-gap/classification-theory", name: "Classification theory", premises: [], idea: "The proof occupies Shelah's book Classification Theory: forking, orthogonality and regular types; it rests on that theory, which is not broken down in these graphs.", foundation: true },
      ],
      formula: String.raw`I(T, \aleph_\alpha) = 2^{\aleph_\alpha} \ \text{or}\ I(T, \aleph_\alpha) < \beth_{\omega_1}(|\alpha|)`,
      text: "For a countable complete theory either the number of models of cardinality ℵ<sub>α</sub> is the maximum 2<sup>ℵ<sub>α</sub></sup> for all uncountable ℵ<sub>α</sub>, or the theory is superstable, shallow and without the dimensional order property, its models are described by trees of countable models, and their number is bounded as shown.",
      concepts: ["stable-theory", "model"], year: 1985, who: "Shelah" },

    // ------------------------------------------------------------ 03C10, 03C60, 03C64 Quantifier elimination, algebraic and o-minimal structures
    { id: "qe-test", name: "Test for quantifier elimination", kind: "lemma", importance: 1, area: "tame", field: [3], msc: ["03C"], msc5: "03C10",
      proofs: [
        { id: "qe-test/standard", name: "Standard proof", premises: [], methods: ["lo:structural-induction"], idea: "By induction on formulas, with prenex form: replace the innermost quantifier first. Bring the matrix into disjunctive normal form, distribute the existential quantifier over the disjunction and apply the hypothesis; ∀ is ¬∃¬.", fromDefinitions: true },
      ],
      formula: String.raw`T \vdash \psi'(\bar x) \leftrightarrow \chi(\bar x),\quad \chi \text{ quantifier-free}`,
      formula: String.raw`T \vdash \exists y\,\psi(\bar x, y) \leftrightarrow \chi(\bar x)`.replace("\\exists y\\,", "\\textstyle\\bigvee_y "),
      text: "A theory has quantifier elimination if, for every conjunction ψ(x̄, y) of atomic and negated atomic formulas, the formula saying that some y satisfies ψ(x̄, y) is equivalent modulo T to a quantifier-free formula χ(x̄).",
      concepts: ["quantifier-elimination", "lo:quantifier-free-formula"], year: 1930, who: "Skolem, Langford, Tarski" },
    { id: "acf-quantifier-elimination", name: "Quantifier elimination for algebraically closed fields", kind: "theorem", importance: 2, area: "tame", field: [3], msc: ["03C"], msc5: "03C10",
      proofs: [
        { id: "acf-quantifier-elimination/embedding-test", name: "Embedding test", premises: ["qe-test", "gal:algebraic-closure-uniqueness"], methods: ["quantifier-elimination-method", "ent:euclidean-algorithm-method"], idea: "A system of polynomial equations and inequations in one variable y over a subring A is solvable in an algebraically closed field exactly when it is solvable in the algebraic closure of the field of fractions of A, which is unique up to isomorphism over A; by Euclid's algorithm for the gcd of the polynomials this condition is quantifier-free in the coefficients.", year: 1951, who: "Robinson" },
      ],
      formula: String.raw`\mathrm{ACF} \text{ has quantifier elimination}`,
      text: "Every formula in the language of rings is equivalent in all algebraically closed fields to a quantifier-free formula, a Boolean combination of polynomial equations. Geometrically: the projection of a constructible set is constructible (Chevalley).",
      concepts: ["theory-acf", "quantifier-elimination"], year: 1948, who: "Tarski; Chevalley (1955)" },
    { id: "acf-p-complete", name: "Completeness of ACF<sub>p</sub>", kind: "theorem", importance: 1, area: "tame", field: [3], msc: ["03C"], msc5: "03C60",
      proofs: [
        { id: "acf-p-complete/categoricity-in-uncountable", name: "Categoricity in uncountable cardinalities", premises: ["los-vaught-test", "gal:steinitz-acf-classification"], idea: "By Steinitz an algebraically closed field is determined up to isomorphism by its characteristic and its transcendence degree; in an uncountable cardinality κ the transcendence degree equals κ, so ACF<sub>p</sub> is κ-categorical, has no finite models, and the Łoś–Vaught test applies." },
        { id: "acf-p-complete/quantifier-elimination", name: "Quantifier elimination", premises: ["acf-quantifier-elimination"], methods: ["quantifier-elimination-method"], year: 1948, who: "Tarski",
          idea: "A sentence is equivalent modulo ACF to a quantifier-free sentence, a Boolean combination of equations between integers; in fixed characteristic their truth is the same in all fields." },
      ],
      formula: String.raw`\mathrm{ACF}_p \text{ complete}`,
      text: "The theory of algebraically closed fields of a fixed characteristic p (a prime or 0) is complete: all such fields satisfy the same first-order sentences.",
      concepts: ["theory-acf", "complete-theory", "kappa-categorical"], year: 1948, who: "Tarski; Robinson" },
    { id: "lefschetz-principle", name: "Lefschetz principle", kind: "corollary", importance: 2, area: "tame", field: [3], msc: ["03C"], msc5: "03C60",
      proofs: [
        { id: "lefschetz-principle/completeness-and-finiteness", name: "Completeness and finiteness of proofs", premises: ["acf-p-complete"], idea: "ACF<sub>0</sub> is complete, so it proves σ or ¬σ. A proof uses only finitely many of the axioms 1 + … + 1 ≠ 0, so the same proof works in ACF<sub>p</sub> for all large p. Conversely, if σ held in ACF<sub>p</sub> for infinitely many p, ¬σ could not be provable in ACF<sub>0</sub>." },
      ],
      formula: String.raw`\mathbb C \models \sigma \iff \overline{\mathbb F}_p \models \sigma \ \text{for almost all } p`,
      text: "A first-order sentence in the language of rings is true in the complex numbers exactly when it is true in the algebraic closure of 𝔽<sub>p</sub> for all but finitely many primes p, and exactly when it is true in some, equivalently every, algebraically closed field of characteristic 0.",
      concepts: ["theory-acf", "complete-theory"], year: 1951, who: "Robinson; Lefschetz (heuristic, 1953)" },
    { id: "ax-grothendieck", name: "Ax–Grothendieck theorem", kind: "theorem", importance: 3, area: "tame", field: [3], msc: ["03C"], msc5: "03C60",
      proofs: [
        { id: "ax-grothendieck/finite-fields", name: "Finite fields and the Lefschetz principle", premises: ["lefschetz-principle"], methods: ["lefschetz-principle-method"], idea: "For polynomials of bounded degree the statement is a single first-order sentence. It holds over every finite field by counting, hence over the algebraic closure of 𝔽<sub>p</sub>, which is a union of finite fields containing the coefficients. By the Lefschetz principle it holds in ℂ.", year: 1968, who: "Ax" },
      ],
      formula: String.raw`f : \mathbb C^n \to \mathbb C^n \text{ polynomial, injective} \;\Rightarrow\; f \text{ surjective}`,
      text: "Every injective polynomial map from ℂ<sup>n</sup> to itself is surjective, and likewise over every algebraically closed field.",
      concepts: ["theory-acf"], year: 1968, who: "Ax; Grothendieck (1966)" },
    { id: "tarski-seidenberg", name: "Tarski–Seidenberg theorem", kind: "theorem", importance: 3, area: "tame", field: [3], msc: ["03C"], msc5: "03C10",
      proofs: [
        { id: "tarski-seidenberg/elimination-with-sturm", name: "Elimination with Sturm sequences", premises: ["qe-test", "ft:sturm-theorem"], methods: ["quantifier-elimination-method"], idea: "By the test one must eliminate y from a system of polynomial sign conditions in y. Sturm's theorem expresses the number of real roots of a polynomial in an interval by sign changes of a sequence of polynomials computed by division with remainder, which is quantifier-free in the coefficients; a case distinction on the signs of the leading coefficients makes the procedure uniform.", year: 1948, who: "Tarski" },
        { id: "tarski-seidenberg/cohen-hormander-algorithm", name: "Cohen–Hörmander algorithm", premises: ["qe-test"], methods: ["quantifier-elimination-method"], year: 1969, who: "Cohen; Hörmander",
          idea: "Compute recursively, by repeated differentiation and division with remainder, the table of signs of all polynomials of the system on the intervals between their real roots; the existence of a solution can be read off the table." },
      ],
      formula: String.raw`\mathrm{RCF} \text{ has quantifier elimination}`,
      text: "Every formula in the language of ordered rings is equivalent in all real closed fields to a quantifier-free formula, a Boolean combination of polynomial equations and inequalities. Geometrically: the projection of a semialgebraic set is semialgebraic.",
      concepts: ["theory-rcf", "quantifier-elimination"], year: 1948, who: "Tarski (1931, published 1948); Seidenberg (1954)" },
    { id: "cherlin-zilber-conjecture", name: "Cherlin–Zilber algebraicity conjecture", kind: "conjecture", importance: 2, area: "tame", field: [3], msc: ["03C"], msc5: "03C60",
      proofs: [],
      formula: String.raw`G \text{ simple, } \operatorname{RM}(G) < \omega \;\Rightarrow\; G \cong \mathbf G(K)`,
      text: "Every infinite simple group of finite Morley rank is an algebraic group over an algebraically closed field. Open since 1977; proved for groups of even type (Altınel, Borovik, Cherlin 2008).",
      concepts: ["morley-rank", "gt:simple-group"], year: 1977, who: "Cherlin, Zilber" },
    { id: "o-minimal-monotonicity", name: "Monotonicity theorem", kind: "theorem", importance: 1, area: "tame", field: [3], msc: ["03C"], msc5: "03C64",
      proofs: [
        { id: "o-minimal-monotonicity/definable-choice-of-intervals", name: "Definable choice of intervals", premises: [], idea: "The set of points near which f is locally constant, locally increasing or locally decreasing is definable, hence a finite union of intervals and points; one shows by o-minimality that every interval contains a subinterval of one of these kinds, so the exceptional set is finite, and similarly for continuity.", fromDefinitions: true },
      ],
      formula: String.raw`f|_{(a_i, a_{i+1})} \text{ constant or strictly monotone and continuous}`,
      text: "In an o-minimal structure every definable function f : M → M is piecewise continuous and monotone: there are finitely many points a<sub>1</sub> < … < a<sub>k</sub> such that on each interval between them f is constant or strictly monotone and continuous.",
      concepts: ["o-minimal-structure", "definable-set"], year: 1986, who: "Pillay, Steinhorn" },
    { id: "cell-decomposition", name: "Cell decomposition theorem", kind: "theorem", importance: 2, area: "tame", field: [3], msc: ["03C"], msc5: "03C64",
      proofs: [
        { id: "cell-decomposition/induction-on-the-dimension", name: "Induction on the dimension", premises: ["o-minimal-monotonicity"], methods: ["lo:mathematical-induction"], idea: "Induction on n together with a uniform version of the monotonicity theorem for families of definable functions; the boundary points of the fibres over M<sup>n−1</sup> are finitely many, given by definable functions that are continuous on the cells of a decomposition of M<sup>n−1</sup>." },
      ],
      formula: String.raw`X = C_1 \sqcup \dots \sqcup C_k`,
      text: "In an o-minimal structure every definable subset of M<sup>n</sup> is a finite disjoint union of cells: graphs of definable continuous functions and bands between two of them over a cell of lower dimension. So definable sets have a well-defined dimension and finitely many connected components.",
      concepts: ["o-minimal-structure", "definable-set"], year: 1986, who: "Knight, Pillay, Steinhorn" },
    { id: "rcf-o-minimal", name: "The real field is o-minimal", kind: "corollary", importance: 1, area: "tame", field: [3], msc: ["03C"], msc5: "03C64",
      proofs: [
        { id: "rcf-o-minimal/quantifier-free-definable", name: "Quantifier-free definable subsets of the line", premises: ["tarski-seidenberg"], methods: ["quantifier-elimination-method"], idea: "By quantifier elimination a definable subset of the line is a Boolean combination of sets {x : p(x) > 0} and {x : p(x) = 0} for polynomials p, each of which is a finite union of points and intervals between roots." },
      ],
      formula: String.raw`X \subseteq \mathbb R \text{ semialgebraic} \;\Rightarrow\; X = \text{finite union of points and intervals}`,
      text: "Every subset of ℝ definable in (ℝ; +, ·, <) is a finite union of points and intervals; every real closed field is o-minimal.",
      concepts: ["o-minimal-structure", "theory-rcf"], year: 1948, who: "Tarski" },
    { id: "wilkie-theorem", name: "Wilkie's theorem", kind: "theorem", importance: 2, foundation: true, area: "tame", field: [3], msc: ["03C"], msc5: "03C64",
      proofs: [
        { id: "wilkie-theorem/model-completeness", name: "Model completeness and Khovanskii's finiteness theorem", premises: [], idea: "Wilkie proved model completeness by a new analysis of exponential polynomials and deduced o-minimality from Khovanskii's theorem that systems of Pfaffian equations have finitely many non-degenerate solutions, with a bound. Khovanskii's theorem belongs to real analytic geometry and is not broken down in these graphs.", foundation: true },
      ],
      formula: String.raw`(\mathbb R;\ +, \cdot, <, \exp) \text{ o-minimal, model complete}`,
      text: "The real exponential field is model complete and o-minimal: every definable subset of ℝ<sup>n</sup> is the projection of the zero set of an exponential polynomial, and every definable subset of ℝ is a finite union of points and intervals.",
      concepts: ["o-minimal-structure", "definable-set"], year: 1996, who: "Wilkie" },
    { id: "pila-wilkie", name: "Pila–Wilkie counting theorem", kind: "theorem", importance: 3, area: "tame", field: [3], msc: ["03C"], msc5: "03C64",
      proofs: [
        { id: "pila-wilkie/parametrization", name: "Parametrization and determinants", premises: ["cell-decomposition"], idea: "Cell decomposition and an o-minimal version of the Yomdin–Gromov reparametrization cover X by few smooth pieces with bounded derivatives; on each piece the rational points of height ≤ T lie on few algebraic hypersurfaces, by a determinant (Bombieri–Pila) argument." },
      ],
      formula: String.raw`N(X \setminus X^{\mathrm{alg}}, T) = O_\varepsilon(T^\varepsilon)`,
      text: "For a set X definable in an o-minimal expansion of the real field and every ε > 0, the number of rational points of height at most T on X minus its algebraic part (the union of the connected semialgebraic curves and surfaces it contains) is O(T<sup>ε</sup>). It is a key step in proofs of the André–Oort conjecture.",
      concepts: ["o-minimal-structure", "definable-set"], year: 2006, who: "Pila, Wilkie" },
    { id: "tarski-exponential-problem", name: "Tarski's exponential function problem", kind: "conjecture", importance: 2, area: "tame", field: [3], msc: ["03C"], msc5: "03C64",
      proofs: [],
      formula: String.raw`\operatorname{Th}(\mathbb R;\ +, \cdot, <, \exp) \text{ decidable}`,
      text: "The first-order theory of the real exponential field is decidable. Open; Macintyre and Wilkie (1996) proved it assuming Schanuel's conjecture from transcendental number theory.",
      concepts: ["o-minimal-structure", "lo:decidable-theory"], year: 1948, who: "Tarski" },
    // ------------------------------------------------------------ added 6 November 2026 (B119)
    { id: "ehrenfeucht-fraisse-theorem", name: "Ehrenfeucht–Fraïssé theorem", kind: "theorem", importance: 2, area: "basics", field: [3], msc: ["03C"], msc5: "03C07",
      proofs: [
        { id: "ehrenfeucht-fraisse-theorem/induction-on-quantifier-rank", name: "Induction on the quantifier rank", premises: [], methods: ["lo:mathematical-induction", "back-and-forth"], idea: "In a finite relational language there are, up to equivalence, only finitely many formulas of quantifier rank n in k free variables. By induction on n, Duplicator wins the remaining n rounds from a position exactly when the chosen tuples satisfy the same formulas of rank n: a move of Spoiler corresponds to an existential quantifier, and Duplicator's answer to a witness for the finitely many formulas of lower rank.", fromDefinitions: true },
      ],
      formula: String.raw`\mathcal M \equiv_n \mathcal N \iff \text{Duplicator wins } \mathrm{EF}_n(\mathcal M, \mathcal N)`,
      text: "For structures ℳ, 𝒩 in a finite relational language and every n, ℳ and 𝒩 satisfy the same sentences of quantifier rank at most n if and only if Duplicator has a winning strategy in the Ehrenfeucht–Fraïssé game of n rounds; hence ℳ ≡ 𝒩 if and only if Duplicator wins for every n. It is the standard tool of finite model theory, for example to show that connectivity of graphs is not first-order.",
      concepts: ["ef-game", "elementary-equivalence"],
      year: 1961, who: "Ehrenfeucht; Fraïssé (1954)" },
    { id: "fraisse-theorem", name: "Fraïssé's theorem", kind: "theorem", importance: 2, area: "basics", field: [3], msc: ["03C"], msc5: "03C13",
      proofs: [
        { id: "fraisse-theorem/back-and-forth", name: "Amalgamation and back-and-forth", premises: [], methods: ["back-and-forth"], idea: "Enumerate all pairs of a member of K and an embedding of a substructure; build a chain of members of K in which each requested extension is realized by amalgamation over the current stage. The union is ultrahomogeneous with age K; two such structures are isomorphic by a back-and-forth argument using the extension property.", fromDefinitions: true },
      ],
      formula: String.raw`\mathcal K \text{ HP, JEP, AP} \iff \mathcal K = \operatorname{Age}(\mathcal M),\ \mathcal M \text{ ultrahomogeneous}`,
      text: "A class K of finitely generated structures with countably many isomorphism types is the age of a countable ultrahomogeneous structure if and only if it has the hereditary, joint embedding and amalgamation properties; this structure, the Fraïssé limit, is unique up to isomorphism.",
      concepts: ["fraisse-limit", "substructure", "isomorphism-of-structures"],
      year: 1954, who: "Fraïssé" },
    { id: "robinson-joint-consistency", name: "Robinson's joint consistency theorem", kind: "theorem", importance: 2, area: "basics", field: [3], msc: ["03C"], msc5: "03C40",
      proofs: [
        { id: "robinson-joint-consistency/from-craig-interpolation", name: "From Craig interpolation", premises: ["craig-interpolation", "compactness-theorem"], idea: "If T<sub>1</sub> ∪ T<sub>2</sub> were inconsistent, compactness gives finite parts φ of T<sub>1</sub> and ψ of T<sub>2</sub> with φ → ¬ψ valid. A Craig interpolant θ in the common language satisfies φ → θ and θ → ¬ψ, so θ and ¬θ both follow from the complete common theory T, a contradiction." },
      ],
      formula: String.raw`T_1, T_2 \text{ consistent},\ T_1 \cap T_2 \supseteq T \text{ complete in } L_1 \cap L_2 \;\Rightarrow\; T_1 \cup T_2 \text{ consistent}`,
      text: "If T<sub>1</sub> and T<sub>2</sub> are consistent theories in languages L<sub>1</sub> and L<sub>2</sub> whose common consequences in L<sub>1</sub> ∩ L<sub>2</sub> contain a complete theory T, then T<sub>1</sub> ∪ T<sub>2</sub> is consistent. It is equivalent to Craig's interpolation theorem.",
      concepts: ["complete-theory", "lo:theory"],
      year: 1956, who: "A. Robinson" },
    { id: "stable-iff-nip-nsop", name: "Stable means NIP and NSOP (Shelah)", kind: "theorem", importance: 2, area: "classification", field: [3], msc: ["03C"], msc5: "03C45",
      proofs: [
        { id: "stable-iff-nip-nsop/ramsey-and-compactness", name: "Ramsey and compactness", premises: ["co:ramsey-theorem", "compactness-theorem"], methods: ["indiscernibles"], idea: "An unstable formula orders an infinite sequence. By Ramsey's theorem and compactness this sequence may be taken indiscernible; on an indiscernible sequence the formula either defines a linear order of the sequence, which gives the strict order property for a Boolean combination, or its truth values alternate, which gives the independence property." },
      ],
      formula: String.raw`T \text{ stable} \iff T \text{ NIP and } T \text{ without the strict order property}`,
      text: "A complete theory is stable if and only if it has neither the independence property nor the strict order property. Thus o-minimal theories, which are NIP but have a definable order, are unstable.",
      concepts: ["stable-theory", "nip-theory"],
      year: 1978, who: "Shelah" },
    { id: "hrushovski-construction", name: "Hrushovski's construction (refutation of Zilber's trichotomy conjecture)", kind: "theorem", importance: 2, area: "classification", field: [3], msc: ["03C"], msc5: "03C45",
      proofs: [
        { id: "hrushovski-construction/amalgamation-with-predimension", name: "Amalgamation with a predimension", premises: ["fraisse-theorem"], idea: "Consider finite structures with one ternary relation whose predimension, number of points minus number of relations, does not drop on substructures, with self-sufficient embeddings. This class has the amalgamation property; its Fraïssé limit, collapsed to make the dimension finite on algebraic closures, is strongly minimal, and its geometry is neither locally modular nor that of a field." },
      ],
      formula: String.raw`\delta(A) = |A| - |R \cap A^3| \ge 0`,
      text: "There is a strongly minimal set whose geometry of algebraic closure is not locally modular and in which no infinite field is interpretable. This refuted Zilber's trichotomy conjecture (1984) that every strongly minimal set is trivial, locally modular or field-like.",
      concepts: ["strongly-minimal", "fraisse-limit"],
      year: 1993, who: "Hrushovski" },
    { id: "zariski-geometries-trichotomy", name: "Trichotomy for Zariski geometries", kind: "theorem", importance: 2, foundation: true, area: "tame", field: [3, 14], msc: ["03C", "14A"], msc5: "03C60",
      proofs: [
        { id: "zariski-geometries-trichotomy/configuration-and-group", name: "Group configuration", premises: [], idea: "In a non-locally modular Zariski geometry, families of curves of positive dimension give a group configuration, from which Hrushovski's group configuration theorem produces a definable group and then, by a second configuration, a definable field, over which the geometry is algebraic. The proof rests on geometric stability theory, outside these graphs.", foundation: true },
      ],
      formula: String.raw`\text{non-locally modular Zariski geometry} \;\Rightarrow\; \text{interprets an algebraically closed field}`,
      text: "Zilber's trichotomy holds for Zariski geometries, strongly minimal structures with a topology satisfying axioms like those of the Zariski topology: such a structure is trivial, locally modular, or interprets an algebraically closed field over which it is a curve. It is the key to Hrushovski's proof of the Mordell–Lang conjecture for function fields.",
      concepts: ["strongly-minimal", "gal:algebraically-closed-field"],
      year: 1993, who: "Hrushovski, Zilber" },
    { id: "hrushovski-mordell-lang", name: "Mordell–Lang conjecture for function fields (Hrushovski)", kind: "theorem", importance: 3, area: "tame", field: [3, 11, 14], msc: ["03C", "11G", "14K"], msc5: "03C60",
      proofs: [
        { id: "hrushovski-mordell-lang/zariski-geometries-in-dcf", name: "Zariski geometries in differentially closed and separably closed fields", premises: ["zariski-geometries-trichotomy", "differential-closure"], idea: "In characteristic 0 the subgroup Γ is contained in a finite-dimensional definable subgroup of A in a differentially closed field (Manin's kernel, of finite Morley rank). Its strongly minimal sets are Zariski geometries, so by the trichotomy each is locally modular or field-like; local modularity forces X ∩ Γ to be a finite union of cosets, and the field-like case reduces to constant abelian varieties. In characteristic p separably closed fields replace differential fields." },
      ],
      formula: String.raw`X \cap \Gamma = \textstyle\bigcup_{i=1}^m (\gamma_i + B_i) \cap \Gamma`,
      text: "Let A be an abelian variety over an algebraically closed field K of finite transcendence degree over a field k, with trace zero over k, X a subvariety and Γ a subgroup of A(K) of finite rank. Then X ∩ Γ is a finite union of cosets of subgroups, in any characteristic. A celebrated application of model theory to diophantine geometry.",
      concepts: ["differentially-closed-field", "strongly-minimal", "ag:abelian-variety", "ag:variety"],
      year: 1996, who: "Hrushovski" },
    { id: "differential-closure", name: "Existence and uniqueness of the differential closure", kind: "theorem", importance: 2, area: "tame", field: [3, 12], msc: ["03C", "12H"], msc5: "03C60",
      proofs: [
        { id: "differential-closure/prime-models-of-dcf0", name: "Prime models of the ω-stable theory DCF<sub>0</sub>", premises: ["omega-stable-prime-models"], idea: "DCF<sub>0</sub> has quantifier elimination and is ω-stable, because types over a differential field correspond to prime differential ideals, of which there are countably many over a countable field. A prime model over K exists and is unique up to isomorphism over K by the theorem on prime models in ω-stable theories." },
      ],
      formula: String.raw`K \subseteq K^{\mathrm{dif}} \models \mathrm{DCF}_0,\quad K^{\mathrm{dif}} \text{ prime over } K`,
      text: "Every differential field K of characteristic 0 has a differential closure, a differentially closed field that embeds over K into every differentially closed field containing K, unique up to isomorphism over K (Blum 1968, Shelah 1972). Unlike the algebraic closure it is in general not minimal (Kolchin, Rosenlicht, Shelah).",
      concepts: ["differentially-closed-field", "prime-model", "omega-stable"],
      year: 1972, who: "Blum (1968), Shelah, Sacks" },
    { id: "feferman-vaught", name: "Feferman–Vaught theorem", kind: "theorem", importance: 2, area: "basics", field: [3], msc: ["03C"], msc5: "03C30",
      proofs: [
        { id: "feferman-vaught/reduction-sequences", name: "Reduction sequences by induction on formulas", premises: [], methods: ["lo:structural-induction"], idea: "By induction on φ one constructs formulas ψ<sub>1</sub>, …, ψ<sub>k</sub> of the factors and a formula Φ about sets of indices such that φ holds of a tuple in the product exactly when Φ holds of the sets of indices where the ψ<sub>j</sub> hold of its components; atomic formulas and connectives are direct, an existential quantifier is distributed over the coordinates.", fromDefinitions: true },
      ],
      formula: String.raw`\textstyle\prod_i \mathcal M_i \models \varphi(\bar a) \iff \mathcal P(I) \models \Phi\big(\{ i : \mathcal M_i \models \psi_j(\bar a_i) \}_{j \le k}\big)`,
      text: "The truth of a first-order formula in a direct product, or in a reduced product, of structures is determined by the truth of finitely many formulas in the factors, through a formula about the Boolean algebra of sets of indices. In particular products of elementarily equivalent structures are elementarily equivalent.",
      concepts: ["structure", "elementary-equivalence", "ultraproduct"],
      year: 1959, who: "Feferman, Vaught; Mostowski (1952)" },
    { id: "transfer-principle", name: "Transfer principle of nonstandard analysis", kind: "theorem", importance: 3, area: "basics", field: [3, 26], msc: ["03C", "03H"], msc5: "03C20",
      proofs: [
        { id: "transfer-principle/ultrapower", name: "Ultrapower", premises: ["los-theorem"], methods: ["ultraproduct-method"], idea: "Take *ℝ to be the ultrapower ℝ<sup>ℕ</sup>/U for a non-principal ultrafilter U on ℕ. By Łoś's theorem a formula holds in the ultrapower at the class of (x<sub>i</sub>) exactly when it holds at x<sub>i</sub> for U-almost all i; for constant sequences this makes the diagonal embedding elementary. The class of (1/n) is positive and smaller than every positive real number." },
      ],
      formula: String.raw`\mathbb R \preceq {}^{*}\mathbb R`,
      text: "There is a proper elementary extension *ℝ of the real numbers in the language with a symbol for every relation and function on ℝ: a first-order sentence holds in ℝ exactly when its starred version holds in *ℝ. Such an *ℝ is a non-archimedean ordered field and contains positive infinitesimals.",
      concepts: ["elementary-embedding", "ultraproduct"],
      year: 1961, who: "Robinson" },
  ],
};
