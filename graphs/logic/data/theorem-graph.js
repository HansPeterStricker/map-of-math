// 4 November 2026: all nodes with first class 03C moved to ../../model-theory/ ("mt:"), those with 03D to ../../computability/ ("cc:"); the folder now covers 03B, 03F and 03G.
// Data of the theorem graph (theorems.html): theorems, lemmas, corollaries and conjectures of mathematical logic, MSC
// 2020 03 without 03E: 03B (general logic), 03C (model theory), 03D (computability), 03F (proof theory) and 03G
// (algebraic logic). In English. Built on 3 November 2026. Moved here by rule 1 of ../../CLAUDE.md, with its id:
// `lowenheim-skolem` from ../../set-theory/data/theorem-graph.js (there with area "basic").
//
// Model: every theorem has a list `proofs` of proof objects; the first is the standard textbook proof, the others are
// further proofs (see below and graphs/CLAUDE.md). `fromDefinitions: true` marks a proof that uses only definitions and
// the rules of the logic (induction on formulas, proofs or computations is a proof principle, not a premise);
// `foundation: true` marks a proof that rests on theory outside these graphs (named in the `idea` of the proof). `area`
// is the three-character MSC class, as in data/concepts.js. `concepts` are ids of data/concepts.js or carry the prefix
// of another folder. References to theorems of other folders: "st:" (Zorn's lemma, axiom of choice, Cantor's theorem,
// well-ordering of the ordinals, Rasiowa–Sikorski), "ent:" (Chinese remainder theorem), "top:" (Tychonoff), "co:"
// (Ramsey's theorem); planned folders: field theory "ft:" (Steinitz, uniqueness of the algebraic closure, Sturm),
// diophantine number theory "dio:" (solutions of the Pell equation).
//
// Sources: Enderton, A Mathematical Introduction to Logic (2nd ed. 2001); Ebbinghaus, Flum and Thomas, Mathematical
// Logic (1994); Marker, Model Theory: An Introduction (2002); Tent and Ziegler, A Course in Model Theory (2012); Soare,
// Recursively Enumerable Sets and Degrees (1987); Smoryński, Logical Number Theory I (1991); Troelstra and
// Schwichtenberg, Basic Proof Theory (2nd ed. 2000); Boolos, The Logic of Provability (1993); Matiyasevich, Hilbert's
// Tenth Problem (1993). Not checked by a specialist.
// Checked by ../../tests/check-theorems.js.

// Proofs as objects (6 November 2026; graphs/CLAUDE.md): every theorem has a list `proofs` of objects { id, name,
// premises, idea, year?, who?, fromDefinitions?, foundation?, specialCaseOf? }. The first entry is the standard proof
// (the usual short textbook proof), the others are further essentially different proofs, most important first and never
// circular; conjectures and axioms have `proofs: []`. `id` is "<theorem id>/<slug>", unique, stable and usable in
// addresses. On a proof, `fromDefinitions: true` means that it uses only definitions and axioms of the area,
// `foundation: true` that it rests on theory outside these graphs (both only without premises). On the theorem,
// `foundation: true` marks a general tool or foundation of the area: the cards draw it dashed and do not expand its
// premises.

