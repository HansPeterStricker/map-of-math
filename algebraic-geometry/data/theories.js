// Theories and programs with their home in algebraic-geometry/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js algebraic-geometry.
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
window.AG_THEORIES = {
  title: "Theories and programs of algebraic geometry",
  theories: [
    { id: "scheme-theory", name: "Scheme theory", kind: "theory", importance: 4, complexity: 4, subarea: "14A", field: [14], msc: ["14A"], msc5: "14A15", year: 1958, yearNote: "Dieudonné co-authored the Éléments de géométrie algébrique.", period: "1958–1967", people: ["alexander-grothendieck"],
      text: "The foundations of algebraic geometry in the form of Grothendieck's EGA: schemes are locally ringed spaces that are locally spectra of commutative rings. Affine schemes correspond to rings, properties of morphisms (separated, proper, flat, smooth) are defined and tested by valuative criteria and descent, and coherent sheaves have finite cohomology under proper maps.",
      short: "Scheme theory founds algebraic geometry on schemes, locally ringed spaces that are locally spectra of commutative rings.",
      uses: ["top:sheaf-theory"],
      central: ["affine-schemes-and-rings", "valuative-criteria", "faithfully-flat-descent", "proper-direct-image-coherent"],
      members: {"concepts":["locally-ringed-space", "spectrum", "affine-scheme", "scheme", "morphism", "fibre-product", "reduced-integral", "subscheme", "finite-type", "finite-presentation", "quasi-finite", "separated", "proper", "finite-morphism", "proj", "projective-morphism", "points", "normal-scheme", "flat", "faithfully-flat", "smooth", "etale", "formal-scheme", "quasi-coherent-sheaf", "coherent-sheaf", "higher-direct-image", "kaehler-differentials-sheaf", "constructible-set"],"theorems":["affine-schemes-and-rings", "valuative-criteria", "faithfully-flat-descent", "proper-direct-image-coherent", "zariski-topology", "quasi-coherent-sheaves-affine", "projective-morphisms-proper", "fibre-dimension", "formal-functions-theorem", "stein-factorization", "zariski-main-theorem", "nagata-compactification", "representable-open-cover", "grassmannian-representable", "zariski-connectedness", "affine-vanishing", "cohomology-of-projective-space", "serre-vanishing", "serre-duality", "semicontinuity-theorem", "beauville-laszlo", "serre-affineness-criterion", "chow-lemma", "generic-flatness", "flat-morphisms-open", "infinitesimal-smoothness-criterion", "local-flatness-criterion", "smooth-flat-smooth-fibres", "grothendieck-existence-theorem", "flatness-hilbert-polynomial", "grothendieck-complex", "cohomology-and-base-change", "grauert-theorem-base-change", "euler-sequence", "canonical-bundle-projective-space", "chevalley-constructible-image"],"methods":["descent", "spreading-out"]} },
    { id: "etale-cohomology", name: "Étale cohomology", kind: "theory", importance: 4, complexity: 5, subarea: "14F", field: [14], msc: ["14F"], msc5: "14F20", year: 1963, tags: { "wolf-prize": [2013] }, yearNote: "Artin, Verdier and Deligne developed the theory.", period: "1963–1977", people: ["alexander-grothendieck"],
      text: "A cohomology theory for schemes defined with sheaves on the étale site, with ℓ-adic coefficients giving vector spaces over ℚ<sub>ℓ</sub>. It has proper and smooth base change, Poincaré duality and a Lefschetz trace formula, and for varieties over finite fields it expresses the zeta function through Frobenius on cohomology, the basis of Deligne's proof of the Weil conjectures.",
      short: "Étale cohomology is a cohomology theory for schemes, defined with sheaves on the étale site and with ℓ-adic coefficients.",
      uses: ["scheme-theory"],
      central: ["proper-base-change", "smooth-base-change", "artin-comparison-theorem", "etale-poincare-duality", "lefschetz-trace-formula"],
      members: {"concepts":["etale-site", "l-adic-cohomology"],"theorems":["proper-base-change", "smooth-base-change", "artin-comparison-theorem", "etale-poincare-duality", "lefschetz-trace-formula", "weil-rationality", "deligne-riemann-hypothesis", "weil-conjectures", "lefschetz-pencils", "weil-ii", "weight-monodromy-equal-characteristic", "tate-conjecture", "weight-monodromy-conjecture"],"methods":[]} },
    { id: "intersection-theory", name: "Intersection theory", kind: "theory", year: "1779/1912", yearNote: "Bézout (1779); Schubert (1879); Severi; rigorous foundations from van der Waerden (1930) and Weil (1946). Named in connection with this theory: Severi, Weil, Chevalley, Samuel, Serre, Fulton, MacPherson.", importance: 4, complexity: 4, subarea: "14C", field: [14], msc: ["14C"], msc5: "14C17",
      text: "Assigns to subvarieties classes in the Chow ring and defines their intersection product with multiplicities. Chern classes of vector bundles act on the Chow ring, and the Grothendieck–Riemann–Roch theorem relates the Chern character to pushforward; Bézout's theorem is the case of projective space.",
      short: "Intersection theory assigns to subvarieties classes in the Chow ring and defines their intersection product with multiplicities.",
      uses: ["scheme-theory"],
      central: ["chow-ring", "bezout-theorem", "splitting-principle", "projective-bundle-formula", "grothendieck-riemann-roch"],
      members: {
        concepts: ["chow-group", "chern-classes", "intersection-number", "algebraic-cycle"],
        theorems: ["chow-ring", "bezout-theorem", "splitting-principle", "projective-bundle-formula", "grothendieck-riemann-roch", "hirzebruch-riemann-roch", "max-noether-formula", "conics-3264", "kt:k0-chow-rational", "porteous-formula", "bloch-conjecture-surfaces"],
        methods: ["splitting-principle-method"],
      } },
    { id: "schubert-calculus", name: "Schubert calculus", kind: "theory", importance: 3, complexity: 4, subarea: "14N", field: [14, 5], msc: ["14N", "14M", "05E"], msc5: "14N15", year: 1879, yearNote: "Pieri and Giambelli developed the calculus further.", period: "1879–", people: ["hermann-schubert"],
      text: "Computes the intersection ring of Grassmannians and flag varieties in the basis of Schubert classes. Products are given by Pieri's formula and the Littlewood–Richardson rule, which answer enumerative questions such as the number of lines meeting four general lines in space; its rigorous foundation was Hilbert's fifteenth problem.",
      short: "Schubert calculus computes the intersection ring of Grassmannians and flag varieties in the basis of Schubert classes.",
      partOf: ["intersection-theory"],
      central: ["pieri-formula", "co:littlewood-richardson-rule"],
      members: {
        concepts: ["schubert-variety"],
        theorems: ["pieri-formula", "co:littlewood-richardson-rule", "four-lines-in-space"],
        methods: [],
      } },
    { id: "hodge-theory", name: "Hodge theory", kind: "theory", year: "1930/1941", yearNote: "Hodge (1930s; book 1941). Weil, Kodaira, Lefschetz and Deligne developed the theory further.", importance: 4, complexity: 5, subarea: "14C", field: [14, 32, 58], msc: ["14C", "32J", "58A"], msc5: "14C30", people: ["w-v-d-hodge"],
      text: "Studies the cohomology of compact Kähler and smooth projective complex varieties through harmonic forms. The cohomology splits into (p, q)-parts (Hodge decomposition), satisfies the hard Lefschetz theorem and the Hodge–Riemann relations, and Deligne extended it to mixed Hodge structures on arbitrary complex varieties; the Hodge conjecture asks which classes come from algebraic cycles.",
      short: "Hodge theory studies the cohomology of compact Kähler and smooth projective varieties through harmonic forms and its splitting into (p, q)-parts.",
      uses: ["top:de-rham-theory"],
      central: ["top:hodge-theorem", "scv:hodge-decomposition", "hard-lefschetz", "lefschetz-11-theorem"],
      members: {"concepts":["hodge-structure", "mixed-hodge-structure", "variation-of-hodge-structure", "scv:hodge-numbers"],"theorems":["top:hodge-theorem", "scv:hodge-decomposition", "hard-lefschetz", "lefschetz-11-theorem", "hodge-conjecture", "scv:odd-betti-even", "scv:ddbar-lemma", "scv:kaehler-identities", "kodaira-vanishing", "scv:akizuki-nakano-vanishing", "noether-lefschetz-theorem", "deligne-mixed-hodge-structures", "hodge-numbers-constant-in-families", "griffiths-transversality", "monodromy-theorem-quasi-unipotent", "nilpotent-orbit-theorem", "global-invariant-cycle-theorem", "cattani-deligne-kaplan", "hodge-de-rham-degeneration", "scv:hodge-riemann-bilinear-relations", "torelli-theorem-k3", "local-invariant-cycle-theorem"],"methods":[]} },
    { id: "geometric-invariant-theory", name: "Geometric invariant theory", kind: "theory", aliases: ["GIT"], importance: 3, complexity: 5, subarea: "14L", field: [14], msc: ["14L"], msc5: "14L24", year: 1965, people: ["david-mumford"], tags: { "wolf-prize": [2008] },
      text: "Constructs quotients of varieties by actions of reductive groups. The quotient of the semistable locus exists as a projective variety, stability is tested by one-parameter subgroups (Hilbert–Mumford criterion), and the construction yields moduli spaces such as those of curves and of vector bundles.",
      short: "Geometric invariant theory constructs quotients of varieties by reductive groups from semistable points, yielding moduli spaces.",
      uses: ["scheme-theory", "ca:invariant-theory"],
      central: ["git-quotient", "hilbert-mumford-criterion", "haboush-theorem", "kempf-ness-theorem"],
      members: {
        concepts: ["git-quotient"],
        theorems: ["git-quotient", "hilbert-mumford-criterion", "haboush-theorem", "kempf-ness-theorem", "coarse-moduli-of-curves"],
        methods: [],
      } },
    { id: "deformation-theory", name: "Deformation theory", kind: "theory", importance: 3, complexity: 5, subarea: "14D", field: [14, 13, 32], msc: ["14D", "13D", "32G"], msc5: "14D15", year: 1958, tags: { "wolf-prize": [2013] }, yearNote: "Kuranishi, Grothendieck and Schlessinger developed the theory.", period: "1958–1968", people: ["kunihiko-kodaira", "donald-c-spencer"],
      text: "Studies infinitesimal and formal families of varieties, sheaves or maps around a given one. First-order deformations, obstructions and automorphisms lie in cohomology groups, and Schlessinger's criterion decides when a deformation functor has a hull or is pro-representable.",
      short: "Deformation theory studies infinitesimal and formal families around a variety, sheaf or map, with deformations and obstructions in cohomology.",
      uses: ["scheme-theory"],
      central: ["schlessinger-criterion"],
      members: {
        concepts: ["deformation", "hull"],
        theorems: ["schlessinger-criterion", "infinitesimal-smoothness-criterion", "hilbert-scheme-tangent-space", "artin-representability"],
        methods: [],
      } },
    { id: "brill-noether-theory", name: "Brill–Noether theory", kind: "theory", importance: 3, complexity: 4, subarea: "14H", field: [14], msc: ["14H"], msc5: "14H51", year: 1874, yearNote: "Griffiths and Harris developed the modern theory.", period: "1874–1980", people: ["alexander-von-brill", "max-noether"],
      text: "Studies the special linear series on algebraic curves, that is, the loci W<sup>r</sup><sub>d</sub> of divisors of degree d moving in an r-dimensional family. On a general curve of genus g they are nonempty exactly when the Brill–Noether number is nonnegative, and Clifford's theorem bounds the dimension on every curve.",
      short: "Brill–Noether theory studies special linear series on algebraic curves, the loci of divisors of given degree moving in families of given dimension.",
      central: ["brill-noether-theorem", "clifford-theorem"],
      members: {
        concepts: ["brill-noether-locus"],
        theorems: ["brill-noether-theorem", "clifford-theorem", "riemann-singularity-theorem", "kempf-kleiman-laksov-existence", "eisenbud-harris-limit-linear-series", "gieseker-petri-theorem"],
        methods: [],
      } },
    { id: "arakelov-theory", name: "Arakelov theory", kind: "theory", importance: 3, complexity: 5, subarea: "14G", field: [14, 11], msc: ["14G", "11G"], msc5: "14G40", year: 1974, tags: { "shaw-prize": [2015] }, yearNote: "Faltings, Gillet and Soulé developed the theory.", period: "1974–1992", people: ["suren-arakelov"],
      text: "An intersection theory on arithmetic varieties over the ring of integers of a number field, completed at the infinite places by Hermitian metrics and Green currents. It gives arithmetic Chow groups, heights and an arithmetic Riemann–Roch theorem.",
      short: "Arakelov theory is an intersection theory on arithmetic varieties, completed at the infinite places by Hermitian metrics and Green currents.",
      uses: ["intersection-theory"],
      central: ["arithmetic-riemann-roch"],
      members: {
        concepts: [],
        theorems: ["arithmetic-riemann-roch"],
        methods: [],
      } },
    { id: "minimal-model-program", name: "Minimal model program", kind: "program", state: "partly-realized", aliases: ["Mori program"], importance: 4, complexity: 5, subarea: "14E", field: [14], msc: ["14E"], msc5: "14E30", year: 1982, tags: { "fields-medal": [1990, 2018] }, yearNote: "Kawamata, Kollár, Reid, Shokurov, Birkar, Cascini, Hacon and McKernan carried the program further.", period: "1982–", people: ["shigefumi-mori"],
      goal: "Show that every projective variety is birational to a minimal model or to a Mori fibre space, by a finite sequence of divisorial contractions and flips.",
      text: "A program for the birational classification of higher-dimensional varieties generalizing the classical theory of surfaces. The cone and contraction theorems and the existence of flips are proved, and the program is complete in dimension three and for varieties of general type; termination of flips and abundance are open in general.",
      short: "The minimal model program aims at a birational classification of higher-dimensional varieties, generalizing the classical theory of surfaces.",
      central: ["cone-theorem", "contraction-theorem", "existence-of-flips", "finite-generation-canonical-ring", "termination-of-flips", "abundance-conjecture", "minimal-model-conjecture"],
      members: {
        concepts: ["cone-of-curves", "extremal-ray", "klt-singularities", "flip", "minimal-model"],
        theorems: ["cone-theorem", "contraction-theorem", "existence-of-flips", "finite-generation-canonical-ring", "termination-of-flips", "abundance-conjecture", "non-vanishing-theorem", "base-point-free-theorem", "rationality-theorem", "kawamata-viehweg-vanishing", "bend-and-break", "minimal-models-of-surfaces", "castelnuovo-contraction", "existence-of-minimal-models", "minimal-models-threefolds-char-p", "minimal-model-conjecture", "minimal-models-char-p-conjecture"],
        methods: [],
      } },
    { id: "theory-of-motives", name: "Theory of motives", kind: "program", state: "partly-realized", importance: 4, complexity: 5, subarea: "14C", field: [14, 19], msc: ["14C", "14F", "19E"], msc5: "14C15", year: 1964, yearNote: "Deligne and Voevodsky developed the program.", period: "1964–", people: ["alexander-grothendieck"],
      goal: "Construct a universal cohomology theory for algebraic varieties: an abelian category of motives through which every Weil cohomology theory factors, made semisimple and graded by Grothendieck's standard conjectures.",
      text: "Grothendieck's program to explain the common features of the cohomology theories of algebraic varieties. Pure motives can be defined unconditionally from algebraic cycles, and Voevodsky built a triangulated category of mixed motives, but the standard conjectures that would give pure motives their expected properties are open.",
      short: "The theory of motives aims to explain the common features of the cohomology theories of algebraic varieties by motives built from algebraic cycles.",
      uses: ["intersection-theory"],
      central: ["standard-conjecture-lefschetz", "standard-conjecture-hodge", "tate-conjecture"],
      members: {
        concepts: [],
        theorems: ["standard-conjecture-lefschetz", "standard-conjecture-hodge", "tate-conjecture", "kt:beilinson-conjectures"],
        methods: [],
      } },
    { id: "anabelian-geometry", name: "Anabelian geometry", kind: "program", state: "partly-realized", importance: 3, complexity: 5, subarea: "14H", field: [14, 11], msc: ["14H", "11G"], msc5: "14H30", year: 1983, yearNote: "Nakamura, Tamagawa and Mochizuki proved central cases.", period: "1983–", people: ["alexander-grothendieck"],
      goal: "Show that certain varieties over number fields, the anabelian ones such as hyperbolic curves, are determined by their étale fundamental groups together with the action of the absolute Galois group, and that rational points correspond to sections of the fundamental exact sequence.",
      text: "A program proposed by Grothendieck in a letter to Faltings (1983) and in the Esquisse d'un programme (1984). Its goal is to show that certain varieties over number fields, above all hyperbolic curves, are determined by their étale fundamental groups as extensions of the absolute Galois group, and that their rational points correspond to the splittings of the map from the fundamental group onto the Galois group. Its model is the Neukirch–Uchida theorem for number fields; the conjecture for hyperbolic curves was proved by Tamagawa and Mochizuki, while the section conjecture is open.",
      short: "Anabelian geometry aims to recover certain varieties, such as hyperbolic curves over number fields, from their étale fundamental groups.",
      central: ["ant:neukirch-uchida", "anabelian-hyperbolic-curves", "section-conjecture"],
      members: {
        concepts: ["etale-fundamental-group"],
        theorems: ["ant:neukirch-uchida", "anabelian-hyperbolic-curves", "section-conjecture"],
        methods: [],
      } },
    { id: "mirror-symmetry", name: "Mirror symmetry", kind: "program", state: "partly-realized", importance: 3, complexity: 5, subarea: "14J", field: [14, 53, 81], msc: ["14J", "53D", "81T"], msc5: "14J33", year: 1991, tags: { "shaw-prize": [2012] }, yearNote: "Kontsevich, Givental, Lian, Liu, Yau, Strominger and Zaslow developed the program.", period: "1991–", people: ["philip-candelas", "xenia-de-la-ossa", "paul-s-green", "linda-parkes"],
      goal: "Pair Calabi–Yau varieties so that the symplectic geometry of one (Gromov–Witten invariants, Fukaya category) matches the complex geometry of the other (periods, derived category of coherent sheaves).",
      text: "A program that arose from string theory. The predicted counts of rational curves on the quintic threefold were proved by Givental and by Lian, Liu and Yau; Kontsevich's homological mirror symmetry conjecture is proved only in special cases.",
      short: "Mirror symmetry aims to prove predictions from string theory, such as curve counts on the quintic threefold and homological mirror symmetry.",
      central: ["homological-mirror-symmetry", "mirror-theorem-quintic"],
      members: {
        concepts: ["calabi-yau", "geo:fukaya-category"],
        theorems: ["homological-mirror-symmetry", "mirror-theorem-quintic", "quintic-curve-counts", "syz-conjecture"],
        methods: [],
      } },
    { id: "field-with-one-element", name: "Geometry over the field with one element", kind: "program", state: "open", aliases: ["F1-geometry"], importance: 2, complexity: 5, subarea: "14A", field: [14, 11], msc: ["14A", "11G"], msc5: "14A23", year: 1957, yearNote: "Manin, Soulé, Deitmar, Connes, Consani and Borger developed the program.", period: "1957–", people: ["jacques-tits"],
      goal: "Find a geometry over a 'field with one element' 𝔽<sub>1</sub> in which Spec ℤ behaves like a curve over a finite field, so that an analogue of Weil's proof could prove the Riemann hypothesis.",
      text: "A program without a single precise conjecture, starting from Tits's observation that the symmetric group behaves like a Chevalley group over a field with one element. Several competing definitions have been proposed (Soulé, Deitmar, Connes–Consani, Borger), but none yet has the desired properties.",
      short: "Geometry over the field with one element seeks a geometry in which the symmetric group behaves like a Chevalley group over a field with one element.",
      central: [],
      members: {
        concepts: ["f1"],
        theorems: [],
        methods: [],
      } },
    { id: "varieties-over-finite-fields", name: "Geometry over finite fields", aliases: ["Arithmetic of varieties over finite fields"], kind: "theory", importance: 4, complexity: 4, subarea: "14G", field: [14, 11], msc: ["14G", "11G"], msc5: "14G15", year: 1924, yearNote: "Hasse, Weil, Grothendieck and Deligne developed the theory.", period: "1924–1974", people: ["emil-artin"],
      text: "The study of algebraic varieties over a finite field 𝔽<sub>q</sub> through their numbers of points over the extensions 𝔽<sub>q<sup>n</sup></sub>, collected in the zeta function. Artin introduced the zeta function of a function field, Hasse proved the Riemann hypothesis for elliptic curves and Weil for all curves; Weil's conjectures for varieties of any dimension were proved by Dwork, Grothendieck and Deligne. The model case for the analogy between number fields and function fields.",
      short: "Geometry over finite fields studies varieties over a finite field through their numbers of points over its extensions, collected in the zeta function.",
      uses: ["etale-cohomology"],
      central: ["hasse-weil-bound", "weil-conjectures"],
      members: {"concepts":[],"theorems":["hasse-weil-bound", "weil-conjectures", "lang-weil-bound", "ar:hasse-bound", "finite-class-number-function-field", "function-field-class-number-formula", "weil-riemann-hypothesis-abelian-varieties", "point-count-as-degree", "ft:weil-bound-character-sums", "drinfeld-vladut-bound"],"methods":[]} },
    // B602.5 P5 (2026-11-22): new theory (plan B602, decision F1; older foundation G_ADIC "Adic spaces and almost mathematics")
    { id: "p-adic-hodge-theory", name: "p-adic Hodge theory", kind: "theory", importance: 4, complexity: 5, subarea: "14F", field: [14, 11], msc: ["14F", "11S", "11F"], msc5: "14F30", year: 1967, tags: { "abel-prize": [2026], "wolf-prize": [2002], "shaw-prize": [2015] }, period: "1967–", yearNote: "Tate (1967) found the Hodge–Tate decomposition for p-divisible groups; Fontaine's period rings (1979–1994) and Faltings's comparison theorems (1988–2002) made it a theory.", people: ["john-tate"],
      text: "Studies p-adic representations of the Galois groups of p-adic fields and the cohomology of varieties over them, where the Galois action plays the role of the Hodge structure. Fontaine's period rings sort the representations into classes (Hodge–Tate, de Rham, semistable, crystalline); the central comparison theorems identify p-adic étale cohomology with de Rham and crystalline cohomology.",
      short: "p-adic Hodge theory studies p-adic Galois representations of p-adic fields and the cohomology of varieties over them, classified by period rings.",
      uses: ["etale-cohomology", "hodge-theory"],
      central: ["p-adic-comparison-theorem"],
      members: {"concepts":["p-divisible-group", "b-dr"],"theorems":["p-adic-comparison-theorem", "fontaine-wintenberger-theorem", "hodge-tate-decomposition"],"methods":[]} },
    { id: "rigid-analytic-geometry", name: "Rigid analytic geometry", aliases: ["Theory of rigid analytic spaces"], kind: "theory", importance: 3, complexity: 4, subarea: "14G", field: [14, 32], msc: ["14G", "32P"], msc5: "14G22", year: 1962, tags: { "abel-prize": [2010], "wolf-prize": [2002] }, period: "1962–", yearNote: "Tate, seminar notes 'Rigid analytic spaces' (Harvard, 1962), published in Invent. Math. 12 (1971); Grauert, Remmert and Kiehl (1966–67) laid the foundations, Raynaud (1974) related rigid spaces to formal schemes.", people: ["john-tate"],
      text: "Analytic geometry over a complete non-archimedean field K such as ℚ<sub>p</sub> or ℂ<sub>p</sub>. Because K is totally disconnected, Tate builds the spaces from affinoid algebras, quotients of the algebras of power series that converge on the closed unit polydisc, and admits only finite coverings by affinoid domains, a Grothendieck topology; Tate's acyclicity theorem makes the structure sheaf a sheaf for these coverings. The theory gives p-adic analogues of complex-analytic constructions, such as the uniformization of an elliptic curve with split multiplicative reduction as the Tate curve 𝔾<sub>m</sub>/q<sup>ℤ</sup>, and a GAGA theorem; the spaces of Berkovich and Huber extend it.",
      short: "Rigid analytic geometry is analytic geometry over a complete non-archimedean field, built from affinoid algebras with a Grothendieck topology.",
      concepts: ["ft:absolute-value", "ant:p-adic-numbers", "ct:grothendieck-topology"],
      central: [],
      missingCentral: ["Tate's acyclicity theorem"],
      members: {
        concepts: ["ar:tate-curve"],
        theorems: [],
        methods: [],
      } },
    { id: "perfectoid-geometry", name: "Perfectoid geometry", aliases: ["Theory of perfectoid spaces"], kind: "theory", importance: 3, complexity: 5, subarea: "14G", field: [14, 11], msc: ["14G", "11S"], msc5: "14G45", year: 2011, tags: { "fields-medal": [2018] }, yearNote: "Scholze, Perfectoid spaces (preprint arXiv:1111.4914, 2011; Publ. Math. IHÉS 116, 2012), building on the field of norms of Fontaine and Wintenberger (1979), the almost mathematics of Faltings (1988, 2002) and Gabber–Ramero, and Huber's adic spaces (1993–96); Kedlaya and Liu developed a parallel theory.", period: "2011–", people: ["peter-scholze"],
      text: "A theory of non-archimedean analytic spaces over perfectoid fields, built on Huber's adic spaces and Faltings' almost mathematics. Its central statements are the tilting equivalence, which identifies perfectoid spaces and their étale sites over a perfectoid field of characteristic 0 with those over its tilt in characteristic p, and the almost purity theorem; they move questions in mixed characteristic to characteristic p, as in the proof of the weight-monodromy conjecture for complete intersections and in the geometrization of the local Langlands correspondence.",
      short: "Perfectoid geometry studies analytic spaces over perfectoid fields, moving questions from mixed characteristic to characteristic p by tilting.",
      uses: ["etale-cohomology"],
      central: ["tilting-equivalence", "almost-purity-theorem"],
      members: {
        concepts: ["perfectoid-field", "tilt", "adic-space", "perfectoid-algebra", "perfectoid-space"],
        theorems: ["tilting-equivalence", "almost-purity-theorem", "fontaine-wintenberger-theorem", "weight-monodromy-complete-intersections", "ant:fargues-scholze-geometrization"],
        methods: [],
      } },
  ],
};
