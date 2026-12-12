// Profile of the area Topology (todo B255). Texts by hand; the lists of the profile (main concepts and theorems, open
// conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.TOP_PROFILE = {
  area: {
    about: "General topology (MSC 54), algebraic topology (55) and the topology of manifolds and cell complexes (57), " +
      "together with smooth manifolds and differential forms (58A), which this landscape places here rather than in global " +
      "analysis. The area studies spaces and maps up to homeomorphism, homotopy or diffeomorphism and the invariants that " +
      "distinguish them.",
    questions: [
      { text: "Which properties of spaces are preserved by continuous maps, and which conditions make a space metrizable or compactifiable?", ref: "54" },
      { text: "How can one show that two spaces or two maps are not homeomorphic or not homotopic, and which algebraic invariants decide this?", ref: "55" },
      { text: "How are manifolds of a given dimension classified, up to homeomorphism and up to diffeomorphism?", ref: "57" },
      { text: "When are two knots equivalent, and which invariants separate them?", ref: "57K" },
      { text: "What does a smooth structure add to a topological manifold, and how many different smooth structures can it carry?", ref: "57R, 58A" },
    ],
    thinking: [
      { tag: "algebraic invariants", text: "A space is assigned groups or rings (fundamental group, homology, cohomology) so that continuous maps give homomorphisms; an algebraic obstruction then rules out a map." },
      { tag: "homotopy invariance", text: "Invariants that do not change under continuous deformation allow a space to be replaced by a simpler one of the same homotopy type." },
      { tag: "cutting and gluing", text: "Spaces are decomposed into cells, handles or open sets; exact sequences such as Mayer–Vietoris compute the invariants from the pieces." },
      { tag: "general position", text: "Maps are perturbed until they are transverse; preimages of regular values and intersections then become manifolds that can be counted." },
      { tag: "compactness", text: "Local properties become global through finite subcovers; in general spaces nets or filters take the place of sequences." },
      { tag: "coverings and lifting", text: "Covering spaces correspond to subgroups of the fundamental group; lifting problems are decided through this correspondence." },
    ],
    origin: "Euler's problem of the bridges of Königsberg (1736) and his polyhedron formula are early topological results. " +
      "Riemann studied the connectivity of surfaces in 1857, and Cantor's work on point sets in the 1870s and 1880s led to " +
      "general topology. Poincaré's <i>Analysis situs</i> (1895) introduced the fundamental group and homology. Fréchet " +
      "defined metric spaces in 1906 and Hausdorff topological spaces in 1914; Brouwer proved the invariance of dimension " +
      "and his fixed point theorem around 1910–1912. Homology became a theory of groups following Emmy Noether in the 1920s, " +
      "and Eilenberg and Steenrod axiomatized it in 1952. From the 1950s differential topology (Thom, Milnor, Smale) and " +
      "from the 1980s four-dimensional topology became central.",
    events: [
      { year: 1895, text: "Poincaré: Analysis situs" },
      { year: 1906, text: "Fréchet: metric spaces in his thesis" },
      { year: 1914, text: "Hausdorff: Grundzüge der Mengenlehre, topological spaces" },
      { year: 1952, text: "Eilenberg and Steenrod: Foundations of Algebraic Topology" },
    ],
    sources: [
      { who: "J. R. Munkres", title: "Topology", year: "2nd ed. 2000" },
      { who: "A. Hatcher", title: "Algebraic Topology", year: "2002" },
      { who: "G. E. Bredon", title: "Topology and Geometry", year: "1993" },
      { who: "J. W. Milnor", title: "Topology from the Differentiable Viewpoint", year: "1965" },
      { who: "R. Bott, L. W. Tu", title: "Differential Forms in Algebraic Topology", year: "1982", note: "58A" },
      { who: "D. Rolfsen", title: "Knots and Links", year: "1976", note: "57K" },
    ],
  },
};
