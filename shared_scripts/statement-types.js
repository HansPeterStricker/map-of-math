// The thirteen types of a statement (todo B333; user, 15 November 2026: "Liste der Typen passt"; "neuer Typ \"property\" ist ok!"). A type says what a statement
// does, independent of its kind (theorem or conjecture); a statement has one to three types in its field `types`, the most
// important first, or `types: []` when none fits. Meaning in GLOSSAR.md ("Typ (einer Aussage)"), criteria and borderline cases
// in .claude/skills/11-adding-theorems/SKILL.md, section "Typen". This is the only list of the types: the checks
// (tests/check-theorems.js) and the page read it from here.
//   window.STATEMENT_TYPES  [{ key, name, help }] in the order of the glossary
//   window.STATEMENT_TYPE_KEYS  the keys in the same order
// Loads in the browser as a classic script and in Node with a global `window` (like node-shapes.js).
(function () {
  const TYPES = [
    { key: "existence", name: "existence", help: "There is an object with a property, possibly infinitely many (Hahn–Banach, infinitely many primes, fixed-point theorems)." },
    { key: "nonexistence", name: "non-existence", help: "There is no such object, no procedure, no solution (Fermat–Wiles, Abel–Ruffini, the halting problem)." },
    { key: "uniqueness", name: "uniqueness", help: "There is at most one such object, possibly up to isomorphism (uniqueness of prime factorization)." },
    { key: "classification", name: "classification", help: "A complete list of all objects of a class up to an equivalence (finite simple groups, closed surfaces)." },
    { key: "characterization", name: "characterization", help: "Two properties of the same object are equivalent, an \"if and only if\" (Heine–Borel, Kuratowski)." },
    { key: "correspondence", name: "correspondence", help: "Two independently defined sides correspond to each other, mostly bijectively (fundamental theorem of Galois theory, modularity theorem)." },
    { key: "estimate", name: "estimate", help: "An inequality or a bound (Cauchy–Schwarz, Bertrand's postulate)." },
    { key: "asymptotics", name: "asymptotics", help: "Behaviour in a limit, with lim, ∼, O or o (prime number theorem)." },
    { key: "formula", name: "formula", help: "A value or an equation is computed (Euler's polyhedron formula, ζ(2) = π²/6)." },
    { key: "finiteness", name: "finiteness", help: "Only finitely many, finitely generated, finite (Hilbert's basis theorem, Faltings's theorem)." },
    { key: "structure", name: "structure", help: "Every object decomposes into building blocks or has a normal form (Jordan normal form, finitely generated abelian groups)." },
    { key: "independence", name: "independence", help: "The statement is neither provable nor refutable in a formal system (continuum hypothesis)." },
    { key: "property", name: "property", help: "Every object of a class has a property, or one property implies another (five lemma, Diaconescu's theorem); only when no other type fits." },
  ];
  const root = typeof window !== "undefined" ? window : globalThis;
  root.STATEMENT_TYPES = TYPES;
  root.STATEMENT_TYPE_KEYS = TYPES.map((t) => t.key);
})();
