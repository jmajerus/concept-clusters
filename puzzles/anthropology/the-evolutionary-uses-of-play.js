// Generated from content/puzzles/the-evolutionary-uses-of-play.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "the-evolutionary-uses-of-play",
  "title": "The Evolutionary Uses of Play",
  "category": "anthropology",
  "info": {
    "citations": [
      {
        "title": "Nature and Uses of Immaturity",
        "author": "Bruner, Jerome S.",
        "publisher": "American Psychologist",
        "year": "1972",
        "pages": "687–708",
        "url": "https://eric.ed.gov/?id=EJ063040"
      },
      {
        "title": "Lemur Social Behavior and Primate Intelligence",
        "author": "Jolly, Alison",
        "publisher": "Science",
        "year": "1966",
        "pages": "501–506",
        "url": "https://doi.org/10.1126/science.153.3735.501"
      },
      {
        "title": "The Role of Play in the Problem-Solving of Children 3–5 Years Old",
        "author": "Sylva, Kathy, Jerome S. Bruner, and Paul Genova",
        "publisher": "Play: Its Role in Development and Evolution, Basic Books",
        "year": "1976",
        "pages": "244–257"
      },
      {
        "title": "The Study of Play and Problem-Solving in Preschool Children: Have Experimenter Effects Been Responsible for Previous Results?",
        "author": "Simon, T., and Peter K. Smith",
        "publisher": "British Journal of Developmental Psychology",
        "year": "1983",
        "pages": "289–297",
        "url": "https://doi.org/10.1111/j.2044-835X.1983.tb00901.x"
      }
    ]
  },
  "clusters": [
    {
      "id": "extended-immaturity",
      "name": "Extended Immaturity",
      "color": "teal",
      "fact": "Bruner proposed that a long juvenile period gives young animals time to practice and recombine behavior under lower stakes, which can support flexible responses to unfamiliar problems.",
      "terms": [
        "prolonged juvenile period",
        "low-stakes rehearsal",
        "behavioral recombination",
        "habitat adaptability"
      ],
      "seeds": [
        "prolonged juvenile period",
        "low-stakes rehearsal"
      ]
    },
    {
      "id": "social-intelligence",
      "name": "Social Intelligence",
      "color": "blue",
      "fact": "Jolly used the complex social lives of ring-tailed lemurs to argue that demands of social life could favor primate intelligence even where elaborate object manipulation was limited.",
      "terms": [
        "ring-tailed lemur",
        "capuchin monkey",
        "social complexity",
        "object manipulation"
      ],
      "seeds": [
        "ring-tailed lemur",
        "capuchin monkey"
      ],
      "termInfo": {
        "capuchin monkey": {
          "text": "A New World monkey genus known for unusually skilled, dexterous object handling and tool use.",
          "links": [
            {
              "href": "wiki:Capuchin monkey"
            }
          ]
        },
        "ring-tailed lemur": {
          "text": "A highly social lemur species from Madagascar that lives in large troops of both sexes.",
          "links": [
            {
              "href": "wiki:Ring-tailed lemur"
            }
          ]
        }
      }
    },
    {
      "id": "play-and-problem-solving",
      "name": "Play and Problem-Solving",
      "color": "amber",
      "fact": "Sylva, Bruner, and Genova compared preschoolers who explored sticks and a clamp with children who watched a demonstration before a retrieval task. Later work with masked experimenters did not consistently find an advantage from prior play.",
      "terms": [
        "stick-and-clamp task",
        "free-play condition",
        "demonstration condition",
        "persistence at goal"
      ],
      "seeds": [
        "stick-and-clamp task",
        "free-play condition"
      ]
    }
  ],
  "bridges": [
    {
      "id": "bridge-means-ends-uncoupling",
      "term": "means-ends uncoupling",
      "clusters": [
        0,
        2
      ],
      "fact": "Free exploration lets children try out actions and combinations before the materials are tied to a particular goal. The later retrieval task asks whether that experience affects their approach.",
      "relationKind": "evaluation",
      "idealTerms": [
        "low-stakes rehearsal",
        "free-play condition"
      ]
    },
    {
      "id": "bridge-social-learning",
      "term": "social learning",
      "clusters": [
        1,
        0
      ],
      "fact": "A primate social group can provide opportunities to learn from others during a long juvenile period. Jolly’s explanation addresses pressures favoring social intelligence, while Bruner’s addresses developmental time for exploration.",
      "info": {
        "text": "Acquiring behavior by observing and participating in a social group, rather than through solitary trial and error.",
        "links": [
          {
            "href": "wiki:Social learning in animals"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "social complexity",
        "prolonged juvenile period"
      ]
    }
  ],
  "lenses": [
    {
      "id": "low-stakes-exploration",
      "prompt": "Which concepts describe a condition or response where getting it wrong carries little cost, rather than one where there's a single correct outcome to match?",
      "explanation": "These four describe the same condition from three angles: the theory that a protected childhood lets behavior detach from required outcomes, the experimental design that let children explore without a demonstrated 'right' way, and the calm persistence that resulted when a solution failed. The demonstration condition is the opposite case -- it fixes one correct method to imitate.",
      "targets": [
        "low-stakes rehearsal",
        "free-play condition",
        "means-ends uncoupling",
        "persistence at goal"
      ],
      "reasons": {
        "means-ends uncoupling": "This bridge concept names the condition directly: behavior separated from a required outcome.",
        "persistence at goal": "Children in the free-play group treated a failed attempt as information to try again, not as a fixed test they had failed -- the same low-stakes orientation the theory predicts."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "What play might make possible",
    "summary": "Connect a long childhood, social learning, and exploration while distinguishing evolutionary hypotheses from experimental findings.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "A young animal can repeat and vary an action during play without having to achieve the result on every try. Jerome Bruner proposed that a **prolonged juvenile period** gives young animals time for this kind of low-stakes exploration. **Behavioral recombination** means putting familiar actions together in new ways. A larger repertoire could help an animal adapt when its surroundings or problems change.\n\nAlison Jolly put a different question to primate evolution. Ring-tailed lemurs have complex social lives despite comparatively limited object manipulation. Capuchin monkeys illustrate a different set of strengths, including skilled handling of objects. Jolly argued that the demands of **social life** may themselves have favored the evolution of primate intelligence. Learning how to live among others and learning to solve problems with objects can both occur in a social group.\n\nIn an early study, Kathy Sylva, Bruner, and Paul Genova gave preschoolers experience with sticks and a clamp before asking them to retrieve a marble. Some children explored the materials freely and others watched a demonstration. The design asked whether exploration would affect how children approached the later task. **Means–ends uncoupling** is the idea behind that comparison: actions can be tried out before they have to serve a specific goal. **Persistence** is one outcome worth distinguishing from eventual success.\n\nLater experiments that kept the person administering the test unaware of children’s earlier activities did not consistently find a problem-solving advantage from play. The studies make it possible to ask more precise questions about exploration, feedback, and persistence. Whether particular kinds of play produce lasting advantages remains a separate question."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude"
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
      "puzzleId": "the-evolutionary-uses-of-play",
      "puzzleRevision": "fnv1a32:a3824781",
      "board": {
        "width": 670,
        "height": 480
      },
      "nodes": {
        "term:prolonged juvenile period": {
          "x": 406.89,
          "y": 457,
          "pinned": false
        },
        "term:low-stakes rehearsal": {
          "x": 218.43,
          "y": 457,
          "pinned": false
        },
        "term:behavioral recombination": {
          "x": 551.19,
          "y": 285.85,
          "pinned": false
        },
        "term:habitat adaptability": {
          "x": 585,
          "y": 457,
          "pinned": false
        },
        "term:ring-tailed lemur": {
          "x": 482.48,
          "y": 23,
          "pinned": false
        },
        "term:capuchin monkey": {
          "x": 335.04,
          "y": 23,
          "pinned": false
        },
        "term:social complexity": {
          "x": 434.78,
          "y": 150.57,
          "pinned": false
        },
        "term:object manipulation": {
          "x": 588.15,
          "y": 110.68,
          "pinned": false
        },
        "term:stick-and-clamp task": {
          "x": 269.04,
          "y": 141.78,
          "pinned": false
        },
        "term:free-play condition": {
          "x": 228.5,
          "y": 307.42,
          "pinned": false
        },
        "term:demonstration condition": {
          "x": 94.45,
          "y": 190.92,
          "pinned": false
        },
        "term:persistence at goal": {
          "x": 149.38,
          "y": 23,
          "pinned": false
        },
        "term:means-ends uncoupling": {
          "x": 88.15,
          "y": 376.54,
          "pinned": false
        },
        "term:social learning": {
          "x": 381.66,
          "y": 288.89,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2666.05,
        "score": 2666.046590405039
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:18:26.860Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "the-evolutionary-uses-of-play",
      "puzzleRevision": "fnv1a32:a3824781",
      "board": {
        "width": 1010,
        "height": 650
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 505,
          "y": 470.94,
          "pinned": false
        },
        "cluster:1": {
          "x": 759.99,
          "y": 264.03,
          "pinned": false
        },
        "cluster:2": {
          "x": 250.01,
          "y": 264.03,
          "pinned": false
        }
      },
      "bridges": {
        "term:means-ends uncoupling": {
          "x": 251.86,
          "y": 419.53,
          "pinned": false
        },
        "term:social learning": {
          "x": 558.96,
          "y": 293.95,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "prolonged juvenile period",
          "low-stakes rehearsal",
          "behavioral recombination",
          "habitat adaptability"
        ],
        "cluster:1": [
          "ring-tailed lemur",
          "capuchin monkey",
          "social complexity",
          "object manipulation"
        ],
        "cluster:2": [
          "stick-and-clamp task",
          "free-play condition",
          "demonstration condition",
          "persistence at goal"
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
        "totalLength": 252.88277802343808
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:18:29.566Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "the-evolutionary-uses-of-play",
      "puzzleRevision": "fnv1a32:a3824781",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:prolonged juvenile period": {
          "x": 347.51,
          "y": 248.2
        },
        "term:low-stakes rehearsal": {
          "x": 387.54,
          "y": 559.49
        },
        "term:behavioral recombination": {
          "x": 200.63,
          "y": 596.46
        },
        "term:habitat adaptability": {
          "x": 101.43,
          "y": 433.61
        },
        "term:ring-tailed lemur": {
          "x": 611.64,
          "y": 22
        },
        "term:capuchin monkey": {
          "x": 763.47,
          "y": 39.17
        },
        "term:social complexity": {
          "x": 512.95,
          "y": 167.22
        },
        "term:object manipulation": {
          "x": 849.91,
          "y": 172.81
        },
        "term:stick-and-clamp task": {
          "x": 913.1,
          "y": 358.26
        },
        "term:free-play condition": {
          "x": 570.2,
          "y": 322.32
        },
        "term:demonstration condition": {
          "x": 886.54,
          "y": 543.95
        },
        "term:persistence at goal": {
          "x": 712.1,
          "y": 603.56
        },
        "term:means-ends uncoupling": {
          "x": 561.36,
          "y": 508.95
        },
        "term:social learning": {
          "x": 433.72,
          "y": 403.89
        },
        "cluster:0": {
          "x": 276,
          "y": 424.84
        },
        "cluster:1": {
          "x": 678.21,
          "y": 173.48
        },
        "cluster:2": {
          "x": 731.91,
          "y": 417.07
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:18:32.356Z"
    }
  },
  "board": {
    "sizeFactor": 1.05,
    "source": "auto",
    "savedAt": "2026-10-08T01:18:24.079Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
