// Profile of the area Number theory: other topics (todo B255). Texts by hand; the lists of the profile (main concepts and theorems, open
// conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.FNT_PROFILE = {
  area: {
    about: "Four classes of number theory that no other folder holds: polynomials and matrices over ℤ (MSC 11C), " +
      "sequences modulo 1, normal numbers and probabilistic number theory (11K), exponential and character sums (11L), " +
      "and computational number theory with primality tests, factoring and discrete logarithms (11Y). The name of the area " +
      "says only that these classes are collected here; they share many estimates of sums over integers.",
    questions: [
      { text: "When is a sequence such as (nα) or (n<sup>2</sup>α) equidistributed modulo 1, and how fast does its discrepancy decrease?", ref: "11K" },
      { text: "For which real numbers do all digit blocks occur with the expected frequency, and how are the partial quotients of the continued fraction of a typical number distributed?", ref: "11K" },
      { text: "How much cancellation is there in exponential sums, character sums and Kloosterman sums?", ref: "11L" },
      { text: "How fast can one decide whether n is prime, factor n, or compute a discrete logarithm?", ref: "11Y" },
      { text: "Which integer polynomials have small Mahler measure (Lehmer's problem)?", ref: "11C" },
    ],
    thinking: [
      { tag: "Weyl's criterion", text: "A sequence is equidistributed modulo 1 if and only if its exponential sums (1/N) Σ e(hx<sub>n</sub>) tend to 0 for every integer h ≠ 0; the question becomes an estimate of sums." },
      { tag: "differencing", text: "Squaring a sum and shifting the variable lowers the degree of a polynomial phase (Weyl, van der Corput); repeated differencing reduces Weyl sums to geometric sums." },
      { tag: "complete sums", text: "Incomplete character sums are compared with complete sums over ℤ/pℤ; complete sums are bounded with the Riemann hypothesis for curves over finite fields (Weil)." },
      { tag: "metric theory", text: "A property is proved for almost every real number with respect to Lebesgue measure, often with the Borel–Cantelli lemma or the ergodic theory of the Gauss map." },
      { tag: "probabilistic models", text: "Divisibility by different primes behaves like independent events; the Erdős–Kac theorem makes this precise for the number of prime factors." },
      { tag: "smooth numbers", text: "Factoring and index calculus algorithms collect many numbers that factor over a small factor base and combine them by linear algebra." },
    ],
    origin: "Gauss determined the sign of the quadratic Gauss sum (published 1811) and stated the limiting distribution " +
      "of the partial quotients of continued fractions, which Kuzmin proved in 1928. Borel introduced normal numbers in " +
      "1909, and Weyl's paper of 1916 founded the theory of equidistribution modulo 1. Kloosterman introduced his sums in " +
      "1926, Vinogradov developed his method for Weyl sums in the 1930s, and Weil (1948) bounded Kloosterman sums through " +
      "the Riemann hypothesis for curves. Computational number theory became a field of its own with computers and " +
      "public-key cryptography: probabilistic primality tests (Solovay–Strassen, Miller, Rabin, 1976 to 1980), the " +
      "quadratic sieve (early 1980s), the number field sieve (around 1990) and the deterministic polynomial-time test of " +
      "Agrawal, Kayal and Saxena (2002).",
    events: [
      { year: 1916, text: "Weyl, <i>Über die Gleichverteilung von Zahlen mod. Eins</i>" },
      { year: 1976, text: "Diffie and Hellman base key exchange on the discrete logarithm" },
      { year: 1977, text: "Rivest, Shamir and Adleman: the RSA cryptosystem, based on factoring" },
      { year: 1990, text: "The ninth Fermat number is factored with the number field sieve" },
      { year: 2009, text: "Factorization of RSA-768, a 232-digit number" },
    ],
    sources: [
      { who: "L. Kuipers, H. Niederreiter", title: "Uniform Distribution of Sequences", year: "1974", note: "11K" },
      { who: "A. Ya. Khinchin", title: "Continued Fractions", year: "English ed. 1964", note: "metric theory, 11K" },
      { who: "S. W. Graham, G. Kolesnik", title: "Van der Corput's Method of Exponential Sums", year: "1991", note: "11L" },
      { who: "H. Iwaniec, E. Kowalski", title: "Analytic Number Theory", year: "2004", note: "11L" },
      { who: "R. Crandall, C. Pomerance", title: "Prime Numbers: A Computational Perspective", year: "2nd ed. 2005", note: "11Y" },
      { who: "H. Cohen", title: "A Course in Computational Algebraic Number Theory", year: "1993", note: "11Y" },
    ],
  },
};
