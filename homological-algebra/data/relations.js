// Relations with their home in homological algebra: analogies and the kinds of shared_scripts/relation-kinds.js (todo B178, B377;
// model in graphs/CLAUDE.md, section 2.8; checked by tests/check-relations.js). Created with todo B1389.3 (2026-12-17).
window.HA_RELATIONS = {
  title: "Relations with their home in homological algebra",
  relations: [
    // B1389.3 (2026-12-17): first analogies of areas without one
    { kind: "analogy", a: "ha:chain-homotopy", b: "top:homotopy",
      text: "A chain homotopy h with f − g = dh + hd is the algebraic counterpart of a homotopy between continuous maps: a homotopy of maps induces a chain homotopy between the maps of singular chains, and in both settings homotopic maps induce the same map in homology. Quillen's model categories describe chain complexes and topological spaces with the same axioms." },
    { kind: "analogy", a: "ha:long-exact-homology-sequence", b: "top:long-exact-sequence-fibration",
      text: "A short exact sequence of chain complexes gives a long exact sequence of homology groups; a fibre bundle F → E → B gives a long exact sequence of homotopy groups, with the base B in the role of the quotient complex. In Quillen's homotopical algebra both are long exact sequences of a fibre sequence; the homotopy sequence ends with the pointed sets π<sub>0</sub>." },
  ],
  subareaAnalogies: [],
};
