// Analogies with their home in computability (todo B178, data todo B316; model in graphs/CLAUDE.md, section 2.8; checked by
// tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.CC_RELATIONS = {
  title: "Relations with their home in computability",
  relations: [
    { kind: "analogy", a: "cc:halting-problem-undecidable", b: "ct:lawvere-fixed-point",
      text: "Turing's proof is a diagonal argument of the form that Lawvere's fixed-point theorem abstracts: a decider for halting would give a point-surjective map onto the functions to a two-element set on which negation has no fixed point. The theorem itself does not apply directly, because computable functions are partial and do not form a cartesian closed category of total maps; Yanofsky gives the halting problem in a separate setting of partial functions." },
    // B377.6 (2026-11-16): 1 relation transferred
    { kind: "refutation", from: "cc:exponential-time-hypothesis-counterexample", to: "cc:exponential-time-hypothesis",
      text: "The counting algorithm decides 3-SAT on n variables in time 2<sup>n/(log n)<sup>1/2+o(1)</sup></sup> times a polynomial, which is 2<sup>o(n)</sup>." },
    // B377.5 (2026-11-16): 1 relation collected, sources in reports/B377 2026-11-16 Relationen umsetzen/vorschlaege.json
    { kind: "partial-result", from: "cc:strassen-algorithm", to: "cc:omega-equals-two",
      text: "The weaker bound ω ≤ log<sub>2</sub> 7 ≈ 2.807." },
    // B1389.3 (2026-12-17): first analogies of areas without one
    { kind: "analogy", a: "st:cantor-theorem", b: "cc:halting-problem-undecidable", who: "Turing", year: 1936,
      text: "Both are proved by diagonalization: the set of the x not in f(x) shows that no map onto the power set exists, and a program that does the opposite of what a supposed halting decider predicts for its own code shows that no decider exists. Turing presented his argument as an application of Cantor's diagonal process; Lawvere's fixed point theorem contains both." },
  ],
  subareaAnalogies: [],
};
