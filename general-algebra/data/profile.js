// Profile of the area General algebra (todo B255). Texts by hand; the lists of the profile (main concepts and theorems, open
// conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.GA_PROFILE = {
  area: {
    about: "Algebraic structures of arbitrary signature studied together: universal algebra with congruences, varieties, " +
      "free algebras and equational logic (08), and lattice theory with modular, distributive, Heyting and Boolean " +
      "algebras and ordered algebraic structures (06B–06F). General ordered sets (06A) belong to set theory in this " +
      "landscape.",
    questions: [
      { text: "Which classes of algebras are defined by equations, and which properties of such a variety can be read off from its identities?", ref: "08B" },
      { text: "How does an algebra decompose into subdirectly irreducible ones, and what does its lattice of congruences look like?", ref: "08A" },
      { text: "Which lattices can be represented as lattices of sets, of subgroups or of congruences, and how far are modular and distributive lattices from each other?", ref: "06B, 06C, 06D" },
      { text: "Which Boolean and Heyting algebras arise from topological spaces, and which algebraic properties correspond to which topological ones?", ref: "06D, 06E" },
      { text: "Which groups and rings admit an order compatible with their operations?", ref: "06F" },
    ],
    thinking: [
      { tag: "one theory for all signatures", text: "Groups, rings, modules and lattices are treated as sets with operations; a result proved once holds for all of them." },
      { tag: "congruences", text: "Quotients are formed by congruence relations, which take the place of normal subgroups and ideals; the isomorphism theorems hold in this generality." },
      { tag: "free algebras and identities", text: "A variety is determined by the identities of its free algebras; equational consequence is studied as a logic of its own." },
      { tag: "Mal'cev conditions", text: "A property of the congruence lattices of all algebras in a variety, such as permutability or distributivity, is characterized by the existence of terms satisfying certain identities." },
      { tag: "duality", text: "Lattices and Boolean algebras are represented by topological or ordered spaces (Stone, Priestley); algebraic questions become topological ones and conversely." },
      { tag: "clones and polymorphisms", text: "An algebra is studied through the set of all its term operations; the operations that preserve a relation connect algebra with the complexity of constraint problems." },
    ],
    origin: "Boole's algebra of logic (1847, 1854) and Dedekind's study of 'Dualgruppen' (1897, 1900), now called lattices, " +
      "are the beginnings of lattice theory; Whitehead's Treatise on Universal Algebra (1898) used the name, coined by " +
      "Sylvester, in essentially its present sense. Garrett Birkhoff founded universal algebra in its present form in 1935 with the theory of varieties and wrote " +
      "the first monograph on lattice theory (1940). Stone's representation of Boolean algebras (1936) began duality " +
      "theory. Mal'cev, Tarski and Jónsson developed the theory of varieties and equational logic in the 1950s and 1960s. " +
      "Since the 1980s commutator theory and tame congruence theory describe the structure of varieties and finite " +
      "algebras, and since about 2000 polymorphisms have been used to classify the complexity of constraint satisfaction problems.",
    events: [
      { year: 1898, text: "Whitehead: A Treatise on Universal Algebra" },
      { year: 1900, text: "Dedekind: Über die von drei Moduln erzeugte Dualgruppe, modular lattices" },
      { year: 1940, text: "G. Birkhoff: Lattice Theory, the first monograph" },
      { year: 1988, text: "Hobby and McKenzie: The Structure of Finite Algebras, tame congruence theory" },
    ],
    sources: [
      { who: "S. Burris, H. P. Sankappanavar", title: "A Course in Universal Algebra", year: "1981" },
      { who: "R. N. McKenzie, G. F. McNulty, W. F. Taylor", title: "Algebras, Lattices, Varieties, Vol. I", year: "1987" },
      { who: "G. Grätzer", title: "Lattice Theory: Foundation", year: "2011", note: "06B–06D" },
      { who: "B. A. Davey, H. A. Priestley", title: "Introduction to Lattices and Order", year: "2nd ed. 2002" },
      { who: "P. T. Johnstone", title: "Stone Spaces", year: "1982", note: "duality" },
    ],
  },
};
