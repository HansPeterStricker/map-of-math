// Profile of the area Statistics (todo B255). Texts by hand; the lists of the profile (main concepts and theorems, open
// conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.STA_PROFILE = {
  area: {
    about: "Inference about an unknown probability distribution from observed data. A statistical model is a family of " +
      "distributions indexed by a parameter; statistics studies estimators, tests, confidence sets and decision rules, " +
      "their exact and asymptotic properties and their optimality. The folder covers MSC 62.",
    questions: [
      { text: "How accurately can a parameter be estimated from n observations, and which estimator attains this accuracy?", ref: "62F" },
      { text: "How can one decide between hypotheses with controlled error probabilities, and which test is most powerful?", ref: "62F" },
      { text: "Which function of the data carries all the information about the parameter, and what is lost when the data are reduced further?", ref: "62B" },
      { text: "Which rates of estimation are possible when the model is infinite-dimensional?", ref: "62G" },
      { text: "How are Bayesian and frequentist conclusions related, and when do they agree for large samples?", ref: "62C, 62F" },
    ],
    thinking: [
      { tag: "likelihood", text: "The likelihood function is the central object: it gives the maximum likelihood estimator and likelihood ratio tests, and its curvature is the Fisher information." },
      { tag: "sufficiency", text: "The data are reduced to a statistic that keeps all information about the parameter; optimal procedures can be sought among functions of it." },
      { tag: "local asymptotics", text: "For large samples a smooth model looks locally like a Gaussian shift; questions of asymptotic optimality reduce to the normal case." },
      { tag: "risk comparison", text: "Procedures are compared by their risk functions; minimax, Bayes and admissible rules are the main notions of optimality." },
      { tag: "lower bounds from information", text: "No procedure can be better than a bound computed from information or distances between distributions (Cramér–Rao, Le Cam, Fano)." },
      { tag: "resampling", text: "The sampling distribution of a statistic is approximated from the data themselves, by the bootstrap or by permutations." },
    ],
    origin: "Legendre (1805) and Gauss (1809) introduced the method of least squares for astronomical observations, and " +
      "Laplace connected it with probability. Galton (1880s) introduced regression and correlation, Karl Pearson (1900) " +
      "the chi-squared test and Gosset (1908) the t-distribution. Fisher's paper of 1922 laid the foundations of " +
      "theoretical statistics with likelihood, sufficiency and efficiency; Neyman and Pearson (1933) gave a theory of " +
      "optimal tests, and Wald (1939–1950) reformulated statistics as decision theory. Le Cam's asymptotic theory (from " +
      "about 1960), Efron's bootstrap (1979) and the theory of high-dimensional models followed.",
    events: [
      { year: 1886, text: "Galton: regression towards the mean in hereditary stature" },
      { year: 1922, text: "Fisher: “On the mathematical foundations of theoretical statistics”" },
      { year: 1950, text: "Wald: Statistical Decision Functions" },
      { year: 1979, text: "Efron: “Bootstrap methods: another look at the jackknife”" },
      { year: 1996, text: "Tibshirani introduces the lasso" },
    ],
    sources: [
      { who: "E. L. Lehmann, G. Casella", title: "Theory of Point Estimation", year: "2nd ed. 1998", note: "62F" },
      { who: "E. L. Lehmann, J. P. Romano", title: "Testing Statistical Hypotheses", year: "4th ed. 2022", note: "62F" },
      { who: "G. Casella, R. L. Berger", title: "Statistical Inference", year: "2nd ed. 2002" },
      { who: "A. W. van der Vaart", title: "Asymptotic Statistics", year: "1998" },
      { who: "L. Le Cam, G. L. Yang", title: "Asymptotics in Statistics: Some Basic Concepts", year: "2nd ed. 2000" },
      { who: "A. B. Tsybakov", title: "Introduction to Nonparametric Estimation", year: "2009", note: "62G" },
    ],
  },
};
