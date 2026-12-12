// Profile of the area Theoretical computer science (todo B255). Texts by hand; the lists of the profile (main concepts and
// theorems, open conjectures, relations to other areas) come from the data. Fields:
// reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.CS_PROFILE = {
  area: {
    about: "Algorithms and the mathematics of information processing, without computability and complexity theory (68Q), " +
      "which form an area of their own. The folder covers the rest of MSC 68: the design and analysis of algorithms " +
      "(68W), including randomized, approximation and distributed algorithms, data structures, sorting and searching (68P), " +
      "the foundations of cryptography (68P25), distributed systems (68M) and some mathematical results on learning (68T).",
    questions: [
      { text: "How many steps or how much memory does the best algorithm for a given problem need, in the worst case and on average, and which lower bound holds in a given model of computation?", ref: "68W40, 68P10" },
      { text: "How close to the optimum can an efficient algorithm come for an optimization problem that is NP-hard?", ref: "68W25" },
      { text: "When does randomness make an algorithm faster or simpler, and when can it be removed?", ref: "68W20" },
      { text: "Which cryptographic primitives can be built from which assumptions, for instance from an arbitrary one-way function?", ref: "68P25" },
      { text: "What can processes agree on when messages are delayed or some processes fail?", ref: "68M14, 68W15" },
    ],
    thinking: [
      { tag: "asymptotic analysis", text: "Running time and memory are measured as functions of the input size up to constant factors, in the worst case, in expectation or amortized over a sequence of operations." },
      { tag: "divide and conquer", text: "A problem is split into smaller instances of itself; the running time satisfies a recurrence that is then solved." },
      { tag: "lower bounds by adversaries", text: "An adversary answers the queries of any algorithm so that many inputs remain consistent; counting them gives a lower bound, as for comparison sorting." },
      { tag: "security by reduction", text: "A scheme is secure if every efficient adversary against it could be turned into an efficient algorithm for a problem assumed to be hard; hybrid arguments compare distributions step by step." },
      { tag: "relax and round", text: "A discrete problem is relaxed to a linear or semidefinite program, solved exactly, and the fractional solution is rounded with a bounded loss." },
    ],
    origin: "Algorithms are as old as arithmetic, but the area took shape with the stored-program computers of the late " +
      "1940s. Knuth's <i>The Art of Computer Programming</i> (from 1968) made the analysis of algorithms a mathematical " +
      "discipline, and Aho, Hopcroft and Ullman (1974) systematized the design of algorithms. In the 1970s approximation " +
      "algorithms and randomized algorithms appeared, and Diffie and Hellman (1976) introduced public-key cryptography. " +
      "Goldwasser and Micali (1982–1984) gave definitions of security based on computational indistinguishability, which " +
      "turned cryptography into a theory with proofs. The impossibility results of Lamport, Shostak and Pease (1982) and of " +
      "Fischer, Lynch and Paterson (1985) set the limits of distributed computing.",
    events: [
      { year: 1945, text: "Von Neumann's First Draft of a Report on the EDVAC describes the stored-program computer" },
      { year: 1968, text: "Knuth: The Art of Computer Programming, volume 1" },
      { year: 1974, text: "Aho, Hopcroft, Ullman: The Design and Analysis of Computer Algorithms" },
      { year: 1984, text: "Goldwasser and Micali: “Probabilistic encryption”, semantic security" },
      { year: 1990, text: "Cormen, Leiserson, Rivest: Introduction to Algorithms, first edition" },
    ],
    sources: [
      { who: "D. E. Knuth", title: "The Art of Computer Programming, Vols. 1–3", year: "3rd ed. 1997–1998", note: "68W, 68P" },
      { who: "T. H. Cormen, C. E. Leiserson, R. L. Rivest, C. Stein", title: "Introduction to Algorithms", year: "4th ed. 2022", note: "68W" },
      { who: "R. Motwani, P. Raghavan", title: "Randomized Algorithms", year: "1995", note: "68W20" },
      { who: "D. P. Williamson, D. B. Shmoys", title: "The Design of Approximation Algorithms", year: "2011", note: "68W25" },
      { who: "O. Goldreich", title: "Foundations of Cryptography, Vols. 1–2", year: "2001, 2004", note: "68P25" },
      { who: "N. A. Lynch", title: "Distributed Algorithms", year: "1996", note: "68W15, 68M14" },
    ],
  },
};
