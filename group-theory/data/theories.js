// Theories and programs with their home in group-theory/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js group-theory.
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
window.GT_THEORIES = {
  title: "Theories and programs of group theory",
  theories: [
    { id: "sylow-theory", name: "Sylow theory", kind: "theory", year: 1872, yearNote: "Sylow (1872). Frobenius and Hall extended the theory.", importance: 3, complexity: 3, subarea: "20D", field: [20], msc: ["20D"], msc5: "20D20", people: ["peter-ludvig-sylow"],
      text: "Studies a finite group through its subgroups of prime power order. Sylow p-subgroups exist, are conjugate and their number divides the group order and is congruent to 1 mod p; Hall extended existence and conjugacy to subgroups of coprime index in solvable groups.",
      short: "Sylow theory studies a finite group through its subgroups of prime power order, which exist, are conjugate and have a controlled number.",
      central: ["sylow-theorems", "hall-theorem-solvable"],
      members: {
        concepts: ["sylow-subgroup", "hall-subgroup"],
        theorems: ["sylow-theorems", "hall-theorem-solvable", "sylow-normal-iff-unique", "frattini-argument", "groups-of-order-pq", "finite-nilpotent-product-of-sylow", "schur-zassenhaus"],
        methods: ["sylow-counting"],
      } },
    { id: "local-group-theory", name: "Local group theory", kind: "theory", year: "1954/1963", yearNote: "Brauer (1954–55); Thompson (1959); Feit and Thompson (1963). Thompson, Glauberman, Gorenstein and Aschbacher developed the theory.", importance: 3, complexity: 5, subarea: "20D", field: [20], msc: ["20D"], msc5: "20D05", people: ["richard-brauer"],
      text: "Studies a finite group through the normalizers and centralizers of its nontrivial p-subgroups, the p-local subgroups. Its results, such as Glauberman's Z*-theorem, Thompson's transitivity and uniqueness theorems and the ZJ-theorem, are the main tools of the classification of finite simple groups.",
      short: "Local group theory studies a finite group through the normalizers and centralizers of its nontrivial p-subgroups, the p-local subgroups.",
      uses: ["sylow-theory"],
      central: ["z-star-theorem", "zj-theorem", "thompson-transitivity-theorem", "brauer-suzuki-theorem"],
      members: {
        concepts: [],
        theorems: ["z-star-theorem", "zj-theorem", "thompson-transitivity-theorem", "brauer-suzuki-theorem", "thompson-uniqueness-theorem", "focal-subgroup-theorem", "l-balance-theorem", "n-group-classification"],
        methods: ["local-analysis"],
      } },
    { id: "classification-program", name: "Classification program for finite simple groups", kind: "program", state: "realized", aliases: ["Gorenstein's program"], importance: 4, complexity: 5, subarea: "20D", field: [20], msc: ["20D"], msc5: "20D05", year: 1972, yearNote: "Aschbacher, Lyons and Solomon carried the program further.", period: "1972–2004", people: ["daniel-gorenstein"],
      goal: "Classify all finite simple groups by the structure of centralizers of involutions, following the outline Gorenstein proposed in 1972.",
      text: "The program that organized the classification of finite simple groups. Its result is that every finite simple group is cyclic of prime order, alternating, of Lie type or one of 26 sporadic groups; the last gap (quasithin groups) was closed by Aschbacher and Smith in 2004, and a second-generation proof by Gorenstein, Lyons and Solomon is in progress.",
      short: "The classification program aimed to classify the finite simple groups into cyclic, alternating, Lie type and 26 sporadic groups.",
      uses: ["local-group-theory", "rt:character-theory"],
      central: ["classification-of-finite-simple-groups", "feit-thompson"],
      members: {
        concepts: ["sporadic-group", "finite-group-of-lie-type", "monster-group"],
        theorems: ["classification-of-finite-simple-groups", "feit-thompson", "monster-existence", "walter-theorem", "alperin-brauer-gorenstein-theorem", "brauer-suzuki-wall-theorem", "trichotomy-theorem"],
        methods: [],
      } },
    { id: "bass-serre-theory", name: "Bass–Serre theory", kind: "theory", importance: 3, complexity: 4, subarea: "20E", field: [20], msc: ["20E"], msc5: "20E08", year: 1977, people: ["hyman-bass", "jean-pierre-serre"],
      text: "Describes groups acting on trees without inversions. Such a group is the fundamental group of a graph of groups built from the vertex and edge stabilizers, so amalgamated products and HNN extensions are exactly the groups acting on trees with one orbit of edges; subgroup theorems such as Kurosh's follow.",
      short: "Bass–Serre theory describes a group acting on a tree as the fundamental group of a graph of groups built from vertex and edge stabilizers.",
      central: ["bass-serre-theorem"],
      members: {
        concepts: [],
        theorems: ["bass-serre-theorem", "nagao-theorem", "stallings-ends-theorem"],
        methods: [],
      } },
    { id: "hyperbolic-group-theory", name: "Theory of hyperbolic groups", kind: "theory", importance: 3, complexity: 4, subarea: "20F", field: [20], msc: ["20F"], msc5: "20F67", year: 1987, people: ["mikhael-gromov"], tags: { "wolf-prize": [1993] },
      text: "Studies finitely generated groups whose Cayley graphs are Gromov hyperbolic metric spaces, that is, geodesic triangles are uniformly thin. Such groups are finitely presented, have solvable word and conjugacy problems and linear isoperimetric inequalities, and include free groups and fundamental groups of closed negatively curved manifolds.",
      short: "The theory of hyperbolic groups studies finitely generated groups whose Cayley graphs are Gromov hyperbolic, that is, have uniformly thin triangles.",
      central: ["hyperbolic-groups-word-problem", "sela-isomorphism-problem"],
      members: {
        concepts: ["hyperbolic-group"],
        theorems: ["hyperbolic-groups-word-problem", "sela-isomorphism-problem", "isoperimetric-gap"],
        methods: [],
      } },
    { id: "small-cancellation-theory", name: "Small cancellation theory", kind: "theory", year: "1911/1949", yearNote: "Dehn (1911–12); Tartakovskii (1949). Greendlinger and Lyndon developed the theory further.", importance: 2, complexity: 3, subarea: "20F", field: [20], msc: ["20F"], msc5: "20F06", people: ["max-dehn"],
      text: "Studies groups given by presentations whose relators have only short common pieces. Under such conditions the word problem is solved by Dehn's algorithm, because every nontrivial word equal to the identity contains a large part of a relator (Greendlinger's lemma).",
      short: "Small cancellation theory studies groups whose relators share only short pieces, so that Dehn's algorithm solves the word problem.",
      central: ["greendlinger-lemma"],
      members: {
        concepts: ["small-cancellation-condition", "van-kampen-diagram"],
        theorems: ["greendlinger-lemma"],
        methods: [],
      } },
    { id: "reductive-group-structure-theory", name: "Structure theory of reductive groups", kind: "theory", importance: 3, complexity: 5, subarea: "20G", field: [20, 14], msc: ["20G", "14L"], msc5: "20G15", year: 1956, yearNote: "Tits added the theory of BN-pairs.", period: "1956–1965", people: ["claude-chevalley", "armand-borel"],
      text: "Studies connected reductive linear algebraic groups over a field through Borel subgroups, maximal tori and their root data. Borel subgroups and maximal tori are conjugate, the group has a Bruhat decomposition, and over an algebraically closed field reductive groups are classified by root data.",
      short: "The structure theory of reductive groups studies them through Borel subgroups, maximal tori and root data, which classify them over closed fields.",
      uses: ["lie:semisimple-lie-algebra-structure-theory"],
      central: ["borel-subgroups-conjugate", "reductive-groups-root-data", "bruhat-decomposition", "ag:borel-fixed-point-theorem"],
      members: {
        concepts: ["borel-subgroup", "root-datum"],
        theorems: ["borel-subgroups-conjugate", "reductive-groups-root-data", "bruhat-decomposition", "ag:borel-fixed-point-theorem", "lie-kolchin", "chevalley-groups-simple"],
        methods: [],
      } },
  ],
};
