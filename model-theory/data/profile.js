// Profile of the area Model theory (todo B255). Texts by hand; the lists of the profile (main concepts and theorems, open
// conjectures, relations to other areas) come from the data. Fields: reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.MT_PROFILE = {
  area: {
    about: "Structures for a first-order language and the relation between a theory and the class of its models. Model " +
      "theory studies which properties are expressible, how many models a theory has and what the definable sets of a " +
      "structure look like. Its results are applied to fields, groups and real geometry through algebraically and real " +
      "closed fields and o-minimal structures.",
    questions: [
      { text: "Which classes of structures can be axiomatized in first-order logic, and when are two structures elementarily equivalent?" },
      { text: "How many non-isomorphic models of a given cardinality does a complete theory have?" },
      { text: "What do the definable sets of a given structure look like, and when are they simple enough to have a dimension theory?" },
      { text: "Which types over a set of parameters are realized in a model, and which saturated or prime models exist?" },
      { text: "Which statements transfer between structures with the same theory, for example from the complex numbers to algebraically closed fields of large characteristic?" },
    ],
    thinking: [
      { tag: "compactness", text: "A structure with a desired property is obtained by writing the property as a set of sentences of which every finite part has a model." },
      { tag: "definable sets", text: "A structure is studied through the family of its definable sets and the operations of Boolean combination and projection." },
      { tag: "quantifier elimination", text: "Every formula is shown to be equivalent to a quantifier-free one; the definable sets are then Boolean combinations of basic sets, such as constructible sets in algebraically closed fields and semialgebraic sets in real closed fields." },
      { tag: "independence and rank", text: "Stability theory introduces a notion of independence (forking) and ranks such as Morley rank that behave like a dimension." },
      { tag: "ultraproducts", text: "A sentence holds in an ultraproduct if and only if it holds in almost all factors; this transfers statements between structures and constructs nonstandard models." },
    ],
    origin: "The Löwenheim–Skolem theorem (Löwenheim 1915, Skolem 1920) and Gödel's completeness and compactness theorems " +
      "(1929–1930) were the first results about models of first-order theories; Malcev extended compactness to uncountable " +
      "languages in 1936. Tarski made the semantic notions of satisfaction and model precise and gave the field its name in " +
      "the 1950s, and Abraham Robinson applied it to algebra. Łoś introduced ultraproducts in 1955. Morley's categoricity " +
      "theorem (1965) started stability theory, which Shelah developed in the 1970s into a classification of complete " +
      "theories. From the 1980s o-minimality and geometric stability theory brought applications to real geometry and to " +
      "diophantine geometry.",
    events: [
      { year: 1936, text: "Malcev: compactness theorem for languages of arbitrary cardinality" },
      { year: 1954, text: "Tarski: Contributions to the theory of models" },
      { year: 1978, text: "Shelah: Classification Theory and the Number of Non-Isomorphic Models" },
      { year: 1986, text: "Pillay and Steinhorn: definition of o-minimal structures" },
    ],
    sources: [
      { who: "D. Marker", title: "Model Theory: An Introduction", year: "2002" },
      { who: "W. Hodges", title: "Model Theory", year: "1993" },
      { who: "K. Tent, M. Ziegler", title: "A Course in Model Theory", year: "2012" },
      { who: "C. C. Chang, H. J. Keisler", title: "Model Theory", year: "3rd ed. 1990" },
      { who: "L. van den Dries", title: "Tame Topology and o-minimal Structures", year: "1998", note: "o-minimality" },
    ],
  },
};
