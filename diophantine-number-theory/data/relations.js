// Analogies with their home in Diophantine number theory (todo B178, data todo B316; model in graphs/CLAUDE.md, section 2.8;
// checked by tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.DIO_RELATIONS = {
  title: "Relations with their home in Diophantine number theory",
  relations: [
    { kind: "analogy", a: "dio:abc-conjecture", b: "fnt:mason-stothers",
      text: "For coprime polynomials a + b = c the Mason–Stothers theorem bounds the largest degree by the number of distinct roots of abc minus one; the abc conjecture is the counterpart for integers, with the logarithm in place of the degree and the logarithm of the radical in place of the number of distinct roots. The polynomial version is proved with derivatives, which have no counterpart over ℤ; for the integer version a disputed proof (Mochizuki, 2012) and an unconfirmed AI proof (OpenAI, December 2026) exist." },
    // B377.6 (2026-11-16): 6 relations transferred
    { kind: "generalization", from: "dio:jacobi-four-squares", to: "dio:lagrange-four-squares",
      text: "Jacobi's formula makes r<sub>4</sub>(n) eight times a non-empty divisor sum, so every n ≥ 1 has at least one representation as a sum of four squares." },
    { kind: "generalization", from: "dio:schmidt-subspace-theorem", to: "dio:roth-theorem",
      text: "The case n = 2 with the linear forms x − αy and y: the exceptional solutions lie on finitely many lines through the origin, which contain only finitely many reduced fractions p/q." },
    { kind: "generalization", from: "dio:schneider-lang", to: "dio:hermite-lindemann",
      text: "Insert f = (z, e<sup>z</sup>) over K = ℚ(α, e<sup>α</sup>): if α ≠ 0 and e<sup>α</sup> were both algebraic, the functions would take values in K at the infinitely many points kα." },
    { kind: "generalization", from: "dio:schneider-lang", to: "dio:gelfond-schneider",
      text: "Insert f = (e<sup>z</sup>, e<sup>βz</sup>) over K = ℚ(α, β, α<sup>β</sup>): if α<sup>β</sup> were algebraic, the functions would take values in K at the infinitely many points k log α." },
    { kind: "generalization", from: "dio:bombieri-schneider-lang", to: "dio:schneider-lang",
      text: "The case d = 1, in which an algebraic hypersurface of ℂ is a finite set of points." },
    { kind: "partial-result", from: "dio:darmon-granville", to: "dio:fermat-catalan-conjecture",
      text: "Finiteness of the coprime solutions for every fixed triple of exponents; the conjecture asks for finiteness over all triples together." },
    // B377.5 (2026-11-16): 14 relations collected, sources in reports/B377 2026-11-16 Relationen umsetzen/vorschlaege.json
    { kind: "partial-result", from: "dio:mihailescu-theorem", to: "dio:pillai-conjecture",
      text: "The case k = 1: the only solution of x<sup>a</sup> − y<sup>b</sup> = 1 is 3<sup>2</sup> − 2<sup>3</sup>, so there are finitely many." },
    { kind: "partial-result", from: "dio:tijdeman-catalan", to: "dio:pillai-conjecture",
      text: "Finiteness for k = 1, with an effective bound, before Mihăilescu determined the solution." },
    // B1341 (2026-12-16): Schanuel's conjecture is a theorem with a claimed proof since December 2026
    { kind: "generalization", from: "dio:schanuel-conjecture", to: "dio:lindemann-weierstrass",
      text: "The case of algebraic z<sub>1</sub>, …, z<sub>n</sub>: then the z<sub>i</sub> contribute nothing to the transcendence degree, and e<sup>z<sub>1</sub></sup>, …, e<sup>z<sub>n</sub></sup> are algebraically independent." },
    { kind: "partial-result", from: "dio:six-exponentials", to: "dio:four-exponentials-conjecture",
      text: "The weaker statement with a pair and a triple of ℚ-linearly independent numbers instead of two pairs." },
    { kind: "partial-result", from: "dio:fermat-last-theorem", to: "dio:beal-conjecture",
      text: "The case of equal exponents x = y = z = n: a solution with a common prime factor would give a coprime solution after dividing it out." },
    { kind: "partial-result", from: "ar:faltings-theorem", to: "dio:vojta-conjecture",
      text: "For a curve of genus at least 2, which is of general type, Vojta's conjecture with S empty predicts that the rational points are not Zariski dense, that is, finite; Faltings proved this." },
    { kind: "generalization", from: "dio:jacobi-two-squares", to: "dio:fermat-two-squares",
      text: "n = p prime with p ≡ 1 (mod 4): r<sub>2</sub>(p) = 8 > 0, and the eight representations differ only by order and signs." },
    { kind: "generalization", from: "dio:roth-theorem", to: "dio:thue-approximation",
      text: "For degree d ≥ 3 the exponent 2 + ε is at most d/2 + 1 + ε." },
    { kind: "generalization", from: "dio:lindemann-weierstrass", to: "dio:hermite-lindemann",
      text: "Two exponents α and 0: an algebraic value γ of e<sup>α</sup> would give e<sup>α</sup> − γe<sup>0</sup> = 0." },
    { kind: "generalization", from: "dio:hermite-lindemann", to: "dio:lindemann-pi-transcendental",
      text: "α = iπ, since e<sup>iπ</sup> = −1 is algebraic; so iπ and hence π are transcendental." },
    { kind: "generalization", from: "dio:hermite-lindemann", to: "dio:hermite-e-transcendental",
      text: "α = 1." },
    { kind: "generalization", from: "dio:baker-theorem", to: "dio:gelfond-schneider",
      text: "Two logarithms: the qualitative statement of Baker for n = 2 is the linear-independence form of Gelfond–Schneider." },
    { kind: "generalization", from: "dio:gelfond-schneider", to: "dio:gelfond-e-pi",
      text: "α = −1 and β = −i, since e<sup>π</sup> = (−1)<sup>−i</sup>." },
    { kind: "generalization", from: "dio:fermat-last-theorem", to: "dio:flt-exponent-3",
      text: "n = 3; a solution in non-zero integers gives one in positive integers after moving negative terms to the other side." },
    { kind: "generalization", from: "dio:fermat-last-theorem", to: "dio:flt-exponent-4",
      text: "n = 4; taking absolute values turns a solution in nonzero integers into a solution in positive integers." },
    // B410.5 (2026-11-16): analogy of the older model (polyfermat – fermat) with the new node dio:fermat-polynomials
    { kind: "analogy", a: "dio:fermat-last-theorem", b: "dio:fermat-polynomials",
      text: "The same equation a<sup>n</sup> + b<sup>n</sup> = c<sup>n</sup> over the integers and over the polynomial ring k[t] has no non-trivial solutions for n ≥ 3. Over k[t] the Mason–Stothers theorem, the counterpart of the abc conjecture, gives a proof of a few lines; over the integers the abc conjecture would give the statement only for all sufficiently large n, and the proof needed the modularity of elliptic curves." },
    // B602.5 (2026-11-22): relations of the older model at the transferred entries (plan B602.3, section 7, rows 23 to 25)
    { kind: "refutation", from: "dio:lind-reichardt-curve", to: "dio:hasse-principle-genus-one",
      text: "The curve 2y<sup>2</sup> = x<sup>4</sup> − 17 of genus 1 has points over ℝ and every ℚ<sub>p</sub>, but no rational point." },
    { kind: "refutation", from: "dio:selmer-cubic", to: "dio:hasse-principle-genus-one",
      text: "The plane cubic 3x<sup>3</sup> + 4y<sup>3</sup> + 5z<sup>3</sup> = 0, a curve of genus 1, has points over ℝ and every ℚ<sub>p</sub>, but no rational point." },
    { kind: "equivalence", a: "dio:abc-conjecture", b: "ar:modified-szpiro-conjecture", who: "Oesterlé", year: 1988,
      text: "abc implies the modified Szpiro conjecture through c<sub>4</sub><sup>3</sup> − c<sub>6</sub><sup>2</sup> = 1728Δ; conversely the Frey curve y<sup>2</sup> = x(x − a)(x + b) has invariants determined by a, b, c and conductor bounded by rad(abc)." },
    // B602.5 P5.Z (2026-11-22): relation of the older model (plan B602, section 7, row 48)
    { kind: "partial-result", from: "dio:hasse-minkowski", to: "ag:colliot-thelene-conjecture",
      text: "The case of smooth projective quadrics: the Hasse principle and weak approximation hold for them, so the Brauer–Manin set is all of X(𝔸<sub>K</sub>) and equals the closure of X(K)." },
  ],
  subareaAnalogies: [
    // B1389.2 (2026-12-17): Vojta's dictionary; the pair dio:roth-theorem – ana:nevanlinna-second-main-theorem moved here from
    // relations. Further rows need ends in other areas (Weil height and product formula, Cartan's second main theorem and
    // Schmidt's subspace theorem, Griffiths' conjecture and Vojta's conjecture) and are not entered
    {
      id: "vojta-dictionary",
      name: "Vojta's dictionary",
      text: "Vojta's dictionary between Diophantine approximation and Nevanlinna's theory of value distribution: an infinite set of rational or algebraic points corresponds to a non-constant meromorphic function, the height of a point to the characteristic T(r, f), the approximation of given numbers at the places in a finite set S to the proximity function and the remaining places to the counting function. Theorems on one side then read as theorems on the other; the dictionary predicts Diophantine statements from known analytic ones, most of them open, such as Vojta's conjecture.",
      subareas: ["dio|11J", "ana|30D"],
      refs: [{ work: "Vojta1987" }],
      pairs: [
        { a: "dio:naive-height", b: "ana:nevanlinna-characteristic",
          text: "The height of a rational or algebraic number measures its arithmetic size as the characteristic T(r, f) measures the growth of a meromorphic function; a point of large height corresponds to the values of f on a circle of large radius r. As T(r, f) is the sum of the proximity and the counting function, the logarithmic height is the sum of local terms over all places." },
        { a: "dio:roth-theorem", b: "ana:nevanlinna-second-main-theorem",
          text: "Vojta's dictionary between Diophantine approximation and value distribution theory matches an infinite set of algebraic points with a non-constant meromorphic function, the height h(x) with the characteristic T(r, f), the approximation of a fixed number α at the places in S with the proximity function m(r, a), and the remaining places with the counting function. In this dictionary Roth's theorem, which bounds the approximation term at α by (2 + ε)·h(x) for all but finitely many x, corresponds to the second main theorem, which bounds the sum of the proximity functions of q distinct values by 2·T(r, f) up to an error term outside an exceptional set; in both cases the 2 is the degree of the anticanonical divisor of the projective line. The analogy was noted by Osgood (1981) and worked out by Vojta (1987); Vojta's conjecture is the counterpart of the second main theorem in higher dimension.",
          refs: [{ work: "Vojta1987" }] },
        { a: "dio:siegel-integral-points", b: "ana:little-picard",
          text: "A non-constant entire function omits at most one value, so a holomorphic map from ℂ to the projective line without three points is constant; correspondingly the projective line without three points, and every affine curve of genus at least 1, has only finitely many integral points (Siegel). Picard's theorem follows from the second main theorem; Siegel's theorem is proved by Diophantine approximation of the Thue–Siegel–Roth kind, for genus at least 1 together with the weak Mordell–Weil theorem, and the second main theorem and Roth's theorem correspond to each other in the dictionary." },
      ],
    },
  ],
};
