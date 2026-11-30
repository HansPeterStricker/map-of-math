// 4 November 2026: all nodes with first class 03C moved to ../../model-theory/ ("mt:"), those with 03D to ../../computability/ ("cc:"); the folder now covers 03B, 03F and 03G.
// Data of the concept graph (concepts.html): concepts (definitions) of mathematical logic, MSC 2020 03 without 03E
// (set theory, folder ../../set-theory/): 03B (general logic: propositional and first-order logic, modal and
// intuitionistic logic, lambda calculus, decidability of theories), 03C (model theory), 03D (computability theory),
// 03F (proof theory and constructive mathematics) and 03G (algebraic logic). In English. Built on 3 November 2026.
// Moved here by rule 1 of ../../CLAUDE.md, with their ids: `formula`, `provability` and `model` from
// ../../set-theory/data/concepts.js (there placeholders with subarea "basic").
//
// Same model as ../../elementary-number-theory/data/concepts.js (see its header comment): id, name, kind, subarea, field,
// msc, msc5, uses, isA, formula, text, optional alternativeDefinitions. `subarea` is the three-character MSC class.
// Every concept that a definition (name, formula, defining prose) uses explicitly is in `uses`. The ultrafilter (03E)
// has no home in set theory yet and stands here with the subarea "basic".
//
// References: set theory "st:", elementary number theory "ent:", commutative algebra "ca:"; planned folders: field
// theory "ft:" (algebraically and real closed fields), general algebra "ga:".
// Prefix for references from other folders: "lo:<id>".
// Sources: Enderton, A Mathematical Introduction to Logic (2nd ed. 2001); Ebbinghaus, Flum and Thomas, Mathematical
// Logic (1994); Marker, Model Theory: An Introduction (2002); Hodges, Model Theory (1993); Soare, Recursively Enumerable
// Sets and Degrees (1987); Rogers, Theory of Recursive Functions and Effective Computability (1967); Troelstra and
// Schwichtenberg, Basic Proof Theory (2nd ed. 2000); Boolos, The Logic of Provability (1993); Sørensen and Urzyczyn,
// Lectures on the Curry–Howard Isomorphism (2006). Not checked by a specialist.
// Checked by ../../tests/check-concepts.js.

