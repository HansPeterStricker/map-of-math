// Profile of the area Mathematical logic (todo B255). Texts by hand; the lists of the profile (main concepts and theorems, open
// conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.LO_PROFILE = {
  area: {
    about: "Formal languages, their semantics and formal deduction: propositional and first-order logic, the relation " +
      "between provability and truth, proof theory and the strength of axiom systems for arithmetic (03F), non-classical " +
      "logics such as intuitionistic, modal and linear logic, lambda calculus (03B), and algebraic logic (03G). In this " +
      "landscape model theory (03C), computability (03D) and set theory (03E) are areas of their own.",
    questions: [
      { text: "Does derivability in a formal calculus coincide with truth in all models, and for which logics does a completeness theorem hold?", ref: "03B" },
      { text: "Which theories are consistent, complete or decidable, and which true arithmetical statements a given theory cannot prove?", ref: "03F" },
      { text: "How strong is an axiom system, measured by the consistency statements it proves or by the ordinals whose well-foundedness it proves?", ref: "03F" },
      { text: "What changes when classical laws such as the excluded middle are dropped or new operators are added, and which semantics fit the resulting logics?", ref: "03B" },
      { text: "Which classes of algebras correspond to a logic, so that provable equivalence of formulas becomes equality in an algebra?", ref: "03G" },
    ],
    thinking: [
      { tag: "syntax and semantics", text: "Formulas and derivations are finite combinatorial objects, kept apart from their interpretation in structures; soundness and completeness theorems connect the two sides." },
      { tag: "arithmetization", text: "Formulas and proofs are coded by natural numbers, so that a theory of arithmetic can express statements about its own provability." },
      { tag: "induction on derivations", text: "Properties of a calculus are proved by induction on formulas and on proof trees; proofs are transformed step by step, as in cut elimination and normalization." },
      { tag: "ordinal analysis", text: "Proofs or theories are assigned ordinals; the consistency of a theory is reduced to transfinite induction up to its proof-theoretic ordinal, for Peano arithmetic ε<sub>0</sub>." },
      { tag: "proofs as programs", text: "Derivations in intuitionistic natural deduction correspond to typed lambda terms and normalization to computation (Curry–Howard)." },
      { tag: "algebraization", text: "Formulas modulo provable equivalence form an algebra, a Boolean algebra for classical and a Heyting algebra for intuitionistic propositional logic; logical questions become algebraic ones." },
    ],
    origin: "Boole (1847, 1854) treated logic as an algebra of classes and propositions. Frege's Begriffsschrift (1879) " +
      "introduced quantifiers and a formal system of deduction, and Whitehead and Russell's Principia Mathematica " +
      "(1910–1913) carried out large parts of mathematics in a formal system. Hilbert's programme of the 1920s asked for " +
      "finitary consistency proofs of formalized mathematics; Gödel's completeness (1929) and incompleteness theorems (1931) " +
      "and Tarski's work on truth (1933) fixed the limits of this programme. Gentzen introduced natural deduction and the " +
      "sequent calculus in the 1930s and began proof theory in its present form. Intuitionistic logic, formalized by " +
      "Heyting (1930), and modal logic with Kripke's relational semantics (from 1959) became fields of their own.",
    events: [
      { year: 1847, text: "Boole: The Mathematical Analysis of Logic" },
      { year: 1879, text: "Frege: Begriffsschrift, quantifiers and a formal deductive system" },
      { year: 1910, text: "Whitehead and Russell: first volume of Principia Mathematica" },
      { year: 1928, text: "Hilbert and Ackermann: Grundzüge der theoretischen Logik, completeness of first-order logic posed as a question" },
      { year: 1930, text: "Heyting: formal system of intuitionistic logic" },
      { year: 1959, text: "Kripke: relational semantics for modal logic" },
    ],
    sources: [
      { who: "H. B. Enderton", title: "A Mathematical Introduction to Logic", year: "2nd ed. 2001" },
      { who: "J. R. Shoenfield", title: "Mathematical Logic", year: "1967" },
      { who: "A. S. Troelstra, H. Schwichtenberg", title: "Basic Proof Theory", year: "2nd ed. 2000", note: "03F" },
      { who: "J.-Y. Girard, Y. Lafont, P. Taylor", title: "Proofs and Types", year: "1989", note: "lambda calculus, Curry–Howard" },
      { who: "P. Blackburn, M. de Rijke, Y. Venema", title: "Modal Logic", year: "2001", note: "modal logic" },
    ],
  },
};
