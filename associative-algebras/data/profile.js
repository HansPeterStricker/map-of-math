// Profile of the area Associative rings and algebras (todo B255). Texts by hand; the lists of the profile (main concepts and
// theorems, open conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.AA_PROFILE = {
  area: {
    about: "Rings and algebras whose multiplication is associative but not necessarily commutative, and the modules over them " +
      "(MSC 16). The area covers the structure of semisimple and artinian rings and the Jacobson radical, division rings " +
      "and central simple algebras, noetherian rings, Morita theory, representations of finite-dimensional algebras by " +
      "quivers, and homological invariants such as Hochschild cohomology. Commutative rings form a separate area.",
    questions: [
      { text: "How is a ring built from simple pieces once its radical is removed, and when is it determined by its simple modules?", ref: "16D, 16N" },
      { text: "Which division algebras exist over a given field, and how are the central simple algebras over it classified?", ref: "16K" },
      { text: "When do two rings have equivalent categories of modules, or equivalent derived categories?", ref: "16D, 16E" },
      { text: "For which finite-dimensional algebras can all indecomposable modules be described, and how?", ref: "16G" },
      { text: "How far do commutative methods such as localization, dimension and prime ideals carry over to noncommutative noetherian rings?", ref: "16P" },
    ],
    thinking: [
      { tag: "modules first", text: "A ring is studied through its category of modules. Properties that depend only on this category are Morita invariant." },
      { tag: "radical and semisimple quotient", text: "The Jacobson radical is divided out; the quotient is often semisimple, and the radical itself is controlled by Nakayama's lemma and by lifting idempotents." },
      { tag: "idempotents", text: "Direct decompositions of a ring or a module correspond to systems of orthogonal idempotents." },
      { tag: "splitting fields", text: "A central simple algebra becomes a matrix algebra after extension of the base field; its invariants (class in the Brauer group, index, period) measure what is lost on the way back." },
      { tag: "quivers", text: "Over an algebraically closed field a finite-dimensional algebra is Morita equivalent to a path algebra of a quiver modulo relations; modules become collections of vector spaces and linear maps on a directed graph." },
      { tag: "rings of fractions", text: "A noncommutative domain that satisfies the Ore condition has a division ring of fractions; for noetherian rings Goldie's theorem gives a semisimple ring of fractions." },
    ],
    origin: "Hamilton's quaternions (1843) were the first noncommutative division algebra. Benjamin Peirce listed small " +
      "associative algebras around 1870, and Molien and Cartan determined the structure of finite-dimensional algebras over " +
      "the complex numbers in the 1890s. Wedderburn extended the structure theory to arbitrary fields in 1907, and Artin " +
      "replaced finite dimension by chain conditions in 1927. Emmy Noether made modules the central tool around 1929. The " +
      "Jacobson radical (1945), Morita equivalence and Goldie's theorem (late 1950s) and the representation theory of quivers " +
      "from Gabriel's work in the early 1970s shaped the modern area.",
    events: [
      { year: 1843, text: "Hamilton: the quaternions" },
      { year: 1929, text: "Noether: hypercomplex systems treated as modules and representations" },
      { year: 1945, text: "Hochschild: cohomology of associative algebras" },
      { year: 1945, text: "Jacobson: the radical of an arbitrary ring" },
    ],
    sources: [
      { who: "T. Y. Lam", title: "A First Course in Noncommutative Rings", year: "2nd ed. 2001" },
      { who: "T. Y. Lam", title: "Lectures on Modules and Rings", year: "1999" },
      { who: "R. S. Pierce", title: "Associative Algebras", year: "1982" },
      { who: "J. C. McConnell, J. C. Robson", title: "Noncommutative Noetherian Rings", year: "rev. ed. 2001" },
      { who: "I. Assem, D. Simson, A. Skowroński", title: "Elements of the Representation Theory of Associative Algebras, Vol. 1", year: "2006", note: "quivers" },
      { who: "P. Gille, T. Szamuely", title: "Central Simple Algebras and Galois Cohomology", year: "2nd ed. 2017" },
    ],
  },
};
