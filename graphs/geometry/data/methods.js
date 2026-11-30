// Proof methods with their home in geometry/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js geometry.
//
// Fields of a method:
//   id, name     identifier (unique in this file) and English name
//   size         "tool" (a large tool that carries whole proofs or theories) or "step" (a small recurring step)
//   importance   1 to 5, for the whole of mathematics (skill 20-rating-importance, section 2.4)
//   area, field, msc, msc5   classification as for theorems (area: an area key of this folder)
//   text         what the method does and when it applies; synonyms
//   example      a typical theorem proved with the method ("<prefix>:<id>")
//   justifiedBy  theorems that prove that the method is correct (optional)
//   uses         concepts the method needs (optional)
//   year, who    first use or first systematic use (optional)
// The proofs that apply a method name it in their field `methods` (data/theorem-graph.js; assigned in a later step).
// References from other folders: "geo:<id>". Rated from memory, not checked by a specialist.
window.GEO_METHODS = {
  title: "Proof methods of geometry",
  methods: [
    { id: "coordinate-method", name: "Method of coordinates", size: "tool", importance: 4, area: "51N", field: [51], msc: ["51N", "51M"], msc5: "51N20",
      text: "Describes points by numbers and curves by equations, so that geometric statements become algebraic identities or inequalities. Descartes's analytic geometry; complex numbers, vectors and barycentric coordinates are its variants.",
      example: "geo:law-of-cosines",
      justifiedBy: ["geo:euclidean-plane-coordinates"],
      uses: ["geo:euclidean-space"],
      year: 1637,
      who: "Descartes, Fermat" },
    { id: "method-of-exhaustion", name: "Method of exhaustion", size: "tool", importance: 3, area: "51M", field: [51], msc: ["51M"], msc5: "51M25",
      text: "Determines an area or volume by enclosing the figure between inscribed and circumscribed figures of known size whose difference becomes arbitrarily small, with a double reductio for the limit. Eudoxus's precursor of the integral, used by Archimedes for the circle, sphere and parabolic segment.",
      example: "geo:archimedes-circle-measurement",
      year: -370,
      who: "Eudoxus; Archimedes" },
    { id: "geometric-transformation", name: "Geometric transformations", size: "step", importance: 3, area: "51M", field: [51], msc: ["51M", "51F"], msc5: "51M04",
      text: "Moves a figure by a reflection, rotation, similarity, inversion or projective map that preserves the property in question and brings it into a simpler position. Klein's view of geometry as the study of invariants of a group made the method systematic.",
      example: "geo:ptolemy-theorem",
      justifiedBy: ["geo:chasles-classification", "geo:cross-ratio-invariant"],
      year: 1872,
      who: "Klein; Steiner (inversion)" },
    { id: "dissection", name: "Dissection (cut and rearrange)", size: "step", importance: 2, area: "51M", field: [51], msc: ["51M"], msc5: "51M25",
      text: "Proves an equality of areas or volumes by cutting one figure into pieces that rearrange into the other. Several proofs of the Pythagorean theorem; Hilbert's third problem asks when it works in space.",
      example: "geo:pythagorean-theorem" },
    { id: "symmetrization", name: "Steiner symmetrization", size: "step", importance: 2, area: "52A", field: [52], msc: ["52A"], msc5: "52A40",
      text: "Replaces a convex body by a body symmetric in a hyperplane with the same volume and no larger surface area; repeating it converges to a ball. Proves the isoperimetric inequality and other extremal properties of the ball.",
      example: "geo:isoperimetric-inequality",
      justifiedBy: ["geo:blaschke-selection"],
      year: 1838,
      who: "Steiner" },
    { id: "comparison-geometry", name: "Comparison with constant curvature", size: "tool", importance: 2, area: "53C", field: [53], msc: ["53C"], msc5: "53C20",
      text: "Bounds lengths, angles, volumes or Jacobi fields of a Riemannian manifold by those of a space form when the curvature is bounded. Proves the Bonnet–Myers and Cartan–Hadamard theorems and the sphere theorems.",
      example: "geo:myers-theorem",
      justifiedBy: ["geo:second-variation-formula"],
      year: 1951,
      who: "Rauch; Toponogov, Bishop" },
    { id: "moser-path-method", name: "Moser's path method", size: "step", importance: 2, area: "53D", field: [53], msc: ["53D"], msc5: "53D05",
      text: "Shows that two structures (symplectic forms, volume forms) are equivalent by joining them by a path and integrating a time-dependent vector field that moves one into the other. Proves Darboux's theorem and Moser's theorem on volume forms.",
      example: "geo:darboux-theorem",
      year: 1965,
      who: "Moser" },
    { id: "bochner-technique", name: "Bochner technique", size: "tool", importance: 3, area: "53C", field: [53, 32, 58], msc: ["53C", "32L", "58J"], msc5: "53C21",
      text: "Writes a Laplace-type operator as a sum of squares plus a curvature term (Bochner or Weitzenböck formula, Lichnerowicz formula for the Dirac operator, Bochner–Kodaira–Nakano identity); integrating over the manifold shows that harmonic forms, spinors or sections vanish or are parallel when the curvature has a sign. Proves vanishing theorems in Riemannian and complex geometry.",
      example: "ag:kodaira-vanishing",
      year: 1946,
      who: "Bochner" },
  ],
};
