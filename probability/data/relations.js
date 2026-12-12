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
  ],
  subareaAnalogies: [],
};
