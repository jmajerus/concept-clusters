// Generated from content/puzzles/how-populations-evolve.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "how-populations-evolve",
  "title": "How populations evolve",
  "category": "biology",
  "subcategories": {
    "biology": "foundations"
  },
  "tags": [
    "biology",
    "evolution",
    "natural selection",
    "population genetics",
    "speciation"
  ],
  "info": {
    "text": "Evolution is change in populations across generations. Mutation supplies new variants, selection filters heritable differences through reproductive success, and chance or migration can also change allele frequencies.",
    "citations": [
      {
        "title": "Population Evolution",
        "author": "Mary Ann Clark, Matthew Douglas, and Jung Choi",
        "publisher": "OpenStax",
        "year": "2018",
        "url": "https://openstax.org/books/biology-2e/pages/19-1-population-evolution"
      },
      {
        "title": "Population Genetics",
        "author": "Mary Ann Clark, Matthew Douglas, and Jung Choi",
        "publisher": "OpenStax",
        "year": "2018",
        "url": "https://openstax.org/books/biology-2e/pages/19-2-population-genetics"
      },
      {
        "title": "Formation of New Species",
        "author": "Mary Ann Clark, Matthew Douglas, and Jung Choi",
        "publisher": "OpenStax",
        "year": "2018",
        "url": "https://openstax.org/books/biology-2e/pages/18-2-formation-of-new-species"
      }
    ]
  },
  "clusters": [
    {
      "id": "heritable-variation",
      "name": "Heritable variation",
      "color": "teal",
      "fact": "Mutation can change genotype and sometimes phenotype; selection can produce evolutionary change only when relevant differences are heritable.",
      "terms": [
        "mutation",
        "genotype",
        "phenotype",
        "heritable variation"
      ],
      "seeds": [
        "mutation",
        "heritable variation"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Genetic variation"
          }
        ]
      }
    },
    {
      "id": "selection",
      "name": "Selection",
      "color": "blue",
      "fact": "Selection pressures produce differences in fitness; variants associated with greater reproductive success can become more common and contribute to adaptation.",
      "terms": [
        "selection pressure",
        "differential reproductive success",
        "fitness",
        "adaptation"
      ],
      "seeds": [
        "selection pressure",
        "adaptation"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Natural selection"
          }
        ]
      }
    },
    {
      "id": "genetic-drift",
      "name": "Genetic drift",
      "color": "amber",
      "fact": "Genetic drift changes allele frequencies through chance sampling and is stronger at small effective population size, especially after bottlenecks.",
      "terms": [
        "genetic drift",
        "bottleneck effect",
        "effective population size"
      ],
      "seeds": [
        "genetic drift",
        "bottleneck effect"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Population genetics"
          }
        ]
      }
    },
    {
      "id": "gene-flow",
      "name": "Gene flow",
      "color": "magenta",
      "fact": "Migration can move alleles between populations; the resulting gene flow and admixture may counter divergence or introduce variants into a new population.",
      "terms": [
        "gene flow",
        "migration",
        "admixture"
      ],
      "seeds": [
        "gene flow",
        "migration"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Gene flow"
          }
        ]
      }
    },
    {
      "id": "divergence",
      "name": "Divergence",
      "color": "olive",
      "fact": "As lineages diverge, reproductive isolation can contribute to speciation; phylogenies represent branching descent from common ancestors.",
      "terms": [
        "reproductive isolation",
        "speciation",
        "lineage",
        "common ancestor",
        "phylogeny"
      ],
      "seeds": [
        "reproductive isolation",
        "speciation"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Speciation"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "population",
      "term": "population",
      "clusters": [
        0,
        2
      ],
      "fact": "Evolutionary mechanisms act on variation within populations, and population size strongly shapes the importance of genetic drift.",
      "info": {
        "links": [
          {
            "href": "wiki:Population"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "heritable variation",
        "genetic drift"
      ]
    },
    {
      "id": "natural-selection",
      "term": "natural selection",
      "clusters": [
        0,
        1
      ],
      "fact": "Natural selection requires heritable variation and changes populations when variants differ in survival or reproductive success under prevailing conditions.",
      "info": {
        "links": [
          {
            "href": "wiki:Natural selection"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "heritable variation",
        "differential reproductive success"
      ]
    },
    {
      "id": "allele-frequency",
      "term": "allele frequency",
      "clusters": [
        1,
        2,
        3
      ],
      "fact": "Selection, genetic drift, and gene flow can each change allele frequency through a different mechanism: filtering, chance sampling, or movement between populations.",
      "info": {
        "links": [
          {
            "href": "wiki:Allele frequency"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "adaptation",
        "genetic drift",
        "gene flow"
      ]
    },
    {
      "id": "founder-effect",
      "term": "founder effect",
      "clusters": [
        2,
        4
      ],
      "fact": "When a small group establishes a new population, chance allele sampling can accelerate divergence from the source population.",
      "info": {
        "links": [
          {
            "href": "wiki:Founder effect"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "bottleneck effect",
        "reproductive isolation"
      ]
    }
  ],
  "lenses": [
    {
      "id": "chance-driven-change",
      "prompt": "Which concepts can introduce or amplify evolutionary change without favoring what an organism needs?",
      "explanation": "Mutation does not arise because an organism needs it. Genetic drift, including bottlenecks and founder effects, changes allele frequencies through sampling chance rather than adaptive advantage.",
      "targets": [
        "mutation",
        "genetic drift",
        "bottleneck effect",
        "founder effect"
      ]
    },
    {
      "id": "population-not-individual",
      "prompt": "Which concepts make clear that evolution describes populations across generations rather than an individual changing on demand?",
      "explanation": "Heritable differences can become population-level adaptations as allele frequencies change. Sustained divergence and reproductive isolation can eventually produce speciation; no individual must transform into a new species.",
      "targets": [
        "heritable variation",
        "adaptation",
        "reproductive isolation",
        "speciation",
        "population",
        "allele frequency"
      ]
    },
    {
      "id": "different-routes-to-frequency-change",
      "prompt": "Which mechanisms create, filter, move, or randomly sample alleles in populations?",
      "explanation": "Mutation creates new alleles, natural selection filters heritable variants through reproductive success, gene flow moves alleles between populations, and drift samples them by chance. All can alter allele frequency.",
      "targets": [
        "mutation",
        "differential reproductive success",
        "genetic drift",
        "gene flow",
        "natural selection",
        "allele frequency"
      ]
    },
    {
      "id": "from-gene-exchange-to-branching-history",
      "prompt": "Which concepts connect gene exchange or its restriction with the branching history of populations?",
      "explanation": "Gene flow can keep populations connected; reproductive isolation reduces that exchange and can permit speciation. The resulting lineages share ancestors, and phylogeny represents hypotheses about their branching history.",
      "targets": [
        "gene flow",
        "reproductive isolation",
        "speciation",
        "lineage",
        "common ancestor",
        "phylogeny"
      ]
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Begin with the cellular origin and inheritance of variation, or continue into evolutionary consequences for cooperation."
    },
    "entries": [
      {
        "id": "cell-division-and-inheritance",
        "reason": "Review how meiosis and fertilization transmit and reshuffle alleles."
      },
      {
        "id": "reading-genetic-variation",
        "reason": "See how genomic differences are detected and interpreted."
      },
      {
        "id": "evolution-of-cooperation",
        "reason": "Apply evolutionary reasoning to repeated social interaction."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Four ways the genetic makeup of a population can change",
    "summary": "Tell selection, chance, migration, and new variation apart, then see how populations can diverge.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Imagine two populations of the same wildflower on neighboring islands. Some plants carry different versions of a gene, called **alleles**. The **allele frequency** is the proportion of gene copies in the population that have a particular version. Evolution can change those proportions over generations.\n\n**Mutation** can introduce an allele. An organism’s **genotype** is its genetic makeup, and its **phenotype** is an observable trait shaped by genes, development, and environment. When a trait varies in a way that can be inherited, differences in survival or reproduction can drive **natural selection**. If one inherited trait helps plants leave more offspring in a dry habitat, the associated alleles may become more common there. This relative contribution to later generations is **fitness**. Over time, selection can favor **adaptations** to local conditions.\n\n**Genetic drift** is change through chance. A storm could leave a random group of survivors whose allele frequencies differ from the original population. Such a sharp reduction is a **bottleneck**. A related change can happen when a few individuals start a new population. That is a **founder effect**. Drift is stronger at small **effective population size**, which reflects how many individuals contribute genetically across generations and how unequal those contributions are.\n\n**Gene flow** occurs when migrants or their genetic material contribute to reproduction in another population. Pollen moving between islands could introduce alleles and reduce some differences between them. If populations diverge enough that reproduction between them becomes limited, that **reproductive isolation** can contribute to **speciation**. A **phylogeny** represents how distinct lineages branch from common ancestors."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Codex (GPT-6.2 Sol)",
        "reasoning": "high"
      }
    ]
  }
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "how-populations-evolve",
      "puzzleRevision": "fnv1a32:eca2cb46",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:mutation": {
          "x": 609.44,
          "y": 23,
          "pinned": false
        },
        "term:genotype": {
          "x": 513.82,
          "y": 46.18,
          "pinned": false
        },
        "term:phenotype": {
          "x": 705.93,
          "y": 54.58,
          "pinned": false
        },
        "term:heritable variation": {
          "x": 590.81,
          "y": 154.69,
          "pinned": false
        },
        "term:selection pressure": {
          "x": 668.8,
          "y": 574.6,
          "pinned": false
        },
        "term:differential reproductive success": {
          "x": 749.04,
          "y": 382,
          "pinned": false
        },
        "term:fitness": {
          "x": 793.19,
          "y": 550.3,
          "pinned": false
        },
        "term:adaptation": {
          "x": 586.14,
          "y": 466.35,
          "pinned": false
        },
        "term:genetic drift": {
          "x": 374.98,
          "y": 303.38,
          "pinned": false
        },
        "term:bottleneck effect": {
          "x": 232.87,
          "y": 315.03,
          "pinned": false
        },
        "term:effective population size": {
          "x": 332.16,
          "y": 465.52,
          "pinned": false
        },
        "term:gene flow": {
          "x": 483.5,
          "y": 499.46,
          "pinned": false
        },
        "term:migration": {
          "x": 431.39,
          "y": 590.27,
          "pinned": false
        },
        "term:admixture": {
          "x": 536.41,
          "y": 589.8,
          "pinned": false
        },
        "term:reproductive isolation": {
          "x": 306.37,
          "y": 160.8,
          "pinned": false
        },
        "term:speciation": {
          "x": 452.53,
          "y": 132.92,
          "pinned": false
        },
        "term:lineage": {
          "x": 288.05,
          "y": 23,
          "pinned": false
        },
        "term:common ancestor": {
          "x": 176.69,
          "y": 59.5,
          "pinned": false
        },
        "term:phylogeny": {
          "x": 385.19,
          "y": 38.31,
          "pinned": false
        },
        "term:population": {
          "x": 480.82,
          "y": 240.25,
          "pinned": false
        },
        "term:natural selection": {
          "x": 750.73,
          "y": 176.51,
          "pinned": false
        },
        "term:allele frequency": {
          "x": 495.53,
          "y": 373.29,
          "pinned": false
        },
        "term:founder effect": {
          "x": 148.87,
          "y": 196.05,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3920,
        "score": 3919.999034411698
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:47:37.757Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "how-populations-evolve",
      "puzzleRevision": "fnv1a32:eca2cb46",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 168,
          "y": 398,
          "pinned": false
        },
        "cluster:1": {
          "x": 414.68,
          "y": 603.64,
          "pinned": false
        },
        "cluster:2": {
          "x": 813.82,
          "y": 270.91,
          "pinned": false
        },
        "cluster:3": {
          "x": 813.82,
          "y": 525.09,
          "pinned": false
        },
        "cluster:4": {
          "x": 414.68,
          "y": 192.36,
          "pinned": false
        }
      },
      "bridges": {
        "term:population": {
          "x": 568.91,
          "y": 334.45,
          "pinned": false
        },
        "term:natural selection": {
          "x": 165.69,
          "y": 552.87,
          "pinned": false
        },
        "term:allele frequency": {
          "x": 670.06,
          "y": 440.68,
          "pinned": false
        },
        "term:founder effect": {
          "x": 644.1,
          "y": 159.57,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "mutation",
          "genotype",
          "phenotype",
          "heritable variation"
        ],
        "cluster:1": [
          "selection pressure",
          "differential reproductive success",
          "fitness",
          "adaptation"
        ],
        "cluster:2": [
          "genetic drift",
          "bottleneck effect",
          "effective population size"
        ],
        "cluster:3": [
          "gene flow",
          "migration",
          "admixture"
        ],
        "cluster:4": [
          "reproductive isolation",
          "speciation",
          "lineage",
          "common ancestor",
          "phylogeny"
        ]
      },
      "metrics": {
        "hardOverlaps": 0,
        "circleOverlaps": 0,
        "headingOverlaps": 0,
        "bridgeCircleOverlaps": 0,
        "bridgeHeadingOverlaps": 0,
        "bridgeBridgeOverlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "lineHeadingIntersections": 0,
        "lineCircleIntersections": 0,
        "totalLength": 955.2327561173857
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:47:40.009Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "how-populations-evolve",
      "puzzleRevision": "fnv1a32:eca2cb46",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:mutation": {
          "x": 526.51,
          "y": 22
        },
        "term:genotype": {
          "x": 383.78,
          "y": 184.47
        },
        "term:phenotype": {
          "x": 427.35,
          "y": 22
        },
        "term:heritable variation": {
          "x": 481.43,
          "y": 243.05
        },
        "term:selection pressure": {
          "x": 836.25,
          "y": 165.57
        },
        "term:differential reproductive success": {
          "x": 684.59,
          "y": 74.79
        },
        "term:fitness": {
          "x": 751.45,
          "y": 125.15
        },
        "term:adaptation": {
          "x": 865,
          "y": 345
        },
        "term:genetic drift": {
          "x": 640.48,
          "y": 533.16
        },
        "term:bottleneck effect": {
          "x": 524.57,
          "y": 393.92
        },
        "term:effective population size": {
          "x": 469.42,
          "y": 574
        },
        "term:gene flow": {
          "x": 324.44,
          "y": 598
        },
        "term:migration": {
          "x": 267.09,
          "y": 510.92
        },
        "term:admixture": {
          "x": 208.6,
          "y": 598
        },
        "term:reproductive isolation": {
          "x": 89.3,
          "y": 359
        },
        "term:speciation": {
          "x": 53.23,
          "y": 205.22
        },
        "term:lineage": {
          "x": 124.54,
          "y": 311.49
        },
        "term:common ancestor": {
          "x": 187.14,
          "y": 197.85
        },
        "term:phylogeny": {
          "x": 313.6,
          "y": 246.32
        },
        "term:population": {
          "x": 594.96,
          "y": 287.56
        },
        "term:natural selection": {
          "x": 569.43,
          "y": 193.93
        },
        "term:allele frequency": {
          "x": 751.05,
          "y": 598
        },
        "term:founder effect": {
          "x": 342.11,
          "y": 385.24
        },
        "cluster:0": {
          "x": 505.69,
          "y": 135.76
        },
        "cluster:1": {
          "x": 697.48,
          "y": 184.03
        },
        "cluster:2": {
          "x": 475.03,
          "y": 434.11
        },
        "cluster:3": {
          "x": 373.91,
          "y": 509.23
        },
        "cluster:4": {
          "x": 228.19,
          "y": 325.28
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:47:42.307Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:47:35.664Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