window.LO_THEOREMS = {
  title: "Theorems of mathematical logic",

  areas: {
    basic: "Results from other areas without a home folder yet",
    "03B": "03B General logic: propositional, first-order, modal, intuitionistic logic, lambda calculus, decidable theories",
    "03F": "03F Proof theory, arithmetic, incompleteness",
    "03G": "03G Algebraic logic",
  },

  kinds: { axiom: "Axiom", theorem: "Theorem", lemma: "Lemma", corollary: "Corollary", conjecture: "Conjecture" },

  theorems: [
    // ------------------------------------------------------------ 03B Propositional logic
    { id: "propositional-compactness", name: "Compactness theorem of propositional logic", kind: "theorem", importance: 3, area: "03B", field: [3], msc: ["03B"], msc5: "03B05",
      proofs: [
        { id: "propositional-compactness/compactness-of-the-space", name: "Compactness of the space of truth assignments", premises: ["top:tychonoff-theorem"], methods: ["top:compactness-argument"], idea: "The truth assignments form the product space {0, 1}<sup>V</sup>, compact by Tychonoff's theorem. The assignments satisfying one formula form a closed (indeed clopen) set, and by hypothesis these sets have the finite intersection property; so their intersection is non-empty." },
        { id: "propositional-compactness/maximal-finitely-satisfiable", name: "Maximal finitely satisfiable set", premises: ["st:zorn-lemma"], methods: ["st:zorn-argument"], year: 1930, who: "Gödel; Malcev",
          idea: "By Zorn's lemma extend Σ to a maximal finitely satisfiable set Δ; for each variable p exactly one of p, ¬p lies in Δ, and the assignment p ↦ 1 if p ∈ Δ satisfies Δ by induction on formulas." },
      ],
      formula: String.raw`\Sigma_0 \text{ satisfiable } (\Sigma_0 \subseteq \Sigma \text{ finite}) \;\Rightarrow\; \Sigma \text{ satisfiable}`,
      text: "A set of propositional formulas is satisfiable if every finite subset of it is satisfiable.",
      concepts: ["propositional-satisfiable", "propositional-formula"], year: 1930, who: "Gödel" },
    { id: "propositional-completeness", name: "Completeness of propositional logic", kind: "theorem", importance: 2, area: "03B", field: [3], msc: ["03B"], msc5: "03B05",
      proofs: [
        { id: "propositional-completeness/kalmar-s-lemma", name: "Kalmár's lemma", premises: ["deduction-theorem"], methods: ["lo:structural-induction"], idea: "Kalmár's lemma: for an assignment v let p<sup>v</sup> be p or ¬p; then p<sub>1</sub><sup>v</sup>, …, p<sub>n</sub><sup>v</sup> ⊢ φ<sup>v</sup> by induction on φ. For a tautology φ all 2<sup>n</sup> cases give φ; the deduction theorem and the derivable case distinction (p → φ) → ((¬p → φ) → φ) eliminate the variables one by one.", year: 1935, who: "Kalmár" },
      ],
      formula: String.raw`\models \varphi \;\Rightarrow\; \vdash \varphi`,
      text: "Every tautology is provable in the propositional Hilbert calculus (with modus ponens as only rule); conversely every provable formula is a tautology.",
      concepts: ["tautology", "provability", "propositional-formula"], year: 1921, who: "Post; Bernays (1918)" },

    // ------------------------------------------------------------ 03B First-order logic
    { id: "coincidence-lemma", name: "Coincidence lemma", kind: "lemma", importance: 1, area: "03B", field: [3], msc: ["03B"], msc5: "03B10",
      proofs: [
        { id: "coincidence-lemma/induction-on-formulas", name: "Induction on formulas", premises: [], methods: ["lo:structural-induction"], idea: "Induction on terms and formulas following the recursive definition of satisfaction; at a quantifier ∃x φ the free variables of φ are those of ∃x φ together with x, whose value is changed in both assignments alike.", fromDefinitions: true },
      ],
      formula: String.raw`s|_{\operatorname{free}(\varphi)} = s'|_{\operatorname{free}(\varphi)} \;\Rightarrow\; (\mathcal M \models \varphi[s] \iff \mathcal M \models \varphi[s'])`,
      text: "Whether a formula holds in a structure under an assignment of elements to the variables depends only on the values of its free variables; in particular, a sentence is simply true or false in a structure.",
      concepts: ["mt:satisfaction", "free-variable", "mt:structure"], year: 1933, who: "Tarski" },
    { id: "substitution-lemma", name: "Substitution lemma", kind: "lemma", importance: 1, area: "03B", field: [3], msc: ["03B"], msc5: "03B10",
      proofs: [
        { id: "substitution-lemma/induction-on-formulas", name: "Induction on formulas", premises: [], methods: ["lo:structural-induction"], idea: "First for terms, then for formulas by induction, following the definitions of term evaluation and of satisfaction; the condition that t is free for x is used at the quantifier step.", fromDefinitions: true },
      ],
      formula: String.raw`\mathcal M \models \varphi[x := t]\,[s] \iff \mathcal M \models \varphi\,[s(x := t^{\mathcal M}[s])]`,
      text: "Substituting a term t for the free variable x in a formula φ (with t free for x, i.e. no variable of t becomes bound) has the same effect as giving x the value of t.",
      concepts: ["mt:satisfaction", "term", "formula"], year: 1933, who: "Tarski; Hilbert and Bernays (1934)" },
    { id: "soundness-theorem", name: "Soundness theorem", kind: "theorem", importance: 2, area: "03B", field: [3], msc: ["03B"], msc5: "03B10",
      proofs: [
        { id: "soundness-theorem/induction-on-the-length", name: "Induction on the length of proofs", premises: ["substitution-lemma", "coincidence-lemma"], methods: ["lo:structural-induction"], idea: "The logical axioms are valid: the quantifier axioms ∀x φ → φ[x := t] by the substitution lemma, the others by truth tables; modus ponens preserves truth, and generalization does so because by the coincidence lemma the variable generalized over does not occur free in the hypotheses used." },
      ],
      formula: String.raw`T \vdash \varphi \;\Rightarrow\; T \models \varphi`,
      text: "Whatever a theory proves is true in all its models; in particular a theory with a model is consistent.",
      concepts: ["provability", "logical-consequence", "mt:model"], year: 1929, who: "Gödel; Hilbert and Ackermann (1928)" },
    { id: "deduction-theorem", name: "Deduction theorem", kind: "theorem", importance: 2, area: "03B", field: [3], msc: ["03B"], msc5: "03B10",
      proofs: [
        { id: "deduction-theorem/induction-on-the-length", name: "Induction on the length of the proof", premises: [], methods: ["lo:structural-induction"], idea: "From a proof of φ from T ∪ {σ} one builds, formula by formula, proofs of σ → φ<sub>i</sub>: axioms and σ itself give them by the logical axioms φ → (σ → φ) and σ → σ; modus ponens steps are replaced by the axiom (σ → (ψ → χ)) → ((σ → ψ) → (σ → χ)); generalizations are allowed because σ has no free variables.", fromDefinitions: true },
      ],
      formula: String.raw`T \cup \{\sigma\} \vdash \varphi \iff T \vdash \sigma \to \varphi`,
      text: "For a sentence σ, a theory T together with σ proves φ exactly when T proves the implication σ → φ.",
      concepts: ["provability", "formal-proof", "sentence"], year: 1930, who: "Herbrand; Tarski" },
    { id: "lindenbaum-lemma", name: "Lindenbaum's lemma", kind: "lemma", importance: 2, area: "03B", field: [3], msc: ["03B"], msc5: "03B22",
      proofs: [
        { id: "lindenbaum-lemma/zorn-s-lemma-on-consistent", name: "Zorn's lemma on consistent extensions", premises: ["st:zorn-lemma"], methods: ["st:zorn-argument"], idea: "Because proofs are finite, the union of a chain of consistent sets is consistent; Zorn's lemma gives a maximal consistent extension. If neither φ nor ¬φ belonged to it, adding either would make it inconsistent, and the two proofs of contradiction combine to one from the set itself. For a countable language an enumeration of the formulas replaces Zorn's lemma." },
      ],
      formula: String.raw`T \subseteq T^* \text{ maximal consistent}`,
      text: "Every consistent set of formulas (in classical propositional, first-order or a normal modal logic, all with finite proofs) is contained in a maximal consistent set, which contains φ or ¬φ for every φ.",
      concepts: ["consistent-theory", "mt:complete-theory", "formula"], year: 1929, who: "Lindenbaum (reported by Tarski 1930)" },
    { id: "skolem-normal-form", name: "Skolem normal form", kind: "theorem", importance: 2, area: "03B", field: [3], msc: ["03B"], msc5: "03B10",
      proofs: [
        { id: "skolem-normal-form/prenex-form-and-skolem", name: "Prenex form and Skolem functions", premises: ["st:axiom-of-choice"], idea: "Move the quantifiers to the front by the usual equivalences after renaming bound variables. If φ holds in a structure, Skolem functions interpreting the new symbols exist by the axiom of choice; conversely a model of φ<sup>Sk</sup> satisfies φ because the values of the new functions are witnesses." },
      ],
      formula: String.raw`\varphi \text{ satisfiable} \iff \varphi^{\mathrm{Sk}} \text{ satisfiable}`,
      text: "Every first-order formula is equivalent to one in prenex form, and the prenex formula can be turned into a universal formula φ<sup>Sk</sup> of an enlarged signature, with new function symbols for the existential quantifiers, that is satisfiable exactly when φ is.",
      concepts: ["formula", "mt:skolem-function"], year: 1920, who: "Skolem" },
    { id: "goedel-completeness", name: "Gödel's completeness theorem", kind: "theorem", importance: 4, area: "03B", field: [3], msc: ["03B", "03C"], msc5: "03B10",
      proofs: [
        { id: "goedel-completeness/henkin-s-term-model", name: "Henkin's term model", premises: ["lindenbaum-lemma", "deduction-theorem", "substitution-lemma"], methods: ["lo:henkin-construction"], idea: "Add Henkin constants c<sub>φ</sub> with axioms ∃x φ → φ(c<sub>φ</sub>); the deduction theorem shows that the extended theory stays consistent. Extend it by Lindenbaum's lemma to a maximal consistent Henkin theory. Its closed terms modulo provable equality form a structure in which, by induction on formulas with the substitution lemma, exactly the sentences of the theory hold.", year: 1949, who: "Henkin" },
        { id: "goedel-completeness/godel-s-original-proof", name: "Gödel's original proof via Skolem normal form", premises: ["skolem-normal-form", "propositional-compactness"], year: 1929, who: "Gödel",
          idea: "Reduce to a universal sentence in Skolem normal form; its instances by closed terms are propositional formulas. If the sentence is not refutable, every finite set of instances is satisfiable, so by propositional compactness all are, and the satisfying assignment defines a model on the terms (Herbrand structure)." },
        { id: "goedel-completeness/rasiowa-sikorski-ultrafilters", name: "Rasiowa–Sikorski: ultrafilters of the Lindenbaum algebra", premises: ["st:generic-filter-exists", "lindenbaum-algebra-boolean"], methods: ["canonical-model"], year: 1950, who: "Rasiowa, Sikorski",
          idea: "In the Lindenbaum–Tarski algebra of a consistent countable theory, [∃x φ] is the supremum of the [φ(t)]. An ultrafilter that respects these countably many suprema exists by the Rasiowa–Sikorski lemma and defines a term model." },
      ],
      formula: String.raw`T \models \varphi \;\Rightarrow\; T \vdash \varphi`,
      text: "Every consistent first-order theory has a model; equivalently, every logical consequence of a theory is provable from it. A countable consistent theory has a countable model.",
      concepts: ["mt:model", "provability", "consistent-theory", "logical-consequence"], year: 1929, who: "Gödel" },
    { id: "church-undecidability", name: "Undecidability of first-order logic", kind: "theorem", importance: 4, area: "03B", field: [3], msc: ["03B"], msc5: "03B25",
      proofs: [
        { id: "church-undecidability/reduction-to-robinson", name: "Reduction to Robinson arithmetic", premises: ["essential-undecidability-q", "deduction-theorem"], methods: ["cc:reduction"], idea: "Robinson arithmetic Q has finitely many axioms; let q be their conjunction. By the deduction theorem Q ⊢ σ exactly when ⊢ q → σ. A decision procedure for validity would therefore decide Q, which is undecidable.", year: 1953, who: "Tarski, Mostowski, Robinson" },
        { id: "church-undecidability/turing-coding-machine-runs", name: "Turing: coding machine runs", premises: ["cc:halting-problem-undecidable", "goedel-completeness"], methods: ["cc:reduction"], year: 1936, who: "Turing",
          idea: "For each machine e write a sentence σ<sub>e</sub> describing its transition rules and stating that it halts; σ<sub>e</sub> is valid exactly when e halts on the empty tape (one direction needs the completeness theorem), so validity is as hard as the halting problem." },
      ],
      formula: String.raw`\{ \ulcorner\sigma\urcorner : \ \vdash \sigma \} \text{ not decidable}`,
      text: "There is no algorithm that decides for every sentence of first-order logic (of the language of arithmetic, or with one binary relation symbol) whether it is provable, i.e. valid (Entscheidungsproblem, Church 1936, Turing 1936). The valid sentences are computably enumerable.",
      concepts: ["valid-formula", "decidable-theory", "provability"], year: 1936, who: "Church; Turing" },
    { id: "second-order-categoricity-pa", name: "Categoricity of second-order Peano arithmetic", kind: "theorem", importance: 3, area: "03B", field: [3], msc: ["03B"], msc5: "03B15",
      proofs: [
        { id: "second-order-categoricity-pa/isomorphism-by-recursion", name: "Isomorphism by recursion", premises: [], methods: ["lo:definition-by-recursion"], idea: "Define h : ℕ → M by recursion, h(0) = 0<sup>ℳ</sup> and h(n + 1) = S<sup>ℳ</sup>(h(n)). The image of h contains 0 and is closed under successor, so by the second-order induction axiom it is all of M; injectivity follows from the axioms for S by induction.", fromDefinitions: true },
      ],
      formula: String.raw`\mathcal M \models \mathrm{PA}^2 \;\Rightarrow\; \mathcal M \cong \mathbb N`,
      text: "The Peano axioms with the induction axiom as a single second-order sentence over all subsets have, up to isomorphism, only one model, the standard model of arithmetic.",
      concepts: ["second-order-logic", "mt:standard-model-of-arithmetic", "mt:isomorphism-of-structures"], year: 1888, who: "Dedekind" },
    { id: "second-order-incompactness", name: "Second-order logic is not compact", kind: "corollary", importance: 1, area: "03B", field: [3], msc: ["03B"], msc5: "03B15",
      proofs: [
        { id: "second-order-incompactness/a-new-constant-above-all", name: "A new constant above all numerals", premises: ["second-order-categoricity-pa"], idea: "Every finite subset of the theory shown has a model, ℕ with c interpreted by a large number, but the whole set has none, because every model of PA<sup>2</sup> is isomorphic to ℕ, where c would have to equal some numeral. A complete effective calculus would give compactness, because proofs are finite." },
      ],
      formula: String.raw`\mathrm{PA}^2 \cup \{ c \ne \underline n : n \in \mathbb N \}`,
      text: "Second-order logic with full semantics has no compactness theorem, no Löwenheim–Skolem theorem and no complete, effective proof calculus.",
      concepts: ["second-order-logic"], year: 1934, who: "Skolem; folklore" },

    // ------------------------------------------------------------ 03B Decidable theories
    { id: "complete-axiomatized-decidable", name: "Complete effectively axiomatized theories are decidable", kind: "theorem", importance: 1, area: "03B", field: [3], msc: ["03B"], msc5: "03B25",
      proofs: [
        { id: "complete-axiomatized-decidable/enumerating-all-proofs", name: "Enumerating all proofs", premises: [], idea: "The formal proofs from T can be listed one after the other, because checking that a finite sequence is a proof is a mechanical process. Given σ, list the proofs until one ends in σ or in ¬σ; by completeness one of the two appears.", fromDefinitions: true },
      ],
      formula: String.raw`T \text{ complete, effectively axiomatized} \;\Rightarrow\; T \text{ decidable}`,
      text: "A complete theory with a decidable set of axioms is decidable.",
      concepts: ["mt:complete-theory", "axiomatizable-theory", "decidable-theory"], year: 1936, who: "folklore (Janiczak 1950)" },
    { id: "presburger-decidable", name: "Decidability of Presburger arithmetic", kind: "theorem", importance: 3, area: "03B", field: [3], msc: ["03B"], msc5: "03B25",
      proofs: [
        { id: "presburger-decidable/quantifier-elimination", name: "Quantifier elimination with congruences", premises: ["mt:qe-test"], methods: ["mt:quantifier-elimination-method"], idea: "By the test it suffices to eliminate one existential quantifier in front of a conjunction of linear equations, inequalities and congruences. Solving for the variable, its possible values lie in finitely many residue classes between computable bounds, so the existential becomes a finite disjunction of quantifier-free conditions. The quantifier-free sentences are decided by computing." },
      ],
      formula: String.raw`\operatorname{Th}(\mathbb N;\ 0, 1, +) \text{ decidable}`,
      text: "The theory of the natural numbers (or integers) with addition is decidable and complete; after adding the order and the congruences modulo every n it has quantifier elimination.",
      concepts: ["presburger-arithmetic", "mt:quantifier-elimination", "decidable-theory"], year: 1929, who: "Presburger" },
    { id: "acf-decidable", name: "Decidability of algebraically closed fields", kind: "corollary", importance: 2, area: "03B", field: [3], msc: ["03B"], msc5: "03B25",
      proofs: [
        { id: "acf-decidable/complete-and-effectively", name: "Complete and effectively axiomatized", premises: ["mt:acf-p-complete", "complete-axiomatized-decidable"], idea: "ACF<sub>p</sub> is complete, and its axioms form a decidable set; complete effectively axiomatized theories are decidable." },
      ],
      formula: String.raw`\operatorname{Th}(\mathbb C;\ +, \cdot) = \mathrm{ACF}_0 \text{ decidable}`,
      text: "The theory ACF<sub>p</sub> of algebraically closed fields of fixed characteristic is decidable; in particular the first-order theory of the complex field is decidable.",
      concepts: ["mt:theory-acf", "decidable-theory"], year: 1948, who: "Tarski" },
    { id: "rcf-decidable", name: "Decidability of real closed fields (Tarski)", kind: "corollary", importance: 3, area: "03B", field: [3], msc: ["03B"], msc5: "03B25",
      proofs: [
        { id: "rcf-decidable/quantifier-elimination", name: "Quantifier elimination and completeness", premises: ["mt:tarski-seidenberg", "complete-axiomatized-decidable"], idea: "By quantifier elimination every sentence is equivalent modulo RCF to a quantifier-free sentence, a Boolean combination of comparisons of integers, which RCF decides. So RCF is complete; its axioms are a decidable set, so it is decidable." },
      ],
      formula: String.raw`\operatorname{Th}(\mathbb R;\ +, \cdot, <) = \mathrm{RCF} \text{ decidable}`,
      text: "The theory of real closed fields is complete and decidable; it is the first-order theory of the ordered field of real numbers, and with it elementary Euclidean geometry is decidable.",
      concepts: ["mt:theory-rcf", "decidable-theory", "mt:complete-theory"], year: 1948, who: "Tarski" },

    // ------------------------------------------------------------ 03B Intuitionistic, modal logic, lambda calculus
    { id: "negative-translation", name: "Gödel–Gentzen negative translation", kind: "theorem", importance: 2, area: "03F", field: [3], msc: ["03F"], msc5: "03F25",
      proofs: [
        { id: "negative-translation/induction-on-derivations", name: "Induction on derivations", premises: [], methods: ["lo:structural-induction"], idea: "Translated formulas are stable (¬¬φ<sup>N</sup> → φ<sup>N</sup> is intuitionistically provable), so the translation of excluded middle is provable; the other rules translate rule by rule. In arithmetic the translations of the axioms are provable in HA because atomic formulas are decidable there.", fromDefinitions: true },
      ],
      formula: String.raw`\Gamma \vdash_{\mathrm{c}} \varphi \;\Rightarrow\; \Gamma^N \vdash_{\mathrm{i}} \varphi^N`,
      text: "Translate each formula by putting ¬¬ in front of atomic formulas, disjunctions and existential quantifiers. Whatever is provable classically has an intuitionistically provable translation; in arithmetic, PA ⊢ φ implies HA ⊢ φ<sup>N</sup>.",
      concepts: ["intuitionistic-logic", "peano-arithmetic", "heyting-arithmetic"], year: 1933, who: "Gödel; Gentzen" },
    { id: "pa-ha-equiconsistent", name: "PA and Heyting arithmetic are equiconsistent", kind: "corollary", importance: 1, area: "03F", field: [3], msc: ["03F"], msc5: "03F25",
      proofs: [
        { id: "pa-ha-equiconsistent/translating-a-contradiction", name: "Translating a contradiction", premises: ["negative-translation"], methods: ["lo:negative-translation-method"], idea: "A proof of 0 = 1 in PA translates into a proof in HA of the negative translation of 0 = 1, which is ¬¬(0 = 1), from which HA derives 0 = 1." },
      ],
      formula: String.raw`\operatorname{Con}(\mathrm{HA}) \to \operatorname{Con}(\mathrm{PA})`,
      text: "If Heyting arithmetic HA (Peano arithmetic on intuitionistic logic) is consistent, so is Peano arithmetic; the converse is trivial. The argument is finitary.",
      concepts: ["consistent-theory", "peano-arithmetic", "heyting-arithmetic"], year: 1933, who: "Gödel; Gentzen" },
    { id: "glivenko-theorem", name: "Glivenko's theorem", kind: "corollary", importance: 2, area: "03B", field: [3], msc: ["03B"], msc5: "03B20",
      proofs: [
        { id: "glivenko-theorem/negative-translation", name: "Negative translation of propositional formulas", premises: ["negative-translation"], methods: ["lo:negative-translation-method"], idea: "For propositional formulas the negative translation φ<sup>N</sup> is intuitionistically equivalent to ¬¬φ, because ¬¬ commutes with ∧ and → up to intuitionistic equivalence and ¬¬(φ ∨ ψ) is used for disjunctions." },
      ],
      formula: String.raw`\vdash_{\mathrm c} \varphi \iff \vdash_{\mathrm i} \neg\neg\varphi`,
      text: "A propositional formula is a classical tautology exactly when its double negation is provable intuitionistically.",
      concepts: ["intuitionistic-logic", "tautology"], year: 1929, who: "Glivenko" },
    { id: "kripke-completeness-intuitionistic", name: "Kripke completeness of intuitionistic logic", kind: "theorem", importance: 2, area: "03B", field: [3], msc: ["03B"], msc5: "03B20",
      proofs: [
        { id: "kripke-completeness-intuitionistic/canonical-model-of-prime", name: "Canonical model of prime theories", premises: ["st:zorn-lemma"], methods: ["st:zorn-argument", "canonical-model"], idea: "Soundness by induction on derivations. Conversely the worlds of the canonical model are the prime theories (closed under consequence, with φ or ψ for each φ ∨ ψ they contain), ordered by inclusion; Zorn's lemma extends a theory not proving φ to a prime one not proving φ, and the truth lemma shows that a world forces exactly its formulas." },
      ],
      formula: String.raw`\vdash_{\mathrm i} \varphi \iff \varphi \text{ holds in every Kripke model}`,
      text: "A formula is provable in intuitionistic logic exactly when it is forced at every world of every Kripke model (partially ordered frame, persistent valuation); for propositional logic finite models suffice, so intuitionistic propositional logic is decidable.",
      concepts: ["intuitionistic-logic", "kripke-model"], year: 1965, who: "Kripke" },
    { id: "intuitionistic-disjunction-property", name: "Disjunction property of intuitionistic logic", kind: "corollary", importance: 1, area: "03B", field: [3], msc: ["03B"], msc5: "03B20",
      proofs: [
        { id: "intuitionistic-disjunction-property/last-rule-of-a-cut-free", name: "Last rule of a cut-free derivation", premises: ["cut-elimination"], idea: "A cut-free LJ derivation of ⇒ φ ∨ ψ must end with a right ∨-rule, because there is nothing on the left and LJ allows only one formula on the right; its premise is ⇒ φ or ⇒ ψ." },
      ],
      formula: String.raw`\vdash_{\mathrm i} \varphi \vee \psi \;\Rightarrow\; \vdash_{\mathrm i} \varphi \ \text{or}\ \vdash_{\mathrm i} \psi`,
      text: "If φ ∨ ψ is provable intuitionistically, then φ or ψ is provable; similarly a provable existential sentence has a provable instance.",
      concepts: ["intuitionistic-logic", "sequent-calculus"], year: 1935, who: "Gentzen" },
    { id: "modal-completeness-k", name: "Completeness of the modal logic K", kind: "theorem", importance: 2, area: "03B", field: [3], msc: ["03B"], msc5: "03B45",
      proofs: [
        { id: "modal-completeness-k/canonical-model", name: "Canonical model", premises: ["lindenbaum-lemma"], methods: ["canonical-model"], idea: "The worlds of the canonical model are the maximal consistent sets of K (Lindenbaum's lemma), with w R v when every φ with □φ ∈ w lies in v. If □φ ∉ w, the set {ψ : □ψ ∈ w} ∪ {¬φ} is consistent and extends to a world v; this gives the truth lemma.", year: 1966, who: "Lemmon, Scott, Makinson" },
      ],
      formula: String.raw`\vdash_{\mathrm K} \varphi \iff \varphi \text{ valid on all Kripke frames}`,
      text: "A modal formula is a theorem of K exactly when it holds at every world of every Kripke model; S4 corresponds in the same way to the reflexive transitive frames.",
      concepts: ["normal-modal-logic", "kripke-model", "kripke-frame"], year: 1959, who: "Kripke" },
    { id: "gl-kripke-completeness", name: "Completeness of GL for finite frames", kind: "theorem", importance: 1, area: "03F", field: [3], msc: ["03F"], msc5: "03F45",
      proofs: [
        { id: "gl-kripke-completeness/finite-canonical-model-over", name: "Finite canonical model over the subformulas", premises: [], methods: ["canonical-model"], idea: "The usual canonical model fails because GL is not compact. Instead one takes as worlds the maximal consistent subsets of the finite set of subformulas of φ and their negations, with an accessibility relation that grows strictly in the number of □-formulas; Löb's axiom gives the truth lemma for □.", fromDefinitions: true },
      ],
      formula: String.raw`\vdash_{\mathrm{GL}} \varphi \iff \varphi \text{ valid on finite strict partial orders}`,
      text: "A modal formula is a theorem of the provability logic GL exactly when it holds in every finite Kripke model whose accessibility relation is a strict partial order (transitive and irreflexive). GL is decidable.",
      concepts: ["provability-logic-gl", "kripke-model"], year: 1971, who: "Segerberg" },
    { id: "church-rosser", name: "Church–Rosser theorem", kind: "theorem", importance: 3, area: "03B", field: [3], msc: ["03B"], msc5: "03B40",
      proofs: [
        { id: "church-rosser/parallel-reduction-tait-martin", name: "Parallel reduction (Tait, Martin-Löf)", premises: [], methods: ["lo:structural-induction"], idea: "Parallel reduction, which contracts any set of redexes at once, has the diamond property, shown by induction on terms; its reflexive transitive closure is β-reduction, so β-reduction is confluent.", fromDefinitions: true },
      ],
      formula: String.raw`M \twoheadrightarrow N_1,\ M \twoheadrightarrow N_2 \;\Rightarrow\; N_1 \twoheadrightarrow P,\ N_2 \twoheadrightarrow P`,
      text: "β-reduction is confluent: two reduction sequences from the same λ-term can be continued to a common term. Hence a term has at most one normal form, and the λ-calculus is consistent.",
      concepts: ["beta-reduction", "lambda-term"], year: 1936, who: "Church, Rosser" },
    { id: "strong-normalization-stlc", name: "Strong normalization of the simply typed λ-calculus", kind: "theorem", importance: 2, area: "03B", field: [3], msc: ["03B"], msc5: "03B40",
      proofs: [
        { id: "strong-normalization-stlc/reducibility-tait-s-method", name: "Reducibility (Tait's method)", premises: [], methods: ["lo:structural-induction", "tait-reducibility"], idea: "Define by induction on types the reducible terms: at a base type the strongly normalizing ones, at A → B those whose applications to reducible terms of type A are reducible. By induction on types reducible terms are strongly normalizing, and by induction on terms every typed term is reducible after substituting reducible terms.", fromDefinitions: true },
      ],
      formula: String.raw`\Gamma \vdash M : A \;\Rightarrow\; M \text{ strongly normalizing}`,
      text: "Every simply typed λ-term is strongly normalizing: no infinite β-reduction sequence starts from it.",
      concepts: ["simply-typed-lambda-term", "strongly-normalizing"], year: 1967, who: "Tait" },
    { id: "curry-howard", name: "Curry–Howard correspondence", kind: "theorem", importance: 3, area: "03B", field: [3], msc: ["03B"], msc5: "03B40",
      proofs: [
        { id: "curry-howard/term-assignment-to-natural", name: "Term assignment to natural deduction", premises: [], idea: "Assign a term to every proof by recursion on the derivation: assumptions are variables, →-introduction is λ-abstraction, →-elimination is application. The map is a bijection between derivations and typed terms, and a detour reduction step of Prawitz is exactly one β-step of the term.", fromDefinitions: true },
      ],
      formula: String.raw`x_1 : A_1, \dots, x_n : A_n \vdash M : B \iff A_1, \dots, A_n \vdash_{\mathrm{NJ}} B`,
      text: "Typed λ-terms correspond exactly to natural deduction proofs of intuitionistic implicational logic (with products for ∧): types are formulas, terms are proofs, and β-reduction is the removal of a detour (an introduction followed by an elimination) in a proof.",
      concepts: ["simply-typed-lambda-term", "natural-deduction", "intuitionistic-logic", "beta-reduction"], year: 1969, who: "Curry (1934, 1958); Howard (1969, published 1980)" },

    // ------------------------------------------------------------ 03F Incompleteness
    { id: "goedel-beta-lemma", name: "Gödel's β-function lemma", kind: "lemma", importance: 2, area: "03F", field: [3], msc: ["03F"], msc5: "03F40",
      proofs: [
        { id: "goedel-beta-lemma/chinese-remainder-theorem", name: "Chinese remainder theorem", premises: ["ent:chinese-remainder-theorem"], idea: "Choose d = m! with m larger than n and all a<sub>i</sub>; then the moduli 1 + (i + 1)d are pairwise coprime, and the Chinese remainder theorem gives c with the required remainders." },
      ],
      formula: String.raw`\beta(c, d, i) = c \bmod (1 + (i + 1)d) = a_i \ \ (i \le n)`,
      text: "For every finite sequence a<sub>0</sub>, …, a<sub>n</sub> of natural numbers there are c and d such that the function β, defined from + and · alone, returns a<sub>i</sub> for each i ≤ n. So finite sequences, and with them recursion, can be expressed in the language of + and ·.",
      concepts: ["goedel-numbering", "ent:congruence"], year: 1931, who: "Gödel" },
    { id: "representability-theorem", name: "Representability of computable functions in Q", kind: "theorem", importance: 2, area: "03F", field: [3], msc: ["03F"], msc5: "03F40",
      proofs: [
        { id: "representability-theorem/induction-on-mu-recursive", name: "Induction on μ-recursive definitions", premises: ["goedel-beta-lemma"], methods: ["lo:structural-induction"], idea: "The basic functions are represented by their defining terms; composition by existential combination; primitive recursion through the β-function, which codes the finite course of values; minimization by the least-number formula. Q proves enough about the numerals (n + m, n · m, x < n) for each step." },
      ],
      formula: String.raw`f(\bar n) = m \;\Rightarrow\; \mathrm Q \vdash \varphi_f(\underline{\bar n}, y) \leftrightarrow y = \underline m`,
      text: "Every computable (μ-recursive) function and every decidable relation on ℕ is representable in Robinson arithmetic Q, hence in every consistent extension of Q such as PA. In particular the proof relation of an effectively axiomatized theory is representable.",
      concepts: ["representable-relation", "robinson-arithmetic", "cc:mu-recursive-function"], year: 1931, who: "Gödel; Robinson (for Q, 1950)" },
    { id: "diagonal-lemma", name: "Diagonal lemma", kind: "lemma", importance: 3, area: "03F", field: [3], msc: ["03F"], msc5: "03F40",
      proofs: [
        { id: "diagonal-lemma/substituting-a-formula-into", name: "Substituting a formula into itself", premises: ["representability-theorem"], methods: ["lo:arithmetization-of-syntax", "st:diagonal-argument"], idea: "The diagonal function, sending the code of a formula θ(x) to the code of θ(code of θ), is computable and so representable. Let θ(x) say that ψ holds of the diagonalization of x, with code t; σ = θ(t) is the diagonalization of θ, and Q proves σ ↔ ψ(code of σ)." },
      ],
      formula: String.raw`\mathrm Q \vdash \sigma \leftrightarrow \psi(\ulcorner \sigma \urcorner)`,
      text: "For every formula ψ(x) with one free variable there is a sentence σ that Q proves equivalent to ψ applied to the Gödel number of σ: σ says of itself that it has the property ψ.",
      concepts: ["goedel-numbering", "robinson-arithmetic", "sentence"], year: 1934, who: "Gödel (1931, implicitly); Carnap (1934)" },
    { id: "goedel-first-incompleteness", name: "Gödel's first incompleteness theorem", kind: "theorem", importance: 5, area: "03F", field: [3], msc: ["03F"], msc5: "03F40",
      proofs: [
        { id: "goedel-first-incompleteness/the-sentence-that-says-it", name: "The sentence that says it is unprovable", premises: ["diagonal-lemma"], methods: ["lo:arithmetization-of-syntax"], idea: "The diagonal lemma applied to ¬Prov<sub>T</sub>(x) gives G with T ⊢ G ↔ ¬Prov<sub>T</sub>(code of G). If T ⊢ G, the proof is a number p, and Q proves Prf<sub>T</sub>(p, code of G), so T ⊢ Prov<sub>T</sub>(code of G) and T is inconsistent. If T ⊢ ¬G, then T ⊢ Prov<sub>T</sub>(code of G) although no number is a proof of G, contradicting ω-consistency.", year: 1931, who: "Gödel" },
        { id: "goedel-first-incompleteness/via-essential-undecidability", name: "Via essential undecidability", premises: ["essential-undecidability-q", "complete-axiomatized-decidable"], year: 1953, who: "Tarski, Mostowski, Robinson; Kleene",
          idea: "A complete, consistent, effectively axiomatized theory is decidable; but every consistent extension of Q is undecidable. So such a theory cannot be complete. This proof assumes only consistency, but gives no explicit sentence." },
      ],
      formula: String.raw`T \nvdash G_T,\quad T \nvdash \neg G_T`,
      text: "Every consistent, effectively axiomatized theory that contains Robinson arithmetic is incomplete: there is a sentence G<sub>T</sub> of arithmetic that T neither proves nor refutes. In Gödel's form ω-consistency is assumed for the second half; G<sub>T</sub> is true in ℕ.",
      concepts: ["consistent-theory", "mt:complete-theory", "axiomatizable-theory", "omega-consistent"], year: 1931, who: "Gödel" },
    { id: "rosser-theorem", name: "Rosser's theorem", kind: "theorem", importance: 2, area: "03F", field: [3], msc: ["03F"], msc5: "03F40",
      proofs: [
        { id: "rosser-theorem/rosser-sentence", name: "Rosser sentence", premises: ["diagonal-lemma"], methods: ["lo:arithmetization-of-syntax"], idea: "Apply the diagonal lemma to the formula “for every proof of x there is a smaller proof of the negation of x”. Because Q proves the facts about bounded searches over numerals, a proof of the Rosser sentence or of its negation yields, by comparing the codes, a contradiction in T." },
      ],
      formula: String.raw`\mathrm{Prov}^R_T(x) = \text{proof of } x \text{ before any proof of } \neg x`,
      text: "The first incompleteness theorem holds with consistency alone: every consistent, effectively axiomatized extension of Q has a sentence it neither proves nor refutes.",
      concepts: ["consistent-theory", "mt:complete-theory", "robinson-arithmetic"], year: 1936, who: "Rosser" },
    { id: "essential-undecidability-q", name: "Essential undecidability of Robinson arithmetic", kind: "theorem", importance: 1, area: "03F", field: [3], msc: ["03F"], msc5: "03F40",
      proofs: [
        { id: "essential-undecidability-q/diagonalization-against", name: "Diagonalization against a decision procedure", premises: ["representability-theorem"], methods: ["st:diagonal-argument", "lo:arithmetization-of-syntax"], idea: "If T were decidable, the set D of codes e of formulas θ(x) with T ⊢ ¬θ(code of θ) would be decidable and so represented by a formula δ(x) in Q. For e the code of δ: if e ∈ D, then T ⊢ ¬δ(e) and T ⊢ δ(e); if e ∉ D, then T ⊢ ¬δ(e), so e ∈ D. Either way a contradiction." },
      ],
      formula: String.raw`\mathrm Q \subseteq T \text{ consistent} \;\Rightarrow\; T \text{ undecidable}`,
      text: "Every consistent theory that contains Q (in the same language) is undecidable; in particular PA and true arithmetic are undecidable.",
      concepts: ["robinson-arithmetic", "decidable-theory", "consistent-theory"], year: 1953, who: "Tarski, Mostowski, Robinson" },
    { id: "derivability-conditions", name: "Hilbert–Bernays–Löb derivability conditions", kind: "lemma", importance: 2, area: "03F", field: [3], msc: ["03F"], msc5: "03F40",
      proofs: [
        { id: "derivability-conditions/formalized-sigma-1", name: "Formalized Σ<sub>1</sub>-completeness", premises: ["representability-theorem"], methods: ["lo:arithmetization-of-syntax", "lo:structural-induction"], idea: "D1 holds because a proof is a number whose proof property is represented; D2 by formalizing the concatenation of proofs. D3 formalizes, inside PA, the fact that every true Σ<sub>1</sub> sentence is provable, by induction on the construction of Σ<sub>1</sub> formulas." },
      ],
      formula: String.raw`\mathrm{PA} \vdash \operatorname{Prov}(\ulcorner\varphi\urcorner) \to \operatorname{Prov}(\ulcorner\operatorname{Prov}(\ulcorner\varphi\urcorner)\urcorner)`,
      text: "For the standard provability predicate of PA: (D1) if PA ⊢ φ then PA ⊢ Prov(φ); (D2) PA proves that Prov is closed under modus ponens; (D3) PA proves Prov(φ) → Prov(Prov(φ)), shown.",
      concepts: ["provability-predicate", "peano-arithmetic"], year: 1955, who: "Hilbert, Bernays (1939); Löb" },
    { id: "goedel-second-incompleteness", name: "Gödel's second incompleteness theorem", kind: "theorem", importance: 5, area: "03F", field: [3], msc: ["03F"], msc5: "03F40",
      proofs: [
        { id: "goedel-second-incompleteness/formalizing-the-first-theorem", name: "Formalizing the first theorem", premises: ["diagonal-lemma", "derivability-conditions"], methods: ["lo:arithmetization-of-syntax"], idea: "For the Gödel sentence G with T ⊢ G ↔ ¬Prov(G), the derivability conditions let T prove the first half of the first theorem: Con(T) → ¬Prov(G), hence Con(T) → G. If T proved Con(T), it would prove G, which the first theorem excludes.", year: 1939, who: "Hilbert, Bernays" },
      ],
      formula: String.raw`T \nvdash \operatorname{Con}(T)`,
      text: "A consistent, effectively axiomatized theory that contains Peano arithmetic (enough arithmetic for the derivability conditions) does not prove its own consistency statement. Hilbert's programme of a finitary consistency proof for all of mathematics therefore cannot be carried out within the theory itself.",
      concepts: ["consistency-statement", "provability-predicate", "peano-arithmetic"], year: 1931, who: "Gödel; Hilbert, Bernays (1939)" },
    { id: "loeb-theorem", name: "Löb's theorem", kind: "theorem", importance: 3, area: "03F", field: [3], msc: ["03F"], msc5: "03F40",
      proofs: [
        { id: "loeb-theorem/diagonal-sentence-for-prov-x", name: "Diagonal sentence for Prov(x) → φ", premises: ["diagonal-lemma", "derivability-conditions"], idea: "Take by the diagonal lemma ψ with PA ⊢ ψ ↔ (Prov(ψ) → φ). With D1–D3, PA ⊢ Prov(ψ) → Prov(φ), and with the hypothesis PA ⊢ Prov(ψ) → φ, i.e. PA ⊢ ψ; then PA ⊢ Prov(ψ) by D1 and so PA ⊢ φ." },
      ],
      formula: String.raw`\mathrm{PA} \vdash \operatorname{Prov}(\ulcorner\varphi\urcorner) \to \varphi \;\Rightarrow\; \mathrm{PA} \vdash \varphi`,
      text: "If PA proves that the provability of φ implies φ, then PA proves φ. It answers Henkin's question (1952): the sentence saying of itself that it is provable is provable. The second incompleteness theorem is the case φ = (0 = 1).",
      concepts: ["provability-predicate", "peano-arithmetic"], year: 1955, who: "Löb" },
    { id: "tarski-undefinability", name: "Tarski's undefinability theorem", kind: "theorem", importance: 4, area: "03F", field: [3], msc: ["03F"], msc5: "03F40",
      proofs: [
        { id: "tarski-undefinability/liar-sentence", name: "Liar sentence", premises: ["diagonal-lemma"], methods: ["lo:arithmetization-of-syntax"], idea: "If a formula Tr(x) defined truth, the diagonal lemma applied to ¬Tr(x) would give a sentence λ with ℕ ⊨ λ ↔ ¬Tr(code of λ), that is, λ would be true exactly when it is not true.", year: 1933, who: "Tarski" },
      ],
      formula: String.raw`\{ \ulcorner\sigma\urcorner : \mathbb N \models \sigma \} \text{ not definable in } \mathbb N`,
      text: "The set of Gödel numbers of the sentences true in the standard model of arithmetic is not definable in arithmetic itself: arithmetical truth is not arithmetical.",
      concepts: ["true-arithmetic", "mt:definable-set", "goedel-numbering"], year: 1933, who: "Tarski; Gödel (1931, letter)" },
    { id: "solovay-arithmetical-completeness", name: "Solovay's arithmetical completeness theorem", kind: "theorem", importance: 2, area: "03F", field: [3], msc: ["03F"], msc5: "03F45",
      proofs: [
        { id: "solovay-arithmetical-completeness/embedding-a-finite-kripke", name: "Embedding a finite Kripke model into PA", premises: ["loeb-theorem", "gl-kripke-completeness"], idea: "Soundness: GL's axioms translate to D2, D3 and formalized Löb's theorem. Completeness: if GL does not prove φ, take a finite Kripke countermodel; a function defined by a multiple diagonal construction (Solovay function) climbs the worlds, and sentences saying “the limit is world w” interpret the variables so that PA does not prove φ*." },
      ],
      formula: String.raw`\mathrm{GL} \vdash \varphi \iff \mathrm{PA} \vdash \varphi^* \ \ (\text{every arithmetical interpretation } {}^*)`,
      text: "A modal formula is a theorem of GL exactly when PA proves every arithmetical translation of it, with □ read as the provability predicate of PA. GL captures exactly what PA can prove about its own provability.",
      concepts: ["provability-logic-gl", "provability-predicate", "kripke-model"], year: 1976, who: "Solovay" },
    { id: "paris-harrington", name: "Paris–Harrington theorem", kind: "theorem", importance: 3, area: "03F", field: [3], msc: ["03F"], msc5: "03F30",
      proofs: [
        { id: "paris-harrington/indicators-large-homogeneous", name: "Indicators: large homogeneous sets give models of PA", premises: ["goedel-second-incompleteness"], methods: ["top:compactness-argument"], idea: "PH is true by the infinite Ramsey theorem and a compactness argument (König's lemma). PA proves that PH implies the consistency (indeed the 1-consistency) of PA, because relatively large homogeneous sets for suitable colourings yield initial segments of a nonstandard model that are models of PA; so PA ⊬ PH by the second incompleteness theorem." },
      ],
      formula: String.raw`\mathrm{PA} \nvdash \mathrm{PH}`,
      text: "The strengthened finite Ramsey theorem PH, in which the homogeneous set H must also satisfy |H| > min H, is true but not provable in Peano arithmetic. It was the first natural combinatorial statement shown independent of PA.",
      concepts: ["peano-arithmetic", "mt:nonstandard-model", "co:ramsey-number"], year: 1977, who: "Paris, Harrington" },
    { id: "goodstein-theorem", name: "Goodstein's theorem", kind: "theorem", importance: 3, area: "03F", field: [3], msc: ["03F"], msc5: "03F30",
      proofs: [
        { id: "goodstein-theorem/ordinals-below-epsilon-0", name: "Ordinals below ε<sub>0</sub> dominate the sequence", premises: ["st:ordinals-well-ordered"], idea: "Replace the base b in the hereditary representation by ω; this gives ordinals below ε<sub>0</sub> that strictly decrease along the sequence. Since the ordinals are well-ordered, the sequence must stop at 0." },
      ],
      formula: String.raw`G_m(0) = m,\quad G_m(n) = 0 \ \ (n \text{ large})`,
      text: "Every Goodstein sequence reaches 0: write m in hereditary base 2, replace every 2 by 3 and subtract 1, write the result in hereditary base 3, replace every 3 by 4 and subtract 1, and so on.",
      concepts: ["epsilon-zero", "st:ordinal"], year: 1944, who: "Goodstein" },
    { id: "cut-elimination", name: "Gentzen's cut elimination (Hauptsatz)", kind: "theorem", importance: 3, area: "03F", field: [3], msc: ["03F"], msc5: "03F05",
      proofs: [
        { id: "cut-elimination/double-induction-on-cut-rank", name: "Double induction on cut rank and height", premises: [], methods: ["lo:mathematical-induction"], idea: "Eliminate a topmost cut of maximal complexity by permuting it upwards past the rules above it, or, when the cut formula is principal on both sides, by replacing it with cuts on its immediate subformulas; a double induction on the complexity of the cut formula and the height of the derivation shows termination (Gentzen's mix rule handles contractions).", fromDefinitions: true },
      ],
      formula: String.raw`\mathrm{LK} \vdash \Gamma \Rightarrow \Delta \;\Rightarrow\; \mathrm{LK}^{-\mathrm{cut}} \vdash \Gamma \Rightarrow \Delta`,
      text: "Every sequent derivable in LK (or LJ) has a derivation without the cut rule. Cut-free derivations have the subformula property, which makes them analysable.",
      concepts: ["sequent-calculus", "cut-rule"], year: 1935, who: "Gentzen" },
    { id: "subformula-property", name: "Subformula property", kind: "corollary", importance: 1, area: "03F", field: [3], msc: ["03F"], msc5: "03F05",
      proofs: [
        { id: "subformula-property/inspection-of-the-cut-free", name: "Inspection of the cut-free rules", premises: ["cut-elimination"], idea: "Every rule other than cut has all formulas of its premises among the subformulas of the formulas of its conclusion; by induction from the end sequent upwards." },
      ],
      formula: String.raw`\psi \in \text{derivation} \;\Rightarrow\; \psi \text{ subformula of } \Gamma \Rightarrow \Delta`,
      text: "Every formula in a cut-free derivation of a sequent is a subformula (up to substitution of terms) of a formula of the end sequent. Consequences: consistency of pure logic and decidability of intuitionistic propositional logic.",
      concepts: ["sequent-calculus"], year: 1935, who: "Gentzen" },
    { id: "herbrand-theorem", name: "Herbrand's theorem", kind: "theorem", importance: 2, area: "03F", field: [3], msc: ["03F"], msc5: "03F05",
      proofs: [
        { id: "herbrand-theorem/standard", name: "Standard proof", premises: ["cut-elimination"], idea: "A cut-free derivation of a prenex sequent can be rearranged so that all quantifier rules come below a midsequent containing only quantifier-free formulas; the midsequent is the disjunction of instances, and it is propositionally valid." },
      ],
      formula: String.raw`\vdash \varphi(\bar t_1) \vee \dots \vee \varphi(\bar t_k)`,
      formula: String.raw`\vdash \exists \bar x\, \varphi(\bar x) \iff \vdash \varphi(\bar t_1) \vee \dots \vee \varphi(\bar t_k)`.replace("\\exists \\bar x\\, \\varphi(\\bar x)", "\\varphi(\\bar x)\\ \\text{as existential sentence}"),
      text: "A prenex existential sentence with quantifier-free matrix φ (in a language with terms) is provable exactly when some finite disjunction of instances of φ by closed terms is a propositional tautology. With Skolemization this reduces first-order provability to propositional logic.",
      concepts: ["sequent-calculus", "quantifier-free-formula", "tautology"], year: 1930, who: "Herbrand; Gentzen (midsequent, 1935)" },
    { id: "normalization-natural-deduction", name: "Normalization of natural deduction", kind: "theorem", importance: 2, area: "03F", field: [3], msc: ["03F"], msc5: "03F05",
      proofs: [
        { id: "normalization-natural-deduction/removing-maximal-formulas", name: "Removing maximal formulas", premises: [], methods: ["lo:mathematical-induction"], idea: "Repeatedly remove a maximal formula of highest complexity that is topmost; each step replaces it by derivations of smaller formulas, and an induction on the pair (maximal complexity, number of such formulas) terminates. Strong normalization follows by Tait's method.", fromDefinitions: true },
      ],
      formula: String.raw`\Gamma \vdash_{\mathrm{NJ}} \varphi \;\Rightarrow\; \text{normal derivation of } \varphi`,
      text: "Every natural deduction derivation can be transformed into a normal one, in which no formula is introduced and immediately eliminated; normal derivations have the subformula property. Under Curry–Howard this is normalization of typed λ-terms.",
      concepts: ["natural-deduction", "intuitionistic-logic"], year: 1965, who: "Prawitz" },
    { id: "gentzen-consistency", name: "Gentzen's consistency proof for PA", kind: "theorem", importance: 3, area: "03F", field: [3], msc: ["03F"], msc5: "03F15",
      proofs: [
        { id: "gentzen-consistency/ordinal-assignment", name: "Ordinal assignment and reduction of cuts", premises: ["cut-elimination"], methods: ["lo:cut-elimination-method", "st:transfinite-induction-method"], idea: "Assign to every derivation in a sequent calculus for PA an ordinal below ε<sub>0</sub>. A derivation of the empty sequent could be transformed, by cut reductions as in the Hauptsatz and by unfolding induction inferences into finite iterations, into one with a smaller ordinal that is still a derivation of the empty sequent; transfinite induction up to ε<sub>0</sub> excludes this. (Schütte's version: cut elimination for PA with the infinitary ω-rule.)", year: 1936, who: "Gentzen" },
      ],
      formula: String.raw`\mathrm{PRA} + \mathrm{TI}(\varepsilon_0) \vdash \operatorname{Con}(\mathrm{PA})`,
      text: "The consistency of Peano arithmetic follows, in primitive recursive arithmetic, from transfinite induction along a primitive recursive well-ordering of type ε<sub>0</sub> for quantifier-free formulas.",
      concepts: ["epsilon-zero", "consistency-statement", "peano-arithmetic", "sequent-calculus"], year: 1936, who: "Gentzen; Schütte (1951)" },
    { id: "gentzen-ti-unprovable", name: "PA does not prove transfinite induction up to ε<sub>0</sub>", kind: "corollary", importance: 2, area: "03F", field: [3], msc: ["03F"], msc5: "03F15",
      proofs: [
        { id: "gentzen-ti-unprovable/otherwise-pa-would-prove-its", name: "Otherwise PA would prove its consistency", premises: ["gentzen-consistency", "goedel-second-incompleteness"], idea: "If PA proved TI(ε<sub>0</sub>), it would prove Con(PA) by formalizing Gentzen's proof, contradicting the second incompleteness theorem. The positive half (TI(α) for α < ε<sub>0</sub>) is Gentzen's 1943 proof by induction on the height of ω-towers." },
      ],
      formula: String.raw`\mathrm{PA} \nvdash \mathrm{TI}(\varepsilon_0),\quad |\mathrm{PA}| = \varepsilon_0`,
      text: "Peano arithmetic proves transfinite induction along every primitive recursive well-ordering of type below ε<sub>0</sub>, but not along ε<sub>0</sub> itself; its proof-theoretic ordinal is ε<sub>0</sub>.",
      concepts: ["proof-theoretic-ordinal", "epsilon-zero", "peano-arithmetic"], year: 1943, who: "Gentzen" },
    { id: "provably-total-functions-pa", name: "Provably total functions of PA", kind: "theorem", importance: 2, area: "03F", field: [3], msc: ["03F"], msc5: "03F30",
      proofs: [
        { id: "provably-total-functions-pa/ordinal-analysis-and-the-fast", name: "Ordinal analysis and the fast-growing hierarchy", premises: ["gentzen-consistency"], methods: ["lo:cut-elimination-method"], idea: "Gentzen's ordinal assignment applied to a proof of totality of f bounds the computation of f by a descending sequence of ordinals below the ordinal of the proof (Kreisel's no-counterexample interpretation; Wainer). Conversely PA proves induction up to each α < ε<sub>0</sub> and hence the totality of F<sub>α</sub>." },
      ],
      formula: String.raw`\mathrm{PA} \vdash \text{“}f \text{ total”} \iff f \le F_\alpha \ \ (\alpha < \varepsilon_0)`,
      text: "The computable functions that Peano arithmetic proves total are exactly those computable by recursion along ordinals below ε<sub>0</sub>, equivalently those eventually dominated by some F<sub>α</sub>, α < ε<sub>0</sub>, of the fast-growing hierarchy.",
      concepts: ["cc:computable-function", "epsilon-zero", "peano-arithmetic"], year: 1970, who: "Kreisel (1952); Wainer" },
    { id: "kirby-paris", name: "Kirby–Paris theorem", kind: "theorem", importance: 2, area: "03F", field: [3], msc: ["03F"], msc5: "03F30",
      proofs: [
        { id: "kirby-paris/goodstein-lengths-grow-like-f", name: "Goodstein lengths grow like F<sub>ε<sub>0</sub></sub>", premises: ["provably-total-functions-pa"], idea: "The number of steps until the Goodstein sequence of m reaches 0 grows like the Hardy function at ε<sub>0</sub> and eventually dominates every F<sub>α</sub>, α < ε<sub>0</sub>. If PA proved Goodstein's theorem, it would prove this function total, contradicting the classification of the provably total functions. Kirby and Paris' original proof used indicators in nonstandard models.", year: 1983, who: "Cichon" },
      ],
      formula: String.raw`\mathrm{PA} \nvdash \text{Goodstein's theorem}`,
      text: "Goodstein's theorem, though true, is not provable in Peano arithmetic.",
      concepts: ["peano-arithmetic", "epsilon-zero"], year: 1982, who: "Kirby, Paris" },

    // ------------------------------------------------------------ 03G Algebraic logic
    { id: "lindenbaum-algebra-boolean", name: "The Lindenbaum–Tarski algebra is a Boolean algebra", kind: "theorem", importance: 1, area: "03G", field: [3], msc: ["03G"], msc5: "03G05",
      proofs: [
        { id: "lindenbaum-algebra-boolean/derivable-laws-of-the-calculus", name: "Derivable laws of the calculus", premises: [], idea: "Provable equivalence is a congruence for the connectives, and the Boolean algebra laws are provable equivalences of the calculus.", fromDefinitions: true },
      ],
      formula: String.raw`[\varphi] \wedge [\psi] = [\varphi \wedge \psi],\quad \neg[\varphi] = [\neg\varphi]`,
      text: "For every classical theory the classes of formulas modulo provable equivalence form a Boolean algebra with the operations shown, the top element being the class of provable formulas; the theory is consistent exactly when the algebra has two different elements. For propositional logic with n variables it is the free Boolean algebra with 2<sup>2<sup>n</sup></sup> elements.",
      concepts: ["lindenbaum-algebra", "ga:boolean-algebra"], year: 1935, who: "Lindenbaum, Tarski" },
    { id: "heyting-algebra-completeness", name: "Algebraic completeness of intuitionistic logic", kind: "theorem", importance: 1, area: "03G", field: [3], msc: ["03G"], msc5: "03G10",
      proofs: [
        { id: "heyting-algebra-completeness/lindenbaum-algebra", name: "Lindenbaum algebra of intuitionistic logic", premises: [], methods: ["canonical-model"], idea: "Soundness by checking the axioms and rules. Conversely the Lindenbaum–Tarski algebra of intuitionistic logic is a Heyting algebra, and under the valuation p ↦ [p] each formula takes its own class as value, which is 1 only for provable formulas.", fromDefinitions: true },
      ],
      formula: String.raw`\vdash_{\mathrm i} \varphi \iff v(\varphi) = 1 \ \ (\text{every Heyting algebra and } v)`,
      text: "An intuitionistic propositional formula is provable exactly when it takes the value 1 under every valuation in every Heyting algebra. Topological models (the open sets of ℝ) suffice (Tarski 1938).",
      concepts: ["lindenbaum-algebra", "intuitionistic-logic", "ga:heyting-algebra"], year: 1938, who: "Tarski; Stone (1937)" },

    // ------------------------------------------------------------ added 6 November 2026 (B119, package 3)
    { id: "goedel-speed-up", name: "Gödel's speed-up theorem", kind: "theorem", importance: 2, area: "03F", field: [3], msc: ["03F"], msc5: "03F20",
      proofs: [
        { id: "goedel-speed-up/short-proof-sentences", name: "Sentences that deny short proofs", premises: ["diagonal-lemma"], idea: "By the diagonal lemma there are sentences φ<sub>n</sub> saying “I have no proof of length less than f(n) in the weaker system”. They are true and provable there, but only by long proofs; in the stronger system, which proves the consistency or reflection needed, each φ<sub>n</sub> has a proof whose length grows only linearly in n." },
      ],
      formula: String.raw`|\varphi_n|_{T} > f\bigl(|\varphi_n|_{T'}\bigr)`,
      text: "For every computable function f there are infinitely many sentences φ<sub>n</sub> provable in first-order arithmetic whose shortest proofs there are longer than f applied to the length of their shortest proofs in second-order arithmetic; similarly between the n-th and the (n + 1)-th order (Gödel 1936, proved by Buss 1994).",
      concepts: ["formal-proof", "peano-arithmetic", "second-order-logic"],
      year: 1936, who: "Gödel; Buss (1994)" },
    { id: "dialectica-interpretation-soundness", name: "Gödel's Dialectica interpretation", kind: "theorem", importance: 2, area: "03F", field: [3], msc: ["03F"], msc5: "03F10",
      proofs: [
        { id: "dialectica-interpretation-soundness/induction-and-negative-translation", name: "Induction on derivations and negative translation", premises: ["negative-translation"], methods: ["lo:structural-induction", "lo:negative-translation-method"], idea: "By induction on derivations in Heyting arithmetic one constructs, for each proved formula A with interpretation ∃x∀y A<sub>D</sub>(x, y), terms of Gödel's system T of primitive recursive functionals of finite type that witness x; contraction needs decidability of the quantifier-free A<sub>D</sub>. Composed with the negative translation from PA to HA, this reduces the consistency of PA to that of T." },
      ],
      formula: String.raw`\mathrm{HA} \vdash A \;\Rightarrow\; \mathrm T \vdash A_D(t, y)`,
      text: "For every formula A provable in Heyting arithmetic there are closed terms t of Gödel's system T with T ⊢ A<sub>D</sub>(t, y), where ∃x∀y A<sub>D</sub>(x, y) is the Dialectica interpretation of A. Hence PA is consistent relative to T, a quantifier-free theory of computable functionals (Gödel 1958); the method yields bounds from proofs (proof mining).",
      concepts: ["dialectica-interpretation", "heyting-arithmetic", "consistent-theory"],
      year: 1958, who: "Gödel" },
    { id: "realizability-soundness", name: "Soundness of Kleene realizability", kind: "theorem", importance: 2, area: "03F", field: [3], msc: ["03F"], msc5: "03F30",
      proofs: [
        { id: "realizability-soundness/induction-on-derivations", name: "Induction on derivations", premises: [], methods: ["lo:structural-induction"], fromDefinitions: true, idea: "Each axiom of Heyting arithmetic has a realizer given by an explicit index of a computable function, and each rule transforms realizers of the premises computably into a realizer of the conclusion; induction is realized by primitive recursion." },
      ],
      formula: String.raw`\mathrm{HA} \vdash A \;\Rightarrow\; e \mathrel{\mathbf r} A \text{ for a numeral } e`,
      text: "For every sentence A provable in Heyting arithmetic some number e realizes A, and HA proves this. Consequences: HA is closed under Church's rule (a proved ∀x∃y A yields a computable witness function) and is consistent with Church's thesis, so intuitionistic arithmetic has the explicit-definability properties that PA lacks (Kleene 1945, Nelson 1947).",
      concepts: ["realizability", "heyting-arithmetic", "cc:computable-function"],
      year: 1945, who: "Kleene; Nelson (1947)" },
    { id: "resolution-completeness", name: "Completeness of resolution", kind: "theorem", importance: 3, area: "03B", field: [3, 68], msc: ["03B", "68V"], msc5: "03B35",
      proofs: [
        { id: "resolution-completeness/herbrand-and-lifting", name: "Ground completeness, Herbrand and lifting", premises: ["herbrand-theorem", "propositional-compactness"], idea: "An unsatisfiable set of clauses has, by Herbrand's theorem and compactness, a finite unsatisfiable set of ground instances; propositional resolution refutes it (induction on the number of atoms). The lifting lemma, based on most general unifiers, turns the ground refutation into a refutation of the original clauses." },
      ],
      formula: String.raw`S \text{ unsatisfiable} \iff \square \in \operatorname{Res}^*(S)`,
      text: "A set S of clauses of first-order logic is unsatisfiable if and only if the empty clause can be derived from it by the resolution rule with unification; so resolution is a complete refutation method (Robinson 1965), the basis of automated theorem proving and logic programming.",
      concepts: ["resolution-rule", "propositional-satisfiable", "conjunctive-normal-form"],
      year: 1965, who: "J. A. Robinson" },
    { id: "bolzano-weierstrass-aca0", name: "Bolzano–Weierstrass is equivalent to arithmetical comprehension", kind: "theorem", importance: 2, area: "03F", field: [3], msc: ["03F", "03B"], msc5: "03F35",
      proofs: [
        { id: "bolzano-weierstrass-aca0/reversal", name: "Proof in ACA₀ and reversal", premises: ["ana:bolzano-weierstrass"], idea: "The usual bisection proof of Bolzano–Weierstrass needs only arithmetical comprehension to choose in which half infinitely many terms lie. Conversely, from a one-to-one function f one builds a bounded sequence whose convergence encodes the range of f; applying Bolzano–Weierstrass yields the range, which is the comprehension needed for ACA₀ over RCA₀." },
      ],
      formula: String.raw`\mathrm{RCA}_0 \vdash \mathrm{BW} \leftrightarrow \mathrm{ACA}_0`,
      text: "Over the base system RCA<sub>0</sub> of recursive comprehension, the Bolzano–Weierstrass theorem (every bounded sequence of reals has a convergent subsequence) is equivalent to the axiom scheme of arithmetical comprehension; a typical result of reverse mathematics (Friedman 1975, Simpson).",
      concepts: ["second-order-arithmetic", "ana:sequence-limit"],
      year: 1975, who: "Friedman; Simpson" },
    { id: "system-f-strong-normalization", name: "Strong normalization of System F (Girard)", kind: "theorem", importance: 2, area: "03B", field: [3], msc: ["03B"], msc5: "03B40",
      proofs: [
        { id: "system-f-strong-normalization/reducibility-candidates", name: "Reducibility candidates", premises: [], methods: ["lo:structural-induction", "tait-reducibility"], fromDefinitions: true, idea: "Tait's reducibility method does not work directly because a type variable may be instantiated by any type, including the one being defined. Girard interprets type variables by arbitrary reducibility candidates (sets of strongly normalizing terms with closure properties) and shows by induction on typing derivations that every term lies in the interpretation of its type." },
      ],
      formula: String.raw`\Gamma \vdash_{F} M : A \;\Rightarrow\; M \text{ strongly normalizing}`,
      text: "Every term of the polymorphic λ-calculus System F is strongly normalizing (Girard 1971). As a consequence the functions definable in System F are exactly those provably total in second-order arithmetic, and System F is consistent as a logic.",
      concepts: ["system-f", "strongly-normalizing"],
      year: 1971, who: "Girard" },
    { id: "boehm-theorem", name: "Böhm's theorem", kind: "theorem", importance: 2, area: "03B", field: [3], msc: ["03B"], msc5: "03B40",
      proofs: [
        { id: "boehm-theorem/boehm-out", name: "Böhm-out technique", premises: ["church-rosser"], idea: "Two distinct βη-normal forms differ at some position of their Böhm trees; applying both terms to suitable arguments that select this position and erase the rest (Böhm-out) reduces them to K and K*, the two projections. Uniqueness of normal forms by Church–Rosser shows that the separation is consistent." },
      ],
      formula: String.raw`M \ne_{\beta\eta} N \;\Rightarrow\; M \vec P =_\beta \mathbf{T},\ N \vec P =_\beta \mathbf{F}`,
      text: "For every two closed λ-terms M and N with distinct βη-normal forms there are terms P<sub>1</sub>, …, P<sub>k</sub> such that MP<sub>1</sub>…P<sub>k</sub> reduces to true and NP<sub>1</sub>…P<sub>k</sub> to false. Hence identifying two such terms makes the λ-calculus inconsistent.",
      concepts: ["lambda-term", "beta-reduction"],
      year: 1968, who: "Böhm" },
    { id: "sahlqvist-theorem", name: "Sahlqvist's theorem", kind: "theorem", importance: 2, area: "03B", field: [3], msc: ["03B"], msc5: "03B45",
      proofs: [
        { id: "sahlqvist-theorem/minimal-valuations", name: "Minimal valuations and canonicity", premises: ["modal-completeness-k"], methods: ["canonical-model"], idea: "For a Sahlqvist formula the antecedent can be satisfied by a minimal valuation, which is first-order definable; substituting it gives the first-order correspondent. The same argument on the canonical model shows that the formula is valid on its frame (canonicity), so the canonical model construction of K extends to the logic." },
      ],
      formula: String.raw`\mathrm K \oplus \Sigma \text{ complete for } \{F : F \models \chi_\Sigma\}`,
      text: "Every Sahlqvist formula of modal logic corresponds on Kripke frames to an effectively computable first-order condition on the accessibility relation, and every normal modal logic axiomatized by Sahlqvist formulas is complete for the class of frames defined by these conditions (examples: T, S4, S5 with reflexivity, transitivity, symmetry).",
      concepts: ["normal-modal-logic", "kripke-frame", "modal-formula"],
      year: 1975, who: "Sahlqvist" },
  ],
};
