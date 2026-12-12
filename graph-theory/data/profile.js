// Profile of the area Graph theory (todo B255). Texts by hand; the lists of the profile (main concepts and theorems, open
// conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.GR_PROFILE = {
  area: {
    about: "Graphs, that is vertices joined by edges, and the structure they can have: paths and cycles, connectivity, " +
      "embeddings in the plane and in surfaces, minors, colourings, matchings and factors. Further topics are extremal and " +
      "random graphs and the eigenvalues of the matrices attached to a graph. The folder covers MSC 05C.",
    questions: [
      { text: "When does a graph contain a given structure (a perfect matching, a Hamiltonian cycle, k disjoint paths), and is there a condition that can be checked efficiently?" },
      { text: "What determines the chromatic number of a graph, and which local or structural conditions bound it?" },
      { text: "What do the graphs look like that do not contain a given minor or a given induced subgraph?" },
      { text: "How many edges force a given subgraph, and what does a typical graph with n vertices and m edges look like?" },
      { text: "What do the eigenvalues of the adjacency or Laplacian matrix say about connectivity, expansion and colourings?" },
    ],
    thinking: [
      { tag: "min–max duality", text: "The largest number of disjoint objects of one kind equals the smallest number of objects of another kind that meet all of them (Menger, Kőnig, max-flow min-cut); both sides give a certificate." },
      { tag: "augmenting paths", text: "A non-optimal solution is improved along an alternating path; if no such path exists, the obstruction is a certificate of optimality." },
      { tag: "decomposition", text: "A graph is cut along small separators into pieces of simpler structure (blocks, tree decompositions, the structure theorem for minor-closed classes)." },
      { tag: "minimal counterexample", text: "A smallest counterexample cannot contain certain configurations; discharging shows that every graph of the class contains one of them." },
      { tag: "regularity and randomness", text: "A large dense graph is partitioned into a bounded number of pairs that behave like random bipartite graphs; counting then reduces to the random case." },
      { tag: "spectra", text: "Properties of the graph are read off from eigenvalues and eigenvectors of its matrices, as in Cheeger-type inequalities." },
    ],
    origin: "Euler's solution of the problem of the Königsberg bridges (1736) is usually taken as the first result of graph " +
      "theory. In the nineteenth century trees appeared in Kirchhoff's work on electrical networks (1847) and in Cayley's " +
      "enumeration of chemical isomers, and the four colour problem was raised in 1852. Kőnig's book of 1936 was the first " +
      "textbook of the subject. After the Second World War the field grew quickly: Erdős and Rényi founded the theory of " +
      "random graphs (1959–1960), the four colour theorem was proved with computer help in 1976, and Robertson and Seymour " +
      "developed the theory of graph minors in a series of papers from 1983 on.",
    events: [
      { year: 1852, text: "Francis Guthrie poses the four colour problem" },
      { year: 1857, text: "Hamilton's icosian game: cycles through all vertices of the dodecahedron" },
      { year: 1936, text: "Kőnig: Theorie der endlichen und unendlichen Graphen, the first textbook" },
      { year: 1959, text: "Erdős and Rényi: “On random graphs I”" },
      { year: 1983, text: "Robertson and Seymour: first paper of the series Graph Minors" },
    ],
    sources: [
      { who: "R. Diestel", title: "Graph Theory", year: "6th ed. 2025" },
      { who: "J. A. Bondy, U. S. R. Murty", title: "Graph Theory", year: "2008" },
      { who: "B. Bollobás", title: "Modern Graph Theory", year: "1998" },
      { who: "B. Bollobás", title: "Random Graphs", year: "2nd ed. 2001", note: "random graphs" },
      { who: "L. Lovász, M. D. Plummer", title: "Matching Theory", year: "1986", note: "matchings" },
      { who: "A. E. Brouwer, W. H. Haemers", title: "Spectra of Graphs", year: "2012", note: "spectra" },
    ],
  },
};
