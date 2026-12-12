// Profile of the area Diophantine number theory (todo B255). Texts by hand; the lists of the profile (main concepts and theorems, open
// conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.DIO_PROFILE = {
  area: {
    about: "Integer and rational solutions of polynomial equations (MSC 11D), quadratic forms over ℤ and ℚ and the " +
      "numbers they represent (11E), lattices and the geometry of numbers (11H), and the approximation of real numbers " +
      "by rationals together with transcendence (11J). In all four classes one looks for integer points that satisfy an " +
      "equation or an inequality and asks how many there are and how large they can be.",
    questions: [
      { text: "Does a given Diophantine equation have integer or rational solutions, finitely or infinitely many, and can their size be bounded effectively?", ref: "11D" },
      { text: "Which integers does a quadratic form represent, and in how many ways?", ref: "11E" },
      { text: "When does solvability over ℝ and modulo every prime power imply an integer or rational solution (Hasse principle)?", ref: "11D, 11E" },
      { text: "How dense can a lattice packing of balls be, and how short is the shortest nonzero vector of a lattice of given covolume?", ref: "11H" },
      { text: "How well can a real number be approximated by rationals, and is it algebraic or transcendental?", ref: "11J" },
    ],
    thinking: [
      { tag: "local conditions", text: "Solvability over ℝ and modulo every prime power is necessary for an integer solution; for quadratic forms over ℚ it is also sufficient (Hasse–Minkowski)." },
      { tag: "descent", text: "From a solution construct a smaller one, so that a minimal solution cannot exist, or reduce all solutions to finitely many." },
      { tag: "convex bodies", text: "A symmetric convex body of large volume contains a nonzero lattice point (Minkowski); this gives small solutions of linear and quadratic inequalities." },
      { tag: "reduction theory", text: "Every class of forms or lattices has a reduced representative; since there are only finitely many reduced ones, class numbers are finite." },
      { tag: "auxiliary polynomials", text: "Transcendence and approximation proofs construct a polynomial or function with many zeros of high order (Siegel's lemma) and then show that it cannot vanish too often." },
      { tag: "linear forms in logarithms", text: "Lower bounds for |b<sub>1</sub> log α<sub>1</sub> + … + b<sub>n</sub> log α<sub>n</sub>| (Baker) bound the solutions of Thue equations, S-unit equations and related equations effectively." },
    ],
    origin: "Diophantus of Alexandria studied rational solutions of polynomial equations in his <i>Arithmetica</i>, " +
      "probably in the third century AD; Fermat's notes in his copy of it started the modern subject. Lagrange proved the " +
      "four-square theorem (1770) and, with Gauss's <i>Disquisitiones Arithmeticae</i> (1801), began the theory of binary " +
      "quadratic forms. Minkowski's <i>Geometrie der Zahlen</i> (1896) connected lattices with convex bodies. Liouville " +
      "constructed the first transcendental numbers (1844), Hermite (1873) and Lindemann (1882) proved the transcendence of " +
      "e and π, and Thue (1909) and Siegel (1929) applied approximation to equations. Baker's bounds for linear forms in " +
      "logarithms (from 1966) made many of these finiteness results effective.",
    events: [
      { year: 1621, text: "Bachet publishes a Greek–Latin edition of the <i>Arithmetica</i> of Diophantus" },
      { year: 1670, text: "Samuel de Fermat publishes the <i>Arithmetica</i> with his father's notes" },
      { year: 1896, text: "Minkowski, <i>Geometrie der Zahlen</i>" },
      { year: 1900, text: "Hilbert's problems: the seventh on transcendence, the tenth on Diophantine equations" },
      { year: 1982, text: "Lenstra, Lenstra and Lovász: the LLL algorithm for reduced lattice bases" },
    ],
    sources: [
      { who: "L. J. Mordell", title: "Diophantine Equations", year: "1969", note: "11D" },
      { who: "J. W. S. Cassels", title: "Rational Quadratic Forms", year: "1978", note: "11E" },
      { who: "J. W. S. Cassels", title: "An Introduction to the Geometry of Numbers", year: "1959", note: "11H" },
      { who: "J. H. Conway, N. J. A. Sloane", title: "Sphere Packings, Lattices and Groups", year: "3rd ed. 1999", note: "11H" },
      { who: "W. M. Schmidt", title: "Diophantine Approximation", year: "1980", note: "Lecture Notes in Math. 785; 11J" },
      { who: "A. Baker", title: "Transcendental Number Theory", year: "1975", note: "11J" },
    ],
  },
};
