// Written by tests/make-proof-checks.js; not edited by hand.
// The verdicts of the second model and the prompts and models of the runs (todo B647.4; plan reports/B647 2026-11-23 Statusbox/plan.md).
(function () {
const PROOF_CHECKS = {
 "runs": {
  "2026-11-20 C ana-cauchy-schwarz-inequality": {
   "way": "C",
   "date": "2026-11-20",
   "proof": "ana:cauchy-schwarz-inequality/discriminant-of-a-quadratic",
   "prompts": [
    {
     "label": "C1 version 2",
     "path": "proof-variant-ways/C/approach-1/C1-reading/prompt-C1-v2.md"
    },
    {
     "label": "C2 version 2",
     "path": "proof-variant-ways/C/approach-1/C2-checking/prompt-C2-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-20 C ant-dirichlet-unit-theorem": {
   "way": "C",
   "date": "2026-11-20",
   "proof": "ant:dirichlet-unit-theorem/logarithmic-embedding",
   "prompts": [
    {
     "label": "C1 version 2",
     "path": "proof-variant-ways/C/approach-1/C1-reading/prompt-C1-v2.md"
    },
    {
     "label": "C2 version 2",
     "path": "proof-variant-ways/C/approach-1/C2-checking/prompt-C2-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-20 C apt-weierstrass-approximation-theorem": {
   "way": "C",
   "date": "2026-11-20",
   "proof": "apt:weierstrass-approximation-theorem/bernstein-polynomials",
   "prompts": [
    {
     "label": "C1 version 2",
     "path": "proof-variant-ways/C/approach-1/C1-reading/prompt-C1-v2.md"
    },
    {
     "label": "C2 version 2",
     "path": "proof-variant-ways/C/approach-1/C2-checking/prompt-C2-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-20 C ar-euler-product-zeta": {
   "way": "C",
   "date": "2026-11-20",
   "proof": "ar:euler-product-zeta/expansion-into-geometric",
   "prompts": [
    {
     "label": "C1 version 2",
     "path": "proof-variant-ways/C/approach-1/C1-reading/prompt-C1-v2.md"
    },
    {
     "label": "C2 version 2",
     "path": "proof-variant-ways/C/approach-1/C2-checking/prompt-C2-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-21 C.4 gal-fundamental-theorem-of-galois-theory": {
   "way": "C",
   "date": "2026-11-21",
   "proof": "gal:fundamental-theorem-of-galois-theory/artin-s-fixed-field-theorem",
   "prompts": [
    {
     "label": "C1 version 4",
     "path": "proof-variant-ways/C/approach-1/C1-reading/prompt-C1-v4.md"
    },
    {
     "label": "C2 version 4",
     "path": "proof-variant-ways/C/approach-1/C2-checking/prompt-C2-v4.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-22 A redo-310 A1v3": {
   "way": "A",
   "date": "2026-11-22",
   "proof": null,
   "prompts": [
    {
     "label": "A1 version 3",
     "path": "proof-variant-ways/A/approach-1/A1-pass-1/prompt-A1-v3.md"
    },
    {
     "label": "L1 version 3",
     "path": "proof-variant-ways/linking/approach-1/L1-linking/prompt-L1-v3.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": null,
    "link": "claude-sonnet-5-5"
   }
  },
  "2026-11-22 A wave-1 A1v3": {
   "way": "A",
   "date": "2026-11-22",
   "proof": null,
   "prompts": [
    {
     "label": "A1 version 3",
     "path": "proof-variant-ways/A/approach-1/A1-pass-1/prompt-A1-v3.md"
    },
    {
     "label": "L1 version 3",
     "path": "proof-variant-ways/linking/approach-1/L1-linking/prompt-L1-v3.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": null,
    "link": "claude-sonnet-5-5"
   }
  },
  "2026-11-22 A wave-1-redo A1v3": {
   "way": "A",
   "date": "2026-11-22",
   "proof": null,
   "prompts": [
    {
     "label": "A1 version 3",
     "path": "proof-variant-ways/A/approach-1/A1-pass-1/prompt-A1-v3.md"
    },
    {
     "label": "L1 version 3",
     "path": "proof-variant-ways/linking/approach-1/L1-linking/prompt-L1-v3.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": null,
    "link": "claude-sonnet-5-5"
   }
  },
  "2026-11-22 A wave-2 A1v3": {
   "way": "A",
   "date": "2026-11-22",
   "proof": null,
   "prompts": [
    {
     "label": "A1 version 3",
     "path": "proof-variant-ways/A/approach-1/A1-pass-1/prompt-A1-v3.md"
    },
    {
     "label": "L1 version 3",
     "path": "proof-variant-ways/linking/approach-1/L1-linking/prompt-L1-v3.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": null,
    "link": "claude-sonnet-5-5"
   }
  },
  "2026-11-23 B ana-bolzano-weierstrass": {
   "way": "B",
   "date": "2026-11-23",
   "proof": "ana:bolzano-weierstrass/monotone-subsequence",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 1",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v1.md"
    },
    {
     "label": "B4 version 1",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v1.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-23 B ana-cauchy-schwarz-inequality": {
   "way": "B",
   "date": "2026-11-23",
   "proof": "ana:cauchy-schwarz-inequality/discriminant-of-a-quadratic",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 1",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v1.md"
    },
    {
     "label": "B4 version 1",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v1.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-23 B ana-intermediate-value-theorem": {
   "way": "B",
   "date": "2026-11-23",
   "proof": "ana:intermediate-value-theorem/supremum-of-the-points",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 1",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v1.md"
    },
    {
     "label": "B4 version 1",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v1.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-23 B ant-dirichlet-unit-theorem": {
   "way": "B",
   "date": "2026-11-23",
   "proof": "ant:dirichlet-unit-theorem/logarithmic-embedding",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B2-blind version 1",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-blind-v1.md"
    },
    {
     "label": "B3 version 1",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v1.md"
    },
    {
     "label": "B4 version 1",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v1.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-23 B apt-weierstrass-approximation-theorem": {
   "way": "B",
   "date": "2026-11-23",
   "proof": "apt:weierstrass-approximation-theorem/bernstein-polynomials",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 1",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v1.md"
    },
    {
     "label": "B4 version 1",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v1.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-23 B ar-euler-product-zeta": {
   "way": "B",
   "date": "2026-11-23",
   "proof": "ar:euler-product-zeta/expansion-into-geometric",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 1",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v1.md"
    },
    {
     "label": "B4 version 1",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v1.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-23 B ar-prime-number-theorem": {
   "way": "B",
   "date": "2026-11-23",
   "proof": "ar:prime-number-theorem/elementary-proof-selberg-erdos",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B2-blind version 1",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-blind-v1.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-23 B co-inclusion-exclusion": {
   "way": "B",
   "date": "2026-11-23",
   "proof": "co:inclusion-exclusion/counting-each-element",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 1",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v1.md"
    },
    {
     "label": "B4 version 1",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v1.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-23 B co-polynomial-freiman-ruzsa": {
   "way": "B",
   "date": "2026-11-23",
   "proof": "co:polynomial-freiman-ruzsa/entropic-ruzsa-distance-gowers",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B2-blind version 1",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-blind-v1.md"
    },
    {
     "label": "B3 version 1",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v1.md"
    },
    {
     "label": "B4 version 1",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v1.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-23 B co-polynomial-freiman-ruzsa blueprint": {
   "way": "B",
   "date": "2026-11-23",
   "proof": "co:polynomial-freiman-ruzsa/entropic-lean-blueprint",
   "prompts": [],
   "models": {
    "derive": "none",
    "check": null,
    "link": null
   }
  },
  "2026-11-23 B dio-fermat-two-squares": {
   "way": "B",
   "date": "2026-11-23",
   "proof": "dio:fermat-two-squares/gaussian-integers",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 1",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v1.md"
    },
    {
     "label": "B4 version 1",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v1.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-23 B fa-spectral-theorem-self-adjoint": {
   "way": "B",
   "date": "2026-11-23",
   "proof": "fa:spectral-theorem-self-adjoint/continuous-functional-calculus",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B2-blind version 1",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-blind-v1.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-23 B gal-fundamental-theorem-of-galois-theory": {
   "way": "B",
   "date": "2026-11-23",
   "proof": "gal:fundamental-theorem-of-galois-theory/artin-s-fixed-field-theorem",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B2-blind version 1",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-blind-v1.md"
    },
    {
     "label": "B3 version 1",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v1.md"
    },
    {
     "label": "B4 version 1",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v1.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-23 B it-channel-coding-theorem": {
   "way": "B",
   "date": "2026-11-23",
   "proof": "it:channel-coding-theorem/gallager-s-random-coding",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 1",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v1.md"
    },
    {
     "label": "B4 version 1",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v1.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-23 B mt-compactness-theorem": {
   "way": "B",
   "date": "2026-11-23",
   "proof": "mt:compactness-theorem/ultraproducts",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 1",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v1.md"
    },
    {
     "label": "B4 version 1",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v1.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-23 B top-classification-of-surfaces": {
   "way": "B",
   "date": "2026-11-23",
   "proof": "top:classification-of-surfaces/normal-form-of-the-gluing-word",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-24 B aa-artin-wedderburn": {
   "way": "B",
   "date": "2026-11-24",
   "proof": "aa:artin-wedderburn/r-end-r-r-op-and-schur-s-lemma",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-24 B ag-riemann-roch-curves": {
   "way": "B",
   "date": "2026-11-24",
   "proof": "ag:riemann-roch-curves/special-case-of-hirzebruch",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-24 B ana-carleson-theorem blueprint": {
   "way": "B",
   "date": "2026-11-24",
   "proof": "ana:carleson-theorem/doubling-metric-lean-blueprint",
   "prompts": [],
   "models": {
    "derive": "none",
    "check": null,
    "link": null
   }
  },
  "2026-11-24 B ar-dirichlet-primes-in-progressions": {
   "way": "B",
   "date": "2026-11-24",
   "proof": "ar:dirichlet-primes-in-progressions/dirichlet-l-functions",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-24 B ar-prime-number-theorem": {
   "way": "B",
   "date": "2026-11-24",
   "proof": "ar:prime-number-theorem/contour-integration-hadamard",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-24 B ar-zeta-functional-equation": {
   "way": "B",
   "date": "2026-11-24",
   "proof": "ar:zeta-functional-equation/tate-s-thesis",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-24 B dio-gelfond-schneider": {
   "way": "B",
   "date": "2026-11-24",
   "proof": "dio:gelfond-schneider/auxiliary-function-and-siegel",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-24 B dio-viazovska-e8": {
   "way": "B",
   "date": "2026-11-24",
   "proof": "dio:viazovska-e8/magic-function-from-modular",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-24 B ent-quadratic-reciprocity": {
   "way": "B",
   "date": "2026-11-24",
   "proof": "ent:quadratic-reciprocity/eisenstein-s-lattice-point",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-24 B ft-hilbert-17th-artin": {
   "way": "B",
   "date": "2026-11-24",
   "proof": "ft:hilbert-17th-artin/ordering-in-which-f",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-24 B kt-bott-periodicity": {
   "way": "B",
   "date": "2026-11-24",
   "proof": "kt:bott-periodicity/clutching-functions-as-laurent",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-24 B lie-simple-lie-algebra-classification": {
   "way": "B",
   "date": "2026-11-24",
   "proof": "lie:simple-lie-algebra-classification/root-systems-and-serre",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-24 B lo-goedel-completeness": {
   "way": "B",
   "date": "2026-11-24",
   "proof": "lo:goedel-completeness/henkin-s-term-model",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-24 B pr-markov-chain-convergence-theorem": {
   "way": "B",
   "date": "2026-11-24",
   "proof": "pr:markov-chain-convergence-theorem/doeblin-s-coupling",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "not recorded",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-24 B scv-hodge-decomposition": {
   "way": "B",
   "date": "2026-11-24",
   "proof": "scv:hodge-decomposition/harmonic-forms-split-by-type",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-24 B top-jordan-curve-theorem": {
   "way": "B",
   "date": "2026-11-24",
   "proof": "top:jordan-curve-theorem/brouwer-s-fixed-point-theorem",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-24 B top-poincare-duality": {
   "way": "B",
   "date": "2026-11-24",
   "proof": "top:poincare-duality/cap-product-with-m-and-mayer",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-11-25 B dio-fermat-last-theorem": {
   "way": "B",
   "date": "2026-11-25",
   "proof": "dio:fermat-last-theorem/frey-curve-level-lowering",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "not recorded",
    "check": "claude-opus-5-5",
    "link": null
   }
  },
  "2026-12-01 B ana-fundamental-theorem-of-algebra": {
   "way": "B",
   "date": "2026-12-01",
   "proof": "ana:fundamental-theorem-of-algebra/galois-theory-and-odd-degree",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-sonnet-5-5",
    "link": null
   }
  },
  "2026-12-01 B ana-fundamental-theorem-of-calculus": {
   "way": "B",
   "date": "2026-12-01",
   "proof": "ana:fundamental-theorem-of-calculus/uniform-continuity",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-sonnet-5-5",
    "link": null
   }
  },
  "2026-12-01 B ca-hilbert-nullstellensatz": {
   "way": "B",
   "date": "2026-12-01",
   "proof": "ca:hilbert-nullstellensatz/rabinowitsch-s-trick",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-sonnet-5-5",
    "link": null
   }
  },
  "2026-12-01 B cc-halting-problem-undecidable": {
   "way": "B",
   "date": "2026-12-01",
   "proof": "cc:halting-problem-undecidable/diagonalization",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-sonnet-5-5",
    "link": null
   }
  },
  "2026-12-01 B ct-yoneda-lemma": {
   "way": "B",
   "date": "2026-12-01",
   "proof": "ct:yoneda-lemma/standard",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-sonnet-5-5",
    "link": null
   }
  },
  "2026-12-01 B cv-euler-lagrange-equation-theorem": {
   "way": "B",
   "date": "2026-12-01",
   "proof": "cv:euler-lagrange-equation-theorem/integration-by-parts-lagrange",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-sonnet-5-5",
    "link": null
   }
  },
  "2026-12-01 B dio-sqrt-irrational": {
   "way": "B",
   "date": "2026-12-01",
   "proof": "dio:sqrt-irrational/exponents-in-the-prime",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-sonnet-5-5",
    "link": null
   }
  },
  "2026-12-01 B ds-kam-theorem": {
   "way": "B",
   "date": "2026-12-01",
   "proof": "ds:kam-theorem/newton-iteration-with-small",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-sonnet-5-5",
    "link": null
   }
  },
  "2026-12-01 B ent-fundamental-theorem-of-arithmetic": {
   "way": "B",
   "date": "2026-12-01",
   "proof": "ent:fundamental-theorem-of-arithmetic/euclid-s-lemma",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-sonnet-5-5",
    "link": null
   }
  },
  "2026-12-01 B ent-infinitely-many-primes": {
   "way": "B",
   "date": "2026-12-01",
   "proof": "ent:infinitely-many-primes/euler-s-product",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-sonnet-5-5",
    "link": null
   }
  },
  "2026-12-01 B fa-hahn-banach-theorem": {
   "way": "B",
   "date": "2026-12-01",
   "proof": "fa:hahn-banach-theorem/one-dimensional-extension",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-sonnet-5-5",
    "link": null
   }
  },
  "2026-12-01 B gm-minimax-theorem": {
   "way": "B",
   "date": "2026-12-01",
   "proof": "gm:minimax-theorem/the-two-players-programs",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-sonnet-5-5",
    "link": null
   }
  },
  "2026-12-01 B gr-euler-polyhedron-formula": {
   "way": "B",
   "date": "2026-12-01",
   "proof": "gr:euler-polyhedron-formula/dual-spanning-trees",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-sonnet-5-5",
    "link": null
   }
  },
  "2026-12-01 B gt-sylow-theorems": {
   "way": "B",
   "date": "2026-12-01",
   "proof": "gt:sylow-theorems/wielandt-s-proof",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-sonnet-5-5",
    "link": null
   }
  },
  "2026-12-01 B lo-goedel-first-incompleteness": {
   "way": "B",
   "date": "2026-12-01",
   "proof": "lo:goedel-first-incompleteness/the-sentence-that-says-it",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-sonnet-5-5",
    "link": null
   }
  },
  "2026-12-01 B opt-strong-duality-lp": {
   "way": "B",
   "date": "2026-12-01",
   "proof": "opt:strong-duality-lp/farkas-applied-to-the-combined",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-sonnet-5-5",
    "link": null
   }
  },
  "2026-12-01 B pr-central-limit-theorem": {
   "way": "B",
   "date": "2026-12-01",
   "proof": "pr:central-limit-theorem/characteristic-functions-levy",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-sonnet-5-5",
    "link": null
   }
  },
  "2026-12-01 B st-reals-uncountable": {
   "way": "B",
   "date": "2026-12-01",
   "proof": "st:reals-uncountable/cantor-s-nested-intervals",
   "prompts": [
    {
     "label": "B1 version 7",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v7.md"
    },
    {
     "label": "B2 version 7",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v7.md"
    },
    {
     "label": "B3 version 2",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v2.md"
    },
    {
     "label": "B4 version 2",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v2.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": "claude-sonnet-5-5",
    "link": null
   }
  },
  "2026-12-15 B1290 ag-deligne-riemann-hypothesis": {
   "way": "B",
   "date": "2026-12-15",
   "proof": "ag:deligne-riemann-hypothesis/lefschetz-pencils-and-rankin",
   "prompts": [
    {
     "label": "B1 version 9",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v9.md"
    },
    {
     "label": "B2 version 9",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v9.md"
    },
    {
     "label": "B3 version 4",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v4.md"
    },
    {
     "label": "B4 version 3",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v3.md"
    }
   ],
   "models": {
    "derive": "fable",
    "check": null,
    "link": null
   }
  },
  "2026-12-15 B1290 ag-hasse-weil-bound": {
   "way": "B",
   "date": "2026-12-15",
   "proof": "ag:hasse-weil-bound/stepanov-bombieri",
   "prompts": [
    {
     "label": "B1 version 9",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v9.md"
    },
    {
     "label": "B2 version 9",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v9.md"
    },
    {
     "label": "B3 version 4",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v4.md"
    },
    {
     "label": "B4 version 3",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v3.md"
    }
   ],
   "models": {
    "derive": "fable",
    "check": null,
    "link": null
   }
  },
  "2026-12-15 B1290 ag-weil-rationality": {
   "way": "B",
   "date": "2026-12-15",
   "proof": "ag:weil-rationality/trace-formula-and-poincare",
   "prompts": [
    {
     "label": "B1 version 9",
     "path": "proof-variant-ways/B/approach-2/B1-structure/prompt-B1-v9.md"
    },
    {
     "label": "B2 version 9",
     "path": "proof-variant-ways/B/approach-2/B2-checking/prompt-B2-v9.md"
    },
    {
     "label": "B3 version 4",
     "path": "proof-variant-ways/B/approach-2/B3-explaining/prompt-B3-v4.md"
    },
    {
     "label": "B4 version 3",
     "path": "proof-variant-ways/B/approach-2/B4-sampling/prompt-B4-v3.md"
    }
   ],
   "models": {
    "derive": "fable",
    "check": "fable",
    "link": null
   }
  },
  "2026-12-15 B1295 dio-apery-theorem blueprint": {
   "way": "B",
   "date": "2026-12-15",
   "proof": "dio:apery-theorem/beukers-integrals-lean-blueprint",
   "prompts": [],
   "models": {
    "derive": "none",
    "check": null,
    "link": null
   }
  },
  "2026-12-15 B1296 dio-flt-exponent-3 blueprint": {
   "way": "B",
   "date": "2026-12-15",
   "proof": "dio:flt-exponent-3/descent-in-the-eisenstein",
   "prompts": [],
   "models": {
    "derive": "none",
    "check": null,
    "link": null
   }
  },
  "ref-v3-r3": {
   "way": "A",
   "date": "2026-11-22",
   "proof": null,
   "prompts": [
    {
     "label": "A1 version 3",
     "path": "proof-variant-ways/A/approach-1/A1-pass-1/prompt-A1-v3.md"
    },
    {
     "label": "L1 version 3",
     "path": "proof-variant-ways/linking/approach-1/L1-linking/prompt-L1-v3.md"
    }
   ],
   "models": {
    "derive": "claude-opus-5-5",
    "check": null,
    "link": "claude-sonnet-5-5"
   }
  }
 },
 "checks": {
  "aa:artin-wedderburn/r-end-r-r-op-and-schur-s-lemma": {
   "run": "2026-11-24 B aa-artin-wedderburn",
   "file": "check-3.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": true,
   "statement": "fit wrong",
   "statementNote": "Fit should be \"same\", not \"part\". The paragraph before Lemma 2.14 (p. 23), which sets up the isotypic decomposition (4) of the statement, applies Lemma 2.13 (proved in the range, s13 in this file) so that I_1, ..., I_r are all isomorphism classes; since by Lemma 2.13 every simple module occurs in (4) and the V_i are pairwise non-isomorphic, r is the number of isomorphism classes of simple modules, an obvious step. The fitNote's claim \"Lemma 2.13, p. 23, is not used in this proof\" contradicts the entry ref s13 of the same line. Proposed fitNote: left semisimple instead of semisimple (left = right is Corollary 2.17, outside the range); k = r because of Lemma 2.13, applied in the paragraph before Lemma 2.14.",
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Proposition 2.4 (a finitely generated semisimple module is a direct sum of finitely many simple modules)",
     "at": "s16",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s16",
     "verdict": "usedIn wrong",
     "note": "With fit \"same\" (see statementNote) Lemma 2.13 is needed for the claim that r is the number of isomorphism classes of simple modules, i.e. for the proof as well as for setting up (4); if both hold, usedIn is \"proof\"."
    },
    {
     "name": "",
     "at": "s16",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s16",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s16",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 1.8 (Schur's Lemma)",
     "at": "s17",
     "verdict": "rule unclear",
     "note": "Report message taken over: inText with provedAt inside the reading range, but without ref."
    },
    {
     "name": "",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 2.4 (a finitely generated semisimple module is a direct sum of finitely many simple modules)",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 1.8 (Schur's Lemma)",
     "at": "s9",
     "verdict": "rule unclear",
     "note": "Report message taken over: inText with provedAt inside the reading range, but without ref."
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 1.9 (endomorphisms of a direct sum of n copies are n x n matrices)",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Universal property of the direct sum",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 1.8 (Schur's Lemma)",
     "at": "s5",
     "verdict": "rule unclear",
     "note": "Report message taken over: inText with provedAt inside the reading range, but without ref. The text designates the result as \"Proposition 2.4\", a misprint; the result applied is Schur's Lemma a), so the name Proposition 1.8 is right for the reader."
    },
    {
     "name": "",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Jordan-Hölder theorem (composition series have the same length)",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 2.3 (an infinite direct sum of nonzero modules is not finitely generated)",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "A union of finite sets indexed by an infinite set I has cardinality at most #I",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Cantor-Schroeder-Bernstein theorem",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 2.1 (every submodule of a semisimple module is a direct summand)",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Jordan-Hölder theorem (complements of isomorphic summands are isomorphic)",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 2.1 (every submodule of a semisimple module is a direct summand)",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 2.14 (a ring decomposed into two-sided ideals is a product of rings)",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Ideals of a finite product of rings are products of ideals",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s19",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s19",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s20",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 2.7 (a finite product of rings is left semisimple iff each factor is)",
     "at": "s20",
     "verdict": "rule unclear",
     "note": "Report message taken over: inText with provedAt inside the reading range, but without ref."
    }
   ],
   "missing": []
  },
  "aa:endomorphisms-of-free-module/matrices-of-linear-maps": {
   "run": "2026-11-24 B aa-artin-wedderburn",
   "file": "check-3.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Lemma 1.5 (Hom(R, N) is naturally isomorphic to N)",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "aa:matrix-ring-semisimple/columns-are-simple-modules": {
   "run": "2026-11-24 B aa-artin-wedderburn",
   "file": "check-3.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 1.22 (two-sided ideals of a matrix ring)",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 1.9 (endomorphisms of a direct sum of n copies are n x n matrices)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Jordan-Hölder theorem (composition factors of a module are unique)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ag:deligne-riemann-hypothesis/lefschetz-pencils-and-rankin": {
   "run": "2026-12-15 B1290 ag-deligne-riemann-hypothesis",
   "file": "check.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Théorème (2.3) (Cup product pairing of complementary degrees is perfect duality)",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Twisted constant sheaves are equivalent to representations of fundamental group",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Théorème (2.8) (Twisted constant sheaf cohomology is dual to compact support cohomology)",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Weyl, The Classical Groups, Chapter VI, Section 1 (Partition forms describe symplectic group coinvariants in even tensor power)",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(1.14.3) (Z function of sheaf is alternating product of Frobenius determinants)",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(1.5.3) (Logarithmic derivative of inverse determinant generates traces of powers)",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Radius of absolute convergence is smallest absolute value of pole",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(1.14.3) (Z function of sheaf is alternating product of Frobenius determinants)",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Théorème (2.12) (Cup product pairing for direct images on curve is perfect)",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Compact subgroup of ℓ-adic Lie group is analytic",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(5.8) (Direct images of Lefschetz pencil are constant outside middle degree)",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Symplectic Lie algebra is generated by endomorphisms N(δ)",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s16",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s16",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Stalk of direct image is cohomology of fibre",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(1.5.4) (Zeta function is alternating product of Frobenius determinants on cohomology)",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s20",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s20",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s20",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Théorème de densité de Čebotarev (Points with Frobenius in null closed set have density 0)",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s23",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s24",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s25",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Fubini (Subset with fibres of measure 0 has measure 0)",
     "at": "s25",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(5.7) (General pencil of hyperplane sections is Lefschetz after re-embedding)",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Cohomology of X injects into cohomology of blow-up",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Suite spectrale de Leray (Spectral sequence from cohomology of direct images converges to cohomology)",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(5.8) (Direct images of Lefschetz pencil are constant outside middle degree)",
     "at": "s27",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s27",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Théorème de Lefschetz faible (Cohomology below dimension injects into that of smooth hyperplane section)",
     "at": "s27",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Théorème de Lefschetz faible (Cohomology below dimension injects into that of smooth hyperplane section)",
     "at": "s28",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(5.8) (Direct images of Lefschetz pencil are constant outside middle degree)",
     "at": "s28",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(5.8) (Direct images of Lefschetz pencil are constant outside middle degree)",
     "at": "s29",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s29",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s29",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s29",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s29",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s29",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(5.8) (Direct images of Lefschetz pencil are constant outside middle degree)",
     "at": "s30",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(5.8) (Direct images of Lefschetz pencil are constant outside middle degree)",
     "at": "s31",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(5.8) (Direct images of Lefschetz pencil are constant outside middle degree)",
     "at": "s32",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s34",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "First cohomology of constant sheaf on projective line is zero",
     "at": "s34",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s35",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "First cohomology of constant sheaf on projective line is zero",
     "at": "s35",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s36",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "First cohomology of constant sheaf on projective line is zero",
     "at": "s36",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s37",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "First cohomology of constant sheaf on projective line is zero",
     "at": "s37",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Formule de Künneth (Cohomology of k-fold product is tensor power of cohomology)",
     "at": "s38",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s38",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s40",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Théorème de Lefschetz faible (Cohomology below dimension injects into that of smooth hyperplane section)",
     "at": "s42",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": [
    {
     "name": "Open subgroup of ℓ-adic symplectic group is Zariski dense",
     "note": "An open subgroup of the ℓ-adic symplectic group Sp(F_u, ψ_u) is Zariski dense in Sp; hence the coinvariants of the image of π_1(U, u) in the even tensor power of F_u are the coinvariants of the whole symplectic group. A leaf (stated in the text in parentheses, without proof), applied in (3.7) before the theorem of Weyl."
    },
    {
     "name": "s14",
     "note": "Silent entry with ref to s14 (Lemme (5.11), a), W is stable under homothety): step b) obtains from exp(λN(δ′)) only the vectors δ″ + λψ(δ″, δ′)δ′; that the whole vector subspace spanned by δ′ and δ″ lies in W needs the stability of W under homothety shown in a)."
    },
    {
     "name": "(5.8) (Direct images of Lefschetz pencil are constant outside middle degree)",
     "note": "Silent leaf, the same (5.8) as in the lists of s12 and s27: Lemme (6.4) needs sheaves whose inverse image on U is constant; that this holds for the direct images in degrees other than n, for the quotient of the direct image in degree n by the vanishing part and for the intersection of the vanishing part with its orthogonal is given by (5.8) a) 1) and 3) (constancy outside the middle degree, the orthogonal of E is the space of invariants, monodromy x ↦ x ± (x, δ_s)δ_s), which the text does not cite here."
    },
    {
     "name": "Zeta function of variety over finite field is rational function with rational coefficients",
     "note": "For a variety over a finite field the zeta function Z(X_x, t) lies in Q(t). A silent leaf: the text asserts it at p. 296 (file p. 25) (\"et qu'en particulier le second membre est dans\") and uses it in (6.9) to conclude that the family of the β_j is defined over Q; the argument for it stands outside the range (p. 276, file p. 5, in the proof of (1.7) ⇒ (1.6): the series has integer coefficients and is rational over Q_ℓ by (1.5.4))."
    },
    {
     "name": "First cohomology of constant sheaf on projective line is zero",
     "note": "Silent leaf with case \"vanishing cycles zero\", the same leaf as in the lists of s34 to s37: if the vanishing cycles are zero, the direct image in degree n is constant by (5.8) b), and the E_2 term H^1(D, R^nf_*Q_ℓ) is zero because the first cohomology of a constant sheaf on the projective line is zero (stated two sentences earlier in C))."
    }
   ]
  },
  "ag:hasse-weil-bound/stepanov-bombieri": {
   "run": "2026-12-15 B1290 ag-hasse-weil-bound",
   "file": "check.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "The text constructs, with the Riemann-Roch theorem, a function that vanishes to high order at the fixed points of the Frobenius morphism and compares zeros and poles (pp. 238-239); this is the approach of \"Stepanov's method\". Only the lower bound differs (Galois covering of the projective line instead of extensions of the field and rationality of the zeta function).",
   "entries": [
    {
     "name": "(1) (Number ν<sub>r</sub>(C) is q<sup>r</sup>+1 minus sum of ω<sub>i</sub><sup>r</sup>)",
     "at": "s1",
     "verdict": "usedIn wrong",
     "note": "The proof applies (1), not only the statement: the two reductions of p. 239 (file p. 7), \"we may assume that q is an even power of p, by making a base field extension\" and \"it is sufficient to prove\" the bound for the number of points, pass between the numbers of points and the ω_i, which is possible only through (1). If both hold, usedIn is \"proof\"."
    },
    {
     "name": "Bound ν<sub>1</sub> = q+O(√q) is sufficient for Riemann hypothesis",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Function field of C is separable over purely transcendental subfield",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Riemann-Roch theorem (Dimension of R<sub>m</sub> is at least m+1−g)",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(iii) (Dimension grows by at most 1 from R<sub>m</sub> to R<sub>m+1</sub>)",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(vi) (R<sub>ℓ</sub><sup>(p<sup>μ</sup>)</sup> and R<sub>m</sub>∘φ have same dimension as R<sub>ℓ</sub> and R<sub>m</sub>)",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 1 (Number ν<sub>1</sub> is less than q+(2g+1)√q+1 for even power q > (g+1)<sup>4</sup>)",
     "at": "s12",
     "verdict": "rule unclear",
     "note": "The file has no entry and no block for Theorem 1 with (5), p. 236 (file p. 4), although its proof (pp. 238-239, file pp. 6-7, \"Proof of Theorem 1.\" to Q.E.D.) stands inside the range and applies the Lemma (\"By the lemma, the map\"), the Corollary and the Riemann-Roch theorem (\"By the Corollary of the lemma and by the Riemann-Roch theorem we have\"). Section III never applies the bound of Theorem 1; (8) repeats its argument (\"Arguing as before, but using\"). This is the first doubt of the first agent."
    },
    {
     "name": "(v) (Every f∘φ with f in R<sub>m</sub> is q-th power with divisor qφ((f)))",
     "at": "s9",
     "verdict": "rule unclear",
     "note": "The file has no entry. The proof of the Lemma, p. 237 (file p. 5), uses the divisor formula of (v) by its content, in the sentence after the chain of inequalities (the order of s_i∘φ at x_0 is q times the order of s_i), without its label. (v) is set out with a label on p. 236 (file p. 4) and derived in one sentence (\"Next, we note that since\"), but no place of the range uses it by its label. Second doubt of the first agent."
    },
    {
     "name": "(iv) (R<sub>m</sub>∘φ is contained in R<sub>mq</sub>)",
     "at": "s12",
     "verdict": "rule unclear",
     "note": "The file has no entry. The argument that (8) repeats uses (iv) by its content on p. 238 (file p. 6), where the product space is placed inside R with index ℓp^μ + mq to count the poles; the label (iv) is not named. Second doubt of the first agent."
    },
    {
     "name": "(v) (Every f∘φ with f in R<sub>m</sub> is q-th power with divisor qφ((f)))",
     "at": "s12",
     "verdict": "rule unclear",
     "note": "The file has no entry. The argument that (8) repeats uses (v) by its content on p. 238 (file p. 6): \"But since every\" element of the product space is a p^μ-th power; the label (v) is not named. Second doubt of the first agent."
    }
   ],
   "missing": []
  },
  "ag:lefschetz-trace-formula/reduction-to-curves-sga-4": {
   "run": "2026-12-15 B1290 ag-weil-rationality",
   "file": "check.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "I share the doubt. The proof on p. 155 is the first half of the existing proof \"Reduction to curves\" (fixed points of Frobenius as the intersection of its graph with the diagonal, expressed by traces through the fixed-point formula 25.1); for a complete nonsingular variety this ends the proof, and the reduction to curves that gives the existing proof its name does not occur. It is the only existing proof and the closest one.",
   "entries": [
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 25.1 (Fixed points counted with multiplicities equal alternating sum of traces)",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ag:riemann-roch-curves/special-case-of-hirzebruch": {
   "run": "2026-11-24 B ag-riemann-roch-curves",
   "file": "check-3.jsonl",
   "verdict": "rule unclear",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Theorem 10.4.5 (Hirzebruch-Riemann-Roch theorem)",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Example 8.1.6 (iii) (cohomology vanishes above the dimension)",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 10.3.10 (i) (the dual bundle has the negated Chern roots)",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Corollary 7.6.6 (the canonical divisor of a curve of genus g has degree 2g - 2)",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Remark 10.4.3 (Chern character and Todd class as polynomials in Chern classes)",
     "at": "s2",
     "verdict": "rule unclear",
     "note": "Not entered (inventory row: \"definition\"). The first line of the displayed computation cites the remark by number (\"by remark 10.4.3\"); the remark (p. 201, file p. 204, before Theorem 10.4.5) expands the definitions of ch and td as polynomials in the Chern classes, e.g. td(F) = 1 + 1/2 c1 + ..., which gives td(TX) = 1 + 1/2 c1(TX) at this place."
    }
   ],
   "missing": []
  },
  "ag:weil-rationality/trace-formula-and-poincare": {
   "run": "2026-12-15 B1290 ag-weil-rationality",
   "file": "check.jsonl",
   "verdict": "rule unclear",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 25.1 (Fixed points counted with multiplicities equal alternating sum of traces)",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "20.5 (Betti numbers agree with those of lift to characteristic zero)",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 25.6 (Fixed point without eigenvalue 1 of differential has multiplicity 1)",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "24.2f (Pushforward after pullback along finite map multiplies by degree)",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Every endomorphism becomes upper triangular over some extension field",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "24.2f (Pushforward after pullback along finite map multiplies by degree)",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Bourbaki, Algèbre, IV.5, Exercise 3 (Power series is rational exactly if Hankel determinants eventually vanish)",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "FT 4.26 (Degree n extension has n or 0 homomorphisms into 𝔽<sub>q<sup>m</sup></sub>)",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 24.1 (Cup-product pairings into top cohomology are perfect)",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ana:bolzano-weierstrass/monotone-subsequence": {
   "run": "2026-11-23 B ana-bolzano-weierstrass",
   "file": "check.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Peak Point Lemma (every real sequence has a monotone subsequence)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Monotone Convergence Theorem (a bounded monotone real sequence converges)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ana:cauchy-schwarz-inequality/discriminant-of-a-quadratic": {
   "run": "2026-11-23 B ana-cauchy-schwarz-inequality",
   "file": "check.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Equality for linearly dependent vectors",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "A real quadratic polynomial of constant sign has non-positive discriminant",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ana:continuous-functions-integrable/uniform-continuity": {
   "run": "2026-12-01 B ana-fundamental-theorem-of-calculus",
   "file": "check-3.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Lemma 3.3.1 (a continuous function on a closed bounded interval is bounded)",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 3.4.4 (continuous on [a, b] implies uniformly continuous)",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 3.3.2 (a continuous function on [a, b] attains its maximum and minimum)",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ana:fejer-theorem/the-fejer-kernel": {
   "run": "2026-11-24 B kt-bott-periodicity",
   "file": "check-3.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "I share the doubt: the approach (convolution with a positive kernel of integral 1 that concentrates at 0, integral split by uniform continuity) is that of \"The Fejér kernel is an approximate identity\", but the kernel is the Poisson kernel and the approximating Laurent polynomials are partial sums of Poisson means, not Cesàro means.",
   "entries": [
    {
     "name": "Weierstrass M-test",
     "at": "s34",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "A continuous function on a compact space is bounded",
     "at": "s34",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Gram–Schmidt process",
     "at": "s34",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Existence of a partition of unity subordinate to an open cover",
     "at": "s34",
     "verdict": "inText wrong",
     "note": "The text proves the existence of partitions of unity subordinate to an open cover of a compact Hausdorff space in Proposition 1.18 (\"A compact Hausdorff space X is paracompact\", with paracompact defined on p. 11 by the existence of subordinate partitions of unity), p. 35, proof pp. 35-36 (file pp. 39-40), outside the range. inText should be true with provedAt \"Proposition 1.18, pp. 35-36 (file pp. 39-40)\"."
    },
    {
     "name": "",
     "at": "s34",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ana:fundamental-theorem-of-algebra/galois-theory-and-odd-degree": {
   "run": "2026-12-01 B ana-fundamental-theorem-of-algebra",
   "file": "check-3.jsonl",
   "verdict": "rule unclear",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "Sylow 2-subgroup, odd-degree fixed field equals ℝ, no quadratic extension of ℂ: 'Galois theory and odd-degree real polynomials'.",
   "entries": [
    {
     "name": "Proposition 1.45 (criterion for being algebraically closed)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Product of distinct irreducible polynomials in characteristic zero is separable",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 3.10 (the splitting field of a separable polynomial is Galois)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Existence of Sylow subgroups",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 3.17 (fundamental theorem of Galois theory)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 1.20 (multiplicativity of degrees)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "GT, 4.17 (a nontrivial finite 2-group has a subgroup of index 2)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 3.25 (a quadratic extension is generated by a square root)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Intermediate value theorem",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Intermediate value theorem",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ana:fundamental-theorem-of-algebra/liouville-s-theorem-for-1-p": {
   "run": "2026-12-01 B ana-fundamental-theorem-of-algebra",
   "file": "check-3.jsonl",
   "verdict": "rule unclear",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "Sylow 2-subgroup, odd-degree fixed field equals ℝ, no quadratic extension of ℂ: 'Galois theory and odd-degree real polynomials'.",
   "entries": [
    {
     "name": "Proposition 1.45 (criterion for being algebraically closed)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Product of distinct irreducible polynomials in characteristic zero is separable",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 3.10 (the splitting field of a separable polynomial is Galois)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Existence of Sylow subgroups",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 3.17 (fundamental theorem of Galois theory)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 1.20 (multiplicativity of degrees)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "GT, 4.17 (a nontrivial finite 2-group has a subgroup of index 2)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 3.25 (a quadratic extension is generated by a square root)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Intermediate value theorem",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Intermediate value theorem",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ana:fundamental-theorem-of-calculus/uniform-continuity": {
   "run": "2026-12-01 B ana-fundamental-theorem-of-calculus",
   "file": "check-3.jsonl",
   "verdict": "rule unclear",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": "No numbered statement contains all three parts; the paragraph after Theorem 5.3.3 (p. 203) gives integrability and F' = f for continuous f, Theorem 5.3.1 gives the evaluation, and the third part follows from Theorem 5.3.1 by an obvious step (an antiderivative is continuous, a continuous f is integrable by Lemma 5.2.7). Fit same is acceptable.",
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "I share the doubt and can decide it: integrability by uniform continuity (Lemma 5.2.7) and the difference quotient of the integral function bounded by f near c (Theorem 5.3.3) are the approach of 'Uniform continuity and the mean value theorem'; Theorem 5.3.1 uses the mean value theorem on the subintervals of a partition instead of for two antiderivatives, a difference of detail. 'Geometric comparison of area and tangent' does not come into question.",
   "entries": [
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Corollary 5.2.3 (restriction of an integrable function is integrable)",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 3.4.8 (Lipschitz implies uniformly continuous)",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 4.2.4 (mean value theorem)",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 5.1.7 (refining a partition raises lower sums and lowers upper sums)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Exercise 1.1.9 (a supremum may be taken over a cofinal subset)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Exercise 1.2.9 (supremum of a sum set is the sum of the suprema)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 5.1.2 (lower and upper sums lie between m(b − a) and M(b − a))",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 5.1.7 (refining a partition raises lower sums and lowers upper sums)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 1.2.7 (supremum of A at most infimum of B)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ana:intermediate-value-theorem/supremum-of-the-points": {
   "run": "2026-11-23 B ana-intermediate-value-theorem",
   "file": "check.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Completeness of ℝ (a nonempty set bounded above has a supremum)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ant:adele-self-duality/product-of-local-characters": {
   "run": "2026-11-24 B ar-zeta-functional-equation",
   "file": "check-3.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "I share the doubt: the text proves only that ψ is trivial on K (the local fractional parts of a ∈ K sum to an integer), which is the first step of the existing proof Product of local characters; the duality argument of that proof is absent, but no other existing proof comes into question.",
   "entries": [],
   "missing": []
  },
  "ant:adelic-riemann-roch/poisson-summation-for-k-in-the-adeles": {
   "run": "2026-11-24 B ar-zeta-functional-equation",
   "file": "check-3.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s16",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ant:dedekind-zeta-abelian-factorization/euler-factors": {
   "run": "2026-11-24 B ar-dirichlet-primes-in-progressions",
   "file": "check-3.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s20",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s20",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Frobenius element of an unramified prime (Artin map)",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "H as the character group of Gal(K/ℚ)",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Characters of a subgroup of a finite abelian group extend to the whole group",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Factorization of 1 − T<sup>f</sup> over the f-th roots of unity",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Fundamental identity e<sub>p</sub> f<sub>p</sub> g<sub>p</sub> = [K : ℚ] for Galois extensions",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Total ramification of K over its maximal subfield unramified at p",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 19.14 (the maximal subfield of ℚ(ζ<sub>m</sub>) unramified at p)",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": [
    {
     "name": "H as the character group of Gal(K/ℚ)",
     "note": "The group H of primitive characters is the character group of Gal(K/ℚ) for K = ℚ(ζ_m)^φ(H); hence #H = [K : ℚ], and the subgroup H′ corresponds in the same way to the subfield K′. The reduction step uses this for #H = [K : ℚ] = f_p g_p; the entry stands only in the list of s21, whose own why names exactly this use, which lies in s26 since the split of finding f3."
    }
   ]
  },
  "ant:dedekind-zeta-continuation/tate-s-thesis": {
   "run": "2026-11-24 B ar-zeta-functional-equation",
   "file": "check-3.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s20",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s20",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s20",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s20",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s20",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Discriminant as the norm of the different",
     "at": "s20",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Local L-factors have no zeros",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Differentiation under the integral sign",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "The Gaussian is its own Fourier transform",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Integral of the standard character over yO<sub>v</sub>",
     "at": "s4",
     "verdict": "case wrong",
     "note": "Proposition 2.3.7 is proved by a case distinction (v real, v complex, v nonarchimedean); this result is applied only in the nonarchimedean case, so the entry needs case \"v nonarchimedean\" (rule S5 of the brief of the first agent)."
    },
    {
     "name": "",
     "at": "s19",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s19",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Compactness of the idele classes of norm 1",
     "at": "s19",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s19",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s13",
     "verdict": "rule unclear",
     "note": "Proposition 2.5.4 uses not the statement of Proposition 2.3.7 (the value of ρ_v) but the value Z_v(1_{O_v}, s) = N(𝔡_v)^(−1/2) L_v(s) computed inside its proof (\"by the proof of Proposition 2.3.7\")."
    },
    {
     "name": "",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Discriminant as the norm of the different",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "At most [K:ℚ] prime ideals of K lie over each rational prime",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Euler product of the Riemann zeta function",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": [
    {
     "name": "Euler product of the Dedekind zeta function",
     "note": "For Re s > 1 the sum of N(I)^(−s) over the nonzero ideals I of O_K equals the product over the nonzero prime ideals 𝔭 of 1/(1 − N(𝔭)^(−s)) (unique factorization of ideals). Leaf, taken over without proof in the display that defines ζ_K (p. 19). The last step of the proof identifies the product of the local factors 1/(1 − N(𝔭)^(−s)) with ζ_K(s), which Λ(s) contains; it is entered like the Euler product of the Riemann zeta function at s13."
    }
   ]
  },
  "ant:dirichlet-unit-theorem/logarithmic-embedding": {
   "run": "2026-11-23 B ant-dirichlet-unit-theorem",
   "file": "check-2.jsonl",
   "verdict": "rule unclear",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "GT, 1.57 (structure of finitely generated abelian groups)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "The norm of an algebraic integer is a rational integer",
     "at": "s2",
     "verdict": "rule unclear",
     "note": "The work proves this as Corollary 2.21 (Nm_{L/K}(α) ∈ A for α integral over an integrally closed A), outside the range; the entry has inText: false."
    },
    {
     "name": "(2.20) (the norm is the product of the conjugates)",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Conjugates of an algebraic integer are algebraic integers",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Algebraic integers form a ring",
     "at": "s2",
     "verdict": "rule unclear",
     "note": "The work proves this as Theorem 2.1 (\"The elements of L integral over A form a ring\"), outside the range; the entry has inText: false."
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "4.15 (a subgroup meeting every bounded set in finitely many points is a lattice)",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "4.26 (σ(O<sub>K</sub>) is a full lattice with covolume 2<sup>−s</sup>·|Δ|<sup>1/2</sup>)",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "4.19 (Minkowski's theorem)",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Norm of a principal ideal equals the absolute value of the norm of its generator",
     "at": "s7",
     "verdict": "rule unclear",
     "note": "The work proves this in Proposition 4.2 (the text later quotes it as \"From (4.2b) we know that ... N c = |Nm α|\"), outside the range; the entry has inText: false."
    },
    {
     "name": "Finitely many ideals of bounded norm",
     "at": "s7",
     "verdict": "rule unclear",
     "note": "The work proves this in the proof of Theorem 4.4 (\"for any integer M, there are only finitely many integral ideals a with N(a) < M\"), outside the range; the entry has inText: false."
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ant:gaussian-integers-euclidean/rounding-the-quotient": {
   "run": "2026-11-23 B dio-fermat-two-squares",
   "file": "check-3.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "Shared doubt: Theorem 6.6 proves factoriality by induction on the norm with Lemma 6.5, which rests on Corollary 5.7 (Euclidean algorithm), not through principal ideals; \"Rounding the quotient in ℂ\" is the only existing proof and the closest.",
   "entries": [
    {
     "name": "Theorem 6.4 (every Gaussian integer of norm greater than 1 is a product of primes)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 6.3 (a Gaussian integer of prime norm is prime)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 6.5 (a Gaussian prime that divides a product divides one of the factors)",
     "at": "s2",
     "verdict": "name wrong",
     "note": "The entry itself gives the usual name \"Euclid's lemma in the Gaussian integers\" (usualName; the brief uses the same name). By the rule of names the short name is then this usual name. Proposal: \"Lemma 6.5 (Euclid's lemma in the Gaussian integers)\"."
    }
   ],
   "missing": []
  },
  "ant:greenberg-wiles-formula/poitou-tate-and-local-euler": {
   "run": "2026-11-25 B dio-fermat-last-theorem",
   "file": "check-3.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Finiteness of H<sup>1</sup>(G<sub>S</sub>, M)",
     "at": "s16",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 2.17 (Tate's local duality theorem)",
     "at": "s16",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Poitou–Tate nine-term exact sequence",
     "at": "s16",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Global Euler characteristic formula",
     "at": "s16",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ant:tate-local-functional-equation/fubini-and-fourier-inversion": {
   "run": "2026-11-24 B ar-zeta-functional-equation",
   "file": "check-3.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Fubini–Tonelli theorem",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "apt:bernstein-moments/differentiating-the-binomial": {
   "run": "2026-11-23 B apt-weierstrass-approximation-theorem",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "I can decide the doubt in favour of the same proof: the source obtains the first and second moments from the binomial identity sum p_{n,k}(t) = 1 by differentiating it (Lemma 1) and differentiating again (Lemma 2), which is literally the approach named 'Differentiating the binomial theorem'; only the idea text of the existing proof describes a different mechanism (the index shift (k/n)C(n, k) = C(n − 1, k − 1)).",
   "entries": [
    {
     "name": "Binomial Theorem for Integral Index (expansion of (x + y)<sup>n</sup>)",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Binomial Theorem for Integral Index (expansion of (x + y)<sup>n</sup>)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "apt:discrete-fourier-analysis/orthogonality-of-characters": {
   "run": "2026-11-24 B ar-dirichlet-primes-in-progressions",
   "file": "check-3.jsonl",
   "verdict": "rule unclear",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s18",
     "verdict": "rule unclear",
     "note": "The proof opens with the reduction \"By duality it suffices to consider ⟨g1, g2⟩\": one sentence that states a reduction of the claim and justifies it by the duality of Corollary 18.35; the rest of the proof treats only ⟨g1, g2⟩. In the same file the reductions in Theorem 19.16 (s25) and in the proof of (5) (s26) are steps with stepOf. The rule of proof steps does not say whether a one-sentence reduction without a paragraph of its own is a part for which the source says what it shows."
    },
    {
     "name": "Corollary 18.34 (characters separate the elements of a finite abelian group)",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "apt:poisson-summation-lca/fourier-inversion": {
   "run": "2026-11-24 B ar-zeta-functional-equation",
   "file": "check-3.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "The dual of 𝔸/K is K",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Fourier inversion theorem for K-periodic functions",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Self-duality of the Tamagawa measure (Fourier inversion on 𝔸)",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": [
    {
     "name": "Ideals as lattices (a fractional ideal of O<sub>K</sub> is a lattice in K ⊗ ℝ)",
     "note": "Under the embedding of K into ∏_{v archimedean} K_v, a nonzero fractional ideal I of O_K is a lattice (discrete, of full rank). Silent; node ant:minkowski-lattice. The proof of Lemma 2.5.5 needs it to conclude that the sum over a ∈ I of the rapidly decreasing archimedean factors converges absolutely and uniformly; the text does not name it."
    }
   ]
  },
  "apt:weierstrass-approximation-theorem/bernstein-polynomials": {
   "run": "2026-11-23 B apt-weierstrass-approximation-theorem",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Binomial Theorem for Integral Index (expansion of (x + y)<sup>n</sup>)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Continuous Function on Closed Real Interval is Uniformly Continuous",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "A continuous function on a closed interval is bounded",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ar:dirichlet-nonvanishing/cyclotomic-zeta-function": {
   "run": "2026-11-24 B ar-dirichlet-primes-in-progressions",
   "file": "check-3.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "I share the doubt: the text writes the zeta function of ℚ(ζ_m) as the product of the L(s, χ) and obtains L(1, χ) ≠ 0 from the simple pole of ζ_K (analytic class number formula) and the holomorphy of L(s, χ) on Re s > 0; the closest existing proof uses the same product but gets the contradiction from Landau's theorem. The proof named is the closest one.",
   "entries": [
    {
     "name": "",
     "at": "s22",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s22",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 19.12 (analytic class number formula)",
     "at": "s22",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 16.3 (ζ(s) has a simple pole at s = 1)",
     "at": "s22",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s22",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s25",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ar:dirichlet-primes-in-progressions/dirichlet-l-functions": {
   "run": "2026-11-24 B ar-dirichlet-primes-in-progressions",
   "file": "check-3.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 16.3 (ζ(s) has a simple pole at s = 1)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 18.3 (2) (Mertens' second theorem)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s24",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ar:euler-product-zeta/expansion-into-geometric": {
   "run": "2026-11-23 B ar-euler-product-zeta",
   "file": "check.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Geometric series",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Absolutely convergent series may be multiplied out and rearranged",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Fundamental theorem of arithmetic",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Convergence of the series of 1/n<sup>σ</sup> for σ > 1",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ar:flat-deformations/raynaud-s-theorem-on-finite": {
   "run": "2026-11-25 B dio-fermat-last-theorem",
   "file": "check-3.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "I can decide the doubt: the existing proof 'Raynaud's theorem on finite flat group schemes' consists in describing flat (good) liftings by a full subcategory closed under subobjects, quotients and products and applying the existence of universal deformations for such subcategories; the text does exactly this (Theorem 2.36 applied to the category D of p. 78, whose closure property at ℓ rests on Lemma 2.22 (a), citing [Ray]). Same proof; the doubt need not stand.",
   "entries": [
    {
     "name": "Theorem 2.2 (Hermite–Minkowski)",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 2.42 (generators of a pro-ℓ group)",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 2.22 (a) (good and ordinary modules are closed under subobjects, quotients and products)",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s23",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Section 2.4 (extensions of M by M correspond to liftings to the dual numbers)",
     "at": "s24",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Section 2.4 (extensions of M by M correspond to liftings to the dual numbers)",
     "at": "s25",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": [
    {
     "name": "ref s21: Theorem 2.36 (existence of the universal deformation of type D), applied silently",
     "note": "The step from O-algebra homomorphisms R_D → k[ε] to liftings of ρ̄ of type D to k[ε] modulo conjugation is the universal property of R_D (Theorem 2.36), which the proof does not name (as in the silent entry of Lemma 2.38, s23)."
    },
    {
     "name": "ref s21: Theorem 2.36 (existence of the universal deformation of type D), applied silently",
     "note": "The proof of Lemma 2.40 repeats the argument of Lemma 2.39 'in a very similar manner' over O/λ^n; that argument applies the universal property of R_D (Theorem 2.36), which therefore belongs in the list of Lemma 2.40 as well."
    }
   ]
  },
  "ar:galois-representations-modular-forms/jacobians-of-modular-curves-k": {
   "run": "2026-11-25 B dio-fermat-last-theorem",
   "file": "check-3.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Lemma 1.48 (the rational ℓ-adic Tate module of A<sub>f</sub> is free of rank two over K<sub>f</sub> ⊗ Q<sub>ℓ</sub>)",
     "at": "s37",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 1.29 (Eichler–Shimura relation)",
     "at": "s37",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Good reduction of J1(N) away from N",
     "at": "s37",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s37",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 2.3 (Chebotarev density theorem)",
     "at": "s37",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "[R3], section 2 (Ribet: irreducibility of the Galois representation of a newform)",
     "at": "s37",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "[Ca1], Thm. (A) (Carayol's local–global compatibility)",
     "at": "s37",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Deligne–Rapoport: reduction of the modular curve at p ∥ N",
     "at": "s37",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Results on ℓ-divisible groups and the reduction of abelian varieties",
     "at": "s37",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 1.29 (Eichler–Shimura relation)",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Perfect Weil pairing on the Tate module of the Jacobian",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Hecke operators are adjoint to their conjugates by the Atkin–Lehner involution",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": [
    {
     "name": "[ST] (for p ∤ N the ℓ-adic Tate module of J may be identified with that of its reduction mod p, J having good reduction at p)",
     "note": "For a prime p not dividing N, J has good reduction at p, and T_ℓ(J) can be identified with the ℓ-adic Tate module of the reduction J/F_p (Serre–Tate); this gives the Frobenius endomorphism F on V_ℓ of which Theorem 1.41 speaks. usedIn 'statement'; leaf, inText false, cites [ST]."
    }
   ]
  },
  "ar:mazur-multiplicity-one/dieudonne-modules-and-q-expansion": {
   "run": "2026-11-25 B dio-fermat-last-theorem",
   "file": "check-3.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Theorem 2.31 (Fontaine–Laffaille: D is an O-additive equivalence on good modules that preserves cardinality)",
     "at": "s84",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s84",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "[Maz1] prop. II.14.2 or [BLR] (every Jordan–Hölder constituent of J0(N)[ℓ][m] is ρ̄<sub>m</sub>)",
     "at": "s84",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s84",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "[W3], thm. 2.1 (multiplicity one when ℓ exactly divides N)",
     "at": "s84",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 4.27 (Oda: the Fontaine–Laffaille module of A[ℓ] and the cotangent space)",
     "at": "s86",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "The cotangent space of a Jacobian is the space of differentials",
     "at": "s86",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": [
    {
     "name": "Theorem 1.33 (S2(Γ, A) is the space of regular differentials on the modular curve when N is invertible in A), applied silently",
     "note": "The passage from H^0(X, Ω^1_(X/F_ℓ)) to S2(Γ0(N), F_ℓ) in (4.5.1) for ℓ ∤ N is Theorem 1.33 (q-expansion principle) with A = F_ℓ; the text does not name it at this place. Leaf (stated on p. 39 with references, no proof), inText false, cites [DI] sec. 12.3, [DR], [Kat]."
    }
   ]
  },
  "ar:mod3-modularity/langlands-tunnell-and-a-weight": {
   "run": "2026-11-25 B dio-fermat-last-theorem",
   "file": "check-3.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Theorem 3.9 (Langlands–Tunnell)",
     "at": "s39",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Remark 3.6 (the mod ℓ representation of a weight one newform comes from a weight two newform)",
     "at": "s39",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ar:modularity-lifting/taylor-wiles-patching": {
   "run": "2026-11-25 B dio-fermat-last-theorem",
   "file": "check-3.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s57",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s57",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s57",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s52",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s52",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s52",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s52",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s52",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s52",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 2.3 (Chebotarev density theorem)",
     "at": "s43",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s49",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 5.29 (complete intersection property can be checked modulo λ)",
     "at": "s117",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s117",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Nakayama's lemma",
     "at": "s117",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s55",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s55",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s48",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s48",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 2.17 (Tate's local duality theorem)",
     "at": "s46",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s46",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 1.27 (coefficients of newforms)",
     "at": "s46",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s46",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s47",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s47",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 4.23 (the degeneracy map to L<sub>T</sub> is Hecke-linear)",
     "at": "s47",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s47",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s81",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s81",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s79",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s79",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s76",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s78",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s78",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s78",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s66",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s66",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s66",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 4.1 (generators of the Hecke algebra)",
     "at": "s66",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s65",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s65",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 1.27 (coefficients of newforms)",
     "at": "s65",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s42",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 2.7 (the conductor of a reduction divides the conductor)",
     "at": "s42",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Shimura's formula for the Petersson product",
     "at": "s80",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Euler product of the Rankin series D(g, h, s)",
     "at": "s80",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s80",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 4.28 (Ihara's lemma and Wiles' exact sequence for degeneracy maps)",
     "at": "s83",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s83",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "[LO], prop. 6",
     "at": "s88",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s88",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s54",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s54",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s54",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s50",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s89",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s89",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s89",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s98",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s98",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s93",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s93",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Structure theorem for finitely generated modules over a principal ideal domain",
     "at": "s94",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(5.2.7) (Fitting ideals and base change)",
     "at": "s97",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s97",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(5.2.9) (tangent space of a quotient of a power series ring)",
     "at": "s108",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s108",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s107",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s107",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s100",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s106",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s106",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s122",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s105",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s105",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "[Mat], thm. 17.4 (iii) (in a Cohen–Macaulay ring a system of parameters is a regular sequence)",
     "at": "s102",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s102",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": [
    {
     "name": "ref s6: Lemma 1.38 (the Tate module of the Jacobian is self-dual as a Hecke module), applied silently",
     "note": "The isomorphism of T_(F_ℓ)-modules J0(N)[ℓ] ≅ Hom_(F_ℓ)(J0(N)[ℓ], F_ℓ) used to reduce Theorem 4.18 to Theorem 4.26 is the reduction mod ℓ of the Hecke-equivariant self-duality of T_ℓ(J) (Lemma 1.38, restated as (4.4.2)); the text does not name it."
    }
   ]
  },
  "ar:numerical-criterion/complete-intersections-and-the": {
   "run": "2026-11-25 B dio-fermat-last-theorem",
   "file": "check-3.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s115",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s115",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s115",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s115",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s114",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s114",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s114",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s114",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s113",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "[Mat], thm. 17.4 (iii) (in a Cohen–Macaulay ring a system of parameters is a regular sequence)",
     "at": "s103",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s110",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s110",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s110",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Nakayama's lemma",
     "at": "s110",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s112",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s109",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s109",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Nakayama's lemma",
     "at": "s91",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ar:perron-formula/standard": {
   "run": "2026-11-24 B ar-prime-number-theorem",
   "file": "check.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Cauchy's integral theorem",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ar:prime-number-theorem/contour-integration-hadamard": {
   "run": "2026-11-24 B ar-prime-number-theorem",
   "file": "check.jsonl",
   "verdict": "rule unclear",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "I can decide the doubt: the approach (truncated Perron formula for ψ as a contour integral of −ζ′/ζ · x^s/s, residue −x at s = 1, contour moved into a zero-free region left of Re s = 1 with bounds for ζ′/ζ there) is the contour-integration approach; working with ψ instead of ψ_1 and with a quantitative zero-free region instead of Hadamard-product bounds are differences of detail, not of approach.",
   "entries": [
    {
     "name": "",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Residue theorem",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s17",
     "verdict": "rule unclear",
     "note": "The PNT proof applies the quantitative zero-free region of Lemma I.4.2, which states ar:zero-free-region in a weaker form; the rules do not say whether one result of the source can give lines for two nodes (doubt 1 of the first agent)."
    },
    {
     "name": "Lemma 0.2.3 (Euler product formula)",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s16",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s16",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Cauchy's integral formula (derivative of a holomorphic function as a circle integral)",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ar:prime-number-theorem/elementary-proof-selberg-erdos": {
   "run": "2026-11-23 B ar-prime-number-theorem",
   "file": "check-3.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "Doubt shared: \"Elementary proof (Selberg, Erdős)\" is the only existing proof that comes into question (elementary, from Selberg's formula (1)), and its name covers this paper; its idea describes the later iteration on R(x), whereas the text compares a and A through Lemmas 2 to 4 and uses (2).",
   "entries": [
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "I (the lower limit a of θ(x)/x is positive)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "IV (the upper limit A of θ(x)/x is at most 1.5)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Equivalence of the two forms of the prime number theorem",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(1) (Selberg's asymptotic formula for sums of log p over primes and products of two primes)",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s29",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s29",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(1) (Selberg's asymptotic formula for sums of log p over primes and products of two primes)",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "II (the sum of log p / p over p ≤ x is (1 + o(1)) log x)",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s16",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s16",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "IV (the upper limit A of θ(x)/x is at most 1.5)",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "I (the lower limit a of θ(x)/x is positive)",
     "at": "s19",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "IV (the upper limit A of θ(x)/x is at most 1.5)",
     "at": "s19",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s19",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "II (the sum of log p / p over p ≤ x is (1 + o(1)) log x)",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(1) (Selberg's asymptotic formula for sums of log p over primes and products of two primes)",
     "at": "s22",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s23",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s23",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "II (the sum of log p / p over p ≤ x is (1 + o(1)) log x)",
     "at": "s23",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s24",
     "verdict": "usedIn wrong",
     "note": "After the split into the steps s32 and s33, the proof of Lemma 4 applies Lemma 3 (its exceptional set (20)) only in the step s32, which has its own entry with ref s23. At s24 the entry stands at the wording of Lemma 4 (\"Let p1 be the smallest prime satisfying (21)\"): the statement needs Lemma 3 for p1 to exist; usedIn should be \"statement\"."
    },
    {
     "name": "",
     "at": "s24",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s24",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s32",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "II (the sum of log p / p over p ≤ x is (1 + o(1)) log x)",
     "at": "s32",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s33",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s33",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s30",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s30",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s30",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": [
    {
     "name": "II (the sum of log p / p over p ≤ x is (1 + o(1)) log x)",
     "note": "Σ_{p ≤ x} log p / p = [1 + o(1)] log x."
    }
   ]
  },
  "ar:semistable-modularity-irreducible-3/residual-modularity-and-lifting": {
   "run": "2026-11-25 B dio-fermat-last-theorem",
   "file": "check-3.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s58",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s58",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 3.20 (an elliptic curve is modular if one of its ℓ-adic representations is)",
     "at": "s58",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ar:semistable-modularity/3-adic-lifting-and-the-3-5": {
   "run": "2026-11-25 B dio-fermat-last-theorem",
   "file": "check-3.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s59",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s59",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ar:serre-level-weight-two/diamond-s-refinement": {
   "run": "2026-11-25 B dio-fermat-last-theorem",
   "file": "check-3.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "[Di1] thm. 1.1, thm. 5.1 and lemma 2.1 (Diamond's refinement of level lowering)",
     "at": "s40",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 2.7 (the conductor of a reduction divides the conductor)",
     "at": "s40",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "[Gro] sec. 8 and [Edi] sec. 2.4 (the power of ℓ in the level)",
     "at": "s40",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ar:taylor-wiles-minimal/patching-with-taylor-wiles": {
   "run": "2026-11-25 B dio-fermat-last-theorem",
   "file": "check-3.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s53",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s53",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s53",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s53",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s53",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s53",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s35",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 2.3 (Chebotarev density theorem)",
     "at": "s35",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Inflation-restriction exact sequence",
     "at": "s35",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s35",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 2.47 (finite subgroups of PGL2)",
     "at": "s35",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s35",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s32",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s29",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s29",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 2.17 (Tate's local duality theorem)",
     "at": "s29",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s29",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 2.28 (order of the flat Selmer condition for good representations)",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 2.29 (order of the semistable Selmer condition for ordinary representations)",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 2.22 (d) (being good or ordinary depends only on the restriction to inertia)",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 2.25 (b) (a good lift of an ordinary residual representation is good and ordinary)",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "[CPS], table 4.5 (cohomology of SL2 over finite fields)",
     "at": "s34",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s41",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "No newforms of weight 2 and level 1",
     "at": "s41",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Q(√−3) has no non-trivial everywhere unramified extension",
     "at": "s41",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s31",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Hensel's lemma",
     "at": "s30",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Nakayama's lemma",
     "at": "s30",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s44",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s44",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s44",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 2.47 (finite subgroups of PGL2)",
     "at": "s69",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s68",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s68",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 4.1 (generators of the Hecke algebra)",
     "at": "s68",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 3.2 (Carayol, Livné: trace condition at a prime dividing the level)",
     "at": "s67",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s67",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s67",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s67",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 2.3 (Chebotarev density theorem)",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Characters determine semisimple representations in characteristic zero",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Brauer–Nesbitt theorem",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 1.22 (decomposition of the cusp forms by newforms)",
     "at": "s64",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s64",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s73",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Nakayama's lemma",
     "at": "s73",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s73",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s73",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s73",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s73",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s73",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s75",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Serre duality",
     "at": "s71",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s71",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Dimension of the space of weight 2 modular forms (dim M2(Γ) = g + s − 1)",
     "at": "s74",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Riemann–Hurwitz formula",
     "at": "s74",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s74",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s74",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Serre duality",
     "at": "s72",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s72",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "[W3], lemma 2.2",
     "at": "s72",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s70",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s45",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s45",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s51",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 5.29 (complete intersection property can be checked modulo λ)",
     "at": "s51",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s118",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s118",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Nakayama's lemma",
     "at": "s120",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Krull's principal ideal theorem",
     "at": "s120",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": [
    {
     "name": "Theorem 2.3 (Chebotarev density theorem), applied silently",
     "note": "From the element given by Lemma 4.11 the proof passes to a prime p ≡ 1 mod ℓ, p ∤ 6N∏q, with tr(ρ̄(Frob_p))^2 ≠ (p + 1)^2; choosing a prime with prescribed Frobenius is the Chebotarev density theorem, which the text names at the other such places (Theorem 2.49, Lemma 3.27, Proposition 2.6) but not here. Leaf, inText false."
    },
    {
     "name": "ref s43: Lemma 3.27 (the Galois representation into T<sub>Σ</sub> and the surjection R<sub>Σ</sub> → T<sub>Σ</sub>), applied silently",
     "note": "The J_n-structure built in the minimal case consists of the surjections φ_(Q_n): R_(Q_n) → T_(Q_n) and φ_∅: R_∅ → T_∅ of the diagram on p. 100; their existence and compatibility are Lemma 3.27 (a), (b) for Σ = Q_n and Σ = ∅, which the proof does not name."
    }
   ]
  },
  "ar:wiles-three-five-switch/rubin-s-variant-with-faltings": {
   "run": "2026-11-25 B dio-fermat-last-theorem",
   "file": "check-3.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "X0(15) has only four non-cuspidal rational points, none of them semistable",
     "at": "s60",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s60",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s60",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s60",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 3.20 (an elliptic curve is modular if one of its ℓ-adic representations is)",
     "at": "s60",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Klein: the modular curve X(5) has genus 0",
     "at": "s61",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "A curve of genus 0 with a rational point is the projective line",
     "at": "s61",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Faltings' theorem (Mordell conjecture)",
     "at": "s61",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ar:zeta-functional-equation/tate-s-thesis": {
   "run": "2026-11-24 B ar-zeta-functional-equation",
   "file": "check-3.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ar:zeta-no-zeros-on-re1/mertens-3-4-1-inequality": {
   "run": "2026-11-24 B ar-prime-number-theorem",
   "file": "check.jsonl",
   "verdict": "rule unclear",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ca:hilbert-basis-theorem/ideals-of-leading-coefficients": {
   "run": "2026-12-01 B ca-hilbert-nullstellensatz",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Proposition 1.2 (equivalent conditions for a noetherian ring)",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ca:hilbert-nullstellensatz/rabinowitsch-s-trick": {
   "run": "2026-12-01 B ca-hilbert-nullstellensatz",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ca:koszul-complex-exact/induction-on-length": {
   "run": "2026-11-25 B dio-fermat-last-theorem",
   "file": "check-3.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "[Mat], th. 16.4 (long exact sequence of Koszul homology)",
     "at": "s104",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ca:weak-nullstellensatz/residue-field-via-zariski": {
   "run": "2026-12-01 B ca-hilbert-nullstellensatz",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Remark on p. 14 (every proper ideal is contained in a maximal ideal)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ca:zariski-lemma/artin-tate-lemma": {
   "run": "2026-12-01 B ca-hilbert-nullstellensatz",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "I share the doubt and decide it for Artin–Tate lemma: the text ends as that proof does (k(x1) would equal k[x1][1/d], contradicted by infinitely many irreducible polynomials); only the way to k[x1][1/d] differs (integrality and normality of k[x1] instead of the Artin–Tate lemma), and Noether normalization does not occur.",
   "entries": [
    {
     "name": "Proposition 1.40 (an algebraic element becomes integral after multiplying by a denominator)",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 1.38 (integral elements form a subalgebra)",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 1.43 (unique factorization domains are integrally closed)",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Unique factorization in the polynomial ring k[x1]",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Existence of a monic irreducible factor of a nonconstant polynomial",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "cc:halting-problem-undecidable/diagonalization": {
   "run": "2026-12-01 B cc-halting-problem-undecidable",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "Diagonalization: the proof assumes chi_K computable, defines d halting exactly when e is not in K, and contradicts at the index k of d; c.e.-ness comes as the domain of mu y T(x,x,y). This is the approach of the existing proof.",
   "entries": [
    {
     "name": "Theorem 6.1 (Kleene's normal form theorem)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 6.9 (4) (a set is c.e. iff it is the domain of a partial computable function)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "co:inclusion-exclusion/counting-each-element": {
   "run": "2026-11-23 B co-inclusion-exclusion",
   "file": "check-2.jsonl",
   "verdict": "rule unclear",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "The corollary is derived from Theorem 2.1.2, whose proof counts the contribution of each element and shows that an element outside the intersection of the complements is counted by a vanishing alternating sum of binomial coefficients; this is the approach of \"Counting the contribution of each element\" in the proof file.",
   "entries": [
    {
     "name": "De Morgan's law",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Equation 1.3.1 (the alternating sum of binomial coefficients is zero)",
     "at": "s1",
     "verdict": "rule unclear",
     "note": "Quote verbatim at p. 47 (page image); application, name, statement and inText are right: equation (1.3.1) stands on p. 18 in Section 1.3 (substitution x = -1 into the binomial theorem, n >= 1), outside the range. Open is only the field case: the proof announces two claims (\"We need to show that each element of [the intersection of the complements] is counted once by the right hand side, and every other element of S is counted zero times. The first of these is easy\"), which at the same time split S by where x lies."
    }
   ],
   "missing": []
  },
  "co:polynomial-freiman-ruzsa/entropic-ruzsa-distance-gowers": {
   "run": "2026-11-23 B co-polynomial-freiman-ruzsa",
   "file": "check-2.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s64",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s64",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Extreme value theorem",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s40",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s37",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s39",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s38",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s57",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s57",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s60",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s47",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s46",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(A.3) (chain rule for entropy)",
     "at": "s47",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s57",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s61",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(A.3) (chain rule for entropy)",
     "at": "s58",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s58",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s57",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s62",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s57",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s63",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s57",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(A.3) (chain rule for entropy)",
     "at": "s57",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s39",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(A.15) (conditional Ruzsa distance through independent copies)",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s40",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s34",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s30",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s16",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(A.15) (conditional Ruzsa distance through independent copies)",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(A.3) (chain rule for entropy)",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s16",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Remark 4.3 (in characteristic 2 the minus signs may be replaced by plus signs)",
     "at": "s30",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s30",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s30",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s23",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s66",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(A.9) (conditional mutual information in terms of joint entropies)",
     "at": "s56",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s56",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s56",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s23",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s67",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s67",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s30",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s30",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s28",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s30",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s29",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s32",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s19",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Remark 4.3 (in characteristic 2 the minus signs may be replaced by plus signs)",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s24",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s25",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s32",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s31",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s31",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s31",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s35",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s33",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s33",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s35",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s20",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s20",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s20",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s53",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s54",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s54",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "[36, Theorem 1.11(i)] (zero distance to the negative forces uniformity on a coset)",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "[37, Lemma 2.14] (Ruzsa covering lemma)",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s65",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s52",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s51",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s50",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s65",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": [
    {
     "name": "(A.4) (subadditivity of entropy for two variables, with equality exactly for independence), ref s44",
     "note": "I[X : Y] = H[X] + H[Y] − H[X, Y] vanishes for independent X, Y; used silently to pass from (A.10) to (A.11), whose hypothesis is exactly the independence of X and Y."
    }
   ]
  },
  "ct:yoneda-lemma/standard": {
   "run": "2026-12-01 B ct-yoneda-lemma",
   "file": "check.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 1.3.11 (a natural transformation is a natural isomorphism iff all its components are isomorphisms)",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Exercise 1.3.29 (naturality in two variables is naturality in each variable separately)",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "cv:euler-lagrange-equation-theorem/integration-by-parts-lagrange": {
   "run": "2026-12-01 B cv-euler-lagrange-equation-theorem",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": "Statement at p. 6 as given. Fit \"same\" rests on the step from a weak local minimum to a vanishing first variation, which the text does not carry out but treats as obvious (\"Extremising S will yield a differential equation\", critical point defined by the vanishing derivative); n = 1 and the affine change of the interval are substitutions. I accept it.",
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "Differentiate the action, integrate the term with the derivative of the variation by parts with vanishing end values, apply the fundamental lemma: the existing proof \"Integration by parts\".",
   "entries": [
    {
     "name": "Differentiation under the integral sign",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Chain rule in several variables",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Integration by parts",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Exercise 3 (the function θ is smooth)",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Products of smooth functions are smooth",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "cv:fundamental-lemma/a-bump-where-f-is-positive": {
   "run": "2026-12-01 B cv-euler-lagrange-equation-theorem",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": "Proof for n = 1 at pp. 4-5; fit \"part\" is right: one variable, C2 test functions (a weaker hypothesis than testing with all C1 variations, so our one-variable claim follows by the affine change of the interval); the several-variable part is not proved.",
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "Contradiction at a point with f > 0, a neighbourhood with f > c, a nonnegative bump with positive integral and the estimate: the approach of \"A bump where f is positive\".",
   "entries": [
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "de:poisson-integral-formula/green-s-function-by-reflection": {
   "run": "2026-11-24 B kt-bott-periodicity",
   "file": "check-3.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "I share the doubt: for the part that the text proves (boundary convergence) it uses the same three properties of the kernel as the last step of \"Green's function by reflection in the sphere\" (positive, integral 1, concentration), but it obtains the kernel from a Fourier series and not from a Green's function. The closest existing proof is the right value.",
   "entries": [
    {
     "name": "Term-by-term integration of a uniformly convergent series",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Weierstrass M-test",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "A continuous function on a compact space is uniformly continuous",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Term-by-term integration of a uniformly convergent series",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": [
    {
     "name": "A continuous function on a compact space is bounded",
     "note": "A continuous function on the compact space X × S¹ is bounded; here it gives a bound, uniform in x and θ, for the integral of |f(x, e^{it}) − f(x, e^{iθ})|, so that by (c) the integral I′δ becomes small."
    }
   ]
  },
  "dio:fermat-last-theorem/frey-curve-level-lowering": {
   "run": "2026-11-25 B dio-fermat-last-theorem",
   "file": "check-3.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Fermat's Last Theorem for exponent 3",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Weight 2 cusp forms are holomorphic differentials on the modular curve",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "The modular curve X0(2) has genus 0",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Fermat's theorem for exponent 4 (x<sup>4</sup> + y<sup>4</sup> = z<sup>2</sup> has no non-trivial solution)",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 2.9 (c) (Mazur: irreducibility for semistable curves)",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 2.11 (a) (good reduction: unramified, trace p + 1 − #E(F<sub>p</sub>))",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 1.5 (Tate's uniformization)",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "[Edi], prop. 8.2 (finite flat group schemes and the Tate curve)",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "dio:fermat-two-squares/gaussian-integers": {
   "run": "2026-11-23 B dio-fermat-two-squares",
   "file": "check-3.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s6",
     "verdict": "rule unclear",
     "note": "Theorem 9.6 proves only existence; the uniqueness clause of the target is Theorem 8.1 (p. 24), to which the proof of Theorem 9.6 does not refer. Fit \"same\" of s6 depends on this entry."
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 6.5 (a Gaussian prime that divides a product divides one of the factors)",
     "at": "s11",
     "verdict": "name wrong",
     "note": "The entry itself gives the usual name \"Euclid's lemma in the Gaussian integers\" (usualName; the brief uses the same name). By the rule of names the short name is then this usual name. Proposal: \"Lemma 6.5 (Euclid's lemma in the Gaussian integers)\"."
    },
    {
     "name": "Theorem 6.3 (a Gaussian integer of prime norm is prime)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "dio:gelfond-schneider/auxiliary-function-and-siegel": {
   "run": "2026-11-24 B dio-gelfond-schneider",
   "file": "check-3.jsonl",
   "verdict": "rule unclear",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "I can decide the doubt: the text builds an auxiliary exponential polynomial with small integer coefficients by Siegel's lemma (1. step) and compares an arithmetic lower bound (3. step, norm of λ) with an analytic upper bound (4. step, Cauchy's formula) for a non-zero value of a derivative; this is the approach of \"Auxiliary function and Siegel's lemma\". The use of the first non-vanishing derivative instead of an extrapolation of zeros is a difference of individual results, not of the approach. The other existing proof (Schneider–Lang) does not come into question.",
   "entries": [
    {
     "name": "Finitely many algebraic numbers lie in a common number field",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Uniqueness of the power series representation of an entire function",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Vandermonde determinant (a Vandermonde-type matrix of distinct non-zero numbers has full rank)",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(4.2) (an entire function equals its Taylor series around every point)",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Triangle inequality and ultrametric inequality for absolute values",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Siegel's Lemma 2.4.6 (small integral solutions of linear systems over a number field)",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "The norm of a non-zero algebraic integer is a non-zero rational integer",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Triangle inequality and ultrametric inequality for absolute values",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(4.2) (an entire function equals its Taylor series around every point)",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 4.1.9 (Cauchy's integral formula)",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Riemann's theorem on removable singularities",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "dio:sqrt-irrational/exponents-in-the-prime": {
   "run": "2026-12-01 B dio-sqrt-irrational",
   "file": "check.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "The proof compares the parity of the exponent of q in nb^2 and a^2, as in the existing proof 'Exponents in the prime factorization'; 'Parity (√2)' uses lowest terms and divisibility by 2, which does not occur.",
   "entries": [
    {
     "name": "Lemma (a positive integer is a square iff all exponents of its prime factorization are even)",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Fundamental theorem of arithmetic (uniqueness of the prime factorization)",
     "at": "s2",
     "verdict": "ok",
     "note": "Named by the text and applied as a step of its own (the contradiction), so it is rightly entered although it would otherwise be a basic fact."
    }
   ],
   "missing": []
  },
  "dio:viazovska-e8/magic-function-from-modular": {
   "run": "2026-11-24 B dio-viazovska-e8",
   "file": "check-3.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Theorem 2 (Cohn–Elkies linear programming bound)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s29",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s29",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s29",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s38",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s38",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s38",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s19",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s19",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Cauchy's integral theorem",
     "at": "s19",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s32",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(32)–(34) (q-expansions of ϕ−4, ϕ−2 and ϕ0)",
     "at": "s32",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(12) (transformation rule of the Eisenstein series E2)",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s25",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(49)–(51) (q-expansions of ψI, ψT and ψS)",
     "at": "s25",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Cauchy's integral theorem",
     "at": "s25",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "[14, Chapter I Lemma 4.1] (θ10 has no zeros in the upper half-plane)",
     "at": "s25",
     "verdict": "rule unclear",
     "note": "The holomorphy of ψI in the upper half-plane comes from the unlabelled claim on p. 14 (h has poles only at the cusps); whether it is a silent leaf here or an entry of an intermediate result for that claim depends on the reading (earlier finding f1, left)."
    },
    {
     "name": "",
     "at": "s25",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(49)–(51) (q-expansions of ψI, ψT and ψS)",
     "at": "s36",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(13)–(18) (transformation laws of the fourth powers of the theta functions)",
     "at": "s26",
     "verdict": "rule unclear",
     "note": "The proof of (57) uses h ∈ M!−2(Γ0(2)), which the text shows in unlabelled running text on p. 14 from (13)–(18) and (42) (earlier finding f1, left)."
    },
    {
     "name": "",
     "at": "s41",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(32)–(34) (q-expansions of ϕ−4, ϕ−2 and ϕ0)",
     "at": "s41",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(49)–(51) (q-expansions of ψI, ψT and ψS)",
     "at": "s41",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "[3, Proposition 1.12] (convergent expansion of the Fourier coefficients of weakly holomorphic modular forms)",
     "at": "s41",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s39",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s39",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s39",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s39",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s39",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s39",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s20",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Identity theorem for analytic functions",
     "at": "s20",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s33",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s33",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(32)–(34) (q-expansions of ϕ−4, ϕ−2 and ϕ0)",
     "at": "s33",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s27",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Identity theorem for analytic functions",
     "at": "s27",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s37",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(49)–(51) (q-expansions of ψI, ψT and ψS)",
     "at": "s37",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(20) (convergent asymptotic formula for the Fourier coefficients of j)",
     "at": "s30",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(25) (convergent asymptotic formula for the Fourier coefficients of φ−2 and φ−4)",
     "at": "s30",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(31) (ϕ0 expressed through derivatives of φ−4 and φ−2 and through j)",
     "at": "s30",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(36) (Fourier transform of a Gaussian)",
     "at": "s31",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Fubini's theorem",
     "at": "s31",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s24",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s24",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(49)–(51) (q-expansions of ψI, ψT and ψS)",
     "at": "s34",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(36) (Fourier transform of a Gaussian)",
     "at": "s35",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Fubini's theorem",
     "at": "s35",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(13)–(18) (transformation laws of the fourth powers of the theta functions)",
     "at": "s35",
     "verdict": "rule unclear",
     "note": "The slash relation ψT|−2S = −ψT needs the Γ0(2)-invariance of h (ST²S ∈ Γ0(2)), which the text shows in unlabelled running text on p. 14 (earlier finding f1, left)."
    },
    {
     "name": "(32)–(34) (q-expansions of ϕ−4, ϕ−2 and ϕ0)",
     "at": "s42",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(49)–(51) (q-expansions of ψI, ψT and ψS)",
     "at": "s42",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "[3, Proposition 1.12] (convergent expansion of the Fourier coefficients of weakly holomorphic modular forms)",
     "at": "s42",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s40",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s40",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s40",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s40",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s28",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ds:kam-theorem/newton-iteration-with-small": {
   "run": "2026-12-01 B ds-kam-theorem",
   "file": "check-2.jsonl",
   "verdict": "rule unclear",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "Same approach: Newton-type iteration (Kam Step) solving the linearized equation with small divisors (Lemma 1), Cauchy estimates on shrinking domains, super-exponential convergence on a Cantor set of Diophantine frequencies. The first agent has no sameAsUnsure.",
   "entries": [
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lipschitz maps enlarge Lebesgue measure by a bounded factor",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Hamiltonian flows are symplectic",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "A Lipschitz-small perturbation of the identity is a lipeomorphism",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lipschitz maps enlarge Lebesgue measure by a bounded factor",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Section 1e (the Cantor set Ω<sub>α</sub> has complement of measure O(α))",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 3 (the torus embeddings extend to a Lagrangian Lipschitz family over Ω)",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Taylor's formula with remainder",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s22",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Cauchy estimate for one complex variable",
     "at": "s16",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Cauchy's integral theorem",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s19",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Mean value theorem",
     "at": "s19",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Degree theory (a map close to the identity covers a smaller neighbourhood)",
     "at": "s19",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Inverse function theorem for analytic maps",
     "at": "s19",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Neumann series bound for the inverse",
     "at": "s19",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ent:euclid-lemma/bezout-s-identity": {
   "run": "2026-12-01 B ent-fundamental-theorem-of-arithmetic",
   "file": "check-3.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": "Text: p prime, a, b natural numbers; fit special is right (ours is for integers).",
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "I share the doubt: the text reduces to gcd(p, a) = 1, scales by b (gcd(pb, ab) = b gcd(p, a) = b) and concludes from p | pb and p | ab; the closest existing proof is \"Bézout's identity\" (the least-factor argument is clearly different), so the same approach with a gcd-scaling lemma instead of a linear combination.",
   "entries": [
    {
     "name": "Lemma 1.1.17 (gcd(an, bn) = gcd(a, b) · |n|)",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 1.1.18 (a common divisor divides the gcd)",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 1.1.9 (the gcd is unchanged by sign changes, swapping and adding one argument to the other)",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 1.1.10 (the gcd is unchanged by subtracting a multiple)",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 1.1.9 (the gcd is unchanged by sign changes, swapping and adding one argument to the other)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ent:existence-of-prime-factorization/standard": {
   "run": "2026-12-01 B ent-fundamental-theorem-of-arithmetic",
   "file": "check-3.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "I share the doubt: the only existing proof is a strong induction as well; the text splits a composite n = ab with a, b < n instead of taking the least prime factor, but the approach (strong induction, split into smaller factors) is the same.",
   "entries": [],
   "missing": []
  },
  "ent:first-supplementary-law/euler-s-criterion-for-a-1": {
   "run": "2026-11-23 B dio-fermat-two-squares",
   "file": "check-3.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "Shared doubt: the text counts roots of the factors of T^(p−1) − 1 with Fermat's little theorem, the core of the usual proof of Euler's criterion, without citing the criterion; \"Wilson's theorem and orders\" does not come into question.",
   "entries": [
    {
     "name": "A polynomial of degree d has at most d roots modulo p",
     "at": "s8",
     "verdict": "name wrong",
     "note": "The result has a usual name, which the entry itself gives in usualName and which is the node ent:lagrange-polynomial-congruence. By the rule of names the short name is this usual name. Proposal: \"Lagrange's theorem on polynomial congruences\"."
    },
    {
     "name": "Fermat's little theorem",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(9.1) (T<sup>p−1</sup> − 1 factors as (T<sup>(p−1)/2</sup> − 1)(T<sup>(p−1)/2</sup> + 1) modulo p)",
     "at": "s8",
     "verdict": "rule unclear",
     "note": "(9.1) is a labelled display of an algebraic identity, introduced with \"Consider the polynomial factorization\" and not proved."
    }
   ],
   "missing": []
  },
  "ent:fundamental-theorem-of-arithmetic/euclid-s-lemma": {
   "run": "2026-12-01 B ent-fundamental-theorem-of-arithmetic",
   "file": "check-3.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "Existence from Proposition 1.1.20; uniqueness: p1 | q1(q2...qm), Euclid's theorem, p1 = qi, cancel, repeat: the existing proof \"Euclid's lemma\".",
   "entries": [
    {
     "name": "Proposition 1.1.20 (every natural number is a product of primes)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 1.1.19 (Euclid's lemma)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ent:infinitely-many-primes/euler-s-product": {
   "run": "2026-12-01 B ent-infinitely-many-primes",
   "file": "check.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "Existing proof 'Euler's product and the harmonic series' has the same approach (product of geometric series equals harmonic series by unique factorization, divergence).",
   "entries": [
    {
     "name": "Divergence of the harmonic series",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(4.2)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(4.1)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Unique factorization in Z+",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Geometric series",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Distributive law for multiplying convergent series of positive numbers",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "ent:quadratic-reciprocity/eisenstein-s-lattice-point": {
   "run": "2026-11-24 B ent-quadratic-reciprocity",
   "file": "check.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Eisenstein's Lemma (the Legendre symbol as −1 to a sum of integer parts)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "fa:hahn-banach-theorem/one-dimensional-extension": {
   "run": "2026-12-01 B fa-hahn-banach-theorem",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "Same approach: one-dimensional extension (Lemma 1) and a maximal extension by Zorn; Corollary 2 reduces to it via Corollary 1.",
   "entries": [
    {
     "name": "Fundamental Property of Norm on Bounded Linear Functional (a bounded functional is bounded by its norm times the norm of the argument)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Positive Scalar Multiple of Norm on Vector Space is Norm (a positive multiple of a norm is a norm)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Norm on Vector Space is Seminorm (every norm is a seminorm)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Seminorm is Sublinear Functional (every seminorm is a sublinear functional)",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 2 (the extensions ordered by inclusion and extension form an ordered set)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 3 (every non-empty chain of dominated extensions has an upper bound)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Zorn's Lemma (an ordered set whose chains have upper bounds has a maximal element)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Linear Span is Linear Subspace (the linear span of a set is a linear subspace)",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Infimum of Subset (the infimum of a subset is at least the infimum of the set)",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "fa:spectral-theorem-self-adjoint/continuous-functional-calculus": {
   "run": "2026-11-23 B fa-spectral-theorem-self-adjoint",
   "file": "check-3.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s35",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s35",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s35",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s22",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s22",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s22",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s22",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 1.13 (continuous functions with compact support are dense in L² of a Radon measure)",
     "at": "s22",
     "verdict": "inText wrong",
     "note": "The text states Lemma 1.13 on p. 11 (file p. 15) as \"a standard fact of measure theory\" without proof. By the rule for inText, cites should be \"stated without proof\" instead of null; inText false is right."
    },
    {
     "name": "",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Zorn's lemma",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Corollary 1.11 (polynomials are dense in the continuous functions on a compact set of reals)",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 1.15 (Riesz–Markov theorem)",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Corollary 1.11 (polynomials are dense in the continuous functions on a compact set of reals)",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Factorization of a complex polynomial into linear factors",
     "at": "s39",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Factorization of a complex polynomial into linear factors",
     "at": "s40",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(2.5) (the spectral radius of a normal operator equals its norm)",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Corollary 1.11 (polynomials are dense in the continuous functions on a compact set of reals)",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Example 2.2 (the spectrum of a function in the Banach algebra C(X) is its image)",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "The residual spectrum of a self-adjoint operator is empty",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(2.8) (a point of the continuous spectrum is an approximate eigenvalue)",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Corollary 1.11 (polynomials are dense in the continuous functions on a compact set of reals)",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s19",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s37",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s37",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s37",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(1.8) (integration against an image measure)",
     "at": "s37",
     "verdict": "inText wrong",
     "note": "The text states (1.8) on p. 9 (file p. 13) without proof (\"The formula above generalizes easily to the general integration formula\"). By the rule for inText, cites should be \"stated without proof\" instead of null; inText false is right. The application itself is correct: both displays of the proof rewrite integrals over X as integrals against the image measure."
    },
    {
     "name": "",
     "at": "s27",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s27",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s27",
     "verdict": "rule unclear",
     "note": "\"Generalizing (3.15)\" repeats the argument of (3.15), which applies Lemma 3.24 (2), the step s26."
    },
    {
     "name": "(2.3) (T is normal exactly when ‖Tv‖ = ‖T*v‖ for all v)",
     "at": "s27",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s29",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 2.4 (an operator on a Hilbert space is determined by the values ⟨T v, v⟩)",
     "at": "s29",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s30",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s30",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s31",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s31",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Dominated convergence theorem",
     "at": "s31",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s32",
     "verdict": "rule unclear",
     "note": "The text applies \"Lemma 3.24, (2)\", which is the step s26 of the divided proof s24."
    },
    {
     "name": "",
     "at": "s24",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s24",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s25",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s42",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 1.2 (a function multiplying L² into L² is essentially bounded)",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "fnt:northcott-polynomials/bounded-integer-coefficients": {
   "run": "2026-11-23 B ant-dirichlet-unit-theorem",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [],
   "missing": []
  },
  "ft:hilbert-17th-artin/ordering-in-which-f": {
   "run": "2026-11-24 B ft-hilbert-17th-artin",
   "file": "check.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "1.8.19 (Tarski principle)",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "2.2.3 (a polynomial vanishing on a nonempty open set is zero)",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "1.2.5 (a preorder other than the whole ring is proper)",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 1.7.3 (every ordered field has a real closure)",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Zorn's lemma",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "1.2.9 (a maximal proper preorder of a field is an order)",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "1.2.8 (subtracting multiples of an element from a preorder gives a preorder)",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "1.8.2(b) (the sets where a polynomial is nonnegative generate the semialgebraic sets)",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem and Definition 1.9.4 (the setification is an isomorphism of Boolean algebras)",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "gal:artin-fixed-field/linear-algebra-with-dedekind": {
   "run": "2026-11-23 B gal-fundamental-theorem-of-galois-theory",
   "file": "check.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "gal:fundamental-theorem-of-galois-theory/artin-s-fixed-field-theorem": {
   "run": "2026-11-23 B gal-fundamental-theorem-of-galois-theory",
   "file": "check.jsonl",
   "verdict": "rule unclear",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "1.20 (degrees multiply in a tower of fields)",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lagrange's theorem (the order of a group is the index times the order of a subgroup)",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "First isomorphism theorem (a homomorphism induces an isomorphism from the quotient by its kernel onto its image)",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "gal:galois-characterizations/counting-embeddings-and-fixed": {
   "run": "2026-11-23 B gal-fundamental-theorem-of-galois-theory",
   "file": "check.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "I share the doubt: the text counts F-homomorphisms of a splitting field (3.2 via 2.12) and uses the bound of Theorem 3.4 like the existing proof, but proves normality with the orbit polynomial instead of embeddings into an algebraic closure. \"Counting embeddings and fixed fields\" is the only and the closest existing proof.",
   "entries": [
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "2.14a (the automorphism group of a finite extension has order at most the degree)",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 2.12 (number of F-homomorphisms into a splitting field)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "2.14a (the automorphism group of a finite extension has order at most the degree)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "A homogeneous linear system with more unknowns than equations has a nontrivial solution",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "gm:minimax-theorem/the-two-players-programs": {
   "run": "2026-12-01 B gm-minimax-theorem",
   "file": "check-2.jsonl",
   "verdict": "rule unclear",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "The text writes the row player's problem as an LP, the column player's as its dual and concludes v* = w* by strong duality; this is 'The two players' programs are dual'. The doubt (sameAsUnsure) is absent.",
   "entries": [
    {
     "name": "Strong LP duality",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "The row player's and the column player's linear programs are duals",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "gr:euler-polyhedron-formula/dual-spanning-trees": {
   "run": "2026-12-01 B gr-euler-polyhedron-formula",
   "file": "check.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "The text takes a spanning tree T, shows via the Jordan curve theorem and duality that the dual edges of the complement form a spanning tree of G*, and counts E = (V-1)+(F-1); this is 'A spanning tree and the dual tree', not the induction.",
   "entries": [
    {
     "name": "Jordan curve theorem",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "A tree with n vertices has n − 1 edges",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "gt:p-group-fixed-point-lemma/orbit-sizes-are-powers-of-p": {
   "run": "2026-12-01 B gt-sylow-theorems",
   "file": "check.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Orbit size is the index of the stabilizer",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "gt:sylow-theorems/wielandt-s-proof": {
   "run": "2026-12-01 B gt-sylow-theorems",
   "file": "check.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Orbit-stabilizer theorem (orbit size times stabilizer order is the group order)",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Orbit-stabilizer theorem (orbit size times stabilizer order is the group order)",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lagrange's theorem (the index of a subgroup is multiplicative in a tower)",
     "at": "s5",
     "verdict": "ok",
     "note": "Silent entry of a basic fact (index of a subgroup in a tower, from P <= N_G(P)); no error."
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "it:channel-coding-theorem/gallager-s-random-coding": {
   "run": "2026-11-23 B it-channel-coding-theorem",
   "file": "check.jsonl",
   "verdict": "rule unclear",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": "Checked on the page image of p. 432: the display after (22.13) is printed with 'E(R) ≤ Er(R)'; the context (it is called an estimate obtained from the achievability bound (22.13), Er is the curve 'Random code ensemble', Esp(R) = E(R) = Er(R) for Rcr < R < C, expurgation improves it to E(R) ≥ Eex(R) > Er(R)) shows it must read ≥; taking it as a misprint is right. With the positivity of Er(R) on 0 ≤ R < C taken from [177] the text concludes that the smallest average error probability tends to 0 (exponentially) at every rate below capacity. Fit 'weaker' is right: the source bounds the average error ε*, the target speaks of the maximal error, and the text does not carry out the expurgation of half the codewords; the stronger respect (exponential decay) is named in fitNote. The place is an unlabelled display; see the reading of the rule under the doubts (line verdict 'rule unclear').",
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "[177, Section 5.6] (the random-coding exponent is positive below capacity)",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Tensorization of Gallager's E0 function",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Chernoff bound",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 18.3 (change of measure between the joint law and the product of marginals)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(18.17) (Gallager's ρ-trick: min{t, 1} ≤ t<sup>ρ</sup>)",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Union bound",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "it:conditioning-reduces-entropy/h-y-h-y-x-i-x-y": {
   "run": "2026-11-23 B co-polynomial-freiman-ruzsa",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Jensen's inequality",
     "at": "s45",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "it:entropy-bounds/divergence-from-the-uniform": {
   "run": "2026-11-23 B co-polynomial-freiman-ruzsa",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "I share the doubt: the text applies Jensen's inequality directly to the logarithm, the existing proof writes log |S| − H[X] as a divergence and applies Gibbs' inequality; both rest on the concavity of the logarithm.",
   "entries": [
    {
     "name": "Jensen's inequality",
     "at": "s41",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "it:entropy-subadditivity/non-negativity-of-mutual-information": {
   "run": "2026-11-23 B co-polynomial-freiman-ruzsa",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Jensen's inequality",
     "at": "s44",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "it:mutual-information-nonnegative/mutual-information": {
   "run": "2026-11-23 B co-polynomial-freiman-ruzsa",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "I share the doubt: the conditional version is obtained by averaging (A.5) over z, as in the last step of the existing proof, but the unconditional base is Jensen's inequality and not the divergence.",
   "entries": [
    {
     "name": "",
     "at": "s48",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "(A.9) (conditional mutual information in terms of joint entropies)",
     "at": "s48",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "kt:bott-periodicity/clutching-functions-as-laurent": {
   "run": "2026-11-24 B kt-bott-periodicity",
   "file": "check-3.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Lemma 2.10 (collapsing a contractible subspace induces an isomorphism on K̃)",
     "at": "s31",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s31",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s31",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Reduced and unreduced external products correspond under the splitting of K(X × Y)",
     "at": "s31",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "kt:clutching-construction/trivializing-over-the-two": {
   "run": "2026-11-24 B kt-bott-periodicity",
   "file": "check-3.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Homotopy invariance of pullbacks of vector bundles",
     "at": "s8",
     "verdict": "inText wrong",
     "note": "The text proves the homotopy invariance of vector bundles outside the range: Theorem 1.6 (homotopic maps from a compact Hausdorff space pull back a bundle to isomorphic bundles) and Proposition 1.7 (the restrictions of a bundle over X × I to X × {0} and X × {1} are isomorphic), p. 20, proof pp. 20-21 (file pp. 24-25). inText should be true with provedAt \"Theorem 1.6, p. 20 (file p. 24)\"; the step at this place is Theorem 1.6 (the projection X × Dα → X × {1} is homotopic to the identity)."
    }
   ],
   "missing": []
  },
  "la:primary-decomposition-theorem/bezout-identity-in-k-t": {
   "run": "2026-11-24 B kt-bott-periodicity",
   "file": "check-3.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Fundamental theorem of algebra",
     "at": "s32",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Bézout identity for coprime polynomials",
     "at": "s32",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Cayley–Hamilton theorem",
     "at": "s32",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "lie:root-system-classification/admissible-configurations": {
   "run": "2026-11-24 B lie-simple-lie-algebra-classification",
   "file": "check-3.jsonl",
   "verdict": "rule unclear",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "The doubt (sameAsUnsure) can be decided: the existing idea excludes subgraphs \"by exhibiting vectors of non-positive length\"; the text does this with the null vectors of the affine diagrams (Exercise 23.17), after positive definiteness has made the diagram a tree, and realizes the remaining diagrams by explicit root systems (Sections 23.3-23.6). Same approach.",
   "entries": [
    {
     "name": "Root systems of types A<sub>n</sub>, B<sub>n</sub>, C<sub>n</sub>, D<sub>n</sub> and G2",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 23.4 (conditions satisfied by a Cartan matrix)",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "A principal submatrix of a positive definite matrix is positive definite",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Exercise 23.17 (the matrices of the affine Dynkin diagrams are degenerate)",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Exercise 23.9 (F4 is an irreducible root system)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Exercise 23.10 (simple roots and Cartan matrix of F4)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Exercise 23.12 (E8 is an irreducible root system)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Exercise 23.13 (simple roots and Cartan matrix of E8)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "lie:serre-theorem/locally-nilpotent-generators": {
   "run": "2026-11-24 B lie-simple-lie-algebra-classification",
   "file": "check-3.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 23.3 (any root system is uniquely a union of irreducible ones)",
     "at": "s23",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Subsection 11.4 (finite-dimensional representations of sl2)",
     "at": "s15",
     "verdict": "statement wrong",
     "note": "At this place (p. 123, \"[f_k, S_ij^+] = 0 (this follows easily from the representation theory of sl2\") the module is the infinite-dimensional algebra without Serre relations, so the statement of the entry (finite-dimensional representations, vectors killed by e in them) does not describe what is applied. Applied is the computation in an arbitrary sl2-module: if f v = 0 and h v = -m v (here v = e_j, m = -a_ij for (sl2)_i), then f e^(m+1) v = 0. Proposal: add \"in any sl2-module, if f v = 0 and h v = -m v with m a nonnegative integer, then f e^(m+1) v = 0; if moreover e^(m+1) v = 0, then v generates a copy of V_m\"."
    },
    {
     "name": "",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s16",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s16",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 14.4 (enveloping algebra of a semidirect product as a tensor product)",
     "at": "s17",
     "verdict": "rule unclear",
     "note": "The proof applies Proposition 14.4 for the identification of U(a) with the tensor product of k<f_1, ..., f_r> and k[h'_1, ..., h'_r]; the statement range is \"none\", so the statement of Proposition 14.4 itself was not to be read. Same place as finding f8 of the earlier check, left by the correcting agent."
    },
    {
     "name": "Subsection 11.4 (finite-dimensional representations of sl2)",
     "at": "s19",
     "verdict": "statement wrong",
     "note": "At this place (\"The Serre relations imply that ej generates the representation V-aij of (sl2)i\") it is not yet known that g(R) is finite-dimensional; that is what (ii) and (iii) show. Applied is that a vector v with f v = 0, h v = -m v and e^(m+1) v = 0 (here v = e_j with [f_i, e_j] = 0 and the Serre relation) generates a copy of V_m; the statement of the entry speaks only of finite-dimensional representations and of vectors killed by e. Proposal: the same addition as at s15."
    },
    {
     "name": "Subsection 11.4 (finite-dimensional representations of sl2)",
     "at": "s20",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s20",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Every root is the image of a simple root under simple reflections",
     "at": "s21",
     "verdict": "rule unclear",
     "note": "This leaf is the same result as the leaf \"Corollary 22.9 (ii) (the simple reflections recover all roots from the simple roots)\" of s1 (item of noticed). Line s22 reaches both (through s1 and through s14), so its graph shows one result as two leaves with different names."
    },
    {
     "name": "Subsection 11.4 (finite-dimensional representations of sl2)",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": [
    {
     "name": "ref s15 (Theorem 24.2 (i) (n<sub>+</sub> and n<sub>-</sub> are presented by the Serre relations alone))",
     "note": "Silent use of step s15: part (iii) starts from \"g(R) = ⊕ g_α ... and g_0 = h\", \"g_α is zero unless α ∈ Q+ or -α ∈ Q+\" and \"g_(mα_i) = 0 if m >= 2 (as n+ is generated by e_i)\"; the triangular decomposition of g(R) with n+ generated by the e_i and h spanned by the linearly independent h_i (so that the weights lie in h* and g_0 = h) is what part (i) shows."
    }
   ]
  },
  "lie:simple-lie-algebra-classification/root-systems-and-serre": {
   "run": "2026-11-24 B lie-simple-lie-algebra-classification",
   "file": "check-3.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s22",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s22",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s22",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s22",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Root system of a simple Lie algebra is reduced and irreducible",
     "at": "s22",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Remark 23.18 (exceptional isomorphisms of small root systems)",
     "at": "s22",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 20.10 (any two Cartan subalgebras are conjugate)",
     "at": "s22",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Corollary 22.7 (any two polarizations are related by the Weyl group)",
     "at": "s22",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Classification of rank 2 root systems",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Corollary 22.9 (ii) (the simple reflections recover all roots from the simple roots)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Existence of sl2-triples for the simple roots",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "The coroots h<sub>i</sub> form a basis of the Cartan subalgebra",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Invariance of the Killing form",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "The invariant form pairs opposite root spaces nondegenerately",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Subsection 11.4 (finite-dimensional representations of sl2)",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Corollary 21.19 (every root is an integer combination of simple roots with coefficients of one sign)",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "The difference of two simple roots is not a root",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Subsection 11.4 (finite-dimensional representations of sl2)",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": [
    {
     "name": "Lemma 23.2 (an orthogonal splitting of the simple roots splits the root system)",
     "note": "If a system of simple roots Pi of R is a disjoint union of mutually orthogonal Pi_1 and Pi_2, then R = R_1 ⊔ R_2, where R_i is the root system generated by Pi_i. Silent: the reduction \"We may assume the Dynkin diagram is connected\" needs that the root system splits along the components of the diagram, just as the reduction s23 needs Proposition 23.3 (inText true, provedAt Lemma 23.2, p. 114)."
    }
   ]
  },
  "lo:diagonal-lemma/substituting-a-formula-into": {
   "run": "2026-12-01 B lo-goedel-first-incompleteness",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Theorem 4.27 (every computable function is representable in Q)",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "The diagonal function diag is primitive recursive",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "lo:goedel-completeness/henkin-s-term-model": {
   "run": "2026-11-24 B lo-goedel-completeness",
   "file": "check-2.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": true,
   "statement": "fit wrong",
   "statementNote": "The value \"part\" can stay, but fitNote omits a second difference: the text proves the theorem only for countable languages. Section 6.2 (p. 89, file p. 110) gives a first-order language countably many symbols, Definition 12.5 enumerates all formulas of L′ with one free variable, and the proof of Lemma 12.8 enumerates all sentences of L (\"Let A0, A1, . . . be an enumeration of all the sentences of L\"). Our statement covers consistent theories in languages of any cardinality. fitNote should add: \"The text proves the claim only for countable languages (the proofs of Lemma 12.6 and Lemma 12.8 enumerate the formulas); for uncountable languages a further argument (well-ordering or Zorn's lemma) is needed.\" The rule does not say which value applies when the source proves only a part of the statement and that part only in a special case; \"part\" is one of the two admissible values.",
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "New constants with sentences ∃x A(x) → A(c) (Lemma 12.6), Lindenbaum extension (Lemma 12.8), term model and truth lemma (Lemma 12.12), factored by provable equality when = occurs (Lemma 12.19): the approach of \"Henkin's term model\". That the text keeps consistency with Theorems 10.25/11.25 instead of the deduction theorem is a difference of an individual result.",
   "entries": [
    {
     "name": "",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s13",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 12.3 (adding new constant symbols preserves consistency)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorems 10.25 and 11.25 (generalization on a new constant)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Propositions 10.17 and 11.17 (a set whose finite subsets are all consistent is consistent)",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Propositions 10.20 and 11.20 (a set that proves A and contains ¬A is inconsistent)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Propositions 10.23 and 11.23 (derivability facts for disjunction)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Propositions 10.24 and 11.24, item (1) (modus ponens is derivable)",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Propositions 10.26 and 11.26, item (1) (an instance A(t) proves ∃x A(x))",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 7.19 (an existential sentence is true iff its matrix is satisfied by some assignment)",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 7.23 (substituting a term t for x has the effect of assigning x the value of t)",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 7.18 (a sentence is true iff it is satisfied by an assignment)",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "rule unclear",
     "note": "Proposition 12.17 makes M/≈ well defined. Lemma 12.18 (s11) is the first statement that names M/≈, Lemma 12.19 (s12) names it as well, and the proof of Theorem 12.20 uses M/≈. The rule for usedIn \"statement\" does not say which of several statements that need the same object gets the entry (finding f1 of the earlier check, left by the correcting agent; doubt 3)."
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "rule unclear",
     "note": "There is no entry for s7 (Proposition 12.11) and none for s6 (Lemma 12.10) at s12. The proof of Lemma 12.19 says \"By induction on A, just as in the proof of Lemma 12.12\"; that argument applies Proposition 12.11 (case 8) and Lemma 12.10 (case 2). Both are statements about M(Γ∗), not about M/≈; the text gives Lemma 12.18 as the counterpart of Lemma 12.10 and states no counterpart of Proposition 12.11 for M/≈ (finding f3 of the earlier check, left by the correcting agent; doubt 1)."
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "lo:goedel-first-incompleteness/the-sentence-that-says-it": {
   "run": "2026-12-01 B lo-goedel-first-incompleteness",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 3.19 (the derivation relation of a primitive recursive set of sentences is primitive recursive)",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 4.29 (a relation is representable in Q iff it is computable)",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 4.27 (every computable function is representable in Q)",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "The diagonal function diag is primitive recursive",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "lo:lindenbaum-lemma/zorn-s-lemma-on-consistent": {
   "run": "2026-11-24 B lo-goedel-completeness",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "The only existing proof, \"Zorn's lemma on consistent extensions\", says that for a countable language an enumeration of the formulas replaces Zorn's lemma, and it uses the same two facts as the text: the union of a chain of consistent sets is consistent because derivations are finite, and the inconsistencies of Γn ∪ {A} and Γn ∪ {¬A} combine to one of Γn.",
   "entries": [
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Propositions 10.21 and 11.21 (if Γ ∪ {A} and Γ ∪ {¬A} are both inconsistent, Γ is inconsistent)",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Propositions 10.17 and 11.17 (a set whose finite subsets are all consistent is consistent)",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "mt:compactness-theorem/ultraproducts": {
   "run": "2026-11-23 B mt-compactness-theorem",
   "file": "check.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "The text extends the family of sets of finite supersets, which has the finite intersection property, to an ultrafilter and applies Łoś's theorem to the ultraproduct of models of the finite subsets; this is the existing proof \"Ultraproducts\".",
   "entries": [
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Ultrafilter Lemma: Corollary (a family with the finite intersection property lies in an ultrafilter)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Łoś's Theorem (a sentence holds in an ultraproduct iff it holds in U-almost all factors)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "opt:strong-duality-lp/farkas-applied-to-the-combined": {
   "run": "2026-12-01 B opt-strong-duality-lp",
   "file": "check.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "I can decide the doubt: the text applies Farkas' lemma (Lemma 3) to one system combining primal constraints, dual constraints and c^Tx - y^Tb <= 0, which is the approach of 'Farkas applied to the combined system'; 'Final simplex tableau' does not come into question. The parameter gamma of the existing idea is a difference of detail, not of approach.",
   "entries": [
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 1 (Farkas' lemma)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "opt:weak-duality-lp/chain-of-inequalities": {
   "run": "2026-12-01 B opt-strong-duality-lp",
   "file": "check.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": "Text proves the inequality c^Tx >= y^Tb for the equality standard form at the derivation before Definition 1; fit part is acceptable (other form, no statement on optimality of a pair with equal values).",
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "y^Tb = y^TAx <= c^Tx is the chain of inequalities of the existing proof.",
   "entries": [],
   "missing": []
  },
  "pr:central-limit-theorem/characteristic-functions-levy": {
   "run": "2026-12-01 B pr-central-limit-theorem",
   "file": "check-2.jsonl",
   "verdict": "rule unclear",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 3.3.2 (ch.f. of a sum of independent variables is the product)",
     "at": "s21",
     "verdict": "rule unclear",
     "note": "The report finds inText with provedAt inside the reading range but without ref. Theorem 3.3.2 (proof p. 126, file p. 134) is not a named item of the range to read, but stands on the page that the item Example 3.3.5 names."
    },
    {
     "name": "",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Example 3.3.5 (ch.f. of the standard normal distribution)",
     "at": "s21",
     "verdict": "rule unclear",
     "note": "The report finds provedAt (p. 127, file p. 135) inside the reading range but without ref. Example 3.3.5 is a named item, but only with p. 126 (file p. 134) and without the words 'with its proof' that the other items carry; its proof (Physics Proof, Math Proof) stands on p. 127."
    },
    {
     "name": "",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "pr:characteristic-function-properties/dominated-convergence-under": {
   "run": "2026-12-01 B pr-central-limit-theorem",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s19",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 1.6.7 (dominated convergence theorem)",
     "at": "s19",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Jensen's inequality",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Integration by parts",
     "at": "s15",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Integration by parts",
     "at": "s17",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "pr:helly-selection-theorem/diagonal-argument": {
   "run": "2026-12-01 B pr-central-limit-theorem",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Bounded sequences of reals have convergent subsequences",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "pr:levy-continuity-theorem/tightness-from-the-behaviour": {
   "run": "2026-12-01 B pr-central-limit-theorem",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 1.7.2 (Fubini's theorem)",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 1.5.3 (bounded convergence theorem)",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 2.3.3 (subsequence criterion for convergence)",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s27",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "pr:markov-chain-convergence-theorem/doeblin-s-coupling": {
   "run": "2026-11-24 B pr-markov-chain-convergence-theorem",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Exercise 21.10 (bounded pointwise null functions have null sums against a finite measure)",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 4.7 (coupling inequality)",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 1.30 (an additively closed set of integers with gcd 1 contains all large integers)",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition A.19 (strong Markov property)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Exercise 6.7 (Wald's identity)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "pr:portmanteau-theorem/lipschitz-approximation": {
   "run": "2026-12-01 B pr-central-limit-theorem",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "I share the doubt and can name the same closest proof: the converse direction (indicator of (−∞, x] approximated by the continuous piecewise linear g_(x,eps)) is the approach of 'Lipschitz approximation of indicators'; the forward direction (a.s. representation and bounded convergence) is in no existing proof.",
   "entries": [
    {
     "name": "Theorem 3.2.8 (a.s. convergent representation of weakly convergent variables)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 1.5.3 (bounded convergence theorem)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "pr:stationary-distribution-positive-recurrent/expected-visits-during": {
   "run": "2026-11-24 B pr-markov-chain-convergence-theorem",
   "file": "check-2.jsonl",
   "verdict": "rule unclear",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "The doubt can be decided for \"Expected visits during an excursion\": the existence direction normalises the expected visits during an excursion from z exactly as the existing proof does; the converse through (21.7) and Exercise 21.2 is a short addition, and the other existing proof (Perron-Frobenius, finite state space) does not come into question.",
   "entries": [
    {
     "name": "",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 1.14 (the expected visits during an excursion form a stationary measure)",
     "at": "s7",
     "verdict": "rule unclear",
     "note": "The text says that the excursion measure (21.11) defines a stationary measure in any recurrent chain \"as the proof of Proposition 1.14 shows\"; Proposition 1.14 is stated in Chapter 1 for finite chains, so the text refers to the argument of its proof rather than citing the statement."
    },
    {
     "name": "",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "pr:uniqueness-of-characteristic-function/dirichlet-integral": {
   "run": "2026-12-01 B pr-central-limit-theorem",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Exercise 1.7.5 (the Dirichlet integral)",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 1.5.3 (bounded convergence theorem)",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 1.7.2 (Fubini's theorem)",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "scv:hodge-decomposition/harmonic-forms-split-by-type": {
   "run": "2026-11-24 B scv-hodge-decomposition",
   "file": "check-2.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Hodge Theorem (every de Rham class has a unique harmonic representative)",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Ellipticity of the Laplacians Δ∂ and Δ∂̄",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Hodge Theorem (every de Rham class has a unique harmonic representative)",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 4.9 (∂* and ∂̄* are the formal adjoints of ∂ and ∂̄, of bidegree (−1, 0) and (0, −1))",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "scv:kaehler-identities/verification-on-and-osculation": {
   "run": "2026-11-24 B scv-hodge-decomposition",
   "file": "check-2.jsonl",
   "verdict": "rule unclear",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": "I share the doubt: the proof of Theorem 5.1 expands Δ∂ with identities ii) of Theorem 5.8, which is the last step of the existing proof, but the identities are taken over from [18] and not verified on ℂⁿ; \"Verification on ℂⁿ and osculation\" is the closest and only candidate.",
   "entries": [
    {
     "name": "Theorem 5.8 (Kähler identities)",
     "at": "s5",
     "verdict": "rule unclear",
     "note": "The rule does not say how to treat a result whose proof in the range is partly given (item i) and partly taken over from another work (item ii, the one applied). The file follows the second reading."
    }
   ],
   "missing": []
  },
  "st:reals-uncountable/cantor-s-nested-intervals": {
   "run": "2026-12-01 B st-reals-uncountable",
   "file": "check.jsonl",
   "verdict": "confirmed",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "25. Claim (a closed interval contains a closed subinterval avoiding finitely many given points)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "22. Nested interval property (nested closed bounded intervals have a common point)",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Least upper bound property of ℝ",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Claim (the supremum ξ is at most every right end point b<sub>n</sub>)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  },
  "top:classification-of-surfaces/normal-form-of-the-gluing-word": {
   "run": "2026-11-23 B top-classification-of-surfaces",
   "file": "check-3.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "",
     "at": "s27",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Every compact surface, with or without boundary, can be triangulated",
     "at": "s27",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Orientability is a topological invariant of surfaces",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "A homeomorphism of surfaces with boundary maps boundary onto boundary",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Homeomorphic spaces have isomorphic homology groups",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 5.1 (the homology of a polytope equals the simplicial homology of its triangulation)",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 5.2 (the Euler-Poincaré characteristic is determined by the homology groups)",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Equivalence of cell complexes preserves orientability",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Elementary subdivisions preserve the number of contours",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Proposition 6.2 (orientability of a triangulated surface equals orientability of its cell complex)",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Equivalent cell complexes have homeomorphic realizations, and |K| is homeomorphic to Kg for a triangulated complex",
     "at": "s26",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s12",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s14",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s28",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s28",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s18",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s21",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s23",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s24",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s24",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s24",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s25",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": [
    {
     "name": "ref to the missing step 'Step 2, first part (all inner vertices except one can be eliminated)'",
     "note": "The second part of Step 2 (s28) starts from what the first part has shown; once the first part is an intermediate result (see stepsMissing), s28 needs an entry with ref to it."
    }
   ]
  },
  "top:jordan-curve-theorem/brouwer-s-fixed-point-theorem": {
   "run": "2026-11-24 B top-jordan-curve-theorem",
   "file": "check-3.jsonl",
   "verdict": "corrections",
   "corrected": false,
   "rechecked": true,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Extreme value theorem (a continuous function on a compact set attains its maximum)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Continuous images of compact sets are compact",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Open connected subsets of the plane are path-connected",
     "at": "s2",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Continuous images of compact sets are compact",
     "at": "s3",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 2.8 (Brouwer fixed-point theorem)",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Theorem 2.8 (Brouwer fixed-point theorem)",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Continuous images of compact sets are compact",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 2.10 (Tietze extension theorem in the plane)",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Pasting lemma (a map continuous on two closed pieces is continuous)",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "A continuous bijection from a compact space onto a Hausdorff space is a homeomorphism",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Closed subsets of compact sets are compact",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": [
    {
     "name": "Compact subsets of the plane are closed",
     "note": "A compact subset of the plane (a Hausdorff space) is closed; here the compact image of the path or loop is closed, so its complement is open. The text names this as a step of its own; the leaf entry \"Continuous images of compact sets are compact\" bundles it into its statement (\"in the plane it is therefore closed and bounded\") instead of entering it once. Node top:compact-subset-of-hausdorff-closed."
    },
    {
     "name": "Compact subsets of the plane are bounded",
     "note": "A compact subset of the plane is bounded (one direction of the Heine–Borel theorem); here the compact curve J lies in a disk B(0, r). The text names the step (\"as such especially bounded\"); the leaf entry for continuous images only bundles it into its statement."
    },
    {
     "name": "Compact subsets of the plane are bounded",
     "note": "A compact subset of the plane is bounded; here the compact arc γ lies in a disk B(x0, r). The step is named in the text, and it is also what the argument of Lemma 2.2, to which the proof refers, applies."
    }
   ]
  },
  "top:poincare-duality/cap-product-with-m-and-mayer": {
   "run": "2026-11-24 B top-poincare-duality",
   "file": "check.jsonl",
   "verdict": "rule unclear",
   "corrected": false,
   "rechecked": false,
   "statement": "ok",
   "statementNote": null,
   "idea": null,
   "ideaNote": null,
   "other": null,
   "otherNote": null,
   "sameProof": "agree",
   "sameProofNote": null,
   "entries": [
    {
     "name": "Theorem 3.26 (existence of a fundamental class)",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s1",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Lemma 3.27 (unique class restricting to the orientation on a compact set)",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Naturality of cap product",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Excision",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Zorn's Lemma",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s4",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Mayer–Vietoris sequence",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Excision",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "A direct limit of exact sequences is exact",
     "at": "s5",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Barycentric subdivision (a class is represented by small chains)",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Boundary formula for cap product",
     "at": "s6",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Five-lemma",
     "at": "s7",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Excision",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s8",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "Universal coefficient theorem",
     "at": "s9",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s10",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    },
    {
     "name": "",
     "at": "s11",
     "verdict": "ok",
     "note": ""
    }
   ],
   "missing": []
  }
 },
 "lean": {
  "ana:cauchy-schwarz-inequality/discriminant-of-a-quadratic": {
   "run": "2026-11-20 C ana-cauchy-schwarz-inequality",
   "decl": "inner_mul_inner_self_le",
   "sameProof": "agree"
  },
  "ant:dirichlet-unit-theorem/logarithmic-embedding": {
   "run": "2026-11-20 C ant-dirichlet-unit-theorem",
   "decl": "NumberField.Units.basisModTorsion",
   "sameProof": "agree"
  },
  "apt:weierstrass-approximation-theorem/bernstein-polynomials": {
   "run": "2026-11-20 C apt-weierstrass-approximation-theorem",
   "decl": "polynomialFunctions_closure_eq_top",
   "sameProof": "agree"
  },
  "ar:euler-product-zeta/expansion-into-geometric": {
   "run": "2026-11-20 C ar-euler-product-zeta",
   "decl": "riemannZeta_eulerProduct_tprod",
   "sameProof": "agree"
  },
  "gal:artin-fixed-field/linear-algebra-with-dedekind": {
   "run": "2026-11-21 C.4 gal-fundamental-theorem-of-galois-theory",
   "decl": "FixedPoints.finrank_eq_card",
   "sameProof": "agree"
  },
  "gal:fundamental-theorem-of-galois-theory/artin-s-fixed-field-theorem": {
   "run": "2026-11-21 C.4 gal-fundamental-theorem-of-galois-theory",
   "decl": "IsGalois.intermediateFieldEquivSubgroup",
   "sameProof": "agree"
  },
  "gal:galois-characterizations/counting-embeddings-and-fixed": {
   "run": "2026-11-21 C.4 gal-fundamental-theorem-of-galois-theory",
   "decl": "IsGalois.card_aut_eq_finrank",
   "sameProof": "agree"
  }
 }
};
if (typeof window !== "undefined") window.PROOF_CHECKS = PROOF_CHECKS;
if (typeof module !== "undefined") module.exports = PROOF_CHECKS;
})();
