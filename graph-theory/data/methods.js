// Proof methods with their home in graph-theory/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js graph-theory.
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
// References from other folders: "gr:<id>". Rated from memory, not checked by a specialist.
window.GR_METHODS = {
  title: "Proof methods of graph theory",
  methods: [
    { id: "regularity-method", name: "Regularity method", size: "tool", importance: 3, complexity: 4, subarea: "extremal", field: [5], msc: ["05C"], msc5: "05C35",
      text: "Partitions a large graph into boundedly many parts such that almost all pairs behave like random bipartite graphs, and counts subgraphs in the reduced graph (counting lemma). Proves the removal lemmas, Roth's theorem and the Erdős–Stone theorem.",
      short: "The regularity method partitions a large graph into boundedly many parts with random-like pairs and counts subgraphs in the reduced graph.",
      example: "gr:triangle-removal-lemma",
      justifiedBy: ["gr:szemeredi-regularity-lemma"],
      uses: ["gr:graph"],
      year: 1975,
      people: ["endre-szemeredi"] },
    { id: "augmenting-paths", name: "Augmenting paths", size: "step", importance: 3, complexity: 2, subarea: "matchings", field: [5, 90], msc: ["05C"], msc5: "05C70",
      text: "Improves a matching or flow along a path that alternates between used and unused edges until no such path exists; then a dual object (a cover or cut) certifies optimality. Proves Kőnig's, Hall's and Menger's theorems and max-flow min-cut.",
      short: "Augmenting paths improve a matching or flow along alternating paths until none exists, when a dual cover or cut certifies optimality.",
      example: "gr:koenig-egervary-theorem",
      justifiedBy: ["gr:berge-lemma", "opt:augmenting-path-optimality"],
      year: 1931, yearNote: "Berge (1957) stated the general lemma.",
      people: ["denes-konig"] },
    { id: "discharging", name: "Discharging", size: "step", importance: 2, complexity: 3, subarea: "planarity", field: [5], msc: ["05C"], msc5: "05C10",
      text: "Assigns charges to vertices and faces of a planar graph with negative total sum (by Euler's formula), redistributes them by local rules and concludes that some unavoidable configuration occurs. The method of the proof of the four colour theorem.",
      short: "Discharging assigns charges of negative total to a planar graph, redistributes them by local rules and finds an unavoidable configuration.",
      example: "gr:four-color-theorem",
      justifiedBy: ["gr:euler-polyhedron-formula"],
      year: 1904, yearNote: "Heesch developed the method systematically.",
      people: ["paul-wernicke"] },
    { id: "spectral-method", name: "Spectral method", size: "tool", importance: 2, complexity: 3, subarea: "spectral", field: [5], msc: ["05C"], msc5: "05C50",
      text: "Bounds combinatorial quantities of a graph (expansion, chromatic number, diameter) by the eigenvalues of its adjacency or Laplace matrix. Proves the Cheeger inequality for graphs and the Hoffman–Singleton theorem.",
      short: "The spectral method bounds graph quantities such as expansion or chromatic number by eigenvalues of the adjacency or Laplace matrix.",
      example: "gr:hoffman-singleton-theorem",
      justifiedBy: ["la:spectral-theorem"],
      uses: ["la:eigenvalue"],
      year: 1960,
      people: ["alan-j-hoffman", "robert-r-singleton"] },
    { id: "kempe-chains", name: "Kempe chains", size: "step", importance: 2, complexity: 2, subarea: "planarity", field: [5], msc: ["05C"], msc5: "05C15",
      text: "Recolours a vertex colouring by swapping two colours on a connected two-coloured subgraph, which frees a colour at a chosen vertex. Proves the five colour theorem and Vizing-type results.",
      short: "Kempe chains recolour a vertex colouring by swapping two colours on a connected two-coloured subgraph, freeing a colour at a chosen vertex.",
      example: "gr:five-color-theorem",
      year: 1879,
      people: ["alfred-kempe"] },
    { id: "topological-method", name: "Topological method", size: "tool", importance: 2, complexity: 4, subarea: "basics", field: [5, 55], msc: ["05C", "55M"], msc5: "05C15",
      text: "Attaches to a combinatorial object a topological space with a free ℤ/2-action (a neighbourhood complex, a configuration space, a sphere of points) and uses the Borsuk–Ulam theorem or its relatives to show that a colouring or partition with too few parts cannot exist. Lovász's proof of the Kneser conjecture started topological combinatorics.",
      short: "The topological method attaches a space with a free ℤ/2-action to a combinatorial object and uses Borsuk–Ulam to rule out colourings or partitions.",
      example: "gr:lovasz-kneser-theorem",
      justifiedBy: ["top:borsuk-ulam-theorem"],
      year: 1978, tags: { "wolf-prize": [1999] },
      people: ["laszlo-lovasz"] },
    { id: "absorption-method", name: "Absorption method", size: "tool", importance: 2, complexity: 4, subarea: "extremal", field: [5], msc: ["05C", "05B"], msc5: "05C70",
      text: "Sets aside in advance a small flexible structure (an absorber) that can take up any small leftover, covers almost everything by a random greedy procedure such as the Rödl nibble and lets the absorber complete the cover exactly. Proves existence of designs, decompositions and spanning structures.",
      short: "The absorption method reserves a flexible absorber, covers almost everything by a random greedy process and lets the absorber complete the cover.",
      example: "co:existence-of-designs",
      year: 2006,
      people: ["vojtech-rodl", "andrzej-rucinski", "endre-szemeredi"] },
    { id: "energy-increment", name: "Energy increment", size: "step", importance: 2, complexity: 3, subarea: "extremal", field: [5], msc: ["05C"], msc5: "05C35",
      text: "Measures a partition by a bounded quantity, the mean square density (energy), and shows that every refinement along a witness of irregularity raises it by a fixed amount; so the refinement stops after a bounded number of steps. Proves Szemerédi's regularity lemma and its arithmetic versions; related to, but different from, density increment.",
      short: "Energy increment refines a partition so that each step raises its bounded mean square density by a fixed amount, so the refinement soon stops.",
      example: "gr:szemeredi-regularity-lemma",
      justifiedBy: ["ana:cauchy-schwarz-inequality"],
      year: 1975, tags: { "lean-blueprint": ["graphons"] },
      people: ["endre-szemeredi"] },
  ],
};
