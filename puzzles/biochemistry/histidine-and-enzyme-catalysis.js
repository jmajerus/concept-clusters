// Generated from content/puzzles/histidine-and-enzyme-catalysis.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "histidine-and-enzyme-catalysis",
  "title": "Histidine, Protonation, and Enzyme Catalysis",
  "category": "biochemistry",
  "info": {
    "text": "Explore how acid–base equilibria and active-site chemistry let histidine cooperate with neighboring residues in chymotrypsin.",
    "citations": [
      {
        "title": "Amino Acids and the Henderson–Hasselbalch Equation: Isoelectric Points",
        "publisher": "OpenStax",
        "url": "https://openstax.org/books/organic-chemistry/pages/26-2-amino-acids-and-the-henderson-hasselbalch-equation-isoelectric-points"
      },
      {
        "title": "The Central Role of Enzymes as Biological Catalysts",
        "author": "Geoffrey M. Cooper",
        "publisher": "The Cell: A Molecular Approach",
        "url": "https://www.ncbi.nlm.nih.gov/books/NBK9921/"
      },
      {
        "title": "The catalytic triad of serine peptidases",
        "author": "L. Polgár",
        "publisher": "Cellular and Molecular Life Sciences",
        "year": "2005",
        "pages": "2161–2172",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11139141/"
      },
      {
        "title": "The chemistry of protein catalysis",
        "url": "https://pubmed.ncbi.nlm.nih.gov/17727879/"
      }
    ]
  },
  "clusters": [
    {
      "id": "protonation",
      "name": "Protonation conditions",
      "color": "teal",
      "fact": "The relationship between pH and a group’s pKa predicts the relative abundance of its protonated and deprotonated forms.",
      "terms": [
        "pH",
        "pKa",
        "protonated form",
        "deprotonated form",
        "Henderson–Hasselbalch equation"
      ],
      "seeds": [
        "pH",
        "pKa"
      ],
      "termInfo": {
        "pH": "A measure of acidity related to hydrogen-ion activity in solution.",
        "pKa": "The pH at which an isolated acid group has equal concentrations of its protonated and deprotonated forms under specified conditions.",
        "protonated form": "The form of an acid–base group that has gained or retained a proton relative to its conjugate form.",
        "deprotonated form": "The form of an acid–base group that has lost a proton relative to its conjugate acid.",
        "Henderson–Hasselbalch equation": "Relates pH, pKa and the ratio of deprotonated to protonated forms: pH = pKa + log([base]/[acid])."
      },
      "info": {
        "text": "Acid–base equilibria affect which form of a chemical group predominates.",
        "links": [
          {
            "href": "https://openstax.org/books/organic-chemistry/pages/26-2-amino-acids-and-the-henderson-hasselbalch-equation-isoelectric-points"
          }
        ]
      }
    },
    {
      "id": "roles",
      "name": "Chemical roles in catalysis",
      "color": "blue",
      "fact": "A general acid donates a proton, a general base accepts one, and a nucleophile attacks an electrophilic center.",
      "terms": [
        "general acid",
        "general base",
        "nucleophile",
        "electrophile"
      ],
      "seeds": [
        "general acid",
        "general base"
      ],
      "termInfo": {
        "general acid": "A catalytic group that donates a proton during a reaction step.",
        "general base": "A catalytic group that accepts a proton during a reaction step.",
        "nucleophile": "An electron-pair donor that attacks an electron-deficient center.",
        "electrophile": "An electron-pair acceptor; the carbonyl carbon of a peptide bond is an example."
      },
      "info": {
        "text": "Chemical roles describe what a participant does in a reaction.",
        "links": [
          {
            "href": "https://pubmed.ncbi.nlm.nih.gov/17727879/"
          }
        ]
      }
    },
    {
      "id": "protease",
      "name": "A serine protease at work",
      "color": "amber",
      "fact": "In chymotrypsin, serine, histidine and aspartate cooperate at the active site; an oxyanion hole stabilizes an intermediate and an acyl–enzyme forms.",
      "terms": [
        "catalytic serine",
        "catalytic histidine",
        "catalytic aspartate",
        "oxyanion hole",
        "acyl–enzyme intermediate"
      ],
      "seeds": [
        "catalytic serine",
        "catalytic histidine"
      ],
      "termInfo": {
        "catalytic serine": "In chymotrypsin, its hydroxyl group becomes the nucleophile that attacks the substrate's peptide carbonyl.",
        "catalytic histidine": "The histidine that transfers protons during the catalytic cycle, acting as a general base and, at other steps, as a general acid.",
        "catalytic aspartate": "A triad residue that hydrogen-bonds with histidine and helps orient and stabilize it.",
        "oxyanion hole": "A region of backbone NH groups that stabilizes negatively charged oxygen in tetrahedral intermediates through hydrogen bonds.",
        "acyl–enzyme intermediate": "The covalent intermediate in which the substrate's acyl portion is attached to the catalytic serine after the first product leaves."
      },
      "info": {
        "text": "A specific example of active-site cooperation in peptide cleavage.",
        "links": [
          {
            "href": "https://www.ncbi.nlm.nih.gov/books/NBK9921/"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "imidazole",
      "term": "imidazole",
      "clusters": [
        0,
        2
      ],
      "fact": "The imidazole group of catalytic histidine can change protonation state as it participates in the chymotrypsin mechanism.",
      "info": {
        "text": "Histidine’s nitrogen-containing side-chain ring can accept and donate protons.",
        "links": [
          {
            "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11139141/"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "protonated form",
        "catalytic histidine"
      ]
    },
    {
      "id": "proton-transfer",
      "term": "proton transfer",
      "clusters": [
        0,
        1
      ],
      "fact": "Proton transfer changes the protonation states of an acid and a base as one donates a proton and the other accepts it.",
      "info": {
        "text": "Protonation state and acid–base roles describe connected aspects of the same chemical event.",
        "links": [
          {
            "href": "https://openstax.org/books/organic-chemistry/pages/26-2-amino-acids-and-the-henderson-hasselbalch-equation-isoelectric-points"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "protonated form",
        "general acid"
      ]
    },
    {
      "id": "peptide-hydrolysis",
      "term": "peptide hydrolysis",
      "clusters": [
        1,
        2
      ],
      "fact": "Chymotrypsin hydrolyzes a peptide bond using coordinated nucleophilic attack and acid–base catalysis.",
      "info": {
        "text": "Hydrolysis breaks a bond through an overall reaction with water.",
        "links": [
          {
            "href": "https://www.ncbi.nlm.nih.gov/books/NBK9921/"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "nucleophile",
        "catalytic serine"
      ]
    }
  ],
  "lenses": [
    {
      "id": "protons",
      "prompt": "Which chemical roles directly donate or accept a proton during a catalytic step?",
      "explanation": "A general acid donates a proton and a general base accepts one. A nucleophile donates an electron pair; that describes a different role.",
      "targets": [
        "general acid",
        "general base"
      ],
      "reasons": {
        "general acid": "It donates a proton.",
        "general base": "It accepts a proton."
      }
    },
    {
      "id": "protease",
      "prompt": "Which listed chymotrypsin terms name amino acid residues in its catalytic triad?",
      "explanation": "Serine, histidine and aspartate form the triad. The oxyanion hole stabilizes an intermediate but is not itself a triad residue.",
      "targets": [
        "catalytic serine",
        "catalytic histidine",
        "catalytic aspartate"
      ],
      "reasons": {
        "catalytic serine": "It provides the attacking hydroxyl group.",
        "catalytic histidine": "It transfers protons during the reaction.",
        "catalytic aspartate": "It interacts with histidine in the triad."
      }
    },
    {
      "id": "attack",
      "prompt": "Which terms name the electron-pair donor role and the chymotrypsin residue that performs the initial attack on the peptide carbonyl?",
      "explanation": "A nucleophile donates an electron pair, and activated catalytic serine acts as that nucleophile in the initial attack. Histidine helps activate serine but does not make that attack.",
      "targets": [
        "nucleophile",
        "catalytic serine"
      ],
      "reasons": {
        "nucleophile": "This is the electron-pair donor role.",
        "catalytic serine": "Its oxygen attacks the peptide carbonyl in the first stage."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "enzymes-catalysis-and-control",
        "reason": "Review enzyme active sites, catalysis, and regulation before examining this mechanism."
      },
      {
        "id": "protein-structure-and-folding",
        "reason": "Review how protein folding brings distant residues together in an active site."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Protons and a catalytic triad",
    "estimatedMinutes": 4,
    "content": {
      "mediaType": "text/markdown",
      "text": "A chemical group's protonation state describes whether it has a proton relative to its conjugate form. The pH of the solution and the group's pKa help predict their relative abundances. For a simple acid–base equilibrium, the Henderson–Hasselbalch equation is pH = pKa + log([deprotonated]/[protonated]); when pH equals pKa, the two forms are equally abundant. A protein's local environment can shift a side chain's effective pKa, so solution values are guides rather than guarantees.\r\n\r\nHistidine has an imidazole side chain that can accept or donate a proton. Its protonation can respond to conditions near physiological pH, especially when neighboring groups change its environment. A general acid donates a proton in a reaction step; a general base accepts one. These are roles in a particular step, so the same group can play different roles at different stages. A nucleophile donates an electron pair to an electrophile, an electron-pair-accepting center.\r\n\r\nChymotrypsin is a serine protease: it catalyzes peptide hydrolysis. In its active site, catalytic serine, histidine and aspartate form a triad. Histidine acts as a base as serine attacks the peptide carbonyl; aspartate interacts with and helps orient and stabilize histidine. The resulting tetrahedral intermediate has a negatively charged oxygen stabilized by hydrogen bonds in the oxyanion hole. After the first product leaves, an acyl–enzyme intermediate remains covalently attached to serine.\r\n\r\nWater then attacks the acyl–enzyme, aided by histidine acting as a base. A second tetrahedral intermediate forms and collapses; proton transfer helps release the remaining product and restore the enzyme. This is one mechanism, not a template for every enzyme. For example, cysteine proteases use a catalytic cysteine in related but distinct chemistry."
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
      "puzzleId": "histidine-and-enzyme-catalysis",
      "puzzleRevision": "fnv1a32:84e0b49f",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:pH": {
          "x": 486.43,
          "y": 157.04,
          "pinned": false
        },
        "term:pKa": {
          "x": 494.84,
          "y": 220.23,
          "pinned": false
        },
        "term:protonated form": {
          "x": 579.52,
          "y": 100.19,
          "pinned": false
        },
        "term:deprotonated form": {
          "x": 384.29,
          "y": 230.25,
          "pinned": false
        },
        "term:Henderson–Hasselbalch equation": {
          "x": 401.34,
          "y": 34.96,
          "pinned": false
        },
        "term:general acid": {
          "x": 657.74,
          "y": 308.19,
          "pinned": false
        },
        "term:general base": {
          "x": 738.15,
          "y": 402.07,
          "pinned": false
        },
        "term:nucleophile": {
          "x": 619.43,
          "y": 422.39,
          "pinned": false
        },
        "term:electrophile": {
          "x": 779.25,
          "y": 285.51,
          "pinned": false
        },
        "term:catalytic serine": {
          "x": 352.68,
          "y": 378.88,
          "pinned": false
        },
        "term:catalytic histidine": {
          "x": 505.29,
          "y": 337.07,
          "pinned": false
        },
        "term:catalytic aspartate": {
          "x": 200.55,
          "y": 422.43,
          "pinned": false
        },
        "term:oxyanion hole": {
          "x": 251.81,
          "y": 282.74,
          "pinned": false
        },
        "term:acyl–enzyme intermediate": {
          "x": 330.91,
          "y": 551.5,
          "pinned": false
        },
        "term:imidazole": {
          "x": 580.9,
          "y": 223.77,
          "pinned": false
        },
        "term:proton transfer": {
          "x": 696.87,
          "y": 181.03,
          "pinned": false
        },
        "term:peptide hydrolysis": {
          "x": 504.17,
          "y": 501.6,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2660.53,
        "score": 2660.528012613375
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-01T06:25:04.862Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "histidine-and-enzyme-catalysis",
      "puzzleRevision": "fnv1a32:84e0b49f",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 248.91,
          "y": 256.16,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 441.68,
          "pinned": false
        },
        "cluster:2": {
          "x": 711.09,
          "y": 256.16,
          "pinned": false
        }
      },
      "bridges": {
        "term:imidazole": {
          "x": 499.8,
          "y": 236.36,
          "pinned": false
        },
        "term:proton transfer": {
          "x": 490.1,
          "y": 296.88,
          "pinned": false
        },
        "term:peptide hydrolysis": {
          "x": 691.71,
          "y": 445.09,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "pH",
          "pKa",
          "protonated form",
          "deprotonated form",
          "Henderson–Hasselbalch equation"
        ],
        "cluster:1": [
          "general acid",
          "general base",
          "nucleophile",
          "electrophile"
        ],
        "cluster:2": [
          "catalytic serine",
          "catalytic histidine",
          "catalytic aspartate",
          "oxyanion hole",
          "acyl–enzyme intermediate"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "pKa",
          "deprotonated form",
          "Henderson–Hasselbalch equation",
          "protonated form",
          "pH"
        ],
        "cluster:1": [
          "general acid",
          "general base",
          "electrophile",
          "nucleophile"
        ],
        "cluster:2": [
          "oxyanion hole",
          "catalytic histidine",
          "acyl–enzyme intermediate",
          "catalytic aspartate",
          "catalytic serine"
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
        "totalLength": 840.2461817936883
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-01T06:25:12.969Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "histidine-and-enzyme-catalysis",
      "puzzleRevision": "fnv1a32:84e0b49f",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:pH": {
          "x": 330.72,
          "y": 34.61
        },
        "term:pKa": {
          "x": 396.51,
          "y": 22
        },
        "term:protonated form": {
          "x": 511.8,
          "y": 275.1
        },
        "term:deprotonated form": {
          "x": 511.41,
          "y": 22
        },
        "term:Henderson–Hasselbalch equation": {
          "x": 711.38,
          "y": 22
        },
        "term:general acid": {
          "x": 336.06,
          "y": 333.76
        },
        "term:general base": {
          "x": 183.09,
          "y": 547.51
        },
        "term:nucleophile": {
          "x": 399.37,
          "y": 553.37
        },
        "term:electrophile": {
          "x": 94.46,
          "y": 434.34
        },
        "term:catalytic serine": {
          "x": 545.91,
          "y": 559.81
        },
        "term:catalytic histidine": {
          "x": 695.91,
          "y": 246.03
        },
        "term:catalytic aspartate": {
          "x": 819.67,
          "y": 326.18
        },
        "term:oxyanion hole": {
          "x": 848.25,
          "y": 476.28
        },
        "term:acyl–enzyme intermediate": {
          "x": 757.92,
          "y": 564.93
        },
        "term:imidazole": {
          "x": 569.82,
          "y": 159.88
        },
        "term:proton transfer": {
          "x": 254.54,
          "y": 245.63
        },
        "term:peptide hydrolysis": {
          "x": 462.04,
          "y": 424.5
        },
        "cluster:0": {
          "x": 391.19,
          "y": 146.97
        },
        "cluster:1": {
          "x": 269.17,
          "y": 441.33
        },
        "cluster:2": {
          "x": 649,
          "y": 410.94
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-01T06:24:55.413Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-12-01T04:23:16.695Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
