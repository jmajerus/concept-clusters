// Generated from content/puzzles/when-biology-becomes-data.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "when-biology-becomes-data",
  "title": "When biology becomes data",
  "category": "biology",
  "categories": [
    "biology",
    "computer-science"
  ],
  "subcategories": {
    "biology": "bioinformatics",
    "computer-science": "bioinformatics"
  },
  "tags": [
    "bioinformatics",
    "biological data",
    "file formats",
    "metadata"
  ],
  "info": {
    "text": "Computational biology begins before an algorithm runs. A specimen and assay must remain connected to encoded measurements, stable identifiers, coordinate conventions, and metadata—or a technically valid file can lose its biological meaning.",
    "links": [
      {
        "href": "wiki:Bioinformatics"
      }
    ],
    "citations": [
      {
        "title": "Exploring biological sequences",
        "author": "EMBL-EBI Training",
        "url": "https://www.ebi.ac.uk/training/events/exploring-biological-sequences/"
      },
      {
        "title": "Principles of research data management",
        "author": "EMBL-EBI Training",
        "year": "2025",
        "url": "https://www.ebi.ac.uk/training/events/principles-research-data-management/"
      }
    ]
  },
  "clusters": [
    {
      "id": "from-material-to-measurement",
      "name": "From material to measurement",
      "color": "teal",
      "fact": "A specimen supplies biological material, an assay measures it, sequence calls encode molecular letters, and quality scores retain uncertainty in those calls.",
      "terms": [
        "specimen",
        "assay",
        "nucleotide sequence",
        "quality score"
      ],
      "seeds": [
        "specimen",
        "assay"
      ],
      "termInfo": {
        "specimen": {
          "text": "A physical biological sample or portion of an organism used for observation or testing.",
          "links": [
            {
              "href": "wiki:Biological specimen"
            }
          ]
        },
        "assay": {
          "text": "A laboratory procedure that measures the presence, amount, activity, or sequence of a biological target.",
          "links": [
            {
              "href": "wiki:Assay"
            }
          ]
        },
        "nucleotide sequence": {
          "text": "An ordered representation of nucleotide bases in DNA or RNA.",
          "links": [
            {
              "href": "wiki:Nucleic acid sequence"
            }
          ]
        },
        "quality score": {
          "text": "A numerical estimate of confidence in a measurement, such as the probability that a sequenced base was called incorrectly.",
          "links": [
            {
              "href": "wiki:Phred quality score"
            }
          ]
        }
      }
    },
    {
      "id": "encoding-common-sequence-records",
      "name": "Encoding common sequence records",
      "color": "blue",
      "fact": "Bioinformatics formats preserve different information: FASTA stores sequences, FASTQ adds qualities, SAM/BAM stores alignments, and VCF records variants against a reference.",
      "terms": [
        "FASTA",
        "FASTQ",
        "SAM/BAM",
        "VCF"
      ],
      "seeds": [
        "FASTA",
        "FASTQ"
      ],
      "termInfo": {
        "FASTA": {
          "text": "A text format with a description line followed by nucleotide or amino-acid sequence.",
          "links": [
            {
              "href": "wiki:FASTA format"
            }
          ]
        },
        "FASTQ": {
          "text": "A text format that stores each sequencing read together with a corresponding string of base-quality values.",
          "links": [
            {
              "href": "wiki:FASTQ format"
            }
          ]
        },
        "SAM/BAM": {
          "text": "Related text and binary formats for sequence alignments and associated fields.",
          "links": [
            {
              "href": "https://samtools.github.io/hts-specs/SAMv1.pdf"
            }
          ]
        },
        "VCF": {
          "text": "A tabular format for genomic variant records, genotypes, filters, and annotations relative to a reference.",
          "links": [
            {
              "href": "https://samtools.github.io/hts-specs/VCFv4.5.pdf"
            }
          ]
        }
      }
    },
    {
      "id": "preserving-identity-and-context",
      "name": "Preserving identity and context",
      "color": "amber",
      "fact": "Stable accessions, descriptive metadata, controlled vocabularies, and provenance make biological records findable, connectable, and interpretable beyond the laboratory that created them.",
      "terms": [
        "accession",
        "metadata",
        "controlled vocabulary",
        "provenance"
      ],
      "seeds": [
        "accession",
        "metadata"
      ],
      "termInfo": {
        "accession": {
          "text": "A stable identifier assigned to a record deposited in a biological data resource.",
          "links": [
            {
              "href": "wiki:Accession number (bioinformatics)"
            }
          ]
        },
        "metadata": {
          "text": "Structured information describing a sample, experiment, file, or dataset and the context in which it was produced.",
          "links": [
            {
              "href": "wiki:Metadata"
            }
          ]
        },
        "controlled vocabulary": {
          "text": "An agreed set of terms used consistently so records can be searched and combined across sources.",
          "links": [
            {
              "href": "wiki:Controlled vocabulary"
            }
          ]
        },
        "provenance": {
          "text": "A trace of data origins, transformations, software, and decisions leading to a result.",
          "links": [
            {
              "href": "wiki:Data lineage"
            }
          ]
        }
      }
    }
  ],
  "bridges": [
    {
      "id": "sample-identifier",
      "term": "sample identifier",
      "clusters": [
        0,
        2
      ],
      "fact": "A sample identifier connects encoded measurements and metadata back to the same biological source, provided its scope and assignment remain unambiguous.",
      "info": {
        "text": "An identifier used to connect data records with the biological sample from which they were derived.",
        "links": [
          {
            "href": "wiki:Sample (material)"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "specimen",
        "metadata"
      ]
    },
    {
      "id": "coordinate-system",
      "term": "coordinate system",
      "clusters": [
        0,
        1
      ],
      "fact": "A coordinate system connects a biological position to its file representation; reference version, indexing convention, and interval boundaries must agree before positions can be safely compared.",
      "info": {
        "text": "The reference and indexing conventions used to identify positions or intervals in a biological sequence.",
        "links": [
          {
            "href": "https://genome-blog.gi.ucsc.edu/blog/2016/12/12/the-ucsc-genome-browser-coordinate-counting-systems/"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "nucleotide sequence",
        "VCF"
      ]
    },
    {
      "id": "schema",
      "term": "schema",
      "clusters": [
        1,
        2
      ],
      "fact": "A schema makes the fields and relationships in a record explicit, allowing software to validate structure while metadata supplies the domain meaning of those fields.",
      "info": {
        "text": "A formal description of the fields, types, constraints, and relationships expected in structured data.",
        "links": [
          {
            "href": "wiki:Database schema"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "SAM/BAM",
        "controlled vocabulary"
      ]
    }
  ],
  "lenses": [
    {
      "id": "measurement-versus-description",
      "prompt": "Which concepts distinguish a physical source and measurement process from the data used to describe them?",
      "explanation": "A specimen is acted on by an assay, which produces measurements such as sequence calls and quality scores. Metadata and provenance describe the biological and procedural setting needed to interpret those measurements.",
      "targets": [
        "specimen",
        "assay",
        "nucleotide sequence",
        "quality score",
        "metadata",
        "provenance"
      ],
      "reasons": {
        "specimen": "It is the physical biological source from which material is taken.",
        "assay": "It is the procedure that produces observations or measurements.",
        "nucleotide sequence": "It is an encoded measurement or inferred molecular sequence.",
        "quality score": "It records estimated confidence in a measurement or call.",
        "metadata": "It describes the sample, experiment, and data rather than being the primary measurement.",
        "provenance": "It records where data came from and how they were transformed."
      }
    },
    {
      "id": "each-format-adds-one-thing",
      "prompt": "Which concepts form a sequence of formats that each preserve more than the one before it?",
      "explanation": "Each format keeps what the previous one already recorded and adds exactly one more thing worth preserving: FASTQ keeps FASTA's sequence and adds a per-base quality value, SAM/BAM keeps that and adds where each read aligns, and VCF sets the read-level detail aside to instead record a difference from a reference.",
      "targets": [
        "FASTA",
        "FASTQ",
        "SAM/BAM",
        "VCF"
      ],
      "reasons": {
        "FASTA": "It is the baseline: a named sequence with no quality, alignment, or reference-relative information yet attached.",
        "FASTQ": "It adds a per-base quality value on top of everything FASTA already records.",
        "SAM/BAM": "It adds alignment position and mapping information on top of a read's sequence and quality.",
        "VCF": "It represents a difference from a reference coordinate, a distinct kind of record that presumes alignment already happened."
      }
    },
    {
      "id": "three-ways-to-stay-joinable",
      "prompt": "Which concepts keep records connected across files and repositories through exact identity, which do it through consistent vocabulary, and which do it by recording context or history instead?",
      "explanation": "Accession and sample identifier both link by exact reference, but to different things -- a deposited record versus the biological sample behind it. Controlled vocabulary instead keeps equivalent concepts findable despite different local wording. Metadata and provenance take a third route, supplying the surrounding context and processing history a bare identifier or term can't carry.",
      "targets": [
        "accession",
        "sample identifier",
        "controlled vocabulary",
        "metadata",
        "provenance"
      ],
      "reasons": {
        "accession": "It links by exact reference to a deposited database record.",
        "sample identifier": "It links by exact reference to the biological sample a measurement came from, a different anchor than accession.",
        "controlled vocabulary": "It keeps equivalent concepts findable across sources through shared terms rather than a shared identifier.",
        "metadata": "It supplies the searchable biological and experimental context an identifier or term alone doesn't carry.",
        "provenance": "It supplies processing history -- a record's origins and transformations -- rather than identity or vocabulary."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "aligning-biological-sequences",
        "reason": "See how algorithms compare encoded nucleotide or protein sequences."
      },
      {
        "id": "reproducible-bioinformatics-workflows",
        "reason": "Track data, parameters, software, and provenance through a complete analysis."
      },
      {
        "id": "from-reads-to-a-genome",
        "reason": "Apply formats, coordinates, and metadata to sequencing and assembly."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "What survives the trip from specimen to file?",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "A specimen is physical material. An assay measures some property of it. In a sequencing assay, a sequence record represents calls about molecular letters, and a quality score records uncertainty in a call. A sample identifier ties the record back to the material, even when several files come from the same specimen.\n\nA file format determines what travels with those letters. FASTA can carry a sequence and a header. FASTQ also carries a quality value for each called position. Converting FASTQ to FASTA can preserve every letter while losing the ability to distinguish a confident call from an uncertain one. SAM and its binary counterpart BAM describe sequence alignments. VCF records variants relative to a reference.\n\nAn accession identifies a deposited record. Metadata describes its context, and a controlled vocabulary helps different contributors describe comparable things consistently. A schema defines the fields and their meanings. Even a position needs a coordinate system and reference version to be interpretable. Provenance connects all these representations back to the measurement and the transformations that produced them."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Codex (GPT-6.2 Astra)",
        "reasoning": "medium"
      }
    ]
  }
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "when-biology-becomes-data",
      "puzzleRevision": "fnv1a32:e89c5668",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:specimen": {
          "x": 555.15,
          "y": 337.07,
          "pinned": false
        },
        "term:assay": {
          "x": 601.87,
          "y": 412.75,
          "pinned": false
        },
        "term:nucleotide sequence": {
          "x": 425.22,
          "y": 308.4,
          "pinned": false
        },
        "term:quality score": {
          "x": 500.03,
          "y": 437,
          "pinned": false
        },
        "term:FASTA": {
          "x": 150.52,
          "y": 266.33,
          "pinned": false
        },
        "term:FASTQ": {
          "x": 71.36,
          "y": 258.96,
          "pinned": false
        },
        "term:SAM/BAM": {
          "x": 117.99,
          "y": 186.94,
          "pinned": false
        },
        "term:VCF": {
          "x": 194.66,
          "y": 207.94,
          "pinned": false
        },
        "term:accession": {
          "x": 468.44,
          "y": 23,
          "pinned": false
        },
        "term:metadata": {
          "x": 460.42,
          "y": 124.21,
          "pinned": false
        },
        "term:controlled vocabulary": {
          "x": 333.11,
          "y": 67.57,
          "pinned": false
        },
        "term:provenance": {
          "x": 561.47,
          "y": 77.53,
          "pinned": false
        },
        "term:sample identifier": {
          "x": 553.41,
          "y": 210.33,
          "pinned": false
        },
        "term:coordinate system": {
          "x": 264.45,
          "y": 294.26,
          "pinned": false
        },
        "term:schema": {
          "x": 212.28,
          "y": 123.26,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1969.14,
        "score": 1969.1387109021643
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:48:51.983Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "when-biology-becomes-data",
      "puzzleRevision": "fnv1a32:e89c5668",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 251.62,
          "y": 257.28,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 439.43,
          "pinned": false
        },
        "cluster:2": {
          "x": 708.38,
          "y": 257.28,
          "pinned": false
        }
      },
      "bridges": {
        "term:sample identifier": {
          "x": 480,
          "y": 257.28,
          "pinned": false
        },
        "term:coordinate system": {
          "x": 292.27,
          "y": 421.9,
          "pinned": false
        },
        "term:schema": {
          "x": 633.99,
          "y": 444.44,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "specimen",
          "assay",
          "nucleotide sequence",
          "quality score"
        ],
        "cluster:1": [
          "FASTA",
          "FASTQ",
          "SAM/BAM",
          "VCF"
        ],
        "cluster:2": [
          "accession",
          "metadata",
          "controlled vocabulary",
          "provenance"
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
        "totalLength": 403.2434207660466
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:48:54.049Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "when-biology-becomes-data",
      "puzzleRevision": "fnv1a32:e89c5668",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:specimen": {
          "x": 423.1,
          "y": 529.68
        },
        "term:assay": {
          "x": 193.59,
          "y": 553.36
        },
        "term:nucleotide sequence": {
          "x": 244.31,
          "y": 236.27
        },
        "term:quality score": {
          "x": 109.19,
          "y": 430.39
        },
        "term:FASTA": {
          "x": 314.06,
          "y": 22
        },
        "term:FASTQ": {
          "x": 635.58,
          "y": 22
        },
        "term:SAM/BAM": {
          "x": 527.17,
          "y": 238.76
        },
        "term:VCF": {
          "x": 348.83,
          "y": 174.66
        },
        "term:accession": {
          "x": 861.47,
          "y": 426.6
        },
        "term:metadata": {
          "x": 534.75,
          "y": 533.68
        },
        "term:controlled vocabulary": {
          "x": 666.73,
          "y": 227.77
        },
        "term:provenance": {
          "x": 790.42,
          "y": 589.66
        },
        "term:sample identifier": {
          "x": 483.21,
          "y": 413.57
        },
        "term:coordinate system": {
          "x": 405.04,
          "y": 274.95
        },
        "term:schema": {
          "x": 567.16,
          "y": 321.72
        },
        "cluster:0": {
          "x": 290.29,
          "y": 431.06
        },
        "cluster:1": {
          "x": 474.79,
          "y": 72.41
        },
        "cluster:2": {
          "x": 684.26,
          "y": 442.94
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:48:56.034Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:48:49.782Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
