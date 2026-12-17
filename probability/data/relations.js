// Relations with their home in probability: analogies and the kinds of shared_scripts/relation-kinds.js (todo B178, B377;
// model in graphs/CLAUDE.md, section 2.8; checked by tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.PR_RELATIONS = {
  title: "Relations with their home in probability",
  relations: [
    // B377.6 (2026-11-16): 4 relations transferred
    { kind: "generalization", from: "pr:vapnik-chervonenkis-theorem", to: "pr:glivenko-cantelli",
      text: "The case of the class of half-lines (−∞, x], whose VC dimension is 1." },
    { kind: "generalization", from: "pr:azuma-hoeffding", to: "pr:hoeffding-inequality",
      text: "The case of the centred partial sums of independent bounded variables, which form a martingale with bounded increments." },
    { kind: "generalization", from: "pr:levy-continuity-theorem", to: "pr:glivenko-theorem-characteristic-functions",
      text: "The case in which the pointwise limit is itself a characteristic function and hence continuous at 0." },
    { kind: "generalization", from: "pr:girsanov-theorem", to: "pr:cameron-martin-theorem",
      text: "The case of a deterministic drift h′ in L<sup>2</sup>, for which Novikov's condition holds trivially; this gives the density formula. That the measures are mutually singular for h outside the Cameron–Martin space needs a separate argument." },
    // B377.5 (2026-11-16): 3 relations collected, sources in reports/B377 2026-11-16 Relationen umsetzen/vorschlaege.json
    { kind: "generalization", from: "pr:markov-inequality", to: "pr:chebyshev-inequality",
      text: "Markov's inequality for the non-negative variable (X − 𝔼X)<sup>2</sup> and the threshold t<sup>2</sup>." },
    { kind: "generalization", from: "pr:lindeberg-feller-theorem", to: "pr:central-limit-theorem",
      text: "The triangular array X<sub>n,k</sub> = (X<sub>k</sub> − μ)/(σ√n) of an i.i.d. sequence with finite variance, which satisfies the Lindeberg condition." },
    { kind: "generalization", from: "pr:strong-law-of-large-numbers", to: "pr:weak-law-of-large-numbers",
      text: "Almost sure convergence implies convergence in probability; the Chebyshev bound in the formula of the weak law is not contained." },
    // B1389.3 (2026-12-17): first analogies of areas without one
    { kind: "analogy", a: "pr:normal-distribution", b: "pr:semicircle-distribution",
      text: "The semicircle distribution plays in free probability the role of the normal distribution: it is the limit in the free central limit theorem, it is stable under free convolution, and its free cumulants vanish beyond the second, as the classical cumulants of the normal distribution do. Its moments count the non-crossing pairings (Catalan numbers), those of the normal distribution all pairings." },
    { kind: "analogy", a: "pr:polya-recurrence-theorem", b: "sta:stein-inadmissibility", who: "Brown", year: 1971,
      text: "Simple random walk is recurrent in dimensions 1 and 2 and transient from dimension 3 on; the sample mean of a normal distribution with identity covariance is admissible in dimensions 1 and 2 and inadmissible from dimension 3 on. Brown related the admissibility of generalized Bayes estimators to the recurrence of an associated diffusion, which explains the common threshold." },
    { kind: "analogy", a: "pr:galton-watson-extinction", b: "bio:kermack-mckendrick-threshold",
      text: "A branching process survives with positive probability exactly when the mean number of children exceeds 1; an epidemic in the SIR model takes off exactly when the basic reproduction number times the initial susceptible fraction exceeds 1. In its early phase a stochastic epidemic is close to a branching process; the deterministic SIR model has no extinction by chance." },
  ],
  subareaAnalogies: [],
};
