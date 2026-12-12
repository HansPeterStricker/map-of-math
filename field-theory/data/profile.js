// Profile of the area Field theory (todo B255). Texts by hand; the lists of the profile (main concepts and theorems, open
// conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.FT_PROFILE = {
  area: {
    about: "Fields and polynomials without Galois theory, which is an area of its own here (12F). The area covers MSC 12 " +
      "without 12F and adds 11T: fields, their homomorphisms and polynomials over them (12E), real and ordered fields " +
      "(12D), homological methods (12G), differential and difference algebra (12H), valued and topological fields " +
      "(12J), connections with logic (12L), and finite fields with their polynomials and character sums (11T).",
    questions: [
      { text: "Which polynomials over a given field are irreducible, and where do their roots lie; over ℝ, how many real roots does a polynomial have?", ref: "12E, 12D" },
      { text: "Which fields can be ordered, and which elements are sums of squares?", ref: "12D" },
      { text: "How many irreducible polynomials of degree n are there over a finite field, and how are the values of a polynomial or a character distributed over it?", ref: "11T" },
      { text: "Which valuations does a field have, and when does a factorization over the residue field lift to the completion?", ref: "12J" },
      { text: "When can a linear differential equation be solved by quadratures, exponentials and algebraic functions?", ref: "12H" },
    ],
    thinking: [
      { tag: "adjoining roots", text: "A field in which an irreducible polynomial f has a root is built as K[x]/(f) (Kronecker); degrees multiply in towers of fields." },
      { tag: "characteristic p", text: "In characteristic p the map x ↦ x<sup>p</sup> is a homomorphism; the structure of finite fields and the phenomena of inseparability come from it." },
      { tag: "orderings", text: "An ordering is determined by its set of positive elements. Real closed fields behave like ℝ: a first-order statement about ℝ holds in every real closed field (Tarski)." },
      { tag: "valuations", text: "A valuation measures divisibility by a prime element; completion, Hensel's lemma and Newton polygons give the valuations of the roots of a polynomial." },
      { tag: "counting over 𝔽<sub>q</sub>", text: "Solutions of equations over a finite field are counted with characters, Gauss sums and Jacobi sums." },
      { tag: "derivations", text: "Functions are treated as elements of a field with a derivation; whether a differential equation can be solved becomes a question about field extensions." },
    ],
    origin: "Fields appear as a concept with Dedekind (1871, Körper) and with Weber's axiomatic definition (1893). " +
      "Steinitz's <i>Algebraische Theorie der Körper</i> (1910) classified fields by characteristic and transcendence " +
      "degree and proved the existence of algebraic closures. Finite fields go back to Galois (1830) and were classified " +
      "by Moore (1893). Hensel's p-adic numbers (1897) and Kürschák's valuations (1913) began the theory of valued fields; " +
      "Artin and Schreier founded the theory of real fields in 1927, and Artin used it to solve Hilbert's seventeenth " +
      "problem. Ritt and later Kolchin developed differential algebra from the 1930s.",
    events: [
      { year: 1871, text: "Dedekind introduces the term Körper" },
      { year: 1893, text: "Weber gives an axiomatic definition of a field" },
      { year: 1910, text: "Steinitz, <i>Algebraische Theorie der Körper</i>" },
      { year: 1913, text: "Kürschák introduces valuations on arbitrary fields" },
      { year: 1932, text: "Ritt, <i>Differential Equations from the Algebraic Standpoint</i>" },
    ],
    sources: [
      { who: "S. Lang", title: "Algebra", year: "3rd ed. 2002" },
      { who: "R. Lidl, H. Niederreiter", title: "Finite Fields", year: "2nd ed. 1997", note: "11T" },
      { who: "A. J. Engler, A. Prestel", title: "Valued Fields", year: "2005", note: "12J" },
      { who: "J. Bochnak, M. Coste, M.-F. Roy", title: "Real Algebraic Geometry", year: "1998", note: "12D" },
      { who: "M. van der Put, M. F. Singer", title: "Galois Theory of Linear Differential Equations", year: "2003", note: "12H" },
      { who: "M. D. Fried, M. Jarden", title: "Field Arithmetic", year: "4th ed. 2023", note: "12L" },
    ],
  },
};
