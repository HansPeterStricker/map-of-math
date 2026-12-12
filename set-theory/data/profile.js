// Profile of the area Set theory (todo B255). Texts by hand; the lists of the profile (main concepts and theorems, open
// conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.ST_PROFILE = {
  area: {
    about: "Sets as the common foundation of mathematics: the axioms of ZFC, ordinals and cardinals, the independence of " +
      "statements such as the continuum hypothesis, forcing and inner models, large cardinals and descriptive set theory " +
      "(03E). In this landscape the area also holds ordered sets (06A) and the construction of the number systems ℕ, ℤ, ℚ, " +
      "ℝ and ℂ from sets.",
    questions: [
      { text: "Which axioms describe the universe of sets, and which natural statements, such as the continuum hypothesis, do they leave undecided?", ref: "03E" },
      { text: "What are the possible sizes of infinite sets, and which values can the power 2<sup>κ</sup> of a cardinal κ take?", ref: "03E" },
      { text: "Which large cardinal axioms are consistent relative to which others, and which questions about sets of reals do they decide?", ref: "03E" },
      { text: "Which definable sets of reals are regular (measurable, with the Baire property, with the perfect set property), and which infinite games are determined?", ref: "03E" },
      { text: "How are partially ordered sets built, compared and decomposed into chains and antichains?", ref: "06A" },
    ],
    thinking: [
      { tag: "transfinite recursion", text: "Objects are defined and properties proved along the ordinals, with separate steps at successor and limit stages; the universe itself is built as the cumulative hierarchy V<sub>α</sub>." },
      { tag: "comparing sizes", text: "Two sets have the same size when there is a bijection between them; diagonal arguments show that there is no surjection from a set onto its power set." },
      { tag: "inner models", text: "A smallest model such as Gödel's constructible universe L is built inside the universe; statements true in it are consistent with the axioms." },
      { tag: "forcing", text: "A generic object is added to a model of ZFC; the properties of the extension are controlled by the conditions of a partial order, which gives independence results." },
      { tag: "consistency strength", text: "Theories are compared by relative consistency; the large cardinal axioms form a scale against which many statements are measured." },
    ],
    origin: "Cantor developed set theory from 1872 on, starting from sets of uniqueness of trigonometric series; he proved " +
      "the uncountability of the reals (1874) and introduced transfinite ordinal and cardinal numbers. Dedekind (1872, 1888) " +
      "constructed the reals by cuts and characterized the natural numbers. After the paradoxes found around 1900, Zermelo " +
      "axiomatized set theory in 1908; Fraenkel and Skolem added the replacement axiom in 1922 and von Neumann defined the " +
      "ordinals in 1923. Gödel's constructible universe (1938) and Cohen's forcing (1963) showed that the continuum " +
      "hypothesis is independent of ZFC. Since then the study of large cardinals, determinacy and forcing axioms has been " +
      "the main direction of research.",
    events: [
      { year: 1883, text: "Cantor: Grundlagen einer allgemeinen Mannigfaltigkeitslehre, transfinite numbers" },
      { year: 1900, text: "Hilbert puts the continuum hypothesis first in his list of problems" },
      { year: 1908, text: "Zermelo: first axiomatization of set theory" },
      { year: 1914, text: "Hausdorff: Grundzüge der Mengenlehre, ordered sets and point-set topology" },
      { year: 1922, text: "Fraenkel and Skolem: axiom of replacement" },
      { year: 1923, text: "von Neumann: ordinals as transitive sets well-ordered by membership" },
    ],
    sources: [
      { who: "P. R. Halmos", title: "Naive Set Theory", year: "1960" },
      { who: "K. Kunen", title: "Set Theory: An Introduction to Independence Proofs", year: "1980", note: "forcing" },
      { who: "T. Jech", title: "Set Theory", year: "3rd ed. 2003" },
      { who: "A. Kanamori", title: "The Higher Infinite", year: "2nd ed. 2003", note: "large cardinals" },
      { who: "A. S. Kechris", title: "Classical Descriptive Set Theory", year: "1995", note: "descriptive set theory" },
      { who: "B. A. Davey, H. A. Priestley", title: "Introduction to Lattices and Order", year: "2nd ed. 2002", note: "06A" },
    ],
  },
};
