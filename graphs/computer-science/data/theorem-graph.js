// 4 November 2026: all nodes with first class 68Q moved to ../../computability/ ("cc:"); the folder now covers 68P, 68R and 68W.
// Data of the theorem graph (theorems.html): theorems, lemmas, corollaries and conjectures of theoretical computer
// science, MSC 2020 68 (68P, 68Q, 68R, 68W). In English. Built on 3 November 2026.
//
// Model: every theorem has a list `proofs` of proof objects; the first is the standard textbook proof, the others are
// further proofs (see below and graphs/CLAUDE.md). `foundation: true` marks a proof that rests on theory outside these
// graphs (named in the `idea` of the proof). `area` is the five-character MSC class, as in data/concepts.js. `concepts`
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

  // areas: as in the concept graph of the folder (same sectors and colours), with 68W20 and 68R10 for theorems only
  areas: {
    "68P10": "68P10 Searching and sorting",
    "68P25": "68P25 Foundations of cryptography",
    "68R10": "68R10 Graph algorithms",
    "68W20": "68W20 Randomized algorithms and property testing",
    "68W25": "68W25 Approximation algorithms",
    "68W40": "68W40 Analysis of algorithms",
    "68P05": "68P05 Data structures",
    "68W15": "68W15 Distributed algorithms",
  },

  kinds: { axiom: "Axiom", theorem: "Theorem", lemma: "Lemma", corollary: "Corollary", conjecture: "Conjecture" },

  theorems: [
    // ------------------------------------------------------------ 68Q15 Randomness, counting and interaction
    { id: "schwartz-zippel-lemma", name: "Schwartz–Zippel lemma", kind: "lemma", importance: 2, area: "68W20", field: [68], msc: ["68W"], msc5: "68W20",
      proofs: [
        { id: "schwartz-zippel-lemma/induction-on-the-number", name: "Induction on the number of variables", premises: ["ca:polynomial-division"], methods: ["lo:mathematical-induction"], idea: "For one variable, p has at most d roots. In general write p as a polynomial in x<sub>1</sub> whose leading coefficient q in the other variables has degree d − k; either q vanishes at the random point (probability ≤ (d − k)/|S| by induction) or the remaining one-variable polynomial of degree k vanishes (probability ≤ k/|S|)." },
      ],
      formula: String.raw`\Pr_{a \in S^n}[\,p(a) = 0\,] \le \frac{d}{|S|}`,
      text: "A non-zero polynomial p of total degree d in n variables over a field vanishes at a point chosen uniformly from S<sup>n</sup>, S a finite subset of the field, with probability at most d/|S|. So polynomial identity testing lies in coRP.",
      concepts: ["cc:class-rp-zpp", "ca:polynomial-ring"],
      year: 1979, who: "Schwartz (1980); Zippel; DeMillo, Lipton (1978)" },

    // ------------------------------------------------------------ 68Q17 / 68W25 PCP and approximation
    { id: "blr-linearity-test", name: "Linearity testing (Blum–Luby–Rubinfeld)", kind: "theorem", importance: 2, area: "68W20", field: [68], msc: ["68W"], msc5: "68W20",
      proofs: [
        { id: "blr-linearity-test/fourier-analysis-over-bellare", name: "Fourier analysis over 𝔽₂ⁿ (Bellare et al.)", premises: ["apt:discrete-fourier-analysis"], methods: ["ana:fourier-method"], idea: "Write (−1)<sup>f</sup> in the Fourier basis of characters; the acceptance probability is 1/2 + 1/2 Σ f̂(S)³ ≤ 1/2 + 1/2 max f̂(S), and the largest Fourier coefficient measures the agreement with the nearest linear function." },
      ],
      formula: String.raw`\Pr_{x,y}[f(x) + f(y) = f(x+y)] \ge 1 - \varepsilon \;\Rightarrow\; \mathrm{dist}(f, \text{linear}) \le \varepsilon`,
      text: "If a function f : 𝔽<sub>2</sub><sup>n</sup> → 𝔽<sub>2</sub> passes the test f(x) + f(y) = f(x + y) for random x, y with probability 1 − ε, then f agrees with a linear function on all but an ε-fraction of the points. Three queries thus test linearity.",
      concepts: ["cc:boolean-function", "cc:pcp-verifier"],
      year: 1990, who: "Blum, Luby, Rubinfeld; Bellare, Coppersmith, Håstad, Kiwi, Sudan (1996)" },
    { id: "vertex-cover-2-approximation", name: "2-approximation for vertex cover", kind: "theorem", importance: 1, area: "68W25", field: [68], msc: ["68W"], msc5: "68W25",
      proofs: [
        { id: "vertex-cover-2-approximation/endpoints-of-a-maximal", name: "Endpoints of a maximal matching", premises: [], methods: ["co:extremal-principle", "opt:duality-certificate"], idea: "The set C of matched vertices covers every edge, since an uncovered edge could be added to the matching. Every vertex cover contains one endpoint of each of the |M| disjoint matching edges, so OPT ≥ |M|.", fromDefinitions: true },
      ],
      formula: String.raw`|C| = 2|M| \le 2\,\mathrm{OPT}`,
      text: "Taking both endpoints of the edges of a greedily built maximal matching gives a vertex cover at most twice the minimum size.",
      concepts: ["cc:vertex-cover-problem", "approximation-algorithm", "gr:matching"],
      year: 1974, who: "Gavril; Yannakakis" },
    { id: "edmonds-blossom-algorithm", name: "Edmonds' blossom algorithm", kind: "theorem", importance: 3, area: "68R10", field: [68, 5, 90], msc: ["68R", "05C", "90C"], msc5: "68R10",
      proofs: [
        { id: "edmonds-blossom-algorithm/searching-augmenting-paths", name: "Searching augmenting paths and shrinking blossoms", premises: ["gr:berge-lemma"], methods: ["gr:augmenting-paths"], idea: "By Berge's lemma a matching is maximum exactly when there is no augmenting path. The algorithm grows alternating trees from free vertices; an odd cycle (blossom) is shrunk to one vertex, an augmenting path in the shrunk graph lifts to one in the original graph, and each augmentation increases the matching." },
      ],
      formula: String.raw`O(n^2 m)`,
      text: "A maximum matching in a general graph can be found in polynomial time; a minimum-weight perfect matching as well. Edmonds' paper is also the origin of polynomial time as the notion of efficiency.",
      concepts: ["gr:matching", "gr:graph-path", "cc:class-p"],
      year: 1965, who: "Edmonds" },
    { id: "christofides-algorithm", name: "Christofides–Serdyukov algorithm", kind: "theorem", importance: 2, area: "68W25", field: [68, 90], msc: ["68W", "90C"], msc5: "68W25",
      proofs: [
        { id: "christofides-algorithm/minimum-spanning-tree-plus", name: "Minimum spanning tree plus matching on the odd vertices", premises: ["minimum-spanning-tree-algorithms", "gr:euler-hierholzer-theorem", "edmonds-blossom-algorithm"], idea: "Take a minimum spanning tree T (weight ≤ OPT) and a minimum-weight perfect matching M on its odd-degree vertices (weight ≤ OPT/2, since the optimal tour shortcut to these vertices splits into two perfect matchings). T ∪ M has all degrees even, so it has an Eulerian circuit; shortcutting repeated vertices does not increase the length by the triangle inequality." },
      ],
      formula: String.raw`\mathrm{ALG} \le \tfrac32\,\mathrm{OPT}`,
      text: "For the metric travelling salesman problem a tour of length at most 3/2 times the optimum can be found in polynomial time. Karlin, Klein and Oveis Gharan (2021) improved the factor by a tiny constant.",
      concepts: ["cc:traveling-salesman-problem", "approximation-algorithm", "gr:spanning-tree", "gr:eulerian-circuit"],
      year: 1976, who: "Christofides; Serdyukov (1978)" },
    { id: "tsp-inapproximable", name: "General TSP cannot be approximated", kind: "corollary", importance: 1, area: "68W25", field: [68], msc: ["68W"], msc5: "68W25",
      proofs: [
        { id: "tsp-inapproximable/huge-weights-on-non-edges", name: "Huge weights on non-edges", premises: ["cc:hamiltonian-cycle-np-complete"], methods: ["cc:reduction"], idea: "Give edges of G weight 1 and non-edges weight ρn + 1. If G is Hamiltonian the optimum is n, otherwise every tour costs more than ρn; a ρ-approximation would decide Hamiltonicity." },
      ],
      formula: String.raw`\mathrm{P} \ne \mathrm{NP} \;\Rightarrow\; \text{no } \rho\text{-approximation}`,
      text: "Without the triangle inequality, no polynomial-time algorithm approximates the travelling salesman problem within any constant factor ρ unless P = NP.",
      concepts: ["cc:traveling-salesman-problem", "approximation-algorithm", "cc:hamiltonian-cycle-problem"],
      year: 1976, who: "Sahni, Gonzalez" },
    { id: "knapsack-fptas", name: "FPTAS for knapsack", kind: "theorem", importance: 1, area: "68W25", field: [68], msc: ["68W"], msc5: "68W25",
      proofs: [
        { id: "knapsack-fptas/dynamic-programming-on-rounded", name: "Dynamic programming on rounded values", premises: [], methods: ["opt:dynamic-programming"], idea: "A dynamic program over the items computes, for each total value, the least weight achieving it; this is polynomial in n and the values. Scaling the values down by εv<sub>max</sub>/n and rounding makes them polynomially bounded and loses at most εOPT.", fromDefinitions: true },
      ],
      formula: String.raw`\mathrm{ALG} \ge (1 - \varepsilon)\,\mathrm{OPT},\quad O(n^3/\varepsilon)`,
      text: "The knapsack problem, though NP-hard, has a fully polynomial-time approximation scheme.",
      concepts: ["ptas", "cc:subset-sum-problem"],
      year: 1975, who: "Ibarra, Kim" },

    // ------------------------------------------------------------ 68Q25 / 68W40 / 68P10 Analysis of algorithms
    { id: "master-theorem", name: "Master theorem for divide-and-conquer recurrences", kind: "theorem", importance: 2, area: "68W40", field: [68], msc: ["68W"], msc5: "68W40",
      proofs: [
        { id: "master-theorem/summing-the-recursion-tree", name: "Summing the recursion tree level by level", premises: ["ana:geometric-series"], idea: "Level j of the recursion tree has a<sup>j</sup> nodes contributing a<sup>j</sup>f(n/b<sup>j</sup>), and there are log<sub>b</sub> n levels with n<sup>log<sub>b</sub> a</sup> leaves. In the first and third case the level sums form a geometric series dominated by the last resp. first level; in the second case all log n levels contribute equally." },
      ],
      formula: String.raw`T(n) = \Theta(n^{\log_b a}),\ \Theta(n^{\log_b a}\log n),\ \Theta(f(n))`,
      text: "For T(n) = aT(n/b) + f(n) with a ≥ 1, b > 1: T(n) = Θ(n<sup>log<sub>b</sub> a</sup>) if f grows polynomially slower than n<sup>log<sub>b</sub> a</sup>, Θ(n<sup>log<sub>b</sub> a</sup> log n) if f = Θ(n<sup>log<sub>b</sub> a</sup>), and Θ(f(n)) if f grows polynomially faster and satisfies af(n/b) ≤ cf(n) with c < 1.",
      concepts: ["divide-and-conquer-recurrence"],
      year: 1980, who: "Bentley, Haken, Saxe" },
    { id: "merge-sort-bound", name: "Merge sort runs in time O(n log n)", kind: "corollary", importance: 2, area: "68P10", field: [68], msc: ["68P"], msc5: "68P10",
      proofs: [
        { id: "merge-sort-bound/t-n-2t-n-2-o-n", name: "T(n) = 2T(n/2) + O(n)", premises: ["master-theorem"], idea: "Sorting the two halves recursively and merging them with at most n − 1 comparisons gives T(n) = 2T(n/2) + O(n), the second case of the master theorem." },
      ],
      formula: String.raw`T(n) = O(n \log n)`,
      text: "Merge sort sorts n elements with O(n log n) comparisons, matching the lower bound for comparison sorts.",
      concepts: ["comparison-sort", "divide-and-conquer-recurrence"],
      year: 1945, who: "von Neumann" },
    { id: "sorting-lower-bound", name: "Lower bound for comparison sorting", kind: "theorem", importance: 3, area: "68P10", field: [68], msc: ["68P"], msc5: "68P10",
      proofs: [
        { id: "sorting-lower-bound/height-of-a-decision-tree", name: "Height of a decision tree with n! leaves", premises: [], methods: ["adversary-argument"], idea: "The decision tree of the algorithm must have a different leaf for each of the n! orderings, and a binary tree of height h has at most 2<sup>h</sup> leaves. Finally n! ≥ (n/2)<sup>n/2</sup>, because the largest n/2 factors are each at least n/2.", fromDefinitions: true },
      ],
      formula: String.raw`\#\text{comparisons} \ge \log_2 n! \ge \tfrac n2 \log_2 \tfrac n2`,
      text: "Every comparison sort needs at least log<sub>2</sub> n! = Ω(n log n) comparisons in the worst case on inputs of n distinct elements.",
      concepts: ["comparison-sort"],
      year: 1959, who: "Ford, Johnson; folklore" },
    { id: "linear-time-selection", name: "Selection in linear time (median of medians)", kind: "theorem", importance: 2, area: "68P10", field: [68], msc: ["68P"], msc5: "68P10",
      proofs: [
        { id: "linear-time-selection/pivot-from-medians-of-groups", name: "Pivot from medians of groups of five", premises: [], idea: "Split into groups of five, take the median of each, and recursively the median m of these medians. At least 3n/10 elements are smaller and 3n/10 larger than m, so the recursion continues on at most 7n/10 elements; since 1/5 + 7/10 < 1, induction gives T(n) ≤ cn.", fromDefinitions: true },
      ],
      formula: String.raw`T(n) \le T(n/5) + T(7n/10) + O(n) = O(n)`,
      text: "The k-th smallest of n elements, in particular the median, can be found with O(n) comparisons in the worst case.",
      concepts: ["comparison-sort", "divide-and-conquer-recurrence"],
      year: 1973, who: "Blum, Floyd, Pratt, Rivest, Tarjan" },

    // ------------------------------------------------------------ 68P25 Foundations of cryptography
    { id: "hybrid-argument", name: "Hybrid argument", kind: "lemma", importance: 1, area: "68P25", field: [68], msc: ["68P"], msc5: "68P25",
      proofs: [
        { id: "hybrid-argument/telescoping-sum-of-advantages", name: "Telescoping sum of advantages", premises: [], methods: ["ana:telescoping"], idea: "Write the difference of the end points as a telescoping sum over the neighbouring pairs and apply the triangle inequality; one term is at least the average.", fromDefinitions: true },
      ],
      formula: String.raw`\big|\Pr[D(H_0)=1] - \Pr[D(H_m)=1]\big| \le \textstyle\sum_{i} \big|\Pr[D(H_{i-1})=1] - \Pr[D(H_i)=1]\big|`,
      text: "If a distinguisher tells the first of m + 1 distributions H<sub>0</sub>, …, H<sub>m</sub> from the last with advantage δ, then it tells some pair of neighbouring hybrids apart with advantage δ/m.",
      concepts: ["computational-indistinguishability"],
      year: 1982, who: "Goldwasser, Micali (1984); Yao" },
    { id: "yao-next-bit", name: "Yao's next-bit test", kind: "theorem", importance: 2, area: "68P25", field: [68], msc: ["68P"], msc5: "68P25",
      proofs: [
        { id: "yao-next-bit/hybrids-with-a-growing-random", name: "Hybrids with a growing random suffix", premises: ["hybrid-argument"], methods: ["hybrid-argument-method"], idea: "Pseudorandomness implies unpredictability, since a predictor is a distinguisher. Conversely, compare the hybrids whose first i bits come from G and whose rest is uniform; a distinguisher of the end points distinguishes two neighbouring hybrids, and this gives a predictor for bit i + 1." },
      ],
      formula: String.raw`\Pr[P(G(s)_{1..i}) = G(s)_{i+1}] \le \tfrac12 + \mathrm{negl}(n)`,
      text: "A generator is pseudorandom exactly when no efficient predictor, seeing the first i output bits, guesses bit i + 1 noticeably better than with probability 1/2.",
      concepts: ["pseudorandom-generator", "computational-indistinguishability"],
      year: 1982, who: "Yao" },
    { id: "goldreich-levin", name: "Goldreich–Levin theorem", kind: "theorem", importance: 2, foundation: true, area: "68P25", field: [68], msc: ["68P"], msc5: "68P25",
      proofs: [
        { id: "goldreich-levin/list-decoding-of-the-hadamard", name: "List decoding of the Hadamard code", premises: [], idea: "A predictor for ⟨x, r⟩ with advantage ε is a noisy oracle for the Hadamard code of x. Guessing the values on a few random r and combining them linearly into pairwise independent queries, the bits of x are recovered with a majority vote; Chebyshev's inequality for pairwise independent variables (probability theory, outside these graphs) bounds the error.", foundation: true },
      ],
      formula: String.raw`b(x, r) = \langle x, r \rangle \bmod 2`,
      text: "For every one-way function f, the inner product ⟨x, r⟩ mod 2 is a hard-core predicate of g(x, r) = (f(x), r). It gives every one-way function a hard-core bit.",
      concepts: ["hard-core-predicate", "one-way-function"],
      year: 1989, who: "Goldreich, Levin" },
    { id: "prg-from-owp", name: "Pseudorandom generators from one-way permutations (Blum–Micali–Yao)", kind: "theorem", importance: 2, area: "68P25", field: [68], msc: ["68P"], msc5: "68P25",
      proofs: [
        { id: "prg-from-owp/iterating-the-permutation", name: "Iterating the permutation and outputting hard-core bits", premises: ["goldreich-levin", "yao-next-bit"], idea: "Output the hard-core bits of s, f(s), f²(s), … in reverse order. Predicting a bit from the later ones, which are a function of f<sup>i+1</sup>(s) and f is a permutation, would mean predicting the hard-core bit b(y) from f(y); this is impossible by Goldreich–Levin. Yao's next-bit test gives pseudorandomness." },
      ],
      formula: String.raw`G(s) = b(s)\, b(f(s))\, b(f^2(s)) \cdots b(f^{\ell-1}(s))`,
      text: "If one-way permutations exist, then pseudorandom generators with any polynomial stretch exist.",
      concepts: ["pseudorandom-generator", "one-way-permutation", "hard-core-predicate"],
      year: 1984, who: "Blum, Micali; Yao (1982)" },
    { id: "hill-theorem", name: "Pseudorandom generators from any one-way function (HILL)", kind: "theorem", importance: 2, foundation: true, area: "68P25", field: [68], msc: ["68P"], msc5: "68P25",
      proofs: [
        { id: "hill-theorem/pseudo-entropy-and-hashing", name: "Pseudo-entropy and hashing", premises: ["goldreich-levin"], idea: "A PRG is a one-way function. Conversely, from f and Goldreich–Levin bits one builds a distribution with more computational than real entropy; repetition and the leftover hash lemma of universal hashing (probability theory, outside these graphs) extract this pseudo-entropy into pseudorandom bits." },
      ],
      formula: String.raw`\text{OWF exist} \iff \text{PRG exist}`,
      text: "Pseudorandom generators exist if and only if one-way functions exist.",
      concepts: ["pseudorandom-generator", "one-way-function"],
      year: 1999, who: "Håstad, Impagliazzo, Levin, Luby" },
    { id: "ggm-prf", name: "Pseudorandom functions from generators (GGM)", kind: "theorem", importance: 2, area: "68P25", field: [68], msc: ["68P"], msc5: "68P25",
      proofs: [
        { id: "ggm-prf/binary-tree-of-length-doubling", name: "Binary tree of length-doubling generators", premises: ["hybrid-argument"], methods: ["hybrid-argument-method"], idea: "The value on x follows the path x in a binary tree, applying the left or right half of G at each step. Hybrids replace the levels of the tree one by one by truly random values (only the polynomially many queried nodes matter); a distinguisher for F gives one for G at some level." },
      ],
      formula: String.raw`F_k(x_1 \cdots x_n) = G_{x_n}(\cdots G_{x_2}(G_{x_1}(k)))`,
      text: "If a length-doubling pseudorandom generator G = (G<sub>0</sub>, G<sub>1</sub>) exists, then pseudorandom function families exist.",
      concepts: ["pseudorandom-function", "pseudorandom-generator"],
      year: 1986, who: "Goldreich, Goldwasser, Micali" },
    { id: "owf-implies-p-neq-np", name: "One-way functions imply P ≠ NP", kind: "theorem", importance: 2, area: "68P25", field: [68], msc: ["68P"], msc5: "68P25",
      proofs: [
        { id: "owf-implies-p-neq-np/inverting-by-prefix-search", name: "Inverting by prefix search with an NP oracle", premises: [], idea: "The language of pairs (y, u) such that some x with prefix u has f(x) = y lies in NP. If P = NP, a preimage of y is found bit by bit in polynomial time by asking whether u0 or u1 can be extended, so f is not one-way.", fromDefinitions: true },
      ],
      formula: String.raw`\text{OWF exist} \;\Rightarrow\; \mathrm P \ne \mathrm{NP}`,
      text: "If one-way functions exist, then P ≠ NP. The converse is not known; cryptography needs average-case hardness.",
      concepts: ["one-way-function", "cc:class-p", "cc:class-np"],
      year: 1976, who: "Diffie, Hellman; folklore" },
    { id: "naor-commitment", name: "Bit commitment from pseudorandom generators (Naor)", kind: "theorem", importance: 1, area: "68P25", field: [68], msc: ["68P"], msc5: "68P25",
      proofs: [
        { id: "naor-commitment/commit-by-masking-a-random", name: "Commit by masking a random string", premises: ["hill-theorem"], idea: "The receiver sends a random r of length 3n; the sender commits to b by G(s) for b = 0 and G(s) ⊕ r for b = 1, with a length-tripling generator G from HILL. Hiding follows from pseudorandomness; binding holds because for most r no two seeds satisfy G(s) ⊕ G(s′) = r, by counting." },
      ],
      formula: String.raw`c = G(s) \oplus (b \cdot r)`,
      text: "If one-way functions exist, then statistically binding, computationally hiding bit commitment schemes exist.",
      concepts: ["commitment-scheme", "pseudorandom-generator"],
      year: 1991, who: "Naor" },
    { id: "gmw-zero-knowledge", name: "Zero-knowledge proofs for NP (Goldreich–Micali–Wigderson)", kind: "theorem", importance: 3, area: "68P25", field: [68], msc: ["68P"], msc5: "68P25",
      proofs: [
        { id: "gmw-zero-knowledge/committed-permuted-colouring", name: "Committed permuted colouring, one edge opened", premises: ["cc:three-colouring-np-complete", "naor-commitment"], idea: "For 3-colourability, the prover commits to a randomly permuted colouring; the verifier picks an edge, and the prover opens its two endpoints, which must differ. A wrong colouring is caught with probability ≥ 1/|E| per round. A simulator guesses the edge in advance and commits accordingly; hiding of the commitments makes its transcripts indistinguishable. Other NP languages reduce to 3-colourability." },
      ],
      formula: String.raw`\mathrm{NP} \subseteq \mathrm{CZK}`,
      text: "If one-way functions exist, every language in NP has a computational zero-knowledge proof.",
      concepts: ["zero-knowledge-proof", "commitment-scheme", "cc:three-colourability"],
      year: 1986, who: "Goldreich, Micali, Wigderson" },
    { id: "impagliazzo-wigderson", name: "Hardness versus randomness (Impagliazzo–Wigderson)", kind: "theorem", importance: 2, foundation: true, area: "68P25", field: [68], msc: ["68P"], msc5: "68P25",
      proofs: [
        { id: "impagliazzo-wigderson/hardness-amplification", name: "Hardness amplification and the Nisan–Wigderson generator", premises: ["hybrid-argument"], methods: ["hybrid-argument-method"], idea: "The worst-case hard function is turned into one that small circuits cannot even approximate, by error-correcting codes and the XOR lemma. The Nisan–Wigderson generator evaluates it on nearly disjoint subsets of the seed (combinatorial designs); by the hybrid argument a distinguisher would yield a small circuit predicting the function. Running the algorithm on all polynomially many seeds derandomizes it. The amplification uses coding theory outside these graphs." },
      ],
      formula: String.raw`\mathrm E \not\subseteq \mathrm{SIZE}(2^{\varepsilon n}) \;\Rightarrow\; \mathrm P = \mathrm{BPP}`,
      text: "If some problem decidable in time 2<sup>O(n)</sup> needs circuits of size 2<sup>εn</sup> for some ε > 0, then every randomized polynomial-time algorithm can be derandomized: P = BPP.",
      concepts: ["cc:class-bpp", "cc:class-p", "pseudorandom-generator", "cc:circuit-size-depth"],
      year: 1997, who: "Impagliazzo, Wigderson; Nisan, Wigderson (1994)" },

    // ------------------------------------------------------------ Conjectures at the edge of the area
    { id: "one-way-functions-exist", name: "One-way functions exist", kind: "conjecture", importance: 3, area: "68P25", field: [68], msc: ["68P"], msc5: "68P25",
      proofs: [],
      formula: String.raw`\Pr_x[\,f(A(f(x))) = f(x)\,] = \mathrm{negl}(n)`,
      text: "There is a one-way function. Candidates are multiplication of primes and modular exponentiation. It implies P ≠ NP and is equivalent to the existence of pseudorandom generators, pseudorandom functions, commitments and secure private-key encryption.",
      concepts: ["one-way-function"],
      year: 1976, who: "Diffie, Hellman" },

    // ------------------------------------------------------------ added 6 November 2026 (Todo B119)
    { id: "dijkstra-algorithm", name: "Dijkstra's algorithm", kind: "theorem", importance: 3, area: "68R10", field: [68, 5], msc: ["68R", "05C"], msc5: "68R10",
      proofs: [
        { id: "dijkstra-algorithm/settled-vertices-invariant", name: "Invariant of the settled vertices", premises: [], methods: ["lo:mathematical-induction"], fromDefinitions: true, idea: "By induction on the number of settled vertices: the label of every settled vertex is its distance, and the label of every other vertex is the length of a shortest path whose inner vertices are settled. The unsettled vertex with the smallest label is then at its true distance, because any other path to it leaves the settled set through an edge of non-negative length at a vertex with a label at least as large." },
      ],
      formula: String.raw`d(v) = \operatorname{dist}(s, v), \qquad O\big((m + n) \log n\big)`,
      text: "For a directed graph with n vertices, m edges and non-negative edge lengths, Dijkstra's algorithm, which repeatedly settles the unsettled vertex with the smallest tentative distance and relaxes its outgoing edges, computes the distances from a source s to all vertices; with a binary heap it runs in time O((m + n) log n), with a Fibonacci heap in O(m + n log n).",
      concepts: ["shortest-path-problem", "gr:directed-graph", "cc:running-time"],
      year: 1959, who: "Edsger Dijkstra; Fredman, Tarjan (1987, Fibonacci heaps)" },
    { id: "bellman-ford-algorithm", name: "Bellman–Ford algorithm", kind: "theorem", importance: 2, area: "68R10", field: [68, 5], msc: ["68R", "05C"], msc5: "68R10",
      proofs: [
        { id: "bellman-ford-algorithm/paths-with-few-edges", name: "Shortest paths with at most k edges", premises: [], methods: ["opt:dynamic-programming"], fromDefinitions: true, idea: "After k rounds of relaxing all edges, every label is at most the length of a shortest walk with at most k edges. Without negative cycles some shortest path has at most n − 1 edges, so n − 1 rounds suffice; if a further round still decreases a label, there is a negative cycle reachable from s." },
      ],
      formula: String.raw`d_k(v) = \min\Big(d_{k-1}(v),\ \min_{(u,v)} \big(d_{k-1}(u) + w(u, v)\big)\Big), \qquad O(nm)`,
      text: "For a directed graph with n vertices, m edges and arbitrary real edge lengths, n − 1 rounds of relaxing all edges compute the distances from a source in time O(nm) if no negative cycle is reachable, and one more round detects such a cycle.",
      concepts: ["shortest-path-problem", "gr:directed-graph"],
      year: 1958, who: "Richard Bellman (1958), Lester Ford (1956), Edward Moore (1959)" },
    { id: "minimum-spanning-tree-algorithms", name: "Kruskal's and Prim's algorithms", kind: "theorem", importance: 3, area: "68R10", field: [68, 5], msc: ["68R", "05C"], msc5: "68R10",
      proofs: [
        { id: "minimum-spanning-tree-algorithms/cut-property", name: "Cut property", premises: ["gr:tree-characterization"], methods: ["exchange-argument"], idea: "For every partition of the vertices, a lightest edge crossing it lies in some minimum spanning tree: exchanging it with the crossing edge on the cycle it closes in a minimum spanning tree does not increase the weight. Both algorithms only add such edges, Kruskal for the cut between components of the current forest, Prim for the cut around the current tree." },
        { id: "minimum-spanning-tree-algorithms/greedy-on-the-graphic-matroid", name: "Greedy algorithm on the graphic matroid", premises: ["opt:greedy-matroid"], idea: "The forests of a graph are the independent sets of its graphic matroid, and Kruskal's algorithm is the greedy algorithm on it.", specialCaseOf: "opt:greedy-matroid" },
      ],
      formula: String.raw`w(T) = \min_{T'} w(T'), \qquad O(m \log n)`,
      text: "For a connected graph with real edge weights, Kruskal's algorithm (add the edges in order of increasing weight unless they close a cycle) and Prim's algorithm (grow one tree by the lightest edge leaving it) both return a minimum spanning tree, in time O(m log n). Borůvka gave the first such algorithm (1926).",
      concepts: ["gr:spanning-tree", "gr:connected-graph", "cc:running-time"],
      year: 1956, who: "Joseph Kruskal (1956), Robert Prim (1957), Vojtěch Jarník (1930), Otakar Borůvka (1926)" },
    { id: "karger-min-cut", name: "Karger's minimum cut algorithm", kind: "theorem", importance: 2, area: "68W20", field: [68, 5], msc: ["68W", "05C"], msc5: "68W20",
      proofs: [
        { id: "karger-min-cut/surviving-contractions", name: "Probability that a minimum cut survives", premises: [], fromDefinitions: true, idea: "If the minimum cut has k edges, every vertex has degree at least k, so a random edge lies in the cut with probability at most 2/n. Multiplying the conditional survival probabilities over the n − 2 contractions gives at least ∏(1 − 2/(n − i)) = 2/(n(n − 1))." },
      ],
      formula: String.raw`\Pr(\text{a fixed minimum cut survives}) \ge \binom{n}{2}^{-1}`,
      text: "Contracting uniformly random edges of a connected multigraph with n vertices until two vertices remain returns a given minimum cut with probability at least 1/binom(n, 2); so O(n<sup>2</sup> log n) repetitions find a minimum cut with high probability, and a graph has at most binom(n, 2) minimum cuts.",
      concepts: ["minimum-cut", "gr:graph"],
      year: 1993, who: "David Karger; Karger, Stein (1996)" },
    { id: "quicksort-expected-time", name: "Expected running time of randomized quicksort", kind: "theorem", importance: 2, area: "68P10", field: [68], msc: ["68P", "68W"], msc5: "68P10",
      proofs: [
        { id: "quicksort-expected-time/pairwise-comparisons", name: "Counting the comparisons of each pair", premises: ["pr:linearity-of-expectation"], idea: "The i-th and j-th smallest elements are compared exactly when one of them is the first pivot chosen among the j − i + 1 elements between them, which has probability 2/(j − i + 1). Summing over all pairs by linearity of expectation gives 2(n + 1)H<sub>n</sub> − 4n." },
      ],
      formula: String.raw`\mathbb E[C_n] = 2(n + 1) H_n - 4n = 2 n \ln n + O(n)`,
      text: "Quicksort with uniformly random pivots sorts n distinct elements with an expected number of comparisons 2(n + 1)H<sub>n</sub> − 4n ≈ 1.39 n log<sub>2</sub> n, within a constant factor of the lower bound for comparison sorting; in the worst case it needs binom(n, 2) comparisons.",
      concepts: ["comparison-sort", "cc:running-time"],
      year: 1962, who: "Tony Hoare (1961, 1962)" },
    { id: "yao-minimax-principle", name: "Yao's minimax principle", kind: "theorem", importance: 2, area: "68W20", field: [68, 91], msc: ["68W", "91A"], msc5: "68W20",
      proofs: [
        { id: "yao-minimax-principle/von-neumann-minimax", name: "Von Neumann's minimax theorem for the algorithm–input game", premises: ["gm:minimax-theorem"], idea: "Consider the zero-sum game in which one player chooses a deterministic algorithm, the other an input, and the payoff is the cost. A randomized algorithm is a mixed strategy of the first player, and by the minimax theorem its worst-case expected cost is at least the best expected cost of a deterministic algorithm against any fixed input distribution." },
      ],
      formula: String.raw`\max_{x} \mathbb E[c(R, x)] \ge \min_{A} \mathbb E_{x \sim \mu}[c(A, x)]`,
      text: "For a problem with finitely many inputs and deterministic algorithms, the worst-case expected cost of the best randomized algorithm equals the largest, over input distributions μ, of the expected cost of the best deterministic algorithm on μ; so lower bounds for randomized algorithms follow from lower bounds against one input distribution.",
      concepts: ["cc:probabilistic-turing-machine", "cc:running-time"],
      year: 1977, who: "Andrew Yao" },
    { id: "greedy-set-cover", name: "Greedy approximation of set cover", kind: "theorem", importance: 2, area: "68W25", field: [68, 90], msc: ["68W", "90C"], msc5: "68W25",
      proofs: [
        { id: "greedy-set-cover/charging-scheme", name: "Charging each element its share", premises: [], fromDefinitions: true, idea: "When the greedy algorithm picks a set covering k new elements, charge 1/k to each of them. While r elements are uncovered, some set of the optimal cover with OPT sets covers at least r/OPT of them, so the element covered at that time is charged at most OPT/r; summing over r = n, …, 1 gives OPT · H<sub>n</sub>." },
      ],
      formula: String.raw`\mathrm{ALG} \le H_n\, \mathrm{OPT} \le (\ln n + 1)\, \mathrm{OPT}`,
      text: "The greedy algorithm, which repeatedly picks the set covering the most uncovered elements, finds a cover of a universe of n elements using at most H<sub>n</sub> ≤ ln n + 1 times the minimum number of sets. Feige (1998) showed that (1 − ε) ln n cannot be achieved in polynomial time unless NP has slightly superpolynomial algorithms; Dinur and Steurer (2014) under P ≠ NP.",
      concepts: ["set-cover-problem", "approximation-algorithm"],
      year: 1974, who: "David Johnson (1974), László Lovász (1975), Vašek Chvátal (1979)" },
    { id: "arora-euclidean-tsp", name: "Arora's approximation scheme for the Euclidean TSP", kind: "theorem", importance: 2, area: "68W25", field: [68, 90], msc: ["68W", "90C"], msc5: "68W25",
      proofs: [
        { id: "arora-euclidean-tsp/shifted-quadtree", name: "Randomly shifted quadtree with portals", premises: ["pr:linearity-of-expectation"], methods: ["opt:dynamic-programming", "co:probabilistic-method"], idea: "Dissect a bounding square into a quadtree with a random shift and put few portals on the boundary of each cell. A structure theorem shows that, in expectation over the shift, some tour crossing each cell boundary only at portals and few times is within 1 + ε of the optimum; dynamic programming over the cells finds the best such tour." },
      ],
      formula: String.raw`\mathrm{ALG} \le (1 + \varepsilon)\, \mathrm{OPT}, \qquad n (\log n)^{O(1/\varepsilon)}`,
      text: "For every ε > 0 a tour through n points in the Euclidean plane of length at most (1 + ε) times the optimum can be computed in time n(log n)<sup>O(1/ε)</sup>, so the Euclidean TSP has a PTAS, unlike the metric TSP (Arora 1996, Mitchell independently; Gödel Prize 2010).",
      concepts: ["cc:traveling-salesman-problem", "ptas"],
      year: 1996, who: "Sanjeev Arora; Joseph Mitchell" },
    { id: "universal-hashing", name: "Universal hashing (Carter–Wegman)", kind: "theorem", importance: 2, area: "68P05", field: [68], msc: ["68P"], msc5: "68P05",
      proofs: [
        { id: "universal-hashing/expected-collisions", name: "Expected number of collisions", premises: ["pr:linearity-of-expectation"], idea: "For a fixed key x, the expected number of other stored keys colliding with x is the sum over them of the collision probability, at most 1/m each, by linearity of expectation; with n ≤ m keys the expected chain length is at most 2. For h(x) = ((ax + b) mod p) mod m the collision probability of two keys is at most 1/m, because (ax + b, ay + b) is uniform on pairs of distinct residues." },
      ],
      formula: String.raw`\Pr_h\big(h(x) = h(y)\big) \le \frac{1}{m}, \qquad \mathbb E[\text{chain length}] \le 1 + \frac{n}{m}`,
      text: "For a universal family of hash functions into m buckets, such as h<sub>a,b</sub>(x) = ((ax + b) mod p) mod m for a prime p, a hash table with chaining storing n keys has expected chain length at most 1 + n/m for every fixed set of keys, so dictionary operations take expected constant time when n = O(m).",
      concepts: ["universal-hash-family", "ent:congruence"],
      year: 1979, who: "Larry Carter, Mark Wegman" },
    { id: "union-find-ackermann", name: "Tarjan's analysis of union–find", kind: "theorem", importance: 2, area: "68P05", field: [68], msc: ["68P", "68W"], msc5: "68P05",
      proofs: [
        { id: "union-find-ackermann/rank-potential", name: "Potential function on ranks", premises: [], methods: ["amortized-analysis"], fromDefinitions: true, idea: "Union by rank keeps ranks logarithmic and makes few vertices have large rank. Group the nodes on a find path by how fast the rank grows from a node to its parent, measured by the levels of the Ackermann function; path compression increases this growth for all but α(n) nodes on each path, and a potential argument bounds the total work." },
      ],
      formula: String.raw`O\big(m\, \alpha(m, n)\big)`,
      text: "A disjoint-set forest with union by rank and path compression performs any m ≥ n operations Find and Union on n elements in total time O(m α(m, n)), where α is the inverse Ackermann function (at most 4 in practice); Tarjan and Fredman–Saks showed that this is optimal.",
      concepts: ["disjoint-set-forest", "cc:ackermann-function", "cc:running-time"],
      year: 1975, who: "Robert Tarjan; Fredman, Saks (1989, lower bound)" },
    { id: "flp-impossibility", name: "FLP impossibility of asynchronous consensus", kind: "theorem", importance: 3, area: "68W15", field: [68], msc: ["68W", "68M"], msc5: "68W15",
      proofs: [
        { id: "flp-impossibility/bivalent-configurations", name: "Bivalent configurations", premises: [], fromDefinitions: true, idea: "Call a configuration bivalent if both decisions are still reachable. Some initial configuration is bivalent, because neighbouring initial configurations differing in one input must differ in their decision unless the process holding it may crash. From every bivalent configuration and every pending message, a bivalent configuration is reachable in which this message has been delivered, so an adversarial scheduler keeps the system undecided forever without crashing anyone." },
      ],
      formula: String.raw`t \ge 1 \text{ crash failures} \;\Rightarrow\; \text{consensus deterministically unsolvable}`,
      text: "In an asynchronous message-passing system, no deterministic protocol solves consensus (agreement, validity and termination) if even one process may crash. It explains why practical protocols (Paxos, Raft) use timeouts, randomization (Ben-Or) or failure detectors; Dijkstra Prize 2001.",
      concepts: ["consensus-problem"],
      year: 1985, who: "Michael Fischer, Nancy Lynch, Michael Paterson" },
    { id: "byzantine-generals-theorem", name: "Byzantine generals theorem", kind: "theorem", importance: 3, area: "68W15", field: [68], msc: ["68W", "68M"], msc5: "68W15",
      proofs: [
        { id: "byzantine-generals-theorem/oral-messages-and-scenarios", name: "Oral messages algorithm and scenario argument", premises: [], methods: ["cc:simulation-argument"], fromDefinitions: true, idea: "Sufficiency: the recursive oral messages algorithm OM(t), in which each lieutenant relays what it heard and decides by majority, reaches agreement when n ≥ 3t + 1. Necessity: for n = 3 and t = 1 three executions in which a different process is faulty are indistinguishable to the honest processes but would force contradictory decisions; simulating groups of t processes reduces n ≤ 3t to this case." },
      ],
      formula: String.raw`n \ge 3t + 1`,
      text: "In a synchronous system of n processes, of which t may behave arbitrarily (Byzantine faults), agreement on a value is achievable with unsigned messages if and only if n ≥ 3t + 1, and it takes t + 1 rounds; with unforgeable signatures every t < n suffices.",
      concepts: ["consensus-problem"],
      year: 1982, who: "Leslie Lamport, Robert Shostak, Marshall Pease (1980, 1982)" },
  ],
};
