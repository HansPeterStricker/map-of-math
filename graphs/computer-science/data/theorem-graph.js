// geprüft: functional-analysis, probability, statistics, optimization, game-theory, computer-science, information-theory, 2026-11-09 (Fachliche Prüfung B119, neue und geänderte Einträge)
// 4 November 2026: all nodes with first class 68Q moved to ../../computability/ ("cc:"); the folder now covers 68P, 68R and 68W.
// Data of the theorem graph (theorems.html): theorems, lemmas, corollaries and conjectures of theoretical computer
// science, MSC 2020 68 (68P, 68Q, 68R, 68W). In English. Built on 3 November 2026.
//
// Model: every theorem has a list `proofs` of proof objects; the first is the standard textbook proof, the others are
// further proofs (see below and graphs/CLAUDE.md). `foundation: true` marks a proof that rests on theory outside these
// graphs (named in the `idea` of the proof). `subarea` is the five-character MSC class, as in data/concepts.js. `concepts`
// are ids of data/concepts.js or carry the prefix of another folder. Complexity classes are defined with multitape
// Turing machines; a statement such as "P ≠ EXP" is a theorem about these definitions. Results that hold only under a
// conjecture (Unique Games, ETH) are not entered as theorems, because a conjecture is never a premise. References to
// theorems of other folders: "co:" (pigeonhole principle, Chernoff bound, Fourier analysis on finite abelian groups,
// explicit expanders, Berge's lemma, Euler–Hierholzer), "ca:" (division with remainder for polynomials), "ana:"
// (geometric series), "ent:" (Chinese remainder theorem, primitive roots, best approximation); planned: "lo:"
// (undecidability of the halting problem).
//
// Sources: Sipser, Introduction to the Theory of Computation (3rd ed. 2012); Hopcroft, Motwani, Ullman, Introduction to
// Automata Theory, Languages, and Computation (3rd ed. 2006); Arora and Barak, Computational Complexity: A Modern
// Approach (2009); Goldreich, Foundations of Cryptography I (2001); Cormen, Leiserson, Rivest, Stein, Introduction to
// Algorithms (3rd ed. 2009); Li and Vitányi, An Introduction to Kolmogorov Complexity (3rd ed. 2008); Vazirani,
// Approximation Algorithms (2001); Nielsen and Chuang, Quantum Computation and Quantum Information (2000). Not checked
// by a specialist. Checked by ../../tests/check-theorems.js. `fromDefinitions: true` marks a proof that uses only
// definitions and axioms of its area and no theorem (it has no premises); a proof without premises that rests on theory
// outside these graphs carries `foundation: true`, and the `idea` of the proof names that theory.

// Proofs as objects (6 November 2026; graphs/CLAUDE.md): every theorem has a list `proofs` of objects { id, name,
// premises, idea, year?, who?, fromDefinitions?, foundation?, specialCaseOf? }. The first entry is the standard proof
// (the usual short textbook proof), the others are further essentially different proofs, most important first and never
// circular; conjectures and axioms have `proofs: []`. `id` is "<theorem id>/<slug>", unique, stable and usable in
// addresses. On a proof, `fromDefinitions: true` means that it uses only definitions and axioms of the area,
// `foundation: true` that it rests on theory outside these graphs (both only without premises). On the theorem,
// `foundation: true` marks a general tool or foundation of the area: the cards draw it dashed and do not expand its
// premises.

