// Profile of the area Algebraic number theory (todo B255). Texts by hand; the lists of the profile (main concepts and theorems, open
// conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.ANT_PROFILE = {
  area: {
    about: "Finite extensions of ℚ and their rings of integers (MSC 11R), and the local fields ℚ<sub>p</sub> and their " +
      "finite extensions (11S). Unique factorization into irreducible elements fails in general; it is replaced by unique " +
      "factorization of ideals, and the class group and the unit group measure the difference. Class field theory " +
      "describes the abelian extensions of a number field or local field by data of the field itself.",
    questions: [
      { text: "How does a rational prime p factor into prime ideals in the ring of integers of a number field, and which primes ramify?", ref: "11R, 11S" },
      { text: "How large is the class group, what is its structure, and when is the ring of integers a principal ideal domain?", ref: "11R29" },
      { text: "What is the structure of the unit group of the ring of integers, and how large is its regulator?", ref: "11R27" },
      { text: "Which abelian extensions does a number field have, and how are they described by its ideals or ideles?", ref: "11R37" },
      { text: "How do class groups and units change along a tower of fields such as the cyclotomic ℤ<sub>p</sub>-extension?", ref: "11R23" },
    ],
    thinking: [
      { tag: "ideals", text: "Work with ideals instead of elements: in a Dedekind domain every nonzero ideal is a product of prime ideals in a unique way." },
      { tag: "local–global", text: "Complete at each place to obtain ℝ, ℂ or a finite extension of ℚ<sub>p</sub>; questions are answered locally and the answers are put together with adeles and ideles." },
      { tag: "geometry of numbers", text: "Embed the ring of integers as a lattice in ℝ<sup>n</sup>; Minkowski's theorem on convex bodies gives the finiteness of the class number and Dirichlet's unit theorem." },
      { tag: "decomposition groups", text: "The Galois group acts on the primes above p; the decomposition group, the inertia group and the Frobenius element record how p splits." },
      { tag: "zeta functions", text: "The Dedekind zeta function encodes the splitting of all primes; its residue at s = 1 contains the class number and the regulator." },
    ],
    origin: "Attempts to prove Fermat's last theorem and higher reciprocity laws led Kummer in the 1840s to ideal numbers " +
      "in cyclotomic fields. Dedekind (1871) and Kronecker turned them into a theory of ideals and of algebraic number " +
      "fields. Hilbert's <i>Zahlbericht</i> (1897) summarized the theory and set out the program of class field theory, " +
      "which Takagi (1920) and Artin (reciprocity law, 1927) carried out. Hensel introduced the p-adic numbers (1897), " +
      "Chevalley the ideles (1936); Tate's thesis (1950) and the cohomological treatment by Artin and Tate gave the theory " +
      "its present form. Iwasawa began the study of ℤ<sub>p</sub>-extensions in the late 1950s.",
    events: [
      { year: 1847, text: "Kummer: ideal numbers in cyclotomic fields" },
      { year: 1871, text: "Dedekind introduces ideals (supplement to Dirichlet's lectures on number theory)" },
      { year: 1897, text: "Hilbert, <i>Die Theorie der algebraischen Zahlkörper</i> (the Zahlbericht)" },
      { year: 1897, text: "Hensel introduces the p-adic numbers" },
      { year: 1936, text: "Chevalley introduces the ideles" },
      { year: 1950, text: "Tate's thesis: Fourier analysis on adeles and Hecke L-functions" },
    ],
    sources: [
      { who: "J. Neukirch", title: "Algebraic Number Theory", year: "1999" },
      { who: "D. A. Marcus", title: "Number Fields", year: "2nd ed. 2018" },
      { who: "J.-P. Serre", title: "Local Fields", year: "1979", note: "French original 1962; 11S" },
      { who: "J. W. S. Cassels, A. Fröhlich (eds.)", title: "Algebraic Number Theory", year: "2nd ed. 2010", note: "class field theory" },
      { who: "L. C. Washington", title: "Introduction to Cyclotomic Fields", year: "2nd ed. 1997", note: "cyclotomic fields, Iwasawa theory" },
      { who: "D. A. Cox", title: "Primes of the Form x<sup>2</sup> + ny<sup>2</sup>", year: "3rd ed. 2022", note: "class field theory through an example" },
    ],
  },
};
