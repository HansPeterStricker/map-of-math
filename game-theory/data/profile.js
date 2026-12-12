// Profile of the area Game theory (todo B255). Texts by hand; the lists of the profile (main concepts and theorems, open
// conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.GM_PROFILE = {
  area: {
    about: "Interaction of several decision makers whose payoffs depend on the choices of all of them. The folder covers " +
      "MSC 91A: games in normal and extensive form, equilibria and their existence and computation, repeated, stochastic " +
      "and evolutionary games, cooperative games, and combinatorial games of perfect information such as Nim and Hex.",
    questions: [
      { text: "Does a game have an equilibrium (in pure, mixed or correlated strategies), and how many does it have?" },
      { text: "Can an equilibrium be computed efficiently, and do players reach it by learning or by a natural dynamics?" },
      { text: "Which outcomes can be sustained when a game is repeated or when players have incomplete information?" },
      { text: "How should the gain of a coalition be divided among its members?" },
      { text: "Which player wins a finite game of perfect information, and by which strategy?" },
    ],
    thinking: [
      { tag: "fixed points", text: "Equilibria are fixed points of the best-response correspondence; existence follows from the theorems of Brouwer or Kakutani." },
      { tag: "minimax and duality", text: "A finite two-person zero-sum game is equivalent to a pair of dual linear programs; its value is the common optimum." },
      { tag: "backward induction", text: "A finite game of perfect information is solved from the end: each player's choice at the last decision points is fixed first." },
      { tag: "strategy stealing", text: "If the second player had a winning strategy, the first player could use it with an extra move; this shows that the first player does not lose, without giving a strategy." },
      { tag: "potential functions", text: "If every unilateral improvement decreases one global function, improvement paths end in a pure equilibrium." },
      { tag: "axioms for solutions", text: "A solution of cooperative games is characterized by a few properties (efficiency, symmetry, additivity for the Shapley value)." },
    ],
    origin: "Zermelo (1913) studied chess as a finite game, and Borel (1921) considered mixed strategies. Von Neumann proved " +
      "the minimax theorem in 1928 and, with Morgenstern, founded the field with <i>Theory of Games and Economic " +
      "Behavior</i> (1944). Nash (1950) introduced the equilibrium of noncooperative games; Shapley (1953) introduced the " +
      "value of cooperative games and stochastic games. Selten (1965) and Harsanyi (1967–1968) refined equilibrium for " +
      "dynamic games and games with incomplete information, and Maynard Smith and Price (1973) carried the theory to " +
      "biology. Combinatorial games have their own theory, from Bouton's analysis of Nim (1901) to the Sprague–Grundy " +
      "theory of the 1930s.",
    events: [
      { year: 1921, text: "Borel's notes on games and mixed strategies" },
      { year: 1944, text: "Von Neumann and Morgenstern: Theory of Games and Economic Behavior" },
      { year: 1965, text: "Selten introduces subgame perfect equilibrium" },
      { year: 1994, text: "Nobel Memorial Prize in Economics to Nash, Harsanyi and Selten" },
      { year: 2005, text: "Nobel Memorial Prize in Economics to Aumann and Schelling" },
    ],
    sources: [
      { who: "M. Maschler, E. Solan, S. Zamir", title: "Game Theory", year: "2nd ed. 2020" },
      { who: "M. J. Osborne, A. Rubinstein", title: "A Course in Game Theory", year: "1994" },
      { who: "D. Fudenberg, J. Tirole", title: "Game Theory", year: "1991" },
      { who: "N. Nisan, T. Roughgarden, É. Tardos, V. V. Vazirani (eds.)", title: "Algorithmic Game Theory", year: "2007", note: "computation, price of anarchy" },
      { who: "J. Hofbauer, K. Sigmund", title: "Evolutionary Games and Population Dynamics", year: "1998", note: "evolutionary games" },
      { who: "E. R. Berlekamp, J. H. Conway, R. K. Guy", title: "Winning Ways for Your Mathematical Plays", year: "2nd ed. 2001–2004", note: "combinatorial games; four volumes" },
    ],
  },
};