window.LO_CONCEPTS = {
  title: "Concepts of mathematical logic",

  subareas: {
    basic: "Defined elsewhere, no home folder yet",
    "03B": "03B General logic: propositional, first-order, modal, intuitionistic logic, lambda calculus",
    "03F": "03F Proof theory and constructive mathematics",
    "03G": "03G Algebraic logic",
  },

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
    // ------------------------------------------------------------ 03B Propositional logic
    { id: "connective", name: "Logical connective", aliases: ["Logical operator", "Sentential connective"], kind: "objekt", year: "1847/1879", tags: { "wiki-glossaries": true }, yearNote: "Algebraic treatment of 'and', 'or', 'not' in Boole (1847, 1854); negation and the conditional as primitive connectives of a formal language in Frege's Begriffsschrift (1879).", importance: 3, complexity: 1, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B05", uses: [],
      formula: String.raw`\neg,\quad \wedge,\quad \vee,\quad \to,\quad \leftrightarrow`,
      text: "A logical connective is one of the symbols negation ¬, conjunction ∧, disjunction ∨, implication → and equivalence ↔ with which formulas are combined. Classically each is interpreted by a function on the truth values. ¬ and ∧ suffice to express the others.", short: "A logical connective is one of the symbols ¬, ∧, ∨, → and ↔ with which formulas are combined, classically interpreted by functions on truth values." },
    { id: "truth-value", name: "Truth value", aliases: ["Logical value"], kind: "objekt", year: 1891, people: ["gottlob-frege"], tags: { "wiki-glossaries": true }, yearNote: "Frege, Function und Begriff (1891), introduces the truth values as objects; Peirce (1885) already computes with the values v and f.", importance: 3, complexity: 1, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B05", uses: [],
      formula: String.raw`\{0, 1\}`,
      text: "A truth value of classical logic is one of the two values false (0) and true (1). Many-valued, fuzzy and intuitionistic semantics replace this set by other algebras of values.", short: "A truth value of classical logic is one of the two values false (0) and true (1)." },
    { id: "propositional-formula", name: "Propositional formula", aliases: ["Sentential formula", "Propositional expression"], kind: "objekt", year: "1879/1928", yearNote: "Formulas of a formal language in Frege (1879); explicit inductive definition of propositional formulas in Post (1921) and Hilbert and Ackermann (1928).", importance: 3, complexity: 2, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B05", uses: ["connective"],
      formula: String.raw`p,\quad \neg\varphi,\quad (\varphi \wedge \psi),\quad (\varphi \to \psi)`,
      text: "A propositional formula is a finite string built from propositional variables p, q, … by the connectives: every variable is a formula, and with φ and ψ also ¬φ, (φ ∧ ψ), (φ ∨ ψ) and (φ → ψ) are formulas.", short: "A propositional formula is a string built from variables by connectives: each variable, and with φ and ψ also ¬φ, (φ ∧ ψ), (φ ∨ ψ) and (φ → ψ)." },
    { id: "truth-assignment", name: "Truth assignment", kind: "morphismus", year: "1885/1921", yearNote: "Peirce (1885) evaluates formulas under the values v and f; truth tables as valuations in Post (1921) and Wittgenstein (1921).", importance: 2, complexity: 2, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B05", uses: ["propositional-formula", "truth-value", "st:map", "connective"],
      formula: String.raw`v(\neg\varphi) = 1 - v(\varphi),\quad v(\varphi \wedge \psi) = \min(v(\varphi), v(\psi))`,
      text: "A map v from the propositional variables to the truth values {0, 1}, extended to all propositional formulas by the truth tables of the connectives." },
    { id: "tautology", name: "Tautology", kind: "eigenschaft", year: 1921, people: ["ludwig-wittgenstein", "emil-leon-post"], tags: { "wiki-glossaries": true }, yearNote: "The name and the concept in Wittgenstein, Tractatus (Logisch-philosophische Abhandlung, 1921); Post (1921) defines the same class as the formulas true under every assignment.", importance: 3, complexity: 2, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B05", uses: ["propositional-formula", "truth-assignment"],
      formula: String.raw`v(\varphi) = 1 \ \ (\text{every } v)`,
      text: "A tautology is a propositional formula that is true under every truth assignment, such as p ∨ ¬p or ((p → q) → p) → p (Peirce's law).", short: "A tautology is a propositional formula that is true under every truth assignment, such as p ∨ ¬p." },
    { id: "propositional-satisfiable", name: "Satisfiable set of propositional formulas", kind: "eigenschaft", year: "1915/1930", yearNote: "Satisfiability ('erfüllbar') of formulas in Löwenheim (1915) and Hilbert and Ackermann (1928); earliest source for sets of propositional formulas not determined.", importance: 2, complexity: 2, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B05", uses: ["propositional-formula", "truth-assignment", "st:set"],
      formula: String.raw`v(\varphi) = 1 \ \ (\varphi \in \Sigma)`,
      text: "A set Σ of propositional formulas is satisfiable if one truth assignment makes all its formulas true. φ is a tautology exactly when {¬φ} is not satisfiable; deciding satisfiability of one formula is the problem SAT." },
    { id: "conjunctive-normal-form", name: "Conjunctive normal form", kind: "konstruktion", year: "1890/1928", tags: { "wiki-glossaries": true }, yearNote: "Normal forms in Schröder's algebra of logic (1890s) and Bernays (1918); 'konjunktive Normalform' in Hilbert and Ackermann (1928).", importance: 2, complexity: 2, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B05", uses: ["connective"], isA: ["propositional-formula"],
      formula: String.raw`\textstyle\bigwedge_i \bigvee_j \ell_{ij}`,
      text: "A propositional formula that is a conjunction of clauses, each clause a disjunction of literals ℓ<sub>ij</sub> (variables or negated variables). Every formula is equivalent to one in conjunctive normal form." },

    // ------------------------------------------------------------ 03B First-order logic: syntax
    { id: "signature", name: "First-order signature", kind: "objekt", year: "1920/1960", tags: { "wiki-glossaries": true }, yearNote: "Nonlogical symbols of a first-order language in Hilbert and Ackermann (1928) and Tarski's model theory (1950s); the word 'signature' later. Earliest source not determined.", importance: 2, complexity: 3, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B10", uses: ["st:set", "ent:natural-number"],
      formula: String.raw`L = (c_i;\ f_j;\ R_k),\quad \text{arities } n_j, m_k`,
      text: "A set of constant symbols, function symbols and relation symbols, each function and relation symbol with an arity, a natural number. The language of rings has 0, 1, +, −, ·; the language of set theory has the single binary relation symbol ∈." },
    { id: "term", name: "Term", kind: "objekt", year: "1920/1956", yearNote: "Inductive definition of terms in Hilbert and Bernays (1934) and Church, Introduction to Mathematical Logic (1956). Earliest source not determined.", importance: 2, complexity: 3, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B10", uses: ["signature"],
      formula: String.raw`x,\quad c,\quad f(t_1, \dots, t_n)`,
      text: "A finite string built from variables and the constant symbols of a signature by the function symbols: variables and constants are terms, and if t<sub>1</sub>, …, t<sub>n</sub> are terms and f is n-ary, f(t<sub>1</sub>, …, t<sub>n</sub>) is a term. Terms name elements. In universal algebra, where signatures have only function symbols, the terms over a set X of variables are formal expressions such as (x · y) · z<sup>−1</sup>; they form the term algebra." },
    { id: "formula", name: "First-order formula", kind: "objekt", year: "1879/1928", yearNote: "Quantifiers in Frege (1879) and Peirce (1885); the restricted functional calculus (first-order logic) with its formulas in Hilbert and Ackermann (1928).", importance: 3, complexity: 3, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B10", uses: ["signature", "term", "connective"],
      formula: String.raw`t_1 = t_2,\quad R(t_1, \dots, t_n),\quad \neg\varphi,\quad \varphi \wedge \psi`,
      text: "A first-order formula of a signature is an expression built from atomic formulas t<sub>1</sub> = t<sub>2</sub> and R(t<sub>1</sub>, …, t<sub>n</sub>) with terms t<sub>i</sub> by the connectives and the quantifiers ∀x and ∃x over elements (not over sets of elements). In set theory the atomic formulas are x ∈ y and x = y.", short: "A first-order formula of a signature is built from atomic formulas t<sub>1</sub> = t<sub>2</sub>, R(t<sub>1</sub>, …, t<sub>n</sub>) by connectives and quantifiers ∀x, ∃x over elements." },
    { id: "free-variable", name: "Free variable", kind: "eigenschaft", year: "1879/1928", tags: { "wiki-glossaries": true }, yearNote: "Frege (1879) separates free (Latin) and bound (German) letters; 'freie und gebundene Variablen' in Hilbert and Ackermann (1928).", importance: 2, complexity: 3, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B10", uses: ["formula"],
      formula: String.raw`\operatorname{free}(\neg\varphi) = \operatorname{free}(\varphi),\quad \operatorname{free}(\varphi \wedge \psi) = \operatorname{free}(\varphi) \cup \operatorname{free}(\psi)`,
      text: "An occurrence of a variable x in a first-order formula is free if it is not in the scope of a quantifier ∀x or ∃x; φ(x<sub>1</sub>, …, x<sub>n</sub>) indicates that the free variables are among x<sub>1</sub>, …, x<sub>n</sub>." },
    { id: "quantifier-free-formula", name: "Quantifier-free formula", kind: "eigenschaft", year: "1920/1940", yearNote: "Quantifier-free matrices in Skolem (1920s) and Herbrand (1930); earliest source not determined.", importance: 1, complexity: 3, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B10", uses: ["connective"], isA: ["formula"],
      formula: String.raw`\varphi = \text{Boolean combination of atomic formulas}`,
      text: "A first-order formula without quantifiers, that is, a combination of atomic formulas by the connectives." },
    { id: "sentence", name: "Sentence", kind: "objekt", year: "1928/1940", yearNote: "Closed formulas ('Aussagen', 'sentences') in Tarski's work on truth (1933) and on logical consequence (1936).", importance: 2, complexity: 3, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B10", uses: ["free-variable"], isA: ["formula"],
      formula: String.raw`\operatorname{free}(\sigma) = \emptyset`,
      text: "A first-order formula without free variables; in a given structure it is either true or false." },
    { id: "theory", name: "Theory", kind: "objekt", year: "1928/1936", people: ["alfred-tarski"], tags: { "wiki-glossaries": true }, yearNote: "Deductive systems as sets of sentences closed under consequence in Tarski, Fundamentale Begriffe der Methodologie der deduktiven Wissenschaften (1930).", importance: 3, complexity: 3, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B10", uses: ["sentence", "st:set"],
      formula: String.raw`T \subseteq \operatorname{Sent}(L)`,
      text: "A theory in a signature L is a set T of sentences of L, its axioms. Many authors require a theory to be closed under consequence; here it is any set of sentences (group axioms, field axioms, Peano arithmetic, ZFC).", short: "A theory in a signature L is any set T of sentences of L, called its axioms; it need not be closed under consequence." },
    { id: "valid-formula", name: "Valid formula", kind: "eigenschaft", year: "1915/1928", yearNote: "Validity ('allgemeingültig') in Löwenheim (1915) and Hilbert and Ackermann (1928).", importance: 2, complexity: 3, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B10", uses: ["formula", "mt:structure", "mt:satisfaction"],
      formula: String.raw`\models \varphi`,
      text: "A first-order formula that is satisfied in every structure of its signature under every assignment of elements to its free variables; the first-order analogue of a tautology." },
    { id: "logical-consequence", name: "Logical consequence", aliases: ["Entailment", "Logical implication"], kind: "relation", year: 1936, people: ["alfred-tarski"], tags: { "wiki-glossaries": true }, yearNote: "Tarski, Über den Begriff der logischen Folgerung (1936); precursor Bolzano's 'Ableitbarkeit' (1837).", importance: 3, complexity: 3, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B10", uses: ["mt:model", "sentence", "theory"],
      formula: String.raw`T \models \sigma`,
      text: "A sentence σ is a logical consequence of a theory T if σ is true in every model of T.", short: "A sentence σ is a logical consequence of a theory T, written T ⊨ σ, if σ is true in every model of T." },
    { id: "decidable-theory", name: "Decidable theory", kind: "eigenschaft", year: "1936/1953", tags: { "wiki-glossaries": true }, yearNote: "Entscheidungsproblem in Hilbert and Ackermann (1928); precise only after Church and Turing (1936); systematic in Tarski, Mostowski and Robinson, Undecidable Theories (1953).", importance: 3, complexity: 3, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B25", uses: ["theory", "provability", "cc:decidable-set", "goedel-numbering"],
      formula: String.raw`\{ \ulcorner\sigma\urcorner : T \vdash \sigma \} \text{ decidable}`,
      text: "A theory T in a countable signature is decidable if the set of Gödel numbers of the sentences it proves is decidable: an algorithm decides for every sentence whether T proves it.", short: "A theory T in a countable signature is decidable if an algorithm decides for every sentence σ whether T proves σ." },
    { id: "axiomatizable-theory", name: "Effectively axiomatized theory", kind: "eigenschaft", year: "1931/1953", yearNote: "Recursively axiomatized systems in Gödel (1931); the general notion in Tarski, Mostowski and Robinson (1953) and Craig (1953).", importance: 2, complexity: 3, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B25", uses: ["theory", "cc:decidable-set", "goedel-numbering"],
      formula: String.raw`\{ \ulcorner\sigma\urcorner : \sigma \in T \} \text{ decidable}`,
      text: "A theory whose set of axioms has a decidable set of Gödel numbers, such as Peano arithmetic or ZFC with their axiom schemas. Then the set of theorems is computably enumerable." },

    // ------------------------------------------------------------ 03B Lambda calculus
    { id: "lambda-term", name: "Lambda term", kind: "objekt", year: 1932, people: ["alonzo-church"], yearNote: "Church, A set of postulates for the foundation of logic (Annals of Mathematics, 1932).", importance: 3, complexity: 3, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B40", uses: [],
      formula: String.raw`x,\quad (M\,N),\quad \lambda x.\,M`,
      text: "A lambda term is an expression of the λ-calculus of Church (1932) built from variables by application (M N) of a term M to a term N and by abstraction λx. M, the function that sends x to M. Terms differing only in the names of bound variables are identified.", short: "A lambda term is built from variables by application (M N) and abstraction λx. M, terms differing only in names of bound variables being identified." },
    { id: "beta-reduction", name: "β-reduction", kind: "relation", year: "1932/1941", yearNote: "Conversion rules in Church (1932) and Church and Rosser (1936); Church, The Calculi of Lambda-Conversion (1941). The name β from Curry.", importance: 2, complexity: 3, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B40", uses: ["lambda-term"],
      formula: String.raw`(\lambda x.\,M)\,N \to_\beta M[x := N]`,
      text: "The computation step of the λ-calculus: a subterm (λx. M) N is replaced by M with N substituted for the free occurrences of x. A term is in normal form if no step applies." },
    { id: "simply-typed-lambda-term", name: "Simply typed lambda term", kind: "objekt", year: 1940, people: ["alonzo-church"], yearNote: "Church, A formulation of the simple theory of types (Journal of Symbolic Logic, 1940).", importance: 2, complexity: 3, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B40", uses: ["lambda-term"],
      formula: String.raw`\Gamma \vdash \lambda x.\,M : A \to B`,
      text: "A λ-term with a type built from base types by the arrow A → B, derived by the rules: a variable has its declared type; if M : A → B and N : A then M N : B; if M : B under x : A then λx. M : A → B (Church 1940)." },
    { id: "strongly-normalizing", name: "Strongly normalizing term", kind: "eigenschaft", year: "1958/1970", yearNote: "Normalization in Curry and Feys, Combinatory Logic (1958); strong normalization in Tait (1967) and Sanchis (1967). Earliest source not determined.", importance: 1, complexity: 3, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B40", uses: ["beta-reduction", "lambda-term"],
      formula: String.raw`M \to_\beta M_1 \to_\beta M_2 \to_\beta \cdots \text{ finite}`,
      text: "A λ-term from which every sequence of β-reduction steps is finite, so every evaluation strategy ends in a normal form. The term (λx. x x)(λx. x x) has no normal form." },

    // ------------------------------------------------------------ 03B Modal logic
    { id: "modal-formula", name: "Modal formula", kind: "objekt", year: "1912/1932", people: ["c-i-lewis"], yearNote: "C. I. Lewis's strict implication (1912, A Survey of Symbolic Logic 1918); Lewis and Langford, Symbolic Logic (1932).", importance: 2, complexity: 3, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B45", uses: ["propositional-formula", "connective"],
      formula: String.raw`\Box\varphi,\quad \Diamond\varphi = \neg\Box\neg\varphi`,
      text: "A propositional formula extended by the operator □ (necessarily, or in provability logic: it is provable that); ◇φ abbreviates ¬□¬φ." },
    { id: "kripke-frame", name: "Kripke frame", kind: "objekt", year: "1957/1963", yearNote: "Relational semantics in Kanger (1957), Hintikka and Kripke (1959); frames with an accessibility relation in Kripke, Semantical analysis of modal logic I (1963).", importance: 2, complexity: 2, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B45", uses: ["st:set", "st:relation"],
      formula: String.raw`(W, R),\quad R \subseteq W \times W`,
      text: "A non-empty set W of worlds with a binary accessibility relation R. For intuitionistic logic R is a partial order." },
    { id: "kripke-model", name: "Kripke model", kind: "objekt", year: "1957/1963", yearNote: "As for the Kripke frame; Kripke models of intuitionistic logic in 1965.", importance: 2, complexity: 3, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B45", uses: ["kripke-frame", "st:map", "modal-formula"],
      formula: String.raw`w \Vdash \Box\varphi \iff v \Vdash \varphi \ \ (w R v)`,
      text: "A Kripke frame with a map that assigns to each propositional variable the set of worlds where it holds; □φ holds at a world w if φ holds at every world accessible from w (Kripke 1959, 1963)." },
    { id: "normal-modal-logic", name: "Normal modal logic", kind: "objekt", year: "1959/1977", tags: { "wiki-glossaries": true }, yearNote: "Normal modal logics in Kripke (1963) and Lemmon and Scott (notes 1966, published 1977).", importance: 1, complexity: 3, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B45", uses: ["modal-formula", "tautology", "inference-rule"],
      formula: String.raw`\Box(\varphi \to \psi) \to (\Box\varphi \to \Box\psi)`,
      text: "A set of modal formulas that contains all tautologies and the distribution axiom K shown, and is closed under modus ponens, substitution and necessitation (from φ infer □φ). The smallest one is K; S4 adds □φ → φ and □φ → □□φ." },

    // ------------------------------------------------------------ 03F Proofs and arithmetic
    { id: "inference-rule", name: "Inference rule", kind: "morphismus", year: 1879, tags: { "wiki-glossaries": true }, yearNote: "Frege's Begriffsschrift (1879) states modus ponens as the single rule of a formal system; syllogistic rules since Aristotle.", importance: 2, complexity: 3, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F03", uses: ["formula"],
      formula: String.raw`\dfrac{\varphi \quad \varphi \to \psi}{\psi}`,
      text: "A rule that allows to pass from formulas of given forms (the premises) to a formula of a given form (the conclusion); modus ponens, shown, and generalization (from φ infer ∀x φ) are the rules of the usual Hilbert calculus." },
    { id: "formal-proof", name: "Formal proof", kind: "objekt", year: "1879/1928", tags: { "wiki-glossaries": true }, yearNote: "Gapless derivations in Frege (1879); formal proofs as sequences of formulas in Hilbert's proof theory (1920s) and Hilbert and Ackermann (1928).", importance: 3, complexity: 3, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F03", uses: ["formula", "theory", "inference-rule"],
      formula: String.raw`\varphi_1, \varphi_2, \dots, \varphi_n = \varphi`,
      text: "A formal proof from a theory T is a finite sequence of formulas φ<sub>1</sub>, …, φ<sub>n</sub> in which every formula is an axiom of T, a logical axiom, or follows from earlier formulas by an inference rule; it is a proof of its last formula φ<sub>n</sub>. Being a proof can be checked mechanically.", short: "A formal proof of φ from T is a finite sequence of formulas ending in φ, each an axiom of T, a logical axiom or derived from earlier ones by a rule." },
    { id: "provability", name: "Provability", kind: "relation", year: "1879/1931", yearNote: "Derivability in Frege (1879) and Hilbert's school; 'beweisbar' as a relation studied in Gödel (1931).", importance: 2, complexity: 3, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F03", uses: ["formal-proof", "theory", "formula"],
      formula: String.raw`T \vdash \varphi`,
      text: "A theory T proves the formula φ if there is a formal proof of φ from T: a finite sequence of formulas ending with φ in which every formula is an axiom of T, a logical axiom, or follows from earlier ones by a rule of inference." },
    { id: "consistent-theory", name: "Consistent theory", kind: "eigenschaft", year: "1899/1928", yearNote: "Consistency of axiom systems in Hilbert, Grundlagen der Geometrie (1899) and Hilbert's second problem (1900); syntactic consistency in Hilbert and Ackermann (1928).", importance: 3, complexity: 3, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F03", uses: ["theory", "provability"],
      formula: String.raw`T \nvdash \bot`,
      text: "A theory T is consistent if it does not prove a contradiction, that is, if there is no formula φ with T ⊢ φ and T ⊢ ¬φ. Equivalently, some formula is not provable from T.", short: "A theory T is consistent if there is no formula φ with both T ⊢ φ and T ⊢ ¬φ." },
    { id: "goedel-numbering", name: "Gödel numbering", aliases: ["Arithmetization of syntax"], kind: "konstruktion", year: 1931, people: ["kurt-godel"], tags: { "wiki-glossaries": true }, yearNote: "Gödel, Über formal unentscheidbare Sätze der Principia Mathematica und verwandter Systeme I (1931).", importance: 3, complexity: 3, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F40", uses: ["formula", "ent:natural-number", "st:injective"],
      formula: String.raw`\ulcorner \varphi \urcorner \in \mathbb N`,
      text: "A Gödel numbering is an injective coding of formulas, finite sequences of formulas (proofs) and programs by natural numbers such that the syntactic operations become primitive recursive functions of the codes (Gödel 1931, by prime factorizations).", short: "A Gödel numbering is an injective coding of formulas, proofs and programs by natural numbers making the syntactic operations primitive recursive." },
    { id: "omega-consistent", name: "ω-consistent theory", kind: "eigenschaft", year: 1931, people: ["kurt-godel"], yearNote: "Gödel (1931).", importance: 2, complexity: 3, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F30", uses: ["theory", "provability", "ent:natural-number"],
      formula: String.raw`T \vdash \neg\varphi(\underline 0),\ \neg\varphi(\underline 1),\ \neg\varphi(\underline 2),\ \dots`,
      text: "An arithmetical theory T is ω-consistent if there is no formula φ(x) such that T proves ¬φ(n) for every numeral n and also proves that some x satisfies φ(x). Gödel's original first incompleteness theorem assumed it; Rosser removed the assumption." },
    { id: "representable-relation", name: "Representable relation", kind: "eigenschaft", year: "1931/1953", yearNote: "Gödel (1931) represents recursive relations in his system P; 'numeralwise expressible' in Kleene (1952), 'definable' in Tarski, Mostowski and Robinson (1953).", importance: 1, complexity: 3, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F40", uses: ["provability", "st:relation", "ent:natural-number"], theories: ["robinson-arithmetic"],
      formula: String.raw`R(\bar n) \Rightarrow \mathrm Q \vdash \varphi(\underline{\bar n}),\quad \neg R(\bar n) \Rightarrow \mathrm Q \vdash \neg\varphi(\underline{\bar n})`,
      text: "A relation R on ℕ is representable in Robinson arithmetic Q if a formula φ decides it numeral by numeral as shown; a function is representable if its graph is, with Q proving that the value is unique." },
    { id: "provability-predicate", name: "Provability predicate", kind: "konstruktion", year: 1931, people: ["kurt-godel"], tags: { "wiki-glossaries": true }, yearNote: "Gödel's predicate Bew (1931); conditions in Hilbert and Bernays (1939) and Löb (1955).", importance: 2, complexity: 4, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F40", uses: ["goedel-numbering", "formal-proof", "formula"], theories: ["peano-arithmetic"],
      formula: String.raw`\operatorname{Prov}_T(x),\quad \operatorname{Prf}_T(p, x)`,
      text: "For an effectively axiomatized theory T, the arithmetical formula Prov<sub>T</sub>(x) saying that there is a number p coding a formal proof from T of the formula with code x; Prf<sub>T</sub> expresses the primitive recursive relation “p codes a proof of x”." },
    { id: "consistency-statement", name: "Consistency statement", kind: "konstruktion", year: 1931, people: ["kurt-godel"], yearNote: "Gödel's formula Wid (1931).", importance: 2, complexity: 4, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F40", uses: ["provability-predicate", "consistent-theory"],
      formula: String.raw`\operatorname{Con}(T) = \neg\operatorname{Prov}_T(\ulcorner 0 = 1 \urcorner)`,
      text: "The arithmetical sentence that expresses, via the provability predicate, that T does not prove 0 = 1, i.e. that T is consistent." },
    { id: "sequent", name: "Sequent", kind: "objekt", year: "1934/1935", people: ["gerhard-gentzen"], tags: { "wiki-glossaries": true }, yearNote: "Gentzen, Untersuchungen über das logische Schließen (Mathematische Zeitschrift 39, 1934–1935).", importance: 1, complexity: 3, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F05", uses: ["formula", "st:finite-set"],
      formula: String.raw`\Gamma \Rightarrow \Delta`,
      text: "A pair of finite lists (or multisets) Γ, Δ of formulas, read as: the conjunction of Γ implies the disjunction of Δ (Gentzen 1935)." },
    { id: "cut-rule", name: "Cut rule", kind: "morphismus", year: "1934/1935", people: ["gerhard-gentzen"], tags: { "wiki-glossaries": true }, yearNote: "Gentzen (1934–1935).", importance: 2, complexity: 3, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F05", uses: ["sequent"], isA: ["inference-rule"],
      formula: String.raw`\dfrac{\Gamma \Rightarrow \Delta, A \qquad A, \Gamma' \Rightarrow \Delta'}{\Gamma, \Gamma' \Rightarrow \Delta, \Delta'}`,
      text: "The rule of the sequent calculus that removes a formula A, the cut formula, appearing on the right of one premise and the left of the other; it corresponds to using a lemma." },
    { id: "epsilon-zero", name: "Ordinal ε₀", kind: "einzelobjekt", year: 1897, people: ["georg-cantor"], yearNote: "Cantor's ε-numbers in Beiträge zur Begründung der transfiniten Mengenlehre II (1897); role in proof theory from Gentzen (1936).", importance: 2, complexity: 3, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F15", uses: ["st:ordinal", "st:limit-ordinal"],
      formula: String.raw`\varepsilon_0 = \sup\{ \omega, \omega^\omega, \omega^{\omega^\omega}, \dots \}`,
      text: "The least ordinal ε with ω<sup>ε</sup> = ε, the limit of the tower ω, ω<sup>ω</sup>, …; every smaller ordinal has a finite Cantor normal form, so the ordinals below ε<sub>0</sub> can be coded by natural numbers with a primitive recursive order." },
    { id: "proof-theoretic-ordinal", name: "Proof-theoretic ordinal", kind: "invariante", year: "1936/1960", yearNote: "Gentzen's consistency proof (1936) and his result on ε₀ (1943); the general notion with Schütte and Kreisel in the 1950s. Earliest source not determined.", importance: 2, complexity: 4, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F15", uses: ["theory", "st:ordinal", "provability", "cc:primitive-recursive-function"],
      formula: String.raw`|T| = \sup\{ \operatorname{otyp}(\prec) : T \vdash \operatorname{WF}(\prec) \}`,
      text: "The supremum of the order types of the primitive recursive well-orderings of ℕ whose well-foundedness the theory T proves. For Peano arithmetic it is ε<sub>0</sub> (Gentzen)." },

    // ------------------------------------------------------------ 03G Algebraic logic
    { id: "lindenbaum-algebra", name: "Lindenbaum–Tarski algebra", kind: "konstruktion", year: "1930/1938", people: ["adolf-lindenbaum", "alfred-tarski"], yearNote: "Lindenbaum (unpublished) and Tarski, Grundzüge des Systemenkalküls (1935–1936).", importance: 1, complexity: 3, subarea: "03G", field: [3], msc: ["03G"], msc5: "03G05", uses: ["theory", "formula", "provability", "st:equivalence-class", "ga:boolean-algebra", "ga:heyting-algebra"],
      formula: String.raw`[\varphi] = \{ \psi : T \vdash \varphi \leftrightarrow \psi \},\quad [\varphi] \le [\psi] \iff T \vdash \varphi \to \psi`,
      text: "The set of classes of formulas (or sentences) under provable equivalence modulo a theory T, ordered by provable implication. For classical logic it is a Boolean algebra, for intuitionistic logic a Heyting algebra." },
    { id: "cylindric-algebra", name: "Cylindric algebra", kind: "objekt", year: "1946/1961", yearNote: "Tarski and Thompson (abstract, 1952); Henkin and Tarski, Cylindric algebras (1961).", importance: 1, complexity: 4, subarea: "03G", field: [3], msc: ["03G"], msc5: "03G15", uses: ["ga:boolean-algebra", "st:map"],
      formula: String.raw`c_i(x \wedge c_i y) = c_i x \wedge c_i y,\quad c_i c_j = c_j c_i`,
      text: "A Boolean algebra with operations c<sub>i</sub> (cylindrifications, the algebraic form of ∃x<sub>i</sub>) and constants d<sub>ij</sub> (the form of x<sub>i</sub> = x<sub>j</sub>) satisfying axioms such as those shown (Tarski, Henkin, Monk); the algebraic counterpart of first-order logic." },

    // ------------------------------------------------------------ added 6 November 2026 (B119, package 3)
    { id: "realizability", name: "Kleene realizability", kind: "relation", year: 1945, people: ["stephen-cole-kleene"], yearNote: "Kleene, On the interpretation of intuitionistic number theory (Journal of Symbolic Logic, 1945).", importance: 2, complexity: 4, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F30", uses: ["formula", "cc:computable-function", "goedel-numbering"],
      formula: String.raw`e \mathrel{\mathbf r} (A \to B):\quad a \mathrel{\mathbf r} A \;\Rightarrow\; \{e\}(a) \mathrel{\mathbf r} B`,
      text: "A relation e r A between natural numbers e and arithmetic sentences A, defined by recursion on A: e realizes A → B if the computable function with index e maps every realizer of A to a realizer of B; e realizes ∃x A if e codes a witness n and a realizer of A(n); a realizer of A ∨ B says which side holds. It makes precise the Brouwer–Heyting–Kolmogorov reading of intuitionistic logic (Kleene 1945)." },
    { id: "dialectica-interpretation", name: "Dialectica interpretation", kind: "konstruktion", year: 1958, people: ["kurt-godel"], yearNote: "Gödel, Über eine bisher noch nicht benützte Erweiterung des finiten Standpunktes (Dialectica, 1958); lectures from 1941 unpublished.", importance: 2, complexity: 4, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F10", uses: ["formula", "cc:primitive-recursive-function"], theories: ["heyting-arithmetic"],
      formula: String.raw`A^D = A_D(x, y),\quad A_D \text{ quantifier-free}`,
      text: "Gödel's translation of each formula A of arithmetic into a formula ∃x∀y A<sub>D</sub>(x, y) with A<sub>D</sub> quantifier-free and x, y tuples of variables of finite type, defined by recursion on A; implications are interpreted by functionals that turn witnesses of the antecedent into witnesses of the consequent and counterexamples of the consequent into counterexamples of the antecedent (Gödel 1958)." },
    { id: "resolution-rule", name: "Resolution rule", kind: "morphismus", year: 1965, people: ["john-alan-robinson"], yearNote: "J. A. Robinson, A machine-oriented logic based on the resolution principle (JACM, 1965); a related rule in Davis and Putnam (1960).", importance: 2, complexity: 3, subarea: "03B", field: [3, 68], msc: ["03B", "68V"], msc5: "03B35", uses: ["conjunctive-normal-form", "inference-rule", "term"],
      formula: String.raw`\frac{C \vee L \qquad D \vee \neg L'}{(C \vee D)\sigma},\quad \sigma = \operatorname{mgu}(L, L')`,
      text: "The inference rule that derives from two clauses containing complementary literals L and ¬L′ the clause (C ∨ D)σ, where σ is a most general unifier of L and L′ (Robinson 1965); in propositional logic σ is the identity. A refutation is a derivation of the empty clause." },
    // B319 round 2 (part C): topological semantics of modal and intuitionistic logic
    { id: "topological-semantics", name: "Topological semantics of modal logic", kind: "konstruktion", year: "1938/1944", people: ["alfred-tarski"], yearNote: "Tarski (1938) for intuitionistic logic, McKinsey and Tarski, The algebra of topology (1944) for S4; Stone (1937) as background.", importance: 2, complexity: 3, subarea: "03B", field: [3, 54], msc: ["03B", "54A"], msc5: "03B45", uses: ["modal-formula", "top:topological-space", "top:closure"],
      aliases: ["Interior semantics"],
      formula: String.raw`[\![\Box\varphi]\!] = \operatorname{int} [\![\varphi]\!],\quad [\![\Diamond\varphi]\!] = \overline{[\![\varphi]\!]}`,
      text: "A topological model is a topological space X with a valuation that assigns to each propositional variable a subset of X; Boolean connectives are interpreted by the set operations, □ by the interior and ◇ by the closure, as shown. A formula is valid in X if it denotes X under every valuation. On an Alexandroff space, a preorder with its up-sets as open sets, this is the Kripke semantics of reflexive transitive frames (McKinsey and Tarski 1944)." },
  ],
};
