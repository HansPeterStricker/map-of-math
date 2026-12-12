// Proof methods with their home in logic/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js logic.
//
// Fields of a method:
//   id, name     identifier (unique in this file) and English name
//   size         "tool" (a large tool that carries whole proofs or theories) or "step" (a small recurring step)
//   importance   1 to 5, for the whole of mathematics (skill 20-rating-importance, section 2.4)
//   subarea, field, msc, msc5   classification as for theorems (subarea: a subarea key of this folder)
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
    { id: "mathematical-induction", name: "Mathematical induction", size: "tool", importance: 5, complexity: 1, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F30",
      text: "Proves a statement for every natural number by proving it for 0 (or 1) and showing that it passes from n to n + 1. Variants: strong (course-of-values) induction, which assumes the statement for all smaller numbers, and the argument by a minimal counterexample. A universal principle of proof in every area; the axiom scheme of induction is part of Peano arithmetic.",
      short: "Mathematical induction proves a statement for every natural number by proving it for 0 and showing that it passes from n to n + 1.",
      example: "ent:fundamental-theorem-of-arithmetic",
      justifiedBy: ["st:induction-principle", "st:naturals-well-ordered"],
      uses: ["ent:natural-number"], theories: ["peano-arithmetic"],
      year: 1665, yearNote: "Explicit formulation by Pascal, Traité du triangle arithmétique (written 1654, printed 1665). Earlier implicit uses by al-Karaji (about 1000), Gersonides (14th century) and Maurolico (1575); axiomatic form by Dedekind (1888) and Peano (1889). Made explicit as a principle by Dedekind (1888) and Peano (1889).", yearRef: { url: "https://en.wikipedia.org/wiki/Mathematical_induction", loc: "History", quote: "The first explicit formulation of the principle of induction was given by Pascal in his Traité du triangle arithmétique (1665).", accessed: "2026-11-15" },
      people: ["blaise-pascal"] },
    { id: "definition-by-recursion", name: "Definition by recursion", size: "step", importance: 4, complexity: 2, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F30",
      text: "Defines a function on the natural numbers by giving its value at 0 and a rule that computes the value at n + 1 from the value at n. The recursion theorem guarantees that exactly one such function exists. Used for sums, powers, factorials, sequences and the primitive recursive functions.",
      short: "Definition by recursion defines a function on the natural numbers by its value at 0 and a rule computing the value at n + 1 from that at n.",
      example: "lo:representability-theorem", justifiedBy: ["st:recursion-theorem"],
      uses: ["ent:natural-number", "st:map"],
      year: "1861/1888", yearNote: "Recursive definitions of addition and multiplication in Grassmann, Lehrbuch der Arithmetik (1861); the recursion theorem with proof in Dedekind, Was sind und was sollen die Zahlen (1888).",
       },
    { id: "structural-induction", name: "Structural induction", size: "step", year: "1920/1969", yearNote: "Induction on the construction of formulas in the proof theory of the 1920s and 1930s; the name from Burstall, Proving properties of programs by structural induction (1969).", importance: 3, complexity: 2, subarea: "03B", field: [3], msc: ["03B"], msc5: "03B10",
      text: "Proves a property of all formulas, terms, trees or other inductively generated objects by showing that the atoms have it and that every rule of formation preserves it. A form of induction on the height of the construction; standard for syntax, semantics and programming languages.",
      short: "Structural induction proves a property of inductively generated objects by showing that the atoms have it and every formation rule preserves it.",
      example: "lo:substitution-lemma",
      justifiedBy: ["st:induction-principle"],
      uses: ["lo:formula"] },
    { id: "arithmetization-of-syntax", name: "Arithmetization of syntax", size: "tool", importance: 3, complexity: 4, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F40",
      text: "Codes formulas, proofs and computations by natural numbers so that statements about syntax become arithmetical statements. Combined with the diagonal lemma it yields self-referential sentences; it is the core of the incompleteness theorems and of the undecidability results of computability.",
      short: "Arithmetization of syntax codes formulas, proofs and computations by natural numbers, so that statements about syntax become arithmetical ones.",
      example: "lo:goedel-first-incompleteness",
      justifiedBy: ["lo:goedel-beta-lemma", "lo:representability-theorem"],
      uses: ["lo:goedel-numbering"],
      year: 1931,
      people: ["kurt-godel"] },
    { id: "henkin-construction", name: "Henkin construction", size: "tool", importance: 2, complexity: 3, subarea: "03B", field: [3], msc: ["03B", "03C"], msc5: "03B10",
      text: "Builds a model of a consistent theory from its own syntax: add a witnessing constant for every existential sentence, extend to a maximal consistent set and take the term model. The standard proof of the completeness theorem; variants construct models with prescribed properties (omitting types).",
      short: "The Henkin construction builds a model of a consistent theory from its own syntax, via witnessing constants and a maximal consistent set.",
      example: "lo:goedel-completeness",
      justifiedBy: ["lo:lindenbaum-lemma"],
      uses: ["lo:formula"],
      year: 1949,
      people: ["leon-henkin"] },
    { id: "cut-elimination-method", name: "Cut elimination and ordinal analysis", size: "tool", importance: 2, complexity: 4, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F05",
      text: "Transforms derivations in a sequent calculus into cut-free ones, whose formulas are subformulas of the conclusion; for arithmetic the transformation is measured by ordinals. Gives consistency proofs, conservativity results and the proof-theoretic ordinal of a theory.",
      short: "Cut elimination transforms sequent calculus derivations into cut-free ones; for arithmetic, ordinal analysis measures this transformation by ordinals.",
      example: "lo:gentzen-consistency",
      justifiedBy: ["lo:cut-elimination"],
      year: "1934/1935", yearNote: "Gentzen's Hauptsatz, Mathematische Zeitschrift 39 (1934–1935); ordinal analysis from Gentzen (1936).",
      people: ["gerhard-gentzen"] },
    { id: "negative-translation-method", name: "Double-negation translation", size: "step", importance: 2, complexity: 3, subarea: "03F", field: [3], msc: ["03F"], msc5: "03F25",
      text: "Translates classical formulas into intuitionistic ones by inserting double negations, so that a classical proof becomes an intuitionistic proof of the translation. Transfers consistency and conservativity results between classical and intuitionistic systems.",
      short: "The double-negation translation inserts double negations into classical formulas so that a classical proof becomes an intuitionistic one.",
      example: "lo:glivenko-theorem",
      justifiedBy: ["lo:negative-translation"],
      year: 1933, yearNote: "Gödel and Gentzen (1933); precursors Kolmogorov (1925) and Glivenko (1929).",
      people: ["kurt-godel", "gerhard-gentzen"] },
    { id: "canonical-model", name: "Canonical model", size: "tool", importance: 2, complexity: 3, subarea: "03B", field: [3], msc: ["03B", "03G"], msc5: "03B45",
      text: "Proves completeness of a logic by building a model out of its syntax: worlds are maximal consistent (or prime) theories, or the elements of the Lindenbaum–Tarski algebra; the truth lemma shows that a formula holds at a theory exactly when it belongs to it. Standard for modal, intuitionistic and algebraic completeness.",
      short: "The canonical model method proves completeness of a logic by building a model from its syntax, with maximal consistent theories as worlds.",
      example: "lo:modal-completeness-k",
      justifiedBy: ["lo:lindenbaum-lemma"],
      year: "1959/1966", yearNote: "Lindenbaum's lemma and Henkin (1949) as background; canonical models of modal logics in Makinson (1966) and Lemmon and Scott (notes 1966). Named in connection with this method: Lindenbaum, Tarski; Kripke, Lemmon–Scott (1966).",
       },
    { id: "tait-reducibility", name: "Tait's method", size: "step", importance: 2, complexity: 4, subarea: "03B", field: [3, 68], msc: ["03B", "03F"], msc5: "03B40",
      text: "Proves normalization of a typed calculus by defining, by induction on types, a predicate of reducibility (a logical relation) that implies strong normalization and showing that every typable term satisfies it. Girard extended it to polymorphic types with reducibility candidates.",
      short: "Tait's method proves normalization of a typed calculus via a reducibility predicate, defined by induction on types, that every typable term satisfies.",
      example: "lo:strong-normalization-stlc",
      year: 1967, yearNote: "Tait, Intensional interpretations of functionals of finite type I (1967); extended by Girard (1972).",
      people: ["william-w-tait"] },
  ],
};
