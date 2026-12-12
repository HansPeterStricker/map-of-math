// Written by tests/make-lean-blueprints.js from reports/B653 2026-11-23 Lean-Blueprints/zuordnung.json; not edited by hand.
// The public Lean blueprints (todo B653.2, B653.4): per project id (the values of the tag lean-blueprint) the name, the short
// name of the card, the web page of the blueprint (url), its dependency graph (graph), the work of references.js that is
// the blueprint document where a reconstruction BP reads it (work) and, where counted, the state of the formalization
// (state: nodes of the graph, nodes whose proof is formalized, date of the count).
(function () {
const LEAN_BLUEPRINTS = {
 "sphere-eversion": {
  "name": "The sphere eversion project",
  "short": "Sphere eversion",
  "url": "https://leanprover-community.github.io/sphere-eversion/blueprint/",
  "graph": "https://leanprover-community.github.io/sphere-eversion/blueprint/dep_graph_document.html",
  "state": {
   "nodes": 126,
   "proofFormalized": 42,
   "counted": "2026-11-23"
  }
 },
 "liquid": {
  "name": "Blueprint for the Liquid Tensor Experiment",
  "short": "Liquid Tensor Experiment",
  "url": "https://leanprover-community.github.io/liquid/",
  "graph": "https://leanprover-community.github.io/liquid/dep_graph_section_1.html"
 },
 "unit-fractions": {
  "name": "Unit Fractions",
  "short": "Unit fractions",
  "url": "https://b-mehta.github.io/unit-fractions/blueprint/",
  "graph": "https://b-mehta.github.io/unit-fractions/blueprint/dep_graph_document.html",
  "state": {
   "nodes": 75,
   "proofFormalized": 43,
   "counted": "2026-11-23"
  }
 },
 "flt-regular": {
  "name": "Fermat's Last Theorem for regular primes",
  "short": "FLT for regular primes",
  "url": "https://leanprover-community.github.io/flt-regular/blueprint/",
  "graph": "https://leanprover-community.github.io/flt-regular/blueprint/dep_graph_document.html",
  "state": {
   "nodes": 84,
   "proofFormalized": 35,
   "counted": "2026-11-23"
  }
 },
 "pfr": {
  "name": "PFR",
  "short": "PFR",
  "url": "https://teorth.github.io/pfr/blueprint/",
  "graph": "https://teorth.github.io/pfr/blueprint/dep_graph_document.html",
  "work": "PFR-Blueprint2023",
  "state": {
   "nodes": 261,
   "proofFormalized": 173,
   "counted": "2026-11-23"
  }
 },
 "testing-lower-bounds": {
  "name": "Lower bounds for hypothesis testing based on information theory",
  "short": "Lower bounds for testing",
  "url": "https://remydegenne.github.io/testing-lower-bounds/blueprint/",
  "graph": "https://remydegenne.github.io/testing-lower-bounds/blueprint/dep_graph_document.html",
  "state": {
   "nodes": 565,
   "proofFormalized": 156,
   "counted": "2026-11-23"
  }
 },
 "con-nf": {
  "name": "New Foundations is consistent",
  "short": "New Foundations",
  "url": "https://leanprover-community.github.io/con-nf/blueprint/",
  "graph": "https://leanprover-community.github.io/con-nf/blueprint/dep_graph_chapter_2.html",
  "state": {
   "nodes": 273,
   "proofFormalized": 24,
   "counted": "2026-11-23"
  }
 },
 "pnt-plus": {
  "name": "Prime Number Theorem And ...",
  "short": "PrimeNumberTheoremAnd",
  "url": "https://alexkontorovich.github.io/PrimeNumberTheoremAnd/blueprint/",
  "graph": "https://alexkontorovich.github.io/PrimeNumberTheoremAnd/blueprint/dep_graph_document.html"
 },
 "flt3": {
  "name": "Fermat's Last Theorem for Exponent 3",
  "short": "FLT for exponent 3",
  "url": "https://pitmonticone.github.io/FLT3/blueprint/",
  "graph": "https://pitmonticone.github.io/FLT3/blueprint/dep_graph_document.html",
  "state": {
   "nodes": 130,
   "proofFormalized": 84,
   "counted": "2026-11-23"
  }
 },
 "flt": {
  "name": "Towards a Lean proof of Fermat's Last Theorem",
  "short": "FLT",
  "url": "https://imperialcollegelondon.github.io/FLT/blueprint/",
  "graph": "https://imperialcollegelondon.github.io/FLT/blueprint/dep_graph_chapter_1.html",
  "state": {
   "nodes": 292,
   "proofFormalized": 101,
   "counted": "2026-11-23"
  },
  "related": [
   "t|ar:ribet-level-lowering"
  ]
 },
 "carleson": {
  "name": "A blueprint for the formalization of Carleson's theorem on convergence of Fourier series",
  "short": "Carleson",
  "url": "https://florisvandoorn.com/carleson/blueprint/",
  "graph": "https://florisvandoorn.com/carleson/blueprint/dep_graph_document.html",
  "state": {
   "nodes": 391,
   "proofFormalized": 179,
   "counted": "2026-11-23"
  }
 },
 "infinity-cosmos": {
  "name": "∞-Cosmoi",
  "short": "∞-Cosmoi",
  "url": "https://emilyriehl.github.io/infinity-cosmos/blueprint/",
  "graph": "https://emilyriehl.github.io/infinity-cosmos/blueprint/dep_graph_document.html",
  "state": {
   "nodes": 175,
   "proofFormalized": 18,
   "counted": "2026-11-23"
  }
 },
 "expdb": {
  "name": "Analytic Number Theory Exponent Database",
  "short": "Exponent Database",
  "url": "https://teorth.github.io/expdb/blueprint/",
  "graph": "https://teorth.github.io/expdb/blueprint/dep_graph_document.html",
  "state": {
   "nodes": 327,
   "proofFormalized": 4,
   "counted": "2026-11-23"
  }
 },
 "equational-theories": {
  "name": "Equational Theories",
  "short": "Equational Theories",
  "url": "https://teorth.github.io/equational_theories/blueprint/",
  "graph": "https://teorth.github.io/equational_theories/blueprint/dep_graph_document.html"
 },
 "sphere-packing": {
  "name": "Sphere Packing in Lean",
  "short": "Sphere Packing in Lean",
  "url": "https://thefundamentaltheor3m.github.io/Sphere-Packing-Lean/blueprint/",
  "graph": "https://thefundamentaltheor3m.github.io/Sphere-Packing-Lean/blueprint/dep_graph_document.html",
  "state": {
   "nodes": 308,
   "proofFormalized": 55,
   "counted": "2026-11-23"
  }
 },
 "banach-tarski": {
  "name": "Banach Tarski",
  "short": "Banach Tarski",
  "url": "https://bergschaf.github.io/lean-banach-tarski/blueprint/",
  "graph": "https://bergschaf.github.io/lean-banach-tarski/blueprint/dep_graph_document.html",
  "state": {
   "nodes": 39,
   "proofFormalized": 0,
   "counted": "2026-11-23"
  }
 },
 "semicircle-law": {
  "name": "Formalizing Wigner's Semicircle Law",
  "short": "Wigner's semicircle law",
  "url": "https://fredraj3.github.io/SemicircleLaw/blueprint/",
  "graph": "https://fredraj3.github.io/SemicircleLaw/blueprint/dep_graph_document.html",
  "state": {
   "nodes": 297,
   "proofFormalized": 46,
   "counted": "2026-11-23"
  }
 },
 "seymour": {
  "name": "Regularity of 1-, 2-, and 3-Sums of Matroids",
  "short": "Seymour (sums of matroids)",
  "url": "https://ivan-sergeyev.github.io/seymour/blueprint/",
  "graph": "https://ivan-sergeyev.github.io/seymour/blueprint/dep_graph_document.html",
  "state": {
   "nodes": 126,
   "proofFormalized": 38,
   "counted": "2026-11-23"
  }
 },
 "stir": {
  "name": "STIR (blueprint)",
  "short": "STIR",
  "url": "https://leastauthority.github.io/STIR/blueprint/",
  "graph": "https://leastauthority.github.io/STIR/blueprint/dep_graph_document.html",
  "state": {
   "nodes": 28,
   "proofFormalized": 0,
   "counted": "2026-11-23"
  }
 },
 "clt": {
  "name": "CLT",
  "short": "CLT",
  "url": "https://remydegenne.github.io/CLT/blueprint/",
  "graph": "https://remydegenne.github.io/CLT/blueprint/dep_graph_document.html",
  "state": {
   "nodes": 71,
   "proofFormalized": 38,
   "counted": "2026-11-23"
  }
 },
 "brownian-motion": {
  "name": "Formalization of a Brownian motion and of stochastic integrals in Lean",
  "short": "Brownian motion",
  "url": "https://remydegenne.github.io/brownian-motion/blueprint/",
  "graph": "https://remydegenne.github.io/brownian-motion/blueprint/dep_graph_document.html",
  "state": {
   "nodes": 1230,
   "proofFormalized": 349,
   "counted": "2026-11-23"
  }
 },
 "arklib": {
  "name": "Formally Verified Arguments of Knowledge in Lean",
  "short": "ArkLib",
  "url": "https://verified-zkevm.github.io/ArkLib/blueprint/",
  "graph": "https://verified-zkevm.github.io/ArkLib/blueprint/dep_graph_chapter_1.html",
  "state": {
   "nodes": 560,
   "proofFormalized": 20,
   "counted": "2026-11-23"
  }
 },
 "iwasawa": {
  "name": "Formalization of Iwasawa Theory in LꓱꓯN",
  "short": "Iwasawa theory",
  "url": "https://acmepjz.github.io/lean-iwasawa/blueprint/",
  "graph": "https://acmepjz.github.io/lean-iwasawa/blueprint/dep_graph_document.html",
  "state": {
   "nodes": 145,
   "proofFormalized": 20,
   "counted": "2026-11-23"
  }
 },
 "zeta3": {
  "name": "Irrationality of ζ(3)",
  "short": "Irrationality of ζ(3)",
  "url": "https://ahhwuhu.github.io/zeta_3_irrational/blueprint/",
  "graph": "https://ahhwuhu.github.io/zeta_3_irrational/blueprint/dep_graph_document.html"
 },
 "abc-exceptions": {
  "name": "ABCExceptions",
  "short": "ABCExceptions",
  "url": "https://b-mehta.github.io/ABC-Exceptions/blueprint/",
  "graph": "https://b-mehta.github.io/ABC-Exceptions/blueprint/dep_graph_document.html",
  "state": {
   "nodes": 78,
   "proofFormalized": 22,
   "counted": "2026-11-23"
  },
  "related": [
   "t|dio:abc-conjecture"
  ]
 },
 "bonn-analysis": {
  "name": "Blueprint for the collaborative Formalization Seminar",
  "short": "Bonn formalization seminar",
  "url": "https://florisvandoorn.com/BonnAnalysis/blueprint/",
  "graph": "https://florisvandoorn.com/BonnAnalysis/blueprint/dep_graph_document.html"
 },
 "extreme-value": {
  "name": "extreme-value",
  "short": "Extreme Value Project",
  "url": "https://kkytola.github.io/ExtremeValueProject/blueprint/",
  "graph": "https://kkytola.github.io/ExtremeValueProject/blueprint/Dependency-Graph/"
 },
 "formal-book": {
  "name": "Formal Book",
  "short": "Formal Book",
  "url": "https://firsching.ch/FormalBook/blueprint/",
  "graph": "https://firsching.ch/FormalBook/blueprint/dep_graph_document.html"
 },
 "spectral-theorem": {
  "name": "The Spectral Theorem",
  "short": "The Spectral Theorem",
  "url": "https://oliver-butterley.github.io/SpectralThm/blueprint/",
  "graph": "https://oliver-butterley.github.io/SpectralThm/blueprint/dep_graph_document.html"
 },
 "radii-polynomial": {
  "name": "RadiiPolynomial",
  "short": "RadiiPolynomial",
  "url": "https://ilpreterosso.github.io/LEANearized-RadiiPolynomial/blueprint/",
  "graph": "https://ilpreterosso.github.io/LEANearized-RadiiPolynomial/blueprint/dep_graph_document.html",
  "state": {
   "nodes": 257,
   "proofFormalized": 23,
   "counted": "2026-11-23"
  }
 },
 "dirichlet-nonvanishing": {
  "name": "Dirichlet Nonvanishing",
  "short": "Dirichlet Nonvanishing",
  "url": "https://cbirkbeck.github.io/DirichletNonvanishing/blueprint/",
  "graph": "https://cbirkbeck.github.io/DirichletNonvanishing/blueprint/dep_graph_document.html"
 },
 "class-field-theory": {
  "name": "Class Field Theory",
  "short": "Class Field Theory",
  "url": "https://kbuzzard.github.io/ClassFieldTheory/blueprint/",
  "graph": "https://kbuzzard.github.io/ClassFieldTheory/blueprint/dep_graph_document.html",
  "state": {
   "nodes": 291,
   "proofFormalized": 31,
   "counted": "2026-11-23"
  }
 },
 "strongpnt": {
  "name": "Strong PNT",
  "short": "Strong PNT",
  "url": "https://math-inc.github.io/strongpnt/blueprint/",
  "graph": "https://math-inc.github.io/strongpnt/blueprint/dep_graph_document.html",
  "state": {
   "nodes": 626,
   "proofFormalized": 603,
   "counted": "2026-11-23"
  }
 },
 "s-numbers": {
  "name": "Blueprint: s-Numbers of Bounded Linear Operators between Banach Spaces",
  "short": "s-numbers",
  "url": "https://mario-ullrich.github.io/Lean-SNumbers/",
  "graph": "https://mario-ullrich.github.io/Lean-SNumbers/dep_graph_document.html",
  "state": {
   "nodes": 89,
   "proofFormalized": 72,
   "counted": "2026-11-23"
  }
 },
 "numerics-dg-convection": {
  "name": "Analysis of a multiscale discontinuous Galerkin method for convection-diffusion problems: a Lean blueprint",
  "short": "Multiscale DG method",
  "url": "https://lukasliehr.github.io/Numerics-In-Lean-Blueprints/Buffa-Hughes-Sangalli/",
  "graph": "https://lukasliehr.github.io/Numerics-In-Lean-Blueprints/Buffa-Hughes-Sangalli/dep_graph_document.html",
  "state": {
   "nodes": 113,
   "proofFormalized": 28,
   "counted": "2026-11-23"
  }
 },
 "numerics-dg-elliptic": {
  "name": "Unified analysis of discontinuous Galerkin methods for elliptic problems: a Lean blueprint",
  "short": "DG methods for elliptic problems",
  "url": "https://lukasliehr.github.io/Numerics-In-Lean-Blueprints/Arnold-Brezzi-Cockburn-Marini/",
  "graph": "https://lukasliehr.github.io/Numerics-In-Lean-Blueprints/Arnold-Brezzi-Cockburn-Marini/dep_graph_document.html",
  "state": {
   "nodes": 211,
   "proofFormalized": 45,
   "counted": "2026-11-23"
  }
 },
 "numerics-vector-potentials": {
  "name": "Vector potentials in three-dimensional non-smooth domains: a Lean blueprint",
  "short": "Vector potentials",
  "url": "https://lukasliehr.github.io/Numerics-In-Lean-Blueprints/Amrouche-Bernardi-Dauge-Girault/",
  "graph": "https://lukasliehr.github.io/Numerics-In-Lean-Blueprints/Amrouche-Bernardi-Dauge-Girault/dep_graph_document.html",
  "state": {
   "nodes": 123,
   "proofFormalized": 29,
   "counted": "2026-11-23"
  }
 },
 "graphons": {
  "name": "Graphons in Lean 4: Blueprint",
  "short": "Graphons",
  "url": "https://cameronfreer.github.io/graphon/blueprint/",
  "graph": "https://cameronfreer.github.io/graphon/blueprint/dep_graph_document.html",
  "state": {
   "nodes": 105,
   "proofFormalized": 50,
   "counted": "2026-11-23"
  }
 },
 "gibbs-measures": {
  "name": "Gibbs Measures and Phase Transitions",
  "short": "Gibbs measures",
  "url": "https://yaeldillies.github.io/gibbs-measure/blueprint/",
  "graph": "https://yaeldillies.github.io/gibbs-measure/blueprint/dep_graph_document.html",
  "state": {
   "nodes": 80,
   "proofFormalized": 9,
   "counted": "2026-11-23"
  }
 },
 "weil-conjectures": {
  "name": "weil-conjectures",
  "short": "Weil conjectures",
  "url": "https://weil-conjectures.merten.dev/",
  "graph": "https://weil-conjectures.merten.dev/"
 }
};
if (typeof window !== "undefined") window.LEAN_BLUEPRINTS = LEAN_BLUEPRINTS;
if (typeof module !== "undefined") module.exports = LEAN_BLUEPRINTS;
})();
