// Profile of the area Several complex variables (todo B255). Texts by hand; the lists of the profile (main concepts and
// theorems, open conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.SCV_PROFILE = {
  area: {
    about: "Holomorphic functions of several complex variables and the spaces on which they are defined: complex manifolds " +
      "and complex analytic spaces. Unlike in one variable, not every open set is the natural domain of a holomorphic " +
      "function; the shape of the domain, sheaves of holomorphic functions and their cohomology are central. The folder " +
      "covers MSC 32, including compact complex and Kähler manifolds and hyperbolicity.",
    questions: [
      { text: "Which domains in ℂ<sup>n</sup> are domains of holomorphy, that is, the natural domain of existence of some holomorphic function?", ref: "32D, 32T" },
      { text: "When can local holomorphic data, such as the data of a Cousin problem or local sections of a sheaf, be patched to global ones?", ref: "32E, 32L" },
      { text: "What does an analytic set look like near a singular point?", ref: "32B, 32S" },
      { text: "Which compact complex manifolds can be embedded in projective space, and what do vanishing theorems for cohomology say about them?", ref: "32J, 32L, 32Q" },
      { text: "When does a complex manifold admit no nonconstant holomorphic map from ℂ, and how is this related to its curvature?", ref: "32Q" },
    ],
    thinking: [
      { tag: "Hartogs extension", text: "Holomorphic functions of several variables extend across compact holes; the geometry of the boundary (pseudoconvexity) decides how far a function can be extended." },
      { tag: "sheaves and cohomology", text: "A global problem is formulated as the vanishing of a cohomology group of a coherent analytic sheaf. On Stein spaces all higher cohomology of coherent sheaves vanishes (Cartan's Theorem B)." },
      { tag: "∂̄-equation", text: "Global holomorphic objects are built by solving ∂̄u = f with L<sup>2</sup> estimates and plurisubharmonic weights." },
      { tag: "local algebra", text: "Weierstrass preparation reduces a germ of a holomorphic function to a polynomial in one variable. The ring 𝒪<sub>n</sub> of germs is Noetherian and factorial, so local analytic geometry becomes commutative algebra." },
      { tag: "positivity and curvature", text: "Positive line bundles and metrics with curvature conditions give vanishing theorems, embeddings into projective space and hyperbolicity." },
    ],
    origin: "Weierstrass studied power series in several variables and proved his preparation theorem in the 19th century. " +
      "Hartogs (1906) found that holomorphic functions of several variables extend across compact sets, and E. E. Levi " +
      "(1910) found the condition on the boundary now called pseudoconvexity. Oka solved the Cousin problems and the Levi " +
      "problem in a series of papers from 1936 to 1953. H. Cartan and Serre recast Oka's results in the language of " +
      "coherent sheaves in the early 1950s, and Stein (1951) introduced the manifolds named after him. Kodaira's vanishing " +
      "and embedding theorems (1953–1954) and Hörmander's L<sup>2</sup> method for ∂̄ (1965) connected the area with " +
      "algebraic geometry and partial differential equations.",
    events: [
      { year: 1910, text: "E. E. Levi introduces the Levi form and the condition later called pseudoconvexity" },
      { year: 1934, text: "Behnke and Thullen: Theorie der Funktionen mehrerer komplexer Veränderlichen, survey of the classical theory" },
      { year: 1936, text: "Oka publishes the first paper of his series Sur les fonctions analytiques de plusieurs variables" },
      { year: 1951, text: "Stein introduces holomorphically complete manifolds, now called Stein manifolds" },
    ],
    sources: [
      { who: "L. Hörmander", title: "An Introduction to Complex Analysis in Several Variables", year: "3rd ed. 1990" },
      { who: "R. C. Gunning, H. Rossi", title: "Analytic Functions of Several Complex Variables", year: "1965" },
      { who: "H. Grauert, R. Remmert", title: "Coherent Analytic Sheaves", year: "1984", note: "32B, 32C, 32L" },
      { who: "P. Griffiths, J. Harris", title: "Principles of Algebraic Geometry", year: "1978", note: "Kähler manifolds, Hodge theory, Kodaira" },
      { who: "D. Huybrechts", title: "Complex Geometry: An Introduction", year: "2005", note: "32Q" },
      { who: "S. Kobayashi", title: "Hyperbolic Complex Spaces", year: "1998", note: "hyperbolicity" },
    ],
  },
};
