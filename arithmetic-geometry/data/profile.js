// Profile of the area Arithmetic geometry (todo B255). Texts by hand; the lists of the profile (main concepts and theorems, open
// conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
// Taken from the entry "ar" of graphs/skizzen/area-profile-texts.js and checked.
window.AR_PROFILE = {
  area: {
    about: "The integers and the primes studied through analytic and geometric objects attached to them: zeta and " +
      "L-functions, modular forms and automorphic representations, and elliptic curves and other varieties over number " +
      "fields (MSC 11F, 11G, 11M). In this landscape the area also holds multiplicative number theory (11N), the " +
      "distribution of the primes, because its main tool, the analytic continuation of L-functions, is the same.",
    questions: [
      { text: "How are the primes distributed, among all integers and in arithmetic progressions, and how small can the error term be made?", ref: "11N, 11M" },
      { text: "Where do the zeros of ζ(s) and of other L-functions lie, and what do their orders at special points say?", ref: "11M" },
      { text: "Which rational points does a curve or variety over a number field have: none, finitely many, or a finitely generated group of which rank?", ref: "11G" },
      { text: "Which L-functions of Galois representations and of varieties are L-functions of modular forms or automorphic representations?", ref: "11F, 11G" },
    ],
    thinking: [
      { tag: "Euler products", text: "Arithmetic data are packed into a Dirichlet series with an Euler product; analytic properties (continuation, poles, zero-free regions) become arithmetic statements." },
      { tag: "local–global", text: "An object is studied at every prime p (reduction mod p, p-adic numbers) and at ∞; the local data (local factors L<sub>p</sub>, conductor) are then put together." },
      { tag: "heights and descent", text: "A height measures the arithmetic size of a rational point. There are only finitely many points of bounded height; together with a descent this gives finiteness theorems." },
      { tag: "Galois representations", text: "The absolute Galois group of ℚ acts on torsion points and on cohomology. The traces of Frobenius a<sub>p</sub> are compared with the Fourier coefficients of modular forms." },
      { tag: "sieves and averages", text: "Sets of primes are estimated through what is known on average over many moduli (Bombieri–Vinogradov); the parity problem limits what a sieve alone can give." },
    ],
    origin: "Euler's product formula for ζ(s) (1737) and Dirichlet's L-functions for primes in arithmetic progressions " +
      "(1837) began the analytic side; Riemann (1859) made ζ(s) a function of a complex variable and tied the primes to its " +
      "zeros, and Hadamard and de la Vallée Poussin proved the prime number theorem in 1896. The geometric side starts with " +
      "Poincaré's chord-and-tangent law on cubic curves (1901), Mordell's theorem (1922) and Weil's thesis (1928). Hecke " +
      "connected modular forms with Euler products in the 1930s. From the 1960s the conjectures of Birch and Swinnerton-Dyer " +
      "and of Langlands joined the two sides; Faltings (1983), Wiles and Taylor–Wiles (1995) and Breuil–Conrad–Diamond–Taylor " +
      "(2001) proved central cases.",
    events: [
      { year: 1901, text: "Poincaré: chord-and-tangent law on cubic curves" },
      { year: 1928, text: "Weil's thesis: Mordell's theorem for Jacobians of curves over number fields" },
      { year: 1937, text: "Hecke operators and Euler products of modular forms" },
      { year: 1974, text: "Deligne: Weil conjectures, Ramanujan's conjecture for τ(n)" },
      { year: 1995, text: "Wiles, Taylor–Wiles: semistable modularity, Fermat" },
    ],
    sources: [
      { who: "J. H. Silverman", title: "The Arithmetic of Elliptic Curves", year: "2nd ed. 2009", note: "11G" },
      { who: "F. Diamond, J. Shurman", title: "A First Course in Modular Forms", year: "2005", note: "11F" },
      { who: "H. Davenport", title: "Multiplicative Number Theory", year: "3rd ed. 2000", note: "11M, 11N" },
      { who: "H. Iwaniec, E. Kowalski", title: "Analytic Number Theory", year: "2004", note: "11M, 11N" },
      { who: "M. Hindry, J. H. Silverman", title: "Diophantine Geometry: An Introduction", year: "2000", note: "heights, Faltings" },
      { who: "S. Gelbart", title: "An elementary introduction to the Langlands program", year: "Bull. AMS 10 (1984)", note: "survey" },
    ],
  },
};
