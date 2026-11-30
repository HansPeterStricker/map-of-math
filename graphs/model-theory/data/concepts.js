// Data of the concept graph (concepts.html): concepts (definitions) of model theory, MSC 2020
// 03C. In English. Moved on 4 November 2026 from ../../logic/data/concepts.js (user: model theory is
// an area of its own); all fields are unchanged, except that `subarea` is now one of the groupings in `groupSubareas` (one sector each; the
// five-character classes of `msc5` grouped) instead of the single class 03C.
//
// Same model as ../../elementary-number-theory/data/concepts.js (see its header comment). Every concept that a
// definition (name, formula, defining prose) uses explicitly is in `uses`.
//
// References to other folders: logic "lo:", computability "cc:", set theory "st:", field theory "ft:", Galois theory "gal:" and others.
// Prefix for references from other folders: "mt:<id>".
// Sources: Marker, Model Theory: An Introduction (2002); Hodges, Model Theory (1993); Tent and Ziegler, A Course in Model
// Theory (2012); Enderton, A Mathematical Introduction to Logic (2nd ed. 2001). Not checked by a specialist.
// Checked by ../../tests/check-concepts.js.

window.MT_CONCEPTS = {
  title: "Concepts of model theory",

  subareas: {
    basic: "Defined elsewhere, no home folder yet",
    basics: "03C07, 03C13, 03C40, 03C62, 03C95 Structures, theories and models",
    classification: "03C15–03C50 Ultraproducts, categoricity, stability and saturation",
    tame: "03C10, 03C60, 03C64 Quantifier elimination, algebraic and o-minimal structures",
  },
  groupSubareas: ["basics", "classification", "tame"],

  kinds: {
    objekt: "Class of objects",
    einzelobjekt: "Individual object",
    konstruktion: "Construction",
    eigenschaft: "Property",
    relation: "Relation",
    morphismus: "Map",
    invariante: "Invariant",
  },

  concepts: [
    // ------------------------------------------------------------ 03C07, 03C13, 03C40, 03C62, 03C95 Structures, theories and models
    { id: "structure", name: "Structure", kind: "objekt", year: "1930/1954", people: ["alfred-tarski"], yearNote: "Relational systems in Tarski's work of the 1930s; general definition in Tarski, Contributions to the theory of models (1954).", importance: 3, complexity: 3, subarea: "basics", field: [3], msc: ["03C"], msc5: "03C07", uses: ["lo:signature", "st:set", "st:relation", "st:map"],
      formula: String.raw`\mathcal M = (M;\ c^{\mathcal M},\ f^{\mathcal M},\ R^{\mathcal M})`,
      text: "Let L be a signature. An L-structure is a non-empty set M (the domain) together with an element of M for each constant symbol, an n-ary map on M for each n-ary function symbol and an n-ary relation on M for each n-ary relation symbol of L. Groups, rings, ordered fields and graphs are structures.", short: "An L-structure is a non-empty set M with an element for each constant, an n-ary map or relation on M for each n-ary function or relation symbol of L." },
    { id: "satisfaction", name: "Satisfaction", kind: "relation", year: 1933, people: ["alfred-tarski"], tags: { "wiki-glossaries": true }, yearNote: "Tarski, The concept of truth in formalized languages (Polish 1933, German 1935).", importance: 3, complexity: 3, subarea: "basics", field: [3], msc: ["03C"], msc5: "03C07", uses: ["structure", "lo:formula", "st:map"],
      formula: String.raw`\mathcal M \models \varphi[a_1, \dots, a_n]`,
      text: "Satisfaction is the relation ℳ ⊨ φ[a<sub>1</sub>, …, a<sub>n</sub>] between a structure ℳ, a formula φ and an assignment of elements of M to its free variables, defined by Tarski (1933) by recursion on formulas: an atomic formula holds if the values of its terms stand in the relation, ¬ and ∧ are read as not and and, and ∃x φ holds under an assignment if φ holds after changing the value of x to some element of M.", short: "Satisfaction ℳ ⊨ φ[ā] is the relation between a structure, a formula and an assignment to its free variables defined by Tarski by recursion on φ." },
    { id: "model", name: "Model of a theory", kind: "objekt", year: "1933/1936", people: ["alfred-tarski"], yearNote: "Tarski (1933) defines truth in a domain; 'model' of a set of sentences in Tarski, On the concept of logical consequence (1936).", importance: 3, complexity: 3, subarea: "basics", field: [3], msc: ["03C"], msc5: "03C07", uses: ["structure", "lo:theory", "lo:sentence", "satisfaction"], isA: ["structure"],
      formula: String.raw`\mathcal M \models T`,
      text: "A model of a theory T is a structure (a set with relations and maps on it) in which all sentences of T hold. The models of the group axioms are the groups.", short: "A model of a theory T is a structure in which all sentences of T hold." },
    { id: "complete-theory", name: "Complete theory", kind: "eigenschaft", year: "1900/1931", yearNote: "Completeness of axiom systems discussed by Hilbert (1900) and Husserl; syntactic completeness in Post (1921) and Tarski's seminar (1927–29).", importance: 3, complexity: 3, subarea: "basics", field: [3], msc: ["03C"], msc5: "03C07", uses: ["lo:theory", "lo:sentence", "lo:provability"],
      formula: String.raw`T \vdash \sigma \ \text{or}\ T \vdash \neg\sigma`,
      text: "A theory is complete if it is consistent and proves σ or ¬σ for every sentence σ of its signature. For a consistent theory this is equivalent to all its models being elementarily equivalent.", short: "A theory is complete if it is consistent and proves σ or ¬σ for every sentence σ of its signature." },
    { id: "substructure", name: "Substructure", kind: "eigenschaft", year: "1930/1954", yearNote: "Subsystems of relational systems in Tarski's work; earliest source not determined.", importance: 2, complexity: 3, subarea: "basics", field: [3], msc: ["03C"], msc5: "03C07", uses: ["structure", "st:subset"], isA: ["structure"],
      formula: String.raw`A \subseteq M,\quad f^{\mathcal A} = f^{\mathcal M}|_{A}`,
      text: "A structure 𝒜 whose domain is a subset A of the domain of ℳ, closed under the functions of ℳ and containing its constants, with the restricted functions and relations (subgroups, subrings)." },
    { id: "isomorphism-of-structures", name: "Isomorphism of structures", kind: "morphismus", year: "1910/1954", yearNote: "Isomorphism of relations in Whitehead and Russell (1910–13) and Carnap (1928); for relational systems in Tarski (1954).", importance: 2, complexity: 3, subarea: "basics", field: [3], msc: ["03C"], msc5: "03C07", uses: ["structure", "st:bijection"],
      formula: String.raw`h(f^{\mathcal M}(a)) = f^{\mathcal N}(h(a)),\quad R^{\mathcal M}(a) \iff R^{\mathcal N}(h(a))`,
      text: "A bijection between the domains of two structures of the same signature that preserves constants, functions and relations in both directions." },
    { id: "elementary-equivalence", name: "Elementary equivalence", kind: "relation", year: "1927/1936", people: ["alfred-tarski"], tags: { "wiki-glossaries": true }, yearNote: "Tarski's seminar in Warsaw (1927–29); published in the appendix of Tarski, Grundzüge des Systemenkalküls II (1936).", importance: 3, complexity: 3, subarea: "basics", field: [3], msc: ["03C"], msc5: "03C07", uses: ["structure", "lo:sentence", "satisfaction"],
      formula: String.raw`\mathcal M \equiv \mathcal N`,
      text: "Two structures of the same signature are elementarily equivalent if exactly the same sentences hold in them. (ℚ, <) and (ℝ, <) are elementarily equivalent but not isomorphic.", short: "Two structures of the same signature are elementarily equivalent, ℳ ≡ 𝒩, if exactly the same sentences hold in them." },
    { id: "elementary-embedding", name: "Elementary embedding", kind: "morphismus", year: "1950/1957", people: ["alfred-tarski", "robert-lawson-vaught"], yearNote: "Tarski and Vaught, Arithmetical extensions of relational systems (1957).", importance: 2, complexity: 3, subarea: "basics", field: [3], msc: ["03C"], msc5: "03C07", uses: ["structure", "lo:formula", "satisfaction", "st:injective"],
      formula: String.raw`\mathcal M \models \varphi[\bar a] \iff \mathcal N \models \varphi[h(\bar a)]`,
      text: "An injective map h from the domain of ℳ to the domain of 𝒩 such that every formula φ holds of a tuple ā in ℳ exactly when it holds of h(ā) in 𝒩." },
    { id: "elementary-substructure", name: "Elementary substructure", kind: "eigenschaft", year: "1950/1957", people: ["alfred-tarski", "robert-lawson-vaught"], yearNote: "Tarski and Vaught, Arithmetical extensions of relational systems (1957).", importance: 2, complexity: 3, subarea: "basics", field: [3], msc: ["03C"], msc5: "03C07", uses: ["substructure", "elementary-embedding"], isA: ["substructure"],
      formula: String.raw`\mathcal A \preceq \mathcal M`,
      text: "A substructure 𝒜 of ℳ for which the inclusion map is an elementary embedding: formulas with parameters from A hold in 𝒜 exactly when they hold in ℳ." },
    { id: "theory-of-structure", name: "Theory of a structure", kind: "konstruktion", year: "1930/1954", yearNote: "Earliest source not determined; standard in Tarski's school.", importance: 2, complexity: 3, subarea: "basics", field: [3], msc: ["03C"], msc5: "03C07", uses: ["structure", "lo:sentence", "satisfaction"], isA: ["lo:theory"],
      formula: String.raw`\operatorname{Th}(\mathcal M) = \{ \sigma : \mathcal M \models \sigma \}`,
      text: "The set of all sentences true in a structure ℳ; it is a complete theory." },
    { id: "definable-set", name: "Definable set", kind: "eigenschaft", year: 1931, people: ["alfred-tarski"], yearNote: "Tarski, Sur les ensembles définissables de nombres réels (1931).", importance: 3, complexity: 3, subarea: "basics", field: [3], msc: ["03C"], msc5: "03C07", uses: ["structure", "lo:formula", "satisfaction", "st:subset", "st:cartesian-product"],
      formula: String.raw`\varphi(\mathcal M, \bar b) = \{ \bar a \in M^n : \mathcal M \models \varphi[\bar a, \bar b] \}`,
      text: "A subset X of M<sup>n</sup> is definable in a structure ℳ if X = φ(ℳ, b̄) = {ā ∈ M<sup>n</sup> : ℳ ⊨ φ[ā, b̄]} for a formula φ and parameters b̄ from M. In (ℝ; +, ·) the non-negative reals are definable as the squares.", short: "A subset of M<sup>n</sup> is definable in ℳ if it is {ā ∈ M<sup>n</sup> : ℳ ⊨ φ[ā, b̄]} for some formula φ and parameters b̄ from M." },
    { id: "skolem-function", name: "Skolem function", kind: "morphismus", year: 1920, people: ["thoralf-skolem"], yearNote: "Skolem (1920), in his proof of the Löwenheim–Skolem theorem.", importance: 2, complexity: 3, subarea: "basics", field: [3], msc: ["03C"], msc5: "03C07", uses: ["structure", "lo:formula", "satisfaction", "st:map"],
      formula: String.raw`\mathcal M \models \varphi[\bar a, b] \;\Rightarrow\; \mathcal M \models \varphi[\bar a, f(\bar a)]`,
      text: "For a formula φ(x̄, y) and a structure ℳ, a map f : M<sup>n</sup> → M that picks, whenever some y satisfies φ(ā, y), such a witness f(ā). Its existence in general uses the axiom of choice." },
    { id: "type", name: "Complete type", kind: "objekt", year: "1955/1961", yearNote: "Types in Ryll-Nardzewski (1959) and Vaught, Denumerable models of complete theories (1961); Stone space of types in Morley (1965).", importance: 3, complexity: 4, subarea: "basics", field: [3], msc: ["03C"], msc5: "03C07", uses: ["lo:formula", "theory-of-structure", "st:subset"],
      formula: String.raw`p(\bar x) \subseteq \{ \varphi(\bar x, \bar a) : \bar a \subseteq A \}`,
      text: "Let ℳ be a structure and A a subset of M. A complete type over A in the variables x̄ is a maximal set p of formulas in x̄ with parameters from A that is consistent with the theory of ℳ with names for the elements of A. A tuple realizes p if it satisfies all formulas of p; p is isolated if one formula of p implies all others.", short: "A complete type over A ⊆ M is a maximal set of formulas in x̄ with parameters from A consistent with the theory of ℳ with names for A." },
    { id: "standard-model-of-arithmetic", name: "Standard model of arithmetic", kind: "einzelobjekt", year: "1934/1955", yearNote: "The notion presupposes nonstandard models (Skolem 1934); the structure itself goes back to Dedekind (1888).", importance: 2, complexity: 2, subarea: "basics", field: [3], msc: ["03C"], msc5: "03C62", uses: ["structure", "ent:natural-number"], theories: ["lo:peano-arithmetic"], isA: ["model"],
      formula: String.raw`\mathbb N = (\mathbb N;\ 0, S, +, \cdot, <)`,
      text: "The natural numbers with zero, successor, addition, multiplication and order, as a structure for the language of arithmetic; it is a model of Peano arithmetic." },
    { id: "nonstandard-model", name: "Nonstandard model of arithmetic", kind: "objekt", year: 1934, people: ["thoralf-skolem"], yearNote: "Skolem (1934).", importance: 3, complexity: 3, subarea: "basics", field: [3], msc: ["03C"], msc5: "03C62", uses: ["model", "standard-model-of-arithmetic", "isomorphism-of-structures"], theories: ["lo:peano-arithmetic"],
      formula: String.raw`\mathcal M \models \mathrm{PA},\quad \mathcal M \not\cong \mathbb N`,
      text: "A nonstandard model of arithmetic is a model of Peano arithmetic that is not isomorphic to the standard model. It contains an initial copy of ℕ followed by infinite elements. Every countable one has order type ω + (ω* + ω)·η.", short: "A nonstandard model of arithmetic is a model of Peano arithmetic that is not isomorphic to the standard model ℕ." },
    { id: "hyperreal-numbers", name: "Hyperreal numbers", aliases: ["Nonstandard real numbers"], kind: "konstruktion", year: "1948/1961", yearNote: "Hewitt (1948) constructs hyper-real fields; Robinson (1961) uses them for nonstandard analysis.", importance: 3, complexity: 2, subarea: "basics", field: [3, 26], msc: ["03C", "03H"], msc5: "03C20", uses: ["st:real-number", "ft:ordered-field"],
      formula: String.raw`\mathbb R \subsetneq {}^{*}\mathbb R,\quad 0 < \varepsilon < 1/n \ (n \in \mathbb N)`,
      text: "A field of hyperreal numbers is an ordered field *ℝ that contains the real numbers as an ordered subfield and also infinitesimals, positive elements ε smaller than 1/n for every natural number n, and their inverses, infinite elements. Usually one also requires the transfer principle; the standard construction is an ultrapower of ℝ (Robinson 1961).", short: "A field of hyperreal numbers is an ordered field *ℝ containing ℝ as an ordered subfield and some ε > 0 with ε < 1/n for every natural number n." },

    // ------------------------------------------------------------ 03C15–03C50 Ultraproducts, categoricity, stability and saturation
    { id: "ultraproduct", name: "Ultraproduct", kind: "konstruktion", year: 1955, people: ["jerzy-los"], tags: { "wiki-glossaries": true }, yearNote: "Łoś (1955); a special case in Skolem (1934).", importance: 3, complexity: 3, subarea: "classification", field: [3], msc: ["03C"], msc5: "03C20", uses: ["structure", "st:ultrafilter", "st:cartesian-product", "st:equivalence-relation"],
      formula: String.raw`\textstyle\prod_i \mathcal M_i / U,\quad (a_i) \sim (b_i) \iff \{ i : a_i = b_i \} \in U`,
      text: "Let ℳ<sub>i</sub> be structures of the same signature indexed by a set I and U an ultrafilter on I. The ultraproduct ∏ ℳ<sub>i</sub>/U is the Cartesian product of the domains modulo the equivalence relation of agreement on a set in U, with functions and constants taken componentwise and relations holding when they hold for a set of indices in U. If all ℳ<sub>i</sub> are equal it is an ultrapower.", short: "An ultraproduct ∏ ℳ<sub>i</sub>/U is the product of structures ℳ<sub>i</sub> modulo agreement on a set in the ultrafilter U, with relations holding on a set in U." },
    { id: "saturated-model", name: "Saturated model", kind: "eigenschaft", year: "1956/1962", yearNote: "Homogeneous-universal structures in Jónsson (1956, 1960); saturated models in Morley and Vaught (1962).", importance: 2, complexity: 4, subarea: "classification", field: [3], msc: ["03C"], msc5: "03C50", uses: ["model", "type", "st:cardinality", "st:cardinal-number"],
      formula: String.raw`|A| < |M| \;\Rightarrow\; \text{every type over } A \text{ realized in } \mathcal M`,
      text: "A model ℳ of cardinality κ is saturated if every complete type over a subset A of M with fewer than κ elements is realized in ℳ. Two saturated, elementarily equivalent models of the same cardinality are isomorphic." },
    { id: "prime-model", name: "Prime model", kind: "eigenschaft", year: "1951/1961", yearNote: "A. Robinson (1950s); Vaught (1961).", importance: 2, complexity: 4, subarea: "classification", field: [3], msc: ["03C"], msc5: "03C50", uses: ["model", "elementary-embedding"],
      formula: String.raw`\mathcal M_0 \preceq \mathcal N \ \ (\mathcal N \models T)`,
      text: "A model of a complete theory T that embeds elementarily into every model of T; the real algebraic numbers are the prime model of RCF, the algebraic closure of ℚ that of ACF<sub>0</sub>." },
    { id: "kappa-categorical", name: "κ-categorical theory", kind: "eigenschaft", year: 1954, people: ["jerzy-los", "robert-lawson-vaught"], tags: { "wiki-glossaries": true }, yearNote: "Łoś (1954) and Vaught (1954).", importance: 2, complexity: 3, subarea: "classification", field: [3], msc: ["03C"], msc5: "03C35", uses: ["lo:theory", "model", "isomorphism-of-structures", "st:cardinal-number", "st:cardinality"],
      formula: String.raw`\mathcal M, \mathcal N \models T,\quad |M| = |N| = \kappa \;\Rightarrow\; \mathcal M \cong \mathcal N`,
      text: "A theory with exactly one model of cardinality κ up to isomorphism. Dense linear orders without endpoints are ℵ<sub>0</sub>-categorical; algebraically closed fields of fixed characteristic are κ-categorical for every uncountable κ." },
    { id: "stable-theory", name: "Stable theory", kind: "eigenschaft", year: "1963/1969", yearNote: "Morley (1965) for countable κ; Shelah, Stable theories (1969).", importance: 2, complexity: 4, subarea: "classification", field: [3], msc: ["03C"], msc5: "03C45", uses: ["lo:theory", "type", "st:cardinal-number", "st:cardinality"],
      formula: String.raw`|S_1(A)| \le \kappa \ \ (|A| \le \kappa)`,
      text: "A complete countable theory is κ-stable if over every set A of parameters of cardinality at most κ there are at most κ complete 1-types; it is stable if it is κ-stable for some infinite κ (Shelah). Stable theories admit a good notion of independence (forking)." },
    { id: "omega-stable", name: "ω-stable theory", kind: "eigenschaft", year: "1962/1965", people: ["michael-d-morley"], yearNote: "Morley's thesis (1962), published 1965, as 'totally transcendental'.", importance: 2, complexity: 4, subarea: "classification", field: [3], msc: ["03C"], msc5: "03C45", uses: ["lo:theory", "type", "st:countable-set"], isA: ["stable-theory"],
      formula: String.raw`|S_1(A)| \le \aleph_0 \ \ (A \text{ countable})`,
      text: "A complete theory in a countable signature over each countable parameter set of which there are only countably many complete 1-types. Algebraically closed fields and differentially closed fields are ω-stable." },
    { id: "morley-rank", name: "Morley rank", kind: "invariante", year: "1962/1965", people: ["michael-d-morley"], yearNote: "Morley's thesis (1962), published 1965.", importance: 2, complexity: 4, subarea: "classification", field: [3], msc: ["03C"], msc5: "03C45", uses: ["definable-set", "st:ordinal", "saturated-model"],
      formula: String.raw`\operatorname{RM}(X) \ge \alpha + 1 \iff X \supseteq X_1, X_2, \dots \text{ disjoint},\ \operatorname{RM}(X_i) \ge \alpha`,
      text: "An ordinal-valued dimension of definable sets in a saturated model: every non-empty set has rank ≥ 0, rank ≥ α + 1 if it contains infinitely many pairwise disjoint definable subsets of rank ≥ α, and rank ≥ λ at limits λ if ≥ α for all α < λ. In algebraically closed fields it equals the Krull dimension of the Zariski closure." },

    // ------------------------------------------------------------ 03C10, 03C60, 03C64 Quantifier elimination, algebraic and o-minimal structures
    { id: "quantifier-elimination", name: "Quantifier elimination", kind: "eigenschaft", year: "1919/1951", yearNote: "Method in Skolem (1919), Langford (1927), Presburger (1929), Tarski (1930, published 1948).", importance: 3, complexity: 3, subarea: "tame", field: [3], msc: ["03C"], msc5: "03C10", uses: ["lo:theory", "lo:formula", "lo:quantifier-free-formula", "lo:provability"],
      formula: String.raw`T \vdash \varphi(\bar x) \leftrightarrow \psi(\bar x),\quad \psi \text{ quantifier-free}`,
      text: "A theory T has quantifier elimination if every formula is equivalent modulo T to a quantifier-free formula in the same free variables.", short: "A theory T has quantifier elimination if every formula is equivalent modulo T to a quantifier-free formula in the same free variables." },
    { id: "model-complete-theory", name: "Model complete theory", aliases: ["Model completeness"], kind: "eigenschaft", year: "1955/1956", people: ["abraham-robinson"], yearNote: "A. Robinson (1955–56).", importance: 2, complexity: 3, subarea: "tame", field: [3], msc: ["03C"], msc5: "03C10", uses: ["lo:theory", "model", "substructure", "elementary-substructure"],
      formula: String.raw`\mathcal M \subseteq \mathcal N,\ \mathcal M, \mathcal N \models T \;\Rightarrow\; \mathcal M \preceq \mathcal N`,
      text: "A theory T is model complete if, whenever a model ℳ of T is a substructure of another model 𝒩 of T, it is an elementary substructure (Robinson 1956); equivalently, every formula is equivalent modulo T to an existential formula. Every theory with quantifier elimination is model complete." },
    { id: "o-minimal-structure", name: "O-minimal structure", kind: "eigenschaft", year: "1984/1986", yearNote: "Van den Dries (1984); name and general theory in Pillay and Steinhorn (1986).", importance: 2, complexity: 3, subarea: "tame", field: [3], msc: ["03C"], msc5: "03C64", uses: ["structure", "definable-set", "st:total-order"], isA: ["structure"],
      formula: String.raw`X \subseteq M \text{ definable} \;\Rightarrow\; X = \text{finite union of points and intervals}`,
      text: "A structure (M; <, …) with a dense total order without endpoints in which every definable subset of M is a finite union of points and open intervals with endpoints in M ∪ {±∞}. The real field (ℝ; +, ·, <) and the real exponential field are o-minimal (van den Dries, Pillay, Steinhorn 1984–86)." },
    // ------------------------------------------------------------ added 6 November 2026 (B119)
    { id: "ef-game", name: "Ehrenfeucht–Fraïssé game", kind: "konstruktion", year: "1950/1961", yearNote: "Fraïssé's thesis (1953) with back-and-forth systems; game form in Ehrenfeucht (1961).", importance: 2, complexity: 3, subarea: "basics", field: [3], msc: ["03C"], msc5: "03C07", uses: ["structure", "substructure", "isomorphism-of-structures"],
      formula: String.raw`\mathrm{EF}_n(\mathcal M, \mathcal N):\ \{ (a_i, b_i) \}_{i \le n} \text{ partial isomorphism}`,
      text: "For two structures ℳ and 𝒩 in a relational language and n ≥ 1, the game of n rounds in which Spoiler picks an element of one structure and Duplicator answers with an element of the other; Duplicator wins if the chosen pairs (a<sub>i</sub>, b<sub>i</sub>) form a partial isomorphism between the substructures they generate. Ehrenfeucht 1961, after Fraïssé 1954." },
    { id: "fraisse-limit", name: "Fraïssé limit", kind: "konstruktion", year: "1953/1954", people: ["roland-fraisse"], yearNote: "Fraïssé (thesis 1953, published 1954).", importance: 2, complexity: 4, subarea: "basics", field: [3], msc: ["03C"], msc5: "03C13", uses: ["structure", "substructure", "st:countable-set"],
      formula: String.raw`\operatorname{Age}(\mathcal M) = \mathcal K,\quad \mathcal M \text{ ultrahomogeneous}`,
      text: "For a class K of finitely generated structures with the hereditary, joint embedding and amalgamation properties and countably many isomorphism types, the countable ultrahomogeneous structure whose finitely generated substructures are exactly the members of K, up to isomorphism. Examples: (ℚ, <) for finite linear orders, the random graph for finite graphs." },
    { id: "strongly-minimal", name: "Strongly minimal set", kind: "eigenschaft", year: "1966/1971", yearNote: "Marsh's thesis (1966); Baldwin and Lachlan (1971).", importance: 2, complexity: 4, subarea: "classification", field: [3], msc: ["03C"], msc5: "03C45", uses: ["definable-set", "model", "elementary-equivalence"],
      formula: String.raw`D \cap X \text{ finite or cofinite},\quad X \text{ definable}`,
      text: "An infinite definable set D in a structure such that, in every elementarily equivalent structure, every definable subset of D is finite or cofinite. Algebraic closure on D is then a pregeometry with a dimension; algebraically closed fields and vector spaces are strongly minimal, and they are the building blocks of uncountably categorical theories." },
    { id: "nip-theory", name: "NIP theory", kind: "eigenschaft", year: 1971, people: ["saharon-shelah"], yearNote: "Shelah (1971), independence property.", importance: 2, complexity: 4, subarea: "classification", field: [3], msc: ["03C"], msc5: "03C45", uses: ["complete-theory", "model", "lo:formula"], isA: ["complete-theory"],
      formula: String.raw`\operatorname{VC}\big(\varphi(x; y)\big) < \infty`,
      text: "A complete theory in which no formula φ(x, y) has the independence property: there are no a<sub>i</sub> (i < ω) and b<sub>J</sub> (J ⊆ ω) in a model with φ(a<sub>i</sub>, b<sub>J</sub>) exactly when i ∈ J. Equivalently every formula has finite Vapnik–Chervonenkis dimension. Stable and o-minimal theories are NIP. Shelah 1971." },
    { id: "differentially-closed-field", name: "Differentially closed field", kind: "eigenschaft", year: 1959, people: ["abraham-robinson"], yearNote: "A. Robinson, On the concept of a differentially closed field (1959).", importance: 2, complexity: 4, subarea: "tame", field: [3, 12], msc: ["03C", "12H"], msc5: "03C60", uses: ["ft:differential-field", "ca:derivation"], isA: ["ft:differential-field"],
      formula: String.raw`f(x, \delta x, \dots, \delta^n x) = 0,\ g(x, \dots, \delta^{n-1} x) \ne 0 \text{ solvable}`,
      text: "A differential field (K, δ) of characteristic 0 in which every differential polynomial equation f = 0 of order n together with an inequation g ≠ 0, g a nonzero differential polynomial of order less than n, has a solution. Their theory DCF<sub>0</sub> is the model companion of differential fields, ω-stable and has quantifier elimination (Robinson 1959, Blum 1968)." },
    // B319 round 2 (part C): elementary theory of abelian groups (03C60)
    { id: "szmielew-invariants", name: "Szmielew invariants", kind: "invariante", year: "1949/1955", people: ["wanda-szmielew"], yearNote: "Szmielew, Elementary properties of abelian groups (announced 1949, published 1955).", importance: 1, complexity: 4, subarea: "tame", field: [3, 20], msc: ["03C", "20K"], msc5: "03C60", uses: ["gt:abelian-group", "la:vector-space", "ft:finite-field"],
      formula: String.raw`\dim_{\mathbb F_p} \big(p^k G[p] / p^{k+1} G[p]\big),\quad \dim_{\mathbb F_p} \big(p^k G / p^{k+1} G\big),\quad \dim_{\mathbb F_p} p^k G[p]`,
      text: "For an abelian group G, a prime p and k ≥ 0, the dimensions shown over the field with p elements, each counted only up to ∞ (finite value or “infinite”), together with the exponent of G if it is bounded; G[p] is the subgroup of elements killed by p. Each value being at least n is expressed by a first-order sentence (Szmielew 1955; Hodges, Model Theory, A.2)." },
  ],
};
