// Generated from content/puzzles/how-memories-last-and-fail.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "how-memories-last-and-fail",
  "title": "How memories last and fail",
  "category": "neuroscience",
  "info": {
    "text": "A memory that lasts has been stabilized twice — within synapses and across brain regions — and a memory that fails has broken at formation or at access.",
    "links": [
      {
        "href": "https://en.wikipedia.org/wiki/Memory_consolidation"
      }
    ],
    "citations": [
      {
        "title": "H. M.'s medial temporal lobe lesion: findings from magnetic resonance imaging",
        "author": "Suzanne Corkin et al.",
        "year": "1997",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6573687/"
      },
      {
        "title": "The Consolidation and Transformation of Memory",
        "author": "Dudai, Yadin, Avi Karni, and Jan Born",
        "publisher": "Neuron",
        "year": "2015",
        "pages": "20–32",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26447570/"
      },
      {
        "title": "Fear Memories Require Protein Synthesis in the Amygdala for Reconsolidation after Retrieval",
        "author": "Nader, Karim, Glenn E. Schafe, and Joseph E. LeDoux",
        "publisher": "Nature",
        "year": "2000",
        "pages": "722–726",
        "url": "https://doi.org/10.1038/35021052"
      },
      {
        "title": "Encoding Specificity and Retrieval Processes in Episodic Memory",
        "author": "Tulving, Endel, and Donald M. Thomson",
        "publisher": "Psychological Review",
        "year": "1973",
        "pages": "352–373",
        "url": "https://doi.org/10.1037/h0020071"
      },
      {
        "title": "Replication and Analysis of Ebbinghaus’ Forgetting Curve",
        "author": "Murre, Jaap M. J., and Joeri Dros",
        "publisher": "PLOS ONE",
        "year": "2015",
        "pages": "e0120644",
        "url": "https://doi.org/10.1371/journal.pone.0120644"
      }
    ]
  },
  "clusters": [
    {
      "id": "mechanisms",
      "name": "Mechanisms of lasting change",
      "color": "teal",
      "fact": "Encoding establishes a memory. Synaptic consolidation stabilizes lasting changes at connections between neurons. Systems consolidation describes changes over time in how brain regions contribute to a memory. Under some conditions, retrieval can make an existing memory susceptible to change before reconsolidation.",
      "terms": [
        "long-term potentiation",
        "encoding",
        "synaptic consolidation",
        "systems consolidation",
        "long-term depression",
        "reconsolidation"
      ],
      "seeds": [
        "long-term potentiation",
        "encoding"
      ],
      "termInfo": {
        "encoding": "Converting experience into a neural trace in the first place; how you encode shapes what you can later retrieve.",
        "long-term depression": "Lasting weakening of synaptic strength; sculpts circuits alongside potentiation.",
        "long-term potentiation": "Lasting strengthening of a synapse after repeated stimulation — the leading cellular model of memory formation.",
        "reconsolidation": "A recalled memory destabilizes and must stabilize again — recall reopens the trace to change.",
        "synaptic consolidation": "Stabilizing the trace within individual synapses over minutes to hours.",
        "systems consolidation": "Gradual reorganization across regions — declining hippocampus dependence, growing cortical networks — over weeks to years."
      },
      "info": {
        "text": "Two timescales: synaptic consolidation within hours, systems consolidation over weeks to years — with reconsolidation reopening the trace on recall.",
        "links": [
          {
            "href": "https://en.wikipedia.org/wiki/Memory_consolidation"
          }
        ]
      }
    },
    {
      "id": "forgetting",
      "name": "Forgetting and failure",
      "color": "blue",
      "fact": "Amnesia can impair formation of new memories or access to earlier ones. Other causes of poor recall include interference and a mismatch between the retrieval cue and what was encoded. The rate of forgetting varies with the material and conditions.",
      "terms": [
        "patient H.M.",
        "forgetting curve",
        "anterograde amnesia",
        "retrograde amnesia",
        "proactive interference",
        "retroactive interference",
        "retrieval failure",
        "encoding specificity"
      ],
      "seeds": [
        "patient H.M.",
        "forgetting curve"
      ],
      "termInfo": {
        "anterograde amnesia": "Cannot form new long-term memories after the injury — H.M.'s deficit.",
        "encoding specificity": "Tulving's principle: recall succeeds when retrieval cues match conditions at encoding.",
        "forgetting curve": "Ebbinghaus's finding: retention drops steeply at first, then levels off; rehearsal flattens the curve.",
        "patient H.M.": "Henry Molaison: medial-temporal resection left him unable to form new declarative memories while skill learning stayed intact.",
        "proactive interference": "Old learning blocks new — last year's French intrudes on this year's Spanish.",
        "retrieval failure": "The trace persists but its cues are missing — forgetting as failed access, not erasure.",
        "retroactive interference": "New learning blocks old — the new locker combination erases the previous one.",
        "retrograde amnesia": "Cannot recall memories formed before the injury; recent years are usually hit hardest."
      },
      "info": {
        "text": "Formation failures (amnesia) versus access failures (interference, retrieval failure) — loss is not mere fading.",
        "links": [
          {
            "href": "https://en.wikipedia.org/wiki/Amnesia"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "term": "retrieval",
      "clusters": [
        0,
        1
      ],
      "fact": "Retrieval uses cues to bring learned information back into use. Interference or poorly matched cues can make recall fail, and an unsuccessful attempt alone cannot establish whether the memory has been lost.",
      "info": "The mechanism's last step and forgetting's main battleground: most everyday forgetting is retrieval failure.",
      "relationKind": "cross-cutting",
      "idealTerms": [
        null,
        "retrieval failure"
      ]
    }
  ],
  "lenses": [
    {
      "id": "synaptic-stabilization",
      "prompt": "Which synaptic processes stabilize a memory during its initial formation?",
      "explanation": "Potentiation and depression are the synaptic changes, and synaptic consolidation is their stabilization within hours. Systems consolidation works across regions over weeks to years; encoding forms the trace rather than stabilizing it; reconsolidation restabilizes only after a later recall. Retrieval is access, not stabilization.",
      "targets": [
        "long-term potentiation",
        "long-term depression",
        "synaptic consolidation"
      ]
    },
    {
      "id": "intact-but-unreachable",
      "prompt": "Which failures leave the trace intact but unreachable?",
      "explanation": "Interference in both directions and cue-mismatch retrieval failure all block access to intact traces. The amnesias destroy formation or recall through damage; patient H.M. is the case, not a mechanism; encoding specificity states the cue-matching principle; the forgetting curve charts loss over time. Retrieval is the process that fails, not a failure itself.",
      "targets": [
        "proactive interference",
        "retroactive interference",
        "retrieval failure"
      ]
    },
    {
      "id": "long-stretches-of-time",
      "prompt": "Which nodes describe what happens to a memory over long stretches of time?",
      "explanation": "Systems consolidation reorganizes memories across regions over weeks to years, while the forgetting curve charts retention falling steeply then leveling. Synaptic consolidation finishes within hours; reconsolidation is triggered by recall, not by time; the amnesias and interference strike regardless of the clock.",
      "targets": [
        "systems consolidation",
        "forgetting curve"
      ]
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "how-memory-works",
        "reason": "Start with the architecture: the stages, systems, and structures this board's mechanisms and failures operate on."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Why forming a memory and recalling it can come apart",
    "summary": "Distinguish encoding, consolidation, and retrieval, then trace several ways remembering can fail.",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "Suppose you learn a new classroom number and later find yourself walking toward the old room. You may have learned the new information and still fail to retrieve it at the right time. **Encoding** forms a memory from an experience. **Consolidation** describes changes that can help the memory persist. **Retrieval** brings information back into use.\n\nOne kind of consolidation involves changes at connections between neurons. **Long-term potentiation** is a lasting increase in the strength of a synaptic response, and **long-term depression** is a lasting decrease. Both illustrate how experience can alter communication between neurons. **Synaptic consolidation** concerns the stabilization of changes at this scale. **Systems consolidation** concerns how the involvement of different brain regions in a memory can change over time. The timing and pattern depend on the kind of memory and the circumstances. Under some conditions, retrieving a memory can make it susceptible to change before it stabilizes again, a process called **reconsolidation**.\n\nAn old room number that interferes with recall of the new one illustrates **proactive interference**. If the new number makes the old one harder to recall, that is **retroactive interference**. A cue can also matter. **Encoding specificity** is the idea that a cue helps when it matches something encoded with the experience. Failure to recall on one attempt leaves open whether a different cue would help. A **forgetting curve** describes how performance changes with time. The classic experiments found especially rapid early forgetting for the tested material.\n\nHenry Molaison, known as **H.M.**, had severe difficulty forming new declarative memories after surgery affecting the medial temporal lobes. This illustrates **anterograde amnesia**. **Retrograde amnesia** affects memories established before an injury or illness. These terms distinguish when the affected memories were formed."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Muse Code (Spark 1.3)",
        "reasoning": "max"
      },
      {
        "name": "Codex (GPT-6.2 Sol)",
        "reasoning": "high"
      }
    ]
  },
  "boardLimitWaivers": [
    {
      "waiverType": "cluster-term-count",
      "puzzleId": "how-memories-last-and-fail",
      "targetId": "forgetting",
      "approvedCount": 8,
      "reason": "All 8 terms in Forgetting and failure do distinct conceptual jobs the thesis needs: anterograde vs retrograde amnesia (failure to form new memories vs failure to access old ones), patient H.M. (the landmark case), proactive vs retroactive interference (old-blocks-new vs new-blocks-old), retrieval failure with its encoding-specificity principle (outcome vs governing principle), and the forgetting curve (time course). Capping at 7 would drop or merge a genuinely distinct failure mechanism rather than a duplicate.",
      "grantedBy": "f7f08663-aecc-5415-8e02-383a6bb9b480",
      "grantedAt": "2026-12-01T05:46:46.244Z"
    }
  ]
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "how-memories-last-and-fail",
      "puzzleRevision": "fnv1a32:d9c318e7",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:long-term potentiation": {
          "x": 295.79,
          "y": 208.58,
          "pinned": false
        },
        "term:encoding": {
          "x": 255.82,
          "y": 345.39,
          "pinned": false
        },
        "term:synaptic consolidation": {
          "x": 277.27,
          "y": 23,
          "pinned": false
        },
        "term:systems consolidation": {
          "x": 445.22,
          "y": 96.71,
          "pinned": false
        },
        "term:long-term depression": {
          "x": 133.12,
          "y": 286.34,
          "pinned": false
        },
        "term:reconsolidation": {
          "x": 151.65,
          "y": 129.18,
          "pinned": false
        },
        "term:patient H.M.": {
          "x": 486.9,
          "y": 447.77,
          "pinned": false
        },
        "term:forgetting curve": {
          "x": 653.75,
          "y": 454.2,
          "pinned": true
        },
        "term:anterograde amnesia": {
          "x": 710.02,
          "y": 326.26,
          "pinned": false
        },
        "term:retrograde amnesia": {
          "x": 545.69,
          "y": 317.99,
          "pinned": false
        },
        "term:proactive interference": {
          "x": 528.7,
          "y": 597,
          "pinned": false
        },
        "term:retroactive interference": {
          "x": 347.92,
          "y": 529.83,
          "pinned": false
        },
        "term:retrieval failure": {
          "x": 382.1,
          "y": 356.02,
          "pinned": false
        },
        "term:encoding specificity": {
          "x": 708.98,
          "y": 594.59,
          "pinned": false
        },
        "term:retrieval": {
          "x": 438.58,
          "y": 239.04,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2731.35,
        "score": 2731.3509203557073
      },
      "solutionLayout": null,
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-02T06:25:30.712Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "how-memories-last-and-fail",
      "puzzleRevision": "fnv1a32:d9c318e7",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 715.78,
          "y": 253.98,
          "pinned": true
        },
        "cluster:1": {
          "x": 282.3,
          "y": 389.03,
          "pinned": false
        }
      },
      "bridges": {
        "term:retrieval": {
          "x": 480,
          "y": 240,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "long-term potentiation",
          "encoding",
          "synaptic consolidation",
          "systems consolidation",
          "long-term depression",
          "reconsolidation"
        ],
        "cluster:1": [
          "patient H.M.",
          "forgetting curve",
          "anterograde amnesia",
          "retrograde amnesia",
          "proactive interference",
          "retroactive interference",
          "retrieval failure",
          "encoding specificity"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "reconsolidation",
          "systems consolidation",
          "synaptic consolidation",
          "long-term potentiation",
          "long-term depression",
          "encoding"
        ],
        "cluster:1": [
          "forgetting curve",
          "retrieval failure",
          "encoding specificity",
          "retroactive interference",
          "proactive interference",
          "anterograde amnesia",
          "retrograde amnesia",
          "patient H.M."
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
        "totalLength": 232.80196562386473
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-02T06:25:34.534Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "how-memories-last-and-fail",
      "puzzleRevision": "fnv1a32:d9c318e7",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:long-term potentiation": {
          "x": 168.28,
          "y": 384.82
        },
        "term:encoding": {
          "x": 45.2,
          "y": 341.12
        },
        "term:synaptic consolidation": {
          "x": 91,
          "y": 208.11
        },
        "term:systems consolidation": {
          "x": 86.15,
          "y": 22
        },
        "term:long-term depression": {
          "x": 267.12,
          "y": 22
        },
        "term:reconsolidation": {
          "x": 419.58,
          "y": 77.01
        },
        "term:patient H.M.": {
          "x": 632.82,
          "y": 319.08
        },
        "term:forgetting curve": {
          "x": 766.17,
          "y": 598
        },
        "term:anterograde amnesia": {
          "x": 708.6,
          "y": 448.19
        },
        "term:retrograde amnesia": {
          "x": 607.19,
          "y": 598
        },
        "term:proactive interference": {
          "x": 429.39,
          "y": 598
        },
        "term:retroactive interference": {
          "x": 232.38,
          "y": 597.96
        },
        "term:retrieval failure": {
          "x": 522.16,
          "y": 228.22
        },
        "term:encoding specificity": {
          "x": 343.6,
          "y": 439.19
        },
        "term:retrieval": {
          "x": 431.73,
          "y": 325.72
        },
        "cluster:0": {
          "x": 299.88,
          "y": 221.27
        },
        "cluster:1": {
          "x": 528.16,
          "y": 438.83
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-02T06:25:42.181Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-12-01T05:37:14.230Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
