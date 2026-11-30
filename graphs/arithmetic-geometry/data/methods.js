// Proof methods with their home in arithmetic-geometry/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js arithmetic-geometry.
//
// Fields of a method:
//   id, name     identifier (unique in this file) and English name
//   size         "tool" (a large tool that carries whole proofs or theories) or "step" (a small recurring step)
//   importance   1 to 5, for the whole of mathematics (skill 20-rating-importance, section 2.4)
//   subarea, field, msc, msc5   classification as for theorems (subarea: a subarea key of this folder)
//   text         what the method does and when it applies; synonyms
//   example      a typical theorem proved with the method ("<prefix>:<id>")
//   justifiedBy  theorems that prove that the method is correct (optional)
//   uses         concepts the method needs (optional)
//   year, who    first use or first systematic use (optional)
// The proofs that apply a method name it in their field `methods` (data/theorem-graph.js; assigned in a later step).
// References from other folders: "ar:<id>". Rated from memory, not checked by a specialist.
window.AR_METHODS = {
  title: "Proof methods of arithmetic geometry and analytic number theory",
  methods: [
    { id: "sieve-method", name: "Sieve methods", size: "tool", importance: 4, complexity: 3, subarea: "11N", field: [11], msc: ["11N"], msc5: "11N35",
      text: "Counts the numbers in a set that are free of small prime factors by inclusion–exclusion, truncated and weighted so that the error terms stay under control (Brun, Selberg, large sieve). Gives upper bounds for twin primes, almost-primes and, combined with other methods, bounded gaps between primes.",
      example: "ar:bombieri-vinogradov", justifiedBy: ["co:inclusion-exclusion"],
      year: 1915, yearNote: "Selberg (1947) introduced his sieve.",
      people: ["viggo-brun"] },
    { id: "dirichlet-series-method", name: "Analytic method with L-functions", size: "tool", importance: 3, complexity: 4, subarea: "11M", field: [11], msc: ["11M", "11N"], msc5: "11M06",
      text: "Encodes an arithmetic sequence in a Dirichlet series, continues it analytically and reads off the distribution of the sequence from poles and zeros by contour integration or Tauberian theorems. Dirichlet's method for primes in progressions; the prime number theorem and the Chebotarev density theorem follow it.",
      example: "ar:dirichlet-primes-in-progressions",
      justifiedBy: ["ar:perron-formula"],
      year: 1837,
      people: ["peter-gustav-lejeune-dirichlet"] },
    { id: "descent-via-isogeny", name: "Descent and heights", size: "tool", importance: 2, complexity: 4, subarea: "11G", field: [11], msc: ["11G"], msc5: "11G05",
      text: "Proves that a group of rational points is finitely generated in two steps: finiteness of A(K)/nA(K) through Galois cohomology and Selmer groups (weak Mordell–Weil), then a height that decreases under division by n. The modern form of Fermat's infinite descent.",
      example: "ar:mordell-weil",
      justifiedBy: ["ar:descent-theorem"],
      uses: ["ar:weil-height", "ar:mordell-weil-group"],
      year: 1922,
      people: ["louis-j-mordell", "andre-weil"] },
    { id: "modularity-lifting-method", name: "Modularity lifting", size: "tool", importance: 2, complexity: 5, subarea: "11F", field: [11], msc: ["11F"], msc5: "11F80",
      text: "Proves that a Galois representation comes from a modular form by identifying a universal deformation ring with a Hecke algebra (R = T), using auxiliary primes to patch the comparison. The method of the proof of Fermat's last theorem and of most later modularity results.",
      example: "ar:modularity-theorem",
      justifiedBy: ["ar:modularity-lifting"],
      year: 1995, tags: { "abel-prize": [2016] },
      people: ["andrew-wiles", "richard-taylor"] },
    { id: "heegner-point-method", name: "Heegner points and Euler systems", size: "tool", importance: 2, complexity: 5, subarea: "11G", field: [11], msc: ["11G"], msc5: "11G05",
      text: "Uses a norm-compatible family of special points or cohomology classes to bound Selmer groups; combined with the Gross–Zagier formula it proves the conjecture of Birch and Swinnerton-Dyer in analytic rank 0 and 1.",
      example: "ar:kolyvagin",
      uses: ["ar:heegner-point"],
      year: 1988,
      people: ["victor-kolyvagin"] },
    { id: "theta-mellin-method", name: "Theta series and Mellin transform", size: "tool", importance: 3, complexity: 4, subarea: "11M", field: [11], msc: ["11M", "11F"], msc5: "11M06",
      text: "Writes an L-function, completed by Gamma factors, as the Mellin transform of a theta series or modular form; the transformation law of the theta series under t ↦ 1/t (Poisson summation) gives analytic continuation and the functional equation, and its constant term gives the poles and residues. Riemann's second proof for ζ, extended by Hecke.",
      example: "ar:zeta-functional-equation",
      justifiedBy: ["ar:theta-transformation"],
      year: 1859, yearNote: "Hecke (1917) extended the method.",
      people: ["bernhard-riemann"] },
    { id: "eisenstein-congruences", name: "Eisenstein congruences", size: "tool", importance: 2, complexity: 5, subarea: "11F", field: [11], msc: ["11F", "11R"], msc5: "11F33",
      text: "Finds a cusp form congruent modulo p to an Eisenstein series and uses its Galois representation, which is reducible modulo p, to construct unramified extensions or rational torsion. Ribet's converse to Herbrand's theorem, Mazur's Eisenstein ideal, the main conjecture of Iwasawa theory and the Brumer–Stark conjecture.",
      example: "ant:herbrand-ribet",
      justifiedBy: ["ar:galois-representations-modular-forms"],
      year: 1976, yearNote: "Mazur (1977) used the method systematically.",
      people: ["ken-ribet"] },
    // ------------------------------------------------------------ B663.3 (23 November 2026): notions named in the citations of the Wolf and Shaw prizes
    { id: "selberg-sieve", name: "Selberg sieve", size: "tool", importance: 3, complexity: 3, subarea: "11N", field: [11], msc: ["11N"], msc5: "11N35",
      text: "An upper bound sieve, also called the Λ<sup>2</sup> sieve. For real weights λ<sub>d</sub> on the square-free d below a level D whose prime factors all lie below z, with λ<sub>1</sub> = 1, the square (Σ<sub>d | n</sub> λ<sub>d</sub>)<sup>2</sup> is non-negative for every n and equals 1 when n has no prime factor below z, so its sum over a set majorizes the number of elements free of small prime factors; Selberg chooses the λ<sub>d</sub> that minimize the resulting quadratic form. It gives the Brun–Titchmarsh inequality, upper bounds of the right order for twin primes and, in the multidimensional form of Maynard and Tao, bounded gaps between primes.",
      example: "ar:brun-titchmarsh",
      year: 1947, tags: { "fields-medal": [1950], "wolf-prize": [1986] }, yearNote: "Selberg, An elementary method in the theory of primes, Norske Vid. Selsk. Forh. (Trondheim) 19 (1947).",
      people: ["atle-selberg"] },
    { id: "affine-sieve", name: "Affine sieve", size: "tool", importance: 2, complexity: 5, subarea: "11N", field: [11, 20, 22], msc: ["11N", "20G", "22E"], msc5: "11N35",
      text: "Applies a combinatorial sieve to an orbit 𝒪 = Γv of a finitely generated subgroup Γ of GL<sub>n</sub>(ℤ), possibly of infinite index (a thin group), to find points at which a polynomial f takes values with few prime factors. The level of distribution comes from a uniform spectral gap of the Cayley graphs of Γ modulo square-free q (expansion, Bourgain–Gamburd); the conclusion is that the points of 𝒪 at which f has at most r prime factors, for some r depending on 𝒪 and f, are Zariski dense in the Zariski closure of 𝒪. Applications include almost prime curvatures in integral Apollonian circle packings.",
      justifiedBy: ["sieve-fundamental-lemma"],
      uses: ["level-of-distribution"],
      year: 2006, tags: { "shaw-prize": [2024] }, yearNote: "Bourgain, Gamburd and Sarnak, C. R. Acad. Sci. Paris 343 (2006) and Invent. Math. 179 (2010); Salehi Golsefidy and Sarnak (2013) for general Zariski dense Γ.",
      people: ["jean-bourgain", "alex-gamburd", "peter-sarnak"] },
  ],
};
