// geprüft: functional-analysis, probability, statistics, optimization, game-theory, computer-science, information-theory, 2026-11-09 (Fachliche Prüfung B119, neue und geänderte Einträge)
// 4 November 2026: all nodes with first class 68Q moved to ../../computability/ ("cc:"); the folder now covers 68P, 68R and 68W.
// Data of the concept graph (concepts.html): concepts (definitions) of theoretical computer science, MSC 2020 68
// (68P theory of data, 68Q theory of computing, 68R discrete mathematics in computer science, 68W algorithms). In
// English. Built on 3 November 2026.
//
// Same model as ../../elementary-number-theory/data/concepts.js (see its header comment). `subarea` is the
// five-character MSC class (68Q45, 68Q15, …), because almost everything lies in 68Q; classes with few concepts share
// the sector "Smaller classes". Every concept that a definition (name, formula, defining prose) uses explicitly is in
// `uses`.
//
// Division of work with the neighbouring folders (order of 3 November 2026): computability itself (Turing machine,
// oracle machine, computable functions, decidable and computably enumerable sets, the halting problem) and
// propositional formulas belong to logic ("lo:", 03B, 03D); the variants of the Turing machine used to measure
// resources (multitape, nondeterministic, probabilistic) and everything about time, space and circuits are here.
// Cryptography as such is 94A60 (information theory, "it:", planned); the complexity-theoretic foundations (one-way
// functions, pseudorandomness, zero knowledge) are here as 68P25 and 68Q.
// References: set theory "st:", elementary number theory "ent:", group theory "gt:", commutative algebra "ca:",
// combinatorics "co:" (graphs, probability placeholders), analysis "ana:" (asymptotic notation, logarithm, Hilbert
// space), and the folders built at the same time: logic "lo:", linear algebra "la:", general algebra "ga:" (monoid).
// Prefix for references from other folders: "cs:<id>".
// Sources: Sipser, Introduction to the Theory of Computation (3rd ed. 2012); Hopcroft, Motwani, Ullman, Introduction to
// Automata Theory, Languages, and Computation (3rd ed. 2006); Arora and Barak, Computational Complexity: A Modern
// Approach (2009); Goldreich, Foundations of Cryptography I (2001); Cormen, Leiserson, Rivest, Stein, Introduction to
// Algorithms (3rd ed. 2009); Li and Vitányi, An Introduction to Kolmogorov Complexity (3rd ed. 2008); Pin, Varieties of
// Formal Languages (1986). Not checked by a specialist.
// Checked by ../../tests/check-concepts.js.

