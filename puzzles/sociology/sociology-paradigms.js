// Generated from content/puzzles/sociology-paradigms.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "sociology-paradigms",
  "title": "Sociological paradigms",
  "category": "sociology",
  "info": {
    "citations": [
      {
        "title": "Theoretical Perspectives in Sociology",
        "author": "OpenStax",
        "publisher": "Introduction to Sociology 3e",
        "year": "2021",
        "url": "https://openstax.org/books/introduction-sociology-3e/pages/1-3-theoretical-perspectives-in-sociology"
      },
      {
        "title": "The Presentation of Self in Everyday Life",
        "author": "Goffman, Erving",
        "publisher": "Doubleday Anchor Books",
        "year": "1959",
        "pages": "Chapter 1"
      }
    ]
  },
  "clusters": [
    {
      "id": "structural-functionalism",
      "name": "Structural functionalism",
      "color": "teal",
      "fact": "Structural functionalism sees society as a system of interdependent parts that work together to maintain stability and cohesion.",
      "terms": [
        "social cohesion",
        "manifest function",
        "latent function"
      ],
      "seeds": [
        "social cohesion",
        "manifest function"
      ],
      "termInfo": {
        "social cohesion": {
          "links": [
            {
              "href": "wiki:Group cohesiveness"
            }
          ]
        },
        "manifest function": {
          "text": "Merton's term for a social practice's intended, recognized purpose — contrasted with its latent, unintended effects.",
          "links": [
            {
              "href": "wiki:Manifest and latent functions and dysfunctions"
            }
          ]
        },
        "latent function": {
          "links": [
            {
              "href": "wiki:Manifest and latent functions and dysfunctions"
            }
          ]
        }
      },
      "info": {
        "text": "A perspective in sociology that treats society as a system of interdependent parts, each contributing to the stability of the whole — much like organs in a body.",
        "links": [
          {
            "href": "wiki:Structural functionalism"
          }
        ]
      }
    },
    {
      "id": "conflict-theory",
      "name": "Conflict theory",
      "color": "blue",
      "fact": "Conflict theory sees society as an arena of competition, where groups struggle over scarce resources and power.",
      "terms": [
        "class struggle",
        "power",
        "inequality",
        "false consciousness"
      ],
      "seeds": [
        "class struggle",
        "power"
      ],
      "termInfo": {
        "class struggle": {
          "links": [
            {
              "href": "wiki:Class struggle"
            }
          ]
        },
        "power": {
          "text": "The ability to influence or control the behavior of others — who holds it is conflict theory's central question.",
          "links": [
            {
              "href": "wiki:Power (social and political)"
            }
          ]
        },
        "inequality": {
          "text": "Unequal access to resources, opportunities, and rewards across groups in a society.",
          "links": [
            {
              "href": "wiki:Social inequality"
            }
          ]
        },
        "false consciousness": {
          "text": "A Marxist concept: a mindset where people fail to recognize the inequality and exploitation built into their own social class position.",
          "links": [
            {
              "href": "wiki:False consciousness"
            }
          ]
        }
      },
      "info": {
        "text": "A perspective in sociology that views society as an ongoing contest between groups with different levels of resources, status, and influence.",
        "links": [
          {
            "href": "wiki:Conflict theories"
          }
        ]
      }
    },
    {
      "id": "symbolic-interactionism",
      "name": "Symbolic interactionism",
      "color": "amber",
      "fact": "Symbolic interactionism studies how individuals create meaning through everyday symbols and face-to-face interaction.",
      "terms": [
        "meaning-making",
        "symbols",
        "micro-level interaction",
        "dramaturgy"
      ],
      "seeds": [
        "meaning-making",
        "symbols"
      ],
      "termInfo": {
        "meaning-making": {
          "links": [
            {
              "href": "wiki:Meaning-making"
            }
          ]
        },
        "symbols": {
          "links": [
            {
              "href": "wiki:Symbol"
            }
          ]
        },
        "dramaturgy": {
          "text": "Goffman's idea that everyday social life resembles a theatrical performance, with people managing the impression they give others.",
          "links": [
            {
              "href": "wiki:Dramaturgy (sociology)"
            }
          ]
        },
        "micro-level interaction": {
          "text": "Face-to-face, everyday interaction between individuals — the small scale symbolic interactionism studies, as opposed to whole institutions or societies.",
          "links": [
            {
              "href": "wiki:Microsociology"
            }
          ]
        }
      },
      "info": {
        "text": "A perspective in sociology that focuses on how individuals build shared understanding through everyday interaction and the cues they exchange.",
        "links": [
          {
            "href": "wiki:Symbolic interactionism"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "socialization",
      "term": "socialization",
      "clusters": [
        0,
        1
      ],
      "fact": "Socialization bridges the two: functionalists see it as teaching shared norms that hold society together, while conflict theorists see the same process as reproducing existing inequality across generations.",
      "info": {
        "links": [
          {
            "href": "wiki:Socialization"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "social cohesion",
        "inequality"
      ]
    },
    {
      "id": "deviance",
      "term": "deviance",
      "clusters": [
        1,
        2
      ],
      "fact": "Deviance bridges the two: conflict theorists see who gets labeled deviant as a reflection of who holds power, while interactionists focus on how that labeling itself, through everyday interaction, shapes a person's identity.",
      "info": {
        "text": "Behavior that violates a society's norms — sociologists study who gets labeled deviant, and why, rather than treating the label as neutral.",
        "links": [
          {
            "href": "wiki:Deviance (sociology)"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "power",
        "meaning-making"
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "One school, three sociological questions",
    "summary": "See how functionalism, conflict theory, and interactionism explain different aspects of the same institution.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "A school teaches students, distributes opportunities, and gives people labels that affect daily life. Three sociological traditions can investigate the same school while asking different questions about what is happening.\n\n**Structural functionalism** asks how parts of society work together and what consequences they have for the larger system. A **manifest function** is intended and recognized, such as teaching reading. A **latent function** is an unintended or less recognized contribution, such as creating lasting friendships across neighborhoods. Schools can foster **social cohesion** by teaching shared practices. A routine can also have harmful consequences that a functional analysis must take into account.\n\n**Conflict theory** asks how power and inequality shape institutions. If advanced classes bring opportunities but entry depends on access to tutoring, the school may help reproduce an existing advantage. **Class struggle** is one form of conflict over resources and control. In the Marxist tradition, **false consciousness** describes an understanding that obscures the relations of power shaping a person’s interests. Where a functionalist sees **socialization** teaching shared norms, a conflict theorist may ask whose norms are taught and whom they benefit.\n\n**Symbolic interactionism** follows meaning as people make it in everyday encounters. A label such as “gifted” or “disruptive” can affect how a teacher responds and how a student understands their place. **Dramaturgy**, associated with Erving Goffman, treats interaction as a kind of performance in which people manage the impressions they give. When studying **deviance**, a conflict theorist might ask who has the power to define a behavior as deviant. An interactionist might follow what happens to someone once that label enters their daily relationships."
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
      "puzzleId": "sociology-paradigms",
      "puzzleRevision": "fnv1a32:d0698fe5",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:social cohesion": {
          "x": 570.75,
          "y": 270.65,
          "pinned": false
        },
        "term:manifest function": {
          "x": 431.11,
          "y": 321.88,
          "pinned": false
        },
        "term:latent function": {
          "x": 549.82,
          "y": 411.59,
          "pinned": false
        },
        "term:class struggle": {
          "x": 346.31,
          "y": 184.81,
          "pinned": false
        },
        "term:power": {
          "x": 312.02,
          "y": 82.55,
          "pinned": false
        },
        "term:inequality": {
          "x": 469.52,
          "y": 194.49,
          "pinned": false
        },
        "term:false consciousness": {
          "x": 433.5,
          "y": 59.88,
          "pinned": false
        },
        "term:meaning-making": {
          "x": 218.84,
          "y": 136.84,
          "pinned": false
        },
        "term:symbols": {
          "x": 109.92,
          "y": 102.68,
          "pinned": false
        },
        "term:micro-level interaction": {
          "x": 94.45,
          "y": 244.53,
          "pinned": false
        },
        "term:dramaturgy": {
          "x": 245.84,
          "y": 257.46,
          "pinned": false
        },
        "term:socialization": {
          "x": 573.95,
          "y": 134.48,
          "pinned": false
        },
        "term:deviance": {
          "x": 246.15,
          "y": 23,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1910.57,
        "score": 1910.5724367127902
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:24:46.794Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "sociology-paradigms",
      "puzzleRevision": "fnv1a32:d0698fe5",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 257.57,
          "y": 262.11,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 429.77,
          "pinned": false
        },
        "cluster:2": {
          "x": 702.43,
          "y": 262.11,
          "pinned": false
        }
      },
      "bridges": {
        "term:socialization": {
          "x": 442.32,
          "y": 272.4,
          "pinned": false
        },
        "term:deviance": {
          "x": 664.75,
          "y": 419.48,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "social cohesion",
          "manifest function",
          "latent function"
        ],
        "cluster:1": [
          "class struggle",
          "power",
          "inequality",
          "false consciousness"
        ],
        "cluster:2": [
          "meaning-making",
          "symbols",
          "micro-level interaction",
          "dramaturgy"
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
        "totalLength": 196.58468987660763
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:24:49.670Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "sociology-paradigms",
      "puzzleRevision": "fnv1a32:d0698fe5",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:social cohesion": {
          "x": 370.62,
          "y": 260.8
        },
        "term:manifest function": {
          "x": 193.96,
          "y": 563.13
        },
        "term:latent function": {
          "x": 136.78,
          "y": 421.37
        },
        "term:class struggle": {
          "x": 670.18,
          "y": 22
        },
        "term:power": {
          "x": 653.21,
          "y": 214.32
        },
        "term:inequality": {
          "x": 498.62,
          "y": 234.58
        },
        "term:false consciousness": {
          "x": 779.9,
          "y": 132.14
        },
        "term:meaning-making": {
          "x": 728.19,
          "y": 296.9
        },
        "term:symbols": {
          "x": 831.84,
          "y": 353.59
        },
        "term:micro-level interaction": {
          "x": 812.77,
          "y": 498.84
        },
        "term:dramaturgy": {
          "x": 679.1,
          "y": 579.26
        },
        "term:socialization": {
          "x": 473.43,
          "y": 356.36
        },
        "term:deviance": {
          "x": 594.31,
          "y": 286.17
        },
        "cluster:0": {
          "x": 311.58,
          "y": 425.35
        },
        "cluster:1": {
          "x": 576.01,
          "y": 129.27
        },
        "cluster:2": {
          "x": 627.52,
          "y": 432.09
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:24:52.398Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:24:43.972Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
