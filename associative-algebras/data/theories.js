// Theories and programs with their home in associative-algebras/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js associative-algebras.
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
window.AA_THEORIES = {
  title: "Theories and programs of associative rings and algebras",
  theories: [
    { id: "wedderburn-artin-theory", name: "Wedderburn–Artin theory", kind: "theory", importance: 3, complexity: 3, subarea: "16K", field: [16], msc: ["16K", "16D"], msc5: "16K20", year: 1907, yearNote: "Artin (1927) extended the theory to rings with chain conditions.", period: "1907–1927", people: ["joseph-wedderburn"],
      text: "Structure theory of semisimple rings. A ring is semisimple exactly when it is a finite product of matrix rings over division rings, and the factors are determined by the ring. Applied to group algebras it gives the decomposition of the complex group algebra of a finite group into matrix algebras.",
      short: "Wedderburn–Artin theory shows that a ring is semisimple exactly when it is a finite product of matrix rings over division rings.",
      central: ["artin-wedderburn", "simple-artinian-wedderburn"],
      members: {
        concepts: ["semisimple-ring", "semisimple-module"],
        theorems: ["artin-wedderburn", "simple-artinian-wedderburn", "semisimple-module-characterization", "matrix-ring-semisimple", "complex-group-algebra-structure"],
        methods: [],
      } },
    { id: "jacobson-radical-theory", name: "Jacobson radical theory", kind: "theory", importance: 3, complexity: 3, subarea: "16N", field: [16], msc: ["16N"], msc5: "16N20", year: 1945, people: ["nathan-jacobson"],
      text: "Studies a ring through its Jacobson radical, the intersection of its maximal left ideals, and through its primitive quotients. The density theorem describes primitive rings as dense rings of linear maps of a vector space over a division ring; for artinian rings the radical is nilpotent and the quotient is semisimple.",
      short: "Jacobson radical theory studies a ring through its Jacobson radical, the intersection of its maximal left ideals, and through its primitive quotients.",
      uses: ["wedderburn-artin-theory"],
      central: ["jacobson-density", "jacobson-radical-characterization", "artinian-radical-nilpotent"],
      members: {"concepts":["jacobson-radical", "primitive-ring", "semiprimitive-ring", "nil-ideal", "nilpotent-ideal"],"theorems":["jacobson-density", "jacobson-radical-characterization", "artinian-radical-nilpotent", "nakayama-lemma-rings", "nil-ideals-in-radical", "artinian-semiprimitive-semisimple", "hopkins-levitzki", "jacobson-commutativity", "burnside-matrix-algebras", "wedderburn-principal-theorem", "levitzki-nil-nilpotent", "koethe-conjecture"],"methods":["radical-reduction"]} },
    { id: "central-simple-algebra-theory", name: "Theory of central simple algebras", kind: "theory", year: "1927/1932", yearNote: "Brauer and Noether (1927); Brauer (1929); Brauer, Hasse and Noether (1932). Wedderburn, Hasse and Albert also shaped the theory.", importance: 3, complexity: 4, subarea: "16K", field: [16], msc: ["16K"], msc5: "16K50", people: ["richard-brauer", "emmy-noether"],
      text: "Studies finite-dimensional simple algebras with centre a given field K. Every automorphism is inner (Skolem–Noether theorem), centralizers behave like complements, and the classes of such algebras under Morita equivalence form the Brauer group of K, which equals the Galois cohomology group H<sup>2</sup>(K, K̄<sup>×</sup>).",
      short: "The theory of central simple algebras studies finite-dimensional simple algebras with centre K, whose Morita classes form the Brauer group of K.",
      uses: ["wedderburn-artin-theory"],
      central: ["skolem-noether", "double-centralizer-theorem", "brauer-group-galois-cohomology", "merkurjev-theorem"],
      members: {
        concepts: ["central-simple-algebra", "brauer-group", "splitting-field", "maximal-subfield", "index-of-algebra", "period-of-algebra", "reduced-norm", "crossed-product", "cyclic-algebra", "quaternion-algebra"],
        theorems: ["skolem-noether", "double-centralizer-theorem", "brauer-group-galois-cohomology", "merkurjev-theorem", "tensor-product-simple", "algebra-tensor-opposite", "dimension-is-square", "double-centralizer-csa", "maximal-subfield-degree", "separable-maximal-subfield", "brauer-group-is-group", "brauer-group-finite-field", "brauer-group-reals", "reduced-norm-properties", "brauer-group-curve-function-field", "period-divides-index", "period-index-conjecture", "frobenius-real-division-algebras", "ft:c1-brauer-trivial", "kt:merkurjev-suslin", "ant:local-brauer-group"],
        methods: [],
      } },
    { id: "morita-theory", name: "Morita theory", kind: "theory", importance: 3, complexity: 4, subarea: "16D", field: [16], msc: ["16D"], msc5: "16D90", year: 1958, people: ["kiiti-morita"],
      text: "Describes when two rings have equivalent categories of modules: exactly when one is the endomorphism ring of a progenerator over the other. Equivalences are given by tensoring with bimodules, and properties defined through modules alone are Morita invariant.",
      short: "Morita theory describes when two rings have equivalent module categories: exactly when one is the endomorphism ring of a progenerator over the other.",
      central: ["morita-theorem", "eilenberg-watts"],
      members: {
        concepts: ["morita-equivalence", "progenerator", "module-generator"],
        theorems: ["morita-theorem", "eilenberg-watts", "matrix-ring-morita", "morita-invariants", "basic-algebra-morita"],
        methods: [],
      } },
    { id: "goldie-theory", name: "Goldie theory", kind: "theory", importance: 2, complexity: 4, subarea: "16P", field: [16], msc: ["16P", "16U"], msc5: "16P60", year: 1958, yearNote: "Ore's rings of fractions (1931) are a precursor.", period: "1958–1960", people: ["alfred-goldie"],
      text: "Studies noncommutative rings through their rings of fractions. A semiprime ring has a semisimple artinian classical ring of quotients exactly when it is a Goldie ring, that is, of finite uniform dimension with the ascending chain condition on annihilators; noetherian semiprime rings are Goldie rings.",
      short: "Goldie theory studies noncommutative rings through rings of fractions, characterizing semiprime rings with a semisimple artinian ring of quotients.",
      central: ["goldie-theorem", "ore-localization"],
      members: {
        concepts: ["goldie-ring", "uniform-dimension", "classical-ring-of-quotients", "ore-condition"],
        theorems: ["goldie-theorem", "ore-localization", "noetherian-domain-ore"],
        methods: [],
      } },
    { id: "pi-theory", name: "Theory of rings with polynomial identities", kind: "theory", year: 1948, yearNote: "Kaplansky (1948). Amitsur, Levitzki, Posner, Procesi, Razmyslov and Formanek developed the theory further.", aliases: ["PI theory"], importance: 2, complexity: 4, subarea: "16R", field: [16], msc: ["16R"], msc5: "16R20", people: ["irving-kaplansky"],
      text: "Studies rings that satisfy a nontrivial polynomial identity, such as commutative rings and matrix rings. Primitive PI rings are finite-dimensional central simple algebras (Kaplansky's theorem), the standard polynomial of degree 2n vanishes on n × n matrices (Amitsur–Levitzki theorem), and prime PI rings have central simple rings of quotients (Posner's theorem).",
      short: "The theory of PI rings studies rings that satisfy a nontrivial polynomial identity, such as commutative rings and matrix rings.",
      central: ["kaplansky-pi-theorem", "amitsur-levitzki", "posner-theorem", "artin-procesi"],
      members: {
        concepts: ["pi-ring", "standard-polynomial", "central-polynomial"],
        theorems: ["kaplansky-pi-theorem", "amitsur-levitzki", "posner-theorem", "artin-procesi", "razmyslov-formanek-central-polynomials", "shirshov-height-theorem", "nagata-higman", "regev-tensor-pi"],
        methods: [],
      } },
    { id: "quiver-representation-theory", name: "Representation theory of quivers", kind: "theory", importance: 3, complexity: 4, subarea: "16G", field: [16], msc: ["16G"], msc5: "16G20", year: 1972, yearNote: "Bernstein, Gelfand, Ponomarev and Kac developed the theory further.", period: "1972–1980", people: ["pierre-gabriel"],
      text: "Studies representations of a directed graph by vector spaces and linear maps, equivalently modules over its path algebra. A connected quiver has finitely many indecomposable representations exactly when its underlying graph is a Dynkin diagram of type A, D or E, and the indecomposables then correspond to the positive roots (Gabriel's theorem); for arbitrary quivers the dimension vectors of indecomposables are the positive roots of the associated Kac–Moody root system (Kac's theorem).",
      short: "The representation theory of quivers studies representations of a directed graph by vector spaces and linear maps, or modules over its path algebra.",
      central: ["gabriel-theorem", "kac-theorem", "reflection-functors"],
      members: {
        concepts: ["quiver", "path-algebra", "quiver-representation", "dimension-vector", "tits-form", "finite-representation-type"],
        theorems: ["gabriel-theorem", "kac-theorem", "reflection-functors", "path-algebra-universal", "gabriel-quiver-presentation", "positive-definite-graphs-ade"],
        methods: [],
      } },
    { id: "auslander-reiten-theory", name: "Auslander–Reiten theory", kind: "theory", importance: 2, complexity: 4, subarea: "16G", field: [16], msc: ["16G"], msc5: "16G70", year: 1975, people: ["maurice-auslander", "idun-reiten"],
      text: "Studies the category of finitely generated modules over an artin algebra through almost split sequences and irreducible maps. Every indecomposable non-projective module ends an almost split sequence, and the Auslander–Reiten quiver records the indecomposable modules and irreducible maps between them.",
      short: "Auslander–Reiten theory studies modules over an artin algebra through almost split sequences, irreducible maps and the Auslander–Reiten quiver.",
      central: ["auslander-reiten-existence"],
      members: {
        concepts: ["almost-split-sequence", "auslander-reiten-quiver"],
        theorems: ["auslander-reiten-existence", "brauer-thrall-first", "harada-sai-lemma"],
        methods: [],
      } },
    { id: "tilting-theory", name: "Tilting theory", kind: "theory", importance: 2, complexity: 5, subarea: "16G", field: [16], msc: ["16G", "16E"], msc5: "16G20", year: 1980, yearNote: "Happel and Rickard extended the theory.", period: "1980–1989", people: ["sheila-brenner", "michael-c-r-butler"],
      text: "Compares an algebra with the endomorphism algebra of a tilting module. Tilting induces equivalences between parts of their module categories (Brenner–Butler theorem) and an equivalence of derived categories (Happel's theorem), and Rickard's theorem characterizes derived equivalence of rings by tilting complexes.",
      short: "Tilting theory compares an algebra with the endomorphism algebra of a tilting module through equivalences of module and derived categories.",
      uses: ["morita-theory"],
      central: ["brenner-butler-tilting", "happel-tilting-derived", "rickard-derived-morita"],
      members: {
        concepts: ["tilting-module", "derived-equivalence"],
        theorems: ["brenner-butler-tilting", "happel-tilting-derived", "rickard-derived-morita"],
        methods: [],
      } },
    { id: "algebraic-deformation-theory", name: "Deformation theory of algebras", kind: "theory", importance: 2, complexity: 5, subarea: "16S", field: [16], msc: ["16S", "16E"], msc5: "16S80", year: 1964, people: ["murray-gerstenhaber"],
      text: "Studies formal one-parameter deformations of the multiplication of an associative algebra. Infinitesimal deformations are classified by the second Hochschild cohomology and obstructions lie in the third, so an algebra with vanishing second Hochschild cohomology is rigid.",
      short: "Deformation theory of algebras studies formal deformations of an associative multiplication, classified and obstructed by Hochschild cohomology.",
      central: ["gerstenhaber-rigidity", "hochschild-low-degrees"],
      members: {"concepts":["formal-deformation", "hochschild-cohomology"],"theorems":["gerstenhaber-rigidity", "hochschild-low-degrees", "hochschild-ext", "separable-hochschild-vanishing", "hkr-theorem", "geo:kontsevich-formality-theorem"],"methods":[]} },
  ],
};
