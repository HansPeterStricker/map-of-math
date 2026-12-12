// Analogies with their home in Galois theory (todo B178; model in graphs/CLAUDE.md, section 2.8; checked by
// tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.GAL_RELATIONS = {
  title: "Relations with their home in Galois theory",
  relations: [
    // B377.6 (2026-11-16): 1 relation transferred
    { kind: "partial-result", from: "gal:shafarevich-solvable", to: "gal:inverse-galois-problem",
      text: "The case of the finite solvable groups." },
    // B486.4 (2026-11-17): the dictionary "Galois theory and covering spaces" between the theories Galois theory and covering
    // space theory (user, 17 November 2026: decision F1 → A of reports/B486 2026-11-17 Woerterbuecher/plan.md); until then an
    // analogy between the subareas gal|12F and top|57M
    { kind: "analogy", a: "gal:galois-theory", b: "top:covering-space-theory", id: "galois-and-coverings",
      name: "Galois theory and covering spaces",
      text: "Field extensions behave like covering spaces: intermediate fields of a Galois extension correspond to subgroups of its Galois group as connected coverings of a space correspond to subgroups of its fundamental group. Grothendieck's Galois theory of étale coverings (SGA 1) contains both.",
      pairs: [
        { a: "gal:field-extension", b: "top:covering-map",
          text: "A finite field extension L/K is the counterpart of a finite covering Y → X: the degree [L : K] corresponds to the number of sheets, the automorphisms of L over K to the deck transformations." },
        { a: "gal:fundamental-theorem-of-galois-theory", b: "top:covering-classification",
          text: "Intermediate fields correspond to subgroups of the Galois group, as intermediate coverings of a universal covering correspond to subgroups of the fundamental group." },
        // B410.6 (2026-11-16): end changed from top:fundamental-group (55Q) to the new node top:normal-covering (57M)
        { a: "gal:galois-extension", b: "top:normal-covering",
          text: "A Galois extension corresponds to a normal covering, and its Galois group to the group of deck transformations: the Galois group acts simply transitively on the roots of the minimal polynomial of a primitive element as the deck transformations act simply transitively on every fibre, and in both cases the order of the group equals the degree, [L : K] or the number of sheets." },
        { a: "gal:separable-closure", b: "top:universal-covering",
          text: "The separable closure of a field is the counterpart of the universal covering of a connected, locally simply connected space: every finite separable extension embeds into it, as every connected covering is covered by the universal covering, and its automorphisms over the base form the absolute Galois group, as the deck transformations of the universal covering form the fundamental group." },
        { a: "gal:absolute-galois-group", b: "top:fundamental-group",
          text: "The absolute Galois group classifies the finite separable extensions of a field as the fundamental group classifies the connected coverings of a space. The absolute Galois group is profinite and corresponds to the profinite completion of the fundamental group; for ℂ(t) the Galois group of the maximal extension unramified outside finitely many given points is the profinite completion of the fundamental group of the sphere without these points (Riemann existence theorem)." },
      ],
    },
  ],
  subareaAnalogies: [],
};
