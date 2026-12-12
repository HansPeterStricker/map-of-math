// Profile of the area Combinatorics (todo B255). Texts by hand; the lists of the profile (main concepts and theorems, open
// conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.CO_PROFILE = {
  area: {
    about: "Finite and discrete structures: how many there are, how large they can be while avoiding a given " +
      "configuration, and which regular patterns they must contain. The folder covers MSC 05 without graph theory (05C, an " +
      "area of its own): enumeration, designs, extremal and Ramsey theory, algebraic combinatorics and matroids. It also " +
      "holds sequences and additive number theory with partitions (11B, 11P), polytopes (52B) and discrete geometry (52C).",
    questions: [
      { text: "How many objects of a given kind and size n are there: exactly, through a generating function, or asymptotically?", ref: "05A" },
      { text: "How large can a family of sets, or a set of integers, be if it avoids a given configuration?", ref: "05D, 11B" },
      { text: "Must every colouring of a sufficiently large structure contain a monochromatic copy of a given pattern, and how large is sufficiently large?", ref: "05D" },
      { text: "For which parameters do designs, Latin squares and finite projective planes exist?", ref: "05B" },
      { text: "Which numbers of faces occur for polytopes and spheres, and which incidences are possible among points, lines and other simple geometric objects?", ref: "52B, 52C" },
    ],
    thinking: [
      { tag: "bijections", text: "Two counts are shown to be equal by a bijection between the sets they count; the bijection often explains the identity better than a calculation." },
      { tag: "generating functions", text: "A sequence is encoded as a formal power series. Combinatorial constructions become algebraic operations, and the singularities of the series give the asymptotics." },
      { tag: "probabilistic method", text: "An object with a given property exists if a suitably chosen random object has the property with positive probability." },
      { tag: "linear algebra bounds", text: "A family is bounded by the dimension of a vector space in which vectors or polynomials attached to its members are linearly independent." },
      { tag: "structure and randomness", text: "A large set is split into a structured part and a part that behaves like a random set (regularity lemma, Gowers norms); each part is handled separately." },
    ],
    origin: "Counting problems on arrangements and selections were treated in Indian, Chinese and Arabic mathematics long " +
      "before the seventeenth century. Pascal (1654) and Jacob Bernoulli's <i>Ars Conjectandi</i> (1713) gave the binomial " +
      "coefficients a systematic place, and Euler used generating functions for partitions in his <i>Introductio</i> (1748). " +
      "Kirkman and Steiner studied designs in the nineteenth century, and MacMahon's " +
      "<i>Combinatory Analysis</i> (1915–1916) collected the enumerative results. Ramsey (1930), Erdős and Szekeres (1935) " +
      "and Erdős's probabilistic method (1947) began extremal and Ramsey theory; Rota's work on Möbius functions (1964) and " +
      "Stanley's work in the 1970s made algebraic combinatorics a field of its own.",
    events: [
      { year: 1713, text: "Jacob Bernoulli's Ars Conjectandi published, with a part on permutations and combinations" },
      { year: 1915, text: "MacMahon: Combinatory Analysis, volume 1" },
      { year: 1966, text: "Journal of Combinatorial Theory founded" },
      { year: 1998, text: "Fields Medal to Gowers, partly for his work on Szemerédi's theorem" },
      { year: 2022, text: "Fields Medal to Huh for Hodge theory of matroids" },
    ],
    sources: [
      { who: "R. P. Stanley", title: "Enumerative Combinatorics, Vol. 1 and 2", year: "2nd ed. 2012; 2nd ed. 2023", note: "05A, 05E" },
      { who: "P. Flajolet, R. Sedgewick", title: "Analytic Combinatorics", year: "2009", note: "05A" },
      { who: "N. Alon, J. H. Spencer", title: "The Probabilistic Method", year: "4th ed. 2016", note: "05D" },
      { who: "J. H. van Lint, R. M. Wilson", title: "A Course in Combinatorics", year: "2nd ed. 2001", note: "05B, 05D" },
      { who: "T. Tao, V. H. Vu", title: "Additive Combinatorics", year: "2006", note: "11B, 11P" },
      { who: "G. M. Ziegler", title: "Lectures on Polytopes", year: "1995", note: "52B" },
    ],
  },
};