window.CS_CONCEPTS = {
  title: "Concepts of theoretical computer science",

  subareas: {
    "68P10": "68P10 Searching and sorting",
    "68P25": "68P25 Foundations of cryptography",
    "68W25": "68W25 Approximation algorithms",
    "68W32": "68W32 Algorithms on strings",
    "68W40": "68W40 Analysis of algorithms",
    "68W30": "68W30 Symbolic computation and algebraic computation",
    "68R10": "68R10 Graph algorithms",
    "68P05": "68P05 Data structures",
    "68W15": "68W15 Distributed algorithms",
    "68M14": "68M14 Distributed systems",
    "68P15": "68P15 Database theory",
    "68T05": "68T05 Learning and adaptive systems",
    "68T07": "68T07 Neural networks and deep learning",
    "68N18": "68N18 Functional programming and lambda calculus",
  },

  kinds: {
    objekt: "Class of objects",
    einzelobjekt: "Individual object",
    konstruktion: "Construction",
    eigenschaft: "Property",
    relation: "Relation",
    morphismus: "Map",
    invariante: "Invariant",
    problem: "Problem",
  },

  concepts: [
    // ------------------------------------------------------------ 68Q25 / 68W40 / 68P10 Analysis of algorithms
    { id: "divide-and-conquer-recurrence", name: "Divide-and-conquer recurrence", kind: "konstruktion", year: "1945/1980", yearNote: "Recurrences of merge sort (von Neumann 1945) and Karatsuba (1962); general theorem in Bentley, Haken and Saxe (1980).", importance: 2, complexity: 2, subarea: "68W40", field: [68], msc: ["68W"], msc5: "68W40", uses: ["ana:asymptotic-notation", "st:map", "ent:natural-number"],
      formula: String.raw`T(n) = a\, T(n/b) + f(n)`,
      text: "The recurrence for the running time T(n) of an algorithm that splits a problem of size n into a subproblems of size n/b and spends f(n) on splitting and combining." },
    { id: "comparison-sort", name: "Comparison sort", kind: "konstruktion", year: "1950/1973", yearNote: "Steinhaus (1950), Ford and Johnson (1959); Knuth (1973).", importance: 2, complexity: 2, subarea: "68P10", field: [68], msc: ["68P"], msc5: "68P10", uses: ["gr:tree", "gt:permutation", "st:total-order"],
      formula: String.raw`a_i \le a_j\,?`,
      text: "A sorting algorithm that accesses the elements of a totally ordered input only through comparisons a<sub>i</sub> ≤ a<sub>j</sub>. On inputs of size n it is modelled by a binary decision tree whose leaves are permutations." },

    // ------------------------------------------------------------ 68W25 Approximation
    { id: "approximation-algorithm", name: "Approximation algorithm", kind: "eigenschaft", year: "1966/1974", yearNote: "Graham (1966); Johnson (1974).", importance: 3, complexity: 2, subarea: "68W25", field: [68], msc: ["68W"], msc5: "68W25", uses: ["cc:running-time"],
      formula: String.raw`\mathrm{OPT} \le \mathrm{ALG} \le \rho\, \mathrm{OPT}`,
      text: "A ρ-approximation algorithm for an optimization problem is a polynomial-time algorithm whose solution is within a factor ρ of the optimum on every instance: for minimization ALG ≤ ρ·OPT, for maximization ALG ≥ OPT/ρ.", short: "A ρ-approximation algorithm is a polynomial-time algorithm for an optimization problem whose solution is always within a factor ρ of the optimum." },
    { id: "ptas", name: "Polynomial-time approximation scheme", kind: "eigenschaft", year: "1975/1979", yearNote: "Sahni (1975), Ibarra and Kim (1975); the name in Garey and Johnson (1978–79).", importance: 2, complexity: 3, subarea: "68W25", field: [68], msc: ["68W"], msc5: "68W25", uses: ["approximation-algorithm"],
      formula: String.raw`\rho = 1 + \varepsilon,\quad \text{time } n^{f(1/\varepsilon)}`,
      text: "A family of (1 + ε)-approximation algorithms, one for each ε > 0, each running in polynomial time; fully polynomial (FPTAS) if the time is polynomial in n and 1/ε." },

    // ------------------------------------------------------------ 68P25 Foundations of cryptography
    { id: "negligible-function", name: "Negligible function", kind: "eigenschaft", year: "1982/1996", yearNote: "Earliest source not determined; used since Goldwasser and Micali (1982) and Yao (1982).", importance: 1, complexity: 3, subarea: "68P25", field: [68], msc: ["68P"], msc5: "68P25", uses: ["st:map", "ent:natural-number", "ana:asymptotic-notation"],
      formula: String.raw`\mu(n) = n^{-\omega(1)}`,
      text: "A function μ from the natural numbers to the non-negative reals that eventually becomes smaller than 1/p(n) for every polynomial p." },
    { id: "one-way-function", name: "One-way function", kind: "morphismus", year: "1976/1982", yearNote: "Diffie and Hellman (1976); formal definition in Yao (1982).", importance: 3, complexity: 3, subarea: "68P25", field: [68], msc: ["68P"], msc5: "68P25", uses: ["negligible-function", "cc:probabilistic-turing-machine", "cc:running-time", "st:map"],
      formula: String.raw`\Pr_x[\,f(A(f(x))) = f(x)\,] = \mathrm{negl}(n)`,
      text: "A one-way function is a map f on binary words computable in polynomial time such that every probabilistic polynomial-time algorithm A, given f(x) for a uniformly random x of length n, finds a preimage only with negligible probability.", short: "A one-way function is a polynomial-time map f on binary words that probabilistic polynomial-time algorithms invert only with negligible probability." },
    { id: "one-way-permutation", name: "One-way permutation", kind: "morphismus", year: "1976/1982", yearNote: "Diffie and Hellman (1976); Yao (1982).", importance: 1, complexity: 3, subarea: "68P25", field: [68], msc: ["68P"], msc5: "68P25", uses: ["st:bijection"], isA: ["one-way-function"],
      formula: String.raw`f|_{\{0,1\}^n} \text{ bijective}`,
      text: "A one-way function that permutes the words of each length n." },
    { id: "hard-core-predicate", name: "Hard-core predicate", kind: "eigenschaft", year: "1982/1984", people: ["manuel-blum", "silvio-micali"], yearNote: "Blum and Micali (1982, published 1984).", importance: 2, complexity: 3, subarea: "68P25", field: [68], msc: ["68P"], msc5: "68P25", uses: ["one-way-function", "cc:boolean-function", "negligible-function"],
      formula: String.raw`\Pr_x[\,A(f(x)) = b(x)\,] \le \tfrac12 + \mathrm{negl}(n)`,
      text: "A polynomial-time predicate b of x that no probabilistic polynomial-time algorithm can guess from f(x) noticeably better than by tossing a coin." },
    { id: "computational-indistinguishability", name: "Computational indistinguishability", kind: "relation", year: 1982, people: ["shafi-goldwasser", "silvio-micali", "andrew-yao"], yearNote: "Goldwasser and Micali (1982); Yao (1982).", importance: 2, complexity: 3, subarea: "68P25", field: [68], msc: ["68P"], msc5: "68P25", uses: ["negligible-function", "cc:probabilistic-turing-machine", "pr:probability-space"],
      formula: String.raw`\big|\Pr[D(X_n) = 1] - \Pr[D(Y_n) = 1]\big| = \mathrm{negl}(n)`,
      text: "Two sequences of probability distributions X<sub>n</sub>, Y<sub>n</sub> on words are computationally indistinguishable if every probabilistic polynomial-time distinguisher D has only negligible advantage in telling them apart." },
    { id: "pseudorandom-generator", name: "Pseudorandom generator", aliases: ["PRG"], kind: "morphismus", year: 1982, people: ["manuel-blum", "silvio-micali", "andrew-yao"], yearNote: "Blum and Micali (1982); Yao (1982).", importance: 3, complexity: 3, subarea: "68P25", field: [68], msc: ["68P"], msc5: "68P25", uses: ["computational-indistinguishability", "cc:running-time"],
      formula: String.raw`G : \{0,1\}^n \to \{0,1\}^{\ell(n)},\quad G(U_n) \approx_c U_{\ell(n)}`,
      text: "A pseudorandom generator is a polynomial-time map G stretching n bits to ℓ(n) > n bits such that G applied to a uniform seed is computationally indistinguishable from uniform ℓ(n)-bit strings.", short: "A pseudorandom generator is a polynomial-time map G : {0,1}<sup>n</sup> → {0,1}<sup>ℓ(n)</sup>, ℓ(n) > n, with G(U<sub>n</sub>) computationally indistinguishable from uniform." },
    { id: "pseudorandom-function", name: "Pseudorandom function family", kind: "objekt", year: 1984, people: ["oded-goldreich", "shafi-goldwasser", "silvio-micali"], yearNote: "Goldreich, Goldwasser and Micali (FOCS 1984, published 1986).", importance: 2, complexity: 3, subarea: "68P25", field: [68], msc: ["68P"], msc5: "68P25", uses: ["computational-indistinguishability", "cc:oracle-turing-machine"],
      formula: String.raw`\{F_k\}_{k \in \{0,1\}^n} \approx_c \text{random functions}`,
      text: "A family of efficiently computable functions F<sub>k</sub> indexed by a key k such that no probabilistic polynomial-time machine with oracle access can distinguish F<sub>k</sub> for random k from a truly random function, except with negligible advantage." },
    { id: "commitment-scheme", name: "Commitment scheme", kind: "objekt", year: "1981/1988", tags: { "lean-blueprint": ["arklib"] }, yearNote: "Blum (1981); Brassard, Chaum and Crépeau (1988).", importance: 2, complexity: 3, subarea: "68P25", field: [68], msc: ["68P"], msc5: "68P25", uses: ["computational-indistinguishability"],
      formula: String.raw`\mathrm{Com}(b; r) \approx_c \mathrm{Com}(b'; r')`,
      text: "A two-phase protocol in which a sender fixes a bit b in a commitment without revealing it (hiding: commitments to 0 and 1 are computationally indistinguishable) and later opens it; no sender can open a commitment to both values (binding)." },
    { id: "zero-knowledge-proof", name: "Zero-knowledge proof", aliases: ["ZKP"], kind: "eigenschaft", year: 1985, people: ["shafi-goldwasser", "silvio-micali", "charles-rackoff"], yearNote: "Goldwasser, Micali and Rackoff (1985).", importance: 3, complexity: 4, subarea: "68P25", field: [68], msc: ["68P"], msc5: "68P25", uses: ["cc:interactive-proof-system", "computational-indistinguishability"], isA: ["cc:interactive-proof-system"],
      formula: String.raw`\mathrm{view}_{V^*}\langle P, V^*\rangle(x) \approx_c S(x)`,
      text: "A zero-knowledge proof for a language L is an interactive proof for L in which every probabilistic polynomial-time verifier V* learns nothing beyond x ∈ L: for every such V* there is a polynomial-time simulator S that, for x in L, produces a transcript indistinguishable from V*'s view of the interaction.", short: "A zero-knowledge proof for L is an interactive proof for L in which every efficient verifier's view on x ∈ L can be simulated in polynomial time." },

    // ------------------------------------------------------------ added 6 November 2026 (Todo B119)
    { id: "shortest-path-problem", name: "Shortest path problem", kind: "problem", year: "1955/1959", yearNote: "Shimbel (1955), Ford (1956), Bellman (1958), Dijkstra (1959).", importance: 3, complexity: 1, subarea: "68R10", field: [68, 5], msc: ["68R", "05C"], msc5: "68R10", uses: ["gr:directed-graph", "gr:graph-path", "st:real-number"],
      formula: String.raw`\operatorname{dist}(s, v) = \min_{P \colon s \to v} \sum_{e \in P} w(e)`,
      text: "The shortest-path problem is the problem of finding, for a directed graph with edge lengths w and a source s, the minimum total length of a path from s to v for every vertex v (single-source version), or the distances between all pairs of vertices (all-pairs version).", short: "The shortest-path problem is to find the least length of a path from a source s to each vertex of an edge-weighted digraph, or between all pairs." },
    { id: "minimum-cut", name: "Minimum cut", kind: "objekt", year: "1956/1961", tags: { "wiki-glossaries": true }, yearNote: "Ford and Fulkerson (1956); Gomory and Hu (1961).", importance: 2, complexity: 1, subarea: "68R10", field: [68, 5], msc: ["68R", "05C"], msc5: "68R10", uses: ["gr:graph", "st:partition"],
      formula: String.raw`\lambda(G) = \min_{\emptyset \ne S \subsetneq V} |E(S, V \setminus S)|`,
      text: "A partition of the vertex set of a graph into two non-empty parts such that the number (or total weight) of edges between them is minimal; this minimum is the edge connectivity λ(G). Without terminals it is the global minimum cut, with a source and a sink the s–t cut of the max-flow min-cut theorem." },
    { id: "set-cover-problem", name: "Set cover problem", kind: "problem", year: "1960/1972", yearNote: "Karp (1972); earlier in operations research.", importance: 2, complexity: 1, subarea: "68W25", field: [68, 90], msc: ["68W", "90C"], msc5: "68W25", uses: ["st:finite-set", "st:union", "st:power-set"],
      formula: String.raw`\min |\mathcal C|,\quad \mathcal C \subseteq \mathcal S,\ \bigcup \mathcal C = U`,
      text: "Given a finite universe U and a family 𝒮 of subsets of U whose union is U, find a subfamily with union U and as few sets as possible. It is NP-hard (one of Karp's 21 problems) and contains vertex cover as a special case." },
    { id: "universal-hash-family", name: "Universal family of hash functions", kind: "objekt", year: 1977, people: ["j-lawrence-carter", "mark-n-wegman"], yearNote: "Carter and Wegman (STOC 1977, published 1979).", importance: 2, complexity: 2, subarea: "68P05", field: [68], msc: ["68P"], msc5: "68P05", uses: ["st:map", "st:finite-set"],
      formula: String.raw`\Pr_{h \in \mathcal H}\big(h(x) = h(y)\big) \le \frac1m \quad (x \ne y)`,
      text: "A family 𝓗 of maps from a universe of keys to {0, …, m − 1} such that for any two distinct keys a uniformly random h ∈ 𝓗 maps them to the same bucket with probability at most 1/m. A hash table stores keys in the buckets given by one h chosen at random." },
    { id: "disjoint-set-forest", name: "Disjoint-set forest", aliases: ["Union–find structure"], kind: "objekt", year: 1964, people: ["bernard-galler", "michael-j-fischer"], yearNote: "Galler and Fischer (1964).", importance: 2, complexity: 2, subarea: "68P05", field: [68], msc: ["68P"], msc5: "68P05", uses: ["gr:tree", "st:partition"],
      formula: String.raw`\operatorname{Find}(x),\quad \operatorname{Union}(x, y)`,
      text: "A data structure for a partition of a finite set into classes, each stored as a rooted tree whose root names the class. Find follows parent pointers to the root; Union links one root below the other. Union by rank and path compression keep the trees flat." },
    { id: "consensus-problem", name: "Consensus problem", kind: "problem", year: 1980, people: ["marshall-pease", "robert-shostak", "leslie-lamport"], yearNote: "Pease, Shostak and Lamport (1980).", importance: 2, complexity: 2, subarea: "68W15", field: [68], msc: ["68W", "68M"], msc5: "68W15", uses: ["st:map"],
      formula: String.raw`\text{agreement},\quad \text{validity},\quad \text{termination}`,
      text: "Each of n processes of a distributed system starts with an input value and must decide on a value such that all correct processes decide the same value (agreement), the decision is the input of some process (validity), and every correct process eventually decides (termination), although some processes may fail by crashing or arbitrarily (Byzantine)." },
    // ------------------------------------------------------------ B119 (Wikipedia list of theorems), 9 November 2026
    { id: "linearizability", name: "Linearizability", kind: "eigenschaft", year: 1987, people: ["maurice-herlihy", "jeannette-wing"], yearNote: "Herlihy and Wing (POPL 1987, published 1990).", importance: 2, complexity: 3, subarea: "68M14", field: [68], msc: ["68M"], msc5: "68M14", uses: ["st:total-order"],
      formula: String.raw`\text{history} \sim \text{sequential history respecting real-time order}`,
      text: "A correctness condition for concurrent or replicated data objects: every operation appears to take effect instantaneously at some point between its invocation and its response, so that the history of operations is equivalent to a sequential one (a total order) that respects the real-time order of non-overlapping operations. It is the consistency of the CAP theorem." },
    { id: "relational-algebra", name: "Relational algebra", kind: "konstruktion", year: "1970/1972", people: ["edgar-f-codd"], yearNote: "Codd (1970, 1972).", importance: 2, complexity: 2, subarea: "68P15", field: [68], msc: ["68P"], msc5: "68P15", uses: ["st:relation", "st:cartesian-product"],
      formula: String.raw`\sigma_\varphi,\ \pi_A,\ \times,\ \cup,\ \setminus,\ \rho`,
      text: "The algebra of finite relations (tables) with the operations selection σ, projection π, Cartesian product ×, union, difference and renaming ρ, introduced by Codd as the formal query language of relational databases; joins are derived operations." },
    { id: "neural-network", name: "Feed-forward neural network", kind: "objekt", year: "1943/1962", yearNote: "McCulloch and Pitts (1943); Rosenblatt (1958, 1962).", importance: 3, complexity: 2, subarea: "68T07", field: [68], msc: ["68T"], msc5: "68T07", uses: ["la:linear-map", "ana:continuous-function"],
      formula: String.raw`x \mapsto W_L\, \sigma\bigl(W_{L-1} \cdots \sigma(W_1 x + b_1) \cdots + b_{L-1}\bigr) + b_L`,
      text: "A neural network is a function ℝ<sup>n</sup> → ℝ<sup>m</sup> obtained by alternating affine maps x ↦ Wx + b (layers with weights W and biases b) with a fixed non-linear activation function σ applied coordinatewise, such as the sigmoid or max(0, t). The number of rows of the inner weight matrices is the width of the hidden layers, their number the depth.", short: "A neural network is a function ℝ<sup>n</sup> → ℝ<sup>m</sup> obtained by alternating affine maps x ↦ Wx + b with a fixed non-linear activation σ applied coordinatewise." },
    { id: "vc-dimension", name: "Vapnik–Chervonenkis dimension", aliases: ["VC dimension"], kind: "invariante", year: "1968/1971", people: ["vladimir-vapnik", "alexey-chervonenkis"], yearNote: "Vapnik and Chervonenkis (announced 1968, published 1971).", importance: 3, complexity: 2, subarea: "68T05", field: [68, 5], msc: ["68T", "05D"], msc5: "68T05", uses: ["st:subset", "st:power-set", "st:intersection", "st:cardinality"],
      formula: String.raw`\operatorname{VCdim}(\mathcal C) = \max\big\{|A| : \{A \cap C : C \in \mathcal C\} = \mathcal P(A)\big\}`,
      text: "The VC dimension of a family 𝒞 of subsets of a set X is the largest size of a finite set A ⊆ X that 𝒞 shatters, that is, such that every subset of A is the intersection of A with a member of 𝒞; it is ∞ if 𝒞 shatters arbitrarily large sets (Vapnik, Chervonenkis 1971). For a class of classifiers X → {0, 1} it is the VC dimension of the sets on which they take the value 1. The half-planes in the plane have VC dimension 3.", short: "The VC dimension of a family 𝒞 of subsets of X is the largest size of a finite A ⊆ X such that every subset of A is A ∩ C for some C in 𝒞, or ∞." },
    { id: "pac-learnability", name: "PAC learnability", aliases: ["Probably approximately correct learnability"], kind: "eigenschaft", year: "1984/1992", people: ["leslie-valiant"], yearNote: "Valiant (1984); the agnostic form in Haussler (1992) and Kearns, Schapire and Sellie (1992).", importance: 2, complexity: 3, subarea: "68T05", field: [68], msc: ["68T", "68Q"], msc5: "68T05", uses: ["pr:probability-measure", "pr:iid-sequence", "st:map"],
      formula: String.raw`\Pr_{S \sim D^m}\Big(L_D\big(A(S)\big) \le \min_{h \in \mathcal H} L_D(h) + \varepsilon\Big) \ge 1 - \delta`,
      text: "A class H of maps X → {0, 1} is agnostically PAC learnable if there are a learning algorithm A and a sample size m(ε, δ) such that for every probability measure D on X × {0, 1} and all ε, δ in (0, 1), the classifier A(S) computed from m ≥ m(ε, δ) independent examples S drawn from D has, with probability at least 1 − δ, a risk L<sub>D</sub> (probability of a wrong label) at most ε above the smallest risk in H, as shown (Haussler 1992). In the realizable case some h in H has risk 0, and the definition is Valiant's PAC learnability (1984)." },

    // ------------------------------------------------------------ 68N18 Types and semantics of functional programs (B319, 15 November 2026)
    { id: "computational-monad", name: "Computational monad", aliases: ["notion of computation (Moggi)"], kind: "objekt", year: 1989, people: ["eugenio-moggi"], yearNote: "Moggi (1989, 1991).", importance: 2, complexity: 4, subarea: "68N18", field: [68, 18], msc: ["68N", "18C", "68Q"], msc5: "68N18", uses: ["ct:monad", "ct:kleisli-category", "ct:cartesian-closed", "ct:natural-transformation"],
      formula: String.raw`A \to TB \quad\text{(programs as Kleisli morphisms)}`,
      text: "Moggi's model of computational effects (1989, 1991): a strong monad T on a cartesian closed category of values, where TB is the object of computations with results in B and the strength is a natural transformation A × TB → T(A × B). A program from A to B is a morphism A → TB of the Kleisli category; the unit returns a value, Kleisli composition runs one computation after another. Partiality, exceptions, state, non-determinism and continuations are such monads; they are the monads of the programming language Haskell." },
    { id: "inductive-data-type", name: "Inductive data type", aliases: ["algebraic data type"], kind: "objekt", year: "1969/1977", yearNote: "Burstall (1969); Hoare (1972); initial algebras in Goguen, Thatcher, Wagner and Wright (1975–77).", importance: 3, complexity: 3, subarea: "68N18", field: [68, 18], msc: ["68N", "18C"], msc5: "68N18", uses: ["ct:f-algebra", "ct:initial-object", "ct:functor"],
      formula: String.raw`\mathrm{List}(A) = \mu X.\, 1 + A \times X`,
      text: "An inductive data type is a data type defined by its constructors, such as the natural numbers (zero, successor), the lists over A (empty list, cons) or binary trees; it is read as the initial algebra μF of the functor F that describes the constructors, for lists F(X) = 1 + A × X. Initiality says that a function out of the type is defined uniquely by giving its value on each constructor, which is structural recursion (Goguen, Thatcher, Wagner and Wright 1977; Hagino 1987).", short: "An inductive data type is a data type given by its constructors, read as the initial algebra μF of the functor F that describes the constructors." },
    { id: "fold-catamorphism", name: "Fold over an inductive data type", aliases: ["catamorphism"], kind: "morphismus", year: "1975/1991", yearNote: "Initial algebra semantics (1975–77); Malcolm (1990); Meijer, Fokkinga and Paterson (1991).", importance: 2, complexity: 3, subarea: "68N18", field: [68, 18], msc: ["68N", "18C"], msc5: "68N18", uses: ["inductive-data-type", "ct:f-algebra"],
      formula: String.raw`\mathrm{fold}\,\beta \circ \alpha = \beta \circ F(\mathrm{fold}\,\beta)`,
      text: "For an inductive data type (μF, α) and an F-algebra β : F(B) → B, the unique algebra morphism fold β : μF → B, which replaces every constructor by the corresponding part of β; for lists it is foldr, for the natural numbers iteration. Meijer, Fokkinga and Paterson (1991) wrote it with 'banana brackets'." },
    { id: "pcf", name: "PCF", aliases: ["Programming Computable Functions"], kind: "einzelobjekt", year: 1977, people: ["gordon-plotkin"], yearNote: "Plotkin (1977), after Scott's LCF (1969).", importance: 2, complexity: 3, subarea: "68N18", field: [68, 3], msc: ["68N", "68Q", "03B"], msc5: "68N18", uses: ["lo:simply-typed-lambda-term", "ent:natural-number"],
      formula: String.raw`\mathrm{Y}_\sigma : (\sigma \to \sigma) \to \sigma`,
      text: "Plotkin's (1977) prototype of a typed functional programming language, after Scott's logic LCF: the simply typed λ-calculus over the ground types of natural numbers and Booleans, with numerals, successor, predecessor, a zero test, a conditional and a fixed-point combinator Y<sub>σ</sub> at every type for general recursion, together with a deterministic call-by-name evaluation of closed terms to values." },

    // ------------------------------------------------------------ 68P25 Encryption (B319, 15 November 2026)
    { id: "indistinguishable-encryptions", name: "Indistinguishable encryptions", aliases: ["semantic security", "IND-EAV security"], kind: "eigenschaft", year: 1982, people: ["shafi-goldwasser", "silvio-micali"], yearNote: "Goldwasser and Micali (1982, published 1984).", importance: 2, complexity: 3, subarea: "68P25", field: [68, 94], msc: ["68P", "94A"], msc5: "68P25", uses: ["it:cryptosystem", "computational-indistinguishability", "cc:probabilistic-turing-machine"],
      formula: String.raw`\mathrm{Enc}_k(m_0) \approx_c \mathrm{Enc}_k(m_1)`,
      text: "A private-key encryption scheme whose keys are generated by a probabilistic polynomial-time algorithm has indistinguishable encryptions against an eavesdropper if, for any two messages m<sub>0</sub>, m<sub>1</sub> of equal length chosen by the adversary, the encryptions under a random key are computationally indistinguishable. Goldwasser and Micali (1984) showed that this is equivalent to semantic security: the ciphertext lets no efficient adversary compute anything about the message that it could not compute without it. It is the computational counterpart of Shannon's perfect secrecy and permits keys shorter than the messages (Katz and Lindell, Introduction to Modern Cryptography, Definition 3.8)." },
    // B319 round 2 (part C): algorithms on strings (68W32)
    { id: "edit-distance", name: "Edit distance", aliases: ["Levenshtein distance"], kind: "invariante", year: 1965, people: ["vladimir-levenshtein"], yearNote: "Levenshtein (1965); Damerau (1964) for single errors.", importance: 3, complexity: 2, subarea: "68W32", field: [68], msc: ["68W"], msc5: "68W32", uses: ["cc:word", "cc:alphabet"],
      formula: String.raw`d(u, v) = \min \{ \text{cost of a sequence of edit operations turning } u \text{ into } v \}`,
      text: "The edit distance of two words u and v over a finite alphabet is the least total cost of a sequence of insertions, deletions and substitutions of single letters that turns u into v; with unit costs it is the Levenshtein distance (Levenshtein 1965). With positive costs that are symmetric and satisfy the triangle inequality it is a metric on words. It equals the least cost of an alignment of u and v (Gusfield, Algorithms on Strings, Trees, and Sequences, 11.1).", short: "The edit distance of words u and v is the least total cost of a sequence of single-letter insertions, deletions and substitutions turning u into v." },
  ],
};
