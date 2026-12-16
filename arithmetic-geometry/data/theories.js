// Theories and programs with their home in arithmetic-geometry/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js arithmetic-geometry.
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
window.AR_THEORIES = {
  title: "Theories and programs of arithmetic geometry",
  theories: [
    { id: "langlands-program", name: "Langlands program", kind: "program", state: "partly-realized", importance: 5, complexity: 5, subarea: "11F", field: [11, 22], msc: ["11F", "11R", "22E"], msc5: "11F70", year: 1967, tags: { "fields-medal": [1990, 2002], "abel-prize": [2018], "wolf-prize": [1995], "shaw-prize": [2007] }, yearRef: { url: "https://en.wikipedia.org/wiki/Langlands_program", quote: "It was proposed by the Canadian mathematician Robert Langlands (1967, 1970).", accessed: "2026-11-17" }, period: "1967–", people: ["robert-langlands"],
      goal: "Relate Galois representations and automorphic representations through matching L-functions, and transfer automorphic representations between groups along maps of their dual groups.",
      text: "A web of conjectures connecting number theory, representation theory and harmonic analysis, set out by Langlands in 1967. Class field theory is its case GL<sub>1</sub>. Proved cases include the Langlands–Tunnell theorem, the Jacquet–Langlands correspondence and Lafforgue's correspondence for GL<sub>n</sub> over function fields.",
      short: "The Langlands program aims to connect number theory, representation theory and harmonic analysis through a web of conjectures.",
      uses: ["ant:class-field-theory"],
      central: ["ant:langlands-reciprocity-conjecture", "functoriality-conjecture"],
      members: {"concepts":["automorphic-representation", "automorphic-l-function", "galois-representation", "lie:langlands-dual-group", "lie:langlands-parameter"],"theorems":["weil-converse-theorem", "eichler-shimura", "modularity-real-quadratic", "modularity-imaginary-quadratic", "potential-modularity-abelian-surfaces", "sato-tate", "ant:langlands-reciprocity-conjecture", "functoriality-conjecture", "ant:artin-reciprocity", "ant:lafforgue-gln", "jacquet-langlands", "cyclic-base-change", "langlands-tunnell", "galois-representations-modular-forms", "galois-representations-automorphic", "potential-automorphy", "modularity-theorem", "semistable-modularity", "serre-modularity", "carayol-local-global", "generalized-ramanujan-conjecture", "ramanujan-petersson", "arthur-selberg-trace-formula", "lie:local-langlands-real", "lie:arthur-conjectures", "ant:artin-holomorphy-conjecture", "gelbart-jacquet-lift", "kim-shahidi-functoriality", "newton-thorne-symmetric-powers", "ant:local-langlands-gln", "ant:v-lafforgue-langlands-parameters", "ant:fargues-scholze-geometrization", "lie:fundamental-lemma", "ant:drinfeld-gl2", "modularity-lifting", "lie:satake-isomorphism", "lie:gan-gross-prasad-conjecture"],"methods":[]} },
    { id: "complex-multiplication-theory", name: "Theory of complex multiplication", kind: "theory", year: "1828/1857", yearNote: "Abel (1828); Kronecker (1857). Named in connection with this theory: Kronecker, Weber, Hasse, Deuring, Shimura, Taniyama.", aliases: ["CM theory"], importance: 3, complexity: 4, subarea: "11G", field: [11], msc: ["11G", "11R", "14K"], msc5: "11G15",
      text: "Studies elliptic curves whose endomorphism ring is an order in an imaginary quadratic field, and more generally abelian varieties with complex multiplication by a CM field. If E has complex multiplication by the ring of integers of K, then j(E) generates the Hilbert class field of K, and the values of a Weber function at the torsion points generate its ray class fields. This realizes Kronecker's Jugendtraum for imaginary quadratic fields; Shimura and Taniyama extended the theory to abelian varieties.",
      short: "The theory of complex multiplication studies elliptic curves and abelian varieties with CM and uses their invariants to generate class fields.",
      uses: ["ant:class-field-theory"],
      central: ["cm-main-theorem"],
      members: {"concepts":["complex-multiplication", "ant:cm-field", "weber-function"],"theorems":["cm-main-theorem", "ant:class-number-one-imaginary", "coates-wiles-theorem"],"methods":[]} },
    { id: "height-theory", name: "Theory of heights", kind: "theory", year: 1928, yearNote: "Weil (1928); Northcott (1949). Northcott, Néron and Tate developed the theory further.", importance: 3, complexity: 3, subarea: "11G", field: [11], msc: ["11G", "14G"], msc5: "11G50", people: ["andre-weil"],
      text: "Measures the arithmetic size of algebraic points on varieties over number fields. Weil's height machine attaches to each line bundle a height function that is determined up to a bounded function. Northcott's theorem says that for an ample line bundle there are only finitely many points of bounded height and bounded degree, and on an abelian variety the Néron–Tate canonical height is a quadratic form. The proofs of the Mordell–Weil theorem and of Faltings' theorem use the theory as a whole.",
      short: "The theory of heights measures the arithmetic size of algebraic points on varieties over number fields by height functions attached to line bundles.",
      central: ["weil-height-machine", "canonical-height"],
      members: {
        concepts: ["weil-height", "neron-tate-height", "dio:naive-height"],
        theorems: ["weil-height-machine", "canonical-height", "descent-theorem", "mordell-weil", "dio:vojta-conjecture"],
        methods: [],
      } },
    { id: "sieve-theory", name: "Sieve theory", kind: "theory", importance: 4, complexity: 3, subarea: "11N", field: [11], msc: ["11N"], msc5: "11N35", year: 1915, tags: { "shaw-prize": [2015] }, yearNote: "Selberg and Linnik developed the theory further.", period: "1915–", people: ["viggo-brun"],
      text: "Estimates how many elements of a set of integers have no prime factor below a given bound, using only how the set is distributed in residue classes. Its central results are the fundamental lemma, Selberg's upper bound sieve, the large sieve inequality and the linear sieve of Jurkat and Richert; the parity problem limits what such sieves can show on their own. Applications include Brun's theorem on twin primes, Chen's theorem and the Bombieri–Vinogradov theorem.",
      short: "Sieve theory estimates how many elements of a set of integers have no prime factor below a bound, using only their distribution in residue classes.",
      central: ["large-sieve-inequality", "jurkat-richert", "sieve-fundamental-lemma"],
      members: {
        concepts: ["level-of-distribution"],
        theorems: ["large-sieve-inequality", "jurkat-richert", "sieve-fundamental-lemma", "brun-theorem", "brun-titchmarsh", "bombieri-vinogradov", "barban-davenport-halberstam", "co:chen-theorem", "bounded-prime-gaps", "friedlander-iwaniec", "elliott-halberstam", "iwaniec-n2-plus-1", "heath-brown-x3-2y3"],
        methods: ["sieve-method", "selberg-sieve", "affine-sieve"],
      } },
    { id: "galois-deformation-theory", name: "Deformation theory of Galois representations", kind: "theory", aliases: ["Galois deformation theory"], importance: 3, complexity: 5, subarea: "11F", field: [11], msc: ["11F"], msc5: "11F80", year: 1989, period: "1989–", people: ["barry-mazur"],
      text: "Studies all lifts of a residual Galois representation ρ̄ with values in GL<sub>n</sub>(k), k a finite field, to complete local rings with residue field k. Mazur showed that for absolutely irreducible ρ̄ there is a universal deformation ring R, whose tangent space is a Selmer group in Galois cohomology. Identifying R with a Hecke algebra T (R = T) is the core of Wiles' proof of the modularity of semistable elliptic curves and of later modularity lifting theorems.",
      short: "Galois deformation theory studies all lifts of a residual Galois representation to complete local rings with the same residue field.",
      uses: ["ant:galois-cohomology-number-fields", "ag:deformation-theory"],
      central: ["mazur-deformation-ring", "modularity-lifting"],
      members: {"concepts":["universal-deformation-ring"],"theorems":["mazur-deformation-ring", "modularity-lifting", "flat-deformations", "taylor-wiles-minimal", "semistable-modularity-irreducible-3", "wiles-three-five-switch", "semistable-modularity", "modularity-theorem", "serre-modularity"],"methods":["modularity-lifting-method"]},
      refs: [{ work: "Mazur1989" }] },
    { id: "hida-theory", name: "Hida theory", kind: "theory", importance: 2, complexity: 5, subarea: "11F", field: [11], msc: ["11F"], msc5: "11F33", year: 1986, people: ["haruzo-hida"],
      text: "Studies p-adic families of ordinary Hecke eigenforms. The ordinary part of the Hecke algebra of tame level N and all p-power levels is finite over the Iwasawa algebra Λ = ℤ<sub>p</sub>[[T]], and its specializations at the weights k ≥ 2 recover the classical ordinary Hecke algebras (Hida's control theorem). Every ordinary eigenform therefore lies in a family whose members vary p-adically with the weight.",
      short: "Hida theory studies p-adic families of ordinary Hecke eigenforms, in which every ordinary eigenform varies p-adically with the weight.",
      uses: ["ant:iwasawa-theory"],
      central: ["hida-control-theorem"],
      members: {
        concepts: [],
        theorems: ["hida-control-theorem"],
        methods: [],
      } },
  ],
};
