// Generated from content/puzzles/interpreting-a-text.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "interpreting-a-text",
  "title": "Interpreting a text",
  "category": "humanities",
  "info": {
    "text": "Humanistic interpretation combines close attention to a text with knowledge of its setting and a reasoned argument about what it means.",
    "links": [
      {
        "href": "wiki:Literary criticism"
      }
    ],
    "citations": [
      {
        "title": "How to Be a Critical Reader",
        "author": "The Open University",
        "publisher": "The Open University",
        "year": "2016",
        "pages": "40–42"
      },
      {
        "title": "A Brief Guide to Writing the English Paper",
        "author": "Harvard College Writing Center",
        "publisher": "Harvard University",
        "url": "https://www.writingcenter.fas.harvard.edu/files/hwp/files/bg_writing_english.pdf"
      }
    ]
  },
  "clusters": [
    {
      "id": "features-of-the-text",
      "name": "Features of the text",
      "color": "teal",
      "fact": "Interpretation begins with features that can be pointed to in the text itself: diction, imagery, structure, and recurring motifs.",
      "terms": [
        "diction",
        "imagery",
        "structure",
        "recurring motif"
      ],
      "seeds": [
        "diction",
        "imagery"
      ],
      "termInfo": {
        "diction": {
          "text": "A writer's choice of words, including their level of formality, connotations, sound, and associations.",
          "links": [
            {
              "href": "wiki:Diction"
            }
          ]
        },
        "imagery": {
          "text": "Language that evokes sensory experience or creates a vivid mental picture.",
          "links": [
            {
              "href": "wiki:Imagery"
            }
          ]
        },
        "structure": {
          "text": "The arrangement of parts—such as scenes, sections, chronology, or shifts in viewpoint—that shapes how a text unfolds.",
          "links": [
            {
              "href": "wiki:Narrative structure"
            }
          ]
        },
        "recurring motif": {
          "text": "An image, phrase, object, situation, or idea that returns across a work and helps develop its themes or mood.",
          "links": [
            {
              "href": "wiki:Motif (narrative)"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Literary criticism"
          }
        ]
      }
    },
    {
      "id": "historical-and-cultural-context",
      "name": "Historical and cultural context",
      "color": "blue",
      "fact": "A text was produced within a particular historical setting, genre, authorship situation, and relationship to an expected audience.",
      "terms": [
        "historical setting",
        "genre",
        "authorship",
        "intended audience"
      ],
      "seeds": [
        "historical setting",
        "intended audience"
      ],
      "termInfo": {
        "historical setting": {
          "text": "The events, institutions, assumptions, and conditions surrounding the text's production and earliest reception.",
          "links": [
            {
              "href": "wiki:Historicism"
            }
          ]
        },
        "genre": {
          "text": "A recognized kind of work whose conventions shape what readers expect and how particular choices function.",
          "links": [
            {
              "href": "wiki:Literary genre"
            }
          ]
        },
        "authorship": {
          "text": "The circumstances of who created the text, including questions of identity, collaboration, attribution, and authorial role.",
          "links": [
            {
              "href": "wiki:Author"
            }
          ]
        },
        "intended audience": {
          "text": "The readers or listeners a work appears to address, whose knowledge and expectations may differ from those of later audiences.",
          "links": [
            {
              "href": "wiki:Audience"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Historicism"
          }
        ]
      }
    },
    {
      "id": "interpretive-argument",
      "name": "Interpretive argument",
      "color": "amber",
      "fact": "An interpretation becomes an argument when it states a thesis, supports it with textual evidence, explains its inferences, and addresses plausible alternatives.",
      "terms": [
        "thesis",
        "textual evidence",
        "inference",
        "counterreading"
      ],
      "seeds": [
        "thesis",
        "textual evidence"
      ],
      "termInfo": {
        "thesis": {
          "text": "The central interpretive claim an analysis asks the reader to accept.",
          "links": [
            {
              "href": "wiki:Thesis statement"
            }
          ]
        },
        "textual evidence": {
          "text": "Specific words, passages, patterns, or formal features cited to support an interpretation.",
          "links": [
            {
              "href": "wiki:Close reading"
            }
          ]
        },
        "inference": {
          "text": "A reasoned step from what the text shows to a conclusion about its meaning, effect, or significance.",
          "links": [
            {
              "href": "wiki:Inference"
            }
          ]
        },
        "counterreading": {
          "text": "A plausible alternative interpretation that tests whether an argument explains the evidence better than competing accounts.",
          "links": [
            {
              "href": "wiki:Literary criticism"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Argument"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "close-reading",
      "term": "close reading",
      "clusters": [
        0,
        2
      ],
      "fact": "Close reading turns details such as diction, imagery, and structure into evidence for an interpretive argument.",
      "info": {
        "text": "Careful, sustained attention to how a short passage's language and form produce meaning.",
        "links": [
          {
            "href": "wiki:Close reading"
          }
        ]
      },
      "relationKind": "evaluation",
      "idealTerms": [
        "diction",
        "textual evidence"
      ]
    },
    {
      "id": "contextualization",
      "term": "contextualization",
      "clusters": [
        1,
        2
      ],
      "fact": "Contextualization tests an interpretation by relating the text to its historical setting, genre, authorship, and audience without replacing evidence from the text itself.",
      "info": {
        "text": "Placing a work within relevant historical and cultural circumstances so those circumstances can inform its interpretation.",
        "links": [
          {
            "href": "wiki:Historicism"
          }
        ]
      },
      "relationKind": "evaluation",
      "idealTerms": [
        "historical setting",
        "thesis"
      ]
    }
  ],
  "lenses": [
    {
      "id": "direct-textual-evidence",
      "prompt": "Which concepts can function as evidence cited directly from the text?",
      "explanation": "Direct textual evidence includes the specific language and formal patterns a reader can point to, along with the practice of citing those observations as evidence.",
      "targets": [
        "diction",
        "imagery",
        "structure",
        "recurring motif",
        "textual evidence"
      ],
      "reasons": {
        "diction": "Particular word choices can be quoted and analyzed.",
        "imagery": "Sensory language is observable in the text itself.",
        "structure": "The order and arrangement of a text's parts provide formal evidence.",
        "recurring motif": "A repeated element becomes evidence when its recurrence can be demonstrated.",
        "textual evidence": "This is the broader category for details cited directly from the work."
      }
    },
    {
      "id": "support-and-test-claims",
      "prompt": "Which concepts name steps or components used to formulate, support, or test an interpretive claim?",
      "explanation": "An interpretive argument moves from a thesis through evidence and inference, while close reading and contextualization support it and counterreadings test its strength.",
      "targets": [
        "thesis",
        "textual evidence",
        "inference",
        "counterreading",
        "close reading",
        "contextualization"
      ],
      "reasons": {
        "thesis": "The thesis states the interpretation to be supported.",
        "textual evidence": "Evidence gives the argument an observable basis.",
        "inference": "Inference explains how the evidence supports the claim.",
        "counterreading": "A counterreading tests the claim against a plausible alternative.",
        "close reading": "Close reading produces and analyzes detailed textual support.",
        "contextualization": "Relevant context can refine or test an interpretation."
      }
    },
    {
      "id": "beyond-the-text",
      "prompt": "Which concepts require knowledge of circumstances beyond the text's words and formal features?",
      "explanation": "These concepts situate the work in circumstances that are not fully contained in its words and form, even though the interpretation must still remain accountable to textual evidence.",
      "targets": [
        "historical setting",
        "genre",
        "authorship",
        "intended audience",
        "contextualization"
      ],
      "reasons": {
        "historical setting": "Historical conditions must be learned from sources beyond the work itself.",
        "genre": "Genre depends on conventions shared across works and communities.",
        "authorship": "Knowledge about a work's maker comes from attribution and historical evidence.",
        "intended audience": "The original audience must be reconstructed from contextual evidence.",
        "contextualization": "Contextualization explicitly relates the work to relevant outside circumstances."
      }
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Compare how interpretation works across written, visual, and symbolic forms."
    },
    "entries": [
      {
        "id": "reading-a-painting",
        "reason": "Apply the same movement from observable details to contextual interpretation in a visual work.",
        "via": [
          "interpretation",
          "context"
        ]
      },
      {
        "id": "literary-devices",
        "reason": "Review the devices writers use before treating those features as evidence in an interpretation.",
        "via": [
          "imagery",
          "structure"
        ]
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "From a detail to an interpretation",
    "summary": "Build a reading from patterns in a text, its context, and a plausible counterreading.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Imagine a story that begins with a door described as *open*, returns to the door during a quarrel, and ends with it *ajar*. Those details give a reader something to investigate. Does the ending leave open the possibility of reconciliation? Or does the repeated door show how precarious that possibility has become?\n\n**Close reading** starts by noticing what the text does. *Diction* is the choice of words. Here, “ajar” names a smaller opening than “open.” Imagery makes passages available to the senses, and a **motif** is a detail or pattern that recurs and accumulates significance. Structure matters too. A detail placed at the end may give readers a reason to revisit what it meant earlier.\n\n**Contextualization** asks what readers can learn from the conditions in which a text was produced and received. Genre shapes expectations about what matters. A door in a horror story can promise danger, while a door in a reconciliation scene can invite contact. Historical setting, authorship, and intended audience can help explain associations that a reader might otherwise miss. A contextual claim becomes persuasive when it explains details in the text.\n\nAn interpretation becomes an argument when it offers a **thesis**, points to textual evidence, and makes its **inference** explicit. A reader could argue that the final opening is a qualified invitation, then explain why its narrowness matters. A **counterreading** might take the narrow opening as a sign that trust has run out. The stronger reading explains more of the story, including the details the rival reading explains well."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "generative assistance",
        "kind": "generative"
      },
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
      "puzzleId": "interpreting-a-text",
      "puzzleRevision": "fnv1a32:b7b5f2a7",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:diction": {
          "x": 419.85,
          "y": 236.03,
          "pinned": false
        },
        "term:imagery": {
          "x": 371.23,
          "y": 157.81,
          "pinned": false
        },
        "term:structure": {
          "x": 515.2,
          "y": 260.33,
          "pinned": false
        },
        "term:recurring motif": {
          "x": 487.16,
          "y": 139.96,
          "pinned": false
        },
        "term:historical setting": {
          "x": 78.7,
          "y": 167.07,
          "pinned": false
        },
        "term:genre": {
          "x": 155.22,
          "y": 74.08,
          "pinned": false
        },
        "term:authorship": {
          "x": 70.2,
          "y": 31.14,
          "pinned": false
        },
        "term:intended audience": {
          "x": 236.66,
          "y": 158.49,
          "pinned": false
        },
        "term:thesis": {
          "x": 235.71,
          "y": 394.03,
          "pinned": false
        },
        "term:textual evidence": {
          "x": 303.99,
          "y": 298.66,
          "pinned": false
        },
        "term:inference": {
          "x": 150.73,
          "y": 437,
          "pinned": false
        },
        "term:counterreading": {
          "x": 338.04,
          "y": 437,
          "pinned": false
        },
        "term:close reading": {
          "x": 435.06,
          "y": 345.98,
          "pinned": false
        },
        "term:contextualization": {
          "x": 152.28,
          "y": 307.15,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1942.73,
        "score": 1942.7329671453897
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:29:05.119Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "interpreting-a-text",
      "puzzleRevision": "fnv1a32:b7b5f2a7",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 258.38,
          "y": 259.59,
          "pinned": false
        },
        "cluster:1": {
          "x": 701.62,
          "y": 259.59,
          "pinned": false
        },
        "cluster:2": {
          "x": 480,
          "y": 434.82,
          "pinned": false
        }
      },
      "bridges": {
        "term:close reading": {
          "x": 442.73,
          "y": 273.67,
          "pinned": false
        },
        "term:contextualization": {
          "x": 686.98,
          "y": 443.37,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "diction",
          "imagery",
          "structure",
          "recurring motif"
        ],
        "cluster:1": [
          "historical setting",
          "genre",
          "authorship",
          "intended audience"
        ],
        "cluster:2": [
          "thesis",
          "textual evidence",
          "inference",
          "counterreading"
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
        "totalLength": 240.19400854518136
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:29:07.765Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "interpreting-a-text",
      "puzzleRevision": "fnv1a32:b7b5f2a7",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:diction": {
          "x": 391.69,
          "y": 105.41
        },
        "term:imagery": {
          "x": 342,
          "y": 22
        },
        "term:structure": {
          "x": 444.33,
          "y": 22
        },
        "term:recurring motif": {
          "x": 639.86,
          "y": 22
        },
        "term:historical setting": {
          "x": 506.29,
          "y": 307.29
        },
        "term:genre": {
          "x": 853.85,
          "y": 360.8
        },
        "term:authorship": {
          "x": 823.96,
          "y": 520.47
        },
        "term:intended audience": {
          "x": 708.57,
          "y": 598
        },
        "term:thesis": {
          "x": 381.13,
          "y": 331.91
        },
        "term:textual evidence": {
          "x": 270.34,
          "y": 133.54
        },
        "term:inference": {
          "x": 101.28,
          "y": 305.73
        },
        "term:counterreading": {
          "x": 133.35,
          "y": 185.47
        },
        "term:close reading": {
          "x": 384.76,
          "y": 220
        },
        "term:contextualization": {
          "x": 425.71,
          "y": 447.92
        },
        "cluster:0": {
          "x": 525.39,
          "y": 136.6
        },
        "cluster:1": {
          "x": 692.24,
          "y": 396.02
        },
        "cluster:2": {
          "x": 247.61,
          "y": 300.64
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:29:10.275Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:29:02.562Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
