// Theories and programs with their home in representation-theory/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js representation-theory.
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
window.RT_THEORIES = {
  title: "Theories and programs of representation theory",
  theories: [
    { id: "character-theory", name: "Character theory of finite groups", kind: "theory", importance: 4, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15", year: 1896, yearNote: "Burnside and Schur developed the theory further.", period: "1896–1904", people: ["ferdinand-georg-frobenius"],
      text: "Studies complex representations of a finite group through their characters, the traces of the representing matrices. Representations are completely reducible, the irreducible characters form an orthonormal basis of the class functions, and induction and restriction are adjoint (Frobenius reciprocity). Proofs in group theory, such as Burnside's p<sup>a</sup>q<sup>b</sup> theorem and the Feit–Thompson theorem, use it as a whole.",
      short: "Character theory of finite groups studies complex representations through their characters, which form an orthonormal basis of the class functions.",
      uses: ["aa:wedderburn-artin-theory"],
      central: ["maschke-theorem", "character-orthogonality", "irreducible-characters-basis", "frobenius-reciprocity"],
      members: {"concepts":["character", "linear-character", "class-function", "character-inner-product", "irreducible-character", "central-character", "character-table", "frobenius-schur-indicator"],"theorems":["maschke-theorem", "character-orthogonality", "irreducible-characters-basis", "frobenius-reciprocity", "central-character-integrality", "degree-divides-group-order", "burnside-character-vanishing", "artin-induction-theorem", "brauer-induction-theorem", "frobenius-kernel-theorem", "frobenius-schur-indicator-theorem", "mackey-double-cosets", "mackey-formula", "mackey-irreducibility-criterion", "frobenius-group-determinant", "burnside-brauer-tensor-powers", "brauer-splitting-field-theorem", "irreducible-representations-symmetric-group", "frobenius-characteristic-map", "murnaghan-nakayama-rule", "branching-rule-symmetric-group", "gt:burnside-paqb", "aa:group-algebra-semisimplicity", "mckay-conjecture-theorem"],"methods":["character-method"]} },
    { id: "clifford-theory", name: "Clifford theory", kind: "theory", importance: 2, complexity: 3, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C15", year: 1937, people: ["alfred-h-clifford"],
      text: "Relates the irreducible representations of a finite group to those of a normal subgroup. The restriction of an irreducible representation to a normal subgroup is a multiple of a sum of conjugate irreducible representations, and induction from the inertia group gives a bijection between the corresponding irreducibles.",
      short: "Clifford theory relates the irreducible representations of a finite group to those of a normal subgroup by restriction and induction.",
      partOf: ["character-theory"],
      central: ["clifford-theorem"],
      members: {
        concepts: [],
        theorems: ["clifford-theorem", "ito-theorem"],
        methods: [],
      } },
    { id: "block-theory", name: "Block theory", kind: "theory", year: "1935/1941", yearNote: "Brauer (1935); Brauer and Nesbitt (1937, 1941). Green, Alperin and Broué developed the theory further.", aliases: ["Brauer's block theory"], importance: 3, complexity: 5, subarea: "20C", field: [20], msc: ["20C"], msc5: "20C20", people: ["richard-brauer"],
      text: "Studies representations of a finite group in characteristic p by decomposing the group algebra into blocks, each with a defect group, a p-subgroup. Brauer's main theorems relate the blocks of the group to those of p-local subgroups; many central questions, such as Broué's abelian defect group conjecture and Alperin's weight conjecture, are open.",
      short: "Block theory studies representations of a finite group in characteristic p by decomposing the group algebra into blocks with defect groups.",
      uses: ["character-theory"],
      central: ["brauer-first-main-theorem", "green-correspondence", "height-zero-theorem"],
      members: {"concepts":["block-of-group-algebra", "defect-group", "character-height", "brauer-character", "modular-representation"],"theorems":["brauer-first-main-theorem", "green-correspondence", "height-zero-theorem", "brauer-characters-basis", "broue-conjecture", "alperin-weight-conjecture", "brauer-k-b-conjecture", "chuang-rouquier"],"methods":[]} },
    { id: "deligne-lusztig-character-theory", name: "Deligne–Lusztig theory", kind: "theory", importance: 3, complexity: 5, subarea: "20C", field: [20], msc: ["20C", "20G"], msc5: "20C33", year: 1976, people: ["pierre-deligne", "george-lusztig"], tags: { "abel-prize": [2013], "shaw-prize": [2014] },
      text: "Constructs the irreducible characters of finite groups of Lie type from the ℓ-adic cohomology of Deligne–Lusztig varieties. Every irreducible character occurs in some virtual character R<sub>T</sub><sup>θ</sup>, and Lusztig's Jordan decomposition reduces the classification of characters to unipotent characters of centralizers in the dual group.",
      short: "Deligne–Lusztig theory constructs the irreducible characters of finite groups of Lie type from the ℓ-adic cohomology of Deligne–Lusztig varieties.",
      uses: ["ag:etale-cohomology", "gt:reductive-group-structure-theory"],
      central: ["deligne-lusztig-theory", "lusztig-jordan-decomposition"],
      members: {
        concepts: ["deligne-lusztig-character", "unipotent-character"],
        theorems: ["deligne-lusztig-theory", "lusztig-jordan-decomposition"],
        methods: [],
      } },
    { id: "kazhdan-lusztig-theory", name: "Kazhdan–Lusztig theory", kind: "theory", importance: 3, complexity: 5, subarea: "20C", field: [20, 17], msc: ["20C", "17B"], msc5: "20C08", year: 1979, people: ["david-kazhdan", "george-lusztig"], tags: { "wolf-prize": [2022, 2026], "shaw-prize": [2014] },
      text: "Studies Hecke algebras of Coxeter groups through the Kazhdan–Lusztig basis and its polynomials. The Kazhdan–Lusztig polynomials give the multiplicities of simple modules in Verma modules (Kazhdan–Lusztig conjecture, proved by Beilinson–Bernstein and Brylinski–Kashiwara) and have nonnegative coefficients (Elias–Williamson via Soergel bimodules).",
      short: "Kazhdan–Lusztig theory studies Hecke algebras of Coxeter groups through the Kazhdan–Lusztig basis and polynomials, which give multiplicities.",
      central: ["kazhdan-lusztig-basis", "lie:kazhdan-lusztig-conjecture", "kazhdan-lusztig-positivity", "soergel-categorification"],
      members: {
        concepts: ["kazhdan-lusztig-polynomial", "iwahori-hecke-algebra", "soergel-bimodule"],
        theorems: ["kazhdan-lusztig-basis", "lie:kazhdan-lusztig-conjecture", "kazhdan-lusztig-positivity", "soergel-categorification", "iwahori-hecke-standard-basis", "gt:p-kazhdan-lusztig-character-formula", "gt:combinatorial-invariance-conjecture", "gt:lusztig-modular-conjecture"],
        methods: [],
      } },
    { id: "moonshine-theory", name: "Moonshine", kind: "theory", aliases: ["Moonshine theory"], importance: 3, complexity: 5, subarea: "20C", field: [20, 17, 11], msc: ["20C", "17B", "11F"], msc5: "20C34", year: 1979, yearNote: "Frenkel, Lepowsky, Meurman and Borcherds developed the theory.", period: "1979–1992", people: ["john-mckay", "john-g-thompson", "john-horton-conway", "simon-p-norton"],
      text: "Connects finite sporadic groups with modular functions. The coefficients of the j-function are dimensions of a graded representation of the Monster, the moonshine module of Frenkel, Lepowsky and Meurman, and Borcherds proved that its graded traces are the Hauptmoduln predicted by Conway and Norton; Mathieu and umbral moonshine extend the pattern.",
      short: "Moonshine connects sporadic groups with modular functions: the j-function's coefficients are dimensions of a graded representation of the Monster.",
      central: ["monstrous-moonshine", "lie:moonshine-module", "mathieu-moonshine"],
      members: {
        concepts: [],
        theorems: ["monstrous-moonshine", "lie:moonshine-module", "mathieu-moonshine", "lie:monster-lie-algebra", "lie:flm-uniqueness"],
        methods: [],
      } },
  ],
};
