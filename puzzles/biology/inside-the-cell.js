// Generated from content/puzzles/inside-the-cell.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "inside-the-cell",
  "title": "Inside the cell",
  "category": "biology",
  "subcategories": {
    "biology": "foundations"
  },
  "tags": [
    "biology",
    "cells",
    "organelles",
    "membranes"
  ],
  "info": {
    "text": "A eukaryotic cell is not a bag of interchangeable parts: membranes regulate exchange, genetic information is selectively used, and organelles divide production, transport, energy conversion, and recycling into coordinated compartments.",
    "citations": [
      {
        "title": "Eukaryotic Cells",
        "author": "Mary Ann Clark, Matthew Douglas, and Jung Choi",
        "publisher": "OpenStax",
        "year": "2018",
        "url": "https://openstax.org/books/biology-2e/pages/4-3-eukaryotic-cells"
      },
      {
        "title": "Passive Transport",
        "author": "Mary Ann Clark, Matthew Douglas, and Jung Choi",
        "publisher": "OpenStax",
        "year": "2018",
        "url": "https://openstax.org/books/biology-2e/pages/5-2-passive-transport"
      },
      {
        "title": "The Endomembrane System and Proteins",
        "author": "Mary Ann Clark, Matthew Douglas, and Jung Choi",
        "publisher": "OpenStax",
        "year": "2018",
        "url": "https://openstax.org/books/biology-2e/pages/4-4-the-endomembrane-system-and-proteins"
      },
      {
        "title": "Active Transport",
        "author": "Mary Ann Clark, Matthew Douglas, and Jung Choi",
        "publisher": "OpenStax",
        "year": "2018",
        "url": "https://openstax.org/books/biology-2e/pages/5-3-active-transport"
      },
      {
        "title": "Bulk Transport",
        "author": "Mary Ann Clark, Matthew Douglas, and Jung Choi",
        "publisher": "OpenStax",
        "year": "2018",
        "url": "https://openstax.org/books/biology-2e/pages/5-4-bulk-transport"
      }
    ]
  },
  "clusters": [
    {
      "id": "boundary-and-exchange",
      "name": "Boundary and exchange",
      "color": "teal",
      "fact": "The plasma membrane is a selectively permeable phospholipid bilayer whose channels and receptors regulate movement and communication across the cell boundary.",
      "terms": [
        "plasma membrane",
        "phospholipid bilayer",
        "channel protein",
        "concentration gradient",
        "membrane receptor"
      ],
      "seeds": [
        "plasma membrane",
        "channel protein"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Cell membrane"
          }
        ]
      }
    },
    {
      "id": "information-and-control",
      "name": "Information and control",
      "color": "blue",
      "fact": "The nucleus houses chromosomes, while transcription selectively copies genomic information into RNA for use elsewhere in the cell.",
      "terms": [
        "nucleus",
        "chromosome",
        "transcription",
        "RNA"
      ],
      "seeds": [
        "nucleus",
        "chromosome"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Cell nucleus"
          }
        ]
      }
    },
    {
      "id": "building-and-delivery",
      "name": "Building and delivery",
      "color": "amber",
      "fact": "Ribosomes synthesize proteins; rough ER, smooth ER, and the Golgi divide protein processing, lipid synthesis, modification, and routing among compartments.",
      "terms": [
        "ribosome",
        "rough endoplasmic reticulum",
        "smooth endoplasmic reticulum",
        "Golgi apparatus",
        "protein modification"
      ],
      "seeds": [
        "ribosome",
        "Golgi apparatus"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Endomembrane system"
          }
        ]
      }
    },
    {
      "id": "recycling-and-structure",
      "name": "Recycling and structure",
      "color": "magenta",
      "fact": "Lysosomes digest selected material, peroxisomes carry out specialized oxidative reactions, and the cytoskeleton supports cell shape and internal movement.",
      "terms": [
        "lysosome",
        "peroxisome",
        "cytoskeleton"
      ],
      "seeds": [
        "lysosome",
        "cytoskeleton"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Organelle"
          }
        ]
      }
    },
    {
      "id": "energy-transformation",
      "name": "Energy transformation",
      "color": "olive",
      "fact": "Mitochondria use cellular respiration to generate much of a eukaryotic cell's ATP; chloroplasts in plants and algae capture light energy into chemical form.",
      "terms": [
        "mitochondrion",
        "ATP",
        "chloroplast"
      ],
      "seeds": [
        "mitochondrion",
        "ATP"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Bioenergetics"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "active-transport",
      "term": "active transport",
      "clusters": [
        0,
        4
      ],
      "fact": "Active transport couples selective membrane movement to cellular energy, allowing substances to move against an electrochemical gradient.",
      "info": {
        "links": [
          {
            "href": "wiki:Active transport"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "concentration gradient",
        "ATP"
      ]
    },
    {
      "id": "protein",
      "term": "protein",
      "clusters": [
        1,
        2
      ],
      "fact": "Information copied from chromosomes guides protein synthesis, after which cellular machinery can fold, modify, and deliver the product.",
      "info": {
        "links": [
          {
            "href": "wiki:Protein"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "transcription",
        "ribosome"
      ]
    },
    {
      "id": "vesicle",
      "term": "vesicle",
      "clusters": [
        0,
        2
      ],
      "fact": "Membrane-bound vesicles carry cargo between compartments. A vesicle can fuse with the plasma membrane to release cargo, while a patch of plasma membrane can bud inward to bring material into the cell.",
      "info": {
        "links": [
          {
            "href": "wiki:Vesicle (biology and chemistry)"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "plasma membrane",
        "Golgi apparatus"
      ]
    }
  ],
  "lenses": [
    {
      "id": "membrane-bound-compartments",
      "prompt": "Which concepts are membrane-bound compartments within a eukaryotic cell?",
      "explanation": "The nucleus, both kinds of endoplasmic reticulum, the Golgi, mitochondria, and (in plants and algae) chloroplasts each enclose a specialized internal environment. Lysosomes and peroxisomes are membrane-bound too but are not this board's focus here; ribosomes and the cytoskeleton are cellular structures but are not membrane-bound organelles.",
      "targets": [
        "nucleus",
        "rough endoplasmic reticulum",
        "smooth endoplasmic reticulum",
        "Golgi apparatus",
        "mitochondrion",
        "chloroplast"
      ]
    },
    {
      "id": "moving-materials",
      "prompt": "Which concepts directly help move selected substances across the cell boundary or between internal compartments?",
      "explanation": "Channels can permit movement down a concentration gradient, active transport can move substances against one, and Golgi-derived vesicles carry materials between compartments or toward the membrane.",
      "targets": [
        "channel protein",
        "concentration gradient",
        "Golgi apparatus",
        "vesicle",
        "active transport"
      ]
    },
    {
      "id": "information-to-protein",
      "prompt": "Which concepts trace cellular information from stored DNA toward a protein that can be processed and delivered?",
      "explanation": "Chromosomal DNA is transcribed, ribosomes translate the resulting message, and proteins entering the endomembrane system are synthesized by ribosomes associated with the rough ER for further processing and transport.",
      "targets": [
        "chromosome",
        "transcription",
        "ribosome",
        "rough endoplasmic reticulum",
        "protein"
      ]
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Continue from cell organization to cell reproduction or follow the information used to build proteins."
    },
    "entries": [
      {
        "id": "cell-division-and-inheritance",
        "reason": "See how cells copy and distribute chromosomes."
      },
      {
        "id": "from-dna-to-gene-expression",
        "reason": "Follow genomic information through transcription and translation."
      },
      {
        "id": "energy-flow",
        "reason": "Connect mitochondria and ATP with organismal and ecosystem energy flow."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "How a cell divides its work",
    "summary": "Follow material and information across the compartments of a eukaryotic cell.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "A plant leaf cell takes up materials, responds to signals, makes molecules, and moves cargo. Its compartments let different tasks happen in different places while staying connected.\n\nThe **plasma membrane** is a **phospholipid bilayer** that separates the inside from the surroundings. A **channel protein** can let particular substances cross. For an uncharged substance moving passively, a **concentration gradient** drives net movement from higher to lower concentration. **Active transport** uses energy to move substances against the direction they would otherwise tend to move. A **membrane receptor** lets a signal outside the cell change activity inside it.\n\nThe **nucleus** houses chromosomes. **Transcription** copies selected information into **RNA**. A **ribosome** can use a messenger RNA to make a protein. Some proteins, including many destined for secretion or the membrane, begin processing in the **rough endoplasmic reticulum**. The **smooth endoplasmic reticulum** makes many lipids. The **Golgi apparatus** modifies and sorts cargo. A **vesicle** is a membrane-bound packet that can carry cargo between compartments or fuse with the plasma membrane to release it. Cells can also take material in when a patch of membrane folds inward and buds off.\n\nIn animal cells, **lysosomes** digest and recycle selected material. Plant cells often do similar work in vacuoles. **Peroxisomes** carry out specialized oxidative reactions. The **cytoskeleton** helps give the cell its shape and provides tracks for internal movement. **Mitochondria** use energy from cellular respiration to make much of the cell’s **ATP**, a molecule that helps drive cellular work. In a leaf cell, **chloroplasts** also capture energy from light and use it to help build sugars."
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
      "puzzleId": "inside-the-cell",
      "puzzleRevision": "fnv1a32:45890dc8",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:plasma membrane": {
          "x": 327.24,
          "y": 373.67,
          "pinned": false
        },
        "term:phospholipid bilayer": {
          "x": 369.61,
          "y": 526.15,
          "pinned": false
        },
        "term:channel protein": {
          "x": 310.92,
          "y": 231.94,
          "pinned": false
        },
        "term:concentration gradient": {
          "x": 196.97,
          "y": 474.18,
          "pinned": false
        },
        "term:membrane receptor": {
          "x": 473.89,
          "y": 398.88,
          "pinned": false
        },
        "term:nucleus": {
          "x": 639.57,
          "y": 570.83,
          "pinned": false
        },
        "term:chromosome": {
          "x": 719.51,
          "y": 508.2,
          "pinned": false
        },
        "term:transcription": {
          "x": 607.21,
          "y": 464.65,
          "pinned": false
        },
        "term:RNA": {
          "x": 714.63,
          "y": 597,
          "pinned": false
        },
        "term:ribosome": {
          "x": 636.95,
          "y": 217,
          "pinned": false
        },
        "term:rough endoplasmic reticulum": {
          "x": 756.61,
          "y": 113.47,
          "pinned": false
        },
        "term:smooth endoplasmic reticulum": {
          "x": 747.53,
          "y": 334.54,
          "pinned": false
        },
        "term:Golgi apparatus": {
          "x": 523.91,
          "y": 258.41,
          "pinned": false
        },
        "term:protein modification": {
          "x": 560.78,
          "y": 104.12,
          "pinned": false
        },
        "term:lysosome": {
          "x": 311.54,
          "y": 111.49,
          "pinned": false
        },
        "term:peroxisome": {
          "x": 408.49,
          "y": 151.03,
          "pinned": false
        },
        "term:cytoskeleton": {
          "x": 391.89,
          "y": 34.92,
          "pinned": false
        },
        "term:mitochondrion": {
          "x": 203.83,
          "y": 316.06,
          "pinned": false
        },
        "term:ATP": {
          "x": 119.62,
          "y": 265.12,
          "pinned": false
        },
        "term:chloroplast": {
          "x": 179.25,
          "y": 194.94,
          "pinned": false
        },
        "term:active transport": {
          "x": 72.4,
          "y": 362.02,
          "pinned": false
        },
        "term:protein": {
          "x": 590.59,
          "y": 354.9,
          "pinned": false
        },
        "term:vesicle": {
          "x": 411.56,
          "y": 292.15,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3260.69,
        "score": 3260.6894401447335
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:45:06.028Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "inside-the-cell",
      "puzzleRevision": "fnv1a32:45890dc8",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 411.02,
          "y": 601.33,
          "pinned": false
        },
        "cluster:1": {
          "x": 156.16,
          "y": 398,
          "pinned": false
        },
        "cluster:2": {
          "x": 411.02,
          "y": 194.67,
          "pinned": false
        },
        "cluster:3": {
          "x": 823.4,
          "y": 272.33,
          "pinned": false
        },
        "cluster:4": {
          "x": 823.4,
          "y": 523.67,
          "pinned": false
        }
      },
      "bridges": {
        "term:active transport": {
          "x": 645.21,
          "y": 562.5,
          "pinned": false
        },
        "term:protein": {
          "x": 187.51,
          "y": 256.53,
          "pinned": false
        },
        "term:vesicle": {
          "x": 411.02,
          "y": 398,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "plasma membrane",
          "phospholipid bilayer",
          "channel protein",
          "concentration gradient",
          "membrane receptor"
        ],
        "cluster:1": [
          "nucleus",
          "chromosome",
          "transcription",
          "RNA"
        ],
        "cluster:2": [
          "ribosome",
          "rough endoplasmic reticulum",
          "smooth endoplasmic reticulum",
          "Golgi apparatus",
          "protein modification"
        ],
        "cluster:3": [
          "lysosome",
          "peroxisome",
          "cytoskeleton"
        ],
        "cluster:4": [
          "mitochondrion",
          "ATP",
          "chloroplast"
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
        "totalLength": 349.4460691157123
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:45:08.874Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "inside-the-cell",
      "puzzleRevision": "fnv1a32:45890dc8",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:plasma membrane": {
          "x": 712.24,
          "y": 426.49
        },
        "term:phospholipid bilayer": {
          "x": 821.17,
          "y": 53.84
        },
        "term:channel protein": {
          "x": 892.75,
          "y": 198.99
        },
        "term:concentration gradient": {
          "x": 554.44,
          "y": 243.2
        },
        "term:membrane receptor": {
          "x": 872.15,
          "y": 375.59
        },
        "term:nucleus": {
          "x": 812.86,
          "y": 493.43
        },
        "term:chromosome": {
          "x": 823.22,
          "y": 598
        },
        "term:transcription": {
          "x": 534.2,
          "y": 493.48
        },
        "term:RNA": {
          "x": 536.49,
          "y": 598
        },
        "term:ribosome": {
          "x": 424.93,
          "y": 440.64
        },
        "term:rough endoplasmic reticulum": {
          "x": 390.6,
          "y": 598
        },
        "term:smooth endoplasmic reticulum": {
          "x": 165.28,
          "y": 598
        },
        "term:Golgi apparatus": {
          "x": 403.38,
          "y": 318.17
        },
        "term:protein modification": {
          "x": 100.81,
          "y": 405.84
        },
        "term:lysosome": {
          "x": 144.56,
          "y": 245.86
        },
        "term:peroxisome": {
          "x": 136.75,
          "y": 137.44
        },
        "term:cytoskeleton": {
          "x": 171.71,
          "y": 22
        },
        "term:mitochondrion": {
          "x": 302.03,
          "y": 22
        },
        "term:ATP": {
          "x": 426.94,
          "y": 215.44
        },
        "term:chloroplast": {
          "x": 576.6,
          "y": 22
        },
        "term:active transport": {
          "x": 667.15,
          "y": 113.47
        },
        "term:protein": {
          "x": 505.32,
          "y": 382.49
        },
        "term:vesicle": {
          "x": 601.34,
          "y": 378.78
        },
        "cluster:0": {
          "x": 741.76,
          "y": 264.6
        },
        "cluster:1": {
          "x": 667.51,
          "y": 591.39
        },
        "cluster:2": {
          "x": 280.6,
          "y": 428
        },
        "cluster:3": {
          "x": 283.49,
          "y": 190.16
        },
        "cluster:4": {
          "x": 445.28,
          "y": 89.4
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:45:11.372Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:45:03.468Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
