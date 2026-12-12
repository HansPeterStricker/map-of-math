// Theories and programs with their home in analysis/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js analysis.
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
window.ANA_THEORIES = {
  title: "Theories and programs of real and complex analysis",
  theories: [
    { id: "lebesgue-integration", name: "Lebesgue integration theory", kind: "theory", importance: 5, complexity: 3, subarea: "measure", field: [28], msc: ["28A"], msc5: "28A25", year: 1902, yearRef: { url: "https://en.wikipedia.org/wiki/Henri_Lebesgue", quote: "His theory was published originally in his dissertation Intégrale, longueur, aire (\"Integral, length, area\") at the University of Nancy during 1902.", accessed: "2026-11-17" }, people: ["henri-lebesgue"],
      text: "Integration with respect to Lebesgue measure and, more generally, abstract measures: measurable functions are integrated through simple functions, and the integral commutes with limits under monotone or dominated convergence. The Fubini–Tonelli theorem reduces multiple integrals to iterated ones. The theory underlies the L<sup>p</sup> spaces, Fourier analysis and probability theory.",
      short: "Lebesgue integration theory integrates measurable functions with respect to measures, with integrals commuting with monotone or dominated limits.",
      central: ["monotone-convergence-theorem", "dominated-convergence", "fubini-tonelli"],
      members: {"concepts":["sigma-algebra", "measure", "outer-measure", "borel-sigma-algebra", "lebesgue-measure", "measurable-function", "simple-function", "lebesgue-integral", "null-set", "product-measure", "absolutely-continuous-measure", "signed-measure", "radon-measure", "fa:lp-space"],"theorems":["monotone-convergence-theorem", "dominated-convergence", "fubini-tonelli", "caratheodory-extension", "lebesgue-measure-existence", "vitali-nonmeasurable", "fatou-lemma", "reverse-fatou-lemma", "radon-nikodym", "lebesgue-differentiation", "pi-lambda-theorem", "egorov-theorem", "lusin-theorem", "monotone-class-theorem", "hahn-decomposition-theorem", "lebesgue-decomposition-theorem", "lebesgue-density-theorem", "vitali-covering-theorem", "lebesgue-monotone-differentiation", "lebesgue-integrability-criterion", "riesz-markov-kakutani", "fa:riesz-fischer-theorem", "fa:continuous-dense-in-lp", "change-of-variables", "holder-inequality", "steinhaus-theorem", "vitali-hahn-saks-theorem"],"methods":["standard-machine", "monotone-class-argument"]} },
    { id: "wavelet-theory", name: "Wavelet theory", kind: "theory", importance: 3, complexity: 3, subarea: "harmonic", field: [42], msc: ["42C"], msc5: "42C40", year: 1985, tags: { "abel-prize": [2017], "wolf-prize": [2023] }, period: "1984–", yearNote: "Morlet and Grossmann (1984) introduced continuous wavelets; Meyer's smooth orthonormal wavelet basis (1985), the multiresolution analysis of Mallat and Meyer (1986–1989) and Daubechies's compactly supported wavelets (1988) made it a theory.", people: ["yves-meyer"],
      text: "Decomposes functions into pieces that are localized in both space and frequency, by dilating and translating a single wavelet. Its central statement constructs orthonormal wavelet bases from a multiresolution analysis; the theory characterizes function spaces by the size of wavelet coefficients and underlies algorithms of signal and image compression.",
      short: "Wavelet theory decomposes functions into pieces localized in space and frequency, obtained by dilating and translating a single wavelet.",
      central: ["mra-wavelet-basis"],
      members: {
        concepts: ["wavelet", "multiresolution-analysis"],
        theorems: ["mra-wavelet-basis"],
        methods: [],
      } },
    { id: "calderon-zygmund-theory", name: "Calderón–Zygmund theory", kind: "theory", aliases: ["Theory of singular integral operators"], importance: 3, complexity: 4, subarea: "harmonic", field: [42], msc: ["42B"], msc5: "42B20", year: 1952, people: ["alberto-calderon", "antoni-zygmund"], tags: { "wolf-prize": [1989] },
      text: "Theory of singular integral operators such as the Hilbert and Riesz transforms. The Calderón–Zygmund decomposition splits a function into a good and a bad part; this gives weak type (1, 1) bounds and, by interpolation, L<sup>p</sup> bounds for 1 < p < ∞. It is the basic tool for L<sup>p</sup> estimates of solutions of elliptic equations.",
      short: "Calderón–Zygmund theory studies singular integral operators, giving weak type (1, 1) and L^p bounds via the Calderón–Zygmund decomposition.",
      uses: ["lebesgue-integration", "fa:interpolation-theory"],
      central: ["calderon-zygmund-theorem"],
      members: {"concepts":["maximal-function", "bmo", "calderon-zygmund-operator"],"theorems":["calderon-zygmund-theorem", "hardy-littlewood-maximal-inequality", "john-nirenberg-inequality", "coifman-mcintosh-meyer"],"methods":[]} },
    { id: "littlewood-paley-theory", name: "Littlewood–Paley theory", kind: "theory", importance: 2, complexity: 4, subarea: "harmonic", field: [42], msc: ["42B"], msc5: "42B25", year: 1931, period: "1931–1937", people: ["john-edensor-littlewood", "raymond-paley"],
      text: "Decomposes a function into pieces whose Fourier transforms are supported in dyadic annuli. The square function built from these pieces has an L<sup>p</sup> norm comparable to that of the function for 1 < p < ∞, which replaces the orthogonality that is available only in L<sup>2</sup>. It is used for Fourier multiplier theorems and for the description of function spaces.",
      short: "Littlewood–Paley theory decomposes a function into dyadic frequency pieces whose square function has an equivalent L^p norm for 1 < p < ∞.",
      uses: ["calderon-zygmund-theory"],
      central: ["littlewood-paley-inequality"],
      members: {
        concepts: ["littlewood-paley-square-function"],
        theorems: ["littlewood-paley-inequality"],
        methods: [],
      } },
    { id: "nevanlinna-theory", name: "Nevanlinna theory", kind: "theory", aliases: ["Value distribution theory"], importance: 3, complexity: 4, subarea: "complex", field: [30], msc: ["30D"], msc5: "30D35", year: 1925, people: ["rolf-nevanlinna"],
      text: "Measures how often a meromorphic function in the plane takes each value, using the characteristic function T(r, f), the counting function and the proximity function. The first main theorem says that for every value the sum of the counting and the proximity function equals T(r, f) up to a bounded term. The second main theorem gives the defect relation: the deficiencies of all values add up to at most 2, which contains Picard's theorem for meromorphic functions.",
      short: "Nevanlinna theory measures how often a meromorphic function in the plane takes each value, via its characteristic, counting and proximity functions.",
      central: ["nevanlinna-first-main-theorem", "nevanlinna-second-main-theorem"],
      members: {
        concepts: ["nevanlinna-characteristic"],
        theorems: ["nevanlinna-first-main-theorem", "nevanlinna-second-main-theorem"],
        methods: [],
      } },
    { id: "loewner-theory", name: "Loewner theory", kind: "theory", importance: 2, complexity: 4, subarea: "complex", field: [30], msc: ["30C"], msc5: "30C55", year: 1923, yearNote: "Kufarev and Pommerenke developed the theory further.", people: ["charles-loewner"],
      text: "Describes an increasing family of simply connected domains, a Loewner chain, by the Loewner differential equation for the normalized conformal maps onto them, driven by a function on the boundary circle. Loewner introduced it in 1923 to prove the case |a<sub>3</sub>| ≤ 3 of the Bieberbach conjecture. De Branges' proof of the full conjecture and the Schramm–Loewner evolution of probability theory rest on it.",
      short: "Loewner theory describes an increasing family of simply connected domains by the Loewner differential equation for their conformal maps.",
      central: ["loewner-differential-equation"],
      members: {
        concepts: ["loewner-chain"],
        theorems: ["loewner-differential-equation", "de-branges-theorem"],
        methods: [],
      } },
    { id: "teichmuller-theory", name: "Teichmüller theory", kind: "theory", importance: 3, complexity: 5, subarea: "complex", field: [30, 32], msc: ["30F", "32G"], msc5: "30F60", year: 1939, yearNote: "Ahlfors and Bers developed the theory further.", period: "1939–1960", people: ["oswald-teichmuller"],
      text: "Studies the Teichmüller space of marked complex structures on a surface of finite type and the action of the mapping class group on it. Teichmüller's theorem gives a unique extremal quasiconformal map between two marked Riemann surfaces in a given homotopy class. The measurable Riemann mapping theorem of Ahlfors and Bers makes Teichmüller space a complex manifold.",
      short: "Teichmüller theory studies the space of marked complex structures on a surface of finite type and the mapping class group action on it.",
      central: ["measurable-riemann-mapping-theorem", "teichmuller-existence-uniqueness"],
      members: {
        concepts: ["quasiconformal-map", "teichmuller-space"],
        theorems: ["measurable-riemann-mapping-theorem", "teichmuller-existence-uniqueness"],
        methods: [],
      } },
    { id: "tauberian-theory", name: "Tauberian theory", kind: "theory", importance: 3, complexity: 3, subarea: "series", field: [40], msc: ["40E"], msc5: "40E05", year: 1897, yearNote: "Hardy, Littlewood, Karamata and Wiener developed the theory.", period: "1897–1932", people: ["alfred-tauber"],
      text: "Tauberian theorems recover the convergence or the asymptotic behaviour of a series or a function from that of a mean or a transform, under an additional condition on the terms (a Tauberian condition). Abelian theorems give the converse direction without such a condition. The main results are Wiener's general Tauberian theorem and the Hardy–Littlewood–Karamata theorem; the Wiener–Ikehara theorem yields the prime number theorem.",
      short: "Tauberian theory recovers the convergence or asymptotics of a series or function from a mean or transform under an extra condition on terms.",
      central: ["apt:wiener-tauberian-theorem", "apt:karamata-tauberian-theorem"],
      members: {
        concepts: [],
        theorems: ["apt:wiener-tauberian-theorem", "apt:karamata-tauberian-theorem", "ar:wiener-ikehara", "ar:newman-tauberian"],
        methods: [],
      } },
    { id: "hardy-space-theory", name: "Theory of Hardy spaces", kind: "theory", year: "1906/1915", tags: { "wolf-prize": [1999] }, yearNote: "Fatou (1906); Hardy (1915); F. and M. Riesz (1916), F. Riesz (1923). F. Riesz and M. Riesz, Beurling and Carleson developed the theory.", importance: 3, complexity: 4, subarea: "complex", field: [30, 42], msc: ["30H", "42B"], msc5: "30H10", people: ["pierre-fatou", "g-h-hardy"],
      text: "Studies holomorphic functions on the disc or the half-plane whose integral means on circles are bounded (the spaces H<sup>p</sup>), and their real-variable counterparts. Central results are the existence of boundary values almost everywhere (Fatou), the absolute continuity of analytic measures (F. and M. Riesz), the inner–outer factorization and Beurling's description of the invariant subspaces of the shift. Carleson's corona theorem is a later highlight.",
      short: "The theory of Hardy spaces studies holomorphic functions on the disc or half-plane with bounded integral means on circles, and real analogues.",
      central: ["fatou-boundary-theorem", "f-and-m-riesz-theorem", "fa:beurling-lax-theorem"],
      members: {
        concepts: ["hardy-space", "carleson-measure"],
        theorems: ["fatou-boundary-theorem", "f-and-m-riesz-theorem", "fa:beurling-lax-theorem", "corona-theorem", "carleson-jacobs-theorem", "fefferman-h1-bmo-duality"],
        methods: [],
      } },
    { id: "elliptic-functions", name: "Theory of elliptic functions", kind: "theory", importance: 3, complexity: 3, subarea: "special", field: [33, 30], msc: ["33E", "30D"], msc5: "33E05", year: 1827, yearNote: "Weierstrass gave the theory its later form.", period: "1827–1862", people: ["niels-henrik-abel", "carl-gustav-jacob-jacobi"],
      text: "Studies doubly periodic meromorphic functions on the complex plane, introduced by Abel and Jacobi as inverse functions of elliptic integrals. Liouville's theorems show that a non-constant elliptic function has poles and takes every value equally often in a period parallelogram, with at least two poles counted with multiplicity. The elliptic functions for a lattice form the field generated by the Weierstrass function ℘ and its derivative, which satisfy (℘′)<sup>2</sup> = 4℘<sup>3</sup> − g<sub>2</sub>℘ − g<sub>3</sub>.",
      short: "The theory of elliptic functions studies doubly periodic meromorphic functions on the complex plane.",
      central: ["liouville-elliptic-function-theorems", "elliptic-function-field"],
      members: {
        concepts: ["elliptic-function", "weierstrass-p-function"],
        theorems: ["liouville-elliptic-function-theorems", "elliptic-function-field"],
        methods: [],
      } },
    { id: "nonstandard-analysis", name: "Nonstandard analysis", kind: "theory", importance: 3, complexity: 3, subarea: "real", field: [26, 3], msc: ["26E", "03H"], msc5: "26E35", year: 1961, period: "1961–1966", people: ["abraham-robinson"],
      text: "Robinson's rigorous theory of infinitesimals. The real numbers are embedded in a proper elementary extension *ℝ with infinitesimal and infinite elements, and by the transfer principle a first-order statement holds in ℝ exactly when its starred version holds in *ℝ. Limits, continuity and derivatives are then characterized with infinitesimals as in the calculus of Leibniz, and the standard part map leads back from finite hyperreals to reals.",
      short: "Nonstandard analysis is a rigorous theory of infinitesimals in an elementary extension of the reals, linked to them by the transfer principle.",
      uses: ["lo:first-order-logic"],
      central: ["mt:transfer-principle"],
      members: {"concepts":["mt:hyperreal-numbers"],"theorems":["mt:transfer-principle", "mt:hyperreals-exist", "nonstandard-continuity", "increment-theorem"],"methods":["mt:nonstandard-analysis-method"]} },
  ],
};
