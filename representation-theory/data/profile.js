// Profile of the area Representation theory (todo B255). Texts by hand; the lists of the profile (main concepts and
// theorems, open conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.RT_PROFILE = {
  area: {
    about: "Representations of groups by linear maps in the sense of MSC 20C: representations and characters of finite " +
      "groups over the complex numbers and over fields of positive characteristic, representations of the symmetric groups, " +
      "and Hecke algebras. Despite the general name, representations of Lie groups, Lie algebras and locally compact groups " +
      "belong to Lie theory, and those of finite-dimensional algebras to associative algebras.",
    questions: [
      { text: "What are the irreducible complex representations of a given finite group, and what are its character values?", ref: "20C" },
      { text: "How do representations behave under restriction to subgroups and induction from them?", ref: "20C" },
      { text: "What changes when the characteristic of the field divides the order of the group, and how are ordinary and modular representations related?", ref: "20C" },
      { text: "Which invariants of a block are determined by local data at its defect group and the normalizer of that group?", ref: "20C" },
      { text: "How are the representations of the symmetric groups and of the related Hecke algebras described by partitions and tableaux?", ref: "20C" },
    ],
    thinking: [
      { tag: "characters", text: "Over ℂ a representation of a finite group is determined by its character; the orthogonality relations turn questions about representations into computations with class functions." },
      { tag: "group algebra", text: "Representations are modules over the group algebra. In characteristic 0 it is semisimple (Maschke), and the Artin–Wedderburn theorem splits it into matrix algebras." },
      { tag: "induction and restriction", text: "Representations are built from subgroups by induction; Frobenius reciprocity computes multiplicities, Mackey's formula the restriction of an induced representation." },
      { tag: "reduction modulo p", text: "An ordinary representation is realized over a complete discrete valuation ring and reduced modulo p; the decomposition matrix records how the irreducible ones break up." },
      { tag: "local–global", text: "Properties of a block of the group algebra are compared with properties of a block of the normalizer of its defect group." },
      { tag: "partitions", text: "The irreducible representations of S<sub>n</sub> are indexed by the partitions of n; dimensions and characters are computed with Young tableaux." },
    ],
    origin: "Frobenius introduced group characters in 1896, in answer to a question of Dedekind about the factorization of the " +
      "group determinant, and determined the characters of the symmetric groups in 1900. Burnside and Schur developed the " +
      "theory further in the following years; Young's combinatorial methods for the symmetric group date from the same time. " +
      "Emmy Noether's view of representations as modules over the group algebra (1929) connected the theory with ring " +
      "theory. Richard Brauer founded the theory of modular representations and blocks from the mid-1930s on. Deligne and " +
      "Lusztig (1976) constructed representations of finite groups of Lie type by geometric methods.",
    events: [
      { year: 1896, text: "Frobenius: group characters, from Dedekind's question on the group determinant" },
      { year: 1900, text: "Frobenius: the characters of the symmetric groups" },
      { year: 1929, text: "Noether: representations as modules over the group algebra" },
      { year: 1976, text: "Deligne and Lusztig: representations of reductive groups over finite fields" },
      { year: 1990, text: "Broué: abelian defect group conjecture" },
    ],
    sources: [
      { who: "J.-P. Serre", title: "Linear Representations of Finite Groups", year: "1977" },
      { who: "I. M. Isaacs", title: "Character Theory of Finite Groups", year: "1976" },
      { who: "C. W. Curtis, I. Reiner", title: "Representation Theory of Finite Groups and Associative Algebras", year: "1962" },
      { who: "G. James, A. Kerber", title: "The Representation Theory of the Symmetric Group", year: "1981" },
      { who: "J. L. Alperin", title: "Local Representation Theory", year: "1986", note: "modular representations" },
      { who: "G. Navarro", title: "Characters and Blocks of Finite Groups", year: "1998" },
    ],
  },
};
