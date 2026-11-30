// geprüft: functional-analysis, probability, statistics, optimization, game-theory, computer-science, information-theory, 2026-11-09 (Fachliche Prüfung B119, neue und geänderte Einträge)
// Data of the theorem graph (theorems.html): theorems, lemmas, corollaries and conjectures of game theory, MSC 2020
// 91A. In English. Moved on 4 November 2026 from ../../optimization/data/theorem-graph.js (user: game theory is
// an area of its own); all fields are unchanged, except that `subarea` is now one of the groupings in `groupSubareas` (one sector each; the
// five-character classes of `msc5` grouped) instead of the single class 91A.
//
// Model: every theorem has a list `proofs` of proof objects; the first is the standard textbook proof, the others are
// further proofs (see below and graphs/CLAUDE.md). `foundation: true` marks general tools and results resting on theory
// outside these graphs; `fromDefinitions: true` marks a proof that uses only definitions and axioms of its area and no
// theorem. `concepts` are ids of data/concepts.js or carry the prefix of another folder.
//
// References to other folders: optimization and control "opt:" (linear programming, duality), probability "pr:", topology "top:" (fixed-point theorems), computer science "cs:", computability "cc:" and others.
// Prefix for references from other folders: "gm:<id>".
// Sources: Osborne and Rubinstein, A Course in Game Theory (1994); Maschler, Solan and Zamir, Game Theory (2013); Nisan,
// Roughgarden, Tardos and Vazirani, Algorithmic Game Theory (2007); Berlekamp, Conway and Guy, Winning Ways (1982). Not checked by a specialist.
// Checked by ../../tests/check-theorems.js.

// Proofs as objects (6 November 2026; graphs/CLAUDE.md): every theorem has a list `proofs` of objects { id, name,
// premises, idea, year?, who?, fromDefinitions?, foundation?, specialCaseOf? }. The first entry is the standard proof
// (the usual short textbook proof), the others are further essentially different proofs, most important first and never
// circular; conjectures and axioms have `proofs: []`. `id` is "<theorem id>/<slug>", unique, stable and usable in
// addresses. On a proof, `fromDefinitions: true` means that it uses only definitions and axioms of the area,
// `foundation: true` that it rests on theory outside these graphs (both only without premises). On the theorem,
// `foundation: true` marks a general tool or foundation of the area: the cards draw it dashed and do not expand its
// premises.

