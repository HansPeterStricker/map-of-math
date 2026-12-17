// Relations with their home in general algebra: analogies and the kinds of shared_scripts/relation-kinds.js (todo B178, B377;
// model in graphs/CLAUDE.md, section 2.8; checked by tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.GA_RELATIONS = {
  title: "Relations with their home in general algebra",
  relations: [
    // B1389.1 (2026-12-17): Stone duality and Gelfand duality, entered between statements because no theory of Stone duality exists
    { kind: "analogy", a: "ga:stone-duality", b: "fa:gelfand-naimark",
      text: "Both dualities recover a compact Hausdorff space from an algebra of functions on it: Stone duality a totally disconnected space from the Boolean algebra of its clopen sets, which are its continuous functions to {0, 1}, Gelfand duality any compact Hausdorff space from the commutative C*-algebra of its continuous complex functions. In both the points are recovered as the homomorphisms to the smallest algebra, {0, 1} or ℂ; for a totally disconnected space the clopen sets are the idempotents of the C*-algebra." },
    { kind: "analogy", a: "ga:stone-representation-theorem", b: "fa:gelfand-representation-theorem",
      text: "Stone represents a Boolean algebra by clopen sets of the space of its ultrafilters, Gelfand a commutative Banach algebra by continuous functions on the space of its characters; in both the points of the space are the homomorphisms to the base algebra, {0, 1} or ℂ, which correspond to the maximal ideals. Stone's map is always an isomorphism, Gelfand's only a homomorphism, an isometric isomorphism for commutative C*-algebras." },
    // B377.6 (2026-11-16): 1 relation transferred
    { kind: "refutation", from: "ga:finite-lattice-representation-problem-counterexample", to: "ga:finite-lattice-representation-problem",
      text: "A finite lattice that is not the congruence lattice of any finite algebra." },
  ],
  subareaAnalogies: [],
};
