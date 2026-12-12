// Profile of the area Mathematical biology (todo B255). Texts by hand; the lists of the profile (main concepts and theorems,
// open conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.BIO_PROFILE = {
  area: {
    about: "Mathematical models of living systems and the theorems about these models. The folder covers MSC 92: population " +
      "dynamics and ecology, epidemics, population genetics and the coalescent, phylogenetic trees, pattern formation by " +
      "reaction and diffusion, models of neurons and chemical reaction networks. The methods come from ordinary and partial " +
      "differential equations, stochastic processes and combinatorics.",
    questions: [
      { text: "When does a population, a species or an infection persist, and when does it die out?" },
      { text: "How do selection, mutation, recombination and genetic drift change allele frequencies, and which genealogy does a sample of genes have?" },
      { text: "Can the evolutionary tree of a set of species be reconstructed from data on the present species, and under which model is a method consistent?" },
      { text: "How do spatial patterns and travelling fronts arise from local reactions and diffusion?" },
      { text: "Which dynamics (equilibria, oscillations, several steady states) does a reaction network admit because of its structure alone, for all rate constants?" },
    ],
    thinking: [
      { tag: "threshold quantities", text: "The model is linearized at the equilibrium without the population or infection; the spectral radius of the next-generation operator (R<sub>0</sub>) decides between growth and extinction." },
      { tag: "conserved quantities", text: "A conserved quantity or a Lyapunov function determines the long-term behaviour without solving the equations." },
      { tag: "scaling limits", text: "Large populations are approximated by differential equations or diffusions; genealogies of a sample, traced backwards in time, converge to the coalescent." },
      { tag: "stability and bifurcation", text: "Patterns and oscillations appear where a parameter makes a steady state lose stability (Turing instability, Hopf bifurcation)." },
      { tag: "structure over parameters", text: "Graph-theoretic properties of a network (deficiency, circuits) fix the qualitative behaviour for all values of the unknown parameters." },
      { tag: "tree metrics", text: "A tree is determined by the distances between its leaves or by its splits; reconstruction methods test such conditions on data." },
    ],
    origin: "Euler (1760) and Malthus (1798) described population growth, and Verhulst (1838) introduced the logistic " +
      "equation. Lotka (1925) and Volterra (1926) modelled interacting species, and Kermack and McKendrick (1927) gave the " +
      "threshold theory of epidemics. Fisher, Haldane and Wright combined Mendelian genetics with selection and drift " +
      "between about 1918 and 1932. In 1952 Turing explained pattern formation by reaction and diffusion, and Hodgkin and " +
      "Huxley modelled the nerve impulse. Later developments include the coalescent (Kingman, 1982), the theory of " +
      "chemical reaction networks (Horn, Jackson and Feinberg, from 1972) and statistical phylogenetics.",
    events: [
      { year: 1798, text: "Malthus: An Essay on the Principle of Population" },
      { year: 1859, text: "Darwin: On the Origin of Species" },
      { year: 1917, text: "D'Arcy Thompson: On Growth and Form" },
      { year: 1925, text: "Lotka: Elements of Physical Biology" },
      { year: 1952, text: "Hodgkin and Huxley: model of the action potential of the squid giant axon" },
    ],
    sources: [
      { who: "J. D. Murray", title: "Mathematical Biology I and II", year: "3rd ed. 2002, 2003" },
      { who: "R. Durrett", title: "Probability Models for DNA Sequence Evolution", year: "2nd ed. 2008", note: "population genetics, coalescent" },
      { who: "J. Felsenstein", title: "Inferring Phylogenies", year: "2004", note: "phylogenetics" },
      { who: "C. Semple, M. Steel", title: "Phylogenetics", year: "2003", note: "phylogenetics" },
      { who: "O. Diekmann, H. Heesterbeek, T. Britton", title: "Mathematical Tools for Understanding Infectious Disease Dynamics", year: "2013", note: "epidemics" },
      { who: "M. Feinberg", title: "Foundations of Chemical Reaction Network Theory", year: "2019", note: "reaction networks" },
    ],
  },
};
