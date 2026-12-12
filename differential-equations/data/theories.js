// Theories and programs with their home in differential-equations/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js differential-equations.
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
window.DE_THEORIES = {
  title: "Theories and programs of differential equations",
  theories: [
    { id: "sturm-liouville-theory", name: "Sturm–Liouville theory", kind: "theory", importance: 3, complexity: 3, subarea: "34B", field: [34], msc: ["34B", "34L"], msc5: "34B24", year: 1836, period: "1836–1837", people: ["jacques-charles-francois-sturm", "joseph-liouville"],
      text: "Studies second-order equations −(p y′)′ + q y = λ w y on an interval with separated boundary conditions. The eigenvalues form an increasing sequence tending to infinity, the n-th eigenfunction has exactly n − 1 zeros in the interior, and the eigenfunctions form an orthogonal basis of the weighted L<sup>2</sup> space. Sturm's comparison and separation theorems control the zeros of solutions.",
      short: "Sturm–Liouville theory studies second-order eigenvalue problems on an interval, whose eigenfunctions form an orthogonal basis with controlled zeros.",
      uses: ["fa:spectral-theory"],
      central: ["sturm-liouville-theorem", "sturm-comparison", "sturm-separation"],
      members: {
        concepts: ["sturm-liouville-problem", "sturm-liouville-eigenvalue"],
        theorems: ["sturm-liouville-theorem", "sturm-comparison", "sturm-separation", "kneser-oscillation-theorem"],
        methods: [],
      } },
    { id: "floquet-theory", name: "Floquet theory", kind: "theory", importance: 2, complexity: 3, subarea: "34C", field: [34], msc: ["34C"], msc5: "34C25", year: 1883, people: ["gaston-floquet"],
      text: "Treats linear systems x′ = A(t)x with T-periodic coefficients. Floquet's theorem writes every fundamental matrix as P(t)e<sup>tB</sup> with P periodic of period T, so the stability of the system is decided by the eigenvalues of the monodromy matrix, the Floquet multipliers. Bloch's theorem on Schrödinger operators with periodic potential is its analogue in solid-state physics.",
      short: "Floquet theory studies linear systems with periodic coefficients, whose stability is decided by the eigenvalues of the monodromy matrix.",
      central: ["floquet-theorem"],
      members: {
        concepts: [],
        theorems: ["floquet-theorem"],
        methods: [],
      } },
    { id: "schauder-theory", name: "Schauder theory", kind: "theory", importance: 3, complexity: 4, subarea: "35B", field: [35], msc: ["35B", "35J"], msc5: "35B45", year: 1934, people: ["juliusz-schauder"],
      text: "Theory of linear elliptic equations with Hölder continuous coefficients in Hölder spaces. The Schauder estimates bound the C<sup>2,α</sup> norm of a solution by the C<sup>α</sup> norm of the right-hand side and the supremum of the solution. Together with the method of continuity they give classical solutions of the Dirichlet problem.",
      short: "Schauder theory treats linear elliptic equations with Hölder continuous coefficients in Hölder spaces, centred on the Schauder estimates.",
      central: ["schauder-estimates"],
      members: {
        concepts: [],
        theorems: ["schauder-estimates", "newtonian-potential-holder"],
        methods: ["freezing-coefficients"],
      } },
    { id: "de-giorgi-nash-moser-theory", name: "De Giorgi–Nash–Moser theory", kind: "theory", importance: 3, complexity: 4, subarea: "35B", field: [35], msc: ["35B", "35J"], msc5: "35B65", year: 1957, tags: { "abel-prize": [2015] }, yearNote: "Nash (1958) and Moser (1960) completed the theory.", period: "1957–1961", people: ["ennio-de-giorgi"],
      text: "Regularity theory for weak solutions of elliptic and parabolic equations in divergence form with merely bounded measurable coefficients. Weak solutions are Hölder continuous (De Giorgi, Nash), and Moser's iteration gives a Harnack inequality for them. The result solved Hilbert's nineteenth problem on the regularity of minimizers of regular variational integrals.",
      short: "De Giorgi–Nash–Moser theory shows that weak solutions of divergence-form equations with bounded measurable coefficients are Hölder continuous.",
      uses: ["fa:sobolev-spaces"],
      central: ["de-giorgi-nash-moser"],
      members: {
        concepts: [],
        theorems: ["de-giorgi-nash-moser", "cv:de-giorgi-nash"],
        methods: [],
      } },
    { id: "index-theory", name: "Index theory of elliptic operators", kind: "theory", aliases: ["Atiyah–Singer index theory"], importance: 4, complexity: 5, subarea: "58J", field: [58], msc: ["58J"], msc5: "58J20", year: 1963, tags: { "abel-prize": [2004], "shaw-prize": [2021] }, yearNote: "Bott and Patodi contributed later proofs and extensions.", period: "1963–1975", people: ["michael-atiyah", "isadore-singer"],
      text: "Computes the Fredholm index of an elliptic operator on a closed manifold, an analytic invariant, by a topological formula in characteristic classes. The Atiyah–Singer index theorem contains the Gauss–Bonnet, Hirzebruch signature and Hirzebruch–Riemann–Roch theorems. Heat kernel methods (McKean–Singer) give local proofs, and Atiyah, Patodi and Singer extended the theorem to manifolds with boundary with a correction term, the eta invariant.",
      short: "Index theory computes the Fredholm index of an elliptic operator on a closed manifold by a topological formula in characteristic classes.",
      uses: ["fa:fredholm-theory", "pseudodifferential-operators", "kt:topological-k-theory"],
      central: ["atiyah-singer-index-theorem", "atiyah-patodi-singer"],
      members: {
        concepts: ["analytic-index", "topological-index", "eta-invariant"],
        theorems: ["atiyah-singer-index-theorem", "atiyah-patodi-singer", "elliptic-operators-fredholm", "index-homotopy-invariance", "mckean-singer-formula", "lichnerowicz-a-hat-vanishing", "atiyah-bott-fixed-point"],
        methods: [],
      } },
    { id: "lax-phillips-scattering-theory", name: "Lax–Phillips scattering theory", kind: "theory", importance: 3, complexity: 4, subarea: "35P", field: [35, 47], msc: ["35P", "47A"], msc5: "35P25", year: 1964, tags: { "abel-prize": [2005], "wolf-prize": [1987] }, period: "1964–1989", yearNote: "Lax and Phillips, Bull. Amer. Math. Soc. 70 (1964) and the book Scattering Theory (1967); Scattering Theory for Automorphic Functions (1976).", people: ["peter-lax", "ralph-s-phillips"],
      text: "A framework for scattering of waves built on a unitary group U(t) with orthogonal outgoing and incoming subspaces. Translation representations turn the scattering operator into multiplication by the scattering matrix S(z), and the compressed semigroup Z(t) links the poles of S, the scattering resonances, to the spectrum of its generator. Lax and Phillips applied it to the wave equation outside obstacles, where the decay of local energy is tied to the poles, and to automorphic functions on hyperbolic surfaces, where the scattering matrix is built from Eisenstein series.",
      short: "Lax–Phillips scattering theory treats wave scattering by a unitary group with incoming and outgoing subspaces; resonances are spectrum of a semigroup.",
      central: ["lax-phillips-scattering-matrix"],
      members: {
        concepts: [],
        theorems: ["lax-phillips-scattering-matrix"],
        methods: [],
      } },
    { id: "fourier-integral-operator-theory", name: "Theory of Fourier integral operators", aliases: ["Microlocal analysis of Fourier integral operators"], kind: "theory", importance: 3, complexity: 5, subarea: "35S", field: [35, 58], msc: ["35S", "58J"], msc5: "35S30", year: 1971, tags: { "abel-prize": [2005], "wolf-prize": [1988] }, period: "1971–1985", yearNote: "Hörmander, Acta Mathematica 127 (1971); Duistermaat and Hörmander, Acta Mathematica 128 (1972); Hörmander, The Analysis of Linear Partial Differential Operators IV (1985).", people: ["lars-hormander"],
      text: "Studies operators whose kernels are oscillatory integrals associated with homogeneous canonical relations. Compositions of Fourier integral operators are again such operators when the canonical relations compose cleanly, with the principal symbols as half-densities on them; conjugating a pseudodifferential operator by an elliptic Fourier integral operator transforms its symbol by the canonical transformation (Egorov). The theory gives parametrices for strictly hyperbolic equations, the propagation of singularities along bicharacteristics and asymptotics of eigenvalues.",
      short: "The theory of Fourier integral operators studies operators with oscillatory integral kernels attached to canonical relations.",
      uses: ["pseudodifferential-operators"],
      central: [],
      missingCentral: ["Composition theorem for Fourier integral operators", "Egorov's theorem", "Propagation of singularities theorem (Duistermaat–Hörmander)"],
      members: {
        concepts: ["fourier-integral-operator"],
        theorems: [],
        methods: [],
      } },
    { id: "pseudodifferential-operators", name: "Theory of pseudodifferential operators", kind: "theory", importance: 3, complexity: 5, subarea: "35S", field: [35], msc: ["35S"], msc5: "35S05", year: 1965, people: ["joseph-j-kohn", "louis-nirenberg", "lars-hormander"], tags: { "abel-prize": [2015], "wolf-prize": [1988] },
      text: "An algebra of operators that contains the differential operators and the parametrices of elliptic operators. Operators are given by symbols; composition and adjoints correspond to asymptotic expansions of the symbols, and operators of order 0 are bounded on L<sup>2</sup>. The theory gives elliptic regularity on manifolds and the Fredholm property of elliptic operators, and its refinement, microlocal analysis, describes the propagation of singularities.",
      short: "Pseudodifferential operator theory studies an algebra of operators given by symbols, containing differential operators and elliptic parametrices.",
      uses: ["fa:distribution-theory"],
      central: ["pseudodifferential-symbol-calculus", "elliptic-parametrix"],
      members: {
        concepts: ["pseudodifferential-operator"],
        theorems: ["pseudodifferential-symbol-calculus", "elliptic-parametrix"],
        methods: [],
      } },
    { id: "viscosity-solutions", name: "Theory of viscosity solutions", kind: "theory", importance: 3, complexity: 3, subarea: "35D", field: [35, 49], msc: ["35D", "49L"], msc5: "35D40", year: 1983, yearNote: "Lawrence C. Evans contributed to the early theory.", people: ["michael-g-crandall", "pierre-louis-lions"],
      text: "A notion of weak solution for fully nonlinear first- and second-order equations, defined by comparison with smooth test functions that touch the solution from above or below. Comparison principles give uniqueness, and viscosity solutions are stable under uniform limits. The value function of an optimal control problem is the unique viscosity solution of its Hamilton–Jacobi–Bellman equation.",
      short: "The theory of viscosity solutions defines weak solutions of fully nonlinear equations by comparison with smooth test functions touching them.",
      central: ["crandall-lions-uniqueness"],
      members: {
        concepts: ["viscosity-solution"],
        theorems: ["crandall-lions-uniqueness", "cv:value-function-viscosity", "cv:value-function-unique-viscosity"],
        methods: [],
      } },
    { id: "soliton-theory", name: "Soliton theory", kind: "theory", importance: 3, complexity: 4, subarea: "35Q", field: [35, 37], msc: ["35Q", "37K"], msc5: "35Q51", year: 1965, yearNote: "Gardner, Greene, Kruskal and Miura (1967), Lax (1968) and Zakharov and Shabat (1972) developed the theory.", period: "1965–1972", people: ["norman-zabusky", "martin-david-kruskal"],
      text: "Studies nonlinear wave equations such as the Korteweg–de Vries equation, whose solitary waves collide without changing their shape. The equation is the compatibility condition of a Lax pair, so the spectrum of the associated Schrödinger operator is conserved, and the inverse scattering transform turns the evolution into a linear evolution of the scattering data. Such equations are integrable Hamiltonian systems with infinitely many conserved quantities.",
      short: "Soliton theory studies integrable nonlinear wave equations such as KdV, solved by the inverse scattering transform of an associated Lax pair.",
      central: ["kdv-inverse-scattering"],
      members: {
        concepts: ["soliton", "korteweg-de-vries-equation", "lax-pair"],
        theorems: ["kdv-inverse-scattering", "kdv-soliton"],
        methods: [],
      } },
  ],
};
