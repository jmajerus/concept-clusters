// Generated from content/puzzles/epistemology-schools.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "epistemology-schools",
  "title": "Theories of knowledge",
  "category": "philosophy",
  "info": {
    "citations": [
      {
        "title": "Meditations on First Philosophy",
        "author": "Descartes, René",
        "year": "1641",
        "pages": "Second Meditation",
        "url": "https://www.earlymoderntexts.com/assets/pdfs/descartes1641.pdf"
      },
      {
        "title": "An Essay Concerning Human Understanding",
        "author": "Locke, John",
        "year": "1690",
        "pages": "Book II, chapter 1"
      },
      {
        "title": "Existentialism Is a Humanism",
        "author": "Sartre, Jean-Paul",
        "publisher": "Yale University Press",
        "year": "2007",
        "url": "https://yalebooks.yale.edu/book/9780300115468/existentialism-humanism/"
      }
    ]
  },
  "clusters": [
    {
      "id": "rationalism",
      "name": "Rationalism",
      "color": "teal",
      "fact": "Rationalism holds that reason alone, independent of the senses, can access certain truths — for Descartes, even one's own existence.",
      "terms": [
        "innate ideas",
        "cogito ergo sum",
        "Descartes"
      ],
      "seeds": [
        "innate ideas",
        "cogito ergo sum"
      ],
      "termInfo": {
        "innate ideas": {
          "links": [
            {
              "href": "wiki:Innatism"
            }
          ]
        },
        "cogito ergo sum": {
          "text": "Latin for \"I think, therefore I am\" — Descartes' foundational certainty: even radical doubt proves a doubting mind exists.",
          "links": [
            {
              "href": "wiki:Cogito, ergo sum"
            }
          ]
        },
        "Descartes": {
          "links": [
            {
              "href": "wiki:René Descartes"
            }
          ]
        }
      },
      "info": {
        "text": "A philosophical position holding that reason, rather than sensory experience, is the primary source of some of our most fundamental knowledge.",
        "links": [
          {
            "href": "wiki:Rationalism"
          }
        ]
      }
    },
    {
      "id": "empiricism",
      "name": "Empiricism",
      "color": "blue",
      "fact": "Locke argued that ideas come from experience, through sensation of the external world and reflection on our own mental operations.",
      "terms": [
        "tabula rasa",
        "sensation and reflection",
        "Locke"
      ],
      "seeds": [
        "tabula rasa",
        "sensation and reflection"
      ],
      "termInfo": {
        "tabula rasa": {
          "text": "Latin for ‘blank slate’. Locke’s image of the mind as initially without ideas concerns where ideas come from.",
          "links": [
            {
              "href": "wiki:Tabula rasa"
            }
          ]
        },
        "Locke": {
          "text": "The English philosopher who argued the mind begins as a blank slate, with all ideas built from experience.",
          "links": [
            {
              "href": "wiki:John Locke"
            }
          ]
        },
        "sensation and reflection": "Locke’s two sources of ideas: experience of the world through the senses and awareness of what the mind does, such as doubting or remembering."
      },
      "info": {
        "text": "An approach that gives experience a central role in the origin or justification of what we know. For Locke, experience includes sensation and reflection.",
        "links": [
          {
            "href": "wiki:Empiricism"
          }
        ]
      }
    },
    {
      "id": "existentialism",
      "name": "Existentialism",
      "color": "amber",
      "fact": "Existentialism holds that humans have no fixed nature or purpose — we are radically free, and must create meaning through our own choices.",
      "terms": [
        "radical freedom",
        "authenticity",
        "Sartre"
      ],
      "seeds": [
        "radical freedom",
        "authenticity"
      ],
      "termInfo": {
        "radical freedom": {
          "text": "Sartre's claim that we have no fixed nature to fall back on — we are \"condemned to be free,\" fully responsible for defining ourselves through our choices.",
          "links": [
            {
              "href": "wiki:Existentialism"
            }
          ]
        },
        "authenticity": {
          "text": "Living according to values and choices genuinely your own, rather than ones imposed by society or conformity.",
          "links": [
            {
              "href": "wiki:Authenticity (philosophy)"
            }
          ]
        },
        "Sartre": {
          "links": [
            {
              "href": "wiki:Jean-Paul Sartre"
            }
          ]
        }
      },
      "info": {
        "text": "A philosophical position holding that people are not born with a fixed purpose or nature, and so must define who they are through the choices they actually make.",
        "links": [
          {
            "href": "wiki:Existentialism"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "a-priori-knowledge",
      "term": "a priori knowledge",
      "clusters": [
        0,
        1
      ],
      "fact": "The rationalist–empiricist debate asks how much knowledge reason alone can justify. Locke’s account of how ideas arise through sensation and reflection addresses a related question about their origin.",
      "info": {
        "links": [
          {
            "href": "wiki:A priori and a posteriori"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "innate ideas",
        "sensation and reflection"
      ]
    },
    {
      "id": "human-nature",
      "term": "human nature",
      "clusters": [
        0,
        2
      ],
      "fact": "Human nature bridges the two: rationalists like Descartes assumed a fixed rational essence common to all humans, while existentialists deny any such fixed nature — for Sartre, existence precedes essence, so we define ourselves through our choices instead of discovering a nature already given.",
      "info": {
        "links": [
          {
            "href": "wiki:Human nature"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "innate ideas",
        "radical freedom"
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Where knowledge begins and how a life takes shape",
    "summary": "Separate the debate about sources of knowledge from Sartre’s question about what makes a person who they are.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "What can you know through reasoning alone? What must you learn by experience? Those questions organize a debate between **rationalism** and **empiricism**. **Existentialism** enters the comparison through a different question about the kind of being that is doing the knowing and choosing.\r\n\r\nFor René Descartes, even radical doubt leaves something to start from. If he is doubting, he is thinking. That gives him grounds for knowing he exists while thinking. This is the point of the **cogito**, often rendered as *I think, therefore I am*. Rationalists give reason a central role in establishing some knowledge and may argue for **innate ideas**, ideas whose origin cannot be explained by the senses alone.\r\n\r\nJohn Locke’s **empiricism** traces the materials of thought to experience. His image of the mind as blank paper, often called a **tabula rasa**, concerns the origin of ideas. Locke includes both sensation, our experience of things outside us, and reflection, our experience of the mind’s own operations. **A priori** knowledge raises a related question about justification. If a claim can be justified without checking particular observations, its justification is a priori. That question can be kept distinct from where we first acquired the concepts it uses.\r\n\r\nJean-Paul Sartre asks whether human beings have a fixed purpose or essence that determines how they must live. His claim that **existence precedes essence** gives our choices a role in making us who we are. **Radical freedom** means that even within circumstances we did not choose, how we take up those circumstances matters. **Authenticity** involves owning that responsibility. Descartes sought certainty about what he was as a thinking being. Sartre shifts the question toward who one becomes through action."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude (Sonnet 5)"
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
      "puzzleId": "epistemology-schools",
      "puzzleRevision": "fnv1a32:34c46157",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:innate ideas": {
          "x": 457.94,
          "y": 314.05,
          "pinned": false
        },
        "term:cogito ergo sum": {
          "x": 434.99,
          "y": 445.1,
          "pinned": false
        },
        "term:Descartes": {
          "x": 346.49,
          "y": 358.83,
          "pinned": false
        },
        "term:tabula rasa": {
          "x": 56.65,
          "y": 109.02,
          "pinned": false
        },
        "term:sensation and reflection": {
          "x": 214.73,
          "y": 102.27,
          "pinned": false
        },
        "term:Locke": {
          "x": 108.61,
          "y": 192.58,
          "pinned": false
        },
        "term:radical freedom": {
          "x": 695.66,
          "y": 407.93,
          "pinned": false
        },
        "term:authenticity": {
          "x": 759.42,
          "y": 291.16,
          "pinned": false
        },
        "term:Sartre": {
          "x": 807.33,
          "y": 384.25,
          "pinned": false
        },
        "term:a priori knowledge": {
          "x": 346.08,
          "y": 225.78,
          "pinned": false
        },
        "term:human nature": {
          "x": 568.1,
          "y": 370.09,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1760.73,
        "score": 1760.7250107962018
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-02T06:54:03.729Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "epistemology-schools",
      "puzzleRevision": "fnv1a32:34c46157",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 480,
          "y": 188.63,
          "pinned": false
        },
        "cluster:1": {
          "x": 707.08,
          "y": 382.69,
          "pinned": false
        },
        "cluster:2": {
          "x": 252.92,
          "y": 382.69,
          "pinned": false
        }
      },
      "bridges": {
        "term:a priori knowledge": {
          "x": 521.48,
          "y": 315.51,
          "pinned": false
        },
        "term:human nature": {
          "x": 329.69,
          "y": 248.89,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "innate ideas",
          "cogito ergo sum",
          "Descartes"
        ],
        "cluster:1": [
          "tabula rasa",
          "sensation and reflection",
          "Locke"
        ],
        "cluster:2": [
          "radical freedom",
          "authenticity",
          "Sartre"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "Descartes",
          "cogito ergo sum",
          "innate ideas"
        ],
        "cluster:1": [
          "Locke",
          "sensation and reflection",
          "tabula rasa"
        ],
        "cluster:2": [
          "Sartre",
          "radical freedom",
          "authenticity"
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
        "totalLength": 424.80651361913465
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-02T06:54:10.326Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "epistemology-schools",
      "puzzleRevision": "fnv1a32:34c46157",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:innate ideas": {
          "x": 410.2,
          "y": 396.51
        },
        "term:cogito ergo sum": {
          "x": 216,
          "y": 538.8
        },
        "term:Descartes": {
          "x": 148.55,
          "y": 430.49
        },
        "term:tabula rasa": {
          "x": 206.07,
          "y": 113.38
        },
        "term:sensation and reflection": {
          "x": 378.66,
          "y": 234.22
        },
        "term:Locke": {
          "x": 251.37,
          "y": 22
        },
        "term:radical freedom": {
          "x": 544.69,
          "y": 370.17
        },
        "term:authenticity": {
          "x": 812.18,
          "y": 431.7
        },
        "term:Sartre": {
          "x": 743.67,
          "y": 524.79
        },
        "term:a priori knowledge": {
          "x": 209.71,
          "y": 307.86
        },
        "term:human nature": {
          "x": 463.44,
          "y": 512.42
        },
        "cluster:0": {
          "x": 289.56,
          "y": 426.91
        },
        "cluster:1": {
          "x": 329.27,
          "y": 83
        },
        "cluster:2": {
          "x": 678.7,
          "y": 421.04
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-02T06:53:58.181Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-12-01T20:39:27.448Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
