// Proof methods with their home in linear-algebra/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js linear-algebra.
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
// References from other folders: "la:<id>". Rated from memory, not checked by a specialist.
window.LA_METHODS = {
  title: "Proof methods of linear algebra",
  methods: [
    { id: "row-reduction", name: "Gaussian elimination", size: "step", importance: 3, complexity: 2, subarea: "matrices", field: [15], msc: ["15A"], msc5: "15A06",
      text: "Transforms a matrix by elementary row operations into reduced row echelon form, which displays rank, kernel and solvability at once. Proves results on linear systems, rank and invertibility constructively; the same steps compute determinants.",
      short: "Gaussian elimination transforms a matrix by elementary row operations into reduced row echelon form, which displays rank, kernel and solvability.",
      example: "la:rouche-capelli",
      justifiedBy: ["la:gaussian-elimination"],
      uses: ["la:row-echelon-form"],
      year: "-200/263", yearNote: "Nine Chapters on the Mathematical Art (compiled before AD 100, commentary by Liu Hui 263); Gauss (1809–10) for least squares.",
      people: ["chinese-mathematicians"] },
    { id: "dimension-count", name: "Dimension counting", size: "step", year: "1844/1930", yearNote: "Earliest source not determined.", importance: 3, complexity: 2, subarea: "spaces", field: [15], msc: ["15A"], msc5: "15A03",
      text: "Shows that a linear system has a non-zero solution, two subspaces intersect or a map is injective by comparing dimensions. More unknowns than equations, rank–nullity and Grassmann's formula are the usual forms.",
      short: "Dimension counting shows that a linear system has a non-zero solution, two subspaces intersect or a map is injective by comparing dimensions.",
      example: "la:dimension-formula-subspaces",
      justifiedBy: ["la:rank-nullity"] },
    { id: "normal-form-method", name: "Reduction to a normal form", size: "step", year: "1861/1870", yearNote: "Smith (1861), Weierstrass (1868), Jordan (1870).", importance: 3, complexity: 3, subarea: "spectral", field: [15], msc: ["15A"], msc5: "15A21",
      text: "Proves a statement about a matrix by choosing a basis in which it is diagonal, triangular or in Jordan form, where the statement is a calculation. Applies whenever the statement is invariant under conjugation.",
      short: "Reduction to a normal form proves a statement about a matrix by choosing a basis in which it is diagonal, triangular or in Jordan form.",
      example: "la:cayley-hamilton-theorem",
      justifiedBy: ["la:jordan-normal-form", "la:spectral-theorem"],
      uses: ["la:diagonalizable"] },
    { id: "orthogonalization", name: "Orthogonalization", size: "step", importance: 2, complexity: 2, subarea: "forms", field: [15], msc: ["15A"], msc5: "15A63",
      text: "Replaces a basis by an orthonormal one by subtracting projections step by step (Gram–Schmidt). Gives QR factorizations, orthogonal polynomials and orthonormal bases of inner product spaces.",
      short: "Orthogonalization replaces a basis by an orthonormal one by subtracting projections step by step.",
      example: "la:orthonormal-basis-existence",
      justifiedBy: ["la:gram-schmidt"],
      uses: ["la:orthonormal-family"],
      year: 1907,
      people: ["jorgen-pedersen-gram", "erhard-schmidt"] },
  ],
};
