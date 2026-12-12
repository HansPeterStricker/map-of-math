// Profile of the area Group theory (todo B255). Texts by hand; the lists of the profile (main concepts and theorems, open
// conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.GT_PROFILE = {
  area: {
    about: "Groups, their homomorphisms and their actions (MSC 20 without 20C, which forms the area representation theory). " +
      "The area covers permutation groups, the structure of finite groups, abelian groups, groups given by generators and " +
      "relations and their geometry, linear and algebraic groups, group cohomology, and semigroups and monoids. Lie groups " +
      "and topological groups belong to Lie theory.",
    questions: [
      { text: "Which finite simple groups exist, and how is an arbitrary finite group assembled from them?", ref: "20D" },
      { text: "What does the order of a finite group force about its subgroups and its structure?", ref: "20D" },
      { text: "When is a group given by generators and relations trivial, finite or free, and can its word problem be solved?", ref: "20E, 20F" },
      { text: "How are abelian groups of a given kind (finitely generated, torsion, divisible) classified?", ref: "20K" },
      { text: "Which properties of an infinite finitely generated group are determined by its large-scale geometry?", ref: "20F" },
    ],
    thinking: [
      { tag: "actions", text: "A group is studied through the sets it acts on. Orbits and stabilizers turn an action into arithmetic with indices." },
      { tag: "counting with orders", text: "Divisibility conditions from Lagrange's theorem and from the class equation restrict the groups of a given order." },
      { tag: "composition and extension", text: "A finite group is broken into simple composition factors; what remains is how they are put together, which cohomology measures." },
      { tag: "local analysis", text: "The structure of a finite group is read off from the normalizers and centralizers of its p-subgroups." },
      { tag: "free groups and presentations", text: "Every group is a quotient of a free group; free products and amalgams build groups from smaller ones." },
      { tag: "large-scale geometry", text: "A finitely generated group acts on its Cayley graph; properties of the graph that are invariant under quasi-isometry become invariants of the group." },
    ],
    origin: "Groups appeared first as groups of permutations: Lagrange (1770–1771) studied permutations of the roots of " +
      "equations, and Galois used the group of an equation to decide solvability by radicals; his work was published by " +
      "Liouville in 1846. Cayley gave an abstract definition of a finite group in 1854, and Jordan's <i>Traité des " +
      "substitutions</i> (1870) was the first comprehensive account. Sylow's theorems (1872), Hölder's work on composition " +
      "series and Burnside's book (1897) founded the theory of finite groups. Dyck introduced groups given by generators and " +
      "relations in 1882, and Dehn formulated their decision problems in 1911. In the second half of the twentieth century " +
      "the classification of the finite simple groups and, from the 1980s, geometric group theory following Gromov became " +
      "the main lines of research.",
    events: [
      { year: 1846, text: "Liouville publishes Galois's work" },
      { year: 1854, text: "Cayley: abstract definition of a finite group" },
      { year: 1870, text: "Jordan: Traité des substitutions et des équations algébriques" },
      { year: 1897, text: "Burnside: Theory of Groups of Finite Order" },
      { year: 1911, text: "Dehn: word, conjugacy and isomorphism problems" },
      { year: 1987, text: "Gromov: Hyperbolic groups" },
    ],
    sources: [
      { who: "J. J. Rotman", title: "An Introduction to the Theory of Groups", year: "4th ed. 1995" },
      { who: "D. J. S. Robinson", title: "A Course in the Theory of Groups", year: "2nd ed. 1996" },
      { who: "R. C. Lyndon, P. E. Schupp", title: "Combinatorial Group Theory", year: "1977" },
      { who: "K. S. Brown", title: "Cohomology of Groups", year: "1982" },
      { who: "C. Löh", title: "Geometric Group Theory: An Introduction", year: "2017" },
      { who: "J. M. Howie", title: "Fundamentals of Semigroup Theory", year: "1995", note: "20M" },
    ],
  },
};
