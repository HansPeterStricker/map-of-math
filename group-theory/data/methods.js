// Proof methods with their home in group-theory/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js group-theory.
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
// References from other folders: "gt:<id>". Rated from memory, not checked by a specialist.
window.GT_METHODS = {
  title: "Proof methods of group theory",
  methods: [
    { id: "group-action-argument", name: "Letting a group act", size: "tool", importance: 3, complexity: 2, subarea: "20B", field: [20], msc: ["20B", "20D"], msc5: "20B05",
      text: "Proves a statement about a group by letting it act on a well-chosen set (cosets, subgroups, the group itself by conjugation) and counting orbits and fixed points. Gives Cayley's theorem, the Sylow theorems and the class equation.",
      short: "Letting a group act proves statements about it by choosing a set for it to act on and counting orbits and fixed points.",
      example: "gt:sylow-theorems",
      justifiedBy: ["gt:orbit-stabilizer-theorem"],
      year: 1872, yearNote: "Frobenius used the argument systematically.",
      people: ["peter-ludvig-sylow"] },
    { id: "orbit-counting", name: "Counting orbits", size: "step", importance: 3, complexity: 2, subarea: "20B", field: [20, 5], msc: ["20B", "05A"], msc5: "20B05",
      text: "Counts objects up to symmetry by averaging the number of fixed points over the group; with weights it becomes Pólya enumeration. Standard for colourings, necklaces and isomorphism classes of graphs.",
      short: "Counting orbits counts objects up to symmetry by averaging the number of fixed points over the group; with weights it becomes Pólya enumeration.",
      example: "co:polya-enumeration-theorem",
      justifiedBy: ["gt:burnside-lemma"],
      year: 1887, yearNote: "Cauchy and Burnside are also credited.",
      people: ["ferdinand-georg-frobenius"] },
    { id: "sylow-counting", name: "Sylow counting", size: "step", year: "1872/1897", yearNote: "Hölder (1892), Frobenius (1890s), Burnside (1897).", importance: 2, complexity: 3, subarea: "20D", field: [20], msc: ["20D"], msc5: "20D20",
      text: "Shows that no group of a given order is simple by combining the congruence and divisibility conditions for the number of Sylow subgroups with a count of their elements. A standard exercise technique for the classification of small groups.",
      short: "Sylow counting shows that no group of a given order is simple by combining the conditions on the number of Sylow subgroups with a count of elements.",
      example: "gt:groups-of-order-pq",
      justifiedBy: ["gt:sylow-theorems"],
      uses: ["gt:sylow-subgroup"] },
    { id: "reduction-to-simple-groups", name: "Reduction to simple groups with the classification", size: "step", importance: 2, complexity: 5, subarea: "20D", field: [20], msc: ["20D", "20C"], msc5: "20D05",
      text: "Reduces a statement about all finite groups, by induction and Clifford theory, to a stronger inductive condition for the finite simple groups and checks that condition family by family in the list of the classification. Proves the McKay conjecture and Brauer's height zero conjecture.",
      short: "Reduction to simple groups reduces a statement on all finite groups to an inductive condition and checks it for each family of finite simple groups.",
      example: "rt:mckay-conjecture-theorem",
      justifiedBy: ["gt:classification-of-finite-simple-groups"],
      year: 2007,
      people: ["i-martin-isaacs", "gunter-malle", "gabriel-navarro"] },
    { id: "local-analysis", name: "Local analysis in finite groups", size: "tool", importance: 2, complexity: 5, subarea: "20D", field: [20], msc: ["20D"], msc5: "20D20",
      text: "Studies a minimal counterexample, a simple group, through its local subgroups: normalizers and centralizers of p-subgroups and involutions, with transfer and Thompson's subgroups, until the structure is determined or contradictory. The core of the Feit–Thompson theorem and of the classification of the finite simple groups.",
      short: "Local analysis studies a minimal simple counterexample through normalizers and centralizers of its p-subgroups until a contradiction appears.",
      example: "gt:feit-thompson",
      justifiedBy: ["gt:sylow-theorems"],
      year: 1959, yearNote: "Brauer's work on centralizers of involutions is a precursor.",
      people: ["john-g-thompson"] },
  ],
};
