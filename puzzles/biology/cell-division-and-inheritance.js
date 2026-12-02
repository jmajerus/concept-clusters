// Generated from content/puzzles/cell-division-and-inheritance.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "cell-division-and-inheritance",
  "title": "Cell division and inheritance",
  "category": "biology",
  "subcategories": {
    "biology": "foundations"
  },
  "tags": [
    "biology",
    "cell cycle",
    "mitosis",
    "meiosis",
    "inheritance"
  ],
  "info": {
    "text": "DNA replication, chromosome separation, and cell division are related but distinct events. Mitosis usually preserves chromosome sets; meiosis halves them and reshuffles inherited variation before fertilization restores the diploid state.",
    "citations": [
      {
        "title": "The Cell Cycle",
        "author": "Mary Ann Clark, Matthew Douglas, and Jung Choi",
        "publisher": "OpenStax",
        "year": "2018",
        "url": "https://openstax.org/books/biology-2e/pages/10-2-the-cell-cycle"
      },
      {
        "title": "The Process of Meiosis",
        "author": "Mary Ann Clark, Matthew Douglas, and Jung Choi",
        "publisher": "OpenStax",
        "year": "2018",
        "url": "https://openstax.org/books/biology-2e/pages/11-1-the-process-of-meiosis"
      },
      {
        "title": "Characteristics and Traits",
        "author": "Mary Ann Clark, Matthew Douglas, and Jung Choi",
        "publisher": "OpenStax",
        "year": "2018",
        "url": "https://openstax.org/books/biology-2e/pages/12-2-characteristics-and-traits"
      }
    ]
  },
  "clusters": [
    {
      "id": "preparing-to-divide",
      "name": "Preparing to divide",
      "color": "teal",
      "fact": "During interphase a cell grows through G1, copies its DNA in S phase, and passes regulated checkpoints before division.",
      "terms": [
        "interphase",
        "G1 phase",
        "S phase",
        "cell-cycle checkpoint"
      ],
      "seeds": [
        "interphase",
        "S phase"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Cell cycle"
          }
        ]
      }
    },
    {
      "id": "mitosis",
      "name": "Mitosis",
      "color": "blue",
      "fact": "Chromosomes condense in prophase, the spindle aligns and separates them through metaphase and anaphase, and cytokinesis partitions the cell.",
      "terms": [
        "mitotic spindle",
        "prophase",
        "metaphase",
        "anaphase",
        "cytokinesis"
      ],
      "seeds": [
        "metaphase",
        "anaphase"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Mitosis"
          }
        ]
      }
    },
    {
      "id": "meiosis",
      "name": "Meiosis",
      "color": "amber",
      "fact": "Meiosis pairs homologous chromosomes and permits crossing over; meiosis I separates homologs, while meiosis II separates sister chromatids.",
      "terms": [
        "homologous chromosome",
        "crossing over",
        "meiosis I",
        "meiosis II"
      ],
      "seeds": [
        "crossing over",
        "meiosis I"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Meiosis"
          }
        ]
      }
    },
    {
      "id": "inheritance",
      "name": "Inheritance",
      "color": "magenta",
      "fact": "Alleles inherited through gametes combine into homozygous or heterozygous genotypes; development and environment help produce observable phenotypes.",
      "terms": [
        "allele",
        "genotype",
        "phenotype",
        "homozygous",
        "heterozygous"
      ],
      "seeds": [
        "allele",
        "genotype"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Mendelian inheritance"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "chromosome",
      "term": "chromosome",
      "clusters": [
        0,
        1
      ],
      "fact": "A chromosome is copied before division and then condensed, aligned, and separated by the mitotic machinery.",
      "info": {
        "links": [
          {
            "href": "https://www.genome.gov/genetics-glossary/Chromosome"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "S phase",
        "mitotic spindle"
      ]
    },
    {
      "id": "gamete",
      "term": "gamete",
      "clusters": [
        2,
        3
      ],
      "fact": "Meiosis contributes to forming haploid gametes, which carry one allele at each locus into the next generation.",
      "info": {
        "links": [
          {
            "href": "wiki:Gamete"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "meiosis I",
        "allele"
      ]
    },
    {
      "id": "genetic-variation",
      "term": "genetic variation",
      "clusters": [
        2,
        3
      ],
      "fact": "Crossing over and the assortment of homologous chromosomes create new allele combinations that inheritance can transmit.",
      "info": {
        "links": [
          {
            "href": "wiki:Genetic variation"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "crossing over",
        "genotype"
      ]
    },
    {
      "id": "fertilization",
      "term": "fertilization",
      "clusters": [
        2,
        3
      ],
      "fact": "Fertilization joins haploid gametes, restores the diploid chromosome number, and combines parental alleles in one genotype.",
      "info": {
        "links": [
          {
            "href": "wiki:Fertilisation"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "meiosis I",
        "genotype"
      ]
    },
    {
      "id": "haploid-cell",
      "term": "haploid cell",
      "clusters": [
        2,
        3
      ],
      "fact": "A haploid cell contains one chromosome set; in many life cycles, haploid gametes carry inherited alleles between generations.",
      "info": {
        "links": [
          {
            "href": "wiki:Ploidy"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "meiosis I",
        "allele"
      ]
    }
  ],
  "lenses": [
    {
      "id": "copying-and-separating",
      "prompt": "Which concepts participate directly in copying DNA or separating copied chromosomes into new nuclei?",
      "explanation": "DNA is copied during S phase. The mitotic spindle aligns condensed chromosomes at metaphase and separates sister chromatids during anaphase.",
      "targets": [
        "S phase",
        "mitotic spindle",
        "metaphase",
        "anaphase",
        "chromosome"
      ]
    },
    {
      "id": "halving-chromosome-sets",
      "prompt": "Which concepts are central to producing cells with one chromosome set for sexual reproduction?",
      "explanation": "Meiosis I separates homologous chromosomes, reducing a diploid cell to haploid descendants. Further division and differentiation can produce haploid gametes.",
      "targets": [
        "homologous chromosome",
        "meiosis I",
        "haploid cell",
        "gamete"
      ]
    },
    {
      "id": "sources-and-carriers-of-variation",
      "prompt": "Which concepts connect meiotic reshuffling with inherited differences among offspring?",
      "explanation": "Crossing over reshuffles alleles into new chromosome combinations. Fertilization combines gametes, producing an offspring genotype and contributing to heritable variation.",
      "targets": [
        "crossing over",
        "allele",
        "genotype",
        "fertilization",
        "genetic variation"
      ]
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Connect cell structure to inheritance, then follow inherited variation into population change."
    },
    "entries": [
      {
        "id": "inside-the-cell",
        "reason": "Review the compartments and structures that sustain a cell."
      },
      {
        "id": "how-populations-evolve",
        "reason": "See how inherited variants change in frequency across generations."
      },
      {
        "id": "from-dna-to-gene-expression",
        "reason": "Distinguish transmission of DNA from expression of its information."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "How chromosomes are copied, divided, and inherited",
    "summary": "Follow a chromosome through mitosis and meiosis, then connect allele combinations to traits.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "A cell dividing to replace a worn-out cell has a different job from a cell making eggs or sperm. Both start by copying DNA. What happens to the copies determines how many chromosome sets the resulting cells carry.\n\nDuring **interphase**, a cell grows and carries out its usual tasks. **G1** is a period of growth and preparation. In **S phase**, it copies its DNA. Each copied **chromosome** now has two sister chromatids, which stay joined until separation. **Cell-cycle checkpoints** help keep a cell from proceeding when conditions are unsuitable or copying is incomplete.\n\nEarly in **mitosis**, during **prophase**, chromosomes condense and a **spindle** begins to form. The chromosomes line up in **metaphase**. In **anaphase**, the sister chromatids separate toward opposite sides. New nuclei form around the separated chromosomes. **Cytokinesis** divides the rest of the cell. The daughter cells ordinarily receive the same number of chromosome sets as the parent.\n\nIn **meiosis**, DNA is copied once and the cell divides twice. Maternal and paternal versions of a chromosome are **homologs**. They pair before the first division and can exchange matching stretches through **crossing over**. **Meiosis I** separates homologs, and **meiosis II** separates sister chromatids. The resulting cells are **haploid**, with one chromosome set. In animals, meiosis is part of forming **gametes**. Fertilization joins two haploid sets, restoring the diploid number.\n\nAn **allele** is one version of a gene. An offspring with two copies of the same allele at a particular locus is **homozygous** there. With two different alleles it is **heterozygous**. The allele combination is its **genotype** at that locus. The **phenotype** is the observable outcome, which can also depend on other genes, development, and the environment."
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
      "puzzleId": "cell-division-and-inheritance",
      "puzzleRevision": "fnv1a32:387e046c",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:interphase": {
          "x": 288.66,
          "y": 441.25,
          "pinned": false
        },
        "term:G1 phase": {
          "x": 226.68,
          "y": 525.62,
          "pinned": false
        },
        "term:S phase": {
          "x": 403.55,
          "y": 439.88,
          "pinned": false
        },
        "term:cell-cycle checkpoint": {
          "x": 359.22,
          "y": 568.66,
          "pinned": false
        },
        "term:mitotic spindle": {
          "x": 678.69,
          "y": 468.51,
          "pinned": false
        },
        "term:prophase": {
          "x": 790.69,
          "y": 424.18,
          "pinned": false
        },
        "term:metaphase": {
          "x": 719.44,
          "y": 351.82,
          "pinned": false
        },
        "term:anaphase": {
          "x": 743.77,
          "y": 253.23,
          "pinned": false
        },
        "term:cytokinesis": {
          "x": 826.48,
          "y": 322.45,
          "pinned": false
        },
        "term:homologous chromosome": {
          "x": 573.34,
          "y": 235.2,
          "pinned": false
        },
        "term:crossing over": {
          "x": 470.82,
          "y": 351.59,
          "pinned": false
        },
        "term:meiosis I": {
          "x": 353.57,
          "y": 355.12,
          "pinned": false
        },
        "term:meiosis II": {
          "x": 587.84,
          "y": 380.13,
          "pinned": false
        },
        "term:allele": {
          "x": 230.16,
          "y": 183.8,
          "pinned": false
        },
        "term:genotype": {
          "x": 319.33,
          "y": 160.77,
          "pinned": false
        },
        "term:phenotype": {
          "x": 246.52,
          "y": 89.98,
          "pinned": false
        },
        "term:homozygous": {
          "x": 146.83,
          "y": 131.48,
          "pinned": false
        },
        "term:heterozygous": {
          "x": 148.06,
          "y": 248.77,
          "pinned": false
        },
        "term:chromosome": {
          "x": 540.88,
          "y": 480.71,
          "pinned": false
        },
        "term:gamete": {
          "x": 287.84,
          "y": 247.3,
          "pinned": false
        },
        "term:genetic variation": {
          "x": 455.2,
          "y": 116.18,
          "pinned": false
        },
        "term:fertilization": {
          "x": 395.67,
          "y": 245.65,
          "pinned": false
        },
        "term:haploid cell": {
          "x": 234.32,
          "y": 337.29,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3390.23,
        "score": 3390.2268244313814
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:46:36.171Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "cell-division-and-inheritance",
      "puzzleRevision": "fnv1a32:387e046c",
      "board": {
        "width": 1100,
        "height": 820
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 237.56,
          "y": 498.87,
          "pinned": false
        },
        "cluster:1": {
          "x": 420.59,
          "y": 222.77,
          "pinned": false
        },
        "cluster:2": {
          "x": 862.44,
          "y": 337.13,
          "pinned": false
        },
        "cluster:3": {
          "x": 679.41,
          "y": 613.23,
          "pinned": false
        }
      },
      "bridges": {
        "term:chromosome": {
          "x": 301.07,
          "y": 360.82,
          "pinned": false
        },
        "term:gamete": {
          "x": 844.46,
          "y": 548.72,
          "pinned": false
        },
        "term:genetic variation": {
          "x": 698.86,
          "y": 445.33,
          "pinned": false
        },
        "term:fertilization": {
          "x": 842.99,
          "y": 505.03,
          "pinned": false
        },
        "term:haploid cell": {
          "x": 674.76,
          "y": 379.02,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "interphase",
          "G1 phase",
          "S phase",
          "cell-cycle checkpoint"
        ],
        "cluster:1": [
          "mitotic spindle",
          "prophase",
          "metaphase",
          "anaphase",
          "cytokinesis"
        ],
        "cluster:2": [
          "homologous chromosome",
          "crossing over",
          "meiosis I",
          "meiosis II"
        ],
        "cluster:3": [
          "allele",
          "genotype",
          "phenotype",
          "homozygous",
          "heterozygous"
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
        "totalLength": 619.365784955974
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:46:38.770Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "cell-division-and-inheritance",
      "puzzleRevision": "fnv1a32:387e046c",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:interphase": {
          "x": 655.82,
          "y": 104.65
        },
        "term:G1 phase": {
          "x": 601.68,
          "y": 328.06
        },
        "term:S phase": {
          "x": 687.63,
          "y": 278.43
        },
        "term:cell-cycle checkpoint": {
          "x": 525.56,
          "y": 22
        },
        "term:mitotic spindle": {
          "x": 942.75,
          "y": 471.81
        },
        "term:prophase": {
          "x": 896.46,
          "y": 191.41
        },
        "term:metaphase": {
          "x": 704.26,
          "y": 362.64
        },
        "term:anaphase": {
          "x": 806.66,
          "y": 402.15
        },
        "term:cytokinesis": {
          "x": 781.59,
          "y": 177.94
        },
        "term:homologous chromosome": {
          "x": 458.53,
          "y": 628
        },
        "term:crossing over": {
          "x": 289.42,
          "y": 628
        },
        "term:meiosis I": {
          "x": 493.35,
          "y": 537.8
        },
        "term:meiosis II": {
          "x": 295.76,
          "y": 502.07
        },
        "term:allele": {
          "x": 311.07,
          "y": 178.06
        },
        "term:genotype": {
          "x": 243.05,
          "y": 296.59
        },
        "term:phenotype": {
          "x": 190.28,
          "y": 205.18
        },
        "term:homozygous": {
          "x": 130.85,
          "y": 22
        },
        "term:heterozygous": {
          "x": 80.47,
          "y": 264.98
        },
        "term:chromosome": {
          "x": 619.54,
          "y": 401.59
        },
        "term:gamete": {
          "x": 371.78,
          "y": 269.83
        },
        "term:genetic variation": {
          "x": 121.93,
          "y": 450.99
        },
        "term:fertilization": {
          "x": 269.9,
          "y": 454.6
        },
        "term:haploid cell": {
          "x": 325.35,
          "y": 345.28
        },
        "cluster:0": {
          "x": 543.19,
          "y": 200.39
        },
        "cluster:1": {
          "x": 782.39,
          "y": 291.27
        },
        "cluster:2": {
          "x": 355.95,
          "y": 572.8
        },
        "cluster:3": {
          "x": 269.75,
          "y": 22
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:46:42.381Z"
    }
  },
  "board": {
    "sizeFactor": 1.05,
    "source": "auto",
    "savedAt": "2026-10-08T00:46:33.794Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
