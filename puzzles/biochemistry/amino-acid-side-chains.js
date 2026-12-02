// Generated from content/puzzles/amino-acid-side-chains.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "amino-acid-side-chains",
  "title": "Amino Acid Side Chains and Protein Behavior",
  "category": "biochemistry",
  "info": {
    "text": "Explore how selected amino acid side chains differ in polarity and charge and how those differences affect protein behavior near physiological pH.",
    "citations": [
      {
        "title": "Biology for AP Courses: Proteins",
        "publisher": "OpenStax",
        "url": "https://openstax.org/books/biology-ap-courses/pages/3-4-proteins"
      },
      {
        "title": "Organic Chemistry: Structures of Amino Acids",
        "publisher": "OpenStax",
        "url": "https://openstax.org/books/organic-chemistry/pages/26-1-structures-of-amino-acids"
      },
      {
        "title": "The Molecular Composition of Cells",
        "author": "Geoffrey M. Cooper",
        "publisher": "The Cell: A Molecular Approach",
        "url": "https://www.ncbi.nlm.nih.gov/books/NBK9879/"
      },
      {
        "title": "Proteoform: a single term describing protein complexity",
        "author": "Lloyd M. Smith, Neil L. Kelleher, and the Consortium for Top Down Proteomics",
        "publisher": "Nature Methods",
        "year": "2013",
        "pages": "186–187",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4114032/"
      }
    ]
  },
  "clusters": [
    {
      "id": "nonpolar",
      "name": "Nonpolar side chains",
      "color": "teal",
      "fact": "These examples have predominantly nonpolar side chains, which often pack away from water in soluble proteins.",
      "terms": [
        "alanine",
        "valine",
        "leucine",
        "phenylalanine",
        "methionine"
      ],
      "seeds": [
        "alanine",
        "valine"
      ],
      "termInfo": {
        "alanine": "Its small methyl side chain is nonpolar.",
        "valine": "Its branched hydrocarbon side chain is nonpolar.",
        "leucine": "Its branched hydrocarbon side chain is larger than alanine's and predominantly nonpolar.",
        "phenylalanine": "Its side chain contains a largely nonpolar aromatic ring.",
        "methionine": "Its sulfur-containing thioether side chain is predominantly nonpolar."
      },
      "info": {
        "text": "Selected side chains with predominantly nonpolar character.",
        "links": [
          "https://openstax.org/books/biology-ap-courses/pages/3-4-proteins"
        ]
      }
    },
    {
      "id": "polar",
      "name": "Polar, uncharged side chains",
      "color": "blue",
      "fact": "These side chains are polar and generally uncharged around physiological pH; several can participate in hydrogen bonding.",
      "terms": [
        "serine",
        "threonine",
        "asparagine",
        "glutamine",
        "cysteine"
      ],
      "seeds": [
        "serine",
        "threonine"
      ],
      "termInfo": {
        "serine": "Its hydroxyl-bearing side chain is polar and can participate in hydrogen bonds.",
        "threonine": "Its side chain has a hydroxyl group and can participate in hydrogen bonds.",
        "asparagine": "Its uncharged amide side chain can participate in hydrogen bonds.",
        "glutamine": "Its uncharged amide side chain has one more carbon than asparagine's.",
        "cysteine": "Its thiol side chain is generally uncharged near pH 7; pairs of cysteines can form disulfide bonds."
      },
      "info": {
        "text": "Selected polar side chains without a typical net side-chain charge near pH 7.",
        "links": [
          "https://openstax.org/books/biology-ap-courses/pages/3-4-proteins"
        ]
      }
    },
    {
      "id": "acidic",
      "name": "Acidic side chains",
      "color": "amber",
      "fact": "Aspartate and glutamate usually carry negatively charged side-chain carboxylate groups near physiological pH.",
      "terms": [
        "aspartate",
        "glutamate"
      ],
      "seeds": [
        "aspartate"
      ],
      "termInfo": {
        "aspartate": "Its side-chain carboxyl group is usually deprotonated and negatively charged near pH 7.",
        "glutamate": "Its side-chain carboxyl group is usually negative near pH 7; its side chain is longer than aspartate's."
      },
      "info": {
        "text": "Two acidic side chains are normally deprotonated near pH 7.",
        "links": [
          "https://openstax.org/books/organic-chemistry/pages/26-1-structures-of-amino-acids"
        ]
      }
    },
    {
      "id": "basic",
      "name": "Basic side chains",
      "color": "magenta",
      "fact": "Lysine and arginine side chains are normally positively charged near physiological pH.",
      "terms": [
        "lysine",
        "arginine"
      ],
      "seeds": [
        "lysine"
      ],
      "termInfo": {
        "lysine": "Its side-chain amino group is usually positively charged near pH 7.",
        "arginine": "Its guanidinium side-chain group is usually positively charged near pH 7."
      },
      "info": {
        "text": "Two basic side chains are normally protonated near pH 7.",
        "links": [
          "https://openstax.org/books/organic-chemistry/pages/26-1-structures-of-amino-acids"
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "salt-bridge",
      "term": "salt bridge",
      "clusters": [
        2,
        3
      ],
      "fact": "A negatively charged acidic side chain can attract a positively charged basic side chain to form a salt bridge.",
      "info": {
        "text": "An ionic attraction between oppositely charged groups.",
        "links": [
          "https://www.ncbi.nlm.nih.gov/books/NBK9879/"
        ]
      },
      "relationKind": "dynamic"
    },
    {
      "id": "hydrogen-bonding",
      "term": "hydrogen bonding",
      "clusters": [
        1,
        3
      ],
      "fact": "Polar uncharged and basic side chains can form hydrogen bonds with suitable partners.",
      "info": {
        "text": "The detailed donor and acceptor roles depend on the side-chain chemistry.",
        "links": [
          "https://www.ncbi.nlm.nih.gov/books/NBK9879/"
        ]
      },
      "relationKind": "cross-cutting"
    },
    {
      "id": "aqueous-environment",
      "term": "aqueous environment",
      "clusters": [
        0,
        1
      ],
      "fact": "In many soluble proteins, nonpolar groups tend to pack away from water while polar groups can interact with it; individual placement depends on context.",
      "info": {
        "text": "Water helps shape the energetic consequences of exposing different side chains.",
        "links": [
          "https://www.ncbi.nlm.nih.gov/books/NBK9879/"
        ]
      },
      "relationKind": "contrast"
    }
  ],
  "lenses": [
    {
      "id": "charged",
      "prompt": "Which listed side chains contain a carboxylate group or an amide group?",
      "explanation": "Aspartate and glutamate have carboxylate side chains near pH 7; asparagine and glutamine have related amide side chains that are uncharged.",
      "targets": [
        "aspartate",
        "glutamate",
        "asparagine",
        "glutamine"
      ],
      "reasons": {
        "aspartate": "Its side chain has a carboxylate group near pH 7.",
        "glutamate": "Its side chain has a carboxylate group near pH 7.",
        "asparagine": "Its side chain contains an amide.",
        "glutamine": "Its side chain contains an amide."
      }
    },
    {
      "id": "hydroxyl",
      "prompt": "Which listed amino acids have hydroxyl groups in their side chains?",
      "explanation": "Serine and threonine both contain side-chain hydroxyl groups. Cysteine has a sulfur-containing thiol instead.",
      "targets": [
        "serine",
        "threonine"
      ],
      "reasons": {
        "serine": "Its side chain contains a hydroxyl group.",
        "threonine": "Its side chain contains a hydroxyl group."
      }
    },
    {
      "id": "sulfur",
      "prompt": "Which listed amino acids have sulfur in their side chains?",
      "explanation": "Cysteine has a thiol and methionine has a thioether. Their shared element does not make their chemical behavior identical.",
      "targets": [
        "cysteine",
        "methionine"
      ],
      "reasons": {
        "cysteine": "Its thiol contains sulfur.",
        "methionine": "Its thioether contains sulfur."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "protein-structure-and-folding",
        "reason": "Review how side-chain interactions contribute to protein structure and folding."
      },
      {
        "id": "enzymes-catalysis-and-control",
        "reason": "Explore how a protein's active site and regulation contribute to catalysis."
      },
      {
        "id": "proteomics-from-peptides-to-proteoforms",
        "reason": "See how proteomics identifies proteins and distinguishes molecular forms with different sequences or modifications."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Why side chains matter",
    "estimatedMinutes": 4,
    "content": {
      "mediaType": "text/markdown",
      "text": "Amino acids in a protein share a peptide backbone but differ in their side chains. Side-chain shape, polarity and charge influence how a polypeptide interacts with water, other parts of itself and binding partners. The categories here describe selected examples around physiological pH, roughly 7; local surroundings can alter a group's behavior.\n\nNonpolar side chains such as alanine, valine, leucine, phenylalanine and methionine generally interact less favorably with water than polar groups do. In many soluble proteins they tend to be buried, although membrane environments and local structure can change that pattern. Serine and threonine have polar hydroxyl groups; asparagine and glutamine have polar amides. Cysteine has a sulfur-containing thiol and can form a covalent disulfide bond with another cysteine.\n\nAspartate and glutamate usually have negatively charged side-chain carboxylates near pH 7. Lysine and arginine usually have positively charged side chains. Oppositely charged groups can attract in a salt bridge; polar and charged groups can also participate in hydrogen bonds with suitable partners. These are tendencies, not guarantees: geometry, water and the protein's surroundings matter.\n\nHistidine is not included in this selection. Its side chain can gain or lose a proton near physiological pH, depending on its environment, which helps explain its role in many enzyme active sites. A substitution that changes a side chain's size, polarity or charge can alter folding, binding or catalysis, though the effect depends on its position and context. In proteomics, a sequence change or chemical modification can contribute to a distinct proteoform; methods that identify proteins investigate these molecular differences."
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
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "amino-acid-side-chains",
      "puzzleRevision": "fnv1a32:d3ff361b",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:alanine": {
          "x": 243.35,
          "y": 320.49,
          "pinned": false
        },
        "term:valine": {
          "x": 232.57,
          "y": 232.2,
          "pinned": false
        },
        "term:leucine": {
          "x": 279.41,
          "y": 405.23,
          "pinned": false
        },
        "term:phenylalanine": {
          "x": 138.32,
          "y": 284.61,
          "pinned": false
        },
        "term:methionine": {
          "x": 178.1,
          "y": 398.29,
          "pinned": false
        },
        "term:serine": {
          "x": 476.15,
          "y": 214.51,
          "pinned": false
        },
        "term:threonine": {
          "x": 569.97,
          "y": 230.94,
          "pinned": false
        },
        "term:asparagine": {
          "x": 420.54,
          "y": 133.33,
          "pinned": false
        },
        "term:glutamine": {
          "x": 528.38,
          "y": 134.86,
          "pinned": false
        },
        "term:cysteine": {
          "x": 478.72,
          "y": 46.29,
          "pinned": false
        },
        "term:aspartate": {
          "x": 743.66,
          "y": 385.7,
          "pinned": false
        },
        "term:glutamate": {
          "x": 798.88,
          "y": 296.75,
          "pinned": false
        },
        "term:lysine": {
          "x": 543.64,
          "y": 440.46,
          "pinned": false
        },
        "term:arginine": {
          "x": 486.91,
          "y": 513.02,
          "pinned": false
        },
        "term:salt bridge": {
          "x": 645.12,
          "y": 436.79,
          "pinned": false
        },
        "term:hydrogen bonding": {
          "x": 495.5,
          "y": 333.5,
          "pinned": false
        },
        "term:aqueous environment": {
          "x": 356.82,
          "y": 257.26,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1938.74,
        "score": 1938.7435295724667
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-01T05:43:11.612Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "amino-acid-side-chains",
      "puzzleRevision": "fnv1a32:d3ff361b",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 755.46,
          "y": 278.92,
          "pinned": true
        },
        "cluster:1": {
          "x": 480,
          "y": 449.85,
          "pinned": false
        },
        "cluster:2": {
          "x": 221.58,
          "y": 318,
          "pinned": false
        },
        "cluster:3": {
          "x": 480,
          "y": 186.15,
          "pinned": false
        }
      },
      "bridges": {
        "term:salt bridge": {
          "x": 350.79,
          "y": 252.07,
          "pinned": false
        },
        "term:hydrogen bonding": {
          "x": 480,
          "y": 290,
          "pinned": false
        },
        "term:aqueous environment": {
          "x": 709.81,
          "y": 452.46,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "alanine",
          "valine",
          "leucine",
          "phenylalanine",
          "methionine"
        ],
        "cluster:1": [
          "serine",
          "threonine",
          "asparagine",
          "glutamine",
          "cysteine"
        ],
        "cluster:2": [
          "aspartate",
          "glutamate"
        ],
        "cluster:3": [
          "lysine",
          "arginine"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "valine",
          "alanine",
          "phenylalanine",
          "methionine",
          "leucine"
        ],
        "cluster:1": [
          "serine",
          "glutamine",
          "asparagine",
          "threonine",
          "cysteine"
        ],
        "cluster:2": [
          "aspartate",
          "glutamate"
        ],
        "cluster:3": [
          "arginine",
          "lysine"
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
        "totalLength": 390.1391736242783
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-01T05:43:36.561Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "amino-acid-side-chains",
      "puzzleRevision": "fnv1a32:d3ff361b",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:alanine": {
          "x": 735.31,
          "y": 167.49
        },
        "term:valine": {
          "x": 808.74,
          "y": 224.44
        },
        "term:leucine": {
          "x": 876.88,
          "y": 287.65
        },
        "term:phenylalanine": {
          "x": 824.58,
          "y": 390.06
        },
        "term:methionine": {
          "x": 718.33,
          "y": 454.86
        },
        "term:serine": {
          "x": 512.57,
          "y": 579.04
        },
        "term:threonine": {
          "x": 415.74,
          "y": 598
        },
        "term:asparagine": {
          "x": 293.45,
          "y": 598
        },
        "term:glutamine": {
          "x": 190.78,
          "y": 554.09
        },
        "term:cysteine": {
          "x": 179.7,
          "y": 452.73
        },
        "term:aspartate": {
          "x": 141.18,
          "y": 358.97
        },
        "term:glutamate": {
          "x": 117.96,
          "y": 248.11
        },
        "term:lysine": {
          "x": 404.35,
          "y": 22
        },
        "term:arginine": {
          "x": 569.16,
          "y": 22
        },
        "term:salt bridge": {
          "x": 331.94,
          "y": 184.55
        },
        "term:hydrogen bonding": {
          "x": 453.51,
          "y": 273.81
        },
        "term:aqueous environment": {
          "x": 557.75,
          "y": 378.25
        },
        "cluster:0": {
          "x": 697.74,
          "y": 299.29
        },
        "cluster:1": {
          "x": 361.94,
          "y": 441.03
        },
        "cluster:2": {
          "x": 251.68,
          "y": 277.9
        },
        "cluster:3": {
          "x": 481.94,
          "y": 119.18
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-01T05:43:04.554Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-12-01T04:06:22.432Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
