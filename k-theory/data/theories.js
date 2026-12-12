// Theories and programs with their home in k-theory/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js k-theory.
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
window.KT_THEORIES = {
  title: "Theories and programs of K-theory",
  theories: [
    { id: "topological-k-theory", name: "Topological K-theory", kind: "theory", year: 1959, tags: { "fields-medal": [1966], "abel-prize": [2004], "wolf-prize": [1988] }, yearNote: "Atiyah and Hirzebruch (1959); Bott periodicity (1957).", importance: 4, complexity: 4, subarea: "19L", field: [19, 55], msc: ["19L", "55N"], msc5: "19L99", people: ["michael-atiyah", "friedrich-hirzebruch"],
      text: "The generalized cohomology theory built from the Grothendieck groups of vector bundles on a compact space. Bott periodicity makes it 2-periodic (8-periodic for real bundles); Adams operations and the Chern character connect it with ordinary cohomology, and it is used for the Hopf invariant one problem and in index theory.",
      short: "Topological K-theory is the generalized cohomology theory built from Grothendieck groups of vector bundles, made periodic by Bott periodicity.",
      central: ["bott-periodicity", "k-theory-cohomology-theory", "atiyah-hirzebruch-spectral-sequence"],
      members: {"concepts":["complex-k-theory", "reduced-k-theory", "real-k-theory", "graded-k-theory", "bott-element", "clutching-function", "chern-character", "adams-operation", "equivariant-k-theory", "index-of-family"],"theorems":["bott-periodicity", "k-theory-cohomology-theory", "atiyah-hirzebruch-spectral-sequence", "bundle-homotopy-invariance", "clutching-construction", "k-of-spheres", "projective-bundle-k-theory", "fundamental-product-theorem", "splitting-principle-k-theory", "adams-operations-existence", "real-bott-periodicity", "chern-character-isomorphism", "thom-isomorphism-k-theory", "atiyah-segal-completion", "adams-conjecture", "image-of-j", "serre-swan-theorem", "k-theory-commutative-c-star", "atiyah-janich", "top:hopf-invariant-one", "top:vector-fields-on-spheres", "lie:bott-milnor-kervaire", "de:atiyah-singer-index-theorem"],"methods":[]} },
    { id: "algebraic-k-theory", name: "Algebraic K-theory", kind: "theory", year: 1957, tags: { "fields-medal": [1978] }, yearNote: "Grothendieck's K-group (1957); Bass (1964), Milnor (1971), Quillen (1973).", aliases: ["higher algebraic K-theory"], importance: 4, complexity: 5, subarea: "19D", field: [19], msc: ["19D", "19A", "19B", "19C"], msc5: "19D06", people: ["alexander-grothendieck"],
      text: "Assigns to a ring or scheme the K-groups K<sub>n</sub>, from the Grothendieck group of projective modules and the abelianized general linear group to Quillen's higher K-groups defined by the plus and Q-constructions. Quillen's localization, resolution and dévissage theorems compute them, and their values for rings of integers are linked to special values of zeta functions.",
      short: "Algebraic K-theory assigns to a ring or scheme K-groups, from the Grothendieck group of projective modules to Quillen's higher K-groups.",
      central: ["q-equals-plus", "quillen-localization", "quillen-resolution", "quillen-devissage", "fundamental-theorem-k-theory"],
      members: {
        concepts: ["k0-ring", "reduced-k0", "stably-free", "grothendieck-group-exact-category", "infinite-general-linear-group", "elementary-subgroup", "k1-ring", "sk1", "whitehead-group", "whitehead-torsion", "wall-finiteness-obstruction", "steinberg-group", "k2-ring", "steinberg-symbol", "tame-symbol", "borel-regulator", "plus-construction", "higher-k-groups", "q-construction", "g-theory", "milnor-k-theory", "norm-residue-homomorphism", "negative-k-groups", "nil-groups", "k0-scheme"],
        theorems: ["q-equals-plus", "quillen-localization", "quillen-resolution", "quillen-devissage", "fundamental-theorem-k-theory", "k0-morita-invariance", "k0-local-ring", "k0-pid", "k0-dedekind", "k0-ring-of-integers", "k0-polynomial-ring-field", "eilenberg-free-complement", "wall-finiteness-obstruction", "whitehead-lemma", "k1-abelianization", "sl-euclidean-elementary", "k1-euclidean-ring", "whitehead-group-trivial-group", "sk1-ring-of-integers", "k1-ring-of-integers", "whitehead-group-free-abelian", "steinberg-universal-central-extension", "matsumoto-theorem", "k2-finite-field", "k2-integers", "tate-k2-rationals", "borel-rank-theorem", "quillen-lichtenbaum", "birch-tate", "lichtenbaum-conjecture", "merkurjev-suslin", "milnor-conjecture-k-theory", "norm-residue-isomorphism-theorem", "plus-construction-existence", "quillen-k-finite-fields", "quillen-additivity", "homotopy-invariance-regular", "quillen-finite-generation", "k-groups-of-integers", "k4n-integers-vanishing", "bass-finite-generation-conjecture", "farrell-jones-conjecture", "farrell-jones-hyperbolic", "gersten-geometric", "bloch-quillen-formula", "gersten-conjecture", "beilinson-soule-conjecture", "parshin-conjecture", "milnor-conjecture-quadratic-forms", "suslin-rigidity", "goodwillie-theorem"],
        methods: ["eilenberg-swindle", "quillen-theorems-a-b"],
      } },
    { id: "kasparov-kk-theory", name: "KK-theory", kind: "theory", year: 1980, yearNote: "Kasparov (1980).", aliases: ["Kasparov theory", "bivariant K-theory"], importance: 3, complexity: 5, subarea: "19K35", field: [19, 46], msc: ["19K", "46L"], msc5: "19K35", people: ["gennadi-kasparov"],
      text: "Kasparov's bivariant K-theory of C*-algebras, which contains K-theory and K-homology. The associative Kasparov product makes it a category; it is the framework of the Baum–Connes conjecture and of Kasparov's proof of the Novikov conjecture for discrete subgroups of Lie groups.",
      short: "KK-theory is a bivariant K-theory of C*-algebras containing K-theory and K-homology, made a category by the associative Kasparov product.",
      uses: ["topological-k-theory"],
      central: ["kasparov-product"],
      members: {
        concepts: ["kk-theory", "k-homology", "k0-c-star", "k1-c-star", "baum-connes-assembly-map"],
        theorems: ["kasparov-product", "c-star-bott-periodicity", "pimsner-voiculescu", "brown-douglas-fillmore", "k-theory-commutative-c-star", "higson-kasparov", "baum-connes-conjecture", "kasparov-novikov"],
        methods: ["dirac-dual-dirac"],
      } },
  ],
};
