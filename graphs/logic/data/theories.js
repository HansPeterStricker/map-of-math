// Theories and programs with their home in logic/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js logic.
//
// Fields of an entry:
//   id, name        identifier (unique among the theories of this file) and English name
//   kind            "theory" or "program"
//   formal          true at a formal system (optional)
//   state           only programs: "open" | "partly-realized" | "realized" | "abandoned"
//   aliases         further names (optional; rules of graphs/CLAUDE.md 2.1)
//   importance      1 to 5 (skill 20); complexity 1 to 5 (skill 50: of the central statements, at a program of its goal)
//   subarea, field, msc, msc5   classification as for theorems; the first class of msc gives the home folder
//   year, who       origin (optional)
//   goal            only programs, required: the goal in one or two sentences
//   formula         only formal systems: the axioms in short form
//   text            what the theory describes and what its central statements achieve
//   concepts        concepts in which the theory is formulated without belonging to it (optional)
//   isA             concepts of which the theory is a case (optional; formal systems)
//   uses            theories this one builds on (optional)
//   partOf          theories or programs this one is a part of (optional)
//   central         the central theorems of a theory or the guiding conjectures of a program; a subset of members.theorems
//                   (with the members of the parts)
//   axioms          only theories: the statements the theory assumes without proof; a subset of members.theorems (todo B333)
//   missingCentral  names of central theorems that are not nodes yet; step 5 of todo B305 replaces them by ids in central
//   members         { concepts, theorems, methods }: the nodes that belong to the theory
//   refs            standard works: { work, loc? }, work a key of shared_scripts/references.js (optional)
// References without prefix are nodes of this folder; "<prefix>:<id>" are nodes of other folders.
window.LO_THEORIES = {
  title: "Theories and programs of mathematical logic",
  theories: [
    { id: "second-order-logic", name: "Second-order logic", kind: "theory", year: "1879/1928", yearNote: "Quantification over functions in Frege (1879) and Peirce (1885); separated from first-order logic in Hilbert and Ackermann (1928).", formal: true, importance: 3, complexity: 3, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B15",
      formula: String.raw`X(x),\quad X \subseteq M`,
      text: "The extension of first-order logic by variables X for subsets (and relations) of the domain and quantifiers over them; in the full semantics they range over the whole power set of the domain of a structure.",
      concepts: ["formula", "mt:structure", "st:power-set"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "intuitionistic-logic", name: "Intuitionistic logic", kind: "theory", year: 1930, people: ["arend-heyting"], yearNote: "Heyting's formalization, Die formalen Regeln der intuitionistischen Logik (1930); Brouwer's intuitionism since 1907, Kolmogorov (1925) and Glivenko (1929).", formal: true, importance: 3, complexity: 3, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B20",
      formula: String.raw`\nvdash_{\mathrm{int}}\ \varphi \vee \neg\varphi`,
      text: "The logic given by the rules of natural deduction without the law of excluded middle φ ∨ ¬φ (equivalently without double negation elimination ¬¬φ → φ). Its proofs of ∃x φ and φ ∨ ψ carry a witness, in line with Brouwer's constructive reading (Heyting 1930).",
      concepts: ["formula"], uses: ["natural-deduction"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "peano-arithmetic", name: "Peano arithmetic", kind: "theory", year: 1889, people: ["giuseppe-peano"], yearNote: "Peano, Arithmetices principia (1889), after Dedekind (1888); the first-order formulation in the 1920s and 1930s.", formal: true, importance: 4, complexity: 3, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F30",
      formula: String.raw`\dfrac{\varphi(0) \qquad \varphi(x) \to \varphi(Sx)}{\varphi(x)}`,
      text: "PA: the first-order theory in the language 0, S, +, ·, < with the defining equations of successor, addition and multiplication and the induction schema: for every formula φ(x) (with parameters), if φ(0) holds and φ(x) implies φ(Sx) for every x, then φ(x) holds for every x.",
      concepts: ["ent:natural-number", "formula"], isA: ["theory"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "robinson-arithmetic", name: "Robinson arithmetic Q", kind: "theory", year: "1950/1953", people: ["raphael-m-robinson"], yearNote: "R. M. Robinson (abstract 1950), published in Tarski, Mostowski and Robinson, Undecidable Theories (1953).", formal: true, importance: 2, complexity: 3, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F30",
      formula: String.raw`Sx \ne 0,\quad x + Sy = S(x + y),\quad x \cdot Sy = x \cdot y + x`,
      text: "Peano arithmetic without the induction schema, with the axiom that every non-zero element is a successor instead: seven axioms, finitely many, and still strong enough for the incompleteness theorems (Robinson 1950).",
      concepts: ["ent:natural-number"], isA: ["theory"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "presburger-arithmetic", name: "Presburger arithmetic", kind: "theory", year: "1929/1930", people: ["mojzesz-presburger"], yearNote: "Presburger's talk at the Warsaw congress of 1929, printed 1930.", formal: true, importance: 2, complexity: 3, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F30",
      formula: String.raw`\operatorname{Th}(\mathbb N;\ 0, 1, +)`,
      text: "The theory of the natural numbers with addition alone; it is axiomatized by the axioms of successor and addition and the induction schema for formulas of this language (Presburger 1929).",
      concepts: ["ent:natural-number"], isA: ["mt:theory-of-structure"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "true-arithmetic", name: "True arithmetic", kind: "theory", year: "1931/1936", yearNote: "Its first central results are Gödel's incompleteness theorem (1931) and Tarski's undefinability of truth (1933, German 1936).", formal: true, importance: 1, complexity: 3, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F30",
      formula: String.raw`\operatorname{Th}(\mathbb N;\ 0, S, +, \cdot, <)`,
      text: "The set of all sentences of the language of arithmetic that are true in the standard model; a complete theory that contains Peano arithmetic properly.",
      concepts: ["mt:standard-model-of-arithmetic"], isA: ["mt:theory-of-structure"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "sequent-calculus", name: "Sequent calculus", kind: "theory", year: "1934/1935", people: ["gerhard-gentzen"], yearNote: "Gentzen, Untersuchungen über das logische Schließen (1934–1935).", formal: true, importance: 2, complexity: 3, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F05",
      formula: String.raw`\mathrm{LK},\quad \mathrm{LJ}`,
      text: "Gentzen's proof systems LK (classical) and LJ (intuitionistic, at most one formula on the right) whose derivations are trees of sequents: axioms A ⇒ A, structural rules, one left and one right rule for each connective and quantifier, and the cut rule.",
      concepts: ["sequent", "inference-rule", "cut-rule"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "natural-deduction", name: "Natural deduction", kind: "theory", year: "1934/1935", people: ["gerhard-gentzen", "stanislaw-jaskowski"], yearNote: "Gentzen (1934–1935) and independently Jaśkowski (1934).", formal: true, importance: 2, complexity: 3, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F05",
      formula: String.raw`\dfrac{[A] \ \vdots\ B}{A \to B}\,(\to I),\qquad \dfrac{A \to B \quad A}{B}\,(\to E)`,
      text: "Gentzen's (1935) proof system with an introduction and an elimination rule for each connective and quantifier; assumptions can be discharged, as in →-introduction shown. Systems NJ (intuitionistic) and NK (with excluded middle).",
      concepts: ["formula", "inference-rule"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "provability-logic-gl", name: "Provability logic GL", kind: "theory", year: "1955/1976", yearNote: "Löb's theorem (1955); the modal system in Segerberg (1971) and others; Solovay's completeness theorem (1976).", formal: true, importance: 1, complexity: 4, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F45",
      formula: String.raw`\Box(\Box\varphi \to \varphi) \to \Box\varphi`,
      text: "The normal modal logic K with Löb's axiom shown (Gödel–Löb logic). Its frames are the transitive, conversely well-founded Kripke frames; read □ as “PA proves”.",
      concepts: ["modal-formula"], isA: ["normal-modal-logic"], uses: ["modal-logic-k"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "heyting-arithmetic", name: "Heyting arithmetic", kind: "theory", year: 1930, people: ["arend-heyting"], yearNote: "Heyting, Die formalen Regeln der intuitionistischen Mathematik (1930).", formal: true, importance: 2, complexity: 3, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F30",
      formula: String.raw`\mathrm{HA} = \mathrm{PA}\text{-axioms} + \text{intuitionistic logic}`,
      text: "The first-order theory with the axioms of Peano arithmetic (including the induction scheme) but with intuitionistic instead of classical logic; it does not prove excluded middle for undecidable formulas and has the disjunction and existence properties (Heyting 1930).",
      isA: ["theory"], uses: ["peano-arithmetic", "intuitionistic-logic"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "second-order-arithmetic", name: "Second-order arithmetic and its subsystems", kind: "theory", year: 1939, people: ["david-hilbert", "paul-bernays"], yearNote: "Hilbert and Bernays, Grundlagen der Mathematik II (1939), Supplement IV.", formal: true, importance: 3, complexity: 4, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F35",
      formula: String.raw`\mathrm{RCA}_0 \subset \mathrm{WKL}_0 \subset \mathrm{ACA}_0 \subset \mathrm{ATR}_0 \subset \Pi^1_1\text{-}\mathrm{CA}_0 \subset \mathrm{Z}_2`,
      text: "The two-sorted theory Z<sub>2</sub> of natural numbers and sets of natural numbers with the axioms of arithmetic, induction and comprehension for all formulas (Hilbert–Bernays), with Henkin semantics. Its subsystems restrict comprehension; the five shown (recursive comprehension, weak König's lemma, arithmetical comprehension, arithmetical transfinite recursion, Π<sup>1</sup><sub>1</sub>-comprehension) measure the strength of most theorems of ordinary mathematics in reverse mathematics.",
      isA: ["theory"], uses: ["second-order-logic", "peano-arithmetic"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "system-f", name: "System F", aliases: ["Polymorphic λ-calculus"], kind: "theory", year: "1971/1972", people: ["jean-yves-girard"], yearNote: "Girard (1971, thesis 1972); independently Reynolds (1974).", formal: true, importance: 2, complexity: 4, subarea: "03B", field: [3, 68], msc: ["03B", "68N"], msc5: "03B40",
      formula: String.raw`\frac{\Gamma \vdash M : A}{\Gamma \vdash \Lambda\alpha.\, M : \Pi\alpha.\, A},\qquad \frac{\Gamma \vdash M : \Pi\alpha.\, A}{\Gamma \vdash M\,B : A[B/\alpha]}`,
      text: "The extension of the simply typed λ-calculus by type variables, universal types Πα.A and abstraction and application of terms to types (Girard 1971, Reynolds 1974). Under Curry–Howard it corresponds to second-order intuitionistic propositional logic; it is the core of polymorphic programming languages.",
      concepts: ["simply-typed-lambda-term"], uses: ["simply-typed-lambda-calculus"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "martin-lof-type-theory", name: "Martin-Löf type theory", kind: "theory", year: "1971/1975", people: ["per-martin-lof"], yearNote: "Martin-Löf's impredicative version (preprint 1971) and An intuitionistic theory of types: predicative part (1975).", formal: true, importance: 3, complexity: 4, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B38",
      formula: String.raw`\Pi_{x : A} B(x),\quad \Sigma_{x : A} B(x),\quad \mathrm{Id}_A(a, b)`,
      text: "Intuitionistic dependent type theory: types may depend on terms, with dependent products Π, dependent sums Σ, identity types Id and inductive types (Martin-Löf 1972, 1984). Propositions are types and proofs are terms; it underlies the proof assistants Agda and, in its calculus-of-constructions form, Coq and Lean, and with Voevodsky's univalence axiom it is homotopy type theory.",
      concepts: ["lambda-term"], uses: ["intuitionistic-logic"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "linear-logic", name: "Linear logic", kind: "theory", year: 1987, people: ["jean-yves-girard"], yearNote: "Girard, Linear logic (Theoretical Computer Science, 1987).", formal: true, importance: 2, complexity: 4, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F52",
      formula: String.raw`A \otimes B,\quad A \multimap B,\quad !A`,
      text: "Girard's logic (1987) of resources, obtained from the sequent calculus by dropping the structural rules of weakening and contraction, which are allowed only for formulas marked with the exponentials ! and ?; the connectives split into multiplicative (⊗, ⅋) and additive (&, ⊕) ones. Classical and intuitionistic logic embed into it.",
      concepts: ["connective"], uses: ["sequent-calculus"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "first-order-logic", name: "First-order logic", kind: "theory", year: "1879/1928", yearNote: "Frege (1879) and Peirce (1885); first-order logic as a separate system in Hilbert and Ackermann, Grundzüge der theoretischen Logik (1928); Löwenheim (1915) and Skolem (1920) as early central results.", formal: true, aliases: ["predicate calculus", "first-order predicate logic"], importance: 4, complexity: 2, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B10",
      formula: String.raw`\forall x\,\varphi,\quad \exists x\,\varphi`,
      text: "Classical logic with quantifiers over the elements of a domain, in a language given by a signature; its formulas are interpreted in structures. It is complete (Gödel 1929) and compact, but undecidable (Church, Turing 1936), and it is the logic in which ZFC and Peano arithmetic are formulated.",
      concepts: ["signature", "formula", "sentence", "mt:structure"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "propositional-logic", name: "Propositional logic", kind: "theory", year: "1847/1879", yearNote: "Boole's algebra of logic (1847, 1854); first axiom system in Frege's Begriffsschrift (1879).", formal: true, aliases: ["propositional calculus", "sentential logic"], importance: 3, complexity: 1, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B05",
      formula: String.raw`\neg,\ \wedge,\ \vee,\ \to`,
      text: "Classical logic of propositional variables joined by connectives, interpreted by truth assignments. Its valid formulas are the tautologies; it is complete, compact and decidable, and its satisfiability problem SAT is NP-complete.",
      concepts: ["connective", "propositional-formula", "truth-assignment"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "lambda-calculus", name: "Untyped λ-calculus", kind: "theory", year: "1932/1936", yearNote: "Church (1932); after the Kleene–Rosser paradox (1935) the untyped calculus of Church (1936) and Church and Rosser (1936).", formal: true, aliases: ["lambda calculus"], importance: 3, complexity: 3, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B40", people: ["alonzo-church"],
      formula: String.raw`(\lambda x.\,M)\,N \to_\beta M[N/x]`,
      text: "Church's calculus of anonymous functions: terms are variables, abstractions λx.M and applications MN, computed by β-reduction. It is confluent (Church–Rosser) and defines exactly the computable functions, but not every term has a normal form.",
      concepts: ["lambda-term", "beta-reduction"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "simply-typed-lambda-calculus", name: "Simply typed λ-calculus", kind: "theory", formal: true, importance: 2, complexity: 3, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B40", year: 1940, yearNote: "Church, A formulation of the simple theory of types (1940).", people: ["alonzo-church"],
      formula: String.raw`\frac{\Gamma, x : A \vdash M : B}{\Gamma \vdash \lambda x.\,M : A \to B}`,
      text: "The λ-calculus in which every term carries a type built from base types by the arrow A → B (Church 1940). Every term is strongly normalizing; under Curry–Howard its types are the formulas of intuitionistic implicational logic and its terms are their proofs.",
      concepts: ["simply-typed-lambda-term"], uses: ["lambda-calculus"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "reverse-mathematics", name: "Reverse mathematics", kind: "program", state: "partly-realized", importance: 3, complexity: 4, subarea: "03F", field: [3], msc: ["03F", "03B"], msc5: "03F35", year: "1974/1975", yearNote: "Friedman's talk at the International Congress in Vancouver (1974), Proceedings 1975; Simpson's book (1999).", people: ["harvey-friedman"],
      goal: "Determine for each theorem of ordinary mathematics the weakest subsystem of second-order arithmetic that proves it, by proving the axioms of that subsystem back from the theorem.",
      text: "A program in mathematical logic started by Harvey Friedman. Most theorems of ordinary mathematics turn out to be provable in, or equivalent over RCA<sub>0</sub> to, one of five subsystems of second-order arithmetic (the “Big Five”), for example the Bolzano–Weierstrass theorem to ACA<sub>0</sub>.",
      uses: ["second-order-arithmetic"],
      central: [],
      members: {
        concepts: [],
        theorems: ["bolzano-weierstrass-aca0"],
        methods: [],
      } },
    { id: "hilbert-program", name: "Hilbert's program", kind: "program", year: "1921/1922", yearNote: "Hilbert's lectures in Copenhagen and Hamburg (1921), Neubegründung der Mathematik (1922); precursors Hilbert's second problem (1900) and his Heidelberg talk (1904).", state: "abandoned", aliases: ["Hilbert's programme"], importance: 4, complexity: 3, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F03", people: ["david-hilbert", "paul-bernays"],
      goal: "Formalize all of mathematics in axiomatic systems and prove their consistency by finitary means.",
      text: "Hilbert's program of the 1920s for securing the foundations of mathematics. Gödel's second incompleteness theorem shows that the goal is unreachable in its original form, since a consistent system containing arithmetic cannot prove its own consistency. Gentzen's consistency proof for Peano arithmetic and later proof theory realize modified versions of it.",
      central: [],
      members: {
        concepts: ["consistency-statement"],
        theorems: ["goedel-second-incompleteness", "gentzen-consistency"],
        methods: [],
      } },
    { id: "cook-program", name: "Cook's program", kind: "program", year: "1974/1979", yearNote: "Cook and Reckhow, On the lengths of proofs in the propositional calculus (STOC 1974) and The relative efficiency of propositional proof systems (1979).", state: "open", aliases: ["Cook–Reckhow program"], importance: 2, complexity: 4, subarea: "03F", field: [3, 68], msc: ["03F", "68Q"], msc5: "03F20", people: ["stephen-cook", "robert-a-reckhow"],
      goal: "Prove NP ≠ coNP by showing super-polynomial lower bounds on the length of proofs of tautologies in ever stronger propositional proof systems.",
      text: "Cook and Reckhow showed that a propositional proof system with polynomial-size proofs of all tautologies exists if and only if NP = coNP. Proof complexity therefore studies lower bounds for concrete proof systems such as resolution and Frege systems as steps towards NP ≠ coNP.",
      uses: ["propositional-logic"],
      central: ["cc:np-neq-conp", "cook-reckhow-theorem"],
      members: {
        concepts: [],
        theorems: ["cc:np-neq-conp", "cook-reckhow-theorem"],
        methods: [],
      } },
    { id: "univalent-foundations", name: "Univalent foundations", kind: "program", year: "2006/2010", yearNote: "Voevodsky's notes (2006) and the univalence axiom (2009–2010).", state: "partly-realized", importance: 2, complexity: 5, subarea: "03B", field: [3], msc: ["03B", "55U"], msc5: "03B38", people: ["vladimir-voevodsky"],
      goal: "Found mathematics on dependent type theory with Voevodsky's univalence axiom, so that isomorphic structures are equal and proofs can be checked by proof assistants.",
      text: "Voevodsky's program, in which types are read as homotopy types (homotopy type theory). The univalence axiom identifies equality of types with equivalence; higher inductive types describe spaces such as circles and spheres. The book of the Univalent Foundations Program (Institute for Advanced Study) appeared in 2013.",
      uses: ["martin-lof-type-theory"],
      central: ["univalence-axiom"],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    { id: "homotopy-type-theory", name: "Homotopy type theory", kind: "theory", formal: true, aliases: ["HoTT"], importance: 3, complexity: 4, subarea: "03B", field: [3, 55], msc: ["03B", "55U"], msc5: "03B38", year: 2006, yearNote: "Awodey and Warren (preprint 2006, published 2009) and Voevodsky (2006).", period: "2006–2013", people: ["steve-awodey", "michael-a-warren", "vladimir-voevodsky"],
      text: "Martin-Löf type theory with Voevodsky's univalence axiom and higher inductive types, in which types are read as spaces and identity types as path spaces. It is the formal system of the univalent foundations program and of the book of the Univalent Foundations Program (2013).",
      uses: ["martin-lof-type-theory"], partOf: ["univalent-foundations"],
      central: [],
      axioms: ["univalence-axiom"],
      members: {
        concepts: [],
        theorems: ["univalence-axiom"],
        methods: [],
      } },
    { id: "modal-logic-k", name: "Modal logic K", kind: "theory", year: "1959/1966", yearNote: "The minimal normal modal logic, named after Kripke, in Kripke (1963) and Lemmon and Scott (1966).", formal: true, importance: 2, complexity: 2, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B45",
      formula: String.raw`\Box(p \to q) \to (\Box p \to \Box q)`,
      text: "The smallest normal modal logic: propositional logic with the operator □, the distribution axiom □(p → q) → (□p → □q) and the necessitation rule. It is sound and complete for the class of all Kripke frames; S4, S5 and the provability logic GL extend it by further axioms.",
      concepts: ["modal-formula", "kripke-frame"], isA: ["normal-modal-logic"], uses: ["propositional-logic"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
    // B319 round 2 (part C): S4 and topological semantics
    { id: "modal-logic-s4", name: "Modal logic S4", kind: "theory", year: 1932, people: ["c-i-lewis", "cooper-harold-langford"], yearNote: "Lewis and Langford, Symbolic Logic (1932); Gödel's provability interpretation (1933).", formal: true, importance: 2, complexity: 2, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B45",
      formula: String.raw`\Box p \to p,\qquad \Box p \to \Box\Box p`,
      text: "The normal modal logic obtained from K by the axioms T and 4 shown. It is complete for the reflexive transitive Kripke frames and, reading □ as the interior operator, for all topological spaces and already for the real line (McKinsey and Tarski 1944); Gödel's translation embeds intuitionistic logic into it, reading □ as “it is provable that” (Gödel 1933; Blackburn, de Rijke and Venema, Modal Logic, 4.1).",
      concepts: ["modal-formula", "kripke-frame"], isA: ["normal-modal-logic"], uses: ["modal-logic-k"],
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
  ],
};
