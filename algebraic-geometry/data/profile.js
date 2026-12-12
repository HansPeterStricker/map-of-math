// Profile of the area Algebraic geometry (todo B255). Texts by hand; the lists of the profile (main concepts and theorems,
// open conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.AG_PROFILE = {
  area: {
    about: "The geometry of the solution sets of systems of polynomial equations and its extension to schemes (MSC 14). The " +
      "area covers schemes and morphisms, sheaves and their cohomology, divisors and line bundles, algebraic curves and " +
      "surfaces, birational geometry, moduli spaces and abelian varieties. Rational points and heights over number fields " +
      "belong to arithmetic geometry.",
    questions: [
      { text: "How are algebraic varieties classified up to isomorphism or birational equivalence, and which invariants separate them?", ref: "14E, 14H, 14J" },
      { text: "What do the cohomology groups of coherent sheaves and their dimensions say about the geometry of a variety?", ref: "14C, 14F" },
      { text: "How do varieties vary in families, and is there a space whose points are the objects of a given kind?", ref: "14D, 14H" },
      { text: "Which cohomology classes of a variety are represented by algebraic cycles?", ref: "14C" },
      { text: "How many points does a variety have over a finite field, and how is this count related to its cohomology?", ref: "14F, 14G" },
    ],
    thinking: [
      { tag: "rings as spaces", text: "A variety is covered by affine pieces given by commutative rings; geometric properties at a point are properties of the local ring there." },
      { tag: "sheaves and cohomology", text: "Global information is assembled from local data; cohomology measures the obstruction to gluing local solutions." },
      { tag: "functor of points", text: "A scheme is identified with the functor it represents; a moduli problem asks whether a given functor is representable." },
      { tag: "generic behaviour", text: "A property that holds at the generic point holds on a dense open set; families are studied through their general and their special fibres." },
      { tag: "intersection theory", text: "Counting problems become products of cycle classes, which are well defined because cycles can be moved into general position." },
      { tag: "projective completion", text: "Working in projective space makes intersection counts exact (Bézout) and makes the cohomology of coherent sheaves finite-dimensional." },
    ],
    origin: "Plane curves were studied by coordinates since Descartes and Fermat. Riemann's theory of abelian functions (1857) " +
      "brought in the genus and the birational invariants of curves; Brill and Noether developed it algebraically. The " +
      "Italian school around Castelnuovo, Enriques and Severi classified algebraic surfaces between about 1890 and the " +
      "1930s. Zariski and Weil gave the area algebraic foundations in the 1930s and 1940s. Serre introduced coherent sheaves " +
      "and their cohomology in 1955, and Grothendieck rebuilt the area on schemes in EGA and SGA from 1960 on. Hironaka's " +
      "resolution of singularities in characteristic 0 (1964) and Mori's minimal model program (from about 1980) shaped " +
      "birational geometry.",
    events: [
      { year: 1857, text: "Riemann: Theorie der Abel'schen Functionen" },
      { year: 1946, text: "Weil: Foundations of Algebraic Geometry" },
      { year: 1955, text: "Serre: Faisceaux algébriques cohérents" },
      { year: 1960, text: "Grothendieck and Dieudonné: first volume of EGA" },
    ],
    sources: [
      { who: "R. Hartshorne", title: "Algebraic Geometry", year: "1977" },
      { who: "I. R. Shafarevich", title: "Basic Algebraic Geometry", year: "3rd ed. 2013", note: "two volumes" },
      { who: "D. Mumford", title: "The Red Book of Varieties and Schemes", year: "2nd ed. 1999" },
      { who: "P. Griffiths, J. Harris", title: "Principles of Algebraic Geometry", year: "1978", note: "complex methods" },
      { who: "U. Görtz, T. Wedhorn", title: "Algebraic Geometry I", year: "2nd ed. 2020", note: "schemes" },
      { who: "J. Kollár, S. Mori", title: "Birational Geometry of Algebraic Varieties", year: "1998" },
    ],
  },
};
