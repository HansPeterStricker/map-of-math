// Profile of the area Probability (todo B255). Texts by hand; the lists of the profile (main concepts and theorems, open
// conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.PR_PROFILE = {
  area: {
    about: "Random experiments modelled as measure spaces of total mass 1 (Kolmogorov 1933): random variables, their " +
      "distributions and expectations, the limit laws for long sequences, and processes that evolve in time or space. " +
      "The folder covers MSC 60, from the foundations and limit theorems to Markov processes, martingales, stochastic " +
      "analysis, percolation and random matrices.",
    questions: [
      { text: "What does a sum of many independent or weakly dependent random variables look like: its typical size, its fluctuations, its rare deviations?", ref: "60F" },
      { text: "When and how fast does a random process converge: to equilibrium, to a limit, to a continuum object?", ref: "60J, 60F" },
      { text: "Which properties of a process (regularity of paths, hitting times, invariant measures) follow from its local dynamics?", ref: "60G, 60J, 60H" },
      { text: "Which random spatial models have phase transitions, and what happens at the critical point?", ref: "60K" },
    ],
    thinking: [
      { tag: "independence", text: "Decompose an event into independent pieces, or condition until the pieces become independent." },
      { tag: "coupling", text: "Build two random objects on one probability space so that a comparison of distributions becomes a pointwise comparison." },
      { tag: "martingales", text: "Find a quantity that is a fair game; stopping times and convergence theorems then give bounds and limits." },
      { tag: "transforms", text: "Characteristic and moment generating functions turn convolutions into products and convergence in distribution into pointwise convergence." },
      { tag: "concentration", text: "A function of many independent variables that depends little on each of them is close to its mean with high probability." },
    ],
    origin: "The correspondence of Pascal and Fermat (1654) on the division of stakes and Huygens' treatise (1657) began " +
      "the calculus of chances. Jacob Bernoulli (1713) proved the first law of large numbers, de Moivre (1733) found the " +
      "normal approximation to the binomial distribution, and Laplace's <i>Théorie analytique des probabilités</i> (1812) " +
      "collected the theory of his time. Chebyshev, Markov and Lyapunov gave the limit theorems rigorous proofs in the late " +
      "nineteenth and early twentieth century. Kolmogorov's <i>Grundbegriffe</i> (1933) based probability on measure " +
      "theory; Lévy, Doob and Itô then developed stochastic processes, martingales and stochastic calculus.",
    events: [
      { year: 1654, text: "Pascal and Fermat correspond on the problem of points" },
      { year: 1812, text: "Laplace: Théorie analytique des probabilités" },
      { year: 1900, text: "Hilbert's sixth problem asks for an axiomatic treatment of probability" },
      { year: 1953, text: "Doob: Stochastic Processes" },
      { year: 2006, text: "Fields Medal to Werner for work on SLE and planar random processes" },
    ],
    sources: [
      { who: "W. Feller", title: "An Introduction to Probability Theory and Its Applications, Vols. 1–2", year: "3rd ed. 1968; 2nd ed. 1971" },
      { who: "P. Billingsley", title: "Probability and Measure", year: "anniversary ed. 2012" },
      { who: "R. Durrett", title: "Probability: Theory and Examples", year: "5th ed. 2019" },
      { who: "O. Kallenberg", title: "Foundations of Modern Probability", year: "3rd ed. 2021" },
      { who: "I. Karatzas, S. E. Shreve", title: "Brownian Motion and Stochastic Calculus", year: "2nd ed. 1991", note: "60H, 60J65" },
      { who: "G. Grimmett", title: "Percolation", year: "2nd ed. 1999", note: "60K35" },
    ],
  },
};
