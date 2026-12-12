// Proof methods with their home in computability/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js computability.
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
// References from other folders: "cc:<id>". Rated from memory, not checked by a specialist.
window.CC_METHODS = {
  title: "Proof methods of computability and complexity",
  methods: [
    { id: "reduction", name: "Reduction", size: "tool", importance: 4, complexity: 2, subarea: "68Q17", field: [3, 68], msc: ["68Q", "03D"], msc5: "68Q17",
      text: "Shows that a problem B is at least as hard as a problem A by transforming every instance of A computably (or in polynomial time) into an instance of B with the same answer. Transfers undecidability from the halting problem and NP-hardness from SAT; many-one, Turing and polynomial-time reductions are its variants.",
      short: "Reduction shows that a problem B is at least as hard as A by transforming every instance of A computably into an instance of B with the same answer.",
      example: "cc:3sat-np-complete",
      uses: ["cc:np-complete", "cc:halting-problem"],
      year: 1944, yearNote: "Cook (1971) and Karp (1972) introduced polynomial-time reductions.",
      people: ["emil-leon-post"] },
    { id: "priority-method", name: "Priority method", size: "tool", importance: 2, complexity: 4, subarea: "03D", field: [3], msc: ["03D"], msc5: "03D25",
      text: "Constructs a computably enumerable set in stages while meeting infinitely many requirements ranked by priority; a requirement may be injured by higher ones only finitely often. Introduced to solve Post's problem and now the main technique of degree theory.",
      short: "The priority method builds a computably enumerable set in stages, meeting infinitely many ranked requirements, each injured only finitely often.",
      example: "cc:friedberg-muchnik",
      year: 1956,
      people: ["richard-m-friedberg", "albert-muchnik"] },
    { id: "pumping-argument", name: "Pumping argument", size: "step", importance: 2, complexity: 2, subarea: "68Q45", field: [68], msc: ["68Q"], msc5: "68Q45",
      text: "Shows that a language is not regular (or not context-free) by taking a long word in it and pumping a middle part, which a finite automaton or a grammar cannot distinguish, until the word leaves the language.",
      short: "The pumping argument shows that a language is not regular or not context-free by pumping a middle part of a long word until it leaves the language.",
      example: "cc:pumping-lemma-regular",
      justifiedBy: ["cc:pumping-lemma-regular", "cc:pumping-lemma-context-free"],
      year: 1961,
      people: ["yehoshua-bar-hillel", "micha-perles", "eli-shamir"] },
    { id: "relativization", name: "Relativization", size: "tool", importance: 2, complexity: 3, subarea: "68Q15", field: [68, 3], msc: ["68Q", "03D"], msc5: "68Q15",
      text: "Gives every machine access to an oracle and checks whether an argument still works. Separations and collapses relative to suitable oracles show which proof methods cannot settle questions such as P versus NP.",
      short: "Relativization gives machines access to an oracle and checks whether an argument still works, to show which proof methods cannot settle a question.",
      example: "cc:baker-gill-solovay",
      year: 1975,
      people: ["theodore-p-baker", "john-gill", "robert-m-solovay"] },
    { id: "incompressibility-method", name: "Incompressibility method", size: "tool", importance: 2, complexity: 3, subarea: "68Q30", field: [68], msc: ["68Q"], msc5: "68Q30",
      text: "Proves a lower bound or a typical property by fixing a string of high Kolmogorov complexity and showing that a counterexample would give a shorter description of it. A deterministic counterpart of the probabilistic method.",
      short: "The incompressibility method fixes a string of high Kolmogorov complexity and shows that a counterexample would give a shorter description of it.",
      example: "cc:incompressible-strings-exist",
      justifiedBy: ["cc:incompressible-strings-exist"],
      uses: ["cc:kolmogorov-complexity", "cc:incompressible-string"],
      year: "1979/1981", yearNote: "Paul (1979); Paul, Seiferas and Simon (1981). Li and Vitányi developed the method further.",
      people: ["wolfgang-j-paul"] },
    { id: "arithmetization-of-formulas", name: "Arithmetization of Boolean formulas", size: "step", importance: 2, complexity: 4, subarea: "68Q15", field: [68], msc: ["68Q"], msc5: "68Q15",
      text: "Replaces a Boolean formula by a low-degree polynomial over a finite field that agrees with it on 0–1 inputs, so that a verifier can check claims at random points (sum-check protocol). Central to IP = PSPACE and the PCP theorem.",
      short: "Arithmetization replaces a Boolean formula by a low-degree polynomial over a finite field agreeing with it on 0–1 inputs, for checks at random points.",
      example: "cc:shamir-ip-pspace",
      justifiedBy: ["cs:schwartz-zippel-lemma"],
      year: "1989/1990", yearNote: "Lund, Fortnow, Karloff and Nisan (announced December 1989, FOCS 1990). Shamir (1990) extended the method.",
      people: ["carsten-lund", "lance-fortnow", "howard-karloff", "noam-nisan"] },
    { id: "simulation-argument", name: "Simulation", size: "step", importance: 2, complexity: 2, subarea: "68Q04", field: [68], msc: ["68Q"], msc5: "68Q04",
      text: "Shows that one model of computation is at least as powerful as another by having a machine of the first kind simulate every step of a machine of the second, with a bound on the cost. Behind the equivalence of computational models, the universal machine and Savitch's theorem.",
      short: "Simulation shows that one model of computation is at least as powerful as another by simulating every step of the other's machines at bounded cost.",
      example: "cc:savitch-theorem",
      year: 1936,
      people: ["alan-turing"] },
    { id: "computation-histories", name: "Encoding computation histories", size: "step", importance: 3, complexity: 3, subarea: "03D", field: [3, 68], msc: ["03D", "68Q"], msc5: "03D10",
      text: "Writes a whole run of a Turing machine as a sequence or tableau of configurations and expresses with local conditions (word pairs, grammar rules, tiles, clauses, formulas) that consecutive configurations follow the transition function. Gives undecidability results for word problems, grammars and tilings and the NP-completeness of satisfiability.",
      short: "Encoding computation histories writes a Turing machine run as configurations and expresses by local conditions that each one follows from the last.",
      example: "cc:pcp-undecidable",
      justifiedBy: ["cc:halting-problem-undecidable"],
      year: 1947, yearNote: "Cook (1971) used computation histories for NP-completeness.",
      people: ["emil-leon-post"] },
  ],
};
