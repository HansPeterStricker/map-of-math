// Proof methods with their home in combinatorics/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js combinatorics.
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
// References from other folders: "co:<id>". Rated from memory, not checked by a specialist.
window.CO_METHODS = {
  title: "Proof methods of combinatorics",
  methods: [
    { id: "double-counting", name: "Double counting", size: "step", year: "1654/1900", tags: { "lean-blueprint": ["formal-book"] }, yearNote: "Earliest source not determined.", importance: 4, complexity: 2, subarea: "05A", field: [5], msc: ["05A"], msc5: "05A19",
      text: "Counts the same set in two ways, often the incidences between two kinds of objects, and equates the results. Proves binomial identities, the handshaking lemma, Fubini-type identities and bounds in extremal combinatorics.",
      example: "gr:handshaking-lemma",
      uses: ["co:binomial-coefficient"] },
    { id: "pigeonhole-method", name: "Pigeonhole principle", size: "step", importance: 4, complexity: 1, subarea: "05D", field: [5], msc: ["05D"], msc5: "05D99",
      text: "Concludes that some box contains at least two objects when there are more objects than boxes, or more generally at least the average. Gives Dirichlet's approximation theorem, the Erdős–Szekeres theorem and Ramsey-type statements.",
      example: "co:erdos-szekeres-monotone",
      justifiedBy: ["co:pigeonhole-principle"],
      year: 1834,
      people: ["peter-gustav-lejeune-dirichlet"] },
    { id: "generating-functions", name: "Generating functions", size: "tool", importance: 4, complexity: 3, subarea: "05A", field: [5], msc: ["05A"], msc5: "05A15",
      text: "Encodes a sequence as the coefficients of a power series, so that recurrences and combinatorial constructions become algebraic operations, and reads off formulas or asymptotics. Euler's method for partitions; with complex analysis it gives asymptotic counting.",
      example: "co:euler-partition-theorem",
      justifiedBy: ["co:infinite-products-formal-series"],
      uses: ["co:generating-function", "ca:formal-power-series"],
      year: 1748, yearNote: "De Moivre (1730) used generating functions earlier.",
      people: ["leonhard-euler"] },
    { id: "bijective-proof", name: "Bijective proof", size: "step", year: "1850/1883", yearNote: "Franklin (1881), Sylvester (1882), Glaisher (1883).", importance: 3, complexity: 2, subarea: "05A", field: [5], msc: ["05A"], msc5: "05A19",
      text: "Proves that two sets have the same size by an explicit bijection between them, which also explains why. Standard for partition identities, Catalan objects, Cayley's formula (Prüfer codes) and RSK.",
      example: "co:rsk-correspondence",
      uses: ["st:bijection"] },
    { id: "probabilistic-method", name: "Probabilistic method", size: "tool", importance: 4, complexity: 3, subarea: "05D", field: [5, 60], msc: ["05D"], msc5: "05D40",
      text: "Proves that an object with a property exists by showing that a random object has it with positive probability, or that the expected number of bad events is less than one. Erdős's lower bound for Ramsey numbers; refined by alterations, the second moment method and the Lovász local lemma.",
      example: "co:erdos-ramsey-lower-bound",
      justifiedBy: ["pr:first-moment-method", "co:lovasz-local-lemma"],
      uses: ["pr:probability-space"],
      year: 1947, tags: { "wolf-prize": [1983] },
      people: ["paul-erdos"] },
    { id: "extremal-principle", name: "Extremal principle", size: "step", year: "-350/1935", yearNote: "A least element is already chosen in Euclid, Elements VII.31; earliest systematic use not determined.", importance: 3, complexity: 2, subarea: "05D", field: [5], msc: ["05D"], msc5: "05D99",
      text: "Considers an object that is extreme in some respect (smallest counterexample, longest path, maximal configuration) and shows that it has the required property or yields a contradiction. Proves Sylvester–Gallai, many results on graphs and the existence of minimal counterexamples.",
      example: "gr:turan-theorem",
      justifiedBy: ["st:naturals-well-ordered"] },
    { id: "invariant-method", name: "Invariants", size: "step", year: "1770/1879", yearNote: "Parity arguments; the 15 puzzle in Johnson and Story (1879); earliest source not determined.", importance: 3, complexity: 2, subarea: "05A", field: [5], msc: ["05A"], msc5: "05A99",
      text: "Shows that a configuration cannot be reached by finding a quantity (parity, colouring, sum modulo n) that all allowed moves preserve but that differs between start and target. Classical for puzzles, tilings and games such as the fifteen puzzle and Nim.",
      example: "gm:bouton-nim" },
    { id: "polynomial-method", name: "Polynomial method", size: "tool", importance: 2, complexity: 3, subarea: "05D", field: [5], msc: ["05D", "05B"], msc5: "05D99",
      text: "Captures a combinatorial configuration by a low-degree polynomial that vanishes on it and derives a contradiction or bound from the degree (Combinatorial Nullstellensatz, slice rank). Proves the finite field Kakeya theorem and the cap set theorem.",
      example: "co:cap-set-theorem",
      justifiedBy: ["co:combinatorial-nullstellensatz"],
      year: 1999, yearNote: "Dvir (2008) and Croot, Lev and Pach (2016) extended the method.",
      people: ["noga-alon"] },
    { id: "linear-algebra-method", name: "Linear algebra method", size: "step", importance: 2, complexity: 3, subarea: "05D", field: [5], msc: ["05D"], msc5: "05D05",
      text: "Bounds the size of a family of sets by assigning to each set a vector or polynomial and proving that they are linearly independent in a space of known dimension. Proves Fisher's inequality, the Frankl–Wilson theorem and the sensitivity theorem.",
      example: "frankl-wilson-theorem", justifiedBy: ["la:rank-nullity"],
      year: 1940, yearNote: "Babai and Frankl developed the method systematically.",
      people: ["ronald-fisher"] },
    { id: "circle-method", name: "Circle method", size: "tool", importance: 3, complexity: 4, subarea: "11P", field: [11], msc: ["11P"], msc5: "11P55",
      text: "Counts representations of a number as a sum of primes or powers by an integral of an exponential sum over the circle, splitting it into major arcs near rationals with small denominators, which give the main term, and minor arcs, which are small. Proves the Hardy–Littlewood asymptotic for Waring's problem and Vinogradov's three-primes theorem.",
      example: "co:hilbert-waring",
      year: 1918, yearNote: "Hardy and Littlewood developed the method further in the 1920s.",
      people: ["g-h-hardy", "srinivasa-ramanujan"] },
    { id: "density-increment", name: "Density increment", size: "step", importance: 2, complexity: 4, subarea: "11B", field: [11, 5], msc: ["11B"], msc5: "11B25",
      text: "Shows that a set without the desired structure has noticeably higher density on a large structured piece (a progression or subspace); iterating, the density would exceed 1. Roth's proof for three-term progressions and its descendants.",
      example: "co:szemeredi-theorem",
      year: 1953,
      people: ["klaus-roth"] },
    { id: "reflection-principle", name: "Reflection principle", size: "step", importance: 2, complexity: 2, subarea: "05A", field: [5, 60], msc: ["05A"], msc5: "05A15",
      text: "Counts lattice paths that touch a line by reflecting their initial part in that line, which gives a bijection with all paths to a reflected endpoint. Proves the ballot theorem, the formula for Catalan numbers and its Brownian analogue.",
      example: "pr:ballot-theorem",
      year: 1887,
      people: ["desire-andre"] },
    { id: "sign-reversing-involution", name: "Sign-reversing involution", size: "step", importance: 2, complexity: 3, subarea: "05A", field: [5], msc: ["05A"], msc5: "05A19",
      text: "Evaluates a signed sum by finding an involution on the objects that reverses the sign; paired objects cancel, and only the fixed points remain to be counted. Franklin's proof of the pentagonal number theorem and the Lindström–Gessel–Viennot lemma.",
      example: "co:lindstrom-gessel-viennot",
      year: 1881,
      people: ["fabian-franklin"] },
    { id: "shifting", name: "Shifting", size: "step", importance: 2, complexity: 3, subarea: "05D", field: [5], msc: ["05D"], msc5: "05D05",
      text: "Replaces the sets of a family step by step by sets with smaller elements (or moves them into one layer) without changing the size of the family and without destroying the property in question; the shifted family has more structure and is easier to bound. Proves the Erdős–Ko–Rado theorem and the Kruskal–Katona theorem.",
      example: "co:erdos-ko-rado-theorem",
      year: 1961,
      people: ["paul-erdos", "ke-zhao", "richard-rado"] },
    { id: "recursive-design-construction", name: "Recursive constructions of designs", size: "step", importance: 2, complexity: 3, subarea: "05B", field: [5], msc: ["05B"], msc5: "05B07",
      text: "Builds designs of large order from designs of smaller orders by products, doubling and pairwise balanced designs, so that a few direct constructions for small orders cover all admissible orders. Kirkman's construction of Steiner triple systems, extended by Wilson to all block designs for large orders.",
      example: "co:steiner-triple-systems",
      year: 1847, yearNote: "Wilson (1972) developed recursive constructions systematically.",
      people: ["thomas-kirkman"] },
    { id: "shelling", name: "Shelling", size: "step", importance: 2, complexity: 3, subarea: "52B", field: [52, 5], msc: ["52B", "05E"], msc5: "52B05",
      text: "Orders the facets of a polytope or complex so that each one meets the earlier ones in a ball of the boundary; the h-numbers then count the facets by the size of their restriction, which proves their non-negativity, symmetry and bounds. Bruggesser–Mani's line shellings of polytopes.",
      example: "co:upper-bound-theorem",
      year: 1971,
      people: ["heinz-bruggesser", "peter-mani-levitska"] },
  ],
};
