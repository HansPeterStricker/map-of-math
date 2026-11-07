// Proof methods with their home in logic/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js logic.
//
// Fields of a method:
//   id, name     identifier (unique in this file) and English name
//   size         "tool" (a large tool that carries whole proofs or theories) or "step" (a small recurring step)
//   importance   1 to 5, for the whole of mathematics (skill 20-rating-importance, section 2.4)
//   area, field, msc, msc5   classification as for theorems (area: an area key of this folder)
//   text         what the method does and when it applies; synonyms
//   example      a typical theorem proved with the method ("<prefix>:<id>")
//   justifiedBy  theorems that prove that the method is correct (optional)
//   uses         concepts the method needs (optional)
//   year, who    first use or first systematic use (optional)
// The proofs that apply a method name it in their field `methods` (data/theorem-graph.js; assigned in a later step).
// References from other folders: "lo:<id>". Rated from memory, not checked by a specialist.
window.LO_METHODS = {
  title: "Proof methods of mathematical logic",
  methods: [
    { id: "mathematical-induction", name: "Mathematical induction", size: "tool", importance: 5, area: "03F", field: [3], msc: ["03F"], msc5: "03F30",
      text: "Proves a statement for every natural number by proving it for 0 (or 1) and showing that it passes from n to n + 1. Variants: strong (course-of-values) induction, which assumes the statement for all smaller numbers, and the argument by a minimal counterexample. A universal principle of proof in every area; the axiom scheme of induction is part of Peano arithmetic.",
      example: "ent:fundamental-theorem-of-arithmetic",
      justifiedBy: ["st:induction-principle", "st:naturals-well-ordered"],
      uses: ["ent:natural-number", "lo:peano-arithmetic"],
      year: 1665,
      who: "Pascal; made explicit by Dedekind (1888) and Peano (1889)" },
    { id: "definition-by-recursion", name: "Definition by recursion", size: "step", importance: 4, area: "03F", field: [3], msc: ["03F"], msc5: "03F30",
      text: "Defines a function on the natural numbers by giving its value at 0 and a rule that computes the value at n + 1 from the value at n. The recursion theorem guarantees that exactly one such function exists. Used for sums, powers, factorials, sequences and the primitive recursive functions.",
      example: "lo:representability-theorem", justifiedBy: ["st:recursion-theorem"],
      uses: ["ent:natural-number", "st:map"],
      year: 1888,
      who: "Dedekind" },
    { id: "structural-induction", name: "Structural induction", size: "step", importance: 3, area: "03B", field: [3], msc: ["03B"], msc5: "03B10",
      text: "Proves a property of all formulas, terms, trees or other inductively generated objects by showing that the atoms have it and that every rule of formation preserves it. A form of induction on the height of the construction; standard for syntax, semantics and programming languages.",
      example: "lo:substitution-lemma",
      justifiedBy: ["st:induction-principle"],
      uses: ["lo:formula"] },
    { id: "arithmetization-of-syntax", name: "Arithmetization of syntax (Gödel numbering)", size: "tool", importance: 3, area: "03F", field: [3], msc: ["03F"], msc5: "03F40",
      text: "Codes formulas, proofs and computations by natural numbers so that statements about syntax become arithmetical statements. Combined with the diagonal lemma it yields self-referential sentences; it is the core of the incompleteness theorems and of the undecidability results of computability.",
      example: "lo:goedel-first-incompleteness",
      justifiedBy: ["lo:goedel-beta-lemma", "lo:representability-theorem"],
      uses: ["lo:goedel-numbering"],
      year: 1931,
      who: "Gödel" },
    { id: "henkin-construction", name: "Henkin construction", size: "tool", importance: 2, area: "03B", field: [3], msc: ["03B", "03C"], msc5: "03B10",
      text: "Builds a model of a consistent theory from its own syntax: add a witnessing constant for every existential sentence, extend to a maximal consistent set and take the term model. The standard proof of the completeness theorem; variants construct models with prescribed properties (omitting types).",
      example: "lo:goedel-completeness",
      justifiedBy: ["lo:lindenbaum-lemma"],
      uses: ["lo:formula"],
      year: 1949,
      who: "Henkin" },
    { id: "cut-elimination-method", name: "Cut elimination and ordinal analysis", size: "tool", importance: 2, area: "03F", field: [3], msc: ["03F"], msc5: "03F05",
      text: "Transforms derivations in a sequent calculus into cut-free ones, whose formulas are subformulas of the conclusion; for arithmetic the transformation is measured by ordinals. Gives consistency proofs, conservativity results and the proof-theoretic ordinal of a theory.",
      example: "lo:gentzen-consistency",
      justifiedBy: ["lo:cut-elimination"],
      year: 1935,
      who: "Gentzen" },
    { id: "negative-translation-method", name: "Double-negation translation", size: "step", importance: 2, area: "03F", field: [3], msc: ["03F"], msc5: "03F25",
      text: "Translates classical formulas into intuitionistic ones by inserting double negations, so that a classical proof becomes an intuitionistic proof of the translation. Transfers consistency and conservativity results between classical and intuitionistic systems.",
      example: "lo:glivenko-theorem",
      justifiedBy: ["lo:negative-translation"],
      year: 1933,
      who: "Gödel, Gentzen" },
    { id: "canonical-model", name: "Canonical model", size: "tool", importance: 2, area: "03B", field: [3], msc: ["03B", "03G"], msc5: "03B45",
      text: "Proves completeness of a logic by building a model out of its syntax: worlds are maximal consistent (or prime) theories, or the elements of the Lindenbaum–Tarski algebra; the truth lemma shows that a formula holds at a theory exactly when it belongs to it. Standard for modal, intuitionistic and algebraic completeness.",
      example: "lo:modal-completeness-k",
      justifiedBy: ["lo:lindenbaum-lemma"],
      year: 1959,
      who: "Lindenbaum, Tarski; Kripke, Lemmon–Scott (1966)" },
    { id: "tait-reducibility", name: "Reducibility (Tait's method)", size: "step", importance: 2, area: "03B", field: [3, 68], msc: ["03B", "03F"], msc5: "03B40",
      text: "Proves normalization of a typed calculus by defining, by induction on types, a predicate of reducibility (a logical relation) that implies strong normalization and showing that every typable term satisfies it. Girard extended it to polymorphic types with reducibility candidates.",
      example: "lo:strong-normalization-stlc",
      year: 1967,
      who: "Tait; Girard (1972)" },
  ],
};