window.GM_THEOREMS = {
  title: "Theorems of game theory",

  // subareas: as in the concept graph of the folder (same sectors and colours)
  subareas: {
    basic: "Results from other areas without a home folder yet",
    strategic: "91A05, 91A10, 91A14, 91A26, 91A68 Strategic games and equilibria",
    extensive: "91A18, 91A46 Extensive-form and combinatorial games",
    dynamic: "91A15, 91A20, 91A22, 91A23 Stochastic, repeated, evolutionary and differential games",
    cooperative: "91A12 Cooperative games",
  },
  groupSubareas: ["strategic", "extensive", "dynamic", "cooperative"],

  kinds: { theorem: "Theorem", conjecture: "Conjecture" },

  theorems: [
    // ------------------------------------------------------------ 91A05, 91A10, 91A14, 91A26, 91A68 Strategic games and equilibria
    { id: "minimax-theorem", name: "Minimax theorem", aliases: ["Von Neumann's minimax theorem"], kind: "theorem", types: ["existence", "formula"], importance: 4, statementComplexity: 2, subarea: "strategic", field: [91], msc: ["91A"], msc5: "91A05",
      proofs: [
        { id: "minimax-theorem/the-two-players-programs", name: "The two players' programs are dual", premises: ["opt:strong-duality-lp"], idea: "The row player's problem, maximize v subject to $(A^{T}x)_{j} \\ge v$ for all j and x in the simplex, is a linear program; the column player's problem is its dual. Both are feasible, so by the duality theorem their optimal values agree.", complexity: 2, year: 1951, people: ["george-dantzig"],  specialCaseOf: "opt:strong-duality-lp" },
        { id: "minimax-theorem/separation", name: "Separation", premises: ["geo:separating-hyperplane"], methods: ["fa:separation-argument"], idea: "If the row player cannot guarantee 0, the convex hull of the columns of A and the negative orthant are disjoint; a separating hyperplane gives a mixed strategy of the column player that keeps the payoff at most 0.", complexity: 2, year: 1938, people: ["jean-ville"] },
        { id: "minimax-theorem/fixed-point", name: "Fixed point", premises: ["top:brouwer-fixed-point-theorem"], methods: ["top:fixed-point-method"], idea: "Von Neumann's original argument, simplified: a fixed point of Nash's improvement map on the product of simplices is an equilibrium, which in a zero-sum game is a saddle point.", originalPaper: [{"authors":"John von Neumann", "title":"Zur Theorie der Gesellschaftsspiele", "journal":"Mathematische Annalen", "volume":"100", "pages":"295–320", "year":1928,"url":"https://doi.org/10.1007/BF01448847", "accessed":"2026-11-22"}], complexity: 3, year: 1928, people: ["john-von-neumann"] },
        { id: "minimax-theorem/special-case-of-sion", name: "Special case of Sion's theorem", originalPaper: [{"authors":"Maurice Sion", "title":"On general minimax theorems", "journal":"Pacific Journal of Mathematics", "volume":"8", "pages":"171–176", "year":1958,"url":"https://doi.org/10.2140/pjm.1958.8.171", "accessed":"2026-11-28"}], premises: ["sion-minimax-theorem"], specialCaseOf: "sion-minimax-theorem", idea: "The expected payoff x<sup>T</sup>Ay is bilinear, hence continuous, convex in y and concave in x, on the compact convex simplices; Sion's minimax theorem applies.", complexity: 3, year: 1958, people: ["maurice-sion"],  specialCaseOf: "sion-minimax-theorem" },
      ],
      formal: [
        { system: "lean", library: "mathlib", level: "complete", decl: "Sion.exists_isSaddlePointOn", links: [{ kind: "statement", url: "https://leanprover-community.github.io/mathlib4_docs/Mathlib/Topology/Sion.html#Sion.exists_isSaddlePointOn" }], match: "general", matchNote: "Sion's minimax theorem in saddle-point form; von Neumann's theorem is the special case of the bilinear payoff x^T A y on the two simplices (the file's TODO says this special case is not spelled out). The inf-sup equality for complete linear orders is Sion.minimax' (line 451).", source: { work: "Mathlib", url: "https://github.com/leanprover-community/mathlib4/blob/c47f9ad/Mathlib/Topology/Sion.lean#L545", loc: "c47f9ad, Mathlib/Topology/Sion.lean (B598 pilot)" }, accessed: "2026-11-21" },
      ],
      formula: String.raw`\max_{x \in \Delta_m} \min_{y \in \Delta_n} x^{\mathsf T} A y = \min_{y \in \Delta_n} \max_{x \in \Delta_m} x^{\mathsf T} A y`,
      text: "Every finite two-person zero-sum game has a value: there are mixed strategies x* and y* that form a saddle point of the expected payoff. Each player can guarantee the value, whatever the other does.",
      short: "Every finite two-person zero-sum game has a value: there are mixed strategies x* and y* forming a saddle point of the expected payoff.",
      concepts: ["zero-sum-game", "value-of-game", "saddle-point", "mixed-strategy"],
      year: 1928, people: ["john-von-neumann"], tags: { wiki: true, "thousand-plus": true } },
    { id: "nash-existence", name: "Nash's existence theorem", kind: "theorem", types: ["existence"], importance: 4, statementComplexity: 2, subarea: "strategic", field: [91], msc: ["91A"], msc5: "91A10",
      proofs: [
        { id: "nash-existence/nash-s-improvement-map", name: "Nash's improvement map", originalPaper: [{"authors":"John Nash", "title":"Non-Cooperative Games", "journal":"Annals of Mathematics", "volume":"54", "pages":"286–295", "year":1951,"url":"https://doi.org/10.2307/1969529", "accessed":"2026-11-28"}], premises: ["top:brouwer-fixed-point-theorem"], methods: ["top:fixed-point-method"], idea: "The map shown shifts probability towards pure strategies that do better than the current mixed strategy. It is continuous on the product of simplices, a compact convex set, so it has a fixed point by Brouwer's theorem. At a fixed point no pure strategy in the support can be better than average for any player, so all gains are zero and the profile is an equilibrium.", complexity: 3, year: 1951, people: ["john-forbes-nash-jr"] },
        { id: "nash-existence/best-responses-and-kakutani", name: "Best responses and Kakutani's theorem", originalPaper: [{"authors":"John F. Nash", "title":"Equilibrium points in n-person games", "journal":"Proceedings of the National Academy of Sciences", "volume":"36", "pages":"48–49", "year":1950,"url":"https://doi.org/10.1073/pnas.36.1.48", "accessed":"2026-11-28"}], premises: ["top:kakutani-fixed-point-theorem"], methods: ["top:fixed-point-method"],
          idea: "Map each mixed strategy profile to the set of profiles of best responses. Because a player's expected payoff is linear in his own mixed strategy and continuous in the profile, the values are non-empty convex compact sets and the graph is closed. A fixed point of this set-valued map on the product of simplices is an equilibrium.", complexity: 3,
          year: 1950, people: ["john-forbes-nash-jr"] },
      ],
      formal: [
        { system: "isabelle", library: "afp", level: "complete", decl: "exists_mixed_Nash_equilibrium", match: "part", matchNote: "Proves existence of a mixed Nash equilibrium for finite strategic-form games in which all players share one finite type of pure strategies, via Brouwer; the symmetric equilibrium of symmetric games is not stated.", links: [{ kind: "statement", url: "https://isa-afp.org/entries/Nash_Equilibrium.html" }, { kind: "document", url: "https://isa-afp.org/browser_info/current/AFP/Nash_Equilibrium/document.pdf" }], trees: [{ kind: "import-graph", format: "pdf", url: "https://isa-afp.org/browser_info/current/AFP/Nash_Equilibrium/session_graph.pdf", scope: "project" }, { kind: "proof-outline", format: "pdf", url: "https://isa-afp.org/browser_info/current/AFP/Nash_Equilibrium/outline.pdf", scope: "project" }], year: 2026, who: "Arthur Freitas Ramos, David Barros Hulak, Ruy Jose Guerra Barretto de Queiroz", ai: { system: "Codex (GPT-5.5)", company: "OpenAI" }, checkedBy: "kernel", accessed: "2026-11-25", foundBy: "Formalization search, run 2026-11-25 P1P2 collection-5-4/package-21 (B603.5)" },
        { system: "lean", library: "math-xmum-gametheory", level: "complete", decl: "ExistsNashEq", match: "part", matchNote: "Existence of a mixed Nash equilibrium for every finite game (FinGame), proved via Scarf and Brouwer; the symmetric case is not stated.", links: [{ kind: "source", url: "https://github.com/math-xmum/Brouwer/blob/7ad618b835be4eec62dd38b8bb11c8764ae2da1d/Gametheory/Nash.lean#L488" }, { kind: "project", url: "https://github.com/math-xmum/Brouwer" }], year: 2026, who: "Yuwei Lyu, Kai Li", checkedBy: "author", accessed: "2026-11-25", foundBy: "Formalization search, run 2026-11-25 P1P2 collection-5-4/package-21 (B603.5)" },
        { system: "lean", library: "lean-game-theory-wirtz", level: "partial", decl: "Game.exists_mStrat_isMEquil", match: "part", matchNote: "Existence of a mixed equilibrium for finite games, with Brouwer's fixed point theorem assumed by sorry; the symmetric case is not stated.", links: [{ kind: "source", url: "https://github.com/wjrtz/lean_game_theory/blob/7fa092a239579246d9b73be3459d08c45a9567ae/game_theory.lean#L725" }, { kind: "project", url: "https://github.com/wjrtz/lean_game_theory" }], accessed: "2026-11-25", foundBy: "Formalization search, run 2026-11-25 P1P2 collection-5-4/package-21 (B603.5)" },
        { system: "lean", library: "lean-eval", level: "statement", decl: "LeanEval.GameTheory.nash_equilibrium_exists", match: "part", matchNote: "Benchmark statement (proof is sorry) of the existence of a mixed Nash equilibrium for finite n-player games; the symmetric case is not stated.", links: [{ kind: "statement", url: "https://lean-lang.org/eval/problems/nash_equilibrium_exists/" }, { kind: "source", url: "https://github.com/leanprover/lean-eval/blob/bcc142463a0530038f12e8f1c1e9cce78e129f0a/LeanEval/GameTheory/Nash.lean#L59" }, { kind: "project", url: "https://github.com/leanprover/lean-eval" }], accessed: "2026-11-25", foundBy: "Formalization search, run 2026-11-25 P1P2 collection-5-4/package-21 (B603.5)" },
      ],
      formula: String.raw`\sigma_i(s) \mapsto \frac{\sigma_i(s) + \max\big(0,\ u_i(s, \sigma_{-i}) - u_i(\sigma)\big)}{1 + \sum_{t} \max\big(0,\ u_i(t, \sigma_{-i}) - u_i(\sigma)\big)}`,
      text: "Every finite game in normal form has a Nash equilibrium in mixed strategies. Every symmetric finite game has a symmetric equilibrium.",
      short: "Every finite game in normal form has a Nash equilibrium in mixed strategies, and every symmetric finite game has a symmetric one.",
      concepts: ["nash-equilibrium", "mixed-strategy", "normal-form-game"],
      year: 1950, yearNote: "Nash's proof of 1950 uses Kakutani's theorem, that of 1951 Brouwer's.", people: ["john-forbes-nash-jr"] },
    { id: "lemke-howson-algorithm", name: "Lemke–Howson theorem", kind: "theorem", types: ["existence", "property"], importance: 2, statementComplexity: 3, subarea: "strategic", field: [91], msc: ["91A"], msc5: "91A05",
      proofs: [
        { id: "lemke-howson-algorithm/complementary-pivoting-along", name: "Complementary pivoting along a path", premises: [], methods: ["parity-argument"], idea: "Consider the vertex pairs of the two best-response polytopes that miss at most one fixed label. Non-degeneracy makes them, with the pivots between them, a graph of maximum degree 2 whose degree-1 vertices are the artificial equilibrium (0, 0) and the Nash equilibria. A path from (0, 0) ends at an equilibrium, and endpoints of paths come in pairs.", complexity: 3, fromDefinitions: true },
      ],
      formula: String.raw`\#\{\text{equilibria}\} \ \text{odd}`,
      text: "In a non-degenerate bimatrix game the Lemke–Howson algorithm follows a path of almost complementary vertices of two polytopes from the artificial equilibrium to a Nash equilibrium. This gives a constructive existence proof for two players and shows that the number of equilibria is odd.",
      concepts: ["nash-equilibrium", "mixed-strategy", "co:polyhedron"],
      year: 1964, people: ["carlton-e-lemke", "joseph-t-howson"] },
    { id: "nash-ppad-complete", name: "Computing a Nash equilibrium is PPAD-complete", kind: "theorem", types: ["property"], importance: 3, statementComplexity: 4, foundation: true, subarea: "strategic", field: [91, 68], msc: ["91A", "68Q"], msc5: "91A68",
      proofs: [
        { id: "nash-ppad-complete/simulating-arithmetic-circuits", name: "Simulating arithmetic circuits by games", premises: ["lemke-howson-algorithm", "cc:brouwer-ppad-complete"], methods: ["cc:reduction", "parity-argument"], idea: "Membership: the Lemke–Howson path (and Sperner-type paths for more players) is an instance of the end-of-line problem. Hardness: games with many players simulate arithmetic circuits whose fixed points encode the approximate Brouwer fixed points of the PPAD-complete three-dimensional Brouwer problem (Daskalakis, Goldberg and Papadimitriou); graphical-game reductions bring this down to two players (Chen and Deng).", originalPaper: [{"authors":"Constantinos Daskalakis, Paul W. Goldberg and Christos H. Papadimitriou", "title":"The complexity of computing a Nash equilibrium", "where":"Proceedings of the 38th Annual ACM Symposium on Theory of Computing (STOC 2006), ACM, 71–78", "year":2006,"url":"https://doi.org/10.1145/1132516.1132527", "accessed":"2026-11-29"},{"authors":"Xi Chen and Xiaotie Deng", "title":"Settling the Complexity of Two-Player Nash Equilibrium", "where":"47th Annual IEEE Symposium on Foundations of Computer Science (FOCS 2006), IEEE, 261–272", "year":2006,"url":"https://doi.org/10.1109/FOCS.2006.69", "accessed":"2026-11-29"}], complexity: 5, refs: [{ work: "DGP2009", access: "memory" }, { work: "CD2009", access: "memory" }] },
      ],
      formula: String.raw`\textsc{2-Nash} \in \mathrm{PPAD}\text{-complete}`,
      text: "Finding a Nash equilibrium of a finite game, even of a two-player game, is complete for the complexity class PPAD of problems whose solutions are guaranteed by a parity argument on directed paths. So a polynomial algorithm is unlikely.",
      short: "Finding a Nash equilibrium of a finite game, even of a two-player game, is PPAD-complete.",
      concepts: ["nash-equilibrium", "normal-form-game", "cc:class-ppad"],
      year: 2006, people: ["constantinos-daskalakis", "paul-w-goldberg", "christos-papadimitriou", "xi-chen", "xiaotie-deng"] },
    { id: "correlated-equilibrium-existence", name: "Existence of correlated equilibria", kind: "theorem", types: ["existence", "property"], importance: 2, statementComplexity: 2, subarea: "strategic", field: [91], msc: ["91A"], msc5: "91A10",
      proofs: [
        { id: "correlated-equilibrium-existence/auxiliary-zero-sum-game", name: "Auxiliary zero-sum game", year: 1989, people: ["sergiu-hart", "david-schmeidler"], yearNote: "Hart and Schmeidler (1989).", premises: ["minimax-theorem"], idea: "Hart and Schmeidler: in the zero-sum game where one player chooses a distribution $\\pi$ on profiles and the other a possible deviation, every mixed deviation strategy is answered by some $\\pi$ with non-positive gain (a product distribution built from a stationary distribution). By the minimax theorem one $\\pi$ works against all deviations.", complexity: 2 },
        { id: "correlated-equilibrium-existence/from-a-nash-equilibrium", name: "From a Nash equilibrium", premises: ["nash-existence"], idea: "The product distribution of a mixed Nash equilibrium satisfies all incentive constraints.", complexity: 2, year: 1974, people: ["robert-aumann"] },
      ],
      formula: String.raw`\pi \ge 0,\quad \textstyle\sum \pi = 1,\quad \text{incentive constraints}`,
      text: "Every finite game has a correlated equilibrium; the correlated equilibria form a polytope, defined by finitely many linear inequalities, that contains all Nash equilibria.",
      concepts: ["correlated-equilibrium", "nash-equilibrium"],
      year: 1974, yearNote: "Aumann (1974), from Nash equilibria; Hart and Schmeidler (1989), elementary proof.", people: ["robert-aumann"] },
    { id: "potential-games-pure-equilibria", name: "Potential games have pure equilibria", kind: "theorem", types: ["existence", "finiteness"], importance: 2, statementComplexity: 2, subarea: "strategic", field: [91], msc: ["91A"], msc5: "91A14",
      proofs: [
        { id: "potential-games-pure-equilibria/maximum-of-the-potential", name: "Maximum of the potential", premises: [], methods: ["co:extremal-principle"], idea: "A strategy profile that maximizes the potential, which exists because there are finitely many profiles, admits no improving deviation, since each would increase the potential. Each improving step increases the potential, so no profile repeats.", complexity: 1, fromDefinitions: true },
      ],
      formula: String.raw`s^* \in \operatorname{argmax} \Phi`,
      text: "Every finite potential game has a pure Nash equilibrium, and every sequence of improving unilateral deviations is finite and ends in one.",
      concepts: ["potential-game", "nash-equilibrium"],
      year: 1996, people: ["dov-monderer", "lloyd-shapley"] },
    { id: "rosenthal-congestion-games", name: "Rosenthal's theorem", kind: "theorem", types: ["existence", "property", "correspondence"], importance: 2, statementComplexity: 2, subarea: "strategic", field: [91], msc: ["91A"], msc5: "91A14",
      proofs: [
        { id: "rosenthal-congestion-games/rosenthal-s-potential", name: "Rosenthal's potential", premises: ["potential-games-pure-equilibria"], idea: "When player i switches from $s_{i}$ to $t_{i}$, only the resources in the symmetric difference change their counts, by $\\pm1$; the change of $\\Phi$ is $d_{r}(n_{r} + 1)$ for each new resource minus $d_{r}(n_{r})$ for each dropped one, exactly the change of i's cost.", complexity: 2 },
      ],
      formula: String.raw`\Phi(s) = \sum_r \sum_{k=1}^{n_r(s)} d_r(k)`,
      text: "Every congestion game is a potential game (with the negative of the potential shown, for costs), so it has a pure Nash equilibrium. Conversely every finite potential game is isomorphic to a congestion game (Monderer and Shapley).",
      concepts: ["congestion-game", "potential-game", "nash-equilibrium"],
      year: 1973, people: ["robert-w-rosenthal"] },
    { id: "price-of-anarchy-routing", name: "Roughgarden–Tardos theorem", kind: "theorem", types: ["estimate"], importance: 2, statementComplexity: 3, subarea: "strategic", field: [91], msc: ["91A"], msc5: "91A68",
      proofs: [
        { id: "price-of-anarchy-routing/variational-inequality", name: "Variational inequality for Wardrop equilibria", premises: ["opt:first-order-optimality-convex"], idea: "Equilibrium flows are the minimizers of Beckmann's convex potential, so they satisfy the variational inequality $\\Sigma \\ell_{e}(f_{e})(f_{e} - g_{e}) \\le 0$ for every feasible flow g. For each affine edge, $\\ell(f)g \\le \\ell(g)g + f$ $\\ell(f)/4$, which with the inequality gives $C(f) \\le C(g) + C(f)/4$.", complexity: 3 },
      ],
      formula: String.raw`C(f^{\mathrm{eq}}) \le \tfrac43\, C(f^{\mathrm{opt}})`,
      text: "In nonatomic selfish routing with affine latency functions the total latency of a Wardrop equilibrium is at most 4/3 times the minimum; Pigou's two-link example shows that 4/3 is attained. Braess's paradox is an instance.",
      concepts: ["price-of-anarchy", "congestion-game", "nash-equilibrium"],
      year: 2002, people: ["tim-roughgarden", "eva-tardos"] },
    { id: "aumann-agreement", name: "Aumann's agreement theorem", kind: "theorem", types: ["property"], importance: 3, statementComplexity: 3, subarea: "strategic", field: [91], msc: ["91A"], msc5: "91A26",
      proofs: [
        { id: "aumann-agreement/averaging-over-a-cell", name: "Averaging over a cell of the meet", premises: [], idea: "The cell M of the meet containing $\\omega$ is a union of cells of each agent's partition, and on each of agent 1's cells in M the posterior is $q_{1}$. Hence $P(E | M) = q_{1}$, the average over these cells; likewise $P(E | M) = q_{2}$.", originalPaper: [{"authors":"Robert J. Aumann", "title":"Agreeing to Disagree", "journal":"The Annals of Statistics", "volume":"4", "pages":"1236–1239", "year":1976,"url":"https://doi.org/10.1214/aos/1176343654", "accessed":"2026-11-29"}], complexity: 2, fromDefinitions: true },
      ],
      formula: String.raw`P(E \mid \mathcal P_1(\omega)) = q_1,\ P(E \mid \mathcal P_2(\omega)) = q_2 \ \text{common knowledge} \;\Rightarrow\; q_1 = q_2`,
      text: "If two agents have the same prior and their posterior probabilities of an event are common knowledge, then these posteriors are equal: they cannot agree to disagree.",
      short: "If two agents with the same prior have posterior probabilities of an event that are common knowledge, then these posteriors are equal.",
      concepts: ["common-knowledge", "pr:probability-space", "pr:conditional-probability"],
      year: 1976, people: ["robert-aumann"], tags: { wiki: true, "thousand-plus": true } },

    // ------------------------------------------------------------ 91A18, 91A46 Extensive-form and combinatorial games
    { id: "kuhn-backward-induction", name: "Kuhn's theorem on backward induction", kind: "theorem", types: ["existence"], importance: 2, statementComplexity: 2, subarea: "extensive", field: [91], msc: ["91A"], msc5: "91A18",
      proofs: [
        { id: "kuhn-backward-induction/induction-on-the-height", name: "Induction on the height of the tree", premises: [], idea: "Induction on the height of the game tree: in each subgame whose root has children with already determined equilibrium payoffs, let the player at the root choose a child with the best payoff for her. The resulting profile induces an equilibrium in every subgame.", complexity: 1, fromDefinitions: true },
      ],
      formula: String.raw`\sigma(v) \in \operatorname{argmax}_{w \text{ child of } v} u_{P(v)}(w)`,
      text: "Every finite game in extensive form with perfect information has a subgame-perfect equilibrium in pure strategies, obtained by backward induction.",
      concepts: ["extensive-form-game", "subgame-perfect-equilibrium"],
      year: 1953, people: ["harold-w-kuhn"] },
    { id: "zermelo-theorem", name: "Zermelo's theorem", kind: "theorem", types: ["existence"], importance: 3, statementComplexity: 1, subarea: "extensive", field: [91], msc: ["91A"], msc5: "91A18",
      proofs: [
        { id: "zermelo-theorem/backward-induction", name: "Backward induction", year: "19XX", yearNote: "Later standard proof by backward induction (von Neumann and Morgenstern 1944, Kuhn 1953); Zermelo's 1913 argument, completed by Kőnig (1927) and Kalmár (1928), did not use backward induction.", premises: ["kuhn-backward-induction"], methods: ["gm:backward-induction"], idea: "Apply backward induction to the game tree; the payoff of the resulting pure equilibrium at the root decides which of the three cases holds, and the equilibrium strategies force it.", complexity: 1 },
      ],
      formula: String.raw`\text{White wins} \ \vee\ \text{Black wins} \ \vee\ \text{draw}`,
      text: "In a finite two-player game of perfect information without chance whose outcomes are win, loss or draw, such as chess, exactly one of the following holds: the first player can force a win, the second player can force a win, or both can force at least a draw.",
      short: "In a finite two-player game of perfect information without chance ending in win, loss or draw, a player can force a win or both can force a draw.",
      concepts: ["extensive-form-game"],
      year: 1912, yearNote: "Zermelo spoke on chess at the Fifth International Congress of Mathematicians in Cambridge (1912); his paper 'Über eine Anwendung der Mengenlehre auf die Theorie des Schachspiels' appeared in its proceedings, vol. 2, 501–504, in 1913. Kőnig (1927) and Kalmár (1928) completed the proof.", people: ["ernst-zermelo"] },
    { id: "bouton-nim", name: "Bouton's theorem", kind: "theorem", types: ["characterization"], importance: 2, statementComplexity: 1, subarea: "extensive", field: [91], msc: ["91A"], msc5: "91A46",
      proofs: [
        { id: "bouton-nim/nim-sum", name: "Nim sum", premises: [], methods: ["co:invariant-method"], idea: "From a position with nim sum zero every move changes one heap and so makes the nim sum non-zero. From a position with non-zero nim sum s, a heap whose size has a 1 at the leading binary digit of s can be reduced to $n_{i} \\oplus s$, which makes the nim sum zero. The final position has nim sum zero.", complexity: 1, fromDefinitions: true },
      ],
      formula: String.raw`n_1 \oplus n_2 \oplus \dots \oplus n_k = 0`,
      text: "A position of Nim is lost for the player to move exactly when the binary digit sum without carries (the nim sum) of the heap sizes is zero.",
      concepts: ["nim"],
      year: 1901, people: ["charles-l-bouton"] },
    { id: "sprague-grundy-theorem", name: "Sprague–Grundy theorem", kind: "theorem", types: ["classification", "formula"], importance: 3, statementComplexity: 2, subarea: "extensive", field: [91], msc: ["91A"], msc5: "91A46",
      proofs: [
        { id: "sprague-grundy-theorem/induction-on-positions", name: "Induction on positions", originalPaper: [{"authors":"R. Sprague", "title":"Über mathematische Kampfspiele", "journal":"Tohoku Mathematical Journal", "volume":"41", "pages":"438–444", "year":1936,"url":"https://www.jstage.jst.go.jp/article/tmj1911/41/0/41_0_438/_article", "accessed":"2026-11-29"},{"authors":"P. M. Grundy", "title":"Mathematics and games", "journal":"Eureka", "volume":"2", "pages":"6–8", "year":1939,"url":"https://web.archive.org/web/20070927192024/http://www.archim.org.uk/eureka/27/games.html", "accessed":"2026-11-29"}], premises: ["bouton-nim"], methods: ["lo:structural-induction"], idea: "By induction on positions, $G + *g(G)$ is a loss for the player to move: moves to options with a different Grundy value are answered by moving the heap, and the mex property excludes the rest. The sum formula reduces to Bouton's computation for Nim.", complexity: 2 },
      ],
      formal: [
        { system: "lean", library: "combinatorial-games", level: "complete", links: [{ kind: "source", url: "https://github.com/vihdzp/combinatorial-games/blob/master/CombinatorialGames/Game/Impartial/Grundy.lean" }], year: 2020, who: "Fox Thomson, Julia Markus Himmel, Violeta Hernández Palacios", source: { work: "Mathlib", url: "https://leanprover-community.github.io/1000.html#Q1687147", loc: "docs/1000.yaml" }, accessed: "2026-11-15" },
      ],
      formula: String.raw`G \equiv *g(G),\quad g(G + H) = g(G) \oplus g(H)`,
      text: "Every position of an impartial game is equivalent to a single Nim heap whose size is its Grundy value, and the Grundy value of a sum of games is the nim sum of their Grundy values. So the player to move loses exactly when the Grundy value is zero.",
      yearNote: "Sprague (1936) and Grundy (1939) found the theory independently; neither stated the theorem in its modern form, which follows directly from their results.",
      short: "Every impartial game position is equivalent to a Nim heap of its Grundy value, and the Grundy value of a sum is the nim sum of the Grundy values.",
      concepts: ["grundy-value", "impartial-game", "nim"],
      year: 1936, people: ["roland-sprague", "patrick-michael-grundy"], tags: { wiki: true, "thousand-plus": true } },

    // ------------------------------------------------------------ 91A15, 91A20, 91A22 Stochastic, repeated and evolutionary games
    { id: "one-shot-deviation-principle", name: "One-shot deviation principle", kind: "theorem", types: ["characterization"], importance: 1, statementComplexity: 3, subarea: "dynamic", field: [91], msc: ["91A"], msc5: "91A20",
      proofs: [
        { id: "one-shot-deviation-principle/truncating-a-profitable", name: "Truncating a profitable deviation", premises: [], idea: "If a profitable deviation exists, discounting makes payoffs after a late period negligible, so some deviation that differs at finitely many histories is also profitable. Its last deviation is then a profitable one-shot deviation in the corresponding subgame, or removing it keeps a profitable deviation; induction on the number of deviations gives the claim.", originalPaper: [{ authors: "David Blackwell", title: "Discounting Dynamic Programming", journal: "Annals of Mathematical Statistics", volume: "36", pages: "226–235", year: 1965, url: "https://doi.org/10.1214/aoms/1177700285", accessed: "2026-11-22" }], complexity: 2, fromDefinitions: true },
      ],
      formula: String.raw`\sigma \ \text{SPE} \iff \text{no profitable one-shot deviation}`,
      text: "In a repeated game with discounting (more generally, a multistage game that is continuous at infinity), a strategy profile is a subgame-perfect equilibrium exactly when no player can gain by deviating at a single history and conforming afterwards.",
      concepts: ["repeated-game", "subgame-perfect-equilibrium"],
      year: 1965, yearNote: "The principle is also treated as folklore.", people: ["david-blackwell"] },
    { id: "folk-theorem", name: "Folk theorem for discounted repeated games", kind: "theorem", types: ["existence"], importance: 3, statementComplexity: 3, subarea: "dynamic", field: [91], msc: ["91A"], msc5: "91A20",
      proofs: [
        { id: "folk-theorem/punishment-and-reward-phases", name: "Punishment and reward phases", premises: ["one-shot-deviation-principle"], idea: "Play a cycle of action profiles that averages to v. After a deviation, minmax the deviator for a fixed number of periods, then reward the others slightly; full dimension allows rewards that do not reward the deviator. With $\\delta$ close to 1, the one-shot deviation principle checks that no single deviation pays in any phase.", originalPaper: [{"authors":"Drew Fudenberg and Eric Maskin", "title":"The Folk Theorem in Repeated Games with Discounting or with Incomplete Information", "journal":"Econometrica", "volume":"54", "pages":"533–554", "year":1986,"url":"https://doi.org/10.2307/1911307", "accessed":"2026-11-29"}], complexity: 3 },
      ],
      formula: String.raw`v \in \operatorname{conv} u(S),\quad v_i > \underline v_i \;\Rightarrow\; v \ \text{SPE payoff}\ (\delta \to 1)`,
      text: "For a finite stage game in which the set of feasible payoffs has full dimension, every feasible payoff vector that gives each player more than her minmax value is the payoff of a subgame-perfect equilibrium of the repeated game when the discount factor is close enough to 1.",
      short: "If a finite stage game has full-dimensional payoffs, every feasible payoff above all minmax values is subgame-perfect for discount factors near 1.",
      concepts: ["repeated-game", "subgame-perfect-equilibrium", "normal-form-game", "geo:convex-hull"],
      year: 1986, tags: { wiki: true, "thousand-plus": true }, yearNote: "Aumann and Shapley, and Rubinstein, proved versions without discounting in the 1970s.", people: ["drew-fudenberg", "eric-maskin"] },
    { id: "stochastic-games-uniform-equilibrium", name: "Existence of uniform equilibria in stochastic games", kind: "conjecture", types: ["existence"], importance: 2, statementComplexity: 4, expectedProofComplexity: 5, subarea: "dynamic", field: [91], msc: ["91A"], msc5: "91A15",
      proofs: [],
      formula: String.raw`\text{uniform equilibrium payoff}`,
      text: "Open problem: does every stochastic game with finitely many players, states and actions have a uniform equilibrium payoff, one that is approximately an equilibrium payoff of all sufficiently long games? Known for zero-sum games (Mertens and Neyman 1981) and for two players (Vieille 2000); open for three or more players.",
      concepts: ["stochastic-game", "nash-equilibrium"],
      year: 1981, people: ["jean-francois-mertens", "abraham-neyman"] },
    { id: "ess-is-nash", name: "Evolutionarily stable strategies are equilibria", kind: "theorem", types: ["property"], importance: 1, statementComplexity: 3, subarea: "dynamic", field: [91], msc: ["91A"], msc5: "91A22",
      proofs: [
        { id: "ess-is-nash/invasion-by-a-small-group", name: "Invasion by a small group", premises: [], idea: "Expand the inequality in $\\varepsilon$: the term of order 0 is the equilibrium condition x<sup>T</sup>Ax ≥ y<sup>T</sup>Ax, and when it holds with equality the term of order 1 is the stability condition x<sup>T</sup>Ay > y<sup>T</sup>Ay.", complexity: 2, fromDefinitions: true },
      ],
      formula: String.raw`x^{\mathsf T} A \big( (1 - \varepsilon) x + \varepsilon y \big) > y^{\mathsf T} A \big( (1 - \varepsilon) x + \varepsilon y \big)`,
      text: "A strategy x of a symmetric game with matrix A is evolutionarily stable exactly when for every y ≠ x the inequality shown holds for all small ε > 0; in particular (x, x) is a symmetric Nash equilibrium, and a strict symmetric equilibrium is evolutionarily stable.",
      concepts: ["evolutionarily-stable-strategy", "nash-equilibrium"],
      year: 1973, people: ["john-maynard-smith", "george-r-price"] },
    { id: "ess-asymptotically-stable", name: "Evolutionarily stable strategies are asymptotically stable", kind: "theorem", types: ["property"], importance: 2, statementComplexity: 3, subarea: "dynamic", field: [91], msc: ["91A"], msc5: "91A22",
      proofs: [
        { id: "ess-asymptotically-stable/relative-entropy-as-lyapunov", name: "Relative entropy as Lyapunov function", year: 1979, people: ["josef-hofbauer", "peter-schuster", "karl-sigmund"], yearNote: "Proof with the relative entropy as Lyapunov function by Hofbauer, Schuster and Sigmund (1979); the first proof was given by Taylor and Jonker in 1978.", premises: ["ess-is-nash", "ds:lyapunov-stability-theorem"], methods: ["ds:lyapunov-function-method"], idea: "Near x the stability condition gives x<sup>T</sup>Ay > y<sup>T</sup>Ay for $y \\ne x$. Along the replicator dynamics the relative entropy V decreases at rate y<sup>T</sup>Ay − x<sup>T</sup>Ay < 0, so V is a strict Lyapunov function and Lyapunov's theorem applies.", complexity: 3 },
      ],
      formula: String.raw`V(y) = \sum_i x_i \log \frac{x_i}{y_i}`,
      text: "Every evolutionarily stable strategy is an asymptotically stable rest point of the replicator dynamics. The converse fails.",
      concepts: ["evolutionarily-stable-strategy", "replicator-dynamics"],
      year: 1978, yearNote: "Also named in connection with this result: Hofbauer, Schuster and Sigmund (1979).", people: ["peter-d-taylor", "leo-jonker"] },

    // ------------------------------------------------------------ 91A12 Cooperative games
    { id: "shapley-value-uniqueness", name: "Shapley's theorem", kind: "theorem", types: ["uniqueness", "existence", "formula"], importance: 3, statementComplexity: 2, subarea: "cooperative", field: [91], msc: ["91A"], msc5: "91A12",
      proofs: [
        { id: "shapley-value-uniqueness/unanimity-games", name: "Unanimity games", premises: ["co:poset-moebius-inversion"], idea: "By Möbius inversion on the Boolean lattice every game is a combination of unanimity games $u_{T}$ (worth 1 exactly for coalitions containing T) with Harsanyi dividends $d_{T}$. The axioms force the value of $d_{T}u_{T}$ to split $d_{T}$ equally among the members of T, and additivity determines the rest. The marginal-contribution formula satisfies the axioms.", originalPaper: [{"authors":"L. S. Shapley", "title":"A Value for n-Person Games", "journal":"Annals of Mathematics Studies", "volume":"28", "pages":"307–317", "year":1953,"url":"https://doi.org/10.1515/9781400881970-018", "accessed":"2026-11-29"}], complexity: 2 },
      ],
      formula: String.raw`v = \sum_{\emptyset \ne T \subseteq N} d_T\, u_T,\quad \phi_i(v) = \sum_{T \ni i} \frac{d_T}{|T|}`,
      text: "The Shapley value is the only map from cooperative games on N to payoff vectors that is efficient, symmetric, additive and gives zero to null players.",
      short: "The Shapley value is the only map from cooperative games on N to payoff vectors that is efficient, symmetric, additive and gives null players zero.",
      concepts: ["shapley-value", "cooperative-game"],
      year: 1953, yearNote: "Harsanyi (1963) gave the proof with dividends.", people: ["lloyd-shapley"] },
    { id: "bondareva-shapley", name: "Bondareva–Shapley theorem", kind: "theorem", types: ["characterization"], importance: 2, statementComplexity: 3, subarea: "cooperative", field: [91], msc: ["91A"], msc5: "91A12",
      proofs: [
        { id: "bondareva-shapley/the-core-as-a-linear-program", name: "The core as a linear program", premises: ["opt:strong-duality-lp"], idea: "The core is non-empty exactly when the linear program $\\min \\Sigma x_{i}$ subject to $\\Sigma_{i{\\in}S} x_{i} \\ge v(S)$ has value at most $v(N)$. Its dual maximizes $\\Sigma \\lambda_{S}v(S)$ over balanced weights $\\lambda \\ge 0$, and by the duality theorem both optima agree.", complexity: 3 },
      ],
      formula: String.raw`\operatorname{Core}(v) \ne \emptyset \iff v \ \text{balanced}`,
      text: "A cooperative game with transferable utility has a non-empty core exactly when it is balanced. Market games and convex games are balanced.",
      concepts: ["core-of-game", "balanced-game", "cooperative-game"],
      year: 1963, people: ["olga-bondareva", "lloyd-shapley"], tags: { wiki: true, "thousand-plus": true } },
    // ------------------------------------------------------------ added 6 November 2026 (Todo B119)
    { id: "sion-minimax-theorem", name: "Sion's minimax theorem", kind: "theorem", types: ["formula"], importance: 3, statementComplexity: 4, subarea: "strategic", field: [91, 49], msc: ["91A", "49J"], msc5: "91A05",
      proofs: [
        { id: "sion-minimax-theorem/kkm-lemma", name: "Via the KKM lemma", premises: ["top:brouwer-fixed-point-theorem"], year: 1958, people: ["maurice-sion"],
          idea: "If $\\max_{y} \\min_{x} f < c < \\min_{x} \\max_{y} f$, the sets {x : $f(x, y) \\le c$} would cover X without a common point; quasi-convexity and quasi-concavity turn this into a closed covering of a simplex that violates the Knaster–Kuratowski–Mazurkiewicz lemma, a consequence of Brouwer's fixed-point theorem.", originalPaper: [{ authors: "Maurice Sion", title: "On general minimax theorems", journal: "Pacific Journal of Mathematics", volume: "8", pages: "171–176", year: 1958, url: "https://doi.org/10.2140/pjm.1958.8.171", accessed: "2026-11-22" }], complexity: 3 },
      ],
      formula: String.raw`\min_{x \in X} \sup_{y \in Y} f(x, y) = \sup_{y \in Y} \min_{x \in X} f(x, y)`,
      text: "Let X be a compact convex and Y a convex subset of topological vector spaces, and let f: X × Y → ℝ be lower semicontinuous and quasi-convex in x and upper semicontinuous and quasi-concave in y. Then min and sup can be interchanged. Von Neumann's minimax theorem is the bilinear case on simplices.",
      short: "For X compact convex, Y convex and f lower semicontinuous quasi-convex in x, upper semicontinuous quasi-concave in y: min<sub>x</sub> sup<sub>y</sub> f = sup<sub>y</sub> min<sub>x</sub> f.",
      concepts: ["geo:convex-set", "top:compact-space", "cv:lower-semicontinuous-functional"],
      year: 1958, people: ["maurice-sion"], tags: { wiki: true, "thousand-plus": true } },
    { id: "debreu-glicksberg-fan", name: "Debreu–Glicksberg–Fan theorem", kind: "theorem", types: ["existence"], importance: 2, statementComplexity: 3, subarea: "strategic", field: [91], msc: ["91A"], msc5: "91A10",
      proofs: [
        { id: "debreu-glicksberg-fan/best-response-correspondence", name: "Best-response correspondence", premises: ["top:kakutani-fixed-point-theorem"], methods: ["top:fixed-point-method"], year: 1952,
          idea: "Quasi-concavity in the own strategy makes every best-response set convex, continuity of the payoffs and compactness make it non-empty and the graph closed; Kakutani's fixed-point theorem (Glicksberg's version for locally convex spaces) gives a fixed point of the best-response correspondence, which is a pure equilibrium.", complexity: 3 },
      ],
      text: "A game in normal form whose strategy sets are non-empty compact convex subsets of Euclidean spaces, with continuous payoffs that are quasi-concave in each player's own strategy, has a Nash equilibrium in pure strategies. Glicksberg's corollary: every game with compact strategy spaces and continuous payoffs has a mixed equilibrium.",
      concepts: ["nash-equilibrium", "normal-form-game", "best-response", "geo:convex-set"],
      year: 1952, people: ["gerard-debreu", "irving-glicksberg", "ky-fan"] },
    { id: "selten-perfect-equilibrium-existence", name: "Existence of trembling-hand perfect equilibria", kind: "theorem", types: ["existence"], importance: 2, statementComplexity: 3, subarea: "strategic", field: [91], msc: ["91A"], msc5: "91A10",
      proofs: [
        { id: "selten-perfect-equilibrium-existence/perturbed-games", name: "Equilibria of perturbed games", premises: ["nash-existence", "ana:bolzano-weierstrass"], methods: ["top:compactness-argument"], year: 1975, people: ["reinhard-selten"],
          idea: "Force every pure strategy to be played with probability at least $\\varepsilon$; the perturbed game has a Nash equilibrium by Nash's theorem. As $\\varepsilon \\to 0$ a subsequence of these equilibria converges by Bolzano–Weierstrass, and its limit is a perfect equilibrium.", complexity: 2 },
      ],
      text: "Every finite game in normal form has a trembling-hand perfect equilibrium; in particular it has a Nash equilibrium in which no player uses a weakly dominated strategy.",
      concepts: ["trembling-hand-perfect-equilibrium", "normal-form-game"],
      year: 1975, people: ["reinhard-selten"] },
    { id: "bayesian-equilibrium-existence", name: "Existence of Bayesian Nash equilibria", kind: "theorem", types: ["existence"], importance: 2, statementComplexity: 3, subarea: "strategic", field: [91], msc: ["91A"], msc5: "91A27",
      proofs: [
        { id: "bayesian-equilibrium-existence/agent-normal-form", name: "Agent normal form", premises: ["nash-existence"], year: 1967, people: ["john-harsanyi"],
          idea: "Treat every pair (player, type) as a separate player whose payoff is the conditional expected payoff; this is a finite game in normal form, and its Nash equilibria, which exist by Nash's theorem, are exactly the Bayesian Nash equilibria.", complexity: 2 },
      ],
      text: "Every finite Bayesian game (finitely many players, types and actions) has a Bayesian Nash equilibrium in mixed strategies.",
      concepts: ["bayesian-nash-equilibrium", "bayesian-game"],
      year: 1967, people: ["john-harsanyi"] },
    { id: "wilson-oddness-theorem", name: "Wilson's oddness theorem", kind: "theorem", types: ["finiteness", "property"], importance: 2, statementComplexity: 3, subarea: "strategic", field: [91], msc: ["91A"], msc5: "91A10",
      proofs: [
        { id: "wilson-oddness-theorem/homotopy-and-sard", name: "Homotopy and Sard's theorem", premises: ["top:sard-theorem"], methods: ["top:general-position", "parity-argument"], year: 1971, yearNote: "Harsanyi (1973) gave the form for almost all games.", people: ["robert-b-wilson"],
          idea: "Deform the game linearly into a game with a unique equilibrium. For generic payoffs, by Sard's theorem, the set of pairs (deformation parameter, equilibrium) is a one-dimensional manifold; its arcs pair up the equilibria of the given game except one, which is joined to the equilibrium of the simple game.", complexity: 4 },
      ],
      text: "For almost every assignment of payoffs to the strategy profiles of a finite game (all except a closed set of measure zero), the number of Nash equilibria is finite and odd.",
      concepts: ["nash-equilibrium", "normal-form-game"],
      year: 1971, people: ["robert-b-wilson"] },
    { id: "robinson-fictitious-play", name: "Robinson's theorem on fictitious play", kind: "theorem", types: ["asymptotics"], importance: 2, statementComplexity: 2, subarea: "strategic", field: [91], msc: ["91A"], msc5: "91A26",
      proofs: [
        { id: "robinson-fictitious-play/induction-on-the-matrix-size", name: "Induction on the size of the matrix", premises: [], methods: ["lo:mathematical-induction"], fromDefinitions: true, year: 1951, people: ["julia-robinson"],
          idea: "Compare the accumulated payoff vectors of both players; by induction on the number of rows and columns, the gap between the best accumulated payoff of the row player and that of the column player grows sublinearly in the number of rounds.", complexity: 3 },
      ],
      text: "In a two-person zero-sum game with finitely many strategies, if both players repeatedly play a best response to the empirical distribution of the opponent's past play (fictitious play, Brown 1951), the empirical distributions converge to the set of optimal strategies and the average payoff to the value.",
      concepts: ["zero-sum-game", "value-of-game", "best-response", "mixed-strategy"],
      year: 1951, people: ["julia-robinson"] },
    { id: "kuhn-behavioral-strategies", name: "Kuhn's theorem on behavioural strategies", kind: "theorem", types: ["existence"], importance: 2, statementComplexity: 3, subarea: "extensive", field: [91], msc: ["91A"], msc5: "91A18",
      proofs: [
        { id: "kuhn-behavioral-strategies/conditional-probabilities", name: "Conditional probabilities", premises: [], fromDefinitions: true, year: 1953, people: ["harold-w-kuhn"],
          idea: "Given a mixed strategy, let the behavioural strategy choose at each information set the conditional probability of each action given that the set is reached; perfect recall makes these conditional probabilities well defined and reproduces the probability of every path.", complexity: 2 },
      ],
      text: "In a finite extensive game with perfect recall, every mixed strategy of a player has an outcome-equivalent behavioural strategy, and conversely. Without perfect recall the statement fails.",
      concepts: ["behavioral-strategy", "perfect-recall", "mixed-strategy", "extensive-form-game"],
      year: 1953, people: ["harold-w-kuhn"], tags: { wiki: true, "thousand-plus": true } },
    { id: "hex-no-draw", name: "Hex has no draws", kind: "theorem", types: ["existence", "uniqueness"], importance: 2, statementComplexity: 1, subarea: "extensive", field: [91, 54], msc: ["91A", "54H"], msc5: "91A46",
      proofs: [
        { id: "hex-no-draw/boundary-walk", name: "Walk along the boundary of the coloured region", premises: [], fromDefinitions: true, year: 1979, people: ["david-gale"],
          idea: "On a completely filled board, follow the edges between cells of different colours starting at a corner; this path cannot end inside the board and ends at another corner, and the cells on one of its sides form a winning chain for one of the players.", complexity: 2 },
      ],
      text: "When every cell of a Hex board is coloured, exactly one of the two players has a winning chain. Gale showed that this statement is equivalent to Brouwer's fixed-point theorem in dimension 2.",
      concepts: ["hex"],
      year: 1979, yearNote: "Nash and Hein knew the fact in the 1940s without publishing a proof.", people: ["david-gale"] },
    { id: "hex-first-player-wins", name: "The first player wins Hex", kind: "theorem", types: ["existence"], importance: 2, statementComplexity: 1, subarea: "extensive", field: [91], msc: ["91A"], msc5: "91A46",
      proofs: [
        { id: "hex-first-player-wins/strategy-stealing", name: "Strategy stealing", premises: ["hex-no-draw", "zermelo-theorem"], methods: ["gm:strategy-stealing"], year: 1949, people: ["john-forbes-nash-jr"],
          idea: "By Zermelo's theorem and the absence of draws one player has a winning strategy. If it were the second player, the first could make an arbitrary move and then follow that strategy, since an extra cell never hurts; so the first player wins.", complexity: 1 },
      ],
      text: "On every n × n Hex board the first player has a winning strategy. The proof is not constructive; explicit winning strategies are known only for small boards.",
      concepts: ["hex"],
      year: 1949, people: ["john-forbes-nash-jr"] },
    { id: "shapley-stochastic-games", name: "Shapley's theorem on stochastic games", kind: "theorem", types: ["existence", "formula"], importance: 2, statementComplexity: 3, subarea: "dynamic", field: [91], msc: ["91A"], msc5: "91A15",
      proofs: [
        { id: "shapley-stochastic-games/shapley-operator", name: "Shapley operator", premises: ["minimax-theorem", "top:banach-fixed-point"], methods: ["opt:dynamic-programming"], year: 1953, people: ["lloyd-shapley"],
          idea: "The operator that maps a value vector v to the values of the one-stage matrix games with payoffs $r(s, a, b) + \\beta$ $\\Sigma p(s' | s, a, b)$ $v(s')$, which exist by the minimax theorem, is a contraction with factor $\\beta$; its fixed point is the value, and optimal strategies of the one-stage games are stationary optimal strategies.", complexity: 3 },
      ],
      formula: String.raw`v(s) = \operatorname{val}\Big[ r(s, a, b) + \beta \textstyle\sum_{s'} p(s' \mid s, a, b)\, v(s') \Big]_{a, b}`,
      text: "Every two-person zero-sum stochastic game with finitely many states and actions and discount factor β < 1 has a value, and both players have stationary optimal strategies.",
      concepts: ["stochastic-game", "zero-sum-game", "value-of-game"],
      year: 1953, people: ["lloyd-shapley"] },
    { id: "mertens-neyman-theorem", name: "Mertens–Neyman theorem", kind: "theorem", types: ["existence"], importance: 2, statementComplexity: 4, subarea: "dynamic", field: [91], msc: ["91A"], msc5: "91A15",
      proofs: [
        { id: "mertens-neyman-theorem/bewley-kohlberg-expansion", name: "Puiseux expansion of the discounted values", premises: ["shapley-stochastic-games", "mt:tarski-seidenberg"], year: 1981, people: ["jean-francois-mertens", "abraham-neyman"],
          idea: "The discounted values $v_{\\beta}$ are semi-algebraic in $\\beta$ by Shapley's equation and the Tarski–Seidenberg theorem, hence have a Puiseux expansion (Bewley and Kohlberg 1976) and bounded variation; a strategy that updates the discount factor according to the payoffs received so far then guarantees the limit value in all long games.", complexity: 5 },
      ],
      text: "Every two-person zero-sum stochastic game with finitely many states and actions has a uniform value: the limit of the discounted values as β → 1 can be guaranteed by both players, up to ε, in all sufficiently long finite games and in the undiscounted infinite game.",
      concepts: ["stochastic-game", "zero-sum-game", "value-of-game"],
      year: 1981, people: ["jean-francois-mertens", "abraham-neyman"] },
    { id: "blackwell-approachability", name: "Blackwell's approachability theorem", kind: "theorem", types: ["characterization"], importance: 2, statementComplexity: 3, subarea: "dynamic", field: [91], msc: ["91A"], msc5: "91A20",
      proofs: [
        { id: "blackwell-approachability/projection-strategy", name: "Projection strategy", premises: ["minimax-theorem"], year: 1956, people: ["david-blackwell"],
          idea: "If the average payoff lies outside C, project it onto C and play an optimal strategy of the scalar zero-sum game in the direction of the projection, which exists by the minimax theorem; the squared distance to C then decreases in expectation like $1/n$.", complexity: 3 },
      ],
      text: "In a repeated two-person game with vector payoffs in ℝ<sup>d</sup>, a closed convex set C can be approached by player 1 (the average payoff converges to C almost surely against every strategy of player 2) if and only if for every mixed action of player 2 there is a mixed action of player 1 whose expected payoff lies in C.",
      concepts: ["repeated-game", "zero-sum-game", "mixed-strategy", "geo:convex-set"],
      year: 1956, people: ["david-blackwell"] },
    { id: "nucleolus-existence-uniqueness", name: "Existence and uniqueness of the nucleolus", kind: "theorem", types: ["existence", "uniqueness"], importance: 2, statementComplexity: 3, subarea: "cooperative", field: [91], msc: ["91A"], msc5: "91A12",
      proofs: [
        { id: "nucleolus-existence-uniqueness/lexicographic-minimization", name: "Lexicographic minimization", premises: ["ana:extreme-value-theorem"], year: 1969, people: ["david-schmeidler"],
          idea: "Minimize successively the largest, second largest, … excess over the compact set of imputations; each step minimizes a continuous function over a non-empty compact set, which is possible by the extreme value theorem. Two minimizers x, y would make $(x + y)/2$ strictly better by convexity, so the result is unique.", complexity: 2 },
      ],
      text: "Every cooperative game with transferable utility whose set of imputations is non-empty has exactly one nucleolus; it is a single point of the core when the core is non-empty.",
      concepts: ["nucleolus", "cooperative-game", "core-of-game"],
      year: 1969, people: ["david-schmeidler"] },
    // ------------------------------------------------------------ B119 (Wikipedia list of theorems), 9 November 2026
    { id: "parthasarathy-theorem", name: "Parthasarathy's theorem", kind: "theorem", types: ["formula", "existence"], importance: 1, statementComplexity: 4, subarea: "strategic", field: [91], msc: ["91A"], msc5: "91A05",
      proofs: [
        { id: "parthasarathy-theorem/via-sion", name: "Via Sion's minimax theorem", premises: ["sion-minimax-theorem"], idea: "Player 2's strategies, absolutely continuous distributions, form a convex set, player 1's probability measures on [0, 1] a weak-* compact convex set. Because the discontinuities of K lie on finitely many curves, which have measure zero for player 2's absolutely continuous laws, the expected payoff is continuous in player 1's measure for each fixed strategy of player 2, and the payoff is bilinear; Sion's minimax theorem gives a value.", complexity: 3 },
      ],
      formula: String.raw`\sup_{\mu} \inf_{\nu \ll \lambda} \iint K\, d\mu\, d\nu = \inf_{\nu \ll \lambda} \sup_{\mu} \iint K\, d\mu\, d\nu`,
      text: "Consider a two-person zero-sum game on the unit square with a bounded payoff K(x, y) that is continuous except possibly on finitely many curves. If player 2 is restricted to mixed strategies that are absolutely continuous with respect to Lebesgue measure, the game has a value, as shown (sup and inf need not be attained). It extends von Neumann's minimax theorem to games where some discontinuity is allowed.",
      concepts: ["zero-sum-game", "value-of-game", "mixed-strategy"],
      year: 1970, people: ["thiruvenkatachari-parthasarathy"], tags: { wiki: true, "thousand-plus": true } },
    { id: "morton-theorem", name: "Morton's theorem", kind: "theorem", types: ["existence"], importance: 1, statementComplexity: 1, subarea: "strategic", field: [91], msc: ["91A"], msc5: "91A05",
      proofs: [
        { id: "morton-theorem/three-player-pot", name: "Computation in a three-player pot", premises: [], fromDefinitions: true, idea: "In a pot with three players, compute the expected value of player A as a function of the decision of opponent B to call or fold against A and a third player C. With suitable pot sizes and hand probabilities, A gains more when B folds correctly than when B calls incorrectly, because the money of B's incorrect call goes in part to C, who wins the pot when C's draw hits, while B's outs take equity away from A: an opponent's mistake can cost A.", complexity: 1 },
      ],
      formula: String.raw`E_A(\text{B folds correctly}) > E_A(\text{B calls incorrectly})`,
      text: "In multi-way pots of poker, a player's expectation may be greater when an opponent makes a correct decision than when he makes a mistake. It limits Sklansky's fundamental theorem of poker, which says that every mistake of an opponent is a gain, to pots with two players.",
      concepts: ["best-response", "normal-form-game"],
      year: 1999, people: ["andy-morton"], tags: { wiki: true, "thousand-plus": true } },
    { id: "no-trade-theorem", name: "No-trade theorem", kind: "theorem", types: ["nonexistence"], importance: 2, statementComplexity: 3, subarea: "strategic", field: [91], msc: ["91A"], msc5: "91A40",
      proofs: [
        { id: "no-trade-theorem/common-knowledge", name: "Common knowledge of the willingness to trade", premises: ["aumann-agreement"], idea: "If a trade is carried out, it is common knowledge that each agent expects to gain from it given his information. Summing these expected gains over the event that is common knowledge gives a non-negative total, while the starting allocation is Pareto efficient, so the trade is a pure redistribution with total gain zero; hence every agent's conditional expected gain is zero, as in Aumann's argument that agents with a common prior cannot agree to disagree.", originalPaper: [{ authors: "Paul Milgrom and Stokey, Nancy", title: "Information, trade and common knowledge", journal: "Journal of Economic Theory", volume: "26", pages: "17–27", year: 1982, url: "https://doi.org/10.1016/0022-0531(82)90046-1", accessed: "2026-11-22" }], complexity: 2 },
      ],
      formula: String.raw`E[\Delta u_i \mid \text{trade accepted}] = 0`,
      text: "Let rational, risk-averse agents with a common prior start from a Pareto efficient allocation and receive private information. If it is common knowledge that a proposed trade is acceptable to all, then no agent expects a strict gain from it: private information alone does not create a motive for speculative trade.",
      concepts: ["common-knowledge", "pr:conditional-expectation"],
      year: 1982, people: ["paul-milgrom", "nancy-stokey"], tags: { wiki: true, "thousand-plus": true } },
    { id: "bishop-cannings-theorem", name: "Bishop–Cannings theorem", kind: "theorem", types: ["formula"], importance: 1, statementComplexity: 3, subarea: "dynamic", field: [91], msc: ["91A"], msc5: "91A22",
      proofs: [
        { id: "bishop-cannings-theorem/standard", name: "Standard proof", premises: ["ess-is-nash"], idea: "An evolutionarily stable strategy I is a symmetric Nash equilibrium, so I is a best response to itself. By linearity of the payoff in the mixed strategy, $E(I, I)$ is the average of $E(a, I)$ over the support with the weights of I; since none of these exceeds $E(I, I)$, all must equal it.", complexity: 2 },
      ],
      formula: String.raw`E(a, I) = E(b, I) = E(I, I) \quad (a, b \in \operatorname{supp} I)`,
      text: "If a mixed strategy I is evolutionarily stable, then every pure strategy in its support earns the same payoff against I, equal to E(I, I). Bishop and Cannings used it to show that the war of attrition has a unique ESS, which is mixed.",
      concepts: ["evolutionarily-stable-strategy", "mixed-strategy"],
      year: 1978, people: ["d-t-bishop", "chris-cannings"], tags: { wiki: true, "thousand-plus": true } },
    { id: "mean-field-game-existence-uniqueness", name: "Existence and uniqueness of mean field game equilibria", kind: "theorem", types: ["existence", "uniqueness"], importance: 2, statementComplexity: 4, subarea: "dynamic", field: [91, 35], msc: ["91A", "35Q", "49N"], msc5: "91A16",
      proofs: [
        { id: "mean-field-game-existence-uniqueness/fixed-point-and-monotonicity", name: "Schauder fixed point and monotonicity", premises: ["fa:schauder-fixed-point-theorem"], idea: "Existence: for a given flow m of probability measures, solve the Hamilton–Jacobi–Bellman equation for u, then the linear Fokker–Planck equation with the drift $-\\partial_{p}H(x, {\\nabla}u)$ for a new flow $m'$. Parabolic regularity estimates (outside these graphs) make the map $m \\mapsto m'$ continuous with relatively compact image in a convex set of flows, so Schauder's fixed-point theorem gives a solution. Uniqueness: for two solutions, integrate the difference of the HJB equations against $m_{1} - m_{2}$ and the difference of the Fokker–Planck equations against $u_{1} - u_{2}$; convexity of H and the monotonicity of F and G give every term the same sign, which forces $m_{1} = m_{2}$ and then $u_{1} = u_{2}$.", complexity: 4, year: 2007, people: ["jean-michel-lasry", "pierre-louis-lions"] },
      ],
      formula: String.raw`\int_{\mathbb T^d} \big(F(x, m_1) - F(x, m_2)\big)\, d(m_1 - m_2)(x) \ge 0`,
      text: "Consider the mean field game system on the torus 𝕋<sup>d</sup> with viscosity ν > 0, a smooth Hamiltonian H that is uniformly convex in the momentum, and couplings F and G that depend smoothly and boundedly on the state and on the distribution of players. Then the system has a classical solution (u, m), an equilibrium of the mean field game. If moreover F and G are monotone in the sense of Lasry and Lions, as shown for F (players prefer regions with few other players), the solution is unique; without monotonicity several equilibria can exist.",
      concepts: ["mean-field-game", "cv:hjb-equation", "de:fokker-planck-equation"],
      year: 2006, people: ["jean-michel-lasry", "pierre-louis-lions"] },
    // B319 round 2 (part C): differential games (91A23)
    { id: "differential-game-dpp", name: "Dynamic programming principle for differential games", kind: "theorem", types: ["formula"], importance: 1, statementComplexity: 3, subarea: "dynamic", field: [91, 49], msc: ["91A", "49L"], msc5: "91A23",
      proofs: [
        { id: "differential-game-dpp/concatenating-strategies", name: "Concatenating strategies", premises: ["de:picard-lindelof"], idea: "As in the dynamic programming principle of optimal control (Bellman), split [t, T] at $t + h$; trajectories are determined by the initial state and the two controls (Picard–Lindelöf). A nonanticipating strategy on [t, T] restricts to one on $[t, t + h]$ and, for each control of the opponent there, induces one on $[t + h, T]$; conversely strategies can be concatenated because nonanticipation is preserved. Taking inf and sup on both sides gives the identity for $V^{-}$ and, symmetrically, for $V^{+}$.", complexity: 3, refs: [{ work: "ES1984", access: "memory", loc: "Theorem 3.1" }] },
      ],
      formula: String.raw`V^-(t, x) = \inf_{\alpha} \sup_{b} \Big( \int_t^{t+h} L\, ds + V^-\big(t + h, x(t + h)\big) \Big)`,
      text: "For a differential game with bounded Lipschitz dynamics and bounded uniformly continuous payoff, the lower value V<sup>−</sup> satisfies the identity shown for all 0 ≤ h ≤ T − t, the infimum over nonanticipating strategies α on [t, t + h] and the supremum over controls b of player II; symmetrically for V<sup>+</sup> (Evans and Souganidis 1984, Theorem 3.1).",
      concepts: ["differential-game-value", "elliott-kalton-strategy"],
      year: 1984, people: ["lawrence-c-evans", "panagiotis-e-souganidis"] },
    { id: "evans-souganidis", name: "Evans–Souganidis theorem", kind: "theorem", types: ["characterization", "uniqueness"], importance: 2, statementComplexity: 4, subarea: "dynamic", field: [91, 49], msc: ["91A", "49L"], msc5: "91A23",
      proofs: [
        { id: "evans-souganidis/dynamic-programming-and-test-functions", name: "Dynamic programming and test functions", premises: ["differential-game-dpp"], theories: ["de:viscosity-solutions"], idea: "Let $\\varphi$ be smooth with $V^{-} - \\varphi$ maximal at (t, x). If $\\varphi_{t} + H^{-}(x, \\nabla\\varphi) < 0$ there, a control b of player II answering every a nearly optimally on a short interval would, by the dynamic programming principle, make $V^{-}(t, x)$ larger than allowed; the opposite inequality at minima is shown in the same way. The argument follows the proof that the value function of optimal control is a viscosity solution, with nonanticipating strategies in place of controls.", complexity: 4, refs: [{ work: "ES1984", access: "memory" }] },
      ],
      formula: String.raw`V^-_t + H^-(x, \nabla V^-) = 0,\qquad V^+_t + H^+(x, \nabla V^+) = 0`,
      text: "For a two-person zero-sum differential game with bounded Lipschitz dynamics and bounded uniformly continuous running and terminal payoff, the lower value V<sup>−</sup> is the unique bounded uniformly continuous viscosity solution of the lower Hamilton–Jacobi–Isaacs equation with terminal condition g, and the upper value V<sup>+</sup> that of the upper equation (Evans and Souganidis 1984). Uniqueness comes from the comparison principle.",
      concepts: ["differential-game-value", "hamilton-jacobi-isaacs-equation", "de:viscosity-solution", "cv:value-function"],
      year: 1984, people: ["lawrence-c-evans", "panagiotis-e-souganidis"] },
    { id: "differential-game-has-value", name: "Differential games under Isaacs' condition have a value", kind: "theorem", types: ["formula", "existence"], importance: 2, statementComplexity: 3, subarea: "dynamic", field: [91, 49], msc: ["91A", "49L"], msc5: "91A23",
      proofs: [
        { id: "differential-game-has-value/uniqueness-of-viscosity-solutions", name: "Uniqueness of viscosity solutions", premises: ["evans-souganidis", "de:crandall-lions-uniqueness"], idea: "Under Isaacs' condition the upper and lower Hamilton–Jacobi–Isaacs equations coincide. By the Evans–Souganidis theorem $V^{+}$ and $V^{-}$ are viscosity solutions of the same equation with the same terminal condition, and the comparison principle of Crandall and Lions gives $V^{+} = V^{-}$.", complexity: 3, refs: [{ work: "ES1984", access: "memory" }] },
      ],
      formula: String.raw`H^+ = H^- \;\Rightarrow\; V^+ = V^-`,
      text: "If a two-person zero-sum differential game with bounded Lipschitz data satisfies Isaacs' condition min<sub>a</sub> max<sub>b</sub> = max<sub>b</sub> min<sub>a</sub> in the Hamiltonian, then its upper and lower values coincide, so the game has a value, which is the viscosity solution of the Hamilton–Jacobi–Isaacs equation (Evans and Souganidis 1984; earlier with other notions of strategy by Fleming, Friedman and Elliott–Kalton).",
      concepts: ["differential-game-value", "hamilton-jacobi-isaacs-equation"],
      year: 1984, people: ["lawrence-c-evans", "panagiotis-e-souganidis"] },
  ],
};
