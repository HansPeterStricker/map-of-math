// Proof methods with their home in homological-algebra/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js homological-algebra.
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
// References from other folders: "ha:<id>". Rated from memory, not checked by a specialist.
window.HA_METHODS = {
  title: "Proof methods of homological algebra",
  methods: [
    { id: "long-exact-sequence-argument", name: "Long exact sequence argument", size: "step", year: "194X", yearNote: "Exact sequences in Hurewicz (1941) and Kelley and Pitcher (1947); systematic in Eilenberg and Steenrod (announced 1945, book 1952).", importance: 3, complexity: 3, subarea: "derived", field: [18], msc: ["18G"], msc5: "18G10",
      text: "Places an unknown group in the long exact sequence of a short exact sequence and computes it from its neighbours, or shows that it vanishes. The standard way to compute homology, cohomology and derived functors.",
      short: "The long exact sequence argument places an unknown group in a long exact sequence and computes it from its neighbours or shows that it vanishes.",
      example: "ha:cone-acyclic-iff-quasi-isomorphism",
      justifiedBy: ["ha:long-exact-homology-sequence", "ha:long-exact-sequence-derived-functors"],
      uses: ["ha:homology"] },
    { id: "dimension-shifting", name: "Dimension shifting", size: "step", year: "195X", yearNote: "Cartan and Eilenberg (1956) and Grothendieck (1957).", importance: 2, complexity: 4, subarea: "derived", field: [18], msc: ["18G"], msc5: "18G10",
      text: "Embeds an object into an injective (or covers it by a projective) object and uses the long exact sequence to identify the n-th derived functor of it with the (n − 1)-th derived functor of the cokernel (kernel). Reduces statements about all degrees to degree 1.",
      short: "Dimension shifting embeds an object into an injective (or covers it by a projective) one to lower the degree of a derived functor by one.",
      example: "ha:acyclic-resolutions-compute-derived-functors",
      justifiedBy: ["ha:long-exact-sequence-derived-functors", "ct:enough-injectives-grothendieck"] },
  ],
};
