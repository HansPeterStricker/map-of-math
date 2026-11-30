// Proof methods with their home in algebraic-geometry/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js algebraic-geometry.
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
// References from other folders: "ag:<id>". Rated from memory, not checked by a specialist.
window.AG_METHODS = {
  title: "Proof methods of algebraic geometry",
  methods: [
    { id: "descent", name: "Descent", size: "tool", importance: 3, complexity: 4, subarea: "14A", field: [14], msc: ["14A"], msc5: "14A15",
      text: "Constructs an object or proves a property over a base by doing it over a faithfully flat (or Galois) cover and checking compatibility on the overlaps. Galois descent, fpqc descent and Hilbert's theorem 90 are its classical forms.",
      example: "ag:faithfully-flat-descent",
      justifiedBy: ["gal:hilbert-90", "ag:faithfully-flat-descent"],
      uses: ["ag:faithfully-flat"],
      year: "1956/1959", yearNote: "Weil (1956); Grothendieck (1959).",
      people: ["andre-weil", "alexander-grothendieck"] },
    { id: "spreading-out", name: "Spreading out and reduction modulo p", size: "tool", importance: 2, complexity: 4, subarea: "14A", field: [14], msc: ["14A", "14G"], msc5: "14A15",
      text: "Descends a variety over ℂ to a finitely generated ring, reduces it modulo primes, solves the problem over finite fields with Frobenius or counting, and returns to characteristic 0. Gives the Ax–Grothendieck theorem, Mori's bend-and-break and Deligne–Illusie's proof of Hodge decomposition.",
      example: "mt:ax-grothendieck",
      uses: ["ar:reduction-mod-p"],
      year: "1960/1966", yearNote: "Grothendieck (EGA IV, 1964–66); earliest systematic use not determined.",
      people: ["alexander-grothendieck"] },
    { id: "blowing-up", name: "Blowing up", size: "tool", importance: 3, complexity: 4, subarea: "14E", field: [14], msc: ["14E"], msc5: "14E15",
      text: "Replaces a point or subvariety by the variety of directions through it, separating branches and resolving the indeterminacy of rational maps. Used to resolve singularities, to compute intersection numbers and to compare birational varieties.",
      example: "ag:resolution-of-singularities",
      uses: ["ag:blow-up"],
      year: "1871/1890", yearNote: "M. Noether (1871–90); Zariski (1940s). Zariski developed the method further in the 1940s.",
      people: ["max-noether"] },
    { id: "parameter-count", name: "Parameter count", size: "step", year: "1857/1874", yearNote: "Riemann (1857) counts moduli; Brill and Noether (1874).", importance: 2, complexity: 3, subarea: "14A", field: [14], msc: ["14A"], msc5: "14A10",
      text: "Proves existence or bounds a family by comparing dimensions: the dimension of the space of objects, of conditions and of fibres. Rigorous through the theorem on the dimension of fibres; classical in enumerative geometry and moduli.",
      example: "ag:fibre-dimension",
      justifiedBy: ["ag:fibre-dimension"] },
    { id: "devissage", name: "Dévissage", size: "step", importance: 2, complexity: 4, subarea: "14F", field: [14, 19], msc: ["14F", "19E"], msc5: "14F06",
      text: "Proves a statement for all coherent sheaves (or modules) by filtering them with quotients of a simple form, proving it for these and passing through short exact sequences. Grothendieck's standard way to reduce finiteness and vanishing theorems to special cases.",
      example: "ag:proper-direct-image-coherent",
      uses: ["ag:coherent-sheaf"],
      year: 1957,
      people: ["alexander-grothendieck"] },
    { id: "splitting-principle-method", name: "Splitting principle", size: "step", importance: 2, complexity: 4, subarea: "14C", field: [14, 55], msc: ["14C", "55R"], msc5: "14C17",
      text: "Proves identities between characteristic classes by pulling back to a space over which the bundle splits into line bundles, where the identity becomes one between symmetric functions of the roots. Used for Chern classes, the Chern character and Riemann–Roch.",
      example: "kt:splitting-principle-k-theory",
      justifiedBy: ["ag:splitting-principle"],
      uses: ["ag:chern-classes"],
      year: 1958,
      people: ["armand-borel", "friedrich-hirzebruch", "alexander-grothendieck"] },
    { id: "degeneration-method", name: "Degeneration and specialization", size: "tool", importance: 2, complexity: 4, subarea: "14D", field: [14], msc: ["14D", "14C"], msc5: "14D06",
      text: "Puts the object into a flat family whose special member is simpler (a singular or reducible curve, the normal cone of a subvariety), proves the statement there and carries it to the general member by semicontinuity or flatness. Proves Brill–Noether theory and defines intersection products by deformation to the normal cone.",
      example: "ag:brill-noether-theorem",
      justifiedBy: ["ag:semicontinuity-theorem"],
      year: "1874/1980", yearNote: "Classical degeneration arguments (Schubert, Castelnuovo); Griffiths and Harris (1980). Named in connection with this method: Griffiths–Harris; Fulton–MacPherson (deformation to the normal cone).",
       },
  ],
};
