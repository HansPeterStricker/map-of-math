// Relations with their home in real and complex analysis: analogies and the kinds of shared_scripts/relation-kinds.js (todo B178, B377;
// model in graphs/CLAUDE.md, section 2.8; checked by tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.ANA_RELATIONS = {
  title: "Relations with their home in real and complex analysis",
  relations: [
    // B377.6 (2026-11-16): 1 relation transferred
    { kind: "refutation", from: "ana:erdos-990-root-arguments-counterexample", to: "ana:erdos-990-root-arguments-sparse-polynomials",
      text: "Polynomials with n non-zero coefficients, M < 3 and a positive root of multiplicity n − 1, with discrepancy at least n − 1." },
    // B377.5 (2026-11-16): 6 relations collected, sources in reports/B377 2026-11-16 Relationen umsetzen/vorschlaege.json
    { kind: "generalization", from: "ana:little-picard", to: "ana:liouville-theorem",
      text: "A bounded entire function omits all values outside a disc, so it is constant." },
    { kind: "generalization", from: "ana:holder-inequality", to: "ana:cauchy-schwarz-inequality",
      text: "p = q = 2 for finite sums; the form for general inner product spaces is not contained in Hölder's inequality." },
    { kind: "generalization", from: "pr:jensen-inequality", to: "ana:am-gm-inequality",
      text: "X uniform on {x<sub>1</sub>, …, x<sub>n</sub>} and the convex function −log (the case of a zero x<sub>i</sub> is trivial)." },
    { kind: "generalization", from: "ana:mean-value-theorem", to: "ana:rolle-theorem",
      text: "f(a) = f(b), so that the slope of the chord is 0." },
    { kind: "generalization", from: "ana:taylor-theorem", to: "ana:mean-value-theorem",
      text: "n = 0, the Lagrange remainder of order 1; our statement of Taylor's theorem asks f to be differentiable at the end points as well." },
    { kind: "generalization", from: "ana:cauchy-residue-theorem", to: "ana:cauchy-integral-theorem",
      text: "A function without singularities, so that the sum of residues is empty." },
    // B1389.3 (2026-12-17): first analogies of areas without one
    { kind: "analogy", a: "ana:hardy-littlewood-maximal-inequality", b: "pr:doob-maximal-inequality",
      text: "Both bound a maximal function by a weak-type estimate: the supremum of the averages over balls for the Hardy–Littlewood maximal function, the running maximum of a submartingale for Doob's inequality. For averages over dyadic cubes the maximal function is the maximum of a martingale and Doob's inequality applies directly; for balls a covering lemma takes the place of the stopping time." },
    { kind: "analogy", a: "ana:lebesgue-differentiation", b: "pr:martingale-convergence-theorem",
      text: "The averages of an integrable function over shrinking balls converge almost everywhere; a martingale bounded in L<sup>1</sup>, such as the conditional expectations of a function on finer and finer σ-algebras, converges almost surely. For dyadic cubes the averages form a martingale; for balls there is no martingale, and the proof uses the Hardy–Littlewood maximal inequality instead of upcrossings." },
  ],
  subareaAnalogies: [
    // B410.5 (2026-11-16): Sullivan's dictionary, with new nodes in analysis/data
    {
      id: "sullivan-dictionary",
      name: "Sullivan's dictionary",
      who: "Sullivan", year: 1985,
      text: "Kleinian groups acting on the Riemann sphere and the iteration of rational maps of the Riemann sphere behave alike: the limit set corresponds to the Julia set, the domain of discontinuity to the Fatou set, and quasiconformal deformation theory works on both sides. Sullivan used the correspondence to transfer methods from Kleinian groups to complex dynamics. A rational map generates only a semigroup of non-invertible maps, so not every statement has a counterpart.",
      subareas: ["ana|30F", "ds|37F"],
      pairs: [
        { a: "ana:kleinian-group", b: "ds:rational-map",
          text: "A discrete group of Möbius transformations corresponds to the semigroup of iterates of a rational map of degree at least 2; both act on the Riemann sphere by holomorphic maps." },
        { a: "ana:limit-set-kleinian", b: "ds:julia-set",
          text: "The limit set is the closed invariant set where the group acts chaotically, the accumulation set of orbits; the Julia set is the closed invariant set where the iterates do not form a normal family. Both are perfect when they have more than two points, and both can be fractal." },
        { a: "ana:domain-of-discontinuity", b: "ds:fatou-set",
          text: "The domain of discontinuity, where the group acts properly discontinuously, corresponds to the Fatou set, where the iterates form a normal family; each is the complement of the set of the previous row." },
        { a: "ana:ahlfors-finiteness-theorem", b: "ds:sullivan-no-wandering-domains",
          text: "Ahlfors's theorem makes the quotient of the domain of discontinuity of a finitely generated Kleinian group a finite union of Riemann surfaces of finite type; Sullivan's theorem says that every Fatou component of a rational map is eventually periodic, so there are only finitely many periodic cycles to describe. Sullivan proved his theorem with quasiconformal deformations, the method of the Kleinian side, not with Ahlfors's theorem." },
      ],
    },
    // B486.5 (2026-11-17): sources in reports/B486 2026-11-17 Woerterbuecher/sammlung.md, checked in pruefung.md
    {
      id: "calculus-of-finite-differences",
      name: "Calculus of finite differences",
      text: "The calculus of finite differences mirrors the differential calculus: the difference operator Δf(x) = f(x + 1) − f(x) takes the place of the derivative, sums take the place of integrals, and Newton's expansion in binomial coefficients takes the place of Taylor's expansion in powers. The correspondence is formal; the product rule, for instance, acquires a shift, Δ(fg)(x) = f(x + 1)Δg(x) + g(x)Δf(x).",
      subareas: ["ana|26A", "apt|39A"],
      refs: [{ work: "WikiFiniteDifference", loc: "introduction; section “Newton's series”" }],
      pairs: [
        { a: "ana:derivative", b: "apt:difference-operator",
          text: "The forward difference Δf(x) = f(x + 1) − f(x) is the counterpart of the derivative, with the step 1 in place of the limit of difference quotients.",
          refs: [{ work: "WikiFiniteDifference", loc: "introduction" }] },
        { a: "ana:taylor-theorem", b: "apt:newton-forward-difference-formula",
          text: "Newton's formula expands a polynomial in the binomial coefficients C(x, k) with the iterated differences Δ<sup>k</sup>p(0) as coefficients, as Taylor's formula expands a function in the powers x<sup>k</sup>/k! with the derivatives at 0.",
          refs: [{ work: "WikiFiniteDifference", loc: "section “Newton's series”" }] },
        { a: "ana:integration-by-parts", b: "apt:summation-by-parts",
          text: "Summation by parts moves a difference from one factor of a sum to the other at the cost of a boundary term, as integration by parts moves a derivative from one factor of an integral to the other.",
          refs: [{ work: "WikiSummationByParts", loc: "section “Statement”" }] },
      ],
    },
    {
      id: "continuous-and-discrete-fourier-transform",
      name: "Continuous and discrete Fourier transform",
      text: "The discrete Fourier transform of a sequence of length n is the finite counterpart of the Fourier transform of a function on ℝ: sums over the residues modulo n take the place of integrals, and the inversion formula and the convolution theorem hold in the same form. Both are cases of Fourier analysis on locally compact abelian groups, the discrete transform for the cyclic group ℤ/nℤ; on the discrete side every statement is an identity of finite sums, without questions of convergence.",
      subareas: ["ana|42A", "num|65T"],
      refs: [{ work: "WikiDFT", loc: "introduction; sections “Properties” and “Generalizations”" }],
      pairs: [
        { a: "ana:fourier-transform", b: "num:discrete-fourier-transform",
          text: "The discrete transform multiplies the values of a sequence by the powers of an n-th root of unity and sums, as the Fourier transform multiplies a function by e<sup>−2πixξ</sup> and integrates.",
          refs: [{ work: "WikiDFT", loc: "introduction" }] },
        { a: "ana:fourier-inversion", b: "num:dft-inversion",
          text: "The inverse discrete transform recovers the sequence with the conjugate root of unity and the factor 1/n, as the inverse Fourier transform recovers the function with the conjugate exponential.",
          refs: [{ work: "WikiDFT", loc: "introduction; section “Properties”" }] },
        { a: "ana:convolution-theorem", b: "num:fast-convolution",
          text: "The discrete transform turns cyclic convolution into componentwise multiplication, as the Fourier transform turns convolution on ℝ into multiplication of the transforms.",
          refs: [{ work: "WikiDFT", loc: "section “Properties”, circular convolution theorem" }] },
      ],
    },
  ],
};
