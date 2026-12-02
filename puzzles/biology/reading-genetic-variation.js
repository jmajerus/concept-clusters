// Generated from content/puzzles/reading-genetic-variation.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "reading-genetic-variation",
  "title": "Reading genetic variation",
  "category": "biology",
  "subcategories": {
    "biology": "genomics"
  },
  "tags": [
    "biology",
    "genomics",
    "genetic variation",
    "variant interpretation"
  ],
  "info": {
    "text": "A genomic difference is first described, then supported—or rejected—by sequence evidence, and only then interpreted in population, functional, or clinical context. A variant is not automatically harmful, and a reference sequence is a coordinate system for comparison rather than a universal biological norm.",
    "links": [
      {
        "href": "https://www.genome.gov/genetics-glossary/Polymorphism"
      }
    ],
    "citations": [
      {
        "title": "Talking Glossary of Genomic and Genetic Terms",
        "author": "National Human Genome Research Institute",
        "url": "https://www.genome.gov/genetics-glossary"
      },
      {
        "title": "Human Genome Reference Sequence",
        "author": "National Human Genome Research Institute",
        "url": "https://www.genome.gov/genetics-glossary/human-genome-reference-sequence"
      },
      {
        "title": "Genome bioinformatics: resequencing and variant calling",
        "author": "EMBL-EBI Training",
        "year": "2023",
        "url": "https://www.ebi.ac.uk/training/materials/genome-bioinformatics-resequencing-and-variant-calling-materials"
      },
      {
        "title": "A Draft Human Pangenome Reference",
        "author": "Liao, Wen-Wei, et al.",
        "publisher": "Nature",
        "year": "2023",
        "pages": "312–324",
        "url": "https://doi.org/10.1038/s41586-023-05896-x"
      },
      {
        "title": "Standards and Guidelines for the Interpretation of Sequence Variants",
        "author": "Richards, Sue, et al.",
        "publisher": "Genetics in Medicine",
        "year": "2015",
        "pages": "405–424",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25741868/"
      }
    ]
  },
  "clusters": [
    {
      "id": "describing-sequence-differences",
      "name": "Describing sequence differences",
      "color": "teal",
      "fact": "Variants range from single-nucleotide substitutions and small insertions or deletions to larger structural changes such as inversions, duplications, and translocations.",
      "terms": [
        "single-nucleotide variant",
        "insertion",
        "deletion",
        "structural variant"
      ],
      "seeds": [
        "single-nucleotide variant",
        "structural variant"
      ],
      "termInfo": {
        "single-nucleotide variant": {
          "text": "A difference at one nucleotide position relative to a comparison sequence.",
          "links": [
            {
              "href": "wiki:Single-nucleotide variant"
            }
          ]
        },
        "insertion": {
          "text": "One or more nucleotides present in a sequence relative to the selected reference representation.",
          "links": [
            {
              "href": "https://www.genome.gov/genetics-glossary/Insertion"
            }
          ]
        },
        "deletion": {
          "text": "One or more nucleotides absent from a sequence relative to the selected reference representation.",
          "links": [
            {
              "href": "https://www.genome.gov/genetics-glossary/Deletion"
            }
          ]
        },
        "structural variant": {
          "text": "A larger genomic difference, commonly at least 50 bases, such as a deletion, insertion, inversion, duplication, or translocation.",
          "links": [
            {
              "href": "https://www.genome.gov/genetics-glossary/Structural-Variation"
            }
          ]
        }
      }
    },
    {
      "id": "collecting-read-evidence",
      "name": "Collecting read evidence",
      "color": "blue",
      "fact": "Reads are aligned to a reference, their mapping confidence is assessed, and allele depth records how many observations support each sequence at a site.",
      "terms": [
        "read alignment",
        "mapping quality",
        "allele depth"
      ],
      "seeds": [
        "read alignment",
        "allele depth"
      ],
      "termInfo": {
        "read alignment": {
          "text": "The placement of sequencing reads against a reference representation to identify likely corresponding positions.",
          "links": [
            {
              "href": "wiki:Sequence alignment"
            }
          ]
        },
        "mapping quality": {
          "text": "A Phred-scaled estimate of confidence that a read has been aligned to the correct reference location.",
          "links": [
            {
              "href": "https://samtools.github.io/hts-specs/SAMv1.pdf"
            }
          ]
        },
        "allele depth": {
          "text": "The number of reads at a site supporting each observed allele.",
          "links": [
            {
              "href": "https://samtools.github.io/hts-specs/VCFv4.5.pdf"
            }
          ]
        }
      }
    },
    {
      "id": "inferring-and-filtering-genotypes",
      "name": "Inferring and filtering genotypes",
      "color": "cyan",
      "fact": "A variant caller uses an evidence model to compare possible genotypes, reports confidence, and applies or exposes filters that distinguish usable calls from weak candidates.",
      "terms": [
        "variant caller",
        "genotype likelihood",
        "genotype quality",
        "call filter"
      ],
      "seeds": [
        "variant caller",
        "genotype quality"
      ],
      "termInfo": {
        "variant caller": {
          "text": "Software that uses sequencing evidence and a statistical model to identify candidate variants and often infer genotypes.",
          "links": [
            {
              "href": "https://www.ebi.ac.uk/training/materials/genome-bioinformatics-resequencing-and-variant-calling-materials"
            }
          ]
        },
        "genotype likelihood": {
          "text": "The probability of the observed sequencing evidence under each candidate genotype, expressed directly or on a log scale.",
          "links": [
            {
              "href": "https://samtools.github.io/hts-specs/VCFv4.5.pdf"
            }
          ]
        },
        "genotype quality": {
          "text": "A Phred-scaled estimate of confidence in the genotype assigned to a sample at a site.",
          "links": [
            {
              "href": "https://samtools.github.io/hts-specs/VCFv4.5.pdf"
            }
          ]
        },
        "call filter": {
          "text": "A recorded criterion or model decision used to flag candidate calls that do not meet evidence or quality requirements.",
          "links": [
            {
              "href": "https://samtools.github.io/hts-specs/VCFv4.5.pdf"
            }
          ]
        }
      }
    },
    {
      "id": "interpreting-possible-significance",
      "name": "Interpreting possible significance",
      "color": "amber",
      "fact": "Interpretation combines population frequency, predicted molecular consequence, phenotype evidence, and an explicit evidence framework; no single ingredient automatically proves pathogenicity.",
      "terms": [
        "allele frequency",
        "predicted consequence",
        "phenotype evidence",
        "classification"
      ],
      "seeds": [
        "allele frequency",
        "predicted consequence"
      ],
      "termInfo": {
        "allele frequency": {
          "text": "The proportion of sampled chromosome copies carrying a particular allele in a population or dataset.",
          "links": [
            {
              "href": "wiki:Allele frequency"
            }
          ]
        },
        "predicted consequence": {
          "text": "An annotation of how a variant may intersect a gene, transcript, regulatory feature, or protein sequence.",
          "links": [
            {
              "href": "https://www.ebi.ac.uk/training/online/courses/ensembl-variant-effect-predictor-vep/"
            }
          ]
        },
        "phenotype evidence": {
          "text": "Observations connecting a genotype with traits, clinical findings, or segregation patterns in individuals or families.",
          "links": [
            {
              "href": "wiki:Phenotype"
            }
          ]
        },
        "classification": {
          "text": "A conclusion, such as benign, uncertain, or pathogenic in a clinical setting, assigned according to a defined evidence framework.",
          "links": [
            {
              "href": "https://www.ncbi.nlm.nih.gov/clinvar/docs/clinsig/"
            }
          ]
        }
      }
    }
  ],
  "bridges": [
    {
      "id": "reference-sequence",
      "term": "reference sequence",
      "clusters": [
        0,
        1
      ],
      "fact": "Variant descriptions and read alignments are relative to a specified reference representation, which supplies coordinates and comparison alleles rather than a universal standard of normality.",
      "info": {
        "text": "An accepted sequence representation used as a coordinate framework and comparison baseline for genomic analyses.",
        "links": [
          {
            "href": "https://www.genome.gov/genetics-glossary/human-genome-reference-sequence"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "deletion",
        "read alignment"
      ]
    },
    {
      "id": "genotype",
      "term": "genotype",
      "clusters": [
        2,
        3
      ],
      "fact": "A genotype is inferred from sequence evidence at a locus and then becomes one input to population, trait, or clinical interpretation.",
      "info": {
        "text": "The allele or combination of alleles inferred for an individual at a genomic location.",
        "links": [
          {
            "href": "https://www.genome.gov/genetics-glossary/genotype"
          }
        ]
      },
      "relationKind": "evaluation",
      "idealTerms": [
        "genotype quality",
        "phenotype evidence"
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 3
      }
    },
    {
      "id": "variant-annotation",
      "term": "variant annotation",
      "clusters": [
        0,
        3
      ],
      "fact": "Variant annotation connects a described sequence difference with genes, transcripts, population databases, and predicted consequences, but the annotation itself is not proof of biological effect.",
      "info": {
        "text": "The process of attaching genomic context and evidence, such as affected features or population frequency, to a variant.",
        "links": [
          {
            "href": "wiki:Variant annotation"
          }
        ]
      },
      "relationKind": "evaluation",
      "idealTerms": [
        "single-nucleotide variant",
        "predicted consequence"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 3
      }
    },
    {
      "id": "pangenome",
      "term": "pangenome",
      "clusters": [
        0,
        1,
        3
      ],
      "fact": "A pangenome represents sequences from many individuals, broadening the reference framework used to detect and interpret genomic diversity.",
      "info": {
        "text": "A collection of genome sequences from many individuals of the same species, designed to represent broader genomic diversity.",
        "links": [
          {
            "href": "https://www.genome.gov/genetics-glossary/Pangenome"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "structural variant",
        "read alignment",
        "allele frequency"
      ]
    }
  ],
  "lenses": [
    {
      "id": "description-evidence-interpretation",
      "prompt": "Which concepts belong primarily to describing a difference, supporting a call, or interpreting its possible significance?",
      "explanation": "Variant types describe sequence differences; depth and quality support an inferred call; consequence, phenotype evidence, and classification interpret what the difference may mean.",
      "targets": [
        "single-nucleotide variant",
        "structural variant",
        "allele depth",
        "genotype quality",
        "predicted consequence",
        "classification"
      ],
      "reasons": {
        "single-nucleotide variant": "It describes a difference at one nucleotide position.",
        "structural variant": "It describes a larger rearrangement or copy-number difference.",
        "allele depth": "It counts read evidence supporting observed alleles.",
        "genotype quality": "It summarizes confidence in the inferred genotype.",
        "predicted consequence": "It estimates how the variant intersects a transcript or protein feature.",
        "classification": "It records a conclusion made under an evidence framework."
      }
    },
    {
      "id": "not-a-universal-normal",
      "prompt": "Which concepts guard against treating one reference or the most common allele as a universal definition of normal?",
      "explanation": "Reference sequence and frequency are comparison tools, not verdicts. Population context affects observed frequency, pangenomes represent broader diversity, and classification requires additional evidence.",
      "targets": [
        "reference sequence",
        "allele frequency",
        "pangenome",
        "classification"
      ],
      "reasons": {
        "reference sequence": "It provides coordinates and a comparison baseline, not a universal ideal genome.",
        "allele frequency": "Commonness or rarity alone does not establish biological effect.",
        "pangenome": "It represents genomic diversity using sequences from many individuals.",
        "classification": "A defensible conclusion integrates multiple evidence types rather than reference status alone."
      }
    },
    {
      "id": "uncertainty-at-every-stage",
      "prompt": "Which concepts make uncertainty visible from read evidence through biological interpretation?",
      "explanation": "Read placement itself is uncertain, read support may be uneven, genotype confidence is estimated, consequences are predictions, phenotype evidence may be incomplete, and classifications can remain uncertain or change with new evidence.",
      "targets": [
        "mapping quality",
        "allele depth",
        "genotype quality",
        "predicted consequence",
        "phenotype evidence",
        "classification"
      ],
      "reasons": {
        "mapping quality": "It scores confidence that a read was even aligned to the correct location, before any variant is called from it.",
        "allele depth": "Limited or imbalanced read support can weaken a call.",
        "genotype quality": "It explicitly scores confidence in a genotype inference.",
        "predicted consequence": "It is an annotation-based prediction, not direct proof of effect.",
        "phenotype evidence": "Observed associations may be incomplete, variable, or confounded.",
        "classification": "It may be uncertain and is revisable when the evidence changes."
      }
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Connect variant interpretation to the molecular processes and sequencing evidence beneath it."
    },
    "entries": [
      {
        "id": "from-dna-to-gene-expression",
        "reason": "See how a sequence change might intersect with regulation, RNA, or protein production."
      },
      {
        "id": "from-reads-to-a-genome",
        "reason": "Review where the read, alignment, assembly, and reference evidence comes from."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "A sequence difference is the start of a question",
    "summary": "Distinguish a sequence difference from the evidence for a genotype and from its interpretation.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Two people can have different DNA letters at the same location. Calling one letter a **variant** means it differs from a specified **reference sequence**, which provides coordinates and a comparison. A difference from a reference can be common, rare, or somewhere in between. A **pangenome** represents sequence from multiple individuals so a reference can reflect more of a population’s diversity.\n\nA **single-nucleotide variant** is a difference at one DNA letter. An **insertion** adds sequence relative to the reference, and a **deletion** removes it. Larger **structural variants** can include duplications, inversions, and rearrangements. To look for a difference, researchers compare **reads**, the sequence records of DNA fragments, with the reference. **Read alignment** places a record at a candidate location. **Mapping quality** estimates confidence in that placement. **Allele depth** counts observations supporting the different versions at a site.\n\nA **variant caller** compares possible **genotypes** using those observations. For example, at a human site with two chromosome copies, the possibilities might be A/A, A/G, and G/G. A **genotype likelihood** describes how well the observed data fit a proposed genotype. **Genotype quality** summarizes confidence in the reported call under the model. A **call filter** can flag findings whose evidence is too uncertain for a particular use.\n\n**Variant annotation** adds context, such as which transcript a difference affects or how frequent it is in population data. **Interpretation** asks what that evidence means for a specific question. A predicted consequence, a frequency estimate, and evidence about an observed trait can bear on the answer. Each comes with its own uncertainty. A well-supported genotype can still have an uncertain biological significance."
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
      "puzzleId": "reading-genetic-variation",
      "puzzleRevision": "fnv1a32:68c8e860",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:single-nucleotide variant": {
          "x": 774.29,
          "y": 151.92,
          "pinned": false
        },
        "term:insertion": {
          "x": 909.65,
          "y": 227.29,
          "pinned": false
        },
        "term:deletion": {
          "x": 832,
          "y": 292.49,
          "pinned": false
        },
        "term:structural variant": {
          "x": 609.4,
          "y": 232.3,
          "pinned": false
        },
        "term:read alignment": {
          "x": 570.18,
          "y": 377.5,
          "pinned": false
        },
        "term:mapping quality": {
          "x": 521.25,
          "y": 507.97,
          "pinned": false
        },
        "term:allele depth": {
          "x": 651.13,
          "y": 479.11,
          "pinned": false
        },
        "term:variant caller": {
          "x": 257.49,
          "y": 597,
          "pinned": false
        },
        "term:genotype likelihood": {
          "x": 183.1,
          "y": 464.52,
          "pinned": false
        },
        "term:genotype quality": {
          "x": 342.17,
          "y": 482.42,
          "pinned": false
        },
        "term:call filter": {
          "x": 130.75,
          "y": 597,
          "pinned": false
        },
        "term:allele frequency": {
          "x": 362.32,
          "y": 281.45,
          "pinned": false
        },
        "term:predicted consequence": {
          "x": 460.04,
          "y": 149.07,
          "pinned": false
        },
        "term:phenotype evidence": {
          "x": 207.84,
          "y": 267.74,
          "pinned": false
        },
        "term:classification": {
          "x": 301.84,
          "y": 152.4,
          "pinned": false
        },
        "term:reference sequence": {
          "x": 716.9,
          "y": 352.69,
          "pinned": false
        },
        "term:genotype": {
          "x": 281.36,
          "y": 374.83,
          "pinned": false
        },
        "term:variant annotation": {
          "x": 610.81,
          "y": 68.7,
          "pinned": false
        },
        "term:pangenome": {
          "x": 488.87,
          "y": 288.64,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3529.97,
        "score": 3529.970915554625
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:48:18.653Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "reading-genetic-variation",
      "puzzleRevision": "fnv1a32:68c8e860",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 525,
          "y": 580.29,
          "pinned": false
        },
        "cluster:1": {
          "x": 233.35,
          "y": 398,
          "pinned": false
        },
        "cluster:2": {
          "x": 816.65,
          "y": 398,
          "pinned": false
        },
        "cluster:3": {
          "x": 525,
          "y": 215.71,
          "pinned": false
        }
      },
      "bridges": {
        "term:reference sequence": {
          "x": 283.09,
          "y": 528.94,
          "pinned": false
        },
        "term:genotype": {
          "x": 725.98,
          "y": 251.7,
          "pinned": false
        },
        "term:variant annotation": {
          "x": 553,
          "y": 398,
          "pinned": false
        },
        "term:pangenome": {
          "x": 427.78,
          "y": 398,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "single-nucleotide variant",
          "insertion",
          "deletion",
          "structural variant"
        ],
        "cluster:1": [
          "read alignment",
          "mapping quality",
          "allele depth"
        ],
        "cluster:2": [
          "variant caller",
          "genotype likelihood",
          "genotype quality",
          "call filter"
        ],
        "cluster:3": [
          "allele frequency",
          "predicted consequence",
          "phenotype evidence",
          "classification"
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
        "totalLength": 519.0581143008757
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:48:21.252Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "reading-genetic-variation",
      "puzzleRevision": "fnv1a32:68c8e860",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:single-nucleotide variant": {
          "x": 629.11,
          "y": 22
        },
        "term:insertion": {
          "x": 650.72,
          "y": 353.73
        },
        "term:deletion": {
          "x": 848.91,
          "y": 202.67
        },
        "term:structural variant": {
          "x": 570.56,
          "y": 278.11
        },
        "term:read alignment": {
          "x": 830.89,
          "y": 420.97
        },
        "term:mapping quality": {
          "x": 554.16,
          "y": 462.47
        },
        "term:allele depth": {
          "x": 826.64,
          "y": 598
        },
        "term:variant caller": {
          "x": 428.02,
          "y": 396.88
        },
        "term:genotype likelihood": {
          "x": 157.22,
          "y": 595.75
        },
        "term:genotype quality": {
          "x": 84.64,
          "y": 554.66
        },
        "term:call filter": {
          "x": 338.77,
          "y": 476.18
        },
        "term:allele frequency": {
          "x": 349.91,
          "y": 351.32
        },
        "term:predicted consequence": {
          "x": 259.05,
          "y": 29.07
        },
        "term:phenotype evidence": {
          "x": 205.5,
          "y": 334.4
        },
        "term:classification": {
          "x": 64.1,
          "y": 267.44
        },
        "term:reference sequence": {
          "x": 864.83,
          "y": 331.98
        },
        "term:genotype": {
          "x": 225.46,
          "y": 473.36
        },
        "term:variant annotation": {
          "x": 466.36,
          "y": 229.56
        },
        "term:pangenome": {
          "x": 540.41,
          "y": 363.46
        },
        "cluster:0": {
          "x": 673.68,
          "y": 239.81
        },
        "cluster:1": {
          "x": 729.01,
          "y": 462.47
        },
        "cluster:2": {
          "x": 520.78,
          "y": 575.45
        },
        "cluster:3": {
          "x": 259.05,
          "y": 289.32
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:48:23.615Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:48:16.212Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
