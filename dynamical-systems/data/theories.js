// Theories and programs with their home in dynamical-systems/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js dynamical-systems.
//
// Fields of an entry:
//   id, name        identifier (unique among the theories of this file) and English name
//   kind            "theory" or "program"
//   formal          true at a formal system (optional)
//   state           only programs: "open" | "partly-realized" | "realized" | "abandoned"
//   aliases         further names (optional; rules of graphs/CLAUDE.md 2.1)
//   importance      1 to 5 (skill 20); complexity 1 to 5 (skill 50: of the central statements, at a program of its goal)
//   subarea, field, msc, msc5   classification as for theorems; the first class of msc gives the home folder
//   year, who       origin (optional)
//   goal            only programs, required: the goal in one or two sentences
//   formula         only formal systems: the axioms in short form
//   text            what the theory describes and what its central statements achieve
//   concepts        concepts in which the theory is formulated without belonging to it (optional)
//   isA             concepts of which the theory is a case (optional; formal systems)
//   uses            theories this one builds on (optional)
//   partOf          theories or programs this one is a part of (optional)
//   central         the central theorems of a theory or the guiding conjectures of a program; a subset of members.theorems
//                   (with the members of the parts)
//   missingCentral  names of central theorems that are not nodes yet; step 5 of todo B305 replaces them by ids in central
//   members         { concepts, theorems, methods }: the nodes that belong to the theory
//   refs            standard works: { work, loc? }, work a key of shared_scripts/references.js (optional)
// References without prefix are nodes of this folder; "<prefix>:<id>" are nodes of other folders.
window.DS_THEORIES = {
  title: "Theories and programs of dynamical systems",
  theories: [
    { id: "kam-theory", name: "KAM theory", kind: "theory", aliases: ["Kolmogorov–Arnold–Moser theory"], importance: 4, complexity: 4, subarea: "37J", field: [37, 70], msc: ["37J", "70H"], msc5: "37J40", year: 1954, tags: { "wolf-prize": [1994, 2001], "shaw-prize": [2008] }, yearNote: "Arnold (1963) and Moser (1962) completed the theory.", period: "1954–1963", people: ["andrey-kolmogorov"],
      text: "Studies the persistence of quasi-periodic motions when an integrable Hamiltonian system is slightly perturbed. For a non-degenerate integrable system, the invariant tori with Diophantine frequencies survive a small perturbation and fill a set of large measure; the proofs overcome small divisors by a Newton-type iteration. Moser's twist theorem is the version for area-preserving twist maps of an annulus.",
      short: "KAM theory studies the persistence of quasi-periodic invariant tori when an integrable Hamiltonian system is slightly perturbed.",
      central: ["kam-theorem", "moser-twist-theorem"],
      members: {
        concepts: ["diophantine-vector"],
        theorems: ["kam-theorem", "moser-twist-theorem", "diophantine-full-measure", "mp:lagrange-points-stability"],
        methods: [],
      } },
    { id: "pesin-theory", name: "Pesin theory", kind: "theory", aliases: ["Theory of nonuniformly hyperbolic systems"], importance: 3, complexity: 5, subarea: "37D", field: [37], msc: ["37D"], msc5: "37D25", year: 1976, period: "1976–1977", people: ["yakov-pesin"],
      text: "Smooth ergodic theory of systems whose Lyapunov exponents are non-zero almost everywhere. Starting from Oseledets' theorem, Pesin constructs local stable and unstable manifolds along almost every orbit. His entropy formula says that for an invariant measure absolutely continuous with respect to volume the entropy is the integral of the sum of the positive Lyapunov exponents; Ruelle's inequality gives this sum as an upper bound for every invariant measure.",
      short: "Pesin theory is the smooth ergodic theory of systems with non-zero Lyapunov exponents, built on local stable and unstable manifolds.",
      central: ["pesin-stable-manifold-theorem", "pesin-entropy-formula"],
      members: {
        concepts: [],
        theorems: ["pesin-stable-manifold-theorem", "pesin-entropy-formula"],
        methods: [],
      } },
    { id: "thermodynamic-formalism", name: "Thermodynamic formalism", kind: "theory", importance: 3, complexity: 4, subarea: "37D", field: [37, 82], msc: ["37D", "82B"], msc5: "37D35", year: 1972, yearNote: "Ruelle and Bowen developed the theory further.", period: "1972–1978", people: ["yakov-sinai"],
      text: "Transfers the formalism of equilibrium statistical mechanics to dynamical systems. The topological pressure generalizes the topological entropy, and the variational principle expresses it as the supremum of entropy plus the integral of the potential over invariant measures; the maximizing measures are the equilibrium states. For uniformly hyperbolic systems equilibrium states are unique Gibbs measures, and the SRB measure is the equilibrium state of the negative logarithm of the unstable Jacobian.",
      short: "Thermodynamic formalism transfers equilibrium statistical mechanics to dynamical systems, with topological pressure and equilibrium states.",
      uses: ["mp:gibbs-measures"],
      central: ["variational-principle", "srb-measures-axiom-a"],
      members: {
        concepts: ["srb-measure"],
        theorems: ["variational-principle", "srb-measures-axiom-a", "markov-partitions-anosov"],
        methods: [],
      } },
    { id: "aubry-mather-theory", name: "Aubry–Mather theory", kind: "theory", importance: 3, complexity: 4, subarea: "37J", field: [37], msc: ["37J", "37E"], msc5: "37J51", year: 1982, people: ["serge-aubry", "john-n-mather"],
      text: "Studies orbits of monotone twist maps of the annulus, and of Lagrangian systems, that minimize the action. For every rotation number in the twist interval there is an action-minimizing orbit lying on an invariant circle or on an invariant Cantor set (an Aubry–Mather set), also after the KAM circles have broken up. Mather extended the theory to convex Lagrangian systems in higher dimensions.",
      short: "Aubry–Mather theory studies action-minimizing orbits of twist maps and Lagrangian systems, which lie on invariant circles or Cantor sets.",
      central: ["aubry-mather-theorem"],
      members: {
        concepts: ["aubry-mather-set"],
        theorems: ["aubry-mather-theorem"],
        methods: [],
      } },
    { id: "conley-index-theory", name: "Conley index theory", kind: "theory", aliases: ["Conley theory"], importance: 2, complexity: 4, subarea: "37B", field: [37], msc: ["37B"], msc5: "37B30", year: 1978, people: ["charles-c-conley"],
      text: "Assigns to an isolated invariant set of a flow the homotopy type of a pointed space, its Conley index, which does not change under continuation and proves the existence of invariant sets when it is non-trivial. Conley's fundamental theorem of dynamical systems decomposes every flow on a compact metric space into its chain recurrent set and gradient-like dynamics outside it, described by a complete Lyapunov function.",
      short: "Conley index theory assigns to an isolated invariant set of a flow a homotopy type that does not change under continuation.",
      central: ["conley-index-continuation", "conley-fundamental-theorem"],
      members: {
        concepts: ["conley-index", "chain-recurrent-set"],
        theorems: ["conley-index-continuation", "conley-fundamental-theorem"],
        methods: [],
      } },
    { id: "ergodic-ramsey-theory", name: "Ergodic Ramsey theory", kind: "theory", importance: 3, complexity: 4, subarea: "37A", field: [37, 5], msc: ["37A", "05D"], msc5: "37A45", year: 1977, people: ["hillel-furstenberg"], tags: { "abel-prize": [2020], "wolf-prize": [2006] },
      text: "Proves combinatorial statements about large subsets of the integers by translating them into recurrence statements for measure-preserving systems. Furstenberg's correspondence principle turns a set of positive upper density into a set of positive measure, and his multiple recurrence theorem then gives Szemerédi's theorem on arithmetic progressions. Later results include the polynomial Szemerédi theorem of Bergelson and Leibman.",
      short: "Ergodic Ramsey theory proves combinatorial statements about large sets of integers via recurrence statements for measure-preserving systems.",
      central: ["furstenberg-multiple-recurrence", "furstenberg-correspondence-principle"],
      members: {
        concepts: [],
        theorems: ["furstenberg-multiple-recurrence", "furstenberg-correspondence-principle"],
        methods: ["ergodic-method"],
      } },
  ],
};