window.CS_THEOREMS = {
  title: "Theorems of theoretical computer science",

  // subareas: as in the concept graph of the folder (same sectors and colours), with 68W20 and 68R10 for theorems only
  subareas: {
    "68P10": "68P10 Searching and sorting",
    "68P25": "68P25 Foundations of cryptography",
    "68R10": "68R10 Graph algorithms",
    "68W20": "68W20 Randomized algorithms and property testing",
    "68W25": "68W25 Approximation algorithms",
    "68W32": "68W32 Algorithms on strings",
    "68W40": "68W40 Analysis of algorithms",
    "68W30": "68W30 Symbolic computation and algebraic computation",
    "68P05": "68P05 Data structures",
    "68W15": "68W15 Distributed algorithms",
    "68M14": "68M14 Distributed systems",
    "68N15": "68N15 Programming languages",
    "68N18": "68N18 Functional programming and lambda calculus",
    "68P15": "68P15 Database theory",
    "68T05": "68T05 Learning and adaptive systems",
    "68T07": "68T07 Neural networks and deep learning",
    "68T10": "68T10 Pattern recognition",
    "68T20": "68T20 Problem solving and search heuristics",
  },

  kinds: { theorem: "Theorem", conjecture: "Conjecture" },

  theorems: [
    // ------------------------------------------------------------ 68Q15 Randomness, counting and interaction
    { id: "schwartz-zippel-lemma", name: "Schwartz–Zippel lemma", kind: "theorem", types: ["estimate"], importance: 2, statementComplexity: 2, subarea: "68W20", field: [68], msc: ["68W"], msc5: "68W20",
      proofs: [
        { id: "schwartz-zippel-lemma/induction-on-the-number", name: "Induction on the number of variables", premises: ["ca:polynomial-division"], methods: ["lo:mathematical-induction"], idea: "For one variable, p has at most d roots. In general write p as a polynomial in $x_{1}$ whose leading coefficient q in the other variables has degree $d - k$; either q vanishes at the random point (probability ≤ (d − k)/|S| by induction) or the remaining one-variable polynomial of degree k vanishes (probability ≤ k/|S|).", originalPaper: [{ authors: "Richard Zippel", title: "Symbolic and Algebraic Computation, EUROSAM '79, An International Symposiumon Symbolic and Algebraic Computation, Marseille, France, June 1979, Proceedings", where: "Springer 72 216–226", year: 1979, url: "https://doi.org/10.1007/3-540-09519-5_73", accessed: "2026-11-22" }], complexity: 2 },
      ],
      formal: [
        { system: "lean", library: "mathlib", level: "complete", decl: "MvPolynomial.schwartz_zippel_sup_sum", links: [{ kind: "statement", url: "https://leanprover-community.github.io/mathlib4_docs/Mathlib/Algebra/MvPolynomial/SchwartzZippel.html#MvPolynomial.schwartz_zippel_sup_sum" }], year: 2023, who: "Bolton Bailey, Yaël Dillies", source: { work: "Mathlib", url: "https://leanprover-community.github.io/1000.html#Q7433182", loc: "docs/1000.yaml" }, accessed: "2026-11-15" },
        { system: "isabelle", library: "afp", level: "complete", decl: "Schwartz_Zippel", links: [{ kind: "statement", url: "https://isa-afp.org/entries/Schwartz_Zippel.html" }], source: { work: "AFP", url: "https://isa-afp.org/entries/Schwartz_Zippel.html" }, accessed: "2026-11-15" },
      ],
      formula: String.raw`\Pr_{a \in S^n}[\,p(a) = 0\,] \le \frac{d}{|S|}`,
      text: "A non-zero polynomial p of total degree d in n variables over a field vanishes at a point chosen uniformly from S<sup>n</sup>, S a finite subset of the field, with probability at most d/|S|. So polynomial identity testing lies in coRP.",
      concepts: ["cc:class-rp-zpp", "ca:polynomial-ring"],
      year: 1979, people: ["richard-demillo", "richard-lipton", "richard-zippel", "jacob-t-schwartz"], tags: { wiki: true, "thousand-plus": true, "lean-blueprint": ["arklib"] } },

    // ------------------------------------------------------------ 68Q17 / 68W25 PCP and approximation
    { id: "blr-linearity-test", name: "Linearity testing", kind: "theorem", types: ["existence", "estimate"], importance: 2, statementComplexity: 3, subarea: "68W20", field: [68], msc: ["68W"], msc5: "68W20",
      proofs: [
        { id: "blr-linearity-test/fourier-analysis-over-bellare", name: "Fourier analysis over 𝔽₂ⁿ", year: "199X", people: ["mihir-bellare", "don-coppersmith", "johan-hastad", "marcos-kiwi", "madhu-sudan"], yearNote: "Bellare, Coppersmith, Håstad, Kiwi and Sudan (FOCS 1995, published 1996).", premises: ["apt:discrete-fourier-analysis"], methods: ["ana:fourier-method"], idea: "Write $(-1)^{f}$ in the Fourier basis of characters; the acceptance probability is $1/2 + 1/2$ $\\Sigma \\hat{f}(S)^3 \\le 1/2 + 1/2 \\max \\hat{f}(S)$, and the largest Fourier coefficient measures the agreement with the nearest linear function.", complexity: 3 },
      ],
      formula: String.raw`\Pr_{x,y}[f(x) + f(y) = f(x+y)] \ge 1 - \varepsilon \;\Rightarrow\; \mathrm{dist}(f, \text{linear}) \le \varepsilon`,
      text: "If a function f : 𝔽<sub>2</sub><sup>n</sup> → 𝔽<sub>2</sub> passes the test f(x) + f(y) = f(x + y) for random x, y with probability 1 − ε, then f agrees with a linear function on all but an ε-fraction of the points. Three queries thus test linearity.",
      concepts: ["cc:boolean-function", "cc:pcp-verifier"],
      year: 1990, yearNote: "Also named in connection with this result: Bellare, Coppersmith, Håstad, Kiwi, Sudan (1996).", people: ["manuel-blum", "michael-luby", "ronitt-rubinfeld"] },
    { id: "vertex-cover-2-approximation", name: "2-approximation for vertex cover", kind: "theorem", types: ["existence", "estimate"], importance: 1, statementComplexity: 2, subarea: "68W25", field: [68], msc: ["68W"], msc5: "68W25",
      proofs: [
        { id: "vertex-cover-2-approximation/endpoints-of-a-maximal", name: "Endpoints of a maximal matching", premises: [], methods: ["co:extremal-principle", "opt:duality-certificate"], idea: "The set C of matched vertices covers every edge, since an uncovered edge could be added to the matching. Every vertex cover contains one endpoint of each of the $|M|$ disjoint matching edges, so OPT ≥ |M|.", complexity: 1, fromDefinitions: true },
      ],
      formula: String.raw`|C| = 2|M| \le 2\,\mathrm{OPT}`,
      text: "Taking both endpoints of the edges of a greedily built maximal matching gives a vertex cover at most twice the minimum size.",
      concepts: ["cc:vertex-cover-problem", "approximation-algorithm", "gr:matching"],
      year: 1974, people: ["fanica-gavril", "mihalis-yannakakis"] },
    { id: "edmonds-blossom-algorithm", name: "Edmonds' blossom algorithm", kind: "theorem", types: ["existence", "estimate"], importance: 3, statementComplexity: 2, subarea: "68R10", field: [68, 5, 90], msc: ["68R", "05C", "90C"], msc5: "68R10",
      proofs: [
        { id: "edmonds-blossom-algorithm/searching-augmenting-paths", name: "Searching augmenting paths and shrinking blossoms", premises: ["gr:berge-lemma"], methods: ["gr:augmenting-paths"], idea: "By Berge's lemma a matching is maximum exactly when there is no augmenting path. The algorithm grows alternating trees from free vertices; an odd cycle (blossom) is shrunk to one vertex, an augmenting path in the shrunk graph lifts to one in the original graph, and each augmentation increases the matching.", originalPaper: [{"authors":"Jack Edmonds", "title":"Paths, trees, and flowers", "journal":"Can. J. Math.", "volume":"17", "pages":"449–467", "year":1965,"url":"https://doi.org/10.4153/CJM-1965-045-4", "accessed":"2026-11-22"}], complexity: 4 },
      ],
      formula: String.raw`O(n^2 m)`,
      text: "A maximum matching in a general graph can be found in polynomial time; a minimum-weight perfect matching as well. Edmonds' paper is also the origin of polynomial time as the notion of efficiency.",
      short: "A maximum matching, and a minimum-weight perfect matching, of a general graph can be found in polynomial time.",
      concepts: ["gr:matching", "gr:perfect-matching", "cc:class-p", "cc:running-time"],
      year: 1965, people: ["jack-edmonds"] },
    { id: "christofides-algorithm", name: "Christofides–Serdyukov algorithm", kind: "theorem", types: ["existence", "estimate"], importance: 2, statementComplexity: 2, subarea: "68W25", field: [68, 90], msc: ["68W", "90C"], msc5: "68W25",
      proofs: [
        { id: "christofides-algorithm/minimum-spanning-tree-plus", name: "Minimum spanning tree plus matching on the odd vertices", premises: ["minimum-spanning-tree-algorithms", "gr:euler-hierholzer-theorem", "edmonds-blossom-algorithm"], idea: "Take a minimum spanning tree T (weight ≤ OPT) and a minimum-weight perfect matching M on its odd-degree vertices (weight ≤ OPT/2, since the optimal tour shortcut to these vertices splits into two perfect matchings). $T \\cup M$ has all degrees even, so it has an Eulerian circuit; shortcutting repeated vertices does not increase the length by the triangle inequality.", complexity: 2 },
      ],
      formula: String.raw`\mathrm{ALG} \le \tfrac32\,\mathrm{OPT}`,
      text: "For the metric travelling salesman problem a tour of length at most 3/2 times the optimum can be found in polynomial time. Karlin, Klein and Oveis Gharan (2021) improved the factor by a tiny constant.",
      concepts: ["cc:traveling-salesman-problem", "approximation-algorithm", "gr:spanning-tree", "gr:eulerian-circuit"],
      year: 1976, people: ["nicos-christofides", "anatoliy-serdyukov"] },
    { id: "tsp-inapproximable", name: "General TSP cannot be approximated", kind: "theorem", types: ["nonexistence"], importance: 1, statementComplexity: 3, subarea: "68W25", field: [68], msc: ["68W"], msc5: "68W25",
      proofs: [
        { id: "tsp-inapproximable/huge-weights-on-non-edges", name: "Huge weights on non-edges", premises: ["cc:hamiltonian-cycle-np-complete"], methods: ["cc:reduction"], idea: "Give edges of G weight 1 and non-edges weight ${\\rho}n + 1$. If G is Hamiltonian the optimum is n, otherwise every tour costs more than ${\\rho}n$; a ρ-approximation would decide Hamiltonicity.", complexity: 2 },
      ],
      formula: String.raw`\mathrm{P} \ne \mathrm{NP} \;\Rightarrow\; \text{no } \rho\text{-approximation}`,
      text: "Without the triangle inequality, no polynomial-time algorithm approximates the travelling salesman problem within any constant factor ρ unless P = NP.",
      concepts: ["cc:traveling-salesman-problem", "approximation-algorithm", "cc:hamiltonian-cycle-problem"],
      year: 1976, people: ["sartaj-sahni", "teofilo-f-gonzalez"] },
    { id: "knapsack-fptas", name: "FPTAS for knapsack", kind: "theorem", types: ["existence", "estimate"], importance: 1, statementComplexity: 3, subarea: "68W25", field: [68], msc: ["68W"], msc5: "68W25",
      proofs: [
        { id: "knapsack-fptas/dynamic-programming-on-rounded", name: "Dynamic programming on rounded values", premises: [], methods: ["opt:dynamic-programming"], idea: "A dynamic program over the items computes, for each total value, the least weight achieving it; this is polynomial in n and the values. Scaling the values down by ${\\varepsilon}v_{\\max}/n$ and rounding makes them polynomially bounded and loses at most εOPT.", complexity: 2, fromDefinitions: true },
      ],
      formula: String.raw`\mathrm{ALG} \ge (1 - \varepsilon)\,\mathrm{OPT},\quad O(n^3/\varepsilon)`,
      text: "The knapsack problem, though NP-hard, has a fully polynomial-time approximation scheme.",
      concepts: ["ptas", "cc:subset-sum-problem"],
      year: 1975, people: ["oscar-h-ibarra", "chul-e-kim"] },

    // ------------------------------------------------------------ 68Q25 / 68W40 / 68P10 Analysis of algorithms
    { id: "master-theorem", name: "Master theorem for divide-and-conquer recurrences", kind: "theorem", types: ["asymptotics"], importance: 2, statementComplexity: 2, subarea: "68W40", field: [68], msc: ["68W"], msc5: "68W40",
      proofs: [
        { id: "master-theorem/summing-the-recursion-tree", name: "Summing the recursion tree level by level", premises: ["ana:geometric-series"], cases: [{ id: "slower", label: "f grows polynomially slower", premises: ["ana:geometric-series"] }, { id: "same-order", label: "f of the same order", premises: [] }, { id: "faster", label: "f grows polynomially faster", premises: ["ana:geometric-series"] }], casesCover: { by: "trivial", note: "The statement makes one claim for each of the three growth conditions on f, so the three cases are exactly its hypotheses; other f are not covered by the statement." }, idea: "Level j of the recursion tree has $a^{j}$ nodes contributing $a^{j}f(n/b^{j})$, and there are $\\log_{b} n$ levels with $n^{\\log_{b} a}$ leaves. In the first and third case the level sums form a geometric series dominated by the last resp. first level; in the second case all $\\log n$ levels contribute equally.", complexity: 2 },
        { id: "master-theorem/via-akra-bazzi", name: "Special case of the Akra–Bazzi theorem", year: 1998, yearNote: "Akra and Bazzi (1998).", premises: ["akra-bazzi-theorem"], specialCaseOf: "akra-bazzi-theorem", idea: "For $k = 1$, $a_{1} = a$ and $b_{1} = 1/b$ the exponent of the Akra–Bazzi theorem is $p = \\log_{b} a$, and evaluating the integral $\\int f(u)/u^{p+1} du$ in the three cases of the master theorem gives its three answers.", complexity: 2 },
      ],
      formula: String.raw`T(n) = \Theta(n^{\log_b a}),\ \Theta(n^{\log_b a}\log n),\ \Theta(f(n))`,
      text: "For T(n) = aT(n/b) + f(n) with a ≥ 1, b > 1: T(n) = Θ(n<sup>log<sub>b</sub> a</sup>) if f grows polynomially slower than n<sup>log<sub>b</sub> a</sup>, Θ(n<sup>log<sub>b</sub> a</sup> log n) if f = Θ(n<sup>log<sub>b</sub> a</sup>), and Θ(f(n)) if f grows polynomially faster and satisfies af(n/b) ≤ cf(n) with c < 1.",
      concepts: ["divide-and-conquer-recurrence"],
      year: 1980, people: ["jon-bentley", "dorothea-haken", "james-b-saxe"], tags: { wiki: true, "thousand-plus": true } },
    { id: "merge-sort-bound", name: "Merge sort runs in time O(n log n)", kind: "theorem", types: ["asymptotics"], importance: 2, statementComplexity: 2, subarea: "68P10", field: [68], msc: ["68P"], msc5: "68P10",
      proofs: [
        { id: "merge-sort-bound/t-n-2t-n-2-o-n", name: "T(n) = 2T(n/2) + O(n)", premises: ["master-theorem"], idea: "Sorting the two halves recursively and merging them with at most $n - 1$ comparisons gives $T(n) = 2T(n/2) + O(n)$, the second case of the master theorem.", complexity: 1 },
      ],
      formula: String.raw`T(n) = O(n \log n)`,
      text: "Merge sort sorts n elements with O(n log n) comparisons, matching the lower bound for comparison sorts.",
      concepts: ["comparison-sort", "divide-and-conquer-recurrence"],
      year: 1945, people: ["john-von-neumann"] },
    { id: "sorting-lower-bound", name: "Lower bound for comparison sorting", kind: "theorem", types: ["estimate"], importance: 3, statementComplexity: 2, subarea: "68P10", field: [68], msc: ["68P"], msc5: "68P10",
      proofs: [
        { id: "sorting-lower-bound/height-of-a-decision-tree", name: "Height of a decision tree with n! leaves", premises: [], methods: ["adversary-argument"], idea: "The decision tree of the algorithm must have a different leaf for each of the $n!$ orderings, and a binary tree of height h has at most $2^{h}$ leaves. Finally $n! \\ge (n/2)^{n/2}$, because the largest $n/2$ factors are each at least $n/2$.", complexity: 1, fromDefinitions: true },
      ],
      formula: String.raw`\#\text{comparisons} \ge \log_2 n! \ge \tfrac n2 \log_2 \tfrac n2`,
      text: "Every comparison sort needs at least log<sub>2</sub> n! = Ω(n log n) comparisons in the worst case on inputs of n distinct elements.",
      short: "Every comparison sort needs at least log<sub>2</sub> n! = Ω(n log n) comparisons in the worst case on inputs of n distinct elements.",
      concepts: ["comparison-sort"],
      year: 1959, yearNote: "The counting bound is also treated as folklore.", people: ["l-r-ford-jr", "selmer-m-johnson"] },
    { id: "linear-time-selection", name: "Selection in linear time", aliases: ["Median of medians"], kind: "theorem", types: ["existence", "estimate"], importance: 2, statementComplexity: 2, subarea: "68P10", field: [68], msc: ["68P"], msc5: "68P10",
      proofs: [
        { id: "linear-time-selection/pivot-from-medians-of-groups", name: "Pivot from medians of groups of five", premises: [], idea: "Split into groups of five, take the median of each, and recursively the median m of these medians. At least $3n/10$ elements are smaller and $3n/10$ larger than m, so the recursion continues on at most $7n/10$ elements; since $1/5 + 7/10 < 1$, induction gives T(n) ≤ cn.", complexity: 2, fromDefinitions: true },
      ],
      formula: String.raw`T(n) \le T(n/5) + T(7n/10) + O(n) = O(n)`,
      text: "The k-th smallest of n elements, in particular the median, can be found with O(n) comparisons in the worst case.",
      concepts: ["comparison-sort", "divide-and-conquer-recurrence"],
      year: 1973, people: ["manuel-blum", "robert-w-floyd", "vaughan-pratt", "ron-rivest", "robert-tarjan"] },

    // ------------------------------------------------------------ 68P25 Foundations of cryptography
    { id: "hybrid-argument", name: "Hybrid argument", kind: "theorem", types: ["estimate"], importance: 1, statementComplexity: 3, subarea: "68P25", field: [68], msc: ["68P"], msc5: "68P25",
      proofs: [
        { id: "hybrid-argument/telescoping-sum-of-advantages", name: "Telescoping sum of advantages", premises: [], methods: ["ana:telescoping"], idea: "Write the difference of the end points as a telescoping sum over the neighbouring pairs and apply the triangle inequality; one term is at least the average.", complexity: 1, fromDefinitions: true },
      ],
      formula: String.raw`\big|\Pr[D(H_0)=1] - \Pr[D(H_m)=1]\big| \le \textstyle\sum_{i} \big|\Pr[D(H_{i-1})=1] - \Pr[D(H_i)=1]\big|`,
      text: "If a distinguisher tells the first of m + 1 distributions H<sub>0</sub>, …, H<sub>m</sub> from the last with advantage δ, then it tells some pair of neighbouring hybrids apart with advantage δ/m.",
      concepts: ["computational-indistinguishability"],
      year: 1982, people: ["shafi-goldwasser", "silvio-micali", "andrew-yao"] },
    { id: "yao-next-bit", name: "Yao's next-bit test", kind: "theorem", types: ["characterization"], importance: 2, statementComplexity: 3, subarea: "68P25", field: [68], msc: ["68P"], msc5: "68P25",
      proofs: [
        { id: "yao-next-bit/hybrids-with-a-growing-random", name: "Hybrids with a growing random suffix", premises: ["hybrid-argument"], methods: ["hybrid-argument-method"], idea: "Pseudorandomness implies unpredictability, since a predictor is a distinguisher. Conversely, compare the hybrids whose first i bits come from G and whose rest is uniform; a distinguisher of the end points distinguishes two neighbouring hybrids, and this gives a predictor for bit $i + 1$.", complexity: 3 },
      ],
      formula: String.raw`\Pr[P(G(s)_{1..i}) = G(s)_{i+1}] \le \tfrac12 + \mathrm{negl}(n)`,
      text: "A generator is pseudorandom exactly when no efficient predictor, seeing the first i output bits, guesses bit i + 1 noticeably better than with probability 1/2.",
      concepts: ["pseudorandom-generator", "computational-indistinguishability"],
      year: 1982, people: ["andrew-yao"] },
    { id: "goldreich-levin", name: "Goldreich–Levin theorem", kind: "theorem", types: ["existence"], importance: 2, statementComplexity: 3, foundation: true, subarea: "68P25", field: [68], msc: ["68P"], msc5: "68P25",
      proofs: [
        { id: "goldreich-levin/list-decoding-of-the-hadamard", name: "List decoding of the Hadamard code", premises: [], idea: "A predictor for ⟨x, r⟩ with advantage $\\varepsilon$ is a noisy oracle for the Hadamard code of x. Guessing the values on a few random r and combining them linearly into pairwise independent queries, the bits of x are recovered with a majority vote; Chebyshev's inequality for pairwise independent variables (probability theory, outside these graphs) bounds the error.", complexity: 4, foundation: true },
      ],
      formula: String.raw`b(x, r) = \langle x, r \rangle \bmod 2`,
      text: "For every one-way function f, the inner product ⟨x, r⟩ mod 2 is a hard-core predicate of g(x, r) = (f(x), r). It gives every one-way function a hard-core bit.",
      concepts: ["hard-core-predicate", "one-way-function"],
      year: 1989, people: ["oded-goldreich", "leonid-levin"] },
    { id: "prg-from-owp", name: "Pseudorandom generators from one-way permutations", kind: "theorem", types: ["existence"], importance: 2, statementComplexity: 3, subarea: "68P25", field: [68], msc: ["68P"], msc5: "68P25",
      proofs: [
        { id: "prg-from-owp/iterating-the-permutation", name: "Iterating the permutation and outputting hard-core bits", premises: ["goldreich-levin", "yao-next-bit"], idea: "Output the hard-core bits of s, $f(s)$, $f^2(s)$, … in reverse order. Predicting a bit from the later ones, which are a function of $f^{i+1}(s)$ and f is a permutation, would mean predicting the hard-core bit $b(y)$ from $f(y)$; this is impossible by Goldreich–Levin. Yao's next-bit test gives pseudorandomness.", complexity: 3 },
      ],
      formula: String.raw`G(s) = b(s)\, b(f(s))\, b(f^2(s)) \cdots b(f^{\ell-1}(s))`,
      text: "If one-way permutations exist, then pseudorandom generators with any polynomial stretch exist.",
      concepts: ["pseudorandom-generator", "one-way-permutation", "hard-core-predicate"],
      year: 1984, people: ["manuel-blum", "silvio-micali", "andrew-yao"] },
    { id: "hill-theorem", name: "Pseudorandom generators from any one-way function", aliases: ["HILL theorem"], kind: "theorem", types: ["characterization"], importance: 2, statementComplexity: 3, foundation: true, subarea: "68P25", field: [68], msc: ["68P"], msc5: "68P25",
      proofs: [
        { id: "hill-theorem/pseudo-entropy-and-hashing", name: "Pseudo-entropy and hashing", premises: ["goldreich-levin"], idea: "A PRG is a one-way function. Conversely, from f and Goldreich–Levin bits one builds a distribution with more computational than real entropy; repetition and the leftover hash lemma of universal hashing (probability theory, outside these graphs) extract this pseudo-entropy into pseudorandom bits.", complexity: 5 },
      ],
      formula: String.raw`\text{OWF exist} \iff \text{PRG exist}`,
      text: "Pseudorandom generators exist if and only if one-way functions exist.",
      concepts: ["pseudorandom-generator", "one-way-function"],
      year: 1999, people: ["johan-hastad", "russell-impagliazzo", "leonid-levin", "michael-luby"], tags: { wiki: true, "thousand-plus": true } },
    { id: "ggm-prf", name: "Pseudorandom functions from generators", aliases: ["GGM construction"], kind: "theorem", types: ["existence"], importance: 2, statementComplexity: 3, subarea: "68P25", field: [68], msc: ["68P"], msc5: "68P25",
      proofs: [
        { id: "ggm-prf/binary-tree-of-length-doubling", name: "Binary tree of length-doubling generators", premises: ["hybrid-argument"], methods: ["hybrid-argument-method"], idea: "The value on x follows the path x in a binary tree, applying the left or right half of G at each step. Hybrids replace the levels of the tree one by one by truly random values (only the polynomially many queried nodes matter); a distinguisher for F gives one for G at some level.", complexity: 3 },
      ],
      formula: String.raw`F_k(x_1 \cdots x_n) = G_{x_n}(\cdots G_{x_2}(G_{x_1}(k)))`,
      text: "If a length-doubling pseudorandom generator G = (G<sub>0</sub>, G<sub>1</sub>) exists, then pseudorandom function families exist.",
      concepts: ["pseudorandom-function", "pseudorandom-generator"],
      year: 1986, people: ["oded-goldreich", "shafi-goldwasser", "silvio-micali"] },
    { id: "owf-implies-p-neq-np", name: "One-way functions imply P ≠ NP", kind: "theorem", types: ["property"], importance: 2, statementComplexity: 3, subarea: "68P25", field: [68], msc: ["68P"], msc5: "68P25",
      proofs: [
        { id: "owf-implies-p-neq-np/inverting-by-prefix-search", name: "Inverting by prefix search with an NP oracle", premises: [], idea: "The language of pairs (y, u) such that some x with prefix u has $f(x) = y$ lies in NP. If P = NP, a preimage of y is found bit by bit in polynomial time by asking whether u0 or u1 can be extended, so f is not one-way.", complexity: 2, fromDefinitions: true },
      ],
      formula: String.raw`\text{OWF exist} \;\Rightarrow\; \mathrm P \ne \mathrm{NP}`,
      text: "If one-way functions exist, then P ≠ NP. The converse is not known; cryptography needs average-case hardness.",
      concepts: ["one-way-function", "cc:class-p", "cc:class-np"],
      year: 1976, yearNote: "The implication is often treated as folklore.", people: ["whitfield-diffie", "martin-hellman"] },
    { id: "naor-commitment", name: "Bit commitment from pseudorandom generators", kind: "theorem", types: ["existence"], importance: 1, statementComplexity: 3, subarea: "68P25", field: [68], msc: ["68P"], msc5: "68P25",
      proofs: [
        { id: "naor-commitment/commit-by-masking-a-random", name: "Commit by masking a random string", premises: ["hill-theorem"], idea: "The receiver sends a random r of length 3n; the sender commits to b by $G(s)$ for $b = 0$ and $G(s) \\oplus r$ for $b = 1$, with a length-tripling generator G from HILL. Hiding follows from pseudorandomness; binding holds because for most r no two seeds satisfy $G(s) \\oplus G(s') = r$, by counting.", complexity: 2 },
      ],
      formula: String.raw`c = G(s) \oplus (b \cdot r)`,
      text: "If one-way functions exist, then statistically binding, computationally hiding bit commitment schemes exist.",
      concepts: ["commitment-scheme", "pseudorandom-generator"],
      year: 1991, people: ["moni-naor"] },
    { id: "gmw-zero-knowledge", name: "Zero-knowledge proofs for NP", kind: "theorem", types: ["property"], importance: 3, statementComplexity: 3, subarea: "68P25", field: [68], msc: ["68P"], msc5: "68P25",
      proofs: [
        { id: "gmw-zero-knowledge/committed-permuted-colouring", name: "Committed permuted colouring, one edge opened", originalPaper: [{"authors":"Oded Goldreich, Silvio Micali and Avi Wigderson", "title":"Proofs that yield nothing but their validity and a methodology of cryptographic protocol design", "year":1986,"where":"27th Annual Symposium on Foundations of Computer Science (FOCS 1986), Toronto, IEEE, 174–187", "url":"https://doi.org/10.1109/SFCS.1986.47", "accessed":"2026-11-29"},{"authors":"Oded Goldreich, Silvio Micali and Avi Wigderson", "title":"Proofs that yield nothing but their validity or all languages in NP have zero-knowledge proof systems", "journal":"Journal of the ACM", "volume":"38", "pages":"690–728", "year":1991,"url":"https://doi.org/10.1145/116825.116852", "accessed":"2026-11-29"}], premises: ["cc:three-colouring-np-complete", "naor-commitment"], idea: "For 3-colourability, the prover commits to a randomly permuted colouring; the verifier picks an edge, and the prover opens its two endpoints, which must differ. A wrong colouring is caught with probability ≥ 1/|E| per round. A simulator guesses the edge in advance and commits accordingly; hiding of the commitments makes its transcripts indistinguishable. Other NP languages reduce to 3-colourability.", complexity: 3 },
      ],
      formula: String.raw`\mathrm{NP} \subseteq \mathrm{CZK}`,
      text: "If one-way functions exist, every language in NP has a computational zero-knowledge proof.",
      short: "If one-way functions exist, then every language in NP has a computational zero-knowledge proof.",
      concepts: ["zero-knowledge-proof", "one-way-function", "cc:class-np"],
      year: 1986, people: ["oded-goldreich", "silvio-micali", "avi-wigderson"], tags: { "abel-prize": [2021] } },
    { id: "impagliazzo-wigderson", name: "Hardness versus randomness", kind: "theorem", types: ["property"], importance: 2, statementComplexity: 4, foundation: true, subarea: "68P25", field: [68], msc: ["68P"], msc5: "68P25",
      proofs: [
        { id: "impagliazzo-wigderson/hardness-amplification", name: "Hardness amplification and the Nisan–Wigderson generator", premises: ["hybrid-argument"], methods: ["hybrid-argument-method"], idea: "The worst-case hard function is turned into one that small circuits cannot even approximate, by error-correcting codes and the XOR lemma. The Nisan–Wigderson generator evaluates it on nearly disjoint subsets of the seed (combinatorial designs); by the hybrid argument a distinguisher would yield a small circuit predicting the function. Running the algorithm on all polynomially many seeds derandomizes it. The amplification uses coding theory outside these graphs.", complexity: 5 },
      ],
      formula: String.raw`\mathrm E \not\subseteq \mathrm{SIZE}(2^{\varepsilon n}) \;\Rightarrow\; \mathrm P = \mathrm{BPP}`,
      text: "If some problem decidable in time 2<sup>O(n)</sup> needs circuits of size 2<sup>εn</sup> for some ε > 0, then every randomized polynomial-time algorithm can be derandomized: P = BPP.",
      concepts: ["cc:class-bpp", "cc:class-p", "pseudorandom-generator", "cc:circuit-size-depth"],
      year: 1997, tags: { "abel-prize": [2021] }, yearNote: "The proof builds on the generator of Nisan and Wigderson (1994).", people: ["russell-impagliazzo", "avi-wigderson"] },

    // ------------------------------------------------------------ Conjectures at the edge of the area
    { id: "one-way-functions-exist", name: "One-way functions exist", kind: "conjecture", types: ["existence"], importance: 3, statementComplexity: 3, expectedProofComplexity: 5, subarea: "68P25", field: [68], msc: ["68P"], msc5: "68P25",
      proofs: [],
      formula: String.raw`\Pr_x[\,f(A(f(x))) = f(x)\,] = \mathrm{negl}(n)`,
      text: "There is a one-way function. Candidates are multiplication of primes and modular exponentiation. It implies P ≠ NP and is equivalent to the existence of pseudorandom generators, pseudorandom functions, commitments and secure private-key encryption.",
      short: "There is a one-way function: computable in polynomial time, yet every efficient algorithm finds a preimage only with negligible probability.",
      concepts: ["one-way-function"],
      year: 1976, people: ["whitfield-diffie", "martin-hellman"] },

    // ------------------------------------------------------------ added 6 November 2026 (Todo B119)
    { id: "dijkstra-algorithm", name: "Dijkstra's algorithm", kind: "theorem", types: ["existence", "estimate"], importance: 3, statementComplexity: 2, subarea: "68R10", field: [68, 5], msc: ["68R", "05C"], msc5: "68R10",
      proofs: [
        { id: "dijkstra-algorithm/settled-vertices-invariant", name: "Invariant of the settled vertices", premises: [], methods: ["lo:mathematical-induction"], fromDefinitions: true, idea: "By induction on the number of settled vertices: the label of every settled vertex is its distance, and the label of every other vertex is the length of a shortest path whose inner vertices are settled. The unsettled vertex with the smallest label is then at its true distance, because any other path to it leaves the settled set through an edge of non-negative length at a vertex with a label at least as large.", originalPaper: [{ authors: "Edsger W. Dijkstra", title: "A note on two problems in connexion with graphs", journal: "Numerische Mathematik", volume: "1", pages: "269–271", year: 1959, url: "https://doi.org/10.1007/BF01386390", accessed: "2026-11-22" }], complexity: 2 },
      ],
      formula: String.raw`d(v) = \operatorname{dist}(s, v), \qquad O\big((m + n) \log n\big)`,
      text: "For a directed graph with n vertices, m edges and non-negative edge lengths, Dijkstra's algorithm, which repeatedly settles the unsettled vertex with the smallest tentative distance and relaxes its outgoing edges, computes the distances from a source s to all vertices; with a binary heap it runs in time O((m + n) log n), with a Fibonacci heap in O(m + n log n).",
      short: "For non-negative edge lengths on a digraph, Dijkstra's algorithm finds all distances from one source in O((m + n) log n) time with a binary heap.",
      concepts: ["shortest-path-problem", "gr:directed-graph", "cc:running-time"],
      year: 1959, yearNote: "Fredman and Tarjan (1987) gave the bound with Fibonacci heaps.", people: ["edsger-w-dijkstra"] },
    { id: "bellman-ford-algorithm", name: "Bellman–Ford algorithm", kind: "theorem", types: ["existence", "estimate"], importance: 2, statementComplexity: 2, subarea: "68R10", field: [68, 5], msc: ["68R", "05C"], msc5: "68R10",
      proofs: [
        { id: "bellman-ford-algorithm/paths-with-few-edges", name: "Shortest paths with at most k edges", premises: [], methods: ["opt:dynamic-programming"], fromDefinitions: true, idea: "After k rounds of relaxing all edges, every label is at most the length of a shortest walk with at most k edges. Without negative cycles some shortest path has at most $n - 1$ edges, so $n - 1$ rounds suffice; if a further round still decreases a label, there is a negative cycle reachable from s.", originalPaper: [{ authors: "Richard Bellman", title: "On a routing problem", journal: "Quarterly of Applied Mathematics", volume: "16", pages: "87–90", year: 1958, url: "https://doi.org/10.1090/qam/102435", accessed: "2026-11-22" }], complexity: 2 },
      ],
      formula: String.raw`d_k(v) = \min\Big(d_{k-1}(v),\ \min_{(u,v)} \big(d_{k-1}(u) + w(u, v)\big)\Big), \qquad O(nm)`,
      text: "For a directed graph with n vertices, m edges and arbitrary real edge lengths, n − 1 rounds of relaxing all edges compute the distances from a source in time O(nm) if no negative cycle is reachable, and one more round detects such a cycle.",
      concepts: ["shortest-path-problem", "gr:directed-graph"],
      year: 1958, people: ["l-r-ford-jr", "richard-bellman", "edward-f-moore"] },
    { id: "minimum-spanning-tree-algorithms", name: "Kruskal's and Prim's algorithms", kind: "theorem", types: ["existence", "estimate"], importance: 3, statementComplexity: 2, subarea: "68R10", field: [68, 5], msc: ["68R", "05C"], msc5: "68R10",
      proofs: [
        { id: "minimum-spanning-tree-algorithms/cut-property", name: "Cut property", year: "19XX", yearNote: "Earliest source not determined.", premises: ["gr:tree-characterization"], methods: ["exchange-argument"], idea: "For every partition of the vertices, a lightest edge crossing it lies in some minimum spanning tree: exchanging it with the crossing edge on the cycle it closes in a minimum spanning tree does not increase the weight. Both algorithms only add such edges, Kruskal for the cut between components of the current forest, Prim for the cut around the current tree.", complexity: 2 },
        { id: "minimum-spanning-tree-algorithms/greedy-on-the-graphic-matroid", name: "Greedy algorithm on the graphic matroid", year: "19XX", yearNote: "Rado (1957); Edmonds (1971).", premises: ["opt:greedy-matroid"], idea: "The forests of a graph are the independent sets of its graphic matroid, and Kruskal's algorithm is the greedy algorithm on it.", complexity: 3, specialCaseOf: "opt:greedy-matroid" },
      ],
      formula: String.raw`w(T) = \min_{T'} w(T'), \qquad O(m \log n)`,
      text: "For a connected graph with real edge weights, Kruskal's algorithm (add the edges in order of increasing weight unless they close a cycle) and Prim's algorithm (grow one tree by the lightest edge leaving it) both return a minimum spanning tree, in time O(m log n). Borůvka gave the first such algorithm (1926).",
      short: "For a connected graph with real edge weights, Kruskal's and Prim's algorithms both return a minimum spanning tree, in time O(m log n).",
      concepts: ["gr:spanning-tree", "gr:connected-graph", "cc:running-time"],
      year: 1956, yearNote: "Jarník (1930) found the algorithm now named after Prim; Kruskal (1956) published his algorithm and also described Jarník's; Prim (1957) and Dijkstra (1959) rediscovered Jarník's algorithm. Borůvka (1926) gave another algorithm.", people: ["vojtech-jarnik", "joseph-kruskal"] },
    { id: "karger-min-cut", name: "Karger's minimum cut algorithm", kind: "theorem", types: ["estimate", "existence"], importance: 2, statementComplexity: 2, subarea: "68W20", field: [68, 5], msc: ["68W", "05C"], msc5: "68W20",
      proofs: [
        { id: "karger-min-cut/surviving-contractions", name: "Probability that a minimum cut survives", premises: [], fromDefinitions: true, idea: "If the minimum cut has k edges, every vertex has degree at least k, so a random edge lies in the cut with probability at most $2/n$. Multiplying the conditional survival probabilities over the $n - 2$ contractions gives at least $\\prod(1 - 2/(n - i)) = 2/(n(n - 1))$.", complexity: 2 },
      ],
      formula: String.raw`\Pr(\text{a fixed minimum cut survives}) \ge \binom{n}{2}^{-1}`,
      text: "Contracting uniformly random edges of a connected multigraph with n vertices until two vertices remain returns a given minimum cut with probability at least 1/binom(n, 2); so O(n<sup>2</sup> log n) repetitions find a minimum cut with high probability, and a graph has at most binom(n, 2) minimum cuts.",
      concepts: ["minimum-cut", "gr:graph"],
      year: 1993, yearNote: "Karger and Stein (1996) gave the faster recursive version.", people: ["david-karger"] },
    { id: "quicksort-expected-time", name: "Expected running time of randomized quicksort", kind: "theorem", types: ["formula", "asymptotics"], importance: 2, statementComplexity: 2, subarea: "68P10", field: [68], msc: ["68P", "68W"], msc5: "68P10",
      proofs: [
        { id: "quicksort-expected-time/pairwise-comparisons", name: "Counting the comparisons of each pair", year: "19XX", yearNote: "Later textbook proof with indicator variables for pairs (e.g. Motwani and Raghavan 1995); Hoare (1962) gave the first analysis by a recurrence.", premises: ["pr:linearity-of-expectation"], idea: "The i-th and j-th smallest elements are compared exactly when one of them is the first pivot chosen among the $j - i + 1$ elements between them, which has probability $2/(j - i + 1)$. Summing over all pairs by linearity of expectation gives $2(n + 1)H_{n} - 4n$.", complexity: 2 },
      ],
      formula: String.raw`\mathbb E[C_n] = 2(n + 1) H_n - 4n = 2 n \ln n + O(n)`,
      text: "Quicksort with uniformly random pivots sorts n distinct elements with an expected number of comparisons 2(n + 1)H<sub>n</sub> − 4n ≈ 1.39 n log<sub>2</sub> n, within a constant factor of the lower bound for comparison sorting; in the worst case it needs binom(n, 2) comparisons.",
      concepts: ["comparison-sort", "cc:running-time"],
      year: 1962, people: ["tony-hoare"] },
    { id: "yao-minimax-principle", name: "Yao's minimax principle", kind: "theorem", types: ["formula"], importance: 2, statementComplexity: 3, subarea: "68W20", field: [68, 91], msc: ["68W", "91A"], msc5: "68W20",
      proofs: [
        { id: "yao-minimax-principle/von-neumann-minimax", name: "Von Neumann's minimax theorem for the algorithm–input game", premises: ["gm:minimax-theorem"], idea: "Consider the zero-sum game in which one player chooses a deterministic algorithm, the other an input, and the payoff is the cost. A randomized algorithm is a mixed strategy of the first player, and by the minimax theorem its worst-case expected cost is at least the best expected cost of a deterministic algorithm against any fixed input distribution.", originalPaper: [{ authors: "Andrew Yao", title: "Proceedings of the 18th IEEE Symposium on Foundations of Computer Science (FOCS)", where: "222–227", year: 1977, url: "https://doi.org/10.1109/SFCS.1977.24", accessed: "2026-11-22" }], complexity: 2 },
      ],
      formula: String.raw`\max_{x} \mathbb E[c(R, x)] \ge \min_{A} \mathbb E_{x \sim \mu}[c(A, x)]`,
      text: "For a problem with finitely many inputs and deterministic algorithms, the worst-case expected cost of the best randomized algorithm equals the largest, over input distributions μ, of the expected cost of the best deterministic algorithm on μ; so lower bounds for randomized algorithms follow from lower bounds against one input distribution.",
      concepts: ["cc:probabilistic-turing-machine", "cc:running-time"],
      year: 1977, people: ["andrew-yao"] },
    { id: "greedy-set-cover", name: "Greedy approximation of set cover", kind: "theorem", types: ["existence", "estimate"], importance: 2, statementComplexity: 2, subarea: "68W25", field: [68, 90], msc: ["68W", "90C"], msc5: "68W25",
      proofs: [
        { id: "greedy-set-cover/charging-scheme", name: "Charging each element its share", premises: [], fromDefinitions: true, idea: "When the greedy algorithm picks a set covering k new elements, charge $1/k$ to each of them. While r elements are uncovered, some set of the optimal cover with OPT sets covers at least r/OPT of them, so the element covered at that time is charged at most OPT/r; summing over $r = n$, …, 1 gives OPT · H<sub>n</sub>.", complexity: 2 },
      ],
      formula: String.raw`\mathrm{ALG} \le H_n\, \mathrm{OPT} \le (\ln n + 1)\, \mathrm{OPT}`,
      text: "The greedy algorithm, which repeatedly picks the set covering the most uncovered elements, finds a cover of a universe of n elements using at most H<sub>n</sub> ≤ ln n + 1 times the minimum number of sets. Feige (1998) showed that (1 − ε) ln n cannot be achieved in polynomial time unless NP has slightly superpolynomial algorithms; Dinur and Steurer (2014) under P ≠ NP.",
      concepts: ["set-cover-problem", "approximation-algorithm"],
      year: 1974, people: ["david-s-johnson", "laszlo-lovasz", "vaclav-chvatal"] },
    { id: "arora-euclidean-tsp", name: "Arora's approximation scheme for the Euclidean TSP", kind: "theorem", types: ["existence", "estimate"], importance: 2, statementComplexity: 2, subarea: "68W25", field: [68, 90], msc: ["68W", "90C"], msc5: "68W25",
      proofs: [
        { id: "arora-euclidean-tsp/shifted-quadtree", name: "Randomly shifted quadtree with portals", premises: ["pr:linearity-of-expectation"], methods: ["opt:dynamic-programming", "co:probabilistic-method"], idea: "Dissect a bounding square into a quadtree with a random shift and put few portals on the boundary of each cell. A structure theorem shows that, in expectation over the shift, some tour crossing each cell boundary only at portals and few times is within $1 + \\varepsilon$ of the optimum; dynamic programming over the cells finds the best such tour.", complexity: 4 },
      ],
      formula: String.raw`\mathrm{ALG} \le (1 + \varepsilon)\, \mathrm{OPT}, \qquad n (\log n)^{O(1/\varepsilon)}`,
      text: "For every ε > 0 a tour through n points in the Euclidean plane of length at most (1 + ε) times the optimum can be computed in time n(log n)<sup>O(1/ε)</sup>, so the Euclidean TSP has a PTAS, unlike the metric TSP (Arora 1996, Mitchell independently; Gödel Prize 2010).",
      concepts: ["cc:traveling-salesman-problem", "ptas"],
      year: 1996, people: ["sanjeev-arora", "joseph-s-b-mitchell"] },
    { id: "universal-hashing", name: "Universal hashing", kind: "theorem", types: ["estimate"], importance: 2, statementComplexity: 2, subarea: "68P05", field: [68], msc: ["68P"], msc5: "68P05",
      proofs: [
        { id: "universal-hashing/expected-collisions", name: "Expected number of collisions", premises: ["pr:linearity-of-expectation"], idea: "For a fixed key x, the expected number of other stored keys colliding with x is the sum over them of the collision probability, at most $1/m$ each, by linearity of expectation; with $n \\le m$ keys the expected chain length is at most 2. For h(x) = ((ax + b) mod p) mod m the collision probability of two keys is at most $1/m$, because (ax + b, ay + b) is uniform on pairs of distinct residues.", originalPaper: [{ authors: "J. Lawrence Carter and Mark N. Wegman", title: "Universal Classes of Hash Functions", journal: "Journal of Computer and System Sciences", volume: "18", pages: "143–154", year: 1979, url: "https://doi.org/10.1016/0022-0000(79)90044-8", accessed: "2026-11-22" }], complexity: 2 },
      ],
      formula: String.raw`\Pr_h\big(h(x) = h(y)\big) \le \frac{1}{m}, \qquad \mathbb E[\text{chain length}] \le 1 + \frac{n}{m}`,
      text: "For a universal family of hash functions into m buckets, such as h<sub>a,b</sub>(x) = ((ax + b) mod p) mod m for a prime p, a hash table with chaining storing n keys has expected chain length at most 1 + n/m for every fixed set of keys, so dictionary operations take expected constant time when n = O(m).",
      concepts: ["universal-hash-family", "ent:congruence"],
      year: 1979, people: ["j-lawrence-carter", "mark-n-wegman"] },
    { id: "union-find-ackermann", name: "Tarjan's analysis of union–find", kind: "theorem", types: ["asymptotics"], importance: 2, statementComplexity: 3, subarea: "68P05", field: [68], msc: ["68P", "68W"], msc5: "68P05",
      proofs: [
        { id: "union-find-ackermann/rank-potential", name: "Potential function on ranks", year: "1990/2001", yearNote: "Later textbook proof with a potential function on ranks (Cormen, Leiserson, Rivest and Stein 2001); the first proof was given by Tarjan in 1975.", premises: [], methods: ["amortized-analysis"], fromDefinitions: true, idea: "Union by rank keeps ranks logarithmic and makes few vertices have large rank. Group the nodes on a find path by how fast the rank grows from a node to its parent, measured by the levels of the Ackermann function; path compression increases this growth for all but $\\alpha(n)$ nodes on each path, and a potential argument bounds the total work.", complexity: 4 },
      ],
      formula: String.raw`O\big(m\, \alpha(m, n)\big)`,
      text: "A disjoint-set forest with union by rank and path compression performs any m ≥ n operations Find and Union on n elements in total time O(m α(m, n)), where α is the inverse Ackermann function (at most 4 in practice); Tarjan and Fredman–Saks showed that this is optimal.",
      concepts: ["disjoint-set-forest", "cc:ackermann-function", "cc:running-time"],
      year: 1975, yearNote: "Fredman and Saks (1989) proved the matching lower bound.", people: ["robert-tarjan"] },
    { id: "flp-impossibility", name: "FLP impossibility of asynchronous consensus", kind: "theorem", types: ["nonexistence"], importance: 3, statementComplexity: 3, subarea: "68W15", field: [68], msc: ["68W", "68M"], msc5: "68W15",
      proofs: [
        { id: "flp-impossibility/bivalent-configurations", name: "Bivalent configurations", premises: [], fromDefinitions: true, idea: "Call a configuration bivalent if both decisions are still reachable. Some initial configuration is bivalent, because neighbouring initial configurations differing in one input must differ in their decision unless the process holding it may crash. From every bivalent configuration and every pending message, a bivalent configuration is reachable in which this message has been delivered, so an adversarial scheduler keeps the system undecided forever without crashing anyone.", originalPaper: [{"authors":"Michael J. Fischer, Nancy A. Lynch and Michael S. Paterson", "title":"Impossibility of distributed consensus with one faulty process", "year":1983,"where":"Proceedings of the 2nd ACM SIGACT-SIGMOD Symposium on Principles of Database Systems (PODS '83), Atlanta, ACM", "url":"https://doi.org/10.1145/588058.588060", "accessed":"2026-11-29"},{"authors":"Michael J. Fischer, Nancy A. Lynch and Michael S. Paterson", "title":"Impossibility of distributed consensus with one faulty process", "journal":"Journal of the ACM", "volume":"32", "pages":"374–382", "year":1985,"url":"https://doi.org/10.1145/3149.214121", "accessed":"2026-11-29"}], complexity: 3 },
      ],
      formula: String.raw`t \ge 1 \text{ crash failures} \;\Rightarrow\; \text{consensus deterministically unsolvable}`,
      text: "In an asynchronous message-passing system, no deterministic protocol solves consensus (agreement, validity and termination) if even one process may crash. It explains why practical protocols (Paxos, Raft) use timeouts, randomization (Ben-Or) or failure detectors; Dijkstra Prize 2001.",
      yearNote: "Presented at the ACM Symposium on Principles of Database Systems in March 1983; the journal version appeared in J. ACM in 1985.",
      short: "In an asynchronous message-passing system in which one process may crash, no deterministic protocol solves consensus.",
      concepts: ["consensus-problem"],
      year: 1983, people: ["michael-j-fischer", "nancy-lynch", "mike-paterson"] },
    { id: "byzantine-generals-theorem", name: "Byzantine generals theorem", kind: "theorem", types: ["characterization", "estimate"], importance: 3, statementComplexity: 2, subarea: "68W15", field: [68], msc: ["68W", "68M"], msc5: "68W15",
      proofs: [
        { id: "byzantine-generals-theorem/oral-messages-and-scenarios", name: "Oral messages algorithm and scenario argument", people: ["leslie-lamport", "robert-shostak", "marshall-pease"], year: 1982, premises: [], methods: ["cc:simulation-argument"], fromDefinitions: true, idea: "Sufficiency: the recursive oral messages algorithm OM(t), in which each lieutenant relays what it heard and decides by majority, reaches agreement when $n \\ge 3t + 1$. Necessity: for $n = 3$ and $t = 1$ three executions in which a different process is faulty are indistinguishable to the honest processes but would force contradictory decisions; simulating groups of t processes reduces $n \\le 3t$ to this case.", originalPaper: [{ authors: "Leslie Lamport, Robert Shostak and Marshall Pease", title: "The Byzantine Generals Problem", journal: "ACM Transactions on Programming Languages and Systems", volume: "4", pages: "382–401", year: 1982, url: "https://doi.org/10.1145/357172.357176", accessed: "2026-11-22" }], complexity: 3 },
      ],
      formula: String.raw`n \ge 3t + 1`,
      text: "In a synchronous system of n processes, of which t may behave arbitrarily (Byzantine faults), agreement on a value is achievable with unsigned messages if and only if n ≥ 3t + 1, and it takes t + 1 rounds; with unforgeable signatures every t < n suffices.",
      yearNote: "Pease, Shostak and Lamport proved the bound n ≥ 3t + 1 in 1980 (Reaching agreement in the presence of faults, J. ACM 27, 228–234); Lamport, Shostak and Pease named the problem and gave the oral messages algorithm in 1982.",
      short: "If t of n synchronous processes may be Byzantine, unsigned agreement is possible iff n ≥ 3t + 1, taking t + 1 rounds; with signatures any t < n works.",
      concepts: ["consensus-problem", "it:digital-signature-scheme"],
      year: 1980, people: ["marshall-pease", "robert-shostak", "leslie-lamport"] },
    // ------------------------------------------------------------ B119 (Wikipedia list of theorems), 9 November 2026
    { id: "akra-bazzi-theorem", name: "Akra–Bazzi theorem", kind: "theorem", types: ["asymptotics"], importance: 2, statementComplexity: 3, subarea: "68W40", field: [68], msc: ["68W"], msc5: "68W40",
      proofs: [
        { id: "akra-bazzi-theorem/substitution", name: "Substitution with the integral", premises: ["ana:intermediate-value-theorem"], idea: "The function $p \\mapsto \\Sigma a_{i}b_{i}^{p}$ is continuous and strictly decreasing from $\\infty$ to 0, so a unique p with value 1 exists (intermediate value theorem). One then proves the upper and lower bounds by induction on x (substitution method), inserting the guess $x^{p}(1 + \\int_{1}^{x} g(u)/u^{p+1} du)$ into the recurrence; the polynomial growth condition on g and the smallness of the perturbations $h_{i}$ control the error terms.", originalPaper: [{ authors: "Mohamad Akra and Louay Bazzi", title: "On the solution of linear recurrence equations", journal: "Computational Optimization and Applications", volume: "10", pages: "195–210", year: 1998, url: "https://doi.org/10.1023/A:1018373005182", accessed: "2026-11-22" }], complexity: 3 },
      ],
      formal: [
        { system: "lean", library: "mathlib", level: "complete", decl: "AkraBazziRecurrence.isBigO_asympBound", links: [{ kind: "statement", url: "https://leanprover-community.github.io/mathlib4_docs/Mathlib/Computability/AkraBazzi/AkraBazzi.html#AkraBazziRecurrence.isBigO_asympBound" }], source: { work: "Mathlib", url: "https://leanprover-community.github.io/1000.html#Q420714", loc: "docs/1000.yaml" }, accessed: "2026-11-15" },
        { system: "isabelle", library: "afp", level: "complete", decl: "Akra_Bazzi", links: [{ kind: "statement", url: "https://isa-afp.org/entries/Akra_Bazzi.html" }], source: { work: "AFP", url: "https://isa-afp.org/entries/Akra_Bazzi.html" }, accessed: "2026-11-15" },
      ],
      formula: String.raw`T(x) = \Theta\Bigl( x^p \Bigl( 1 + \int_1^x \frac{g(u)}{u^{p+1}}\, du \Bigr) \Bigr),\quad \sum_i a_i b_i^p = 1`,
      text: "Let T(x) = g(x) + Σ<sub>i=1</sub><sup>k</sup> a<sub>i</sub>T(b<sub>i</sub>x + h<sub>i</sub>(x)) for large x, with a<sub>i</sub> > 0, 0 < b<sub>i</sub> < 1, perturbations h<sub>i</sub>(x) = O(x/log<sup>2</sup> x) and g of polynomial growth. Then T has the asymptotic order shown. It generalises the master theorem to unequal subproblem sizes.",
      concepts: ["divide-and-conquer-recurrence", "ana:asymptotic-notation"],
      year: 1998, people: ["mohamad-akra", "louay-bazzi"], tags: { wiki: true, "thousand-plus": true } },
    { id: "cap-theorem", name: "CAP theorem", kind: "theorem", types: ["nonexistence"], importance: 2, statementComplexity: 2, subarea: "68M14", field: [68], msc: ["68M"], msc5: "68M14",
      proofs: [
        { id: "cap-theorem/partition-argument", name: "Partition argument", premises: [], fromDefinitions: true, idea: "Split the nodes into two groups between which all messages are lost. A write to one group must complete (availability), and a subsequent read from the other group must also return (availability) without having received any message about the write; it therefore returns the old value, which violates linearizability (consistency).", originalPaper: [{ authors: "Seth Gilbert and Nancy Lynch", title: "Brewer's conjecture and the feasibility of consistent, available, partition-tolerant web services", journal: "ACM SIGACT News", volume: "33", pages: "51–59", year: 2002, url: "https://doi.org/10.1145/564585.564601", accessed: "2026-11-22" }], complexity: 1 },
      ],
      formula: String.raw`\neg (C \wedge A \wedge P)`,
      text: "No distributed data store in an asynchronous network can guarantee at the same time consistency (every read sees the most recent write: linearizability), availability (every request to a non-failing node gets a response) and partition tolerance (operation continues when messages between nodes are lost). Conjectured by Brewer (2000) and proved in this formal sense by Gilbert and Lynch (2002).",
      concepts: ["linearizability"],
      year: 2002, tags: { wiki: true, "thousand-plus": true }, yearNote: "Eric Brewer stated it as a conjecture in 2000.", people: ["seth-gilbert", "nancy-lynch"] },
    { id: "codd-theorem", name: "Codd's theorem", kind: "theorem", types: ["characterization"], importance: 1, statementComplexity: 3, subarea: "68P15", field: [68], msc: ["68P"], msc5: "68P15",
      proofs: [
        { id: "codd-theorem/structural-induction", name: "Translations by structural induction", premises: [], fromDefinitions: true, idea: "Each operation of the relational algebra (selection, projection, product, union, difference, renaming) is expressed by a formula of the relational calculus, by induction on the algebra expression. Conversely, a domain-independent formula is translated by induction on its structure, with the active domain built from the relations by projections and unions, conjunction by products and selection, negation by difference, and existential quantification by projection.", complexity: 3 },
      ],
      formula: String.raw`\text{relational algebra} \equiv \text{safe relational calculus}`,
      text: "The relational algebra and the domain-independent (safe) relational calculus, that is first-order logic over the relations of a database, define exactly the same queries. It is the basis of the declarative query language SQL.",
      concepts: ["relational-algebra", "lo:formula"],
      year: 1972, people: ["edgar-f-codd"], tags: { wiki: true, "thousand-plus": true } },
    { id: "no-free-lunch-theorem", name: "No free lunch theorem", kind: "theorem", types: ["formula"], importance: 2, statementComplexity: 2, subarea: "68T20", field: [68], msc: ["68T"], msc5: "68T20",
      proofs: [
        { id: "no-free-lunch-theorem/induction-on-evaluations", name: "Induction on the evaluations", premises: [], fromDefinitions: true, idea: "Under the uniform distribution on all functions f : $X \\to Y$ the values of f at points not yet visited are independent and uniform on Y, whatever the values seen so far. By induction on m, the next observed value is uniform and independent of the history for every algorithm that never revisits a point, so the sequence of observed values has the same distribution for all algorithms.", originalPaper: [{ authors: "David Wolpert and William G. Macready", title: "No Free Lunch Theorems for Optimization", journal: "IEEE Transactions on Evolutionary Computation", volume: "1", pages: "67–82", year: 1997, url: "https://doi.org/10.1109/4235.585893", accessed: "2026-11-22" }], complexity: 2 },
      ],
      formula: String.raw`\sum_f P(d_m^y \mid f, m, a_1) = \sum_f P(d_m^y \mid f, m, a_2)`,
      text: "For finite sets X and Y, any two black-box algorithms that search for an optimum of f : X → Y without revisiting points have the same performance when averaged over all functions f: the number of times each sequence d<sub>m</sub><sup>y</sup> of m observed values occurs, summed over all f, is independent of the algorithm. An algorithm is better than another only on a restricted class of problems.",
      concepts: ["pr:uniform-distribution", "pr:independent-random-variables"],
      year: 1997, people: ["david-wolpert", "william-g-macready"], tags: { wiki: true, "thousand-plus": true } },
    { id: "structured-program-theorem", name: "Structured program theorem", kind: "theorem", types: ["structure", "existence"], importance: 2, statementComplexity: 2, subarea: "68N15", field: [68], msc: ["68N"], msc5: "68N15",
      proofs: [
        { id: "structured-program-theorem/program-counter", name: "Program counter in one loop", year: "19XX", yearNote: "Folk proof; Cooper (1967); Harel (1980).", premises: [], fromDefinitions: true, idea: "Number the boxes of the flowchart and introduce an extra variable holding the number of the next box. The whole program becomes one while loop, running as long as this variable is not the exit number, whose body is a chain of if-statements that execute the box with the current number and set the variable to its successor.", complexity: 2 },
        { id: "structured-program-theorem/kleene-normal-form", name: "Via Kleene's normal form", year: "19XX", yearNote: "Harel (1980).", premises: ["cc:kleene-normal-form"], idea: "A flowchart computes a partial recursive function, and Kleene's normal form U(${\\mu}y$ $T(e, x, y)$) uses a single unbounded search; computing the primitive recursive parts with bounded loops and the search with one while loop gives a structured program for the same function (input–output equivalence).", complexity: 3 },
      ],
      formula: String.raw`\text{flowchart} \equiv \text{sequence} + \text{if-then-else} + \text{while}`,
      text: "Every program given by a flowchart (with arbitrary jumps) can be transformed into an equivalent program that uses only sequential composition, selection (if-then-else) and iteration (while loops), with at most one additional variable. It is the theoretical basis of structured programming without goto.",
      concepts: ["cc:computable-function"],
      year: 1966, people: ["corrado-bohm", "giuseppe-jacopini"], tags: { wiki: true, "thousand-plus": true } },
    { id: "universal-approximation-theorem", name: "Universal approximation theorem", kind: "theorem", types: ["existence"], importance: 3, statementComplexity: 3, subarea: "68T07", field: [68], msc: ["68T"], msc5: "68T07",
      proofs: [
        { id: "universal-approximation-theorem/cybenko-hahn-banach", name: "Duality", yearNote: "Announced in a technical report in 1988.", originalPaper: [{"authors":"G. Cybenko", "title":"Approximation by superpositions of a sigmoidal function", "journal":"Mathematics of Control, Signals, and Systems", "volume":"2", "pages":"303–314", "year":1989,"url":"https://doi.org/10.1007/BF02551274", "accessed":"2026-11-29"}], methods: ["fa:separation-argument"], premises: ["fa:hahn-banach-theorem", "ana:riesz-markov-kakutani", "pr:uniqueness-of-characteristic-function"], idea: "If the networks were not dense in $C(K)$, the Hahn–Banach theorem would give a non-zero continuous functional vanishing on them, represented by a signed measure $\\mu$ (Riesz). Then $\\int\\sigma(w \\cdot x + b)$ $d\\mu(x) = 0$ for all w, b; for a sigmoidal $\\sigma$ this forces the integrals of all half-space indicators to vanish, hence all Fourier transforms of the projections of $\\mu$, and by the uniqueness of the Fourier transform of measures $\\mu = 0$.", complexity: 4, year: 1989, people: ["george-cybenko"] },
        { id: "universal-approximation-theorem/stone-weierstrass", name: "Trigonometric networks and Stone–Weierstrass", originalPaper: [{"authors":"Kurt Hornik, Maxwell Stinchcombe and Halbert White", "title":"Multilayer feedforward networks are universal approximators", "journal":"Neural Networks", "volume":"2", "pages":"359–366", "year":1989,"url":"https://doi.org/10.1016/0893-6080(89)90020-8", "accessed":"2026-11-29"}], premises: ["fa:stone-weierstrass"], idea: "Networks with cosine activation span an algebra of continuous functions that separates points and contains the constants (products of cosines are sums of cosines), so they are dense by the Stone–Weierstrass theorem; each cosine on a bounded interval is uniformly approximated by sums of shifted sigmoids, a one-dimensional statement.", complexity: 3, year: 1989, people: ["kurt-hornik", "maxwell-stinchcombe", "halbert-white"] },
      ],
      formal: [
        { system: "isabelle", library: "afp", level: "complete", decl: "Sigmoid_Universal_Approximation", links: [{ kind: "statement", url: "https://isa-afp.org/entries/Sigmoid_Universal_Approximation.html" }], source: { work: "AFP", url: "https://isa-afp.org/entries/Sigmoid_Universal_Approximation.html" }, accessed: "2026-11-15" },
      ],
      formula: String.raw`\Bigl\| f - \sum_{j=1}^N \alpha_j\, \sigma(w_j \cdot x + b_j) \Bigr\|_{\infty, K} < \varepsilon`,
      text: "Let σ be a continuous activation function that is not a polynomial (Cybenko 1989: sigmoidal). For every continuous function f on a compact set K ⊆ ℝ<sup>n</sup> and every ε > 0 there is a feed-forward neural network with one hidden layer, a finite sum as shown, that approximates f uniformly on K within ε (Leshno, Lin, Pinkus and Schocken 1993 for general σ). It says nothing about the number N of neurons needed or about learning them.",
      short: "For continuous non-polynomial σ, sums Σ α<sub>j</sub> σ(w<sub>j</sub> · x + b<sub>j</sub>) approximate every continuous function on a compact K ⊆ ℝ<sup>n</sup> uniformly within any ε > 0.",
      concepts: ["neural-network", "fa:continuous-function-space", "top:compact-space"],
      year: 1989, tags: { wiki: true, "thousand-plus": true }, yearNote: "Cybenko announced the theorem in a technical report in 1988; Funahashi (1989) and Hornik, Stinchcombe and White (1989) gave independent proofs. Leshno, Lin, Pinkus and Schocken (1993) proved the form for every non-polynomial activation.", people: ["george-cybenko", "kurt-hornik", "maxwell-stinchcombe", "halbert-white"] },
    { id: "ugly-duckling-theorem", name: "Ugly duckling theorem", kind: "theorem", types: ["formula"], importance: 1, statementComplexity: 1, subarea: "68T10", field: [68], msc: ["68T"], msc5: "68T10",
      proofs: [
        { id: "ugly-duckling-theorem/counting-predicates", name: "Counting predicates", premises: [], fromDefinitions: true, idea: "Predicates on a set of n objects correspond to subsets. The subsets containing two given distinct objects are the subsets of the remaining $n - 2$ objects together with both, so there are $2^{n-2}$ of them, independently of which two objects are chosen.", originalPaper: [{ authors: "Satosi Watanabe", title: "Knowing and Guessing: A Quantitative Study of Inference and Information", publisher: "Wiley", place: "New York", year: 1969, url: "https://archive.org/details/knowingguessingq0000wata", accessed: "2026-11-22" }], complexity: 1 },
      ],
      formula: String.raw`\#\{ A \subseteq S : x, y \in A \} = 2^{n-2}`,
      text: "If all Boolean predicates on a finite set of n objects count equally, then any two distinct objects share exactly the same number of predicates, 2<sup>n−2</sup>; so an ugly duckling is as similar to a swan as two swans are to each other. Classification therefore requires a choice or weighting of features (a bias).",
      concepts: ["st:power-set", "st:subset"],
      year: 1969, people: ["satoshi-watanabe"], tags: { wiki: true, "thousand-plus": true } },
    { id: "fundamental-theorem-statistical-learning", name: "Fundamental theorem of statistical learning", kind: "theorem", types: ["characterization", "asymptotics"], importance: 3, statementComplexity: 3, subarea: "68T05", field: [68], msc: ["68T", "68Q"], msc5: "68T05",
      proofs: [
        { id: "fundamental-theorem-statistical-learning/uniform-convergence-and-shattering", name: "Uniform convergence and a large shattered set", premises: ["pr:vapnik-chervonenkis-theorem"], idea: "If the VC dimension d is finite, the Vapnik–Chervonenkis theorem applied to the class of error sets {(x, y) : $h(x) \\ne y$}, which has the same VC dimension, gives uniform convergence of empirical to true risks. Hence every learner that minimizes the empirical risk is within $\\varepsilon$ of the best classifier in H with probability $1 - \\delta$ once the sample size is of order $(d + \\log(1/\\delta))/\\varepsilon^{2}$. If H shatters arbitrarily large sets, take the uniform distribution on a shattered set of 2m points labelled by a uniformly random classifier from H: a learner that has seen m examples guesses each unseen label correctly only with probability $1/2$, so its expected error is at least $1/4$, and no sample size suffices.", originalPaper: [{"authors":"Anselm Blumer, Andrzej Ehrenfeucht, David Haussler, Manfred K. Warmuth", "title":"Learnability and the Vapnik-Chervonenkis Dimension", "journal":"Journal of the Association for Computing Machinery", "volume":"36", "pages":"929–965", "year":1989,"url":"https://doi.org/10.1145/76359.76371", "accessed":"2026-11-29"}], complexity: 3, year: 1989, people: ["anselm-blumer", "andrzej-ehrenfeucht", "david-haussler", "manfred-k-warmuth"] },
      ],
      formula: String.raw`\operatorname{VCdim}(\mathcal H) = d < \infty \;\Longleftrightarrow\; m_{\mathcal H}(\varepsilon, \delta) = \Theta\Big(\frac{d + \log(1/\delta)}{\varepsilon^2}\Big)`,
      text: "For a class H of classifiers X → {0, 1} the following are equivalent: H has finite VC dimension d; empirical risks converge to the true risks uniformly over H, with a sample size that does not depend on the distribution (uniform convergence property); every algorithm that minimizes the empirical risk learns H in the agnostic PAC sense; H is agnostically PAC learnable; H is PAC learnable. In that case the number of examples needed to come within ε of the best classifier in H with probability at least 1 − δ is of the order shown, up to constant factors. Learnability is thus a combinatorial property of the class.",
      short: "For a class of binary classifiers, finite VC dimension, uniform convergence, ERM learnability and (agnostic) PAC learnability are equivalent.",
      concepts: ["pac-learnability", "vc-dimension"],
      year: 1989, people: ["vladimir-vapnik", "alexey-chervonenkis", "anselm-blumer", "andrzej-ehrenfeucht", "david-haussler", "manfred-k-warmuth"] },

    // ------------------------------------------------------------ 68N18 Inductive data types (B319, 15 November 2026)
    { id: "inductive-type-constructors-invertible", name: "The constructors of an inductive data type are invertible", kind: "theorem", types: ["structure", "uniqueness"], importance: 1, statementComplexity: 3, subarea: "68N18", field: [68, 18], msc: ["68N", "18C"], msc5: "68N18",
      proofs: [
        { id: "inductive-type-constructors-invertible/lambek-s-lemma", name: "Lambek's lemma", premises: ["ct:lambek-lemma"], idea: "The constructors together form the structure map $\\alpha$ : $F({\\mu}F) \\to {\\mu}F$ of the initial algebra, and Lambek's lemma says that the structure map of an initial algebra is an isomorphism. Its inverse, defined by a fold, is pattern matching: every value is built by exactly one constructor from uniquely determined arguments.", complexity: 2, refs: [{ work: "Lambek1968", access: "memory" }, { work: "nLabInitialAlgebra", access: "memory" }] },
      ],
      formula: String.raw`\alpha : F(\mu F) \xrightarrow{\ \sim\ } \mu F`,
      text: "The constructors of an inductive data type, taken together, are a bijection from F(μF) onto μF: every value is obtained by exactly one constructor, and from exactly one argument. For lists, every list is either empty or a unique cons a :: l; for the natural numbers, ℕ ≅ 1 + ℕ. This justifies definitions by pattern matching on the constructors.",
      concepts: ["inductive-data-type", "ct:isomorphism"],
      year: 1968, people: ["joachim-lambek"] },
    { id: "fold-fusion-law", name: "Fusion law for folds", aliases: ["fold fusion"], kind: "theorem", types: ["formula"], importance: 2, statementComplexity: 3, subarea: "68N18", field: [68, 18], msc: ["68N", "18C"], msc5: "68N18",
      proofs: [
        { id: "fold-fusion-law/uniqueness-of-the-algebra-map", name: "Uniqueness of the algebra morphism out of the initial algebra", premises: [], fromDefinitions: true, methods: ["ct:universal-property-argument"], idea: "If h is an algebra morphism from $(B, \\beta)$ to $(C, \\gamma)$, then h ∘ fold $\\beta$ is a composite of algebra morphisms from the initial algebra $({\\mu}F, \\alpha)$ to $(C, \\gamma)$. By initiality there is only one such morphism, namely fold $\\gamma$.", complexity: 1, refs: [{ work: "Malcolm1990", access: "memory" }, { work: "MFP1991", access: "memory" }, { work: "BdM1997", access: "memory" }] },
      ],
      formula: String.raw`h \circ \beta = \gamma \circ F h \;\Rightarrow\; h \circ \mathrm{fold}\,\beta = \mathrm{fold}\,\gamma`,
      text: "If h : B → C is a morphism of F-algebras from β to γ, then h after the fold of β is the fold of γ. The law merges a fold with a following function into a single fold and is the basic rule of the calculational style of functional programming (Malcolm 1990; Meijer, Fokkinga and Paterson 1991; Bird and de Moor, Algebra of Programming, 1997).",
      concepts: ["fold-catamorphism", "ct:f-algebra"],
      year: 1990, yearNote: "Meijer, Fokkinga and Paterson (1991) made it widely known.", people: ["grant-malcolm"] },
    { id: "polynomial-data-types-exist", name: "Polynomial data types exist", kind: "theorem", types: ["existence", "structure"], importance: 2, statementComplexity: 3, subarea: "68N18", field: [68, 18], msc: ["68N", "18C"], msc5: "68N18",
      proofs: [
        { id: "polynomial-data-types-exist/adamek-s-theorem", name: "Adámek's theorem", premises: ["ct:adamek-theorem"], idea: "Sets have an initial object (the empty set) and colimits of chains (increasing unions). A polynomial functor, built from constants, the identity, finite products and coproducts, preserves colimits of chains, because an element of F applied to a union involves only finitely many elements and so lies in F applied to one member of the chain. Adámek's theorem gives the initial algebra as the union of $F^{n}(\\emptyset)$: the values built with at most n nested constructors.", complexity: 3, refs: [{ work: "Adamek1974", access: "memory" }, { work: "nLabInitialAlgebra", access: "memory" }] },
      ],
      formula: String.raw`\mu F = \textstyle\bigcup_{n} F^n(\emptyset)`,
      text: "Every functor F on sets built from constant sets and the identity by finite products and finite coproducts (a polynomial functor, describing the constructors of a data type) has an initial algebra, the set of finite trees whose nodes are labelled by constructors. So every inductive data type of this form, such as the natural numbers, lists and finite trees, exists, and its values are exactly the finite constructor terms.",
      concepts: ["inductive-data-type", "ct:category-of-sets", "ct:functor"],
      year: 1974, yearNote: "Goguen, Thatcher, Wagner and Wright (1977) developed initial algebra semantics.", people: ["jiri-adamek"] },

    // ------------------------------------------------------------ 68P25 Encryption and number-theoretic hardness (B319, 15 November 2026)
    { id: "pseudorandom-one-time-pad", name: "The pseudorandom one-time pad has indistinguishable encryptions", kind: "theorem", types: ["property"], importance: 2, statementComplexity: 3, subarea: "68P25", field: [68, 94], msc: ["68P", "94A"], msc5: "68P25",
      proofs: [
        { id: "pseudorandom-one-time-pad/reduction-to-the-generator", name: "Reduction to the generator via the true one-time pad", premises: ["it:one-time-pad-perfect-secrecy", "hybrid-argument"], methods: ["hybrid-argument-method"], idea: "Compare the four hybrids $G(k) \\oplus m_{0}$, $U \\oplus m_{0}$, $U \\oplus m_{1}$ and $G(k) \\oplus m_{1}$, with U uniform. The middle two have the same distribution because the true one-time pad is perfectly secret. A distinguisher between neighbouring hybrids $G(k) \\oplus m_{b}$ and $U \\oplus m_{b}$ becomes a distinguisher of $G(k)$ from U by first adding $m_{b}$; so by the hybrid argument the advantage of any adversary is at most twice the negligible advantage against the generator.", complexity: 2, refs: [{ work: "KL2014", access: "memory", loc: "Theorem 3.18" }] },
      ],
      formula: String.raw`\mathrm{Enc}_k(m) = G(k) \oplus m`,
      text: "If G is a pseudorandom generator stretching n bits to ℓ(n) bits, then encrypting messages of length ℓ(n) by adding G(k) bitwise, for a uniformly random key k of length n, gives indistinguishable encryptions against an eavesdropper. The key is shorter than the message, which Shannon's bound forbids for perfect secrecy; the price is security only against efficient adversaries (Katz and Lindell, Introduction to Modern Cryptography, Theorem 3.18; stream ciphers).",
      concepts: ["it:one-time-pad", "pseudorandom-generator", "indistinguishable-encryptions"],
      year: 1982, people: ["manuel-blum", "silvio-micali", "andrew-yao", "shafi-goldwasser"] },
    { id: "rabin-squaring-factoring", name: "Square roots modulo N are as hard as factoring N", kind: "theorem", types: ["characterization"], importance: 2, statementComplexity: 2, subarea: "68P25", field: [68, 11, 94], msc: ["68P", "11Y", "94A"], msc5: "68P25",
      proofs: [
        { id: "rabin-squaring-factoring/two-different-square-roots", name: "Two essentially different square roots give a factor", premises: ["ent:chinese-remainder-theorem", "ent:lagrange-polynomial-congruence", "ent:euclidean-algorithm"], idea: "For N = pq with distinct odd primes p and q, a square $y = x^{2} \\bmod N$ coprime to N has exactly four square roots ${\\pm}x$, ${\\pm}x'$: two modulo each prime, because a polynomial of degree 2 has at most two roots modulo a prime, combined by the Chinese remainder theorem. Choose x at random, give y to the square-root algorithm and get a root z; since y does not reveal which of the four roots was chosen, $z \\not\\equiv {\\pm}x$ with probability $1/2$. Then N divides $(x - z)(x + z)$ but neither factor, so the Euclidean algorithm computes $\\gcd(x - z, N)$, a prime factor of N.", complexity: 2, refs: [{ work: "Rabin1979", access: "memory" }] },
      ],
      formula: String.raw`z^2 \equiv x^2,\ z \not\equiv \pm x \pmod N \;\Rightarrow\; \gcd(x - z, N) \in \{p, q\}`,
      text: "For products N = pq of two distinct odd primes: if a probabilistic polynomial-time algorithm computes a square root of a random square modulo N with noticeable probability, then N can be factored in probabilistic polynomial time, and conversely. So squaring modulo N is a one-way function (indeed a trapdoor function, the trapdoor being p and q) if factoring is hard, the basis of Rabin's cryptosystem (Rabin 1979).",
      concepts: ["one-way-function", "ent:quadratic-residue", "cc:probabilistic-turing-machine"],
      year: 1979, people: ["michael-o-rabin"] },
    { id: "blum-micali-hard-core-bit", name: "Hard-core bit of the discrete logarithm", kind: "theorem", types: ["property"], importance: 2, statementComplexity: 3, subarea: "68P25", field: [68, 11], msc: ["68P", "11Y"], msc5: "68P25",
      proofs: [
        { id: "blum-micali-hard-core-bit/halving-the-exponent", name: "Halving the exponent with square roots", premises: ["ent:euler-criterion"], idea: "Given $y = g^{x} \\bmod p$, Euler's criterion decides whether y is a square, that is, whether x is even, which gives the lowest bit of x. If x is even, the two square roots of y are $g^{x/2}$ and $g^{x/2 + (p-1)/2}$; they are computed by a probabilistic polynomial-time square-root algorithm modulo p (Tonelli–Shanks or Berlekamp, outside these graphs), and the predicate B tells which one is $g^{x/2}$. Repeating with $g^{x/2}$ (after dividing by g when x is odd) recovers x bit by bit. An oracle that predicts B only with advantage $\\varepsilon$ is first amplified by querying it at random multiples $y{\\cdot}g^{r}$ and taking majorities.", complexity: 3, refs: [{ work: "BM1984", access: "memory" }] },
      ],
      formula: String.raw`B(x) = [\, x < (p-1)/2 \,]`,
      text: "Let p be a prime and g a primitive root modulo p. If computing discrete logarithms modulo p is hard, then the predicate B(x), which says whether x < (p − 1)/2, is a hard-core predicate of x ↦ g<sup>x</sup> mod p: it cannot be guessed from g<sup>x</sup> noticeably better than at random. Iterating x ↦ g<sup>x</sup> and outputting B gives the Blum–Micali pseudorandom generator, the first generator proved secure under a number-theoretic assumption (Blum and Micali 1984).",
      concepts: ["hard-core-predicate", "ent:discrete-logarithm", "ent:primitive-root"],
      year: 1984, people: ["manuel-blum", "silvio-micali"] },
    // B319 round 2 (part C): algorithms on strings (68W32)
    { id: "wagner-fischer", name: "Wagner–Fischer algorithm", kind: "theorem", types: ["existence", "estimate"], importance: 2, statementComplexity: 2, subarea: "68W32", field: [68], msc: ["68W"], msc5: "68W32",
      proofs: [
        { id: "wagner-fischer/prefix-recurrence", name: "Recurrence over prefixes", premises: [], methods: ["opt:dynamic-programming"], idea: "Let $D(i, j)$ be the edit distance of the prefixes $u_{1}{\\ldots}u_{i}$ and $v_{1}{\\ldots}v_{j}$. An optimal edit sequence ends by deleting $u_{i}$, inserting $v_{j}$, or substituting or keeping $u_{i}$ for $v_{j}$, which gives the recurrence shown with $D(i, 0)$ and $D(0, j)$ the costs of deleting or inserting whole prefixes. Filling the $(n + 1) \\times (m + 1)$ table row by row takes O(nm) steps, and backtracking recovers an optimal sequence.", complexity: 1, fromDefinitions: true, refs: [{ work: "WF1974", access: "memory" }] },
      ],
      formula: String.raw`D(i, j) = \min\{ D(i-1, j) + c_{\mathrm{del}},\ D(i, j-1) + c_{\mathrm{ins}},\ D(i-1, j-1) + c_{\mathrm{sub}}(u_i, v_j) \}`,
      text: "The edit distance of two words of lengths n and m, together with an optimal sequence of edit operations, can be computed in time O(nm) and space O(min(n, m)) for the value, by the recurrence shown over the prefixes (Wagner and Fischer 1974; the same recurrence appears earlier in Vintsyuk 1968 and in the Needleman–Wunsch algorithm).",
      concepts: ["edit-distance"],
      year: 1974, people: ["robert-a-wagner", "michael-j-fischer"] },
  ],
};
