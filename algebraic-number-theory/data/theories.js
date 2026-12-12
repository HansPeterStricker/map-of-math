// Theories and programs with their home in algebraic-number-theory/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js algebraic-number-theory.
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
window.ANT_THEORIES = {
  title: "Theories and programs of algebraic number theory",
  theories: [
    { id: "class-field-theory", name: "Class field theory", kind: "theory", aliases: ["CFT"], importance: 5, complexity: 4, subarea: "11R", field: [11], msc: ["11R", "11S"], msc5: "11R37", year: 1897, tags: { "lean-blueprint": ["class-field-theory"] }, yearNote: "Furtwängler, Takagi, Artin, Hasse and Chevalley developed the theory further.", yearRef: { url: "https://en.wikipedia.org/wiki/Timeline_of_class_field_theory", quote: "1897 Weber introduces ray class groups and general ideal class groups.", accessed: "2026-11-17" }, period: "1897–1940", people: ["heinrich-martin-weber", "david-hilbert"],
      text: "Describes the abelian extensions of a number field in terms of the field itself: they correspond to the open subgroups of finite index of the idele class group, and the Artin map identifies the Galois group of each extension with the corresponding quotient. Its central statements are the reciprocity law and the existence theorem; the Hilbert class field and the ray class fields are the extensions that belong to the class group and the ray class groups. Conjectured by Weber and Hilbert, it was proved by Takagi (1920) and Artin (1927).",
      short: "Class field theory describes the abelian extensions of a number field by the open finite-index subgroups of its idele class group, via the Artin map.",
      uses: ["ramification-theory"],
      central: ["artin-reciprocity", "existence-theorem", "global-norm-index"],
      members: {
        concepts: ["modulus", "ray-class-group", "artin-map", "ray-class-field", "hilbert-class-field", "class-field-tower", "conductor-of-extension", "norm-group"],
        theorems: ["artin-reciprocity", "existence-theorem", "global-norm-index", "hilbert-class-field", "principal-ideal-theorem", "golod-shafarevich", "primes-x2-ny2", "conductor-discriminant-formula", "hasse-norm-theorem", "hilbert-reciprocity", "grunwald-wang", "kronecker-weber", "hilbert-twelfth-problem", "albert-brauer-hasse-noether", "chebotarev-density", "hecke-l-nonvanishing"],
        methods: [],
      } },
    { id: "local-class-field-theory", name: "Local class field theory", kind: "theory", importance: 4, complexity: 4, subarea: "11S", field: [11], msc: ["11S"], msc5: "11S31", year: 1930, tags: { "lean-blueprint": ["class-field-theory"] }, yearNote: "Chevalley, Lubin and Tate developed the theory further.", period: "1930–1965", people: ["helmut-hasse"],
      text: "Class field theory of a local field K: the abelian extensions of K correspond to the open subgroups of finite index of K<sup>×</sup>, and the local reciprocity map identifies the Galois group with the quotient. Lubin–Tate formal groups construct the totally ramified part of the maximal abelian extension explicitly. The global Artin map is the product of the local reciprocity maps over all places.",
      short: "Local class field theory matches the abelian extensions of a local field K with the open finite-index subgroups of K<sup>×</sup> by local reciprocity.",
      partOf: ["class-field-theory"],
      central: ["local-reciprocity", "local-existence-theorem"],
      members: {
        concepts: ["norm-residue-symbol", "hilbert-symbol", "lubin-tate-formal-group", "hasse-invariant"],
        theorems: ["local-reciprocity", "local-existence-theorem", "lubin-tate-theory", "local-kronecker-weber", "local-brauer-group"],
        methods: [],
      } },
    { id: "iwasawa-theory", name: "Iwasawa theory", kind: "theory", importance: 3, complexity: 5, subarea: "11R", field: [11], msc: ["11R", "11S"], msc5: "11R23", year: 1959, tags: { "lean-blueprint": ["iwasawa"] }, period: "1959–", people: ["kenkichi-iwasawa"],
      text: "Studies class groups and related arithmetic modules along a ℤ<sub>p</sub>-extension of a number field as modules over the Iwasawa algebra ℤ<sub>p</sub>[[T]]. Iwasawa's growth formula says that the p-part of the class number of the n-th layer is p<sup>e<sub>n</sub></sup> with e<sub>n</sub> = μp<sup>n</sup> + λn + ν for all large n. The main conjecture, proved by Mazur and Wiles for abelian extensions of ℚ, identifies the characteristic ideal of such a module with a p-adic L-function.",
      short: "Iwasawa theory studies class groups and related modules along a ℤ<sub>p</sub>-extension of a number field as modules over the Iwasawa algebra.",
      uses: ["class-field-theory"],
      central: ["iwasawa-growth-formula", "iwasawa-main-conjecture"],
      members: {
        concepts: ["zp-extension", "iwasawa-invariants", "iwasawa-algebra", "p-adic-l-function"],
        theorems: ["iwasawa-growth-formula", "iwasawa-main-conjecture", "ferrero-washington", "mazur-control-theorem", "kubota-leopoldt-existence", "leopoldt-conjecture", "iwasawa-main-conjecture-elliptic-curves"],
        methods: [],
      } },
    { id: "ramification-theory", name: "Ramification theory", kind: "theory", year: "1894/1897", yearNote: "Hilbert (1894, 1897); Dedekind (1882). Herbrand, Hasse and Arf developed the theory further.", aliases: ["Hilbert ramification theory"], importance: 3, complexity: 3, subarea: "11S", field: [11], msc: ["11S", "11R"], msc5: "11S15", people: ["david-hilbert"],
      text: "Describes how a prime ideal decomposes in a Galois extension of number fields or local fields through the decomposition group, the inertia group and the higher ramification groups. Hilbert's theory relates these groups to the ramification index and the residue degree and yields the Frobenius element of an unramified prime. Herbrand's upper numbering makes the ramification filtration compatible with quotients, and the Hasse–Arf theorem says that its jumps are integers for abelian extensions. Class field theory uses it to define the Artin map and the conductor.",
      short: "Ramification theory describes how a prime ideal decomposes in a Galois extension through the decomposition, inertia and higher ramification groups.",
      central: ["hilbert-decomposition-theory", "ramification-groups-filtration", "herbrand-upper-numbering"],
      members: {
        concepts: ["decomposition-group", "inertia-group", "frobenius-element", "ramification-groups"],
        theorems: ["hilbert-decomposition-theory", "ramification-groups-filtration", "herbrand-upper-numbering", "hasse-arf"],
        methods: [],
      } },
    { id: "galois-cohomology-number-fields", name: "Galois cohomology of number fields", kind: "theory", year: "1952/1962", tags: { "wolf-prize": [2002] }, yearNote: "Hochschild and Nakayama (1952); Tate (1962). Named in connection with this theory: Tate, Poitou.", importance: 3, complexity: 5, subarea: "11R", field: [11], msc: ["11R", "11S"], msc5: "11R34",
      text: "Studies the Galois cohomology of local fields, of number fields and of their Galois groups with restricted ramification, with coefficients in finite or p-adic Galois modules. Its central results are Tate's local duality, the Poitou–Tate exact sequence with global duality, and the Euler characteristic formulas. It provides the Selmer groups and dimension counts used in Iwasawa theory and in the deformation theory of Galois representations.",
      short: "The Galois cohomology of number fields studies cohomology of local and number fields with finite or p-adic coefficients, centred on duality theorems.",
      uses: ["class-field-theory", "ft:galois-cohomology"],
      central: ["tate-local-duality", "poitou-tate-duality", "tate-global-euler-characteristic"],
      members: {
        concepts: [],
        theorems: ["tate-local-duality", "poitou-tate-duality", "tate-global-euler-characteristic", "greenberg-wiles-formula", "artin-verdier-duality"],
        methods: [],
      } },
  ],
};
