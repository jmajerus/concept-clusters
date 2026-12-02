// Generated from content/puzzles/signals-and-the-membrane.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "signals-and-the-membrane",
  "title": "Signals and the Membrane",
  "category": "biology",
  "subcategories": {
    "biology": "cell-biology"
  },
  "info": {
    "text": "How a chemical message reaches the right cell: signals are addressed by distance and contact, and a ligand's chemistry decides whether reception happens inside the cell or must be transduced at the surface. Its sequel, From Binding to Response, follows the message through the receptor and the relay.",
    "citations": [
      {
        "title": "Biology 2e, §9.1 Signaling Molecules and Cellular Receptors",
        "author": "OpenStax",
        "year": "2018",
        "url": "https://openstax.org/books/biology-2e/pages/9-1-signaling-molecules-and-cellular-receptors"
      },
      {
        "title": "Cell signaling",
        "author": "Wikipedia contributors",
        "year": "2026",
        "url": "https://en.wikipedia.org/wiki/Cell_signaling"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-reach",
      "name": "Reach of the signal",
      "color": "teal",
      "fact": "Signals are addressed by distance and contact: hormones broadcast through the blood, local mediators diffuse only to nearby cells, a cell can address itself, neurotransmitters cross a narrow synapse, and adjacent cells pass signals through gap junctions or membrane-bound contact.",
      "terms": [
        "endocrine signaling",
        "synaptic signaling",
        "paracrine signaling",
        "autocrine signaling",
        "gap junctions",
        "juxtacrine signaling"
      ],
      "seeds": [
        "endocrine signaling",
        "synaptic signaling"
      ],
      "termInfo": {
        "autocrine signaling": "Self-addressed mail: the cell releases a ligand and also carries its receptor; common in development, inflammation, and cancer.",
        "endocrine signaling": "Long-distance broadcast: hormones released into the bloodstream reach distant target cells slowly and persistently — adrenaline, insulin, estrogen.",
        "gap junctions": "Direct cytoplasmic channels between adjacent cells (plasmodesmata in plants) that pass small messengers such as Ca²⁺ without crossing any membrane.",
        "juxtacrine signaling": "Contact-dependent signaling: a membrane-bound ligand binds a receptor on the immediately touching cell — no diffusion at all.",
        "paracrine signaling": "Neighborhood signal: ligands diffuse to nearby cells and are quickly degraded or removed, so responses are fast and short-lived.",
        "synaptic signaling": "Point-to-point local signal: a neuron releases neurotransmitter across a 20–40 nm synaptic cleft to one target cell, in milliseconds."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Cell signaling"
          }
        ]
      }
    },
    {
      "id": "cluster-passage",
      "name": "Passage rights",
      "color": "blue",
      "fact": "Whether a signal can cross the lipid bilayer decides where its receptor sits: hydrophobic steroids, thyroid hormone, and gaseous nitric oxide diffuse into the cell and bind intracellular receptors, while water-soluble ligands stay outside and bind cell-surface receptors.",
      "terms": [
        "steroid hormones",
        "nitric oxide",
        "thyroid hormone",
        "intracellular receptor",
        "water-soluble ligand"
      ],
      "seeds": [
        "steroid hormones",
        "nitric oxide"
      ],
      "termInfo": {
        "intracellular receptor": "Reception inside the cell: cytoplasmic or nuclear receptors (often acting on DNA) that wait for membrane-permeant ligands.",
        "nitric oxide": "A gaseous signal that diffuses into cells to relax smooth muscle; its seconds-long half-life confines it to nearby tissue.",
        "steroid hormones": "Cholesterol-derived hydrophobic messengers — estradiol, testosterone, cortisol — that slip through the bilayer and need carrier proteins to travel in blood.",
        "thyroid hormone": "Small hydrophobic amine hormones that cross the membrane and act on intracellular receptors that regulate metabolism genes.",
        "water-soluble ligand": "Charged or large signals — peptide hormones like insulin, most neurotransmitters — that cannot cross the bilayer and bind cell-surface receptors instead."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Intracellular receptor"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-signal-lifetime",
      "term": "signal lifetime sets reach",
      "clusters": [
        0,
        1
      ],
      "fact": "A messenger's staying power caps how far it carries: nitric oxide's brief half-life limits it to neighboring cells, paracrine ligands degrade or are removed quickly, while carrier proteins shield hydrophobic steroids from degrading enzymes so they can broadcast through the bloodstream.",
      "info": {
        "text": "The same constraint seen from both sides: how long a messenger survives decides how far its message carries.",
        "links": [
          {
            "href": "wiki:Cell signaling"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "paracrine signaling",
        "nitric oxide"
      ]
    }
  ],
  "lenses": [
    {
      "id": "lens-contact-only",
      "prompt": "Which signals are delivered without ever diffusing through extracellular space?",
      "explanation": "Gap junctions pass small messengers through direct cytoplasmic channels, and juxtacrine signaling hands a membrane-bound ligand to the adjacent cell's receptor. Every other form crosses at least a sliver of extracellular space — even the synaptic cleft.",
      "targets": [
        "gap junctions",
        "juxtacrine signaling"
      ]
    },
    {
      "id": "lens-self-addressed",
      "prompt": "Which form of signaling has the sending cell as its own target?",
      "explanation": "An autocrine cell releases a ligand and carries receptors for it, so sender and receiver are the same cell — common in development, inflammation, and cancer growth.",
      "targets": [
        "autocrine signaling"
      ]
    },
    {
      "id": "lens-through-the-bilayer",
      "prompt": "Which messengers cross the lipid bilayer and bind receptors inside the cell?",
      "explanation": "Hydrophobic steroid and thyroid hormones and gaseous nitric oxide diffuse through the membrane to intracellular receptors; water-soluble ligands cannot enter and must rely on cell-surface receptors.",
      "targets": [
        "steroid hormones",
        "thyroid hormone",
        "nitric oxide"
      ]
    },
    {
      "id": "lens-lifetime-limits-reach",
      "prompt": "Which signals' short reach is a consequence of how fast they are cleared or degraded?",
      "explanation": "Nitric oxide's half-life confines it to nearby tissue, paracrine ligands are degraded or removed before they can wander far, and synaptic neurotransmitter is cleared from the cleft within milliseconds. Carrier proteins shield steroid hormones from degrading enzymes so they can broadcast through blood, and gap junction and contact signaling are bounded by touch, not by lifetime.",
      "targets": [
        "nitric oxide",
        "paracrine signaling",
        "synaptic signaling"
      ]
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "from-binding-to-response",
        "reason": "This board ends at the membrane with the admission decision; the sequel picks up at the receptor and follows the message through the relay to the cell's response and its failure modes."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "How cells address and admit their chemical messages",
    "summary": "Why distance and contact decide who can hear a signal, and why a molecule's chemistry decides where its receptor must sit.",
    "estimatedMinutes": 7,
    "content": {
      "mediaType": "text/markdown",
      "text": "Every multicellular organism runs on chemical mail. A cell in your pancreas, your brain, or your skin is at this moment releasing molecules meant for specific recipients, and the recipients respond only because they carry receptors that recognize the message. The first question about any signal is not what it does but who can hear it — and the second is whether the message can reach its receptor at all.\r\n\r\n**Addressing: distance and contact.** The reach of a signal is set by how it travels. Endocrine signaling is the long-distance broadcast: a gland releases a hormone into the bloodstream — adrenaline from the adrenal gland, insulin from the pancreas — and any cell carrying the right receptor, anywhere in the body, can hear it. Paracrine signaling stays in the neighborhood: the ligand diffuses through extracellular fluid to nearby cells and is quickly degraded or removed, which is why the response is fast and short-lived. Autocrine signaling is self-addressed mail — the cell releases a ligand and also carries receptors for it, a trick common in development, in inflammation, and unfortunately in cancer growth. Synaptic signaling is a specialized paracrine case compressed to a point: a neuron releases neurotransmitter across a synaptic cleft just 20 to 40 nanometers wide, so the message is fast, brief, and aimed at one cell. And two forms skip extracellular space entirely: gap junctions are direct cytoplasmic channels — plasmodesmata in plants — that pass small messengers like calcium between touching cells, and juxtacrine signaling is contact itself, a membrane-bound ligand on one cell binding a receptor on the cell it touches.\r\n\r\n::: {.note .insight}\r\nA signal's lifetime sets its reach. Messengers that are destroyed in seconds — nitric oxide's half-life, a neurotransmitter cleared from the cleft in milliseconds — cannot carry far, while hormones shielded by carrier proteins persist long enough to cross the whole body.\r\n:::\r\n\r\n**Admission: chemistry at the bilayer.** The second question is physical. The cell membrane is a lipid barrier, and whether a signal molecule can cross it decides where its receptor sits. Steroid hormones — estradiol, testosterone, cortisol — are cholesterol-derived and hydrophobic, so they slip straight through the bilayer. Thyroid hormone crosses the same way. Nitric oxide is a gas and simply diffuses in. All three bind intracellular receptors — reception happens inside the cell, often on nuclear receptors that act directly on DNA. Water-soluble ligands, by contrast — peptide hormones like insulin, most neurotransmitters — cannot cross unaided no matter how important the message is. They bind cell-surface receptors and must wait for the receptor to relay the message across.\r\n\r\n::: {.sidebar .example}\r\nThe same molecule can wear different address labels. Norepinephrine acts as a neurotransmitter at synapses and as a hormone when the adrenal gland releases it into the blood; estrogen can act endocrine, paracrine, or autocrine. Addressing describes how a signal travels, not what the molecule is.\r\n:::\r\n\r\nThat is the whole admission decision a signal must pass: it is addressed by how far and through what it travels, and it is admitted — or stopped — by whether its chemistry can cross the membrane. Hydrophobic and gaseous messengers let themselves in; water-soluble ones knock at the surface. What happens after that knock — the machinery that turns binding into action — is the rest of the story of cell communication."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "ZCode (GLM 5.3 Flash)",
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
      "puzzleId": "signals-and-the-membrane",
      "puzzleRevision": "fnv1a32:b6f1589e",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:endocrine signaling": {
          "x": 374.93,
          "y": 182.56,
          "pinned": false
        },
        "term:synaptic signaling": {
          "x": 478.56,
          "y": 54.76,
          "pinned": false
        },
        "term:paracrine signaling": {
          "x": 412.34,
          "y": 346.02,
          "pinned": false
        },
        "term:autocrine signaling": {
          "x": 252.07,
          "y": 296.69,
          "pinned": false
        },
        "term:gap junctions": {
          "x": 229.83,
          "y": 149.56,
          "pinned": false
        },
        "term:juxtacrine signaling": {
          "x": 313.9,
          "y": 23,
          "pinned": false
        },
        "term:steroid hormones": {
          "x": 609.69,
          "y": 399.49,
          "pinned": false
        },
        "term:nitric oxide": {
          "x": 707.7,
          "y": 304.91,
          "pinned": false
        },
        "term:thyroid hormone": {
          "x": 636.92,
          "y": 542.58,
          "pinned": false
        },
        "term:intracellular receptor": {
          "x": 770.61,
          "y": 446.67,
          "pinned": false
        },
        "term:water-soluble ligand": {
          "x": 484.23,
          "y": 501.02,
          "pinned": false
        },
        "term:signal lifetime sets reach": {
          "x": 559.56,
          "y": 226.3,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2088.7,
        "score": 2088.7003798303826
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-11-20T22:18:57.251Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "signals-and-the-membrane",
      "puzzleRevision": "fnv1a32:b6f1589e",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 644.87,
          "y": 251.09,
          "pinned": false
        },
        "cluster:1": {
          "x": 315.13,
          "y": 384.91,
          "pinned": false
        }
      },
      "bridges": {
        "term:signal lifetime sets reach": {
          "x": 383.83,
          "y": 221.83,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "endocrine signaling",
          "synaptic signaling",
          "paracrine signaling",
          "autocrine signaling",
          "gap junctions",
          "juxtacrine signaling"
        ],
        "cluster:1": [
          "steroid hormones",
          "nitric oxide",
          "thyroid hormone",
          "intracellular receptor",
          "water-soluble ligand"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "synaptic signaling",
          "autocrine signaling",
          "juxtacrine signaling",
          "endocrine signaling",
          "paracrine signaling",
          "gap junctions"
        ],
        "cluster:1": [
          "nitric oxide",
          "steroid hormones",
          "intracellular receptor",
          "water-soluble ligand",
          "thyroid hormone"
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
        "totalLength": 299.5428806233742
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-11-20T22:18:57.271Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "signals-and-the-membrane",
      "puzzleRevision": "fnv1a32:b6f1589e",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:endocrine signaling": {
          "x": 248.72,
          "y": 266.09
        },
        "term:synaptic signaling": {
          "x": 110.76,
          "y": 169.22
        },
        "term:paracrine signaling": {
          "x": 394.89,
          "y": 356.16
        },
        "term:autocrine signaling": {
          "x": 258.07,
          "y": 87.51
        },
        "term:gap junctions": {
          "x": 395.83,
          "y": 22
        },
        "term:juxtacrine signaling": {
          "x": 540.25,
          "y": 80.35
        },
        "term:steroid hormones": {
          "x": 773.65,
          "y": 384.01
        },
        "term:nitric oxide": {
          "x": 514.41,
          "y": 446.17
        },
        "term:thyroid hormone": {
          "x": 871.79,
          "y": 496.99
        },
        "term:intracellular receptor": {
          "x": 736.96,
          "y": 598
        },
        "term:water-soluble ligand": {
          "x": 552.66,
          "y": 596.65
        },
        "term:signal lifetime sets reach": {
          "x": 575.41,
          "y": 285.63
        },
        "cluster:0": {
          "x": 399.82,
          "y": 184.53
        },
        "cluster:1": {
          "x": 647.71,
          "y": 458.8
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-11-20T22:18:57.292Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-11-20T22:18:57.228Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
