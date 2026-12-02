// Generated from content/puzzles/protein-structure-and-folding.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "protein-structure-and-folding",
  "title": "Protein Structure and Folding",
  "category": "biochemistry",
  "level": "introductory",
  "info": {
    "text": "Explore how amino acid sequences, folding patterns and subunit interactions shape proteins and their functions.",
    "citations": [
      {
        "title": "Organic Chemistry: Protein Structure",
        "publisher": "OpenStax",
        "url": "https://openstax.org/books/organic-chemistry/pages/26-9-protein-structure"
      },
      {
        "title": "Biology 2e: Proteins",
        "publisher": "OpenStax",
        "url": "https://openstax.org/books/biology-2e/pages/3-4-proteins"
      }
    ]
  },
  "clusters": [
    {
      "id": "sequence",
      "name": "Building the chain",
      "color": "teal",
      "fact": "Amino acids join through peptide bonds; their order in a polypeptide is its primary structure.",
      "terms": [
        "amino acid",
        "peptide bond",
        "polypeptide",
        "primary structure"
      ],
      "seeds": [
        "amino acid",
        "peptide bond"
      ],
      "termInfo": {
        "amino acid": "A building block of proteins, with an amino group, a carboxyl group and a variable side chain.",
        "peptide bond": "A covalent linkage joining the carboxyl group of one amino acid to the amino group of another.",
        "polypeptide": "A chain of amino acid residues joined by peptide bonds.",
        "primary structure": "The order of amino acid residues in a polypeptide."
      },
      "info": {
        "text": "The chemical building blocks and their sequence.",
        "links": [
          {
            "href": "https://openstax.org/books/organic-chemistry/pages/26-9-protein-structure"
          }
        ]
      }
    },
    {
      "id": "local",
      "name": "Local folding patterns",
      "color": "blue",
      "fact": "Alpha helices and beta sheets are local backbone arrangements stabilized by hydrogen bonds.",
      "terms": [
        "alpha helix",
        "beta sheet",
        "secondary structure"
      ],
      "seeds": [
        "alpha helix",
        "beta sheet"
      ],
      "termInfo": {
        "alpha helix": "A coiled local arrangement of the polypeptide backbone, stabilized by backbone hydrogen bonds.",
        "beta sheet": "An arrangement of extended backbone segments associated by hydrogen bonds.",
        "secondary structure": "Local, often repeating backbone arrangements such as alpha helices and beta sheets."
      },
      "info": {
        "text": "Recurring patterns within a polypeptide chain.",
        "links": [
          {
            "href": "https://openstax.org/books/organic-chemistry/pages/26-9-protein-structure"
          }
        ]
      }
    },
    {
      "id": "folding",
      "name": "Shaping and assembly",
      "color": "amber",
      "fact": "Tertiary structure describes a chain’s overall shape; quaternary structure describes how multiple subunits associate. Denaturation disrupts native structure.",
      "terms": [
        "tertiary structure",
        "quaternary structure",
        "protein subunit",
        "denaturation"
      ],
      "seeds": [
        "tertiary structure",
        "quaternary structure"
      ],
      "termInfo": {
        "tertiary structure": "The overall three-dimensional arrangement of a single polypeptide chain.",
        "quaternary structure": "The arrangement of multiple polypeptide subunits in a protein.",
        "protein subunit": "An individual polypeptide chain that associates with others in a multichain protein.",
        "denaturation": "Disruption of a protein's native structure, often accompanied by loss of function; the peptide backbone generally remains intact."
      },
      "info": {
        "text": "Whole-chain shape, multi-chain assembly and loss of structure.",
        "links": [
          {
            "href": "https://openstax.org/books/organic-chemistry/pages/26-9-protein-structure"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "side-chain",
      "term": "side chain",
      "clusters": [
        0,
        2
      ],
      "fact": "Amino acids have different side chains, whose interactions help shape a protein’s tertiary structure.",
      "info": {
        "text": "Side chains are the variable groups attached to amino acid backbones.",
        "links": [
          {
            "href": "https://openstax.org/books/organic-chemistry/pages/26-9-protein-structure"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "amino acid",
        "tertiary structure"
      ]
    },
    {
      "id": "hydrogen-bonds",
      "term": "hydrogen bonds",
      "clusters": [
        1,
        2
      ],
      "fact": "Hydrogen bonds stabilize backbone patterns such as alpha helices and can also form between side chains in a folded protein.",
      "info": {
        "text": "The same type of interaction can stabilize structure at different scales.",
        "links": [
          {
            "href": "https://openstax.org/books/organic-chemistry/pages/26-9-protein-structure"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "secondary structure",
        "tertiary structure"
      ]
    }
  ],
  "lenses": [
    {
      "id": "scales",
      "prompt": "Which terms name the overall structure of one polypeptide chain or the arrangement of multiple chains?",
      "explanation": "Tertiary structure describes one chain's overall shape; quaternary structure describes the association of several chains. Secondary structure describes local backbone patterns.",
      "targets": [
        "tertiary structure",
        "quaternary structure"
      ],
      "reasons": {
        "tertiary structure": "The overall three-dimensional arrangement of one chain.",
        "quaternary structure": "The arrangement of multiple polypeptide subunits."
      }
    },
    {
      "id": "backbone",
      "prompt": "Which terms name recurring local arrangements of the protein backbone?",
      "explanation": "An alpha helix and a beta sheet are local secondary-structure patterns. A peptide bond joins residues but is not itself a folding pattern.",
      "targets": [
        "alpha helix",
        "beta sheet"
      ],
      "reasons": {
        "alpha helix": "A coiled backbone pattern.",
        "beta sheet": "An arrangement of extended backbone segments."
      }
    },
    {
      "id": "interaction",
      "prompt": "Which terms name chemical groups or interactions that can help stabilize a protein's folded shape?",
      "explanation": "Side chains can interact within a folded protein, and hydrogen bonds can stabilize both local and overall structure. A protein subunit is an entire chain, not a chemical group or interaction.",
      "targets": [
        "side chain",
        "hydrogen bonds"
      ],
      "reasons": {
        "side chain": "Interactions among amino acid side chains can influence folding.",
        "hydrogen bonds": "They can stabilize local backbone patterns and interactions within a fold."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "enzymes-catalysis-and-control",
        "reason": "Continue from protein shape to how enzymes catalyze reactions and respond to regulation."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "From sequence to shape",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "Proteins perform many jobs in cells, from catalyzing reactions to carrying molecules. Most are made of one or more polypeptides: chains of amino acid residues joined by covalent peptide bonds. The sequence of residues is the primary structure. Each amino acid has a side chain whose chemical properties help determine how the chain behaves.\r\n\r\nParts of the backbone can adopt recurring local arrangements called secondary structure. An alpha helix coils, while a beta sheet brings extended segments together. Hydrogen bonds between backbone groups help stabilize both patterns.\r\n\r\nTertiary structure is the overall three-dimensional arrangement of a single polypeptide. Side-chain interactions, including hydrogen bonds and attractions between charged groups, help stabilize it; interactions involving nonpolar groups and, in some proteins, covalent disulfide bonds also contribute. Proteins with more than one polypeptide have quaternary structure: the arrangement of their subunits relative to one another. Not every protein has multiple subunits.\r\n\r\nA protein's shape often matters for its function. Heat or changes in pH can cause denaturation, disrupting native structure and often activity without generally breaking peptide bonds. This helps explain why conditions can affect an enzyme: its active site's shape and chemical environment depend on the protein's structure."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Codex (GPT-6.1 Terra)",
        "reasoning": "high"
      }
    ]
  }
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "star": {
      "schemaVersion": 1,
      "puzzleId": "protein-structure-and-folding",
      "puzzleRevision": "fnv1a32:5f06d967",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:amino acid": {
          "x": 423.25,
          "y": 413.69
        },
        "term:peptide bond": {
          "x": 270.06,
          "y": 560.67
        },
        "term:polypeptide": {
          "x": 164.38,
          "y": 494.91
        },
        "term:primary structure": {
          "x": 131,
          "y": 358.68
        },
        "term:alpha helix": {
          "x": 339.6,
          "y": 22
        },
        "term:beta sheet": {
          "x": 535.08,
          "y": 22
        },
        "term:secondary structure": {
          "x": 620.84,
          "y": 136.18
        },
        "term:tertiary structure": {
          "x": 531.93,
          "y": 325.23
        },
        "term:quaternary structure": {
          "x": 818.25,
          "y": 356.65
        },
        "term:protein subunit": {
          "x": 802.19,
          "y": 518.1
        },
        "term:denaturation": {
          "x": 685.4,
          "y": 589.9
        },
        "term:side chain": {
          "x": 518.99,
          "y": 477.24
        },
        "term:hydrogen bonds": {
          "x": 678.21,
          "y": 281.08
        },
        "cluster:0": {
          "x": 283.25,
          "y": 414.76
        },
        "cluster:1": {
          "x": 439.78,
          "y": 141.01
        },
        "cluster:2": {
          "x": 660.44,
          "y": 439.19
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-01T03:57:11.448Z"
    },
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "protein-structure-and-folding",
      "puzzleRevision": "fnv1a32:5f06d967",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:amino acid": {
          "x": 295.05,
          "y": 284.6,
          "pinned": false
        },
        "term:peptide bond": {
          "x": 332.77,
          "y": 395.66,
          "pinned": false
        },
        "term:polypeptide": {
          "x": 215.83,
          "y": 366.8,
          "pinned": false
        },
        "term:primary structure": {
          "x": 170.26,
          "y": 238.45,
          "pinned": false
        },
        "term:alpha helix": {
          "x": 651.88,
          "y": 587.92,
          "pinned": false
        },
        "term:beta sheet": {
          "x": 708.29,
          "y": 488.68,
          "pinned": false
        },
        "term:secondary structure": {
          "x": 570.03,
          "y": 471.27,
          "pinned": false
        },
        "term:tertiary structure": {
          "x": 414.85,
          "y": 219.81,
          "pinned": false
        },
        "term:quaternary structure": {
          "x": 579.55,
          "y": 251.35,
          "pinned": false
        },
        "term:protein subunit": {
          "x": 516.02,
          "y": 106.42,
          "pinned": false
        },
        "term:denaturation": {
          "x": 385.56,
          "y": 80.36,
          "pinned": false
        },
        "term:side chain": {
          "x": 286.62,
          "y": 173.91,
          "pinned": false
        },
        "term:hydrogen bonds": {
          "x": 467.78,
          "y": 358.88,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2030.39,
        "score": 2030.3914000038815
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": false,
      "source": "author",
      "savedAt": "2026-12-01T03:57:18.745Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "protein-structure-and-folding",
      "puzzleRevision": "fnv1a32:5f06d967",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 695.93,
          "y": 256.55,
          "pinned": false
        },
        "cluster:1": {
          "x": 264.07,
          "y": 256.55,
          "pinned": false
        },
        "cluster:2": {
          "x": 480,
          "y": 440.89,
          "pinned": false
        }
      },
      "bridges": {
        "term:side chain": {
          "x": 661.51,
          "y": 422.26,
          "pinned": false
        },
        "term:hydrogen bonds": {
          "x": 427.19,
          "y": 293.57,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "amino acid",
          "peptide bond",
          "polypeptide",
          "primary structure"
        ],
        "cluster:1": [
          "alpha helix",
          "beta sheet",
          "secondary structure"
        ],
        "cluster:2": [
          "tertiary structure",
          "quaternary structure",
          "protein subunit",
          "denaturation"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "polypeptide",
          "primary structure",
          "peptide bond",
          "amino acid"
        ],
        "cluster:1": [
          "beta sheet",
          "secondary structure",
          "alpha helix"
        ],
        "cluster:2": [
          "protein subunit",
          "tertiary structure",
          "quaternary structure",
          "denaturation"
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
        "edgeNodeIntersections": 0,
        "totalLength": 430.2333071421547
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": false,
      "source": "author",
      "savedAt": "2026-12-01T03:57:24.175Z"
    }
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
