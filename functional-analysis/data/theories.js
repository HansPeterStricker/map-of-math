// Theories and programs with their home in functional-analysis/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js functional-analysis.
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
window.FA_THEORIES = {
  title: "Theories and programs of functional analysis",
  theories: [
    { id: "spectral-theory", name: "Spectral theory of linear operators", kind: "theory", aliases: ["Spectral theory"], importance: 4, complexity: 4, subarea: "operators", field: [47], msc: ["47A", "47B"], msc5: "47A10", year: 1904, yearNote: "F. Riesz, von Neumann and Stone developed the theory.", period: "1904–1932", people: ["david-hilbert"],
      text: "Describes a linear operator through its spectrum. For compact and for self-adjoint operators on a Hilbert space the spectral theorem diagonalizes the operator by an orthonormal basis or a projection-valued measure, which gives a functional calculus. For bounded operators on Banach spaces the spectrum is non-empty and compact, and Gelfand's formula gives the spectral radius. It is the mathematical language of quantum mechanics.",
      short: "Spectral theory of linear operators describes an operator through its spectrum, diagonalizing compact and self-adjoint ones on Hilbert spaces.",
      central: ["spectral-theorem-compact-operators", "spectral-theorem-self-adjoint", "spectral-theorem-unbounded"],
      members: {"concepts":["spectrum", "spectral-measure", "mp:essential-spectrum"],"theorems":["spectral-theorem-compact-operators", "spectral-theorem-self-adjoint", "spectral-theorem-unbounded", "spectrum-nonempty-compact", "spectral-radius-formula", "stone-theorem", "weyl-essential-spectrum", "de:dirichlet-eigenfunctions-basis", "de:discrete-spectrum-laplace-beltrami", "de:courant-fischer-minimax", "mp:hvz-theorem", "apt:volterra-operator-quasinilpotent"],"methods":["functional-calculus-method"]} },
    { id: "fredholm-theory", name: "Fredholm theory", kind: "theory", importance: 3, complexity: 3, subarea: "operators", field: [47, 45], msc: ["47A", "45B"], msc5: "47A53", year: 1903, yearNote: "Hilbert, F. Riesz, Schauder and Atkinson developed the theory.", period: "1903–1951", people: ["erik-ivar-fredholm"],
      text: "Solvability theory for equations (I − K)x = y with a compact operator K and, more generally, for Fredholm operators, which have finite-dimensional kernel and cokernel. The Fredholm alternative says that I − K is surjective exactly when it is injective. The index dim ker − dim coker is locally constant and does not change under compact perturbations. The theory began with Fredholm's integral equations of the second kind.",
      short: "Fredholm theory studies solvability of equations with Fredholm operators, such as I − K with K compact, through kernel, cokernel and index.",
      central: ["fredholm-alternative", "riesz-schauder-theorem", "atkinson-theorem"],
      members: {
        concepts: ["fredholm-operator", "apt:fredholm-equation-second-kind", "apt:resolvent-kernel", "apt:fredholm-determinant", "apt:degenerate-kernel"],
        theorems: ["fredholm-alternative", "riesz-schauder-theorem", "atkinson-theorem", "analytic-fredholm-theorem", "weyl-essential-spectrum", "apt:fredholm-alternative-integral", "apt:fredholm-determinant-formula", "apt:degenerate-kernel-reduction", "de:elliptic-operators-fredholm"],
        methods: [],
      } },
    { id: "gelfand-theory", name: "Gelfand theory", kind: "theory", importance: 3, complexity: 3, subarea: "algebras", field: [46], msc: ["46J", "46H"], msc5: "46J05", year: 1941, people: ["israel-gelfand"],
      text: "Represents a commutative Banach algebra by continuous functions on its maximal ideal space through the Gelfand transform. Every character is continuous, and the spectrum of an element is the range of its transform. A commutative C*-algebra is isometrically isomorphic to the algebra of continuous functions vanishing at infinity on its spectrum (Gelfand–Naimark); Wiener's lemma on absolutely convergent Fourier series is a classical application.",
      short: "Gelfand theory represents a commutative Banach algebra by continuous functions on its maximal ideal space via the Gelfand transform.",
      central: ["gelfand-representation-theorem", "gelfand-mazur-theorem", "gelfand-naimark"],
      members: {
        concepts: ["gelfand-transform", "banach-algebra"],
        theorems: ["gelfand-representation-theorem", "gelfand-mazur-theorem", "gelfand-naimark", "apt:wiener-inversion-lemma"],
        methods: [],
      } },
    { id: "distribution-theory", name: "Theory of distributions", kind: "theory", aliases: ["Theory of generalized functions"], importance: 4, complexity: 3, subarea: "function-spaces", field: [46], msc: ["46F"], msc5: "46F05", year: 1945, tags: { "fields-medal": [1950] }, period: "1945–1950", people: ["laurent-schwartz"],
      text: "Extends functions to continuous linear functionals on spaces of test functions. Every distribution can be differentiated arbitrarily often, and the Dirac delta and the fundamental solutions of linear partial differential equations become objects of the theory. The Fourier transform acts on tempered distributions, and Schwartz's kernel theorem identifies continuous linear maps from test functions to distributions with distributions in two variables.",
      short: "The theory of distributions extends functions to continuous linear functionals on test functions, all of which can be differentiated freely.",
      central: ["schwartz-kernel-theorem"],
      members: {
        concepts: ["distribution", "test-function", "schwartz-space", "de:fundamental-solution", "de:distributional-solution"],
        theorems: ["schwartz-kernel-theorem", "de:malgrange-ehrenpreis"],
        methods: [],
      } },
    { id: "sobolev-spaces", name: "Theory of Sobolev spaces", kind: "theory", importance: 3, complexity: 3, subarea: "function-spaces", field: [46], msc: ["46E"], msc5: "46E35", year: 1938, yearNote: "Rellich, Kondrachov, Morrey, Gagliardo, Nirenberg, Meyers and Serrin developed the theory.", period: "1938–1964", people: ["sergei-sobolev"],
      text: "Studies the spaces W<sup>k,p</sup> of functions whose weak derivatives up to order k lie in L<sup>p</sup>. Smooth functions are dense (Meyers–Serrin); the embedding theorems of Sobolev and Morrey trade derivatives for integrability or Hölder continuity, and on bounded domains these embeddings are compact (Rellich–Kondrachov). These results make the direct method of the calculus of variations and the theory of weak solutions of elliptic equations work.",
      short: "The theory of Sobolev spaces studies the spaces of functions whose weak derivatives up to order k lie in L^p.",
      uses: ["distribution-theory", "ana:lebesgue-integration"],
      central: ["sobolev-embedding-theorem", "gagliardo-nirenberg-sobolev", "rellich-kondrachov"],
      members: {
        concepts: ["sobolev-space", "sobolev-space-zero", "weak-derivative"],
        theorems: ["sobolev-embedding-theorem", "gagliardo-nirenberg-sobolev", "rellich-kondrachov", "meyers-serrin", "poincare-inequality", "morrey-inequality", "trudinger-theorem"],
        methods: [],
      } },
    { id: "operator-semigroups", name: "Theory of operator semigroups", kind: "theory", aliases: ["Hille–Yosida theory"], importance: 3, complexity: 4, subarea: "operators", field: [47], msc: ["47D"], msc5: "47D06", year: 1932, yearNote: "Hille, Yosida, Phillips and Lumer developed the theory.", period: "1932–1961", people: ["marshall-h-stone"],
      text: "Solves linear evolution equations u′ = Au by strongly continuous one-parameter semigroups T(t) = e<sup>tA</sup> of bounded operators. The Hille–Yosida theorem characterizes their generators by estimates of the resolvent, and the Lumer–Phillips theorem characterizes the generators of contraction semigroups by dissipativity. Stone's theorem identifies the generators of strongly continuous unitary groups with i times self-adjoint operators.",
      short: "The theory of operator semigroups solves linear evolution equations u′ = Au by strongly continuous semigroups of bounded operators.",
      central: ["hille-yosida-theorem", "lumer-phillips-theorem"],
      members: {
        concepts: ["c0-semigroup"],
        theorems: ["hille-yosida-theorem", "lumer-phillips-theorem"],
        methods: [],
      } },
    { id: "interpolation-theory", name: "Interpolation of operators", kind: "theory", aliases: ["Interpolation theory"], importance: 3, complexity: 3, subarea: "banach", field: [46], msc: ["46B"], msc5: "46B70", year: 1927, yearNote: "Thorin, Marcinkiewicz, Calderón, Lions and Peetre developed the theory.", period: "1927–1964", people: ["marcel-riesz"],
      text: "Deduces bounds for a linear operator on intermediate spaces from bounds on two end spaces. The Riesz–Thorin theorem does this for L<sup>p</sup> spaces with complex analysis, the Marcinkiewicz theorem starts from weak-type bounds and uses real methods. Calderón's complex method and the real method of Lions and Peetre construct interpolation spaces for every compatible pair of Banach spaces.",
      short: "Interpolation of operators deduces bounds for a linear operator on intermediate spaces from bounds on two end spaces.",
      central: ["riesz-thorin-theorem", "marcinkiewicz-interpolation-theorem"],
      members: {
        concepts: [],
        theorems: ["riesz-thorin-theorem", "marcinkiewicz-interpolation-theorem", "ana:hausdorff-young-inequality"],
        methods: ["complex-interpolation"],
      } },
    { id: "tomita-takesaki-theory", name: "Tomita–Takesaki theory", kind: "theory", aliases: ["Modular theory"], importance: 3, complexity: 5, subarea: "algebras", field: [46], msc: ["46L"], msc5: "46L10", year: 1967, period: "1967–1970", people: ["minoru-tomita", "masamichi-takesaki"],
      text: "Assigns to a von Neumann algebra M with a cyclic and separating vector a positive modular operator Δ and an antiunitary modular conjugation J. The main theorem says that Δ<sup>it</sup> M Δ<sup>−it</sup> = M and J M J = M′, so every faithful normal state defines a one-parameter group of automorphisms of M, the modular flow, with respect to which the state satisfies the KMS condition. Connes used it to classify factors of type III.",
      short: "Tomita–Takesaki theory assigns to a von Neumann algebra with a cyclic separating vector a modular operator and conjugation, giving the modular flow.",
      central: ["tomita-takesaki-theorem"],
      members: {
        concepts: [],
        theorems: ["tomita-takesaki-theorem"],
        methods: [],
      } },
    { id: "choquet-theory", name: "Choquet theory", kind: "theory", importance: 2, complexity: 3, subarea: "banach", field: [46], msc: ["46A"], msc5: "46A55", year: 1956, yearNote: "Bishop and de Leeuw (1959) extended the theory.", period: "1956–1959", people: ["gustave-choquet"],
      text: "Represents every point of a compact convex set in a locally convex space as the barycentre of a probability measure concentrated on the extreme points. The Krein–Milman theorem is the weaker statement that the set is the closed convex hull of its extreme points. Choquet's theorem for metrizable sets and the Choquet–Bishop–de Leeuw theorem in general give the integral representation, which is unique exactly for simplices.",
      short: "Choquet theory represents each point of a compact convex set as the barycentre of a probability measure concentrated on extreme points.",
      central: ["choquet-bishop-de-leeuw-theorem"],
      members: {
        concepts: [],
        theorems: ["choquet-bishop-de-leeuw-theorem"],
        methods: [],
      } },
    { id: "local-banach-space-theory", name: "Local theory of Banach spaces", kind: "theory", importance: 2, complexity: 4, subarea: "banach", field: [46, 52], msc: ["46B", "52A"], msc5: "46B07", year: 1961, yearNote: "Milman developed the theory from 1971 on.", period: "1961–", people: ["aryeh-dvoretzky"],
      text: "Studies Banach spaces through the behaviour of their finite-dimensional subspaces and quotients, with bounds that depend on the dimension. Dvoretzky's theorem finds almost Euclidean subspaces of dimension of order log n in every n-dimensional normed space, and Milman's quotient-of-subspace theorem finds almost Euclidean quotients of subspaces of proportional dimension. Concentration of measure on high-dimensional spheres is the main tool.",
      short: "The local theory of Banach spaces studies Banach spaces through their finite-dimensional subspaces and quotients, with dimension-dependent bounds.",
      central: ["dvoretzky-theorem", "quotient-of-subspace-theorem"],
      members: {
        concepts: [],
        theorems: ["dvoretzky-theorem", "quotient-of-subspace-theorem"],
        methods: [],
      } },
    { id: "leray-schauder-degree", name: "Leray–Schauder degree theory", kind: "theory", importance: 3, complexity: 4, subarea: "operators", field: [47], msc: ["47H"], msc5: "47H11", year: 1934, people: ["jean-leray", "juliusz-schauder"], tags: { "wolf-prize": [1979] },
      text: "Extends the Brouwer degree to maps I − K on a Banach space with K compact. The degree is invariant under compact homotopies that keep the zeros away from the boundary, so a non-zero degree proves the existence of solutions. The Leray–Schauder continuation principle, which derives existence from a priori bounds, is its main application to nonlinear elliptic equations.",
      short: "Leray–Schauder degree theory extends the Brouwer degree to maps I − K on a Banach space with K compact, proving existence of solutions.",
      central: ["leray-schauder-degree-existence"],
      members: {
        concepts: [],
        theorems: ["leray-schauder-degree-existence"],
        methods: [],
      } },
    { id: "free-probability", name: "Free probability", kind: "theory", year: "1983/1985", yearNote: "Voiculescu (1983–85).", importance: 3, complexity: 4, subarea: "algebras", field: [46, 60], msc: ["46L", "60B"], msc5: "46L54", people: ["dan-virgil-voiculescu"],
      text: "A non-commutative probability theory in which the independence of classical probability is replaced by free independence, modelled on free products of groups and of operator algebras. Free cumulants linearize free convolution, and the free central limit theorem has the semicircle law as its limit. Independent large random matrices are asymptotically free, which explains Wigner's semicircle law.",
      short: "Free probability is a non-commutative probability theory in which classical independence is replaced by free independence.",
      central: ["free-central-limit-theorem", "asymptotic-freeness-random-matrices"],
      members: {
        concepts: ["free-independence"],
        theorems: ["free-central-limit-theorem", "asymptotic-freeness-random-matrices"],
        methods: [],
      } },
  ],
};
