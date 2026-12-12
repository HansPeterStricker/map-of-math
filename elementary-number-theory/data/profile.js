// Profile of the area Elementary number theory (todo B255). Texts by hand; the lists of the profile (main concepts and theorems, open
// conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.ENT_PROFILE = {
  area: {
    about: "Divisibility and congruences in the integers (MSC 11A): primes and factorization, the residue rings ℤ/nℤ and " +
      "their unit groups, power residues and reciprocity, multiplicative arithmetic functions and continued fractions. " +
      "The methods are algebraic and combinatorial; analytic estimates for the distribution of the primes belong to 11N " +
      "in the folder of arithmetic geometry. A few sequences from 11B, such as the Fibonacci numbers, also stand here.",
    questions: [
      { text: "Which integers are prime, and how can the factorization of an integer into primes be found?", ref: "11A41, 11A51" },
      { text: "When does a congruence x<sup>k</sup> ≡ a (mod n) have a solution, and how many solutions does it have?", ref: "11A07, 11A15" },
      { text: "What is the structure of the unit group (ℤ/nℤ)<sup>×</sup>, for which n is it cyclic, and what is the order of a given residue?", ref: "11A07" },
      { text: "Which identities connect the arithmetic functions d(n), σ(n), φ(n) and μ(n), and which values do they take?", ref: "11A25" },
      { text: "How well do the convergents of a continued fraction approximate a real number, and when is the expansion periodic?", ref: "11A55" },
    ],
    thinking: [
      { tag: "reduction mod n", text: "Pass from ℤ to the finite ring ℤ/nℤ. An equation without a solution modulo some n has no solution in integers." },
      { tag: "Chinese remainders", text: "A problem modulo n splits into independent problems modulo the prime powers that divide n." },
      { tag: "Euclidean algorithm", text: "Division with remainder gives the greatest common divisor, the Bézout coefficients and the continued fraction in one recursion; it also yields unique factorization." },
      { tag: "orders in groups", text: "Lagrange's theorem in (ℤ/nℤ)<sup>×</sup> gives Fermat's little theorem and Euler's theorem; primitive roots make the group cyclic and turn multiplication into addition of indices." },
      { tag: "multiplicativity", text: "A multiplicative function is determined by its values at prime powers; Dirichlet convolution and Möbius inversion pass between a function and its divisor sums." },
      { tag: "reciprocity", text: "The Legendre symbol (p/q) is computed from (q/p); quadratic residue questions are reduced to smaller moduli." },
    ],
    origin: "Books VII to IX of Euclid's <i>Elements</i> (about 300 BC) contain the Euclidean algorithm, the infinitude of " +
      "the primes and the perfect numbers 2<sup>n−1</sup>(2<sup>n</sup> − 1) with 2<sup>n</sup> − 1 prime. Fermat stated " +
      "his little theorem in a letter of 1640; Euler proved it in 1736 and later generalized it with the totient function. " +
      "Lagrange proved Wilson's theorem and the periodicity of the continued fractions of quadratic irrationals. Gauss's " +
      "<i>Disquisitiones Arithmeticae</i> (1801) introduced the notation of congruences, proved the law of quadratic " +
      "reciprocity and made the scattered results into a theory.",
    events: [
      { year: 1640, text: "Fermat states his little theorem in a letter to Frénicle" },
      { year: 1763, text: "Euler introduces the totient function φ(n)" },
      { year: 1798, text: "Legendre, <i>Essai sur la théorie des nombres</i>: the Legendre symbol" },
      { year: 1801, text: "Gauss, <i>Disquisitiones Arithmeticae</i>: the notation of congruences" },
      { year: 1832, text: "Möbius introduces the inversion formula named after him" },
      { year: 1876, text: "Lucas proves that 2<sup>127</sup> − 1 is prime" },
    ],
    sources: [
      { who: "G. H. Hardy, E. M. Wright", title: "An Introduction to the Theory of Numbers", year: "6th ed. 2008", note: "revised by D. R. Heath-Brown and J. H. Silverman" },
      { who: "I. Niven, H. S. Zuckerman, H. L. Montgomery", title: "An Introduction to the Theory of Numbers", year: "5th ed. 1991" },
      { who: "K. Ireland, M. Rosen", title: "A Classical Introduction to Modern Number Theory", year: "2nd ed. 1990" },
      { who: "T. M. Apostol", title: "Introduction to Analytic Number Theory", year: "1976", note: "arithmetic functions" },
      { who: "C. F. Gauss", title: "Disquisitiones Arithmeticae", year: "1801" },
    ],
  },
};
