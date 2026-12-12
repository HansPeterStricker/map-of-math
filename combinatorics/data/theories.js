// Theories and programs with their home in combinatorics/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js combinatorics.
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
window.CO_THEORIES = {
  title: "Theories and programs of combinatorics",
  theories: [
    { id: "higher-order-fourier-analysis", name: "Higher-order Fourier analysis", kind: "theory", importance: 3, complexity: 5, subarea: "11B", field: [11, 5], msc: ["11B", "05D"], msc5: "11B30", year: 1998, yearNote: "Green, Tao and Ziegler developed the theory.", period: "1998–2012", people: ["timothy-gowers"],
      text: "Studies the number of linear patterns such as k-term arithmetic progressions in subsets of abelian groups through the Gowers uniformity norms U<sup>k</sup>. Its central inverse theorem says that a bounded function with large U<sup>k</sup> norm correlates with a nilsequence of step k − 1; ordinary Fourier analysis is the case k = 2. Together with a counting lemma it gives quantitative proofs of Szemerédi's theorem and asymptotics for systems of linear equations in primes.",
      short: "Higher-order Fourier analysis counts linear patterns in subsets of abelian groups through the Gowers uniformity norms and their inverse theorem.",
      central: ["gowers-inverse-theorem"],
      members: {
        concepts: ["gowers-norm", "nilsequence"],
        theorems: ["gowers-inverse-theorem", "green-tao-ziegler-linear-equations"],
        methods: [],
      } },
    { id: "ehrhart-theory", name: "Ehrhart theory", kind: "theory", importance: 2, complexity: 3, subarea: "52B", field: [52, 5], msc: ["52B", "05A"], msc5: "52B20", year: 1962, yearNote: "Macdonald and Stanley extended the theory.", period: "1962–1980", people: ["eugene-ehrhart"],
      text: "Counts the lattice points in the integer dilates tP of a lattice polytope P. The count is a polynomial in t of degree dim P whose leading coefficient is the volume of P (Ehrhart), and its values at negative t count the interior lattice points up to sign (Ehrhart–Macdonald reciprocity). Stanley's reciprocity theorem for rational cones and his nonnegativity theorem for the h*-vector belong to the theory; Pick's theorem is its case of lattice polygons.",
      short: "Ehrhart theory counts the lattice points in the integer dilates of a lattice polytope, a polynomial in the dilation factor.",
      central: ["ehrhart-theorem"],
      members: {
        concepts: ["ehrhart-polynomial"],
        theorems: ["ehrhart-theorem", "stanley-reciprocity-theorem"],
        methods: [],
      } },
    { id: "hodge-theory-of-matroids", name: "Hodge theory of matroids", kind: "theory", aliases: ["Hodge theory for combinatorial geometries"], importance: 2, complexity: 5, subarea: "05B", field: [5, 14], msc: ["05B", "14C"], msc5: "05B35", year: 2015, tags: { "fields-medal": [2022] }, yearNote: "Braden, Huh, Matherne, Proudfoot and Wang extended the theory.", period: "2015–2020", people: ["karim-adiprasito", "june-huh", "eric-katz"],
      text: "Attaches to every matroid, realizable or not, a graded Chow ring and proves for it Poincaré duality, the hard Lefschetz theorem and the Hodge–Riemann relations, which hold for the cohomology rings of smooth projective varieties. The Hodge–Riemann relations in degree one give the log-concavity of the coefficients of the characteristic polynomial (Heron–Rota–Welsh conjecture). Singular Hodge theory for matroids (Braden, Huh, Matherne, Proudfoot, Wang) carries the method over to the top-heavy conjecture and to Kazhdan–Lusztig polynomials of matroids.",
      short: "The Hodge theory of matroids attaches a Chow ring to every matroid and proves Poincaré duality, hard Lefschetz and Hodge–Riemann relations for it.",
      central: ["matroid-hodge-riemann", "matroid-log-concavity"],
      members: {
        concepts: ["matroid-chow-ring"],
        theorems: ["matroid-hodge-riemann", "matroid-log-concavity", "top-heavy-conjecture"],
        methods: [],
      } },
  ],
};
